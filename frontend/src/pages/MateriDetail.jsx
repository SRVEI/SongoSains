import { lazy, Suspense, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import NotFound from "./NotFound.jsx";

// Three.js dimuat hanya saat tab 3D dibuka.
const ModelViewer = lazy(() => import("../components/ModelViewer.jsx"));

export default function MateriDetail() {
  const { jenjang, mapel, slug } = useParams();
  const catalog = useCatalog();
  const [tab, setTab] = useState("video");

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;

  const j = catalog.find((x) => x.jenjang === jenjang);
  const m = j && j.mapel.find((x) => x.slug === mapel);
  let materi = null;
  let kelasNama = "";
  if (m) {
    for (const k of m.kelas) {
      const found = k.materi.find((x) => x.slug === slug);
      if (found) {
        materi = found;
        kelasNama = k.nama;
        break;
      }
    }
  }
  if (!materi) return <NotFound />;

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to={`/katalog/${j.jenjang}`}>{j.nama}</Link> /{" "}
        <Link className="underline" to={`/katalog/${j.jenjang}/${m.slug}`}>{m.nama}</Link> / {kelasNama}
      </p>
      <h1 className="greenhead inline-block text-3xl md:text-4xl font-medium">{materi.judul}</h1>
      <p className="mt-4 mb-8 text-lg">{materi.ringkasan}</p>

      <div className="flex gap-3 mb-6">
        <button className={tab === "video" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("video")}>
          Video Animasi
        </button>
        <button className={tab === "3d" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("3d")}>
          Model 3D
        </button>
      </div>

      <div className="bg-gray rounded-[45px] p-4 sm:p-8 border border-black shadow-[0_5px_0_0_#191a23]">
        {tab === "video" &&
          (materi.video ? (
            <div className="aspect-video">
              <iframe
                className="w-full h-full rounded-2xl"
                src={materi.video}
                title={materi.judul}
                allowFullScreen
              />
            </div>
          ) : (
            <p className="p-10 text-center">Video animasi untuk materi ini belum diunggah.</p>
          ))}

        {tab === "3d" &&
          (materi.model3d ? (
            <Suspense fallback={<p className="p-10 text-center">Memuat viewer 3D...</p>}>
              <ModelViewer url={materi.model3d} label={materi.judul} />
            </Suspense>
          ) : (
            <p className="p-10 text-center">Model 3D untuk materi ini belum tersedia.</p>
          ))}
      </div>
    </section>
  );
}
