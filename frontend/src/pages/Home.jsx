import { Link } from "react-router-dom";
import hero from "../assets/hero.svg";
import { useCatalog } from "../lib/api.js";
import usePageTitle from "../lib/usePageTitle.js";

const fitur = [
  { judul: "Video Animasi", isi: "Konsep sains dijelaskan lewat animasi singkat yang mudah diikuti." },
  { judul: "Model 3D Interaktif", isi: "Putar, zoom, dan amati model 3D langsung di browser." },
  { judul: "Kuis Singkat", isi: "Uji pemahaman dengan soal pilihan ganda di akhir setiap materi." },
];

export default function Home() {
  const catalog = useCatalog();
  usePageTitle("Beranda");
  const styles = ["bg-gray", "bg-green"];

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
          <div className="flex gap-4 justify-center md:justify-start">
            <Link to="/katalog/smp" className="btn-primary">Katalog SMP</Link>
            <Link to="/katalog/sma" className="btn-secondary">Katalog SMA</Link>
          </div>
        </div>
        <div className="md:w-1/2">
          <img src={hero} alt="Ilustrasi" className="w-full" />
        </div>
      </section>

      {catalog && (
        <section className="container-page mt-12">
          <div className="rounded-[45px] border border-black bg-green p-8 md:p-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-medium">Mulai belajar hari ini</h2>
              <p className="mt-2">
                Pilih jenjang dan mapel, lalu pelajari lewat video animasi dan model 3D.
              </p>
            </div>
            <Link to="/katalog/smp" className="btn-primary">Jelajahi katalog</Link>
          </div>
        </section>
      )}

      <section className="container-page mt-16">
        <div className="flex items-center gap-6 mb-10">
          <h2 className="greenhead text-3xl font-medium">Jenjang</h2>
          <p className="max-w-md">Pilih jenjang pendidikan untuk melihat katalog materi.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {!catalog && <p className="py-4">Memuat jenjang...</p>}
          {(catalog || []).map((j, i) => {
            return (
              <Link
                key={j.jenjang}
                to={`/katalog/${j.jenjang}`}
                className={`${styles[i % 2]} rounded-[45px] p-10 border border-black shadow-[0_5px_0_0_#191a23] block`}
              >
                <h3 className="flex flex-col items-start text-3xl font-medium">
                  <span className="whitehead">{j.nama}</span>
                </h3>
                <p className="mt-6 text-lg">{j.deskripsi}</p>
                <p className="mt-6 font-medium">{j.mapel.length} mapel tersedia</p>
                <p className="mt-2 underline">Lihat katalog</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[45px] border border-black bg-green p-8 shadow-[0_5px_0_0_#191a23] md:p-10">
          <div>
            <h2 className="text-2xl font-medium">Persiapan Olimpiade Sains Nasional</h2>
            <p className="mt-3 max-w-2xl">
              Lihat seluruh bidang OSN untuk jenjang SMP dan SMA, dari Matematika, IPA, dan IPS
              hingga Fisika, Kimia, Biologi, Informatika, Astronomi, Kebumian, Geografi, dan
              Ekonomi. Setiap bidang punya katalog bab lengkap dengan materi, rumus, AR/3D, video
              animasi, tryout, dan mini games.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/osn/smp" className="btn-primary">OSN SMP</Link>
            <Link to="/osn/sma" className="btn-secondary">OSN SMA</Link>
          </div>
        </div>
      </section>

      <section id="fitur" className="container-page mt-20">
        <div className="flex items-center gap-6 mb-10">
          <h2 className="greenhead text-3xl font-medium">Fitur</h2>
          <p className="max-w-md">Yang kamu dapat di setiap materi.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {fitur.map((f) => (
            <div key={f.judul} className="bg-dark text-gray rounded-[45px] p-8">
              <h3 className="text-2xl font-medium text-green">{f.judul}</h3>
              <p className="mt-4">{f.isi}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
