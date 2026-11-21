import { db } from "../src/lib/db";
import { hashPassword } from "../src/lib/crypto";

async function restoreAdmin() {
  const existingAdmin = await db.user.findUnique({
    where: { username: "admin" },
  });

  const adminInitialPassword = process.env.ADMIN_INITIAL_PASSWORD;
  if (!adminInitialPassword) {
    throw new Error("ADMIN_INITIAL_PASSWORD environment variable is missing.");
  }
  const passwordHash = hashPassword(adminInitialPassword);

  if (!existingAdmin) {
    await db.user.create({
      data: {
        username: "admin",
        isAdmin: true,
        passwordHash,
        points: 0,
        solvesCount: 0,
        status: "ACTIVE",
      },
    });
    console.log("Account 'admin' recreated successfully.");
  } else {
    await db.user.update({
      where: { id: existingAdmin.id },
      data: {
        isAdmin: true,
        passwordHash,
        status: "ACTIVE",
      },
    });
    console.log("Account 'admin' updated and restored as Administrator.");
  }

  const allUsers = await db.user.findMany();
  console.log("Current Users in DB:", allUsers.map((u) => ({ id: u.id, username: u.username, isAdmin: u.isAdmin })));
}

restoreAdmin()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
