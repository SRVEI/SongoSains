// Dialog bergaya video "Kok Bisa?" untuk studi kasus nyata: dua pembicara
// (Penasaran & Jelasha) berbincang menjawab pertanyaan "kok bisa", lengkap
// dengan suara narasi dan subtitle per giliran bicara.
import { useEffect, useMemo, useState } from "react";
import { barisSubtitel } from "./VideoNarasi.jsx";

function pilihSuara() {
  const suara = window.speechSynthesis?.getVoices?.() ?? [];
  return (
    suara.find((v) => v.lang?.toLowerCase().startsWith("id")) ??
    suara.find((v) => v.lang?.toLowerCase().startsWith("ms")) ??
    suara[0] ??
    null
  );
}

// Naskah format: [{ siapa: "penasaran"|"jelasha", teks: "..." }, ...]
export default function KokBisaDialog({ dialog, judul = "Kok bisa? — studi kasus" }) {
  const [posisi, setPosisi] = useState(0);
  const [suaraNyala, setSuaraNyala] = useState(true);
  const dukungan = typeof window !== "undefined" && "speechSynthesis" in window;
  const baris = useMemo(
    () => (dialog ?? []).filter((d) => d?.teks).map((d) => ({ ...d, kalimat: barisSubtitel(d.teks) })),
    [dialog]
  );

  // Bicara giliran aktif, lalu lanjut otomatis.
  useEffect(() => {
    if (!suaraNyala || !dukungan || baris.length === 0) return undefined;
    const giliran = baris[posisi];
    if (!giliran) return undefined;
    window.speechSynthesis.cancel();

    const ujaran = new SpeechSynthesisUtterance(giliran.teks);
    ujaran.lang = "id-ID";
    ujaran.rate = 1.0;
    ujaran.pitch = giliran.siapa === "penasaran" ? 1.15 : 0.95;
    const suara = pilihSuara();
    if (suara) ujaran.voice = suara;
    ujaran.onend = () => setPosisi((p) => (p + 1 < baris.length ? p + 1 : 0));
    window.speechSynthesis.speak(ujaran);

    return () => window.speechSynthesis.cancel();
  }, [posisi, suaraNyala, dukungan, baris]);

  if (!baris.length) return null;

  return (
    <div className="rounded-2xl border border-line bg-raised p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">{judul}</p>
        <div className="flex gap-2">
          {dukungan && (
            <button
              type="button"
              className={suaraNyala ? "btn-primary" : "btn-secondary"}
              aria-pressed={suaraNyala}
              onClick={() => {
                setSuaraNyala((v) => !v);
                setPosisi(0);
              }}
            >
              {suaraNyala ? "🔊 Dialog nyala" : "🔇 Dialog mati"}
            </button>
          )}
          <button type="button" className="btn-secondary" onClick={() => setPosisi((p) => (p + 1) % baris.length)}>
            Ganti giliran ▸
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {baris.map((d, i) => {
          const aktif = i === posisi && suaraNyala;
          const penasaran = d.siapa === "penasaran";
          return (
            <div key={i} className={`flex ${penasaran ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] rounded-2xl border border-line px-4 py-2 text-sm leading-relaxed ${aktif ? "bg-green font-medium text-ink" : penasaran ? "bg-surface" : "bg-surface/60"
                  }`}
              >
                <p className="text-xs uppercase tracking-wide text-white/50">
                  {penasaran ? "🎵 Penasaran" : "💬 Menjelaskan"}
                </p>
                <p className="mt-1">{d.teks}</p>
              </div>
            </div>
          );
        })}
      </div>
      {!suaraNyala && dukungan && (
        <p className="mt-3 text-sm text-white/60">Dialog sedang dibisukan — teks tetap tampil.</p>
      )}
      {!dukungan && (
        <p className="mt-3 text-sm text-white/60">Browser ini tidak mendukung suara — dialog tampil sebagai teks.</p>
      )}
    </div>
  );
}
