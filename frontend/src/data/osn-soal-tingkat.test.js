import assert from "node:assert/strict";
import { test } from "node:test";
import { daftarOsn } from "./osn.js";
import { TINGKAT_OSN, soalUntukTingkat } from "./osn-soal-tingkat.js";
import { formatUntuk } from "./osn-format-resmi.js";
import { daftarScene } from "../lib/osnGambar.js";

function validasiItem(item, label, sceneDikenal) {
  assert.ok(item.kasus?.trim(), `${label} soal memerlukan label kasus`);
  assert.ok(sceneDikenal.has(item.gambar), `${label} gambar tidak dikenal: ${item.gambar}`);
  assert.ok(item.bahas?.trim(), `${label} soal memerlukan pembahasan`);
  assert.ok(item.lingkup?.trim(), `${label} soal memerlukan rujukan lingkup silabus resmi`);
  assert.match(item.sumber ?? "", /Puspresnas/, `${label} soal harus menunjuk sumber resmi Puspresnas`);
  assert.ok(
    (item.stimulus ?? "").trim().length >= 40 || (item.tanya ?? "").trim().length >= 80,
    `${label} soal harus berstimulus/berkonteks seperti naskah lomba: ${item.tanya?.slice(0, 60)}`
  );

  if (item.tipe === "pg") {
    assert.ok(item.pilihan?.length >= 4, `${label} PG memerlukan 4 pilihan`);
    assert.equal(new Set(item.pilihan).size, item.pilihan.length, `${label} PG pilihan harus berbeda`);
    assert.ok(
      Number.isInteger(item.jawaban) && item.jawaban >= 0 && item.jawaban < item.pilihan.length,
      `${label} PG jawaban di luar pilihan`
    );
  } else if (item.tipe === "pilihanJamak") {
    assert.ok(item.pilihan?.length >= 4, `${label} pilihan jamak memerlukan 4 pernyataan/opsi`);
    assert.ok(Array.isArray(item.jawaban) && item.jawaban.length >= 2, `${label} pilihan jamak harus punya lebih dari satu kunci`);
    assert.ok(item.jawaban.length < item.pilihan.length, `${label} pilihan jamak tidak boleh semua benar`);
    for (const j of item.jawaban) {
      assert.ok(Number.isInteger(j) && j >= 0 && j < item.pilihan.length, `${label} kunci pilihan jamak di luar pilihan`);
    }
  } else if (item.tipe === "benarSalah") {
    assert.ok(item.pernyataan?.length >= 4, `${label} Benar/Salah memerlukan minimal 4 pernyataan`);
    for (const p of item.pernyataan) {
      assert.ok(p.teks?.trim(), `${label} pernyataan B/S memerlukan teks`);
      assert.ok(["B", "S"].includes(p.kunci), `${label} kunci B/S harus B atau S`);
      assert.ok(p.bahas?.trim(), `${label} pernyataan B/S memerlukan alasan`);
    }
    assert.ok(item.stimulus?.trim().length >= 80, `${label} kelompok B/S wajib berstimulus bersama`);
  } else if (item.tipe === "isian") {
    assert.ok(item.kunci?.toString().trim(), `${label} isian memerlukan kunci`);
  } else if (item.tipe === "uraian") {
    assert.match(item.tanya, /a\./, `${label} uraian harus bertingkat (sub-bagian a.)`);
    assert.match(item.tanya, /b\./, `${label} uraian harus bertingkat (sub-bagian b.)`);
    assert.ok(item.bahas.length >= 80, `${label} uraian memerlukan rubrik/pembahasan bertahap`);
  } else if (item.tipe === "pemrograman") {
    assert.match(item.tanya, /Tulis program/, `${label} pemrograman harus menugaskan program lengkap`);
    assert.ok(item.bahas.length >= 100, `${label} pemrograman memerlukan algoritma/rubrik`);
  } else {
    assert.fail(`${label} tipe soal tidak dikenal: ${item.tipe}`);
  }
}

test("bank OSN-K/OSN-P/OSN mengikuti format resmi per bidang dan tingkatan, berstimulus seperti lomba", () => {
  const sceneDikenal = new Set(daftarScene());
  const distribusiKunciPg = [0, 0, 0, 0, 0];

  for (const tingkat of ["osn-k", "osn-p", "osn"]) {
    assert.ok(TINGKAT_OSN[tingkat]?.nama, `metadata tingkat ${tingkat} harus ada`);
    for (const jenjangData of daftarOsn) {
      for (const meta of jenjangData.bidang) {
        const label = `${tingkat}/${jenjangData.jenjang}/${meta.slug}`;
        const format = formatUntuk(jenjangData.jenjang, meta.slug, tingkat);
        assert.ok(format, `${label} format resmi Panduan OSN harus terdaftar`);

        const soal = soalUntukTingkat(tingkat, jenjangData.jenjang, meta.slug);
        assert.ok(soal.length >= 2, `${label} memerlukan minimal 2 soal arsip model lomba`);

        for (const item of soal) {
          assert.ok(
            format.tipe.includes(item.tipe),
            `${label} tipe ${item.tipe} tidak sesuai format resmi [${format.tipe.join(", ")}] (${format.jenis})`
          );
          validasiItem(item, label, sceneDikenal);
          if (item.tipe === "pg") distribusiKunciPg[item.jawaban] += 1;
        }

        // Setiap sel berisi minimal satu soal berstimulus nyata (data/
        // bacaan bersama) — ciri naskah lomba sesungguhnya.
        assert.ok(
          soal.some((s) => (s.stimulus ?? "").trim().length >= 80),
          `${label} memerlukan minimal satu soal berstimulus bersama`
        );
      }
    }
  }

  // Posisi kunci PG tersebar seperti lomba sungguhan, bukan selalu A.
  const totalPg = distribusiKunciPg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < 4; i += 1) {
    assert.ok(
      distribusiKunciPg[i] >= totalPg * 0.1,
      `kunci PG opsi ${"ABCD"[i]} terlalu jarang: distribusi=${distribusiKunciPg}`
    );
  }
});
