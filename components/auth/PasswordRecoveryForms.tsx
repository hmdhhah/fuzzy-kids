"use client";

import { useActionState } from "react";
import { completePasswordReset, requestPasswordReset } from "@/app/actions/password-reset";

const fieldClass =
  "mt-1.5 block w-full rounded-xl border border-stone-300 px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--pink-dark)]";
const buttonClass =
  "min-h-11 w-full rounded-xl bg-[#FDCBD0] px-4 py-2.5 font-semibold hover:bg-[#F6B4BE] disabled:opacity-60";

export function ForgotPasswordForm({ next }: { next?: string }) {
  const [state, submit, pending] = useActionState(requestPasswordReset, null);

  return (
    <form action={submit} className="grid gap-4">
      {next && <input type="hidden" name="next" value={next} />}
      <label className="block text-sm font-medium">
        Email
        <input className={fieldClass} type="email" name="email" autoComplete="username" maxLength={254} required />
      </label>
      {state && (
        <p role={state.status === "error" ? "alert" : "status"} className="text-sm">
          {state.message}
        </p>
      )}
      <button className={buttonClass} type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}

export function ResetPasswordForm({ next }: { next?: string }) {
  const [state, reset, pending] = useActionState(completePasswordReset, null);

  return (
    <form
      className="grid gap-4"
      action={(form) => {
        const token = new URLSearchParams(window.location.hash.slice(1)).get("token");
        if (token) form.set("token", token);
        reset(form);
      }}
    >
      {next && <input type="hidden" name="next" value={next} />}
      <label className="block text-sm font-medium">
        New password
        <input
          className={fieldClass}
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
        />
      </label>
      <label className="block text-sm font-medium">
        Confirm new password
        <input
          className={fieldClass}
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
        />
      </label>
      {state && <p role="alert" className="text-sm text-red-800">{state.message}</p>}
      <button className={buttonClass} type="submit" disabled={pending}>
        {pending ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
