// Format resmi tes OSN per jenjang, mata lomba, dan tingkatan seleksi,
// disalin dari tabel "Jenis dan waktu pengerjaan soal" pada Panduan OSN
// (Pusat Prestasi Nasional, Kemendikdasmen) dan Buku Kumpulan Soal OSN.
// Tipe internal SongoSains:
//   pg            = pilihan ganda satu jawaban benar
//   pilihanJamak  = pilihan jamak, lebih dari satu jawaban benar
//   benarSalah    = kelompok pernyataan Benar/Salah (A, B, C, D, ...)
//   isian         = isian singkat (satu nilai/kata)
//   uraian        = uraian/esai bertingkat dengan sub-bagian a., b., c., ...
//   pemrograman   = soal pemrograman (tulis program)
// Bank soal OSN-K/OSN-P/OSN dan tryout model lomba wajib mengikuti format
// ini untuk selnya masing-masing — bukan PG seragam di semua bidang.

export const TIPE_SOAL_DIKENAL = ["pg", "pilihanJamak", "benarSalah", "isian", "uraian", "pemrograman"];

export const LABEL_TIPE_SOAL = {
  pg: "Pilihan ganda",
  pilihanJamak: "Pilihan jamak",
  benarSalah: "Benar/Salah",
  isian: "Isian singkat",
  uraian: "Uraian",
  pemrograman: "Pemrograman",
};

// Sumber terpercaya (resmi Puspresnas/Kemendikdasmen) yang menjadi bahan
// menyusun soal baru tryout/latihan dan memodelkan bank soal arsip.
export const SUMBER_RESMI = [
  {
    id: "bank-soal-puspresnas",
    judul: "Bank Soal OSN — Pusat Prestasi Nasional",
    url: "https://pusatprestasinasional.kemendikdasmen.go.id/bank-soal-OSN",
    keterangan:
      "Repositori resmi naskah soal OSN jenjang SMP dan SMA yang pernah dilombakan (termasuk Buku Kumpulan Soal OSN 2024 dan 2025). Naskah asli lengkap dapat diunduh di sini.",
  },
  {
    id: "panduan-osn-sma-2025",
    judul: "Panduan OSN SMA/MA/Sederajat 2025 — Puspresnas",
    url: "https://pusatprestasinasional.kemendikdasmen.go.id/uploads/lampiran/Panduan%20OSN%20SMA%20Tahun%202025..pdf",
    keterangan:
      "Tabel resmi jenis soal dan waktu OSN-K, OSN-P, dan OSN (nasional) 9 bidang SMA, misalnya Matematika OSN-K isian singkat, Fisika OSN-P uraian, Informatika pemrograman.",
  },
  {
    id: "adendum-osn-2026-dikmen",
    judul: "Adendum Panduan OSN 2026 Jenjang Dikmen — Puspresnas",
    url: "https://pusatprestasinasional.kemendikdasmen.go.id/uploads/lampiran/Adendum%20Panduan%20OSN%202026%20Jenjang%20DIKMEN.pdf",
    keterangan:
      "Panduan OSN 2026 SMA/SMP: format OSN-K, OSN-P, semifinal, dan final, beserta Lampiran 3 Silabus OSN (acuan lingkup materi tiap bidang).",
  },
  {
    id: "halaman-osn-sma-2026",
    judul: "Halaman Olimpiade Sains Nasional 2026 SMA — Puspresnas",
    url: "https://pusatprestasinasional.kemendikdasmen.go.id/event/riset-dan-inovasi/sma/olimpiade-sains-nasional-2026-2026-sma",
    keterangan: "Pengumuman dan tautan unduhan panduan resmi OSN SMA 2026.",
  },
  {
    id: "halaman-osn-smp-2026",
    judul: "Halaman Olimpiade Sains Nasional 2026 SMP — Puspresnas",
    url: "https://pusatprestasinasional.kemendikdasmen.go.id/event/riset-dan-inovasi/smp/olimpiade-sains-nasional-2026-2026-smp",
    keterangan:
      "Panduan OSN SMP 2026: OSN-K Matematika/IPA/IPS pilihan jamak, OSN-P Matematika 20 isian singkat, IPA/IPS campuran PG dan isian.",
  },
  {
    id: "buku-osn-sma-2024-jilid1",
    judul: "Buku Kumpulan Soal OSN SMA 2024 (Jilid 1: OSN-K & OSN-P)",
    url: "https://repositori.kemendikdasmen.go.id/35696/",
    keterangan:
      "Kompilasi naskah asli OSN-K dan OSN-P SMA 2024 sembilan bidang dari Repositori Kemendikdasmen — bahan model utama bank OSN-K/OSN-P.",
  },
  {
    id: "buku-osn-sma-2025-jilid2",
    judul: "Buku Soal OSN SMA 2025 Jilid 2 (Tingkat Nasional)",
    url: "https://repositori.kemendikdasmen.go.id/35697/1/BANK%20SOAL%20OSN%20SMA%202.pdf",
    keterangan:
      "Kumpulan soal tingkat nasional 2025: Matematika/Fisika/Kimia uraian, Informatika pemrograman, Biologi Benar/Salah berbasis stimulus eksperimen, dan seterusnya.",
  },
];

