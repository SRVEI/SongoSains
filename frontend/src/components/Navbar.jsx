import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";

const linkClass = "block py-2 hover:underline underline-offset-4";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [katalogOpen, setKatalogOpen] = useState(false);
  const navRef = useRef(null);
  const { pathname, hash } = useLocation();

  const close = () => {
    setOpen(false);
    setKatalogOpen(false);
  };

  // Tutup menu setelah pindah halaman atau pindah anchor.
  useEffect(() => {
    close();
  }, [pathname, hash]);

  // Tutup menu mobile/dropdown saat klik di luar atau tekan Escape.
  useEffect(() => {
    if (!open && !katalogOpen) return;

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
  }, [open, katalogOpen]);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 z-50 w-full bg-white">
      <div className="container-page flex flex-col lg:flex-row lg:items-center lg:justify-between py-4">
        <div className="flex items-center justify-between">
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

        <ul id="menu-utama" className={`${open ? "flex" : "hidden"} lg:flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-8 mt-4 lg:mt-0 text-lg`}>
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
              <ul id="menu-jenjang" className="pl-4 lg:pl-0 lg:absolute lg:top-full lg:left-0 lg:w-44 lg:bg-white lg:border lg:border-black lg:rounded-2xl lg:p-3 lg:shadow-[0_5px_0_0_#191a23]">
                <li><Link to="/katalog/smp" onClick={close} className={linkClass}>SMP</Link></li>
                <li><Link to="/katalog/sma" onClick={close} className={linkClass}>SMA</Link></li>
              </ul>
            )}
          </li>
          <li>
            <Link to="/#fitur" onClick={close} className={linkClass}>Fitur</Link>
          </li>
          <li>
            <Link to="/#tentang" onClick={close} className={linkClass}>Tentang Kami</Link>
          </li>
        </ul>

        <Link to="/katalog/smp" onClick={close} className="hidden lg:inline-flex btn-secondary">
          Mulai Belajar
        </Link>
      </div>
    </nav>
  );
}
