# ETH-0 Design System & UI/UX Guidelines

> *"Minimalist Clean Dark. Stealth engineering aesthetics, high-contrast typography, and frictionless interactions."*

Dokumen ini merupakan standar resmi pedoman desain antarmuka (*User Interface*) dan pengalaman pengguna (*User Experience*) untuk seluruh halaman dan komponen di platform **ETH-0 Flag Hunt**.

---

## 1. Filosofi Desain Inti

1. **Minimalist Clean Dark:**
   - Desain tidak menggunakan gradien neon berlebihan atau elemen dekoratif yang mengalihkan fokus peserta.
   - Mengutamakan kontras tinggi yang tajam, rapi, dan mudah dibaca dalam durasi kompetisi panjang (anti-lelah mata).
2. **Bold Typography Technical UI:**
   - Memadukan Sans-Serif tebal (*Extrabold/Black*) untuk hierarki judul dengan Monospace kaku (*Geist Mono*) untuk data teknis (skor, flag, ranking, timer, hash).
3. **Frictionless & Snappy Micro-Interactions:**
   - Semua interaksi transisi bergerak cepat (150ms–200ms `ease-out`). Tidak ada animasi lambat yang membuang waktu peserta saat berpacu memecahkan soal.

---

## 2. Palet Warna (Color System & Design Tokens)

### A. Background & Surface

| Token / Elemen | Nilai Hex (Dark Mode) | Nilai Hex (Light Mode) | Penggunaan |
|---|---|---|---|
| **Canvas / Background** | `#050505` (Zinc 950 Deep) | `#fafafa` (Zinc 50) | Warna dasar seluruh viewport aplikasi. |
| **Card Surface** | `#09090b` / `#121214` | `#ffffff` | Background kartu soal, modal dialog, panel statistik. |
| **Subtle Surface** | `#18181b` (Zinc 900) | `#f4f4f5` (Zinc 100) | Table header, input field background, badge neutral. |
| **Border Primary** | `#27272a` (Zinc 800) | `#e4e4e7` (Zinc 200) | Border tegas 1px solid pada seluruh card dan pemisah tabel. |
| **Border Interactive** | `#3f3f46` (Zinc 700) | `#d4d4d8` (Zinc 300) | Hover state pada border card dan form inputs. |

### B. Status & Accent Colors

| Aksen / Status | Token Tailwind | Nilai Hex | Penggunaan Khusus |
|---|---|---|---|
| **Solve / Success (Emerald)** | `emerald-500` / `emerald-400` | `#10b981` / `#34d399` | Status solve, centang hijau, total skor, timer running. |
| **First Blood (Rose)** | `rose-600` / `rose-400` | `#e11d48` / `#fb7185` | Badge solver pertama (`🩸 1st Blood`) & toast notification. |
| **Warning / Draft (Amber)** | `amber-500` / `amber-400` | `#f59e0b` / `#fbbf24` | Status private soal, paused event, freeze leaderboard, tombol admin. |
| **Danger / Failed (Red)** | `red-600` / `red-400` | `#dc2626` / `#f87171` | Flag salah, status banned user, tombol destructive delete modal. |

### C. Category Tags Color Matrix

```
┌──────────────┬──────────────────────────────────────────────────────────────────┐
│ KATEGORI     │ CLASS STYLE TAILWIND                                             │
├──────────────┼──────────────────────────────────────────────────────────────────┤
│ Web          │ text-cyan-700 dark:text-cyan-400 border-cyan-500/30 bg-cyan-500/10│
│ Crypto       │ text-purple-700 dark:text-purple-400 border-purple-500/30 ...    │
│ Reverse      │ text-amber-700 dark:text-amber-400 border-amber-500/30 ...       │
│ Forensics    │ text-rose-700 dark:text-rose-400 border-rose-500/30 ...          │
│ OSINT        │ text-sky-700 dark:text-sky-400 border-sky-500/30 ...             │
│ Default/Misc │ text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-700 │
└──────────────┴──────────────────────────────────────────────────────────────────┘
```

