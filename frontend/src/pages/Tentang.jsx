import { Link } from "react-router-dom";
import { useCatalog } from "../lib/api.js";
import { hitungStatistik } from "../lib/stats.js";

const nilai = [
  { judul: "Visual dulu", isi: "Konsep abstrak lebih mudah dipahami saat bisa dilihat bergerak, diputar, dan dicoba sendiri." },
  { judul: "Gratis dan terbuka", isi: "Semua materi bisa diakses tanpa akun. Kode proyek terbuka untuk dipelajari dan dikembangkan." },
  { judul: "Sesuai kurikulum", isi: "Materi disusun per jenjang, mapel, dan kelas agar mudah dicocokkan dengan pelajaran di sekolah." },
  { judul: "Ringan di perangkat", isi: "Berjalan di browser tanpa instalasi, termasuk di ponsel dengan layar kecil." },
];

const langkah = [
  { no: "01", judul: "Pilih jenjang", isi: "Mulai dari SMP atau SMA sesuai kelasmu." },
  { no: "02", judul: "Pilih mapel dan materi", isi: "Telusuri katalog atau pakai pencarian untuk langsung ke topik." },
  { no: "03", judul: "Lihat, putar, coba", isi: "Tonton video, putar model 3D, atau jalankan simulasi, lalu uji dengan kuis." },
];

export default function Tentang() {
  const catalog = useCatalog();
  const s = hitungStatistik(catalog);

  return (
    <>
      <section className="container-page py-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <h1 className="greenhead inline-block self-start text-4xl md:text-5xl font-medium">Tentang Kami</h1>
          <p className="max-w-xl text-lg leading-7">
            SongoSains Project adalah platform belajar sains untuk siswa SMP dan SMA. Kami percaya sains
            lebih mudah dipahami saat bisa dilihat, diputar, dan dicoba sendiri, bukan hanya dibaca.
          </p>
        </div>
      </section>

      <section className="container-page mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-raised text-white rounded-[45px] p-8 md:p-12">
          {[
            [s.mapel, "Mata pelajaran"],
            [s.materi, "Materi"],
            [s.model3d, "Model 3D"],
            [s.simulasi, "Simulasi interaktif"],
          ].map(([angka, label]) => (
            <div key={label} className="text-center md:text-left">
              <p className="text-4xl md:text-5xl font-medium text-green">{angka}</p>
              <p className="mt-2 text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10">
          <h2 className="greenhead self-start text-3xl font-medium">Prinsip kami</h2>
          <p className="max-w-md">Hal yang kami pegang saat membuat setiap materi.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {nilai.map((n, i) => (
            <div
              key={n.judul}
              className={`${i % 3 === 1 ? "bg-green text-ink" : i % 3 === 2 ? "bg-raised text-white" : "bg-surface"} rounded-[45px] p-8 md:p-10 border border-line shadow-[0_5px_0_0_#38e8ff]`}
            >
              <h3 className="text-2xl font-medium">{n.judul}</h3>
              <p className="mt-4 text-lg leading-7">{n.isi}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10">
          <h2 className="greenhead self-start text-3xl font-medium">Cara belajar</h2>
          <p className="max-w-md">Tiga langkah untuk mulai.</p>
        </div>
        <ol className="grid md:grid-cols-3 gap-8">
          {langkah.map((l) => (
            <li key={l.no} className="bg-raised rounded-[45px] p-8 border border-line">
              <span className="text-5xl font-medium">{l.no}</span>
              <h3 className="mt-4 text-2xl font-medium">{l.judul}</h3>
              <p className="mt-3 leading-7">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-20">
        <div className="bg-surface rounded-[45px] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl font-medium">Siap mulai belajar?</h2>
            <p className="mt-3 text-lg">Pilih jenjangmu dan buka materi pertama.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/katalog/smp" className="btn-primary">Katalog SMP</Link>
            <Link to="/katalog/sma" className="btn-secondary">Katalog SMA</Link>
          </div>
        </div>
      </section>
    </>
  );
}
