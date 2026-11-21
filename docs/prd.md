# Product Requirements Document (PRD)
## Project: ETH-0 Flag Hunt & CTF Arena Platform
**Document Version:** 1.0.0  
**Status:** Approved / Ready for Build  
**Target Release:** 2026  

---

## 1. Overview & Project Vision

### 1.1 Executive Summary
**ETH-0 Flag Hunt** adalah platform perlombaan keamanan siber / CTF (*Capture The Flag*) bergenre *Jeopardy* yang dirancang khusus untuk komunitas **ETH-0**. Platform ini memfasilitasi kompetisi berbatas waktu di mana peserta memecahkan tantangan teknis (Web, Reverse Engineering, Cryptography, Forensics, OSINT, Misc) untuk menemukan string rahasia berformat flag (`ETH0{...}`) dan mengumpulkannya demi meraih skor tertinggi di papan peringkat (*Leaderboard*).

### 1.2 Problem Statement
- Penyelenggaraan kompetisi internal komunitas sering kali terhambat oleh kompleksitas platform CTF *open-source* legacy yang membutuhkan setup server rumit dan alur registrasi berbelit-belit.
- Kebutuhan akan platform dengan pengalaman pengguna (*UX*) yang *frictionless* (masuk hanya dengan *username* tanpa email/password verifikasi panjang), namun tetap aman dari *brute-force* dan kecurangan.
- Diperlukan kontrol penuh bagi administrator komunitas untuk mengelola soal, memantau *live submission*, mengatur penalti petunjuk (*hints*), dan mengontrol waktu kompetisi secara otomatis.

### 1.3 Product Vision & Goals
- **Frictionless Entry:** Peserta dapat bergabung ke arena kompetisi dalam hitungan detik cukup dengan memasukkan username.
- **Fair & Competitive Arena:** Sistem penilaian deterministik dengan proteksi *anti-bruteforce* (*cooldown rate-limiting*) dan audit trail submisi.
- **Aesthetic Excellence:** Tampilan bertema *Minimalist Clean Dark* dengan nuansa teknologi kontras tinggi yang responsif di semua perangkat.
- **Extensible Architecture:** Fondasi modern full-stack yang siap dikembangkan dari single-event sederhana hingga multi-team/corporate CTF di masa depan.

### 1.4 Target Audience & User Personas
1. **Participant (Komunitas ETH-0):** Penggemar cyber security, programmer, mahasiswa, dan anggota komunitas yang ingin menguji kemampuan problem-solving.
2. **Challenge Creator / Admin:** Pengurus ETH-0 yang merancang soal, mengunggah materi/file, menentukan kunci flag, dan memantau jalannya kompetisi.
3. **Audience / Spectator:** Penonton yang memantau perkembangan skor secara *live* melalui layar proyektor atau publik leaderboard.

### 1.5 Key Success Metrics (KPIs)
- **Zero Downtime:** Ketersediaan platform 99.9% selama jam event berlangsung.
- **Sub-100ms API Latency:** Responsivitas submission flag dan loading scoreboard di bawah 100ms.
- **Zero Flag Leakage:** Hash flag tidak pernah terekspos ke sisi *client/frontend*.
- **100% Submission Auditability:** Semua percobaan submit (benar/salah/rate-limited) tercatat di database log.

---

## 2. Requirements Specification

### 2.1 Functional Requirements (FR)

#### Modul A: Autentikasi & Sesi
- **FR-AUTH-01:** Peserta dapat login/masuk cukup dengan memasukkan `username` unik. Jika username belum terdaftar, akun baru dibuat secara otomatis (*auto-provisioning*).
- **FR-AUTH-02:** Sesi peserta disimpan menggunakan *HTTP-Only secure cookie* berbasis JWT / session token.
- **FR-AUTH-03:** Administrator login melalui route khusus (`/admin`) menggunakan token rahasia (`ADMIN_SECRET_KEY`).
- **FR-AUTH-04:** Sesi admin terpisah secara kriptografis dari sesi peserta reguler.

#### Modul B: Event Lifecycle & Timer
- **FR-EVT-01:** Sistem memiliki status siklus event:
  - `UPCOMING`: Soal belum bisa diakses/dilihat, countdown menuju waktu mulai ditampilkan.
  - `LIVE`: Challenge terbuka penuh, peserta dapat submit flag dan membuka hint.
  - `ENDED`: Challenge menjadi *read-only*, submission flag ditutup, skor akhir dibekukan (*frozen*).
- **FR-EVT-02:** Countdown timer ditampilkan di landing page dan topbar.
- **FR-EVT-03:** Admin memiliki *override switch* untuk mengubah status event secara manual kapan saja.

#### Modul C: Manajemen Challenge (Jeopardy Style)
- **FR-CHAL-01:** Challenge dikelompokkan dalam kategori (misal: *Web Exploitation, Cryptography, Forensics, Reverse Engineering, OSINT, Miscellaneous*).
- **FR-CHAL-02:** Setiap challenge memiliki atribut: Judul, Kategori, Tingkat Kesulitan/Poin, Deskripsi (mendukung Markdown), Lampiran File/Link, Flag Kunci, dan Petunjuk (*Hints*).
- **FR-CHAL-03:** Challenge menampilkan indikator status bagi user yang sedang login: *Solved* (centang hijau) atau *Unsolved*.
- **FR-CHAL-04:** Jumlah peserta yang berhasil menyelesaikan (*Solves Count*) ditampilkan di setiap kartu soal.

