import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch, getToken, setToken } from "./api.js";

const AuthContext = createContext(null);

// Menyimpan token Sanctum di localStorage dan memuat profil pemiliknya.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [memuat, setMemuat] = useState(() => Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) return;
    let active = true;
    apiFetch("/api/me")
      .then((data) => active && setUser(data.user ?? data))
      .catch(() => {
        setToken(null);
        if (active) setUser(null);
      })
      .finally(() => active && setMemuat(false));
    return () => {
      active = false;
    };
  }, []);

  async function masuk(email, password) {
    const data = await apiFetch("/api/login", {
      method: "POST",
      body: { email, password },
      token: null,
    });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  async function daftar(nama, email, password, konfirmasi) {
    const data = await apiFetch("/api/register", {
      method: "POST",
      body: {
        name: nama,
        email,
        password,
        password_confirmation: konfirmasi,
        device_name: "web",
      },
      token: null,
    });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  async function keluar() {
    try {
      if (getToken()) await apiFetch("/api/logout", { method: "POST" });
    } catch {
      // Token mungkin sudah kedaluwarsa; tetap bersihkan sesi lokal.
    } finally {
      setToken(null);
      setUser(null);
    }
  }

  const value = useMemo(
    () => ({ user, memuat, masuk, daftar, keluar }),
    [user, memuat]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
