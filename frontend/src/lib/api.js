import { useEffect, useState } from "react";
import { catalog as localCatalog } from "../data/catalog.js";

const TOKEN_KEY = "songosains:token";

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

  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const firstError =
      data?.errors && Object.values(data.errors).flat().find(Boolean);
    const error = new Error(firstError || data?.message || `Permintaan gagal (${res.status})`);
    error.status = res.status;
    error.errors = data?.errors ?? null;
    throw error;
  }

  return data;
}

// Satu permintaan dipakai bersama oleh semua komponen. Ini mencegah
// React StrictMode (dev) dan beberapa halaman memicu request ganda.
let catalogRequest = null;

async function loadCatalog() {
  try {
    const res = await fetch("/api/katalog", { headers: { Accept: "application/json" } });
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
