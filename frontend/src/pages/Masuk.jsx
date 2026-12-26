import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { tujuanInternal } from "../lib/tujuanAman.js";
import KataSandiInput from "../components/KataSandiInput.jsx";
import { useAuth } from "../lib/auth.jsx";
import { labelStatusPeran, perluAjukanPeran } from "../lib/peran.js";
import usePageTitle from "../lib/usePageTitle.js";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised px-5 py-3 text-lg outline-none transition-colors focus:border-cyan";

const errorClass =
  "rounded-2xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-red-200";

export default function Masuk() {
  usePageTitle("Masuk");
  const { user, memuat, masuk } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const dari = tujuanInternal(location.state?.dari);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await masuk(email.trim(), password);
      navigate(dari, { replace: true });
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
            {labelStatusPeran(user)}
          </span>
        </p>
        {perluAjukanPeran(user) && (
          <p className="mt-4 text-white/70">
            Peranmu belum aktif.{" "}
            <Link to="/minta-peran" className="text-white underline underline-offset-4 hover:text-cyan">
              Ajukan peran ke admin lewat kontak chat
            </Link>
            .
          </p>
        )}
        <Link to="/" className="btn-primary mt-8">
          Kembali ke beranda
        </Link>
      </section>
    );
  }

  return (
    <section className="container-page py-10">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_5px_0_0_#22e6ff] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden flex-col justify-between gap-8 border-r border-line bg-raised p-10 lg:flex">
          <div>
            <span className="inline-flex rounded-full border border-cyan/50 bg-cyan/10 px-3 py-1 text-sm text-cyan">
              Akun SongoSains
            </span>
            <h2 className="mt-6 text-3xl font-medium leading-tight">
              Satu pintu untuk <span className="text-green">siswa</span> dan{" "}
              <span className="text-green">guru</span>.
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              Masuk dengan akunmu. Peran Siswa atau Guru ditetapkan admin setelah permintaan lewat
              kontak chat diverifikasi.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
              Skor kuis dan tryout tersinkron lintas perangkat.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
              Ajukan peran dan data sekolah langsung dari halaman minta peran.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
              Materi OSN dan kurikulum tetap bisa diakses.
            </li>
          </ul>
        </aside>

        <div className="p-7 sm:p-10">
          <h1 className="greenhead inline-block text-3xl font-medium">Masuk</h1>
          <p className="mt-4 mb-8 text-white/70">
            Masuk dengan email dan kata sandi akunmu. Belum memiliki akun? Pilih daftar sekarang.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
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
              <KataSandiInput
                id="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p role="alert" className={errorClass}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full disabled:opacity-60" disabled={loading}>
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <p className="mt-6 text-white/70">
            Belum memiliki akun?{" "}
            <Link to="/daftar" className="text-white underline underline-offset-4 hover:text-cyan">
              Daftar sekarang
            </Link>
          </p>
          <p className="mt-2 text-white/70">
            Sudah punya akun tetapi peran belum aktif?{" "}
            <Link
              to="/minta-peran"
              state={{ dariMasuk: true }}
              className="text-white underline underline-offset-4 hover:text-cyan"
            >
              Minta peran ke admin lewat chat
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
