import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import RoleSelector from "../components/RoleSelector.jsx";
import { apiFetch } from "../lib/api.js";
import { labelPeran, PERAN_DEFAULT } from "../lib/peran.js";
import usePageTitle from "../lib/usePageTitle.js";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised px-5 py-3 text-lg outline-none transition-colors focus:border-cyan";

export default function MintaPeran() {
  usePageTitle("Minta Akun");
  const location = useLocation();

  const [peran, setPeran] = useState(location.state?.peran ?? "teacher");
  const [nama, setNama] = useState(location.state?.nama ?? "");
  const [email, setEmail] = useState(location.state?.email ?? "");
  const [kontak, setKontak] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState("");
  const [sukses, setSukses] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setSukses("");
    setLoading(true);
    try {
      const data = await apiFetch("/api/role-requests", {
        method: "POST",
        token: null,
        body: {
          name: nama.trim(),
          email: email.trim(),
          role: peran,
          chat_contact: kontak.trim(),
          message: pesan.trim() || null,
        },
      });
      setSukses(data.message || "Permintaan terkirim. Admin akan menghubungi kamu lewat kontak chat.");
      setKontak("");
      setPesan("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container-page py-10">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_5px_0_0_#38e8ff] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden flex-col justify-between gap-8 border-r border-line bg-raised p-10 lg:flex">
          <div>
            <span className="inline-flex rounded-full border border-pink/50 bg-pink/10 px-3 py-1 text-sm text-pink">
              Bantuan admin
            </span>
            <h2 className="mt-6 text-3xl font-medium leading-tight">
              Minta akun <span className="text-green">Siswa</span> atau{" "}
              <span className="text-cyan">Guru</span> ke admin.
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              Isi data dan kontak chat aktif. Admin akan menghubungimu lewat kontak tersebut untuk
              membantu pembuatan atau perubahan peran akun.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
              Cocok jika akunmu sudah ada tetapi perannya perlu diubah.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
              Tulis kontak WhatsApp atau Telegram yang bisa dihubungi.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
              Permintaan yang sama tidak perlu dikirim berulang.
            </li>
          </ul>
        </aside>

        <div className="p-7 sm:p-10">
          <h1 className="greenhead inline-block text-3xl font-medium">Minta Akun</h1>
          <p className="mt-4 mb-8 text-white/70">
            Ajukan permintaan akun {labelPeran(peran)} ke admin beserta kontak chat.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <RoleSelector value={peran} onChange={setPeran} disabled={loading} label="Peran yang diminta" />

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
                Email akun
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
              <label htmlFor="kontak" className="mb-2 block font-medium">
                Kontak chat
              </label>
              <input
                id="kontak"
                type="text"
                required
                placeholder="Contoh: 0812xxxx atau @username Telegram"
                value={kontak}
                onChange={(e) => setKontak(e.target.value)}
                className={inputClass}
              />
              <p className="mt-1 text-sm text-white/50">
                Admin akan menghubungi kamu lewat kontak ini.
              </p>
            </div>
            <div>
              <label htmlFor="pesan" className="mb-2 block font-medium">
                Pesan <span className="font-normal text-white/50">(opsional)</span>
              </label>
              <textarea
                id="pesan"
                rows={3}
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                className={inputClass}
                placeholder="Ceritakan singkat kebutuhan akunmu."
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-2xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-red-200"
              >
                {error}
              </p>
            )}
            {sukses && (
              <p
                role="status"
                className="rounded-2xl border border-green/50 bg-green/10 px-4 py-3 text-green"
              >
                {sukses}
              </p>
            )}

            <button type="submit" className="btn-primary w-full disabled:opacity-60" disabled={loading}>
              {loading ? "Mengirim..." : "Kirim Permintaan ke Admin"}
            </button>
          </form>

          <p className="mt-6 text-white/70">
            Sudah punya akun?{" "}
            <Link to="/masuk" state={{ peran }} className="text-white underline underline-offset-4 hover:text-cyan">
              Masuk di sini
            </Link>
          </p>
          <p className="mt-2 text-white/70">
            Ingin daftar langsung?{" "}
            <Link to="/daftar" state={{ peran }} className="text-white underline underline-offset-4 hover:text-cyan">
              Daftar akun
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
