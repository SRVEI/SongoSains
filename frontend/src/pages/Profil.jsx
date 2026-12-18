import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { apiFetch, getToken } from "../lib/api.js";
import {
  adalahTokenLokal,
  backendTidakTersedia,
  daftarPermintaanLokal,
  ubahPermintaanLokal,
} from "../lib/authLokal.js";
import { labelPeran, labelStatusPeran, perluAjukanPeran } from "../lib/peran.js";
import usePageTitle from "../lib/usePageTitle.js";

function BarisData({ label, nilai }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line/40 py-3 last:border-0">
      <span className="text-sm text-white/60">{label}</span>
      <span className="font-medium">{nilai?.trim() ? nilai : "—"}</span>
    </div>
  );
}

// Panel khusus admin: daftar permintaan peran yang menunggu, lengkap dengan
// tombol setujui/tolak. Persetujuan langsung menerapkan peran dan data
// sekolah ke akun pemohon (diurus backend).
function PanelAdminPeran() {
  const [daftar, setDaftar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");
  const [sukses, setSukses] = useState("");
  const [diproses, setDiproses] = useState("");
  const [modeLokal, setModeLokal] = useState(false);

  const muat = useCallback(async () => {
    setMemuat(true);
    setError("");
    try {
      const data = await apiFetch("/api/role-requests?status=pending");
      setModeLokal(false);
      setDaftar(data.role_requests ?? data.data ?? []);
    } catch (err) {
      if (backendTidakTersedia(err)) {
        // Backend mati: tampilkan permintaan yang tersimpan di perangkat ini.
        setModeLokal(true);
        setDaftar(daftarPermintaanLokal("pending"));
      } else {
        setError(err.message);
      }
    } finally {
      setMemuat(false);
    }
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  async function ubahStatus(permintaan, status) {
    setDiproses(String(permintaan.id));
    setError("");
    setSukses("");

    const prosesLokal = async () => {
      ubahPermintaanLokal(permintaan.id, status);
      setSukses(
        status === "approved"
          ? `Peran ${labelPeran(permintaan.role)} untuk ${permintaan.name} disetujui.`
          : `Permintaan ${permintaan.name} ditolak.`
      );
      await muat();
    };

    try {
      if (modeLokal || adalahTokenLokal(getToken())) {
        await prosesLokal();
        return;
      }
      const data = await apiFetch(`/api/role-requests/${permintaan.id}`, {
        method: "PATCH",
        body: { status },
      });
      setSukses(
        data.message ||
          (status === "approved"
            ? `Peran ${labelPeran(permintaan.role)} untuk ${permintaan.name} disetujui.`
            : `Permintaan ${permintaan.name} ditolak.`)
      );
      await muat();
    } catch (err) {
      if (backendTidakTersedia(err)) {
        await prosesLokal();
      } else {
        setError(err.message);
      }
    } finally {
      setDiproses("");
    }
  }

  return (
    <section id="admin-peran" className="mt-8 rounded-[28px] border border-pink/40 bg-surface p-6 sm:p-8" aria-labelledby="judul-admin-peran">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="judul-admin-peran" className="text-2xl font-medium">
          Kelola Permintaan Peran <span className="text-pink">(Admin)</span>
        </h2>
        <button type="button" onClick={muat} disabled={memuat} className="btn-secondary px-4 py-2 text-sm disabled:opacity-60">
          {memuat ? "Memuat…" : "Muat ulang"}
        </button>
      </div>
      <p className="mt-2 text-sm text-white/70">
        Setujui untuk langsung menerapkan peran, nama sekolah, dan NPSN ke akun pemohon; tolak bila
        datanya tidak valid. Pemohon dihubungi lewat kontak chat yang mereka cantumkan.
      </p>
      {modeLokal && (
        <p role="status" className="mt-3 rounded-2xl border border-pink/50 bg-pink/10 px-4 py-3 text-sm text-pink">
          Server sedang tidak terjangkau — kamu memakai mode lokal. Permintaan dan persetujuan
          tersimpan di perangkat ini saja.
        </p>
      )}

      {sukses && (
        <p role="status" className="mt-4 rounded-2xl border border-green/50 bg-green/10 px-4 py-3 text-sm text-green">
          {sukses}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 rounded-2xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      {memuat ? (
        <p className="mt-6 text-white/70">Memuat permintaan peran…</p>
      ) : daftar.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-line bg-raised px-4 py-6 text-center text-white/70">
          Tidak ada permintaan peran yang menunggu.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {daftar.map((permintaan) => (
            <li key={permintaan.id} className="rounded-2xl border border-line bg-raised p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{permintaan.name}</p>
                  <p className="text-sm text-white/60">{permintaan.email}</p>
                </div>
                <span className="rounded-full border border-cyan/50 bg-cyan/10 px-3 py-0.5 text-sm text-cyan">
                  {labelPeran(permintaan.role)}
                </span>
              </div>
              <dl className="mt-3 grid gap-1 text-sm text-white/80 sm:grid-cols-2">
                <div>Sekolah: <span className="font-medium">{permintaan.school_name ?? "—"}</span></div>
                <div>NPSN: <span className="font-medium">{permintaan.school_npsn ?? "—"}</span></div>
                <div>Kontak chat: <span className="font-medium">{permintaan.chat_contact}</span></div>
                <div>Status: <span className="font-medium">{permintaan.status}</span></div>
              </dl>
              {permintaan.message?.trim() && (
                <p className="mt-2 text-sm text-white/60">Pesan: {permintaan.message}</p>
              )}
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={diproses === String(permintaan.id)}
                  onClick={() => ubahStatus(permintaan, "approved")}
                  className="btn-primary px-4 py-2 text-sm disabled:opacity-60"
                >
                  {diproses === String(permintaan.id) ? "Memproses…" : "Setujui peran"}
                </button>
                <button
                  type="button"
                  disabled={diproses === String(permintaan.id)}
                  onClick={() => ubahStatus(permintaan, "rejected")}
                  className="btn-secondary px-4 py-2 text-sm disabled:opacity-60"
                >
                  Tolak
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function Profil() {
  usePageTitle("Profil");
  const { user, memuat, keluar } = useAuth();
  const navigate = useNavigate();

  async function handleKeluar() {
    await keluar();
    navigate("/", { replace: true });
  }

  if (memuat) {
    return <p className="container-page py-16 text-center">Memeriksa sesi…</p>;
  }

  if (!user) {
    return (
      <section className="container-page py-16 text-center">
        <h1 className="greenhead inline-block text-3xl font-medium">Kamu belum masuk</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">
          Masuk untuk melihat profil, status peran, dan data sekolah akunmu.
        </p>
        <Link to="/masuk" className="btn-primary mt-8">
          Masuk
        </Link>
      </section>
    );
  }

  const inisial = (user.name ?? "?").trim().charAt(0).toUpperCase() || "?";
  const adalahAdmin = user.role === "admin" && !adalahTokenLokal(getToken());

  return (
    <section className="container-page py-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center gap-5 rounded-[28px] border border-line bg-surface p-6 shadow-[0_5px_0_0_#22e6ff] sm:p-8">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-green text-2xl font-semibold text-ink" aria-hidden="true">
            {inisial}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-3xl font-medium">{user.name}</h1>
            <p className="mt-1 truncate text-white/70">{user.email}</p>
          </div>
          <span className="rounded-full border border-cyan/50 bg-cyan/10 px-3 py-1 text-sm text-cyan">
            {labelStatusPeran(user)}
          </span>
        </div>

        <div className="mt-8 rounded-[28px] border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-medium">Data akun</h2>
          <div className="mt-2">
            <BarisData label="Nama" nilai={user.name} />
            <BarisData label="Email" nilai={user.email} />
            <BarisData label="Peran" nilai={labelPeran(user.role)} />
            <BarisData label="Status peran" nilai={user.role_status ?? "active"} />
            <BarisData label="Nama sekolah" nilai={user.school_name} />
            <BarisData label="NPSN sekolah" nilai={user.school_npsn} />
            <BarisData label="Status akun" nilai={user.aktif === false ? "Nonaktif" : "Aktif"} />
            <BarisData
              label="Sumber akun"
              nilai={adalahTokenLokal(getToken()) ? "Lokal — perangkat ini" : "Server SongoSains"}
            />
          </div>
        </div>

        {perluAjukanPeran(user) && (
          <div className="mt-6 rounded-[28px] border border-pink/50 bg-pink/10 p-6 sm:p-8" role="status">
            <h2 className="text-xl font-medium text-pink">Peranmu belum aktif</h2>
            <p className="mt-2 text-white/80">
              Akunmu sudah dibuat, tetapi peran Siswa/Guru ditetapkan admin setelah permintaan lewat
              kontak chat diverifikasi. Lengkapi nama sekolah — khusus Guru juga NPSN sekolah.
            </p>
            <Link to="/minta-peran" state={{ dariProfil: true }} className="btn-primary mt-4">
              Ajukan peran ke admin
            </Link>
          </div>
        )}

        {!adalahAdmin && !perluAjukanPeran(user) && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link to="/osn" className="rounded-[28px] border border-line bg-surface p-6 transition-colors hover:border-cyan/60">
              <h2 className="text-lg font-medium text-cyan">Materi & tryout OSN</h2>
              <p className="mt-1 text-sm text-white/70">Konsep inti dengan ilustrasi, contoh soal, dan pembahasan untuk semua bidang.</p>
            </Link>
            <Link to="/katalog/smp" className="rounded-[28px] border border-line bg-surface p-6 transition-colors hover:border-green/60">
              <h2 className="text-lg font-medium text-green">Katalog belajar</h2>
              <p className="mt-1 text-sm text-white/70">Lanjutkan belajar SMP/SMA dan sinkronkan skormu lintas perangkat.</p>
            </Link>
          </div>
        )}

        {adalahAdmin && <PanelAdminPeran />}

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={handleKeluar} className="btn-secondary">
            Keluar dari akun
          </button>
          <Link to="/" className="btn-primary">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
