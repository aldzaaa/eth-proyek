import { foundations } from "./cyber-foundations";
import { unit3 } from "./cyber-unit-3";
import { unit4 } from "./cyber-unit-4";
import { unit5 } from "./cyber-unit-5";
export const references = {
  privacy: ["NIST Privacy Framework", "https://www.nist.gov/privacy-framework"],
  tls: [
    "MDN - Transport Layer Security",
    "https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/TLS",
  ],
  incident: [
    "NIST SP 800-61r3 - Incident Response",
    "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
  ],
  continuity: [
    "NIST SP 800-34r1 - Contingency Planning",
    "https://csrc.nist.gov/pubs/sp/800/34/r1/final",
  ],
  hash: [
    "NIST - Hash function",
    "https://csrc.nist.gov/glossary/term/hash_function",
  ],
  phone: [
    "FTC - Perlindungan ponsel",
    "https://consumer.ftc.gov/articles/how-protect-your-phone-hackers",
  ],
  devices: [
    "NIST - Securing Data and Devices",
    "https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/securing-data-devices",
  ],
  mfa: [
    "NIST - Multi-Factor Authentication",
    "https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/multi-factor-authentication",
  ],
  framework: [
    "NIST · Cybersecurity Framework",
    "https://www.nist.gov/cyberframework",
  ],
  phishing: [
    "FTC · Mengenali dan menghindari phishing",
    "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams",
  ],
  recovery: [
    "FTC · Memulihkan akun",
    "https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account",
  ],
};
type Lesson = {
  id: string;
  title: string;
  concept: string;
  example: string;
  practice: string;
  question: string;
  options: [string, string, string];
  correct: 0 | 1 | 2;
  why: string;
  source: keyof typeof references;
};
const introductory: Lesson[] = [
  {
    id: "tujuan",
    title: "Apa yang perlu dilindungi?",
    concept:
      "Keamanan siber punya tiga tujuan dasar. Kerahasiaan (confidentiality) berarti hanya orang yang berhak yang dapat melihat data. Integritas (integrity) berarti data tetap akurat dan perubahan dilakukan dengan izin. Ketersediaan (availability) berarti data dan layanan bisa dipakai saat dibutuhkan. Ketiganya sering disebut CIA triad.",
    example:
      "Kamu mengurus seminar kampus. Nomor HP peserta tersebar di grup umum, daftar hadir berubah tanpa persetujuan, lalu formulir tidak bisa dibuka saat registrasi. Ketiga kejadian ini masing-masing mengganggu kerahasiaan, integritas, dan ketersediaan.",
    practice:
      "Gambar tiga kolom dengan judul Rahasia, Akurat, dan Tersedia. Isi setiap kolom dengan satu hal yang ingin kamu jaga pada daftar peserta fiktif.",
    question:
      "Nama pada sertifikat berubah tanpa izin, tetapi file tetap bisa dibuka. Tujuan mana yang paling langsung terganggu?",
    options: ["Ketersediaan", "Integritas", "Kerahasiaan"],
    correct: 1,
    why: "Isi berkas berubah tanpa izin. Itu masalah integritas, meskipun akses ke berkas tetap lancar.",
    source: "framework",
  },
  {
    id: "risiko",
    title: "Menilai risiko sebelum acara",
    concept:
      "Aset adalah sesuatu yang bernilai, misalnya daftar peserta. Ancaman adalah kejadian yang bisa merugikan aset. Kelemahan adalah kondisi yang membuat kejadian itu lebih mungkin terjadi. Untuk menentukan prioritas, pertimbangkan kemungkinan kejadian dan besarnya dampak.",
    example:
      "Panitia menyimpan daftar hadir hanya di satu laptop. Laptop rusak adalah ancaman. Tidak ada salinan adalah kelemahan. Akibatnya, petugas mungkin tidak bisa memeriksa peserta saat pintu dibuka.",
    practice:
      "Bandingkan dua kejadian, yaitu kehilangan daftar hadir dan kehilangan salinan poster yang masih tersedia di situs acara. Beri nilai rendah, sedang, atau tinggi untuk dampaknya. Jelaskan mana yang akan kamu tangani lebih dahulu.",
    question:
      "Dalam contoh laptop tadi, kondisi mana yang bisa diperbaiki panitia sebelum acara?",
    options: [
      "Hanya ada satu salinan daftar hadir",
      "Tanggal seminar sudah diumumkan",
      "Peserta datang dari beberapa jurusan",
    ],
    correct: 0,
    why: "Membuat salinan yang terlindungi dan menguji pemulihannya mengurangi dampak jika laptop rusak.",
    source: "framework",
  },
  {
    id: "privasi",
    title: "Mengumpulkan data seperlunya",
    concept:
      "Mulai dengan tujuan yang jelas untuk setiap isian formulir. Kumpulkan data yang memang diperlukan, tentukan siapa yang mengelolanya dan kapan data perlu ditinjau untuk dihapus sesuai kebijakan kampus. Prinsip ini disebut minimisasi data.",
    example:
      "Untuk mengirim sertifikat digital, panitia membutuhkan nama yang akan dicetak dan alamat email tujuan. Alamat rumah tidak membantu proses itu. Menghilangkan kolom tersebut mengurangi jumlah informasi pribadi yang perlu dijaga.",
    practice:
      "Buat formulir di kertas dengan kolom nama, email, ukuran kaus, dan alamat rumah. Acara berlangsung daring tanpa merchandise. Coret kolom yang tidak diperlukan dan tulis tujuan dua kolom yang tersisa.",
    question:
      "Sponsor hanya ingin mengetahui jumlah peserta per jurusan. Apa yang paling sesuai untuk diberikan bila laporan tersebut diizinkan?",
    options: [
      "Semua jawaban formulir",
      "Daftar email tanpa nama",
      "Rekap jumlah tanpa identitas individu, dengan kelompok kecil digabung bila perlu",
    ],
    correct: 2,
    why: "Rekap memenuhi kebutuhan laporan. Menggabungkan kelompok yang sangat kecil membantu mengurangi kemungkinan seseorang dikenali.",
    source: "framework",
  },
  {
    id: "akses",
    title: "Membedakan identitas dan izin akses",
    concept:
      "Autentikasi memeriksa siapa yang masuk. Otorisasi menentukan apa yang boleh dilakukan setelah masuk. Prinsip hak akses minimum berarti setiap orang hanya memperoleh izin yang diperlukan untuk tugasnya, selama tugas itu berlangsung.",
    example:
      "Tim desain perlu membaca agenda untuk membuat poster. Petugas registrasi perlu mencatat kehadiran. Keduanya bisa masuk dengan akun masing-masing, tetapi hanya petugas registrasi yang perlu mengubah daftar hadir.",
    practice:
      "Buat tabel dengan baris Desain, Registrasi, dan Koordinator. Untuk kolom Agenda dan Daftar hadir, pilih izin tidak ada, baca, atau edit. Catat izin mana yang perlu dicabut setelah acara.",
    question: "Tim desain hanya perlu melihat jadwal. Izin apa yang cocok?",
    options: [
      "Edit semua folder",
      "Baca agenda saja",
      "Baca data kontak peserta",
    ],
    correct: 1,
    why: "Izin baca agenda cukup untuk membuat poster. Akses ke daftar peserta tidak mendukung tugas tersebut.",
    source: "framework",
  },
  {
    id: "akun",
    title: "Menjaga akun panitia",
    concept:
      "Gunakan kata sandi panjang dan berbeda untuk setiap layanan. Pengelola kata sandi membantu membuat dan menyimpan kata sandi unik. Autentikasi multifaktor (MFA) meminta bukti dari kategori lain, misalnya perangkat yang kamu miliki, selain kata sandi yang kamu ketahui.",
    example:
      "Setiap anggota memakai akun sendiri untuk mengakses folder bersama. Koordinator dapat mencabut akses satu anggota saat tugasnya selesai. Kode verifikasi dan kode pemulihan tetap dipegang pemilik akun.",
    practice:
      "Pada akun pribadimu, cari menu keamanan dan lihat apakah MFA tersedia. Tulis hanya status aktif atau belum aktif di catatan pribadi. Jangan mencatat kata sandi, kode, atau alamat pemulihan di lembar latihan.",
    question: "Kombinasi mana yang menggunakan dua faktor berbeda?",
    options: [
      "Kata sandi dan persetujuan di aplikasi autentikator pada perangkat terdaftar",
      "Kata sandi dan PIN yang dihafal",
      "Dua kata sandi berbeda",
    ],
    correct: 0,
    why: "Kata sandi merupakan sesuatu yang diketahui. Perangkat terdaftar merupakan sesuatu yang dimiliki. Dua rahasia yang dihafal masih satu kategori.",
    source: "phishing",
  },
  {
    id: "phishing",
    title: "Memeriksa pesan yang mendesak",
    concept:
      "Phishing adalah upaya menipu orang agar menyerahkan informasi atau melakukan tindakan yang merugikan. Desakan waktu, permintaan kode, dan lampiran tak terduga patut diperiksa. Logo atau nama pengirim saja belum cukup untuk memastikan keaslian.",
    example:
      "Menjelang seminar, sebuah pesan mengaku dari bagian akademik dan meminta verifikasi akun dalam sepuluh menit. Kamu bisa membuka portal kampus melalui alamat yang sudah dikenal dan menghubungi petugas melalui direktori resmi.",
    practice:
      "Susun satu kalimat untuk menanyakan kebenaran pemberitahuan kepada petugas melalui kanal resmi. Cukup sebutkan waktu dan isi umum pesan. Hindari menyertakan data pribadi atau kode.",
    question:
      "Di pesan itu tersedia nomor bantuan baru. Bagaimana cara memeriksanya?",
    options: [
      "Hubungi nomor yang ada di pesan",
      "Minta teman membuka lampirannya",
      "Cari kontak dari situs resmi kampus yang sudah dikenal",
    ],
    correct: 2,
    why: "Kontak yang didapat secara terpisah membantu memastikan bahwa kamu benar-benar berbicara dengan pihak kampus.",
    source: "phishing",
  },
  {
    id: "cadangan",
    title: "Menjaga perangkat dan salinan data",
    concept:
      "Pembaruan perangkat lunak membawa perbaikan keamanan. Aktifkan pembaruan otomatis bila tersedia. Untuk berkas penting, sediakan cadangan yang terlindungi dan terpisah. Sinkronisasi dapat ikut menyebarkan perubahan atau penghapusan, jadi periksa juga riwayat versi dan kemampuan pemulihan.",
    example:
      "Panitia mencoba memulihkan daftar hadir simulasi sehari sebelum seminar. Mereka menemukan bahwa versi yang tersimpan belum memuat perubahan terakhir. Uji coba memberi mereka waktu untuk memperbarui cadangan.",
    practice:
      "Gunakan dokumen baru berisi tiga nama rekaan. Simpan salinan di lokasi terpisah yang kamu kelola. Pulihkan ke folder latihan dengan nama baru, lalu cocokkan isinya. Biarkan berkas asli tetap utuh.",
    question: "Apa bukti paling kuat bahwa cadangan bisa digunakan?",
    options: [
      "Nama berkas mengandung kata final",
      "Salinan berhasil dipulihkan dan isinya sesuai",
      "Ikon sinkronisasi terlihat di layar",
    ],
    correct: 1,
    why: "Pemulihan yang diuji menunjukkan bahwa salinan dapat dibaca dan memuat versi yang dibutuhkan.",
    source: "phishing",
  },
  {
    id: "insiden",
    title: "Studi kasus - Akun mengirim pesan asing",
    concept:
      "Tanggap insiden mencakup mengenali masalah, membatasi dampak, memulihkan layanan, dan belajar dari kejadian. Pisahkan fakta dari dugaan. Catat waktu, gejala, dan tindakan yang sudah diambil. Untuk akun organisasi, segera koordinasikan penanganan dengan pengelola resmi.",
    example:
      "Pukul 08.10 dua peserta melaporkan pesan asing dari email panitia. Koordinator memberi tahu tim TI kampus melalui kanal resmi. Pemilik akun mengikuti proses pemulihan penyedia, mengganti kata sandi dari perangkat tepercaya, keluar dari sesi lain, dan memeriksa pengaturan pemulihan. Panitia memperingatkan penerima lewat kanal terpisah.",
    practice:
      "Buat laporan singkat dengan lima bagian, yaitu waktu, fakta, kemungkinan dampak, pihak yang dihubungi, dan cara memastikan layanan pulih. Contoh fakta adalah dua laporan masuk. Penyebabnya masih perlu diperiksa. Tambahkan satu perbaikan untuk acara berikutnya.",
    question: "Setelah akses kembali, apa langkah yang paling lengkap?",
    options: [
      "Periksa pengaturan pemulihan dan penerusan email, beri tahu penerima, lalu dokumentasikan kejadian",
      "Langsung lanjutkan acara karena akun bisa dibuka",
      "Hapus semua catatan kejadian",
    ],
    correct: 0,
    why: "Akses yang kembali baru satu bagian pemulihan. Pemeriksaan pengaturan, komunikasi, dan catatan membantu melindungi penerima serta mencegah kejadian berulang.",
    source: "recovery",
  },
];

export type Chapter = Lesson & (typeof foundations)[number];
const sources: Partial<Record<string, Lesson["source"]>> = {
  privasi: "privacy",
  akun: "mfa",
  cadangan: "devices",
};
export const lessons: Chapter[] = [
  ...introductory.map((l) => {
    const extra = foundations.find((x) => x.id === l.id);
    if (!extra) throw new Error("Bab belum lengkap: " + l.id);
    return { ...l, ...extra, source: sources[l.id] ?? l.source };
  }),
  ...unit3,
  ...unit4,
  ...unit5,
];
export const units = [
  "Fondasi dan risiko",
  "Perlindungan akun",
  "Web dan kriptografi",
  "Perangkat dan layanan",
  "Pemulihan dan proyek akhir",
];
