import { NextResponse } from "next/server";
import type { Prisma, Role } from "@prisma/client";
import { getSession, requireRole, type SessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

export const ALL_ROLES: Role[] = ["ADMIN", "METHODIST", "TEACHER", "STUDENT"];

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ALL_ROLES as string[]).includes(value);
}

export function adminError(error: string, code: string, status: number) {
  return NextResponse.json({ error, code }, { status });
}

/** Admin-only gate with a per-admin rate limit on top of the role check. */
export async function guardAdmin(
  bucket: string,
  limit = 120,
): Promise<{ session: SessionUser } | { response: NextResponse }> {
  const session = await getSession();
  if (!session) {
    return {
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!requireRole(session, ["ADMIN"])) {
    return {
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  const limited = rateLimit({
    key: `admin-users:${bucket}:${session.userId}`,
    limit,
    windowMs: 15 * 60 * 1000,
  });
  if (!limited.ok) {
    return {
      response: NextResponse.json(
        { error: "Too many requests. Try again later.", code: "too_many" },
        {
          status: 429,
          headers: { "Retry-After": String(limited.retryAfterSec) },
        },
      ),
    };
  }
  return { session };
}

export function auditAdminAction(
  session: SessionUser,
  action: string,
  targetUserId: string,
  detail?: Record<string, unknown>,
) {
  console.info(
    "[admin-audit]",
    JSON.stringify({ actor: session.userId, action, target: targetUserId, ...detail }),
  );
}

/** SQLite (local dev only) has no `mode`; its LIKE is already ASCII case-insensitive. */
export function insensitive(): { mode?: "insensitive" } {
  return process.env.DATABASE_URL?.startsWith("file:")
    ? {}
    : { mode: "insensitive" };
}

export const adminUserSelect = {
  id: true,
  email: true,
  name: true,
  createdAt: true,
  disabledAt: true,
  deletedAt: true,
  mustChangePassword: true,
  studentId: true,
  roles: { select: { role: true } },
} satisfies Prisma.UserSelect;

type AdminUserRow = Prisma.UserGetPayload<{ select: typeof adminUserSelect }>;

export function serializeAdminUser(u: AdminUserRow) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    createdAt: u.createdAt,
    disabledAt: u.disabledAt,
    deletedAt: u.deletedAt,
    mustChangePassword: u.mustChangePassword,
    hasStudentProfile: Boolean(u.studentId),
    roles: u.roles.map((r) => r.role),
  };
}

/** Number of enabled, non-anonymized admins other than `exceptUserId`. */
export function otherActiveAdminCount(exceptUserId: string) {
  return prisma.user.count({
    where: {
      id: { not: exceptUserId },
      disabledAt: null,
      deletedAt: null,
      roles: { some: { role: "ADMIN" } },
    },
  });
}
