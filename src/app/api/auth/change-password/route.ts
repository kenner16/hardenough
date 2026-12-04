import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import {
  buildSessionForUser,
  createSessionToken,
  getSession,
  setSessionCookie,
  homeForRole,
} from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { passwordPolicyError } from "@/lib/security";

const WINDOW_MS = 15 * 60 * 1000;

function fail(error: string, code: string, status: number, init?: ResponseInit) {
  return NextResponse.json({ error, code }, { status, ...init });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limits = [
    rateLimit({
      key: `change-password:user:${session.userId}`,
      limit: 5,
      windowMs: WINDOW_MS,
    }),
    rateLimit({
      key: `change-password:ip:${clientIp(req)}`,
      limit: 20,
      windowMs: WINDOW_MS,
    }),
  ];
  for (const limited of limits) {
    if (!limited.ok) {
      return fail(
        "Too many password change attempts. Try again later.",
        "too_many",
        429,
        { headers: { "Retry-After": String(limited.retryAfterSec) } },
      );
    }
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request", "generic", 400);
  }
  const currentPassword = String(body.currentPassword ?? "");
  const newPassword = String(body.newPassword ?? "");

  if (!currentPassword) {
    return fail("Current password is required", "current_required", 400);
  }
  const passwordError = passwordPolicyError(newPassword);
  if (passwordError) {
    return fail(passwordError, "password_too_short", 400);
  }
  if (newPassword === currentPassword) {
    return fail(
      "New password must differ from the current one",
      "same_as_current",
      400,
    );
  }

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !(await bcrypt.compare(currentPassword, user.passwordHash))) {
    return fail("Current password is incorrect", "current_invalid", 403);
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: await bcrypt.hash(newPassword, 12),
      mustChangePassword: false,
      sessionVersion: { increment: 1 },
    },
  });

  const next = await buildSessionForUser(user.id, session.activeRole);
  if (next) {
    await setSessionCookie(await createSessionToken(next));
  }
  return NextResponse.json({
    ok: true,
    redirect: next ? homeForRole(next.activeRole) : "/",
  });
}
