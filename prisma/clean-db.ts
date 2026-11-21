import { PrismaClient } from "../src/generated/prisma/client";
import { hashPassword } from "../src/lib/crypto";

const prisma = new PrismaClient();

async function main() {
  // 1. Delete all submission & solve activity logs
  await prisma.submission.deleteMany();
  await prisma.solve.deleteMany();
  await prisma.hintUnlock.deleteMany();
  await prisma.hint.deleteMany();
  await prisma.attachment.deleteMany();

  // 2. Delete all challenges
  await prisma.challenge.deleteMany();

  // 3. Clear all devices & users
  await prisma.device.deleteMany();
  await prisma.user.deleteMany();

  // 4. Clear all groups & companies
  await prisma.group.deleteMany();
  await prisma.company.deleteMany();

  // 5. Upsert Event Config
  const now = new Date();
  const end = new Date(Date.now() + 24 * 3600 * 1000);

  await prisma.eventConfig.upsert({
    where: { id: "main" },
    update: {
      isFrozen: false,
      isPaused: false,
    },
    create: {
      id: "main",
      title: "ETH-0 Flag Hunt 2026",
      flagPrefix: "ETH0{",
      rateLimitSec: 5,
      startAt: now,
      endAt: end,
      isFrozen: false,
      isPaused: false,
    },
  });

  // 6. Ensure default categories exist
  const defaultCategories = [
    { id: "web", name: "Web Exploitation" },
    { id: "crypto", name: "Cryptography" },
    { id: "reverse", name: "Reverse Engineering" },
    { id: "forensics", name: "Forensics" },
    { id: "osint", name: "OSINT" },
    { id: "misc", name: "Miscellaneous" },
  ];

  for (const cat of defaultCategories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: { name: cat.name },
      create: { id: cat.id, name: cat.name },
    });
  }

  const adminInitialPassword = process.env.ADMIN_INITIAL_PASSWORD;
  if (!adminInitialPassword) {
    throw new Error("ADMIN_INITIAL_PASSWORD environment variable is missing.");
  }
  const adminPasswordHash = hashPassword(adminInitialPassword);

  await prisma.user.create({
    data: {
      username: "admin",
      isAdmin: true,
      passwordHash: adminPasswordHash,
      points: 0,
      solvesCount: 0,
      status: "ACTIVE",
    },
  });

  await prisma.user.create({
    data: {
      username: "user",
      isAdmin: false,
      passwordHash: null,
      points: 0,
      solvesCount: 0,
      status: "ACTIVE",
    },
  });

  process.stdout.write("Database successfully cleaned. Remaining accounts: 'admin' and 'user'. All challenges, solves, logs, and groups cleared.\n");
}

main()
  .catch((e) => {
    process.stderr.write(String(e) + "\n");
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
