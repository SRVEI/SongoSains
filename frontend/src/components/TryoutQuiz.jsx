import { useState } from "react";
import { bacaSkor, simpanSkor } from "../lib/scores.js";
import { cocokJawaban } from "../data/osn-tryout-tambahan.js";
import { labelGambar } from "../lib/osnGambar.js";
import GambarKonsep from "./GambarKonsep.jsx";

// Skor tryout disimpan terpisah dari kuis biasa lewat akhiran "#tryout".
// Soal dapat bertipe pg (satu jawaban), pilihanJamak (lebih dari satu
// jawaban benar), atau benarSalah (kelompok pernyataan B/S) — ketiganya
// dinilai otomatis. Soal uraian/pemrograman dinilai mandiri oleh pengguna
// dengan membandingkan tulisannya dengan pembahasan/rubrik, seperti
// memeriksa lembar jawaban lomba sesungguhnya. Soal isian singkat
// diperiksa terpisah ("#tryout-isian").

const LABEL_TIPE = {
  pg: "Pilihan ganda",
  pilihanJamak: "Pilihan jamak",
  benarSalah: "Benar/Salah",
  uraian: "Uraian",
  pemrograman: "Pemrograman",
};

function KonteksSoal({ soal, bidang, judulModul }) {
  const stimulus = soal.stimulus || soal.konteks;
  if (!stimulus && !soal.gambar && !soal.kasus) return null;
  return (
    <div className="mb-4">
      {soal.kasus && (
        <p className="mb-2 inline-flex rounded-full border border-pink/50 bg-pink/10 px-3 py-0.5 text-xs font-medium text-pink">
          {soal.kasus}
          {soal.level ? ` · ${soal.level}` : ""}
          {soal.tipe && LABEL_TIPE[soal.tipe] ? ` · ${LABEL_TIPE[soal.tipe]}` : ""}
        </p>
      )}
      {stimulus && (
        <div className="rounded-2xl border border-line/40 bg-raised/60 p-4">
          <p className="whitespace-pre-line text-base leading-7 text-white/85">{stimulus}</p>
        </div>
      )}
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
      {soal.sumber && <p className="mt-2 text-xs text-white/50">{soal.sumber}</p>}
      {soal.lingkup && <p className="mt-1 text-xs text-white/50">{soal.lingkup}</p>}
    </div>
  );
}

function awalJawaban(soal) {
  if (soal.tipe === "pilihanJamak") return [];
  if (soal.tipe === "benarSalah") return Array(soal.pernyataan?.length ?? 0).fill(null);
  return null;
}

function soalBenar(soal, jawab) {
  if (soal.tipe === "pilihanJamak") {
    const pilih = new Set(Array.isArray(jawab) ? jawab : []);
    return pilih.size === soal.jawaban.length && soal.jawaban.every((i) => pilih.has(i));
  }
  if (soal.tipe === "benarSalah") {
    return (soal.pernyataan ?? []).every((p, i) => jawab?.[i] === p.kunci);
  }
  return jawab === soal.jawaban;
}

