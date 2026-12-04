import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import {
  adminUserSelect,
  guardAdmin,
  insensitive,
  isRole,
  serializeAdminUser,
} from "@/lib/admin-users";

const PAGE_SIZE = 25;

export async function GET(req: Request) {
  const guard = await guardAdmin("list", 300);
  if ("response" in guard) return guard.response;

  const params = new URL(req.url).searchParams;
  const q = (params.get("q") ?? "").trim().slice(0, 100);
  const role = params.get("role") ?? "";
  const status = params.get("status") ?? "";
  const page = Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1);

  const where: Prisma.UserWhereInput = {};
  if (q) {
    where.OR = [
      { email: { contains: q, ...insensitive() } },
      { name: { contains: q, ...insensitive() } },
    ];
  }
  if (isRole(role)) where.roles = { some: { role } };
  if (status === "active") {
    where.disabledAt = null;
    where.deletedAt = null;
  } else if (status === "disabled") {
    where.disabledAt = { not: null };
    where.deletedAt = null;
  } else if (status === "anonymized") {
    where.deletedAt = { not: null };
  }

  const [total, users] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      select: adminUserSelect,
      orderBy: [{ createdAt: "desc" }, { id: "asc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  return NextResponse.json({
    users: users.map(serializeAdminUser),
    total,
    page,
    pageSize: PAGE_SIZE,
  });
}
