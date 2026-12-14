import type { Chapter } from "./cyber";
export const unit3: Chapter[] = [
  {
    id: "alur",
    title: "Memetakan perjalanan data",
    goal: "Menggambar aliran data dan menemukan pihak yang bertanggung jawab di setiap tahap.",
    concept:
      "Formulir seminar hanya terlihat sebagai satu halaman. Di belakangnya, informasi bisa berpindah melalui beberapa aplikasi, orang, dan perangkat. Peta aliran data membantu panitia menjelaskan perjalanan itu dengan bahasa yang sama.",
    first: "Beri arti pada kotak dan panah",
    a: "Gambar kotak untuk tempat data disimpan atau diolah. Gunakan panah untuk menunjukkan perpindahannya. Pada setiap panah tulis jenis informasi yang melintas. Sebuah panah bertuliskan “nama dan status hadir” memberi lebih banyak informasi daripada panah bertuliskan “data peserta”.",
    b: "Bedakan tempat penyimpanan dari orang yang bertugas. Panitia sertifikat mungkin hanya menerima berkas sementara. Penyimpanan utamanya masih ada di akun organisasi. Jika file perlu dikoreksi, pemilik sumber utama harus tahu agar koreksi tidak hilang pada ekspor berikutnya.",
    second: "Perhatikan pergantian tanggung jawab",
    c: "Ketika data berpindah dari sistem kampus ke penyedia cetak, aturan pengelolaan bisa berubah. Itulah contoh batas kepercayaan. Tanyakan apa yang diterima pihak luar, bagaimana mereka mengonfirmasi penerimaan, siapa yang boleh mengakses, dan kapan salinannya akan ditinjau untuk dihapus.",
    d: "Peta yang berguna juga memuat jalur keluar yang jarang dibicarakan. Hasil cetak, tangkapan layar rapat, salinan ke ponsel, dan arsip lampiran bisa tetap ada ketika folder utama sudah dibersihkan. Ajak orang yang mengerjakan tugas sehari-hari untuk mengoreksi gambar awalmu.",
    example:
      "Tim konsumsi membutuhkan jumlah porsi. Panitia awalnya mengirim lembar pendaftaran lengkap. Setelah memetakan alur, mereka mengganti kiriman itu dengan rekap jumlah yang benar-benar dibutuhkan.",
    practice:
      "Gambar jalur dari formulir ke registrasi, sertifikat, dan konsumsi. Tuliskan informasi minimum pada setiap panah dan beri tanda pada bagian yang melibatkan penyedia eksternal.",
    solution:
      "Formulir menuju registrasi membawa nomor peserta dan nama. Registrasi mengirim nama yang sudah dikonfirmasi kepada tim sertifikat. Tim konsumsi menerima jumlah per kategori yang diperlukan. Bila katering dikelola pihak luar, tandai batas itu dan sebutkan siapa yang menyetujui rekap.",
    question:
      "Apa yang paling membantu untuk menilai apakah kiriman ke percetakan berlebihan?",
    options: [
      "Merek laptop koordinator",
      "Jumlah anggota panitia",
      "Daftar kolom yang dikirim beserta tujuan cetak",
    ],
    correct: 2,
    why: "Tujuan dan isi kiriman memungkinkan tim memeriksa kebutuhan setiap kolom.",
    source: "privacy",
  },
  {
    id: "web",
    title: "Keamanan web dan batas HTTPS",
    goal: "Menjelaskan apa yang dilindungi selama kunjungan ke situs serta cara memastikan tujuan yang benar.",
    concept:
      "Saat kamu membuka halaman, browser dan layanan web bertukar permintaan serta jawaban. HTTPS menggunakan TLS untuk melindungi komunikasi selama perjalanan. Identitas nama situs dan kepantasan isi situs merupakan dua pertanyaan yang perlu dinilai secara terpisah.",
    first: "Tiga tempat yang berbeda",
    a: "Di perangkat, peserta mengetik nama dan alamat email. Dalam perjalanan, browser mengirim informasi melalui koneksi terlindungi. Di tujuan, layanan menerima informasi untuk mengolahnya. Jika kamu membedakan tiga tahap ini, kamu dapat menjelaskan mengapa keamanan koneksi saja belum cukup untuk melindungi seluruh proses.",
    b: "TLS membantu menjaga kerahasiaan dan keutuhan komunikasi serta memungkinkan browser memeriksa identitas server untuk nama domain yang dituju. Browser menggunakan sertifikat dalam pemeriksaan tersebut. Jika muncul peringatan sertifikat, hentikan proses dan minta pengelola memeriksa layanan sebelum memasukkan data.",
    second: "Alamat yang benar tetap penting",
    c: "Bayangkan sebuah surat sampai tanpa dibuka siapa pun, tetapi sejak awal ditujukan ke kantor yang salah. Begitu juga koneksi yang terlindungi tetap bisa mengantar data ke layanan yang tidak kamu maksud. Gunakan tautan dari halaman resmi kampus yang sebelumnya sudah dikenal dan cocokkan penyelenggaranya.",
    d: "Setelah formulir terkirim, keputusan tentang penyimpanan dan pembagian data berada pada pengelola layanan. Baca penjelasan tujuan, periksa apakah kolom yang diminta wajar, dan hubungi penyelenggara jika ada perbedaan dengan pengumuman. Jangan meneruskan peringatan browser kepada peserta sebagai sesuatu yang boleh diabaikan.",
    example:
      "Seorang peserta menemukan dua formulir HTTPS untuk satu acara. Satu muncul dari pengumuman resmi. Yang lain dikirim lewat pesan yang belum dikonfirmasi dan meminta foto kartu identitas tambahan.",
    practice:
      "Buat jawaban singkat untuk peserta tersebut. Jelaskan fungsi HTTPS, cara memilih formulir, dan apa yang sebaiknya dilakukan dengan permintaan foto tambahan.",
    solution:
      "HTTPS membantu melindungi komunikasi dengan alamat yang dibuka. Mulailah dari pengumuman resmi dan konfirmasi perubahan kepada panitia melalui kontak terpisah. Tunda pemberian foto sampai tujuan dan kewenangan pengumpulnya jelas.",
    question: "Kesimpulan apa yang bisa diambil dari koneksi HTTPS yang valid?",
    options: [
      "Koneksi ke nama situs tersebut dilindungi TLS",
      "Penyelenggara pasti berasal dari kampus",
      "Data akan otomatis dihapus seusai acara",
    ],
    correct: 0,
    why: "TLS melindungi saluran komunikasi. Identitas penyelenggara dan kebijakan penyimpanan masih perlu dikonfirmasi.",
    source: "tls",
  },
  {
    id: "enkripsi",
    title: "Enkripsi saat data bergerak dan tersimpan",
    goal: "Memilih perlindungan yang sesuai dengan keadaan data dan menjelaskan pentingnya pemulihan.",
    concept:
      "Enkripsi mengubah informasi menjadi bentuk yang tidak mudah dibaca tanpa kunci yang sesuai. Dekripsi mengembalikan informasi itu agar dapat dipakai. Kunci perlu dikelola dengan hati-hati karena akses sah ke kunci juga menentukan apakah pemilik dapat memulihkan datanya.",
    first: "Satu berkas, beberapa keadaan",
    a: "Ketika dokumen tersimpan di penyimpanan laptop, enkripsi perangkat membantu menjaga isi media penyimpanan pada kondisi terkunci yang sesuai. Ketika dokumen dikirim ke layanan, perlindungan koneksi seperti TLS bekerja selama pengiriman. Ketika dokumen sedang dibuka, pengguna yang berwenang perlu melihat isinya untuk bekerja.",
    b: "Perhatikan batasnya. Layar yang menampilkan daftar hadir masih dapat terlihat dari kursi belakang. Ekspor ke format lain dapat menciptakan salinan dengan perlindungan berbeda. Karena itu petugas perlu menata layar, menutup dokumen saat berpindah tugas, dan menyimpan versi kerja hanya di lokasi yang disetujui.",
    second: "Siapa yang bisa memulihkan data?",
    c: "Pada sistem simetris, kunci rahasia yang sama berperan dalam enkripsi dan dekripsi. Sistem asimetris menggunakan pasangan kunci publik dan privat dengan peran yang berkaitan. Dalam kegiatan biasa, pilih layanan dan perangkat yang dikelola dengan baik. Tidak perlu membuat mekanisme kriptografi sendiri untuk berlatih konsep ini.",
    d: "Diskusikan apa yang terjadi saat penanggung jawab berhalangan. Siapa pengelola pemulihan yang disetujui organisasi? Apakah ada petunjuk resmi jika perangkat rusak? Dokumentasikan jalur bantuan dan kepemilikan tanpa menuliskan kunci atau kode pemulihan pada lembar kerja kelompok.",
    example:
      "Laptop registrasi sudah memakai enkripsi penyimpanan. Saat rapat, daftar peserta justru ikut tampil di proyektor karena panitia membagikan seluruh layar.",
    practice:
      "Buat tiga baris untuk kondisi tersimpan, dikirim, dan ditampilkan. Tulis satu tindakan perlindungan dan satu batasnya pada setiap baris.",
    solution:
      "Tersimpan — enkripsi perangkat membantu saat perangkat terkunci. Dikirim — HTTPS melindungi perjalanan ke layanan terpilih. Ditampilkan — bagikan hanya jendela presentasi dan gunakan data rekaan. Perlindungan dua tahap pertama tidak menyembunyikan teks yang sudah ditampilkan.",
    question:
      "Apa keputusan paling relevan untuk mencegah kejadian di proyektor terulang?",
    options: [
      "Memindahkan berkas ke folder lain sesudah rapat",
      "Menampilkan hanya jendela presentasi yang sudah ditinjau",
      "Mengganti nama berkas menjadi rahasia",
    ],
    correct: 1,
    why: "Risiko muncul ketika informasi terlihat oleh penonton. Batasi apa yang ditampilkan sejak awal.",
    source: "devices",
  },
  {
    id: "integritas",
    title: "Hash, versi, dan keaslian dokumen",
    goal: "Membedakan bukti bahwa isi sama dari bukti mengenai siapa yang menyetujui isi tersebut.",
    concept:
      "Fungsi hash kriptografis menghasilkan ringkasan berukuran tetap dari data masukan. Untuk fungsi yang sama, berkas dengan isi biner yang sama menghasilkan nilai yang sama. Perbedaan nilai menunjukkan adanya perbedaan data. Penyebab perbedaan tetap perlu ditelusuri.",
    first: "Berkas yang tampak sama bisa berbeda",
    a: "Dua PDF menampilkan teks jadwal yang sama. Salah satunya diekspor ulang dari aplikasi yang menambahkan informasi waktu pembuatan. Nilai hash dapat berubah walaupun pembaca melihat tampilan yang sama. Karena itu, kesimpulan yang tepat adalah isi berkas digital berbeda. Menyimpulkan bahwa jadwal sengaja diubah membutuhkan bukti lain.",
    b: "Nilai pembanding perlu berasal dari sumber yang dapat dipercaya. Jika tim tidak tahu siapa yang menyediakan nilai acuan, kecocokan hanya menjawab pertanyaan yang terbatas. Catat nama versi, waktu persetujuan, dan lokasi penerbitan agar petugas tahu berkas mana yang menjadi rujukan.",
    second: "Membedakan fungsi alat",
    c: "Enkripsi membantu menjaga kerahasiaan. Hash membantu membandingkan isi. Tanda tangan digital dapat membantu memeriksa asal dan keutuhan data bila identitas pemilik kunci serta proses verifikasinya dapat dipercaya. Gambar tanda tangan yang ditempel di halaman PDF tidak memiliki sifat pemeriksaan kriptografis yang sama.",
    d: "Untuk revisi sehari-hari, sejarah versi dan catatan persetujuan sering lebih mudah dipahami seluruh tim. Catat apa yang diubah dan siapa yang menyetujui. Dengan begitu, petugas yang menerima dua berkas dapat menelusuri alasan perubahan tanpa menebak dari nama seperti final-baru-revisi.",
    example:
      "Versi A dan B punya ringkasan berbeda. Koordinator mengonfirmasi bahwa versi B mengoreksi ruang seminar. Tim desain masih memegang versi A dan poster belum terbit.",
    practice:
      "Tulis keputusan untuk tim desain dalam tiga kalimat. Pisahkan hasil perbandingan, bukti persetujuan, dan tindakan yang diminta.",
    solution:
      "Nilai ringkasan A dan B berbeda sehingga kedua berkas tidak identik. Catatan persetujuan koordinator menyebut versi B sebagai koreksi ruang. Gunakan B untuk poster dan tandai A sebagai arsip agar tidak lagi dipilih sebagai versi kerja.",
    question:
      "Jika dua nilai hash berbeda dengan algoritme yang sama, apa yang pasti diketahui?",
    options: [
      "Pengirim kedua berniat buruk",
      "Perubahan pasti terlihat pada layar",
      "Data masukan berbeda",
    ],
    correct: 2,
    why: "Nilai yang berbeda membuktikan masukan berbeda, tanpa menjelaskan niat atau arti perubahannya.",
    source: "hash",
  },
];
