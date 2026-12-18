import { chromium } from "playwright";
import qa from "../../qa/qa-ar.mjs";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

await page.goto("http://localhost:5173/osn/sma/fisika/mekanika", { waitUntil: "networkidle" });
const hasil = await qa(page);
console.log("Hasil QA:", JSON.stringify(hasil, null, 2));
if (errors.length) console.log("Console errors:\n" + errors.slice(0, 10).join("\n"));
await browser.close();
