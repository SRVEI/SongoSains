import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import { useProgress } from "../lib/progress.js";
import NotFound from "./NotFound.jsx";

export default function MapelDetail() {
  const { jenjang, mapel } = useParams();
  const catalog = useCatalog();
  const { selesai } = useProgress();

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;

  const j = catalog.find((x) => x.jenjang === jenjang);
  const m = j && j.mapel.find((x) => x.slug === mapel);
  if (!m) return <NotFound />;

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to={`/katalog/${j.jenjang}`}>{j.nama}</Link> / {m.nama}
      </p>
      <h1 className="greenhead inline-block text-4xl font-medium mb-10">{m.nama}</h1>

      <div className="space-y-10">
        {m.kelas.map((k) => (
          <div key={k.nama} className="bg-surface rounded-[45px] p-8 sm:p-10 border border-line shadow-[0_5px_0_0_#38e8ff]">
            <h2 className="text-2xl font-medium mb-6">{k.nama}</h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {k.materi.map((mt) => (
                <li key={mt.slug}>
                  <Link
                    to={`/materi/${j.jenjang}/${m.slug}/${mt.slug}`}
                    className="block bg-raised rounded-2xl p-5 border border-line hover:bg-green hover:text-ink transition-colors"
                  >
                    <h3 className="text-xl font-medium">
                        {mt.judul}
                        {selesai.includes(`${j.jenjang}/${m.slug}/${mt.slug}`) && (
                          <span className="ml-2 align-middle text-xs border border-line rounded-full px-2 py-0.5 bg-green text-ink">Selesai</span>
                        )}
                      </h3>
                    <p className="mt-2 text-sm">{mt.ringkasan}</p>
                    <p className="mt-3 text-sm">
                      {[mt.simulasi && "Simulasi", mt.video ? "Video" : "Video segera", mt.model3d ? "3D" : "3D segera"].filter(Boolean).join(" | ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
