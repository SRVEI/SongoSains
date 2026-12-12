# SongoSains Project

Web belajar sains SMP/SMA dengan video animasi dan model 3D interaktif. Struktur: jenjang (SMP/SMA) > mapel > kelas > materi.

- `frontend/`  React (Vite) + Tailwind, desain diporting dari template Positivus (anatomy/Positivus). Viewer 3D memakai Three.js seperti proyek anatomy.
- `backend-overlay/`  file Laravel (migrasi, model, controller, route, seeder) untuk MySQL.
- `setup-backend.sh`  membuat proyek Laravel di `backend/` lalu memasang overlay.

## Menjalankan frontend

    cd frontend && npm install && npm run dev

Tanpa backend, frontend memakai data contoh di `src/data/catalog.js`. Jika `/api/katalog` aktif, data diambil dari sana (Vite mem-proxy `/api` ke http://localhost:8000).

## Menjalankan backend

Pasang dulu PHP 8.2+ dan Composer (Fedora: `sudo dnf install php php-mbstring php-xml php-mysqlnd composer`), pastikan MariaDB berjalan, lalu:

    DB_USER=root DB_PASS=isi_password ./setup-backend.sh
    cd backend && php artisan serve

## Video dan model 3D

- Video: isi `video_url` dengan URL embed (mis. YouTube `https://www.youtube.com/embed/ID`).
- Model 3D: taruh file `.glb` di `frontend/public/models/` lalu isi `model_url` dengan path-nya (mis. `/models/heart.glb`). Viewer mendukung model terkompresi meshopt, seperti model anatomy. Model contoh (jantung, otak, mata, ginjal, usus) disalin dari `anatomy/public/models`.
