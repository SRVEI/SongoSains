import { useState } from "react";
import { bacaSkor, simpanSkor } from "../lib/scores.js";
import { cocokJawaban } from "../data/osn-tryout-tambahan.js";
import { labelGambar } from "../lib/osnGambar.js";
import GambarKonsep from "./GambarKonsep.jsx";

// Skor tryout disimpan terpisah dari kuis biasa lewat akhiran "#tryout".
// Soal tambahan bertipe HOTS bercerita membawa konteks studi kasus dan
// ilustrasi; soal isian singkat diperiksa terpisah ("#tryout-isian").

function KonteksSoal({ soal, bidang, judulModul }) {
  const cerita = soal.cerita || soal.konteks;
  if (!cerita && !soal.gambar && !soal.kasus) return null;
  return (
    <div className="mb-4">
      {soal.kasus && (
        <p className="mb-2 inline-flex rounded-full border border-pink/50 bg-pink/10 px-3 py-0.5 text-xs font-medium text-pink">
          {soal.kasus}
          {soal.level ? ` · ${soal.level}` : ""}
        </p>
      )}
      {cerita && <p className="text-base leading-7 text-white/85">{cerita}</p>}
      {soal.gambar && (
        <GambarKonsep
          bidang={bidang}
          judul={judulModul}
          scene={soal.gambar}
          konteks="tryout"
          keterangan={`${soal.kasus ? `${soal.kasus} — ` : ""}${labelGambar(soal.gambar)}.`}
          className="mt-3 max-w-md"
        />
      )}
    </div>
  );
}

