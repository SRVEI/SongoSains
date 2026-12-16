import { useId } from "react";
import { DAFTAR_PERAN } from "../lib/peran.js";

const ikon = {
  student: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <path d="M2 9l10-5 10 5-10 5-10-5z" strokeLinejoin="round" />
      <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" strokeLinecap="round" />
      <path d="M22 9v5" strokeLinecap="round" />
    </svg>
  ),
  teacher: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M7 8h6M7 11h10" strokeLinecap="round" />
    </svg>
  ),
};

export default function RoleSelector({ value, onChange, disabled = false, label = "Daftar sebagai" }) {
  const idLabel = useId();

  return (
    <div>
      <span id={idLabel} className="mb-2 block font-medium">
        {label}
      </span>
      <div role="radiogroup" aria-labelledby={idLabel} className="grid grid-cols-2 gap-3 sm:gap-4">
        {DAFTAR_PERAN.map((peran) => {
          const aktif = value === peran.nilai;
          return (
            <button
              key={peran.nilai}
              type="button"
              role="radio"
              aria-checked={aktif}
              disabled={disabled}
              onClick={() => onChange(peran.nilai)}
              className={`relative flex items-center gap-3 rounded-2xl border p-3 text-left transition-all sm:p-4 ${
                aktif
                  ? "border-cyan bg-cyan/10 text-white shadow-[0_0_0_1px_#22e6ff]"
                  : "border-line bg-raised text-white/80 hover:border-white/40"
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                  aktif ? "border-cyan/60 bg-cyan/15 text-cyan" : "border-line bg-ink text-white/70"
                }`}
              >
                {ikon[peran.nilai]}
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{peran.label}</span>
                <span className="block text-xs leading-snug text-white/60">{peran.deskripsi}</span>
              </span>
              <span
                aria-hidden="true"
                className={`absolute right-3 top-3 flex h-4 w-4 items-center justify-center rounded-full border ${
                  aktif ? "border-cyan bg-cyan text-ink" : "border-line"
                }`}
              >
                {aktif && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3 w-3">
                    <path d="M5 12l5 5 9-9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
