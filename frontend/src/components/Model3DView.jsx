import { lazy, Suspense, useEffect, useState } from "react";
import { bagianModel, bisaDisorot } from "../data/bagian.js";

const ModelViewer = lazy(() => import("./ModelViewer.jsx"));
const ProceduralModel = lazy(() => import("./ProceduralModel.jsx"));

// Viewer 3D + panel penjelasan per bagian. Untuk model buatan kode, bagian
// yang dipilih ikut disorot di model; model .glb hanya satu mesh utuh.
export default function Model3DView({ url, label, hotspots = [], arAwal = false }) {
  const bagian = bagianModel[url] || [];
  const [aktif, setAktif] = useState(null);
  const sorot = bisaDisorot(url);
  const pilih = (id) => setAktif((lama) => (lama === id ? null : id));
  const dipilih = bagian.find((b) => b.id === aktif);

  useEffect(() => {
    setAktif(null);
  }, [url]);

  const viewer = (
    <Suspense fallback={<p className="p-10 text-center">Memuat viewer 3D...</p>}>
      {url.startsWith("procedural:") ? (
        <ProceduralModel kind={url.slice(11)} label={label} bagian={bagian} aktif={aktif} onPilih={pilih} />
      ) : (
        <ModelViewer
          url={import.meta.env.BASE_URL + url.replace(/^\//, "")}
          model={url}
          hotspots={hotspots}
          label={label}
          bagian={bagian}
          aktif={aktif}
          onPilih={pilih}
          arAwal={arAwal}
        />
      )}
    </Suspense>
  );

  if (bagian.length === 0) return viewer;

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
      <div className="min-w-0">{viewer}</div>

      <aside aria-label="Bagian model" className="bg-raised border border-line rounded-2xl p-5">
        <h3 className="text-xl font-medium">Bagian-bagian</h3>
        <p className="mt-1 text-sm text-white/70">
          Pilih nama bagian atau titik bernomor di model.
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {bagian.map((b, i) => (
            <li key={b.id}>
              <button
                type="button"
                aria-pressed={aktif === b.id}
                onClick={() => pilih(b.id)}
                className={`${aktif === b.id ? "bg-green text-ink" : "bg-raised hover:bg-line"} border border-line rounded-full px-3 py-1 text-sm transition-colors`}
              >
                {i + 1}. {b.nama}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-2xl bg-surface p-4 min-h-[120px]" aria-live="polite">
          {dipilih ? (
            <>
              <h4 className="text-lg font-medium">{dipilih.nama}</h4>
              <p className="mt-2 leading-7">{dipilih.isi}</p>
            </>
          ) : (
            <p className="text-white/70">Belum ada bagian yang dipilih.</p>
          )}
        </div>

        {!sorot && (
          <p className="mt-3 text-xs text-white/60">
            Titik menunjukkan perkiraan letak. Titik bergaris putus-putus berarti bagiannya berada di dalam organ.
          </p>
        )}
      </aside>
    </div>
  );
}
