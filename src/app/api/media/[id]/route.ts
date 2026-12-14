import { db } from "@/lib/db";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1)
    return new Response(null, { status: 404 });
  const row = await db.communityPost.findFirst({
    where: { id, published: true },
    select: { image: true },
  });
  if (!row?.image) return new Response(null, { status: 404 });
  const [prefix, data] = row.image.split(",");
  return new Response(Buffer.from(data, "base64"), {
    headers: {
      "Content-Type": prefix.slice(5, -7),
      "Cache-Control": "private, no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
