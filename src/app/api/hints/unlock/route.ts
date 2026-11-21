import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { broadcastAuditEvent } from "@/lib/events";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Please login first." }, { status: 401 });
    }

    const body = await req.json();
    const hintId = typeof body.hintId === "string" ? body.hintId.trim() : "";

    if (!hintId) {
      return NextResponse.json({ error: "Hint ID is required." }, { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { id: session.userId },
    });

    if (!user || user.status === "BANNED") {
      return NextResponse.json({ error: "Account is suspended." }, { status: 403 });
    }

    const eventConfig = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    const now = new Date();
    if (!user.isAdmin) {
      if (eventConfig?.isPaused) {
        return NextResponse.json(
          { error: "Event sedang dijeda (PAUSED). Pembukaan hint dinonaktifkan sementara." },
          { status: 403 }
        );
      }

      if (eventConfig?.startAt && now < eventConfig.startAt) {
        return NextResponse.json(
          { error: "Event belum dimulai. Pembukaan hint belum dibuka." },
          { status: 403 }
        );
      }

      if (eventConfig?.endAt && now > eventConfig.endAt) {
        return NextResponse.json(
          { error: "Event telah berakhir (CONCLUDED). Pembukaan hint ditutup." },
          { status: 403 }
        );
      }
    }

    const hint = await db.hint.findUnique({
      where: { id: hintId },
      include: {
        challenge: true,
      },
    });

    if (!hint || (hint.challenge.isPrivate && !user.isAdmin)) {
      return NextResponse.json({ error: "Hint not found." }, { status: 404 });
    }

    // Check if hint already unlocked by user or any team member
    const existingUnlock = await db.hintUnlock.findFirst({
      where: user.groupId
        ? {
            hintId: hint.id,
            user: { groupId: user.groupId },
          }
        : {
            userId: user.id,
            hintId: hint.id,
          },
      include: {
        user: { select: { username: true } },
      },
    });

    if (existingUnlock) {
      return NextResponse.json({
        success: true,
        hint: {
          id: hint.id,
          cost: hint.cost,
          content: hint.content,
          alreadyUnlocked: true,
          unlockedBy: existingUnlock.user.username,
        },
      });
    }

    await db.hintUnlock.create({
      data: {
        userId: user.id,
        hintId: hint.id,
      },
    });

    try {
      broadcastAuditEvent({
        type: "HINT_UNLOCK",
        username: user.username,
        challengeTitle: hint.challenge?.title,
        timestamp: new Date().toISOString(),
      });
    } catch {}

    return NextResponse.json({
      success: true,
      hint: {
        id: hint.id,
        cost: hint.cost,
        content: hint.content,
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
