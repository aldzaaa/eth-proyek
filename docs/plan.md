# Spasi Spesifikasi & Arsitektur Website Kompetisi ETH-0 (Flag Hunt / CTF)

Website arena perlombaan (CTF / Flag Hunt) untuk komunitas **ETH-0**.

> **Status Proyek:** FASE 1 (Core MVP & Full Backend Integration) — **100% SELESAI & VERIFIED**

---

## 1. Ringkasan Kebutuhan & Spesifikasi Proyek

| Aspek | Spesifikasi Terpilih |
|---|---|
| **Nama Proyek** | ETH-0 CTF / Flag-Hunt Arena |
| **Auth & Akses** | **User:** Cukup input *Username* (auto-create jika belum ada, session disimpan via Cookie/JWT).<br>**Admin:** Login via route `/admin` menggunakan *Admin Secret Token / Key*. |
| **Gaya Desain** | **Minimalist Clean Dark** (Dark mode, tipografi kontras tinggi, aksen tajam, responsif mobile/desktop). |
| **Format Lomba** | **Jeopardy CTF** (Kategori: Web, Crypto, Reverse, Forensics, OSINT, Misc). |
| **Sistem Penilaian** | Static Scoring + Live Leaderboard (Ranking berdasarkan total poin & waktu solve terakhir). |
| **Fitur Hint** | Hint dapat di-unlock oleh peserta dengan pemotongan poin challenge (Penalty). |
| **Proteksi** | Submission Rate-Limiter (cooldown 3–5 detik anti-bruteforce). |
| **Format Flag** | `ETH0{...}` dengan validasi hashing/matching di server. |
| **Lampiran / File** | Dukungan lampiran file / link attachment per challenge. |
| **Event Timer** | Countdown status: *Upcoming*, *Live* (flag submission aktif), dan *Ended* (read-only mode). |
| **Tech Stack** | **Next.js (App Router)** + **Tailwind CSS** + **TypeScript** + **MySQL (Prisma ORM)** + **Lucide React**. |

---

## 2. Struktur Database & Model Relasional

```prisma
model User {
  id          String       @id @default(uuid())
  username    String       @unique
  isAdmin     Boolean      @default(false)
  createdAt   DateTime     @default(now())
  solves      Solve[]
  hintUnlocks HintUnlock[]
}

model Category {
  id          String      @id @default(uuid())
  name        String      @unique
  challenges  Challenge[]
}

model Challenge {
  id          String       @id @default(uuid())
  title       String
  description String
  points      Int          @default(100)
  flag        String       // Flag mentah atau hashed flag
  categoryId  String
  category    Category     @relation(fields: [categoryId], references: [id])
  files       Attachment[]
  hints       Hint[]
  solves      Solve[]
  isVisible   Boolean      @default(true)
  createdAt   DateTime     @default(now())
}

model Attachment {
  id          String    @id @default(uuid())
  name        String
  url         String
  challengeId String
  challenge   Challenge @relation(fields: [challengeId], references: [id], onDelete: Cascade)
}

model Hint {
  id          String       @id @default(uuid())
  content     String
  cost        Int          @default(0) // Pengurangan poin jika di-unlock
  challengeId String
  challenge   Challenge    @relation(fields: [challengeId], references: [id], onDelete: Cascade)
  unlocks     HintUnlock[]
}

model HintUnlock {
  id        String    @id @default(uuid())
  userId    String
  hintId    String
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  hint      Hint      @relation(fields: [hintId], references: [id], onDelete: Cascade)
  createdAt DateTime  @default(now())

  @@unique([userId, hintId])
}

model Solve {
  id          String    @id @default(uuid())
  userId      String
  challengeId String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  challenge   Challenge @relation(fields: [challengeId], references: [id], onDelete: Cascade)
  pointsGiven Int       // Poin bersih setelah potong hint
  createdAt   DateTime  @default(now())

  @@unique([userId, challengeId])
}

model EventConfig {
  id          String    @id @default("singleton")
  title       String    @default("ETH-0 Flag Hunt Arena")
  description String?   @default("Kompetisi pencarian flag resmi komunitas ETH-0")
  startTime   DateTime?
  endTime     DateTime?
  isFrozen    Boolean   @default(false)
}
```

---

## 3. Rencana Halaman & UI/UX

1. **Landing Page CTF (`/arena`; `/` kini beranda komunitas)**:
   - Hero section komunitas ETH-0, timer hitung mundur kompetisi, tombol *Join Competition / Enter Arena*.
   - Live status banner (*Upcoming*, *Live Now*, atau *Event Concluded*).
   - Topbar: Logo ETH-0, Navigasi (Challenges, Scoreboard, Rules), dan Login Dialog Username / Profile Badge.

2. **Arena Challenges (`/challenges`)**:
   - Filter berdasarkan Kategori & Status (All, Solved, Unsolved).
   - Card Challenge: Judul, Kategori badge, Poin, status Solve checkmark, dan jumlah solver.
   - Modal Challenge Detail:
     - Deskripsi markdown, file attachment links.
     - Accordion Hint (dengan konfirmasi pemotongan poin sebelum unlock).
     - Form Input Flag: Input `ETH0{...}`, cooldown timer visual jika gagal submit.

3. **Leaderboard (`/scoreboard`)**:
   - Papan peringkat real-time: Rank, Username, Solved count, Total Skor, dan timestamp solve terakhir.
   - Top 3 Podium Card visual.

4. **Admin Dashboard (`/admin`)**:
   - Autentikasi via Admin Secret Token.
   - Manajemen Soal (CRUD): Form judul, kategori, deskripsi, tautan lampiran, poin, flag, dan hint.
   - Pengaturan Event: Ubah judul, waktu start & end, freeze leaderboard.
   - Log Submisi Peserta.

---

## 4. Langkah Eksekusi

1. **Inisialisasi Project Next.js + Tailwind + Prisma MySQL**
2. **Setup Database Schema & Migrasi Prisma MySQL**
3. **Implementasi Backend API & Server Actions**
4. **Implementasi Frontend UI & Minimalist Dark Theme**
5. **Verifikasi & Uji Coba Fungsi Utama**
