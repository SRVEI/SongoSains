import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import RoleSelector from "../components/RoleSelector.jsx";
import { useAuth } from "../lib/auth.jsx";
import { labelPeran, PERAN_DEFAULT } from "../lib/peran.js";
import usePageTitle from "../lib/usePageTitle.js";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised px-5 py-3 text-lg outline-none transition-colors focus:border-cyan";

const errorClass =
  "rounded-2xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-red-200";

export default function Daftar() {
  usePageTitle("Daftar");
  const { user, memuat, daftar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [peran, setPeran] = useState(location.state?.peran ?? PERAN_DEFAULT);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");

    if (password !== konfirmasi) {
      setError("Konfirmasi kata sandi tidak sama.");
      return;
    }

    setLoading(true);
    try {
      await daftar(nama.trim(), email.trim(), password, konfirmasi, peran);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (memuat) {
    return <p className="container-page py-16 text-center">Memeriksa sesi...</p>;
  }

  if (user) {
    return (
      <section className="container-page py-16 text-center">
        <h1 className="greenhead inline-block text-3xl font-medium">Kamu sudah masuk</h1>
        <p className="mt-4">
          Sesi aktif sebagai <span className="font-medium">{user.name}</span>
        </p>
        <p className="mt-2">
          <span className="inline-flex rounded-full border border-cyan/50 bg-cyan/10 px-3 py-0.5 text-sm text-cyan">
            Akun {labelPeran(user.role)}
          </span>
        </p>
        <Link to="/" className="btn-primary mt-8">
          Kembali ke beranda
        </Link>
      </section>
    );
  }

  return (
    <section className="container-page py-10">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_5px_0_0_#38e8ff] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden flex-col justify-between gap-8 border-r border-line bg-raised p-10 lg:flex">
          <div>
            <span className="inline-flex rounded-full border border-green/50 bg-green/10 px-3 py-1 text-sm text-green">
              Buat akun gratis
            </span>
            <h2 className="mt-6 text-3xl font-medium leading-tight">
              Pilih peranmu, mulai <span className="text-green">belajar</span> atau{" "}
              <span className="text-cyan">mengajar</span>.
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              Akun siswa dan guru menggunakan alur yang sama, dengan peran yang tersimpan di profil.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-medium text-green">Siswa</p>
              <p className="mt-1 text-white/60">Latihan soal, tryout, dan progres belajar.</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-medium text-cyan">Guru</p>
              <p className="mt-1 text-white/60">Akses materi dan referensi kelas.</p>
            </div>
          </div>
        </aside>

        <div className="p-7 sm:p-10">
          <h1 className="greenhead inline-block text-3xl font-medium">Daftar</h1>
          <p className="mt-4 mb-8 text-white/70">
            Buat akun untuk menyinkronkan skor kuis dan tryout lintas perangkat.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <RoleSelector value={peran} onChange={setPeran} disabled={loading} label="Daftar sebagai" />

            <div>
              <label htmlFor="nama" className="mb-2 block font-medium">
                Nama
              </label>
              <input
                id="nama"
                type="text"
                autoComplete="name"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block font-medium">
                Kata sandi
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
              <p className="mt-1 text-sm text-white/50">Minimal 8 karakter.</p>
            </div>
            <div>
              <label htmlFor="konfirmasi" className="mb-2 block font-medium">
                Ulangi kata sandi
              </label>
              <input
                id="konfirmasi"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={konfirmasi}
                onChange={(e) => setKonfirmasi(e.target.value)}
                className={inputClass}
              />
            </div>

            {error && (
              <p role="alert" className={errorClass}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full disabled:opacity-60" disabled={loading}>
              {loading ? "Memproses..." : `Daftar sebagai ${labelPeran(peran)}`}
            </button>
          </form>

          <p className="mt-6 text-white/70">
            Sudah punya akun?{" "}
            <Link
              to="/masuk"
              state={{ peran }}
              className="text-white underline underline-offset-4 hover:text-cyan"
            >
              Masuk di sini
            </Link>
          </p>
          <p className="mt-2 text-white/70">
            Butuh akun {labelPeran(peran)} dari admin?{" "}
            <Link
              to="/minta-peran"
              state={{ peran, nama, email }}
              className="text-white underline underline-offset-4 hover:text-cyan"
            >
              Minta lewat kontak chat
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
