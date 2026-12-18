import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOsn } from "../data/osn.js";
import { getSilabus, statistikSilabus, useOsnSilabus } from "../data/osn-silabus.js";
import { cocok } from "../lib/search.js";
import usePageTitle from "../lib/usePageTitle.js";
import SearchInput from "../components/SearchInput.jsx";
import NotFound from "./NotFound.jsx";

function Badge({ children, aktif = true }) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs ${
        aktif ? "border-line/40 bg-raised" : "border-line/15 bg-raised/50 text-white/40"
      }`}
    >
      {children}
    </span>
  );
}

export default function OsnBidang() {
  const { jenjang, bidang } = useParams();
  const dataJenjang = getOsn(jenjang);
  const meta = dataJenjang?.bidang.find((item) => item.slug === bidang) ?? null;
  useOsnSilabus(jenjang, bidang); // muat silabus dan detail bidang ini saja
  const silabus = getSilabus(jenjang, bidang);
  const [query, setQuery] = useState("");

  usePageTitle(meta ? `${meta.nama} — OSN ${dataJenjang.nama}` : null);

  if (!dataJenjang || !meta || !silabus) return <NotFound />;

  const stat = statistikSilabus(silabus);
  const tampil = silabus.filter((modul) =>
    cocok(
      [
        modul.judul,
        modul.ringkas,
        ...(modul.poin ?? []).flatMap((p) => [
          p.istilah,
          p.isi,
          p.detail,
          p.contohSoal?.soal,
          p.contohSoal?.pembahasan,
        ]),
        ...(modul.rumus ?? []).flatMap((r) => [r.nama, r.rumus, r.ket]),
      ].join(" "),
      query
    )
  );

  const bidangLain = dataJenjang.bidang.filter((item) => item.slug !== bidang);

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to="/osn">
          OSN
        </Link>{" "}
        /{" "}
        <Link className="underline" to={`/osn/${jenjang}`}>
          OSN {dataJenjang.nama}
        </Link>{" "}
        / {meta.nama}
      </p>

      <div className="rounded-[45px] border border-line bg-surface p-8 shadow-[0_5px_0_0_#22e6ff] md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wide">Katalog OSN {dataJenjang.nama}</p>
            <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
              {meta.nama}
            </h1>
            <p className="mt-4 text-lg">{meta.deskripsi}</p>
            <p className="mt-3">
              {stat.modul} bab silabus · {stat.poin} konsep inti · {stat.rumus} rumus ·{" "}
              {stat.tryout} soal tryout · {stat.ar} visual AR/3D · {stat.video} rekomendasi video
            </p>
          </div>
          <Link className="btn-secondary" to={`/osn/${jenjang}`}>
            Semua bidang OSN {dataJenjang.nama}
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ["Bab", stat.modul],
          ["Konsep inti", stat.poin],
          ["Rumus", stat.rumus],
          ["Soal tryout", stat.tryout],
          ["AR/3D + video", stat.ar + stat.video],
        ].map(([label, nilai]) => (
          <div key={label} className="rounded-2xl border border-line bg-raised p-5">
            <p className="text-sm">{label}</p>
            <p className="mt-1 text-2xl font-medium">{nilai}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <SearchInput
          value={query}
          onChange={setQuery}
          label={`Cari bab di ${meta.nama}`}
          placeholder="Cari bab, konsep, atau rumus..."
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-medium">Silabus dan katalog bab</h2>
        <p className="text-sm">{tampil.length} bab ditampilkan</p>
      </div>

      {tampil.length === 0 ? (
        <div className="mt-6 rounded-[45px] border border-line bg-surface p-10 text-center">
          <p className="text-lg">Tidak ada bab yang cocok dengan “{query}”.</p>
          <button className="btn-secondary mt-6" onClick={() => setQuery("")}>
            Hapus pencarian
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {tampil.map((modul) => {
            const asli = silabus.findIndex((m) => m.slug === modul.slug) + 1;
            return (
              <li key={modul.slug}>
                <Link
                  to={`/osn/${jenjang}/${bidang}/${modul.slug}`}
                  className="flex h-full flex-col rounded-[35px] border border-line bg-raised p-6 transition-colors hover:bg-green/30 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-medium uppercase tracking-wide">
                      Bab {String(asli).padStart(2, "0")}
                    </p>
                  </div>
                  <h3 className="mt-2 text-2xl font-medium">{modul.judul}</h3>
                  <p className="mt-2 text-sm">{modul.ringkas}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge>{modul.poin?.length ?? 0} konsep</Badge>
                    <Badge aktif={(modul.rumus?.length ?? 0) > 0}>
                      {modul.rumus?.length ?? 0} rumus
                    </Badge>
                    <Badge>{modul.tryout?.length ?? 0} tryout</Badge>
                    <Badge aktif={Boolean(modul.video)}>Video animasi</Badge>
                    <Badge aktif={Boolean(modul.ar || modul.model3d)}>AR/3D</Badge>
                    <Badge>3 mini games</Badge>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 text-sm">
                    <span className="font-medium underline underline-offset-4">Buka bab →</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {bidangLain.length > 0 && (
        <div className="mt-12 rounded-[45px] border border-line bg-surface p-8 md:p-10">
          <h2 className="text-2xl font-medium">Bidang OSN {dataJenjang.nama} lainnya</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {bidangLain.map((item) => (
              <Link
                key={item.slug}
                to={`/osn/${jenjang}/${item.slug}`}
                className="rounded-full border border-line bg-raised px-4 py-2 text-sm transition-colors hover:bg-green hover:text-ink"
              >
                {item.nama}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
