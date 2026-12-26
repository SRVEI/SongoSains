// Pemutar adegan video animasi kartun.
// Menerima daftar adegan (osn-narasi.js) berisi teks narasi + preset visual
// (latar, tokoh, prop, aksi dari osn-adegan-preset.js). Bila hanya naskah
// teks yang dikirim (katalog reguler), adegan dibuat otomatis dari kalimat
// dengan latar dan tokoh bergantian agar tetap ada cerita beradegan.
import { useEffect, useMemo, useState } from "react";
import { AKSI, LATAR, TOKOH } from "../data/osn-adegan-preset.js";

const LATAR_BAWAAN = ["sekolah", "rumah", "kota", "perpustakaan", "laboratorium", "sawah"];
const TOKOH_BAWAAN = ["rani", "bima"];

function ringkasNaskah(naskah) {
  return String(naskah ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

// Satu adegan ≈ 1–2 kalimat; durasi mengikuti panjang teks agar enak dibaca.
function durasiAdegan(teks) {
  const kata = String(teks).split(/\s+/).filter(Boolean).length;
  return Math.min(8000, Math.max(2800, 1600 + kata * 260));
}

function adeganDariNaskah(naskah) {
  const kalimat = ringkasNaskah(naskah)
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return kalimat.map((teks, i) => ({
    teks,
    latar: LATAR_BAWAAN[i % LATAR_BAWAAN.length],
    tokoh: [TOKOH_BAWAAN[i % TOKOH_BAWAAN.length]],
    aksi: i % 4 === 0 ? "kaget" : undefined,
  }));
}

function Aksesori({ rambut, warna }) {
  switch (rambut) {
    case "ponytail":
      return (
        <>
          <span className="absolute -right-[14%] top-[38%] h-[34%] w-[34%] rounded-full border-[3px] border-ink" style={{ background: warna }} />
          <span className="absolute left-1/2 top-[-6%] h-[16%] w-[46%] -translate-x-1/2 rounded-t-full border-[3px] border-ink" style={{ background: warna }} />
        </>
      );
    case "topi":
      return (
        <>
          <span className="absolute left-1/2 top-[-8%] h-[24%] w-[72%] -translate-x-1/2 rounded-t-full border-[3px] border-ink bg-pink" />
          <span className="absolute left-1/2 top-[12%] h-[8%] w-[96%] -translate-x-1/2 rounded-full border-[3px] border-ink bg-pink" />
        </>
      );
    case "konde":
      return (
        <span className="absolute left-1/2 top-[-14%] h-[26%] w-[26%] -translate-x-1/2 rounded-full border-[3px] border-ink bg-white/80" />
      );
    case "guru":
      return (
        <>
          <span className="absolute left-[16%] top-[30%] h-[20%] w-[24%] rounded-full border-[3px] border-ink bg-white/30" />
          <span className="absolute right-[16%] top-[30%] h-[20%] w-[24%] rounded-full border-[3px] border-ink bg-white/30" />
          <span className="absolute left-1/2 top-[38%] h-[6%] w-[16%] -translate-x-1/2 bg-ink" />
        </>
      );
    case "dokter":
      return (
        <span className="absolute bottom-[18%] left-1/2 h-[26%] w-[64%] -translate-x-1/2 rounded-b-2xl border-[3px] border-ink bg-white" />
      );
    case "liar":
      return (
        <>
          <span className="absolute left-[10%] top-[-12%] h-[20%] w-[22%] rounded-full border-[3px] border-ink bg-white" />
          <span className="absolute left-[40%] top-[-18%] h-[22%] w-[24%] rounded-full border-[3px] border-ink bg-white" />
          <span className="absolute right-[10%] top-[-10%] h-[18%] w-[22%] rounded-full border-[3px] border-ink bg-white" />
        </>
      );
    case "helm":
      return (
        <span className="absolute inset-[-10%] rounded-full border-[5px] border-white/70 bg-white/10" />
      );
    case "caping":
      return (
        <>
          <span className="absolute left-1/2 top-[-6%] h-[18%] w-[44%] -translate-x-1/2 rounded-t-full border-[3px] border-ink bg-[#e8c39e]" />
          <span className="absolute left-1/2 top-[8%] h-[10%] w-[112%] -translate-x-1/2 rounded-full border-[3px] border-ink bg-[#e8c39e]" />
        </>
      );
    case "topibulat":
      return (
        <>
          <span className="absolute left-1/2 top-[-8%] h-[22%] w-[56%] -translate-x-1/2 rounded-t-full border-[3px] border-ink bg-green" />
          <span className="absolute left-1/2 top-[10%] h-[8%] w-[88%] -translate-x-1/2 rounded-full border-[3px] border-ink bg-green" />
        </>
      );
    case "headset":
      return (
        <>
          <span className="absolute left-1/2 top-[-14%] h-[30%] w-[84%] -translate-x-1/2 rounded-t-full border-[5px] border-ink border-b-0" />
          <span className="absolute left-[-8%] top-[26%] h-[24%] w-[20%] rounded-lg border-[3px] border-ink bg-cyan" />
          <span className="absolute right-[-8%] top-[26%] h-[24%] w-[20%] rounded-lg border-[3px] border-ink bg-cyan" />
        </>
      );
    case "antena":
      return (
        <>
          <span className="absolute left-1/2 top-[-22%] h-[16%] w-[6%] -translate-x-1/2 bg-ink" />
          <span className="absolute left-1/2 top-[-32%] h-[14%] w-[14%] -translate-x-1/2 rounded-full border-[3px] border-ink bg-pink" />
        </>
      );
    case "telinga":
      return (
        <>
          <span className="absolute left-[6%] top-[-16%] h-[26%] w-[26%] rotate-[-18deg] rounded-tl-full border-[3px] border-ink" style={{ background: warna }} />
          <span className="absolute right-[6%] top-[-16%] h-[26%] w-[26%] rotate-[18deg] rounded-tr-full border-[3px] border-ink" style={{ background: warna }} />
        </>
      );
    default:
      return null;
  }
}

function Tokoh({ jenis, aksi, sisi }) {
  const info = TOKOH[jenis] ?? TOKOH.rani;
  const anim = AKSI[aksi]?.kelas ?? "";
  const bulat = info.kepala === "kotak" ? "rounded-2xl" : info.kepala === "kucing" ? "rounded-[44%]" : "rounded-full";

  return (
    <div
      className={[
        "absolute bottom-[10%] h-24 w-24 sm:h-32 sm:w-32",
        sisi === "kiri" ? "left-[8%]" : "right-[8%]",
        anim,
      ].join(" ")}
      aria-hidden="true"
    >
      <div
        className={`relative h-full w-full border-4 border-ink ${bulat} cartoon-character`}
        style={{ background: info.warna }}
      >
        <Aksesori rambut={info.rambut} warna={info.warna} />
        <span className="absolute left-[24%] top-[34%] h-3 w-3 rounded-full bg-ink" />
        <span className="absolute right-[24%] top-[34%] h-3 w-3 rounded-full bg-ink" />
        <span className="absolute bottom-[24%] left-1/2 h-3 w-10 -translate-x-1/2 rounded-full bg-ink" />
      </div>
      {AKSI[aksi]?.indikator && (
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xl drop-shadow">{AKSI[aksi].indikator}</span>
      )}
      <span className="sr-only">{info.nama}</span>
    </div>
  );
}

function Latar({ id }) {
  const latar = LATAR[id] ?? LATAR.sekolah;

  return (
    <>
      <div className="absolute inset-0 transition-[background] duration-500" style={{ background: latar.langit }} />
      <div className="absolute bottom-0 left-0 right-0 h-[26%] transition-colors duration-500" style={{ background: latar.tanah }} />
      {latar.dekor.map((d, i) => (
        <span
          key={`${id}-${i}`}
          className="absolute -translate-x-1/2 -translate-y-1/2 select-none drop-shadow-lg"
          style={{ left: d.x, top: d.y, fontSize: d.u }}
          aria-hidden="true"
        >
          {d.isi}
        </span>
      ))}
    </>
  );
}

export default function CartoonVideoScene({ judul, naskah = "", adegan }) {
  const [berjalan, setBerjalan] = useState(true);
  const [indeks, setIndeks] = useState(0);

  const daftar = useMemo(() => {
    if (Array.isArray(adegan) && adegan.length > 0) return adegan;
    return adeganDariNaskah(naskah);
  }, [adegan, naskah]);

  const adeganAktif = daftar[indeks] ?? null;
  const durasi = useMemo(
    () => (adeganAktif ? durasiAdegan(adeganAktif.teks) : 0),
    [adeganAktif]
  );

  // Ganti adegan otomatis selama animasi berjalan.
  useEffect(() => {
    if (!berjalan || daftar.length === 0) return undefined;
    const timer = window.setTimeout(() => {
      setIndeks((nilai) => (nilai + 1) % daftar.length);
    }, durasi);
    return () => window.clearTimeout(timer);
  }, [berjalan, daftar.length, indeks, durasi]);

  // Kembali ke awal saat konten berganti (pindah modul).
  useEffect(() => {
    setIndeks(0);
  }, [adegan, naskah]);

  if (!adeganAktif) {
    return (
      <div className="rounded-2xl border border-line bg-raised p-6 text-center text-white/70">
        Naskah animasi belum tersedia untuk materi ini.
      </div>
    );
  }

  const latar = LATAR[adeganAktif.latar] ?? LATAR.sekolah;
  const tokoh = (adeganAktif.tokoh ?? []).slice(0, 2);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-raised to-ink">
      <div className="relative h-[320px] sm:h-[430px]" aria-label={`Panggung animasi kartun: ${judul}`}>
        <Latar key={adeganAktif.latar} id={adeganAktif.latar} />
        <div className="absolute inset-0 opacity-20 cartoon-grid" />

        {tokoh.map((jenis, i) => (
          <Tokoh key={`${indeks}-${jenis}`} jenis={jenis} aksi={adeganAktif.aksi} sisi={i === 0 ? "kiri" : "kanan"} />
        ))}

        {adeganAktif.prop && (
          <span
            key={`prop-${indeks}`}
            className="adegan-prop absolute bottom-[34%] left-1/2 -translate-x-1/2 text-5xl sm:text-6xl drop-shadow-xl"
            aria-hidden="true"
          >
            {adeganAktif.prop}
          </span>
        )}

        <div
          key={`teks-${indeks}`}
          className="adegan-teks absolute left-1/2 top-6 max-w-[86%] -translate-x-1/2 rounded-2xl border border-white/20 bg-ink/85 px-4 py-3 text-center text-sm leading-relaxed shadow-xl sm:text-base"
        >
          {adeganAktif.teks}
        </div>

        <span className="absolute right-4 top-4 rounded-full border border-line bg-black/60 px-3 py-1 text-xs">
          Adegan {indeks + 1}/{daftar.length} · {latar.nama}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn-mini"
            onClick={() => setIndeks((nilai) => (nilai - 1 + daftar.length) % daftar.length)}
            aria-label="Adegan sebelumnya"
          >
            ←
          </button>
          <button
            type="button"
            className="btn-mini"
            aria-pressed={berjalan}
            onClick={() => setBerjalan((nilai) => !nilai)}
          >
            {berjalan ? "Jeda" : "Putar"}
          </button>
          <button
            type="button"
            className="btn-mini"
            onClick={() => setIndeks((nilai) => (nilai + 1) % daftar.length)}
            aria-label="Adegan berikutnya"
          >
            →
          </button>
          <div className="ml-2 flex gap-1" aria-hidden="true">
            {daftar.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${i === indeks ? "bg-green" : "bg-white/30"}`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-white/70">
          Adegan cerita {judul} — ikuti narasinya di bawah
        </p>
      </div>
    </div>
  );
}
