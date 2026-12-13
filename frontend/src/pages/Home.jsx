import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { hitungStatistik } from "../lib/stats.js";
import hero from "../assets/hero.svg";
import { useCatalog } from "../lib/api.js";

const fitur = [
  { judul: "Video Animasi", isi: "Konsep sains dijelaskan lewat animasi singkat yang mudah diikuti." },
  { judul: "Model 3D Interaktif", isi: "Putar, zoom, dan amati model 3D langsung di browser." },
  { judul: "Simulasi Interaktif", isi: "Jalankan algoritma langkah demi langkah dan lihat prosesnya bergerak." },
  { judul: "Terstruktur", isi: "Mapel, kelas, lalu materi, tersusun rapi per jenjang SMP dan SMA." },
  { judul: "Cari Cepat", isi: "Temukan materi dari kata kunci, tanpa perlu menelusuri katalog satu per satu." },
];

export default function Home() {
  const catalog = useCatalog();
  const navigate = useNavigate();
  const [kata, setKata] = useState("");
  const stat = hitungStatistik(catalog);
  const cari = (e) => {
    e.preventDefault();
    navigate(kata.trim() ? `/cari?q=${encodeURIComponent(kata.trim())}` : "/cari");
  };
  const styles = ["bg-cyan text-ink", "bg-green text-ink"];

  return (
    <>
      <section className="container-page flex flex-col-reverse md:flex-row items-center gap-8 py-8">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-medium leading-tight">
            Belajar sains lewat animasi dan model 3D
          </h1>
          <p className="mt-6 mb-8 text-lg leading-7">
            SongoSains Project menyajikan materi SMP dan SMA dalam bentuk video animasi dan
            model 3D interaktif, tersusun per mapel, kelas, dan materi.
          </p>
          <form onSubmit={cari} className="mb-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0">
          <input
            type="search"
            value={kata}
            onChange={(e) => setKata(e.target.value)}
            placeholder="Cari materi, mis. jantung"
            aria-label="Cari materi"
            className="flex-1 rounded-2xl border border-line px-5 py-3 text-lg bg-raised"
          />
          <button type="submit" className="btn-primary">Cari</button>
        </form>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link to="/katalog/smp" className="btn-primary">Katalog SMP</Link>
            <Link to="/katalog/sma" className="btn-secondary">Katalog SMA</Link>
          </div>
        </div>
        <div className="md:w-1/2">
          <img src={hero} alt="Ilustrasi" className="w-full" />
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10">
          <h2 className="greenhead self-start text-3xl font-medium">Jenjang</h2>
          <p className="max-w-md">Pilih jenjang pendidikan untuk melihat katalog materi.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {(catalog || []).map((j, i) => (
            <Link
              key={j.jenjang}
              to={`/katalog/${j.jenjang}`}
              className={`${styles[i % 2]} rounded-[45px] p-10 border border-line shadow-[0_5px_0_0_#38e8ff] block`}
            >
              <h3 className="flex flex-col items-start text-3xl font-medium">
                <span className="whitehead">{j.nama}</span>
              </h3>
              <p className="mt-6 text-lg">{j.deskripsi}</p>
              <p className="mt-6 underline">Lihat katalog</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="fitur" className="container-page mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10">
          <h2 className="greenhead self-start text-3xl font-medium">Fitur</h2>
          <p className="max-w-md">Yang kamu dapat di setiap materi.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {fitur.map((f) => (
            <div key={f.judul} className="bg-raised text-white rounded-[45px] p-8">
              <h3 className="text-2xl font-medium text-green">{f.judul}</h3>
              <p className="mt-4">{f.isi}</p>
            </div>
          ))}
        </div>
      </section>
    <section className="container-page mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-surface border border-line rounded-[45px] p-8 md:p-10 shadow-[0_5px_0_0_#38e8ff]">
          {[[stat.mapel, "Mata pelajaran"], [stat.materi, "Materi"], [stat.model3d, "Model 3D"], [stat.simulasi, "Simulasi"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <p className="text-4xl md:text-5xl font-medium">{n}</p>
              <p className="mt-2">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
