import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { hashResetToken } from "@/lib/password-reset";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { passwordPolicyError } from "@/lib/security";

const WINDOW_MS = 15 * 60 * 1000;

function fail(error: string, code: string, status: number, init?: ResponseInit) {
  return NextResponse.json({ error, code }, { status, ...init });
}

export async function POST(req: Request) {
  const limited = rateLimit({
    key: `reset-password:ip:${clientIp(req)}`,
    limit: 10,
    windowMs: WINDOW_MS,
  });
  if (!limited.ok) {
    return fail("Too many attempts. Try again later.", "too_many", 429, {
      headers: { "Retry-After": String(limited.retryAfterSec) },
    });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request", "generic", 400);
  }
  const token = String(body.token ?? "");
  const newPassword = String(body.newPassword ?? "");
  if (!token || token.length > 200) {
    return fail("Reset link is invalid or expired", "invalid_token", 400);
  }
  const passwordError = passwordPolicyError(newPassword);
  if (passwordError) return fail(passwordError, "password_too_short", 400);

  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashResetToken(token) },
    include: { user: true },
  });
  if (
    !record ||
    record.usedAt ||
    record.expiresAt <= new Date() ||
    record.user.disabledAt ||
    record.user.deletedAt
  ) {
    return fail("Reset link is invalid or expired", "invalid_token", 400);
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  const consumed = await prisma.$transaction(async (tx) => {
    // Single-use even under concurrent submits: only one update can match.
    const claim = await tx.passwordResetToken.updateMany({
      where: { id: record.id, usedAt: null },
      data: { usedAt: new Date() },
    });
    if (claim.count !== 1) return false;
    await tx.user.update({
      where: { id: record.userId },
      data: {
        passwordHash,
        mustChangePassword: false,
        sessionVersion: { increment: 1 },
      },
    });
    await tx.passwordResetToken.deleteMany({
      where: { userId: record.userId, usedAt: null },
    });
    return true;
  });
  if (!consumed) {
    return fail("Reset link is invalid or expired", "invalid_token", 400);
  }
  return NextResponse.json({ ok: true });
}
