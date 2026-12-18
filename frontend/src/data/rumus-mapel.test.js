import assert from "node:assert/strict";
import { test } from "node:test";
import { catalog } from "./catalog.js";
import { rumusUntukMapel } from "./rumus-mapel.js";

test("setiap mata pelajaran di katalog punya rumus di artboard", () => {
  for (const jenjang of catalog) {
    for (const mapel of jenjang.mapel) {
      const rumus = rumusUntukMapel(mapel.slug);
      assert.ok(rumus.length > 0, `${mapel.nama} harus punya minimal satu rumus`);
    }
  }
});

test("data rumus lengkap dan id unik", () => {
  const semuaMapel = catalog.flatMap((j) => j.mapel.map((m) => m.slug));
  const ids = new Set();
  for (const slug of semuaMapel) {
    for (const item of rumusUntukMapel(slug)) {
      assert.ok(item.id && item.judul && item.rumus && item.kategori && item.keterangan);
      assert.ok(!ids.has(item.id), `id ganda: ${item.id}`);
      ids.add(item.id);
    }
  }
});

test("mapel tak dikenal menghasilkan daftar kosong", () => {
  assert.deepEqual(rumusUntukMapel("tidak-ada"), []);
});
