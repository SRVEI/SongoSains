// Pemilihan ilustrasi untuk konsep inti OSN berdasarkan istilah dan judul bab.
// Setiap bidang punya ilustrasi bawaan; kata kunci spesifik didahulukan agar
// konsep seperti "Segitiga" atau "Pewarisan Mendel" mendapat gambar yang tepat.
// Fungsi ini murni (tanpa JSX) supaya bisa diuji dengan node --test.

const LABEL = {
  segitiga: "Segitiga dan sudut-sudutnya",
  lingkaran: "Lingkaran, jari-jari, dan tali busur",
  grafik: "Grafik fungsi pada bidang koordinat",
  bilangan: "Garis bilangan dan blok nilai tempat",
  peluang: "Percobaan peluang dengan dadu dan kelereng",
  bangunRuang: "Bangun ruang dan jaring-jaringnya",
  vektor: "Diagram gaya bebas (vektor)",
  gelombang: "Gelombang: puncak, lembah, dan panjang gelombang",
  listrik: "Rangkaian listrik sederhana",
  magnet: "Medan magnet dan gaya Lorentz",
  gerak: "Lintasan gerak benda",
  optik: "Pembiasan cahaya pada lensa",
  atom: "Model atom: inti dan elektron",
  molekul: "Ikatan antaratom dalam molekul",
  reaksi: "Reaksi kimia dalam labu",
  sel: "Struktur sel dan organelnya",
  dna: "DNA dan pewarisan sifat",
  ekosistem: "Jaring makanan dalam ekosistem",
  orbit: "Orbit benda langit mengelilingi pusat massa",
  bintang: "Bintang dan spektrum cahayanya",
  graf: "Graf: simpul dan sisi",
  algoritma: "Langkah algoritma: urut dan cari",
  strukturData: "Struktur data pohon biner",
  kurvaEkonomi: "Kurva permintaan dan penawaran",
  peta: "Peta, skala, dan arah mata angin",
  bumi: "Lapisan Bumi dan tektonik lempeng",
  iklim: "Siklus air dan cuaca",
  timeline: "Garis waktu peristiwa sejarah",
  masyarakat: "Interaksi sosial antarindividu dan kelompok",
  data: "Diagram batang dari sekumpulan data",
};

// Ilustrasi bawaan per bidang lomba bila tidak ada kata kunci yang cocok.
const BAWAAN_BIDANG = {
  matematika: "grafik",
  fisika: "vektor",
  kimia: "atom",
  informatika: "graf",
  biologi: "sel",
  astronomi: "orbit",
  ekonomi: "kurvaEkonomi",
  kebumian: "bumi",
  geografi: "peta",
  ipa: "gelombang",
  ips: "peta",
};

