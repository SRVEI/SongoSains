import { useEffect, useState } from "react";
import { catalog as localCatalog } from "../data/catalog.js";

// Coba ambil dari backend Laravel (/api/katalog). Jika gagal, pakai data lokal.
export async function fetchCatalog() {
  try {
    const res = await fetch("/api/katalog", { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    return Array.isArray(json) ? json : json.data;
  } catch {
    return localCatalog;
  }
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
