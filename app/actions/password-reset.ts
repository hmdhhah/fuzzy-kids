"use server";

import { redirect, RedirectType } from "next/navigation";
import { after } from "next/server";
import { authDestination, loginHref } from "@/lib/auth-navigation";
import {
  isResetPassword,
  redeemPasswordReset,
  resetEmail,
  resetMailConfig,
  sendPasswordChangedNotice,
  sendPasswordReset,
} from "@/lib/password-reset";

type RecoveryState = { status: "error" | "success"; message: string } | null;

export async function requestPasswordReset(
  _previous: RecoveryState,
  form: FormData,
): Promise<RecoveryState> {
  const email = resetEmail(form.get("email"));
  if (!email) return { status: "error", message: "Enter a valid email address." };

  const mail = resetMailConfig();
  if (!mail) return { status: "error", message: "Password reset email is temporarily unavailable." };

  const next = authDestination(form.get("next"));
  after(async () => {
    try {
      await sendPasswordReset(email, mail, next);
    } catch {
      console.error("Unable to send a Fuzzy Kids password reset email.");
    }
  });

  return {
    status: "success",
    message: "If that email has an account with a password, a reset link will arrive shortly.",
  };
}

export async function completePasswordReset(
  _previous: RecoveryState,
  form: FormData,
): Promise<RecoveryState> {
  const password = form.get("password");
  if (!isResetPassword(password)) {
    return { status: "error", message: "Use 12 to 128 characters for your new password." };
  }
  if (password !== form.get("confirmPassword")) {
    return { status: "error", message: "The passwords must match." };
  }

  const email = await redeemPasswordReset(form.get("token"), password);
  if (!email) {
    return { status: "error", message: "This reset link has expired or has already been used." };
  }

  const mail = resetMailConfig();
  if (mail) {
    after(async () => {
      try {
        await sendPasswordChangedNotice(email, mail);
      } catch {
        console.error("Unable to send the Fuzzy Kids password change confirmation.");
      }
    });
  }

  redirect(
    loginHref({ next: authDestination(form.get("next")), status: "password-reset" }),
    RedirectType.replace,
  );
}
