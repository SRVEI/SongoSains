# Launcher lokal SongoSains: backend Laravel (8000) + frontend Vite (5173).
$root = "c:\Users\Dicky Prasetyo\Projects\SongoSains"

Start-Process powershell -ArgumentList "-NoProfile", "-Command", "cd '$root\backend'; php artisan serve --host=127.0.0.1 --port=8000"
Start-Process powershell -ArgumentList "-NoProfile", "-Command", "cd '$root\frontend'; npm run dev"

Write-Output "Backend  : http://127.0.0.1:8000  (dijalankan di jendela PowerShell terpisah)"
Write-Output "Frontend : http://localhost:5173/SongoSains/  (jendela PowerShell terpisah)"
Write-Output "Tutup kedua jendela itu untuk menghentikan server."
