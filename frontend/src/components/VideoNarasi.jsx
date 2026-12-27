// Narasi suara + subtitle untuk konten video/animasi.
// Suara memakai Web Speech API (bawaan browser, tanpa file audio) dan
// subtitle/lirik ditampilkan baris demi baris, sinkron dengan kalimat
// yang sedang dibacakan. Keduanya bisa dimatikan sendiri-sendiri.
import { useEffect, useMemo, useState } from "react";

function pilihSuara() {
  const suara = window.speechSynthesis?.getVoices?.() ?? [];
  // Utamakan suara bahasa Indonesia, lalu Melayu, lalu suara pertama yang ada.
  return (
    suara.find((v) => v.lang?.toLowerCase().startsWith("id")) ??
    suara.find((v) => v.lang?.toLowerCase().startsWith("ms")) ??
    suara[0] ??
    null
  );
}

// Pecah naskah menjadi baris subtitle: satu kalimat per baris.
export function barisSubtitel(naskah) {
  if (!naskah) return [];
  return String(naskah)
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function VideoNarasi({
  naskah,
  judul = "Narasi",
  suaraAktif,
  onToggleSuara,
  subtitelAktif,
  onToggleSubtitel,
}) {
  const [indeks, setIndeks] = useState(-1);
  const [dukungan, setDukungan] = useState(true);
  const baris = useMemo(() => barisSubtitel(naskah), [naskah]);

  // Suara mungkin baru tersedia beberapa saat setelah halaman menyala.
  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setDukungan(false);
      return undefined;
    }
    const muat = () => setDukungan(true);
    window.speechSynthesis.addEventListener?.("voiceschanged", muat);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", muat);
      window.speechSynthesis.cancel();
    };
  }, []);

  // Bacakan naskah per kalimat; subtitle mengikuti kalimat yang dibacakan.
  useEffect(() => {
    if (!suaraAktif || !dukungan) return undefined;
    window.speechSynthesis.cancel();
    let selesai = false;

    baris.forEach((kalimat, i) => {
      const ujaran = new SpeechSynthesisUtterance(kalimat);
      ujaran.lang = "id-ID";
      ujaran.rate = 0.98;
      const suara = pilihSuara();
      if (suara) ujaran.voice = suara;
      ujaran.onstart = () => setIndeks(i);
      ujaran.onend = () => {
        if (i === baris.length - 1 && !selesai) {
          setIndeks(-1);
        }
      };
      window.speechSynthesis.speak(ujaran);
    });

    return () => {
      selesai = true;
      window.speechSynthesis.cancel();
      setIndeks(-1);
    };
  }, [suaraAktif, dukungan, naskah]);

  const tampil = subtitelAktif
    ? baris.map((teks, i) => ({ teks, aktif: i === indeks }))
    : [];

  return (
    <div className="rounded-2xl border border-line bg-raised p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">{judul}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={suaraAktif ? "btn-primary" : "btn-secondary"}
            aria-pressed={suaraAktif}
            onClick={onToggleSuara}
            disabled={!dukungan}
            title={dukungan ? "Nyalakan/matikan suara narasi" : "Browser ini tidak mendukung suara narasi"}
          >
            {suaraAktif ? "🔊 Suara nyala" : "🔇 Suara mati"}
          </button>
          <button
            type="button"
            className={subtitelAktif ? "btn-primary" : "btn-secondary"}
            aria-pressed={subtitelAktif}
            onClick={onToggleSubtitel}
          >
            {subtitelAktif ? "Subtitel nyala" : "Subtitel mati"}
          </button>
        </div>
      </div>

      <div className="mt-3 min-h-24 space-y-1" aria-live="polite">
        {tampil.length === 0 ? (
          <p className="text-sm text-white/60">
            Nyalakan subtitel untuk mengikuti teks narasi, dan suara untuk mendengarkan.
          </p>
        ) : (
          tampil.map((b, i) => (
            <p
              key={i}
              className={
                b.aktif
                  ? "rounded-lg bg-green px-3 py-1 font-medium text-ink"
                  : "rounded-lg px-3 py-1 text-white/60"
              }
            >
              {b.teks}
            </p>
          ))
        )}
      </div>
      {!dukungan && (
        <p className="mt-2 text-sm text-white/60">
          Suara narasi tidak tersedia di browser ini — subtitel tetap bisa dipakai.
        </p>
      )}
    </div>
  );
}
