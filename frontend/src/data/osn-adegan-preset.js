// Preset visual untuk pemutar adegan video animasi OSN.
// Dipakai CartoonVideoScene untuk merender latar, tokoh, dan aksi,
// serta oleh tes konten untuk memvalidasi data naskah di osn-narasi.js.
// Struktur naskah per modul: { adegan: [{ teks, latar, tokoh, prop, aksi }] }

export const daftarLatar = [
  "sekolah",
  "rumah",
  "dapur",
  "pasar",
  "sawah",
  "kota",
  "laboratorium",
  "perpustakaan",
  "luar-angkasa",
  "laut",
  "hutan",
  "klinik",
];

export const daftarTokoh = [
  "rani",
  "bima",
  "nenek",
  "pakguru",
  "dokter",
  "ilmuwan",
  "astronot",
  "petani",
  "nelayan",
  "programer",
  "robot",
  "kucing",
];

export const daftarAksi = ["kaget", "menunjuk", "mikir", "tertawa", "berjalan"];

// Latar: gradasi langit, warna tanah, dan dekorasi emoji (posisi % dari kiri/atas).
export const LATAR = {
  sekolah: {
    nama: "Sekolah",
    langit: "linear-gradient(#7ec8ff, #dff3ff)",
    tanah: "#7fc25a",
    dekor: [
      { isi: "🏫", x: "10%", y: "20%", u: "3rem" },
      { isi: "📚", x: "88%", y: "72%", u: "2rem" },
      { isi: "🌳", x: "70%", y: "26%", u: "2.6rem" },
    ],
  },
  rumah: {
    nama: "Rumah",
    langit: "linear-gradient(#ffd9a8, #ffeef2)",
    tanah: "#c98a5b",
    dekor: [
      { isi: "🏠", x: "12%", y: "22%", u: "3rem" },
      { isi: "🪴", x: "86%", y: "70%", u: "2.2rem" },
      { isi: "🛋️", x: "68%", y: "74%", u: "2.4rem" },
    ],
  },
  dapur: {
    nama: "Dapur",
    langit: "linear-gradient(#fff3bf, #ffe8cc)",
    tanah: "#b08968",
    dekor: [
      { isi: "🍳", x: "12%", y: "24%", u: "2.8rem" },
      { isi: "🥘", x: "86%", y: "70%", u: "2.4rem" },
      { isi: "☕", x: "68%", y: "24%", u: "2rem" },
    ],
  },
  pasar: {
    nama: "Pasar",
    langit: "linear-gradient(#ffec99, #fff4c2)",
    tanah: "#a8a29e",
    dekor: [
      { isi: "🛒", x: "10%", y: "22%", u: "2.8rem" },
      { isi: "🍅", x: "87%", y: "70%", u: "2.2rem" },
      { isi: "🌶️", x: "70%", y: "24%", u: "2rem" },
    ],
  },
  sawah: {
    nama: "Sawah",
    langit: "linear-gradient(#8ed0ff, #e2f7d9)",
    tanah: "#66a80f",
    dekor: [
      { isi: "🌾", x: "10%", y: "66%", u: "2.8rem" },
      { isi: "🌳", x: "86%", y: "26%", u: "2.8rem" },
      { isi: "☀️", x: "68%", y: "16%", u: "2.4rem" },
    ],
  },
  kota: {
    nama: "Kota",
    langit: "linear-gradient(#9db4d4, #e2e8f0)",
    tanah: "#64748b",
    dekor: [
      { isi: "🏢", x: "10%", y: "22%", u: "3rem" },
      { isi: "🚗", x: "86%", y: "74%", u: "2.4rem" },
      { isi: "🚦", x: "68%", y: "30%", u: "2rem" },
    ],
  },
  laboratorium: {
    nama: "Laboratorium",
    langit: "linear-gradient(#d0bfff, #f3f0ff)",
    tanah: "#8e87a3",
    dekor: [
      { isi: "🔬", x: "11%", y: "24%", u: "2.8rem" },
      { isi: "🧪", x: "87%", y: "70%", u: "2.4rem" },
      { isi: "⚗️", x: "68%", y: "24%", u: "2.2rem" },
    ],
  },
  perpustakaan: {
    nama: "Perpustakaan",
    langit: "linear-gradient(#e8c39e, #f8e8d8)",
    tanah: "#9c6644",
    dekor: [
      { isi: "📖", x: "10%", y: "24%", u: "2.8rem" },
      { isi: "📚", x: "87%", y: "70%", u: "2.4rem" },
      { isi: "🔖", x: "68%", y: "24%", u: "1.8rem" },
    ],
  },
  "luar-angkasa": {
    nama: "Luar Angkasa",
    langit: "linear-gradient(#0b1030, #1b1f4b)",
    tanah: "#8d94a8",
    dekor: [
      { isi: "🪐", x: "12%", y: "20%", u: "3rem" },
      { isi: "⭐", x: "86%", y: "24%", u: "2rem" },
      { isi: "🌙", x: "68%", y: "34%", u: "2.2rem" },
      { isi: "✨", x: "30%", y: "40%", u: "1.6rem" },
    ],
  },
  laut: {
    nama: "Laut",
    langit: "linear-gradient(#74c0fc, #d0ebff)",
    tanah: "#1c7ed6",
    dekor: [
      { isi: "🌊", x: "10%", y: "66%", u: "2.8rem" },
      { isi: "⛵", x: "86%", y: "30%", u: "2.6rem" },
      { isi: "🐚", x: "68%", y: "74%", u: "1.8rem" },
    ],
  },
  hutan: {
    nama: "Hutan",
    langit: "linear-gradient(#69db7c, #d3f9d8)",
    tanah: "#2b8a3e",
    dekor: [
      { isi: "🌲", x: "10%", y: "26%", u: "3rem" },
      { isi: "🌲", x: "87%", y: "30%", u: "2.6rem" },
      { isi: "🍃", x: "68%", y: "70%", u: "2rem" },
    ],
  },
  klinik: {
    nama: "Klinik",
    langit: "linear-gradient(#c5f6fa, #e7f5ff)",
    tanah: "#99e9f2",
    dekor: [
      { isi: "🏥", x: "10%", y: "22%", u: "3rem" },
      { isi: "💊", x: "87%", y: "70%", u: "2.2rem" },
      { isi: "🩺", x: "68%", y: "24%", u: "2.2rem" },
    ],
  },
};

