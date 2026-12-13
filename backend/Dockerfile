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

# Siapkan runtime: env, key, storage, dan database SQLite.
RUN cp -n .env.example .env || true \
    && php artisan key:generate --force \
    && mkdir -p storage/framework/{cache,sessions,views} storage/logs bootstrap/cache \
    && touch database/database.sqlite \
    && php artisan migrate --force \
    && composer dump-autoload --optimize \
    && chown -R www-data:www-data storage bootstrap/cache database

EXPOSE 8000

# Server PHP bawaan cukup untuk skala kecil; `APP_PORT` mengikuti Render.
CMD ["sh", "-c", "php artisan serve --host=0.0.0.0 --port=${PORT:-8000}"]
