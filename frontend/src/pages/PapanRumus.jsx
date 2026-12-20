import { useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOsn } from "../data/osn.js";
import { getSilabus, useOsnSilabus } from "../data/osn-silabus.js";
import usePageTitle from "../lib/usePageTitle.js";
import PapanTulis from "../components/PapanTulis.jsx";
import NotFound from "./NotFound.jsx";

// Fitur Papan Tulis Interaktif Sains: guru memilih bidang mata lomba OSN,
// lalu melihat seluruh rumus dari setiap bab bidang tersebut dan bisa
// menempelkannya ke papan tulis untuk dijelaskan di kelas.
export default function PapanRumus() {
  const { jenjang = "smp", bidang } = useParams();
  const dataJenjang = getOsn(jenjang);
  useOsnSilabus(); // ikut pembaruan konten dari /api/osn
  const silabus = bidang ? getSilabus(jenjang, bidang) : null;
  const [babAktif, setBabAktif] = useState(null); // null = semua bab
  const [tempelan, setTempelan] = useState(null); // { id, teks }
  const nomorTempel = useRef(0);

  usePageTitle(bidang && silabus ? `Papan Rumus — ${bidang}` : "Papan Rumus Interaktif");

  // Kumpulkan seluruh rumus per bab dari silabus bidang terpilih.
  const daftarRumus = useMemo(() => {
    if (!silabus) return [];
    return silabus
      .map((modul) => ({
        slug: modul.slug,
        judul: modul.judul,
        rumus: modul.rumus ?? [],
      }))
      .filter((m) => m.rumus.length > 0);
  }, [silabus]);

  if (!dataJenjang || (bidang && (!silabus || !dataJenjang.bidang.some((b) => b.slug === bidang)))) {
    return <NotFound />;
  }

  const meta = bidang ? dataJenjang.bidang.find((b) => b.slug === bidang) : null;
  const tampil = babAktif ? daftarRumus.filter((m) => m.slug === babAktif) : daftarRumus;
  const totalRumus = daftarRumus.reduce((n, m) => n + m.rumus.length, 0);

  const tempel = (nama, rumus, ket) => {
    // Objek baru tiap klik: rumus yang sama bisa ditempel lagi tanpa me-remount
    // papan (me-remount menghapus semua gambar yang sudah dibuat).
    nomorTempel.current += 1;
    setTempelan({
      id: nomorTempel.current,
      teks: `${nama}\n${rumus}${ket ? `\n(${ket})` : ""}`,
    });
  };

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to="/osn">
          OSN
        </Link>{" "}
        / Papan Rumus
        {meta && (
          <>
            {" "}
            /{" "}
            <Link className="underline" to={`/osn/${jenjang}/${bidang}`}>
              {meta.nama}
            </Link>
          </>
        )}
      </p>

      <div className="rounded-[45px] border border-line bg-surface p-8 shadow-[0_5px_0_0_#22e6ff] md:p-10">
        <p className="text-sm font-medium uppercase tracking-wide">Fitur guru</p>
        <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
          Papan Tulis Interaktif Sains
        </h1>
        <p className="mt-4 max-w-3xl text-lg">
          Pilih bidang mata lomba — semua rumus dari setiap materi sudah tersedia. Tinggal klik
          “Tempel” untuk menuliskan rumus ke papan, lalu jelaskan langsung dengan gambar tangan
          di atasnya.
        </p>
      </div>

      {!bidang ? (
        <>
          <h2 className="mt-10 text-2xl font-medium">Pilih jenjang dan bidang mata lomba</h2>
          {["smp", "sma"].map((j) => {
            const data = getOsn(j);
            if (!data) return null;
            return (
              <div key={j} className="mt-6">
                <h3 className="text-lg text-cyan">OSN {data.nama}</h3>
                <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {data.bidang.map((b) => (
                    <Link
                      key={b.slug}
                      to={`/papan-rumus/${j}/${b.slug}`}
                      className="rounded-[35px] border border-line bg-raised p-6 transition-colors hover:bg-green/30"
                    >
                      <h4 className="text-xl font-medium">{b.nama}</h4>
                      <p className="mt-2 text-sm text-white/70">{b.deskripsi}</p>
                      <p className="mt-4 text-sm underline">Buka papan rumus →</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${babAktif === null ? "border-green bg-green text-ink" : "border-line bg-raised"
                }`}
              onClick={() => setBabAktif(null)}
            >
              Semua bab ({totalRumus} rumus)
            </button>
            {daftarRumus.map((m) => (
              <button
                key={m.slug}
                type="button"
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${babAktif === m.slug ? "border-green bg-green text-ink" : "border-line bg-raised"
                  }`}
                onClick={() => setBabAktif(m.slug)}
              >
                {m.judul} ({m.rumus.length})
              </button>
            ))}
          </div>

          {tampil.length === 0 ? (
            <p className="mt-8 rounded-[35px] border border-line bg-surface p-10 text-center">
              Bidang ini belum memiliki rumus pada silabus.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
              <div className="flex max-h-[720px] flex-col gap-4 overflow-y-auto pr-1">
                {tampil.map((m) => (
                  <div key={m.slug} className="rounded-[35px] border border-line bg-raised p-5">
                    <h3 className="text-lg font-medium text-cyan">{m.judul}</h3>
                    <ul className="mt-3 flex flex-col gap-3">
                      {m.rumus.map((r, i) => (
                        <li key={i} className="rounded-2xl border border-line bg-surface p-4">
                          <p className="text-sm font-medium">{r.nama}</p>
                          <p className="mt-1 font-mono text-sm text-green">{r.rumus}</p>
                          {r.ket && <p className="mt-1 text-xs text-white/60">{r.ket}</p>}
                          <button
                            type="button"
                            className="btn-mini mt-3"
                            onClick={() => tempel(r.nama, r.rumus, r.ket)}
                          >
                            Tempel ke papan
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div>
                <PapanTulis tempel={tempelan} onTempelSelesai={() => setTempelan(null)} />
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
