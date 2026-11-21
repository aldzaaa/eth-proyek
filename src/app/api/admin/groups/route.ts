import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const groups = await db.group.findMany({
      include: {
        users: {
          select: {
            id: true,
            username: true,
            points: true,
            solvesCount: true,
            status: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = groups.map((g) => {
      const activeMembers = g.users.filter((u) => u.status === "ACTIVE");
      const autoTotalPoints = activeMembers.reduce((sum, u) => sum + u.points, 0);
      const isAutoPoints = g.customPoints === null || g.customPoints === undefined;
      const totalPoints = isAutoPoints ? autoTotalPoints : g.customPoints!;
      const totalSolves = activeMembers.reduce((sum, u) => sum + u.solvesCount, 0);

      return {
        id: g.id,
        name: g.name,
        code: g.code,
        description: g.description,
        customPoints: g.customPoints,
        isAutoPoints,
        membersCount: g.users.length,
        activeMembersCount: activeMembers.length,
        totalPoints,
        totalSolves,
        createdAt: g.createdAt.toISOString(),
        members: g.users,
      };
    });

    return NextResponse.json({ groups: formatted });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!isValidOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const body = await req.json();
    const { action, name, code, description, batchCount, usernamePrefix } = body;

    const trimmedName = typeof name === "string" ? name.trim() : "";
    if (!trimmedName) {
      return NextResponse.json({ error: "Group name is required." }, { status: 400 });
    }

    const trimmedCode = typeof code === "string" && code.trim() ? code.trim().toUpperCase() : null;

    // Check duplicate name or code
    const existing = await db.group.findFirst({
      where: {
        OR: [
          { name: trimmedName },
          ...(trimmedCode ? [{ code: trimmedCode }] : []),
        ],
      },
    });

    if (existing) {
      return NextResponse.json({ error: "Group name or code already exists." }, { status: 400 });
    }

    // Action 1: Standard Group Creation
    if (action !== "batch_generate") {
      const group = await db.group.create({
        data: {
          name: trimmedName,
          code: trimmedCode,
          description: typeof description === "string" ? description.trim() : "",
        },
      });

      return NextResponse.json({ success: true, group });
    }

    // Action 2: Batch Generate Accounts for Group
    const count = Math.min(20, Math.max(1, Number(batchCount) || 3));
    const prefix = typeof usernamePrefix === "string" && usernamePrefix.trim()
      ? usernamePrefix.trim().toLowerCase().replace(/[^a-z0-9_]/g, "")
      : trimmedName.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 10);

    const result = await db.$transaction(async (tx) => {
      const group = await tx.group.create({
        data: {
          name: trimmedName,
          code: trimmedCode,
          description: typeof description === "string" ? description.trim() : `Team ${trimmedName} (${count} members)`,
        },
      });

      const createdUsers = [];

      for (let i = 1; i <= count; i++) {
        let candidateUsername = `${prefix}_${i}`;
        // Ensure uniqueness
        const userExists = await tx.user.findUnique({ where: { username: candidateUsername } });
        if (userExists) {
          candidateUsername = `${prefix}_${Date.now().toString().slice(-4)}_${i}`;
        }

        const newUser = await tx.user.create({
          data: {
            username: candidateUsername,
            groupId: group.id,
            isAdmin: false,
            points: 0,
            solvesCount: 0,
            status: "ACTIVE",
          },
        });

        createdUsers.push(newUser);
      }

      return { group, createdUsers };
    });

    return NextResponse.json({
      success: true,
      group: result.group,
      createdUsers: result.createdUsers,
      message: `Created group '${trimmedName}' with ${result.createdUsers.length} accounts.`,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    if (!isValidOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const body = await req.json();
    const {
      id,
      name,
      code,
      description,
      customPoints,
      pointsAction,
      memberPoints,
      addedMemberUsernames,
      removedMemberIds,
    } = body;

    if (!id) {
      return NextResponse.json({ error: "Group ID is required." }, { status: 400 });
    }

    const trimmedName = typeof name === "string" ? name.trim() : "";
    if (!trimmedName) {
      return NextResponse.json({ error: "Group name is required." }, { status: 400 });
    }

    const trimmedCode = typeof code === "string" && code.trim() ? code.trim().toUpperCase() : null;

    await db.$transaction(async (tx) => {
      // 1. Process member removals (unassign from group)
      if (Array.isArray(removedMemberIds) && removedMemberIds.length > 0) {
        await tx.user.updateMany({
          where: {
            id: { in: removedMemberIds },
            groupId: id,
          },
          data: { groupId: null },
        });
      }

      // 2. Process member additions / transfers by username
      if (Array.isArray(addedMemberUsernames) && addedMemberUsernames.length > 0) {
        const targetUsers = await tx.user.findMany({
          where: {
            username: { in: addedMemberUsernames },
          },
          select: { id: true, username: true, isAdmin: true },
        });

        // Filter out admin accounts from joining participant groups
        const eligibleUserIds = targetUsers.filter((u) => !u.isAdmin).map((u) => u.id);

        if (eligibleUserIds.length > 0) {
          await tx.user.updateMany({
            where: { id: { in: eligibleUserIds } },
            data: { groupId: id },
          });
        }
      }

      // 3. Group-level independent points handling (Does NOT touch individual member points)
      let nextCustomPoints: number | null | undefined = undefined;

      if (pointsAction === "auto") {
        // Switch to auto mode: follows the sum of member points dynamically
        nextCustomPoints = null;
      } else if (typeof customPoints === "number") {
        const currentGroup = await tx.group.findUnique({
          where: { id },
          include: {
            users: {
              where: { status: "ACTIVE" },
              select: { points: true },
            },
          },
        });

        const activeSum = currentGroup?.users.reduce((sum, u) => sum + u.points, 0) || 0;
        const currentBase = typeof currentGroup?.customPoints === "number" ? currentGroup.customPoints : activeSum;

        if (pointsAction === "add_bonus") {
          nextCustomPoints = currentBase + customPoints;
        } else if (pointsAction === "subtract_penalty") {
          nextCustomPoints = Math.max(0, currentBase - customPoints);
        } else if (pointsAction === "set_each") {
          nextCustomPoints = Math.max(0, customPoints);
        }
      }

      // 4. Individual member point overrides (only if explicitly edited individually)
      if (Array.isArray(memberPoints)) {
        for (const mp of memberPoints) {
          if (mp.id && typeof mp.points === "number") {
            await tx.user.update({
              where: { id: mp.id, groupId: id },
              data: { points: Math.max(0, mp.points) },
            });
          }
        }
      }

      // 5. Update group metadata and independent custom points
      await tx.group.update({
        where: { id },
        data: {
          name: trimmedName,
          code: trimmedCode,
          description: typeof description === "string" ? description.trim() : undefined,
          ...(nextCustomPoints !== undefined ? { customPoints: nextCustomPoints } : {}),
        },
      });
    });

    const updated = await db.group.findUnique({
      where: { id },
      include: {
        users: {
          select: {
            id: true,
            username: true,
            points: true,
            solvesCount: true,
            status: true,
          },
        },
      },
    });

    return NextResponse.json({ success: true, group: updated });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    if (!isValidOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Group ID is required." }, { status: 400 });
    }

    // Unassign users from group before deletion
    await db.user.updateMany({
      where: { groupId: id },
      data: { groupId: null },
    });

    await db.group.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
