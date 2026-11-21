import assert from "node:assert/strict";
import test from "node:test";
import { validateChallengeInput } from "../src/lib/challenge-input";

const valid = {
  title: "Membaca Header",
  category: "web",
  points: 100,
  flag: "ETH0{header}",
  description: "Periksa respons HTTP.",
  difficulty: "Easy",
  isPrivate: true,
  hints: [{ content: "Lihat header respons", cost: 10 }],
  attachments: [{ filename: "Lab", url: "https://example.org/lab" }],
};

test("menerima soal draf dengan flag dan tautan valid", () => {
  assert.equal(validateChallengeInput(valid, "ETH0{"), null);
});

test("menolak poin dan flag yang tidak sesuai event", () => {
  assert.match(validateChallengeInput({ ...valid, points: -5 }, "ETH0{") || "", /Poin/);
  assert.match(validateChallengeInput({ ...valid, flag: "LAIN{header}" }, "ETH0{") || "", /Flag/);
});

test("menolak tautan yang dapat menjalankan skrip", () => {
  assert.match(validateChallengeInput({ ...valid, attachments: [{ filename: "Lab", url: "javascript:alert(1)" }] }, "ETH0{") || "", /HTTP/);
});
