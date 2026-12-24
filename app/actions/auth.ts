"use server";

import { Prisma } from "@prisma/client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, sessionCookie } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";

export async function submitCredentials(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const mode = formData.get("mode") === "signup" ? "signup" : "login";
  const next = formData.get("next");
  const adminDestination = next === "/admin" || next === "/admin/products" || next === "/admin/orders";
  const destination = adminDestination || next === "/cart" || next === "/orders" ? next : undefined;

  function fail(error: string): never {
    const query = new URLSearchParams({ mode, error });
    if (destination) query.set("next", destination);
    redirect(`/login?${query}`);
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !password || password.length > 128 || (mode === "signup" && password.length < 12)) {
    fail("invalid");
  }

  let user;
  if (mode === "signup") {
    try {
      user = await prisma.user.create({
        data: { email, passwordHash: await hashPassword(password) },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        fail("exists");
      }
      throw error;
    }
  } else {
    user = await prisma.user.findUnique({ where: { email } });
    const fallback = `${"0".repeat(32)}:${"0".repeat(128)}`;
    const valid = await verifyPassword(password, user?.passwordHash ?? fallback);
    if (!user || !valid) return fail("credentials");
  }

  await createSession(user.id);
  if (destination && (!adminDestination || user.role === "ADMIN")) {
    redirect(destination);
  }
  redirect(user.role === "ADMIN" ? "/admin" : "/orders");
}

export async function logout() {
  (await cookies()).delete(sessionCookie);
  redirect("/");
}
