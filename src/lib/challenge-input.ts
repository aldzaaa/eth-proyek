const difficulties = new Set(["Easy", "Medium", "Hard", "Expert"]);

export function validateChallengeInput(value: unknown, flagPrefix: string): string | null {
  if (!value || typeof value !== "object") return "Data soal tidak valid.";
  const input = value as Record<string, unknown>;
  const title = input.title;
  const category = input.category;
  const points = input.points;
  const flag = input.flag;

  if (typeof title !== "string" || !title.trim() || title.length > 160) return "Judul harus diisi, maksimal 160 karakter.";
  if (typeof category !== "string" || !category.trim() || category.length > 64) return "Kategori soal tidak valid.";
  if (typeof points !== "number" || !Number.isInteger(points) || points < 1 || points > 10000) return "Poin harus bilangan bulat antara 1 dan 10.000.";
  if (typeof flag !== "string" || !flag.startsWith(flagPrefix) || !flag.endsWith("}") || flag.length <= flagPrefix.length + 1 || flag.length > 500) return `Flag harus memakai format ${flagPrefix}...}.`;
  if (input.description !== undefined && (typeof input.description !== "string" || input.description.length > 20000)) return "Deskripsi terlalu panjang.";
  if (!difficulties.has(input.difficulty as string)) return "Tingkat kesulitan tidak valid.";
  if (typeof input.isPrivate !== "boolean") return "Status publikasi tidak valid.";

  if (input.hints !== undefined && !Array.isArray(input.hints)) return "Daftar hint tidak valid.";
  const hints = (input.hints || []) as unknown[];
  if (hints.length > 20) return "Maksimal 20 hint per soal.";
  for (const item of hints) {
    if (!item || typeof item !== "object") return "Hint tidak valid.";
    const hint = item as Record<string, unknown>;
    if (typeof hint.content !== "string" || !hint.content.trim() || hint.content.length > 2000) return "Isi hint harus diisi, maksimal 2.000 karakter.";
    if (typeof hint.cost !== "number" || !Number.isInteger(hint.cost) || hint.cost < 0 || hint.cost > points) return "Biaya hint harus antara 0 dan poin soal.";
  }

  if (input.attachments !== undefined && !Array.isArray(input.attachments)) return "Daftar lampiran tidak valid.";
  const attachments = (input.attachments || []) as unknown[];
  if (attachments.length > 20) return "Maksimal 20 tautan lampiran per soal.";
  for (const item of attachments) {
    if (!item || typeof item !== "object") return "Lampiran tidak valid.";
    const attachment = item as Record<string, unknown>;
    if (typeof attachment.filename !== "string" || !attachment.filename.trim() || attachment.filename.length > 160) return "Nama lampiran harus diisi, maksimal 160 karakter.";
    if (typeof attachment.url !== "string" || attachment.url.length > 2000) return "URL lampiran tidak valid.";
    try {
      const url = new URL(attachment.url);
      if (!(["https:", "http:"].includes(url.protocol))) return "URL lampiran harus memakai HTTP atau HTTPS.";
    } catch {
      return "URL lampiran tidak valid.";
    }
  }
  return null;
}