---

## 3. Sistem Tipografi

1. **Headings & Judul Utama:**
   - Font: `Geist Sans` / `system-ui`.
   - Weight: `font-extrabold` / `font-black` (800–900).
   - Letter Spacing: `tracking-tighter` / `tracking-tight` (-0.05em).
   - Warna: `text-zinc-950 dark:text-white`.

2. **Data Teknis, Poin, Rank, dan Flag (`.font-mono-tech`):**
   - Font: `Geist Mono` / `ui-monospace`, `Menlo`, `Consolas`.
   - Weight: `font-bold` / `font-black` (700–900).
   - Karakteristik: Angka tabular dengan lebar konsisten (*proportional lining*), memudahkan perbandingan angka pada tabel leaderboard dan score feed.

3. **Body Text & Keterangan:**
   - Font: `Geist Sans` reguler/medium (400–500).
   - Warna: `text-zinc-600 dark:text-zinc-400`.
   - Line Height: `leading-relaxed` (1.6) untuk deskripsi soal dan petunjuk hint.

---

## 4. Pola Komponen & Standar Responsif

### A. Responsive Table Paradigm (Anti-Gencet di Layar Smartphone)

Untuk mencegah kolom tergencet atau teks username terpotong di layar mobile (`width < 640px`):

1. **Layar Mobile (`< sm`):**
   - Batasi tabel hanya menjadi **4 kolom esensial**:
     - Kolom 1: `Rank` (`#01`).
     - Kolom 2: `Identitas Utama` (Username tebal di baris atas, badge Tim kecil di baris bawah).
     - Kolom 3: `Solves / Metrik`.
     - Kolom 4: `Poin Total` (`3,850 PTS` tebal).
   - Hapus properti `min-w-[500px]` kaku pada container luar tabel agar tidak menimbulkan scroll horizontal liar.

2. **Layar Desktop (`sm:` ke atas):**
   - Tampilkan seluruh kolom lengkap secara terpisah: `Rank`, `Handle`, `Team`, `Solves`, `Points`, `Last Solve`.

### B. Modal Dialog & Bottom Sheet

1. **Backdrop & Kontainer:**
   - Backdrop wajib menggunakan `bg-black/80 backdrop-blur-sm`.
   - Kontainer modal menggunakan `border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl rounded-xl`.
   - Wajib menambahkan atribut CSS `overscroll-contain` agar scrolling di dalam modal tidak membuat halaman background ikut bergeser.
2. **Aturan Anti-Native Popup:**
   - DILARANG KERAS menggunakan `window.alert()` atau `window.confirm()`.
   - Semua konfirmasi aksi destruktif wajib menggunakan komponen `ConfirmDeleteModal.tsx`.

### C. Touch Target Ergonomics

- Seluruh tombol navigasi, menu drawer mobile, chip kategori, dan icon aksi memiliki area sentuh minimal **44px × 44px** (sesuai standar Apple Human Interface Guidelines & WCAG AA).

---

## 5. Micro-Interactions & Feedback

1. **Solve Confetti:**
   - Saat submit flag sukses, picu animasi partikel `canvas-confetti` halus dengan warna emerald (`#10b981`), amber (`#f59e0b`), dan zinc putih selama 1.5 detik.
2. **Submission Feedback:**
   - Flag Benar: Kotak feedback hijau cerah dengan icon `CheckCircle2` dan poin reward.
   - Flag Salah: Alert merah dengan pesan kegagalan + tombol submit langsung berganti menjadi countdown cooldown visual (misal `5s...`).
3. **Live Solve SSE Notifier:**
   - Toast melayang di pojok kanan bawah dengan durasi dismiss otomatis 5 detik.
   - Mode First Blood menampilkan aksen border merah terang bertuliskan *"🩸 1ST BLOOD"*.
   - Tersedia tombol floating *Mute/Unmute* yang posisinya berada di safe area tanpa menutupi konten utama.
