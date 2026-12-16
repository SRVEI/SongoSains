import assert from "node:assert/strict";
import { test } from "node:test";
import { daftarOsn } from "./osn.js";
import { FORMAT_RESMI, SUMBER_RESMI, TIPE_SOAL_DIKENAL, formatUntuk } from "./osn-format-resmi.js";

test("format resmi tersedia untuk semua jenjang, bidang, dan tingkatan OSN", () => {
  for (const jenjangData of daftarOsn) {
    for (const meta of jenjangData.bidang) {
      for (const tingkat of ["osn-k", "osn-p", "osn"]) {
        const label = `${tingkat}/${jenjangData.jenjang}/${meta.slug}`;
        const format = formatUntuk(jenjangData.jenjang, meta.slug, tingkat);
        assert.ok(format, `${label} belum ada di FORMAT_RESMI (Panduan OSN Puspresnas)`);
        assert.ok(format.jenis?.trim(), `${label} label jenis resmi kosong`);
        assert.ok(format.jumlah?.trim(), `${label} jumlah soal resmi kosong`);
        assert.ok(format.durasiMenit > 0, `${label} durasi resmi harus positif`);
        assert.ok(format.tipe.length > 0, `${label} tipe internal kosong`);
        for (const tipe of format.tipe) {
          assert.ok(TIPE_SOAL_DIKENAL.includes(tipe), `${label} tipe ${tipe} tidak dikenal TryoutQuiz`);
        }
      }
    }
  }
});

test("format kunci sama dengan panduan, bukan PG seragam", () => {
  const tipe = (j, b, t) => formatUntuk(j, b, t).tipe.join(",");
  assert.equal(tipe("sma", "fisika", "osn-k"), "isian");
  assert.equal(tipe("sma", "fisika", "osn-p"), "uraian");
  assert.equal(tipe("sma", "matematika", "osn"), "uraian");
  assert.equal(tipe("sma", "matematika", "osn-p"), "isian,uraian");
  assert.equal(tipe("sma", "biologi", "osn-k"), "benarSalah");
  assert.equal(tipe("sma", "kimia", "osn-k"), "pilihanJamak");
  assert.equal(tipe("sma", "informatika", "osn"), "pemrograman");
  assert.equal(tipe("smp", "matematika", "osn-p"), "isian");
  assert.equal(tipe("smp", "matematika", "osn-k"), "pg");
});

test("sumber terpercaya semuanya resmi Puspresnas/Kemendikdasmen dan ber-HTTPS", () => {
  assert.ok(SUMBER_RESMI.length >= 5, "perlu beberapa sumber resmi");
  const idUnik = new Set(SUMBER_RESMI.map((s) => s.id));
  assert.equal(idUnik.size, SUMBER_RESMI.length, "id sumber harus unik");
  for (const sumber of SUMBER_RESMI) {
    assert.ok(sumber.judul?.trim() && sumber.keterangan?.trim(), `sumber ${sumber.id} tidak lengkap`);
    assert.ok(sumber.url.startsWith("https://"), `sumber ${sumber.id} harus HTTPS`);
    assert.match(
      sumber.url,
      /kemendikdasmen\.go\.id|pusatprestasinasional/,
      `sumber ${sumber.id} harus berasal dari domain resmi Kemendikdasmen/Puspresnas`
    );
  }
  assert.ok(FORMAT_RESMI.sma && FORMAT_RESMI.smp, "format resmi mencakup SMP dan SMA");
});
