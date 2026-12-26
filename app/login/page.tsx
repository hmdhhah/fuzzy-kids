import AuthModal from "@/components/auth/AuthModal";
import type { AuthQuery } from "@/lib/auth-navigation";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<AuthQuery>;
}) {
  return (
    <main className="storefront-split-background min-h-dvh">
      <AuthModal query={await searchParams} />
    </main>
  );
}
