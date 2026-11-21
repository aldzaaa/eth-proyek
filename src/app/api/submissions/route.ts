import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";
import { safeCompare } from "@/lib/crypto";
import { getClientIp, isIpBurstLimited, recordIpFail } from "@/lib/rate-limit";
import { broadcastSolve, broadcastAuditEvent } from "@/lib/events";

export async function POST(req: Request) {
  try {
    if (!isValidOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Please login first." }, { status: 401 });
    }

    const body = await req.json();
    const challengeId = typeof body.challengeId === "string" ? body.challengeId.trim() : "";
    const submittedFlag = typeof body.flag === "string" ? body.flag.trim() : "";

    if (!challengeId || !submittedFlag) {
      return NextResponse.json({ error: "Challenge ID and flag are required." }, { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { id: session.userId },
    });

    if (!user || user.status === "BANNED") {
      return NextResponse.json({ error: "Account is not eligible to submit flags." }, { status: 403 });
    }

    const eventConfig = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    const now = new Date();
    if (!user.isAdmin) {
      if (eventConfig?.isPaused) {
        return NextResponse.json(
          { error: "Event sedang dijeda (PAUSED). Flag submission dinonaktifkan sementara." },
          { status: 403 }
        );
      }

      if (eventConfig?.startAt && now < eventConfig.startAt) {
        return NextResponse.json(
          { error: "Event belum dimulai. Flag submission belum dibuka." },
          { status: 403 }
        );
      }

      if (eventConfig?.endAt && now > eventConfig.endAt) {
        return NextResponse.json(
          { error: "Event telah berakhir (CONCLUDED). Flag submission ditutup." },
          { status: 403 }
        );
      }
    }

    const rateLimitSec = eventConfig?.rateLimitSec ?? 5;
    const cooldownThreshold = new Date(Date.now() - rateLimitSec * 1000);

    const clientIp = getClientIp(req);
    const ipBurst = isIpBurstLimited(clientIp);
    if (ipBurst.limited) {
      return NextResponse.json(
        { error: "Too many failed attempts from this network. Please wait.", remainingSec: ipBurst.remainingSec },
        { status: 429 }
      );
    }

    const recentFailedSubmission = await db.submission.findFirst({
      where: {
        userId: user.id,
        isCorrect: false,
        createdAt: { gte: cooldownThreshold },
      },
      orderBy: { createdAt: "desc" },
    });

    if (recentFailedSubmission) {
      const elapsedMs = Date.now() - recentFailedSubmission.createdAt.getTime();
      const remainingSec = Math.max(1, Math.ceil((rateLimitSec * 1000 - elapsedMs) / 1000));
      return NextResponse.json(
        { error: "Cooldown active. Please wait.", remainingSec },
        { status: 429 }
      );
    }

    const challenge = await db.challenge.findUnique({
      where: { id: challengeId },
      include: {
        hints: true,
      },
    });

    if (!challenge || (challenge.isPrivate && !user.isAdmin)) {
      return NextResponse.json({ error: "Challenge not found." }, { status: 404 });
    }

    const isCorrect = safeCompare(challenge.flag, submittedFlag);

    // Record submission log
    await db.submission.create({
      data: {
        userId: user.id,
        challengeId: challenge.id,
        submittedFlag,
        isCorrect,
      },
    });

    if (!isCorrect) {
      recordIpFail(clientIp);
      try {
        broadcastAuditEvent({
          type: "SUBMISSION_FAILED",
          username: user.username,
          challengeTitle: challenge.title,
          timestamp: new Date().toISOString(),
        });
      } catch {}

      return NextResponse.json({
        correct: false,
        message: "Incorrect flag.",
        cooldownSec: rateLimitSec,
      });
    }

    // Atomic transaction solving & lock against multi-tab and team race condition
    const transactionResult = await db.$transaction(async (tx) => {
      // 1. Check individual solve
      const existingSolve = await tx.solve.findUnique({
        where: {
          userId_challengeId: {
            userId: user.id,
            challengeId: challenge.id,
          },
        },
      });

      if (existingSolve) {
        return { alreadySolved: true, message: "You have already solved this challenge." };
      }

      // 2. Check team solve if user belongs to a group
      if (user.groupId) {
        const teamSolve = await tx.solve.findFirst({
          where: {
            challengeId: challenge.id,
            user: { groupId: user.groupId },
          },
          include: {
            user: { select: { username: true } },
          },
        });

        if (teamSolve) {
          return {
            alreadySolved: true,
            message: `Challenge ini sudah diselesaikan oleh rekan tim Anda (${teamSolve.user.username}).`,
          };
        }
      }

      // 3. Collect all hints unlocked by the user or team
      const unlockedHints = await tx.hintUnlock.findMany({
        where: user.groupId
          ? {
              hintId: { in: challenge.hints.map((h) => h.id) },
              user: { groupId: user.groupId },
            }
          : {
              userId: user.id,
              hintId: { in: challenge.hints.map((h) => h.id) },
            },
        include: { hint: true },
      });

      const uniqueHintIds = Array.from(new Set(unlockedHints.map((uh) => uh.hintId)));
      const uniqueHints = challenge.hints.filter((h) => uniqueHintIds.includes(h.id));
      const totalPenalty = uniqueHints.reduce((sum, h) => sum + h.cost, 0);
      const netPoints = Math.max(0, challenge.points - totalPenalty);

      await tx.solve.create({
        data: {
          userId: user.id,
          challengeId: challenge.id,
          pointsAwarded: netPoints,
        },
      });

      await tx.user.update({
        where: { id: user.id },
        data: {
          points: { increment: netPoints },
          solvesCount: { increment: 1 },
        },
      });

      // Event-Wide First Blood: Only true for the very 1st solve in the entire competition database
      const totalEventSolves = await tx.solve.count();
      const isFirstBlood = totalEventSolves === 1;

      return { alreadySolved: false, netPoints, isFirstBlood };
    });

    if (transactionResult.alreadySolved || typeof transactionResult.netPoints !== "number") {
      return NextResponse.json(
        { error: transactionResult.message || "Challenge already solved.", alreadySolved: true },
        { status: 400 }
      );
    }

    const netPoints: number = transactionResult.netPoints;
    const isFirstBlood: boolean = Boolean(transactionResult.isFirstBlood);

    const userWithGroup = await db.user.findUnique({
      where: { id: user.id },
      select: { group: { select: { name: true } } },
    });

    try {
      broadcastSolve({
        id: `${user.id}-${challenge.id}-${Date.now()}`,
        username: user.username,
        groupName: userWithGroup?.group?.name || null,
        challengeTitle: challenge.title,
        category: challenge.categoryId,
        pointsAwarded: netPoints,
        isFirstBlood,
        solvedAt: new Date().toISOString(),
      });
    } catch {}

    return NextResponse.json({
      correct: true,
      pointsAwarded: netPoints,
      isFirstBlood,
      message: isFirstBlood
        ? `🩸 FIRST BLOOD! Correct flag! +${netPoints} PTS awarded.`
        : `Correct flag! +${netPoints} PTS awarded.`,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
