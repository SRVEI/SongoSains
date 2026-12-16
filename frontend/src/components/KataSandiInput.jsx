import { useState } from "react";

const inputClass =
  "w-full rounded-2xl border border-line bg-raised py-3 pl-5 pr-28 text-lg outline-none transition-colors focus:border-cyan";

// Input kata sandi dengan tombol tampil/sembunyi. Dipakai di halaman Masuk
// dan Daftar agar pengguna bisa memeriksa kata sandi yang diketik.
export default function KataSandiInput({ id, className = "", ...props }) {
  const [tampil, setTampil] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={tampil ? "text" : "password"}
        className={`${inputClass} ${className}`.trim()}
        {...props}
      />
      <button
        type="button"
        onClick={() => setTampil((sebelumnya) => !sebelumnya)}
        aria-label={tampil ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        aria-pressed={tampil}
        aria-controls={id}
        title={tampil ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        className="absolute inset-y-0 right-2 my-auto flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm text-white/70 transition-colors hover:bg-line/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 shrink-0"
        >
          {tampil ? (
            <>
              <path d="M3 3l18 18" />
              <path d="M10.6 6.2A9.9 9.9 0 0 1 12 6c5 0 9 4.5 9 6 0 .7-.8 2-2.2 3.2" />
              <path d="M6.3 7.6C3.9 9.2 3 10.9 3 12c0 1.5 4 6 9 6 1.4 0 2.7-.3 3.8-.8" />
              <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
            </>
          ) : (
            <>
              <path d="M3 12c0-1.5 4-6 9-6s9 4.5 9 6-4 6-9 6-9-4.5-9-6Z" />
              <circle cx="12" cy="12" r="3" />
            </>
          )}
        </svg>
        <span className="hidden sm:inline">{tampil ? "Sembunyikan" : "Tampilkan"}</span>
      </button>
    </div>
  );
}
