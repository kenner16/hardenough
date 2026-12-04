import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Prisma, type Role } from "@prisma/client";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { auditAdminAction, isRole } from "@/lib/admin-users";
import { sendAccountCreatedEmail } from "@/lib/email";
import { teacherAccessibleGroupIds } from "@/lib/groups";
import {
  NEW_USER_TOKEN_TTL_MS,
  generatePassword,
  newResetToken,
} from "@/lib/password-reset";
import { rateLimit } from "@/lib/rate-limit";
import { isValidEmail } from "@/lib/security";

function fail(error: string, code: string, status: number, init?: ResponseInit) {
  return NextResponse.json({ error, code }, { status, ...init });
}

/**
 * Admins create users with any roles; teachers only create students inside
 * groups they teach. The new account gets a random password (forced change)
 * plus a single-use link to choose their own; both are returned once.
 */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return fail("Unauthorized", "unauthorized", 401);
  if (!requireRole(session, ["ADMIN", "TEACHER"])) {
    return fail("Forbidden", "forbidden", 403);
  }
  const isAdmin = session.activeRole === "ADMIN";

  const limited = rateLimit({
    key: `create-user:${session.userId}`,
    limit: 60,
    windowMs: 15 * 60 * 1000,
  });
  if (!limited.ok) {
    return fail("Too many requests. Try again later.", "too_many", 429, {
      headers: { "Retry-After": String(limited.retryAfterSec) },
    });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request", "generic", 400);
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "")
    .trim()
    .toLowerCase();
  if (name.length < 2 || name.length > 100) {
    return fail("Name must be 2-100 characters", "invalid_name", 400);
  }
  if (!isValidEmail(email)) {
    return fail("Enter a valid email", "invalid_email", 400);
  }

  let roles: Role[] = ["STUDENT"];
  if (body.roles !== undefined) {
    const requested = Array.isArray(body.roles) ? body.roles : [];
    if (!requested.every(isRole) || requested.length === 0) {
      return fail("Select at least one role", "roles_required", 400);
    }
    roles = [...new Set(requested as Role[])];
  }
  if (!isAdmin && (roles.length !== 1 || roles[0] !== "STUDENT")) {
    return fail("Forbidden", "forbidden", 403);
  }

  const needsStudent = roles.includes("STUDENT");
  const groupId = typeof body.groupId === "string" ? body.groupId : "";
  if (needsStudent) {
    if (!groupId) return fail("Group is required", "group_required", 400);
    if (!isAdmin) {
      const allowed = await teacherAccessibleGroupIds(session.userId);
      if (!allowed.includes(groupId)) {
        return fail("Forbidden", "forbidden", 403);
      }
    }
    const group = await prisma.studentGroup.findUnique({
      where: { id: groupId },
      select: { id: true },
    });
    if (!group) return fail("Group not found", "group_not_found", 404);
  }

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (existing) {
    return fail("A user with this email already exists", "email_taken", 409);
  }

  const password = generatePassword();
  const passwordHash = await bcrypt.hash(password, 12);
  const { token, tokenHash } = newResetToken();
  const expiresAt = new Date(Date.now() + NEW_USER_TOKEN_TTL_MS);

  let userId: string;
  try {
    userId = await prisma.$transaction(async (tx) => {
      const student = needsStudent
        ? await tx.student.create({ data: { name, email, groupId } })
        : null;
      const user = await tx.user.create({
        data: {
          email,
          name,
          passwordHash,
          mustChangePassword: true,
          studentId: student?.id ?? null,
          roles: { create: roles.map((role) => ({ role })) },
        },
      });
      await tx.passwordResetToken.create({
        data: {
          userId: user.id,
          tokenHash,
          expiresAt,
          createdById: session.userId,
        },
      });
      return user.id;
    });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      return fail("A user with this email already exists", "email_taken", 409);
    }
    throw err;
  }

  let emailResult: { sent: boolean; error?: string } | undefined;
  if (body.sendEmail === true) {
    const result = await sendAccountCreatedEmail({
      to: email,
      name,
      createdBy: session.name,
      token,
    });
    emailResult = result.ok
      ? { sent: true }
      : { sent: false, error: result.error };
  }

  auditAdminAction(session, "user.create", userId, {
    roles,
    groupId: needsStudent ? groupId : undefined,
    emailed: emailResult?.sent ?? false,
  });

  return NextResponse.json(
    {
      ok: true,
      user: { id: userId, email, name, roles },
      generatedPassword: password,
      signInPath: `/reset-password?token=${token}&welcome=1`,
      expiresAt,
      email: emailResult,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
