import { SignJWT, jwtVerify } from "jose";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { cache } from "react";
import { prisma } from "@/lib/prisma";

export const sessionCookie = "fuzzy-kids-session";
const issuer = "fuzzy-kids";
const sessionSeconds = 60 * 60 * 24;

function sessionKey() {
  const key = new TextEncoder().encode(process.env.AUTH_SECRET ?? "");
  if (key.length < 32) throw new Error("AUTH_SECRET must be at least 32 bytes");
  return key;
}

export async function createSession(userId: string, sessionVersion: number) {
  const token = await new SignJWT({ sessionVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(issuer)
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + sessionSeconds)
    .sign(sessionKey());

  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionSeconds,
  });
}

export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) return null;

  const key = sessionKey();
  let userId: string | undefined;
  let version: unknown;
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer,
      requiredClaims: ["exp", "sub"],
    });
    userId = payload.sub;
    version = payload.sessionVersion === undefined ? 0 : payload.sessionVersion;
  } catch {
    return null;
  }

  if (!userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true, sessionVersion: true },
  });
  if (!user || user.sessionVersion !== version) return null;

  return { id: user.id, email: user.email, role: user.role };
});

export async function productWriteDenied(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const url = new URL(request.url);
  const host = request.headers.get("host");
  const expectedOrigin = process.env.APP_ORIGIN || (host ? `${url.protocol}//${host}` : url.origin);
  if (user.role !== "ADMIN" || origin !== expectedOrigin || (fetchSite && fetchSite !== "same-origin")) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
}

export async function requireAdmin(destination: string) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(destination)}`);
  if (user.role !== "ADMIN") redirect("/orders");
  return user;
}
