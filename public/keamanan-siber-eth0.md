# ETH-0 | Keamanan siber dari nol

Panduan belajar mandiri untuk mahasiswa. Semua kasus merupakan simulasi menggunakan data rekaan. Gunakan lembar kerja ETH-0 untuk proyek akhir. Contoh jawaban dan kunci kuis tersedia setelah bab terakhir.

## Daftar isi

1. Apa yang perlu dilindungi?

2. Menilai risiko sebelum acara

3. Mengumpulkan data seperlunya

4. Membedakan identitas dan izin akses

5. Menjaga akun panitia

6. Memeriksa pesan yang mendesak

7. Menjaga perangkat dan salinan data

8. Studi kasus - Akun mengirim pesan asing

9. Memetakan perjalanan data

10. Keamanan web dan batas HTTPS

11. Enkripsi saat data bergerak dan tersimpan

12. Hash, versi, dan keaslian dokumen

13. Berbagi berkas di penyimpanan awan

14. Ponsel, izin aplikasi, dan perangkat hilang

15. Menilai layanan pihak ketiga

16. Mengenali gangguan perangkat

17. Membaca kronologi dan kualitas bukti

18. Menghitung target pemulihan layanan

19. Menyatukan catatan setelah gangguan

20. Proyek akhir · Hari seminar tanpa portal

## Bagian 1 — Fondasi dan risiko

### Bab 1 — Apa yang perlu dilindungi?

**Tujuan belajar**  Menentukan apa yang harus tetap rahasia, akurat, dan tersedia untuk setiap aset.

Keamanan siber punya tiga tujuan dasar. Kerahasiaan (confidentiality) berarti hanya orang yang berhak yang dapat melihat data. Integritas (integrity) berarti data tetap akurat dan perubahan dilakukan dengan izin. Ketersediaan (availability) berarti data dan layanan bisa dipakai saat dibutuhkan. Ketiganya sering disebut CIA triad.

#### Mulai dari orang yang memakai data

Bayangkan kamu datang pukul tujuh pagi untuk membuka meja registrasi. Di laptop ada tiga berkas, yaitu poster seminar, daftar hadir, dan surat persetujuan pembicara. Ketiganya berupa dokumen, tetapi akibat kehilangan masing-masing berbeda. Poster boleh tersebar luas. Daftar hadir memuat data pribadi. Surat persetujuan perlu dijaga agar orang bisa memastikan versi mana yang sudah disepakati.

Saat menentukan prioritas, tanyakan siapa yang membutuhkan berkas itu, kapan mereka memerlukannya, dan keputusan apa yang akan mereka ambil. Jawaban untuk satu aset bisa berubah sepanjang hari. Jadwal yang belum disepakati sebaiknya hanya dibaca panitia. Setelah disahkan, jadwal perlu mudah ditemukan oleh seluruh peserta.

#### Ketika dua tujuan saling bertabrakan

Petugas mengusulkan menempel seluruh daftar peserta di pintu agar antrean cepat bergerak. Usul itu membantu ketersediaan informasi, tetapi membuka nama dan informasi kontak kepada pengunjung lain. Coba cari cara yang tetap mempercepat antrean sambil membatasi data yang terlihat. Misalnya, pisahkan antrean berdasarkan rentang nomor registrasi dan biarkan petugas memeriksa satu peserta setiap kali.

Gunakan rumus kalimat sederhana saat menjelaskan keputusanmu. Sebutkan siapa yang membutuhkan informasi, bagian data yang cukup untuk tugas itu, dan dampak jika informasi keliru. Jika jawabanmu hanya berbunyi “semua data harus aman”, kamu belum punya patokan untuk menilai apakah tindakanmu berhasil.

#### Di meja panitia

Kamu mengurus seminar kampus. Nomor HP peserta tersebar di grup umum, daftar hadir berubah tanpa persetujuan, lalu formulir tidak bisa dibuka saat registrasi. Ketiga kejadian ini masing-masing mengganggu kerahasiaan, integritas, dan ketersediaan.

#### Latihan mandiri

Gambar tiga kolom dengan judul Rahasia, Akurat, dan Tersedia. Isi setiap kolom dengan satu hal yang ingin kamu jaga pada daftar peserta fiktif.

#### Kuis

Nama pada sertifikat berubah tanpa izin, tetapi file tetap bisa dibuka. Tujuan mana yang paling langsung terganggu?

- A. Ketersediaan
- B. Integritas
- C. Kerahasiaan

