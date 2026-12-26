import AuthModal from "@/components/auth/AuthModal";
import type { AuthQuery } from "@/lib/auth-navigation";

export default async function InterceptedLogin({
  searchParams,
}: {
  searchParams: Promise<AuthQuery>;
}) {
  return <AuthModal query={await searchParams} intercepted />;
}
