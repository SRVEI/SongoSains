import { lazy, Suspense, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import { useProgress, materiKey } from "../lib/progress.jsx";
import usePageTitle from "../lib/usePageTitle.js";
import Quiz from "../components/Quiz.jsx";
import VideoNarasi from "../components/VideoNarasi.jsx";
import KokBisaDialog from "../components/KokBisaDialog.jsx";
import NotFound from "./NotFound.jsx";

// Three.js dimuat hanya saat tab 3D dibuka.
const ModelViewer = lazy(() => import("../components/ModelViewer.jsx"));

export default function MateriDetail() {
  const { jenjang, mapel, slug } = useParams();
  const catalog = useCatalog();
  const { isSelesai, toggleSelesai } = useProgress();
  const [tab, setTab] = useState("video");
  const [suaraVideo, setSuaraVideo] = useState(true);
  const [subtitelVideo, setSubtitelVideo] = useState(true);

  const j = catalog?.find((x) => x.jenjang === jenjang);
  const m = j?.mapel.find((x) => x.slug === mapel);
  const materi = m?.kelas.flatMap((k) => k.materi).find((x) => x.slug === slug);
  const kelasNama = m?.kelas.find((k) => k.materi.some((x) => x.slug === slug))?.nama ?? "";
  const kunci = materiKey(jenjang, mapel, slug);

  usePageTitle(materi ? materi.judul : null);

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;
  if (!materi) return <NotFound />;

  const selesai = isSelesai(kunci);
  const jumlahKuis = materi.kuis?.length ?? 0;

  return (
    <section className="container-page py-8">
      <p className="mb-4">
        <Link className="underline" to={`/katalog/${j.jenjang}`}>{j.nama}</Link> /{" "}
        <Link className="underline" to={`/katalog/${j.jenjang}/${m.slug}`}>{m.nama}</Link> / {kelasNama}
      </p>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="greenhead inline-block text-3xl md:text-4xl font-medium">{materi.judul}</h1>
          <p className="mt-4 text-lg">{materi.ringkasan}</p>
        </div>
        <button
          type="button"
          className={selesai ? "btn-secondary" : "btn-primary"}
          aria-pressed={selesai}
          onClick={() => toggleSelesai(kunci)}
        >
          {selesai ? "✓ Sudah selesai" : "Tandai selesai"}
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-3 mb-6">
        <button className={tab === "video" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("video")}>
          Video Animasi
        </button>
        <button className={tab === "3d" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("3d")}>
          Model 3D
        </button>
        <button className={tab === "kuis" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("kuis")}>
          Kuis{jumlahKuis > 0 ? ` (${jumlahKuis})` : ""}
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
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="p-10 text-center">Video animasi untuk materi ini belum diunggah. Gunakan narasi di bawah sebagai penggantinya.</p>
          ))}
          {materi.narasi && (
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
          {materi.dialog?.length > 0 && (
            <div className="mt-5">
              <KokBisaDialog dialog={materi.dialog} judul={materi.dialogJudul ?? "Kok bisa? — studi kasus nyata"} />
            </div>
          )}

        {tab === "3d" &&
          (materi.model3d ? (
            <Suspense fallback={<p className="p-10 text-center">Memuat viewer 3D...</p>}>
              <ModelViewer url={materi.model3d} label={materi.judul} hotspots={materi.hotspots} />
            </Suspense>
          ) : (
            <p className="p-10 text-center">Model 3D untuk materi ini belum tersedia.</p>
          ))}

        {tab === "kuis" && <Quiz kuis={materi.kuis} materiKey={kunci} />}
      </div>
    </section>
  );
}
