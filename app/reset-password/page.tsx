import type { Metadata } from "next";
import AccountFormCard from "@/components/auth/AccountFormCard";
import { ResetPasswordForm } from "@/components/auth/PasswordRecoveryForms";
import { authDestination } from "@/lib/auth-navigation";

export const metadata: Metadata = {
  title: "Reset password | Fuzzy Kids",
  referrer: "no-referrer",
  robots: { index: false },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const next = authDestination((await searchParams).next);
  const query = next ? "?" + new URLSearchParams({ next }) : "";

  return (
    <AccountFormCard
      title="Choose a new password"
      description="Use 12 to 128 characters."
      backHref={"/forgot-password" + query}
      backLabel="Request a new link"
    >
      <ResetPasswordForm next={next} />
    </AccountFormCard>
  );
}
