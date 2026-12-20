import assert from "node:assert/strict";
import { test } from "node:test";
import { buatRiwayat, bungkusTeks } from "./papan.js";
import { cariRumus } from "./rumusCari.js";
import { rumusUntukMapel } from "../data/rumus-mapel.js";

test("riwayat: simpan, mundur, maju, dan simpan baru menghapus redo", () => {
  const r = buatRiwayat(5);
  assert.equal(r.bisaUndo(), false);
  assert.equal(r.mundur("x"), null);

  r.simpan("A");
  r.simpan("B");
  assert.equal(r.bisaUndo(), true);

  assert.equal(r.mundur("C"), "B");
  assert.equal(r.bisaRedo(), true);
  assert.equal(r.maju("B"), "C");
  assert.equal(r.bisaRedo(), false);

  r.mundur("C");
  r.simpan("D");
  assert.equal(r.bisaRedo(), false);
  assert.equal(r.maju("D"), null);
});

test("riwayat: dibatasi dan bisa dikosongkan", () => {
  const r = buatRiwayat(3);
  for (const s of [1, 2, 3, 4, 5]) r.simpan(s);
  const dipulihkan = [];
  let sekarang = 6;
  for (let i = 0; i < 10; i += 1) {
    const s = r.mundur(sekarang);
    if (s === null) break;
    dipulihkan.push(s);
    sekarang = s;
  }
  assert.deepEqual(dipulihkan, [5, 4, 3]);

  r.simpan(9);
  r.kosongkan();
  assert.equal(r.bisaUndo(), false);
  assert.equal(r.bisaRedo(), false);
});

const ukur = (s) => s.length * 10;

test("bungkusTeks: membungkus per kata dan menghormati baris baru", () => {
  assert.deepEqual(bungkusTeks("aa bb cc dd", 50, ukur), ["aa bb", "cc dd"]);
  assert.deepEqual(bungkusTeks("Judul\nF = m a", 200, ukur), ["Judul", "F = m a"]);
  assert.deepEqual(bungkusTeks("a\n\nb", 100, ukur), ["a", "", "b"]);
});

test("bungkusTeks: kata terlalu panjang dipotong dan tidak ada baris melebihi lebar", () => {
  const baris = bungkusTeks("abcdefghijklmnopqrstuvwxyz", 100, ukur);
  assert.ok(baris.length > 1);
  for (const b of baris) assert.ok(ukur(b) <= 100, `terlalu lebar: ${b}`);
  assert.equal(baris.join(""), "abcdefghijklmnopqrstuvwxyz");
});

test("bungkusTeks: masukan kosong atau bukan string tidak error", () => {
  assert.deepEqual(bungkusTeks("", 100, ukur), [""]);
  assert.deepEqual(bungkusTeks(null, 100, ukur), [""]);
});

const contoh = [
  { id: "1", kategori: "Gerak & Gaya", judul: "Hukum II Newton", rumus: "F = m · a", keterangan: "Gaya resultan." },
  { id: "2", kategori: "Energi", judul: "Usaha", rumus: "W = F · s", keterangan: "Gaya kali perpindahan." },
  { id: "3", kategori: "Optik", judul: "Cermin Cekung", rumus: "1/f = 1/s + 1/s'", keterangan: "Pemantulan." },
];

test("cariRumus: tanpa filter mengembalikan semua tanpa mengubah daftar asli", () => {
  const salinan = JSON.stringify(contoh);
  assert.equal(cariRumus(contoh).length, 3);
  assert.equal(cariRumus(contoh, { kata: "   " }).length, 3);
  assert.equal(JSON.stringify(contoh), salinan);
});

test("cariRumus: filter kategori, kata, huruf besar/kecil, dan AND antar-kata", () => {
  assert.deepEqual(cariRumus(contoh, { kategori: "Energi" }).map((i) => i.id), ["2"]);
  assert.deepEqual(cariRumus(contoh, { kata: "NEWTON" }).map((i) => i.id), ["1"]);
  assert.deepEqual(cariRumus(contoh, { kata: "gaya" }).map((i) => i.id), ["1", "2"]);
  assert.deepEqual(cariRumus(contoh, { kata: "gaya perpindahan" }).map((i) => i.id), ["2"]);
  assert.deepEqual(cariRumus(contoh, { kategori: "Energi", kata: "newton" }), []);
});

test("cariRumus: mencari pada teks rumus dan tidak peka aksen", () => {
  assert.deepEqual(cariRumus(contoh, { kata: "1/f" }).map((i) => i.id), ["3"]);
  assert.deepEqual(cariRumus([{ ...contoh[0], judul: "Kécepatan" }], { kata: "kecepatan" }).length, 1);
});

test("cariRumus: bekerja pada data rumus nyata", () => {
  const ipa = rumusUntukMapel("ipa");
  assert.ok(cariRumus(ipa, { kata: "newton" }).length >= 1);
  assert.equal(cariRumus(ipa, { kata: "zzzz-tidak-ada" }).length, 0);
});
