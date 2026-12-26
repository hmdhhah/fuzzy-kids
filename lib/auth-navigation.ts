import type { Role } from "@prisma/client";

export type AuthMode = "login" | "signup";

export type AuthQuery = {
  mode?: string | string[];
  next?: string | string[];
  error?: string | string[];
  status?: string | string[];
};

export function authDestination(value: unknown, role?: Role) {
  if (typeof value !== "string" || value.length > 180) return undefined;
  if (value === "/cart" || value === "/orders") return value;

  if (role !== "CUSTOMER" && /^\/admin(?:\/[a-zA-Z0-9_-]+)*$/.test(value)) {
    return value;
  }
}

export function loginHref({ mode, next, error, status }: AuthQuery) {
  const params = new URLSearchParams();
  const destination = authDestination(next);
  if (mode === "signup") params.set("mode", mode);
  if (destination) params.set("next", destination);
  if (typeof error === "string") params.set("error", error);
  if (status === "password-reset") params.set("status", status);

  const query = params.toString();
  return query ? `/login?${query}` : "/login";
}
