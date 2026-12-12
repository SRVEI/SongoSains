import { useCallback, useEffect, useState } from "react";

const KEY = "songosains:selesai";

function baca() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function tulis(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // penyimpanan penuh atau diblokir: progres hanya bertahan selama sesi
  }
}

export function useProgress() {
  const [selesai, setSelesai] = useState(baca);

  useEffect(() => {
    const onStorage = (e) => e.key === KEY && setSelesai(baca());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = useCallback((id) => {
    setSelesai((cur) => {
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      tulis(next);
      return next;
    });
  }, []);

  return { selesai, toggle };
}
