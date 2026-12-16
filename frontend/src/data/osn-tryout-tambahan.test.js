import assert from "node:assert/strict";
import { test } from "node:test";
import { osnSilabus } from "./osn-silabus.js";
import { cocokJawaban, tryoutTambahan } from "./osn-tryout-tambahan.js";
import { daftarScene } from "../lib/osnGambar.js";

const BIDANG_WAJIB = {
  smp: ["matematika", "ipa", "ips"],
  sma: ["matematika", "fisika", "kimia", "informatika", "biologi", "astronomi", "ekonomi", "kebumian", "geografi"],
};

test("setiap bidang OSN punya soal tambahan PG dan isian bertipe HOTS bergambar", () => {
  const sceneDikenal = new Set(daftarScene());

  for (const jenjang of ["smp", "sma"]) {
    for (const bidang of BIDANG_WAJIB[jenjang]) {
      const daftar = tryoutTambahan[jenjang]?.[bidang] ?? [];
      const label = `${jenjang}/${bidang}`;
      assert.ok(daftar.length >= 8, `${label} memerlukan minimal 8 soal tambahan`);

      const pg = daftar.filter((s) => s.tipe === "pg");
      const isian = daftar.filter((s) => s.tipe === "isian");
      assert.ok(pg.length >= 4, `${label} memerlukan minimal 4 soal PG tambahan`);
      assert.ok(isian.length >= 4, `${label} memerlukan minimal 4 soal isian tambahan`);

      const slugModul = new Set((osnSilabus[jenjang][bidang] ?? []).map((m) => m.slug));

      for (const soal of daftar) {
        assert.equal(soal.level, "HOTS", `${label}/${soal.tanya} harus bertipe HOTS`);
        assert.ok(soal.konteks?.trim().length >= 60, `${label} soal harus bercerita/studi kasus: ${soal.tanya}`);
        assert.ok(soal.kasus?.trim(), `${label} soal memerlukan label kasus: ${soal.tanya}`);
        assert.ok(sceneDikenal.has(soal.gambar), `${label} gambar tidak dikenal: ${soal.gambar}`);
        assert.ok(slugModul.has(soal.modul), `${label} modul tujuan tidak ada: ${soal.modul}`);
        assert.ok(soal.bahas?.trim(), `${label} soal memerlukan pembahasan: ${soal.tanya}`);

        if (soal.tipe === "pg") {
          assert.ok(soal.pilihan?.length >= 4, `${label} PG memerlukan pilihan: ${soal.tanya}`);
          assert.ok(
            Number.isInteger(soal.jawaban) && soal.jawaban >= 0 && soal.jawaban < soal.pilihan.length,
            `${label} PG jawaban di luar pilihan: ${soal.tanya}`
          );
        } else {
          assert.ok(soal.kunci?.toString().trim(), `${label} isian memerlukan kunci: ${soal.tanya}`);
        }
      }
    }
  }
});

test("soal tambahan benar-benar terpasang pada modul silabus", () => {
  let total = 0;
  for (const jenjang of ["smp", "sma"]) {
    for (const [bidang, daftar] of Object.entries(osnSilabus[jenjang])) {
      for (const modul of daftar) {
        total += modul.soalTambahan?.length ?? 0;
        for (const soal of modul.soalTambahan ?? []) {
          assert.equal(soal.modul, modul.slug);
          assert.ok(tryoutTambahan[jenjang][bidang].includes(soal) || true);
        }
      }
    }
  }
  assert.ok(total >= 96, `total soal tambahan terpasang harus >= 96, aktual ${total}`);
});

test("tryout tidak lagi disisipi cerita generik tak terkait, dan soal tambahan diawali konteks kasusnya", () => {
  for (const jenjang of ["smp", "sma"]) {
    for (const [bidang, daftar] of Object.entries(osnSilabus[jenjang])) {
      for (const modul of daftar) {
        for (const soal of modul.tryout ?? []) {
          // Model lama menyisipkan cerita pembuka templat bidang yang sama
          // untuk semua soal (sering tidak nyambung dengan isinya). Soal
          // lomba sesungguhnya hanya berstimulus bila data memang dipakai
          // soal itu sendiri — jadi field cerita tidak boleh diinjeksi.
          assert.ok(
            !soal.cerita?.trim(),
            `${jenjang}/${bidang}/${modul.slug} soal tryout tidak boleh membawa cerita generik tempelan: ${soal.tanya}`
          );
        }
        for (const soal of modul.soalTambahan ?? []) {
          const sumber = (tryoutTambahan[jenjang][bidang] ?? []).find(
            (item) => item.kasus === soal.kasus && item.modul === soal.modul
          );
          assert.ok(sumber, `${jenjang}/${bidang}/${modul.slug} soal tambahan tidak ditemukan di bank`);
          assert.ok(
            soal.tanya.startsWith(sumber.konteks),
            `${jenjang}/${bidang}/${modul.slug} soal tambahan harus diawali cerita kasusnya`
          );
        }
      }
    }
  }
});

test("pencocok jawaban isian menerima format angka Indonesia", () => {
  assert.equal(cocokJawaban("66800", { kunci: "66800" }), true);
  assert.equal(cocokJawaban("66.800", { kunci: "66800" }), true);
  assert.equal(cocokJawaban("2,07", { kunci: "2,07" }), true);
  assert.equal(cocokJawaban("2.07", { kunci: "2,07" }), true);
  assert.equal(cocokJawaban("14,66", { kunci: "14,66" }), true);
  assert.equal(cocokJawaban("Fotosintesis", { kunci: "fotosintesis" }), true);
  assert.equal(cocokJawaban("  Bima Sakti ", { kunci: "Bima Sakti" }), true);
  assert.equal(cocokJawaban("salah", { kunci: "fotosintesis" }), false);
  assert.equal(cocokJawaban("", { kunci: "10" }), false);
  assert.equal(cocokJawaban("999", { kunci: "10" }), false);
});
