import { useState } from "react";

// Skor terbaik tryout disimpan di localStorage per kunci (tanpa akun),
// dipisah dari skor kuis biasa lewat akhiran "#tryout".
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

// Tryout pilihan ganda dengan pembahasan. Skor terbaik disimpan terpisah
// dari skor kuis biasa lewat akhiran "#tryout".
export default function TryoutQuiz({ tryout = [], modulKey }) {
  const kunci = `${modulKey}#tryout`;
  const [jawaban, setJawaban] = useState(() => Array(tryout.length).fill(null));
  const [diperiksa, setDiperiksa] = useState(false);

  if (tryout.length === 0) {
    return <p className="p-10 text-center">Soal tryout untuk bab ini belum tersedia.</p>;
  }

  const lengkap = jawaban.every((j) => j !== null);
  const benar = tryout.reduce((n, soal, i) => n + (jawaban[i] === soal.jawaban ? 1 : 0), 0);
  const persen = Math.round((benar / tryout.length) * 100);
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
      return dipilih ? "border-black bg-green" : "border-black bg-white hover:bg-gray";
    }
    if (opsi === tryout[soal].jawaban) return "border-black bg-green";
    if (dipilih) return "border-red-600 bg-red-50";
    return "border-black/20 bg-white opacity-70";
  }

  return (
    <div className="p-2 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-medium">Tryout {tryout.length} soal</h2>
          <p className="text-sm mt-1">Pilih satu jawaban, lalu periksa untuk melihat pembahasan.</p>
        </div>
        {skorTerbaik != null && (
          <p className="text-sm">
            Skor terbaik: <span className="font-medium">{skorTerbaik}%</span>
          </p>
        )}
      </div>

      <ol className="space-y-8">
        {tryout.map((soal, i) => {
          const benarSoal = jawaban[i] === soal.jawaban;
          return (
            <li key={`${soal.tanya}-${i}`}>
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
                        className="w-4 h-4 accent-black"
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
                    benarSoal ? "border-black bg-white" : "border-red-600 bg-red-50"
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

      {diperiksa && (
        <div
          role="status"
          className="mt-8 rounded-2xl border-2 border-black bg-white p-5 flex flex-wrap items-center gap-4"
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
        {!diperiksa ? (
          <button className="btn-primary" onClick={periksa} disabled={!lengkap}>
            Periksa jawaban
          </button>
        ) : (
          <button className="btn-secondary" onClick={ulangi}>
            Ulangi tryout
          </button>
        )}
        {!lengkap && !diperiksa && (
          <p className="self-center text-sm">Jawab semua soal untuk memeriksa.</p>
        )}
      </div>
    </div>
  );
}
