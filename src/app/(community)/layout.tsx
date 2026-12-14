import Link from "next/link";
import { portal } from "@/lib/portal";
import Nav from "./nav";
import "./community.css";
import "./editorial.css";

export default async function CommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="community">
      <a className="skip-link" href="#main">
        Lewati ke konten
      </a>
      <Nav items={(await portal()).map(({ id, title }) => ({ id, title }))} />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div>
            <Link className="footer-brand" href="/">
              ETH-0
            </Link>
            <p>
              Jaringan komputer dan keamanan siber di UIN Maliki Malang sejak
              2009.
            </p>
          </div>
          <div>
            <span className="footer-label">KOMUNITAS</span>
            <Link href="/tentang">Tentang</Link>
            <Link href="/tim">Tim</Link>
            <Link href="/kegiatan">Kegiatan</Link>
            <Link href="/galeri">Galeri</Link>
            <Link href="/prestasi">Prestasi</Link>
            <Link href="/kontak">Kontak</Link>
            <Link href="/rekap">Rekap tahunan</Link>
          </div>
          <div>
            <span className="footer-label">MULAI</span>
            <Link href="/belajar">Belajar</Link>
            <Link href="/arena">Arena CTF</Link>
            <Link href="/gabung">Bergabung</Link>
            <Link href="/anggota">Kartu anggota</Link>
            <Link href="/merchandise">Merchandise</Link>
            <Link href="/privasi">Privasi</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} ETH-0</span>
          <span>Belajar bersama. Berlatih dengan izin.</span>
        </div>
      </footer>
    </div>
  );
}
