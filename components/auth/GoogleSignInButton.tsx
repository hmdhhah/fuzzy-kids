import type { AuthMode } from "@/lib/auth-navigation";

export default function GoogleSignInButton({
  mode,
  next,
}: {
  mode: AuthMode;
  next?: string;
}) {
  const params = new URLSearchParams({ mode });
  if (next) params.set("next", next);

  return (
    <a
      href={"/api/auth/google?" + params}
      className="flex min-h-11 w-full items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-2.5 font-semibold hover:bg-stone-50"
    >
      Continue with Google
    </a>
  );
}
