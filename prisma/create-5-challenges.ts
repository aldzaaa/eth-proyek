import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { id: "web", name: "Web Exploitation" },
    { id: "crypto", name: "Cryptography" },
    { id: "reverse", name: "Reverse Engineering" },
    { id: "forensics", name: "Forensics" },
    { id: "osint", name: "OSINT" },
    { id: "misc", name: "Miscellaneous" },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: { name: cat.name },
      create: { id: cat.id, name: cat.name },
    });
  }

  const challengesData = [
    {
      title: "Header Infiltration",
      categoryId: "web",
      points: 100,
      difficulty: "Easy" as const,
      flag: "ETH0{h3ad3r_1nspect10n_byp4ss}",
      description:
        "Server otentikasi internal memeriksa header kustom HTTP `X-Admin-Token` dan `User-Agent` khusus untuk membuka dashboard tersembunyi. Lakukan inspeksi request dan spoofing header untuk mendapatkan flag rahasia.",
      hints: [
        {
          cost: 20,
          content:
            "Gunakan browser developer tools / curl / Burp Suite untuk menyisipkan header HTTP kustom seperti `X-Forwarded-For: 127.0.0.1` atau `X-Admin-Role: superadmin`.",
          position: 0,
        },
      ],
    },
    {
      title: "XOR Cipher Vault",
      categoryId: "crypto",
      points: 150,
      difficulty: "Easy" as const,
      flag: "ETH0{x0r_k3y_cycl1c_r3v34l}",
      description:
        "Sebuah pesan rahasia dienkripsi menggunakan single-byte XOR key berulang pada string ciphertext heksadesimal: `27362a52191a5009071b3d511b0b530c0c1b0c031c530b1b1c`. Temukan kunci 1-byte tersebut dan dekode ciphertext menjadi string flag lengkap.",
      hints: [
        {
          cost: 30,
          content:
            "Format flag selalu diawali dengan `ETH0{`. Operasikan XOR antara 4 byte pertama ciphertext (`27 36 2a 52`) dengan ASCII `ETH0` untuk menemukan kuncinya!",
          position: 0,
        },
      ],
    },
    {
      title: "Bytecode Matrix Check",
      categoryId: "reverse",
      points: 250,
      difficulty: "Medium" as const,
      flag: "ETH0{py_d1s_0pc0d3_m4st3r}",
      description:
        "Diberikan cuplikan Python bytecode disassembly dari fungsi verifikasi flag internal. Fungsi melakukan permutasi indeks karakter dan operasi XOR aritmetika. Analisis alur eksekusi opcode dan rekonstruksi string flag yang valid.",
      hints: [
        {
          cost: 50,
          content:
            "Analisis instruksi `LOAD_CONST`, `BINARY_XOR`, dan `COMPARE_OP` pada modul disassembler Python (`dis`) untuk membalikkan operasi transformasi karakter per karakter.",
          position: 0,
        },
      ],
    },
    {
      title: "Magic Bytes Anomaly",
      categoryId: "forensics",
      points: 200,
      difficulty: "Medium" as const,
      flag: "ETH0{png_h3ad3r_f1x3d_snh}",
      description:
        "Sebuah file gambar PNG penting mengalami kerusakan (*header corruption*) pada 8 byte pertama (magic bytes) dan struktur chunk `IHDR` sehingga tidak dapat dibuka oleh image viewer standar. Perbaiki header file menggunakan hex editor untuk mengekstrak string flag.",
      hints: [
        {
          cost: 40,
          content:
            "Magic bytes standar untuk file gambar PNG adalah `89 50 4E 47 0D 0A 1A 0A`. Periksa juga CRC checksum pada chunk IHDR.",
          position: 0,
        },
      ],
    },
    {
      title: "Phantom Satellite Tracker",
      categoryId: "osint",
      points: 150,
      difficulty: "Easy" as const,
      flag: "ETH0{svalbard_s4t_st4t10n}",
      description:
        "Sebuah fasilitas stasiun penerima satelit pembumian (*ground station*) terbesar di dunia terletak pada koordinat `78°13'47\" N, 15°24'27\" E` di kepulauan terpencil Arktik. Cari tahu nama resmi fasilitas tersebut dan masukkan ke dalam format flag: `ETH0{svalbard_s4t_st4t10n}`.",
      hints: [
        {
          cost: 25,
          content:
            "Gunakan peta satelit (Google Maps / OpenStreetMap) di dekat Longyearbyen, kepulauan Svalbard, Norwegia. Fasilitas ini dioperasikan oleh Kongsberg Satellite Services (KSAT / SvalSat).",
          position: 0,
        },
      ],
    },
  ];

  for (const chal of challengesData) {
    const { hints, ...chalFields } = chal;
    const created = await prisma.challenge.create({
      data: {
        ...chalFields,
        isPrivate: false,
      },
    });

    if (hints && hints.length > 0) {
      for (const h of hints) {
        await prisma.hint.create({
          data: {
            challengeId: created.id,
            cost: h.cost,
            content: h.content,
            position: h.position,
          },
        });
      }
    }
  }

  const allChals = await prisma.challenge.findMany({
    include: {
      category: true,
      hints: true,
    },
  });

  process.stdout.write(`Successfully created ${allChals.length} challenges across categories.\n`);
  for (const c of allChals) {
    process.stdout.write(`- [${c.category.name}] ${c.title} (${c.points} PTS, Diff: ${c.difficulty})\n`);
  }
}

main()
  .catch((e) => {
    process.stderr.write(String(e) + "\n");
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