function IsianQuiz({ isian, modulKey, bidang, judulModul }) {
  const kunci = `${modulKey}#tryout-isian`;
  const [jawaban, setJawaban] = useState(() => Array(isian.length).fill(""));
  const [diperiksa, setDiperiksa] = useState(false);

  if (isian.length === 0) return null;

  const lengkap = jawaban.every((j) => String(j).trim() !== "");
  const benar = isian.reduce((n, soal, i) => n + (cocokJawaban(jawaban[i], soal) ? 1 : 0), 0);
  const persen = Math.round((benar / isian.length) * 100);
  const skorTerbaik = bacaSkor(kunci).skor;

  function periksa() {
    setDiperiksa(true);
    simpanSkor(kunci, persen);
  }

  function ulangi() {
    setJawaban(Array(isian.length).fill(""));
    setDiperiksa(false);
  }

  return (
    <section className="mt-12 border-t border-line pt-8" aria-labelledby="judul-isian">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="judul-isian" className="text-2xl font-medium">
            Isian singkat ({isian.length} soal)
          </h3>
          <p className="mt-1 text-sm">
            Ketik jawaban singkatmu — angka boleh memakai koma desimal atau titik ribuan — lalu
            periksa untuk melihat kunci dan pembahasan.
          </p>
        </div>
        {skorTerbaik != null && (
          <p className="text-sm">
            Skor terbaik: <span className="font-medium">{skorTerbaik}%</span>
          </p>
        )}
      </div>

      <ol className="space-y-8">
        {isian.map((soal, i) => {
          const benarSoal = cocokJawaban(jawaban[i], soal);
          return (
            <li key={`${soal.tanya}-${i}`}>
              <KonteksSoal soal={soal} bidang={bidang} judulModul={judulModul} />
              <label htmlFor={`isian-${i}`} className="text-lg font-medium">
                {i + 1}. {soal.tanya}
              </label>
              <div className="mt-3 flex max-w-md items-center gap-2">
                <input
                  id={`isian-${i}`}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  disabled={diperiksa}
                  value={jawaban[i]}
                  onChange={(e) =>
                    setJawaban((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))
                  }
                  placeholder="Ketik jawabanmu…"
                  className={`w-full rounded-2xl border-2 bg-raised px-4 py-3 outline-none transition-colors focus:border-cyan ${
                    diperiksa
                      ? benarSoal
                        ? "border-green"
                        : "border-red-500"
                      : "border-line"
                  }`}
                />
                {soal.satuan && <span className="shrink-0 text-sm text-white/60">{soal.satuan}</span>}
              </div>
              {diperiksa && (
                <div
                  className={`mt-4 rounded-2xl border-2 p-4 ${
                    benarSoal ? "border-line bg-raised" : "border-red-500 bg-red-500/20"
                  }`}
                >
                  <p className="font-medium">
                    {benarSoal ? "Benar" : "Belum tepat"} — kunci: {soal.kunci}
                    {soal.satuan ? ` ${soal.satuan}` : ""}
                  </p>
                  <p className="mt-1 text-sm">{soal.bahas}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {diperiksa && (
        <p role="status" className="mt-8 rounded-2xl border-2 border-line bg-raised p-5 text-lg">
          Skor isian singkat: <strong>{benar}</strong> dari {isian.length} soal ({persen}%)
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {!diperiksa ? (
          <button className="btn-primary" onClick={periksa} disabled={!lengkap}>
            Periksa isian
          </button>
        ) : (
          <button className="btn-secondary" onClick={ulangi}>
            Ulangi isian
          </button>
        )}
        {!lengkap && !diperiksa && (
          <p className="self-center text-sm">Isi semua jawaban untuk memeriksa.</p>
        )}
      </div>
    </section>
  );
}

export default function TryoutQuiz({ tryout = [], isian = [], modulKey, bidang, judulModul }) {
  const kunci = `${modulKey}#tryout`;
  const [jawaban, setJawaban] = useState(() => Array(tryout.length).fill(null));
  const [diperiksa, setDiperiksa] = useState(false);

  if (tryout.length === 0 && isian.length === 0) {
    return <p className="p-10 text-center">Soal tryout untuk bab ini belum tersedia.</p>;
  }

  const lengkap = jawaban.every((j) => j !== null);
  const benar = tryout.reduce((n, soal, i) => n + (jawaban[i] === soal.jawaban ? 1 : 0), 0);
  const persen = tryout.length ? Math.round((benar / tryout.length) * 100) : 0;
  const skorTerbaik = bacaSkor(kunci).skor;

  function periksa() {
    setDiperiksa(true);
    simpanSkor(kunci, persen);
  }

  function ulangi() {
    setJawaban(Array(tryout.length).fill(null));
    setDiperiksa(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function opsiClass(soal, opsi) {
    const dipilih = jawaban[soal] === opsi;
    if (!diperiksa) {
      return dipilih ? "border-line bg-green text-ink" : "border-line bg-raised hover:bg-surface";
    }
    if (opsi === tryout[soal].jawaban) return "border-line bg-green text-ink";
    if (dipilih) return "border-red-500 bg-red-500/20";
    return "border-line/20 bg-raised opacity-70";
  }

  return (
    <div className="p-2 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-medium">
            Tryout {tryout.length} soal pilihan ganda{isian.length ? ` + ${isian.length} isian singkat` : ""}
          </h2>
          <p className="text-sm mt-1">
            Soal tambahan bertanda HOTS memakai cerita studi kasus nyata dan bergambar. Pilih satu
            jawaban, lalu periksa untuk melihat pembahasan.
          </p>
        </div>
        {skorTerbaik != null && (
          <p className="text-sm">
            Skor terbaik: <span className="font-medium">{skorTerbaik}%</span>
          </p>
        )}
      </div>

      {tryout.length > 0 && (
        <ol className="space-y-8">
          {tryout.map((soal, i) => {
            const benarSoal = jawaban[i] === soal.jawaban;
            return (
              <li key={`${soal.tanya}-${i}`}>
                <KonteksSoal soal={soal} bidang={bidang} judulModul={judulModul} />
                <fieldset>
                  <legend className="text-lg font-medium mb-4">
                    {i + 1}. {soal.tanya}
                  </legend>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {soal.pilihan.map((pilihan, oi) => (
                      <label
                        key={`${pilihan}-${oi}`}
                        className={`flex items-center gap-3 rounded-2xl border-2 p-4 transition-colors ${opsiClass(i, oi)} ${
                          diperiksa ? "cursor-default" : "cursor-pointer"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`tryout-${i}`}
                          className="w-4 h-4 accent-cyan"
                          checked={jawaban[i] === oi}
                          disabled={diperiksa}
                          onChange={() =>
                            setJawaban((prev) => prev.map((v, idx) => (idx === i ? oi : v)))
                          }
                        />
                        <span>
                          <span className="font-medium mr-2">{"ABCD"[oi]}.</span>
                          {pilihan}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {diperiksa && (
                  <div
                    className={`mt-4 rounded-2xl border-2 p-4 ${
                      benarSoal ? "border-line bg-raised" : "border-red-500 bg-red-500/20"
                    }`}
                  >
                    <p className="font-medium">
                      {benarSoal ? "Benar" : "Belum tepat"} — jawaban: {"ABCD"[soal.jawaban]}
                    </p>
                    <p className="mt-1 text-sm">{soal.bahas}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {diperiksa && tryout.length > 0 && (
        <div
          role="status"
          className="mt-8 rounded-2xl border-2 border-line bg-raised p-5 flex flex-wrap items-center gap-4"
        >
          <p className="text-lg">
            Skor tryout: <strong>{benar}</strong> dari {tryout.length} soal ({persen}%)
          </p>
          <p className="text-sm">
            {persen === 100
              ? "Luar biasa! Semua jawaban tepat."
              : "Baca pembahasan tiap soal, lalu ulangi tryout untuk memperbaiki skor."}
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mt-6">
        {!diperiksa && tryout.length > 0 ? (
          <button className="btn-primary" onClick={periksa} disabled={!lengkap}>
            Periksa jawaban
          </button>
        ) : diperiksa ? (
          <button className="btn-secondary" onClick={ulangi}>
            Ulangi tryout
          </button>
        ) : null}
        {!lengkap && !diperiksa && tryout.length > 0 && (
          <p className="self-center text-sm">Jawab semua soal untuk memeriksa.</p>
        )}
      </div>

      <IsianQuiz isian={isian} modulKey={modulKey} bidang={bidang} judulModul={judulModul} />
    </div>
  );
}
