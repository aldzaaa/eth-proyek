import { cache } from "react";
import { db } from "./db";
import type { Post } from "@/content/portal";
export const portal = cache(async function portal() {
  if (!process.env.DATABASE_URL) return [];
  try {
    const rows = await db.communityPost.findMany({
      where: { published: true },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        title: true,
        kind: true,
        label: true,
        body: true,
        link: true,
        published: true,
        updatedAt: true,
      },
    });
    const media = await db.communityPost.findMany({
      where: { published: true, image: { not: null } },
      select: { id: true },
    });
    const ids = new Set(media.map((m) => m.id));
    return rows.map(({ updatedAt, ...p }): Post => ({
      ...p,
      image: ids.has(p.id)
        ? "/api/media/" + p.id + "?v=" + updatedAt.getTime()
        : null,
    }));
  } catch {
    console.warn(
      "Data komunitas tidak tersedia. Periksa koneksi dan migrasi MySQL.",
    );
    return [];
  }
});
