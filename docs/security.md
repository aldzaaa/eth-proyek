# ETH-0 Security & Anti-Cheat Blueprint

> *"Zero Flag Leakage. Cryptographic Session Isolation. Timing-Safe Matching & Rate-Limited Submissions."*

Dokumen ini menjelaskan arsitektur keamanan, mitigasi serangan siber, dan mekanisme *anti-cheat* yang diimplementasikan pada platform **ETH-0 Flag Hunt**.

---

## 1. Prinsip Keamanan Utama (Security Axioms)

### A. Hukum Zero Flag Leakage
1. Endpoint publik `/api/challenges` **TIDAK AKAN PERNAH** menyertakan string flag asli (`flag`) maupun hash flag ke sisi browser peserta reguler.
2. Flag hanya dikirimkan dalam payload API jika sesi pemanggil terbukti sah sebagai Administrator (`isAdmin === true`).
3. Seluruh evaluasi kecocokan flag dilakukan secara tertutup di sisi server (*server-side evaluation*) pada endpoint `POST /api/submissions`.

### B. Constant-Time Flag Matching (Anti-Timing Attack)
Untuk mencegah penyerang menebak karakter flag melalui analisis mikro-latensi respon server (*side-channel timing attacks*):
- Server mengonversi kedua string (kunci flag di database dan flag kiriman peserta) ke dalam hash SHA-256 berukuran 32-byte tetap.
- Perbandingan dilakukan menggunakan `crypto.timingSafeEqual`:
  ```ts
  export function safeCompare(a: string, b: string): boolean {
    try {
      const hashA = createHash("sha256").update(String(a)).digest();
      const hashB = createHash("sha256").update(String(b)).digest();
      return timingSafeEqual(hashA, hashB);
    } catch {
      return false;
    }
  }
  ```

---

## 2. Arsitektur Autentikasi & Manajemen Sesi

### A. Stateless JWT via Secure HTTP-Only Cookie
- Sesi peserta dan admin disimpan menggunakan token JWT bertanda tangan kriptografis (`HS256`) yang dienkripsi menggunakan `SESSION_SECRET` server.
- Karakteristik Cookie:
  - `httpOnly: true`: Mencegah token dicuri via serangan Cross-Site Scripting (XSS).
  - `secure: true`: Hanya dikirim melalui protokol HTTPS terenkripsi.
  - `sameSite: "strict"` (untuk Admin) dan `sameSite: "lax"` (untuk Peserta).
  - `path: "/"` dengan masa berlaku 7 hari.

### B. Origin & Referer Guard (Anti-CSRF)
Fungsi `isValidOrigin(req)` diterapkan pada seluruh rute API yang melakukan mutasi data (`POST`, `PUT`, `DELETE`):
- Memeriksa apakah header `origin` atau `referer` berasal dari domain host yang sah (`localhost`, `127.0.0.1`, atau host domain produksi).
- Memblokir *cross-origin forged requests* yang berasal dari situs luar tanpa izin.

---

## 3. Mekanisme Anti-Brute-Force & Rate Limiting

1. **Submission Cooldown Rate Limiter:**
   - Setiap kali peserta memasukkan flag yang salah, server mencatat riwayat failed submission di database.
   - Percobaan berikutnya sebelum durasi cooldown selesai (default: 5 detik) akan langsung ditolak dengan status `429 Too Many Requests` dan header `remainingSec`.
2. **Audit Logging & Forensic Traceability:**
   - Setiap percobaan submisi (baik benar maupun salah) tercatat lengkap di tabel `submissions` dengan informasi: `userId`, `challengeId`, `submittedFlag` mentah, dan `createdAt`.
   - Panitia dapat memeriksa string flag yang diketik peserta di tab audit log untuk mendeteksi indikasi automated brute-forcing / script fuzzing.

---

## 4. Triple-Layer Ban Enforcement

User yang berstatus `BANNED` dicekal di 3 lapisan gerbang independen:

```
┌────────────────────────────────────────────────────────┐
│                   TRIPLE-LAYER BAN                     │
├───────────────────┬───────────────────┬────────────────┤
│    LAYER 1        │     LAYER 2       │    LAYER 3     │
│  (Login Gate)     │ (Session Resolver)│(Submit Guard)  │
├───────────────────┼───────────────────┼────────────────┤
│ POST /auth/login  │ GET /auth/me      │ POST /submits  │
│ Tolak kredensial  │ Hapus sesi &      │ Tolak flag &   │
│ & return 403      │ unauthenticate    │ return 403     │
└───────────────────┴───────────────────┴────────────────┘
```

Jika seorang peserta di-ban saat kompetisi berlangsung:
- Skor user langsung **dinonaktifkan** dari kalkulasi total poin tim (Poin tim hanya menghitung anggota berstatus `ACTIVE`).
- Token sesi user langsung ditolak di request berikutnya.
- Seluruh upaya submit flag ditolak secara instan.
