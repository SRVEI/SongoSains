#!/usr/bin/env bash
# Menjalankan SongoSains dengan satu perintah.
#   ./scripts/jalankan.sh             frontend saja (data contoh lokal)
#   ./scripts/jalankan.sh --backend   frontend + backend Laravel (butuh MariaDB/MySQL aktif)
#   ./scripts/jalankan.sh --build     build produksi lalu preview
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

MODE="dev"
USE_BACKEND=0
for arg in "$@"; do
  case "$arg" in
    --backend) USE_BACKEND=1 ;;
    --build) MODE="build" ;;
    -h|--help)
      sed -n '2,5p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *) echo "Opsi tidak dikenal: $arg (pakai --help)"; exit 1 ;;
  esac
done

need() {
  command -v "$1" >/dev/null 2>&1 || { echo "Perintah '$1' tidak ditemukan. Pasang dulu."; exit 1; }
}

need node
need npm

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Butuh Node.js 18 atau lebih baru (terpasang: $(node --version))."
  exit 1
fi

PIDS=()
cleanup() {
  trap - INT TERM EXIT
  for pid in "${PIDS[@]:-}"; do
    [ -n "$pid" ] && kill "$pid" 2>/dev/null || true
  done
}
trap cleanup INT TERM EXIT

if [ ! -d frontend/node_modules ]; then
  echo "[1/3] Memasang dependensi frontend..."
  (cd frontend && npm install)
else
  echo "[1/3] Dependensi frontend sudah ada."
fi

if [ "$USE_BACKEND" -eq 1 ]; then
  need php
  if [ ! -d backend ]; then
    echo "Folder backend/ belum ada. Jalankan dulu: DB_USER=root DB_PASS=... ./scripts/setup-backend.sh"
    exit 1
  fi
  echo "[2/3] Memeriksa koneksi database..."
  if (cd backend && timeout 20 php artisan migrate:status --no-interaction >/dev/null 2>&1); then
    echo "      Database terhubung. Menjalankan backend di http://localhost:8000"
    (cd backend && exec php artisan serve --host=127.0.0.1 --port=8000) &
    PIDS+=("$!")
  else
    echo "      Database tidak bisa diakses. Nyalakan dulu (mis. sudo systemctl start mariadb)"
    echo "      dan pastikan scripts/setup-backend.sh sudah dijalankan. Backend dilewati."
  fi
else
  echo "[2/3] Backend dilewati (pakai --backend untuk menyalakannya)."
fi

echo "[3/3] Menjalankan frontend..."
cd "$ROOT/frontend"
if [ "$MODE" = "build" ]; then
  npm run build
  echo "Preview di http://localhost:4173"
  npm run preview -- --host 127.0.0.1 --port 4173
else
  echo "Buka http://localhost:5173  (Ctrl+C untuk berhenti)"
  npm run dev -- --host 127.0.0.1
fi
