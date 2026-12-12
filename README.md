# SongoSains Project

Platform belajar sains untuk siswa SMP dan SMA. Materi dibagi per jenjang, mata pelajaran, kelas, lalu materi. Setiap materi bisa dilengkapi simulasi interaktif, video animasi, dan model 3D yang dibuka langsung di browser.

## Fitur

- Katalog bertingkat: jenjang (SMP/SMA) > mapel > kelas > materi
- Simulasi interaktif: visualisasi algoritma sorting (Bubble, Selection, Insertion, Merge, Quick) dengan mode langkah demi langkah
- Model 3D interaktif (Three.js): putar, zoom, wireframe, atur ulang tampilan
- Model 3D buatan kode: Tata Surya dan model atom, tanpa file tambahan
- Pencarian materi (`/cari`) dan kotak cari di beranda
- Penanda progres belajar per materi, tersimpan di browser
- Halaman Tentang Kami dan Dokumentasi
- Frontend bisa jalan tanpa backend memakai data contoh
- Desain responsif, termasuk navigasi untuk layar kecil

## Teknologi

| Bagian | Teknologi |
| :-- | :-- |
| Frontend | React 18, Vite, React Router, Tailwind CSS |
| 3D | Three.js (GLTFLoader, OrbitControls, dekoder Meshopt) |
| Backend | Laravel (REST API) |
| Database | MySQL / MariaDB |

## Struktur

```text
songosains/
  frontend/              Aplikasi React (Vite)
    public/models/       File model 3D (.glb)
    src/components/      Navbar, Footer, Logo, ModelViewer, ProceduralModel, SortVisualizer
    src/pages/           Home, Katalog, MapelDetail, MateriDetail, Cari, Tentang, Dokumentasi
    src/data/catalog.js  Data contoh (dipakai bila API tidak aktif)
    src/lib/             api (katalog), sorting (algoritma), stats, progress
  backend-overlay/       File Laravel: migrasi, model, controller, route, seeder
  setup-backend.sh       Membuat proyek Laravel di backend/ lalu memasang overlay
```

## Jalan cepat (satu perintah)

```bash
./jalankan.sh              # frontend saja, memakai data contoh
./jalankan.sh --backend    # frontend + backend Laravel (butuh MariaDB/MySQL aktif)
./jalankan.sh --build      # build produksi lalu preview
```

Skrip memasang dependensi bila belum ada, lalu menjalankan semuanya. Tekan Ctrl+C untuk menghentikan, dan backend ikut berhenti. Opsi `--backend` butuh `setup-backend.sh` sudah pernah dijalankan; jika database tidak bisa diakses, backend dilewati dan frontend tetap jalan.

## Menjalankan frontend

Butuh Node.js 18 atau lebih baru.

```bash
cd frontend
npm install
npm run dev
```

Buka http://localhost:5173. Untuk build produksi: `npm run build`, lalu `npm run preview`.

Tanpa backend, frontend memakai data di `src/data/catalog.js`. Jika `/api/katalog` aktif dan mengembalikan data valid, data diambil dari sana (Vite mem-proxy `/api` ke http://localhost:8000).

## Menjalankan backend (opsional)

Butuh PHP 8.2+, Composer, dan MySQL/MariaDB yang berjalan. Di Fedora:

```bash
sudo dnf install php php-mbstring php-xml php-mysqlnd composer
sudo systemctl start mariadb
```

Lalu:

```bash
DB_USER=root DB_PASS=isi_password ./setup-backend.sh
cd backend
php artisan serve
```

Skrip ini membuat proyek Laravel di `backend/`, memasang file dari `backend-overlay/`, mengatur `.env` untuk MySQL, membuat database `songosains`, menjalankan migrasi, dan mengisi data contoh. Variabel `DB_NAME`, `DB_USER`, dan `DB_PASS` bisa diubah lewat environment.

Catatan: backend ini belum diuji di lingkungan nyata, jadi kemungkinan perlu penyesuaian kecil saat pertama dijalankan. Field `simulasi` pada materi belum ada di skema database; saat ini hanya tersedia lewat data lokal.

## API

| Method | Endpoint | Keterangan |
| :-- | :-- | :-- |
| GET | `/api/katalog` | Semua jenjang beserta mapel, kelas, dan materi |
| GET | `/api/katalog/{kode}` | Satu jenjang (`smp` atau `sma`) |

Bentuk datanya sama dengan `src/data/catalog.js`. Setiap materi punya `slug`, `judul`, `ringkasan`, `video`, dan `model3d`, serta `simulasi` (opsional).

## Menambah konten

- **Video**: isi `video` (atau `video_url` di database) dengan URL embed, mis. `https://www.youtube.com/embed/ID`.
- **Model 3D (.glb)**: taruh file di `frontend/public/models/`, lalu isi `model3d` dengan path-nya, mis. `/models/heart.glb`. Dekoder Meshopt aktif; model berkompresi Draco belum didukung.
- **Model 3D buatan kode**: isi `model3d` dengan `procedural:tata-surya` atau `procedural:atom`. Model baru ditambahkan di `ProceduralModel.jsx`.
- **Simulasi**: isi `simulasi` dengan `sorting`.
- **Materi baru**: tambahkan ke `catalog.js`, atau ke database lewat seeder/migrasi.

## Kredit dan lisensi

- Gaya visual berangkat dari template [Positivus](https://github.com/manulthanura/Positivus) (Olga, Esteban, Manul Thanura), lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), yang mewajibkan atribusi.
- Pola viewer 3D dan model contoh (jantung, otak, mata, ginjal, usus) berasal dari proyek `anatomy`. Pastikan hak pakai model sebelum dipublikasikan atau dipakai komersial.
- Lisensi repo ini ada di file `LICENSE`.
