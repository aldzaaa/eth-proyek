import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { galleryPhotos, members } from "@/content/community";

const pages = {
  tentang: {
    tag: "TENTANG KOMUNITAS",
    title: "Tempat rasa ingin tahu bertemu dengan tanggung jawab.",
    lead: "ETH-0 adalah komunitas belajar keamanan siber. Kami memahami konsep, berdiskusi, lalu mencoba tantangan dalam lingkungan yang aman.",
    content: <>
      <div className="prose-block"><h2>Apa yang kami lakukan?</h2><p>Keamanan siber membahas cara sistem dan data tetap terlindungi. Bidangnya luas, dari jaringan dan sistem operasi sampai keamanan aplikasi web. Tidak ada satu jalur yang harus ditempuh semua orang. ETH-0 menyediakan ruang untuk memulai dari dasar, bertanya, dan belajar bersama.</p></div>
      <div className="mini-grid">
        <div><strong>BELAJAR</strong><h2>Bangun fondasi</h2><p>Mulai dari cara kerja teknologi, lalu lanjut ke topik yang paling menarik bagimu.</p></div>
        <div><strong>BERBAGI</strong><h2>Tumbuh bersama</h2><p>Diskusi dan kegiatan komunitas membantu pengetahuan terus bergerak.</p></div>
        <div><strong>ETIKA</strong><h2>Praktik dengan izin</h2><p>Eksperimen dilakukan pada sistem sendiri atau lingkungan latihan yang mengizinkannya.</p></div>
      </div>
      <div className="info-panel follow-panel"><h2>Bagaimana cara bergabung?</h2><p>Jalur pendaftaran dan kontak resmi belum ditetapkan untuk ditampilkan di website. Sambil menunggu, kamu bisa mengenal topik yang dipelajari dan melihat kabar kegiatan.</p><Link className="text-link" href="/belajar">Lihat ruang belajar</Link></div>
    </>,
  },
  tim: {
    tag: "ORANG DI BALIK ETH-0",
    title: "Kenali orang yang menggerakkan komunitas.",
    lead: "Pengurus ditampilkan menurut periode, peran, dan divisinya setelah identitas serta foto disetujui untuk publikasi.",
    content: <>
      <div className="prose-block"><h2>Tim ETH-0</h2><p>Setiap orang membawa bidang dan pengalaman yang berbeda. Profil di bawah ini diperbarui ketika data resmi dari pengurus tersedia.</p></div>
      {members.length ? (
        <div className="member-grid">
          {members.map((member) => (
            <figure className="member-card" key={`${member.period}-${member.name}`}>
              <Image src={member.photo} alt={member.alt} width={800} height={1000} sizes="(max-width: 440px) 100vw, (max-width: 700px) 50vw, 33vw" />
              <figcaption><strong>{member.name}</strong><span>{member.role} · {member.division}</span><span>Periode {member.period}</span></figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="info-panel"><span className="eyebrow">PERIODE 2026–2027</span><h2>Profil pengurus belum diterbitkan.</h2><p>Nama dan foto akan muncul setelah data dikonfirmasi oleh pengurus.</p></div>
      )}
    </>,
  },
  kegiatan: {
    tag: "KEGIATAN",
    title: "Belajar juga terjadi saat kita bertemu.",
    lead: "Kegiatan menjadi tempat bertukar pengalaman, mengajukan pertanyaan, dan mencoba hal baru bersama.",
    content: <><div className="prose-block"><h2>Agenda dan catatan</h2><p>Ketika kegiatan resmi diterbitkan, informasi waktu, tempat atau format acara, dan dokumentasinya akan tampil di sini.</p></div><div className="info-panel"><h2>Belum ada kegiatan terbit.</h2><p>Periksa kembali halaman ini ketika pengurus mengumumkan agenda pertama.</p></div></>,
  },
  galeri: {
    tag: "GALERI",
    title: "Cerita komunitas dalam gambar.",
    lead: "Dokumentasi kegiatan ETH-0 disertai konteks agar momen belajar dan kebersamaan mudah ditemukan kembali.",
    content: <>
      {galleryPhotos.length ? (
        <div className="gallery-grid">
          {galleryPhotos.map((item) => (
            <figure className="gallery-card" key={item.photo}>
              <Image src={item.photo} alt={item.alt} width={1200} height={800} sizes="(max-width: 440px) 100vw, (max-width: 700px) 50vw, 33vw" />
              <figcaption><strong>{item.title}</strong>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="info-panel"><h2>Album belum tersedia.</h2><p>Foto kegiatan akan tampil setelah dokumentasi dipilih dan disetujui untuk publikasi.</p></div>
      )}
    </>,
  },
  belajar: {
    tag: "RUANG BELAJAR",
    title: "Mulai dari dasar, lanjut dengan percaya diri.",
    lead: "Fondasi yang jelas membantu kita memahami tantangan, bukan sekadar menebak langkah.",
    content: <><div className="prose-block"><h2>Jalur awal</h2><p>Kenali etika dan batas izin saat berlatih. Setelah itu pahami jaringan, Linux, dan web, lalu coba tantangan CTF yang sesuai kemampuan.</p></div><div className="mini-grid"><div><strong>LANDASAN</strong><h2>Keamanan dan etika</h2><p>Pahami tujuan perlindungan sistem dan kapan sebuah pengujian boleh dilakukan.</p></div><div><strong>FONDASI</strong><h2>Jaringan dan Linux</h2><p>Pelajari alamat, koneksi, berkas, proses, serta alat dasar.</p></div><div><strong>PRAKTIK</strong><h2>Web dan CTF</h2><p>Kenali cara aplikasi web bekerja, lalu berlatih di arena yang disediakan.</p></div></div><div className="info-panel follow-panel"><h2>Materi pertama sedang disiapkan.</h2><p>Katalog akan diisi setelah artikel resmi tersedia. Sementara itu, kamu bisa mengenal cara kerja CTF.</p><Link className="text-link" href="/ctf">Kenali CTF</Link></div></>,
  },
  ctf: {
    tag: "CAPTURE THE FLAG",
    title: "Latihan yang mengubah teori menjadi pengalaman.",
    lead: "CTF mengajak peserta memahami masalah, mencari petunjuk, dan menemukan solusi pada sistem yang memang disediakan untuk latihan.",
    content: <><div className="prose-block"><h2>Bagaimana cara memulainya?</h2><p>Baca aturan arena, lalu pilih tantangan sesuai kemampuan. Catat apa yang kamu coba dan mengapa suatu langkah berhasil atau gagal. Gunakan hanya target yang diizinkan oleh platform latihan.</p></div><div className="info-panel follow-panel"><h2>Arena ETH-0</h2><p>Masuk untuk melihat tantangan yang sudah diterbitkan dan papan peringkat. Ketersediaan soal mengikuti jadwal event dari pengurus.</p><Link className="text-link" href="/arena">Buka arena CTF</Link></div></>,
  },
  privasi: {
    tag: "PRIVASI",
    title: "Data dan identitas perlu dihormati.",
    lead: "Informasi tentang data yang digunakan pada situs komunitas dan arena CTF ETH-0.",
    content: <div className="info-panel"><h2>Informasi privasi</h2><p>Nama, peran, dan foto pengurus serta dokumentasi kegiatan hanya diterbitkan setelah mendapat persetujuan. Halaman komunitas tidak membuka pendaftaran akun anggota.</p><p>Arena CTF menggunakan nama pengguna, grup, skor, riwayat solve, percobaan flag, serta informasi perangkat dan alamat IP untuk menjalankan lomba dan menjaga keamanannya. Sesi masuk disimpan melalui cookie. Pengurus perlu menyediakan kontak resmi untuk permintaan koreksi atau penghapusan sebelum situs digunakan secara publik.</p></div>,
  },
} as const;

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  return { title: section in pages ? pages[section as keyof typeof pages].tag : "Halaman tidak ditemukan" };
}

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!(section in pages)) notFound();
  const page = pages[section as keyof typeof pages];
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">{page.tag}</span><h1>{page.title}</h1><p>{page.lead}</p></div></section>
    <section className="page-content"><div className="container">{page.content}</div></section>
  </>;
}
