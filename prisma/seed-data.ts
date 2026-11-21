import type { AdminChallenge, AdminUser, SubmissionLog, ChallengeItem } from "../src/lib/types";

export const INITIAL_CHALLENGES: AdminChallenge[] = [
  { id: "1", title: "Cookie Monster", category: "web", points: 100, flag: "ETH0{c00k13_m0nst3r_s3cr3t}", description: "Find the hidden auth cookie in response headers.", solvers: 42, isPrivate: false, difficulty: "Easy" },
  { id: "2", title: "SQL Playground", category: "web", points: 200, flag: "ETH0{sql_1nj3ct10n_m4st3r}", description: "Bypass authentication using SQL injection.", solvers: 28, isPrivate: false, difficulty: "Medium" },
  { id: "3", title: "XSS Nightmare", category: "web", points: 350, flag: "ETH0{xss_d0m_p01s0n1ng}", description: "Execute stored XSS to steal admin session token.", solvers: 12, isPrivate: false, difficulty: "Hard" },
  { id: "4", title: "Caesar Reloaded", category: "crypto", points: 100, flag: "ETH0{c43s4r_sh1ft_c1ph3r}", description: "Decode the classic Caesar shift cipher.", solvers: 38, isPrivate: false, difficulty: "Easy" },
  { id: "5", title: "RSA Basics", category: "crypto", points: 200, flag: "ETH0{sm4ll_e_rsa_f4ct0r}", description: "Factorize modulus n to compute private key d.", solvers: 25, isPrivate: false, difficulty: "Medium" },
  { id: "6", title: "CrackMe v1", category: "reverse", points: 150, flag: "ETH0{r3v_b1n4ry_str1ngs}", description: "Decompile binary and find password check routine.", solvers: 32, isPrivate: false, difficulty: "Easy" },
  { id: "7", title: "Disk Image Hunt", category: "forensics", points: 100, flag: "ETH0{d1sk_r4w_f0r3ns1cs}", description: "Extract deleted zip file from raw disk image.", solvers: 35, isPrivate: false, difficulty: "Easy" },
  { id: "8", title: "Social Recon", category: "osint", points: 100, flag: "ETH0{0s1nt_g1thub_l34k}", description: "Find git commit history credentials leak.", solvers: 40, isPrivate: false, difficulty: "Easy" },
  { id: "9", title: "Zero Day Kernel Exploit", category: "reverse", points: 600, flag: "ETH0{k3rn3l_0d4y_pr1v4t3}", description: "Advanced ring-0 kernel memory corruption. Restricted challenge.", solvers: 0, isPrivate: true, difficulty: "Expert" },
  { id: "10", title: "Quantum RSA Breaker", category: "crypto", points: 550, flag: "ETH0{qu4ntum_sh0r_4lg0}", description: "Post-quantum lattice cryptography simulation. Restricted.", solvers: 0, isPrivate: true, difficulty: "Expert" },
];

export const INITIAL_USERS: AdminUser[] = [
  { id: "u0", username: "admin", isAdmin: true, points: 0, solvesCount: 0, status: "ACTIVE", joinedAt: "1d ago" },
  { id: "u1", username: "root_access", isAdmin: false, points: 5100, solvesCount: 20, status: "ACTIVE", joinedAt: "2h ago" },
  { id: "u2", username: "h4ck3r_02", isAdmin: false, points: 4200, solvesCount: 18, status: "ACTIVE", joinedAt: "3h ago" },
  { id: "u3", username: "byte_master", isAdmin: false, points: 3850, solvesCount: 17, status: "ACTIVE", joinedAt: "4h ago" },
  { id: "u4", username: "cipher_ninja", isAdmin: false, points: 3200, solvesCount: 15, status: "ACTIVE", joinedAt: "5h ago" },
  { id: "u5", username: "zero_day", isAdmin: false, points: 2950, solvesCount: 13, status: "ACTIVE", joinedAt: "6h ago" },
  { id: "u6", username: "eth0_admin", isAdmin: true, points: 0, solvesCount: 0, status: "ACTIVE", joinedAt: "1d ago" },
  { id: "u7", username: "bot_spammer", isAdmin: false, points: 100, solvesCount: 1, status: "BANNED", joinedAt: "1h ago" },
];

