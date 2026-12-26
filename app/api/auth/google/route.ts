import { randomBytes } from "node:crypto";
import { CodeChallengeMethod } from "google-auth-library";
import { type NextRequest, NextResponse } from "next/server";
import { authDestination } from "@/lib/auth-navigation";
import { googleAttemptCookie, googleClient } from "@/lib/google";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const mode = params.get("mode") === "signup" ? "signup" : "login";
  const next = authDestination(params.get("next"));
  const state = randomBytes(32).toString("hex");
  const { codeChallenge, codeVerifier } = await googleClient.generateCodeVerifierAsync();

  const url = googleClient.generateAuthUrl({
    scope: ["openid", "email", "profile"],
    prompt: "select_account",
    state,
    code_challenge_method: CodeChallengeMethod.S256,
    code_challenge: codeChallenge,
  });

  const response = NextResponse.redirect(url);

  response.cookies.set(googleAttemptCookie, JSON.stringify({ state, codeVerifier, mode, next }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });
  response.headers.set("Cache-Control", "no-store");

  return response;
}
