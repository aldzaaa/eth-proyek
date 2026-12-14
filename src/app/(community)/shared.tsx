import Link from "next/link";
import Image from "next/image";
import { programs, type Post } from "@/content/portal";
export function Mark() {
  return (
    <div className="sculpt" aria-hidden="true">
      <div className="orbit" />
      <svg viewBox="-30 -30 260 260">
        <defs>
          <linearGradient id="metal" x2=".75" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".28" stopColor="#a1a1a1" />
            <stop offset=".48" stopColor="#fff" />
            <stop offset=".8" stopColor="#888888" />
            <stop offset="1" stopColor="#fafafa" />
          </linearGradient>
          <g id="coil">
            <path d="M44 175 9 102 58 34 132 22 189 72 158 166 54 184 67 164 146 151 170 78 128 39 66 49 28 103 53 158Z M122 48 73 56 39 104 68 151 138 141 158 82 124 51 115 64 141 87 126 128 76 135 57 103 82 70 113 65Z M74 117 64 102 86 76 111 72 133 92 119 121 87 126 97 111 110 108 117 94 106 86 92 89 82 103Z M89 101 96 93 106 92 110 99 105 106 95 108Z" />
          </g>
        </defs>
        {Array.from({ length: 19 }, (_, i) => (
          <use
            key={i}
            href="#coil"
            transform={"translate(" + (18 - i) * 0.64 + " " + (18 - i) + ")"}
            fill={
              i === 18
                ? "url(#metal)"
                : i === 0
                  ? "#999999"
                  : `hsl(0 0% ${12 + i * 1.65}%)`
            }
          />
        ))}
      </svg>
      <span>ETH–0　/　MLG</span>
    </div>
  );
}
export function Action({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="go" href={to}>
      {children} <span>↗</span>
    </Link>
  );
}
export function Band({
  tag,
  title,
  children,
  id,
}: {
  tag: string;
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="band" id={id}>
      <small>{tag}</small>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Programs() {
  return (
    <div>
      {programs.map(([name, desc], i) => (
        <details key={name} className="program">
          <summary>
            <small>0{i + 1}</small>
            {name}
          </summary>
          <p>{desc}</p>
        </details>
      ))}
    </div>
  );
}
export function Cards({ rows }: { rows: Post[] }) {
  return (
    <div className="tiles">
      {rows.map((p) => (
        <Link key={p.id} className="tile" href={"/baca/" + p.id}>
          {p.image && (
            <Image unoptimized src={p.image} alt="" width={720} height={480} />
          )}
          <small>{p.label || p.kind}</small>
          <h3>{p.title} ↗</h3>
          <p>
            {p.body.slice(0, 120)}
            {p.body.length > 120 ? "…" : ""}
          </p>
        </Link>
      ))}
    </div>
  );
}
export function Story() {
  return (
    <p>
      Berawal pada 2009, sekelompok mahasiswa Teknik Informatika di UIN Maulana
      Malik Ibrahim Malang ingin memahami cara komputer saling terhubung dan
      bagaimana data tetap terlindungi. Mereka membentuk Ethernet-0 sebagai
      tempat belajar bersama. Kini pertanyaan yang sama hadir di kelas, diskusi,
      dan meja kompetisi.
    </p>
  );
}
export function Focus() {
  return (
    <div className="pair">
      {[
        [
          "Networking",
          "Apa yang terjadi antara mengetik alamat situs dan melihat halaman terbuka? Ikuti perjalanan data dari perangkatmu melalui router hingga ke server.",
        ],
        [
          "Cyber Security",
          "Bagaimana kita menjaga informasi selama perjalanan itu? Pelajari privasi, keamanan perangkat, dan cara mengenali risiko digital.",
        ],
      ].map(([name, text], i) => (
        <article key={name}>
          <small>0{i + 1} / BIDANG</small>
          <h3>{name}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