#### Modul D: Flag Submission & Rate Limiting
- **FR-SUB-01:** Input flag di-trim dan divalidasi formatnya (`ETH0{...}`).
- **FR-SUB-02:** Pengecekan flag dilakukan di sisi server menggunakan *constant-time comparison* atau *SHA-256 hash match* untuk mencegah *timing attack*.
- **FR-SUB-03:** Jika flag **benar**:
  - Skor peserta bertambah sesuai nilai poin challenge dikurangi penalti hint yang dibuka.
  - Challenge ditandai *solved* untuk user tersebut (tidak bisa submit ulang untuk poin ganda).
  - Waktu solve dicatat dengan presisi milidetik.
- **FR-SUB-04:** Jika flag **salah**:
  - Notifikasi error visual ditampilkan.
  - Diberlakukan *cooldown rate-limit* (cooldown 3–5 detik sebelum peserta dapat submit soal yang sama kembali).
- **FR-SUB-05:** Setiap submisi (benar/salah) dicatat ke dalam audit log lengkap dengan *timestamp*, *IP address*, dan *device user-agent*.

#### Modul E: Sistem Hint & Penalti
- **FR-HINT-01:** Challenge dapat memiliki 0 atau lebih hint.
- **FR-HINT-02:** Setiap hint memiliki nilai biaya (*cost penalty*, misal: 20 poin).
- **FR-HINT-03:** Saat peserta mengklik "Unlock Hint", modal konfirmasi pengurangan poin ditampilkan.
- **FR-HINT-04:** Setelah dikonfirmasi, isi hint terbuka permanen untuk user tersebut, dan catatan `HintUnlock` tersimpan di database.

#### Modul F: Leaderboard & Papan Skor
- **FR-SB-01:** Leaderboard mengurutkan peringkat peserta berdasarkan:
  1. Total Poin Tertinggi (descending).
  2. Waktu Penyelesaian Tercepat (ascending) pada submisi flag terakhir (tie-breaker).
- **FR-SB-02:** Leaderboard menampilkan: Peringkat, Username, Afiliasi/Perusahaan/Tim (opsional), Jumlah Solved, Total Poin, dan Waktu Last Solve.
- **FR-SB-03:** Tampilan Podium Top-3 dengan visual visual kontras.
- **FR-SB-04:** Fitur *auto-polling* atau pembaruan berkala setiap 10-30 detik.

#### Modul G: Admin Panel & Pengawasan
- **FR-ADM-01:** Dashboard statistik: Total peserta aktif, total submisi, challenge paling banyak di-solve, dan challenge paling sulit.
- **FR-ADM-02:** Antarmuka CRUD Challenge lengkap: Tambah, edit, hapus, sembunyikan/tampilkan challenge.
- **FR-ADM-03:** Manajemen kategori soal.
- **FR-ADM-04:** Live Feed Log Submisi (menampilkan *real-time attempts* dari seluruh peserta).
- **FR-ADM-05:** Fitur *Recalculate Scores* dan *Freeze Scoreboard*.

#### Modul H: UI States & Skeleton Loading
- **FR-UI-01 (Challenge Arena Skeleton):** Tampilkan Skeleton Card Grid beranimasi `animate-pulse` zinc saat data tantangan dimuat/difilter untuk mencegah layout shift.
- **FR-UI-02 (Scoreboard & Podium Skeleton):** Tampilkan skeleton loading pada 3 podium teratas dan baris tabel peringkat saat data awal di-fetch atau di-polling.
- **FR-UI-03 (Challenge Modal Skeleton):** Tampilkan skeleton loader pada deskripsi, file attachment, dan hint saat detail challenge sedang dibuka.
- **FR-UI-04 (Admin Dashboard Skeleton):** Tampilkan skeleton loading pada statistik metrik, tabel soal, dan log submisi.

---

### 2.2 Non-Functional Requirements (NFR)

| Kategori | Spesifikasi |
|---|---|
| **Port Deployment** | **Port 1400** (Primary Web App), **1401** (Secondary API/Worker), **1402** (Staging/Test). |
| **Performance** | Page Load Time < 1.5 detik (First Contentful Paint < 0.8s). API submit flag latency < 150ms. |
| **Security** | - Flag tidak pernah dikirim ke client browser.<br>- Proteksi CSRF & XSS sanitization pada deskripsi markdown.<br>- In-memory / DB Rate-limiting per IP & per User.<br>- HTTP-Only, Secure, SameSite cookies. |
| **Scalability** | Mampu menangani hingga 500+ *concurrent active participants* tanpa penurunan performa dengan koneksi DB pooled SQLite / Postgres. |
| **Reliability** | Database ACID compliant dengan *foreign key cascades* dan transaksi atomik pada saat *submit solve* dan *hint unlock*. |
| **Usability & UX** | - Desain *Minimalist Clean Dark* dengan **Bold Typography UI Hierarchy** (Sans-serif Extrabold Headings, Monospace Bold Data, High-Contrast Zinc Muted Body), WCAG AA compliant, responsif di resolusi mobile (360px) hingga 4K desktop.<br>- **Zero CLS (CLS < 0.05):** Skeleton loading presisi tinggi untuk menghindari pergeseran layout saat fetching data. |
| **Compatibility** | Mendukung semua browser modern (Chromium, Firefox, Safari, Edge). |

