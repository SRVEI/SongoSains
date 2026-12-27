// Uji modul dialog Indonesia: tiap adegan harus menghasilkan giliran bicara
// berbahasa Indonesia dengan pembicara yang valid, dan dialog penuh konsisten.
import assert from "node:assert/strict";
import test from "node:test";
import { narasiOsn } from "../data/osn-narasi.js";
import { AKSI, LATAR, TOKOH } from "../data/osn-adegan-preset.js";
import {
  dialogDariAdegan,
  giliranDariAdegan,
  namaTokoh,
  rapikanUcapan,
  teksUcapan,
} from "./kartun-dialog.js";

function semuaModul() {
  const daftar = [];
  for (const [jenjang, bidangBidang] of Object.entries(narasiOsn)) {
    for (const [bidang, modulModul] of Object.entries(bidangBidang)) {
      for (const [slug, isi] of Object.entries(modulModul)) {
        daftar.push({ label: `${jenjang}/${bidang}/${slug}`, isi });
      }
    }
  }
  return daftar;
}

test("setiap adegan OSN menghasilkan dialog Indonesia yang valid", () => {
  const daftar = semuaModul();
  assert.ok(daftar.length >= 71, `jumlah modul: ${daftar.length}`);
  let totalGiliran = 0;

  for (const { label, isi } of daftar) {
    for (const [i, adegan] of isi.adegan.entries()) {
      const pos = `${label} adegan #${i + 1}`;
      const giliran = giliranDariAdegan(adegan);
      assert.ok(giliran.length >= 1, `${pos}: harus ada minimal satu giliran`);
      totalGiliran += giliran.length;

      for (const g of giliran) {
        assert.ok(g.siapa, `${pos}: giliran tanpa pembicara`);
        assert.ok(TOKOH[g.siapa], `${pos}: pembicara "${g.siapa}" tidak dikenal`);
        assert.equal(g.nama, namaTokoh(g.siapa), `${pos}: nama pembicara tidak cocok`);
        assert.ok(g.teks && g.teks.trim(), `${pos}: giliran tanpa teks`);
        assert.match(g.teks, /^[“"].+[”"]$/, `${pos}: teks dialog harus berkutip`);
        // Ucapan tidak boleh kosong setelah kutip dibuang.
        assert.ok(teksUcapan(g).length >= 5, `${pos}: ucapan terlalu pendek: "${g.teks}"`);
      }
    }
  }
  // Rata-rata minimal ~1 giliran per adegan, dan sebagian adegan dua pembicara.
  assert.ok(totalGiliran >= 619, `total giliran terlalu sedikit: ${totalGiliran}`);
});

test("dialog penuh per modul bergabung tanpa pembicara ganda berurutan", () => {
  for (const { label, isi } of semuaModul()) {
    const dialog = dialogDariAdegan(isi.adegan);
    assert.ok(dialog.length >= 1, `${label}: dialog kosong`);
    for (let i = 1; i < dialog.length; i += 1) {
      assert.notEqual(
        dialog[i].siapa,
        dialog[i - 1].siapa,
        `${label}: pembicara sama berurutan di giliran #${i + 1}`
      );
    }
  }
});

test("rapikanUcapan membersihkan spasi dan tanda baca narasi", () => {
  assert.equal(rapikanUcapan("  : musim lahir dari kemiringan.  "), "Musim lahir dari kemiringan.");
  assert.equal(rapikanUcapan("“halo dunia”"), "Halo dunia");
  assert.equal(rapikanUcapan(""), "");
});

test("adegan dengan tanda titik dua mengambil ucapan setelahnya", () => {
  const adegan = {
    teks: "Pak Guru menunjuk peta: musim lahir dari kemiringan sumbu Bumi, bukan jaraknya.",
    latar: "sekolah",
    tokoh: ["pakguru"],
    aksi: "menunjuk",
  };
  const [g] = giliranDariAdegan(adegan);
  assert.equal(g.siapa, "pakguru");
  assert.match(teksUcapan(g), /^Musim lahir dari kemiringan sumbu Bumi/);
  assert.ok(!/menunjuk peta/i.test(teksUcapan(g)), "narasi gerak tidak boleh ikut diucapkan");
});

test("adegan dua tokoh menghasilkan dialog bergantian", () => {
  const adegan = {
    teks: "Rani diam sebentar, lalu bilang empat. Seisi kelas langsung hening.",
    latar: "sekolah",
    tokoh: ["rani", "bima"],
    aksi: "mikir",
  };
  const giliran = giliranDariAdegan(adegan);
  assert.equal(giliran.length, 2);
  assert.equal(giliran[0].siapa, "rani");
  assert.equal(giliran[1].siapa, "bima");
  assert.ok(teksUcapan(giliran[0]).length > 0);
  assert.ok(teksUcapan(giliran[1]).length > 0);
});

test("dialog memakai bahasa Indonesia, bukan teks majemuk kosong", () => {
  for (const { label, isi } of semuaModul()) {
    for (const [i, adegan] of isi.adegan.entries()) {
      const [g] = giliranDariAdegan(adegan);
      const ucapan = teksUcapan(g);
      // Tidak boleh ada kata inggris umum yang tersisa dari naskah lain.
      assert.ok(
        !/\b(the|and|with|from|because|which)\b/i.test(ucapan),
        `${label} #${i + 1}: ucapan masih mengandung kata Inggris: ${ucapan}`
      );
    }
  }
});

test("semua latar dan aksi yang dipakai tetap dikenal", () => {
  for (const { label, isi } of semuaModul()) {
    for (const [i, adegan] of isi.adegan.entries()) {
      assert.ok(LATAR[adegan.latar], `${label} #${i + 1}: latar tidak dikenal`);
      if (adegan.aksi) assert.ok(AKSI[adegan.aksi], `${label} #${i + 1}: aksi tidak dikenal`);
    }
  }
});
