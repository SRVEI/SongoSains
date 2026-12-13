import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import NotFound from "./NotFound.jsx";

export default function Katalog() {
  const { jenjang } = useParams();
  const catalog = useCatalog();

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;

  const data = catalog.find((j) => j.jenjang === jenjang);
  if (!data) return <NotFound />;

  const warna = ["bg-surface", "bg-green text-ink", "bg-raised text-white"];

  return (
    <section className="container-page py-8">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10">
        <h1 className="greenhead self-start text-4xl font-medium">Katalog {data.nama}</h1>
        <p className="max-w-md">{data.deskripsi}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {data.mapel.map((m, i) => {
          const jumlah = m.kelas.reduce((n, k) => n + k.materi.length, 0);
          return (
            <Link
              key={m.slug}
              to={`/katalog/${data.jenjang}/${m.slug}`}
              className={`${warna[i % 3]} rounded-[45px] p-10 border border-line shadow-[0_5px_0_0_#38e8ff] block`}
            >
              <h2 className="flex flex-col items-start text-2xl font-medium">
                <span className={i % 3 === 0 ? "greenhead" : "whitehead"}>{m.nama}</span>
              </h2>
              <p className="mt-6">{m.kelas.length} kelas, {jumlah} materi</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
