"use server";

import { cookies } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import { createSession } from "@/lib/auth";
import { authDestination } from "@/lib/auth-navigation";
import { confirmGoogleLink, googleLinkCookie } from "@/lib/google-link";

const messages = {
  expired: "This request expired. Start again with Continue with Google.",
  incorrect: "That password is incorrect. Try again.",
  limited: "Too many password attempts. Wait a few minutes and start again.",
  conflict: "This Google account cannot be linked. Sign in to Fuzzy Kids with your password.",
};

export async function completeGoogleLink(_previous: string | null, form: FormData): Promise<string | null> {
  const password = form.get("password");
  if (typeof password !== "string" || !password || password.length > 128) {
    return "Enter your Fuzzy Kids password.";
  }

  const jar = await cookies();
  const result = await confirmGoogleLink(jar.get(googleLinkCookie)?.value, password);
  if (result.status !== "linked") {
    if (result.status === "expired" || result.status === "conflict") jar.delete(googleLinkCookie);
    return messages[result.status];
  }

  jar.delete(googleLinkCookie);
  await createSession(result.userId, result.sessionVersion);
  redirect(authDestination(result.destination, result.role) ?? "/", RedirectType.replace);
}
