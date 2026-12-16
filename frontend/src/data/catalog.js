// Data contoh. Saat backend Laravel siap, data ini diganti dari endpoint /api/katalog.
// Struktur: jenjang > mapel > kelas > materi
// narasi: teks yang dibacakan dengan suara + ditampilkan sebagai subtitle.
// dialog: percakapan bergaya "Kok Bisa" untuk konten studi kasus nyata.
// hotspots: penjelasan saat bagian tertentu pada model 3D diklik.
import { narasiCatalog } from "./catalog-narasi.js";

function isiEkstra(judul) {
  return narasiCatalog[judul] ?? {};
}

export const catalog = buildCatalog();

function buildCatalog() {
  const data = [{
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
              {
                slug: "sel",
                judul: "Struktur Sel",
                ringkasan: "Mengenal bagian-bagian sel dan fungsinya.",
                video: null,
                model3d: null,
                kuis: [
                  {
                    tanya: "Organel yang menjadi pusat pengendali sel adalah...",
                    pilihan: ["Ribosom", "Nukleus", "Mitokondria", "Vakuola"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Organel yang berperan menghasilkan energi adalah...",
                    pilihan: ["Mitokondria", "Nukleus", "Lisosom", "Dinding sel"],
                    jawaban: 0,
                  },
                ],
              },
              {
                slug: "klasifikasi-makhluk-hidup",
                judul: "Klasifikasi Makhluk Hidup",
                ringkasan: "Cara mengelompokkan makhluk hidup.",
                video: null,
                model3d: null,
                kuis: [
                  {
                    tanya: "Ilmu yang mempelajari pengelompokan makhluk hidup disebut...",
                    pilihan: ["Taksonomi", "Ekologi", "Genetika", "Anatomi"],
                    jawaban: 0,
                  },
                  {
                    tanya: "Makhluk hidup berikut yang selnya eukariotik adalah...",
                    pilihan: ["Bakteri", "Arkea", "Jamur", "Virus"],
                    jawaban: 2,
                  },
                ],
              },
            ],
          },
          {
            nama: "Kelas 8",
            materi: [
              {
                slug: "sistem-pencernaan",
                judul: "Sistem Pencernaan",
                ringkasan: "Perjalanan makanan di dalam tubuh.",
                video: null,
                model3d: "/models/intestine.glb",
                kuis: [
                  {
                    tanya: "Enzim amilase di mulut mengubah amilum menjadi...",
                    pilihan: ["Protein", "Maltosa", "Lemak", "Vitamin"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Penyerapan sari makanan terutama terjadi di...",
                    pilihan: ["Lambung", "Usus halus", "Usus besar", "Kerongkongan"],
                    jawaban: 1,
                  },
                ],
              },
              {
                slug: "sistem-peredaran-darah",
                judul: "Sistem Peredaran Darah",
                ringkasan: "Jantung dan aliran darah.",
                video: null,
                model3d: "/models/heart.glb",
                kuis: [
                  {
                    tanya: "Pembuluh yang membawa darah dari jantung ke seluruh tubuh adalah...",
                    pilihan: ["Vena", "Arteri", "Kapiler", "Limfa"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Bagian jantung yang memompa darah ke seluruh tubuh adalah...",
                    pilihan: ["Serambi kanan", "Serambi kiri", "Bilik kanan", "Bilik kiri"],
                    jawaban: 3,
                  },
                ],
              },
              {
                slug: "sistem-ekskresi",
                judul: "Sistem Ekskresi",
                ringkasan: "Ginjal dan pembuangan zat sisa.",
                video: null,
                model3d: "/models/kidneys.glb",
                kuis: [
                  {
                    tanya: "Organ utama yang membuang urea dari darah adalah...",
                    pilihan: ["Ginjal", "Hati", "Kulit", "Paru-paru"],
                    jawaban: 0,
                  },
                  {
                    tanya: "Zat sisa pernapasan yang dikeluarkan paru-paru adalah...",
                    pilihan: ["Urea", "Karbon dioksida", "Asam urat", "Garam"],
                    jawaban: 1,
                  },
                ],
              },
              {
                slug: "indra-penglihatan",
                judul: "Indra Penglihatan",
                ringkasan: "Struktur mata dan cara kerjanya.",
                video: null,
                model3d: "/models/eyeball.glb",
                kuis: [
                  {
                    tanya: "Bagian mata yang mengatur banyaknya cahaya yang masuk adalah...",
                    pilihan: ["Retina", "Iris", "Kornea", "Lensa"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Lensa mata memfokuskan cahaya tepat pada...",
                    pilihan: ["Iris", "Retina", "Sklera", "Kornea"],
                    jawaban: 1,
                  },
                ],
              },
            ],
          },
          {
            nama: "Kelas 9",
            materi: [
              {
                slug: "tata-surya",
                judul: "Tata Surya",
                ringkasan: "Planet dan benda langit di sekitar kita.",
                video: null,
                model3d: "procedural:tata-surya",
                kuis: [
                  {
                    tanya: "Planet yang paling dekat dengan Matahari adalah...",
                    pilihan: ["Venus", "Merkurius", "Bumi", "Mars"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Benda langit yang mengelilingi planet disebut...",
                    pilihan: ["Komet", "Asteroid", "Satelit", "Meteor"],
                    jawaban: 2,
                  },
                ],
              },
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
              {
                slug: "gerak-lurus",
                judul: "Gerak Lurus",
                ringkasan: "GLB dan GLBB dengan animasi.",
                video: null,
                model3d: null,
                kuis: [
                  {
                    tanya: "Gerak dengan kecepatan tetap disebut...",
                    pilihan: ["GLBB", "GLB", "Gerak melingkar", "Gerak parabola"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Satuan percepatan dalam SI adalah...",
                    pilihan: ["m/s", "m/s²", "m²/s", "Newton"],
                    jawaban: 1,
                  },
                ],
              },
            ],
          },
          {
            nama: "Kelas 11",
            materi: [
              {
                slug: "gelombang",
                judul: "Gelombang Mekanik",
                ringkasan: "Gelombang transversal dan longitudinal.",
                video: null,
                model3d: null,
                kuis: [
                  {
                    tanya: "Gelombang yang arah getarnya tegak lurus arah rambat disebut...",
                    pilihan: ["Longitudinal", "Transversal", "Elektromagnetik", "Stasioner"],
                    jawaban: 1,
                  },
                  {
                    tanya: "Satuan frekuensi adalah...",
                    pilihan: ["Hertz", "Meter", "Sekon", "Newton"],
                    jawaban: 0,
                  },
                ],
              },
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
              {
                slug: "struktur-atom",
                judul: "Struktur Atom",
                ringkasan: "Model atom dan konfigurasi elektron.",
                video: null,
                model3d: "procedural:atom",
                kuis: [
                  {
                    tanya: "Partikel atom yang bermuatan negatif adalah...",
                    pilihan: ["Proton", "Neutron", "Elektron", "Nukleon"],
                    jawaban: 2,
                  },
                  {
                    tanya: "Nomor atom menunjukkan jumlah...",
                    pilihan: ["Neutron", "Proton", "Nukleon", "Elektron valensi"],
                    jawaban: 1,
                  },
                ],
              },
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
              {
                slug: "sistem-saraf",
                judul: "Sistem Saraf",
                ringkasan: "Otak dan pusat kendali tubuh.",
                video: null,
                model3d: "/models/brain.glb",
                kuis: [
                  {
                    tanya: "Unit terkecil penyusun sistem saraf adalah...",
                    pilihan: ["Neuron", "Dendrit", "Akson", "Sinapsis"],
                    jawaban: 0,
                  },
                  {
                    tanya: "Bagian otak yang mengatur keseimbangan tubuh adalah...",
                    pilihan: ["Serebrum", "Serebelum", "Medula oblongata", "Hipotalamus"],
                    jawaban: 1,
                  },
                ],
              },
            ],
          },
          {
            nama: "Kelas 12",
            materi: [
              {
                slug: "dna",
                judul: "DNA dan Sintesis Protein",
                ringkasan: "Replikasi, transkripsi, dan translasi.",
                video: null,
                model3d: null,
                kuis: [
                  {
                    tanya: "Basa nitrogen yang berpasangan dengan guanin adalah...",
                    pilihan: ["Adenin", "Timin", "Sitosin", "Urasil"],
                    jawaban: 2,
                  },
                  {
                    tanya: "Proses pembentukan mRNA dari DNA disebut...",
                    pilihan: ["Replikasi", "Transkripsi", "Translasi", "Mutasi"],
                    jawaban: 1,
                  },
                ],
              },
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
  }];
  return data
  .map((j) => ({
    ...j,
    mapel: j.mapel.map((m) => ({
      ...m,
      kelas: m.kelas.map((k) => ({
        ...k,
        materi: k.materi.map((mt) => ({ ...mt, ...isiEkstra(mt.judul) })),
      })),
    })),
  }));
}
