import assert from "node:assert/strict";
import { test } from "node:test";
import { osnSilabus } from "./osn-silabus.js";
import { tryoutModelLomba } from "./osn-tryout-model-lomba.js";
import { daftarScene } from "../lib/osnGambar.js";

test("setiap bidang punya latihan model lomba berstimulus yang terpasang di modul silabus", () => {
  const sceneDikenal = new Set(daftarScene());
  let total = 0;

  for (const jenjang of ["smp", "sma"]) {
    for (const [bidang, daftar] of Object.entries(tryoutModelLomba[jenjang])) {
      const label = `${jenjang}/${bidang}`;
      assert.ok(daftar.length >= 3, `${label} memerlukan minimal 3 soal latihan model lomba`);
      const slugModul = new Set((osnSilabus[jenjang][bidang] ?? []).map((m) => m.slug));

      for (const soal of daftar) {
        total += 1;
        assert.ok(slugModul.has(soal.modul), `${label} modul tujuan tidak ada: ${soal.modul}`);
        assert.ok(soal.stimulus?.trim().length >= 80, `${label} soal model lomba wajib berstimulus nyata: ${soal.tanya}`);
        assert.ok(soal.kasus?.trim(), `${label} soal memerlukan label kasus`);
        assert.ok(sceneDikenal.has(soal.gambar), `${label} gambar tidak dikenal: ${soal.gambar}`);
        assert.ok(soal.bahas?.trim(), `${label} soal memerlukan pembahasan/rubrik`);
        assert.match(soal.sumber ?? "", /Puspresnas/, `${label} soal harus menunjuk sumber Puspresnas`);

        if (soal.tipe === "pg") {
          assert.ok(soal.pilihan?.length >= 4, `${label} PG memerlukan 4 pilihan`);
          assert.ok(Number.isInteger(soal.jawaban) && soal.jawaban >= 0 && soal.jawaban < soal.pilihan.length, `${label} kunci PG di luar pilihan`);
        } else if (soal.tipe === "pilihanJamak") {
          assert.ok(Array.isArray(soal.jawaban) && soal.jawaban.length >= 2, `${label} pilihan jamak perlu >1 kunci`);
          assert.ok(soal.jawaban.length < soal.pilihan.length, `${label} pilihan jamak tidak boleh semua benar`);
        } else if (soal.tipe === "benarSalah") {
          assert.ok(soal.pernyataan?.length >= 4, `${label} B/S memerlukan minimal 4 pernyataan`);
          for (const p of soal.pernyataan) {
            assert.ok(["B", "S"].includes(p.kunci) && p.bahas?.trim(), `${label} pernyataan B/S tidak valid`);
          }
        } else if (soal.tipe === "isian") {
          assert.ok(soal.kunci?.toString().trim(), `${label} isian memerlukan kunci`);
        } else if (soal.tipe === "uraian") {
          assert.match(soal.tanya, /a\./, `${label} uraian harus bertingkat a.`);
          assert.match(soal.tanya, /b\./, `${label} uraian harus bertingkat b.`);
        } else if (soal.tipe === "pemrograman") {
          assert.match(soal.tanya, /Tulis program/, `${label} pemrograman harus menugaskan program`);
        } else {
          assert.fail(`${label} tipe tidak dikenal: ${soal.tipe}`);
        }
      }
    }
  }

  assert.ok(total >= 36, `total soal model lomba harus >= 36, aktual ${total}`);
});

test("soal model lomba benar-benar terpasang pada modul via osn-silabus", () => {
  let totalTerpasang = 0;
  for (const jenjang of ["smp", "sma"]) {
    for (const [bidang, daftarModul] of Object.entries(osnSilabus[jenjang])) {
      for (const modul of daftarModul) {
        totalTerpasang += modul.soalModelLomba?.length ?? 0;
        for (const soal of modul.soalModelLomba ?? []) {
          assert.equal(soal.modul, modul.slug);
        }
      }
    }
  }
  assert.ok(totalTerpasang >= 36, `soal model lomba terpasang harus >= 36, aktual ${totalTerpasang}`);
});
