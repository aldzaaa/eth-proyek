import type { Chapter } from "./cyber";
export const unit4: Chapter[] = [
  {
    id: "cloud",
    title: "Berbagi berkas di penyimpanan awan",
    goal: "Merancang ruang kerja tim dengan batas pembaca, penyunting, dan jangka waktu akses yang jelas.",
    concept:
      "Penyimpanan awan memudahkan banyak orang bekerja pada satu sumber. Tantangan utamanya bagi panitia adalah menentukan bagian mana yang boleh tersebar, siapa pemilik dokumen, dan apa yang terjadi setelah pengurus berganti.",
    first: "Pilih ruang berdasarkan pembaca",
    a: "Buat ruang terpisah untuk materi publik, berkas kerja internal, dan dokumen terbatas. Poster yang sudah disetujui boleh masuk ruang publik. Catatan rapat mungkin hanya perlu dibaca panitia. Daftar kontak peserta tetap berada di ruang dengan penerima spesifik.",
    b: "Pertimbangkan perbedaan antara berbagi kepada akun tertentu dan berbagi kepada siapa saja yang memiliki tautan. Tautan mudah diteruskan ke luar grup. Izin hanya baca mengatur tindakan pada sumber, tetapi tidak menjamin penerima tidak membuat salinan informasi yang terlihat. Pilih sejak awal apa yang pantas dibagikan.",
    second: "Selesaikan pekerjaan tanpa meninggalkan salinan liar",
    c: "Gunakan satu lokasi yang ditunjuk untuk versi kerja dan tautkan ke sana dari agenda rapat. Hindari rangkaian lampiran yang membuat tiap orang memiliki versi berbeda. Jika ekspor memang diperlukan, beri label tujuan, penerima, dan batas penggunaan pada catatan tim.",
    d: "Pada akhir periode, periksa kepemilikan berkas, penerima luar, dan akses yang masih aktif. Gunakan mekanisme pengalihan yang disediakan organisasi. Konfirmasikan pengurus baru dapat membuka dokumen yang diperlukan sebelum melepas akses lama. Catat pengecualian, misalnya laporan yang masih ditinjau bendahara.",
    example:
      "Pembicara meminta materi publik dan daftar pertanyaan peserta. Lembar pertanyaan asli juga memuat alamat email serta catatan internal moderator.",
    practice:
      "Rancang berkas khusus pembicara. Sebutkan kolom yang ditampilkan, izin yang diberikan, dan kapan akses ditinjau.",
    solution:
      "Kirim dokumen baru berisi tema dan pertanyaan yang telah diperiksa agar identitas peserta tidak ikut terbawa. Berikan izin baca kepada akun pembicara yang disepakati. Moderator meninjau akses setelah sesi tanya jawab selesai.",
    question: "Bagaimana memenuhi permintaan pembicara dengan data minimum?",
    options: [
      "Buat salinan terkurasi tanpa identitas dan catatan internal",
      "Berikan akses baca ke seluruh lembar asli",
      "Sembunyikan kolom email dalam dokumen asli dan bagikan dokumen itu",
    ],
    correct: 0,
    why: "Dokumen terpisah membatasi informasi sejak awal. Menyembunyikan tampilan kolom belum menghapus isinya.",
    source: "privacy",
  },
  {
    id: "ponsel",
    title: "Ponsel, izin aplikasi, dan perangkat hilang",
    goal: "Menilai kebutuhan izin aplikasi dan menyusun urutan tindakan jika perangkat tidak ditemukan.",
    concept:
      "Ponsel panitia berfungsi sebagai kamera, pusat komunikasi, dan alat persetujuan masuk. Hilangnya satu ponsel dapat mengganggu beberapa tugas sekaligus. Untuk memahami dampaknya, pisahkan data yang tersimpan pada perangkat dari layanan yang bergantung padanya.",
    first: "Berikan izin sesuai fitur",
    a: "Aplikasi pemindai tiket mungkin membutuhkan kamera saat pemindaian berlangsung. Akses kontak atau lokasi terus-menerus membutuhkan alasan tersendiri. Baca penjelasan fitur, pilih cakupan terkecil yang tetap berguna, dan pertimbangkan alternatif resmi jika aplikasi meminta izin yang tidak bisa dijelaskan.",
    b: "Gunakan kunci layar yang kuat dan sesuaikan pratinjau notifikasi saat layar terkunci. Jadwalkan pembaruan perangkat serta tinjau aplikasi yang tidak lagi dibutuhkan usai acara. Perangkat pribadi mencampur konteks organisasi dengan kehidupan pribadi, jadi sepakati terlebih dahulu jenis data yang boleh disimpan di sana.",
    second: "Rencanakan hari ketika ponsel tidak tersedia",
    c: "Tentukan kontak pengelola yang bisa dijangkau dari perangkat lain. Jika ponsel hilang, gunakan panduan resmi penyedia dan tim TI untuk melindungi akun terkait. Sampaikan waktu terakhir perangkat terlihat, layanan organisasi yang digunakan, dan apakah perangkat terkunci sejauh yang diketahui.",
    d: "Sesuaikan tindakan dengan kepemilikan perangkat. Untuk perangkat kampus, ikuti arahan pengelola sebelum mengambil keputusan yang dapat menghapus informasi. Sambil menunggu, alihkan pekerjaan ke petugas yang telah memiliki izin sendiri. Hindari memberikan kode pemulihan pribadi kepada relawan pengganti.",
    example:
      "Petugas tiket kehilangan ponselnya saat istirahat. Antrean mulai panjang dan pemindai hanya tersedia pada satu perangkat cadangan milik panitia.",
    practice:
      "Susun dua jalur tindakan paralel. Tentukan apa yang dilakukan pemilik ponsel dan apa yang dilakukan koordinator registrasi dalam sepuluh menit pertama simulasi.",
    solution:
      "Pemilik melapor ke koordinator dan petugas TI, lalu mengikuti proses perlindungan perangkat resmi. Koordinator mengatur petugas pengganti yang berwenang dengan perangkat cadangan. Pencatat menyimpan waktu laporan dan daftar layanan yang perlu ditinjau.",
    question:
      "Aplikasi hanya dipakai memindai tiket. Izin mana yang paling mudah dijelaskan?",
    options: [
      "Akses semua kontak setiap saat",
      "Kamera saat fitur pemindai dipakai",
      "Lokasi sepanjang hari",
    ],
    correct: 1,
    why: "Kamera mendukung fungsi pemindaian. Izin lain perlu tujuan tersendiri.",
    source: "phone",
  },
  {
    id: "pemasok",
    title: "Menilai layanan pihak ketiga",
    goal: "Membandingkan dua penyedia berdasarkan kebutuhan data, kelangsungan layanan, dan pembagian tanggung jawab.",
    concept:
      "Menggunakan layanan luar memindahkan sebagian pekerjaan teknis kepada penyedia. Panitia tetap perlu menentukan data yang dikirim, orang yang dapat mengubah pengaturan, dan langkah yang diambil jika layanan bermasalah.",
    first: "Ubah janji menjadi pertanyaan",
    a: "Sebuah penyedia menyatakan layanannya aman. Minta penjelasan yang relevan untuk tugasmu. Apakah admin dapat membatasi akses per peran? Apakah tim dapat mengambil kembali data dalam format yang bisa dibaca? Bagaimana cara melaporkan kejadian mendesak, dan siapa yang akan menerima pemberitahuan?",
    b: "Bedakan kemampuan yang tersedia dari pengaturan yang benar-benar digunakan. Layanan mungkin mendukung akun per petugas, tetapi paket yang dipilih hanya menyediakan satu akun. Catat batas paket dan siapa yang bertanggung jawab menyiapkan fitur sebelum peserta mendaftar.",
    second: "Rencanakan cara keluar sebelum masuk",
    c: "Bayangkan acara selesai dan kontrak berakhir besok. Tim perlu mengambil laporan yang diizinkan, memastikan salinan dapat dibuka, dan memahami apa yang terjadi pada data setelah akun dinonaktifkan. Tanyakan juga bagaimana permintaan koreksi peserta dapat diteruskan saat layanan sudah tidak dipakai.",
    d: "Berikan penilaian berdasarkan bukti. Tandai informasi sebagai sudah dikonfirmasi, perlu diperiksa, atau tidak tersedia. Jangan memberi nilai bagus pada pertanyaan yang belum terjawab hanya karena tampilan layanan terlihat meyakinkan. Gunakan data fiktif bila pengelola mengizinkan demonstrasi.",
    example:
      "Layanan A menyediakan ekspor dan bantuan pada jam kerja. Layanan B menyediakan bantuan akhir pekan, tetapi kemampuan ekspornya belum terkonfirmasi. Seminar berlangsung Sabtu pagi.",
    practice:
      "Tulis dua pertanyaan penentu untuk masing-masing layanan dan satu syarat agar pilihan bisa disetujui.",
    solution:
      "Untuk A, tanyakan prosedur darurat Sabtu dan apakah ekspor bisa digunakan tanpa internet. Untuk B, tanyakan format ekspor dan kapan salinan tersedia. Pilih hanya setelah simulasi membuktikan registrasi tetap dapat berjalan sesuai batas gangguan yang disepakati.",
    question: "Bagaimana menilai fitur ekspor yang belum pernah dikonfirmasi?",
    options: [
      "Anggap tersedia karena paketnya mahal",
      "Anggap tidak relevan selama formulir masih bisa dibuka",
      "Tandai belum diketahui dan minta bukti sebelum keputusan",
    ],
    correct: 2,
    why: "Ketidakpastian perlu dijelaskan supaya tim dapat menentukan apakah risiko tersisa bisa diterima.",
    source: "framework",
  },
  {
    id: "malware",
    title: "Mengenali gangguan perangkat",
    goal: "Membedakan gejala dari diagnosis dan memilih langkah aman saat perangkat kerja menunjukkan perilaku tidak biasa.",
    concept:
      "Malware adalah perangkat lunak yang dirancang untuk menimbulkan dampak merugikan. Ransomware dapat membuat data tidak dapat digunakan dan disertai tuntutan pembayaran. Gejala seperti aplikasi macet atau berkas gagal dibuka juga dapat disebabkan masalah biasa. Satu gejala jarang cukup untuk menyimpulkan penyebab.",
    first: "Mulai dari hal yang terlihat",
    a: "Seorang petugas melapor bahwa seluruh dokumen tampak rusak. Tanyakan apa yang benar-benar terlihat, kapan terakhir perangkat berfungsi, dan pekerjaan apa yang sedang berlangsung. Catatan “tiga dokumen tidak bisa dibuka sejak pukul 10.20” lebih membantu daripada pernyataan bahwa semua data telah hilang.",
    b: "Bedakan dampak pada satu perangkat dari gangguan pada proses bersama. Tim lain mungkin masih dapat bekerja melalui jalur yang sudah disetujui. Minta koordinator mengumpulkan laporan pengguna dan menghubungi tim TI. Hindari mencoba membuka lebih banyak lampiran atau memasang alat perbaikan yang asalnya tidak jelas.",
    second: "Lindungi pekerjaan yang masih berjalan",
    c: "Jika muncul indikasi gangguan serius, hentikan penggunaan perangkat untuk pekerjaan sensitif dan ikuti prosedur isolasi organisasi bersama petugas yang berwenang. Jangan sambungkan media cadangan ke perangkat yang statusnya belum jelas. Simpan catatan dan biarkan tim TI menentukan proses pemeriksaan serta pemulihan yang tepat.",
    d: "Gunakan jalur pengganti yang sudah disiapkan. Tentukan siapa yang mencatat perubahan selama gangguan agar tidak terjadi duplikasi ketika sistem kembali. Setelah tim TI menyatakan layanan siap, lakukan uji fungsional dengan data rekaan sebelum memproses informasi peserta lagi.",
    example:
      "Laptop meja kedua menampilkan pesan tidak dikenal dan beberapa berkas tidak terbuka. Meja pertama masih bekerja. Petugas memiliki satu salinan cadangan yang disimpan terpisah.",
    practice:
      "Tulis satu laporan kepada tim TI dan satu instruksi singkat kepada relawan. Jangan menyatakan penyebab yang belum diperiksa.",
    solution:
      "Laporan TI — Pukul 10.20 WIB di meja dua, tiga dokumen gagal dibuka dan muncul pesan yang tidak dikenali. Penggunaan dihentikan, cadangan tetap terpisah. Instruksi relawan — Arahkan peserta ke meja satu dan catat antrean sesuai prosedur pengganti sampai ada arahan resmi.",
    question:
      "Apa respons pertama yang tepat terhadap gangguan mencurigakan pada perangkat organisasi?",
    options: [
      "Hentikan pekerjaan sensitif pada perangkat dan laporkan fakta kepada TI",
      "Segera pasang salinan cadangan di perangkat itu",
      "Umumkan bahwa seluruh penyimpanan pasti rusak",
    ],
    correct: 0,
    why: "Tim memerlukan laporan akurat dan salinan yang tetap terlindungi selama penyebabnya diperiksa.",
    source: "incident",
  },
];
