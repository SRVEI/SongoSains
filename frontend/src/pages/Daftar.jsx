import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { labelStatusPeran, perluAjukanPeran } from "../lib/peran.js";
import usePageTitle from "../lib/usePageTitle.js";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised px-5 py-3 text-lg outline-none transition-colors focus:border-cyan";

const errorClass =
  "rounded-2xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-red-200";

export default function Daftar() {
  usePageTitle("Daftar");
  const { user, memuat, daftar } = useAuth();
  const navigate = useNavigate();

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
      await daftar(nama.trim(), email.trim(), password, konfirmasi);
      // Akun dasar sudah dibuat. Lanjutkan ke formulir permintaan peran
      // yang akan diteruskan ke admin lewat kontak chat.
      navigate("/minta-peran", {
        replace: true,
        state: { nama: nama.trim(), email: email.trim(), dariDaftar: true },
      });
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
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_5px_0_0_#38e8ff] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden flex-col justify-between gap-8 border-r border-line bg-raised p-10 lg:flex">
          <div>
            <span className="inline-flex rounded-full border border-green/50 bg-green/10 px-3 py-1 text-sm text-green">
              Pendaftaran publik
            </span>
            <h2 className="mt-6 text-3xl font-medium leading-tight">
              Buat akun dasar, lalu pilih <span className="text-green">peranmu</span> lewat admin.
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              Siapa pun bisa mendaftar. Setelah akun dibuat, ajukan peran Siswa atau Guru melalui
              kontak chat admin agar peran dan data sekolahmu diverifikasi.
            </p>
          </div>
          <ol className="space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-green">
                1
              </span>
              Isi nama, email, dan kata sandi untuk membuat akun.
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-cyan">
                2
              </span>
              Ajukan peran Siswa atau Guru beserta nama sekolah.
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-pink">
                3
              </span>
              Khusus Guru, lengkapi NPSN sekolah. Admin akan menghubungimu lewat chat.
            </li>
          </ol>
        </aside>

        <div className="p-7 sm:p-10">
          <h1 className="greenhead inline-block text-3xl font-medium">Daftar</h1>
          <p className="mt-4 mb-8 text-white/70">
            Buat akun untuk menyinkronkan skor kuis dan tryout lintas perangkat. Peran akun diatur
            admin melalui kontak chat.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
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
              {loading ? "Memproses..." : "Daftar sekarang"}
            </button>
          </form>

          <p className="mt-6 text-white/70">
            Sudah punya akun?{" "}
            <Link to="/masuk" className="text-white underline underline-offset-4 hover:text-cyan">
              Masuk di sini
            </Link>
          </p>
          <p className="mt-2 text-sm text-white/50">
            Setelah mendaftar, kamu akan diarahkan ke formulir permintaan peran ke admin.
          </p>
        </div>
      </div>
    </section>
  );
}
