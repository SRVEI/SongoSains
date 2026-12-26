import { useEffect, useMemo, useState } from "react";

function ringkasNaskah(naskah) {
  return String(naskah ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

export default function CartoonVideoScene({ judul, naskah = "" }) {
  const [berjalan, setBerjalan] = useState(true);
  const [frame, setFrame] = useState(0);
  const teks = useMemo(() => ringkasNaskah(naskah), [naskah]);
  const kalimat = useMemo(
    () => teks.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 5),
    [teks]
  );

  useEffect(() => {
    if (!berjalan || kalimat.length === 0) return undefined;
    const timer = window.setInterval(() => {
      setFrame((nilai) => (nilai + 1) % kalimat.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [berjalan, kalimat.length]);

  const aktif = kalimat[frame] ?? judul;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-raised to-ink">
      <div className="relative h-[320px] sm:h-[430px]" aria-label={`Panggung animasi kartun 3D: ${judul}`}>
        <div className="absolute inset-0 opacity-30 cartoon-grid" />
        <div className="absolute bottom-10 left-[8%] h-28 w-28 sm:h-36 sm:w-36 rounded-full border-4 border-ink bg-cyan cartoon-character cartoon-character-left">
          <span className="absolute left-[24%] top-[30%] h-3 w-3 rounded-full bg-ink" />
          <span className="absolute right-[24%] top-[30%] h-3 w-3 rounded-full bg-ink" />
          <span className="absolute bottom-[28%] left-1/2 h-4 w-12 -translate-x-1/2 rounded-b-full border-b-4 border-ink" />
        </div>
        <div className="absolute bottom-16 right-[8%] h-24 w-24 sm:h-32 sm:w-32 rounded-[44%] border-4 border-ink bg-pink cartoon-character cartoon-character-right">
          <span className="absolute left-[22%] top-[34%] h-3 w-3 rounded-full bg-ink" />
          <span className="absolute right-[22%] top-[34%] h-3 w-3 rounded-full bg-ink" />
          <span className="absolute bottom-[24%] left-1/2 h-3 w-10 -translate-x-1/2 rounded-full bg-ink" />
        </div>
        <div className="absolute bottom-6 left-1/2 h-7 w-[72%] -translate-x-1/2 rounded-[50%] bg-green/25 blur-sm" />
        <div className="absolute left-1/2 top-6 max-w-[82%] -translate-x-1/2 rounded-2xl border border-white/15 bg-ink/85 px-4 py-3 text-center text-sm leading-relaxed shadow-xl sm:text-base">
          {aktif}
        </div>
        <span className="absolute right-4 top-4 rounded-full border border-line bg-black/60 px-3 py-1 text-xs">
          Animasi kartun 3D
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
        <p className="text-sm text-white/70">Adegan ringkas untuk mendukung narasi materi</p>
        <button
          type="button"
          className={berjalan ? "btn-mini" : "btn-mini"}
          aria-pressed={berjalan}
          onClick={() => setBerjalan((nilai) => !nilai)}
        >
          {berjalan ? "Jeda animasi" : "Putar animasi"}
        </button>
      </div>
    </div>
  );
}
