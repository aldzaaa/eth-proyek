import Link from "next/link";
import Nav from "./nav";
import "./community.css";

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="community">
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <Nav />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div>
            <Link className="footer-brand" href="/">ETH-0</Link>
            <p>Ruang belajar keamanan siber yang tumbuh bersama rasa ingin tahu dan tanggung jawab.</p>
          </div>
          <div>
            <span className="footer-label">KOMUNITAS</span>
            <Link href="/tentang">Tentang</Link>
            <Link href="/tim">Tim</Link>
            <Link href="/kegiatan">Kegiatan</Link>
            <Link href="/galeri">Galeri</Link>
          </div>
          <div>
            <span className="footer-label">MULAI</span>
            <Link href="/belajar">Belajar</Link>
            <Link href="/arena">Arena CTF</Link>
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
