import { OAuth2Client } from "google-auth-library";
import { authDestination, type AuthMode } from "@/lib/auth-navigation";

export const googleAttemptCookie = "google_oauth_state";

type GoogleAttempt = {
  state: string;
  codeVerifier: string;
  mode: AuthMode;
  next?: string;
};

export const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  `${process.env.APP_URL}/api/auth/google/callback`
);

export function readGoogleAttempt(value?: string): GoogleAttempt | undefined {
  if (!value) return undefined;

  try {
    const attempt = JSON.parse(value) as Partial<GoogleAttempt> | null;
    if (typeof attempt?.state !== "string" || typeof attempt.codeVerifier !== "string") {
      return undefined;
    }

    return {
      state: attempt.state,
      codeVerifier: attempt.codeVerifier,
      mode: attempt.mode === "signup" ? "signup" : "login",
      next: authDestination(attempt.next),
    };
  } catch {
    return undefined;
  }
}
