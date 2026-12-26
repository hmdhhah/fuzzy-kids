import type { Metadata } from "next";
import { cookies } from "next/headers";
import AccountFormCard from "@/components/auth/AccountFormCard";
import GoogleLinkForm from "@/components/auth/GoogleLinkForm";
import { authDestination, loginHref } from "@/lib/auth-navigation";
import { googleLinkCookie, readGoogleLink } from "@/lib/google-link";

export const metadata: Metadata = { title: "Link Google | Fuzzy Kids", robots: { index: false } };

export default async function LinkGooglePage() {
  const attempt = await readGoogleLink((await cookies()).get(googleLinkCookie)?.value);
  const next = authDestination(attempt?.destination);

  return (
    <AccountFormCard
      title="Link your Google account"
      description={attempt ? `Confirm your Fuzzy Kids password for ${attempt.email}.` : "This request expired. Start again with Continue with Google."}
      backHref={loginHref({ next })}
      backLabel="Back to sign in"
    >
      {attempt?.limited && (
        <p role="alert" className="text-center text-sm text-red-800">
          Too many password attempts. Wait a few minutes and start again.
        </p>
      )}
      {attempt && !attempt.limited && <GoogleLinkForm email={attempt.email} next={next} />}
    </AccountFormCard>
  );
}
