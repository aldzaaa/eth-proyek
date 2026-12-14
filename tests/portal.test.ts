import test from "node:test";
import assert from "node:assert/strict";
import { validPost, pages, permissions } from "../src/content/portal";
const draft = {
  title: "Study Club",
  kind: "Kegiatan",
  body: "Belajar",
  label: "2025",
  image: null,
  link: "",
  published: false,
};
test("Draf boleh tanpa foto dan tautan", () => assert.ok(validPost(draft)));
test("Pendaftaran publik membutuhkan tautan https", () => {
  const p = { ...draft, kind: "Pendaftaran", published: true };
  assert.ok(!validPost(p));
  assert.ok(validPost({ ...p, link: "https://linktr.ee/ethernet.0" }));
});
test("Konten tidak valid ditolak", () => {
  for (const field of [
    { title: " " },
    { kind: "lain" },
    { link: "http://example.com" },
    { image: "text/plain" },
    { body: "a".repeat(12001) },
  ])
    assert.ok(!validPost({ ...draft, ...field }));
});
test("Halaman utama komunitas memiliki judul", () =>
  assert.ok(Object.values(pages).every(Boolean)));
test("Redaksi hanya mendapatkan jenis konten sesuai tugasnya", () => {
  assert.deepEqual(permissions(null), []);
  assert.deepEqual(permissions({ isAdmin: false, editorRole: "Editor" }), [
    "Artikel",
  ]);
  assert.ok(
    !permissions({ isAdmin: false, editorRole: "Creative" }).includes(
      "Pendaftaran",
    ),
  );
  assert.ok(
    permissions({ isAdmin: true, editorRole: null }).includes("Pengurus"),
  );
});
