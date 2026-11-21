import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const config = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    return NextResponse.json({ config });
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
    const { title, flagPrefix, rateLimitSec, isFrozen, isPaused, startAt, endAt } = body;

    const currentConfig = await db.eventConfig.findUnique({
      where: { id: "main" },
    });

    let nextEndAt: Date | undefined = endAt ? new Date(endAt) : undefined;
    const nextStartAt: Date | undefined = startAt ? new Date(startAt) : undefined;

    // Handle play/pause time shifting logic
    if (isPaused !== undefined && currentConfig) {
      const now = new Date();
      if (isPaused && !currentConfig.isPaused) {
        // Pausing: ensure startAt & endAt remain stable
      } else if (!isPaused && currentConfig.isPaused) {
        // Resuming: if event was paused and endAt was in the future, we extend endAt by the duration paused
        const pausedDurationMs = Math.max(0, now.getTime() - currentConfig.updatedAt.getTime());
        if (currentConfig.endAt && currentConfig.endAt.getTime() > now.getTime()) {
          nextEndAt = new Date(currentConfig.endAt.getTime() + pausedDurationMs);
        }
      }
    }

    const updated = await db.eventConfig.upsert({
      where: { id: "main" },
      update: {
        title: title !== undefined ? String(title).trim() : undefined,
        flagPrefix: flagPrefix !== undefined ? String(flagPrefix).trim() : undefined,
        rateLimitSec: rateLimitSec !== undefined ? Number(rateLimitSec) : undefined,
        isFrozen: isFrozen !== undefined ? Boolean(isFrozen) : undefined,
        isPaused: isPaused !== undefined ? Boolean(isPaused) : undefined,
        startAt: nextStartAt || (startAt ? new Date(startAt) : undefined),
        endAt: nextEndAt || (endAt ? new Date(endAt) : undefined),
      },
      create: {
        id: "main",
        title: String(title || "ETH-0 Flag Hunt 2026").trim(),
        flagPrefix: String(flagPrefix || "ETH0{").trim(),
        rateLimitSec: Number(rateLimitSec || 5),
        isFrozen: Boolean(isFrozen),
        isPaused: Boolean(isPaused),
        startAt: startAt ? new Date(startAt) : new Date(),
        endAt: endAt ? new Date(endAt) : new Date(Date.now() + 24 * 3600 * 1000),
      },
    });

    return NextResponse.json({ success: true, config: updated });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
