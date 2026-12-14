"use client";
import { useEffect, useState } from "react";
import { coverSlots, roster, period, matchesMember } from "@/content/team";
import Link from "next/link";
import Image from "next/image";
import { roles, type Post } from "@/content/portal";
const blank: Post = {
  id: 0,
  title: "",
  body: "",
  kind: "Kegiatan",
  image: null,
  label: "",
  published: false,
  link: "",
};
export default function Editor() {
  const [rows, setRows] = useState<Post[]>([]),
    [p, set] = useState(blank),
    [msg, say] = useState("Memuat…"),
    [busy, wait] = useState(false),
    [filter, choose] = useState("");
  const [kinds, allow] = useState<string[]>([]),
    [admin, manage] = useState(false);
  async function load(message = "") {
    try {
      const r = await fetch("/api/admin/community");
      if (!r.ok) throw Error();
      const data = await r.json();
      allow(data.allowed);
      manage(data.admin);
      setRows(data.rows);
      set({ ...blank, kind: data.allowed[0] });
      say(message);
    } catch {
      say("Masuk sebagai admin di Arena dan pastikan database aktif.");
    }
  }
  useEffect(() => {
    const task = setTimeout(() => void load(), 0);
    return () => clearTimeout(task);
  }, []);
  async function save(published: boolean) {
    wait(true);
    try {
      const r = await fetch("/api/admin/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...p, published }),
      });
      if (!r.ok) {
        say((await r.json()).error);
        return;
      }
      set(blank);
      await load(published ? "Terbit di website." : "Tersimpan sebagai draf.");
    } catch {
      say("Tidak dapat menyimpan konten.");
    } finally {
      wait(false);
    }
  }
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <nav className="flex gap-6 text-emerald-400">
          <Link href="/admin">← Admin</Link>
          <Link href="/arena">Arena</Link>
          <Link href="/">Website ↗</Link>
        </nav>
        <h1 className="text-4xl font-bold my-8">Redaksi ETH-0</h1>
        {admin && (
          <details className="mb-6">
            <summary>Buat akun redaksi</summary>
            <form
              className="flex flex-wrap gap-4 py-4 [&_input]:bg-zinc-800 [&_input]:p-2"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const r = await fetch("/api/admin/redaksi", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(Object.fromEntries(new FormData(form))),
                });
                if (r.ok) {
                  form.reset();
                  say("Akun redaksi dibuat. Masuk melalui Arena.");
                } else say((await r.json()).error);
              }}
            >
              <input name="username" required placeholder="Nama akun baru" />
              <input
                name="password"
                required
                minLength={12}
                type="password"
                autoComplete="new-password"
                placeholder="Kata sandi baru"
              />
              <select name="role" className="bg-zinc-800">
                {Object.keys(roles).map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
              <button>Buat akun</button>
            </form>
          </details>
        )}
        <div className="grid md:grid-cols-2 gap-10">
          <section>
            <button
              className="p-3 bg-white text-black mb-5"
              onClick={() => set({ ...blank, kind: kinds[0] })}
            >
              + Konten baru
            </button>
            <select
              aria-label="Filter"
              className="p-3 bg-zinc-800"
              value={filter}
              onChange={(e) => choose(e.target.value)}
            >
              <option value="">Semua ({rows.length})</option>
              {kinds.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            <div className="max-h-[48vh] overflow-auto">
              {rows
                .filter((x) => !filter || filter === x.kind)
                .map((x) => (
                  <button
                    key={x.id}
                    onClick={() => {
                      set(x);
                      say("");
                    }}
                    className="block w-full text-left border-b border-zinc-800 py-4 hover:text-emerald-400"
                  >
                    <small>
                      {x.kind} / {x.published ? "Terbit" : "Draf"}
                    </small>
                    <br />
                    {x.title}
                  </button>
                ))}
            </div>
          </section>
          <section className="space-y-4 [&_input]:block [&_input]:w-full [&_input]:bg-zinc-800 [&_input]:p-3 [&_label]:block">
            <p role="status" className="text-amber-300">
              {msg}
            </p>
            <select
              aria-label="Jenis"
              className="p-3 bg-zinc-800"
              value={p.kind}
              onChange={(e) => set({ ...p, kind: e.target.value })}
            >
              {kinds.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            {p.kind === "Divisi" && !p.id && (
              <label>
                Foto bersama / {period}
                <select
                  className="block w-full bg-zinc-800 p-3"
                  value={p.label}
                  onChange={(e) => {
                    const slot = coverSlots.find(
                      (x) => x.label === e.target.value,
                    );
                    if (slot)
                      set(
                        rows.find(
                          (x) => x.kind === "Divisi" && x.label === slot.label,
                        ) ?? { ...blank, kind: "Divisi", ...slot },
                      );
                  }}
                >
                  <option value="">Pilih sampul atau divisi</option>
                  {coverSlots.map((x) => (
                    <option key={x.label} value={x.label}>
                      {x.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {p.kind === "Pengurus" && !p.id && (
              <label>
                Pilih tempat foto pengurus {period}
                <select
                  className="block w-full p-3 bg-zinc-800"
                  value={
                    roster.find((person) => matchesMember(p, person.name))
                      ?.name ?? ""
                  }
                  onChange={(e) => {
                    const person = roster.find(
                      (x) => x.name === e.target.value,
                    );
                    if (!person) return;
                    set(
                      rows.find((x) => matchesMember(x, person.name)) ?? {
                        ...blank,
                        kind: "Pengurus",
                        title: person.name,
                        label: person.label,
                      },
                    );
                  }}
                >
                  <option value="">Pilih nama atau isi manual</option>
                  {roster.map((x) => (
                    <option key={x.name} value={x.name}>
                      {x.division} / {x.role} / {x.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Judul / nama
              <input
                maxLength={150}
                value={p.title}
                onChange={(e) => set({ ...p, title: e.target.value })}
              />
            </label>
            <label>
              {p.kind === "Pengurus"
                ? "Periode | Divisi | Jabatan"
                : p.kind === "Kegiatan"
                  ? "Tanggal YYYY-MM-DD | Lokasi"
                  : "Tahun atau kategori"}
              <input
                value={p.label}
                onChange={(e) => set({ ...p, label: e.target.value })}
              />
            </label>
            <label>
              Isi
              <textarea
                rows={5}
                className="block w-full bg-zinc-800 p-3"
                value={p.body}
                onChange={(e) => set({ ...p, body: e.target.value })}
              />
            </label>
            <label>
              Tautan HTTPS
              <input
                value={p.link}
                onChange={(e) => set({ ...p, link: e.target.value })}
              />
            </label>
            <label>
              Foto berizin, maks. 1,4 MB
              <input
                type="file"
                key={p.id + String(!!p.image)}
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  if (f.size > 1400000) return say("Foto terlalu besar.");
                  const reader = new FileReader();
                  reader.onload = () =>
                    set((old) =>
                      old.id === p.id &&
                      old.title === p.title &&
                      old.kind === p.kind
                        ? { ...old, image: String(reader.result) }
                        : old,
                    );
                  reader.readAsDataURL(f);
                }}
              />
            </label>
            {p.image && (
              <button onClick={() => set({ ...p, image: null })}>
                Lepas foto ×
              </button>
            )}
            <details>
              <summary>Pratinjau</summary>
              {p.image && (
                <Image
                  src={p.image}
                  alt={p.title}
                  unoptimized
                  width={420}
                  height={260}
                />
              )}
              <h2 className="text-3xl">{p.title}</h2>
              {p.label}
              <p className="whitespace-pre-line">{p.body}</p>
            </details>
            <button
              disabled={busy}
              className="p-3 bg-zinc-700"
              onClick={() => save(false)}
            >
              {p.published ? "Arsipkan" : "Simpan draf"}
            </button>{" "}
            <button
              disabled={busy}
              className="p-3 bg-emerald-400 text-black"
              onClick={() => save(true)}
            >
              Terbitkan
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
