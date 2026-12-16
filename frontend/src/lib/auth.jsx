import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch, getToken, setToken } from "./api.js";
import {
  adalahTokenLokal,
  backendTidakTersedia,
  cariPenggunaLokal,
  daftarLokal,
  masukLokal,
  PREFIX_TOKEN_LOKAL,
  tokenLokal,
} from "./authLokal.js";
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
    const token = getToken();
    if (!token) {
      setPemilikSkor(null);
      return;
    }
    // Sesi mode lokal: profil dibaca dari penyimpanan perangkat, backend
    // tidak dihubungi (bisa saja sedang mati).
    if (adalahTokenLokal(token)) {
      const pengguna = cariPenggunaLokal(token.slice(PREFIX_TOKEN_LOKAL.length));
      if (pengguna) {
        setPemilikSkor(pengguna.id);
        setUser(pengguna);
      } else {
        setToken(null);
        setPemilikSkor(null);
      }
      setMemuat(false);
      return undefined;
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
    // Skor sesi lokal disimpan di perangkat saja; tidak ada backend untuk
    // disinkronkan, jadi lewati agar tidak memicu error sesi berakhir.
    if (adalahTokenLokal(getToken())) return undefined;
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

  async function masuk(email, password) {
    let data;
    try {
      data = await apiFetch("/api/login", {
        method: "POST",
        body: { email, password, device_name: "web" },
        token: null,
      });
    } catch (error) {
      // Backend tidak terjangkau (mis. tunnel mati): lanjutkan dengan akun
      // lokal di perangkat ini. Kredensial salah dari backend tetap
      // ditampilkan apa adanya, tidak jatuh ke mode lokal.
      if (!backendTidakTersedia(error)) throw error;
      const pengguna = await masukLokal(email, password);
      setToken(tokenLokal(pengguna.id));
      setPemilikSkor(pengguna.id);
      setAuthError("");
      setSyncError("");
      setUser(pengguna);
      return pengguna;
    }
    setToken(data.token);
    setPemilikSkor(data.user.id);
    setAuthError("");
    setSyncError("");
    setUser(data.user);
    return data.user;
  }

  async function daftar(nama, email, password, konfirmasi) {
    let data;
    try {
      data = await apiFetch("/api/register", {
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
    } catch (error) {
      if (!backendTidakTersedia(error)) throw error;
      const pengguna = await daftarLokal(nama, email, password);
      setToken(tokenLokal(pengguna.id));
      setPemilikSkor(pengguna.id);
      setAuthError("");
      setSyncError("");
      setUser(pengguna);
      return pengguna;
    }
    setToken(data.token);
    setPemilikSkor(data.user.id);
    setAuthError("");
    setSyncError("");
    setUser(data.user);
    return data.user;
  }

  async function keluar() {
    try {
      const token = getToken();
      if (token && !adalahTokenLokal(token)) await apiFetch("/api/logout", { method: "POST" });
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
