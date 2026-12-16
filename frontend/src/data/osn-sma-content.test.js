import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchOsnSilabus, osnSilabus } from "./osn-silabus.js";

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
