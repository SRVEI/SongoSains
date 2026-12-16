import { Link, useParams } from "react-router-dom";
import { daftarOsn, getOsn } from "../data/osn.js";
import { getSilabus, statistikSilabus, useOsnSilabus } from "../data/osn-silabus.js";
import usePageTitle from "../lib/usePageTitle.js";
import SilabusResmi from "../components/SilabusResmi.jsx";
import NotFound from "./NotFound.jsx";

const warnaKartu = ["bg-surface text-white", "bg-green text-ink"];

function KartuBidang({ bidang, index, jenjang }) {
  // Konten bisa datang dari backend setelah komponen terpasang, jadi ikuti pembaruan.
  useOsnSilabus();
  const silabus = getSilabus(jenjang, bidang.slug) ?? [];
  const stat = statistikSilabus(silabus);
  // Ciri "AR/3D" hanya muncul jika modul bidang ini benar-benar punya preset visual.
  const adaVisual = silabus.some((m) => m.ar || m.model3d);

  return (
    <Link
      to={`/osn/${jenjang}/${bidang.slug}`}
      className={`${warnaKartu[index % warnaKartu.length]} flex h-full flex-col rounded-[45px] border border-line p-8 shadow-[0_5px_0_0_#ff4bd8] transition-transform hover:-translate-y-1`}
      aria-label={`Buka katalog OSN ${bidang.nama}`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium uppercase tracking-wide">Bidang OSN</p>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-raised font-medium text-white">
          {index + 1}
        </span>
      </div>
      <h2 className="mt-3 text-2xl font-medium">{bidang.nama}</h2>
      <p className="mt-3">{bidang.deskripsi}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Cakupan materi ${bidang.nama}`}>
        {bidang.cakupan.map((topik) => (
          <li
            key={topik}
            className="rounded-full border border-line bg-raised px-3 py-1 text-sm text-white"
          >
            {topik}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm font-medium">
        {stat.modul} bab · {stat.rumus} rumus · {stat.tryout} tryout · video · mini games
        {adaVisual ? " · AR/3D" : ""}
      </p>
      <span className="mt-auto pt-4 font-medium underline underline-offset-4">
        Buka katalog lengkap →
      </span>
    </Link>
  );
}

function DaftarBidang({ data }) {
  const lain = daftarOsn.find((item) => item.jenjang !== data.jenjang);

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to="/osn">
          OSN
        </Link>{" "}
        / {data.nama}
      </p>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="greenhead inline-block text-3xl font-medium md:text-4xl">
            OSN {data.nama}
          </h1>
          <p className="mt-5 max-w-2xl text-lg">{data.deskripsi}</p>
          <p className="mt-3 font-medium">{data.bidang.length} bidang olimpiade</p>
        </div>
        {lain && (
          <Link to={`/osn/${lain.jenjang}`} className="btn-secondary">
            Lihat OSN {lain.nama}
          </Link>
        )}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {data.bidang.map((bidang, index) => (
          <KartuBidang key={bidang.slug} bidang={bidang} index={index} jenjang={data.jenjang} />
        ))}
      </div>

      <SilabusResmi jenjang={data.jenjang} bidang={data.bidang} />

        <p className="mt-10 max-w-3xl text-sm">
        Daftar bidang mengikuti cabang OSN terbaru. Juknis resmi Puspresnas dapat berubah setiap
        tahun, jadi selalu periksa panduan OSN sebelum mendaftar.
      </p>
    </section>
  );
}

function PilihJenjang() {
  return (
    <section className="container-page py-8">
      <div className="max-w-3xl">
        <h1 className="greenhead inline-block text-3xl font-medium md:text-4xl">
          Olimpiade Sains Nasional
        </h1>
        <p className="mt-5 text-lg">
          OSN adalah ajang kompetisi sains berjenjang dari tingkat sekolah hingga nasional. Pilih
          jenjangmu untuk melihat seluruh bidang yang diujikan.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {daftarOsn.map((data, index) => (
          <Link
            key={data.jenjang}
            to={`/osn/${data.jenjang}`}
            className={`${warnaKartu[index % warnaKartu.length]} flex h-full flex-col rounded-[45px] border border-line p-8 shadow-[0_5px_0_0_#ff4bd8] transition-transform hover:-translate-y-1 md:p-10`}
          >
            <p className="text-sm font-medium uppercase tracking-wide">Jenjang</p>
            <h2 className="mt-2 text-3xl font-medium">OSN {data.nama}</h2>
            <p className="mt-4">{data.deskripsi}</p>
            <p className="mt-5 font-medium">{data.bidang.length} bidang:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.bidang.map((bidang) => (
                <li
                  key={bidang.slug}
                  className="rounded-full border border-line bg-raised px-3 py-1 text-sm text-white"
                >
                  {bidang.nama}
                </li>
              ))}
            </ul>
            <span className="mt-6 inline-block font-medium underline underline-offset-4">
              Lihat bidang OSN {data.nama}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded-[45px] border border-line bg-raised p-8 md:p-10">
        <h2 className="text-2xl font-medium">Mengapa ikut OSN?</h2>
        <p className="mt-3 max-w-3xl">
          OSN melatih kemampuan berpikir kritis, memperdalam penguasaan sains, dan membuka
          kesempatan untuk mewakili sekolah hingga tingkat nasional. Mulailah dari bidang yang
          paling kamu minati, lalu perdalam materi dan rutin berlatih soal.
        </p>
      </div>
    </section>
  );
}

export default function Osn() {
  const { jenjang } = useParams();
  const data = jenjang ? getOsn(jenjang) : null;

  usePageTitle(jenjang ? (data ? `OSN ${data.nama}` : null) : "Olimpiade Sains Nasional");

  if (jenjang && !data) return <NotFound />;
  return data ? <DaftarBidang data={data} /> : <PilihJenjang />;
}
