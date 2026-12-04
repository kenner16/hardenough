import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import {
  adminError,
  auditAdminAction,
  guardAdmin,
} from "@/lib/admin-users";
import { sendPasswordResetEmail } from "@/lib/email";
import {
  RESET_TOKEN_TTL_MS,
  generatePassword,
  newResetToken,
} from "@/lib/password-reset";
import { passwordPolicyError } from "@/lib/security";

type Params = { params: Promise<{ id: string }> };

export async function POST(req: Request, { params }: Params) {
  const guard = await guardAdmin("password", 30);
  if ("response" in guard) return guard.response;
  const { session } = guard;
  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return adminError("Invalid request", "generic", 400);
  }
  const mode = body.mode;
  if (mode !== "set" && mode !== "link") {
    return adminError("Invalid mode", "invalid_mode", 400);
  }

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) return adminError("User not found", "not_found", 404);
  if (target.deletedAt) {
    return adminError("Account is anonymized", "user_deleted", 409);
  }

  if (mode === "set") {
    const provided = typeof body.password === "string" ? body.password : "";
    const generated = !provided;
    const password = generated ? generatePassword() : provided;
    const policyError = passwordPolicyError(password);
    if (policyError) {
      return adminError(policyError, "password_too_short", 400);
    }
    const forceChange = body.forceChange !== false;
    await prisma.$transaction([
      prisma.user.update({
        where: { id: target.id },
        data: {
          passwordHash: await bcrypt.hash(password, 12),
          mustChangePassword: forceChange,
          sessionVersion: { increment: 1 },
        },
      }),
      prisma.passwordResetToken.deleteMany({ where: { userId: target.id } }),
    ]);
    auditAdminAction(session, "password.set", target.id, { forceChange });
    return NextResponse.json({
      ok: true,
      forceChange,
      generatedPassword: generated ? password : undefined,
    });
  }

  const { token, tokenHash } = newResetToken();
  const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);
  await prisma.$transaction([
    prisma.passwordResetToken.deleteMany({
      where: { userId: target.id, usedAt: null },
    }),
    prisma.passwordResetToken.create({
      data: {
        userId: target.id,
        tokenHash,
        expiresAt,
        createdById: session.userId,
      },
    }),
  ]);

  let email: { sent: boolean; error?: string } | undefined;
  if (body.sendEmail === true) {
    const result = await sendPasswordResetEmail({
      to: target.email,
      name: target.name,
      token,
    });
    email = result.ok ? { sent: true } : { sent: false, error: result.error };
  }
  auditAdminAction(session, "password.reset_link", target.id, {
    emailed: email?.sent ?? false,
  });
  return NextResponse.json({
    ok: true,
    resetPath: `/reset-password?token=${token}`,
    expiresAt,
    email,
  });
}
