import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import { useProgress } from "../lib/progress.js";
import NotFound from "./NotFound.jsx";

// Three.js dimuat hanya saat tab 3D dibuka.
const ModelViewer = lazy(() => import("../components/ModelViewer.jsx"));
const ProceduralModel = lazy(() => import("../components/ProceduralModel.jsx"));
const SortVisualizer = lazy(() => import("../components/SortVisualizer.jsx"));

export default function MateriDetail() {
  const { jenjang, mapel, slug } = useParams();
  const catalog = useCatalog();
  const [pilihan, setPilihan] = useState(null);
  const { selesai, toggle } = useProgress();

  // Tab pilihan dikembalikan ke bawaan saat pindah ke materi lain.
  useEffect(() => {
    setPilihan(null);
  }, [jenjang, mapel, slug]);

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

  const awal = materi.simulasi ? "simulasi" : !materi.video && materi.model3d ? "3d" : "video";
  const tab = pilihan || awal;
  const setTab = setPilihan;

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to={`/katalog/${j.jenjang}`}>{j.nama}</Link> /{" "}
        <Link className="underline" to={`/katalog/${j.jenjang}/${m.slug}`}>{m.nama}</Link> / {kelasNama}
      </p>
      <h1 className="greenhead inline-block text-3xl md:text-4xl font-medium">{materi.judul}</h1>
      <p className="mt-4 text-lg">{materi.ringkasan}</p>
      <button
        type="button"
        className={`mt-4 mb-8 ${selesai.includes(`${jenjang}/${mapel}/${slug}`) ? "btn-primary" : "btn-secondary"}`}
        onClick={() => toggle(`${jenjang}/${mapel}/${slug}`)}
        aria-pressed={selesai.includes(`${jenjang}/${mapel}/${slug}`)}
      >
        {selesai.includes(`${jenjang}/${mapel}/${slug}`) ? "Sudah selesai" : "Tandai selesai"}
      </button>

      <div className="flex flex-wrap gap-3 mb-6">
        {materi.simulasi && (
          <button className={tab === "simulasi" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("simulasi")}>
            Simulasi
          </button>
        )}
        <button className={tab === "video" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("video")}>
          Video Animasi
        </button>
        <button className={tab === "3d" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("3d")}>
          Model 3D
        </button>
      </div>

      <div className="bg-gray rounded-[45px] p-4 sm:p-8 border border-black shadow-[0_5px_0_0_#191a23]">
        {tab === "simulasi" && materi.simulasi === "sorting" && (
          <Suspense fallback={<p className="p-10 text-center">Memuat simulasi...</p>}>
            <SortVisualizer />
          </Suspense>
        )}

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
              {materi.model3d.startsWith("procedural:") ? (
                <ProceduralModel kind={materi.model3d.slice(11)} label={materi.judul} />
              ) : (
                <ModelViewer url={materi.model3d} label={materi.judul} />
              )}
            </Suspense>
          ) : (
            <p className="p-10 text-center">Model 3D untuk materi ini belum tersedia.</p>
          ))}
      </div>
    </section>
  );
}
