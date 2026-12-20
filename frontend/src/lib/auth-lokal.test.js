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
  hashKataSandiBaru,
  masukLokal,
  semuaPenggunaLokal,
  simpanPermintaanLokal,
  tokenLokal,
  ubahPermintaanLokal,
  verifikasiKataSandi,
} = await import("./authLokal.js");

test("mode lokal tidak menyimpan akun administrator bawaan", () => {
  const semua = semuaPenggunaLokal();
  assert.equal(semua.filter((u) => u.role === "admin").length, 0);
});

test("hash kata sandi lokal memakai SHA-256", async () => {
  const hash = await hashKataSandi("rahasia123");
  assert.match(hash, /^[0-9a-f]{64}$/);
});

test("daftar lokal membuat akun pending dan menolak email duplikat", async () => {
  const pengguna = await daftarLokal("Siswa Lokal", "siswa-lokal@example.com", "rahasia123");
  assert.equal(pengguna.role_status, "pending");

  await assert.rejects(
    () => daftarLokal("Duplikat", "siswa-lokal@example.com", "rahasia123"),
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

test("hash baru memakai PBKDF2 dengan salt acak dan terverifikasi", async () => {
  const a = await hashKataSandiBaru("rahasia123");
  const b = await hashKataSandiBaru("rahasia123");
  assert.match(a, /^pbkdf2\$\d+\$[0-9a-f]{32}\$[0-9a-f]{64}$/);
  assert.notEqual(a, b);

  assert.deepEqual(await verifikasiKataSandi("rahasia123", a), { cocok: true, perluUpgrade: false });
  assert.equal((await verifikasiKataSandi("salah", a)).cocok, false);
  assert.equal((await verifikasiKataSandi("rahasia123", "pbkdf2$abc$zz$zz")).cocok, false);
  assert.equal((await verifikasiKataSandi("rahasia123", undefined)).cocok, false);
});

test("hash SHA-256 lama tetap bisa masuk lalu ditingkatkan ke PBKDF2", async () => {
  const lama = await hashKataSandi("sandi-lama-1");
  const semua = semuaPenggunaLokal();
  semua.push({
    id: 424242,
    name: "Pengguna Lama",
    email: "lama@example.com",
    passHash: lama,
    role: "student",
    role_status: "pending",
    aktif: true,
  });
  localStorage.setItem("songosains:users-lokal", JSON.stringify(semua));

  await assert.rejects(() => masukLokal("lama@example.com", "salah"), /salah/);
  assert.equal(
    JSON.parse(localStorage.getItem("songosains:users-lokal")).find((u) => u.id === 424242).passHash,
    lama
  );

  const publik = await masukLokal("lama@example.com", "sandi-lama-1");
  assert.equal(publik.passHash, undefined);

  const tersimpan = JSON.parse(localStorage.getItem("songosains:users-lokal")).find(
    (u) => u.id === 424242
  ).passHash;
  assert.match(tersimpan, /^pbkdf2\$/);
  assert.equal((await masukLokal("lama@example.com", "sandi-lama-1")).email, "lama@example.com");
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
