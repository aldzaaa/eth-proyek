"use client";
import { Fragment, useEffect, useState } from "react";
import { lessons, references, units } from "@/content/cyber";
import "./lessons.css";

const key = "eth0.cyber.v1";
function openLesson(index: number) {
  const item = document.getElementById("materi-" + index);
  if (!(item instanceof HTMLDetailsElement)) return;
  item.open = true;
  item.querySelector("summary")?.focus({ preventScroll: true });
  item.scrollIntoView({ block: "start" });
}
export function Lessons() {
  const [finished, setFinished] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function load() {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
        setFinished(
          lessons
            .filter((l) => Array.isArray(saved) && saved.includes(l.id))
            .map((l) => l.id),
        );
      } catch {
        setTemporary(true);
      }
    }
    function follow() {
      const match = location.hash.match(/^#materi-(\d+)$/);
      if (match) openLesson(Number(match[1]));
    }
    const frame = requestAnimationFrame(() => {
      load();
      follow();
    });
    window.addEventListener("hashchange", follow);
    window.addEventListener("storage", load);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", follow);
      window.removeEventListener("storage", load);
    };
  }, []);
  const next = lessons.findIndex((l) => !finished.includes(l.id));
  function answer(index: number, choice: number) {
    const l = lessons[index];
    setAnswers({ ...answers, [l.id]: choice });
    if (choice === l.correct && !finished.includes(l.id)) {
      const updated = [...finished, l.id];
      setFinished(updated);
      try {
        localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        setTemporary(true);
      }
    }
  }
  return (
    <section className="course" aria-label="Dasar keamanan siber">
      <small>KEAMANAN SIBER / DASAR SAMPAI TERAPAN</small>
      <h2>Keamanan siber dari nol.</h2>
      <p>
        Ikuti perjalanan panitia seminar kampus dalam 20 bab. Kamu akan
        memetakan aliran data, menjaga akun, memahami enkripsi, dan memulihkan
        registrasi saat layanan terganggu. Gunakan data rekaan untuk semua
        latihan.
      </p>
      <div className="checkpoint">
        <div>
          <strong aria-live="polite">
            {finished.length} dari {lessons.length} kuis selesai
          </strong>
          <progress
            value={finished.length}
            max={lessons.length}
            aria-label="Progres belajar"
          />
        </div>
        <button className="go" onClick={() => openLesson(next < 0 ? 0 : next)}>
          {next < 0
            ? "Ulangi materi"
            : finished.length
              ? "Lanjut belajar"
              : "Mulai bab 01"}{" "}
          ↓
        </button>
      </div>
      <p className="note">
        {temporary
          ? "Penyimpanan browser tidak tersedia. Progres hanya berlaku selama halaman ini terbuka."
          : "Jawab kuis dengan benar untuk menyelesaikan bab. Progres tersimpan di browser ini."}
      </p>
      <nav className="unitnav" aria-label="Daftar bagian">
        {units.map((title, j) => (
          <button
            key={title}
            onClick={() => {
              const target = document.getElementById("bagian-" + j);
              target?.focus({ preventScroll: true });
              target?.scrollIntoView();
            }}
          >
            <small>0{j + 1}</small>
            {title}
          </button>
        ))}
      </nav>
      <div className="downloads">
        <a className="worksheet" href="/keamanan-siber-eth0.md" download>
          Unduh semua bab (.md) &darr;
        </a>
        <a className="worksheet" href="/lembar-kerja-eth0.md" download>
          Unduh lembar kerja proyek akhir (.md) ↓
        </a>
      </div>
      {next < 0 && (
        <p role="status">
          Semua kuis selesai! Bawa laporan dari bab terakhir ke Study Club dan
          bandingkan keputusanmu dengan teman.
        </p>
      )}
      {lessons.map((l, i) => {
        const selected = answers[l.id],
          correct = selected === l.correct;
        const [source, url] = references[l.source];
        return (
          <Fragment key={l.id}>
            {i % 4 === 0 && (
              <div className="unithead" tabIndex={-1} id={"bagian-" + i / 4}>
                <small>BAGIAN 0{1 + i / 4} / 05</small>
                <h3>{units[i / 4]}</h3>
              </div>
            )}
            <details className="program" id={"materi-" + i} name="cyber">
              <summary>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <span>
                  {l.title}
                  {finished.includes(l.id) && <small>✓ Selesai</small>}
                </span>
              </summary>
              <div className="chapter">
                <div className="goal">
                  <small>TUJUAN BELAJAR</small>
                  <p>{l.goal}</p>
                </div>
                <p>{l.concept}</p>
                <h3>{l.first}</h3>
                <p>{l.a}</p>
                <p>{l.b}</p>
                <h3>{l.second}</h3>
                <p>{l.c}</p>
                <p>{l.d}</p>
                <h3>Di meja panitia</h3>
                <p>{l.example}</p>
                <div className="exercise">
                  <small>LATIHAN MANDIRI</small>
                  <p>{l.practice}</p>
                  {l.id === "proyek" && (
                    <a href="/lembar-kerja-eth0.md" download>
                      Unduh lembar kerja proyek
                    </a>
                  )}
                  <details className="solution">
                    <summary>Bandingkan dengan contoh jawaban</summary>
                    {l.solution.split("\n\n").map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </details>
                </div>
                <fieldset>
                  <legend className="sr-only">Kuis bab {i + 1}</legend>
                  <small>KUIS / {String(i + 1).padStart(2, "0")}</small>
                  <h3>{l.question}</h3>
                  {l.options.map((opt, j) => (
                    <button
                      type="button"
                      key={opt}
                      aria-pressed={selected === j}
                      onClick={() => answer(i, j)}
                    >
                      <span>{String.fromCharCode(65 + j)}</span>
                      {opt}
                    </button>
                  ))}
                </fieldset>
                <div role="status">
                  {selected !== undefined && (
                    <p>
                      <strong>{correct ? "Benar. " : "Belum tepat. "}</strong>
                      {l.why}
                      {!correct && " Coba pilih lagi."}
                    </p>
                  )}
                </div>
                <a href={url} target="_blank" rel="noreferrer">
                  Bacaan lanjutan · {source} ↗
                </a>
                {i > 0 && (
                  <button
                    className="previous"
                    onClick={() => openLesson(i - 1)}
                  >
                    ← Sebelumnya
                  </button>
                )}
                {i < lessons.length - 1 && (
                  <button className="go" onClick={() => openLesson(i + 1)}>
                    Bab berikutnya →
                  </button>
                )}
                {i === lessons.length - 1 && next >= 0 && next !== i && (
                  <button className="go" onClick={() => openLesson(next)}>
                    Lanjutkan kuis tersisa ↑
                  </button>
                )}
              </div>
            </details>
          </Fragment>
        );
      })}
    </section>
  );
}
