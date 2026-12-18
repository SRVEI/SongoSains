import assert from "node:assert/strict";
import { before, test } from "node:test";
import { fetchOsnSilabus, muatSemuaDetailLokal, osnSilabus } from "./osn-silabus.js";

before(async () => {
  await muatSemuaDetailLokal();
});

const modulWajib = {
  biologi: [
    "sel-dan-molekul",
    "genetika",
    "fisiologi-tumbuhan",
    "fisiologi-hewan",
    "ekologi",
    "evolusi",
  ],
  astronomi: [
    "tata-surya",
    "bintang",
    "galaksi",
    "kosmologi",
    "mekanika-langit",
    "astrofisika",
  ],
};

test("setiap modul OSN di semua bidang memenuhi kelengkapan materi minimum", () => {
  for (const jenjang of ["smp", "sma"]) {
    for (const [bidang, daftar] of Object.entries(osnSilabus[jenjang])) {
      assert.ok(daftar.length > 0, `Bidang ${jenjang}/${bidang} harus memiliki modul`);

      for (const modul of daftar) {
        const label = `${jenjang}/${bidang}/${modul.slug}`;
        assert.ok(modul.ringkas?.trim(), `${label} memerlukan ringkasan`);
        assert.ok(modul.poin?.length >= 5, `${label} memerlukan minimal 5 konsep`);
        assert.ok(modul.rumus?.length >= 3, `${label} memerlukan minimal 3 rumus`);
        assert.ok(modul.tryout?.length >= 3, `${label} memerlukan minimal 3 soal`);
        assert.ok(modul.narasi?.trim(), `${label} memerlukan narasi video`);
        assert.ok(modul.video?.trim(), `${label} memerlukan rekomendasi video`);
        assert.ok(modul.ar, `${label} memerlukan preset AR/3D`);

        for (const poin of modul.poin) {
          assert.ok(
            poin.detail?.trim() && poin.detail.trim().length >= 350,
            `${label}/${poin.istilah} memerlukan penjelasan lengkap minimal 350 karakter`
          );
          assert.ok(
            poin.contohSoal?.soal?.trim(),
            `${label}/${poin.istilah} memerlukan contoh soal`
          );
          assert.ok(
            poin.contohSoal?.jawaban?.trim(),
            `${label}/${poin.istilah} memerlukan jawaban contoh soal`
          );
          assert.ok(
            poin.contohSoal?.pembahasan?.trim(),
            `${label}/${poin.istilah} memerlukan pembahasan contoh soal`
          );
        }

        for (const soal of modul.tryout) {
          assert.ok(Number.isInteger(soal.jawaban), `${label} memiliki indeks jawaban`);
          assert.ok(soal.jawaban >= 0 && soal.jawaban < soal.pilihan.length);
          assert.ok(soal.bahas?.trim(), `${label} memiliki pembahasan soal`);
        }
      }
    }
  }
});

test("silabus Biologi dan Astronomi SMA berisi materi lengkap untuk setiap bab", () => {
  for (const [bidang, slugs] of Object.entries(modulWajib)) {
    const modulBidang = osnSilabus.sma[bidang];
    assert.deepEqual(
      modulBidang.map((modul) => modul.slug),
      slugs,
      `Daftar bab ${bidang} harus sesuai cakupan OSN`
    );

    for (const modul of modulBidang) {
      assert.ok(modul.poin.length >= 5, `${bidang}/${modul.slug} memerlukan minimal 5 konsep`);
      assert.ok(modul.rumus.length >= 3, `${bidang}/${modul.slug} memerlukan minimal 3 rumus`);
      assert.ok(modul.tryout.length >= 3, `${bidang}/${modul.slug} memerlukan minimal 3 soal`);
      assert.ok(modul.narasi, `${bidang}/${modul.slug} memerlukan narasi video`);
      assert.ok(modul.video, `${bidang}/${modul.slug} memerlukan rekomendasi video`);
      assert.ok(modul.ar, `${bidang}/${modul.slug} memerlukan preset AR/3D`);

      for (const soal of modul.tryout) {
        assert.ok(Number.isInteger(soal.jawaban), `${bidang}/${modul.slug} memiliki indeks jawaban`);
        assert.ok(soal.jawaban >= 0 && soal.jawaban < soal.pilihan.length);
        assert.ok(soal.bahas, `${bidang}/${modul.slug} memiliki pembahasan soal`);
      }
    }
  }
});

test("data API OSN yang kosong atau parsial tidak menghapus silabus lokal", async () => {
  const fetchAsli = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({
      sma: {
        biologi: [],
        astronomi: [
          {
            slug: "bintang",
            judul: "Bintang",
            poin: [],
            rumus: [],
            tryout: [],
          },
        ],
      },
    }),
  });

  try {
    const hasil = await fetchOsnSilabus();
    assert.deepEqual(hasil.sma.biologi.map((modul) => modul.slug), modulWajib.biologi);
    assert.deepEqual(hasil.sma.astronomi.map((modul) => modul.slug), modulWajib.astronomi);
    assert.equal(hasil.sma.astronomi[1].poin.length, 5);
    assert.equal(hasil.sma.astronomi[1].tryout.length, 3);
    assert.ok(hasil.sma.astronomi[1].narasi);
  } finally {
    globalThis.fetch = fetchAsli;
  }
});
