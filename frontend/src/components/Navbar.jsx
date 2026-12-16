import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { labelStatusPeran, perluAjukanPeran } from "../lib/peran.js";
import Logo from "./Logo.jsx";

const linkClass = "block py-2 hover:underline underline-offset-4";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [katalogOpen, setKatalogOpen] = useState(false);
  const [profilOpen, setProfilOpen] = useState(false);
  const navRef = useRef(null);
  const { pathname, hash } = useLocation();
  const { user, keluar } = useAuth();

  const close = () => {
    setOpen(false);
    setKatalogOpen(false);
    setProfilOpen(false);
  };

  async function handleKeluar() {
    await keluar();
    close();
  }

  // Tutup menu setelah pindah halaman atau pindah anchor.
  useEffect(() => {
    close();
  }, [pathname, hash]);

  // Tutup menu mobile/dropdown saat klik di luar atau tekan Escape.
  useEffect(() => {
    if (!open && !katalogOpen && !profilOpen) return;

    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) close();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, katalogOpen, profilOpen]);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 z-50 w-full bg-ink border-b border-line">
      <div className="container-page flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center py-4">
        <div className="flex items-center justify-between lg:justify-self-start">
          <Link to="/" onClick={close} aria-label="SongoSains">
            <Logo />
          </Link>
          <button
            className="lg:hidden w-8 h-8"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="menu-utama"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        <ul id="menu-utama" className={`${open ? "flex" : "hidden"} lg:flex flex-col lg:flex-row lg:items-center lg:justify-center gap-1 lg:gap-6 xl:gap-8 mt-4 lg:mt-0 text-base xl:text-lg`}>
          <li>
            <NavLink to="/" end onClick={close} className={linkClass}>Beranda</NavLink>
          </li>
          <li className="relative">
            <button
              type="button"
              className={`${linkClass} flex items-center gap-1`}
              aria-expanded={katalogOpen}
              aria-controls="menu-jenjang"
              onClick={() => setKatalogOpen(!katalogOpen)}
            >
              Jenjang
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {katalogOpen && (
              <ul id="menu-jenjang" className="text-center lg:absolute lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:text-center lg:w-44 lg:bg-raised lg:border lg:border-line lg:rounded-2xl lg:p-3 lg:shadow-[0_5px_0_0_#ff4bd8]">
                <li><Link to="/katalog/smp" onClick={close} className={linkClass}>SMP</Link></li>
                <li>
                  <Link to="/osn/smp" onClick={close} className={`${linkClass} text-base opacity-80`}>
                    OSN SMP
                  </Link>
                </li>
                <li><Link to="/katalog/sma" onClick={close} className={linkClass}>SMA</Link></li>
                <li>
                  <Link to="/osn/sma" onClick={close} className={`${linkClass} text-base opacity-80`}>
                    OSN SMA
                  </Link>
                </li>
              </ul>
            )}
          </li>
          <li>
            <Link to="/#fitur" onClick={close} className={linkClass}>Fitur</Link>
          </li>
          <li>
            <NavLink to="/cari" onClick={close} className={linkClass}>Cari</NavLink>
          </li>
          <li>
            <NavLink to="/tentang" onClick={close} className={linkClass}>Tentang Kami</NavLink>
          </li>

          <li className="lg:hidden border-t border-line/20 mt-2 pt-4">
            {user ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex flex-wrap items-center gap-2">
                  Hai, <span className="font-medium">{user.name}</span>
                  <span className="rounded-full border border-cyan/50 bg-cyan/10 px-2 py-0.5 text-xs text-cyan">
                    {labelStatusPeran(user)}
                  </span>
                </span>
                <span className="flex items-center gap-4">
                  <Link to="/profil" onClick={close} className="underline underline-offset-4">
                    Profil
                  </Link>
                  {user.role === "admin" && (
                    <Link to="/profil#admin-peran" onClick={close} className="underline underline-offset-4">
                      Kelola peran
                    </Link>
                  )}
                  {perluAjukanPeran(user) && (
                    <Link to="/minta-peran" onClick={close} className="underline underline-offset-4">
                      Ajukan peran
                    </Link>
                  )}
                  <button type="button" onClick={handleKeluar} className="underline underline-offset-4">
                    Keluar
                  </button>
                </span>
              </div>
            ) : (
              <Link to="/masuk" onClick={close} className="underline underline-offset-4">
                Masuk
              </Link>
            )}
            <Link to="/katalog/smp" onClick={close} className="btn-primary w-full mt-4">
              Mulai Belajar
            </Link>
          </li>
        </ul>

        <div className="hidden xl:flex lg:justify-self-end items-center gap-5">
          {user ? (
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-2"
                aria-expanded={profilOpen}
                aria-controls="menu-profil"
                aria-haspopup="menu"
                onClick={() => setProfilOpen(!profilOpen)}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green font-semibold text-ink" aria-hidden="true">
                  {(user.name ?? "?").trim().charAt(0).toUpperCase() || "?"}
                </span>
                <span className="max-w-32 truncate font-medium">{user.name}</span>
                <span className="rounded-full border border-cyan/50 bg-cyan/10 px-2 py-0.5 text-xs text-cyan">
                  {labelStatusPeran(user)}
                </span>
                <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform ${profilOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {profilOpen && (
                <ul id="menu-profil" role="menu" className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-line bg-raised p-3 shadow-[0_5px_0_0_#ff4bd8]">
                  <li>
                    <Link to="/profil" role="menuitem" onClick={close} className={linkClass}>
                      Profil Saya
                    </Link>
                  </li>
                  {perluAjukanPeran(user) && (
                    <li>
                      <Link to="/minta-peran" role="menuitem" onClick={close} className={linkClass}>
                        Ajukan Peran
                      </Link>
                    </li>
                  )}
                  {user.role === "admin" && (
                    <li>
                      <Link to="/profil#admin-peran" role="menuitem" onClick={close} className={linkClass}>
                        Kelola Permintaan Peran
                      </Link>
                    </li>
                  )}
                  <li className="mt-2 border-t border-line/40 pt-2">
                    <button type="button" role="menuitem" onClick={handleKeluar} className={linkClass}>
                      Keluar
                    </button>
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <Link to="/masuk" className="underline underline-offset-4">
              Masuk
            </Link>
          )}
          <Link to="/katalog/smp" onClick={close} className="btn-secondary px-5 py-2 text-base">
            Mulai Belajar
          </Link>
        </div>
      </div>
    </nav>
  );
}
