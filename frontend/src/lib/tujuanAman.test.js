import test from "node:test";
import assert from "node:assert/strict";
import { tujuanInternal } from "./tujuanAman.js";

test("menerima path internal", () => {
  assert.equal(tujuanInternal("/profil"), "/profil");
  assert.equal(tujuanInternal("/cari?q=gaya#hasil"), "/cari?q=gaya#hasil");
  assert.equal(tujuanInternal("/"), "/");
});

test("menolak tujuan eksternal atau berbahaya", () => {
  const buruk = [
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "\\\\evil.example",
    "/\tevil.example",
    "/\nevil.example",
    "javascript:alert(1)",
    "evil.example",
  ];
  for (const nilai of buruk) {
    assert.equal(tujuanInternal(nilai), "/", `harus ditolak: ${JSON.stringify(nilai)}`);
  }
});

test("menolak nilai bukan string dan memakai cadangan", () => {
  assert.equal(tujuanInternal(undefined), "/");
  assert.equal(tujuanInternal(null), "/");
  assert.equal(tujuanInternal({ a: 1 }), "/");
  assert.equal(tujuanInternal("", "/profil"), "/profil");
});
