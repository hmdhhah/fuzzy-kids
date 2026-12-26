"use client";

import Link from "next/link";
import { useActionState } from "react";
import { completeGoogleLink } from "@/app/actions/google-link";

export default function GoogleLinkForm({ email, next }: { email: string; next?: string }) {
  const [error, submit, pending] = useActionState(completeGoogleLink, null);

  return (
    <form action={submit} className="grid gap-4">
      <input type="hidden" name="email" autoComplete="username" value={email} />
      <label className="block text-sm font-medium">
        Fuzzy Kids password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          maxLength={128}
          className="mt-1.5 block w-full rounded-xl border border-stone-300 px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--pink-dark)]"
        />
      </label>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <Link
        href={{ pathname: "/forgot-password", query: next ? { next } : undefined }}
        className="w-fit text-sm font-semibold underline underline-offset-4"
      >
        Forgot password?
      </Link>
      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-xl bg-[#FDCBD0] px-4 py-2.5 font-semibold hover:bg-[#F6B4BE] disabled:opacity-60"
      >
        {pending ? "Linking…" : "Link Google and sign in"}
      </button>
    </form>
  );
}
