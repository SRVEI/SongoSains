// Mengekspor konten silabus OSN dari file data frontend ke JSON yang
// dibaca oleh seeder backend (OsnSeeder). Jalankan dari folder frontend:
//   node scripts/export-osn.mjs
// Hasil: ../backend/database/seeders/osn-content.json
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { silabusSmp } from "../src/data/osn-smp.js";
import { silabusSmaIpa } from "../src/data/osn-sma-ipa.js";
import { silabusSmaIps } from "../src/data/osn-sma-ips.js";

const sini = dirname(fileURLToPath(import.meta.url));
const target = resolve(sini, "../../backend/database/seeders/osn-content.json");

const isi = {
  smp: silabusSmp,
  sma: { ...silabusSmaIpa, ...silabusSmaIps },
};

writeFileSync(target, JSON.stringify(isi, null, 2));

const bidang = Object.values(isi)
  .map((b) => Object.keys(b).length)
  .reduce((a, b) => a + b, 0);
const modul = Object.values(isi)
  .flatMap((b) => Object.values(b))
  .reduce((a, list) => a + list.length, 0);

console.log(`osn-content.json ditulis: ${bidang} bidang, ${modul} modul.`);
