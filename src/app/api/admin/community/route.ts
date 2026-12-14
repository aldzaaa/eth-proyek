import { db } from "@/lib/db";
import { getCurrentUser, isValidOrigin } from "@/lib/auth";
import { validPost, permissions, recruitment } from "@/content/portal";
const error = (message: string, status: number) =>
  Response.json({ error: message }, { status });
export async function GET() {
  const user = await getCurrentUser(),
    allowed = permissions(user);
  if (!allowed.length) return error("Masuk sebagai admin.", 403);
  return Response.json(
    {
      allowed,
      admin: user?.isAdmin,
      rows: await db.communityPost.findMany({
        where: { kind: { in: [...allowed] } },
        orderBy: { updatedAt: "desc" },
      }),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(req: Request) {
  const allowed = permissions(await getCurrentUser());
  if (!isValidOrigin(req) || !allowed.length)
    return error("Akses ditolak.", 403);
  const p = await req.json().catch(() => null);
  if (!p || !validPost(p) || !Number.isSafeInteger(p.id) || p.id < 0)
    return error(
      "Periksa judul, tautan HTTPS, ukuran foto dan isian. Pendaftaran aktif memerlukan tautan.",
      400,
    );
  const { id, kind, title, body, label, link, image, published } = p;
  if (!allowed.includes(kind)) return error("Jenis di luar peran.", 403);
  const data = {
    kind,
    title: title.trim(),
    body,
    label,
    link,
    image,
    published,
  };
  try {
    const row = await db.$transaction(async (tx) => {
      if (recruitment.includes(kind) && published)
        await tx.communityPost.updateMany({
          where: { kind: { in: recruitment }, published: true },
          data: { published: false },
        });
      return id
        ? tx.communityPost.update({
            where: { id, kind: { in: [...allowed] } },
            data,
          })
        : tx.communityPost.create({ data });
    });
    return Response.json({ id: row.id });
  } catch {
    return error("Gagal menyimpan. Periksa koneksi database.", 500);
  }
}