export const INITIAL_LOGS: SubmissionLog[] = [
  { id: "s1", type: "SOLVE", username: "h4ck3r_02", challengeTitle: "SQL Playground", detail: "ETH0{sql_1nj3ct10n_m4st3r}", pointsDelta: 200, isCorrect: true, isFirstBlood: false, timestamp: "14:32:05", createdAt: new Date().toISOString() },
  { id: "s2", type: "SUBMISSION", username: "zero_day", challengeTitle: "RSA Basics", detail: "ETH0{wrong_rsa_key}", pointsDelta: 0, isCorrect: false, isFirstBlood: false, timestamp: "14:31:58", createdAt: new Date().toISOString() },
  { id: "s3", type: "SOLVE", username: "cipher_ninja", challengeTitle: "XSS Nightmare", detail: "ETH0{xss_d0m_p01s0n1ng}", pointsDelta: 350, isCorrect: true, isFirstBlood: true, timestamp: "14:30:12", createdAt: new Date().toISOString() },
  { id: "s4", type: "SUBMISSION", username: "byte_master", challengeTitle: "CrackMe v1", detail: "ETH0{test_flag}", pointsDelta: 0, isCorrect: false, isFirstBlood: false, timestamp: "14:28:44", createdAt: new Date().toISOString() },
  { id: "s5", type: "SOLVE", username: "root_access", challengeTitle: "Cookie Monster", detail: "ETH0{c00k13_m0nst3r_s3cr3t}", pointsDelta: 100, isCorrect: true, isFirstBlood: false, timestamp: "14:25:30", createdAt: new Date().toISOString() },
];

export const MOCK_CATEGORIES = [
  { id: "all", name: "All", count: 24 },
  { id: "web", name: "Web Exploitation", count: 6 },
  { id: "crypto", name: "Cryptography", count: 5 },
  { id: "reverse", name: "Reverse Engineering", count: 4 },
  { id: "forensics", name: "Forensics", count: 5 },
  { id: "osint", name: "OSINT", count: 4 },
];