function soalLengkap(soal, jawab) {
  if (soal.tipe === "pilihanJamak") return Array.isArray(jawab) && jawab.length > 0;
  if (soal.tipe === "benarSalah") return (soal.pernyataan ?? []).every((_, i) => jawab?.[i] != null);
  return jawab !== null && jawab !== undefined;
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
                  <p className="mt-1 text-sm whitespace-pre-line">{soal.bahas}</p>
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

function UraianQuiz({ uraian, bidang, judulModul }) {
  const [jawaban, setJawaban] = useState(() => Array(uraian.length).fill(""));
  const [terbuka, setTerbuka] = useState(() => Array(uraian.length).fill(false));

  if (uraian.length === 0) return null;

  return (
    <section className="mt-12 border-t border-line pt-8" aria-labelledby="judul-uraian">
      <div className="mb-6">
        <h3 id="judul-uraian" className="text-2xl font-medium">
          Uraian &amp; pemrograman ({uraian.length} soal)
        </h3>
        <p className="mt-1 text-sm">
          Soal bertingkat a./b./c. seperti naskah lomba: tulis penyelesaianmu dulu (di kertas juga
          boleh), lalu buka pembahasan/rubrik dan nilai sendiri pekerjaanmu per sub-bagian.
        </p>
      </div>

      <ol className="space-y-8">
        {uraian.map((soal, i) => (
          <li key={`${soal.tanya}-${i}`}>
            <KonteksSoal soal={soal} bidang={bidang} judulModul={judulModul} />
            <p className="text-lg font-medium">
              {i + 1}. {LABEL_TIPE[soal.tipe] ?? "Uraian"}
            </p>
            <p className="mt-1 whitespace-pre-line text-base leading-7">{soal.tanya}</p>
            <label htmlFor={`uraian-${i}`} className="mt-4 block text-sm font-medium">
              {soal.tipe === "pemrograman" ? "Program / gagasan algoritmamu:" : "Penyelesaianmu:"}
            </label>
            <textarea
              id={`uraian-${i}`}
              rows={soal.tipe === "pemrograman" ? 10 : 6}
              autoComplete="off"
              value={jawaban[i]}
              onChange={(e) =>
                setJawaban((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))
              }
              placeholder={
                soal.tipe === "pemrograman"
                  ? "Tulis program dan penjelasan singkatmu di sini…"
                  : "Tulis langkah penyelesaianmu di sini, lalu bandingkan dengan rubrik…"
              }
              className={`mt-2 w-full rounded-2xl border-2 border-line bg-raised px-4 py-3 outline-none transition-colors focus:border-cyan ${
                soal.tipe === "pemrograman" ? "font-mono" : ""
              }`}
            />
            <button
              type="button"
              className="btn-secondary mt-3"
              aria-expanded={terbuka[i]}
              onClick={() =>
                setTerbuka((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
              }
            >
              {terbuka[i] ? "Tutup pembahasan & rubrik" : "Buka pembahasan & rubrik"}
            </button>
            {terbuka[i] && (
              <div className="mt-4 rounded-2xl border-2 border-line bg-raised p-4">
                <p className="font-medium text-green">Pembahasan &amp; rubrik</p>
                <p className="mt-1 whitespace-pre-line text-sm leading-6">{soal.bahas}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function TryoutQuiz({ tryout = [], isian = [], uraian = [], modulKey, bidang, judulModul }) {
  const kunci = `${modulKey}#tryout`;
  const [jawaban, setJawaban] = useState(() => tryout.map(awalJawaban));
  const [diperiksa, setDiperiksa] = useState(false);

  if (tryout.length === 0 && isian.length === 0 && uraian.length === 0) {
    return <p className="p-10 text-center">Soal tryout untuk bab ini belum tersedia.</p>;
  }

  const lengkap = tryout.every((soal, i) => soalLengkap(soal, jawaban[i]));
  const benar = tryout.reduce((n, soal, i) => n + (soalBenar(soal, jawaban[i]) ? 1 : 0), 0);
  const persen = tryout.length ? Math.round((benar / tryout.length) * 100) : 0;
  const skorTerbaik = tryout.length ? bacaSkor(kunci).skor : null;

  function periksa() {
    setDiperiksa(true);
    simpanSkor(kunci, persen);
  }

  function ulangi() {
    setJawaban(tryout.map(awalJawaban));
    setDiperiksa(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setJawab(i, nilai) {
    setJawaban((prev) => prev.map((v, idx) => (idx === i ? nilai : v)));
  }

  function opsiClass(state) {
    if (!diperiksa) {
      return state === "dipilih"
        ? "border-line bg-green text-ink"
        : "border-line bg-raised hover:bg-surface";
    }
    if (state === "benar") return "border-line bg-green text-ink";
    if (state === "salahDipilih") return "border-red-500 bg-red-500/20";
    return "border-line/20 bg-raised opacity-70";
  }

  function renderPg(soal, i) {
    return (
      <fieldset>
        <legend className="mb-4 text-lg font-medium">
          {i + 1}. {soal.tanya}
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {soal.pilihan.map((pilihan, oi) => {
            const dipilih = jawaban[i] === oi;
            const state = !diperiksa
              ? dipilih ? "dipilih" : "biasa"
              : oi === soal.jawaban ? "benar" : dipilih ? "salahDipilih" : "biasa";
            return (
              <label
                key={`${pilihan}-${oi}`}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 transition-colors ${opsiClass(state)} ${
                  diperiksa ? "cursor-default" : ""
                }`}
              >
                <input
                  type="radio"
                  name={`tryout-${i}`}
                  className="h-4 w-4 accent-cyan"
                  checked={dipilih}
                  disabled={diperiksa}
                  onChange={() => setJawab(i, oi)}
                />
                <span>
                  <span className="mr-2 font-medium">{"ABCDE"[oi]}.</span>
                  {pilihan}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }

  function renderPilihanJamak(soal, i) {
    const terpilih = Array.isArray(jawaban[i]) ? jawaban[i] : [];
    return (
      <fieldset>
        <legend className="mb-4 text-lg font-medium">
          {i + 1}. {soal.tanya} <span className="text-sm font-normal opacity-70">(boleh lebih dari satu benar — centang semua)</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {soal.pilihan.map((pilihan, oi) => {
            const dipilih = terpilih.includes(oi);
            const kunciBenar = soal.jawaban.includes(oi);
            const state = !diperiksa
              ? dipilih ? "dipilih" : "biasa"
              : kunciBenar ? "benar" : dipilih ? "salahDipilih" : "biasa";
            return (
              <label
                key={`${pilihan}-${oi}`}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 transition-colors ${opsiClass(state)} ${
                  diperiksa ? "cursor-default" : ""
                }`}
              >
                <input
                  type="checkbox"
                  name={`tryout-pj-${i}-${oi}`}
                  className="h-4 w-4 accent-cyan"
                  checked={dipilih}
                  disabled={diperiksa}
                  onChange={() =>
                    setJawab(i, dipilih ? terpilih.filter((x) => x !== oi) : [...terpilih, oi])
                  }
                />
                <span>
                  <span className="mr-2 font-medium">{"ABCDE"[oi]}.</span>
                  {pilihan}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }

  function renderBenarSalah(soal, i) {
    const jawab = Array.isArray(jawaban[i]) ? jawaban[i] : [];
    return (
      <fieldset>
        <legend className="mb-4 text-lg font-medium">
          {i + 1}. {soal.tanya}
        </legend>
        <ol className="space-y-3">
          {soal.pernyataan.map((pernyataan, pi) => {
            const dipilih = jawab[pi];
            const benarP = diperiksa && dipilih === pernyataan.kunci;
            const salahP = diperiksa && dipilih && dipilih !== pernyataan.kunci;
            return (
              <li
                key={`${pernyataan.teks}-${pi}`}
                className={`rounded-2xl border-2 p-4 ${
                  diperiksa
                    ? benarP
                      ? "border-line bg-raised"
                      : salahP
                        ? "border-red-500 bg-red-500/20"
                        : "border-line/20 bg-raised"
                    : "border-line bg-raised"
                }`}
              >
                <p>
                  <span className="mr-2 font-medium">{"ABCD"[pi]}.</span>
                  {pernyataan.teks}
                </p>
                <div className="mt-3 flex gap-2" role="group" aria-label={`Pernyataan ${"ABCD"[pi]}`}>
                  {["B", "S"].map((nilai) => (
                    <label
                      key={nilai}
                      className={`flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-medium transition-colors ${
                        dipilih === nilai
                          ? !diperiksa
                            ? "border-line bg-green text-ink"
                            : nilai === pernyataan.kunci
                              ? "border-line bg-green text-ink"
                              : "border-red-500 bg-red-500/20"
                          : "border-line bg-surface hover:bg-raised"
                      } ${diperiksa ? "cursor-default" : ""}`}
                    >
                      <input
                        type="radio"
                        name={`tryout-bs-${i}-${pi}`}
                        className="h-4 w-4 accent-cyan"
                        checked={dipilih === nilai}
                        disabled={diperiksa}
                        onChange={() =>
                          setJawab(
                            i,
                            (Array.isArray(jawaban[i]) ? jawaban[i] : soal.pernyataan.map(() => null)).map(
                              (v, idx) => (idx === pi ? nilai : v)
                            )
                          )
                        }
                      />
                      {nilai === "B" ? "Benar (B)" : "Salah (S)"}
                    </label>
                  ))}
                </div>
                {diperiksa && (
                  <p className={`mt-2 text-sm ${benarP ? "" : "text-red-200"}`}>
                    Kunci: <strong>{pernyataan.kunci === "B" ? "Benar" : "Salah"}</strong> —{" "}
                    {pernyataan.bahas}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </fieldset>
    );
  }

  const totalJudul = [
    tryout.length ? `${tryout.length} soal pilihan` : null,
    isian.length ? `${isian.length} isian singkat` : null,
    uraian.length ? `${uraian.length} uraian/pemrograman` : null,
  ]
    .filter(Boolean)
    .join(" + ");

  return (
    <div className="p-2 sm:p-4">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-medium">
            Tryout {totalJudul}
          </h2>
          <p className="mt-1 text-sm">
            Mengikuti model soal lomba resmi: soal berstimulus/data bersama, pilihan jamak, pernyataan
            Benar/Salah, isian singkat, dan uraian bertingkat a./b./c. sesuai jenis soal bidangnya.
            Pilih jawaban, lalu periksa untuk melihat pembahasan.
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
            const benarSoal = soalBenar(soal, jawaban[i]);
            const render =
              soal.tipe === "pilihanJamak"
                ? renderPilihanJamak(soal, i)
                : soal.tipe === "benarSalah"
                  ? renderBenarSalah(soal, i)
                  : renderPg(soal, i);
            return (
              <li key={`${soal.tanya}-${i}`}>
                <KonteksSoal soal={soal} bidang={bidang} judulModul={judulModul} />
                {render}
                {diperiksa && (
                  <div
                    className={`mt-4 rounded-2xl border-2 p-4 ${
                      benarSoal ? "border-line bg-raised" : "border-red-500 bg-red-500/20"
                    }`}
                  >
                    <p className="font-medium">
                      {benarSoal ? "Benar" : "Belum tepat"}
                      {soal.tipe === "pg" || !soal.tipe
                        ? ` — jawaban: ${"ABCDE"[soal.jawaban]}`
                        : soal.tipe === "pilihanJamak"
                          ? ` — kunci: ${soal.jawaban.map((x) => "ABCDE"[x]).join(", ")}`
                          : ` — kunci: ${soal.pernyataan.map((p, pi) => `${"ABCD"[pi]}=${p.kunci}`).join(", ")}`}
                    </p>
                    <p className="mt-1 text-sm whitespace-pre-line">{soal.bahas}</p>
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
          className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border-2 border-line bg-raised p-5"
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

      <div className="mt-6 flex flex-wrap gap-3">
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

      <UraianQuiz uraian={uraian} bidang={bidang} judulModul={judulModul} />
      <IsianQuiz isian={isian} modulKey={modulKey} bidang={bidang} judulModul={judulModul} />
    </div>
  );
}
