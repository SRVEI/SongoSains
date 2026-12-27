// Uji modul suara: pemilihan suara bahasa Indonesia dan nada per tokoh.
// Web Speech API di-stub agar perilaku bisa diuji di Node tanpa browser.
import assert from "node:assert/strict";
import test from "node:test";

// Stub minimal window.speechSynthesis sebelum modul dimuat.
const daftarSuara = { isi: [] };
const pendengar = { voiceschanged: [] };
const ujaranTerakhir = {};
globalThis.window = {
  speechSynthesis: {
    getVoices: () => daftarSuara.isi,
    addEventListener: (nama, fn) => {
      (pendengar[nama] ??= []).push(fn);
    },
    removeEventListener: () => {},
    cancel: () => {},
    speak: (u) => {
      Object.assign(ujaranTerakhir, u);
      setTimeout(() => u.onend?.(), 0);
    },
  },
  SpeechSynthesisUtterance: class {
    constructor(teks) {
      this.text = teks;
    }
  },
};

const { nadaTokoh, pilihSuaraIndonesia, adaSuaraIndonesia } = await import("./kartun-suara.js");

test("memilih suara id-ID lebih dulu daripada suara lain", () => {
  daftarSuara.isi = [
    { lang: "en-US", name: "English" },
    { lang: "id-ID", name: "Bahasa Indonesia" },
  ];
  assert.equal(pilihSuaraIndonesia()?.name, "Bahasa Indonesia");
  assert.equal(adaSuaraIndonesia(), true);
});

test("bila tidak ada suara id-ID, pakai suara Melayu lalu suara yang ada", () => {
  daftarSuara.isi = [{ lang: "en-US", name: "English" }, { lang: "ms-MY", name: "Melayu" }];
  assert.equal(pilihSuaraIndonesia()?.lang, "ms-MY");
  assert.equal(adaSuaraIndonesia(), false);

  daftarSuara.isi = [{ lang: "en-US", name: "English" }];
  assert.equal(pilihSuaraIndonesia()?.lang, "en-US");
});

test("nada tiap tokoh berbeda agar terdengar seperti dialog", () => {
  assert.ok(nadaTokoh("rani") > nadaTokoh("bima"));
  assert.ok(nadaTokoh("kucing") > 1);
  assert.ok(nadaTokoh("robot") < 1);
  // Tokoh yang tidak dikenal tetap punya nada aman.
  assert.equal(typeof nadaTokoh("tokoh-baru"), "number");
});