// Tokoh: warna badan, bentuk kepala, gaya rambut/aksesori, dan nama panggung.
export const TOKOH = {
  rani: { nama: "Rani", warna: "#22e6ff", kepala: "bulat", rambut: "ponytail" },
  bima: { nama: "Bima", warna: "#ffb7a5", kepala: "bulat", rambut: "topi" },
  nenek: { nama: "Nenek", warna: "#ffe08a", kepala: "bulat", rambut: "konde" },
  pakguru: { nama: "Pak Guru", warna: "#39ff88", kepala: "bulat", rambut: "guru" },
  dokter: { nama: "Dokter", warna: "#e9e6ff", kepala: "bulat", rambut: "dokter" },
  ilmuwan: { nama: "Ilmuwan", warna: "#d7b3ff", kepala: "bulat", rambut: "liar" },
  astronot: { nama: "Astronot", warna: "#a5c9ff", kepala: "bulat", rambut: "helm" },
  petani: { nama: "Petani", warna: "#ffe08a", kepala: "bulat", rambut: "caping" },
  nelayan: { nama: "Nelayan", warna: "#74c0fc", kepala: "bulat", rambut: "topibulat" },
  programer: { nama: "Programer", warna: "#b197fc", kepala: "bulat", rambut: "headset" },
  robot: { nama: "Robot", warna: "#ced4da", kepala: "kotak", rambut: "antena" },
  kucing: { nama: "Kucing", warna: "#ffa94d", kepala: "kucing", rambut: "telinga" },
};

// Aksi: indikator emoji di atas kepala + kelas animasi CSS.
export const AKSI = {
  kaget: { indikator: "❗", kelas: "aksi-kaget" },
  menunjuk: { indikator: "👉", kelas: "aksi-menunjuk" },
  mikir: { indikator: "💭", kelas: "aksi-mikir" },
  tertawa: { indikator: "😆", kelas: "aksi-tertawa" },
  berjalan: { indikator: "", kelas: "aksi-berjalan" },
};
