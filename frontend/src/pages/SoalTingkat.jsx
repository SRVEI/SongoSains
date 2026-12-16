import { Link, useParams } from "react-router-dom";
import { daftarOsn } from "../data/osn.js";
import { TINGKAT_OSN, soalUntukTingkat, totalSoalTingkat } from "../data/osn-soal-tingkat.js";
import TryoutQuiz from "../components/TryoutQuiz.jsx";
import usePageTitle from "../lib/usePageTitle.js";
import NotFound from "./NotFound.jsx";

const DAFTAR_TINGKAT = Object.keys(TINGKAT_OSN);

function PemilihTingkatan({ aktif, jenjang, bidang }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih tingkatan OSN">
      {DAFTAR_TINGKAT.map((tingkat) => {
        const info = TINGKAT_OSN[tingkat];
        const aktifTingkat = tingkat === aktif;
        const tujuan =
          jenjang && bidang ? `/soal/${tingkat}/${jenjang}/${bidang}` : `/soal/${tingkat}`;
        return (
          <Link
            key={tingkat}
            to={tujuan}
            aria-current={aktifTingkat ? "true" : undefined}
            className={aktifTingkat ? "btn-primary" : "btn-secondary"}
          >
            {info.label}
            <span className="ml-2 hidden text-xs opacity-70 sm:inline">{info.nama}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function SoalTingkat() {
  const { tingkat, jenjang, bidang } = useParams();
  const info = TINGKAT_OSN[tingkat];

  usePageTitle(
    info
      ? bidang
        ? `Soal ${info.label} ${info.nama}`
        : `Soal ${info.label} — ${info.nama}`
      : null
  );

  if (!info) return <NotFound />;

  // Mode detail: satu mata lomba pada satu tingkatan.
  if (jenjang && bidang) {
    const dataJenjang = daftarOsn.find((item) => item.jenjang === jenjang);
    const meta = dataJenjang?.bidang.find((item) => item.slug === bidang) ?? null;
    if (!dataJenjang || !meta) return <NotFound />;

    const soal = soalUntukTingkat(tingkat, jenjang, bidang);
    const kunci = `soal-${tingkat}-${jenjang}-${bidang}`;

    return (
      <section className="container-page py-10">
        <p className="mb-4 text-sm">
          <Link className="underline" to="/soal">Soal OSN</Link>
          {" / "}
          <Link className="underline" to={`/soal/${tingkat}`}>{info.label} — {info.nama}</Link>
          {" / "}
          {dataJenjang.nama} / {meta.nama}
        </p>

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wide text-cyan">
              Bank soal {info.label} · OSN {dataJenjang.nama}
            </p>
            <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
              {meta.nama}
            </h1>
            <p className="mt-3 text-lg text-white/80">{info.deskripsi}</p>
            <p className="mt-2 text-sm text-white/60">
              {soal.length} soal bercerita ({soal.filter((s) => s.tipe === "pg").length} pilihan
              ganda + {soal.filter((s) => s.tipe === "isian").length} isian singkat), diawali
              cerita kasus dan disertai gambar.
            </p>
          </div>
          <PemilihTingkatan aktif={tingkat} jenjang={jenjang} bidang={bidang} />
        </div>

        <div className="mt-8 rounded-[32px] border border-line bg-surface p-4 shadow-[0_5px_0_0_#22e6ff] sm:p-8">
          <TryoutQuiz
            key={kunci}
            tryout={soal.filter((s) => s.tipe === "pg")}
            isian={soal.filter((s) => s.tipe === "isian")}
            modulKey={kunci}
            bidang={bidang}
            judulModul={meta.nama}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="btn-secondary" to={`/soal/${tingkat}`}>
            ← Semua mata lomba {info.label}
          </Link>
          <Link className="btn-primary" to={`/osn/${jenjang}/${bidang}`}>
            Materi {meta.nama} di katalog OSN
          </Link>
        </div>
      </section>
    );
  }

  // Mode indeks: pilihan mata lomba pada tingkatan terpilih.
  return (
    <section className="container-page py-10">
      <p className="text-sm font-medium uppercase tracking-wide text-cyan">
        Bank soal per tingkatan seleksi
      </p>
      <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
        Soal {info.label}: {info.nama}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-white/80">{info.deskripsi}</p>

      <div className="mt-6">
        <PemilihTingkatan aktif={tingkat} />
      </div>

      {daftarOsn.map((dataJenjang) => (
        <div key={dataJenjang.jenjang} className="mt-10">
          <h2 className="text-2xl font-medium">OSN {dataJenjang.nama}</h2>
          <p className="mt-1 text-sm text-white/70">
            Pilih mata lomba untuk mengerjakan soal {info.label} jenjang {dataJenjang.nama}. Semua
            soal diawali cerita kasus dan disertai gambar.
          </p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dataJenjang.bidang.map((meta) => (
              <li key={meta.slug}>
                <Link
                  to={`/soal/${tingkat}/${dataJenjang.jenjang}/${meta.slug}`}
                  className="block h-full rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-cyan/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-medium">{meta.nama}</h3>
                    <span className="shrink-0 rounded-full border border-cyan/50 bg-cyan/10 px-2.5 py-0.5 text-xs text-cyan">
                      {totalSoalTingkat(tingkat, dataJenjang.jenjang, meta.slug)} soal
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/70">{meta.deskripsi}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {meta.cakupan.slice(0, 4).map((topik) => (
                      <span key={topik} className="rounded-full border border-line/40 bg-raised px-2.5 py-0.5 text-xs text-white/70">
                        {topik}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm font-medium text-green">
                    Kerjakan soal {info.label} {meta.nama} →
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
