import { useEffect, useMemo, useRef, useState } from "react";
import { ALGORITMA, acak, buatLangkah } from "../lib/sorting.js";

const UKURAN = 24;

export default function SortVisualizer({ awal = "bubble" }) {
  const [kode, setKode] = useState(awal);
  const [data, setData] = useState(() => acak(UKURAN));
  const [langkah, setLangkah] = useState(0);
  const [jalan, setJalan] = useState(false);
  const [kecepatan, setKecepatan] = useState(5);
  const timer = useRef(null);

  const frames = useMemo(() => buatLangkah(kode, data), [kode, data]);
  const frame = frames[Math.min(langkah, frames.length - 1)];
  const selesai = langkah >= frames.length - 1;
  const info = ALGORITMA[kode];

  useEffect(() => {
    if (!jalan) return undefined;
    const delay = Math.max(15, 420 - kecepatan * 40);
    timer.current = setInterval(() => {
      setLangkah((s) => {
        if (s >= frames.length - 1) {
          setJalan(false);
          return s;
        }
        return s + 1;
      });
    }, delay);
    return () => clearInterval(timer.current);
  }, [jalan, kecepatan, frames.length]);

  const reset = (arr) => {
    setJalan(false);
    setLangkah(0);
    if (arr) setData(arr);
  };

  const pilih = (k) => {
    setKode(k);
    reset();
  };

  const warna = (i) => {
    if (frame.sorted.includes(i)) return "bg-green text-ink";
    if (frame.cmp.includes(i)) return frame.swap ? "bg-pink" : "bg-violet";
    return "bg-cyan";
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6">
        {Object.entries(ALGORITMA).map(([k, v]) => (
          <button key={k} className={kode === k ? "btn-primary" : "btn-secondary"} onClick={() => pilih(k)}>
            {v.nama}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-gradient-to-b from-raised to-ink border border-line p-4 sm:p-6">
        <div
          className="flex items-end justify-center gap-[3px] sm:gap-1 h-[280px] md:h-[360px]"
          role="img"
          aria-label={`Visualisasi ${info.nama}`}
        >
          {frame.arr.map((v, i) => (
            <div
              key={i}
              className={`${warna(i)} flex-1 max-w-[28px] border border-line rounded-t-md transition-colors duration-100`}
              style={{ height: `${(v / UKURAN) * 100}%` }}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-sm">
          <span className="inline-flex items-center gap-2"><i className="w-3 h-3 border border-line bg-violet inline-block" /> dibandingkan</span>
          <span className="inline-flex items-center gap-2"><i className="w-3 h-3 border border-line bg-pink inline-block" /> ditukar</span>
          <span className="inline-flex items-center gap-2"><i className="w-3 h-3 border border-line bg-green text-ink inline-block" /> sudah urut</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <button className="btn-primary" onClick={() => (selesai ? reset() : setJalan(!jalan))}>
          {selesai ? "Ulangi" : jalan ? "Jeda" : "Mulai"}
        </button>
        <button className="btn-secondary" onClick={() => { setJalan(false); setLangkah((s) => Math.min(s + 1, frames.length - 1)); }}>
          Langkah
        </button>
        <button className="btn-secondary" onClick={() => reset(acak(UKURAN))}>Acak</button>
        <label className="inline-flex items-center gap-3 sm:ml-auto">
          <span>Kecepatan</span>
          <input type="range" min="1" max="10" value={kecepatan} onChange={(e) => setKecepatan(Number(e.target.value))} />
        </label>
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2 bg-raised border border-line rounded-2xl p-5">
          <h3 className="text-xl font-medium">{info.nama}</h3>
          <p className="mt-2">{info.deskripsi}</p>
        </div>
        <div className="bg-raised text-white rounded-2xl p-5">
          <p className="text-sm text-white/60">Kompleksitas waktu</p>
          <p className="mt-1 text-xl font-medium text-green">{info.kompleksitas}</p>
          <p className="mt-3 text-sm text-white/60">Langkah</p>
          <p className="text-xl font-medium">{Math.min(langkah, frames.length - 1)} / {frames.length - 1}</p>
        </div>
      </div>
    </div>
  );
}
