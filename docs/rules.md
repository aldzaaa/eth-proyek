# STRICT RULES & GUARDRAILS FOR ETH-0
> *"Zero Hallucination. Zero Unapproved Ideas. Strict Spec Adherence."*

Dokumen ini mencatat batas pengembangan platform **ETH-0**. Untuk alur komunitas dan foto, lihat `community.md`; implementasi saat ini memakai MySQL seperti `prisma/schema.prisma`.

---

## 1. HUKUM UTAMA: DILARANG MENGIDE SENDIRI (No Scope Creep)
1. **Dilarang Keras Menambah Fitur yang Tidak Diminta:**
   - HANYA bangun apa yang tercantum di `plan.md`, `prd.md`, dan instruksi langsung user.
   - JANGAN pernah menambahkan fitur "inisiatif sendiri" (misalnya: menambah login Google/OAuth, integrasi Web3/Crypto wallet, payment gateway, animasi 3D berlebihan, dll) kecuali ada instruksi tertulis eksplisit dari user.
2. **Jangan Mengubah Keputusan Arsitektur:**
   - **Port:** Wajib selalu berjalan di **Port 1400** (Next.js).
   - **Tech Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + Prisma ORM (MySQL). Dilarang mengganti framework, library CSS, atau jenis database tanpa kebutuhan yang jelas.
   - **Auth:** Login peserta CUKUP memasukkan *username* (auto-provisioning) + session cookie. Admin menggunakan route `/admin` dengan password; `ADMIN_SECRET` hanya dipakai pada login awal saat hash belum ada.
   - **Format Flag:** Format wajib seragam `ETH0{...}`.

---

## 2. ANTI-HALUSINASI & DATA DISCIPLINE
1. **Dilarang Mengarang Package/Library Fiktif:**
   - Gunakan dependensi npm resmi dan teruji yang benar-benar dibutuhkan. Font Inter dan Space Grotesk disajikan dari paket `@fontsource-variable` agar build tidak perlu mengambil font dari luar.
   - Jangan mengimpor modul yang tidak di-install atau package halusinasi.
2. **Dilarang Menggunakan Mock/Fake Data Tanpa Izin:**
   - Semua data challenges, hints, users, solves, dan leaderboard harus terhubung langsung ke MySQL via Prisma ORM sesuai `prisma/schema.prisma`.
   - Dilarang membuat "array data palsu di memory" (`const mockChallenges = [...]`) saat diminta membuat implementasi backend riil.
3. **Konfirmasi Saat Menemukan Ambiguitas:**
   - Jika ada alur, logika bisnis, atau desain yang tidak dijelaskan di PRD atau prompt user, **TANYAKAN kepada user terlebih dahulu**. Dilarang menebak-nebak atau mengambil keputusan sendiri.

---

## 3. DISIPLIN KODE & KEAMANAN (Security & Code Integrity)
1. **Zero Flag Leakage (Hukum Keamanan #1):**
   - API endpoint `/api/challenges` yang dipanggil client **HARAM** menyertakan field `flag` atau `flagHash` dalam response JSON-nya.
   - Flag mentah hanya dikirim melalui API admin yang terautentikasi dan diverifikasi di server saat endpoint `/api/submissions` dipanggil.
2. **Constant-Time Comparison / Hash Matching:**
   - Pencocokan flag wajib aman dari *timing attack* (gunakan hashing SHA-256 atau string comparison konstan).
3. **Atomic Database Transactions:**
   - Transaksi pemberian poin dan pencatatan solve di tabel `solves` wajib dijalankan di dalam blok transaksi Prisma (`prisma.$transaction`) bersamaan dengan pencatatan penalti hint.
4. **Clean Error Handling:**
   - Dilarang membiarkan `catch (e) {}` kosong yang menelan error diam-diam.
   - Dilarang mengekspos error stack trace server mentah ke response client di mode production.
5. **Zero Code Comments (Strict Clean Code):**
   - DILARANG KERAS menyertakan komentar dalam bentuk apa pun di dalam file kode (`// ...`, `{/* ... */}`, `/* ... */`). Kode yang ditulis harus 100% murni, bersih, dan self-documenting tanpa baris komentar.

---

## 4. DISIPLIN UI/UX (Mengikuti `soul.md`)
1. **Desain Minimalist Clean Dark:**
   - Background utama wajib void dark (`#000000` / `#09090b`), surface card `#121214` dengan border tegas `#27272a`.
   - Dilarang menggunakan warna biru generic korporat, font Arial/Comic Sans, atau komponen default browser bawaan.
2. **Dilarang Menggunakan `window.alert()` / `window.confirm()`:**
   - Seluruh modal, dialog konfirmasi penalti hint, dan notifikasi submit WAJIB menggunakan modal kustom Tailwind/Radix yang serasi dengan tema gelap.
3. **Feedback Interaksi Wajib Ada:**
   - Loading skeleton / spinner saat fetch data.
   - Timer cooldown visual saat peserta salah menginput flag (3-5 detik countdown).
   - Animasi selebrasi (confetti + badge hijau) saat flag benar.

4. **Dilarang Menggunakan Emoji AI Slop:**
   - DILARANG menggunakan emoji dekoratif acak/generik pada dokumentasi, kode, commit message, maupun antarmuka UI (seperti roket, bintang, robot, sparkle).
   - Emoji HANYA diizinkan jika memiliki fungsi teknis spesifik yang diminta (seperti indikator domain `🩸 First Blood`).

---

## 5. TATA CARA EKSEKUSI PERINTAH (Execution Protocol)
1. **Satu Langkah per Perintah:**
   - Kerjakan hanya modul/tugas yang diinstruksikan oleh user pada giliran tersebut.
   - Jangan "melompat ke depan" mengerjakan modul lain yang belum diminta.
2. **Verifikasi Sebelum Mengklaim Selesai:**
   - Uji kode (build check, linting, type check) sebelum melaporkan bahwa suatu fitur telah selesai.
   - Jangan pernah melaporkan "Semua sudah selesai" berdasarkan niat tanpa ada verifikasi hasil nyata.
