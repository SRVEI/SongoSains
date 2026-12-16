#!/bin/sh
set -e

cd /var/www/html

# Migrasi dan seeding dijalankan setiap container start agar database
# SQLite selalu mutakhir. Semua seeder memakai updateOrCreate sehingga
# aman dijalankan berulang kali (idempoten). APP_KEY dan variabel lain
# dari environment Render didahulukan Laravel dibanding file .env.
touch database/database.sqlite
php artisan migrate --force
php artisan db:seed --class=KatalogSeeder --force
php artisan db:seed --class=OsnSeeder --force
php artisan db:seed --class=AdminAccountSeeder --force

exec "$@"
