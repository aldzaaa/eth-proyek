import { writeFileSync } from "node:fs";
import { lessons, units, references } from "../src/content/cyber";
const book = [
  "# ETH-0 | Keamanan siber dari nol",
  "Panduan belajar mandiri untuk mahasiswa. Semua kasus merupakan simulasi menggunakan data rekaan. Gunakan lembar kerja ETH-0 untuk proyek akhir. Contoh jawaban dan kunci kuis tersedia setelah bab terakhir.",
  "## Daftar isi",
];
const keys = ["## Contoh jawaban dan pembahasan"];
lessons.forEach((l, i) => book.push(i + 1 + ". " + l.title));
lessons.forEach((l, i) => {
  if (i % 4 === 0) book.push("## Bagian " + (1 + i / 4) + " — " + units[i / 4]);
  const heading = "### Bab " + (i + 1) + " — " + l.title;
  const [label, url] = references[l.source];
  book.push(
    heading,
    "**Tujuan belajar**  " + l.goal,
    l.concept,
    "#### " + l.first,
    l.a,
    l.b,
    "#### " + l.second,
    l.c,
    l.d,
    "#### Di meja panitia",
    l.example,
    "#### Latihan mandiri",
    l.practice,
    "#### Kuis",
    l.question,
    l.options
      .map((o, j) => "- " + String.fromCharCode(65 + j) + ". " + o)
      .join("\n"),
    "[Bacaan lanjutan · " + label + "](" + url + ")",
  );
  keys.push(
    heading,
    l.solution,
    "**Jawaban " + String.fromCharCode(65 + l.correct) + ".** " + l.why,
  );
});
writeFileSync(
  "public/keamanan-siber-eth0.md",
  [...book, ...keys].join("\n\n") + "\n",
);
