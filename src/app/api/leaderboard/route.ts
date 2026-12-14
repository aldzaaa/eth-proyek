import { NextResponse } from "next/server";
import { db } from "@/lib/db";

function formatTimeAgo(date: Date): string {
  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return `${Math.max(1, diffSec)}s ago`;
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  return `${diffDay}d ago`;
}

export async function GET() {
  try {
    const eventConfig = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    const isFrozen = Boolean(eventConfig?.isFrozen);

    const totalChallengesCount = await db.challenge.count({
      where: { isPrivate: false },
    });

    // 1. Individual User Leaderboard
    const users = await db.user.findMany({
      where: {
        status: "ACTIVE",
        isAdmin: false,editorRole:null,
      },
      select: {
        id: true,
        username: true,
        points: true,
        solvesCount: true,
        groupId: true,
        group: {
          select: { name: true },
        },
        solves: {
          orderBy: { solvedAt: "desc" },
          take: 1,
          select: {
            solvedAt: true,
          },
        },
      },
    });

    const formattedUsers = users.map((u) => {
      const lastSolveDate = u.solves[0]?.solvedAt || null;
      return {
        id: u.id,
        username: u.username,
        solves: u.solvesCount,
        totalPoints: u.points,
        groupId: u.groupId,
        groupName: u.group?.name || null,
        lastSolveDate,
        lastSolve: lastSolveDate ? formatTimeAgo(lastSolveDate) : "-",
      };
    });

    formattedUsers.sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) {
        return b.totalPoints - a.totalPoints;
      }
      if (a.lastSolveDate && b.lastSolveDate) {
        return a.lastSolveDate.getTime() - b.lastSolveDate.getTime();
      }
      if (a.lastSolveDate && !b.lastSolveDate) return -1;
      if (!a.lastSolveDate && b.lastSolveDate) return 1;
      return a.username.localeCompare(b.username);
    });

    const leaderboard = formattedUsers.map((entry, index) => ({
      rank: index + 1,
      id: entry.id,
      username: entry.username,
      solves: entry.solves,
      totalPoints: entry.totalPoints,
      groupId: entry.groupId,
      groupName: entry.groupName,
      lastSolve: entry.lastSolve,
    }));

    // 2. Team / Group Leaderboard
    const groups = await db.group.findMany({
      include: {
        users: {
          where: { status: "ACTIVE" },
          select: {
            id: true,
            points: true,
            solvesCount: true,
            solves: {
              orderBy: { solvedAt: "desc" },
              take: 1,
              select: { solvedAt: true },
            },
          },
        },
      },
    });

    const formattedGroups = groups.map((g) => {
      const autoPoints = g.users.reduce((sum, u) => sum + u.points, 0);
      const totalPoints = typeof g.customPoints === "number" ? g.customPoints : autoPoints;
      const totalSolves = g.users.reduce((sum, u) => sum + u.solvesCount, 0);

      // Find newest solve timestamp in the group
      let latestSolveDate: Date | null = null;
      for (const u of g.users) {
        const sDate = u.solves[0]?.solvedAt;
        if (sDate) {
          if (!latestSolveDate || sDate.getTime() > latestSolveDate.getTime()) {
            latestSolveDate = sDate;
          }
        }
      }

      return {
        id: g.id,
        name: g.name,
        code: g.code,
        customPoints: g.customPoints,
        membersCount: g.users.length,
        totalPoints,
        totalSolves,
        latestSolveDate,
        lastSolve: latestSolveDate ? formatTimeAgo(latestSolveDate) : "-",
      };
    });

    formattedGroups.sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) {
        return b.totalPoints - a.totalPoints;
      }
      if (a.latestSolveDate && b.latestSolveDate) {
        return a.latestSolveDate.getTime() - b.latestSolveDate.getTime();
      }
      if (a.latestSolveDate && !b.latestSolveDate) return -1;
      if (!a.latestSolveDate && b.latestSolveDate) return 1;
      return a.name.localeCompare(b.name);
    });

    const groupLeaderboard = formattedGroups.map((entry, index) => ({
      rank: index + 1,
      id: entry.id,
      name: entry.name,
      code: entry.code,
      membersCount: entry.membersCount,
      totalSolves: entry.totalSolves,
      totalPoints: entry.totalPoints,
      lastSolve: entry.lastSolve,
    }));

    return NextResponse.json({
      leaderboard,
      groupLeaderboard,
      totalChallenges: totalChallengesCount,
      isFrozen,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
