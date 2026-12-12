import { Link, useParams } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import usePageTitle from "../lib/usePageTitle.js";
import NotFound from "./NotFound.jsx";

export default function Katalog() {
  const { jenjang } = useParams();
  const catalog = useCatalog();
  const data = catalog?.find((j) => j.jenjang === jenjang);

  usePageTitle(data ? `Katalog ${data.nama}` : null);

  if (!catalog) return <p className="container-page py-10">Memuat...</p>;
  if (!data) return <NotFound />;

  const warna = ["bg-gray", "bg-green", "bg-dark text-gray"];

  return (
    <section className="container-page py-8">
      <div className="flex items-center gap-6 mb-10">
        <h1 className="greenhead text-4xl font-medium">Katalog {data.nama}</h1>
        <p className="max-w-md">{data.deskripsi}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {data.mapel.map((m, i) => {
          const jumlah = m.kelas.reduce((n, k) => n + k.materi.length, 0);
          return (
            <Link
              key={m.slug}
              to={`/katalog/${data.jenjang}/${m.slug}`}
              className={`${warna[i % 3]} rounded-[45px] p-10 border border-black shadow-[0_5px_0_0_#191a23] block`}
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
