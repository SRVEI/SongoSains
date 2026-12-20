#!/usr/bin/env bash
# Membuat proyek Laravel di songosains/backend lalu memasang file dari backend-overlay.
# Prasyarat: php >= 8.2, composer, node, dan MariaDB/MySQL berjalan.
set -euo pipefail

cd "$(dirname "$0")/.."

DB_NAME="${DB_NAME:-songosains}"
DB_USER="${DB_USER:-root}"
DB_PASS="${DB_PASS:-}"

if [ ! -d backend ]; then
  composer create-project laravel/laravel backend --no-interaction
fi

cd backend
php artisan install:api --no-interaction

# Salin migrasi, model, controller, route, seeder (menimpa routes/api.php hasil install:api)
cp -r ../backend-overlay/. .

# Atur koneksi MySQL di .env
set_env() { if grep -q "^$1=" .env; then sed -i "s|^$1=.*|$1=$2|" .env; else echo "$1=$2" >> .env; fi; }
sed -i 's|^# *\(DB_[A-Z]*=\)|\1|' .env
set_env DB_CONNECTION mysql
set_env DB_HOST 127.0.0.1
set_env DB_PORT 3306
set_env DB_DATABASE "$DB_NAME"
set_env DB_USERNAME "$DB_USER"
set_env DB_PASSWORD "$DB_PASS"

mysql -u "$DB_USER" ${DB_PASS:+-p"$DB_PASS"} -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

php artisan migrate --force
php artisan db:seed --class=KatalogSeeder --force
node ../frontend/scripts/export-osn.mjs
php artisan db:seed --class=OsnSeeder --force
php artisan db:seed --class=AdminAccountSeeder --force

echo "Selesai. Jalankan: php artisan serve  (API di http://localhost:8000/api/katalog)"
