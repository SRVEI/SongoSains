import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import RoleSelector from "../components/RoleSelector.jsx";
import { apiFetch } from "../lib/api.js";
import { backendTidakTersedia, simpanPermintaanLokal } from "../lib/authLokal.js";
import { useAuth } from "../lib/auth.jsx";
import { labelPeran, PERAN_DEFAULT } from "../lib/peran.js";
import usePageTitle from "../lib/usePageTitle.js";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised px-5 py-3 text-lg outline-none transition-colors focus:border-cyan";

export default function MintaPeran() {
  usePageTitle("Minta Peran");
  const location = useLocation();
  const { user } = useAuth();
  const dariDaftar = Boolean(location.state?.dariDaftar);

  const [peran, setPeran] = useState(location.state?.peran ?? PERAN_DEFAULT);
  const [nama, setNama] = useState(location.state?.nama ?? user?.name ?? "");
  const [email, setEmail] = useState(location.state?.email ?? user?.email ?? "");
  const [sekolah, setSekolah] = useState(user?.school_name ?? "");
  const [npsn, setNpsn] = useState(user?.school_npsn ?? "");
  const [kontak, setKontak] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState("");
  const [sukses, setSukses] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setSukses("");

    if (!user) {
      setError("Masuk atau daftar akun terlebih dahulu sebelum mengajukan peran.");
      return;
    }

    if (peran === "teacher" && !npsn.trim()) {
      setError("NPSN sekolah wajib diisi untuk peran Guru.");
      return;
    }

    const namaAktif = user.name || nama.trim();
    const emailAktif = user.email || email.trim();

    setLoading(true);
    try {
      const data = await apiFetch("/api/role-requests", {
        method: "POST",
        body: {
          role: peran,
          school_name: sekolah.trim(),
          school_npsn: peran === "teacher" ? npsn.trim() : null,
          chat_contact: kontak.trim(),
          message: pesan.trim() || null,
        },
      });
      setSukses(data.message || "Permintaan peran terkirim. Admin akan menghubungi kamu lewat kontak chat.");
      setKontak("");
      setPesan("");
    } catch (err) {
      if (!backendTidakTersedia(err)) {
        setError(err.message);
        return;
      }
      // Backend tidak terjangkau: simpan permintaan di perangkat ini agar
      // tetap bisa diproses admin dari mode lokal.
      try {
        simpanPermintaanLokal({
          name: namaAktif,
          email: emailAktif,
          role: peran,
          school_name: sekolah.trim(),
          school_npsn: peran === "teacher" ? npsn.trim() : null,
          chat_contact: kontak.trim(),
          message: pesan.trim() || null,
        });
        setSukses("Server sedang tidak terjangkau. Permintaan peran tersimpan di perangkat ini dan bisa diproses admin dari mode lokal.");
        setKontak("");
        setPesan("");
      } catch (err2) {
        setError(err2.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container-page py-10">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_5px_0_0_#22e6ff] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden flex-col justify-between gap-8 border-r border-line bg-raised p-10 lg:flex">
          <div>
            <span className="inline-flex rounded-full border border-pink/50 bg-pink/10 px-3 py-1 text-sm text-pink">
              Verifikasi peran
            </span>
            <h2 className="mt-6 text-3xl font-medium leading-tight">
              Ajukan peran <span className="text-green">Siswa</span> atau{" "}
              <span className="text-cyan">Guru</span> ke admin.
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              Pendaftaran akun bersifat publik dan global. Peran aktif diberikan admin setelah kamu
              mengirim permintaan melalui kontak chat.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
              Nama sekolah wajib diisi untuk semua peran.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
              Khusus Guru, NPSN sekolah juga wajib diisi.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
              Tulis kontak WhatsApp atau Telegram yang bisa dihubungi admin.
            </li>
          </ul>
        </aside>

        <div className="p-7 sm:p-10">
          <h1 className="greenhead inline-block text-3xl font-medium">Minta Peran</h1>
          <p className="mt-4 mb-6 text-white/70">
            Ajukan peran {labelPeran(peran)} untuk akun {email || "yang sudah terdaftar"} beserta
            nama sekolah dan kontak chat.
          </p>

          {dariDaftar && (
            <p
              role="status"
              className="mb-6 rounded-2xl border border-green/50 bg-green/10 px-4 py-3 text-green"
            >
              Akun berhasil dibuat. Sekarang ajukan peranmu agar admin dapat memverifikasi.
            </p>
          )}

          {!user && (
            <p className="mb-6 rounded-2xl border border-line bg-raised px-4 py-3 text-sm text-white/70">
              Belum punya akun?{" "}
              <Link to="/daftar" className="text-white underline underline-offset-4 hover:text-cyan">
                Daftar sekarang
              </Link>{" "}
              terlebih dahulu, lalu kembali ke halaman ini.
            </p>
          )}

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
              <p className="mt-1 text-sm text-white/50">
                Gunakan email yang sudah terdaftar. Jika belum punya akun, daftar terlebih dahulu.
              </p>
            </div>
            <div>
              <label htmlFor="sekolah" className="mb-2 block font-medium">
                Nama sekolah
              </label>
              <input
                id="sekolah"
                type="text"
                required
                placeholder="Contoh: SMA Negeri 1 Bandung"
                value={sekolah}
                onChange={(e) => setSekolah(e.target.value)}
                className={inputClass}
              />
            </div>
            {peran === "teacher" && (
              <div>
                <label htmlFor="npsn" className="mb-2 block font-medium">
                  NPSN sekolah
                </label>
                <input
                  id="npsn"
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="Contoh: 20219345"
                  value={npsn}
                  onChange={(e) => setNpsn(e.target.value)}
                  className={inputClass}
                />
                <p className="mt-1 text-sm text-white/50">
                  Wajib untuk peran Guru. NPSN adalah nomor pokok sekolah nasional.
                </p>
              </div>
            )}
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
            Sudah punya akun dan peran aktif?{" "}
            <Link to="/masuk" className="text-white underline underline-offset-4 hover:text-cyan">
              Masuk di sini
            </Link>
          </p>
          <p className="mt-2 text-white/70">
            Belum punya akun?{" "}
            <Link to="/daftar" className="text-white underline underline-offset-4 hover:text-cyan">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
