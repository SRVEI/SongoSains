# SongoSains Project

Platform belajar sains untuk siswa SMP dan SMA. Materi disusun per jenjang, mata pelajaran, kelas, lalu materi. Setiap materi bisa dilengkapi simulasi interaktif, video animasi, dan model 3D yang dibuka langsung di browser, tanpa instalasi tambahan.

Web: https://srvei.github.io/SongoSains/ (otomatis di-deploy GitHub Actions setiap ada perubahan di `frontend/` pada branch `main`). Karena GitHub Pages bersifat statis, fitur akun memerlukan backend Laravel terpisah; lihat [Alamat API frontend](#alamat-api-frontend).

Web belajar sains SMP/SMA dengan video animasi, model 3D interaktif, kuis, dan progres belajar. Struktur: jenjang (SMP/SMA) > mapel > kelas > materi.

- `frontend/` — React (Vite) + Tailwind, desain diporting dari template Positivus (anatomy/Positivus). Viewer 3D memakai Three.js seperti proyek anatomy.
- `backend-overlay/` — file Laravel (migrasi, model, controller, route, seeder, test) untuk MySQL/SQLite. Termasuk API silabus OSN, akun aktif/nonaktif, dan sinkronisasi skor per akun.
- `setup-backend.ps1` / `setup-backend.sh` — membuat proyek Laravel di `backend/` lalu memasang overlay.

Fitur yang sudah ada:

