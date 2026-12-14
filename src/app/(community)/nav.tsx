"use client";

import { Search } from "./interactions";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Tentang", "/tentang"],
  ["Tim", "/tim"],
  ["Kegiatan", "/kegiatan"],
  ["Galeri", "/galeri"],
  ["Belajar", "/belajar"],
  ["Prestasi", "/prestasi"],
] as const;

export default function Nav({
  items,
}: {
  items: { id: number; title: string }[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link
          className="brand"
          href="/"
          aria-label="ETH-0, beranda"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            <Image src="/eth0-logo.jpg" alt="" width={48} height={48} />
          </span>
          <span>
            ETH<span className="accent">-</span>0
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Search posts={items} />
        <Link className="nav-cta" href="/arena">
          Arena ↗
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Navigasi mobile"
        hidden={!open}
      >
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
