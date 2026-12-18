import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useCatalog } from "../lib/api.js";
import { useProgress } from "../lib/progress.js";
import { cocok } from "../lib/search.js";
import usePageTitle from "../lib/usePageTitle.js";
import SearchInput from "../components/SearchInput.jsx";
import ArtboardRumus from "../components/ArtboardRumus.jsx";
import NotFound from "./NotFound.jsx";

export default function MapelDetail() {
  const { jenjang, mapel } = useParams();
  const catalog = useCatalog();
  const { selesai } = useProgress();
  const [query, setQuery] = useState("");
  const [tampilArtboard, setTampilArtboard] = useState(true);

  const j = catalog?.find((x) => x.jenjang === jenjang);
  const m = j?.mapel.find((x) => x.slug === mapel);

  usePageTitle(m ? m.nama : null);

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;
  if (!m) return <NotFound />;

  const jumlahMateri = m.kelas.reduce((n, k) => n + k.materi.length, 0);

  const kelasTampil = m.kelas
    .map((k) => ({
      ...k,
      hasil: k.materi.filter((mt) => cocok(`${mt.judul} ${mt.ringkasan}`, query)),
    }))
    .filter((k) => k.hasil.length > 0);

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to={`/katalog/${j.jenjang}`}>{j.nama}</Link> / {m.nama}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-6 mb-6">
        <h1 className="greenhead inline-block text-4xl font-medium">{m.nama}</h1>
        <div className="flex flex-wrap items-center gap-4">
          <p className="font-medium">{jumlahMateri} materi dalam {m.kelas.length} kelas</p>
          <button
            type="button"
            className={tampilArtboard ? "btn-secondary px-5 py-2 text-sm" : "btn-primary px-5 py-2 text-sm"}
            aria-expanded={tampilArtboard}
            aria-controls="artboard-rumus"
            onClick={() => setTampilArtboard((v) => !v)}
          >
            {tampilArtboard ? "Sembunyikan Artboard" : "Buka Artboard Rumus"}
          </button>
        </div>
      </div>

      {tampilArtboard && <ArtboardRumus mapel={m.slug} namaMapel={m.nama} jenjang={j.jenjang} />}

      <SearchInput
        value={query}
        onChange={setQuery}
        label="Cari materi di mapel ini"
        placeholder="Cari judul atau ringkasan..."
      />

      {kelasTampil.length === 0 ? (
        <div className="mt-10 rounded-[45px] border border-line bg-surface p-10 text-center">
          <p className="text-lg">Tidak ada materi yang cocok dengan “{query}”.</p>
          <button className="btn-secondary mt-6" onClick={() => setQuery("")}>
            Hapus pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-10 mt-10">
          {kelasTampil.map((k) => (
            <div
              key={k.nama}
              className="bg-surface rounded-[45px] p-8 sm:p-10 border border-line shadow-[0_5px_0_0_#22e6ff]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-medium">{k.nama}</h2>
                <p className="text-sm font-medium">{k.hasil.length} materi</p>
              </div>
              <ul className="grid md:grid-cols-2 gap-4">
                {k.hasil.map((mt) => (
                  <li key={mt.slug}>
                    <Link
                      to={`/materi/${j.jenjang}/${m.slug}/${mt.slug}`}
                      className="block h-full bg-raised rounded-2xl p-5 border border-line hover:bg-green hover:text-ink transition-colors"
                    >
                      <h3 className="text-xl font-medium">{mt.judul}</h3>
                      <p className="mt-2 text-sm">{mt.ringkasan}</p>
                      <p className="mt-3 text-sm">
                        {mt.video ? "Video" : "Video segera"} | {mt.model3d ? "3D" : "3D segera"} |{" "}
                        {mt.kuis?.length ? `Kuis ${mt.kuis.length} soal` : "Kuis segera"}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
