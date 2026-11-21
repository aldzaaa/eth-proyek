# Konten komunitas ETH-0

## Halaman

| URL | Isi |
| --- | --- |
| `/` | Pengenalan komunitas dan jalur menuju belajar, kegiatan, serta arena |
| `/tim` | Profil pengurus dengan foto potret, peran, divisi, dan periode |
| `/galeri` | Dokumentasi kegiatan dengan judul, keterangan, dan teks alternatif |
| `/arena` | Beranda CTF; soal, papan peringkat, dan admin tetap di URL lama |

## Menambahkan foto

1. Pastikan orang dalam foto menyetujui publikasi nama dan gambar.
2. Simpan foto anggota di `public/images/members/` dan dokumentasi di `public/images/gallery/`. Gunakan nama berkas yang jelas dan tanpa data sensitif.
3. Tambahkan satu entri untuk setiap foto pada `members` atau `galleryPhotos` di `src/content/community.ts`. Isi `alt` dengan deskripsi yang membantu pembaca memahami foto; jangan mengulang nama berkas.
4. Periksa potongan foto pada layar sempit dan lebar. Foto anggota memakai rasio tampilan 4:5, galeri 3:2. Berkas asli tidak dipotong oleh proses penyimpanan.
5. Jika publikasi dicabut, hapus entri serta berkas foto dalam perubahan yang sama.

Tidak ada nama, foto, jumlah anggota, atau kegiatan contoh yang diterbitkan sebagai data nyata.

## Soal CTF

Admin login melalui `/arena`, lalu menggunakan tab Challenges serta Categories di `/admin`. Soal baru berstatus private/draf. Setelah judul, kategori, poin, flag, deskripsi, hint, dan tautan diperiksa, admin mengubah statusnya menjadi publik. Lampiran soal saat ini berupa URL HTTP/HTTPS; panel admin belum menerima unggahan berkas soal. Soal dengan riwayat solve, submisi, atau hint yang dibuka tidak boleh dihapus; sembunyikan soal untuk menjaga riwayat peserta.

## Deploy

Target hosting adalah Vercel. Arena memerlukan MySQL eksternal beserta `DATABASE_URL`, `SESSION_SECRET`, dan rahasia admin sesuai `.env.example`. Jalankan migrasi Prisma secara terencana. Jangan menjalankan `prisma/seed.ts` atau `prisma/clean-db.ts` pada database yang sudah berisi peserta/event karena keduanya menghapus data.