---

## 3. Core Features & Phased Roadmap

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ROADMAP PENGEMBANGAN                            │
├────────────────────┬────────────────────────────┬──────────────────────┤
│      FASE 1        │          FASE 2            │        FASE 3        │
│   (Core MVP)       │    (Enhanced Arena)        │ (Advanced Ecosystem) │
├────────────────────┼────────────────────────────┼──────────────────────┤
│ • Username Login   │ • Team & Org Affiliation   │ • Dynamic Scoring    │
│ • Admin Secret Key │ • Device & IP Fingerprint  │ • First Blood Badges │
│ • Jeopardy Arena   │ • Hint Penalty System      │ • WebSockets Live    │
│ • Flag Rate-Limit  │ • File Attachment Storage  │ • Anti-Cheat Engine  │
│ • Static Scoreboard│ • Export Scoreboard (CSV)  │ • Public API & Hooks │
│ • Event Countdown  │ • Submission Audit Logs    │ • Dark/OLED Themes   │
└────────────────────┴────────────────────────────┴──────────────────────┘
```

### 3.1 Fase 1: MVP & Core Competition (Target Utama) — [x] SELESAI
- Landing page dengan *Hero*, identitas komunitas ETH-0, Countdown Timer, dan Rules.
- Topbar dengan modal *Instant Username Login* & status login user.
- Halaman Arena `/challenges` dengan filter kategori, card soal, dan modal detail soal.
- Sistem validasi flag `ETH0{...}` + Rate Limiter Cooldown (3-5 detik).
- Halaman Papan Skor `/scoreboard` dengan sistem peringkat statis + tie breaker waktu.
- Halaman `/admin` dengan proteksi Admin Key untuk CRUD challenge & kategori.
- Database SQLite lokal zero-config dengan skema inti.

### 3.2 Fase 2: Enhanced Competition, Teams & Security Audit
- Penambahan entitas **Companies / Organizations / Teams** (peserta dapat memilih instansi/tim).
- Pelacakan entitas **Devices & Sessions** (pencatatan user agent, IP address, device fingerprint untuk deteksi akun ganda).
- Sistem **Hint dengan Pemotongan Skor** (*penalty confirmation dialog*).
- Manajemen file upload attachment challenge (penyimpanan lokal `/public/uploads` atau Cloudflare R2 / S3).
- Fitur Export data scoreboard ke format CSV/JSON untuk panitia.
- Fitur *Live Submission Feed* di halaman admin untuk memantau aktivitas brute-force.

### 3.3 Fase 3: Advanced CTF & Community Ecosystem
- **Dynamic Scoring:** Poin soal berkurang secara logaritmik seiring bertambahnya jumlah peserta yang memecahkan soal (*decay function*).
- **First Blood Announcement:** Banner notifikasi dan poin bonus untuk peserta pertama yang berhasil menyelesaikan challenge tertentu.
- **Real-Time WebSockets:** Update papan skor dan notifikasi solve instan tanpa perlu reload/polling.
- **Anti-Cheat Heuristics:** Deteksi otomatis submisi flag identik dari IP/Device yang sama dalam jendela waktu berdekatan (*flag sharing detection*).
- **Public API & Webhook:** Integrasi bot Discord / Telegram komunitas ETH-0 untuk *live event feed*.

---

## 4. User Flow & Sequence Diagrams

### 4.1 Participant Onboarding & Login Flow
```mermaid
sequenceDiagram
    autonumber
    actor User as Peserta
    participant Browser as Browser Client
    participant API as Next.js Auth API
    participant DB as Database (SQLite)

    User->>Browser: Akses Landing Page ETH-0
    Browser->>User: Tampilkan Hero, Timer, Topbar Login
    User->>Browser: Klik "Login" & Masukkan Username (cth: "h4ck3r_01")
    Browser->>API: POST /api/auth/login { username }
    API->>DB: Cari User berdasarkan username
    alt User belum terdaftar
        API->>DB: INSERT INTO users (username)
    end
    API-->>Browser: Set HTTP-Only Cookie (session_token) + Return User Data
    Browser->>User: Update Topbar (Tampilkan Username & Total Skor)
```

### 4.2 Challenge Exploration & Flag Submission Flow
```mermaid
sequenceDiagram
    autonumber
    actor User as Peserta
    participant Modal as Challenge Modal
    participant API as Submission API
    participant Limiter as In-Memory RateLimiter
    participant DB as Database

    User->>Modal: Buka Detail Challenge
    Modal->>User: Tampilkan Deskripsi, Attachment, Poin, Form Flag
    
    opt Buka Petunjuk (Hint)
        User->>Modal: Klik "Unlock Hint" (-20 Poin)
        Modal->>API: POST /api/challenges/hints/unlock
        API->>DB: Simpan HintUnlock & Kurangi Poin Potensial
        API-->>Modal: Kembalikan Isi Hint
    end

    User->>Modal: Masukkan Flag "ETH0{s3cur3_fl4g}" & Klik Submit
    Modal->>API: POST /api/challenges/submit { challengeId, flag }
    
    API->>Limiter: Cek status Cooldown (User + Challenge)
    alt Sedang Cooldown
        Limiter-->>Modal: 429 Too Many Requests (Sisa: 4 detik)
        Modal->>User: Tampilkan Timer Cooldown
    else Lolos Cooldown
        API->>DB: Verifikasi Flag Hash
        alt Flag Salah
            API->>DB: INSERT INTO submissions (isCorrect: false)
            API->>Limiter: Set Cooldown 5 Detik
            API-->>Modal: 400 Incorrect Flag
            Modal->>User: Tampilkan Efek Gagal (Shake + Alert Merah)
        else Flag Benar
            API->>DB: INSERT INTO solves (userId, challengeId, pointsGiven)
            API->>DB: INSERT INTO submissions (isCorrect: true)
            API-->>Modal: 200 Correct Flag!
            Modal->>User: Tampilkan Sukses (Confetti + Centang Hijau)
        end
    end
