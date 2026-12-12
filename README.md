# SongoSains Project

Web belajar sains SMP/SMA dengan video animasi, model 3D interaktif, kuis, dan progres belajar. Struktur: jenjang (SMP/SMA) > mapel > kelas > materi.

- `frontend/` — React (Vite) + Tailwind, desain diporting dari template Positivus (anatomy/Positivus). Viewer 3D memakai Three.js seperti proyek anatomy.
- `backend-overlay/` — file Laravel (migrasi, model, controller, route, seeder, test) untuk MySQL/SQLite. Termasuk tabel `progres` untuk sinkronisasi progres belajar per akun.
- `setup-backend.ps1` / `setup-backend.sh` — membuat proyek Laravel di `backend/` lalu memasang overlay.

Fitur yang sudah ada:

- Katalog berjenjang dengan pencarian materi.
- Katalog OSN SMP (Matematika, IPA, IPS) dan OSN SMA (9 bidang). Setiap bidang berisi bab silabus lengkap, konsep inti, rumus, animasi konsep, rekomendasi video animasi, visual AR/3D, tryout dengan pembahasan, dan tiga mini games (Kuis Kilat, Cocokkan Konsep, Kartu Konsep). Konten tersaji dari data lokal di `src/data/osn-*.js` dan juga dari API `/api/osn`.

## Memperbarui konten OSN di backend

Konten OSN di frontend (`src/data/osn-smp.js`, `osn-sma-ipa.js`, `osn-sma-ips.js`) adalah sumber kebenaran. Setelah mengubahnya, ekspor ke backend lalu seed ulang:

    cd frontend && node scripts/export-osn.mjs
    cd ../backend && php artisan db:seed --class=OsnSeeder --force
- Tandai materi selesai, progres per mapel/kelas, dan skor kuis terbaik.
- Kuis pilihan ganda di setiap materi.
- Akun pengguna (Laravel Sanctum). Progres dan skor disimpan per akun di browser lewat `localStorage`, dan juga disinkronkan ke server lewat `/api/progres` saat pengguna masuk.

## Menjalankan frontend

    cd frontend && npm install && npm run dev

Tanpa backend, frontend memakai data contoh di `src/data/catalog.js`. Jika `/api/katalog` aktif, data diambil dari sana (Vite mem-proxy `/api` ke `http://127.0.0.1:8000`).

## Menjalankan backend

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
- `GET /api/osn` — seluruh konten silabus OSN (SMP 3 bidang, SMA 9 bidang, 59 modul).
- `GET /api/osn/{smp|sma}` — silabus OSN satu jenjang.
- `POST /api/register` — daftar akun, mengembalikan token.
- `POST /api/login` — masuk, mengembalikan token. Akun dengan kolom `aktif = false` ditolak dengan pesan khusus.
- `GET /api/me` — profil pemilik token (`Authorization: Bearer <token>`).
- `POST /api/logout` — mencabut token yang sedang dipakai.
- `GET /api/progres` — daftar progres belajar pengguna yang sedang masuk.
- `PUT /api/progres` — simpan progres satu materi (body: `materi_key`, `selesai`, `skor`, `data`).

Menjalankan test backend:

    cd backend && php artisan test

## Video dan model 3D

- Video: isi `video_url` dengan URL embed (mis. YouTube `https://www.youtube.com/embed/ID`).
- Narasi & subtitle: tambahkan `narasi` (teks yang dibacakan suara + tampil sebagai subtitle), `dialog` (percakapan "Kok Bisa" untuk studi kasus nyata), dan `hotspots` (penjelasan saat bagian model 3D diklik, boleh berisi `rumus`) pada data materi/modul — contohnya di `frontend/src/data/catalog-narasi.js` dan `osn-narasi.js`.
- Model 3D: taruh file `.glb` di `frontend/public/models/` lalu isi `model_url` dengan path-nya (mis. `/models/heart.glb`). Viewer mendukung model terkompresi meshopt, seperti model anatomy. Model contoh (jantung, otak, mata, ginjal, usus) disalin dari `anatomy/public/models`.
