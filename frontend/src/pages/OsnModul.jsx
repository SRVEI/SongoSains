import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOsn } from "../data/osn.js";
import { getModulSilabus, getSilabus, useOsnSilabus } from "../data/osn-silabus.js";
import usePageTitle from "../lib/usePageTitle.js";
import ConceptAnimation from "../components/ConceptAnimation.jsx";
import VideoNarasi from "../components/VideoNarasi.jsx";
import CartoonVideoScene from "../components/CartoonVideoScene.jsx";
import KokBisaDialog from "../components/KokBisaDialog.jsx";
import MiniGames from "../components/MiniGames.jsx";
import GambarKonsep from "../components/GambarKonsep.jsx";
import TryoutQuiz from "../components/TryoutQuiz.jsx";
import NotFound from "./NotFound.jsx";

// Three.js hanya dimuat saat tab video/AR dibuka.
const Concept3D = lazy(() => import("../components/Concept3D.jsx"));
const ModelViewer = lazy(() => import("../components/ModelViewer.jsx"));

const TABS = [
  { id: "materi", label: "Materi" },
  { id: "video", label: "Video Animasi" },
  { id: "ar", label: "Model 3D & AR" },
  { id: "tryout", label: "Tryout" },
  { id: "game", label: "Mini Games" },
];