```

### 4.3 Admin Challenge Management Flow
```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant AdminUI as Admin Dashboard (/admin)
    participant AdminAPI as Admin API Routes
    participant DB as Database

    Admin->>AdminUI: Buka /admin & Masukkan Admin Secret Key
    AdminUI->>AdminAPI: POST /api/admin/auth { secretKey }
    AdminAPI-->>AdminUI: Set Admin Session Cookie
    AdminUI->>Admin: Tampilkan Menu Manajemen Soal & Event
    Admin->>AdminUI: Input Soal Baru (Judul, Kategori, Poin, Flag, Hint, File)
    AdminUI->>AdminAPI: POST /api/admin/challenges
    AdminAPI->>DB: Hashing Flag & Simpan Challenge + Hints + Attachments
    AdminAPI-->>AdminUI: 201 Created
    AdminUI->>Admin: Tampilkan Soal di Daftar Challenge
```

---

## 5. System Architecture

### 5.1 High-Level Architecture Diagram
```
┌────────────────────────────────────────────────────────────────────────┐
│                          CLIENT TIER (BROWSER)                         │
│   Landing Page  │  Challenge Grid  │  Leaderboard  │  Admin Panel      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTPS (JSON / Server Actions)
┌───────────────────────────────────▼────────────────────────────────────┐
│                    NEXT.JS FULL-STACK SERVER (NODE.JS)                 │
│                                                                        │
│  ┌─────────────────────────┐         ┌──────────────────────────────┐  │
│  │   Presentation Layer    │         │     API & Middleware Layer   │  │
│  │  - App Router Pages     │         │  - Session Auth Middleware   │  │
│  │  - Tailwind Components  │◄───────►│  - Admin Guard Middleware    │  │
│  │  - Client State Modals  │         │  - Rate Limiter (TokenBucket)│  │
│  └─────────────────────────┘         └──────────────┬───────────────┘  │
│                                                     │                  │
│                                      ┌──────────────▼───────────────┐  │
│                                      │     Business Logic Core      │  │
│                                      │  - Flag Matcher (ConstantTime│  │
│                                      │  - Score & Penalty Engine    │  │
│                                      │  - Leaderboard Rank Engine   │  │
│                                      │  - Event Lifecycle Guard     │  │
│                                      └──────────────┬───────────────┘  │
└─────────────────────────────────────────────────────┼──────────────────┘
                                                      │ Prisma ORM
┌─────────────────────────────────────────────────────▼──────────────────┐
│                          DATA PERSISTENCE TIER                         │
│                                                                        │
│   ┌─────────────────────────────────────────────────────────────────┐  │
│   │                 SQLite Database (WAL Mode)                      │  │
│   │   [users]   [companies]   [devices]   [categories]              │  │
│   │   [challenges]   [hints]   [solves]   [submissions]             │  │
│   └─────────────────────────────────────────────────────────────────┘  │
│   ┌─────────────────────────────────────────────────────────────────┐  │
│   │                 Static & Local File Storage                     │  │
│   │   /public/attachments (Challenge files, zips, binaries, images) │  │
│   └─────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Detailed Database Schema, Data Dictionary, & Flowcharts

### 6.1 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    COMPANIES ||--o{ USERS : "has many (optional)"
    USERS ||--o{ DEVICES : "tracks logins from"
    USERS ||--o{ SOLVES : "achieves"
    USERS ||--o{ HINT_UNLOCKS : "unlocks"
    USERS ||--o{ SUBMISSIONS : "attempts"
    
    CATEGORIES ||--o{ CHALLENGES : "groups"
    
    CHALLENGES ||--o{ ATTACHMENTS : "contains files"
    CHALLENGES ||--o{ HINTS : "provides clues"
    CHALLENGES ||--o{ SOLVES : "solved by"
    CHALLENGES ||--o{ SUBMISSIONS : "receives attempts"
    
    HINTS ||--o{ HINT_UNLOCKS : "unlocked in"

    COMPANIES {
        string id PK "UUID"
        string name UK "Company / Org Name"
        string slug UK "URL-friendly identifier"
        string logo_url "Optional logo URL"
        datetime created_at
        datetime updated_at
    }

    USERS {
        string id PK "UUID"
        string username UK "Unique handle (case-insensitive)"
        boolean is_admin "Admin privilege flag"
        string company_id FK "Nullable reference to companies"
        datetime created_at
        datetime updated_at
    }

    DEVICES {
        string id PK "UUID"
        string user_id FK "Reference to users (CASCADE)"
        string ip_address "Client IPv4/IPv6"
        string user_agent "Browser user-agent string"
        string fingerprint "Client hardware/browser hash"
        datetime last_active_at "Heartbeat timestamp"
        datetime created_at
    }

    CATEGORIES {
        string id PK "UUID"
        string name UK "Category name (Web, Crypto, dll)"
        string description "Category info"
        int display_order "Order sorting priority"
    }

    CHALLENGES {
        string id PK "UUID"
        string category_id FK "Reference to categories (RESTRICT)"
        string title "Challenge title"
        string description "Markdown formatted body"
        int points "Base challenge points"
        string flag "Case-sensitive flag string"
        string flag_hash "SHA-256 hash for secure matching"
        boolean is_case_sens "Enforce exact case"
        boolean is_visible "Public visibility switch"
        int max_attempts "Max retry limit (0 for unlimited)"
        datetime created_at
        datetime updated_at
    }

    ATTACHMENTS {
        string id PK "UUID"
        string challenge_id FK "Reference to challenges (CASCADE)"
        string name "Display name (e.g. capture.pcap)"
        string file_url "Storage URL or local path"
        int file_size "Size in bytes"
        string checksum "SHA-256 integrity hash"
        datetime created_at
    }

    HINTS {
        string id PK "UUID"
        string challenge_id FK "Reference to challenges (CASCADE)"
        string content "Clue text / hint markdown"
        int cost "Score deduction penalty"
        int display_order "Order of release"
        datetime created_at
    }

    HINT_UNLOCKS {
        string id PK "UUID"
        string user_id FK "Reference to users (CASCADE)"
        string hint_id FK "Reference to hints (CASCADE)"
        int penalty_applied "Cost locked at unlock time"
        datetime unlocked_at
    }

    SOLVES {
        string id PK "UUID"
        string user_id FK "Reference to users (CASCADE)"
        string challenge_id FK "Reference to challenges (CASCADE)"
        int base_points "Points of challenge when solved"
        int penalty_points "Total hint penalty deducted"
        int points_awarded "Net points gained (base - penalty)"
        datetime created_at "Millisecond precision timestamp"
    }

    SUBMISSIONS {
        string id PK "UUID"
        string user_id FK "Reference to users (CASCADE)"
        string challenge_id FK "Reference to challenges (CASCADE)"
        string submitted_flag "Raw string entered by user"
        boolean is_correct "True if flag matched"
        string ip_address "IP address of submitter"
        string user_agent "Client user agent"
        datetime created_at
    }

    EVENT_CONFIGS {
        string id PK "Singleton ID ('global')"
        string title "Event Name"
        string description "Event Description"
        datetime start_time "Competition open time"
        datetime end_time "Competition close time"
        boolean is_frozen "Freeze scoreboard switch"
        string flag_prefix "Prefix (default: ETH0{)"
        string flag_suffix "Suffix (default: })"
        int rate_limit_sec "Cooldown between wrong flags"
        datetime updated_at
    }
```

---

### 6.2 Kamus Data Rinci (Data Dictionary)

#### 1. Tabel `companies` (Institusi / Tim / Afiliasi)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik perusahaan/tim. |
| `name` | `VARCHAR(100)` | `NOT NULL`, `UNIQUE` | Nama instansi (misal: "ETH-0 Security Lab"). |
| `slug` | `VARCHAR(100)` | `NOT NULL`, `UNIQUE` | URL slug unik (misal: `eth-0-security-lab`). |
| `logo_url` | `TEXT` | `NULLABLE` | URL atau path logo instansi. |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu instansi dibuat. |
| `updated_at` | `DATETIME` | `NOT NULL`, Auto-update on edit | Waktu update terakhir. |

#### 2. Tabel `users` (Peserta & Administrator)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik user. |
| `username` | `VARCHAR(32)` | `NOT NULL`, `UNIQUE` | Username unik peserta (alfanumerik + underscore). |
| `is_admin` | `BOOLEAN` | `NOT NULL`, Default: `false` | Menandai apakah user memiliki hak akses admin panel. |
| `company_id` | `VARCHAR(36)` | `NULLABLE`, `FK -> companies.id` | Menghubungkan user dengan instansi tertentu (`ON DELETE SET NULL`). |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu pendaftaran/login pertama kali. |
| `updated_at` | `DATETIME` | `NOT NULL`, Auto-update on edit | Waktu aktivitas akun diperbarui. |

#### 3. Tabel `devices` (Audit Jejak Perangkat & Anti-Cheat)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik log perangkat. |
| `user_id` | `VARCHAR(36)` | `NOT NULL`, `FK -> users.id` | Relasi ke akun user (`ON DELETE CASCADE`). |
| `ip_address` | `VARCHAR(45)` | `NOT NULL` | Alamat IP v4 / v6 peserta. |
| `user_agent` | `TEXT` | `NOT NULL` | String header `User-Agent` dari browser. |
| `fingerprint`| `VARCHAR(64)` | `NULLABLE` | Hash fingerprint browser. |
| `last_active_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu aktivitas terakhir. |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu pertama kali perangkat dikenali. |

#### 4. Tabel `categories` (Kategori Soal)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik kategori. |
| `name` | `VARCHAR(50)` | `NOT NULL`, `UNIQUE` | Nama kategori (misal: `Web Exploitation`, `Cryptography`, `Reverse Engineering`, `Forensics`, `OSINT`, `Misc`). |
| `description` | `TEXT` | `NULLABLE` | Penjelasan singkat kategori. |
| `display_order` | `INTEGER` | `NOT NULL`, Default: `0` | Urutan penomoran tab di UI. |

#### 5. Tabel `challenges` (Tantangan & Soal Flag)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik challenge. |
| `category_id`| `VARCHAR(36)`| `NOT NULL`, `FK -> categories.id` | Kategori soal (`ON DELETE RESTRICT`). |
| `title` | `VARCHAR(150)`| `NOT NULL` | Judul soal (misal: "Lost in Blockchain"). |
| `description`| `TEXT` | `NOT NULL` | Deskripsi soal (format Markdown). |
| `points` | `INTEGER` | `NOT NULL`, Default: `100` | Nilai poin dasar soal. |
| `flag` | `VARCHAR(255)`| `NOT NULL` | String flag asli (misal: `ETH0{b4s1c_w3b_fl4g}`). Rahasia server! |
| `flag_hash` | `VARCHAR(64)` | `NOT NULL` | Hash SHA-256 dari flag untuk perbandingan cepat. |
| `is_case_sens`| `BOOLEAN` | `NOT NULL`, Default: `true` | Evaluasi case-sensitive flag. |
| `is_visible` | `BOOLEAN` | `NOT NULL`, Default: `true` | Visibilitas soal untuk peserta. |
| `max_attempts`| `INTEGER` | `NOT NULL`, Default: `0` | Batas maksimum salah submit (0 = unlimited). |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu soal dibuat. |
| `updated_at` | `DATETIME` | `NOT NULL`, Auto-update on edit | Waktu soal diubah. |

#### 6. Tabel `attachments` (File & Lampiran Soal)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik lampiran. |
| `challenge_id`| `VARCHAR(36)`| `NOT NULL`, `FK -> challenges.id` | Relasi ke soal (`ON DELETE CASCADE`). |
| `name` | `VARCHAR(150)`| `NOT NULL` | Nama display file. |
| `file_url` | `TEXT` | `NOT NULL` | Path lokal `/uploads/...` atau link unduhan. |
| `file_size` | `INTEGER` | `NULLABLE` | Ukuran file (byte). |
| `checksum` | `VARCHAR(64)` | `NULLABLE` | Hash SHA-256 file. |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu file diunggah. |

#### 7. Tabel `hints` (Petunjuk & Biaya Penalti)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik hint. |
| `challenge_id`| `VARCHAR(36)`| `NOT NULL`, `FK -> challenges.id` | Relasi ke challenge (`ON DELETE CASCADE`). |
| `content` | `TEXT` | `NOT NULL` | Teks petunjuk. |
| `cost` | `INTEGER` | `NOT NULL`, Default: `0` | Pemotongan poin. |
| `display_order`| `INTEGER` | `NOT NULL`, Default: `1` | Urutan hint. |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu hint dibuat. |

#### 8. Tabel `hint_unlocks` (Audit Pembukaan Petunjuk)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik unlock. |
| `user_id` | `VARCHAR(36)` | `NOT NULL`, `FK -> users.id` | Relasi ke user (`ON DELETE CASCADE`). |
| `hint_id` | `VARCHAR(36)` | `NOT NULL`, `FK -> hints.id` | Relasi ke hint (`ON DELETE CASCADE`). |
| `penalty_applied`| `INTEGER` | `NOT NULL` | Nilai penalti yang terkunci. |
| `unlocked_at`| `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu hint dibuka. |

#### 9. Tabel `solves` (Pencapaian Keberhasilan Flag)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik solve. |
| `user_id` | `VARCHAR(36)` | `NOT NULL`, `FK -> users.id` | User yang me-solve (`ON DELETE CASCADE`). |
| `challenge_id`| `VARCHAR(36)`| `NOT NULL`, `FK -> challenges.id` | Challenge yang dipecahkan (`ON DELETE CASCADE`). |
| `base_points`| `INTEGER` | `NOT NULL` | Nilai poin asli challenge. |
| `penalty_points`| `INTEGER` | `NOT NULL`, Default: `0` | Total denda hint. |
| `points_awarded`| `INTEGER` | `NOT NULL` | Poin bersih (`base_points - penalty_points`). |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu tepat solve. |

#### 10. Tabel `submissions` (Audit Log Seluruh Submisi)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `UUIDv4` | Identifier unik log submisi. |
| `user_id` | `VARCHAR(36)` | `NOT NULL`, `FK -> users.id` | User pengirim (`ON DELETE CASCADE`). |
| `challenge_id`| `VARCHAR(36)`| `NOT NULL`, `FK -> challenges.id` | Challenge yang disubmit (`ON DELETE CASCADE`). |
| `submitted_flag`| `TEXT` | `NOT NULL` | String flag yang diketik. |
| `is_correct` | `BOOLEAN` | `NOT NULL` | Match status. |
| `ip_address` | `VARCHAR(45)` | `NULLABLE` | IP address pengirim. |
| `user_agent` | `TEXT` | `NULLABLE` | User Agent browser. |
| `created_at` | `DATETIME` | `NOT NULL`, Default: `CURRENT_TIMESTAMP` | Waktu submisi. |

#### 11. Tabel `event_configs` (Konfigurasi Global Event)
| Field | Tipe Data | Constraint / Default | Deskripsi & Aturan Bisnis |
|---|---|---|---|
| `id` | `VARCHAR(36)` | `PRIMARY KEY`, Default: `'global'` | ID singleton. |
| `title` | `VARCHAR(150)`| `NOT NULL`, Default: `'ETH-0 Flag Hunt 2026'` | Nama judul perlombaan. |
| `description`| `TEXT` | `NULLABLE` | Deskripsi aturan kompetisi. |
| `start_time` | `DATETIME` | `NULLABLE` | Waktu mulai kompetisi. |
| `end_time` | `DATETIME` | `NULLABLE` | Waktu penutupan kompetisi. |
| `is_frozen` | `BOOLEAN` | `NOT NULL`, Default: `false` | Freeze scoreboard flag. |
| `flag_prefix`| `VARCHAR(20)` | `NOT NULL`, Default: `'ETH0{'` | Awalan standar flag. |
| `flag_suffix`| `VARCHAR(20)` | `NOT NULL`, Default: `'}'` | Akhiran standar flag. |
| `rate_limit_sec`| `INTEGER` | `NOT NULL`, Default: `5` | Durasi cooldown (detik). |
| `updated_at` | `DATETIME` | `NOT NULL`, Auto-update on edit | Waktu update terakhir. |

---

### 6.3 Flowchart Interaksi Data Database

#### Flowchart 1: Registrasi Otomatis, Sesi User, & Audit Perangkat
```mermaid
flowchart TD
    Start([User Input Username di Topbar]) --> ValInput{Format Valid?<br>Alfanumerik 3-32 Karakter}
    
    ValInput -- Tidak --> ErrFormat[Tampilkan Error Format Username] --> EndFail([Selesai])
    
    ValInput -- Ya --> CheckDB[(Query: SELECT * FROM users WHERE LOWER username)]
    
    CheckDB --> UserExists{User Sudah Ada di Database?}
    
    UserExists -- Tidak --> CreateUser[(INSERT INTO users: username, is_admin=false)]
    CreateUser --> FetchUser[Ambil Data User Baru]
    
    UserExists -- Ya --> FetchUser
    
    FetchUser --> CaptureEnv[Ekstrak IP Address, User Agent, & Fingerprint Client]
    
    CaptureEnv --> SaveDevice[(INSERT / UPDATE INTO devices: user_id, ip, user_agent, last_active)]
    
    SaveDevice --> GenJWT[Generate Signed Session JWT Token]
    GenJWT --> SetCookie[Set HTTP-Only, Secure, SameSite=Lax Cookie]
    SetCookie --> ReturnPayload[Kirim Response 200 OK + User State ke UI]
    ReturnPayload --> EndSuccess([User Berhasil Masuk & Siap Bertanding])
```

#### Flowchart 2: Verifikasi Flag, Rate Limiter Anti-Bruteforce & Transaksi Solve Atomik
```mermaid
flowchart TD
    A([Peserta Submit Flag pada Challenge X]) --> B{User Terautentikasi?}
    
    B -- Tidak --> B_Err[Return 401 Unauthorized]
    B -- Ya --> C{Cek Waktu Event: EventConfig}
    
    C -- Belum Mulai / Sudah Berakhir --> C_Err[Return 403 Event Not Active]
    C -- Event LIVE --> D{Apakah User Sudah Solve Soal Ini?<br>SELECT FROM solves}
    
    D -- Sudah Solve --> D_Err[Return 400 Already Solved]
    D -- Belum Solve --> E{Cek Rate Limiter TokenBucket<br>IP + User + Challenge}
    
    E -- Sedang Cooldown --> E_Err[Return 429 Too Many Requests<br>Sertakan Sisa Cooldown Detik]
    E -- Lolos Cooldown --> F[Format Normalisasi Flag: Trim Whitespace]
    
    F --> G[Ambil Flag Hash dari Challenge Database]
    G --> H{Cocokkan Flag Hash<br>Constant-Time String Compare}
    
    H -- SALAH --> I[Simpan Log: INSERT INTO submissions is_correct=false]
    I --> J[Pasang Cooldown 5 Detik di Rate Limiter]
    J --> K[Return 400 Incorrect Flag<br>Trigger Animasi Gagal di UI]
    
    H -- BENAR --> L[Mulai Database Transaction ATOMIK]
    L --> M[Query Total Penalti: SUM cost FROM hint_unlocks WHERE user_id AND challenge_id]
    M --> N[Hitung Net Points: MAX 0, base_points - total_penalty]
    N --> O[(INSERT INTO solves: user_id, challenge_id, base_points, penalty, points_awarded)]
    O --> P[(INSERT INTO submissions: is_correct=true)]
    P --> Q[Commit Database Transaction]
    Q --> R[Clear Cooldown Rate Limiter]
    R --> S[Return 200 Flag Correct! + Awarded Points + Confetti Event]
    S --> End([Selesai])
```

#### Flowchart 3: Pembukaan Hint & Kalkulasi Penalti Skor
```mermaid
flowchart TD
    StartHint([User Klik 'Buka Hint' pada Challenge]) --> CheckSession{User Login?}
    CheckSession -- Tidak --> ErrAuth[Minta User Login Dulu]
    
    CheckSession -- Ya --> CheckUnlocked{Sudah Pernah Di-unlock?<br>SELECT FROM hint_unlocks}
    
    CheckUnlocked -- Sudah --> ReturnContent[Kembalikan Isi Hint Langsung Tanpa Potong Poin Lagi]
    
    CheckUnlocked -- Belum --> ShowConfirmModal[Tampilkan Dialog Konfirmasi:<br>Peringatan Pengurangan X Poin pada Soal Ini]
    
    ShowConfirmModal --> UserChoice{User Setuju?}
    UserChoice -- Batal --> Cancel([Batal Buka Hint])
    
    UserChoice -- Setuju --> StartTx[Mulai DB Transaction]
    StartTx --> FetchCost[Ambil Nilai Cost dari Tabel hints]
    FetchCost --> InsertUnlock[(INSERT INTO hint_unlocks: user_id, hint_id, penalty_applied=cost)]
    InsertUnlock --> CommitTx[Commit Transaction]
    CommitTx --> ReturnNewHint[Kirim Isi Hint ke Client + Tampilkan Badge Penalti Aktif]
    ReturnNewHint --> EndHint([Selesai])
```

#### Flowchart 4: Algoritma Agregasi Leaderboard & Dynamic Tie-Breaking Engine
```mermaid
flowchart TD
    StartLB([Trigger Leaderboard Load / Auto-Polling]) --> CheckFreeze{EventConfig.is_frozen = true?}
    
    CheckFreeze -- Ya & User Bukan Admin --> LoadCachedLB[Ambil Snapshot Leaderboard Sebelum Freeze]
    CheckFreeze -- Tidak / User Adalah Admin --> ExecQuery[Jalankan Agregasi Real-Time Query]
    
    ExecQuery --> AggData[Query Agregasi SQL:<br>1. SUM points_awarded AS total_score<br>2. COUNT solve_id AS total_solves<br>3. MAX created_at AS last_solve_time<br>GROUP BY users.id]
    
    AggData --> JoinMeta[LEFT JOIN companies & users metadata]
    
    JoinMeta --> SortEngine[Sorting Algorithm:<br>1. total_score DESC<br>2. last_solve_time ASC<br>3. users.created_at ASC]
    
    SortEngine --> AssignRank[Kalkulasi Nomor Peringkat 1, 2, 3, ... N]
    AssignRank --> FormatPodium[Format Top 3 Podium Cards + Regular Table Rows]
    FormatPodium --> SendJSON[Kirim JSON Payload ke Frontend Scoreboard Component]
    SendJSON --> RenderUI([Render Papan Skor di Browser])
```

---

## 7. Tech Stack & Tooling

| Lapisan / Komponen | Teknologi Terpilih | Alasan Pemilihan |
|---|---|---|
| **Framework Fullstack** | **Next.js 14+ (App Router)** | SSR/SSG terintegrasi, API routes serverless cepat, running di **Port 1400**. |
| **Bahasa Pemrograman** | **TypeScript** | Type-safety mutlak dari skema database hingga komponen UI. |
| **Styling & Theme** | **Tailwind CSS + Tailwind Animate** | Pembangunan UI kustom bertema *Minimalist Clean Dark*. |
| **Database & ORM** | **SQLite + Prisma ORM** | Sangat ringan, file-based, zero external server dependency, migrasi skema mudah. |
| **Iconography & UI Assets** | **Lucide React + Canvas Confetti** | Ikon clean, modern, ringan, serta animasi selebrasi saat solve flag. |
| **Rate Limiter** | **In-Memory Token Bucket / LRU Cache** | Pencegahan brute-force flag dengan latensi mendekati 0ms. |
| **Markdown Parser** | **React Markdown + Remark GFM** | Rendering deskripsi challenge yang kaya format. |
| **Security & Auth** | **Jose / Crypto Web APIs** | Penandatanganan token JWT dan perbandingan hash constant-time. |

---

## 8. Acceptance Criteria (Definisi Selesai)

1. **User Auth:** User baru dapat mengetik username di topbar, langsung terautentikasi dan tersimpan di database tanpa perlu verifikasi password.
2. **Admin Auth:** Admin memasukkan secret key yang benar pada halaman `/admin` dan mendapatkan akses penuh ke manajemen challenge dan kontrol event.
3. **Challenge Display:** Peserta dapat melihat daftar challenge yang dikelompokkan berdasarkan kategori, dengan indikator poin dan status solve.
4. **Flag Verification:**
   - Submit flag yang benar -> Poin bertambah di Scoreboard, status challenge berubah menjadi *Solved*, tercatat di log submisi.
   - Submit flag yang salah -> Peserta terkena *cooldown* 3-5 detik sebelum bisa mencoba lagi pada soal yang sama.
5. **Hint Penalty:** Membuka hint memotong skor challenge secara akurat pada saat peserta berhasil solve.
6. **Scoreboard Ranking:** Leaderboard mengurutkan skor secara akurat dengan *tie-breaking* berdasarkan waktu submisi tercepat.
7. **Event Timer Guard:** Saat waktu event belum mulai atau telah berakhir, sistem otomatis memblokir form submission flag.
8. **Skeleton Loading:** Seluruh komponen asinkron (Challenges Grid, Scoreboard, Modal Detail, Admin Feed) menampilkan Skeleton Loading `animate-pulse` zinc yang presisi sebelum data dirender ke layar.
