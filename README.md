# SongoSains Project

Platform belajar sains untuk siswa SMP dan SMA. Materi dibagi per jenjang, mata pelajaran, kelas, lalu materi, dan setiap materi bisa dilengkapi video animasi serta model 3D interaktif yang dibuka langsung di browser.

## Fitur

- Katalog bertingkat: jenjang (SMP/SMA) > mapel > kelas > materi
- Video animasi per materi (embed, mis. YouTube)
- Model 3D interaktif (Three.js): putar, zoom, wireframe, atur ulang tampilan
- Frontend bisa jalan tanpa backend memakai data contoh
- Desain responsif berbasis template Positivus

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
  frontend/            Aplikasi React (Vite)
    public/models/     File model 3D (.glb)
    src/components/    Navbar, Footer, Logo, ModelViewer
    src/pages/         Home, Katalog, MapelDetail, MateriDetail
    src/data/catalog.js  Data contoh (dipakai bila API tidak aktif)
    src/lib/api.js     Mengambil data dari /api/katalog, fallback ke data lokal
  backend-overlay/     File Laravel: migrasi, model, controller, route, seeder
  setup-backend.sh     Membuat proyek Laravel di backend/ lalu memasang overlay
```

## Menjalankan frontend

Butuh Node.js 18 atau lebih baru.

```bash
cd frontend
npm install
npm run dev
```

Buka http://localhost:5173. Untuk build produksi: `npm run build`, lalu `npm run preview`.

Tanpa backend, frontend memakai data di `src/data/catalog.js`. Jika `/api/katalog` aktif, data diambil dari sana (Vite mem-proxy `/api` ke http://localhost:8000).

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

Catatan: backend ini belum diuji di lingkungan nyata, jadi kemungkinan perlu penyesuaian kecil saat pertama dijalankan.

## API

| Method | Endpoint | Keterangan |
| :-- | :-- | :-- |
| GET | `/api/katalog` | Semua jenjang beserta mapel, kelas, dan materi |
| GET | `/api/katalog/{kode}` | Satu jenjang (`smp` atau `sma`) |

Bentuk datanya sama dengan `src/data/catalog.js`. Setiap materi punya `slug`, `judul`, `ringkasan`, `video`, dan `model3d`.

## Menambah konten

- **Video**: isi `video` (atau `video_url` di database) dengan URL embed, mis. `https://www.youtube.com/embed/ID`.
- **Model 3D**: taruh file `.glb` di `frontend/public/models/`, lalu isi `model3d` (atau `model_url`) dengan path-nya, mis. `/models/heart.glb`. Dekoder Meshopt aktif; model berkompresi Draco belum didukung.
- **Materi baru**: tambahkan ke `catalog.js`, atau ke database lewat seeder/migrasi.

## Kredit dan lisensi

- Desain dasar: template [Positivus](https://github.com/manulthanura/Positivus) oleh Manul Thanura, UI/UX oleh Olga, lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Pola viewer 3D dan model contoh (jantung, otak, mata, ginjal, usus) berasal dari proyek `anatomy`. Pastikan hak pakai model sebelum dipublikasikan atau dipakai komersial.
- Lisensi repo ini ada di file `LICENSE`.
