# Redaksi ETH-0

Masuk dari `/arena` lalu buka `/admin/community`. Administrator dapat membuat akun khusus redaksi. Pengurus menangani profil, anggota, kepengurusan, divisi, rekrutmen, kegiatan, prestasi dan pengumuman. Creative mengelola foto, tautan video dan merchandise. Editor mengelola artikel. Administrator penuh juga mengelola arena. Nonaktifkan akun yang tidak lagi bertugas dari daftar pengguna.

## Alur publikasi

1. Pilih jenis, judul, label dan isi. Masukkan tautan HTTPS bila perlu. Gunakan judul yang juga menjelaskan foto. Format PNG, JPEG atau WebP hingga 1,4 MB.
2. Gunakan label pengurus berupa `2026-2027 | Creative | Koordinator`. Untuk kegiatan gunakan `2026-12-15 | Lokasi`. Rekap tahunan mengambil empat angka pertama label. Bedakan tahun dokumentasi dengan tanggal pelaksanaan.
3. Tinjau izin publikasi dan isi. Simpan sebagai draf atau terbitkan. Perubahan pada konten terbit langsung menggantikan versi lama. Arsipkan untuk menarik seluruh entri termasuk fotonya dari akses publik. Untuk menghapus foto dari entri, pilih Lepas foto lalu simpan.
4. Pendaftaran aktif memerlukan tautan formulir. Penerimaan segera dan Penerimaan ditutup menggantikan status lama. Tanpa status, halaman mengarahkan pembaca ke Instagram.
5. Kartu anggota publik dibuat dari entri Anggota. Nomor tampilan memakai ID entri. Hanya masukkan data publik yang disetujui. Profil peserta arena bersifat terpisah dan memerlukan login.

## Sumber dan lingkungan

Sejarah dan nama kegiatan mengacu pada PPT Pengenalan Komunitas 2025. Periode, kelompok pengurus dan kanal sosial mengacu pada [Instagram ETH-0](https://www.instagram.com/ethernet.0/). Materi belajar adalah naskah editorial. Visi, misi dan filosofi logo dapat diterbitkan sebagai Profil setelah dikonfirmasi.

Pratinjau menggunakan MariaDB lokal terpisah. Foto dari PPT hanya untuk peninjauan lokal. Jangan menyalin database pratinjau ke produksi. Siapkan database produksi terpisah dan terbitkan aset yang disetujui.

## Soal CTF

Admin login melalui `/arena`, lalu menggunakan tab Challenges serta Categories di `/admin`. Soal baru berstatus private/draf. Setelah judul, kategori, poin, flag, deskripsi, hint, dan tautan diperiksa, admin mengubah statusnya menjadi publik. Lampiran soal saat ini berupa URL HTTP/HTTPS; panel admin belum menerima unggahan berkas soal. Soal dengan riwayat solve, submisi, atau hint yang dibuka tidak boleh dihapus; sembunyikan soal untuk menjaga riwayat peserta.

## Buku tahunan pengurus

- Untuk foto individu, pilih Konten baru, jenis Pengurus, lalu pilih nama. Formulir mengisi periode, divisi dan jabatan. Tautan Instagram bersifat opsional. Jika tidak ada foto yang diterbitkan, kartu menampilkan inisial.
- Untuk mengganti foto utama atau memasang foto kelompok, pilih Konten baru, jenis Divisi, lalu pilih Sampul tim, BPH, Network Layer, Creative atau DNS. Pertahankan label yang diisi otomatis. Foto kelompok tampil di atas daftar divisi. Tanpa foto, halaman memakai ilustrasi geometris.
- Foto utama menggunakan potret berjudul “Satu tim, satu bingkai” jika belum ada sampul khusus yang diterbitkan. Potret galeri tidak otomatis dipasangkan ke nama pengurus.
