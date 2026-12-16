import assert from "node:assert/strict";
import { test } from "node:test";

// localStorage minimal untuk pengujian node.
const memori = new Map();
globalThis.localStorage = {
  getItem: (kunci) => (memori.has(kunci) ? memori.get(kunci) : null),
  setItem: (kunci, nilai) => memori.set(kunci, String(nilai)),
  removeItem: (kunci) => memori.delete(kunci),
  clear: () => memori.clear(),
};

const {
  adalahTokenLokal,
  backendTidakTersedia,
  daftarLokal,
  daftarPermintaanLokal,
  hashKataSandi,
  masukLokal,
  semuaPenggunaLokal,
  simpanPermintaanLokal,
  tokenLokal,
  ubahPermintaanLokal,
} = await import("./authLokal.js");

test("dua akun administrator bawaan selalu tersedia di penyimpanan lokal", async () => {
  const semua = semuaPenggunaLokal();
  assert.equal(semua.filter((u) => u.role === "admin").length, 2);

  const admin = await masukLokal("bagas.saujana@gmail.com", "Walisongo99*");
  assert.equal(admin.role, "admin");
  assert.equal(admin.role_status, "active");
  assert.ok(!("passHash" in admin), "hash kata sandi tidak boleh bocor ke data publik");

  await assert.rejects(() => masukLokal("bagas.saujana@gmail.com", "salah"), /Email atau kata sandi salah/);
  await assert.rejects(() => masukLokal("tidakada@example.com", "x"), /Email atau kata sandi salah/);
});

test("hash kata sandi cocok dengan hash admin bawaan", async () => {
  assert.equal(
    await hashKataSandi("Walisongo99*"),
    "c3580a19cfd6036be0fb36c74c93afebab72a914e70dbdd9601f7533550b7c10"
  );
});

test("daftar lokal membuat akun pending dan menolak email duplikat", async () => {
  const pengguna = await daftarLokal("Siswa Lokal", "siswa-lokal@example.com", "rahasia123");
  assert.equal(pengguna.role_status, "pending");

  await assert.rejects(
    () => daftarLokal("Duplikat", "siswa-lokal@example.com", "rahasia123"),
    /sudah terdaftar/
  );
  await assert.rejects(
    () => daftarLokal("Duplikat Admin", "kymoura09@gmail.com", "rahasia123"),
    /sudah terdaftar/
  );

  const masuk = await masukLokal("siswa-lokal@example.com", "rahasia123");
  assert.equal(masuk.email, "siswa-lokal@example.com");
});

test("permintaan peran lokal disetujui admin menerapkan peran dan sekolah", async () => {
  const permintaan = simpanPermintaanLokal({
    name: "Siswa Lokal",
    email: "siswa-lokal@example.com",
    role: "teacher",
    school_name: "SMA Negeri 2",
    school_npsn: "20220001",
    chat_contact: "08120000",
    message: null,
  });
  assert.equal(permintaan.status, "pending");
  assert.equal(daftarPermintaanLokal("pending").length, 1);

  ubahPermintaanLokal(permintaan.id, "approved");
  const pengguna = await masukLokal("siswa-lokal@example.com", "rahasia123");
  assert.equal(pengguna.role, "teacher");
  assert.equal(pengguna.role_status, "active");
  assert.equal(pengguna.school_name, "SMA Negeri 2");
  assert.equal(pengguna.school_npsn, "20220001");
  assert.equal(daftarPermintaanLokal("pending").length, 0);

  assert.throws(
    () =>
      simpanPermintaanLokal({
        name: "Hantu",
        email: "belum@example.com",
        role: "student",
        school_name: "X",
        chat_contact: "1",
      }),
    /belum terdaftar/
  );
});

test("deteksi backend tidak tersedia dan token lokal", () => {
  assert.equal(backendTidakTersedia(Object.assign(new Error("x"), { status: 0 })), true);
  assert.equal(backendTidakTersedia(Object.assign(new Error("x"), { status: 405 })), true);
  assert.equal(backendTidakTersedia(Object.assign(new Error("x"), { status: 500 })), true);
  assert.equal(backendTidakTersedia(Object.assign(new Error("x"), { status: 401 })), false);
  assert.equal(backendTidakTersedia(Object.assign(new Error("x"), { status: 422 })), false);

  assert.equal(adalahTokenLokal(tokenLokal(9001)), true);
  assert.equal(adalahTokenLokal("token-sanctum-asli"), false);
  assert.equal(adalahTokenLokal(null), false);
});
