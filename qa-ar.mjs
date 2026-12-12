import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

export default async function run(page, ui) {
  await page.waitForTimeout(1000);
  // Klik tombol persis dengan dispatch React asli via pointer event nyata di posisi elemen.
  const tombol = page.locator('button:has-text("AR / 3D")');
  const kotak = await tombol.boundingBox();
  await page.mouse.move(kotak.x + kotak.width / 2, kotak.y + kotak.height / 2);
  await page.mouse.down();
  await page.mouse.up();
  await page.waitForTimeout(1500);
  const pressed = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "AR / 3D");
    return b ? b.getAttribute("aria-pressed") : "(hilang)";
  });
  // Tunggu lazy import three.js sampai canvas muncul.
  for (let i = 0; i < 40; i += 1) {
    await page.waitForTimeout(1000);
    const ada = await page.evaluate(() => document.querySelectorAll("canvas").length);
    if (ada > 0) break;
  }
  await page.waitForTimeout(3500);
  const canvas = await page.evaluate(() => document.querySelectorAll("canvas").length);
  await page.screenshot({ path: resolve(root, "qa-tab.png"), fullPage: true });
  let hotspot = false;
  if (canvas > 0) {
    const kotakCanvas = await page.locator("canvas").first().boundingBox();
    if (kotakCanvas) {
      const kanvas = page.locator("canvas").first();
      // Objek berputar perlahan: coba beberapa titik sampai satu mengenai mesh.
      const titik = [];
      for (const fy of [0.5, 0.47, 0.53, 0.35, 0.6, 0.2, 0.65, 0.14]) {
        for (const fx of [0.5, 0.45]) {
          titik.push([fx, fy]);
        }
      }
      for (const [fx, fy] of titik) {
        await kanvas.click({ position: { x: kotakCanvas.width * fx, y: kotakCanvas.height * fy } });
        await page.waitForTimeout(400);
        hotspot = await page.evaluate(() => document.body.textContent.includes("Bagian yang dipilih"));
        if (hotspot) break;
      }
      await page.screenshot({ path: resolve(root, "qa-klik.png"), fullPage: true });
    }
  }
  return { pressed, canvas, hotspot };
}