export const MOCK_CHALLENGES: ChallengeItem[] = [
  { 
    id: "1", 
    title: "Cookie Monster", 
    category: "web", 
    points: 100, 
    solvers: 42, 
    solved: true, 
    isPrivate: false, 
    difficulty: "Easy",
    hints: [
      { id: "h1_1", cost: 25, content: "Periksa storage cookies browser dan cari cookie bernama session_secret." }
    ]
  },
  { 
    id: "2", 
    title: "SQL Playground", 
    category: "web", 
    points: 200, 
    solvers: 28, 
    solved: false, 
    isPrivate: false, 
    difficulty: "Medium",
    hints: [
      { id: "h2_1", cost: 30, content: "Coba gunakan payload SQL injection klasik: ' OR 1=1 -- pada kolom username." },
      { id: "h2_2", cost: 50, content: "Gunakan UNION SELECT untuk mengekstrak data dari tabel secret_flags." }
    ]
  },
  { 
    id: "3", 
    title: "XSS Nightmare", 
    category: "web", 
    points: 350, 
    solvers: 12, 
    solved: false, 
    isPrivate: false, 
    difficulty: "Hard",
    hints: [
      { id: "h3_1", cost: 50, content: "Filter sanitasi mengabaikan tag <img> dengan atribut onerror." }
    ]
  },
  { 
    id: "4", 
    title: "JWT Forgery", 
    category: "web", 
    points: 300, 
    solvers: 15, 
    solved: true, 
    isPrivate: false, 
    difficulty: "Medium",
    hints: [
      { id: "h4_1", cost: 40, content: "Periksa algoritma header JWT. Apakah server menerima algoritma none?" }
    ]
  },
  { 
    id: "5", 
    title: "SSRF Gateway", 
    category: "web", 
    points: 400, 
    solvers: 8, 
    solved: false, 
    isPrivate: false, 
    difficulty: "Hard",
    hints: [
      { id: "h5_1", cost: 60, content: "Endpoint menerima parameter URL. Coba arahkan ke localhost metadata server 169.254.169.254." }
    ]
  },
  { id: "6", title: "Auth Bypass Pro", category: "web", points: 500, solvers: 3, solved: false, isPrivate: false, difficulty: "Expert" },
  { 
    id: "7", 
    title: "Caesar Reloaded", 
    category: "crypto", 
    points: 100, 
    solvers: 38, 
    solved: true, 
    isPrivate: false, 
    difficulty: "Easy",
    hints: [
      { id: "h7_1", cost: 20, content: "Rotasi karakter alfabet digeser sebanyak 13 langkah (ROT13)." }
    ]
  },
  { 
    id: "8", 
    title: "RSA Basics", 
    category: "crypto", 
    points: 200, 
    solvers: 25, 
    solved: false, 
    isPrivate: false, 
    difficulty: "Medium",
    hints: [
      { id: "h8_1", cost: 35, content: "Nilai modulus n sangat kecil, kamu bisa melakukan faktorisasi prima secara instan menggunakan factordb." }
    ]
  },
  { id: "9", title: "AES ECB Oracle", category: "crypto", points: 350, solvers: 10, solved: false, isPrivate: false, difficulty: "Hard" },
  { id: "10", title: "Elliptic Madness", category: "crypto", points: 450, solvers: 5, solved: false, isPrivate: false, difficulty: "Expert" },
  { id: "11", title: "Base64 Chain", category: "crypto", points: 150, solvers: 30, solved: true, isPrivate: false, difficulty: "Easy" },
  { 
    id: "12", 
    title: "CrackMe v1", 
    category: "reverse", 
    points: 150, 
    solvers: 32, 
    solved: false, 
    isPrivate: false, 
    difficulty: "Easy",
    hints: [
      { id: "h12_1", cost: 25, content: "Jalankan perintah strings crackme.bin di terminal untuk membaca hardcoded string." }
    ]
  },
  { id: "13", title: "Obfuscated Binary", category: "reverse", points: 300, solvers: 14, solved: false, isPrivate: false, difficulty: "Medium" },
  { id: "14", title: "Anti-Debug Hell", category: "reverse", points: 450, solvers: 6, solved: false, isPrivate: false, difficulty: "Hard" },
  { id: "15", title: "Packed Malware", category: "reverse", points: 500, solvers: 2, solved: false, isPrivate: false, difficulty: "Expert" },
  { 
    id: "16", 
    title: "Disk Image Hunt", 
    category: "forensics", 
    points: 100, 
    solvers: 35, 
    solved: true, 
    isPrivate: false, 
    difficulty: "Easy",
    hints: [
      { id: "h16_1", cost: 20, content: "Gunakan tool foremost atau binwalk pada file image untuk mengekstrak file terhapus." }
    ]
  },
  { id: "17", title: "Memory Forensics", category: "forensics", points: 250, solvers: 18, solved: false, isPrivate: false, difficulty: "Medium" },
  { id: "18", title: "Steganography", category: "forensics", points: 200, solvers: 22, solved: false, isPrivate: false, difficulty: "Medium" },
  { id: "19", title: "Network Capture", category: "forensics", points: 350, solvers: 9, solved: false, isPrivate: false, difficulty: "Hard" },
  { id: "20", title: "Log Analysis", category: "forensics", points: 300, solvers: 13, solved: false, isPrivate: false, difficulty: "Medium" },
  { 
    id: "21", 
    title: "Social Recon", 
    category: "osint", 
    points: 100, 
    solvers: 40, 
    solved: true, 
    isPrivate: false, 
    difficulty: "Easy",
    hints: [
      { id: "h21_1", cost: 20, content: "Cari riwayat commit lama di repositori GitHub developer terkait." }
    ]
  },
  { id: "22", title: "Geolocation", category: "osint", points: 200, solvers: 20, solved: false, isPrivate: false, difficulty: "Medium" },
  { id: "23", title: "Digital Footprint", category: "osint", points: 300, solvers: 11, solved: false, isPrivate: false, difficulty: "Hard" },
  { id: "24", title: "Deep Web Trail", category: "osint", points: 450, solvers: 4, solved: false, isPrivate: false, difficulty: "Expert" },
  { id: "25", title: "Zero Day Kernel Exploit", category: "reverse", points: 600, solvers: 0, solved: false, isPrivate: true, difficulty: "Expert" },
];
