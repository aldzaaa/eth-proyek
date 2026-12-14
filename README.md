# ETH-0 Full Proyek

Website komunitas ETH-0 dan arena Capture The Flag (CTF) dalam satu aplikasi. Halaman komunitas memperkenalkan tim, kegiatan, galeri, dan ruang belajar. Arena menyediakan soal, pengiriman flag, papan peringkat, serta panel admin untuk mengelola event.

## Status proyek

- Halaman komunitas dan arena sudah menyatu. Beranda ada di `/`; arena ada di `/arena`.
- Admin dapat membuat dan mengedit soal, mengatur kategori dan event, lalu menerbitkan soal yang awalnya berstatus privat.
- Redaksi di `/admin/community` mengelola pengurus, foto, kegiatan, artikel, penerimaan anggota, dan prestasi. Lihat [panduan redaksi](docs/community.md).
- Arena membutuhkan MySQL. Tanpa database, halaman komunitas tetap tampil, tetapi data event, login, soal, dan skor tidak tersedia.

## Teknologi

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Prisma 6, MySQL, dan JWT melalui `jose`.

## Migrasi MySQL

Prisma menggunakan `prisma/mysql-migrations`. Riwayat di `prisma/migrations` adalah arsip SQLite. Langkah instalasi di bawah untuk database baru. Jika MySQL sudah berisi tabel lama, cadangkan dan bandingkan skema dengan migrasi dasar sebelum menandainya sebagai diterapkan. Jangan menjalankan migrasi dasar pada tabel lama atau mengosongkan database.

## Jalankan di komputer lokal

Siapkan Node.js 20.9 atau lebih baru, npm, dan server MySQL yang dapat diakses.

1. Instal paket:

   ```bash
   npm ci
   ```

2. Salin `.env.example` menjadi `.env` dan isi nilai yang sesuai. Di PowerShell gunakan `Copy-Item .env.example .env`; di Bash gunakan `cp .env.example .env`.

3. Terapkan migrasi ke database development dan buat Prisma Client:

   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

4. **Hanya untuk database development yang boleh dikosongkan**, jalankan seed untuk membuat kategori, konfigurasi event, dan akun awal:

   ```bash
   npx tsx prisma/seed.ts
   ```

   Seed menghapus data peserta, soal, dan riwayat yang sudah ada. Jangan jalankan pada database yang ingin dipertahankan.

5. Mulai server, lalu buka [http://localhost:1400](http://localhost:1400):

   ```bash
   npm run dev
   ```

## Variabel environment

| Nama | Kegunaan |
| --- | --- |
| `DATABASE_URL` | URL MySQL untuk Prisma, misalnya `mysql://user:password@host:3306/eth0`. |
| `SESSION_SECRET` | Kunci rahasia untuk menandatangani cookie sesi; wajib saat build dan runtime. |
| `ADMIN_INITIAL_PASSWORD` | Password akun `admin` yang dibuat oleh seed atau script pemulihan. |
| `ADMIN_SECRET` | Kunci login awal untuk admin lama yang belum mempunyai hash password. |
| `COOKIE_SECURE` | Opsional; `true` memaksa cookie Secure di luar production. |

Jangan commit `.env` atau nilai rahasia ke Git. Contoh nama variabel tersedia di [.env.example](.env.example).

## Halaman dan akses

| URL | Fungsi |
| --- | --- |
| `/` | Beranda komunitas. |
| `/tentang`, `/tim`, `/kegiatan`, `/galeri`, `/belajar`, `/ctf`, `/privasi` | Informasi komunitas. |
| `/arena` | Beranda CTF dan pintu masuk peserta/admin. |
| `/challenges` | Daftar soal untuk peserta yang sudah masuk. |
| `/scoreboard` | Papan peringkat. |
| `/admin` | Panel admin untuk soal, kategori, grup, peserta, log, dan pengaturan event. |

Peserta masuk dengan nama pengguna. Admin masuk dengan nama pengguna dan password melalui tombol login di `/arena`. Soal baru tersimpan sebagai **privat**; admin menerbitkannya setelah memeriksa flag, poin, petunjuk, dan tautan lampiran. Soal yang sudah memiliki aktivitas peserta disembunyikan, bukan dihapus, agar riwayat tetap utuh.

Data publik dibaca dari tabel CommunityPost. Gunakan [panduan redaksi](docs/community.md) untuk mengatur konten dan peran.

## Deploy ke Vercel

1. Hubungkan repository ini sebagai proyek Next.js di Vercel.
2. Sediakan MySQL eksternal yang bisa diakses oleh deployment.
3. Atur `DATABASE_URL` dan `SESSION_SECRET` pada environment Vercel yang digunakan. Isi `ADMIN_INITIAL_PASSWORD` jika akan menjalankan seed atau pemulihan admin; `ADMIN_SECRET` hanya diperlukan untuk alur admin lama tanpa hash.
4. Terapkan migrasi secara terencana dengan `npx prisma migrate deploy` memakai `DATABASE_URL` yang benar. Jalankan seed hanya jika database baru dan data boleh dihapus.
5. Deploy. `npm run build` menjalankan `prisma generate` sebelum `next build`, termasuk pada clone bersih.

Build yang berhasil belum menjamin koneksi database atau login. Periksa `/api/event` dan alur login setelah deployment dengan database yang sudah disiapkan.

## Pemeriksaan

```bash
npm test
npm run lint
npm run build
```

Tes mencakup validasi soal, konten komunitas dan peran redaksi. Pengujian alur database dan admin memerlukan MySQL dengan data uji.

## Struktur dan dokumen

```text
src/app/(community)/   halaman dan navigasi komunitas
src/app/arena/         beranda CTF
src/app/admin/         panel admin
src/app/api/           endpoint aplikasi
src/content/           data foto tim dan galeri
src/components/        komponen antarmuka
src/lib/               autentikasi, database, dan logika bersama
prisma/                skema, migrasi, dan script database
public/images/         tempat foto publik
docs/                  spesifikasi dan panduan proyek
tests/                 tes otomatis
```

[Panduan konten](docs/community.md) menjelaskan penambahan foto dan soal. Dokumen teknis lain ada di `docs/`: [API](docs/api.md), [database](docs/database.md), [keamanan](docs/security.md), dan [desain](docs/design.md).

Script `prisma/seed.ts` dan `prisma/clean-db.ts` **menghapus data**. `prisma/restore-admin.ts` ditujukan untuk pemulihan akun admin; baca isinya sebelum menjalankannya pada database aktif.