// Tabel format resmi. `jenis` adalah label persis panduan; `tipe` adalah
// tipe internal yang dipakai bank soal SongoSains untuk sel tersebut.
const f = (jenis, tipe, jumlah, durasiMenit, keterangan = "") => ({
  jenis,
  tipe,
  jumlah,
  durasiMenit,
  keterangan,
});

export const FORMAT_RESMI = {
  smp: {
    matematika: {
      "osn-k": f("Pilihan jamak", ["pg"], "25 soal", 150),
      "osn-p": f("Isian singkat", ["isian"], "20 soal", 150),
      osn: f("Uraian (tes teori 2 hari)", ["uraian"], "5 soal/hari", 150,
        "Final nasional: hari pertama dan kedua masing-masing 5 soal uraian."),
    },
    ipa: {
      "osn-k": f("Pilihan jamak", ["pg"], "40 soal", 90),
      "osn-p": f("Pilihan jamak + isian singkat", ["pg", "isian"], "40 + 10 soal", 120),
      osn: f("Pilihan jamak + isian singkat + praktikum", ["pg", "isian", "uraian"], "40 + 10 soal teori", 120,
        "Final nasional terdiri dari tes teori (40 pilihan jamak + 10 isian) dan dua topik praktikum."),
    },
    ips: {
      "osn-k": f("Pilihan jamak", ["pg"], "60 soal", 90),
      "osn-p": f("Pilihan jamak + isian singkat", ["pg", "isian"], "50 + 10 soal", 120),
      osn: f("Pilihan ganda + uraian", ["pg", "uraian"], "60 soal teori + 8 uraian", 120,
        "Final nasional: tes teori dan presentasi penelitian mandiri."),
    },
  },
  sma: {
    matematika: {
      "osn-k": f("Pilihan ganda + isian singkat", ["pg", "isian"], "10 + 10 soal", 150),
      "osn-p": f("Isian singkat + uraian", ["isian", "uraian"], "8 + 4 soal", 240),
      osn: f("Uraian (2 hari)", ["uraian"], "4 soal/hari", 240,
        "Semifinal 5 uraian; final 4 uraian per hari, 4 jam per hari."),
    },
    fisika: {
      "osn-k": f("Isian singkat", ["isian"], "20 soal", 120),
      "osn-p": f("Uraian", ["uraian"], "5 soal", 180),
      osn: f("Uraian + praktikum", ["uraian"], "5 soal teori", 300,
        "Final: praktikum dan 5 soal uraian teori (5 jam)."),
    },
    kimia: {
      "osn-k": f("Pilihan jamak", ["pilihanJamak"], "50 soal", 100),
      "osn-p": f("Pilihan jamak + isian terstruktur", ["pilihanJamak", "isian"], "8–10 soal", 120),
      osn: f("Uraian + praktikum", ["uraian"], "10 soal teori (final)", 240),
    },
    informatika: {
      "osn-k": f("Pilihan ganda + isian singkat + Benar/Salah", ["pg", "isian", "benarSalah"], "30–50 soal", 150),
      "osn-p": f("Pilihan ganda + isian + Benar/Salah + pemrograman", ["pg", "isian", "benarSalah", "pemrograman"], "15–24 + 5–8 soal", 180),
      osn: f("Pemrograman (2 hari)", ["pemrograman"], "3 soal/hari", 300),
    },
    biologi: {
      "osn-k": f("Pilihan Benar/Salah", ["benarSalah"], "50 soal", 180),
      "osn-p": f("Pilihan Benar/Salah", ["benarSalah"], "50 soal", 180),
      osn: f("Benar/Salah + praktikum (semifinal)", ["benarSalah", "uraian"], "50 soal", 180,
        "Final: praktikum beberapa topik dan paket soal teori."),
    },
    astronomi: {
      "osn-k": f("Pilihan ganda + pilihan jamak", ["pg", "pilihanJamak"], "30–50 soal", 100),
      "osn-p": f("Pilihan ganda/jamak + isian singkat", ["pg", "pilihanJamak", "isian"], "25 + 5 soal", 180),
      osn: f("Uraian + analisis data + observasi", ["uraian", "isian"], "5–10 soal teori", 180),
    },
    ekonomi: {
      "osn-k": f("Pilihan ganda", ["pg"], "50 soal", 60),
      "osn-p": f("Pilihan ganda + isian singkat", ["pg", "isian"], "45 + 5 soal", 90),
      osn: f("Pilihan ganda + uraian + kasus bisnis", ["pg", "uraian"], "40 PG + 5 uraian", 120),
    },
    kebumian: {
      "osn-k": f("Pilihan ganda", ["pg"], "100 soal", 120),
      "osn-p": f("Pilihan ganda + uraian + analisis data", ["pg", "uraian"], "50 PG + 5 esai", 120,
        "Ditambah sesi praktik analisis data (uraian komprehensif)."),
      osn: f("Pilihan ganda + uraian + praktik", ["pg", "uraian"], "40 PG + 5 esai (final)", 120),
    },
    geografi: {
      "osn-k": f("Pilihan ganda", ["pg"], "100 soal", 120),
      "osn-p": f("Pilihan ganda + uraian", ["pg", "uraian"], "70 soal", 120),
      osn: f("Uraian + multimedia + praktik lapangan", ["uraian", "pg"], "6 uraian + 40 PG multimedia", 180),
    },
  },
};

