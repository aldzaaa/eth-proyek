import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSession, isValidOrigin } from "@/lib/auth";
import { verifyPassword, hashPassword } from "@/lib/crypto";

export async function POST(req: Request) {
  try {
    if (!isValidOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const body = await req.json();
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username) {
      return NextResponse.json({ error: "Username is required" }, { status: 400 });
    }

    if (username.length < 3 || username.length > 32) {
      return NextResponse.json({ error: "Username must be 3-32 characters" }, { status: 400 });
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return NextResponse.json({ error: "Username must be alphanumeric and underscores only" }, { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { username },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Account not registered. Please contact the administrator." },
        { status: 404 }
      );
    }

    if (user.status === "BANNED") {
      return NextResponse.json({ error: "This account has been suspended" }, { status: 403 });
    }

    const requiresPassword = user.isAdmin || !!user.editorRole;

    if (requiresPassword) {
      if (!password) {
        return NextResponse.json({
          requirePassword: true,
          isAdmin: user.isAdmin,
          message: "Security key / password required for this account.",
        });
      }

      const adminSecret = process.env.ADMIN_SECRET;
      if (!user.passwordHash && (!user.isAdmin || !adminSecret)) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
      }
      let isValid = false;

      if (user.passwordHash) {
        isValid = verifyPassword(password, user.passwordHash);
      } else if (user.isAdmin) {
        isValid = password === adminSecret;
        if (isValid) {
          await db.user.update({
            where: { id: user.id },
            data: { passwordHash: hashPassword(password) },
          });
        }
      }

      if (!isValid) {
        return NextResponse.json({ error: "Invalid password / security key." }, { status: 401 });
      }
    }

    await createSession({
      userId: user.id,
      username: user.username,
      isAdmin: user.isAdmin,
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        isAdmin: user.isAdmin,
        editorRole:user.editorRole, points: user.points,
        solvesCount: user.solvesCount,
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
