# Dockerfile untuk deploy backend Laravel di Render (atau host Docker lain).
FROM php:8.2-cli-alpine

# Extension PHP yang dibutuhkan Laravel 12 + SQLite.
RUN docker-php-ext-install pdo pdo_sqlite

WORKDIR /var/www/html

# Composer dari image resmi.
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Cache layer dependensi: salin manifest dulu.
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --prefer-dist --no-interaction --no-progress

# Salin sisa kode aplikasi.
COPY . .

# Siapkan runtime: env dan key bawaan, storage, dan file SQLite.
# Migrasi + seeding dilakukan docker-entrypoint.sh setiap container start.
RUN cp -n .env.example .env || true \
    && php artisan key:generate --force \
    && php artisan package:discover --ansi \
    && mkdir -p storage/framework/{cache,sessions,views} storage/logs bootstrap/cache \
    && touch database/database.sqlite \
    && composer dump-autoload --optimize \
    && chown -R www-data:www-data storage bootstrap/cache database

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["docker-entrypoint.sh"]

# Server PHP bawaan cukup untuk skala kecil; `APP_PORT` mengikuti Render.
CMD ["sh", "-c", "php artisan serve --host=0.0.0.0 --port=${PORT:-8000}"]
