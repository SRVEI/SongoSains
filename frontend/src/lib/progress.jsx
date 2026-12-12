import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { apiFetch, getToken } from "./api.js";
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

  // Ambil progres dari server saat pengguna masuk, lalu gabungkan dengan
  // progres lokal (nilai lokal dipakai bila lebih tinggi / sudah selesai).
  const sudahMuat = useRef("");
  useEffect(() => {
    if (!getToken() || sudahMuat.current === scope) return;
    sudahMuat.current = scope;
    apiFetch("/api/progres")
      .then((res) => {
        const dariServer = res?.progres ?? [];
        if (dariServer.length === 0) return;
        setSemua((prev) => {
          const sekarang = prev[scope] ?? {};
          const gabungan = { ...sekarang };
          for (const baris of dariServer) {
            const lokal = sekarang[baris.materi_key] ?? {};
            gabungan[baris.materi_key] = {
              ...lokal,
              selesai: lokal.selesai || baris.selesai,
              skor: Math.max(lokal.skor ?? 0, baris.skor ?? 0) || lokal.skor || baris.skor || undefined,
            };
          }
          return { ...prev, [scope]: gabungan };
        });
      })
      .catch(() => {}); // offline: tetap pakai localStorage
  }, [scope]);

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
      const hasil = { ...sekarang, ...hitung(sekarang) };

      // Simpan juga ke server jika pengguna sudah masuk (api sinkron).
      if (getToken()) {
        apiFetch("/api/progres", {
          method: "PUT",
          body: {
            materi_key: key,
            selesai: Boolean(hasil.selesai),
            skor: typeof hasil.skor === "number" ? hasil.skor : null,
            data: null,
          },
        }).catch(() => {});
      }

      return {
        ...prev,
        [scope]: {
          ...scopeData,
          [key]: hasil,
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
