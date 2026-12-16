import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import usePageTitle from "../lib/usePageTitle.js";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised px-5 py-3 text-lg outline-none";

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
        <h1 className="text-3xl font-medium">Kamu sudah masuk</h1>
        <p className="mt-3">Sesi aktif sebagai {user.name}.</p>
        <Link to="/" className="btn-primary mt-8">Kembali ke beranda</Link>
      </section>
    );
  }

  return (
    <section className="container-page py-10">
      <div className="max-w-lg mx-auto rounded-[45px] border border-line bg-surface p-8 sm:p-10 shadow-[0_5px_0_0_#38e8ff]">
        <h1 className="greenhead inline-block text-3xl font-medium">Daftar</h1>
        <p className="mt-4 mb-8">Buat akun untuk menyinkronkan skor kuis dan tryout lintas perangkat.</p>

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="nama" className="block mb-2 font-medium">Nama</label>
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
            <label htmlFor="email" className="block mb-2 font-medium">Email</label>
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
            <label htmlFor="password" className="block mb-2 font-medium">Kata sandi</label>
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
            <p className="mt-1 text-sm">Minimal 8 karakter.</p>
          </div>
          <div>
            <label htmlFor="konfirmasi" className="block mb-2 font-medium">Ulangi kata sandi</label>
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
            <p role="alert" className="rounded-2xl border border-red-600 bg-red-50 px-4 py-3">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary w-full disabled:opacity-60" disabled={loading}>
            {loading ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="mt-6">
          Sudah punya akun?{" "}
          <Link to="/masuk" className="underline underline-offset-4">Masuk di sini</Link>
        </p>
      </div>
    </section>
  );
}
