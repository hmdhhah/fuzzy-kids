import { Prisma } from "@prisma/client";
import { gaxios } from "google-auth-library";
import { googleAttemptCookie, googleClient, readGoogleAttempt } from "@/lib/google";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { authDestination, loginHref } from "@/lib/auth-navigation";
import { beginGoogleLink, googleLinkCookie } from "@/lib/google-link";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const code = params.get("code");
  const state = params.get("state");

  const savedAttempt = readGoogleAttempt(request.cookies.get(googleAttemptCookie)?.value);
  const attempt = state && state === savedAttempt?.state ? savedAttempt : undefined;

  const redirectFromCallback = (path: string) => {
    const response = NextResponse.redirect(new URL(path, request.url));
    if (attempt) response.cookies.delete(googleAttemptCookie);
    response.headers.set("Cache-Control", "no-store");
    return response;
  };

  const fail = (error: string) =>
    redirectFromCallback(loginHref({ mode: attempt?.mode, next: attempt?.next, error }));

  if (!code || !attempt) {
    return fail("invalid_oauth");
  }

  let step = "token exchange";
  try {
    const { tokens } = await googleClient.getToken({
      code,
      codeVerifier: attempt.codeVerifier,
    });

    if (!tokens.id_token) {
      return fail("missing_token");
    }

    step = "ID token verification";
    const ticket = await googleClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const profile = ticket.getPayload();

    if (!profile?.sub || !profile.email || !profile.email_verified) {
      return fail("unverified_email");
    }

    step = "user lookup";
    const email = profile.email.trim().toLowerCase();
    let user = await prisma.user.findUnique({
      where: { googleId: profile.sub },
    });

    if (!user) {
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        if (existingUser.googleId || !existingUser.passwordHash) {
          return fail("google_account_conflict");
        }

        step = "account link creation";
        const { token, expiresAt } = await beginGoogleLink(existingUser, profile.sub, attempt.next);
        const response = redirectFromCallback("/link-google");
        response.cookies.set(googleLinkCookie, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          expires: expiresAt,
        });
        return response;
      }

      step = "user creation";
      user = await prisma.user.create({
        data: {
          email,
          googleId: profile.sub,
          image: profile.picture,
        },
      });
    }

    step = "session creation";
    await createSession(user.id, user.sessionVersion);

    const next = authDestination(attempt.next, user.role);
    const response = redirectFromCallback(next ?? "/");
    response.cookies.delete(googleLinkCookie);
    return response;
  } catch (error) {
    const providerResponse = error instanceof gaxios.GaxiosError ? error.response : undefined;
    const providerData = providerResponse?.data as { error?: unknown } | undefined;

    if (step === "token exchange" && providerData?.error === "invalid_grant") {
      return fail("invalid_oauth");
    }

    console.error("Google sign-in callback failed.", {
      step,
      providerStatus: providerResponse?.status,
      prismaCode: error instanceof Prisma.PrismaClientKnownRequestError ? error.code : undefined,
    });
    return fail("google_auth_failed");
  }
}
