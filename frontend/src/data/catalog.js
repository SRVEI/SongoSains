// Data contoh. Saat backend Laravel siap, data ini diganti dari endpoint /api/katalog.
// Struktur: jenjang > mapel > kelas > materi
// model3d: path file .glb (dari folder public/models) atau null.
export const catalog = [
  {
    jenjang: "smp",
    nama: "SMP",
    deskripsi: "Materi sains untuk kelas 7, 8, dan 9.",
    mapel: [
      {
        slug: "ipa",
        nama: "IPA",
        kelas: [
          {
            nama: "Kelas 7",
            materi: [
              { slug: "sel", judul: "Struktur Sel", ringkasan: "Mengenal bagian-bagian sel dan fungsinya.", video: null, model3d: null },
              { slug: "klasifikasi-makhluk-hidup", judul: "Klasifikasi Makhluk Hidup", ringkasan: "Cara mengelompokkan makhluk hidup.", video: null, model3d: null },
            ],
          },
          {
            nama: "Kelas 8",
            materi: [
              { slug: "sistem-pencernaan", judul: "Sistem Pencernaan", ringkasan: "Perjalanan makanan di dalam tubuh.", video: null, model3d: "/models/intestine.glb" },
              { slug: "sistem-peredaran-darah", judul: "Sistem Peredaran Darah", ringkasan: "Jantung dan aliran darah.", video: null, model3d: "/models/heart.glb" },
              { slug: "sistem-ekskresi", judul: "Sistem Ekskresi", ringkasan: "Ginjal dan pembuangan zat sisa.", video: null, model3d: "/models/kidneys.glb" },
              { slug: "indra-penglihatan", judul: "Indra Penglihatan", ringkasan: "Struktur mata dan cara kerjanya.", video: null, model3d: "/models/eyeball.glb" },
            ],
          },
          {
            nama: "Kelas 9",
            materi: [
              { slug: "tata-surya", judul: "Tata Surya", ringkasan: "Planet dan benda langit di sekitar kita.", video: null, model3d: "procedural:tata-surya" },
            ],
          },
        ],
      },
    ],
  },
  {
    jenjang: "sma",
    nama: "SMA",
    deskripsi: "Materi Fisika, Kimia, dan Biologi untuk kelas 10, 11, dan 12.",
    mapel: [
      {
        slug: "fisika",
        nama: "Fisika",
        kelas: [
          {
            nama: "Kelas 10",
            materi: [
              { slug: "gerak-lurus", judul: "Gerak Lurus", ringkasan: "GLB dan GLBB dengan animasi.", video: null, model3d: null },
            ],
          },
          {
            nama: "Kelas 11",
            materi: [
              { slug: "gelombang", judul: "Gelombang Mekanik", ringkasan: "Gelombang transversal dan longitudinal.", video: null, model3d: null },
            ],
          },
        ],
      },
      {
        slug: "kimia",
        nama: "Kimia",
        kelas: [
          {
            nama: "Kelas 10",
            materi: [
              { slug: "struktur-atom", judul: "Struktur Atom", ringkasan: "Model atom dan konfigurasi elektron.", video: null, model3d: "procedural:atom" },
            ],
          },
        ],
      },
      {
        slug: "biologi",
        nama: "Biologi",
        kelas: [
          {
            nama: "Kelas 11",
            materi: [
              { slug: "sistem-saraf", judul: "Sistem Saraf", ringkasan: "Otak dan pusat kendali tubuh.", video: null, model3d: "/models/brain.glb" },
            ],
          },
          {
            nama: "Kelas 12",
            materi: [
              { slug: "dna", judul: "DNA dan Sintesis Protein", ringkasan: "Replikasi, transkripsi, dan translasi.", video: null, model3d: null },
            ],
          },
        ],
      },
      {
        slug: "informatika",
        nama: "Informatika",
        kelas: [
          {
            nama: "Kelas 10",
            materi: [
              { slug: "algoritma-sorting", judul: "Algoritma Sorting", ringkasan: "Bandingkan Bubble, Selection, Insertion, Merge, dan Quick Sort secara visual.", video: null, model3d: null, simulasi: "sorting" },
            ],
          },
        ],
      },
    ],
  },
];
