import { useEffect, useMemo, useRef, useState } from "react";
import { rumusUntukMapel } from "../data/rumus-mapel.js";
import { cariRumus } from "../lib/rumusCari.js";

const warnaAksen = [
  "border-green/60 hover:shadow-[0_0_28px_rgba(57,255,136,0.2)]",
  "border-cyan/60 hover:shadow-[0_0_28px_rgba(34,230,255,0.2)]",
  "border-pink/60 hover:shadow-[0_0_28px_rgba(255,75,216,0.2)]",
  "border-violet/60 hover:shadow-[0_0_28px_rgba(168,85,247,0.2)]",
];

const warnaLabel = [
  "text-green border-green/40 bg-green/10",
  "text-cyan border-cyan/40 bg-cyan/10",
  "text-pink border-pink/40 bg-pink/10",
  "text-violet border-violet/40 bg-violet/10",
];

export default function ArtboardRumus({ mapel, namaMapel, jenjang }) {
  const semua = useMemo(() => rumusUntukMapel(mapel), [mapel]);
  const kategori = useMemo(
    () => ["Semua", ...new Set(semua.map((item) => item.kategori))],
    [semua]
  );
  const [filter, setFilter] = useState("Semua");
  const [kata, setKata] = useState("");
  const [tersalin, setTersalin] = useState(null);
  const timerSalin = useRef(null);

  useEffect(() => {
    setFilter("Semua");
    setKata("");
    setTersalin(null);
  }, [mapel, jenjang]);

  useEffect(() => () => clearTimeout(timerSalin.current), []);

  if (semua.length === 0) return null;

  const tampil = cariRumus(semua, { kategori: filter, kata });

  const salin = async (item) => {
    try {
      await navigator.clipboard.writeText(`${item.judul}: ${item.rumus}`);
      setTersalin(item.id);
    } catch {
      setTersalin(`gagal:${item.id}`);
    }
    clearTimeout(timerSalin.current);
    timerSalin.current = setTimeout(() => setTersalin(null), 2000);
  };

  const infoStatus = tersalin
    ? tersalin.startsWith("gagal:")
      ? "Rumus tidak dapat disalin. Salin manual dari kotak rumus."
      : "Rumus disalin."
    : kata.trim()
      ? `${tampil.length} rumus ditemukan.`
      : "";

  return (
    <section
      id="artboard-rumus"
      aria-labelledby="judul-artboard-rumus"
      className="mb-10 rounded-[40px] border border-line bg-surface p-4 shadow-[0_5px_0_0_#22e6ff] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 px-2 pb-4 sm:px-4">
        <div>
          <span className="inline-flex rounded-full border border-cyan/50 bg-cyan/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-cyan">
            Artboard
          </span>
          <h2 id="judul-artboard-rumus" className="mt-3 text-2xl font-medium sm:text-3xl">
            Artboard Rumus <span className="text-green">{namaMapel}</span>
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-white/70">
            Rumus inti {namaMapel} sudah tersusun di papan. Gunakan filter topik untuk melihat
            rumus yang kamu butuhkan.
          </p>
        </div>
        <span className="rounded-2xl border border-line bg-raised px-4 py-2 text-sm text-white/80">
          {semua.length} rumus
        </span>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-line/80 bg-raised p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(rgba(34,230,255,0.18) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-violet/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-green/10 blur-3xl"
        />

        <div className="relative">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <label className="flex min-w-[220px] flex-1 items-center">
              <span className="sr-only">Cari rumus</span>
              <input
                type="search"
                value={kata}
                onChange={(e) => setKata(e.target.value)}
                maxLength={80}
                placeholder="Cari rumus, mis. newton atau luas"
                className="w-full rounded-full border border-line bg-surface px-4 py-2 text-sm text-white placeholder:text-white/40"
              />
            </label>
            <span className="text-sm text-white/60" aria-hidden="true">
              {tampil.length} dari {semua.length}
            </span>
            <p className="sr-only" role="status" aria-live="polite">
              {infoStatus}
            </p>
          </div>

          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter topik rumus">
            {kategori.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={
                  filter === item
                    ? "btn-primary px-4 py-2 text-sm"
                    : "btn-secondary px-4 py-2 text-sm"
                }
              >
                {item}
              </button>
            ))}
          </div>

          {tampil.length === 0 && (
            <p className="rounded-2xl border border-line bg-surface/90 p-6 text-center text-sm text-white/70">
              Tidak ada rumus yang cocok. Ubah kata pencarian atau pilih topik “Semua”.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {tampil.map((item, index) => {
              const warna = index % warnaAksen.length;
              return (
                <article
                  key={item.id}
                  className={`rounded-2xl border bg-surface/90 p-5 backdrop-blur-sm transition-all duration-200 ${warnaAksen[warna]}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${warnaLabel[warna]}`}
                    >
                      {item.kategori}
                    </span>
                    <span className="text-xs text-white/40" aria-hidden="true">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium">{item.judul}</h3>
                  <p className="mt-3 overflow-x-auto rounded-xl border border-line/70 bg-ink/70 px-4 py-3 font-mono text-base leading-relaxed text-green sm:text-lg">
                    {item.rumus}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{item.keterangan}</p>
                  <button type="button" className="btn-mini mt-3" onClick={() => salin(item)}>
                    {tersalin === item.id ? "Tersalin ✓" : "Salin rumus"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
