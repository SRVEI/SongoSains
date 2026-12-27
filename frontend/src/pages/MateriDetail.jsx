import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import { useProgress } from "../lib/progress.js";
import usePageTitle from "../lib/usePageTitle.js";
import Quiz from "../components/Quiz.jsx";
import VideoNarasi from "../components/VideoNarasi.jsx";
import CartoonVideoScene from "../components/CartoonVideoScene.jsx";
import KokBisaDialog from "../components/KokBisaDialog.jsx";
import NotFound from "./NotFound.jsx";

// Three.js dimuat hanya saat tab 3D dibuka.
const Model3DView = lazy(() => import("../components/Model3DView.jsx"));
const SortVisualizer = lazy(() => import("../components/SortVisualizer.jsx"));

export default function MateriDetail() {
  const { jenjang, mapel, slug } = useParams();
  const catalog = useCatalog();
  const [pilihan, setPilihan] = useState(null);
  const { selesai, toggle } = useProgress();
  const [suaraVideo, setSuaraVideo] = useState(true);
  const [subtitelVideo, setSubtitelVideo] = useState(true);

  const j = catalog?.find((x) => x.jenjang === jenjang);
  const m = j?.mapel.find((x) => x.slug === mapel);
  const materi = m?.kelas.flatMap((k) => k.materi).find((x) => x.slug === slug);
  const kelasNama = m?.kelas.find((k) => k.materi.some((x) => x.slug === slug))?.nama ?? "";
  const kunci = `${jenjang}/${mapel}/${slug}`;

  usePageTitle(materi ? materi.judul : null);

  // Tab pilihan dikembalikan ke bawaan saat pindah ke materi lain.
  useEffect(() => {
    setPilihan(null);
  }, [jenjang, mapel, slug]);

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;
  if (!materi) return <NotFound />;

  const awal = materi.simulasi ? "simulasi" : "video";
  const tab = pilihan || awal;
  const setTab = setPilihan;
  const jumlahKuis = materi.kuis?.length ?? 0;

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
        {materi.model3d && !materi.model3d.startsWith("procedural:") && (
          <button className={tab === "ar" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("ar")}>
            AR
          </button>
        )}
        <button className={tab === "kuis" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("kuis")}>
          Kuis{jumlahKuis > 0 ? ` (${jumlahKuis})` : ""}
        </button>
      </div>

      <div className="bg-surface rounded-[45px] p-4 sm:p-8 border border-line shadow-[0_5px_0_0_#22e6ff]">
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
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <CartoonVideoScene
              judul={materi.judul}
              naskah={materi.narasi}
              adegan={materi.adegan}
              penjelasan={(materi.hotspots || []).map((h) => ({ istilah: h.judul, isi: h.penjelasan }))}
            />
          ))}
          {tab === "video" && materi.narasi && (
            <div className="mt-5">
              <VideoNarasi
                naskah={materi.narasi}
                judul={`Narasi: ${materi.judul}`}
                suaraAktif={suaraVideo}
                onToggleSuara={() => setSuaraVideo((v) => !v)}
                subtitelAktif={subtitelVideo}
                onToggleSubtitel={() => setSubtitelVideo((v) => !v)}
              />
            </div>
          )}
          {tab === "video" && materi.dialog?.length > 0 && (
            <div className="mt-5">
              <KokBisaDialog dialog={materi.dialog} judul={materi.dialogJudul ?? "Kok bisa? — studi kasus nyata"} />
            </div>
          )}

        {tab === "3d" &&
          (materi.model3d ? (
            <Suspense fallback={<p className="p-10 text-center">Memuat viewer 3D...</p>}>
              <Model3DView url={materi.model3d} label={materi.judul} hotspots={materi.hotspots} />
            </Suspense>
          ) : (
            <p className="p-10 text-center">Model 3D untuk materi ini belum tersedia.</p>
          ))}

        {tab === "ar" &&
          (materi.model3d ? (
            <Suspense fallback={<p className="p-10 text-center">Memuat pengalaman AR...</p>}>
              <Model3DView url={materi.model3d} label={materi.judul} hotspots={materi.hotspots} arAwal />
            </Suspense>
          ) : (
            <p className="p-10 text-center">AR untuk materi ini belum tersedia.</p>
          ))}

        {tab === "kuis" && <Quiz kuis={materi.kuis} materiKey={kunci} />}
      </div>
    </section>
  );
}
