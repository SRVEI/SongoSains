import assert from "node:assert/strict";
import { test } from "node:test";
import { osnSilabus } from "./osn-silabus.js";
import { daftarScene, labelGambar, pilihGambar } from "../lib/osnGambar.js";

test("pemilih gambar mengenali kata kunci khas tiap bidang", () => {
  assert.equal(pilihGambar({ bidang: "matematika", istilah: "Segitiga dan garis istimewa" }), "segitiga");
  assert.equal(pilihGambar({ bidang: "matematika", istilah: "Lingkaran" }), "lingkaran");
  assert.equal(pilihGambar({ bidang: "fisika", istilah: "Rangkaian arus searah" }), "listrik");
  assert.equal(pilihGambar({ bidang: "fisika", istilah: "Medan magnet dan gaya Lorentz" }), "magnet");
  assert.equal(pilihGambar({ bidang: "kimia", istilah: "Model atom" }), "atom");
  assert.equal(pilihGambar({ bidang: "biologi", istilah: "Pewarisan Mendel" }), "dna");
  assert.equal(pilihGambar({ bidang: "biologi", istilah: "Organel dan kompartementalisasi" }), "sel");
  assert.equal(pilihGambar({ bidang: "astronomi", istilah: "Orbit dan hukum Kepler" }), "orbit");
  assert.equal(pilihGambar({ bidang: "ekonomi", istilah: "Permintaan, penawaran, dan keseimbangan" }), "kurvaEkonomi");
  assert.equal(pilihGambar({ bidang: "kebumian", istilah: "Tektonik lempeng" }), "bumi");
  assert.equal(pilihGambar({ bidang: "geografi", istilah: "Geomorfologi" }), "peta");
  assert.equal(pilihGambar({ bidang: "informatika", istilah: "Pengurutan" }), "algoritma");
  assert.equal(pilihGambar({ bidang: "ips", istilah: "Hindu-Buddha dan Islam", judul: "Sejarah" }), "timeline");
});

test("setiap konsep inti di semua bidang mendapat ilustrasi yang dikenal", () => {
  const dikenal = new Set(daftarScene());
  assert.ok(dikenal.size >= 25, "jumlah scene ilustrasi memadai");

  for (const jenjang of ["smp", "sma"]) {
    for (const [bidang, daftar] of Object.entries(osnSilabus[jenjang])) {
      for (const modul of daftar) {
        for (const poin of modul.poin) {
          const scene = pilihGambar({ bidang, istilah: poin.istilah, judul: modul.judul });
          assert.ok(dikenal.has(scene), `${jenjang}/${bidang}/${modul.slug}/${poin.istilah} -> ${scene}`);
          assert.ok(labelGambar(scene)?.trim(), `${scene} memerlukan label`);
        }
      }
    }
  }
});
