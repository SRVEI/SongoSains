import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useCatalog } from "../lib/api.js";
import { useProgress, materiKey } from "../lib/progress.jsx";
import { cocok } from "../lib/search.js";
import usePageTitle from "../lib/usePageTitle.js";
import ProgressBar from "../components/ProgressBar.jsx";
import SearchInput from "../components/SearchInput.jsx";
import NotFound from "./NotFound.jsx";

export default function MapelDetail() {
  const { jenjang, mapel } = useParams();
  const catalog = useCatalog();
  const [query, setQuery] = useState("");
  const { ringkasan, isSelesai } = useProgress();

  const j = catalog?.find((x) => x.jenjang === jenjang);
  const m = j?.mapel.find((x) => x.slug === mapel);

  usePageTitle(m ? m.nama : null);

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;
  if (!m) return <NotFound />;

  const kunciMateri = (kelas) =>
    kelas.flatMap((k) => k.materi.map((mt) => materiKey(j.jenjang, m.slug, mt.slug)));

  const total = ringkasan(kunciMateri(m.kelas));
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
        <div className="w-full sm:w-80">
          <ProgressBar
            value={total.persen}
            label={`${total.selesai}/${total.total} materi selesai`}
          />
        </div>
      </div>

      <SearchInput
        value={query}
        onChange={setQuery}
        label="Cari materi di mapel ini"
        placeholder="Cari judul atau ringkasan..."
      />

      {kelasTampil.length === 0 ? (
        <div className="mt-10 rounded-[45px] border border-black bg-gray p-10 text-center">
          <p className="text-lg">Tidak ada materi yang cocok dengan “{query}”.</p>
          <button className="btn-secondary mt-6" onClick={() => setQuery("")}>
            Hapus pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-10 mt-10">
          {kelasTampil.map((k) => {
            const progres = ringkasan(kunciMateri([k]));
            return (
              <div
                key={k.nama}
                className="bg-gray rounded-[45px] p-8 sm:p-10 border border-black shadow-[0_5px_0_0_#191a23]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h2 className="text-2xl font-medium">{k.nama}</h2>
                  <div className="w-full sm:w-64">
                    <ProgressBar
                      value={progres.persen}
                      label={`${progres.selesai}/${progres.total} selesai`}
                    />
                  </div>
                </div>
                <ul className="grid md:grid-cols-2 gap-4">
                  {k.hasil.map((mt) => {
                    const kunci = materiKey(j.jenjang, m.slug, mt.slug);
                    const selesai = isSelesai(kunci);
                    return (
                      <li key={mt.slug}>
                        <Link
                          to={`/materi/${j.jenjang}/${m.slug}/${mt.slug}`}
                          className="block h-full bg-white rounded-2xl p-5 border border-black hover:bg-green transition-colors"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-xl font-medium">{mt.judul}</h3>
                            {selesai && (
                              <span className="shrink-0 rounded-full bg-green border border-black px-2 py-0.5 text-xs font-medium">
                                Selesai
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm">{mt.ringkasan}</p>
                          <p className="mt-3 text-sm">
                            {mt.video ? "Video" : "Video segera"} | {mt.model3d ? "3D" : "3D segera"} |{" "}
                            {mt.kuis?.length ? `Kuis ${mt.kuis.length} soal` : "Kuis segera"}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
