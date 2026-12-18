import "dotenv/config";
import { hashPassword } from "../lib/password";
import { prisma } from "../lib/prisma";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !password || password.length < 12 || password.length > 128) {
    throw new Error("Set ADMIN_EMAIL and a 12–128 character ADMIN_PASSWORD.");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error("An account already uses ADMIN_EMAIL.");
  await prisma.user.create({
    data: { email, role: "ADMIN", passwordHash: await hashPassword(password) },
  });
  console.log("Admin account created.");
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Admin creation failed.");
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
