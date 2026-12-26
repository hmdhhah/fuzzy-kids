"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import { submitCredentials } from "@/app/actions/auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { authDestination, loginHref, type AuthQuery } from "@/lib/auth-navigation";
import GoogleSignInButton from "./GoogleSignInButton";
import Logo from "../Logo";

const messages = new Map([
  ["exists", "An account already exists for this email."],
  ["credentials", "Email or password is incorrect."],
  ["invalid", "Check your email address and password."],
  ["invalid_oauth", "Google sign-in was cancelled or expired. Try again."],
  ["unverified_email", "Use a Google account with a verified email address."],
  ["google_account_conflict", "This Google account does not match the one linked to your Fuzzy Kids account."],
  ["missing_token", "Google sign-in could not be completed. Try again."],
  ["google_auth_failed", "Google sign-in could not be completed. Try again."],
]);

const fieldClass =
  "mt-1.5 block w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--pink-dark)]";

function SubmitButton({ signup }: { signup: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-11 w-full rounded-xl bg-[#FDCBD0] px-4 py-2.5 font-semibold hover:bg-[#F6B4BE] disabled:opacity-60"
    >
      {pending ? "Please wait…" : signup ? "Create account" : "Sign in"}
    </button>
  );
}

export default function AuthModal({
  query,
  intercepted = false,
}: {
  query: AuthQuery;
  intercepted?: boolean;
}) {
  const router = useRouter();
  const signup = query.mode === "signup";
  const next = authDestination(query.next);
  const message = typeof query.error === "string" ? messages.get(query.error) : undefined;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (open) return;
        if (intercepted) router.back();
        else router.replace("/");
      }}
    >
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-3xl bg-white p-6 text-[var(--ink)] shadow-xl sm:max-w-md sm:p-8">
        <DialogHeader className="text-center">
          <Logo />
          <DialogTitle className="text-2xl font-semibold">
            {signup ? "Create an account" : "Sign in"}
          </DialogTitle>
        </DialogHeader>

        {query.status === "password-reset" && (
          <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-green-900">
            Password updated. Sign in with your new password.
          </p>
        )}

        {message && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-red-800">
            {message}
          </p>
        )}

        <GoogleSignInButton mode={signup ? "signup" : "login"} next={next} />

        <div className="flex items-center gap-3 text-stone-600">
          <span aria-hidden="true" className="h-px flex-1 bg-stone-200" />
          <span>or continue with email</span>
          <span aria-hidden="true" className="h-px flex-1 bg-stone-200" />
        </div>

        <form key={signup ? "signup" : "login"} action={submitCredentials} className="grid gap-4">
          <input type="hidden" name="mode" value={signup ? "signup" : "login"} />
          {next && <input type="hidden" name="next" value={next} />}

          <label className="block font-medium">
            Email
            <input
              className={fieldClass}
              type="email"
              name="email"
              autoComplete="username"
              maxLength={254}
              required
            />
          </label>

          <div>
            <label className="block font-medium">
              Password
              <input
                className={fieldClass}
                type="password"
                name="password"
                autoComplete={signup ? "new-password" : "current-password"}
                aria-describedby={signup ? "signup-password-help" : undefined}
                minLength={signup ? 12 : undefined}
                maxLength={128}
                required
              />
            </label>
            {signup && <p id="signup-password-help" className="mt-1 text-stone-600">At least 12 characters.</p>}
          </div>

          {!signup && (
            <Link
              href={{ pathname: "/forgot-password", query: next ? { next } : undefined }}
              className="w-fit text-sm font-semibold underline underline-offset-4"
            >
              Forgot password?
            </Link>
          )}

          <SubmitButton signup={signup} />
        </form>

        <p className="text-center">
          {signup ? "Already have an account?" : "New to Fuzzy Kids?"}{" "}
          <Link
            href={loginHref({ mode: signup ? "login" : "signup", next })}
            className="font-semibold underline underline-offset-4"
            replace
            scroll={false}
          >
            {signup ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </DialogContent>
    </Dialog>
  );
}
