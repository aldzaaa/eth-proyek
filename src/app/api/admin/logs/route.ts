import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const limit = Math.min(500, Math.max(10, Number(searchParams.get("limit")) || 150));

    // Parallel fetch for metric totals & latest activity records
    const [
      submissions,
      hintUnlocks,
      firstSolves,
      totalSubmissions,
      totalCorrect,
      totalWrong,
      totalHintsUnlocked,
      hintsPenaltyAgg,
    ] = await Promise.all([
      db.submission.findMany({
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: {
              username: true,
              group: { select: { name: true } },
            },
          },
          challenge: {
            select: {
              id: true,
              title: true,
              categoryId: true,
              points: true,
            },
          },
        },
      }),
      db.hintUnlock.findMany({
        take: limit,
        orderBy: { unlockedAt: "desc" },
        include: {
          user: {
            select: {
              username: true,
              group: { select: { name: true } },
            },
          },
          hint: {
            select: {
              id: true,
              cost: true,
              position: true,
              content: true,
              challenge: {
                select: {
                  id: true,
                  title: true,
                  categoryId: true,
                },
              },
            },
          },
        },
      }),
      // Identify earliest solve per challenge to tag first blood correctly
      db.solve.findMany({
        orderBy: { solvedAt: "asc" },
        select: {
          userId: true,
          challengeId: true,
          solvedAt: true,
        },
      }),
      db.submission.count(),
      db.submission.count({ where: { isCorrect: true } }),
      db.submission.count({ where: { isCorrect: false } }),
      db.hintUnlock.count(),
      db.hint.aggregate({
        _sum: { cost: true },
      }),
    ]);

    // Build First Blood lookup: Map challengeId -> first solver userId
    const firstBloodMap = new Map<string, string>();
    for (const solve of firstSolves) {
      if (!firstBloodMap.has(solve.challengeId)) {
        firstBloodMap.set(solve.challengeId, solve.userId);
      }
    }

    // Format Submissions items
    const formattedSubmissions = submissions.map((s) => {
      const isFirst = s.isCorrect && firstBloodMap.get(s.challengeId) === s.userId;
      return {
        id: `sub_${s.id}`,
        type: (s.isCorrect ? "SOLVE" : "SUBMISSION") as "SOLVE" | "SUBMISSION",
        username: s.user.username,
        groupName: s.user.group?.name || null,
        challengeId: s.challenge.id,
        challengeTitle: s.challenge.title,
        category: s.challenge.categoryId,
        detail: s.submittedFlag,
        pointsDelta: s.isCorrect ? s.challenge.points : 0,
        isCorrect: s.isCorrect,
        isFirstBlood: isFirst,
        timestamp: s.createdAt.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        createdAt: s.createdAt.toISOString(),
      };
    });

    // Format Hint Unlock items
    const formattedHints = hintUnlocks.map((hu) => ({
      id: `hint_${hu.userId}_${hu.hintId}_${hu.unlockedAt.getTime()}`,
      type: "HINT_UNLOCK" as const,
      username: hu.user.username,
      groupName: hu.user.group?.name || null,
      challengeId: hu.hint.challenge.id,
      challengeTitle: hu.hint.challenge.title,
      category: hu.hint.challenge.categoryId,
      detail: `Unlock Hint #${(hu.hint.position ?? 0) + 1}: "${hu.hint.content.slice(0, 45)}..."`,
      pointsDelta: -hu.hint.cost,
      isCorrect: undefined,
      isFirstBlood: false,
      timestamp: hu.unlockedAt.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      createdAt: hu.unlockedAt.toISOString(),
    }));

    // Merge and sort chronologically descending
    const combinedLogs = [...formattedSubmissions, ...formattedHints].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const accuracyRate = totalSubmissions > 0 ? Math.round((totalCorrect / totalSubmissions) * 100) : 0;

    const metrics = {
      totalSubmissions,
      totalCorrect,
      totalWrong,
      totalHintsUnlocked,
      totalHintPenalty: hintsPenaltyAgg._sum.cost || 0,
      accuracyRate,
    };

    return NextResponse.json({
      logs: combinedLogs.slice(0, limit),
      totalSubmissions,
      metrics,
    });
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

    await db.$transaction([
      db.submission.deleteMany(),
      db.hintUnlock.deleteMany(),
    ]);

    return NextResponse.json({ success: true, message: "Seluruh log submisi dan pembukaan hint berhasil dibersihkan." });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
