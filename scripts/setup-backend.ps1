# Membuat proyek Laravel di backend/ lalu memasang file dari backend-overlay.
# Prasyarat: PHP >= 8.2 (ext: mbstring, openssl, curl, fileinfo, xml, tokenizer,
# pdo_mysql atau pdo_sqlite), Composer, dan MySQL/MariaDB bila memakai -DbConnection mysql.
#
# Contoh:
#   .\scripts\setup-backend.ps1                                  # MySQL, database songosains
#   .\scripts\setup-backend.ps1 -DbConnection sqlite             # SQLite, cepat untuk pengembangan
#   .\scripts\setup-backend.ps1 -DbUser root -DbPass rahasia     # MySQL dengan kata sandi
#   .\scripts\setup-backend.ps1 -ComposerPath C:\tools\composer.phar
[CmdletBinding()]
param(
    [ValidateSet("mysql", "sqlite")]
    [string]$DbConnection = "mysql",
    [string]$DbName = "songosains",
    [string]$DbUser = "root",
    [string]$DbPass = "",
    [string]$DbHost = "127.0.0.1",
    [int]$DbPort = 3306,
    [string]$ComposerPath = "composer"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location -Path $root

function Write-Step([string]$text) {
    Write-Host "==> $text" -ForegroundColor Cyan
}

function Invoke-Composer {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Arguments)
    if ($script:ComposerMode -eq "phar") {
        & php $script:ComposerPhar @Arguments
    }
    else {
        & $script:ComposerBinary @Arguments
    }
    if ($LASTEXITCODE -ne 0) {
        throw "Perintah composer $($Arguments -join ' ') gagal (exit $LASTEXITCODE)."
    }
}

function Set-EnvValue([string]$key, [string]$value) {
    $pattern = "^\s*#?\s*" + [regex]::Escape($key) + "="
    # Nilai yang mengandung spasi harus dibungkus kutip ganda agar dotenv valid.
    $encoded = if ($value -match '\s') { '"' + $value + '"' } else { $value }
    $lines = Get-Content ".env"
    $found = $false
    $lines = $lines | ForEach-Object {
        if ($_ -match $pattern) {
            $found = $true
            "$key=$encoded"
        }
        else {
            $_
        }
    }
    if (-not $found) {
        $lines += "$key=$encoded"
    }
    Set-Content -Path ".env" -Value $lines
}

# --- Prasyarat PHP -----------------------------------------------------------
if (-not (Get-Command php -ErrorAction SilentlyContinue)) {
    throw "PHP tidak ditemukan di PATH. Install PHP 8.2+ lalu buka terminal baru."
}

$phpVersion = (php -r "echo PHP_VERSION;").Trim()
if ([version]($phpVersion -split "-")[0] -lt [version]"8.2.0") {
    throw "Butuh PHP 8.2 atau lebih baru, terdeteksi $phpVersion."
}

$extensions = php -m
$wajib = @("mbstring", "openssl", "curl", "fileinfo", "xml", "tokenizer")
$pdoExt = if ($DbConnection -eq "sqlite") { "pdo_sqlite" } else { "pdo_mysql" }
$hilang = @($wajib + $pdoExt | Where-Object { $extensions -notcontains $_ })
if ($hilang.Count -gt 0) {
    throw "Extension PHP belum aktif: $($hilang -join ', '). Aktifkan di php.ini lalu ulangi."
}

# --- Composer ----------------------------------------------------------------
if (Test-Path $ComposerPath) {
    if ($ComposerPath -match "\.phar$") {
        $script:ComposerMode = "phar"
        $script:ComposerPhar = (Resolve-Path $ComposerPath).Path
    }
    else {
        $script:ComposerMode = "exe"
        $script:ComposerBinary = (Resolve-Path $ComposerPath).Path
    }
}
elseif (Get-Command $ComposerPath -ErrorAction SilentlyContinue) {
    $script:ComposerMode = "exe"
    $script:ComposerBinary = $ComposerPath
}
elseif (Test-Path (Join-Path $root "composer.phar")) {
    $script:ComposerMode = "phar"
    $script:ComposerPhar = Join-Path $root "composer.phar"
}
else {
    throw "Composer tidak ditemukan. Install dari https://getcomposer.org lalu ulangi, atau jalankan dengan -ComposerPath C:\path\composer.phar."
}

# --- Proyek Laravel ----------------------------------------------------------
if (-not (Test-Path "backend")) {
    Write-Step "Membuat proyek Laravel di backend/"
    Invoke-Composer create-project laravel/laravel backend --no-interaction --no-progress
}

Set-Location "backend"

# --- .env (dilakukan sebelum artisan agar file konfigurasi selalu valid) -----
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
}

