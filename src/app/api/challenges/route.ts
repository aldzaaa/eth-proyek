import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    const isAdmin = Boolean(session?.isAdmin);
    const currentUserId = session?.userId;

    const eventConfig = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    const now = new Date();
    const isStarted = eventConfig?.startAt ? now >= eventConfig.startAt : true;

    // If event has not started yet and caller is NOT admin, block challenge content
    if (!isAdmin && !isStarted) {
      return NextResponse.json({
        challenges: [],
        categories: [],
        eventNotStarted: true,
        startAt: eventConfig?.startAt?.toISOString(),
        serverTime: now.toISOString(),
      });
    }

    const whereClause = isAdmin ? {} : { isPrivate: false };

    let currentUserGroup: string | null = null;
    let unlockedHintIds = new Set<string>();

    if (currentUserId) {
      const currentUser = await db.user.findUnique({
        where: { id: currentUserId },
        select: { groupId: true },
      });
      currentUserGroup = currentUser?.groupId || null;

      // If user is in a group, get all hints unlocked by the team, otherwise just this user
      const hintUnlocks = await db.hintUnlock.findMany({
        where: currentUserGroup
          ? { user: { groupId: currentUserGroup } }
          : { userId: currentUserId },
        select: { hintId: true },
      });
      unlockedHintIds = new Set(hintUnlocks.map((h) => h.hintId));
    }

    const challenges = await db.challenge.findMany({
      where: whereClause,
      include: {
        category: true,
        hints: {
          orderBy: { position: "asc" },
          select: {
            id: true,
            cost: true,
            position: true,
            content: true,
          },
        },
        solves: {
          orderBy: { solvedAt: "asc" },
          select: {
            userId: true,
            pointsAwarded: true,
            solvedAt: true,
            user: {
              select: {
                username: true,
                groupId: true,
              },
            },
          },
        },
        attachments: {
          select: {
            id: true,
            filename: true,
            url: true,
          },
        },
      },
      orderBy: [
        { categoryId: "asc" },
        { points: "asc" },
      ],
    });

    const categories = await db.category.findMany({
      select: { id: true, name: true },
    });

    // Event-Wide Earliest Solve: Find the single first solve across the entire competition
    const earliestGlobalSolve = await db.solve.findFirst({
      orderBy: { solvedAt: "asc" },
      include: {
        user: { select: { username: true } },
      },
    });

    const sanitizedChallenges = challenges.map((c) => {
      // Team Solve Logic: Check if solved by current user or teammate
      const teamSolve = currentUserId
        ? currentUserGroup
          ? c.solves.find((s) => s.user.groupId === currentUserGroup)
          : c.solves.find((s) => s.userId === currentUserId)
        : undefined;

      const isSolved = Boolean(teamSolve);
      const pointsAwarded = teamSolve ? teamSolve.pointsAwarded : undefined;
      const solvedBy = teamSolve ? teamSolve.user.username : undefined;

      // Event-Wide First Blood: Only assigned to the challenge of the 1st global solve
      const firstBloodUser =
        earliestGlobalSolve && earliestGlobalSolve.challengeId === c.id
          ? earliestGlobalSolve.user.username
          : null;

      const hints = c.hints.map((h) => {
        const isUnlocked = unlockedHintIds.has(h.id) || isAdmin;
        return {
          id: h.id,
          cost: h.cost,
          position: h.position,
          content: isUnlocked ? h.content : "",
          isUnlocked,
        };
      });

      return {
        id: c.id,
        title: c.title,
        category: c.categoryId,
        categoryName: c.category.name,
        points: c.points,
        pointsAwarded,
        description: c.description,
        difficulty: c.difficulty,
        isPrivate: c.isPrivate,
        solvers: c.solves.length,
        solved: isSolved,
        solvedBy,
        firstBloodUser,
        hints,
        attachments: c.attachments,
      };
    });

    return NextResponse.json({
      challenges: sanitizedChallenges,
      categories,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
