// Pembaca suara Indonesia untuk dialog animasi kartun.
// Memakai Web Speech API (bawaan browser) dengan bahasa id-ID.
// Bila perangkat tidak punya suara bahasa Indonesia, tetap memilih suara
// terbaik yang ada dan mengutamakan aksen yang paling mendekati, sambil
// memberi tahu pengguna lewat status agar mereka bisa memasang paket suara.

const BAHASA = "id-ID";

let daftarSuara = typeof window !== "undefined" && "speechSynthesis" in window
  ? window.speechSynthesis.getVoices?.() ?? []
  : [];

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    daftarSuara = window.speechSynthesis.getVoices?.() ?? [];
  });
}

export function dukunganSuara() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function muatSuara() {
  if (!dukunganSuara()) return [];
  const daftar = window.speechSynthesis.getVoices?.() ?? [];
  if (daftar.length > 0) daftarSuara = daftar;
  return daftarSuara;
}

// Utamakan suara Indonesia (id-ID), lalu Melayu, lalu suara bernuansa lain.
export function pilihSuaraIndonesia() {
  const daftar = muatSuara();
  const cari = (awal) => daftar.find((v) => v.lang?.toLowerCase().startsWith(awal));
  return cari("id") ?? cari("ms") ?? cari("jv") ?? daftar[0] ?? null;
}

// Apakah perangkat punya suara bahasa Indonesia?
export function adaSuaraIndonesia() {
  return Boolean(muatSuara().some((v) => v.lang?.toLowerCase().startsWith("id")));
}

// Nada suara berbeda per tokoh agar terdengar seperti dialog, bukan bacaan datar.
const NADA_TOKOH = {
  rani: 1.3,
  bima: 1.05,
  nenek: 0.85,
  pakguru: 0.9,
  dokter: 0.95,
  ilmuwan: 1.0,
  astronot: 0.9,
  petani: 0.95,
  nelayan: 0.9,
  programer: 1.1,
  robot: 0.6,
  kucing: 1.45,
  narrator: 1.0,
};

export function nadaTokoh(siapa) {
  return NADA_TOKOH[siapa] ?? 1.0;
}

// Bacakan satu kalimat dengan suara Indonesia.
// Mengembalikan Promise yang selesai saat ucapan selesai/dibatalkan.
export function bacakan(teks, { siapa = "narrator", kecepatan = 1, onMulai, onPerkataan } = {}) {
  if (!dukunganSuara() || !teks) return Promise.resolve();
  window.speechSynthesis.cancel();
  return new Promise((resolve) => {
    const ujaran = new window.SpeechSynthesisUtterance(teks);
    ujaran.lang = BAHASA;
    ujaran.rate = kecepatan;
    ujaran.pitch = nadaTokoh(siapa);
    const suara = pilihSuaraIndonesia();
    if (suara) ujaran.voice = suara;
    ujaran.onstart = () => onMulai?.();
    // Dipakai untuk menggerakkan mulut tokoh selama kalimat diucapkan.
    ujaran.onboundary = (e) => {
      if (e.name === "word" || e.name === "sentence") onPerkataan?.(e);
    };
    ujaran.onend = () => resolve();
    ujaran.onerror = () => resolve();
    window.speechSynthesis.speak(ujaran);
    // Safety: beberapa browser tidak memanggil onend (mis. saat tab tersembunyi).
    const batas = 1200 + teks.length * 110;
    setTimeout(resolve, batas);
  });
}

export function hentikanSuara() {
  if (dukunganSuara()) window.speechSynthesis.cancel();
}
