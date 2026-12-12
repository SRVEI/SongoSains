import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./auth.jsx";

const STORAGE_KEY = "songosains:progress";
const ProgressContext = createContext(null);

// Kunci unik satu materi, dipakai sebagai key progres dan progres kuis.
export function materiKey(jenjang, mapel, slug) {
  return `${jenjang}/${mapel}/${slug}`;
}

function bacaSemua() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

// Progres disimpan per akun (id user) atau "tamu" jika belum masuk.
export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [semua, setSemua] = useState(bacaSemua);
  const scope = user ? `user-${user.id}` : "tamu";
  const data = semua[scope] ?? {};

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(semua));
  }, [semua]);

  // Ikuti perubahan dari tab lain.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY) setSemua(bacaSemua());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const ubah = (key, hitung) =>
    setSemua((prev) => {
      const scopeData = prev[scope] ?? {};
      const sekarang = scopeData[key] ?? {};
      return {
        ...prev,
        [scope]: {
          ...scopeData,
          [key]: { ...sekarang, ...hitung(sekarang) },
        },
      };
    });

  function toggleSelesai(key) {
    ubah(key, (sekarang) => ({ selesai: !sekarang.selesai }));
  }

  function setSkor(key, skor) {
    ubah(key, (sekarang) => ({ skor: Math.max(sekarang.skor ?? 0, skor) }));
  }

  function isSelesai(key) {
    return Boolean(data[key]?.selesai);
  }

  function baca(key) {
    return data[key] ?? {};
  }

  // Ringkasan untuk sekumpulan kunci materi.
  function ringkasan(keys) {
    const total = keys.length;
    const selesai = keys.filter((k) => data[k]?.selesai).length;
    const persen = total === 0 ? 0 : Math.round((selesai / total) * 100);
    return { total, selesai, persen };
  }

  const value = useMemo(
    () => ({ data, toggleSelesai, setSkor, isSelesai, baca, ringkasan }),
    [data, scope]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress harus dipakai di dalam ProgressProvider");
  return ctx;
}
