import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isValidOrigin } from "@/lib/auth";
import { hashPassword } from "@/lib/crypto";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const users = await db.user.findMany({
      orderBy: [
        { isAdmin: "desc" },
        { points: "desc" },
      ],
      select: {
        id: true,
        username: true,
        isAdmin: true,
        points: true,
        solvesCount: true,
        status: true,
        groupId: true,
        group: {
          select: {
            id: true,
            name: true,
          },
        },
        joinedAt: true,
      },
    });

    const formatted = users.map((u) => ({
      id: u.id,
      username: u.username,
      isAdmin: u.isAdmin,
      points: u.points,
      solvesCount: u.solvesCount,
      status: u.status,
      groupId: u.groupId,
      groupName: u.group?.name || null,
      joinedAt: u.joinedAt.toISOString(),
    }));

    return NextResponse.json({ users: formatted });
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
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password.trim() : "";
    const points = typeof body.points === "number" ? body.points : 0;
    const isAdmin = Boolean(body.isAdmin);
    const status = body.status === "BANNED" ? "BANNED" : "ACTIVE";
    const groupId = typeof body.groupId === "string" && body.groupId ? body.groupId : null;

    if (!username) {
      return NextResponse.json({ error: "Username is required." }, { status: 400 });
    }

    const passwordHash = isAdmin && password ? hashPassword(password) : null;

    const newUser = await db.user.create({
      data: {
        username,
        passwordHash,
        points,
        isAdmin,
        status,
        groupId,
      },
      include: {
        group: true,
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        username: newUser.username,
        isAdmin: newUser.isAdmin,
        points: newUser.points,
        solvesCount: newUser.solvesCount,
        status: newUser.status,
        groupId: newUser.groupId,
        groupName: newUser.group?.name || null,
        joinedAt: newUser.joinedAt.toISOString(),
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
    const { id, username, password, points, isAdmin, status, groupId, action } = body;

    if (!id) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    if (action === "reset") {
      await db.$transaction([
        db.solve.deleteMany({ where: { userId: id } }),
        db.hintUnlock.deleteMany({ where: { userId: id } }),
        db.user.update({
          where: { id },
          data: { points: 0, solvesCount: 0 },
        }),
      ]);

      const resetUser = await db.user.findUnique({
        where: { id },
        include: { group: true },
      });
      return NextResponse.json({
        success: true,
        user: resetUser
          ? {
              ...resetUser,
              groupName: resetUser.group?.name || null,
              joinedAt: resetUser.joinedAt.toISOString(),
            }
          : null,
      });
    }

    const updatedUser = await db.user.update({
      where: { id },
      data: {
        username: username !== undefined ? String(username).trim() : undefined,
        passwordHash: password && String(password).trim() ? hashPassword(String(password).trim()) : undefined,
        points: points !== undefined ? Number(points) : undefined,
        isAdmin: isAdmin !== undefined ? Boolean(isAdmin) : undefined,
        status: status !== undefined ? (status === "BANNED" ? "BANNED" : "ACTIVE") : undefined,
        groupId: groupId !== undefined ? (groupId ? String(groupId) : null) : undefined,
      },
      include: {
        group: true,
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: updatedUser.id,
        username: updatedUser.username,
        isAdmin: updatedUser.isAdmin,
        points: updatedUser.points,
        solvesCount: updatedUser.solvesCount,
        status: updatedUser.status,
        groupId: updatedUser.groupId,
        groupName: updatedUser.group?.name || null,
        joinedAt: updatedUser.joinedAt.toISOString(),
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
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    await db.user.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
