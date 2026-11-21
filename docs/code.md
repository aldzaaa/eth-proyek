# ETH-0 Code Standards & Engineering Guidelines

> *"Zero Hallucination. Zero Fluff. Strict Type-Safety & Self-Documenting Code."*

Dokumen ini adalah pedoman rekayasa perangkat lunak (*software engineering standards*) dan kebersihan kode untuk repositori **ETH-0 Flag Hunt**.

---

## 1. Tech Stack & Arsitektur Direktori

- **Framework:** Next.js 16 (App Router) + React 19.
- **Language:** TypeScript 5+ (Strict Mode).
- **Styling:** Tailwind CSS v4 + `@tailwindcss/postcss`.
- **Database & ORM:** MySQL + Prisma ORM (`@prisma/client`).
- **Cryptography & Tokens:** `jose` (JWT) + Node.js Native `crypto` (`scryptSync`, `timingSafeEqual`).
- **Icons & Effects:** `lucide-react` + `canvas-confetti`.

### Struktur Folder Proyek

```
/
├── docs/                     # Dokumentasi arsitektur, security, dan API
├── prisma/
│   ├── schema.prisma         # Model relasional database MySQL
│   └── seed.ts               # Database seed script
├── public/                   # Asset statis publik
└── src/
    ├── app/                  # Next.js App Router (Pages & API Handlers)
    │   ├── admin/page.tsx    # Admin Console
    │   ├── challenges/       # Arena Challenge & Modal View
    │   ├── scoreboard/       # Leaderboard View (Individual & Team)
    │   └── api/              # API Route Handlers (/api/*)
    ├── components/           # Komponen UI Representasional
    │   ├── admin/            # Tab & Modal Form Admin Console
    │   ├── challenges/       # Kartu Challenge & Modal Submit
    │   └── Navbar.tsx        # Global Top Navigation Bar
    ├── generated/            # Client Prisma terkompilasi
    └── lib/                  # Helper fungsi murni (Auth, DB, Crypto, Types)
```

---

## 2. Kebijakan Kualitas & Kebersihan Kode (Code Hygiene)

1. **Strict TypeScript & Type-Safety:**
   - DILARANG menggunakan tipe `any` liar jika tipe data dapat didefinisikan secara eksplisit.
   - Semua entitas data wajib memiliki interface terpusat di `src/lib/types.ts`.
   - File konfigurasi `next.config.ts` TIDAK BOLEH memuat `typescript: { ignoreBuildErrors: true }` di lingkungan produksi.
2. **Zero Dead Mock Data:**
   - Seluruh komponen UI dilarang bergantung pada data array tiruan (*hardcoded mock arrays*).
   - Inisialisasi awal (*initial state*) sebelum fetch selesai wajib menggunakan nilai netral `0` atau skeleton loader beranimasi `animate-pulse`.
3. **Kebijakan Anti-Emoji AI Slop:**
   - DILARANG menggunakan emoji dekoratif acak/generik khas AI pada kode, dokumentasi teknis, maupun antarmuka UI (seperti emoji roket, bintang, sparkle, api, robot).
   - Penggunaan emoji HANYA diizinkan jika memang memiliki arti domain teknis spesifik yang diminta secara fungsional (misal: penanda `🩸 First Blood`).
4. **Pemisahan Logika & Representasi (Separation of Concerns):**
   - **Komponen UI (`src/components/*`)**: Bertanggung jawab murni untuk presentasi antarmuka, event handlers, dan animasi.
   - **Route Handlers (`src/app/api/*`)**: Bertanggung jawab untuk validasi input, sanitasi, autentikasi sesi, dan transaksi database.
   - **Helper Modules (`src/lib/*`)**: Bertanggung jawab untuk fungsi utilitas murni (hashing, verifikasi JWT, SSE broker).

---

## 3. Standar Penanganan Error (Error Handling Protocol)

1. **Standardized JSON Response:**
   Seluruh API Route Handler wajib mengembalikan format response JSON standar:
   - **Sukses:** `NextResponse.json({ success: true, ...data }, { status: 200 | 201 })`
   - **Gagal:** `NextResponse.json({ error: "Deskripsi error user-friendly" }, { status: 400 | 401 | 403 | 404 | 429 | 500 })`
2. **Anti-Leakage Exception Handling:**
   - Dilarang membiarkan blok `catch (e) {}` kosong yang menelan error diam-diam (*silent failure*).
   - Dilarang mengekspos error stack trace server mentah (`e.stack` atau raw database error message) ke client browser.
3. **Status Code Semantics:**
   - `400 Bad Request`: Input payload tidak lengkap / format tidak valid / challenge already solved.
   - `401 Unauthorized`: User belum login.
   - `403 Forbidden`: Akses admin ditolak / user banned / event paused / invalid origin CSRF.
   - `404 Not Found`: User atau Challenge tidak ditemukan.
   - `429 Too Many Requests`: Rate limiter cooldown sedang aktif (sertakan `remainingSec`).
   - `500 Internal Server Error`: Kegagalan tak terduga pada server/database.

---

## 4. Protokol Verifikasi Build & Deployment

Setiap perubahan kode sebelum dideploy wajib melalui tahapan verifikasi mandiri:

1. **Type-Check & Build:**
   ```bash
   npx next build
   ```
   Pastikan seluruh rute terkompilasi (`Static` / `Dynamic`) tanpa *error* maupun *warning*.
2. **Database Schema Sync:**
   Jika ada perubahan model di `prisma/schema.prisma`:
   ```bash
   npx prisma db push && npx prisma generate
   ```
3. **Process Restart (PM2):**
   ```bash
   pm2 restart eth0-app
   ```
