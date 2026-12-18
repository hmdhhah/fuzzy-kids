import Link from "next/link";
import { submitCredentials } from "@/app/actions/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; next?: string; error?: string }>;
}) {
  const { mode, next, error } = await searchParams;
  const signup = mode === "signup";
  const query = new URLSearchParams({ mode: signup ? "login" : "signup" });
  if (next) query.set("next", next);
  const errorMessage = error === "exists"
    ? "An account already exists for that email."
    : error === "credentials"
      ? "Email or password is incorrect."
      : "Enter a valid email and password.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form
        action={submitCredentials}
        className="w-full max-w-sm space-y-5 rounded-xl border bg-white p-8 shadow-sm"
      >
        <input type="hidden" name="mode" value={signup ? "signup" : "login"} />
        <input type="hidden" name="next" value={next ?? ""} />
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-pink-600">
            Fuzzy Kids
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            {signup ? "Create an account" : "Sign in"}
          </h1>
        </div>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </span>
          <input
            name="email"
            type="email"
            autoComplete="username"
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">
            Password
          </span>
          <input
            name="password"
            type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            minLength={signup ? 12 : undefined}
            maxLength={128}
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        {signup && <p className="text-sm text-gray-600">Use at least 12 characters.</p>}
        {error && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}

        <button
          type="submit"
          className="w-full rounded-lg bg-pink-600 px-4 py-2 font-medium text-white hover:bg-pink-700"
        >
          {signup ? "Create account" : "Sign in"}
        </button>
        <Link href={`/login?${query}`} className="block text-sm underline">
          {signup ? "Already have an account? Sign in" : "Create a customer account"}
        </Link>
      </form>
    </main>
  );
}