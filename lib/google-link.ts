import { createHash, randomBytes } from "node:crypto";
import { Prisma, type Role } from "@prisma/client";
import { verifyPassword } from "./password";
import { prisma } from "./prisma";

export const googleLinkCookie = "fuzzy-kids-google-link";
const lifetimeMs = 10 * 60 * 1000;
const maxAttempts = 5;

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function beginGoogleLink(
  account: { id: string; email: string; sessionVersion: number },
  googleId: string,
  destination?: string,
) {
  const token = randomBytes(32).toString("hex");
  const now = new Date();
  const data = {
    tokenHash: hashToken(token),
    googleId,
    email: account.email,
    sessionVersion: account.sessionVersion,
    destination: destination ?? null,
  };

  const { expiresAt } = await prisma.$transaction(async (tx) => {
    await tx.googleLinkAttempt.deleteMany({
      where: {
        userId: account.id,
        OR: [
          { expiresAt: { lte: now } },
          { sessionVersion: { not: account.sessionVersion } },
        ],
      },
    });

    return tx.googleLinkAttempt.upsert({
      where: { userId: account.id },
      create: { ...data, userId: account.id, expiresAt: new Date(now.getTime() + lifetimeMs) },
      // A new Google sign-in rotates the token without extending the password attempt window.
      update: data,
      select: { expiresAt: true },
    });
  });

  return { token, expiresAt };
}

export async function readGoogleLink(token?: string) {
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;

  const attempt = await prisma.googleLinkAttempt.findUnique({
    where: { tokenHash: hashToken(token), expiresAt: { gt: new Date() } },
    select: { email: true, destination: true, attempts: true },
  });
  if (!attempt) return null;

  return { email: attempt.email, destination: attempt.destination, limited: attempt.attempts >= maxAttempts };
}

export type GoogleLinkResult =
  | { status: "linked"; userId: string; sessionVersion: number; role: Role; destination: string | null }
  | { status: "expired" | "incorrect" | "limited" | "conflict" };

export async function confirmGoogleLink(token: string | undefined, password: string): Promise<GoogleLinkResult> {
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return { status: "expired" };

  const tokenHash = hashToken(token);
  const attempt = await prisma.googleLinkAttempt.findUnique({
    where: { tokenHash, expiresAt: { gt: new Date() } },
    include: {
      user: { select: { email: true, role: true, googleId: true, passwordHash: true, sessionVersion: true } },
    },
  });
  if (!attempt) return { status: "expired" };
  if (attempt.attempts >= maxAttempts) return { status: "limited" };

  const user = attempt.user;
  const passwordHash = user.passwordHash;
  if (!passwordHash || user.googleId || user.sessionVersion !== attempt.sessionVersion || user.email !== attempt.email) {
    return { status: "conflict" };
  }

  const reserved = await prisma.googleLinkAttempt.updateMany({
    where: { tokenHash, expiresAt: { gt: new Date() }, attempts: { lt: maxAttempts } },
    data: { attempts: { increment: 1 } },
  });
  if (reserved.count === 0) return { status: "expired" };
  if (!(await verifyPassword(password, passwordHash))) return { status: "incorrect" };

  try {
    return await prisma.$transaction(async (tx): Promise<GoogleLinkResult> => {
      const consumed = await tx.googleLinkAttempt.deleteMany({
        where: { tokenHash, expiresAt: { gt: new Date() } },
      });
      if (consumed.count === 0) return { status: "expired" };

      const linked = await tx.user.updateMany({
        where: {
          id: attempt.userId,
          email: attempt.email,
          sessionVersion: attempt.sessionVersion,
          passwordHash,
          googleId: null,
        },
        data: { googleId: attempt.googleId },
      });
      if (linked.count === 0) return { status: "conflict" };

      return {
        status: "linked",
        userId: attempt.userId,
        role: user.role,
        sessionVersion: attempt.sessionVersion,
        destination: attempt.destination,
      };
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { status: "conflict" };
    }
    throw error;
  }
}
