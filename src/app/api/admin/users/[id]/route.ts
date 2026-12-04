import { NextResponse } from "next/server";
import type { Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import {
  adminError,
  adminUserSelect,
  auditAdminAction,
  guardAdmin,
  isRole,
  otherActiveAdminCount,
  serializeAdminUser,
} from "@/lib/admin-users";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const guard = await guardAdmin("detail", 300);
  if ("response" in guard) return guard.response;
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      ...adminUserSelect,
      student: { select: { _count: { select: { attempts: true } } } },
    },
  });
  if (!user) return adminError("User not found", "not_found", 404);
  const { student, ...rest } = user;
  return NextResponse.json({
    ...serializeAdminUser(rest),
    attemptCount: student?._count.attempts ?? 0,
    isSelf: user.id === guard.session.userId,
  });
}

export async function PATCH(req: Request, { params }: Params) {
  const guard = await guardAdmin("update", 60);
  if ("response" in guard) return guard.response;
  const { session } = guard;
  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return adminError("Invalid request", "generic", 400);
  }

  const target = await prisma.user.findUnique({
    where: { id },
    include: { roles: true },
  });
  if (!target) return adminError("User not found", "not_found", 404);
  if (target.deletedAt) {
    return adminError("Account is anonymized", "user_deleted", 409);
  }

  const currentRoles = target.roles.map((r) => r.role);
  let nextRoles: Role[] = currentRoles;
  if (body.roles !== undefined) {
    if (!Array.isArray(body.roles) || !body.roles.every(isRole)) {
      return adminError("Invalid roles", "invalid_roles", 400);
    }
    nextRoles = [...new Set(body.roles as Role[])];
    if (nextRoles.length === 0) {
      return adminError("At least one role is required", "roles_required", 400);
    }
    if (
      nextRoles.includes("STUDENT") &&
      !currentRoles.includes("STUDENT") &&
      !target.studentId
    ) {
      return adminError(
        "Student role needs a student profile; invite the user into a group instead",
        "student_requires_group",
        400,
      );
    }
  }
  if (body.disabled !== undefined && typeof body.disabled !== "boolean") {
    return adminError("Invalid request", "generic", 400);
  }
  if (
    body.mustChangePassword !== undefined &&
    typeof body.mustChangePassword !== "boolean"
  ) {
    return adminError("Invalid request", "generic", 400);
  }

  const nextDisabled =
    typeof body.disabled === "boolean" ? body.disabled : Boolean(target.disabledAt);
  const wasActiveAdmin =
    currentRoles.includes("ADMIN") && !target.disabledAt;
  const staysActiveAdmin = nextRoles.includes("ADMIN") && !nextDisabled;

  if (wasActiveAdmin && !staysActiveAdmin) {
    if (target.id === session.userId) {
      return adminError(
        "You cannot remove your own admin access",
        "self_lockout",
        409,
      );
    }
    if ((await otherActiveAdminCount(target.id)) === 0) {
      return adminError(
        "At least one active administrator is required",
        "last_admin",
        409,
      );
    }
  }

  const rolesChanged =
    nextRoles.length !== currentRoles.length ||
    nextRoles.some((r) => !currentRoles.includes(r));
  const disabledChanged = nextDisabled !== Boolean(target.disabledAt);
  const forceChange = body.mustChangePassword === true;

  await prisma.$transaction(async (tx) => {
    if (rolesChanged) {
      await tx.userRole.deleteMany({ where: { userId: target.id } });
      await tx.userRole.createMany({
        data: nextRoles.map((role) => ({ userId: target.id, role })),
      });
    }
    await tx.user.update({
      where: { id: target.id },
      data: {
        disabledAt: disabledChanged
          ? nextDisabled
            ? new Date()
            : null
          : undefined,
        mustChangePassword:
          typeof body.mustChangePassword === "boolean"
            ? body.mustChangePassword
            : undefined,
        sessionVersion:
          rolesChanged || (disabledChanged && nextDisabled) || forceChange
            ? { increment: 1 }
            : undefined,
      },
    });
  });

  if (rolesChanged) {
    auditAdminAction(session, "roles.update", target.id, { roles: nextRoles });
  }
  if (disabledChanged) {
    auditAdminAction(session, nextDisabled ? "account.disable" : "account.enable", target.id);
  }
  if (typeof body.mustChangePassword === "boolean") {
    auditAdminAction(session, "password.force_change", target.id, {
      value: body.mustChangePassword,
    });
  }

  const updated = await prisma.user.findUnique({
    where: { id: target.id },
    select: adminUserSelect,
  });
  return NextResponse.json(serializeAdminUser(updated!));
}

export async function DELETE(req: Request, { params }: Params) {
  const guard = await guardAdmin("delete", 20);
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
  if (mode !== "anonymize" && mode !== "delete") {
    return adminError("Invalid mode", "invalid_mode", 400);
  }

  const target = await prisma.user.findUnique({
    where: { id },
    include: { roles: true },
  });
  if (!target) return adminError("User not found", "not_found", 404);
  if (target.id === session.userId) {
    return adminError("You cannot remove your own account", "self_lockout", 409);
  }
  if (
    String(body.confirmEmail ?? "").trim().toLowerCase() !==
    target.email.toLowerCase()
  ) {
    return adminError("Email confirmation does not match", "confirm_mismatch", 400);
  }
  if (mode === "anonymize" && target.deletedAt) {
    return adminError("Account is already anonymized", "user_deleted", 409);
  }

  const isActiveAdmin =
    target.roles.some((r) => r.role === "ADMIN") &&
    !target.disabledAt &&
    !target.deletedAt;
  if (isActiveAdmin && (await otherActiveAdminCount(target.id)) === 0) {
    return adminError(
      "At least one active administrator is required",
      "last_admin",
      409,
    );
  }

  if (mode === "anonymize") {
    const passwordHash = await bcrypt.hash(randomBytes(32).toString("hex"), 12);
    await prisma.$transaction(async (tx) => {
      await tx.userRole.deleteMany({ where: { userId: target.id } });
      await tx.teacherGroup.deleteMany({ where: { userId: target.id } });
      await tx.passwordResetToken.deleteMany({ where: { userId: target.id } });
      if (target.studentId) {
        await tx.student.update({
          where: { id: target.studentId },
          data: {
            name: "Deleted user",
            email: `deleted-student-${target.studentId}@deleted.invalid`,
          },
        });
      }
      await tx.user.update({
        where: { id: target.id },
        data: {
          email: `deleted-${target.id}@deleted.invalid`,
          name: "Deleted user",
          passwordHash,
          preferredLocale: null,
          mustChangePassword: false,
          disabledAt: target.disabledAt ?? new Date(),
          deletedAt: new Date(),
          sessionVersion: { increment: 1 },
        },
      });
    });
    auditAdminAction(session, "account.anonymize", target.id);
  } else {
    await prisma.$transaction(async (tx) => {
      await tx.user.delete({ where: { id: target.id } });
      if (target.studentId) {
        await tx.student.delete({ where: { id: target.studentId } });
      }
    });
    auditAdminAction(session, "account.delete", target.id);
  }

  return NextResponse.json({ ok: true, mode });
}
