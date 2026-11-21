# ETH-0 Database Architecture & Concurrency Rules

> *"Atomic Transactions. Zero Race Conditions. Independent Group & Individual Scoring Engine."*

Dokumen ini menjelaskan model data relasional, aturan konkurensi transaksi atomik, dan kalkulasi skor pada platform **ETH-0 Flag Hunt**.

---

## 1. Skema Database Prisma (`schema.prisma`)

```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

enum Difficulty {
  Easy
  Medium
  Hard
  Expert
}

enum UserStatus {
  ACTIVE
  BANNED
}

model Group {
  id           String   @id @default(cuid())
  name         String   @unique
  code         String?  @unique
  description  String?  @default("")
  customPoints Int?     // null = Mode AUTO (Sum member), angka = Mode MANUAL
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  users        User[]
}

model Company {
  id        String   @id @default(cuid())
  name      String   @unique
  createdAt DateTime @default(now())
  users     User[]
}

model User {
  id           String       @id @default(cuid())
  username     String       @unique
  passwordHash String?
  isAdmin      Boolean      @default(false)
  points       Int          @default(0)
  solvesCount  Int          @default(0)
  status       UserStatus   @default(ACTIVE)
  companyId    String?
  company      Company?     @relation(fields: [companyId], references: [id], onDelete: SetNull)
  groupId      String?
  group        Group?       @relation(fields: [groupId], references: [id], onDelete: SetNull)
  joinedAt     DateTime     @default(now())
  solves       Solve[]
  submissions  Submission[]
  devices      Device[]
  hintUnlocks  HintUnlock[]

  @@index([groupId])
}

model Category {
  id         String      @id
  name       String
  challenges Challenge[]
}

model Challenge {
  id          String       @id @default(cuid())
  title       String
  categoryId  String
  category    Category     @relation(fields: [categoryId], references: [id], onDelete: Restrict)
  points      Int
  flag        String
  description String       @default("")
  difficulty  Difficulty   @default(Easy)
  isPrivate   Boolean      @default(false)
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt
  hints       Hint[]
  attachments Attachment[]
  solves      Solve[]
  submissions Submission[]

  @@index([categoryId])
  @@index([isPrivate])
}

model Hint {
  id          String       @id @default(cuid())
  challengeId String
  challenge   Challenge    @relation(fields: [challengeId], references: [id], onDelete: Cascade)
  cost        Int
  content     String
  position    Int          @default(0)
  unlocks     HintUnlock[]

  @@index([challengeId])
}

model HintUnlock {
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  hintId     String
  hint       Hint     @relation(fields: [hintId], references: [id], onDelete: Cascade)
  unlockedAt DateTime @default(now())

  @@id([userId, hintId])
  @@index([hintId])
}

model Solve {
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  challengeId   String
  challenge     Challenge @relation(fields: [challengeId], references: [id], onDelete: Cascade)
  pointsAwarded Int
  solvedAt      DateTime  @default(now())

  @@id([userId, challengeId])
  @@index([challengeId])
}

model Submission {
  id            String    @id @default(cuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  challengeId   String
  challenge     Challenge @relation(fields: [challengeId], references: [id], onDelete: Cascade)
  submittedFlag String
  isCorrect     Boolean
  createdAt     DateTime  @default(now())

  @@index([userId, createdAt])
  @@index([challengeId, createdAt])
}

model EventConfig {
  id           String   @id @default("main")
  title        String
  flagPrefix   String
  rateLimitSec Int
  startAt      DateTime
  endAt        DateTime
  isFrozen     Boolean  @default(false)
  isPaused     Boolean  @default(false)
  updatedAt    DateTime @updatedAt
}
```

---

## 2. Aturan Transaksi Atomik Solve (`db.$transaction`)

Saat peserta mengirimkan flag yang benar di endpoint `POST /api/submissions`, seluruh kalkulasi dijalankan di dalam blok transaksi atomik untuk mencegah *multi-tab exploitation* dan *team solve race conditions*:

1. **Pemeriksaan Solve Individu:** Memeriksa apakah `userId` sudah pernah menyelesaikan `challengeId` di tabel `Solve`.
2. **Pemeriksaan Solve Tim:** Jika peserta berada dalam suatu `groupId`, periksa apakah rekan satu timnya sudah lebih dulu memecahkan soal tersebut.
3. **Kalkulasi Deduplikasi Penalti Hint:**
   - Ambil seluruh `HintUnlock` yang dilakukan oleh user atau timnya untuk soal terkait.
   - Hilangkan duplikasi hint ID (`Array.from(new Set(...))`).
   - Hitung poin bersih: `netPoints = Math.max(0, challenge.points - totalPenalty)`.
4. **Pencatatan Record Solve:** Buat baris baru di tabel `Solve` dengan `pointsAwarded: netPoints`.
5. **Pembaruan Skor User:** Tambahkan `netPoints` ke `user.points` dan inkremen `user.solvesCount`.
6. **Deteksi First Blood:** Hitung total solve untuk soal tersebut. Jika `totalChallengeSolves === 1`, tandai `isFirstBlood = true`.

---

## 3. Sistem Penilaian Tim (Mode AUTO vs Mode CUSTOM)

Poin tim terisolasi secara mandiri dari poin individu masing-masing anggota:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SISTEM PENILAIAN GRUP                           │
├──────────────────────────────┬─────────────────────────────────────────┤
│          MODE AUTO           │               MODE CUSTOM               │
│    (customPoints === null)   │      (typeof customPoints === 'number') │
├──────────────────────────────┼─────────────────────────────────────────┤
│ Total poin tim dihitung      │ Total poin tim mengikuti nilai custom   │
│ dinamis dari:                │ yang diset admin (misal bonus/penalti   │
│ Sum(Active Member Points)    │ grup), TANPA MENGUBAH POIN MEMBER.      │
└──────────────────────────────┴─────────────────────────────────────────┘
```

- Menambah bonus (`+`), mengurangi penalti (`-`), atau mengeset skor tim (`=`) di Admin Console hanya memperbarui kolom `Group.customPoints`.
- Poin pribadi setiap anggota di tabel `User` **100% aman dan tidak pernah tertimpa**.
