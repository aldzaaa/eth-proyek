"use client";
import { lessons } from "@/content/cyber";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pages, ig, type Post } from "@/content/portal";
export function Search({ posts }: { posts: Pick<Post, "id" | "title">[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [q, set] = useState("");
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const list = [
    ...Object.entries(pages).map(([k, v]) => [v, "/" + k]),
    ...lessons.map((l, i) => [l.title, "/belajar#materi-" + i]),
    ["Arena", "/arena"],
    ["Scoreboard", "/scoreboard"],
    ...posts.map((p) => [p.title, "/baca/" + p.id]),
  ];
  return (
    <>
      <button
        className="cmd"
        aria-label="Cari halaman"
        onClick={() => dialog.current?.showModal()}
      >
        ⌕ <span>Ctrl K</span>
      </button>
      <dialog ref={dialog} className="popup">
        <button className="closex" onClick={() => dialog.current?.close()}>
          Tutup ×
        </button>
        <h3>Cari di ETH-0</h3>
        <input
          placeholder="Ketik judul atau halaman"
          aria-label="Cari"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        {list
          .filter(([name]) => name.toLowerCase().includes(q.toLowerCase()))
          .map(([name, path]) => (
            <Link
              key={path}
              className="lineitem"
              href={path}
              onClick={() => dialog.current?.close()}
            >
              {name} ↗
            </Link>
          ))}
      </dialog>
    </>
  );
}
export function Terminal() {
  const [answer, set] = useState(
    "help · about · team · events · learn · arena · social · clear",
  );
  return (
    <form
      className="term"
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem(
          "command",
        ) as HTMLInputElement;
        const key = input.value.trim().toLowerCase();
        input.value = "";
        const to = new Map([
          ["about", "/tentang"],
          ["team", "/tim"],
          ["events", "/kegiatan"],
          ["learn", "/belajar"],
          ["arena", "/arena"],
          ["social", ig],
        ]).get(key);
        if (to) window.location.assign(to);
        else
          set(
            key === "clear"
              ? ""
              : "help · about · team · events · learn · arena · social · clear",
          );
      }}
    >
      <output>{answer}</output>
      <label>
        eth0:~${" "}
        <input
          aria-label="Perintah navigasi"
          name="command"
          placeholder="help"
          autoComplete="off"
        />
      </label>
      <button>↵</button>
    </form>
  );
}
export function Collection({
  posts,
  team = false,
}: {
  posts: Post[];
  team?: boolean;
}) {
  const [group, filter] = useState(""),
    [period, year] = useState(""),
    [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const parts = (p: Post) => p.label.split("|").map((x) => x.trim());
  const groupOf = (p: Post) => (team ? parts(p)[1] : p.kind);
  const years = [
    ...new Set(
      posts
        .map((p) => parts(p)[0].match(/^\d{4}(?:[–-]\d{4})?/)?.[0])
        .filter(Boolean),
    ),
  ];
  const showFilters = new Set(posts.map(groupOf)).size > 1 || years.length > 0;
  const filtered = posts.filter(
    (p) => (!group || groupOf(p) === group) && p.label.startsWith(period),
  );
  const active = filtered[index];
  function shift(n: number) {
    select((index + n + filtered.length) % filtered.length);
  }
  return (
    <>
      {showFilters && (
        <div className="filters">
          <button aria-pressed={!group} onClick={() => filter("")}>
            Semua
          </button>
          {[...new Set(posts.map(groupOf))].filter(Boolean).map((k) => (
            <button
              key={k}
              aria-pressed={group === k}
              onClick={() => filter(k)}
            >
              {k}
            </button>
          ))}
          {years.length > 0 && (
            <select
              aria-label="Periode"
              value={period}
              onChange={(e) => year(e.target.value)}
            >
              <option value="">Semua periode</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          )}
        </div>
      )}
      <div className="tiles">
        {filtered.map((p, i) => (
          <button
            className={p.kind === "Potret" ? "tile portrait" : "tile"}
            key={p.id}
            onClick={() => {
              select(i);
              dialog.current?.showModal();
            }}
          >
            {p.image && (
              <Image
                unoptimized
                src={p.image}
                alt=""
                width={600}
                height={p.kind === "Potret" ? 800 : 420}
              />
            )}
            <small>{p.label}</small>
            <h3>{p.title} ↗</h3>
          </button>
        ))}
      </div>
      {!filtered.length && <p>Tidak ada hasil untuk filter ini.</p>}
      <dialog
        className="popup photo"
        ref={dialog}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
        }}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = start.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 60) shift(Math.sign(d));
        }}
      >
        <button className="closex" onClick={() => dialog.current?.close()}>
          Tutup ×
        </button>
        <button onClick={() => shift(-1)}>← Sebelumnya</button>　
        <button onClick={() => shift(1)}>Berikutnya →</button>
        {active && (
          <>
            {active.image && (
              <Image
                unoptimized
                src={active.image}
                alt={active.title}
                width={1150}
                height={750}
              />
            )}
            <small>
              {index + 1} / {filtered.length} / {active.label}
            </small>
            <h3>{active.title}</h3>
            <p>{active.body}</p>
            {active.link && <a href={active.link}>Selengkapnya ↗</a>}
          </>
        )}
      </dialog>
    </>
  );
}
export function LiveEvent({
  event,
}: {
  event: { title: string; start: number; end: number; paused: boolean } | null;
}) {
  const [now, tick] = useState<number | null>(null);
  const [top, show] = useState<{ username: string; totalPoints: number }[]>([]);
  useEffect(() => {
    if (!event) return;
    const timer = setInterval(() => tick(Date.now()), 1000);
    const controller = new AbortController();
    async function refresh() {
      try {
        const r = await fetch("/api/leaderboard", {
          signal: controller.signal,
        });
        const data = await r.json();
        show(!r.ok || data.isFrozen ? [] : data.leaderboard.slice(0, 3));
      } catch {
        if (!controller.signal.aborted) show([]);
      }
    }
    void refresh();
    const poll = setInterval(refresh, 60000);
    return () => {
      clearInterval(timer);
      clearInterval(poll);
      controller.abort();
    };
  }, [event]);
  if (!event)
    return (
      <p>Kenali format kompetisi dan ikuti pengumuman jadwal dari pengurus.</p>
    );
  const before = now !== null && now < event.start;
  const diff =
    now === null
      ? 0
      : Math.max(
          0,
          Math.floor(((before ? event.start : event.end) - now) / 1000),
        );
  return (
    <>
      <p>
        {event.title} ·{" "}
        {now === null
          ? "Memuat waktu"
          : now >= event.end
            ? "Selesai"
            : event.paused
              ? "Dijeda"
              : (before ? "Mulai dalam " : "Sisa waktu ") +
                [Math.floor(diff / 3600), Math.floor(diff / 60) % 60, diff % 60]
                  .map((x) => String(x).padStart(2, "0"))
                  .join(":")}
      </p>
      {top.map((p, i) => (
        <div key={p.username}>
          {i + 1}. {p.username} · {p.totalPoints} poin
        </div>
      ))}
    </>
  );
}
