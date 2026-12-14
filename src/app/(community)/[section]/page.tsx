import { Team } from "../team";
import { Lessons } from "../lessons";
import { notFound } from "next/navigation";
import Link from "next/link";
import { pages, ig, links, recruitment } from "@/content/portal";
import { portal } from "@/lib/portal";
import { Action, Band, Cards, Focus, Programs, Story } from "../shared";
import { Collection } from "../interactions";
import { getCurrentUser } from "@/lib/auth";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props) {
  return {
    title: pages[(await params).section as keyof typeof pages] || "ETH-0",
  };
}
export default async function Section({ params }: Props) {
  const { section: s } = await params;
  if (!Object.hasOwn(pages, s)) notFound();
  const posts = await portal(),
    of = (kind: string) => posts.filter((p) => p.kind === kind);
  if (s === "tim")
    return (
      <Team
        posts={of("Pengurus")}
        groups={of("Divisi")}
        cover={of("Potret").find(
          (p) => p.title === "Satu tim, satu bingkai" && p.image,
        )}
      />
    );
  const media = posts.filter(
    (p) =>
      ["Galeri", "Potret", "Kegiatan", "Prestasi"].includes(p.kind) && p.image,
  );
  const events = of("Kegiatan").sort((a, b) => b.label.localeCompare(a.label));
  const periods = [
    ...new Set(posts.map((p) => p.label.match(/^\d{4}/)?.[0]).filter(Boolean)),
  ]
    .sort()
    .reverse();
  const notice = posts.find((x) => recruitment.includes(x.kind));
  const join = of("Pendaftaran")[0];
  const user =
    s === "anggota" ? await getCurrentUser().catch(() => null) : null;
  return (
    <div className="editorial wrap sub">
      <small>ETHERNET–0　/　UIN MALIKI MALANG</small>
      <h1>
        {pages[s as keyof typeof pages]}
        <b>.</b>
      </h1>
      {s === "tentang" && (
        <>
          <Story />
          <Cards rows={of("Profil")} />
          <Band
            tag="PERJALANAN"
            title="Dari satu angkatan ke angkatan berikutnya."
          >
            <p>
              2009　/　Mahasiswa Teknik Informatika membentuk ETH-0 untuk
              belajar networking dan cyber security bersama.
            </p>
            <p>
              2025　/　Materi pengenalan ETH-0 merekam Study Club, kolaborasi,
              lomba, dan IT Incubation.
            </p>
            <p>
              2026–2027　/　Kenali kepengurusan periode ini dan ikuti kabar
              terbaru mereka.
            </p>
            <Action to="/tim">Lihat tim</Action>
          </Band>
          <Focus />
          <Band
            tag="PRINSIP BELAJAR"
            title="Penasaran, terbuka, bertanggung jawab."
          >
            <p>
              Mulai dari pertanyaan sederhana. Ceritakan kembali apa yang kamu
              pahami kepada teman. Saat berlatih, hormati privasi dan gunakan
              hanya lingkungan yang memang diizinkan.
            </p>
            <Action to="/gabung">Ikut belajar</Action>
          </Band>
        </>
      )}
      {s === "kegiatan" && (
        <>
          <p>
            Agenda, dokumentasi, dan program komunitas dari Study Club hingga
            kompetisi.
          </p>
          {events.length > 0 && (
            <Band tag="KALENDER / ARSIP" title="Catatan kegiatan">
              <Cards rows={events} />
            </Band>
          )}
          <Programs />
          <Action to={ig}>Kabar jadwal terbaru</Action>
        </>
      )}
      {s === "galeri" && (
        <>
          <p>
            Dokumentasi belajar, kolaborasi, dan kompetisi. Buka foto untuk
            menelusuri album.
          </p>
          {media.length > 0 && <Collection posts={media} />}
          <Cards rows={of("Video")} />
          <Action to={ig}>Lihat sorotan Instagram</Action>
        </>
      )}
      {s === "prestasi" && (
        <>
          <p>
            Arsip partisipasi dan pencapaian tim ETH-0. Setiap catatan memuat
            hasil yang telah dikonfirmasi pengurus.
          </p>
          <Cards rows={of("Prestasi")} />
          <Action to="/rekap">Rekap tahunan</Action>
        </>
      )}
      {s === "belajar" && (
        <>
          <Lessons />
          {of("Artikel").length > 0 && (
            <Band tag="REDAKSI ETH-0" title="Bacaan tambahan">
              <Cards rows={of("Artikel")} />
            </Band>
          )}
        </>
      )}
      {s === "ctf" && (
        <>
          <p>
            Capture The Flag adalah kompetisi pemecahan masalah. Setiap soal
            memiliki jawaban khusus yang disebut flag. Poin dari jawaban benar
            akan tercatat di papan peringkat.
          </p>
          <Band tag="SEBELUM MULAI" title="Ikuti aturan acara.">
            <p>
              Periksa waktu pertandingan, format tim, dan batas latihan. Gunakan
              hanya materi yang disediakan panitia. Jaga jawaban tim selama
              pertandingan dan diskusikan pengalamanmu setelah acara selesai.
            </p>
            <Action to="/arena">Masuk arena</Action>
          </Band>
        </>
      )}
      {s === "gabung" && (
        <>
          {notice && <h3>{notice.title}</h3>}
          <p>
            {notice?.body ||
              "Tertarik ikut Study Club atau IT Incubation? Pantau jadwal penerimaan anggota dan tanyakan persyaratan periode ini melalui Instagram ETH-0."}
          </p>
          <Action to={join?.link || ig}>
            {join?.title || "Tanya pengurus"}
          </Action>
        </>
      )}
      {s === "merchandise" && (
        <>
          <p>
            Cek ketersediaan produk, periode pemesanan, dan informasi
            pengambilan melalui kanal komunitas.
          </p>
          <Cards rows={of("Merchandise")} />
          <Action to={links}>Linktree ETH-0</Action>
        </>
      )}
      {s === "kontak" && (
        <>
          <p>
            Teknik Informatika, UIN Maulana Malik Ibrahim Malang. Untuk bertanya
            tentang komunitas, kolaborasi atau koreksi konten, hubungi pengurus.
          </p>
          <Action to={ig}>@ethernet.0</Action>
        </>
      )}
      {s === "privasi" && (
        <>
          <p>
            Nama, peran, dan foto anggota diterbitkan dengan persetujuan. Arena
            mencatat nama pengguna, grup, skor, riwayat jawaban, percobaan,
            informasi perangkat, dan alamat IP untuk menjalankan lomba. Cookie
            sesi mempertahankan status masuk.
          </p>
          <p>
            Untuk meminta koreksi atau penghapusan informasi, hubungi pengurus
            dengan menyertakan tautan halaman terkait.
          </p>
          <Action to="/kontak">Hubungi pengurus</Action>
        </>
      )}
      {s === "rekap" && (
        <>
          {periods.map((y) => (
            <Band key={y} tag="ARSIP" title={String(y)}>
              <p>
                {
                  posts.filter(
                    (p) =>
                      p.kind === "Kegiatan" && p.label.startsWith(String(y)),
                  ).length
                }{" "}
                catatan kegiatan ·{" "}
                {
                  posts.filter(
                    (p) =>
                      p.kind === "Prestasi" && p.label.startsWith(String(y)),
                  ).length
                }{" "}
                catatan kompetisi
              </p>
              <Cards
                rows={posts.filter((p) => p.label.startsWith(String(y)))}
              />
            </Band>
          ))}
          <Action to="/kegiatan">Kegiatan komunitas</Action>
        </>
      )}
      {s === "anggota" && of("Anggota").length > 0 && (
        <Band tag="ETH-ID" title="Kartu komunitas">
          <div className="tiles">
            {of("Anggota").map((m) => (
              <Link key={m.id} className="memberpass" href={"/baca/" + m.id}>
                <small>ETH-0 / {m.label}</small>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <strong>ETH-{String(m.id).padStart(4, "0")} ↗</strong>
              </Link>
            ))}
          </div>
        </Band>
      )}
      {s === "anggota" &&
        (user ? (
          <div className="arenaBand">
            <small>ETH-0 / PROFIL PESERTA ARENA</small>
            <h2>{user.username}</h2>
            <p>
              {user.groupName || "Individu"} · {user.points} poin ·{" "}
              {user.solvesCount} soal selesai
            </p>
            <Link href="/scoreboard">Papan peringkat ↗</Link>
          </div>
        ) : (
          <>
            <p>
              Masuk ke arena untuk melihat kartu peserta, grup, dan perkembangan
              skormu. Kartu ini menampilkan profil kompetisi.
            </p>
            <Action to="/arena">Masuk arena</Action>
          </>
        ))}
    </div>
  );
}