// Keterangan kimia nasional yang terpisah agar baris tabel di atas ringkas.
FORMAT_RESMI.sma.kimia.osn.keterangan =
  "Semifinal 5 uraian; final 10 soal uraian teori ditambah praktikum.";

export function formatUntuk(jenjang, bidang, tingkat) {
  return FORMAT_RESMI?.[jenjang]?.[bidang]?.[tingkat] ?? null;
}

// Teks sumber model untuk satu sel bank soal: menunjuk buku resmi yang
// soalnya pernah dilombakan pada tingkatan yang bersangkutan.
export function sumberModelUntuk(jenjang, bidang, tingkat) {
  const namaBidang = bidang;
  if (jenjang === "smp") {
    return tingkat === "osn"
      ? `Dimodelkan dari soal final OSN SMP/IPA-IPS-Matematika Puspresnas (Bank Soal OSN SMP) dan Panduan OSN SMP 2026`
      : `Dimodelkan dari Bank Soal OSN SMP Puspresnas (soal ${tingkat === "osn-k" ? "OSN-K" : "OSN-P"} yang pernah dilombakan) dan Panduan OSN SMP 2026`;
  }
  if (tingkat === "osn") {
    return `Dimodelkan dari Buku Soal OSN SMA 2025 Jilid 2 Tingkat Nasional (Puspresnas) — bidang ${namaBidang}`;
  }
  return `Dimodelkan dari Buku Kumpulan Soal OSN SMA 2024 Jilid 1 (OSN-K/OSN-P lima tahun terakhir, Puspresnas) — bidang ${namaBidang}`;
}
