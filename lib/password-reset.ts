import { createHash, randomBytes } from "node:crypto";
import { hashPassword } from "./password";
import { prisma } from "./prisma";

const resetMinutes = 15;
const requestCooldownMs = 60_000;

export function resetEmail(value: unknown) {
  if (typeof value !== "string") return undefined;
  const email = value.trim().toLowerCase();
  if (email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return email;
}

export function isResetPassword(value: unknown): value is string {
  return typeof value === "string" && value.length >= 12 && value.length <= 128;
}

type ResetMail = { apiKey: string; from: string; origin: string };

export function resetMailConfig(): ResetMail | undefined {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.PASSWORD_RESET_FROM_EMAIL?.trim();
  const appUrl = process.env.APP_URL;
  if (!apiKey || !from || !appUrl) return undefined;

  try {
    const url = new URL(appUrl);
    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    const allowedProtocol = url.protocol === "https:" || (loopback && url.protocol === "http:");
    if (!allowedProtocol || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      return undefined;
    }

    return { apiKey, from, origin: url.origin };
  } catch {
    return undefined;
  }
}

async function sendEmail(mail: ResetMail, to: string, subject: string, text: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${mail.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: mail.from, to: [to], subject, text }),
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) throw new Error("Password recovery email delivery failed.");
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function sendPasswordReset(email: string, mail: ResetMail, next?: string) {
  const now = new Date();
  const token = randomBytes(32).toString("hex");
  const { count } = await prisma.user.updateMany({
    where: {
      email,
      passwordHash: { not: null },
      OR: [
        { passwordResetRequestedAt: null },
        { passwordResetRequestedAt: { lte: new Date(now.getTime() - requestCooldownMs) } },
      ],
    },
    data: {
      passwordResetTokenHash: hashToken(token),
      passwordResetRequestedAt: now,
      passwordResetExpiresAt: new Date(now.getTime() + resetMinutes * 60_000),
    },
  });
  if (count === 0) return;

  const link = new URL("/reset-password", mail.origin);
  if (next) link.searchParams.set("next", next);
  link.hash = new URLSearchParams({ token }).toString();

  await sendEmail(
    mail,
    email,
    "Reset your Fuzzy Kids password",
    `Use this link to choose a new password for your Fuzzy Kids account:\n\n${link}\n\nIt expires in ${resetMinutes} minutes. If you did not request a reset, you can ignore this email.`,
  );
}

export async function passwordChangeData(password: string) {
  return {
    passwordHash: await hashPassword(password),
    passwordResetTokenHash: null,
    passwordResetExpiresAt: null,
    passwordResetRequestedAt: null,
    sessionVersion: { increment: 1 },
  };
}

export async function redeemPasswordReset(token: unknown, password: string) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return undefined;
  const passwordResetTokenHash = hashToken(token);
  const user = await prisma.user.findUnique({
    where: {
      passwordResetTokenHash,
      passwordResetExpiresAt: { gt: new Date() },
      passwordHash: { not: null },
    },
    select: { id: true, email: true },
  });
  if (!user) return undefined;

  const data = await passwordChangeData(password);
  const { count } = await prisma.user.updateMany({
    where: {
      id: user.id,
      passwordResetTokenHash,
      passwordResetExpiresAt: { gt: new Date() },
      passwordHash: { not: null },
    },
    data,
  });
  if (count === 1) return user.email;
}

export async function sendPasswordChangedNotice(email: string, mail: ResetMail) {
  await sendEmail(
    mail,
    email,
    "Your Fuzzy Kids password was changed",
    "Your Fuzzy Kids password was changed and existing sessions were signed out. If you did not make this change, contact Fuzzy Kids support.",
  );
}
