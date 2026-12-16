import { Link, useParams } from "react-router-dom";
import { daftarOsn } from "../data/osn.js";
import { TINGKAT_OSN, soalUntukTingkat, totalSoalTingkat } from "../data/osn-soal-tingkat.js";
import { SUMBER_RESMI, formatUntuk, LABEL_TIPE_SOAL } from "../data/osn-format-resmi.js";
import TryoutQuiz from "../components/TryoutQuiz.jsx";
import usePageTitle from "../lib/usePageTitle.js";
import { useAuth } from "../lib/auth.jsx";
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

// Bank soal arsip hanya untuk akun terdaftar (siswa, guru, dan publik yang
// sudah memiliki akun) — tamu melihat ajakan masuk/daftar, bukan soalnya.
function GerbangAkun({ info }) {
  return (
    <section className="container-page py-10">
      <p className="text-sm font-medium uppercase tracking-wide text-cyan">
        Bank soal arsip {info.label} · khusus akun terdaftar
      </p>
      <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
        Soal {info.label}: {info.nama}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-white/80">{info.deskripsi}</p>

      <div className="mt-8 max-w-3xl rounded-[32px] border border-line bg-surface p-6 shadow-[0_5px_0_0_#22e6ff] sm:p-8" role="note">
        <h2 className="text-2xl font-medium">Masuk dengan akun terdaftar untuk membuka bank soal</h2>
        <p className="mt-3 leading-7 text-white/80">
          Kumpulan soal OSN-K, OSN-P, dan OSN di halaman ini adalah arsip soal yang pernah
          dilombakan, dimodelkan dari naskah resmi Pusat Prestasi Nasional. Bank ini dapat diakses
          oleh <strong>siswa</strong>, <strong>guru</strong>, dan <strong>pengguna publik yang
          memiliki akun terdaftar</strong> di SongoSains.
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-6 text-white/75">
          <li>Jenis soal mengikuti format resmi tiap bidang dan tingkatan (pilihan ganda, pilihan jamak, Benar/Salah, isian singkat, uraian, pemrograman).</li>
          <li>Soal berstimulus/data bersama seperti naskah lomba, lengkap dengan pembahasan bertingkat.</li>
          <li>Skor latihan tersimpan dan tersinkron ke akunmu.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="btn-primary" to="/masuk">
            Masuk ke akun
          </Link>
          <Link className="btn-secondary" to="/daftar">
            Daftar akun baru
          </Link>
        </div>
        <p className="mt-4 text-sm text-white/60">
          Naskah asli lengkap yang pernah dilombakan juga diterbitkan resmi di{" "}
          <a
            className="underline"
            href={SUMBER_RESMI[0].url}
            target="_blank"
            rel="noreferrer"
          >
            Bank Soal OSN Puspresnas
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function PanelFormatDanSumber({ jenjang, bidang, tingkat }) {
  const format = formatUntuk(jenjang, bidang, tingkat);
  if (!format) return null;
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-3xl border border-line bg-surface p-5">
        <h2 className="font-medium text-green">Format resmi lomba pada tingkatan ini</h2>
        <dl className="mt-3 space-y-1.5 text-sm leading-6">
          <div className="flex gap-2">
            <dt className="w-36 shrink-0 text-white/60">Jenis soal</dt>
            <dd>{format.jenis}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-36 shrink-0 text-white/60">Jumlah soal di lomba</dt>
            <dd>{format.jumlah}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-36 shrink-0 text-white/60">Waktu pengerjaan</dt>
            <dd>{format.durasiMenit} menit</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-36 shrink-0 text-white/60">Bentuk di bank ini</dt>
            <dd>{format.tipe.map((t) => LABEL_TIPE_SOAL[t] ?? t).join(", ")}</dd>
          </div>
        </dl>
        {format.keterangan && <p className="mt-2 text-sm text-white/60">{format.keterangan}</p>}
        <p className="mt-2 text-xs text-white/50">
          Sumber: tabel jenis &amp; waktu pengerjaan soal Panduan OSN Puspresnas (Kemendikdasmen).
        </p>
      </div>

      <div className="rounded-3xl border border-line bg-surface p-5">
        <h2 className="font-medium text-green">Sumber terpercaya</h2>
        <p className="mt-2 text-sm leading-6 text-white/75">
          Soal bank ini dimodelkan dari Buku Kumpulan Soal OSN Puspresnas — naskah yang pernah
          dilombakan. Unduh naskah asli lengkapnya di:
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {SUMBER_RESMI.slice(0, 3).map((sumber) => (
            <li key={sumber.id}>
              <a className="underline" href={sumber.url} target="_blank" rel="noreferrer">
                {sumber.judul}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function SoalTingkat() {
  const { tingkat, jenjang, bidang } = useParams();
  const info = TINGKAT_OSN[tingkat];
  const { user, memuat } = useAuth();

  usePageTitle(
    info
      ? bidang
        ? `Soal ${info.label} ${info.nama}`
        : `Soal ${info.label} — ${info.nama}`
      : null
  );

  if (!info) return <NotFound />;

  if (memuat && !user) {
    return (
      <section className="container-page py-10">
        <p className="text-white/70">Memeriksa sesi akunmu…</p>
      </section>
    );
  }

  if (!user) return <GerbangAkun info={info} />;

  // Mode detail: satu mata lomba pada satu tingkatan.
  if (jenjang && bidang) {
    const dataJenjang = daftarOsn.find((item) => item.jenjang === jenjang);
    const meta = dataJenjang?.bidang.find((item) => item.slug === bidang) ?? null;
    if (!dataJenjang || !meta) return <NotFound />;

    const soal = soalUntukTingkat(tingkat, jenjang, bidang);
    const kunci = `soal-${tingkat}-${jenjang}-${bidang}`;
    const pilihan = soal.filter((s) =>
      ["pg", "pilihanJamak", "benarSalah"].includes(s.tipe)
    );
    const isian = soal.filter((s) => s.tipe === "isian");
    const uraian = soal.filter((s) => ["uraian", "pemrograman"].includes(s.tipe));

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
              Bank soal {info.label} · OSN {dataJenjang.nama} · akun terdaftar: {user.name}
            </p>
            <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
              {meta.nama}
            </h1>
            <p className="mt-3 text-lg text-white/80">{info.deskripsi}</p>
            <p className="mt-2 text-sm text-white/60">
              {soal.length} soal arsip model lomba ({pilihan.length} pilihan/Benar-Salah
              {isian.length ? ` + ${isian.length} isian singkat` : ""}
              {uraian.length ? ` + ${uraian.length} uraian/pemrograman` : ""}), berstimulus/data
              bersama dan disertai pembahasan — jenisnya mengikuti format resmi bidang ini.
            </p>
          </div>
          <PemilihTingkatan aktif={tingkat} jenjang={jenjang} bidang={bidang} />
        </div>

        <PanelFormatDanSumber jenjang={jenjang} bidang={bidang} tingkat={tingkat} />

        <div className="mt-8 rounded-[32px] border border-line bg-surface p-4 shadow-[0_5px_0_0_#22e6ff] sm:p-8">
          <TryoutQuiz
            key={kunci}
            tryout={pilihan}
            isian={isian}
            uraian={uraian}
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
        Bank soal arsip per tingkatan seleksi · akun terdaftar: {user.name}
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
            Pilih mata lomba untuk mengerjakan soal {info.label} jenjang {dataJenjang.nama}. Jenis
            soal mengikuti format resmi Panduan OSN pada tiap bidang, berstimulus data, dan
            dilengkapi pembahasan.
          </p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dataJenjang.bidang.map((meta) => {
              const format = formatUntuk(dataJenjang.jenjang, meta.slug, tingkat);
              return (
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
                    {format && (
                      <p className="mt-2 text-xs text-white/55">
                        Format resmi: {format.jenis} · {format.jumlah} · {format.durasiMenit} menit
                      </p>
                    )}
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
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
