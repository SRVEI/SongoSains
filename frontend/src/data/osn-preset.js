// Preset visual AR/3D unik per modul OSN agar setiap bab punya tampilan
// yang berbeda, bukan grafik/peta generik yang sama. Dipakai oleh
// osn-silabus.js saat menyusun data modul. Modul dengan model3d anatomi
// tetap memakai model .glb dan tidak memakai preset ini.
export const presetOsn = {
  smp: {
    matematika: {
      "teori-bilangan": "faktor",
      aljabar: "fungsi",
      geometri: "bangun",
      kombinatorika: "jaring",
      statistika: "grafik",
    },
    ipa: {
      pengukuran: "batangukur",
      "gerak-dan-gaya": "proyektil",
      "zat-dan-perubahannya": "kalor",
      "makhluk-hidup": "sel",
      ekosistem: "ekosistem",
      "listrik-dan-magnet": "rangkaian",
      "sistem-organ-manusia": "otak",
    },
    ips: {
      geografi: "peta",
      sejarah: "kota",
      ekonomi: "pasar",
      sosiologi: "jaring",
      "interaksi-manusia-dan-lingkungan": "lereng",
    },
  },
  sma: {
    matematika: {
      aljabar: "fungsi",
      geometri: "bangun",
      "teori-bilangan": "faktor",
      kombinatorika: "jaring",
      ketaksamaan: "pasar",
      analisis: "fungsi",
    },
    fisika: {
      mekanika: "proyektil",
      elektromagnetisme: "rangkaian",
      termodinamika: "kalor",
      optik: "lensa",
      "fisika-modern": "atom",
      eksperimen: "batangukur",
    },
    kimia: {
      stoikiometri: "reaksi",
      "struktur-atom": "atom",
      "ikatan-kimia": "molekul",
      termokimia: "kalor",
      "kinetika-kimia": "reaksi",
      "kimia-organik": "molekul",
    },
    informatika: {
      "dasar-pemrograman": "kode",
      algoritma: "kode",
      "struktur-data": "kode",
      "matematika-diskret": "fungsi",
      graf: "jaring",
      kompleksitas: "grafik",
    },
    biologi: {
      "sel-dan-molekul": "sel",
      genetika: "dna",
      "fisiologi-tumbuhan": "tumbuhan",
      "fisiologi-hewan": "jantung",
      ekologi: "jaring",
      evolusi: "fosil",
    },
    astronomi: {
      "tata-surya": "orbit",
      bintang: "bintang",
      galaksi: "galaksi",
      kosmologi: "galaksi",
      "mekanika-langit": "satelit",
      astrofisika: "bintang",
    },
    ekonomi: {
      mikroekonomi: "pasar",
      makroekonomi: "grafik",
      keuangan: "uang",
      "ekonomi-internasional": "uang",
      "ekonomi-pembangunan": "kota",
      "studi-kasus": "pasar",
    },
    kebumian: {
      geologi: "lempeng",
      meteorologi: "cuaca",
      oseanografi: "laut",
      geofisika: "lempeng",
      paleontologi: "fosil",
      "ilmu-keplanetan": "satelit",
    },
    geografi: {
      "geografi-fisik": "lereng",
      "geografi-manusia": "kota",
      "geografi-regional": "kota",
      "sig-dan-penginderaan-jauh": "satelit",
      lingkungan: "cuaca",
      "perencanaan-ruang": "kota",
    },
  },
};

export function presetUntuk(jenjang, bidang, slug) {
  return presetOsn[jenjang]?.[bidang]?.[slug] ?? null;
}
