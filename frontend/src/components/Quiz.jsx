import { useState } from "react";

function bacaSkor(kunci) {
  try {
    const raw = JSON.parse(localStorage.getItem("songosains:skor") ?? "{}");
    return raw[kunci] ?? {};
  } catch {
    return {};
  }
}

function simpanSkor(kunci, skor) {
  try {
    const raw = JSON.parse(localStorage.getItem("songosains:skor") ?? "{}");
    raw[kunci] = { ...raw[kunci], skor: Math.max(raw[kunci]?.skor ?? 0, skor) };
    localStorage.setItem("songosains:skor", JSON.stringify(raw));
  } catch {
    /* abaikan */
  }
}

export default function Quiz({ kuis = [], materiKey }) {
  const [jawaban, setJawaban] = useState(() => Array(kuis.length).fill(null));
  const [diperiksa, setDiperiksa] = useState(false);

  if (kuis.length === 0) {
    return <p className="p-10 text-center">Kuis untuk materi ini belum tersedia.</p>;
  }

  const lengkap = jawaban.every((j) => j !== null);
  const benar = kuis.reduce((n, soal, i) => n + (jawaban[i] === soal.jawaban ? 1 : 0), 0);
  const persen = Math.round((benar / kuis.length) * 100);
  const skorTerbaik = bacaSkor(materiKey).skor;

  function pilih(soal, opsi) {
    setJawaban((prev) => prev.map((v, i) => (i === soal ? opsi : v)));
  }

  function periksa() {
    setDiperiksa(true);
    simpanSkor(materiKey, persen);
  }

  function ulangi() {
    setJawaban(Array(kuis.length).fill(null));
    setDiperiksa(false);
  }

  function opsiClass(soal, opsi) {
    const dipilih = jawaban[soal] === opsi;
    if (!diperiksa) {
      return dipilih
        ? "border-black bg-green"
        : "border-black bg-white hover:bg-gray";
    }
    if (opsi === kuis[soal].jawaban) return "border-black bg-green";
    if (dipilih) return "border-red-600 bg-red-50";
    return "border-black/20 bg-white opacity-70";
  }

  return (
    <div className="p-2 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-2xl font-medium">{kuis.length} soal pilihan ganda</h2>
        {skorTerbaik != null && (
          <p className="text-sm">Skor terbaik: <span className="font-medium">{skorTerbaik}%</span></p>
        )}
      </div>

      <ol className="space-y-8">
        {kuis.map((soal, i) => (
          <li key={soal.tanya}>
            <fieldset>
              <legend className="text-lg font-medium mb-4">
                {i + 1}. {soal.tanya}
              </legend>
              <div className="grid sm:grid-cols-2 gap-3">
                {soal.pilihan.map((pilihan, oi) => (
                  <label
                    key={pilihan}
                    className={`flex items-center gap-3 rounded-2xl border-2 p-4 transition-colors ${opsiClass(i, oi)} ${
                      diperiksa ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`soal-${i}`}
                      className="w-4 h-4 accent-black"
                      checked={jawaban[i] === oi}
                      disabled={diperiksa}
                      onChange={() => pilih(i, oi)}
                    />
                    <span>{pilihan}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      {diperiksa && (
        <div
          role="status"
          className="mt-8 rounded-2xl border-2 border-black bg-white p-5 flex flex-wrap items-center gap-4"
        >
          <p className="text-lg">
            Skor kamu: <strong>{benar}</strong> dari {kuis.length} soal ({persen}%)
          </p>
          <p className="text-sm">
            {persen === 100
              ? "Sempurna! Semua jawaban benar."
              : "Jawaban yang benar ditandai hijau. Coba ulangi untuk memperbaiki skor."}
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mt-6">
        {!diperiksa ? (
          <button className="btn-primary" onClick={periksa} disabled={!lengkap}>
            Periksa jawaban
          </button>
        ) : (
          <button className="btn-secondary" onClick={ulangi}>
            Ulangi kuis
          </button>
        )}
        {!lengkap && !diperiksa && (
          <p className="self-center text-sm">Jawab semua soal untuk memeriksa.</p>
        )}
      </div>
    </div>
  );
}