function KonsepIntiCard({ poin, nomor, terbuka, onToggle, idPanel, bidang, judulModul }) {
  const adaDetail = Boolean(poin.detail?.trim() || poin.contohSoal?.soal?.trim());

  return (
    <li className="rounded-2xl border border-line bg-raised p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-green text-sm font-medium text-ink">
          {nomor}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-medium">{poin.istilah}</h3>
          <p className="mt-1 text-sm leading-6">{poin.isi}</p>

          {adaDetail && (
            <>
              <button
                type="button"
                aria-expanded={terbuka}
                aria-controls={idPanel}
                onClick={onToggle}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-cyan/50 bg-cyan/10 px-3 py-1.5 text-sm text-cyan transition-colors hover:bg-cyan/20"
              >
                {terbuka ? "Tutup penjelasan" : "Buka penjelasan lengkap"}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`h-4 w-4 transition-transform ${terbuka ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {terbuka && (
                <div id={idPanel} className="mt-4 space-y-4 border-t border-line pt-4">
                  {poin.detail?.trim() && (
                    <div>
                      <h4 className="text-sm font-medium uppercase tracking-wide text-green">
                        Penjelasan lengkap
                      </h4>
                      <p className="mt-2 whitespace-pre-line text-sm leading-7 text-white/85">
                        {poin.detail}
                      </p>
                      <GambarKonsep
                        bidang={bidang}
                        istilah={poin.istilah}
                        judul={judulModul}
                        konteks="penjelasan"
                        className="mt-3"
                      />
                    </div>
                  )}

                  {poin.contohSoal?.soal?.trim() && (
                    <div className="rounded-xl border border-line bg-surface p-4">
                      <p className="text-xs font-medium uppercase tracking-wide text-pink">
                        Contoh soal
                      </p>
                      <p className="mt-1.5 text-sm leading-7">{poin.contohSoal.soal}</p>
                      <GambarKonsep
                        bidang={bidang}
                        istilah={poin.istilah}
                        judul={judulModul}
                        konteks="soal"
                        className="mt-3"
                      />
                      {poin.contohSoal.jawaban?.trim() && (
                        <p className="mt-3 text-sm leading-6">
                          <span className="font-medium text-green">Jawaban: </span>
                          {poin.contohSoal.jawaban}
                        </p>
                      )}
                      {poin.contohSoal.pembahasan?.trim() && (
                        <p className="mt-2 whitespace-pre-line text-sm leading-7 text-white/80">
                          <span className="font-medium text-cyan">Pembahasan: </span>
                          {poin.contohSoal.pembahasan}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </li>
  );
}

export default function OsnModul() {
  const { jenjang, bidang, modul: slug } = useParams();
  const dataJenjang = getOsn(jenjang);
  const meta = dataJenjang?.bidang.find((item) => item.slug === bidang) ?? null;
  useOsnSilabus(jenjang, bidang); // muat silabus dan detail bidang ini saja
  const silabus = getSilabus(jenjang, bidang);
  const modul = getModulSilabus(jenjang, bidang, slug);
  const [tab, setTab] = useState("materi");
  const [suaraVideo, setSuaraVideo] = useState(true);
  const [subtitelVideo, setSubtitelVideo] = useState(true);
  const [konsepTerbuka, setKonsepTerbuka] = useState({});

  usePageTitle(modul ? `${modul.judul} — OSN ${dataJenjang?.nama}` : null);

  // Kembali ke tab materi saat pindah bab.
  useEffect(() => {
    setTab("materi");
    setKonsepTerbuka({});
  }, [slug, jenjang, bidang]);

  if (!dataJenjang || !meta || !silabus || !modul) return <NotFound />;

  const kunci = `osn-${jenjang}/${bidang}/${modul.slug}`;
  const posisi = silabus.findIndex((item) => item.slug === modul.slug);
  const sebelumnya = silabus[posisi - 1] ?? null;
  const berikutnya = silabus[posisi + 1] ?? null;
  const waktuVideo = modul.video
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(modul.video)}`
    : null;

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
        /{" "}
        <Link className="underline" to={`/osn/${jenjang}/${bidang}`}>
          {meta.nama}
        </Link>{" "}
        / {modul.judul}
      </p>

      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wide">
            Bab {String(posisi + 1).padStart(2, "0")} · Katalog OSN {dataJenjang.nama}
          </p>
          <h1 className="greenhead mt-2 inline-block text-3xl font-medium md:text-4xl">
            {modul.judul}
          </h1>
          <p className="mt-4 text-lg">{modul.ringkas}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full border border-line/30 bg-surface px-3 py-0.5">
              {modul.poin?.length ?? 0} konsep inti
            </span>
            <span className="rounded-full border border-line/30 bg-surface px-3 py-0.5">
              {modul.rumus?.length ?? 0} rumus
            </span>
            <span className="rounded-full border border-line/30 bg-surface px-3 py-0.5">
              {(modul.tryout?.length ?? 0) +
                (modul.soalTambahan?.length ?? 0) +
                (modul.soalModelLomba?.length ?? 0)}{" "}
              soal tryout
            </span>
            <span className="rounded-full border border-line/30 bg-surface px-3 py-0.5">
              {modul.model3d ? "AR/3D anatomi" : `AR/3D ${modul.ar ?? "konsep"}`}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6 flex flex-wrap gap-3">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? "btn-primary" : "btn-secondary"}
            onClick={() => setTab(item.id)}
            aria-pressed={tab === item.id}
          >
            {item.label}
            {item.id === "tryout" &&
            (modul.tryout?.length || modul.soalTambahan?.length || modul.soalModelLomba?.length)
              ? ` (${(modul.tryout?.length ?? 0) +
                  (modul.soalTambahan?.length ?? 0) +
                  (modul.soalModelLomba?.length ?? 0)})`
              : ""}
            {item.id === "materi" && modul.poin?.length ? ` (${modul.poin.length})` : ""}
          </button>
        ))}
      </div>

      <div className="rounded-[45px] border border-line bg-surface p-4 shadow-[0_5px_0_0_#22e6ff] sm:p-8">
        {tab === "materi" && (
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-medium">Konsep inti</h2>
              <p className="mt-1 text-sm">
                Pelajari istilah dan penjelasannya. Buka tiap konsep untuk membaca uraian lengkap
                beserta contoh soal dan pembahasannya; konsep ini juga dipakai pada mini games.
              </p>
              <ol className="mt-5 grid gap-4 md:grid-cols-2">
                {(modul.poin ?? []).map((poin, i) => {
                  const idPanel = `konsep-${slug}-${i}`;
                  return (
                    <KonsepIntiCard
                      key={poin.istilah}
                      poin={poin}
                      nomor={i + 1}
                      idPanel={idPanel}
                      bidang={bidang}
                      judulModul={modul.judul}
                      terbuka={Boolean(konsepTerbuka[i])}
                      onToggle={() =>
                        setKonsepTerbuka((sebelumnya) => ({
                          ...sebelumnya,
                          [i]: !sebelumnya[i],
                        }))
                      }
                    />
                  );
                })}
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-medium">Rumus dan hubungan penting</h2>
              {modul.rumus?.length ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {modul.rumus.map((rumus) => (
                    <div key={rumus.nama} className="rounded-2xl border border-line bg-raised p-5">
                      <p className="font-medium">{rumus.nama}</p>
                      <code className="mt-3 block overflow-x-auto rounded-xl border border-line/20 bg-surface px-3 py-2 text-base">
                        {rumus.rumus}
                      </code>
                      <p className="mt-3 text-sm">{rumus.ket}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3">
                  Bab ini menekankan analisis konsep dan data. Hubungan pentingnya dijelaskan pada
                  konsep inti di atas.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-line bg-green/40 p-5">
              <h3 className="font-medium">Alur belajar yang disarankan</h3>
              <p className="mt-1 text-sm">
                Baca konsep inti dan rumus, tonton animasi/rekomendasi video, putar visual AR/3D
                untuk membayangkan struktur, lalu uji diri lewat tryout dan tiga mini games.
              </p>
            </div>
          </div>
        )}

        {tab === "video" && (
          <div>
            <h2 className="text-2xl font-medium">Video dan animasi konsep</h2>
            <p className="mt-1 mb-5 text-sm">
              Animasi ringkas di bawah membantu melihat struktur bab, dengan suara narasi dan
              subtitle yang bisa dinyalakan. Untuk penjelasan bergerak yang lebih panjang, buka
              rekomendasi video animasi.
            </p>
            <ConceptAnimation preset={modul.ar ?? "bangun"} label={modul.judul} />
            {modul.narasi && (
              <div className="mt-5">
                <CartoonVideoScene
                  judul={modul.judul}
                  naskah={modul.narasi}
                  adegan={modul.adegan}
                  penjelasan={modul.poin}
                />
              </div>
            )}
            {modul.narasi && (
              <div className="mt-5">
                <VideoNarasi
                  naskah={modul.narasi}
                  judul={`Narasi: ${modul.judul}`}
                  suaraAktif={suaraVideo}
                  onToggleSuara={() => setSuaraVideo((v) => !v)}
                  subtitelAktif={subtitelVideo}
                  onToggleSubtitel={() => setSubtitelVideo((v) => !v)}
                />
              </div>
            )}
            {modul.dialog?.length > 0 && (
              <div className="mt-5">
                <KokBisaDialog dialog={modul.dialog} judul={modul.dialogJudul ?? "Kok bisa? — studi kasus nyata"} />
              </div>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {waktuVideo ? (
                <a
                  className="btn-primary"
                  href={waktuVideo}
                  target="_blank"
                  rel="noreferrer"
                  title={`Cari video animasi: ${modul.video}`}
                >
                  Buka rekomendasi video animasi
                </a>
              ) : null}
              <p className="text-sm">
                Kata kunci: <span className="font-medium">{modul.video ?? "belum tersedia"}</span>
              </p>
            </div>
          </div>
        )}

        {tab === "ar" && (
          <div>
            <h2 className="text-2xl font-medium">AR / 3D interaktif</h2>
            <p className="mt-1 mb-5 text-sm">
              Seret untuk memutar, scroll untuk zoom, dan klik pada bagian objek untuk membuka
              penjelasan lengkap (termasuk rumus bila ada). Visual ini bisa dipakai sebagai
              pengganti alat peraga saat belajar mandiri.
            </p>
            <Suspense fallback={<p className="p-10 text-center">Memuat viewer 3D...</p>}>
              {modul.model3d ? (
                <ModelViewer url={modul.model3d} label={modul.judul} hotspots={modul.hotspots} />
              ) : (
                <Concept3D
                  preset={modul.ar ?? "bangun"}
                  label={modul.judul}
                  hotspots={modul.hotspots}
                  assetUrl={modul.asset3d}
                  assetLabel={modul.assetLabel}
                />
              )}
            </Suspense>
          </div>
        )}

        {tab === "tryout" && (
          <TryoutQuiz
            key={kunci}
            tryout={[
              ...(modul.tryout ?? []),
              ...(modul.soalTambahan ?? []).filter((soal) => soal.tipe === "pg"),
              ...(modul.soalModelLomba ?? []).filter((soal) =>
                ["pg", "pilihanJamak", "benarSalah"].includes(soal.tipe)
              ),
            ]}
            isian={[
              ...(modul.soalTambahan ?? []).filter((soal) => soal.tipe === "isian"),
              ...(modul.soalModelLomba ?? []).filter((soal) => soal.tipe === "isian"),
            ]}
            uraian={(modul.soalModelLomba ?? []).filter((soal) =>
              ["uraian", "pemrograman"].includes(soal.tipe)
            )}
            modulKey={kunci}
            bidang={bidang}
            judulModul={modul.judul}
          />
        )}

        {tab === "game" && <MiniGames key={kunci} modul={modul} modulKey={kunci} />}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        {sebelumnya ? (
          <Link className="btn-secondary" to={`/osn/${jenjang}/${bidang}/${sebelumnya.slug}`}>
            ← {sebelumnya.judul}
          </Link>
        ) : (
          <Link className="btn-secondary" to={`/osn/${jenjang}/${bidang}`}>
            ← Katalog {meta.nama}
          </Link>
        )}
        {berikutnya ? (
          <Link className="btn-primary" to={`/osn/${jenjang}/${bidang}/${berikutnya.slug}`}>
            {berikutnya.judul} →
          </Link>
        ) : (
          <Link className="btn-primary" to={`/osn/${jenjang}/${bidang}`}>
            Kembali ke katalog
          </Link>
        )}
      </div>
    </section>
  );
}
