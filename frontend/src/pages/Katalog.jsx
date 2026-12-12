import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useCatalog } from "../lib/api.js";
import { useProgress, materiKey } from "../lib/progress.jsx";
import { cocok } from "../lib/search.js";
import usePageTitle from "../lib/usePageTitle.js";
import ProgressBar from "../components/ProgressBar.jsx";
import SearchInput from "../components/SearchInput.jsx";
import NotFound from "./NotFound.jsx";

export default function Katalog() {
  const { jenjang } = useParams();
  const catalog = useCatalog();
  const [query, setQuery] = useState("");
  const { ringkasan, isSelesai } = useProgress();

  const data = catalog?.find((j) => j.jenjang === jenjang);
  usePageTitle(data ? `Katalog ${data.nama}` : null);

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;
  if (!data) return <NotFound />;

  const warna = ["bg-gray", "bg-green", "bg-dark text-gray"];

  const mapelTampil = data.mapel
    .map((m) => {
      const semua = m.kelas.flatMap((k) =>
        k.materi.map((mt) => ({ ...mt, kelasNama: k.nama }))
      );
      const hasil = semua.filter(
        (mt) => cocok(`${mt.judul} ${mt.ringkasan}`, query) || cocok(m.nama, query)
      );
      const kunci = semua.map((mt) => materiKey(data.jenjang, m.slug, mt.slug));
      return { ...m, semua, hasil, progres: ringkasan(kunci) };
    })
    .filter((m) => m.hasil.length > 0);

  const jumlahHasil = mapelTampil.reduce((n, m) => n + m.hasil.length, 0);

  return (
    <section className="container-page py-8">
      <div className="flex flex-wrap items-center gap-6 mb-8">
        <h1 className="greenhead text-4xl font-medium">Katalog {data.nama}</h1>
        <p className="max-w-md">{data.deskripsi}</p>
      </div>

      <SearchInput
        value={query}
        onChange={setQuery}
        label="Cari materi"
        placeholder="Contoh: jantung, atom, tata surya..."
      />

      {mapelTampil.length === 0 ? (
        <div className="mt-10 rounded-[45px] border border-black bg-gray p-10 text-center">
          <p className="text-lg">Tidak ada materi yang cocok dengan “{query}”.</p>
          <button className="btn-secondary mt-6" onClick={() => setQuery("")}>
            Hapus pencarian
          </button>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-8 mt-10">
            {mapelTampil.map((m, i) => (
              <Link
                key={m.slug}
                to={`/katalog/${data.jenjang}/${m.slug}`}
                className={`${warna[i % 3]} rounded-[45px] p-10 border border-black shadow-[0_5px_0_0_#191a23] block`}
              >
                <h2 className="flex flex-col items-start text-2xl font-medium">
                  <span className={i % 3 === 0 ? "greenhead" : "whitehead"}>{m.nama}</span>
                </h2>
                <p className="mt-6">
                  {m.kelas.length} kelas, {m.semua.length} materi
                </p>
                <ProgressBar
                  value={m.progres.persen}
                  label={`${m.progres.selesai}/${m.progres.total} selesai`}
                  className="mt-6"
                />
              </Link>
            ))}
          </div>

          {query.trim() !== "" && (
            <div className="mt-14">
              <h2 className="text-2xl font-medium mb-5">
                Hasil pencarian “{query}” ({jumlahHasil} materi)
              </h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {mapelTampil.flatMap((m) =>
                  m.hasil.map((mt) => {
                    const kunci = materiKey(data.jenjang, m.slug, mt.slug);
                    return (
                      <li key={kunci}>
                        <Link
                          to={`/materi/${data.jenjang}/${m.slug}/${mt.slug}`}
                          className="flex h-full flex-col justify-between rounded-2xl border border-black bg-white p-5 hover:bg-green transition-colors"
                        >
                          <div>
                            <p className="text-sm">
                              {m.nama} · {mt.kelasNama}
                            </p>
                            <h3 className="text-xl font-medium mt-1">{mt.judul}</h3>
                            <p className="mt-2 text-sm">{mt.ringkasan}</p>
                          </div>
                          {isSelesai(kunci) && (
                            <p className="mt-3 text-sm font-medium">✓ Sudah selesai</p>
                          )}
                        </Link>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
