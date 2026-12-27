# SongoSains Project

Platform belajar sains terbuka untuk siswa SMP dan SMA. Materi disusun per jenjang, mata pelajaran, kelas, lalu materi — dilengkapi simulasi interaktif, video, model 3D, dan tryout OSN yang bisa dibuka langsung di browser tanpa instalasi tambahan.

- **Situs:** https://srvei.github.io/SongoSains/
- **Lisensi:** lihat [LICENSE](LICENSE)

Proyek ini terbuka untuk kontribusi: perbaikan materi, soal, ilustrasi, aksesibilitas, kode, maupun terjemahan.

## Fitur

- **Katalog bertingkat**: jenjang (SMP/SMA) > mapel > kelas > materi, lengkap dengan pencarian.
- **Katalog OSN**: OSN SMP (Matematika, IPA, IPS) dan OSN SMA (9 bidang), berisi silabus, konsep inti dengan penjelasan dan contoh soal, rumus, animasi, rekomendasi video, visual AR/3D, serta tryout dan mini games.
- **Bank soal arsip**: soal OSN-K, OSN-P, dan OSN untuk semua bidang lomba, dapat diakses setelah masuk/daftar akun.
- **Model 3D interaktif** (Three.js): putar, zoom, wireframe, dan penjelasan per bagian model. Tersedia juga model buatan kode (Tata Surya, atom) dan dukungan AR permukaan (WebXR).
- **Simulasi algoritma**: Bubble, Selection, Insertion, Merge, dan Quick Sort langkah demi langkah.
- **Progres belajar**: tandai materi selesai; skor kuis, tryout, dan mini games tersimpan di browser dan disinkronkan saat masuk akun.
- **Akun pengguna**: pendaftaran publik, pengajuan peran Siswa/Guru, serta halaman profil.
- **Responsif** dan tetap dapat dipakai tanpa backend menggunakan data lokal.

## Menjalankan secara lokal

Butuh Node.js 18 atau lebih baru.

```bash
./scripts/jalankan.sh
```

Skrip memasang dependensi bila belum ada, lalu menjalankan situs di http://127.0.0.1:5173. Tekan Ctrl+C untuk berhenti.

| Perintah | Fungsi |
| :-- | :-- |
| `./scripts/jalankan.sh` | Frontend saja, memakai data lokal |
| `./scripts/jalankan.sh --backend` | Frontend dan backend Laravel (butuh database aktif) |
| `./scripts/jalankan.sh --build` | Build produksi lalu preview di port 4173 |
| `./scripts/jalankan.sh --help` | Menampilkan bantuan |

Atau lewat npm dari folder root:

| Perintah | Fungsi |
| :-- | :-- |
| `npm start` | Memasang dependensi frontend lalu menjalankan server dev |
| `npm run build` | Build produksi ke `frontend/dist` |
| `npm run preview` | Preview hasil build di port 4173 |
| `npm test` | Menjalankan tes frontend (`node --test`) |

Cara manual:

```bash
cd frontend
npm install
npm run dev
```

## Halaman

| Rute | Isi |
| :-- | :-- |
| `/` | Beranda: pencarian, daftar jenjang, fitur, statistik |
| `/katalog/:jenjang` | Daftar mapel satu jenjang |
| `/katalog/:jenjang/:mapel` | Daftar kelas dan materi, dengan penanda progres |
| `/materi/:jenjang/:mapel/:slug` | Simulasi, video, dan model 3D satu materi |
| `/cari` | Pencarian materi |
| `/osn` | Katalog OSN SMP dan SMA |
| `/soal` | Bank soal arsip OSN-K, OSN-P, dan OSN |
| `/masuk`, `/daftar` | Masuk dan pendaftaran akun |
| `/minta-peran` | Pengajuan peran Siswa/Guru beserta data sekolah |
| `/profil` | Profil pengguna dan panel admin |
| `/tentang` | Tentang Kami |

## Teknologi

| Bagian | Teknologi |
| :-- | :-- |
| Frontend | React 18, Vite, React Router, Tailwind CSS |
| 3D | Three.js (GLTFLoader, OrbitControls, dekoder Meshopt) |
| Backend | Laravel (REST API) |
| Database | MySQL / MariaDB / SQLite |

## Struktur

```text
songosains/
  scripts/
    jalankan.sh            Menjalankan semuanya dengan satu perintah
    setup-backend.sh       Membuat proyek Laravel di backend/ lalu memasang overlay
  backend-overlay/         File Laravel: migrasi, model, controller, route, seeder
  frontend/                Aplikasi React (Vite)
    public/models/         File model 3D (.glb)
    src/components/        Komponen antarmuka dan viewer 3D
    src/pages/             Halaman aplikasi
    src/data/              Data katalog, OSN, dan materi
    src/lib/               Utilitas API, sorting, statistik, progres
```

## Menambah konten

Materi katalog ada di `frontend/src/data/catalog.js`. Setiap materi memiliki field:

| Field | Isi |
| :-- | :-- |
| `slug`, `judul`, `ringkasan` | Identitas materi |
| `video` | URL embed, mis. `https://www.youtube.com/embed/ID` |
| `model3d` | Path file `.glb` (mis. `/models/heart.glb`) atau `procedural:tata-surya` / `procedural:atom` |
| `simulasi` | Saat ini hanya `sorting` (opsional) |

Catatan:

