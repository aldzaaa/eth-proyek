# THE SOUL OF ETH-0
> *"Root access to knowledge. Zero fluff, pure competence."*

Dokumen ini adalah **jiwa dan kompas filosofis** platform ETH-0. Siapapun (developer, desainer, AI agent) yang membangun atau memelihara platform ini wajib menyelaraskan setiap baris kode, komponen UI, dan interaksi pengguna dengan prinsip-prinsip di bawah ini.

---

## 1. Identitas & Etos Komunitas (The ETH-0 Persona)
- **Nama:** ETH-0 (Ether-Zero / Genesis Block / Zero-Day / Root Origin).
- **Karakter:** Underground, tajam, modern, presisi tinggi, dan elegan. Bukan CTFd generik tahun 2015, melainkan arena modern untuk para *problem-solver* dan *security enthusiasts*.
- **Tone of Voice:** Singkat, padat, teknikal, ramah hacker, tanpa basa-basi korporat (*zero corporate fluff*). 
  - Contoh: Bukan *"Silakan periksa kembali kredensial Anda yang mungkin tidak sesuai"* melainkan *"Invalid Flag. 5s cooldown engaged."*

---

## 2. Filosofi Desain Visual: "Minimalist Clean Dark"
Desain ETH-0 bukan sekadar "dark mode biasa", melainkan estetika *stealth engineering* dengan kontras tinggi yang fungsional.

### A. Palet Warna (Color Discipline)
- **Void / Deep Canvas:** `#000000` (Pure Black) & `#09090b` (Deep Zinc) – memberikan kedalaman tak berujung.
- **Card & Surface:** `#121214` dengan border tegas `#27272a` (1px solid).
- **Typography:**
  - Primary: `#f4f4f5` (Zinc 100 - crisp, mudah dibaca).
  - Secondary / Muted: `#71717a` (Zinc 500) & `#a1a1aa` (Zinc 400).
- **Aksen Kemenangan (Solve Green):** `#10b981` (Emerald Neon) & `#22c55e` (Terminal Green) – digunakan khusus untuk flag solved, timer live, dan status positif.
- **Aksen Bahaya & Limit (Alert Red):** `#ef4444` (Crimson) – untuk cooldown, flag salah, dan penalti hint.
- **Aksen Kategori (Subtle Glows):** Aksen warna tipis per kategori (misal: Cyan untuk Web, Purple untuk Crypto, Amber untuk Reverse).

### B. Tipografi & Hierarki (Bold Typography UI)
- **Bold Typography Discipline:** Mengadopsi estetika tipografi dominan, tegas, dan berbobot teknis tinggi (*high visual impact*) ala platform developer modern (Linear/Vercel).
- **Headings & Hero Titles:** Sans-serif Extrabold (`font-extrabold` / `font-black`) dengan kerning rapat (`tracking-tighter` / `tracking-tight`) pada teks putih bersih (`text-white`) sebagai elemen visual utama.
- **Flags, Hashes, Points, Numbers, & Timers:** Monospace Bold (`font-mono font-bold`) kaku (Geist Mono / JetBrains Mono) untuk memberikan kesan terminal/komputasi presisi tinggi.
- **Hierarki Kontras & Body Text:** Teks pendukung dan deskripsi soal menggunakan warna muted (`text-zinc-400` / `text-zinc-500`) dengan berat reguler/medium agar tidak melelahkan mata.
- **Negative Space (Spasi Bernapas):** Tipografi tebal wajib dipadukan dengan ruang kosong/padding yang lega (`gap-8`, `py-12`) agar tidak terkesan sumpek (*cluttered*).

### C. Gerakan & Micro-Interactions (Motion & Feedback)
- **Subtle & Snappy:** Transisi cepat (150ms–200ms `ease-out`). Tidak ada animasi lambat yang membuang waktu peserta.
- **Solve Euphoria:** Saat submit flag berhasil, berikan ledakan *canvas confetti* halus + kilau border hijau + badge *SOLVED* seketika.
- **Penalty Weight:** Modal buka hint harus terasa "berbobot" — ada konsekuensi pemotongan poin yang jelas.

---

## 3. Filosofi UX: "Frictionless Arena"
1. **Zero Barrier to Entry:**
   - Tidak ada verifikasi email berbelit-belit, captcha rumit, atau password panjang. Masukkan `username` unik di topbar, dan Anda langsung berada di dalam arena kompetisi.
2. **Informasi Tanpa Tebak-tebakan:**
   - Jumlah solver, poin challenge, dan file attachment terlihat jelas pada pandangan pertama.
   - Hitungan mundur event selalu terlihat di sudut pandang peserta.
3. **Status Responsif Real-Time:**
   - Saat submit flag salah, tombol submit langsung menampilkan countdown visual timer (misal: `Cooldown (4s)...`).

---

## 4. Prinsip Rekayasa Kode (Engineering Principles)
1. **Security-First Mindset:**
   - Flag mentah TIDAK BOLEH sekalipun bocor ke response API `/api/challenges` client.
   - Evaluasi flag wajib menggunakan hash SHA-256 atau *constant-time comparison* untuk mencegah *timing attacks*.
2. **Deterministic & Single Source of Truth:**
   - Poin leaderboard dihitung dari transaksi tabel `solves` dan `hint_unlocks`, bukan dari kalkulasi frontend.
   - *Tie-breaker* mutlak: Poin sama ➔ Siapa yang mencapai poin tersebut lebih dulu (berdasarkan timestamp solve terakhir) berada di atas.
3. **Zero Bloat & Lightweight:**
   - Gunakan SQLite lokal (WAL mode) untuk latensi sub-milidetik tanpa overhead jaringan server DB terpisah.
   - Standar port: **Port 1400** untuk web Next.js utama.

---

## 5. Hal yang DILARANG Keras (The Anti-Patterns)
❌ **DILARANG** membuat UI bergaya template jadul (Bootstrap default, warna biru korporat generic, font Arial).  
❌ **DILARANG** menampilkan error stack trace mentah ke pengguna saat terjadi error server.  
❌ **DILARANG** memperbolehkan bypass submission flag saat event berstatus `UPCOMING` atau `ENDED`.  
❌ **DILARANG** menggunakan alert browser bawaan (`window.alert` / `window.confirm`); selalu gunakan modal Tailwind/Radix yang serasi dengan tema gelap.  
❌ **DILARANG** membebani peserta dengan animasi lambat atau blocking UI.
