import assert from "node:assert/strict";
import { test } from "node:test";
import { daftarOsn } from "./osn.js";
import { TINGKAT_OSN, soalUntukTingkat } from "./osn-soal-tingkat.js";
import { daftarScene } from "../lib/osnGambar.js";

test("setiap mata lomba punya soal OSN-K, OSN-P, dan OSN yang bercerita dan bergambar", () => {
  const sceneDikenal = new Set(daftarScene());

  for (const tingkat of ["osn-k", "osn-p", "osn"]) {
    assert.ok(TINGKAT_OSN[tingkat]?.nama, `metadata tingkat ${tingkat} harus ada`);
    for (const jenjangData of daftarOsn) {
      for (const meta of jenjangData.bidang) {
        const label = `${tingkat}/${jenjangData.jenjang}/${meta.slug}`;
        const soal = soalUntukTingkat(tingkat, jenjangData.jenjang, meta.slug);
        assert.ok(soal.length >= 3, `${label} memerlukan minimal 3 soal`);
        assert.ok(soal.filter((s) => s.tipe === "pg").length >= 2, `${label} memerlukan minimal 2 PG`);
        assert.ok(soal.filter((s) => s.tipe === "isian").length >= 1, `${label} memerlukan minimal 1 isian`);

        for (const item of soal) {
          assert.ok(item.tanya?.trim().length >= 80, `${label} soal harus diawali cerita: ${item.tanya?.slice(0, 60)}`);
          assert.ok(item.kasus?.trim(), `${label} soal memerlukan label kasus`);
          assert.ok(sceneDikenal.has(item.gambar), `${label} gambar tidak dikenal: ${item.gambar}`);
          assert.ok(item.bahas?.trim(), `${label} soal memerlukan pembahasan`);
          if (item.tipe === "pg") {
            assert.ok(item.pilihan?.length >= 4, `${label} PG memerlukan 4 pilihan`);
            assert.ok(
              Number.isInteger(item.jawaban) && item.jawaban >= 0 && item.jawaban < item.pilihan.length,
              `${label} PG jawaban di luar pilihan`
            );
          } else {
            assert.ok(item.kunci?.toString().trim(), `${label} isian memerlukan kunci`);
          }
        }
      }
    }
  }
});
