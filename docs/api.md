# ETH-0 API Reference & Real-Time Event Contract

> *"RESTful API Routes with Cryptographic Protection & Server-Sent Events (SSE) Live Feed."*

Dokumen ini berisi spesifikasi seluruh rute API dan kontrak streaming event *real-time* pada platform **ETH-0 Flag Hunt**.

---

## 1. Rute Publik & Peserta

### A. Autentikasi (`/api/auth/*`)

#### `POST /api/auth/login`
- **Tujuan:** Autentikasi peserta (username-only) atau admin (username + password).
- **Body Request:**
  ```json
  {
    "username": "hacker_01",
    "password": "secret_admin_password" // Opsional untuk user reguler
  }
  ```
- **Response Sukses (200 OK):**
  ```json
  {
    "success": true,
    "user": {
      "id": "cuid...",
      "username": "hacker_01",
      "isAdmin": false,
      "points": 1250,
      "solvesCount": 5
    }
  }
  ```
- **Response Require Password (200 OK - Admin Check):**
  ```json
  {
    "requirePassword": true,
    "isAdmin": true,
    "message": "Security key / password required for this account."
  }
  ```

#### `GET /api/auth/me`
- **Tujuan:** Mengambil profil user yang sedang aktif berdasarkan HTTP-only cookie.
- **Response (200 OK):** `{ "user": { "id": "...", "username": "...", "isAdmin": false, ... } }`

#### `POST /api/auth/logout`
- **Tujuan:** Menghapus cookie sesi `eth0_session`.

---

### B. Tantangan & Submisi (`/api/challenges` & `/api/submissions`)

#### `GET /api/challenges`
- **Tujuan:** Mengambil daftar seluruh soal publik (atau semua soal termasuk private jika user adalah Admin).
- **Karakteristik Keamanan:** Field `flag` tidak dikirim oleh endpoint ini, termasuk untuk admin. Admin melihat flag melalui `/api/admin/challenges`.
- **Response (200 OK):**
  ```json
  {
    "challenges": [
      {
        "id": "chal_01",
        "title": "SQL Injection 101",
        "category": "web",
        "categoryName": "Web Exploitation",
        "points": 100,
        "pointsAwarded": 80,
        "difficulty": "Easy",
        "solvers": 12,
        "solved": true,
        "solvedBy": "teammate_user",
        "firstBloodUser": "fast_hacker",
        "hints": [
          { "id": "h_1", "cost": 20, "isUnlocked": true, "content": "Check input filter..." }
        ],
        "attachments": []
      }
    ],
    "categories": [{ "id": "web", "name": "Web Exploitation" }]
  }
  ```

#### `POST /api/submissions`
- **Tujuan:** Mengirimkan percobaan jawaban flag tantangan.
- **Body Request:**
  ```json
  {
    "challengeId": "chal_01",
    "flag": "ETH0{s3cur3_fl4g}"
  }
  ```
- **Response Flag Benar (200 OK):**
  ```json
  {
    "correct": true,
    "pointsAwarded": 80,
    "isFirstBlood": true,
    "message": "🩸 FIRST BLOOD! Correct flag! +80 PTS awarded."
  }
  ```
- **Response Flag Salah (200 OK):**
  ```json
  {
    "correct": false,
    "message": "Incorrect flag.",
    "cooldownSec": 5
  }
  ```
- **Response Cooldown Aktif (429 Too Many Requests):**
  ```json
  {
    "error": "Cooldown active. Please wait.",
    "remainingSec": 4
  }
  ```

---

### C. Petunjuk / Hints (`/api/hints/unlock`)

#### `POST /api/hints/unlock`
- **Tujuan:** Membuka isi teks petunjuk dengan mengunci penalti pemotongan poin pada soal terkait.
- **Body Request:** `{ "hintId": "hint_cuid..." }`
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "hint": {
      "id": "hint_cuid...",
      "content": "Coba periksa header Authorization JWT...",
      "cost": 25
    }
  }
  ```

---

### D. Papan Skor & Status Event (`/api/leaderboard` & `/api/event`)

#### `GET /api/leaderboard`
- **Tujuan:** Mengambil peringkat real-time untuk peserta individu dan tim/grup.
- **Response (200 OK):**
  ```json
  {
    "leaderboard": [
      {
        "rank": 1,
        "id": "u1",
        "username": "byte_master",
        "solves": 18,
        "totalPoints": 3850,
        "groupName": "SMK Sebelah",
        "lastSolve": "2m ago"
      }
    ],
    "groupLeaderboard": [
      {
        "rank": 1,
        "id": "g1",
        "name": "SMK Sebelah",
        "code": "SMK-01",
        "membersCount": 3,
        "totalSolves": 35,
        "totalPoints": 7200,
        "lastSolve": "2m ago"
      }
    ],
    "totalChallenges": 20,
    "isFrozen": false
  }
  ```

#### `GET /api/event`
- **Tujuan:** Mengambil konfigurasi global kompetisi (status play/pause, format flagPrefix, timer start/end, dan metrik statistik live).

---

## 2. Rute Streaming Real-Time (Server-Sent Events)

#### `GET /api/events/solves`
- **Tujuan:** Streaming satu arah (*Server-Sent Events*) yang menyiarkan setiap keberhasilan solve dari seluruh peserta.
- **Headers:** `Content-Type: text/event-stream`, `Cache-Control: no-cache`, `Connection: keep-alive`.
- **Payload Data SSE:**
  ```json
  {
    "id": "u1-chal1-1710000000000",
    "username": "byte_master",
    "groupName": "SMK Sebelah",
    "challengeTitle": "Cookie Monster",
    "category": "web",
    "pointsAwarded": 100,
    "isFirstBlood": true,
    "solvedAt": "2026-09-16T14:30:00.000Z"
  }
  ```

---

## 3. Rute Manajemen Admin (`/api/admin/*`)

*Semua rute di bawah wajib memiliki sesi Administrator aktif (`isAdmin === true`).*

| Endpoint | Method | Fungsi & Payload |
|---|---|---|
| `/api/admin/challenges` | `GET` | Mengambil seluruh soal lengkap dengan field `flag`. |
| `/api/admin/challenges` | `POST / PUT` | Membuat atau memperbarui soal, flag, hints, dan attachments. |
| `/api/admin/challenges` | `PATCH` | Mengubah status privat/publik tanpa mengubah isi soal. |
| `/api/admin/challenges?id={id}` | `DELETE` | Menghapus soal hanya jika belum ada solve, submisi, atau hint yang dibuka. |
| `/api/admin/categories` | `GET / POST / PUT` | Manajemen kategori soal. |
| `/api/admin/categories?id={id}` | `DELETE` | Menghapus kategori (diblokir jika masih ada soal yang memakainya). |
| `/api/admin/users` | `GET / POST / PUT` | Manajemen peserta, ubah password admin, ganti poin individu, toggle ban, reset progress. |
| `/api/admin/users?id={id}` | `DELETE` | Menghapus akun peserta. |
| `/api/admin/groups` | `GET / POST / PUT` | Manajemen tim: Batch generator, transfer anggota, atur poin grup (`AUTO` / `CUSTOM`). |
| `/api/admin/groups?id={id}` | `DELETE` | Menghapus tim (anggota otomatis dilepas menjadi peserta individu). |
| `/api/admin/settings` | `GET / PUT` | Mengubah judul event, flagPrefix, durasi cooldown, waktu start/end, toggle pause, dan freeze leaderboard. |
| `/api/admin/logs` | `GET` | Mengambil log riwayat submisi terbaru beserta total hitungan submisi database. |
