import { divisions } from "@/content/team";
import { lessons } from "@/content/cyber";
import Link from "next/link";
import Image from "next/image";
import { portal } from "@/lib/portal";
import { ig, recruitment } from "@/content/portal";
import { Action, Band, Cards, Focus, Mark, Programs, Story } from "./shared";
import { Terminal, Collection, LiveEvent } from "./interactions";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
export const metadata = { title: "Ethernet-0 Community · UIN Maliki Malang" };
export default async function Home() {
  const posts = await portal();
  const of = (kind: string) => posts.filter((p) => p.kind === kind);
  const portraits = of("Potret").filter((p) => p.image);
  const photos = posts.filter(
    (p) => p.image && ["Galeri", "Kegiatan", "Prestasi"].includes(p.kind),
  );
  const event = process.env.DATABASE_URL
    ? await db.eventConfig
        .findUnique({ where: { id: "main" } })
        .catch(() => null)
    : null;
  const notice = posts.find((x) => recruitment.includes(x.kind));
  const join = of("Pendaftaran")[0];
  return (
    <div className="editorial">
      <section className="cover wrap">
        <div>
          <small>
            <i /> UIN MALIKI MALANG　/　EST. 2009
          </small>
          <h1>
            ETHERNET
            <br />
            ZERO<b>.</b>
          </h1>
          <p>
            Komunitas mahasiswa Teknik Informatika untuk belajar jaringan
            komputer dan keamanan siber bersama di Malang.
          </p>
          <div className="actions">
            <Action to="#cerita">Jelajahi ETH-0</Action>
            <Link href="/arena">Arena CTF ↗</Link>
          </div>
        </div>
        <Mark />
        <div className="strip">
          <span>NETWORK RESEARCH, ATTACK, AND DEFENSE!</span>
          <a href="#cerita">SCROLL ↓</a>
        </div>
      </section>
      <div className="ribbon" aria-hidden="true">
        {[1, 2].map((n) => (
          <span key={n}>
            NETWORKING　✳　CYBER SECURITY　✳　STUDY CLUB　✳　IT
            INCUBATION　✳　CTF BATTLE　✳　
          </span>
        ))}
      </div>
      <div className="wrap">
        {of("Pengumuman").length > 0 && (
          <Band tag="TERKINI" title="Kabar ETH-0">
            <Cards rows={of("Pengumuman").slice(0, 3)} />
          </Band>
        )}
        <Band
          tag="01 / KOMUNITAS"
          title="Satu ruang belajar sejak 2009."
          id="cerita"
        >
          <div className="pair">
            {photos[0]?.image ? (
              <Image
                className="wide"
                src={photos[0].image}
                alt={photos[0].title}
                unoptimized
                width={800}
                height={530}
              />
            ) : (
              <Mark />
            )}
            <div>
              <Story />
              <Action to="/tentang">Cerita kami</Action>
            </div>
          </div>
        </Band>
        <nav className="netmap" aria-label="Peta komunitas">
          <Link href="/tim">Pengurus</Link>
          <Link href="/belajar">Belajar</Link>
          <Link href="/kegiatan">Kegiatan</Link>
          <Link href="/arena">Arena CTF</Link>
          <Link href="/tentang">ETH-0</Link>
        </nav>
        <div className="numbers">
          {[
            ["2009", "Tahun berdiri"],
            ["02", "Bidang utama"],
            ["06", "Bentuk kegiatan"],
          ].map(([v, k]) => (
            <div key={k}>
              <strong>{v}</strong>
              <small>{k}</small>
            </div>
          ))}
        </div>
        <Band tag="02 / FOKUS" title="Dari koneksi ke proteksi.">
          <Focus />
          <Action to="/belajar">Mulai belajar</Action>
        </Band>
        <Band tag="03 / PROGRAM" title="Cara kami belajar.">
          <Programs />
        </Band>
        <Band tag="04 / KEGIATAN" title="Di dalam dan di luar kelas.">
          {of("Kegiatan").length ? (
            <Cards rows={of("Kegiatan").slice(0, 3)} />
          ) : (
            <p>
              Lihat cerita Study Club, IT Incubation, dan Release Party di
              sorotan Instagram kami.
            </p>
          )}
          <Action to="/kegiatan">Jelajahi kegiatan</Action>
        </Band>
        <Band tag="05 / PENGURUS 2026–2027" title="Di balik ETH-0.">
          <div className="layers">
            {divisions.map(({ id: k, name }) => (
              <Link key={k} href={"/tim#" + k}>
                {name} ↗
              </Link>
            ))}
          </div>
          <Action to="/tim">Kenali pengurus</Action>
        </Band>
        <Band tag="06 / PRESTASI" title="Cerita dari kompetisi.">
          <Cards rows={of("Prestasi").slice(0, 3)} />
          <Action to="/prestasi">Arsip kompetisi</Action>
        </Band>
        <Band tag="07 / RUANG BELAJAR" title="Dasar keamanan siber.">
          <Cards rows={of("Artikel").slice(0, 3)} />
          {lessons.slice(0, 3).map(({ id: tag, title: name }, i) => (
            <Link key={tag} className="lineitem" href={"/belajar#materi-" + i}>
              {name} ↗
            </Link>
          ))}
          <Action to="/belajar">Semua materi</Action>
        </Band>
        <section className="arenaBand">
          <small>08 / CAPTURE THE FLAG</small>
          <h2>
            ENTER THE
            <br />
            ARENA_
          </h2>
          <LiveEvent
            event={
              event
                ? {
                    title: event.title,
                    start: +event.startAt,
                    end: +event.endAt,
                    paused: event.isPaused,
                  }
                : null
            }
          />
          <div className="actions">
            <Action to="/arena">Masuk arena</Action>
            <Link href="/scoreboard">Papan peringkat ↗</Link>
            <Link href="/ctf">Panduan peserta</Link>
          </div>
          <Terminal />
        </section>
        <Band tag="09 / GALERI" title="Momen bersama.">
          {(photos.length > 0 || portraits.length > 0) && (
            <Collection
              posts={[...portraits.slice(0, 3), ...photos].slice(0, 6)}
            />
          )}
          <Action to="/galeri">Semua dokumentasi</Action>
        </Band>
        <Band tag="10 / SOSIAL" title="Terhubung di luar kelas.">
          <div className="actions">
            <Action to={ig}>@ethernet.0</Action>
            <Link href="/merchandise">Merchandise ↗</Link>
            <Link href="/rekap">Rekap tahunan ↗</Link>
          </div>
        </Band>
        <Band tag="11 / BERGABUNG" title="Mau ikut belajar?">
          {notice && <h3>{notice.title}</h3>}
          <p>
            {notice?.body ||
              "Kenali program kami dan ikuti kabar penerimaan anggota melalui Instagram ETH-0."}
          </p>
          <Action to={join?.link || "/gabung"}>
            {join ? "Daftar sekarang" : "Cara bergabung"}
          </Action>
        </Band>
      </div>
    </div>
  );
}
