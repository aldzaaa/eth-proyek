import assert from "node:assert/strict";
import test from "node:test";
import { lessons, units, references } from "../src/content/cyber";
test("Urutan awal dan ID progres kursus lama tetap berlaku", () => {
  assert.deepEqual(
    lessons.slice(0, 8).map((l) => l.id),
    [
      "tujuan",
      "risiko",
      "privasi",
      "akses",
      "akun",
      "phishing",
      "cadangan",
      "insiden",
    ],
  );
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
});
test("Setiap bagian memuat empat bab lengkap dengan kunci dan bacaan", () => {
  assert.equal(lessons.length, units.length * 4);
  for (const chapter of lessons) {
    assert.equal(new Set(chapter.options).size, 3);
    assert.ok(chapter.options[chapter.correct]);
    assert.ok(references[chapter.source][1].startsWith("https://"));
    for (const field of [
      "concept",
      "goal",
      "a",
      "b",
      "c",
      "d",
      "solution",
      "example",
      "practice",
      "why",
    ] as const)
      assert.ok(chapter[field].trim(), chapter.id);
  }
});