- **Model `.glb`**: taruh file di `frontend/public/models/`. Dekoder Meshopt aktif; kompresi Draco belum didukung.
- **Penjelasan per bagian**: tambahkan blok di `src/data/bagian.js` dengan nilai `model3d` sebagai kuncinya.
- **Model buatan kode baru**: tambahkan pembangun modelnya di `ProceduralModel.jsx`.
- **Konten OSN**: sumber kebenaran ada di `frontend/src/data/osn-*.js`, dengan detail konsep di `frontend/src/data/osn-detail/`.
- **Video, narasi, hotspot**: lihat contoh di `src/data/catalog-narasi.js` dan `osn-narasi.js`.
- **AR permukaan**: tombol **Coba AR** memakai WebXR `immersive-ar` dengan hit-test; butuh browser/perangkat yang mendukung dan HTTPS (localhost diperbolehkan saat pengembangan).

Setelah mengubah konten OSN dan ingin menyelaraskannya dengan backend:

```bash
cd frontend && node scripts/export-osn.mjs
cd ../backend && php artisan db:seed --class=OsnSeeder --force
```

## Backend (opsional)

Butuh PHP 8.2+, Composer, Node.js, dan MySQL/MariaDB atau SQLite.

```bash
# Linux/macOS (MySQL/MariaDB)
DB_USER=root DB_PASS=isi_password ./scripts/setup-backend.sh

# Windows PowerShell, SQLite
.\scripts\setup-backend.ps1 -DbConnection sqlite

# Windows PowerShell, MySQL/MariaDB
.\scripts\setup-backend.ps1 -DbUser root -DbPass isi_password
```

Lalu jalankan:

```bash
cd backend && php artisan serve
```

Variabel `DB_NAME`, `DB_USER`, dan `DB_PASS` dapat diubah lewat environment. Frontend tetap berjalan dengan data lokal bila backend tidak aktif.

### Endpoint API

| Method | Endpoint | Keterangan |
| :-- | :-- | :-- |
| GET | `/api/katalog` | Semua jenjang beserta mapel, kelas, dan materi |
| GET | `/api/katalog/{smp\|sma}` | Satu jenjang |
| GET | `/api/osn`, `/api/osn/{smp\|sma}` | Silabus OSN |
| POST | `/api/register`, `/api/login`, `/api/logout` | Autentikasi akun |
| GET | `/api/me` | Profil pemilik token |
| POST | `/api/role-requests` | Pengajuan peran Siswa/Guru |
| GET/PATCH | `/api/role-requests` | Pengelolaan permintaan peran (admin) |
| GET/PUT | `/api/progres` | Membaca dan menyimpan progres milik pengguna |

## Deploy

Frontend dideploy otomatis ke GitHub Pages melalui GitHub Actions setiap ada perubahan di `frontend/` pada branch `main`.

Karena GitHub Pages hanya hosting statis, fitur akun memerlukan backend Laravel di server PHP + MySQL. Isi URL backend lewat `VITE_API_BASE_URL`:

```bash
cd frontend
echo "VITE_API_BASE_URL=https://alamat-backend.example.com" > .env.local
npm run dev
```

Saat deploy lewat GitHub Actions, tambahkan repository variable `VITE_API_BASE_URL` di **Settings → Secrets and variables → Actions → Variables**. Bila kosong, frontend memakai path relatif `/api`.

Langkah deploy backend:

1. Siapkan database MySQL/MariaDB dan pengguna dengan hak akses ke database tersebut.
2. Salin backend ke server atau jalankan skrip setup, lalu `composer install --no-dev --optimize-autoloader`.
3. Salin `.env.example` menjadi `.env`, isi `APP_URL`, kredensial `DB_*`, `ADMIN_ACCOUNT_EMAILS`, `ADMIN_ACCOUNT_PASSWORD`, serta pastikan `APP_ENV=production` dan `APP_DEBUG=false`.
4. Jalankan `php artisan key:generate --force`, `php artisan migrate --force`, lalu `php artisan db:seed --force` (data awal dan akun admin bila `ADMIN_ACCOUNT_*` diisi).
5. Arahkan document root web server ke `backend/public` dan pastikan `storage/` serta `bootstrap/cache/` dapat ditulis.
6. Uji `https://backend.example.com/up`, lalu isi `VITE_API_BASE_URL` dan jalankan ulang workflow deploy frontend.

Tanpa backend aktif, fitur akun memakai mode lokal perangkat (data tersimpan di `localStorage`) sehingga situs tetap dapat dicoba. Mode ini tidak membagikan akun antarperangkat; untuk penggunaan nyata, gunakan backend.

## Kontribusi

Kontribusi terbuka untuk siapa saja:

1. Buka *issue* untuk melaporkan bug, usulan materi, atau ide fitur.
2. Buat *fork* dan *branch* baru untuk perubahan Anda.
3. Pastikan `npm test` dan `npm run build` di folder `frontend/` berhasil. Untuk perubahan backend, jalankan juga `php artisan test` di folder `backend/`. CI menjalankan semuanya pada setiap pull request.
4. Kirim *pull request* dengan penjelasan singkat perubahan.

## Kredit dan lisensi

- Lisensi proyek: lihat [LICENSE](LICENSE).
- Pola viewer 3D dan model contoh berasal dari proyek `anatomy`.
- Panduan pengalaman AR dan referensi gaya video kartun 3D dikembangkan dari riset terpisah dan disimpan di luar repositori publik.