// Urutan penting: yang spesifik didahulukan sebelum yang umum.
const KATA_KUNCI = [
  ["dna", ["dna", "kromosom", "meiosis", "mitosis", "pewarisan", "mendel", "mutasi", "ekspresi gen", "genetika", "sifat menurun"]],
  ["sel", ["organel", "membran sel", "transport sel", "teori sel", "fotosintesis", "sel hewan", "sel tumbuhan"]],
  ["ekosistem", ["ekosistem", "rantai makanan", "jaring makanan", "habitat", "populasi", "komunitas", "keanekaragaman hayati", "simbiosis"]],
  ["atom", ["model atom", "bilangan kuantum", "konfigurasi elektron", "partikel dasar", "isotop", "radioaktif", "spektrum atom"]],
  ["molekul", ["ikatan kimia", "ikatan kovalen", "ikatan ion", "geometri molekul", "hibridisasi", "lewis"]],
  ["reaksi", ["persamaan reaksi", "pereaksi pembatas", "stoikiometri", "titrasi", "kesetimbangan kimia", "laju reaksi", "reaksi redoks", "asam basa"]],
  ["orbit", ["orbit", "hukum kepler", "tata surya", "mekanika langit", "gravitasi", "fase bulan", "elongasi", "revolusi", "rotasi bumi"]],
  ["bintang", ["bintang", "luminositas", "magnitudo", "spektrum", "diagram hertzsprung", "supernova", "matahari"]],
  ["galaksi", ["galaksi", "kosmologi", "bima sakti", "nebula"]],
  ["kurvaEkonomi", ["permintaan", "penawaran", "elastisitas", "keseimbangan pasar", "perilaku konsumen", "kurva", "inflasi", "pdb", "pendapatan nasional"]],
  ["bumi", ["tektonik", "lempeng", "geologi", "batuan", "mineral", "gunung api", "gempa", "deformasi", "fosil", "paleontologi"]],
  ["iklim", ["atmosfer", "cuaca", "iklim", "awan", "kelembapan", "tekanan udara", "angin", "siklus air", "hidrologi"]],
  ["peta", ["peta", "skala", "penginderaan jauh", "sig", "letak", "batas wilayah", "permukiman", "mobilitas", "spasial"]],
  ["timeline", ["sejarah", "praaksara", "hindu", "buddha", "islam", "kolonial", "kemerdekaan", "historiografi", "peristiwa"]],
  ["masyarakat", ["sosiologi", "interaksi sosial", "kelompok sosial", "lembaga sosial", "stratifikasi", "mobilitas sosial"]],
  ["graf", ["graf", "simpul", "sisi", "vertex", "edge", "lintasan terpendek", "dijkstra", "pewarnaan graf"]],
  ["strukturData", ["pohon biner", "binary tree", "stack", "antrean", "queue", "linked list", "rekursi", "struktur data"]],
  ["algoritma", ["pengurutan", "pencarian biner", "greedy", "algoritma", "kompleksitas", "pemrograman", "fungsi dan prosedur", "kontrol alur", "tipe data"]],
  ["magnet", ["medan magnet", "gaya lorentz", "induksi elektromagnetik", "fluks magnet", "elektromagnet"]],
  ["listrik", ["rangkaian", "hukum ohm", "hukum kirchhoff", "arus listrik", "tegangan", "daya listrik", "listrik"]],
  ["optik", ["cermin", "lensa", "pembiasan", "pemantulan", "optik", "gelombang cahaya", "difraksi", "interferensi"]],
  ["gelombang", ["gelombang", "bunyi", "frekuensi", "periode gelombang", "resonansi"]],
  ["gerak", ["kinematika", "glb", "glbb", "gerak", "kecepatan", "percepatan", "proyektil", "parabola"]],
  ["vektor", ["hukum newton", "gaya", "energi mekanik", "momentum", "impuls", "gesekan", "tumbukan", "kesetimbangan benda"]],
  ["segitiga", ["segitiga", "sudut", "kesebangunan", "kekongruenan", "teorema phytagoras", "pitagoras", "trigonometri"]],
  ["lingkaran", ["lingkaran", "jari-jari", "diameter", "tali busur", "sudut pusat", "garis singgung"]],
  ["bangunRuang", ["bangun ruang", "kubus", "balok", "prisma", "limas", "tabung", "kerucut", "bola", "volume bangun"]],
  ["peluang", ["peluang", "probabilitas", "dadu", "koin", "kombinasi", "permutasi", "faktorial"]],
  ["grafik", ["fungsi kuadrat", "fungsi", "parabola", "grafik", "persamaan garis", "gradien", "limit", "turunan", "integral"]],
  ["data", ["statistika", "mean", "median", "modus", "diagram", "data", "rata-rata", "jangkauan"]],
  ["bilangan", ["bilangan", "keterbagian", "faktorisasi", "fpB", "fpb", "kpk", "prima", "modulo", "kongruen", "persamaan linear", "pertidaksamaan", "sistem persamaan", "aljabar", "polinomial", "eksponen", "logaritma"]],
];

export function labelGambar(scene) {
  return LABEL[scene] ?? LABEL.grafik;
}

export function daftarScene() {
  return Object.keys(LABEL);
}

// Memilih ilustrasi untuk satu konsep inti.
export function pilihGambar({ bidang, istilah = "", judul = "" } = {}) {
  const teks = `${istilah} ${judul}`.toLowerCase();

  // Kosmologi/galaksi cukup digambar sebagai orbit bintang yang besar.
  if (teks.includes("galaksi") || teks.includes("kosmologi")) return "orbit";

  for (const [scene, kata] of KATA_KUNCI) {
    if (kata.some((k) => teks.includes(k))) return scene;
  }
  return BAWAAN_BIDANG[bidang] ?? "grafik";
}
