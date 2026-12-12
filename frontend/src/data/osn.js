// Bidang Olimpiade Sains Nasional (OSN) per jenjang.
// Susunan mengikuti cabang OSN 2025: SMP 3 bidang, SMA 9 bidang.
// Daftar ini bisa berubah sesuai juknis terbaru dari Puspresnas.
export const daftarOsn = [
  {
    jenjang: "smp",
    nama: "SMP",
    deskripsi:
      "Tiga bidang OSN jenjang SMP menguji penalaran, pemahaman konsep, dan kemampuan memecahkan masalah. Setiap bidang diseleksi berjenjang dari sekolah hingga nasional.",
    bidang: [
      {
        slug: "matematika",
        nama: "Matematika",
        deskripsi:
          "Mengasah penalaran logis dan strategi pemecahan masalah melalui soal-soal bilangan, aljabar, geometri, dan kombinatorika.",
        cakupan: ["Teori bilangan", "Aljabar", "Geometri", "Kombinatorika", "Statistika"],
      },
      {
        slug: "ipa",
        nama: "Ilmu Pengetahuan Alam (IPA)",
        deskripsi:
          "Menggabungkan fisika, kimia, dan biologi dasar untuk menjelaskan fenomena alam serta merancang dan menafsirkan penyelidikan ilmiah.",
        cakupan: [
          "Pengukuran",
          "Gerak dan gaya",
          "Zat dan perubahannya",
          "Makhluk hidup",
          "Ekosistem",
          "Listrik dan magnet",
        ],
      },
      {
        slug: "ips",
        nama: "Ilmu Pengetahuan Sosial (IPS)",
        deskripsi:
          "Menguji pemahaman tentang ruang, waktu, aktivitas manusia, dan interaksi sosial dalam kehidupan sehari-hari.",
        cakupan: [
          "Geografi",
          "Sejarah",
          "Ekonomi",
          "Sosiologi",
          "Interaksi manusia dan lingkungan",
        ],
      },
    ],
  },
  {
    jenjang: "sma",
    nama: "SMA",
    deskripsi:
      "Sembilan bidang OSN jenjang SMA menguji penguasaan konsep, keterampilan analisis, dan kemampuan menyelesaikan soal kompetisi tingkat nasional.",
    bidang: [
      {
        slug: "matematika",
        nama: "Matematika",
        deskripsi:
          "Menekankan pembuktian dan pemecahan masalah matematika tingkat lanjut, mulai dari aljabar hingga teori bilangan dan kombinatorika.",
        cakupan: [
          "Aljabar",
          "Geometri",
          "Teori bilangan",
          "Kombinatorika",
          "Ketaksamaan",
          "Analisis",
        ],
      },
      {
        slug: "fisika",
        nama: "Fisika",
        deskripsi:
          "Menguji pemahaman konsep fisika dan kemampuan menyelesaikan masalah kuantitatif, termasuk soal eksperimen dan analisis data.",
        cakupan: [
          "Mekanika",
          "Elektromagnetisme",
          "Termodinamika",
          "Optik",
          "Fisika modern",
          "Eksperimen",
        ],
      },
      {
        slug: "kimia",
        nama: "Kimia",
        deskripsi:
          "Mencakup struktur materi, reaksi kimia, perhitungan kuantitatif, serta kimia organik dan anorganik.",
        cakupan: [
          "Stoikiometri",
          "Struktur atom",
          "Ikatan kimia",
          "Termokimia",
          "Kinetika kimia",
          "Kimia organik",
        ],
      },
      {
        slug: "informatika",
        nama: "Informatika/Komputer",
        deskripsi:
          "Menguji kemampuan berpikir komputasional, pemrograman, dan perancangan algoritma untuk menyelesaikan masalah.",
        cakupan: [
          "Dasar pemrograman",
          "Algoritma",
          "Struktur data",
          "Matematika diskret",
          "Graf",
          "Kompleksitas",
        ],
      },
      {
        slug: "biologi",
        nama: "Biologi",
        deskripsi:
          "Membahas organisasi kehidupan dari tingkat sel hingga ekosistem, termasuk genetika, fisiologi, dan bioteknologi.",
        cakupan: [
          "Sel dan molekul",
          "Genetika",
          "Fisiologi tumbuhan",
          "Fisiologi hewan",
          "Ekologi",
          "Evolusi",
        ],
      },
      {
        slug: "astronomi",
        nama: "Astronomi",
        deskripsi:
          "Menguji pemahaman tentang benda langit, mekanika langit, dan kosmologi, dilengkapi analisis data dan pengamatan.",
        cakupan: [
          "Tata surya",
          "Bintang",
          "Galaksi",
          "Kosmologi",
          "Mekanika langit",
          "Astrofisika",
        ],
      },
      {
        slug: "ekonomi",
        nama: "Ekonomi",
        deskripsi:
          "Mencakup mikroekonomi, makroekonomi, keuangan, dan analisis kebijakan ekonomi dalam konteks nasional dan internasional.",
        cakupan: [
          "Mikroekonomi",
          "Makroekonomi",
          "Keuangan",
          "Ekonomi internasional",
          "Ekonomi pembangunan",
          "Studi kasus",
        ],
      },
      {
        slug: "kebumian",
        nama: "Kebumian",
        deskripsi:
          "Mempelajari sistem Bumi melalui geologi, meteorologi, oseanografi, dan astronomi dasar, termasuk analisis data dan praktik lapangan.",
        cakupan: [
          "Geologi",
          "Meteorologi",
          "Oseanografi",
          "Geofisika",
          "Paleontologi",
          "Ilmu keplanetan",
        ],
      },
      {
        slug: "geografi",
        nama: "Geografi",
        deskripsi:
          "Menguji pemahaman pola dan proses spasial, interaksi manusia dengan lingkungan, serta keterampilan memetakan dan menganalisis data geospasial.",
        cakupan: [
          "Geografi fisik",
          "Geografi manusia",
          "Geografi regional",
          "SIG dan penginderaan jauh",
          "Lingkungan",
          "Perencanaan ruang",
        ],
      },
    ],
  },
];

export function getOsn(jenjang) {
  return daftarOsn.find((data) => data.jenjang === jenjang);
}
