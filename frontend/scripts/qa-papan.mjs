// QA browser untuk Papan Tulis: jalankan dengan dev server aktif.
//   QA_URL=http://localhost:5173 node scripts/qa-papan.mjs
// Memeriksa gambar, tempel rumus (tanpa menghapus gambar), undo/redo,
// penghapus, bersihkan, dan latar PNG hasil unduhan. Keluar dengan kode 1 bila ada yang gagal.
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const BASE = process.env.QA_URL ?? "http://localhost:5173";
const hasil = [];
const cek = (nama, lulus, info = "") => hasil.push({ nama, lulus: Boolean(lulus), info });

// QA_CHROMIUM: jalur binary Chromium yang sudah terpasang, bila revisi bawaan
// Playwright belum diunduh (npx playwright install).
const browser = await chromium.launch({ executablePath: process.env.QA_CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
const galat = [];
page.on("pageerror", (e) => galat.push(String(e)));
// Kegagalan memuat resource jaringan (mis. /api/osn saat backend tidak
// dijalankan) diabaikan: aplikasi memang punya data cadangan lokal.
page.on("console", (m) => {
  if (m.type() === "error" && !/Failed to load resource/.test(m.text())) galat.push(m.text());
});

const piksel = () =>
  page.evaluate(() => {
    const c = document.querySelector("canvas[aria-label^='Papan tulis']");
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n += 1;
    return n;
  });

await page.goto(`${BASE}/papan-rumus/sma/fisika`, { waitUntil: "networkidle" });
const kanvas = page.locator("canvas[aria-label^='Papan tulis']");
await kanvas.waitFor({ timeout: 15000 });
await kanvas.scrollIntoViewIfNeeded();
const kotak = await kanvas.boundingBox();
const titik = (fx, fy) => [kotak.x + kotak.width * fx, kotak.y + kotak.height * fy];

const garis = async (a, b) => {
  await page.mouse.move(...titik(...a));
  await page.mouse.down();
  await page.mouse.move(...titik(...b), { steps: 12 });
  await page.mouse.up();
};

cek("papan awal kosong", (await piksel()) === 0);

await garis([0.2, 0.8], [0.8, 0.8]);
const sesudahGaris = await piksel();
cek("menggambar dengan mouse menghasilkan piksel", sesudahGaris > 0, `piksel=${sesudahGaris}`);

const tempel = page.getByRole("button", { name: "Tempel ke papan" }).first();
await tempel.click();
await page.waitForTimeout(150);
const sesudahTempel1 = await piksel();
cek("tempel rumus menambah piksel dan gambar tidak hilang", sesudahTempel1 > sesudahGaris, `${sesudahGaris} -> ${sesudahTempel1}`);

await tempel.click();
await page.waitForTimeout(150);
const sesudahTempel2 = await piksel();
cek("menempel rumus yang sama lagi tidak menghapus isi papan", sesudahTempel2 >= sesudahTempel1, `${sesudahTempel1} -> ${sesudahTempel2}`);

// Undo / redo lewat tombol (fokus kanvas tanpa menggambar).
await page.getByRole("button", { name: "Undo" }).click();
await page.waitForTimeout(300);
const setelahUndo = await piksel();
cek("undo membatalkan tempelan terakhir", setelahUndo < sesudahTempel2, `${sesudahTempel2} -> ${setelahUndo}`);

await page.getByRole("button", { name: "Redo" }).click();
await page.waitForTimeout(300);
const setelahRedo = await piksel();
cek("redo mengembalikan kondisi", setelahRedo === sesudahTempel2, `${setelahRedo} vs ${sesudahTempel2}`);

// Pintasan keyboard: fokus kanvas lewat Tab-tidak-pasti, jadi fokuskan langsung.
await kanvas.evaluate((el) => el.focus());
await page.keyboard.press("Control+z");
await page.waitForTimeout(300);
cek("Ctrl+Z membatalkan", (await piksel()) < sesudahTempel2);
await page.keyboard.press("Control+y");
await page.waitForTimeout(300);
cek("Ctrl+Y mengulangi", (await piksel()) === sesudahTempel2);

// Penghapus benar-benar menghapus piksel.
const sebelumHapus = await piksel();
await page.getByRole("button", { name: "Penghapus" }).click();
await garis([0.15, 0.8], [0.85, 0.8]);
const sesudahHapus = await piksel();
cek("penghapus mengurangi piksel", sesudahHapus < sebelumHapus, `${sebelumHapus} -> ${sesudahHapus}`);
await page.getByRole("button", { name: "Mode penghapus aktif" }).click();

// Bersihkan lalu undo.
await page.getByRole("button", { name: "Bersihkan" }).click();
cek("bersihkan mengosongkan papan", (await piksel()) === 0);
await page.getByRole("button", { name: "Undo" }).click();
await page.waitForTimeout(300);
cek("undo setelah bersihkan memulihkan isi", (await piksel()) > 0);

// PNG unduhan berlatar gelap (tidak transparan).
const [unduhan] = await Promise.all([
  page.waitForEvent("download"),
  page.getByRole("button", { name: "Unduh PNG" }).click(),
]);
const jalur = await unduhan.path();
const base64 = (await readFile(jalur)).toString("base64");
const sudut = await page.evaluate(async (b64) => {
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
    img.src = `data:image/png;base64,${b64}`;
  });
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  return Array.from(ctx.getImageData(2, 2, 1, 1).data);
}, base64);
cek("PNG unduhan tidak transparan", sudut[3] === 255, `piksel sudut=${sudut}`);

cek("tanpa error konsol/halaman", galat.length === 0, galat.slice(0, 3).join(" | "));

await browser.close();
for (const h of hasil) console.log(`${h.lulus ? "LULUS" : "GAGAL"}  ${h.nama}${h.info ? `  (${h.info})` : ""}`);
const gagal = hasil.filter((h) => !h.lulus).length;
console.log(`\n${hasil.length - gagal}/${hasil.length} lulus`);
process.exit(gagal ? 1 : 0);
