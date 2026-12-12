import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const iconProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, className: "w-5 h-5" };

const socials = [
  {
    name: "X",
    href: "https://x.com",
    icon: <svg {...iconProps}><path strokeLinecap="round" d="M5 4l14 16M19 4L5 20" /></svg>,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: <svg {...iconProps}><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10 9.5v5l4-2.5z" fill="currentColor" /></svg>,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: <svg {...iconProps}><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><circle cx="17" cy="7" r="0.8" fill="currentColor" /></svg>,
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M14 8h2.5V4.5H14a3.5 3.5 0 00-3.5 3.5v2H8v3.5h2.5V20H14v-6.5h2.5L17 10h-3V8z" /></svg>,
  },
];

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
    ],
  },
  {
    title: "Fitur",
    links: [
      { to: "/#fitur", label: "Video Animasi" },
      { to: "/#fitur", label: "Model 3D Interaktif" },
      { to: "/#fitur", label: "Materi Terstruktur" },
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
    title: "Perusahaan",
    links: [
      { to: "/#tentang", label: "Tentang Kami" },
      { to: "/", label: "Beranda" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-black text-white">
      <div className="container-page py-14">
        <section id="tentang" className="scroll-mt-24 pb-12 mb-12 border-b border-white/20">
          <h2 className="inline-block bg-green text-black rounded-[7px] px-[7px] text-3xl font-medium">
            Tentang Kami
          </h2>
          <div className="mt-6 grid md:grid-cols-2 gap-8 text-lg leading-7 text-gray">
            <p>
              SongoSains Project adalah platform belajar sains untuk siswa SMP dan SMA. Kami
              percaya konsep sains lebih mudah dipahami saat bisa dilihat, diputar, dan dicoba
              sendiri, bukan hanya dibaca.
            </p>
            <p>
              Setiap materi tersusun per jenjang, mata pelajaran, dan kelas, lalu dilengkapi
              video animasi dan model 3D interaktif yang bisa dibuka langsung di browser.
            </p>
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between">
          <div>
            <Link to="/" aria-label="SongoSains">
              <Logo dark />
            </Link>
            <ul className="flex gap-3 mt-8">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="w-11 h-11 rounded-full bg-white/15 hover:bg-green hover:text-black transition-colors flex items-center justify-center"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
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
          {new Date().getFullYear()} SongoSains Project. Desain dasar dari template Positivus
          (Olga, Esteban, Manul Thanura), lisensi CC BY 4.0.
        </p>
      </div>
    </footer>
  );
}
