import { useEffect, useState } from "react";
import { catalog as localCatalog } from "../data/catalog.js";

// Coba ambil dari backend Laravel (/api/katalog). Jika gagal atau bentuknya
// tidak valid (mis. server SPA mengembalikan index.html), pakai data lokal.
export async function fetchCatalog() {
  try {
    const res = await fetch("/api/katalog", { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    const data = Array.isArray(json) ? json : json && json.data;
    if (!Array.isArray(data) || data.length === 0) throw new Error("Bentuk data tidak valid");
    return data;
  } catch {
    return localCatalog;
  }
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
