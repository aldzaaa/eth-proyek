import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const config = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    const [challengesCount, activeSolversCount, submissionsCount, maxPointsAggregate] = await Promise.all([
      db.challenge.count({ where: { isPrivate: false } }),
      db.user.count({ where: { status: "ACTIVE", isAdmin: false, solvesCount: { gt: 0 } } }),
      db.submission.count(),
      db.challenge.aggregate({
        where: { isPrivate: false },
        _sum: { points: true },
      }),
    ]);

    const stats = {
      challengesCount,
      activeSolversCount,
      submissionsCount,
      maxPoints: maxPointsAggregate._sum.points || 0,
    };

    const nowIso = new Date().toISOString();

    if (!config) {
      return NextResponse.json({
        configured:false,title: "Belum ada jadwal",
        flagPrefix: "ETH0{",
        rateLimitSec: 5,
        startAt: nowIso,
        endAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
        isFrozen: false,
        isPaused: false,
        serverTime: nowIso,
        stats,
      });
    }

    return NextResponse.json({
      ...config,
      serverTime: nowIso,
      stats,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
