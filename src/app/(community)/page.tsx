import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "ETH-0 | Komunitas Keamanan Siber",
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-label">ETH-0 / KOMUNITAS KEAMANAN SIBER</span>
            <h1>Keamanan siber dimulai dari <em>rasa ingin tahu.</em></h1>
            <p>Tempat memahami dasar, bertukar pengetahuan, dan bertumbuh bersama. Mulai dari pertanyaan sederhana, lalu temukan arah belajarmu sendiri.</p>
            <div className="hero-actions">
              <Link className="button" href="/tentang">Kenali ETH-0</Link>
              <Link className="button button-ghost" href="/arena">Masuk arena CTF</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <Image src="/eth0-logo.jpg" alt="" width={640} height={640} />
          </div>
        </div>
      </section>

      <section className="section intro">
        <div className="container intro-grid">
          <div>
            <span className="section-kicker">TENTANG ETH-0</span>
            <h2>Sebuah komunitas untuk <em>terus belajar.</em></h2>
          </div>
          <div className="intro-copy">
            <p>Keamanan siber bukan hanya soal alat. Memahami cara teknologi bekerja, mengenali risikonya, dan menghormati batas izin adalah bagian dari proses yang sama.</p>
            <p>ETH-0 menjadi ruang bagi orang yang ingin menempuh proses itu bersama. Kamu bisa mulai dari dasar, bertanya, lalu berbagi apa yang kamu pelajari.</p>
            <Link className="inline-link" href="/tentang">Baca tentang komunitas</Link>
          </div>
        </div>
      </section>

      <section className="section routes">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">JELAJAHI</span>
            <h2>Pilih langkah pertamamu.</h2>
            <p>Belajar, bertemu, dan berlatih saling melengkapi. Mulai dari bagian yang paling membuatmu penasaran.</p>
          </div>
          <div className="route-list">
            <Link href="/belajar" className="route-item"><span className="route-copy"><strong>Belajar dari dasar</strong><small>Etika, jaringan, Linux, dan web melalui jalur yang bertahap.</small></span></Link>
            <Link href="/kegiatan" className="route-item"><span className="route-copy"><strong>Ikuti kegiatan</strong><small>Bertanya, bertemu, dan bertukar pengalaman dengan komunitas.</small></span></Link>
            <Link href="/arena" className="route-item"><span className="route-copy"><strong>Berlatih di arena</strong><small>Kerjakan tantangan CTF pada lingkungan yang disediakan ETH-0.</small></span></Link>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="container values-grid">
          <span className="section-kicker">CARA KAMI BELAJAR</span>
          <div>
            <h2>Rasa ingin tahu perlu <em>arah yang tepat.</em></h2>
            <p>Mulai dengan memahami konsep. Coba di lingkungan latihan yang sah. Catat temuanmu, bahas pertanyaannya, lalu lanjutkan ke topik berikutnya.</p>
            <Link className="button" href="/belajar">Lihat ruang belajar</Link>
          </div>
        </div>
      </section>
    </>
  );
}
