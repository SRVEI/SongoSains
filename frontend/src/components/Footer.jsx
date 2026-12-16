import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const columns = [
  {
    title: "Katalog",
    links: [
      { to: "/katalog/smp", label: "SMP" },
      { to: "/katalog/sma", label: "SMA" },
      { to: "/osn/smp", label: "OSN SMP" },
      { to: "/osn/sma", label: "OSN SMA" },
      { to: "/katalog/smp/ipa", label: "IPA" },
      { to: "/katalog/sma/fisika", label: "Fisika" },
      { to: "/katalog/sma/kimia", label: "Kimia" },
      { to: "/katalog/sma/biologi", label: "Biologi" },
      { to: "/katalog/sma/informatika", label: "Informatika" },
    ],
  },
  {
    title: "Fitur",
    links: [
      { to: "/#fitur", label: "Video Animasi" },
      { to: "/#fitur", label: "Model 3D Interaktif" },
      { to: "/materi/sma/informatika/algoritma-sorting", label: "Simulasi Algoritma" },
    ],
  },
  {
    title: "Jenjang",
    links: [
      { to: "/katalog/smp", label: "Kelas 7, 8, 9" },
      { to: "/katalog/sma", label: "Kelas 10, 11, 12" },
    ],
  },
  {
    title: "Proyek",
    links: [
      { to: "/", label: "Beranda" },
      { to: "/tentang", label: "Tentang Kami" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-surface border-t border-line text-white">
      <div className="container-page py-14">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 lg:justify-between">
          <div className="lg:max-w-xs">
            <Link to="/" aria-label="SongoSains">
              <Logo dark />
            </Link>
            <p className="mt-6 text-white/70 leading-7">
              Belajar sains lewat animasi, model 3D, dan simulasi interaktif untuk siswa SMP dan SMA.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-10">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="uppercase tracking-wider text-sm text-white/60">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={col.title + l.label}>
                      <Link to={l.to} className="hover:underline underline-offset-4">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-14 pt-6 border-t border-white/20 text-sm text-white/60">
          {new Date().getFullYear()} SongoSains Project. Seluruh hak dilindungi.
          {" "}Desain berangkat dari template{" "}
          <a className="underline" href="https://github.com/manulthanura/Positivus">Positivus</a>{" "}
          (Olga, Esteban, Manul Thanura),{" "}
          <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
        </p>
      </div>
    </footer>
  );
}
