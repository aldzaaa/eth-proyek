import { getCurrentUser, isValidOrigin } from "@/lib/auth";
import { roles } from "@/content/portal";
import { hashPassword } from "@/lib/crypto";
import { db } from "@/lib/db";
export async function POST(req: Request) {
  if (!isValidOrigin(req) || !(await getCurrentUser())?.isAdmin)
    return Response.json({ error: "Khusus administrator." }, { status: 403 });
  const input = await req.json().catch(() => null);
  if (
    !input ||
    !Object.hasOwn(roles, input.role) ||
    typeof input.username !== "string" ||
    !/^[a-zA-Z0-9_]{3,32}$/.test(input.username) ||
    typeof input.password !== "string" ||
    input.password.length < 12 ||
    input.password.length > 128
  )
    return Response.json(
      { error: "Gunakan nama 3–32 karakter dan kata sandi 12–128 karakter." },
      { status: 400 },
    );
  try {
    await db.user.create({
      data: {
        username: input.username,
        passwordHash: hashPassword(input.password),
        editorRole: input.role,
        isAdmin: false,
      },
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: "Akun tidak dibuat. Periksa nama pengguna dan database." },
      { status: 409 },
    );
  }
}
