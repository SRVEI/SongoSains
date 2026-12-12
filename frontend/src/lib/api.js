import { useEffect, useState } from "react";
import { catalog as localCatalog } from "../data/catalog.js";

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

export function useCatalog() {
  const [catalog, setCatalog] = useState(null);

  useEffect(() => {
    let active = true;
    fetchCatalog().then((data) => active && setCatalog(data));
    return () => {
      active = false;
    };
  }, []);

  return catalog;
}
