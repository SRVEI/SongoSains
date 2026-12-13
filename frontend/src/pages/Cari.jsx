import { Link, useSearchParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import { semuaMateri } from "../lib/stats.js";

function normal(s) {
  return (s || "").toLowerCase();
}

export default function Cari() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const catalog = useCatalog();

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;

  const kata = normal(q).split(/\s+/).filter(Boolean);
  const hasil = kata.length
    ? semuaMateri(catalog).filter((m) => {
        const teks = normal([m.judul, m.ringkasan, m.mapelNama, m.kelas, m.jenjangNama].join(" "));
        return kata.every((k) => teks.includes(k));
      })
    : [];

  return (
    <section className="container-page py-8">
      <h1 className="greenhead inline-block text-4xl font-medium">Cari Materi</h1>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl">
        <input
          type="search"
          value={q}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          placeholder="Contoh: jantung, atom, sorting"
          aria-label="Kata kunci"
          className="flex-1 rounded-2xl border border-line px-5 py-4 text-lg bg-raised"
          autoFocus
        />
      </div>

      <p className="mt-6" aria-live="polite">
        {kata.length ? `${hasil.length} materi ditemukan` : "Ketik kata kunci untuk mulai mencari."}
      </p>

      <ul className="mt-6 grid md:grid-cols-2 gap-4">
        {hasil.map((m) => (
          <li key={`${m.jenjang}-${m.mapel}-${m.slug}`}>
            <Link
              to={`/materi/${m.jenjang}/${m.mapel}/${m.slug}`}
              className="block h-full bg-raised rounded-2xl p-5 border border-line hover:bg-green hover:text-ink transition-colors"
            >
              <p className="text-sm">{m.jenjangNama} / {m.mapelNama} / {m.kelas}</p>
              <h2 className="mt-1 text-xl font-medium">{m.judul}</h2>
              <p className="mt-2 text-sm">{m.ringkasan}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
