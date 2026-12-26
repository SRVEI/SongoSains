import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { labelStatusPeran, perluAjukanPeran } from "../lib/peran.js";
import Logo from "./Logo.jsx";

const navLinkClass = ({ isActive }) =>
  `rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "bg-raised text-green" : "text-white/80 hover:bg-raised hover:text-white"
  }`;

const dropdownLinkClass =
  "block rounded-xl px-4 py-2.5 text-sm text-white/85 transition-colors hover:bg-green hover:text-ink";

const fiturLinkClass =
  "flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm text-white/85 transition-colors hover:bg-green hover:text-ink";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [fiturOpen, setFiturOpen] = useState(false);
  const [profilOpen, setProfilOpen] = useState(false);
  const navRef = useRef(null);
  const closeTimer = useRef(null);
  const { pathname, hash } = useLocation();
  const { user, memuat, keluar } = useAuth();

  const batalkanTutup = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const closeMenus = () => {
    batalkanTutup();
    setMobileOpen(false);
    setExploreOpen(false);
    setFiturOpen(false);
    setProfilOpen(false);
  };

  // Hanya satu panel menu yang boleh terbuka pada satu waktu.
  const bukaMenu = (target) => {
    batalkanTutup();
    setExploreOpen(target === "explore");
    setFiturOpen(target === "fitur");
    setProfilOpen(target === "profil");
  };

  const toggleMenu = (target) => {
    batalkanTutup();
    setExploreOpen((open) => (target === "explore" ? !open : false));
    setFiturOpen((open) => (target === "fitur" ? !open : false));
    setProfilOpen((open) => (target === "profil" ? !open : false));
  };

  const klikMenu = (target) => {
    const bisaHover = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    if (bisaHover) bukaMenu(target);
    else toggleMenu(target);
  };

  const jadwalkanTutup = () => {
    batalkanTutup();
    closeTimer.current = setTimeout(() => {
      setExploreOpen(false);
      setFiturOpen(false);
      setProfilOpen(false);
      closeTimer.current = null;
    }, 180);
  };

  const masukiMenu = (target) => (event) => {
    if (event.pointerType !== "mouse") return;
    bukaMenu(target);
  };

  const tinggalkanMenu = (event) => {
    if (event.pointerType !== "mouse") return;
    jadwalkanTutup();
  };

  async function handleKeluar() {
    await keluar();
    closeMenus();
  }

  useEffect(() => {
    closeMenus();
  }, [pathname, hash]);

  useEffect(() => () => batalkanTutup(), []);

  useEffect(() => {
    if (!mobileOpen && !exploreOpen && !fiturOpen && !profilOpen) return undefined;

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) closeMenus();
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, exploreOpen, fiturOpen, profilOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Navigasi utama"
      className="fixed left-0 top-0 z-50 w-full border-b border-line bg-ink/95 shadow-lg shadow-black/10 backdrop-blur-xl"
    >
      <div className="container-page relative flex min-h-[76px] items-center justify-between gap-4 py-3">
        <Link to="/" onClick={closeMenus} aria-label="SongoSains - Beranda" className="shrink-0">
          <Logo />
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-white transition-colors hover:bg-raised lg:hidden"
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
          aria-controls="menu-aplikasi"
          onClick={() => {
            setMobileOpen((value) => !value);
            setExploreOpen(false);
            setFiturOpen(false);
            setProfilOpen(false);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={mobileOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
            />
          </svg>
        </button>

        <div
          id="menu-aplikasi"
          className={`${mobileOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full max-h-[calc(100vh-76px)] flex-col gap-4 overflow-y-auto border-b border-line bg-ink px-5 py-5 shadow-xl shadow-black/20 lg:static lg:flex lg:max-h-none lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-2">
            <NavLink to="/" end onClick={closeMenus} className={navLinkClass}>
              Beranda
            </NavLink>

            <div
              className="relative"
              onPointerEnter={masukiMenu("explore")}
              onPointerLeave={tinggalkanMenu}
            >
              <button
                type="button"
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors lg:w-auto ${
                  exploreOpen ? "bg-raised text-green" : "text-white/80 hover:bg-raised hover:text-white"
                }`}
                aria-expanded={exploreOpen}
                aria-controls="menu-jelajahi"
                onClick={() => klikMenu("explore")}
              >
                Jelajahi
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-4 w-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {exploreOpen && (
                <div
                  id="menu-jelajahi"
                  className="mt-2 grid gap-1 rounded-2xl border border-line bg-raised p-2 shadow-xl shadow-black/20 sm:grid-cols-2 lg:absolute lg:left-0 lg:top-full lg:z-50 lg:mt-3 lg:w-[340px]"
                >
                  <Link to="/cari" onClick={closeMenus} className={dropdownLinkClass}>
                    <span className="flex items-center gap-3">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m16 16 4 4" strokeLinecap="round" />
                      </svg>
                      Cari materi
                    </span>
                  </Link>
                  <div className="hidden sm:block" aria-hidden="true" />


                  <div className="col-span-full px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-white/45">
                    Olimpiade sains nasional
                  </div>
                  <Link to="/osn/smp" onClick={closeMenus} className={dropdownLinkClass}>OSN SMP</Link>
                  <Link to="/osn/sma" onClick={closeMenus} className={dropdownLinkClass}>OSN SMA</Link>

                  <div className="col-span-full my-1 border-t border-line" />
                  <Link to="/#fitur" onClick={closeMenus} className={dropdownLinkClass}>Fitur SongoSains</Link>
                </div>
              )}
            </div>

            <div
              className="relative"
              onPointerEnter={masukiMenu("fitur")}
              onPointerLeave={tinggalkanMenu}
            >
              <button
                type="button"
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors lg:w-auto ${
                  fiturOpen ? "bg-raised text-green" : "text-white/80 hover:bg-raised hover:text-white"
                }`}
                aria-expanded={fiturOpen}
                aria-controls="menu-fitur"
                onClick={() => klikMenu("fitur")}
              >
                Fitur
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-4 w-4 transition-transform ${fiturOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {fiturOpen && (
                <div
                  id="menu-fitur"
                  className="mt-2 grid gap-1 rounded-2xl border border-line bg-raised p-2 shadow-xl shadow-black/20 lg:absolute lg:left-0 lg:top-full lg:z-50 lg:mt-3 lg:w-80"
                >
                  <div className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-white/45">
                    Soal per tingkat OSN — khusus akun terdaftar
                  </div>
                  <Link to="/soal/osn-k" onClick={closeMenus} className={fiturLinkClass}>
                    <span>
                      <span className="font-semibold">Soal OSN-K</span>
                      <span className="block text-xs opacity-70">Kabupaten/Kota — semua mata lomba</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link to="/soal/osn-p" onClick={closeMenus} className={fiturLinkClass}>
                    <span>
                      <span className="font-semibold">Soal OSN-P</span>
                      <span className="block text-xs opacity-70">Provinsi — semua mata lomba</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link to="/soal/osn" onClick={closeMenus} className={fiturLinkClass}>
                    <span>
                      <span className="font-semibold">Soal OSN (Nasional)</span>
                      <span className="block text-xs opacity-70">Tingkat nasional — semua mata lomba</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <div className="my-1 border-t border-line" />
                  <Link to="/papan-rumus" onClick={closeMenus} className={fiturLinkClass}>
                    <span>
                      <span className="font-semibold">Papan Tulis Interaktif</span>
                      <span className="block text-xs opacity-70">Rumus tiap bidang lomba, siap ditempel ke papan</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link to="/#fitur" onClick={closeMenus} className={dropdownLinkClass}>
                    Semua fitur SongoSains
                  </Link>
                </div>
              )}
            </div>

            <NavLink to="/tentang" onClick={closeMenus} className={`${navLinkClass} whitespace-nowrap`}>
              Tentang Kami
            </NavLink>
          </div>

          {user ? (
            <div
              className="relative flex flex-col gap-3 border-t border-line pt-4 lg:flex-row lg:items-center lg:gap-4 lg:border-0 lg:pt-0"
              onPointerEnter={masukiMenu("profil")}
              onPointerLeave={tinggalkanMenu}
            >
              <button
                type="button"
                className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-raised"
                aria-expanded={profilOpen}
                aria-controls="menu-profil"
                aria-haspopup="menu"
                onClick={() => klikMenu("profil")}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green font-semibold text-ink" aria-hidden="true">
                  {(user.name ?? "?").trim().charAt(0).toUpperCase() || "?"}
                </span>
                <span className="min-w-0">
                  <span className="block max-w-40 truncate text-sm font-medium text-white">{user.name}</span>
                  <span className="block text-xs text-cyan">{labelStatusPeran(user)}</span>
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-4 w-4 shrink-0 text-white/70 transition-transform ${profilOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {profilOpen && (
                <div
                  id="menu-profil"
                  role="menu"
                  className="grid gap-1 rounded-2xl border border-line bg-raised p-2 shadow-xl shadow-black/20 lg:absolute lg:right-0 lg:top-full lg:z-50 lg:mt-2 lg:w-60"
                >
                  <Link to="/profil" role="menuitem" onClick={closeMenus} className={dropdownLinkClass}>
                    Profil Saya
                  </Link>
                  {perluAjukanPeran(user) && (
                    <Link to="/minta-peran" role="menuitem" onClick={closeMenus} className={dropdownLinkClass}>
                      Ajukan Peran
                    </Link>
                  )}
                  {user.role === "admin" && (
                    <Link to="/profil#admin-peran" role="menuitem" onClick={closeMenus} className={dropdownLinkClass}>
                      Kelola Permintaan Peran
                    </Link>
                  )}
                  <div className="my-1 border-t border-line" />
                  <button type="button" role="menuitem" onClick={handleKeluar} className={`w-full text-left ${dropdownLinkClass}`}>
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 border-t border-line pt-4 sm:gap-3 lg:border-0 lg:pt-0">
              {memuat ? (
                <span className="inline-block h-9 w-[136px]" role="status"><span className="sr-only">Memuat akun...</span></span>
              ) : (
                <>
                  <Link
                    to="/masuk"
                    className="rounded-xl px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-raised hover:text-white"
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/daftar"
                    className="rounded-xl bg-green px-4 py-2 text-sm font-semibold text-ink transition-colors hover:brightness-110"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
