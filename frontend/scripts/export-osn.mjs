// Mengekspor konten silabus OSN dari file data frontend ke JSON yang
// dibaca oleh seeder backend (OsnSeeder). Jalankan dari folder frontend:
//   node scripts/export-osn.mjs
// Hasil: ../backend/database/seeders/osn-content.json
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { silabusSmp } from "../src/data/osn-smp.js";
import { silabusSmaIpa } from "../src/data/osn-sma-ipa.js";
import { silabusSmaIps } from "../src/data/osn-sma-ips.js";
import { silabusSmaAstronomi } from "../src/data/osn-sma-astronomi.js";
import { silabusSmaBiologi } from "../src/data/osn-sma-biologi.js";
import { presetOsn } from "../src/data/osn-preset.js";
import { narasiOsn } from "../src/data/osn-narasi.js";

const sini = dirname(fileURLToPath(import.meta.url));
const target = resolve(sini, "../../backend/database/seeders/osn-content.json");

const isi = {
  // Preset AR/3D unik per bab diterapkan juga ke backend agar API
  // menyajikan visual yang sama dengan data lokal.
  smp: terapkanPreset(silabusSmp, "smp"),
  sma: terapkanPreset(
    { ...silabusSmaIpa, ...silabusSmaIps, ...silabusSmaBiologi, ...silabusSmaAstronomi },
    "sma"
  ),
};

function terapkanPreset(bidangs, jenjang) {
  return Object.fromEntries(
    Object.entries(bidangs).map(([bidang, daftar]) => [
      bidang,
      daftar.map((modul) => ({
        ...modul,
        ...(narasiOsn[jenjang]?.[bidang]?.[modul.slug] ?? {}),
        ar: modul.model3d ? modul.ar : (presetOsn[jenjang]?.[bidang]?.[modul.slug] ?? modul.ar),
      })),
    ])
  );
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify(isi, null, 2));

const bidang = Object.values(isi)
  .map((b) => Object.keys(b).length)
  .reduce((a, b) => a + b, 0);
const modul = Object.values(isi)
  .flatMap((b) => Object.values(b))
  .reduce((a, list) => a + list.length, 0);

console.log(`osn-content.json ditulis: ${bidang} bidang, ${modul} modul.`);
