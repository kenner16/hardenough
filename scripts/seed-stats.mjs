/**
 * Safe, idempotent content seed: statistics topic tree, one module, one short
 * adaptive test and the starter item bank (a_daptive.items v1).
 *
 * Never deletes anything and never creates users. Existing rows are left as-is
 * (so recalibrated difficulties and edits survive); pass --update-items to
 * overwrite items that share a `key` with the file.
 *
 * Usage: node scripts/seed-stats.mjs [--update-items]
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const updateItems = process.argv.includes("--update-items");
const prisma = new PrismaClient();

const TREE = [
  { slug: "statistics", title: "Statistics", children: [
    { slug: "descriptive", title: "Descriptive statistics" },
    { slug: "probability", title: "Probability" },
    { slug: "inference", title: "Statistical inference" },
  ] },
];
const COURSE = {
  slug: "statistics-basics",
  title: "Statistics basics",
  description: "Short adaptive check of core statistical skills.",
};
const TEST = {
  title: "Statistics quick check",
  instruction:
    "A short adaptive check across descriptive statistics, probability and inference. Calculators are fine.",
  maxAttempts: 3,
  maxItemsPerAttempt: 8,
};

async function ensureDomain(parentId, slug, title) {
  const found = await prisma.domain.findFirst({ where: { parentId, slug } });
  return found ?? prisma.domain.create({ data: { parentId, slug, title } });
}

async function main() {
  const file = JSON.parse(
    readFileSync(join(root, "prisma/seed-data/stats-items.v1.json"), "utf8"),
  );
  if (file.format !== "a_daptive.items" || file.version !== 1) {
    throw new Error("stats-items.v1.json is not an a_daptive.items v1 file");
  }

  const leaves = new Map();
  for (const top of TREE) {
    const parent = await ensureDomain(null, top.slug, top.title);
    for (const child of top.children) {
      const leaf = await ensureDomain(parent.id, child.slug, child.title);
      leaves.set(`${top.slug}/${child.slug}`, leaf.id);
    }
  }

  const stats = { created: 0, updated: 0, kept: 0 };
  const itemIds = [];
  for (const row of file.items) {
    const domainId = leaves.get(row.domainPath);
    if (!domainId) throw new Error(`Unknown domainPath: ${row.domainPath}`);
    const data = {
      domainId,
      title: row.title,
      stem: row.stem,
      answerSpec: JSON.stringify(row.answer),
      explanation: row.explanation ?? "",
      difficulty: row.difficulty ?? 0,
      timeLimitSec: row.timeLimitSec ?? null,
      tags: row.tags ?? [],
      active: row.active ?? true,
    };
    const existing = await prisma.item.findUnique({ where: { key: row.key } });
    if (!existing) {
      const created = await prisma.item.create({ data: { ...data, key: row.key } });
      itemIds.push(created.id);
      stats.created += 1;
    } else if (updateItems) {
      await prisma.item.update({ where: { id: existing.id }, data });
      itemIds.push(existing.id);
      stats.updated += 1;
    } else {
      itemIds.push(existing.id);
      stats.kept += 1;
    }
  }

  const course =
    (await prisma.course.findUnique({ where: { slug: COURSE.slug } })) ??
    (await prisma.course.create({ data: COURSE }));

  let test = await prisma.test.findFirst({ where: { title: TEST.title } });
  if (!test) {
    test = await prisma.test.create({
      data: {
        ...TEST,
        algorithmId: "elo-rasch-1pl",
        showStudentMetrics: "OFF",
        items: { create: itemIds.map((itemId, order) => ({ itemId, order })) },
        courses: { create: [{ courseId: course.id }] },
      },
    });
    console.log(`Created test "${test.title}" with ${itemIds.length} items.`);
  } else {
    console.log(`Test "${test.title}" already exists; left unchanged.`);
  }

  console.log(
    `Items: ${stats.created} created, ${stats.updated} updated, ${stats.kept} kept.`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
