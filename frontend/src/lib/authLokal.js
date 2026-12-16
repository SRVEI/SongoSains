// Mode akun lokal: cadangan agar Masuk/Daftar/Profil tetap berfungsi saat
// backend Laravel tidak terjangkau (mis. tunnel laptop mati). Backend tetap
// sumber utama — modul ini hanya dipakai bila permintaan API gagal karena
// jaringan/server tidak tersedia. Data tersimpan di localStorage perangkat
// ini saja dan tidak menggantikan backend permanen.
const KUNCI_PENGGUNA = "songosains:users-lokal";
const KUNCI_PERMINTAAN = "songosains:permintaan-peran-lokal";

// SHA-256 dari kata sandi awal dua akun administrator bawaan. Kata sandi
// asli tidak disimpan; yang berubah di backend bila password admin diganti
// lewat seeder, di mode lokal kata sandi ini tetap yang berlaku.
const HASH_ADMIN_BAWAAN =
  "c3580a19cfd6036be0fb36c74c93afebab72a914e70dbdd9601f7533550b7c10";

const ADMIN_BAWAAN = [
  { id: 9001, name: "Bagas Saujana", email: "bagas.saujana@gmail.com" },
  { id: 9002, name: "Kymoura09", email: "kymoura09@gmail.com" },
];

export const PREFIX_TOKEN_LOKAL = "lokal:";

export function tokenLokal(userId) {
  return `${PREFIX_TOKEN_LOKAL}${userId}`;
}

export function adalahTokenLokal(token) {
  return typeof token === "string" && token.startsWith(PREFIX_TOKEN_LOKAL);
}

// Kegagalan ini berarti backend tidak bisa dihubungi (bukan kredensial
// salah): jaringan putus (status 0 dari apiFetch), server situs statis
// menjawab 404/405, atau server error 5xx.
export function backendTidakTersedia(error) {
  const status = error?.status;
  return status === 0 || status === 404 || status === 405 || status >= 500;
}

export async function hashKataSandi(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function bacaJSON(kunci, awal) {
  try {
    const data = JSON.parse(localStorage.getItem(kunci) ?? "null");
    return data ?? awal;
  } catch {
    return awal;
  }
}

function tulisJSON(kunci, nilai) {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai));
    return true;
  } catch {
    return false;
  }
}

function akunAdmin(id, name, email) {
  return {
    id,
    name,
    email,
    passHash: HASH_ADMIN_BAWAAN,
    role: "admin",
    role_status: "active",
    school_name: null,
    school_npsn: null,
    aktif: true,
  };
}

// Pastikan dua akun administrator selalu ada di penyimpanan lokal.
export function semuaPenggunaLokal() {
  const pengguna = bacaJSON(KUNCI_PENGGUNA, null);
  if (!Array.isArray(pengguna)) {
    const awal = ADMIN_BAWAAN.map((admin) => akunAdmin(admin.id, admin.name, admin.email));
    tulisJSON(KUNCI_PENGGUNA, awal);
    return awal;
  }
  let berubah = false;
  for (const admin of ADMIN_BAWAAN) {
    if (!pengguna.some((item) => item.email === admin.email)) {
      pengguna.push(akunAdmin(admin.id, admin.name, admin.email));
      berubah = true;
    }
  }
  if (berubah) tulisJSON(KUNCI_PENGGUNA, pengguna);
  return pengguna;
}

function simpanPenggunaLokal(pengguna) {
  tulisJSON(KUNCI_PENGGUNA, pengguna);
}

export function penggunaPublikLokal(pengguna) {
  if (!pengguna) return null;
  const { passHash, ...publik } = pengguna;
  return publik;
}

export function cariPenggunaLokal(id) {
  const pengguna = semuaPenggunaLokal().find((item) => String(item.id) === String(id));
  return penggunaPublikLokal(pengguna);
}

function galat(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

export async function masukLokal(email, password) {
  const pengguna = semuaPenggunaLokal().find(
    (item) => item.email === String(email).trim().toLowerCase()
  );
  if (!pengguna || (await hashKataSandi(password)) !== pengguna.passHash) {
    throw galat(401, "Email atau kata sandi salah.");
  }
  if (pengguna.aktif === false) {
    throw galat(403, "Akun ini dinonaktifkan. Hubungi admin.");
  }
  return penggunaPublikLokal(pengguna);
}

export async function daftarLokal(nama, email, password) {
  const semua = semuaPenggunaLokal();
  const emailBersih = String(email).trim().toLowerCase();
  if (semua.some((item) => item.email === emailBersih)) {
    throw galat(422, "Email sudah terdaftar. Silakan masuk.");
  }
  const pengguna = {
    id: Date.now(),
    name: String(nama).trim(),
    email: emailBersih,
    passHash: await hashKataSandi(password),
    role: "student",
    role_status: "pending",
    school_name: null,
    school_npsn: null,
    aktif: true,
    created_at: new Date().toISOString(),
  };
  semua.push(pengguna);
  simpanPenggunaLokal(semua);
  return penggunaPublikLokal(pengguna);
}

// --- Permintaan peran lokal (dipakai form Minta Peran & panel admin) ---

export function daftarPermintaanLokal(status = "pending") {
  const semua = bacaJSON(KUNCI_PERMINTAAN, []);
  return Array.isArray(semua) ? semua.filter((item) => !status || item.status === status) : [];
}

export function simpanPermintaanLokal(data) {
  const semua = bacaJSON(KUNCI_PERMINTAAN, []);
  const daftar = Array.isArray(semua) ? semua : [];
  const email = String(data.email).trim().toLowerCase();
  if (!semuaPenggunaLokal().some((item) => item.email === email)) {
    throw galat(422, "Email belum terdaftar. Daftar akun dulu, lalu ajukan peran.");
  }
  const lama = daftar.find(
    (item) => item.email === email && item.role === data.role && item.status === "pending"
  );
  if (lama) return lama;

  const permintaan = {
    id: `lokal-${Date.now()}`,
    name: data.name,
    email,
    role: data.role,
    school_name: data.school_name ?? null,
    school_npsn: data.role === "teacher" ? data.school_npsn ?? null : null,
    chat_contact: data.chat_contact,
    message: data.message ?? null,
    status: "pending",
    created_at: new Date().toISOString(),
  };
  daftar.push(permintaan);
  tulisJSON(KUNCI_PERMINTAAN, daftar);
  return permintaan;
}

export function ubahPermintaanLokal(id, status) {
  const daftar = bacaJSON(KUNCI_PERMINTAAN, []);
  const permintaan = (Array.isArray(daftar) ? daftar : []).find(
    (item) => String(item.id) === String(id)
  );
  if (!permintaan) throw galat(404, "Permintaan peran tidak ditemukan.");

  permintaan.status = status;
  tulisJSON(KUNCI_PERMINTAAN, daftar);

  const semua = semuaPenggunaLokal();
  const pengguna = semua.find((item) => item.email === permintaan.email);
  if (pengguna) {
    if (status === "approved") {
      pengguna.role = permintaan.role;
      pengguna.school_name = permintaan.school_name ?? null;
      pengguna.school_npsn =
        permintaan.role === "teacher" ? permintaan.school_npsn ?? null : null;
      pengguna.role_status = "active";
    } else if (status === "rejected") {
      pengguna.role_status = "rejected";
    }
    simpanPenggunaLokal(semua);
  }
  return permintaan;
}
