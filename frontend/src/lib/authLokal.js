// Mode akun lokal: cadangan agar Masuk/Daftar/Profil tetap berfungsi saat
// backend Laravel tidak terjangkau (mis. tunnel laptop mati). Backend tetap
// sumber utama — modul ini hanya dipakai bila permintaan API gagal karena
// jaringan/server tidak tersedia. Data tersimpan di localStorage perangkat
// ini saja dan tidak menggantikan backend permanen.
const KUNCI_PENGGUNA = "songosains:users-lokal";
const KUNCI_PERMINTAAN = "songosains:permintaan-peran-lokal";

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

// Format baru: pbkdf2$<iterasi>$<salt hex>$<hash hex>. Hash lama (SHA-256 polos,
// 64 karakter hex tanpa salt) tetap bisa diverifikasi lalu ditingkatkan saat masuk.
const ITERASI_PBKDF2 = 600000;

function keHeks(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function dariHeks(heks) {
  return Uint8Array.from(heks.match(/../g).map((b) => parseInt(b, 16)));
}

async function turunkanKunci(password, salt, iterasi) {
  const bahan = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(password)),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bit = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: iterasi },
    bahan,
    256
  );
  return new Uint8Array(bit);
}

function samaWaktuTetap(a, b) {
  if (a.length !== b.length) return false;
  let selisih = 0;
  for (let i = 0; i < a.length; i += 1) selisih |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return selisih === 0;
}

export async function hashKataSandiBaru(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await turunkanKunci(password, salt, ITERASI_PBKDF2);
  return `pbkdf2$${ITERASI_PBKDF2}$${keHeks(salt)}$${keHeks(hash)}`;
}

// Mengembalikan { cocok, perluUpgrade }. perluUpgrade true bila hash tersimpan
// masih format lama atau memakai iterasi lebih rendah dari standar saat ini.
export async function verifikasiKataSandi(password, tersimpan) {
  if (typeof tersimpan !== "string") return { cocok: false, perluUpgrade: false };

  if (tersimpan.startsWith("pbkdf2$")) {
    const [, iterasiTeks, saltHeks, hashHeks] = tersimpan.split("$");
    const iterasi = Number(iterasiTeks);
    const valid =
      Number.isInteger(iterasi) &&
      iterasi > 0 &&
      iterasi <= 10000000 &&
      /^([0-9a-f]{2})+$/.test(saltHeks ?? "") &&
      /^([0-9a-f]{2})+$/.test(hashHeks ?? "");
    if (!valid) return { cocok: false, perluUpgrade: false };

    const hitung = keHeks(await turunkanKunci(password, dariHeks(saltHeks), iterasi));
    const cocok = samaWaktuTetap(hitung, hashHeks);
    return { cocok, perluUpgrade: cocok && iterasi < ITERASI_PBKDF2 };
  }

  const cocok = samaWaktuTetap(await hashKataSandi(password), tersimpan);
  return { cocok, perluUpgrade: cocok };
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

// Mode lokal tidak punya akun administrator bawaan: hak admin hanya ada di
// backend agar kredensial tidak pernah ikut terkirim ke browser.
export function semuaPenggunaLokal() {
  const pengguna = bacaJSON(KUNCI_PENGGUNA, null);
  if (!Array.isArray(pengguna)) {
    tulisJSON(KUNCI_PENGGUNA, []);
    return [];
  }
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
  const semua = semuaPenggunaLokal();
  const pengguna = semua.find(
    (item) => item.email === String(email).trim().toLowerCase()
  );
  const hasil = pengguna
    ? await verifikasiKataSandi(password, pengguna.passHash)
    : { cocok: false, perluUpgrade: false };
  if (!pengguna || !hasil.cocok) {
    throw galat(401, "Email atau kata sandi salah.");
  }
  if (hasil.perluUpgrade) {
    pengguna.passHash = await hashKataSandiBaru(password);
    simpanPenggunaLokal(semua);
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
    passHash: await hashKataSandiBaru(password),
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