Set-EnvValue "APP_URL" "http://localhost:8000"

if ($DbConnection -eq "sqlite") {
    Write-Step "Mengatur database SQLite"
    $dbFile = Join-Path (Get-Location) "database\database.sqlite"
    if (-not (Test-Path $dbFile)) {
        New-Item -ItemType File -Path $dbFile | Out-Null
    }
    Set-EnvValue "DB_CONNECTION" "sqlite"
    Set-EnvValue "DB_DATABASE" ($dbFile -replace "\\", "/")
}
else {
    Write-Step "Mengatur database MySQL"
    Set-EnvValue "DB_CONNECTION" "mysql"
    Set-EnvValue "DB_HOST" $DbHost
    Set-EnvValue "DB_PORT" "$DbPort"
    Set-EnvValue "DB_DATABASE" $DbName
    Set-EnvValue "DB_USERNAME" $DbUser
    Set-EnvValue "DB_PASSWORD" $DbPass

    if (Get-Command mysql -ErrorAction SilentlyContinue) {
        $sql = 'CREATE DATABASE IF NOT EXISTS `' + $DbName + '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;'
        $mysqlArgs = @("-h", $DbHost, "-P", "$DbPort", "-u", $DbUser)
        if ($DbPass -ne "") { $mysqlArgs += "-p$DbPass" }
        $mysqlArgs += @("-e", $sql)
        & mysql @mysqlArgs
        if ($LASTEXITCODE -ne 0) { throw "Gagal membuat database '$DbName'." }
    }
    else {
        Write-Warning "Klien mysql tidak ditemukan. Pastikan database '$DbName' sudah dibuat manual, atau jalankan ulang dengan -DbConnection sqlite."
    }
}

# --- Dependency & overlay ----------------------------------------------------
if (-not (Test-Path "vendor")) {
    Write-Step "Memasang dependency Composer"
    Invoke-Composer install --no-interaction --no-progress
}

if ((Get-Content "composer.json" -Raw) -notmatch '"laravel/sanctum"') {
    Write-Step "Memasang Laravel Sanctum"
    Invoke-Composer require laravel/sanctum --no-interaction --no-progress
}

Write-Step "Mengaktifkan routing API Laravel"
php artisan install:api --no-interaction
if ($LASTEXITCODE -ne 0) { throw "Gagal mengaktifkan API Laravel." }

Write-Step "Menyiapkan konfigurasi Sanctum"
if (-not (Test-Path "config\sanctum.php")) {
    php artisan vendor:publish --tag=sanctum-config --no-interaction | Out-Null
}
$sanctumMigrations = Get-ChildItem "database\migrations" -Filter "*personal_access_tokens*" -ErrorAction SilentlyContinue
if (-not $sanctumMigrations) {
    php artisan vendor:publish --tag=sanctum-migrations --no-interaction | Out-Null
}
if ($LASTEXITCODE -ne 0) { throw "Gagal publish konfigurasi Sanctum." }

Write-Step "Menyalin backend-overlay"
Copy-Item -Path (Join-Path $root "backend-overlay\*") -Destination "." -Recurse -Force

# --- Migrasi & seeder --------------------------------------------------------
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw "Node.js tidak ditemukan di PATH; diperlukan untuk mengekspor konten OSN."
}
Write-Step "Mengekspor konten OSN"
node ..\frontend\scripts\export-osn.mjs
if ($LASTEXITCODE -ne 0) { throw "Ekspor konten OSN gagal." }

Write-Step "Menjalankan migrasi"
php artisan migrate --force
if ($LASTEXITCODE -ne 0) { throw "Migrasi gagal." }

Write-Step "Mengisi data katalog"
php artisan db:seed --class=KatalogSeeder --force
if ($LASTEXITCODE -ne 0) { throw "Seeder gagal." }

Write-Step "Mengisi data OSN"
php artisan db:seed --class=OsnSeeder --force
if ($LASTEXITCODE -ne 0) { throw "Seeder OSN gagal." }

Write-Step "Menyiapkan akun administrator (bila ADMIN_ACCOUNT_* diisi)"
php artisan db:seed --class=AdminAccountSeeder --force
if ($LASTEXITCODE -ne 0) { throw "Seeder akun administrator gagal." }

Write-Host ""
Write-Host "Selesai. Jalankan:" -ForegroundColor Green
Write-Host "  cd backend; php artisan serve"
Write-Host "  API katalog: http://localhost:8000/api/katalog"
Write-Host "  API auth   : /api/register, /api/login, /api/me, /api/logout"
Write-Host ""
Write-Host "Selanjutnya jalankan frontend: cd frontend; npm run dev"
