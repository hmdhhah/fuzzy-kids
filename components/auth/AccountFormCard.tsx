import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "@/components/Logo";

export default function AccountFormCard({
  title,
  description,
  backHref,
  backLabel,
  children,
}: {
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
  children: ReactNode;
}) {
  return (
    <main className="storefront-split-background grid min-h-dvh place-items-center px-4 py-10 text-[var(--ink)]">
      <section aria-labelledby="account-form-title" className="grid w-full max-w-md gap-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <header className="space-y-2 text-center">
          <Logo />
          <h1 id="account-form-title" className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm text-stone-600">{description}</p>
        </header>
        {children}
        <Link href={backHref} className="justify-self-center text-sm font-semibold underline underline-offset-4">
          {backLabel}
        </Link>
      </section>
    </main>
  );
}
