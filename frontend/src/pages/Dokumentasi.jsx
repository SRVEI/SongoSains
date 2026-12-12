import { Link } from "react-router-dom";

const bagian = [
  {
    id: "mulai",
    judul: "Memulai",
    isi: [
      "SongoSains adalah aplikasi web. Buka beranda, pilih jenjang (SMP atau SMA), lalu mapel, kelas, dan materi.",
      "Setiap materi punya tab sesuai kontennya: Simulasi, Video Animasi, dan Model 3D. Tab yang belum tersedia akan menampilkan keterangan.",
    ],
  },
  {
    id: "model3d",
    judul: "Model 3D",
    isi: [
      "Seret dengan mouse atau jari untuk memutar, scroll atau cubit untuk zoom. Tombol Putar otomatis menghidupkan rotasi, Wireframe menampilkan kerangka, dan Atur ulang mengembalikan sudut pandang awal.",
      "Viewer memakai Three.js dan dimuat hanya saat tab 3D dibuka, jadi halaman lain tetap ringan.",
    ],
  },
  {
    id: "simulasi",
    judul: "Simulasi algoritma",
    isi: [
      "Materi Informatika memuat visualisasi sorting: Bubble, Selection, Insertion, Merge, dan Quick Sort. Tekan Mulai untuk menjalankan otomatis, atau Langkah untuk maju satu per satu.",
      "Warna gelap menandai elemen yang dibandingkan, merah elemen yang ditukar, dan hijau elemen yang sudah berada di posisi akhir.",
    ],
  },
  {
    id: "konten",
    judul: "Menambah konten",
    isi: [
      "Video: isi field video pada materi dengan URL embed, mis. https://www.youtube.com/embed/ID.",
      "Model 3D: taruh file .glb di frontend/public/models/ lalu isi model3d dengan path-nya, mis. /models/heart.glb. Dekoder Meshopt didukung, Draco belum.",
      "Simulasi: isi field simulasi dengan nama simulasi yang tersedia, saat ini sorting.",
    ],
  },
  {
    id: "api",
    judul: "API backend",
    isi: [
      "GET /api/katalog mengembalikan semua jenjang beserta mapel, kelas, dan materi. GET /api/katalog/{kode} mengembalikan satu jenjang (smp atau sma).",
      "Jika API tidak aktif, frontend otomatis memakai data lokal di src/data/catalog.js.",
    ],
  },
  {
    id: "kredit",
    judul: "Kredit dan lisensi",
    isi: [
      "Gaya visual berangkat dari template Positivus (Olga, Esteban, Manul Thanura), lisensi CC BY 4.0.",
      "Model contoh (jantung, otak, mata, ginjal, usus) berasal dari proyek anatomy. Pastikan hak pakai sebelum dipakai komersial.",
    ],
  },
];

export default function Dokumentasi() {
  return (
    <section className="container-page py-8">
      <h1 className="greenhead inline-block text-4xl font-medium">Dokumentasi</h1>
      <p className="mt-4 max-w-xl text-lg">Panduan memakai SongoSains dan menambah kontennya.</p>

      <div className="mt-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        <nav aria-label="Daftar isi" className="w-full lg:w-60 lg:sticky lg:top-28 bg-gray rounded-[30px] border border-black p-6">
          <p className="text-sm uppercase tracking-wider text-black/60">Daftar isi</p>
          <ul className="mt-4 space-y-2">
            {bagian.map((b) => (
              <li key={b.id}>
                <Link to={`/dokumentasi#${b.id}`} className="hover:underline underline-offset-4">{b.judul}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex-1 space-y-8 w-full">
          {bagian.map((b) => (
            <article key={b.id} id={b.id} className="scroll-mt-28 bg-white rounded-[30px] border border-black p-6 md:p-8">
              <h2 className="text-2xl font-medium">{b.judul}</h2>
              <div className="mt-4 space-y-3 leading-7">
                {b.isi.map((p) => <p key={p}>{p}</p>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
