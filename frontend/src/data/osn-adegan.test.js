// Validasi naskah cerita adegan untuk semua modul OSN.
// Memastikan tiap modul punya adegan yang patuh skema pemutar
// (osn-adegan-preset.js): teks siap TTS, latar/tokoh/aksi valid.
import assert from "node:assert/strict";
import test from "node:test";
import { AKSI, LATAR, TOKOH } from "./osn-adegan-preset.js";
import { narasiOsn } from "./osn-narasi.js";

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

test("semua modul OSN memuat naskah adegan cerita yang lengkap", () => {
  const daftar = semuaModul();
  assert.ok(daftar.length >= 71, `jumlah modul tidak sesuai: ${daftar.length}`);

  for (const { label, isi } of daftar) {
    assert.ok(Array.isArray(isi.adegan) && isi.adegan.length >= 5, `${label} perlu minimal 5 adegan`);
    assert.ok(isi.narasi?.trim(), `${label} perlu narasi teks`);

    // Narasi gabungan = teks adegan, supaya TTS dan subtitle tetap sinkron.
    const gabung = isi.adegan.map((a) => a.teks).join(" ");
    assert.equal(isi.narasi.trim(), gabung.trim(), `${label}: narasi harus sama dengan gabungan teks adegan`);

    for (const [i, adegan] of isi.adegan.entries()) {
      const pos = `${label} adegan #${i + 1}`;
      assert.ok(typeof adegan.teks === "string" && adegan.teks.trim(), `${pos} perlu teks`);
      const kata = adegan.teks.trim().split(/\s+/);
      assert.ok(kata.length >= 5 && kata.length <= 30, `${pos} perlu 5-30 kata (ada ${kata.length})`);
      assert.ok(/[.!?]$/.test(adegan.teks.trim()), `${pos} harus diakhiri tanda baca`);
      assert.ok(LATAR[adegan.latar], `${pos}: latar "${adegan.latar}" tidak dikenal`);
      assert.ok(Array.isArray(adegan.tokoh) && adegan.tokoh.length >= 1, `${pos} perlu tokoh`);
      for (const tokoh of adegan.tokoh) {
        assert.ok(TOKOH[tokoh], `${pos}: tokoh "${tokoh}" tidak dikenal`);
      }
      if (adegan.aksi !== undefined) {
        assert.ok(AKSI[adegan.aksi], `${pos}: aksi "${adegan.aksi}" tidak dikenal`);
      }
      if (adegan.prop !== undefined) {
        assert.ok(typeof adegan.prop === "string" && adegan.prop.trim(), `${pos}: prop harus string`);
      }
    }
  }
});

test("naskah tiap modul unik antar-modul", () => {
  const peta = new Map();
  for (const { label, isi } of semuaModul()) {
    const kunci = isi.adegan.map((a) => a.teks).join(" ");
    assert.ok(!peta.has(kunci), `${label} duplikat dengan ${peta.get(kunci)}`);
    peta.set(kunci, label);
  }
});

test("dialog Kok Bisa tetap utuh untuk modul yang memilikinya", () => {
  const berdialog = semuaModul().filter(({ isi }) => isi.dialog?.length);
  assert.equal(berdialog.length, 4, `jumlah modul berdialog: ${berdialog.map((d) => d.label).join(", ")}`);
  for (const { label, isi } of berdialog) {
    assert.ok(isi.dialogJudul, `${label} perlu dialogJudul`);
    for (const baris of isi.dialog) {
      assert.ok(baris.siapa && baris.teks, `${label}: baris dialog tidak lengkap`);
    }
  }
});
