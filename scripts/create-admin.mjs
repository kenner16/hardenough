/**
 * Create (or grant ADMIN to) a user without touching any other data.
 * Passwords never live in git: supply ADMIN_PASSWORD via env, or use --generate
 * to create a strong one-time password that is printed once to stdout.
 *
 * Usage:
 *   ADMIN_EMAIL=you@example.com node scripts/create-admin.mjs --generate
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='...' node scripts/create-admin.mjs
 *   Existing user: roles are added; password only changes with --reset-password.
 * Optional: ADMIN_NAME (default "Administrator").
 */
import { randomBytes } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_LEN = 12;
const args = new Set(process.argv.slice(2));
const prisma = new PrismaClient();

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    fail("Set ADMIN_EMAIL to a valid email address.");
  }
  const name = (process.env.ADMIN_NAME ?? "").trim() || "Administrator";

  let password = process.env.ADMIN_PASSWORD ?? "";
  let generated = false;
  if (!password && args.has("--generate")) {
    password = randomBytes(18).toString("base64url");
    generated = true;
  }

  let passwordApplied = false;
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    await prisma.userRole.upsert({
      where: { userId_role: { userId: existing.id, role: "ADMIN" } },
      create: { userId: existing.id, role: "ADMIN" },
      update: {},
    });
    if (args.has("--reset-password")) {
      if (password.length < MIN_LEN) {
        fail(`Provide ADMIN_PASSWORD (>= ${MIN_LEN} chars) or --generate with --reset-password.`);
      }
      await prisma.user.update({
        where: { id: existing.id },
        data: { passwordHash: await bcrypt.hash(password, 12) },
      });
      passwordApplied = true;
      console.log(`Password reset for ${email}.`);
    }
    console.log(`${email} has the ADMIN role.`);
  } else {
    if (password.length < MIN_LEN) {
      fail(`Provide ADMIN_PASSWORD (>= ${MIN_LEN} chars) or pass --generate.`);
    }
    await prisma.user.create({
      data: {
        email,
        name,
        passwordHash: await bcrypt.hash(password, 12),
        roles: { create: [{ role: "ADMIN" }] },
      },
    });
    passwordApplied = true;
    console.log(`Created admin ${email}.`);
  }

  if (generated && passwordApplied) {
    console.log(`One-time password (store it now, change after first login): ${password}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
