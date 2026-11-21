import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const categories = await db.category.findMany({
      include: {
        _count: {
          select: { challenges: true },
        },
      },
      orderBy: { name: "asc" },
    });

    const formatted = categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      challengesCount: cat._count.challenges,
    }));

    return NextResponse.json({ categories: formatted });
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
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const customId = typeof body.id === "string" && body.id.trim() ? body.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") : "";

    if (!name) {
      return NextResponse.json({ error: "Nama kategori wajib diisi." }, { status: 400 });
    }

    const id = customId || name.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 24);

    if (!id) {
      return NextResponse.json({ error: "Kategori ID tidak valid." }, { status: 400 });
    }

    // Check duplicate ID or Name
    const existing = await db.category.findFirst({
      where: {
        OR: [
          { id },
          { name },
        ],
      },
    });

    if (existing) {
      return NextResponse.json({ error: "Kategori dengan ID atau Nama tersebut sudah ada." }, { status: 400 });
    }

    const created = await db.category.create({
      data: {
        id,
        name,
      },
    });

    return NextResponse.json({
      success: true,
      category: {
        id: created.id,
        name: created.name,
        challengesCount: 0,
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
    const { id, name } = body;

    if (!id) {
      return NextResponse.json({ error: "Category ID is required." }, { status: 400 });
    }

    const trimmedName = typeof name === "string" ? name.trim() : "";
    if (!trimmedName) {
      return NextResponse.json({ error: "Nama kategori wajib diisi." }, { status: 400 });
    }

    const updated = await db.category.update({
      where: { id },
      data: { name: trimmedName },
      include: {
        _count: { select: { challenges: true } },
      },
    });

    return NextResponse.json({
      success: true,
      category: {
        id: updated.id,
        name: updated.name,
        challengesCount: updated._count.challenges,
      },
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

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Category ID is required." }, { status: 400 });
    }

    // Block deletion if category has challenges linked to it
    const challengeCount = await db.challenge.count({
      where: { categoryId: id },
    });

    if (challengeCount > 0) {
      return NextResponse.json(
        {
          error: `Kategori tidak dapat dihapus karena masih digunakan oleh ${challengeCount} challenge/soal. Pindahkan atau hapus soal tersebut terlebih dahulu.`,
          challengeCount,
        },
        { status: 400 }
      );
    }

    await db.category.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Kategori berhasil dihapus." });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
