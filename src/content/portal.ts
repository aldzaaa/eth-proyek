export const ig = "https://www.instagram.com/ethernet.0/";
export const links = "https://linktr.ee/ethernet.0";
export const kinds = [
  "Kegiatan",
  "Galeri",
  "Potret",
  "Pengurus",
  "Prestasi",
  "Artikel",
  "Pengumuman",
  "Pendaftaran",
  "Merchandise",
  "Divisi",
  "Profil",
  "Video",
  "Anggota",
  "Penerimaan segera",
  "Penerimaan ditutup",
] as const;
export type Post = {
  id: number;
  kind: string;
  title: string;
  label: string;
  body: string;
  link: string;
  published: boolean;
  image: string | null;
};
export const pages = {
  tentang: "Cerita ETH-0",
  tim: "Pengurus",
  kegiatan: "Kegiatan",
  galeri: "Galeri",
  belajar: "Ruang belajar",
  prestasi: "Prestasi",
  ctf: "Kenali CTF",
  gabung: "Bergabung",
  merchandise: "Merchandise",
  kontak: "Kontak",
  privasi: "Privasi",
  rekap: "Rekap tahunan",
  anggota: "Kartu anggota",
};
export const programs = [
  [
    "Study Club",
    "Bawa satu pertanyaan tentang jaringan atau keamanan digital. Di Study Club, anggota bertukar catatan dan membahasnya bersama.",
  ],
  [
    "IT Incubation",
    "Dari pengoperasian dasar Linux dan pengenalan keamanan siber hingga memahami format soal dan mempersiapkan diri untuk CTF Battle.",
  ],
  [
    "Upgrading Member",
    "Sesi untuk memperdalam keterampilan anggota dan berbagi pengalaman mengelola kegiatan komunitas.",
  ],
  [
    "Bootcamp & Seminar",
    "Belajar bersama pemateri dan mendiskusikan topik pilihan. Salah satu tema dalam arsip kami adalah pencegahan perundungan di ruang digital.",
  ],
  [
    "Kompetisi",
    "Berlatih membagi peran, mengatur waktu, dan menjelaskan ide kepada rekan satu tim saat menghadapi tantangan.",
  ],
  [
    "Kolaborasi",
    "Bertemu komunitas lain, bertukar pengalaman, dan merancang kegiatan bersama. Lihat juga dokumentasi Release Party di Instagram.",
  ],
];
export function validPost(p: Partial<Post>) {
  return (
    kinds.some((k) => k === p.kind) &&
    typeof p.title === "string" &&
    !!p.title.trim() &&
    p.title.length <= 150 &&
    typeof p.body === "string" &&
    p.body.length <= 12000 &&
    typeof p.label === "string" &&
    p.label.length <= 150 &&
    typeof p.link === "string" &&
    p.link.length <= 1000 &&
    (!p.link || (/^https:\/\//.test(p.link) && URL.canParse(p.link))) &&
    typeof p.published === "boolean" &&
    (p.kind !== "Pendaftaran" || !p.published || !!p.link) &&
    (p.image === null ||
      (typeof p.image === "string" &&
        p.image.length < 1900000 &&
        /^data:image\/(?:png|jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(
          p.image,
        )))
  );
}
export const roles: Record<string, readonly string[]> = {
  Pengurus: [
    "Pengurus",
    "Profil",
    "Divisi",
    "Anggota",
    "Pendaftaran",
    "Penerimaan segera",
    "Penerimaan ditutup",
    "Kegiatan",
    "Pengumuman",
    "Prestasi",
  ],
  Creative: ["Galeri", "Potret", "Merchandise", "Video"],
  Editor: ["Artikel"],
};
export const recruitment = [
  "Pendaftaran",
  "Penerimaan segera",
  "Penerimaan ditutup",
];
export function permissions(
  user: { isAdmin: boolean; editorRole: string | null } | null,
): readonly string[] {
  if (user?.isAdmin) return kinds;
  return user?.editorRole && Object.hasOwn(roles, user.editorRole)
    ? roles[user.editorRole]
    : [];
}
