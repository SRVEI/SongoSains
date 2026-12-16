import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch, getToken, setToken } from "./api.js";
import { setPemilikSkor, sinkronkanSkor } from "./scores.js";

const AuthContext = createContext(null);

// Menyimpan token Sanctum di localStorage dan memuat profil pemiliknya.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [memuat, setMemuat] = useState(() => Boolean(getToken()));
  const [syncError, setSyncError] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const saatGagal = (event) => setSyncError(event.detail);
    const saatSesiHabis = () => {
      setUser(null);
      setPemilikSkor(null);
      setAuthError("Sesi akun berakhir. Silakan masuk kembali.");
    };
    window.addEventListener("songosains:sync-error", saatGagal);
    window.addEventListener("songosains:session-expired", saatSesiHabis);
    return () => {
      window.removeEventListener("songosains:sync-error", saatGagal);
      window.removeEventListener("songosains:session-expired", saatSesiHabis);
    };
  }, []);

  useEffect(() => {
    if (!getToken()) {
      setPemilikSkor(null);
      return;
    }
    let active = true;
    apiFetch("/api/me")
      .then((data) => {
        if (!active) return;
        setAuthError("");
        const pengguna = data.user ?? data;
        setPemilikSkor(pengguna.id);
        setUser(pengguna);
      })
      .catch((error) => {
        if (error.status === 401) {
          setToken(null);
          setPemilikSkor(null);
        }
        if (active) {
          setUser(null);
          if (error.status !== 401) {
            setAuthError("Sesi tidak dapat diverifikasi. Periksa koneksi lalu masuk kembali.");
          }
        }
      })
      .finally(() => active && setMemuat(false));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    sinkronkanSkor(user.id).catch((error) => {
      if (!active) return;
      if (error.status === 401) {
        setToken(null);
        setPemilikSkor(null);
        setUser(null);
        setAuthError("Sesi akun berakhir. Silakan masuk kembali.");
      } else {
        setSyncError(error.message);
      }
    });
    return () => {
      active = false;
    };
  }, [user?.id]);

  async function masuk(email, password, role = "student") {
    const data = await apiFetch("/api/login", {
      method: "POST",
      body: { email, password, role, device_name: "web" },
      token: null,
    });
    setToken(data.token);
    setPemilikSkor(data.user.id);
    setAuthError("");
    setSyncError("");
    setUser(data.user);
    return data.user;
  }

  async function daftar(nama, email, password, konfirmasi, role = "student") {
    const data = await apiFetch("/api/register", {
      method: "POST",
      body: {
        name: nama,
        email,
        password,
        password_confirmation: konfirmasi,
        role,
        device_name: "web",
      },
      token: null,
    });
    setToken(data.token);
    setPemilikSkor(data.user.id);
    setAuthError("");
    setSyncError("");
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
      setPemilikSkor(null);
      setUser(null);
    }
  }

  const value = useMemo(
    () => ({
      user,
      memuat,
      syncError,
      authError,
      clearErrors: () => {
        setSyncError("");
        setAuthError("");
      },
      masuk,
      daftar,
      keluar,
    }),
    [user, memuat, syncError, authError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