- Katalog berjenjang dengan pencarian materi.
- Katalog OSN SMP (Matematika, IPA, IPS) dan OSN SMA (9 bidang). Setiap bidang berisi bab silabus lengkap, konsep inti yang bisa dibuka menjadi penjelasan rinci beserta ilustrasi gambar, contoh soal dengan ilustrasi, dan pembahasan, rumus, animasi konsep, rekomendasi video animasi, visual AR/3D, tryout dengan pembahasan mengikuti model soal lomba yang sudah dilaksanakan — soal berstimulus/data bersama yang wajib dipakai, bertipe pilihan ganda, pilihan jamak, kelompok pernyataan Benar/Salah, isian singkat, serta uraian/pemrograman bertingkat a./b./c. sesuai format resmi tiap bidang (`src/data/osn-format-resmi.js`, dari tabel Panduan OSN Puspresnas). Soal latihan model lomba per bab ada di `src/data/osn-tryout-model-lomba.js` dan soal tambahan HOTS bercerita di `src/data/osn-tryout-tambahan.js`; tidak ada lagi cerita pembuka generik yang ditempelkan ke semua soal. Selain itu ada tiga mini games (Kuis Kilat, Cocokkan Konsep, Kartu Konsep). Konten tersaji dari data lokal di `src/data/osn-*.js` dan juga dari API `/api/osn`. Ilustrasi dipilih otomatis dari istilah konsep oleh `src/lib/osnGambar.js` dan digambar sebagai SVG di `src/components/GambarKonsep.jsx`.
- Halaman profil `/profil` untuk semua pengguna: tamu diarahkan masuk, akun pending mendapat ajakan mengajukan peran, Siswa/Guru mendapat pintasan belajar, dan admin mendapat panel **Kelola Permintaan Peran** untuk menyetujui/menolak permintaan langsung dari website. Menu profil (avatar + nama + badge peran) ada di navbar.
- Menu **Fitur** pada navbar berisi bank soal arsip per tingkatan seleksi — **Soal OSN-K** (Kabupaten/Kota), **Soal OSN-P** (Provinsi), dan **Soal OSN** (Nasional) — untuk semua mata lomba (`/soal/osn-k`, `/soal/osn-p`, `/soal/osn`, lalu pilih jenjang/bidang). Bank ini adalah kumpulan soal yang pernah dilombakan, dimodelkan setia dari Buku Kumpulan Soal OSN Puspresnas/Kemendikdasmen (naskah asli lengkap dapat diunduh dari [Bank Soal OSN Puspresnas](https://pusatprestasinasional.kemendikdasmen.go.id/bank-soal-OSN)) dan hanya dapat diakses oleh **akun terdaftar** (siswa, guru, dan publik yang sudah mendaftar; tamu melihat ajakan masuk/daftar). Bank soalnya di `src/data/osn-soal-tingkat.js` (99 soal bergambar): jenis soalnya mengikuti format resmi tiap sel bidang × tingkatan dari Panduan OSN — misalnya Fisika SMA OSN-K isian singkat dan OSN-P uraian, Matematika SMA OSN-P isian + uraian dan nasional uraian, Biologi Benar/Salah berstimulus, Kimia pilihan jamak, Informatika pemrograman — lengkap dengan stimulus/data bersama, rujukan lingkup silabus resmi, panel format resmi, dan pembahasan/rubrik bertingkat per soal.

## Memperbarui konten OSN di backend

Konten OSN di `frontend/src/data/osn-*.js` adalah sumber kebenaran, termasuk silabus Biologi dan Astronomi SMA. Penjelasan lengkap dan contoh soal tiap konsep inti berada di `frontend/src/data/osn-detail/` dan digabungkan otomatis saat modul dimuat. Setelah mengubah konten, ekspor ke backend lalu seed ulang:

    cd frontend && node scripts/export-osn.mjs
    cd ../backend && php artisan db:seed --class=OsnSeeder --force
- Skor terbaik kuis, tryout, dan mini games disimpan di browser, lalu disinkronkan ke akun saat pengguna masuk.
- Akun pengguna (Laravel Sanctum) dengan pendaftaran publik. Akun baru berstatus menunggu peran; peran `student` (siswa) atau `teacher` (guru) diberikan admin setelah permintaan lewat kontak chat. Pengguna dengan peran Guru wajib mengisi nama sekolah dan NPSN, sedangkan Siswa cukup nama sekolah.

## Fitur

- **Katalog bertingkat**: jenjang (SMP/SMA) > mapel > kelas > materi.
- **Simulasi algoritma**: visualisasi Bubble, Selection, Insertion, Merge, dan Quick Sort dengan mode langkah demi langkah, pengatur kecepatan, dan data acak.
- **Model 3D interaktif** (Three.js): putar, zoom, wireframe, dan atur ulang tampilan.
- **Model 3D buatan kode**: Tata Surya dan model atom, tanpa file tambahan.
- **Penjelasan per bagian**: panel di samping viewer berisi penjelasan tiap bagian model. Pada model buatan kode, bagian yang dipilih ikut disorot.
- **Pencarian materi** di halaman `/cari` dan kotak cari di beranda.
- **Progres belajar**: tombol "Tandai selesai" per materi, tersimpan di browser.
- **Halaman Tentang Kami** di dalam situs.
- **Berjalan tanpa backend** memakai data contoh, dan otomatis beralih ke API bila tersedia.
- **Responsif**, termasuk navigasi untuk layar kecil.

## Jalan cepat

Butuh Node.js 18 atau lebih baru.

```bash
./jalankan.sh
```

Skrip memasang dependensi bila belum ada, lalu menjalankan situs di http://127.0.0.1:5173. Tekan Ctrl+C untuk berhenti.

| Perintah | Fungsi |
| :-- | :-- |
| `./jalankan.sh` | Frontend saja, memakai data contoh |
| `./jalankan.sh --backend` | Frontend dan backend Laravel (butuh database aktif) |
| `./jalankan.sh --build` | Build produksi lalu preview di port 4173 |
| `./jalankan.sh --help` | Menampilkan bantuan |

Atau lewat npm dari folder root:

| Perintah | Fungsi |
| :-- | :-- |
| `npm start` | Memasang dependensi frontend lalu menjalankan server dev |
| `npm run build` | Build produksi ke `frontend/dist` |
| `npm run preview` | Preview hasil build di port 4173 |

Cara manual tanpa skrip:

```bash
cd frontend
npm install
npm run dev
```

Untuk build produksi: `npm run build`, lalu `npm run preview`.

## Halaman

| Rute | Isi |
| :-- | :-- |
| `/` | Beranda: pencarian, daftar jenjang, fitur, statistik |
| `/katalog/:jenjang` | Daftar mapel satu jenjang |
| `/katalog/:jenjang/:mapel` | Daftar kelas dan materi, dengan penanda progres |
| `/materi/:jenjang/:mapel/:slug` | Simulasi, video, dan model 3D satu materi |
| `/cari` | Pencarian materi |
| `/tentang` | Tentang Kami |
| `/masuk` | Masuk ke akun; tersedia tautan daftar bagi pengguna baru |
| `/daftar` | Pendaftaran akun dasar (publik) |
| `/minta-peran` | Pengajuan peran Siswa/Guru beserta data sekolah ke admin lewat kontak chat |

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
  jalankan.sh              Menjalankan semuanya dengan satu perintah
  setup-backend.sh         Membuat proyek Laravel di backend/ lalu memasang overlay
  backend-overlay/         File Laravel: migrasi, model, controller, route, seeder
  frontend/                Aplikasi React (Vite)
    public/models/         File model 3D (.glb)
    src/components/        Navbar, Footer, Logo, Model3DView, ModelViewer,
                           ProceduralModel, SortVisualizer
    src/pages/             Home, Katalog, MapelDetail, MateriDetail, Cari,
                           Tentang, NotFound
    src/data/catalog.js    Data contoh (dipakai bila API tidak aktif)
    src/data/bagian.js     Penjelasan per bagian untuk tiap model 3D
    src/lib/               api, sorting, stats, progress
```

## Menambah konten

Semua materi contoh ada di `frontend/src/data/catalog.js`. Setiap materi punya field berikut:

| Field | Isi |
| :-- | :-- |
| `slug`, `judul`, `ringkasan` | Identitas materi |
| `video` | URL embed, mis. `https://www.youtube.com/embed/ID` |
| `model3d` | Path file `.glb` (mis. `/models/heart.glb`) atau `procedural:tata-surya` / `procedural:atom` |
| `simulasi` | Saat ini hanya `sorting` (opsional) |

Beberapa catatan:

- **Model .glb**: taruh file di `frontend/public/models/`. Dekoder Meshopt aktif, kompresi Draco belum didukung.
- **Penjelasan per bagian**: tambahkan satu blok di `src/data/bagian.js` dengan nilai `model3d` sebagai kuncinya. Model `.glb` berupa satu mesh utuh, jadi bagiannya hanya dijelaskan lewat teks, tidak disorot di model.
- **Model buatan kode baru**: tambahkan pembangun modelnya di `ProceduralModel.jsx`.
- **Materi baru**: tambahkan satu baris ke kelas yang sesuai di `catalog.js`, atau ke database lewat seeder/migrasi.

## Backend (opsional)

Butuh PHP 8.2+, Composer, dan MySQL/MariaDB yang berjalan. Di Fedora:

```bash
sudo dnf install php php-mbstring php-xml php-mysqlnd composer
sudo systemctl start mariadb
```

Lalu:

```bash
DB_USER=root DB_PASS=isi_password ./setup-backend.sh
./jalankan.sh --backend
```

Skrip setup membuat proyek Laravel di `backend/`, memasang file dari `backend-overlay/`, mengatur `.env` untuk MySQL, membuat database `songosains`, menjalankan migrasi, dan mengisi data contoh. Variabel `DB_NAME`, `DB_USER`, dan `DB_PASS` bisa diubah lewat environment.

Catatan:

- Backend belum diuji di lingkungan nyata, jadi kemungkinan perlu penyesuaian kecil saat pertama dijalankan.
- Field `simulasi` belum ada di skema database. Selama data diambil dari API, materi yang bergantung pada simulasi (mis. Algoritma Sorting) belum muncul. Untuk saat ini, jalankan frontend tanpa `--backend` agar semua fitur tersedia.

## API

| Method | Endpoint | Keterangan |
| :-- | :-- | :-- |
| GET | `/api/katalog` | Semua jenjang beserta mapel, kelas, dan materi |
| GET | `/api/katalog/{kode}` | Satu jenjang (`smp` atau `sma`) |

Bentuk datanya sama dengan `src/data/catalog.js`. Vite mem-proxy `/api` ke http://localhost:8000. Jika API tidak aktif atau mengembalikan data yang tidak valid, frontend memakai data lokal.

## Alamat API frontend

Frontend memanggil API lewat path relatif `/api` secara bawaan, sehingga cocok untuk pengembangan lokal (proxy Vite) atau saat frontend dan backend berada di domain yang sama. GitHub Pages hanya hosting statis dan tidak bisa menjalankan PHP, jadi permintaan `POST /api/login` ke domain Pages akan dijawab `405` dan halaman akun tidak bisa dipakai.

Untuk situs yang di-deploy statis, isi URL backend lewat `VITE_API_BASE_URL`:

```bash
cd frontend
echo "VITE_API_BASE_URL=https://alamat-backend.example.com" > .env.local
npm run dev
```

Saat deploy lewat GitHub Actions, tambahkan repository variable `VITE_API_BASE_URL` di **Settings → Secrets and variables → Actions → Variables** dan isi dengan URL publik backend (mis. `https://api.songosains.example.com`); workflow `pages.yml` meneruskannya ke proses build. Bila variabel kosong, build memakai path relatif `/api` (hanya cocok bila backend satu domain dengan frontend). `config/cors.php` sudah mengizinkan semua origin (`allowed_origins => ['*']`), jadi frontend GitHub Pages bisa memanggil backend langsung.

### Deploy backend di server PHP + MySQL

Backend tidak memakai Docker/Blueprint: deploy sebagai aplikasi PHP biasa di server yang menyediakan PHP 8.2+ (ekstensi `pdo_mysql`, `mbstring`, `xml`, `tokenizer`, `ctype`, `json`) dan MySQL/MariaDB — mis. VPS, shared hosting PHP, atau XAMPP lokal.

1. Buat database dan pengguna MySQL, mis.:

    ```sql
    CREATE DATABASE songosains CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    CREATE USER 'songosains'@'localhost' IDENTIFIED BY 'kata_sandi_kuat';
    GRANT ALL PRIVILEGES ON songosains.* TO 'songosains'@'localhost';
    FLUSH PRIVILEGES;
    ```

2. Salin isi `backend/` ke server (atau jalankan `./setup-backend.sh` / `.\setup-backend.ps1` di server), lalu `composer install --no-dev --optimize-autoloader`.
3. Salin `.env.example` menjadi `.env`; isi `APP_URL` (URL publik backend), kredensial `DB_*` dari langkah 1, dan `ADMIN_ACCOUNT_PASSWORD` (kata sandi akun administrator; jangan di-commit).
4. Jalankan `php artisan key:generate --force` lalu `php artisan migrate --force`.
5. Isi data awal: `php artisan db:seed --class=KatalogSeeder --force`, `--class=OsnSeeder`, dan `--class=AdminAccountSeeder` (ketiganya idempoten, aman dijalankan ulang).
6. Arahkan document root web server ke folder `backend/public`. Apache memakai `.htaccess` bawaan Laravel; untuk nginx, arahkan `root` ke `public` dan teruskan semua request ke `index.php`. Pastikan `storage/` dan `bootstrap/cache/` bisa ditulis pengguna web server (mis. `chmod -R 775 storage bootstrap/cache`).
7. Uji `https://backend.example.com/up` harus menjawab 200, lalu login lewat API.
8. Isi repository variable `VITE_API_BASE_URL` dengan URL backend tersebut dan jalankan ulang workflow Pages agar frontend hasil build menunjuk ke sana.

Tanpa backend yang hidup, halaman akun menampilkan pesan bahwa layanan akun belum tersambung, bukan pesan error generik yang membingungkan.

Bila backend tidak terjangkau (mis. tunnel laptop mati), **Masuk**, **Daftar**, **Minta Peran**, dan panel admin di `/profil` otomatis memakai mode lokal (`frontend/src/lib/authLokal.js`): akun disimpan di `localStorage` perangkat ini — termasuk dua akun administrator bawaan — permintaan peran disimpan lokal dan persetujuannya langsung menerapkan peran/data sekolah ke akun lokal. Skor sesi lokal tidak disinkronkan (hanya tersimpan di perangkat). Mode ini membuat situs tetap bisa dipakai tanpa server, tetapi bukan pengganti backend permanen: data lokal tidak membagikan akun antarperangkat dan keamanannya sebatas perangkat pengguna; untuk itu tetap deploy backend MySQL seperti langkah di atas dan isi `VITE_API_BASE_URL`.

## Kredit dan lisensi

- Kontributor: [kymoura09](https://github.com/kymoura09). Pull request dari akun ini otomatis di-merge lewat workflow `.github/workflows/auto-merge.yml`.
- Gaya visual berangkat dari template [Positivus](https://github.com/manulthanura/Positivus) (Olga, Esteban, Manul Thanura), lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), yang mewajibkan atribusi.
- Pola viewer 3D dan model contoh (jantung, otak, mata, ginjal, usus) berasal dari proyek `anatomy`. Pastikan hak pakai model sebelum dipublikasikan atau dipakai komersial.
- Lisensi repo ini ada di file `LICENSE`.

## Setup backend lain dan konten OSN

Pasang PHP 8.2+ dan Composer. Di Fedora: `sudo dnf install php php-mbstring php-xml php-mysqlnd composer`. Pastikan database berjalan, lalu jalankan salah satu:

    # Linux/macOS (MySQL/MariaDB)
    DB_USER=root DB_PASS=isi_password ./setup-backend.sh

    # Windows PowerShell, SQLite (paling cepat untuk pengembangan)
    .\setup-backend.ps1 -DbConnection sqlite

    # Windows PowerShell, MySQL/MariaDB
    .\setup-backend.ps1 -DbUser root -DbPass isi_password

Setelah selesai:

    cd backend && php artisan serve

Endpoint API:

- `GET /api/katalog` — semua jenjang.
- `GET /api/katalog/{smp|sma}` — satu jenjang.
- `GET /api/osn` — seluruh konten silabus OSN (SMP 3 bidang, SMA 9 bidang, 71 modul).
- `GET /api/osn/{smp|sma}` — silabus OSN satu jenjang.
- `POST /api/register` - pendaftaran publik. Hanya membuat akun dasar (nama, email, kata sandi) dan mengembalikan token; akun baru berstatus `role_status = pending` sampai peran disetujui admin.
- `POST /api/login` - masuk dengan email dan kata sandi, mengembalikan token. Akun dengan kolom `aktif = false` ditolak dengan pesan khusus.
- `POST /api/role-requests` - mengajukan permintaan peran (`role`: `student` atau `teacher`) untuk email yang sudah terdaftar. Wajib mengisi `school_name` dan `chat_contact`; `school_npsn` wajib untuk peran Guru. `message` opsional. Pengguna mengirimnya lewat halaman **Minta Peran** (`/minta-peran`); permintaan tersimpan berstatus `pending`.
- `GET /api/role-requests` dan `PATCH /api/role-requests/{id}` - khusus admin (`role = admin`) untuk melihat dan memperbarui status permintaan (`pending`, `approved`, `rejected`). Status `approved` langsung menerapkan peran dan data sekolah ke akun terkait; `rejected` menandai peran ditolak.
- `GET /api/me` — profil pemilik token (`Authorization: Bearer <token>`).
- `POST /api/logout` — mencabut token yang sedang dipakai.
- `GET /api/progres` dan `PUT /api/progres` — membaca dan menyimpan skor milik pemilik token.

Setup backend membutuhkan PHP 8.2+, Composer, Node.js, dan MySQL/MariaDB atau SQLite. Script setup mengaktifkan routing API, mengekspor silabus OSN, menjalankan migrasi, serta mengisi data katalog dan OSN.

### Akun administrator

Isi `ADMIN_ACCOUNT_PASSWORD` di `backend/.env` (jangan di-commit), lalu jalankan seeder:

    cd backend && php artisan db:seed --class=AdminAccountSeeder --force

Seeder membuat atau menyegarkan dua akun administrator berikut dengan kata sandi yang sama:

- `bagas.saujana@gmail.com`
- `kymoura09@gmail.com`

Keduanya mendapat `role = admin`, `role_status = active`, dan `aktif = true` sehingga dapat mengakses pengelolaan permintaan peran.

Menjalankan test backend:

    cd backend && php artisan test

## Video dan model 3D

- Video: isi `video_url` dengan URL embed (mis. YouTube `https://www.youtube.com/embed/ID`).
- Narasi & subtitle: tambahkan `narasi` (teks yang dibacakan suara + tampil sebagai subtitle), `dialog` (percakapan "Kok Bisa" untuk studi kasus nyata), dan `hotspots` (penjelasan saat bagian model 3D diklik, boleh berisi `rumus`) pada data materi/modul — contohnya di `frontend/src/data/catalog-narasi.js` dan `osn-narasi.js`.
- Model 3D: taruh file `.glb` di `frontend/public/models/` lalu isi `model_url` dengan path-nya (mis. `/models/heart.glb`). Viewer mendukung model terkompresi meshopt, seperti model anatomy. Model contoh (jantung, otak, mata, ginjal, usus) disalin dari `anatomy/public/models`.
- AR permukaan: tombol **Coba AR** memakai WebXR `immersive-ar` dan hit-test untuk menampilkan retikel pada permukaan; ketuk untuk meletakkan atau memindahkan model. Browser/perangkat harus mendukung WebXR AR dan berjalan di HTTPS (localhost dapat digunakan untuk pengembangan). Jika tidak didukung, fallback kamera hanya menampilkan overlay tanpa pelacakan permukaan.
