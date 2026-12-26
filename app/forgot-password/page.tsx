import type { Metadata } from "next";
import AccountFormCard from "@/components/auth/AccountFormCard";
import { ForgotPasswordForm } from "@/components/auth/PasswordRecoveryForms";
import { authDestination, loginHref } from "@/lib/auth-navigation";

export const metadata: Metadata = { title: "Forgot password | Fuzzy Kids" };

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const next = authDestination((await searchParams).next);

  return (
    <AccountFormCard
      title="Forgot your password?"
      description="Enter the email address you use to sign in."
      backHref={loginHref({ next })}
      backLabel="Back to sign in"
    >
      <ForgotPasswordForm next={next} />
    </AccountFormCard>
  );
}
