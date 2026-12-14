import type { Chapter } from "./cyber";
export const unit5: Chapter[] = [
  {
    id: "kronologi",
    title: "Membaca kronologi dan kualitas bukti",
    goal: "Menyusun urutan waktu dari catatan yang berbeda tanpa mencampur pengamatan dengan dugaan.",
    concept:
      "Catatan aktivitas atau log menyimpan peristiwa yang dicatat suatu sistem. Contohnya, waktu pengiriman formulir, status proses, atau perubahan dokumen. Sebuah catatan menunjukkan apa yang direkam dalam cakupan tersebut. Ia belum tentu menjelaskan niat manusia atau akibat akhirnya.",
    first: "Samakan waktu sebelum membandingkan",
    a: "Pesan peserta berbunyi “sertifikat belum masuk pukul 09.15 WIB”. Catatan layanan menyebut “pengiriman dijadwalkan 02.12 UTC”. WIB tujuh jam lebih cepat daripada UTC sehingga waktu kedua setara 09.12 WIB pada tanggal yang sama. Jika waktu dekat tengah malam, perhatikan juga perubahan tanggal.",
    b: "Simpan nilai waktu asli dan hasil penyamaan di kolom berbeda. Bedakan waktu kejadian, waktu laporan diterima, dan waktu petugas mencatatnya. Ketiga waktu itu bisa berjarak beberapa menit. Jangan mengisi waktu yang hilang dengan perkiraan seolah-olah sudah pasti.",
    second: "Apa arti kata berhasil?",
    c: "Status masuk antrean berarti pekerjaan sudah diterima untuk diproses. Status dikirim dapat berarti sistem telah menyerahkan pesan ke tahap berikutnya. Kedua status itu belum menjamin penerima telah membaca pesan. Periksa arti status sesuai dokumentasi layanan dan jelaskan batas kesimpulan dalam laporan.",
    d: "Gunakan identitas rekaan saat belajar. Untuk pembahasan internal yang sah, bagikan hanya bagian yang relevan dan minta petugas berwenang menjaga catatan asli sesuai prosedur. Hindari menyalin alamat email peserta atau rincian akun ke percakapan umum.",
    example:
      "Pada 02.12 UTC sebuah pekerjaan masuk antrean. Pukul 09.15 WIB peserta melapor. Pukul 09.18 WIB petugas menerima konfirmasi bahwa proses pengiriman selesai. Semua waktu pada tanggal yang sama.",
    practice:
      "Urutkan tiga peristiwa dalam WIB, hitung selisih dari antrean ke konfirmasi, lalu tulis satu kesimpulan yang belum dapat dibuat.",
    solution:
      "09.12 masuk antrean, 09.15 laporan peserta, 09.18 konfirmasi proses. Selisih dari antrean ke konfirmasi enam menit. Belum ada bukti bahwa peserta telah menerima atau membaca sertifikat. Catatan ini juga tidak menjelaskan penyebab jeda.",
    question: "Peristiwa mana yang paling awal pada tanggal yang sama?",
    options: ["09.15 WIB", "02.12 UTC", "09.18 WIB"],
    correct: 1,
    why: "02.12 UTC ditambah tujuh jam menjadi 09.12 WIB. Bandingkan waktu setelah menyamakan zona.",
    source: "incident",
  },
  {
    id: "kelangsungan",
    title: "Menghitung target pemulihan layanan",
    goal: "Membedakan lamanya gangguan yang dapat diterima dari banyaknya perubahan data yang dapat hilang.",
    concept:
      "Dua ukuran membantu tim merencanakan pemulihan. Recovery Time Objective atau RTO adalah target waktu untuk mengembalikan fungsi yang disepakati setelah gangguan. Recovery Point Objective atau RPO menentukan seberapa jauh ke belakang titik data yang masih dapat diterima untuk pemulihan.",
    first: "Hitung dengan dua garis waktu",
    a: "Anggap layanan berhenti pukul 09.40. Dengan RTO 30 menit, fungsi registrasi yang ditentukan perlu siap paling lambat 10.10. Dengan RPO 15 menit, tim perlu bisa kembali ke keadaan data pukul 09.25 atau lebih baru. RTO melihat ke depan sejak gangguan. RPO melihat kembali ke titik data yang bisa dipulihkan.",
    b: "Misalnya salinan terakhir yang bisa dibaca berasal dari pukul 09.20. Jaraknya 20 menit sehingga target RPO terlewat lima menit, bahkan jika sistem sudah menyala lagi pukul 09.50. Jarak waktu itu menunjukkan rentang perubahan yang mungkin hilang. Jumlah baris yang terdampak masih perlu dihitung.",
    second: "Definisikan apa artinya pulih",
    c: "Sepakati langkah minimum yang harus bekerja. Contohnya, petugas berwenang dapat mencari nomor peserta, menandai hadir, lalu melihat hasilnya setelah halaman dibuka kembali. Jika layar awal saja yang terlihat, petugas belum tahu apakah perubahan benar-benar tersimpan.",
    d: "Pisahkan waktu memulai layanan pengganti dari waktu pulihnya layanan utama. Formulir kertas dapat menjaga antrean berjalan, tetapi apakah itu memenuhi RTO bergantung pada definisi fungsi yang disepakati. Catat kedua waktu supaya laporan tidak menutupi pekerjaan rekonsiliasi yang tersisa.",
    example:
      "Dalam simulasi kedua, gangguan terjadi 13.00, salinan terakhir 12.55, dan aplikasi kembali bisa menyimpan data 13.26. Target RTO 20 menit dan RPO 10 menit.",
    practice:
      "Hitung jarak titik data serta waktu pemulihan. Jelaskan target yang tercapai dan usulkan perbaikan yang langsung menyasar target yang gagal.",
    solution:
      "Jarak titik data lima menit sehingga RPO sepuluh menit tercapai. Waktu pemulihan 26 menit sehingga RTO terlewat enam menit. Uraikan waktu mencari petugas, menyiapkan perangkat, dan menguji aplikasi agar tim tahu tahap yang perlu dipercepat.",
    question:
      "Jika gangguan terjadi 11.30 dengan RPO sepuluh menit, titik data paling lama yang masih memenuhi target adalah pukul berapa?",
    options: ["11.40", "11.10", "11.20"],
    correct: 2,
    why: "RPO dihitung mundur dari waktu gangguan. 11.30 dikurangi sepuluh menit menghasilkan 11.20.",
    source: "continuity",
  },
  {
    id: "rekonsiliasi",
    title: "Menyatukan catatan setelah gangguan",
    goal: "Menangani duplikasi, konflik, dan entri yang belum diketahui tanpa menimpa catatan utama secara sembarangan.",
    concept:
      "Selama layanan tidak tersedia, petugas mungkin mencatat kehadiran di tempat lain. Saat layanan pulih, dua sumber bisa berisi informasi berbeda. Rekonsiliasi adalah proses membandingkan, menjelaskan perbedaan, lalu menyepakati catatan yang layak digunakan.",
    first: "Gunakan pembeda yang stabil",
    a: "Nama bisa sama, berubah ejaan, atau tertulis sebagian. Gunakan nomor peserta yang telah disepakati sebagai pembeda utama selama aturan acara menganggapnya unik. Pastikan nomor tetap memiliki format yang benar. Nomor 007 bisa berubah menjadi 7 ketika dibuka sebagai angka dalam aplikasi lembar kerja.",
    b: "Buat salinan kerja yang diizinkan dan pertahankan sumber awal untuk peninjauan sesuai kebijakan. Kelompokkan entri menjadi cocok, baru, ganda, atau bertentangan. Jangan langsung menggabungkan dua catatan hanya karena namanya sama. Tunjuk petugas untuk menyelesaikan kasus yang memerlukan konfirmasi.",
    second: "Periksa hasil sebelum dipakai",
    c: "Catat jumlah baris awal, jumlah peserta unik, konflik tersisa, dan perubahan yang disetujui. Jumlah baris yang cocok dengan perkiraan belum membuktikan bahwa orang yang tepat telah tercatat. Lakukan pemeriksaan contoh untuk setiap kategori, terutama setelah koreksi manual.",
    d: "Jika keputusan punya konsekuensi bagi peserta, misalnya kelayakan menerima sertifikat, beri kesempatan koreksi melalui kanal resmi. Simpan alasan keputusan seperlunya. Sesudah proses selesai, kelola lembar sementara sesuai jadwal penyimpanan agar salinan sensitif tidak tertinggal di meja.",
    example:
      "Sistem mencatat P01 dan P02 hadir. Kertas mencatat P02, P03, dan P04 hadir. Daftar pendaftar resmi hanya memuat P01, P02, dan P03.",
    practice:
      "Hitung jumlah baris sumber, jumlah nomor unik, dan jumlah hadir yang dapat dikonfirmasi jika catatan kertas sah untuk pendaftar yang cocok. Tentukan nasib P04.",
    solution:
      "Ada lima baris sumber dan empat nomor unik. P02 muncul dua kali tetapi hanya dihitung satu kali. P01, P02, dan P03 dapat dikonfirmasi. P04 menjadi satu kasus terbuka untuk diperiksa koordinator. Jangan menambahkannya ke penerima sertifikat sebelum verifikasi.",
    question:
      "Mengapa lima baris tadi tidak sama dengan lima peserta yang dikonfirmasi?",
    options: [
      "Ada satu nomor ganda dan satu nomor yang masih perlu diverifikasi",
      "Catatan kertas selalu salah",
      "Semua nomor yang muncul dua kali harus dibuang seluruhnya",
    ],
    correct: 0,
    why: "Duplikasi dihitung sekali, sedangkan identitas yang belum cocok tetap dicatat terpisah sampai ada keputusan.",
    source: "continuity",
  },
  {
    id: "proyek",
    title: "Proyek akhir · Hari seminar tanpa portal",
    goal: "Menggabungkan pencegahan, keputusan saat gangguan, pemulihan, dan evaluasi ke dalam satu rencana yang dapat diuji.",
    concept:
      "Jalankan simulasi diskusi selama 30–45 menit. Kamu boleh bekerja sendiri atau dalam kelompok. Gunakan kertas dan data rekaan. Pilih koordinator, petugas registrasi, penghubung TI, dan pencatat. Jika belajar sendiri, tulis jawaban singkat dari sudut pandang tiap peran sebelum melanjutkan ke tahap berikutnya.",
    first: "Putaran pertama · Persiapan dan keputusan awal",
    a: "Acara diikuti 120 peserta rekaan. Pintu dibuka pukul 08.00 WIB. Registrasi digital ditargetkan pulih dalam 20 menit setelah gangguan. Titik data yang dapat diterima paling lama sepuluh menit sebelum gangguan. Tim memiliki lembar cadangan bernomor dan satu ruang penyimpanan terbatas. Tentukan data minimum yang boleh terlihat di meja dan siapa yang memegang lembar sementara.",
    b: "Pukul 08.10 portal berhenti menerima perubahan. Versi terakhir yang dapat dipulihkan bertanda 07.55. Relawan menyarankan mengirim seluruh daftar kontak ke grup agar pemeriksaan lebih cepat. Putuskan usulan itu dan tulis instruksi alternatif. Siapkan pengumuman dua kalimat kepada peserta tanpa menebak penyebab gangguan.",
    second: "Putaran kedua · Tekanan dan pemulihan",
    c: "Pukul 08.16 seorang peserta menerima pesan yang meminta unggahan identitas untuk mempercepat antrean. Tim belum pernah mengumumkan permintaan tersebut. Pisahkan laporan pesan dari gangguan portal sampai ada bukti yang menghubungkannya. Tentukan siapa yang menghubungi TI dan siapa yang memberi pengumuman melalui kanal yang dikenal.",
    d: "Pukul 08.28 halaman portal bisa dibuka, namun uji penyimpanan baru berhasil pukul 08.34. Saat menyatukan catatan, ada 36 nomor unik yang terkonfirmasi di portal dan 18 nomor unik pada kertas. Empat nomor kertas sudah ada di portal. Dua nomor kertas lainnya belum cocok dengan daftar resmi. Semua sisanya sah. Hitung hasil dan tulis pekerjaan yang masih terbuka.",
    example:
      "Koordinator meminta tiga hasil rapat. Pertama, kronologi dengan waktu dan pemilik tindakan. Kedua, tabel target dibanding hasil aktual. Ketiga, rencana perbaikan yang dapat diuji sebelum seminar berikutnya. Nilai setiap hasil dari bukti yang disertakan.",
    practice:
      "Buat laporan satu halaman. Beri satu poin untuk masing-masing unsur berikut — data minimum, keputusan jalur pengganti, komunikasi peserta, perhitungan RTO, perhitungan RPO, rekonsiliasi, pemilik tugas, dan jadwal uji ulang. Bila ada unsur kosong, lengkapi sebelum membandingkan dengan contoh.",
    solution:
      "08.10 — Koordinator mengaktifkan pencatatan terbatas dengan nomor peserta dan status. Petugas menyimpan lembar di meja terawasi. 08.16 — Penghubung TI melaporkan pesan terpisah. Pengumuman kepada peserta berbunyi “Registrasi sementara dilakukan di meja panitia. Kami tidak meminta unggahan identitas lewat pesan, silakan konfirmasi di meja informasi.”\\n\\n08.34 — Waktu pulih 24 menit, melewati RTO empat menit. Titik data berjarak 15 menit, melewati RPO lima menit. Terdapat 36 + 18 − 4 = 50 nomor unik. Dua menunggu verifikasi sehingga 48 terkonfirmasi. Periksa juga kemungkinan perubahan yang belum tercakup antara 07.55 dan 08.10.\\n\\nKoordinator menugaskan tim TI menguji pemulihan ulang minggu depan. Petugas registrasi memeriksa dua nomor terbuka sebelum sertifikat diterbitkan. Catat waktu hasil uji, ketepatan versi salinan, dan jumlah konflik tersisa sebagai bukti perbaikan.",
    question:
      "Tim ingin menyatakan layanan digital pulih pukul 08.28. Bagaimana menilainya jika fungsi minimum mencakup penyimpanan kehadiran?",
    options: [
      "Setujui karena halaman awal sudah tampil",
      "Gunakan 08.34 karena fungsi wajib baru terbukti saat itu",
      "Gunakan 07.55 karena itu waktu data terakhir",
    ],
    correct: 1,
    why: "Kriteria layanan mencakup keberhasilan menyimpan. Pukul 08.28 hanya menunjukkan halaman sudah dapat dibuka. Pukul 07.55 berkaitan dengan titik data, bukan waktu layanan kembali bekerja.",
    source: "incident",
  },
];
