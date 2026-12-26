import { redirect } from "next/navigation";
import { loginHref, type AuthQuery } from "@/lib/auth-navigation";

export default async function LegacyLoginPage({
  searchParams,
}: {
  searchParams: Promise<AuthQuery>;
}) {
  redirect(loginHref(await searchParams));
}
