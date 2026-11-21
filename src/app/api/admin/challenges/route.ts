import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";
import { validateChallengeInput } from "@/lib/challenge-input";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const challenges = await db.challenge.findMany({
      include: {
        category: true,
        solves: true,
        attachments: true,
        hints: {
          orderBy: { position: "asc" },
        },
      },
      orderBy: [
        { categoryId: "asc" },
        { points: "asc" },
      ],
    });

    const formatted = challenges.map((c) => ({
      id: c.id,
      title: c.title,
      category: c.categoryId,
      categoryName: c.category.name,
      points: c.points,
      flag: c.flag,
      description: c.description,
      solvers: c.solves.length,
      isPrivate: c.isPrivate,
      difficulty: c.difficulty,
      attachments: c.attachments.map((a) => ({
        id: a.id,
        filename: a.filename,
        url: a.url,
      })),
      hints: c.hints.map((h) => ({
        id: h.id,
        cost: h.cost,
        content: h.content,
      })),
    }));

    return NextResponse.json({ challenges: formatted });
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
    const { title, category, points, flag, description, difficulty, isPrivate, hints, attachments } = body;
    const config = await db.eventConfig.findUnique({ where: { id: "main" }, select: { flagPrefix: true } });
    const error = validateChallengeInput(body, config?.flagPrefix || "ETH0{");
    if (error) return NextResponse.json({ error }, { status: 400 });
    const selectedCategory = await db.category.findUnique({ where: { id: category }, select: { id: true } });
    if (!selectedCategory) return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 400 });

    const hintsData = Array.isArray(hints)
      ? hints
          .filter((h) => typeof h.content === "string" && h.content.trim() !== "")
          .map((h, index) => ({
            cost: Math.max(0, Number(h.cost) || 0),
            content: String(h.content).trim(),
            position: index,
          }))
      : [];

    const attachmentsData = Array.isArray(attachments)
      ? attachments
          .filter((a) => typeof a.filename === "string" && a.filename.trim() !== "" && typeof a.url === "string" && a.url.trim() !== "")
          .map((a) => ({
            filename: String(a.filename).trim(),
            url: String(a.url).trim(),
          }))
      : [];

    const newChallenge = await db.challenge.create({
      data: {
        title: String(title).trim(),
        categoryId: String(category).trim(),
        points: Number(points),
        flag: String(flag).trim(),
        description: String(description || "").trim(),
        difficulty: difficulty || "Easy",
        isPrivate: Boolean(isPrivate),
        hints: {
          create: hintsData,
        },
        attachments: {
          create: attachmentsData,
        },
      },
      include: {
        category: true,
        attachments: true,
        hints: {
          orderBy: { position: "asc" },
        },
      },
    });

    return NextResponse.json({
      success: true,
      challenge: {
        id: newChallenge.id,
        title: newChallenge.title,
        category: newChallenge.categoryId,
        categoryName: newChallenge.category.name,
        points: newChallenge.points,
        flag: newChallenge.flag,
        description: newChallenge.description,
        solvers: 0,
        isPrivate: newChallenge.isPrivate,
        difficulty: newChallenge.difficulty,
        attachments: newChallenge.attachments.map((a) => ({
          id: a.id,
          filename: a.filename,
          url: a.url,
        })),
        hints: newChallenge.hints.map((h) => ({
          id: h.id,
          cost: h.cost,
          content: h.content,
        })),
      },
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
    const { id, title, category, points, flag, description, difficulty, isPrivate, hints, attachments } = body;
    if (typeof id !== "string" || !id) return NextResponse.json({ error: "ID soal tidak valid." }, { status: 400 });
    const config = await db.eventConfig.findUnique({ where: { id: "main" }, select: { flagPrefix: true } });
    const error = validateChallengeInput(body, config?.flagPrefix || "ETH0{");
    if (error) return NextResponse.json({ error }, { status: 400 });
    const selectedCategory = await db.category.findUnique({ where: { id: category }, select: { id: true } });
    if (!selectedCategory) return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 400 });

    const rawHints = Array.isArray(hints) ? hints : [];
    const validHints = rawHints
      .filter((h) => typeof h.content === "string" && h.content.trim() !== "")
      .map((h, index) => ({
        id: typeof h.id === "string" && h.id && !h.id.startsWith("temp_") ? h.id : undefined,
        cost: Math.max(0, Number(h.cost) || 0),
        content: String(h.content).trim(),
        position: index,
      }));

    const rawAttachments = Array.isArray(attachments) ? attachments : [];
    const validAttachments = rawAttachments
      .filter((a) => typeof a.filename === "string" && a.filename.trim() !== "" && typeof a.url === "string" && a.url.trim() !== "")
      .map((a) => ({
        id: typeof a.id === "string" && a.id && !a.id.startsWith("temp_") ? a.id : undefined,
        filename: String(a.filename).trim(),
        url: String(a.url).trim(),
      }));

    const updated = await db.$transaction(async (tx) => {
    const existingHints = await tx.hint.findMany({
      where: { challengeId: String(id) },
    });

    const keptHintIds = validHints.map((vh) => vh.id).filter(Boolean) as string[];
    const hintsToDelete = existingHints.filter((eh) => !keptHintIds.includes(eh.id));

    if (hintsToDelete.length > 0) {
      await tx.hint.deleteMany({
        where: { id: { in: hintsToDelete.map((h) => h.id) } },
      });
    }

    for (const vh of validHints) {
      if (vh.id && existingHints.some((eh) => eh.id === vh.id)) {
        await tx.hint.update({
          where: { id: vh.id },
          data: {
            cost: vh.cost,
            content: vh.content,
            position: vh.position,
          },
        });
      } else {
        await tx.hint.create({
          data: {
            challengeId: String(id),
            cost: vh.cost,
            content: vh.content,
            position: vh.position,
          },
        });
      }
    }

    // Attachments Sync
    const existingAttachments = await tx.attachment.findMany({
      where: { challengeId: String(id) },
    });

    const keptAttIds = validAttachments.map((va) => va.id).filter(Boolean) as string[];
    const attsToDelete = existingAttachments.filter((ea) => !keptAttIds.includes(ea.id));

    if (attsToDelete.length > 0) {
      await tx.attachment.deleteMany({
        where: { id: { in: attsToDelete.map((a) => a.id) } },
      });
    }

    for (const va of validAttachments) {
      if (va.id && existingAttachments.some((ea) => ea.id === va.id)) {
        await tx.attachment.update({
          where: { id: va.id },
          data: {
            filename: va.filename,
            url: va.url,
          },
        });
      } else {
        await tx.attachment.create({
          data: {
            challengeId: String(id),
            filename: va.filename,
            url: va.url,
          },
        });
      }
    }

    return tx.challenge.update({
      where: { id: String(id) },
      data: {
        title: String(title).trim(),
        categoryId: String(category).trim(),
        points: Number(points),
        flag: String(flag).trim(),
        description: String(description || "").trim(),
        difficulty: difficulty || "Easy",
        isPrivate: Boolean(isPrivate),
      },
      include: {
        category: true,
        solves: true,
        attachments: true,
        hints: {
          orderBy: { position: "asc" },
        },
      },
    });
    });

    return NextResponse.json({
      success: true,
      challenge: {
        id: updated.id,
        title: updated.title,
        category: updated.categoryId,
        categoryName: updated.category.name,
        points: updated.points,
        flag: updated.flag,
        description: updated.description,
        solvers: updated.solves.length,
        isPrivate: updated.isPrivate,
        difficulty: updated.difficulty,
        attachments: updated.attachments.map((a) => ({
          id: a.id,
          filename: a.filename,
          url: a.url,
        })),
        hints: updated.hints.map((h) => ({
          id: h.id,
          cost: h.cost,
          content: h.content,
        })),
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    if (!isValidOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }
    const session = await getSession();
    if (!session?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const { id, isPrivate } = await req.json();
    if (typeof id !== "string" || !id || typeof isPrivate !== "boolean") {
      return NextResponse.json({ error: "Status soal tidak valid." }, { status: 400 });
    }
    const challenge = await db.challenge.update({ where: { id }, data: { isPrivate }, select: { id: true, isPrivate: true } });
    return NextResponse.json({ challenge });
  } catch {
    return NextResponse.json({ error: "Status soal gagal diubah." }, { status: 500 });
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
      return NextResponse.json({ error: "Challenge ID is required." }, { status: 400 });
    }

    const outcome = await db.$transaction(async (tx) => {
      const challenge = await tx.challenge.findUnique({ where: { id }, select: { id: true } });
      if (!challenge) return "missing";
      const [solves, submissions, unlockedHints] = await Promise.all([
        tx.solve.count({ where: { challengeId: id } }),
        tx.submission.count({ where: { challengeId: id } }),
        tx.hintUnlock.count({ where: { hint: { challengeId: id } } }),
      ]);
      if (solves || submissions || unlockedHints) return "in-use";
      await tx.challenge.delete({ where: { id } });
      return "deleted";
    }, { isolationLevel: "Serializable" });

    if (outcome === "missing") return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404 });
    if (outcome === "in-use") return NextResponse.json({ error: "Soal sudah memiliki aktivitas peserta. Sembunyikan soal untuk menjaga riwayat." }, { status: 409 });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