[Bacaan lanjutan · NIST · Cybersecurity Framework](https://www.nist.gov/cyberframework)

### Bab 2 — Menilai risiko sebelum acara

**Tujuan belajar**  Menyusun catatan risiko yang memuat penyebab, akibat, tindakan, dan penanggung jawab.

Aset adalah sesuatu yang bernilai, misalnya daftar peserta. Ancaman adalah kejadian yang bisa merugikan aset. Kelemahan adalah kondisi yang membuat kejadian itu lebih mungkin terjadi. Untuk menentukan prioritas, pertimbangkan kemungkinan kejadian dan besarnya dampak.

#### Pisahkan kejadian dari akibatnya

Kalimat “seminar berisiko” terlalu luas untuk membantu tim. Bandingkan dengan kalimat ini. Karena daftar hadir hanya tersimpan di laptop koordinator, kerusakan laptop dapat menghentikan registrasi hingga salinan ditemukan. Kini tim tahu apa yang perlu dijaga dan di mana harus bertindak.

Perkirakan kemungkinan berdasarkan informasi yang kamu punya. Apakah laptop sering mati sendiri? Apakah ada perangkat pengganti? Jika belum tahu, catat ketidakpastian tersebut. Beri label rendah, sedang, atau tinggi beserta alasan. Label yang sama bisa berarti hal berbeda bagi dua orang sehingga alasan tertulis lebih berguna saat rapat.

#### Memilih tindakan yang masuk akal

Ada beberapa pilihan. Hentikan kegiatan yang tidak diperlukan, kurangi peluang atau dampak masalah, bagi tanggung jawab melalui kesepakatan, atau terima sisa risiko secara sadar. Jika pencetakan kartu membutuhkan data tambahan tanpa manfaat yang jelas, menghapus tahap pencetakan mungkin lebih sederhana daripada menjaga satu salinan lagi.

Setelah tindakan dipilih, nilai kembali apa yang masih bisa gagal. Cadangan di drive bersama membantu ketika laptop rusak, tetapi petugas tetap membutuhkan koneksi dan izin untuk membukanya. Risiko yang tersisa sesudah tindakan disebut risiko residual. Beri satu orang tanggung jawab untuk memeriksanya menjelang acara.

#### Di meja panitia

Panitia menyimpan daftar hadir hanya di satu laptop. Laptop rusak adalah ancaman. Tidak ada salinan adalah kelemahan. Akibatnya, petugas mungkin tidak bisa memeriksa peserta saat pintu dibuka.

#### Latihan mandiri

Bandingkan dua kejadian, yaitu kehilangan daftar hadir dan kehilangan salinan poster yang masih tersedia di situs acara. Beri nilai rendah, sedang, atau tinggi untuk dampaknya. Jelaskan mana yang akan kamu tangani lebih dahulu.

#### Kuis

Dalam contoh laptop tadi, kondisi mana yang bisa diperbaiki panitia sebelum acara?

- A. Hanya ada satu salinan daftar hadir
- B. Tanggal seminar sudah diumumkan
- C. Peserta datang dari beberapa jurusan

[Bacaan lanjutan · NIST · Cybersecurity Framework](https://www.nist.gov/cyberframework)

### Bab 3 — Mengumpulkan data seperlunya

**Tujuan belajar**  Menilai alasan pengumpulan data dan mengikuti perjalanannya sampai tidak dibutuhkan lagi.

Mulai dengan tujuan yang jelas untuk setiap isian formulir. Kumpulkan data yang memang diperlukan, tentukan siapa yang mengelolanya dan kapan data perlu ditinjau untuk dihapus sesuai kebijakan kampus. Prinsip ini disebut minimisasi data.

#### Ikuti satu data dari awal sampai akhir

Ambil satu kolom, misalnya email. Peserta mengisinya pada formulir. Panitia memindahkan data ke lembar kerja, lalu mengirim daftar ke tim sertifikat. Seseorang mengunduh salinan untuk memperbaiki ejaan. Sekarang ada beberapa lokasi yang menyimpan informasi yang sama. Menghapus satu baris di formulir belum tentu mengubah salinan lainnya.

Di setiap perpindahan, tulis siapa yang menerima data, tujuan penggunaannya, dan kapan penerima selesai memakainya. Beri penjelasan yang mudah dipahami peserta sebelum mereka mengisi formulir. Bila ada permintaan baru, misalnya menggunakan daftar untuk promosi kegiatan lain, tinjau kembali tujuan awal dan kebijakan yang berlaku.

#### Data tanpa nama pun bisa mengungkap identitas

Laporan hanya memuat jurusan, angkatan, dan peran peserta. Kebetulan hanya ada satu mahasiswa angkatan tertentu dari jurusan tersebut yang menjadi pemateri. Orang yang mengenal acara dapat menebak identitasnya meskipun nama sudah dihapus. Pertimbangkan untuk menggabungkan kelompok kecil atau menghilangkan rincian yang tidak diperlukan.

Bedakan penggantian nama dengan kode dan penghilangan kemungkinan identifikasi. Jika panitia masih menyimpan tabel yang menghubungkan nomor registrasi dengan nama, catatan berkode masih bisa ditautkan ke seseorang. Simpan tabel penghubung secara terpisah dengan akses yang sesuai dan sepakati waktu peninjauannya.

#### Di meja panitia

Untuk mengirim sertifikat digital, panitia membutuhkan nama yang akan dicetak dan alamat email tujuan. Alamat rumah tidak membantu proses itu. Menghilangkan kolom tersebut mengurangi jumlah informasi pribadi yang perlu dijaga.

#### Latihan mandiri

Buat formulir di kertas dengan kolom nama, email, ukuran kaus, dan alamat rumah. Acara berlangsung daring tanpa merchandise. Coret kolom yang tidak diperlukan dan tulis tujuan dua kolom yang tersisa.

#### Kuis

Sponsor hanya ingin mengetahui jumlah peserta per jurusan. Apa yang paling sesuai untuk diberikan bila laporan tersebut diizinkan?

- A. Semua jawaban formulir
- B. Daftar email tanpa nama
- C. Rekap jumlah tanpa identitas individu, dengan kelompok kecil digabung bila perlu

[Bacaan lanjutan · NIST Privacy Framework](https://www.nist.gov/privacy-framework)

### Bab 4 — Membedakan identitas dan izin akses

**Tujuan belajar**  Menyusun izin berdasarkan tugas dan meninjau kembali izin setelah tugas selesai.

Autentikasi memeriksa siapa yang masuk. Otorisasi menentukan apa yang boleh dilakukan setelah masuk. Prinsip hak akses minimum berarti setiap orang hanya memperoleh izin yang diperlukan untuk tugasnya, selama tugas itu berlangsung.

#### Tiga pertanyaan untuk satu tindakan

Saat seseorang meminta akses, periksa identitas peminta, tindakan yang dibutuhkan, dan objek yang akan dipakai. Permintaan “tolong beri akses Drive” perlu diperjelas. Mungkin orang itu hanya perlu membaca satu berkas agenda hari ini. Catat alasan dan masa berlaku agar keputusan mudah ditinjau saat anggota berganti.

Pisahkan izin membaca, menambahkan, mengubah, membagikan, dan menghapus bila layanan mendukungnya. Hak mengubah data bisa berdampak lebih luas daripada yang dibutuhkan. Jika petugas hanya mencatat hadir atau belum, pertimbangkan formulir pencatatan terpisah sehingga daftar induk tidak ikut berubah.

#### Peran berubah selama acara

Seorang desainer membantu registrasi selama dua jam. Koordinator bisa memberi akses sementara untuk tugas tambahan dan mencatat kapan akses itu berakhir. Menganggap setiap relawan selalu membutuhkan seluruh folder akan membuat izin terus bertambah dari satu kegiatan ke kegiatan berikutnya.

Periksa juga bagaimana berkas diterima. Satu dokumen mungkin dibagikan langsung, menjadi bagian folder bersama, atau terbuka melalui grup. Setelah pergantian petugas, pemilik folder perlu memastikan bahwa akses yang benar-benar berlaku sesuai daftar terkini. Sertakan salinan atau ekspor yang dikelola tim dalam pembahasan.

#### Di meja panitia

Tim desain perlu membaca agenda untuk membuat poster. Petugas registrasi perlu mencatat kehadiran. Keduanya bisa masuk dengan akun masing-masing, tetapi hanya petugas registrasi yang perlu mengubah daftar hadir.

#### Latihan mandiri

Buat tabel dengan baris Desain, Registrasi, dan Koordinator. Untuk kolom Agenda dan Daftar hadir, pilih izin tidak ada, baca, atau edit. Catat izin mana yang perlu dicabut setelah acara.

#### Kuis

Tim desain hanya perlu melihat jadwal. Izin apa yang cocok?

- A. Edit semua folder
- B. Baca agenda saja
- C. Baca data kontak peserta

[Bacaan lanjutan · NIST · Cybersecurity Framework](https://www.nist.gov/cyberframework)

## Bagian 2 — Perlindungan akun

### Bab 5 — Menjaga akun panitia

**Tujuan belajar**  Memahami peran kata sandi, faktor kedua, serta jalur pemulihan ketika perangkat hilang.

Gunakan kata sandi panjang dan berbeda untuk setiap layanan. Pengelola kata sandi membantu membuat dan menyimpan kata sandi unik. Autentikasi multifaktor (MFA) meminta bukti dari kategori lain, misalnya perangkat yang kamu miliki, selain kata sandi yang kamu ketahui.

#### Kenali ketergantungan antar akun

Email kampus sering menerima pemberitahuan penting dan tautan pemulihan layanan lain. Saat menyusun prioritas, pikirkan berapa banyak kegiatan yang akan terganggu bila akses email hilang. Mulai dari akun yang menopang layanan lain, lalu lanjutkan ke penyimpanan berkas, komunikasi tim, dan aplikasi acara.

Pengelola kata sandi dapat membuat kombinasi unik untuk tiap layanan. Pilih pengelola yang sesuai kebijakan organisasi dan pahami cara memulihkan aksesnya. Jika menggunakan perangkat bersama, hindari menyimpan akun pribadi di profil browser yang dipakai bergantian.

#### Persetujuan masuk adalah keputusan

Ketika aplikasi meminta persetujuan masuk, berhenti sebentar. Apakah kamu baru memulai proses itu di perangkat yang kamu kenal? Jika tidak, tolak permintaan dan hubungi pengelola melalui kontak resmi. Jangan menyetujui berulang kali hanya agar notifikasi berhenti. Periksa pengaturan akun melalui aplikasi yang biasa kamu gunakan.

Pergantian ponsel juga perlu direncanakan. Selagi perangkat lama masih tersedia, baca panduan resmi tentang perpindahan faktor kedua dan metode cadangan. Pastikan metode pengganti berfungsi sebelum melepas perangkat lama. Simpan opsi pemulihan sesuai panduan penyedia di tempat yang hanya dapat dijangkau pemiliknya.

#### Di meja panitia

Setiap anggota memakai akun sendiri untuk mengakses folder bersama. Koordinator dapat mencabut akses satu anggota saat tugasnya selesai. Kode verifikasi dan kode pemulihan tetap dipegang pemilik akun.

#### Latihan mandiri

Pada akun pribadimu, cari menu keamanan dan lihat apakah MFA tersedia. Tulis hanya status aktif atau belum aktif di catatan pribadi. Jangan mencatat kata sandi, kode, atau alamat pemulihan di lembar latihan.

#### Kuis

Kombinasi mana yang menggunakan dua faktor berbeda?

- A. Kata sandi dan persetujuan di aplikasi autentikator pada perangkat terdaftar
- B. Kata sandi dan PIN yang dihafal
- C. Dua kata sandi berbeda

[Bacaan lanjutan · NIST - Multi-Factor Authentication](https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/multi-factor-authentication)

### Bab 6 — Memeriksa pesan yang mendesak

**Tujuan belajar**  Memeriksa permintaan mendesak lewat kanal terpisah dan menentukan respons sesuai tindakan yang sudah terjadi.

Phishing adalah upaya menipu orang agar menyerahkan informasi atau melakukan tindakan yang merugikan. Desakan waktu, permintaan kode, dan lampiran tak terduga patut diperiksa. Logo atau nama pengirim saja belum cukup untuk memastikan keaslian.

#### Baca tindakan yang diminta

Di tengah persiapan seminar, pesan yang menyebut nama kegiatan terasa meyakinkan. Alihkan perhatian dari tampilan pesan ke keputusan yang diminta. Apakah kamu diminta memindahkan pembayaran, memberikan kode, memasang aplikasi, atau membagikan data peserta? Semakin besar dampaknya, semakin penting pemeriksaan terpisah.

Bahasa yang rapi, logo yang tepat, dan nama orang yang kamu kenal tidak menjamin permintaan itu sah. Sebaliknya, salah ketik saja juga tidak membuktikan penipuan. Gunakan informasi yang bisa dikonfirmasi secara mandiri. Periksa pengumuman melalui portal yang biasa digunakan atau telepon nomor resmi yang sudah tercatat.

#### Bedakan tiga kondisi

Jika baru menerima pesan, hindari interaksi dan laporkan melalui fitur pelaporan atau pengelola kampus. Jika sudah membuka tautan, hentikan interaksi dan catat apakah ada unduhan atau informasi yang dimasukkan. Bila ada berkas yang sempat dijalankan pada perangkat organisasi, segera minta bantuan tim TI.

Jika kamu sempat menyerahkan informasi akun, ikuti prosedur pemulihan resmi dari perangkat tepercaya. Jelaskan kepada petugas jenis informasi yang mungkin terdampak tanpa mengirim rahasia itu lagi. Sampaikan fakta dengan tenang. Tim lebih mudah membantu ketika anggota merasa aman untuk melapor lebih awal.

#### Di meja panitia

Menjelang seminar, sebuah pesan mengaku dari bagian akademik dan meminta verifikasi akun dalam sepuluh menit. Kamu bisa membuka portal kampus melalui alamat yang sudah dikenal dan menghubungi petugas melalui direktori resmi.

#### Latihan mandiri

Susun satu kalimat untuk menanyakan kebenaran pemberitahuan kepada petugas melalui kanal resmi. Cukup sebutkan waktu dan isi umum pesan. Hindari menyertakan data pribadi atau kode.

#### Kuis

Di pesan itu tersedia nomor bantuan baru. Bagaimana cara memeriksanya?

- A. Hubungi nomor yang ada di pesan
- B. Minta teman membuka lampirannya
- C. Cari kontak dari situs resmi kampus yang sudah dikenal

[Bacaan lanjutan · FTC · Mengenali dan menghindari phishing](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams)

### Bab 7 — Menjaga perangkat dan salinan data

**Tujuan belajar**  Membedakan pembaruan, sinkronisasi, dan cadangan serta membuktikan hasil pemulihan.

Pembaruan perangkat lunak membawa perbaikan keamanan. Aktifkan pembaruan otomatis bila tersedia. Untuk berkas penting, sediakan cadangan yang terlindungi dan terpisah. Sinkronisasi dapat ikut menyebarkan perubahan atau penghapusan, jadi periksa juga riwayat versi dan kemampuan pemulihan.

#### Kegagalan yang berbeda perlu perlindungan berbeda

Pembaruan membantu memperbaiki masalah perangkat lunak. Kunci layar membantu membatasi penggunaan perangkat yang ditinggalkan. Salinan cadangan membantu ketika data hilang atau rusak. Jika laptop tertinggal di ruang kelas, ketiga tindakan tadi punya peran berbeda. Salinan membuat pekerjaan bisa dilanjutkan, tetapi tidak membatasi siapa yang dapat membaca laptop yang hilang.

Sinkronisasi berguna untuk kerja bersama karena perubahan bisa muncul di beberapa perangkat. Justru karena itu, kesalahan edit juga bisa ikut tersebar. Riwayat versi dapat membantu bila versi lama masih ada dan bisa dipulihkan. Cari tahu batas waktu penyimpanan versi sebelum mengandalkannya untuk berkas penting.

#### Rancang uji pemulihan sederhana

Gunakan dokumen rekaan. Tulis jumlah baris, tanggal, dan satu ciri khusus versi yang hendak diuji. Pulihkan ke tempat terpisah agar dokumen kerja tidak tertimpa. Buka dengan aplikasi yang akan dipakai pada hari acara. Periksa beberapa isi, rumus, dan karakter khusus pada nama jika relevan.

Catat berapa lama proses berlangsung sejak petugas mulai mencari salinan sampai data siap digunakan. Waktu mencari orang yang memiliki izin juga termasuk. Jika hasilnya terlalu lama, perbaiki petunjuk dan pembagian peran terlebih dahulu. Ulangi uji setelah ada perubahan besar pada lokasi atau pemilik berkas.

#### Di meja panitia

Panitia mencoba memulihkan daftar hadir simulasi sehari sebelum seminar. Mereka menemukan bahwa versi yang tersimpan belum memuat perubahan terakhir. Uji coba memberi mereka waktu untuk memperbarui cadangan.

#### Latihan mandiri

Gunakan dokumen baru berisi tiga nama rekaan. Simpan salinan di lokasi terpisah yang kamu kelola. Pulihkan ke folder latihan dengan nama baru, lalu cocokkan isinya. Biarkan berkas asli tetap utuh.

#### Kuis

Apa bukti paling kuat bahwa cadangan bisa digunakan?

- A. Nama berkas mengandung kata final
- B. Salinan berhasil dipulihkan dan isinya sesuai
- C. Ikon sinkronisasi terlihat di layar

[Bacaan lanjutan · NIST - Securing Data and Devices](https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/securing-data-devices)

### Bab 8 — Studi kasus - Akun mengirim pesan asing

**Tujuan belajar**  Menulis kronologi yang memisahkan fakta, dugaan, keputusan, dan bukti pemulihan.

Tanggap insiden mencakup mengenali masalah, membatasi dampak, memulihkan layanan, dan belajar dari kejadian. Pisahkan fakta dari dugaan. Catat waktu, gejala, dan tindakan yang sudah diambil. Untuk akun organisasi, segera koordinasikan penanganan dengan pengelola resmi.

#### Tentukan apa yang benar-benar diketahui

Dua laporan peserta memberi alasan untuk bertindak. Laporan itu belum menjelaskan siapa pengirim sebenarnya, bagaimana pesan terkirim, atau berapa orang yang menerimanya. Catat laporan secara terpisah agar dua orang yang meneruskan pesan yang sama tidak otomatis dihitung sebagai dua kejadian berbeda.

Satu orang mengoordinasikan respons, satu orang mencatat keputusan, dan satu orang menangani komunikasi peserta. Pada tim kecil, seseorang dapat menjalankan dua peran selama pembagiannya jelas. Simpan catatan dalam ruang terbatas dan rujuk pada prosedur kampus untuk penanganan informasi sensitif.

#### Berkomunikasi saat penyebab belum jelas

Pesan awal dapat memuat apa yang diketahui, tindakan yang disarankan, dan kapan kabar berikutnya akan diberikan. Hindari menyebut pelaku atau jumlah korban tanpa konfirmasi. Informasi yang keliru bisa memperburuk kebingungan saat peserta sedang mencoba menentukan apa yang harus dilakukan.

Sebelum mengumumkan pemulihan, minta pemilik layanan dan pengelola TI menyepakati pemeriksaan yang diperlukan. Pastikan akun kembali bisa digunakan sesuai tugas dan pesan resmi dapat diterima. Tentukan siapa yang tetap memantau laporan lanjutan. Tutup kejadian dengan satu tindakan perbaikan yang ada pemilik dan tenggatnya.

#### Di meja panitia

Pukul 08.10 dua peserta melaporkan pesan asing dari email panitia. Koordinator memberi tahu tim TI kampus melalui kanal resmi. Pemilik akun mengikuti proses pemulihan penyedia, mengganti kata sandi dari perangkat tepercaya, keluar dari sesi lain, dan memeriksa pengaturan pemulihan. Panitia memperingatkan penerima lewat kanal terpisah.

#### Latihan mandiri

Buat laporan singkat dengan lima bagian, yaitu waktu, fakta, kemungkinan dampak, pihak yang dihubungi, dan cara memastikan layanan pulih. Contoh fakta adalah dua laporan masuk. Penyebabnya masih perlu diperiksa. Tambahkan satu perbaikan untuk acara berikutnya.

#### Kuis

Setelah akses kembali, apa langkah yang paling lengkap?

- A. Periksa pengaturan pemulihan dan penerusan email, beri tahu penerima, lalu dokumentasikan kejadian
- B. Langsung lanjutkan acara karena akun bisa dibuka
- C. Hapus semua catatan kejadian

[Bacaan lanjutan · FTC · Memulihkan akun](https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account)

## Bagian 3 — Web dan kriptografi

### Bab 9 — Memetakan perjalanan data

**Tujuan belajar**  Menggambar aliran data dan menemukan pihak yang bertanggung jawab di setiap tahap.

Formulir seminar hanya terlihat sebagai satu halaman. Di belakangnya, informasi bisa berpindah melalui beberapa aplikasi, orang, dan perangkat. Peta aliran data membantu panitia menjelaskan perjalanan itu dengan bahasa yang sama.

#### Beri arti pada kotak dan panah

Gambar kotak untuk tempat data disimpan atau diolah. Gunakan panah untuk menunjukkan perpindahannya. Pada setiap panah tulis jenis informasi yang melintas. Sebuah panah bertuliskan “nama dan status hadir” memberi lebih banyak informasi daripada panah bertuliskan “data peserta”.

Bedakan tempat penyimpanan dari orang yang bertugas. Panitia sertifikat mungkin hanya menerima berkas sementara. Penyimpanan utamanya masih ada di akun organisasi. Jika file perlu dikoreksi, pemilik sumber utama harus tahu agar koreksi tidak hilang pada ekspor berikutnya.

#### Perhatikan pergantian tanggung jawab

Ketika data berpindah dari sistem kampus ke penyedia cetak, aturan pengelolaan bisa berubah. Itulah contoh batas kepercayaan. Tanyakan apa yang diterima pihak luar, bagaimana mereka mengonfirmasi penerimaan, siapa yang boleh mengakses, dan kapan salinannya akan ditinjau untuk dihapus.

Peta yang berguna juga memuat jalur keluar yang jarang dibicarakan. Hasil cetak, tangkapan layar rapat, salinan ke ponsel, dan arsip lampiran bisa tetap ada ketika folder utama sudah dibersihkan. Ajak orang yang mengerjakan tugas sehari-hari untuk mengoreksi gambar awalmu.

#### Di meja panitia

Tim konsumsi membutuhkan jumlah porsi. Panitia awalnya mengirim lembar pendaftaran lengkap. Setelah memetakan alur, mereka mengganti kiriman itu dengan rekap jumlah yang benar-benar dibutuhkan.

#### Latihan mandiri

Gambar jalur dari formulir ke registrasi, sertifikat, dan konsumsi. Tuliskan informasi minimum pada setiap panah dan beri tanda pada bagian yang melibatkan penyedia eksternal.

#### Kuis

Apa yang paling membantu untuk menilai apakah kiriman ke percetakan berlebihan?

- A. Merek laptop koordinator
- B. Jumlah anggota panitia
- C. Daftar kolom yang dikirim beserta tujuan cetak

[Bacaan lanjutan · NIST Privacy Framework](https://www.nist.gov/privacy-framework)

### Bab 10 — Keamanan web dan batas HTTPS

**Tujuan belajar**  Menjelaskan apa yang dilindungi selama kunjungan ke situs serta cara memastikan tujuan yang benar.

Saat kamu membuka halaman, browser dan layanan web bertukar permintaan serta jawaban. HTTPS menggunakan TLS untuk melindungi komunikasi selama perjalanan. Identitas nama situs dan kepantasan isi situs merupakan dua pertanyaan yang perlu dinilai secara terpisah.

#### Tiga tempat yang berbeda

Di perangkat, peserta mengetik nama dan alamat email. Dalam perjalanan, browser mengirim informasi melalui koneksi terlindungi. Di tujuan, layanan menerima informasi untuk mengolahnya. Jika kamu membedakan tiga tahap ini, kamu dapat menjelaskan mengapa keamanan koneksi saja belum cukup untuk melindungi seluruh proses.

TLS membantu menjaga kerahasiaan dan keutuhan komunikasi serta memungkinkan browser memeriksa identitas server untuk nama domain yang dituju. Browser menggunakan sertifikat dalam pemeriksaan tersebut. Jika muncul peringatan sertifikat, hentikan proses dan minta pengelola memeriksa layanan sebelum memasukkan data.

#### Alamat yang benar tetap penting

Bayangkan sebuah surat sampai tanpa dibuka siapa pun, tetapi sejak awal ditujukan ke kantor yang salah. Begitu juga koneksi yang terlindungi tetap bisa mengantar data ke layanan yang tidak kamu maksud. Gunakan tautan dari halaman resmi kampus yang sebelumnya sudah dikenal dan cocokkan penyelenggaranya.

Setelah formulir terkirim, keputusan tentang penyimpanan dan pembagian data berada pada pengelola layanan. Baca penjelasan tujuan, periksa apakah kolom yang diminta wajar, dan hubungi penyelenggara jika ada perbedaan dengan pengumuman. Jangan meneruskan peringatan browser kepada peserta sebagai sesuatu yang boleh diabaikan.

#### Di meja panitia

Seorang peserta menemukan dua formulir HTTPS untuk satu acara. Satu muncul dari pengumuman resmi. Yang lain dikirim lewat pesan yang belum dikonfirmasi dan meminta foto kartu identitas tambahan.

#### Latihan mandiri

Buat jawaban singkat untuk peserta tersebut. Jelaskan fungsi HTTPS, cara memilih formulir, dan apa yang sebaiknya dilakukan dengan permintaan foto tambahan.

#### Kuis

Kesimpulan apa yang bisa diambil dari koneksi HTTPS yang valid?

- A. Koneksi ke nama situs tersebut dilindungi TLS
- B. Penyelenggara pasti berasal dari kampus
- C. Data akan otomatis dihapus seusai acara

[Bacaan lanjutan · MDN - Transport Layer Security](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/TLS)

### Bab 11 — Enkripsi saat data bergerak dan tersimpan

**Tujuan belajar**  Memilih perlindungan yang sesuai dengan keadaan data dan menjelaskan pentingnya pemulihan.

Enkripsi mengubah informasi menjadi bentuk yang tidak mudah dibaca tanpa kunci yang sesuai. Dekripsi mengembalikan informasi itu agar dapat dipakai. Kunci perlu dikelola dengan hati-hati karena akses sah ke kunci juga menentukan apakah pemilik dapat memulihkan datanya.

#### Satu berkas, beberapa keadaan

Ketika dokumen tersimpan di penyimpanan laptop, enkripsi perangkat membantu menjaga isi media penyimpanan pada kondisi terkunci yang sesuai. Ketika dokumen dikirim ke layanan, perlindungan koneksi seperti TLS bekerja selama pengiriman. Ketika dokumen sedang dibuka, pengguna yang berwenang perlu melihat isinya untuk bekerja.

Perhatikan batasnya. Layar yang menampilkan daftar hadir masih dapat terlihat dari kursi belakang. Ekspor ke format lain dapat menciptakan salinan dengan perlindungan berbeda. Karena itu petugas perlu menata layar, menutup dokumen saat berpindah tugas, dan menyimpan versi kerja hanya di lokasi yang disetujui.

#### Siapa yang bisa memulihkan data?

Pada sistem simetris, kunci rahasia yang sama berperan dalam enkripsi dan dekripsi. Sistem asimetris menggunakan pasangan kunci publik dan privat dengan peran yang berkaitan. Dalam kegiatan biasa, pilih layanan dan perangkat yang dikelola dengan baik. Tidak perlu membuat mekanisme kriptografi sendiri untuk berlatih konsep ini.

Diskusikan apa yang terjadi saat penanggung jawab berhalangan. Siapa pengelola pemulihan yang disetujui organisasi? Apakah ada petunjuk resmi jika perangkat rusak? Dokumentasikan jalur bantuan dan kepemilikan tanpa menuliskan kunci atau kode pemulihan pada lembar kerja kelompok.

#### Di meja panitia

Laptop registrasi sudah memakai enkripsi penyimpanan. Saat rapat, daftar peserta justru ikut tampil di proyektor karena panitia membagikan seluruh layar.

#### Latihan mandiri

Buat tiga baris untuk kondisi tersimpan, dikirim, dan ditampilkan. Tulis satu tindakan perlindungan dan satu batasnya pada setiap baris.

#### Kuis

Apa keputusan paling relevan untuk mencegah kejadian di proyektor terulang?

- A. Memindahkan berkas ke folder lain sesudah rapat
- B. Menampilkan hanya jendela presentasi yang sudah ditinjau
- C. Mengganti nama berkas menjadi rahasia

[Bacaan lanjutan · NIST - Securing Data and Devices](https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/securing-data-devices)

### Bab 12 — Hash, versi, dan keaslian dokumen

**Tujuan belajar**  Membedakan bukti bahwa isi sama dari bukti mengenai siapa yang menyetujui isi tersebut.

Fungsi hash kriptografis menghasilkan ringkasan berukuran tetap dari data masukan. Untuk fungsi yang sama, berkas dengan isi biner yang sama menghasilkan nilai yang sama. Perbedaan nilai menunjukkan adanya perbedaan data. Penyebab perbedaan tetap perlu ditelusuri.

#### Berkas yang tampak sama bisa berbeda

Dua PDF menampilkan teks jadwal yang sama. Salah satunya diekspor ulang dari aplikasi yang menambahkan informasi waktu pembuatan. Nilai hash dapat berubah walaupun pembaca melihat tampilan yang sama. Karena itu, kesimpulan yang tepat adalah isi berkas digital berbeda. Menyimpulkan bahwa jadwal sengaja diubah membutuhkan bukti lain.

Nilai pembanding perlu berasal dari sumber yang dapat dipercaya. Jika tim tidak tahu siapa yang menyediakan nilai acuan, kecocokan hanya menjawab pertanyaan yang terbatas. Catat nama versi, waktu persetujuan, dan lokasi penerbitan agar petugas tahu berkas mana yang menjadi rujukan.

#### Membedakan fungsi alat

Enkripsi membantu menjaga kerahasiaan. Hash membantu membandingkan isi. Tanda tangan digital dapat membantu memeriksa asal dan keutuhan data bila identitas pemilik kunci serta proses verifikasinya dapat dipercaya. Gambar tanda tangan yang ditempel di halaman PDF tidak memiliki sifat pemeriksaan kriptografis yang sama.

Untuk revisi sehari-hari, sejarah versi dan catatan persetujuan sering lebih mudah dipahami seluruh tim. Catat apa yang diubah dan siapa yang menyetujui. Dengan begitu, petugas yang menerima dua berkas dapat menelusuri alasan perubahan tanpa menebak dari nama seperti final-baru-revisi.

#### Di meja panitia

Versi A dan B punya ringkasan berbeda. Koordinator mengonfirmasi bahwa versi B mengoreksi ruang seminar. Tim desain masih memegang versi A dan poster belum terbit.

#### Latihan mandiri

Tulis keputusan untuk tim desain dalam tiga kalimat. Pisahkan hasil perbandingan, bukti persetujuan, dan tindakan yang diminta.

#### Kuis

Jika dua nilai hash berbeda dengan algoritme yang sama, apa yang pasti diketahui?

- A. Pengirim kedua berniat buruk
- B. Perubahan pasti terlihat pada layar
- C. Data masukan berbeda

[Bacaan lanjutan · NIST - Hash function](https://csrc.nist.gov/glossary/term/hash_function)

## Bagian 4 — Perangkat dan layanan

### Bab 13 — Berbagi berkas di penyimpanan awan

**Tujuan belajar**  Merancang ruang kerja tim dengan batas pembaca, penyunting, dan jangka waktu akses yang jelas.

Penyimpanan awan memudahkan banyak orang bekerja pada satu sumber. Tantangan utamanya bagi panitia adalah menentukan bagian mana yang boleh tersebar, siapa pemilik dokumen, dan apa yang terjadi setelah pengurus berganti.

#### Pilih ruang berdasarkan pembaca

Buat ruang terpisah untuk materi publik, berkas kerja internal, dan dokumen terbatas. Poster yang sudah disetujui boleh masuk ruang publik. Catatan rapat mungkin hanya perlu dibaca panitia. Daftar kontak peserta tetap berada di ruang dengan penerima spesifik.

Pertimbangkan perbedaan antara berbagi kepada akun tertentu dan berbagi kepada siapa saja yang memiliki tautan. Tautan mudah diteruskan ke luar grup. Izin hanya baca mengatur tindakan pada sumber, tetapi tidak menjamin penerima tidak membuat salinan informasi yang terlihat. Pilih sejak awal apa yang pantas dibagikan.

#### Selesaikan pekerjaan tanpa meninggalkan salinan liar

Gunakan satu lokasi yang ditunjuk untuk versi kerja dan tautkan ke sana dari agenda rapat. Hindari rangkaian lampiran yang membuat tiap orang memiliki versi berbeda. Jika ekspor memang diperlukan, beri label tujuan, penerima, dan batas penggunaan pada catatan tim.

Pada akhir periode, periksa kepemilikan berkas, penerima luar, dan akses yang masih aktif. Gunakan mekanisme pengalihan yang disediakan organisasi. Konfirmasikan pengurus baru dapat membuka dokumen yang diperlukan sebelum melepas akses lama. Catat pengecualian, misalnya laporan yang masih ditinjau bendahara.

#### Di meja panitia

Pembicara meminta materi publik dan daftar pertanyaan peserta. Lembar pertanyaan asli juga memuat alamat email serta catatan internal moderator.

#### Latihan mandiri

Rancang berkas khusus pembicara. Sebutkan kolom yang ditampilkan, izin yang diberikan, dan kapan akses ditinjau.

#### Kuis

Bagaimana memenuhi permintaan pembicara dengan data minimum?

- A. Buat salinan terkurasi tanpa identitas dan catatan internal
- B. Berikan akses baca ke seluruh lembar asli
- C. Sembunyikan kolom email dalam dokumen asli dan bagikan dokumen itu

[Bacaan lanjutan · NIST Privacy Framework](https://www.nist.gov/privacy-framework)

### Bab 14 — Ponsel, izin aplikasi, dan perangkat hilang

**Tujuan belajar**  Menilai kebutuhan izin aplikasi dan menyusun urutan tindakan jika perangkat tidak ditemukan.

Ponsel panitia berfungsi sebagai kamera, pusat komunikasi, dan alat persetujuan masuk. Hilangnya satu ponsel dapat mengganggu beberapa tugas sekaligus. Untuk memahami dampaknya, pisahkan data yang tersimpan pada perangkat dari layanan yang bergantung padanya.

#### Berikan izin sesuai fitur

Aplikasi pemindai tiket mungkin membutuhkan kamera saat pemindaian berlangsung. Akses kontak atau lokasi terus-menerus membutuhkan alasan tersendiri. Baca penjelasan fitur, pilih cakupan terkecil yang tetap berguna, dan pertimbangkan alternatif resmi jika aplikasi meminta izin yang tidak bisa dijelaskan.

Gunakan kunci layar yang kuat dan sesuaikan pratinjau notifikasi saat layar terkunci. Jadwalkan pembaruan perangkat serta tinjau aplikasi yang tidak lagi dibutuhkan usai acara. Perangkat pribadi mencampur konteks organisasi dengan kehidupan pribadi, jadi sepakati terlebih dahulu jenis data yang boleh disimpan di sana.

#### Rencanakan hari ketika ponsel tidak tersedia

Tentukan kontak pengelola yang bisa dijangkau dari perangkat lain. Jika ponsel hilang, gunakan panduan resmi penyedia dan tim TI untuk melindungi akun terkait. Sampaikan waktu terakhir perangkat terlihat, layanan organisasi yang digunakan, dan apakah perangkat terkunci sejauh yang diketahui.

Sesuaikan tindakan dengan kepemilikan perangkat. Untuk perangkat kampus, ikuti arahan pengelola sebelum mengambil keputusan yang dapat menghapus informasi. Sambil menunggu, alihkan pekerjaan ke petugas yang telah memiliki izin sendiri. Hindari memberikan kode pemulihan pribadi kepada relawan pengganti.

#### Di meja panitia

Petugas tiket kehilangan ponselnya saat istirahat. Antrean mulai panjang dan pemindai hanya tersedia pada satu perangkat cadangan milik panitia.

#### Latihan mandiri

Susun dua jalur tindakan paralel. Tentukan apa yang dilakukan pemilik ponsel dan apa yang dilakukan koordinator registrasi dalam sepuluh menit pertama simulasi.

#### Kuis

Aplikasi hanya dipakai memindai tiket. Izin mana yang paling mudah dijelaskan?

- A. Akses semua kontak setiap saat
- B. Kamera saat fitur pemindai dipakai
- C. Lokasi sepanjang hari

[Bacaan lanjutan · FTC - Perlindungan ponsel](https://consumer.ftc.gov/articles/how-protect-your-phone-hackers)

### Bab 15 — Menilai layanan pihak ketiga

**Tujuan belajar**  Membandingkan dua penyedia berdasarkan kebutuhan data, kelangsungan layanan, dan pembagian tanggung jawab.

Menggunakan layanan luar memindahkan sebagian pekerjaan teknis kepada penyedia. Panitia tetap perlu menentukan data yang dikirim, orang yang dapat mengubah pengaturan, dan langkah yang diambil jika layanan bermasalah.

#### Ubah janji menjadi pertanyaan

Sebuah penyedia menyatakan layanannya aman. Minta penjelasan yang relevan untuk tugasmu. Apakah admin dapat membatasi akses per peran? Apakah tim dapat mengambil kembali data dalam format yang bisa dibaca? Bagaimana cara melaporkan kejadian mendesak, dan siapa yang akan menerima pemberitahuan?

Bedakan kemampuan yang tersedia dari pengaturan yang benar-benar digunakan. Layanan mungkin mendukung akun per petugas, tetapi paket yang dipilih hanya menyediakan satu akun. Catat batas paket dan siapa yang bertanggung jawab menyiapkan fitur sebelum peserta mendaftar.

#### Rencanakan cara keluar sebelum masuk

Bayangkan acara selesai dan kontrak berakhir besok. Tim perlu mengambil laporan yang diizinkan, memastikan salinan dapat dibuka, dan memahami apa yang terjadi pada data setelah akun dinonaktifkan. Tanyakan juga bagaimana permintaan koreksi peserta dapat diteruskan saat layanan sudah tidak dipakai.

Berikan penilaian berdasarkan bukti. Tandai informasi sebagai sudah dikonfirmasi, perlu diperiksa, atau tidak tersedia. Jangan memberi nilai bagus pada pertanyaan yang belum terjawab hanya karena tampilan layanan terlihat meyakinkan. Gunakan data fiktif bila pengelola mengizinkan demonstrasi.

#### Di meja panitia

Layanan A menyediakan ekspor dan bantuan pada jam kerja. Layanan B menyediakan bantuan akhir pekan, tetapi kemampuan ekspornya belum terkonfirmasi. Seminar berlangsung Sabtu pagi.

#### Latihan mandiri

Tulis dua pertanyaan penentu untuk masing-masing layanan dan satu syarat agar pilihan bisa disetujui.

#### Kuis

Bagaimana menilai fitur ekspor yang belum pernah dikonfirmasi?

- A. Anggap tersedia karena paketnya mahal
- B. Anggap tidak relevan selama formulir masih bisa dibuka
- C. Tandai belum diketahui dan minta bukti sebelum keputusan

[Bacaan lanjutan · NIST · Cybersecurity Framework](https://www.nist.gov/cyberframework)

### Bab 16 — Mengenali gangguan perangkat

**Tujuan belajar**  Membedakan gejala dari diagnosis dan memilih langkah aman saat perangkat kerja menunjukkan perilaku tidak biasa.

Malware adalah perangkat lunak yang dirancang untuk menimbulkan dampak merugikan. Ransomware dapat membuat data tidak dapat digunakan dan disertai tuntutan pembayaran. Gejala seperti aplikasi macet atau berkas gagal dibuka juga dapat disebabkan masalah biasa. Satu gejala jarang cukup untuk menyimpulkan penyebab.

#### Mulai dari hal yang terlihat

Seorang petugas melapor bahwa seluruh dokumen tampak rusak. Tanyakan apa yang benar-benar terlihat, kapan terakhir perangkat berfungsi, dan pekerjaan apa yang sedang berlangsung. Catatan “tiga dokumen tidak bisa dibuka sejak pukul 10.20” lebih membantu daripada pernyataan bahwa semua data telah hilang.

Bedakan dampak pada satu perangkat dari gangguan pada proses bersama. Tim lain mungkin masih dapat bekerja melalui jalur yang sudah disetujui. Minta koordinator mengumpulkan laporan pengguna dan menghubungi tim TI. Hindari mencoba membuka lebih banyak lampiran atau memasang alat perbaikan yang asalnya tidak jelas.

#### Lindungi pekerjaan yang masih berjalan

Jika muncul indikasi gangguan serius, hentikan penggunaan perangkat untuk pekerjaan sensitif dan ikuti prosedur isolasi organisasi bersama petugas yang berwenang. Jangan sambungkan media cadangan ke perangkat yang statusnya belum jelas. Simpan catatan dan biarkan tim TI menentukan proses pemeriksaan serta pemulihan yang tepat.

Gunakan jalur pengganti yang sudah disiapkan. Tentukan siapa yang mencatat perubahan selama gangguan agar tidak terjadi duplikasi ketika sistem kembali. Setelah tim TI menyatakan layanan siap, lakukan uji fungsional dengan data rekaan sebelum memproses informasi peserta lagi.

#### Di meja panitia

Laptop meja kedua menampilkan pesan tidak dikenal dan beberapa berkas tidak terbuka. Meja pertama masih bekerja. Petugas memiliki satu salinan cadangan yang disimpan terpisah.

#### Latihan mandiri

Tulis satu laporan kepada tim TI dan satu instruksi singkat kepada relawan. Jangan menyatakan penyebab yang belum diperiksa.

#### Kuis

Apa respons pertama yang tepat terhadap gangguan mencurigakan pada perangkat organisasi?

- A. Hentikan pekerjaan sensitif pada perangkat dan laporkan fakta kepada TI
- B. Segera pasang salinan cadangan di perangkat itu
- C. Umumkan bahwa seluruh penyimpanan pasti rusak

[Bacaan lanjutan · NIST SP 800-61r3 - Incident Response](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

## Bagian 5 — Pemulihan dan proyek akhir

### Bab 17 — Membaca kronologi dan kualitas bukti

**Tujuan belajar**  Menyusun urutan waktu dari catatan yang berbeda tanpa mencampur pengamatan dengan dugaan.

Catatan aktivitas atau log menyimpan peristiwa yang dicatat suatu sistem. Contohnya, waktu pengiriman formulir, status proses, atau perubahan dokumen. Sebuah catatan menunjukkan apa yang direkam dalam cakupan tersebut. Ia belum tentu menjelaskan niat manusia atau akibat akhirnya.

#### Samakan waktu sebelum membandingkan

Pesan peserta berbunyi “sertifikat belum masuk pukul 09.15 WIB”. Catatan layanan menyebut “pengiriman dijadwalkan 02.12 UTC”. WIB tujuh jam lebih cepat daripada UTC sehingga waktu kedua setara 09.12 WIB pada tanggal yang sama. Jika waktu dekat tengah malam, perhatikan juga perubahan tanggal.

Simpan nilai waktu asli dan hasil penyamaan di kolom berbeda. Bedakan waktu kejadian, waktu laporan diterima, dan waktu petugas mencatatnya. Ketiga waktu itu bisa berjarak beberapa menit. Jangan mengisi waktu yang hilang dengan perkiraan seolah-olah sudah pasti.

#### Apa arti kata berhasil?

Status masuk antrean berarti pekerjaan sudah diterima untuk diproses. Status dikirim dapat berarti sistem telah menyerahkan pesan ke tahap berikutnya. Kedua status itu belum menjamin penerima telah membaca pesan. Periksa arti status sesuai dokumentasi layanan dan jelaskan batas kesimpulan dalam laporan.

Gunakan identitas rekaan saat belajar. Untuk pembahasan internal yang sah, bagikan hanya bagian yang relevan dan minta petugas berwenang menjaga catatan asli sesuai prosedur. Hindari menyalin alamat email peserta atau rincian akun ke percakapan umum.

#### Di meja panitia

Pada 02.12 UTC sebuah pekerjaan masuk antrean. Pukul 09.15 WIB peserta melapor. Pukul 09.18 WIB petugas menerima konfirmasi bahwa proses pengiriman selesai. Semua waktu pada tanggal yang sama.

#### Latihan mandiri

Urutkan tiga peristiwa dalam WIB, hitung selisih dari antrean ke konfirmasi, lalu tulis satu kesimpulan yang belum dapat dibuat.

#### Kuis

Peristiwa mana yang paling awal pada tanggal yang sama?

- A. 09.15 WIB
- B. 02.12 UTC
- C. 09.18 WIB

[Bacaan lanjutan · NIST SP 800-61r3 - Incident Response](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

### Bab 18 — Menghitung target pemulihan layanan

**Tujuan belajar**  Membedakan lamanya gangguan yang dapat diterima dari banyaknya perubahan data yang dapat hilang.

Dua ukuran membantu tim merencanakan pemulihan. Recovery Time Objective atau RTO adalah target waktu untuk mengembalikan fungsi yang disepakati setelah gangguan. Recovery Point Objective atau RPO menentukan seberapa jauh ke belakang titik data yang masih dapat diterima untuk pemulihan.

#### Hitung dengan dua garis waktu

Anggap layanan berhenti pukul 09.40. Dengan RTO 30 menit, fungsi registrasi yang ditentukan perlu siap paling lambat 10.10. Dengan RPO 15 menit, tim perlu bisa kembali ke keadaan data pukul 09.25 atau lebih baru. RTO melihat ke depan sejak gangguan. RPO melihat kembali ke titik data yang bisa dipulihkan.

Misalnya salinan terakhir yang bisa dibaca berasal dari pukul 09.20. Jaraknya 20 menit sehingga target RPO terlewat lima menit, bahkan jika sistem sudah menyala lagi pukul 09.50. Jarak waktu itu menunjukkan rentang perubahan yang mungkin hilang. Jumlah baris yang terdampak masih perlu dihitung.

#### Definisikan apa artinya pulih

Sepakati langkah minimum yang harus bekerja. Contohnya, petugas berwenang dapat mencari nomor peserta, menandai hadir, lalu melihat hasilnya setelah halaman dibuka kembali. Jika layar awal saja yang terlihat, petugas belum tahu apakah perubahan benar-benar tersimpan.

Pisahkan waktu memulai layanan pengganti dari waktu pulihnya layanan utama. Formulir kertas dapat menjaga antrean berjalan, tetapi apakah itu memenuhi RTO bergantung pada definisi fungsi yang disepakati. Catat kedua waktu supaya laporan tidak menutupi pekerjaan rekonsiliasi yang tersisa.

#### Di meja panitia

Dalam simulasi kedua, gangguan terjadi 13.00, salinan terakhir 12.55, dan aplikasi kembali bisa menyimpan data 13.26. Target RTO 20 menit dan RPO 10 menit.

#### Latihan mandiri

Hitung jarak titik data serta waktu pemulihan. Jelaskan target yang tercapai dan usulkan perbaikan yang langsung menyasar target yang gagal.

#### Kuis

Jika gangguan terjadi 11.30 dengan RPO sepuluh menit, titik data paling lama yang masih memenuhi target adalah pukul berapa?

- A. 11.40
- B. 11.10
- C. 11.20

[Bacaan lanjutan · NIST SP 800-34r1 - Contingency Planning](https://csrc.nist.gov/pubs/sp/800/34/r1/final)

### Bab 19 — Menyatukan catatan setelah gangguan

**Tujuan belajar**  Menangani duplikasi, konflik, dan entri yang belum diketahui tanpa menimpa catatan utama secara sembarangan.

Selama layanan tidak tersedia, petugas mungkin mencatat kehadiran di tempat lain. Saat layanan pulih, dua sumber bisa berisi informasi berbeda. Rekonsiliasi adalah proses membandingkan, menjelaskan perbedaan, lalu menyepakati catatan yang layak digunakan.

#### Gunakan pembeda yang stabil

Nama bisa sama, berubah ejaan, atau tertulis sebagian. Gunakan nomor peserta yang telah disepakati sebagai pembeda utama selama aturan acara menganggapnya unik. Pastikan nomor tetap memiliki format yang benar. Nomor 007 bisa berubah menjadi 7 ketika dibuka sebagai angka dalam aplikasi lembar kerja.

Buat salinan kerja yang diizinkan dan pertahankan sumber awal untuk peninjauan sesuai kebijakan. Kelompokkan entri menjadi cocok, baru, ganda, atau bertentangan. Jangan langsung menggabungkan dua catatan hanya karena namanya sama. Tunjuk petugas untuk menyelesaikan kasus yang memerlukan konfirmasi.

#### Periksa hasil sebelum dipakai

Catat jumlah baris awal, jumlah peserta unik, konflik tersisa, dan perubahan yang disetujui. Jumlah baris yang cocok dengan perkiraan belum membuktikan bahwa orang yang tepat telah tercatat. Lakukan pemeriksaan contoh untuk setiap kategori, terutama setelah koreksi manual.

Jika keputusan punya konsekuensi bagi peserta, misalnya kelayakan menerima sertifikat, beri kesempatan koreksi melalui kanal resmi. Simpan alasan keputusan seperlunya. Sesudah proses selesai, kelola lembar sementara sesuai jadwal penyimpanan agar salinan sensitif tidak tertinggal di meja.

#### Di meja panitia

Sistem mencatat P01 dan P02 hadir. Kertas mencatat P02, P03, dan P04 hadir. Daftar pendaftar resmi hanya memuat P01, P02, dan P03.

#### Latihan mandiri

Hitung jumlah baris sumber, jumlah nomor unik, dan jumlah hadir yang dapat dikonfirmasi jika catatan kertas sah untuk pendaftar yang cocok. Tentukan nasib P04.

#### Kuis

Mengapa lima baris tadi tidak sama dengan lima peserta yang dikonfirmasi?

- A. Ada satu nomor ganda dan satu nomor yang masih perlu diverifikasi
- B. Catatan kertas selalu salah
- C. Semua nomor yang muncul dua kali harus dibuang seluruhnya

[Bacaan lanjutan · NIST SP 800-34r1 - Contingency Planning](https://csrc.nist.gov/pubs/sp/800/34/r1/final)

### Bab 20 — Proyek akhir · Hari seminar tanpa portal

**Tujuan belajar**  Menggabungkan pencegahan, keputusan saat gangguan, pemulihan, dan evaluasi ke dalam satu rencana yang dapat diuji.

Jalankan simulasi diskusi selama 30–45 menit. Kamu boleh bekerja sendiri atau dalam kelompok. Gunakan kertas dan data rekaan. Pilih koordinator, petugas registrasi, penghubung TI, dan pencatat. Jika belajar sendiri, tulis jawaban singkat dari sudut pandang tiap peran sebelum melanjutkan ke tahap berikutnya.

#### Putaran pertama · Persiapan dan keputusan awal

Acara diikuti 120 peserta rekaan. Pintu dibuka pukul 08.00 WIB. Registrasi digital ditargetkan pulih dalam 20 menit setelah gangguan. Titik data yang dapat diterima paling lama sepuluh menit sebelum gangguan. Tim memiliki lembar cadangan bernomor dan satu ruang penyimpanan terbatas. Tentukan data minimum yang boleh terlihat di meja dan siapa yang memegang lembar sementara.

Pukul 08.10 portal berhenti menerima perubahan. Versi terakhir yang dapat dipulihkan bertanda 07.55. Relawan menyarankan mengirim seluruh daftar kontak ke grup agar pemeriksaan lebih cepat. Putuskan usulan itu dan tulis instruksi alternatif. Siapkan pengumuman dua kalimat kepada peserta tanpa menebak penyebab gangguan.

#### Putaran kedua · Tekanan dan pemulihan

Pukul 08.16 seorang peserta menerima pesan yang meminta unggahan identitas untuk mempercepat antrean. Tim belum pernah mengumumkan permintaan tersebut. Pisahkan laporan pesan dari gangguan portal sampai ada bukti yang menghubungkannya. Tentukan siapa yang menghubungi TI dan siapa yang memberi pengumuman melalui kanal yang dikenal.

Pukul 08.28 halaman portal bisa dibuka, namun uji penyimpanan baru berhasil pukul 08.34. Saat menyatukan catatan, ada 36 nomor unik yang terkonfirmasi di portal dan 18 nomor unik pada kertas. Empat nomor kertas sudah ada di portal. Dua nomor kertas lainnya belum cocok dengan daftar resmi. Semua sisanya sah. Hitung hasil dan tulis pekerjaan yang masih terbuka.

#### Di meja panitia

Koordinator meminta tiga hasil rapat. Pertama, kronologi dengan waktu dan pemilik tindakan. Kedua, tabel target dibanding hasil aktual. Ketiga, rencana perbaikan yang dapat diuji sebelum seminar berikutnya. Nilai setiap hasil dari bukti yang disertakan.

#### Latihan mandiri

Buat laporan satu halaman. Beri satu poin untuk masing-masing unsur berikut — data minimum, keputusan jalur pengganti, komunikasi peserta, perhitungan RTO, perhitungan RPO, rekonsiliasi, pemilik tugas, dan jadwal uji ulang. Bila ada unsur kosong, lengkapi sebelum membandingkan dengan contoh.

#### Kuis

Tim ingin menyatakan layanan digital pulih pukul 08.28. Bagaimana menilainya jika fungsi minimum mencakup penyimpanan kehadiran?

- A. Setujui karena halaman awal sudah tampil
- B. Gunakan 08.34 karena fungsi wajib baru terbukti saat itu
- C. Gunakan 07.55 karena itu waktu data terakhir

[Bacaan lanjutan · NIST SP 800-61r3 - Incident Response](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

## Contoh jawaban dan pembahasan

### Bab 1 — Apa yang perlu dilindungi?

Rahasia — hanya petugas yang ditunjuk dapat melihat alamat email. Akurat — setiap nomor peserta merujuk pada satu nama yang sudah dikonfirmasi. Tersedia — petugas bisa memeriksa status kehadiran saat pintu dibuka, termasuk ketika koneksi bermasalah. Ketiganya bisa diuji dengan daftar rekaan.

**Jawaban B.** Isi berkas berubah tanpa izin. Itu masalah integritas, meskipun akses ke berkas tetap lancar.

### Bab 2 — Menilai risiko sebelum acara

Daftar hadir berdampak tinggi karena antrean bisa berhenti. Poster berdampak rendah selama versi sah masih tersedia. Dahulukan daftar hadir. Koordinator registrasi menyiapkan salinan terbatas sehari sebelumnya dan meminta satu petugas mencoba pemulihan dengan data rekaan. Jika poster ternyata satu-satunya sumber petunjuk evakuasi, nilai dampaknya perlu ditinjau ulang.

**Jawaban A.** Membuat salinan yang terlindungi dan menguji pemulihannya mengurangi dampak jika laptop rusak.

### Bab 3 — Mengumpulkan data seperlunya

Pertahankan nama untuk penulisan sertifikat dan email untuk pengiriman. Hapus ukuran kaus serta alamat rumah. Jika ada peserta yang hanya ingin menonton dan tidak memerlukan sertifikat, diskusikan apakah formulir khusus penerbitan sertifikat bisa dipisahkan dari akses menonton.

**Jawaban C.** Rekap memenuhi kebutuhan laporan. Menggabungkan kelompok yang sangat kecil membantu mengurangi kemungkinan seseorang dikenali.

### Bab 4 — Membedakan identitas dan izin akses

Desain membaca agenda tanpa akses daftar hadir. Registrasi membaca agenda dan mengubah status hadir. Koordinator menyetujui agenda dan meninjau rekap. Sesudah registrasi selesai, cabut izin edit sementara. Bila koreksi masih diperlukan, tunjuk satu pengelola dengan tenggat jelas.

**Jawaban B.** Izin baca agenda cukup untuk membuat poster. Akses ke daftar peserta tidak mendukung tugas tersebut.

### Bab 5 — Menjaga akun panitia

Contoh catatan pribadi cukup berbunyi “Email kampus — MFA aktif, metode pemulihan perlu diperiksa sebelum ganti HP.” Jika tidak punya akun yang bisa ditinjau, buat daftar pertanyaan untuk petugas TI menggunakan akun rekaan. Jangan menyerahkan tangkapan layar pengaturan akun sebagai bukti.

**Jawaban A.** Kata sandi merupakan sesuatu yang diketahui. Perangkat terdaftar merupakan sesuatu yang dimiliki. Dua rahasia yang dihafal masih satu kategori.

### Bab 6 — Memeriksa pesan yang mendesak

Contoh pertanyaan melalui direktori kampus — “Pagi, sekitar pukul 09.20 saya menerima pemberitahuan verifikasi akun untuk seminar hari Jumat. Apakah bagian akademik sedang mengadakan verifikasi itu? Saya belum membuka lampirannya.” Pesan ini memuat waktu, konteks, dan tindakan yang sudah terjadi.

**Jawaban C.** Kontak yang didapat secara terpisah membantu memastikan bahwa kamu benar-benar berbicara dengan pihak kampus.

### Bab 7 — Menjaga perangkat dan salinan data

Contoh hasil — Berkas latihan berisi tiga nama, kolom kehadiran, dan catatan versi B. Hasil pemulihan bisa dibuka, ketiga nama cocok, tetapi catatan menunjukkan versi A. Kesimpulannya, berkas terbaca namun belum memenuhi target versi. Perbarui cadangan latihan dan ulangi pemeriksaan.

**Jawaban B.** Pemulihan yang diuji menunjukkan bahwa salinan dapat dibaca dan memuat versi yang dibutuhkan.

### Bab 8 — Studi kasus - Akun mengirim pesan asing

08.10 WIB — Dua peserta melaporkan pesan yang tidak dikenali. Dampak yang mungkin terjadi adalah peserta mengikuti instruksi keliru. 08.15 — Koordinator menghubungi TI kampus dan menyiapkan pemberitahuan terpisah. Pemulihan dinilai dari konfirmasi pemilik akun, pemeriksaan pengaturan bersama petugas, dan uji pengiriman internal. Tindak lanjut minggu ini adalah memperbarui daftar kontak darurat.

**Jawaban A.** Akses yang kembali baru satu bagian pemulihan. Pemeriksaan pengaturan, komunikasi, dan catatan membantu melindungi penerima serta mencegah kejadian berulang.

### Bab 9 — Memetakan perjalanan data

Formulir menuju registrasi membawa nomor peserta dan nama. Registrasi mengirim nama yang sudah dikonfirmasi kepada tim sertifikat. Tim konsumsi menerima jumlah per kategori yang diperlukan. Bila katering dikelola pihak luar, tandai batas itu dan sebutkan siapa yang menyetujui rekap.

**Jawaban C.** Tujuan dan isi kiriman memungkinkan tim memeriksa kebutuhan setiap kolom.

### Bab 10 — Keamanan web dan batas HTTPS

HTTPS membantu melindungi komunikasi dengan alamat yang dibuka. Mulailah dari pengumuman resmi dan konfirmasi perubahan kepada panitia melalui kontak terpisah. Tunda pemberian foto sampai tujuan dan kewenangan pengumpulnya jelas.

**Jawaban A.** TLS melindungi saluran komunikasi. Identitas penyelenggara dan kebijakan penyimpanan masih perlu dikonfirmasi.

### Bab 11 — Enkripsi saat data bergerak dan tersimpan

Tersimpan — enkripsi perangkat membantu saat perangkat terkunci. Dikirim — HTTPS melindungi perjalanan ke layanan terpilih. Ditampilkan — bagikan hanya jendela presentasi dan gunakan data rekaan. Perlindungan dua tahap pertama tidak menyembunyikan teks yang sudah ditampilkan.

**Jawaban B.** Risiko muncul ketika informasi terlihat oleh penonton. Batasi apa yang ditampilkan sejak awal.

### Bab 12 — Hash, versi, dan keaslian dokumen

Nilai ringkasan A dan B berbeda sehingga kedua berkas tidak identik. Catatan persetujuan koordinator menyebut versi B sebagai koreksi ruang. Gunakan B untuk poster dan tandai A sebagai arsip agar tidak lagi dipilih sebagai versi kerja.

**Jawaban C.** Nilai yang berbeda membuktikan masukan berbeda, tanpa menjelaskan niat atau arti perubahannya.

### Bab 13 — Berbagi berkas di penyimpanan awan

Kirim dokumen baru berisi tema dan pertanyaan yang telah diperiksa agar identitas peserta tidak ikut terbawa. Berikan izin baca kepada akun pembicara yang disepakati. Moderator meninjau akses setelah sesi tanya jawab selesai.

**Jawaban A.** Dokumen terpisah membatasi informasi sejak awal. Menyembunyikan tampilan kolom belum menghapus isinya.

### Bab 14 — Ponsel, izin aplikasi, dan perangkat hilang

Pemilik melapor ke koordinator dan petugas TI, lalu mengikuti proses perlindungan perangkat resmi. Koordinator mengatur petugas pengganti yang berwenang dengan perangkat cadangan. Pencatat menyimpan waktu laporan dan daftar layanan yang perlu ditinjau.

**Jawaban B.** Kamera mendukung fungsi pemindaian. Izin lain perlu tujuan tersendiri.

### Bab 15 — Menilai layanan pihak ketiga

Untuk A, tanyakan prosedur darurat Sabtu dan apakah ekspor bisa digunakan tanpa internet. Untuk B, tanyakan format ekspor dan kapan salinan tersedia. Pilih hanya setelah simulasi membuktikan registrasi tetap dapat berjalan sesuai batas gangguan yang disepakati.

**Jawaban C.** Ketidakpastian perlu dijelaskan supaya tim dapat menentukan apakah risiko tersisa bisa diterima.

### Bab 16 — Mengenali gangguan perangkat

Laporan TI — Pukul 10.20 WIB di meja dua, tiga dokumen gagal dibuka dan muncul pesan yang tidak dikenali. Penggunaan dihentikan, cadangan tetap terpisah. Instruksi relawan — Arahkan peserta ke meja satu dan catat antrean sesuai prosedur pengganti sampai ada arahan resmi.

**Jawaban A.** Tim memerlukan laporan akurat dan salinan yang tetap terlindungi selama penyebabnya diperiksa.

### Bab 17 — Membaca kronologi dan kualitas bukti

09.12 masuk antrean, 09.15 laporan peserta, 09.18 konfirmasi proses. Selisih dari antrean ke konfirmasi enam menit. Belum ada bukti bahwa peserta telah menerima atau membaca sertifikat. Catatan ini juga tidak menjelaskan penyebab jeda.

**Jawaban B.** 02.12 UTC ditambah tujuh jam menjadi 09.12 WIB. Bandingkan waktu setelah menyamakan zona.

### Bab 18 — Menghitung target pemulihan layanan

Jarak titik data lima menit sehingga RPO sepuluh menit tercapai. Waktu pemulihan 26 menit sehingga RTO terlewat enam menit. Uraikan waktu mencari petugas, menyiapkan perangkat, dan menguji aplikasi agar tim tahu tahap yang perlu dipercepat.

**Jawaban C.** RPO dihitung mundur dari waktu gangguan. 11.30 dikurangi sepuluh menit menghasilkan 11.20.

### Bab 19 — Menyatukan catatan setelah gangguan

Ada lima baris sumber dan empat nomor unik. P02 muncul dua kali tetapi hanya dihitung satu kali. P01, P02, dan P03 dapat dikonfirmasi. P04 menjadi satu kasus terbuka untuk diperiksa koordinator. Jangan menambahkannya ke penerima sertifikat sebelum verifikasi.

**Jawaban A.** Duplikasi dihitung sekali, sedangkan identitas yang belum cocok tetap dicatat terpisah sampai ada keputusan.

### Bab 20 — Proyek akhir · Hari seminar tanpa portal

08.10 — Koordinator mengaktifkan pencatatan terbatas dengan nomor peserta dan status. Petugas menyimpan lembar di meja terawasi. 08.16 — Penghubung TI melaporkan pesan terpisah. Pengumuman kepada peserta berbunyi “Registrasi sementara dilakukan di meja panitia. Kami tidak meminta unggahan identitas lewat pesan, silakan konfirmasi di meja informasi.”\n\n08.34 — Waktu pulih 24 menit, melewati RTO empat menit. Titik data berjarak 15 menit, melewati RPO lima menit. Terdapat 36 + 18 − 4 = 50 nomor unik. Dua menunggu verifikasi sehingga 48 terkonfirmasi. Periksa juga kemungkinan perubahan yang belum tercakup antara 07.55 dan 08.10.\n\nKoordinator menugaskan tim TI menguji pemulihan ulang minggu depan. Petugas registrasi memeriksa dua nomor terbuka sebelum sertifikat diterbitkan. Catat waktu hasil uji, ketepatan versi salinan, dan jumlah konflik tersisa sebagai bukti perbaikan.

**Jawaban B.** Kriteria layanan mencakup keberhasilan menyimpan. Pukul 08.28 hanya menunjukkan halaman sudah dapat dibuka. Pukul 07.55 berkaitan dengan titik data, bukan waktu layanan kembali bekerja.
