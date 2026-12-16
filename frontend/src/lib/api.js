import { useEffect, useState } from "react";
import { catalog as localCatalog } from "../data/catalog.js";

const TOKEN_KEY = "songosains:token";

// Saat web di-deploy sebagai situs statis (GitHub Pages), "/api" tidak
// menunjuk ke server Laravel. Isi VITE_API_BASE_URL dengan URL backend agar
// permintaan dikirim langsung ke sana. Kosong berarti pakai path relatif
// (proxy Vite saat pengembangan lokal).
const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export function apiUrl(path) {
  if (!API_BASE) return path;
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// Permintaan JSON ke API Laravel. Pesan error dari validasi Laravel
// diteruskan agar bisa ditampilkan apa adanya di form.
export async function apiFetch(path, { method = "GET", body, token = getToken() } = {}) {
  const headers = { Accept: "application/json" };
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(apiUrl(path), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    const error = new Error(
      "Tidak dapat menghubungi server SongoSains. Periksa koneksi internet lalu coba lagi."
    );
    error.status = 0;
    throw error;
  }

  const mentah = await res.text().catch(() => "");
  let data = null;
  if (mentah) {
    try {
      data = JSON.parse(mentah);
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    const firstError =
      data?.errors && Object.values(data.errors).flat().find(Boolean);
    const error = new Error(
      firstError || data?.message || pesanKegagalan(res.status)
    );
    error.status = res.status;
    error.errors = data?.errors ?? null;
    throw error;
  }

  if (data === null) {
    throw new Error(
      "Server tidak mengirim data yang dikenali. Pastikan backend SongoSains aktif dan dapat diakses."
    );
  }

  return data;
}

// 404/405 dari situs statis biasanya berarti frontend belum tersambung ke
// backend, bukan kesalahan kata sandi pengguna.
function pesanKegagalan(status) {
  if (status === 404 || status === 405) {
    return `Layanan akun tidak tersedia di alamat ini (${status}). Versi statis SongoSains belum tersambung ke backend.`;
  }
  return `Permintaan gagal (${status}). Coba lagi sebentar lagi.`;
}

// Satu permintaan dipakai bersama oleh semua komponen. Ini mencegah
// React StrictMode (dev) dan beberapa halaman memicu request ganda.
let catalogRequest = null;

async function loadCatalog() {
  try {
    const res = await fetch(apiUrl("/api/katalog"), { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    const data = Array.isArray(json) ? json : json?.data;
    if (!Array.isArray(data) || data.length === 0) throw new Error("Katalog kosong");
    return data;
  } catch {
    // Backend belum berjalan: pakai data contoh yang ada di src/data/catalog.js.
    return localCatalog;
  }
}

export function fetchCatalog() {
  if (!catalogRequest) catalogRequest = loadCatalog();
  return catalogRequest;
}

let cache = null;

export function useCatalog() {
  const [catalog, setCatalog] = useState(cache);

  useEffect(() => {
    if (cache) return undefined;
    let active = true;
    fetchCatalog().then((data) => {
      cache = data;
      if (active) setCatalog(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return catalog;
}
