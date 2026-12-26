import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  const url = databaseUrl ? new URL(databaseUrl) : undefined;
  if (!url || !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    || url.searchParams.has("host") || url.searchParams.has("hostaddr")) {
    throw new Error("This command requires a local DATABASE_URL.");
  }
  if (!process.stdin.isTTY) throw new Error("Run this command in an interactive terminal.");

  const { isResetPassword, passwordChangeData, resetEmail } = await import("../lib/password-reset");
  const email = resetEmail(process.argv[2]);
  if (!email) throw new Error("Usage: npm run reset-password -- customer@example.com");

  const { prisma } = await import("../lib/prisma");
  try {
    const user = await prisma.user.findUnique({
      where: { email, passwordHash: { not: null } },
      select: { id: true, sessionVersion: true },
    });
    if (!user) throw new Error("No local password account matches that email.");

    const output = new Writable({
      write(_chunk, _encoding, done) {
        done();
      },
    });
    const prompt = createInterface({ input: process.stdin, output, terminal: true });
    const abort = new AbortController();
    prompt.on("SIGINT", () => abort.abort());

    let password: string;
    let confirmation: string;
    try {
      process.stderr.write("New password (12–128 characters): ");
      password = await prompt.question("", { signal: abort.signal });
      process.stderr.write("\nConfirm new password: ");
      confirmation = await prompt.question("", { signal: abort.signal });
    } finally {
      prompt.close();
      process.stderr.write("\n");
    }
    if (!isResetPassword(password)) throw new Error("Use a 12–128 character password.");
    if (password !== confirmation) throw new Error("The passwords must match.");

    const { count } = await prisma.user.updateMany({
      where: { id: user.id, sessionVersion: user.sessionVersion, passwordHash: { not: null } },
      data: await passwordChangeData(password),
    });
    if (count !== 1) throw new Error("The account changed while you were entering the password. Try again.");
    console.log("Password updated. Sign in with the new password.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Local password reset failed.";
  console.error(message);
  process.exitCode = 1;
});
