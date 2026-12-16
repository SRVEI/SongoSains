import { labelGambar, pilihGambar } from "../lib/osnGambar.js";

// Ilustrasi SVG inline per konsep inti OSN. Gambar dipilih dari kata kunci
// istilah/judul bab (lib/osnGambar.js) sehingga semua bidang otomatis
// mendapat gambar yang relevan pada penjelasan dan contoh soal.
const C = "#22e6ff";
const G = "#39ff88";
const P = "#ff4bd8";
const V = "#a855f7";
const W = "rgba(255,255,255,0.78)";
const L = "rgba(255,255,255,0.16)";

const TEKS = { fontSize: 12, fill: W };

const SCENES = {
  segitiga: (
    <>
      <polygon points="70,150 150,55 250,150" fill="none" stroke={C} strokeWidth="2.5" />
      <line x1="150" y1="55" x2="150" y2="150" stroke={G} strokeWidth="2" strokeDasharray="5 4" />
      <path d="M150 132 h14 v18" fill="none" stroke={P} strokeWidth="2" />
      <path d="M95 150 a28 28 0 0 1 12-20" fill="none" stroke={P} strokeWidth="2" />
      <text x="58" y="168" {...TEKS}>A</text>
      <text x="244" y="168" {...TEKS}>B</text>
      <text x="156" y="52" {...TEKS}>C</text>
      <text x="158" y="105" {...TEKS} fill={G}>garis tinggi</text>
      <text x="118" y="95" {...TEKS} fill={P}>α</text>
    </>
  ),
  lingkaran: (
    <>
      <circle cx="155" cy="95" r="62" fill="none" stroke={C} strokeWidth="2.5" />
      <circle cx="155" cy="95" r="4" fill={G} />
      <line x1="155" y1="95" x2="205" y2="60" stroke={G} strokeWidth="2.5" />
      <line x1="105" y1="125" x2="215" y2="130" stroke={P} strokeWidth="2.5" />
      <line x1="75" y1="33" x2="235" y2="33" stroke={V} strokeWidth="2" strokeDasharray="6 4" />
      <circle cx="155" cy="33" r="4" fill={V} />
      <text x="182" y="72" {...TEKS} fill={G}>r</text>
      <text x="196" y="118" {...TEKS} fill={P}>tali busur</text>
      <text x="207" y="28" {...TEKS} fill={V}>garis singgung</text>
      <text x="162" y="90" {...TEKS} fill={G}>O</text>
    </>
  ),
  grafik: (
    <>
      <line x1="45" y1="150" x2="300" y2="150" stroke={W} strokeWidth="2" />
      <line x1="70" y1="165" x2="70" y2="20" stroke={W} strokeWidth="2" />
      <path d="M90 135 Q170 20 250 135" fill="none" stroke={P} strokeWidth="2.5" />
      <line x1="85" y1="140" x2="260" y2="45" stroke={G} strokeWidth="2" strokeDasharray="6 4" />
      <circle cx="170" cy="75" r="4.5" fill={C} />
      <text x="292" y="146" {...TEKS}>x</text>
      <text x="76" y="26" {...TEKS}>y</text>
      <text x="238" y="60" {...TEKS} fill={G}>garis l</text>
      <text x="128" y="55" {...TEKS} fill={P}>parabola</text>
    </>
  ),
  bilangan: (
    <>
      <line x1="35" y1="130" x2="295" y2="130" stroke={W} strokeWidth="2" />
      {[-4, -2, 0, 2, 4, 6, 8].map((n, i) => (
        <g key={n}>
          <line x1={55 + i * 35} y1="122" x2={55 + i * 35} y2="138" stroke={W} strokeWidth="2" />
          <text x={48 + i * 35} y="156" {...TEKS}>{n}</text>
        </g>
      ))}
      <rect x="118" y="82" width="26" height="40" rx="4" fill="none" stroke={C} strokeWidth="2" />
      <rect x="150" y="62" width="26" height="60" rx="4" fill="none" stroke={G} strokeWidth="2" />
      <rect x="182" y="102" width="26" height="20" rx="4" fill="none" stroke={P} strokeWidth="2" />
      <text x="112" y="48" {...TEKS}>nilai tempat</text>
      <text x="250" y="100" {...TEKS} fill={C}>0</text>
    </>
  ),
  peluang: (
    <>
      <rect x="60" y="55" width="85" height="85" rx="10" fill="none" stroke={C} strokeWidth="2.5" />
      <circle cx="82" cy="77" r="8" fill={G} /><circle cx="123" cy="77" r="8" fill={G} />
      <circle cx="102" cy="98" r="8" fill={G} />
      <circle cx="82" cy="119" r="8" fill={G} /><circle cx="123" cy="119" r="8" fill={G} />
      <path d="M200 145 L215 80 h70 l15 65 Z" fill="none" stroke={P} strokeWidth="2.5" />
      <circle cx="232" cy="112" r="11" fill={P} />
      <circle cx="258" cy="100" r="11" fill={G} />
      <circle cx="248" cy="128" r="11" fill={C} />
      <text x="58" y="165" {...TEKS}>dadu: 6 sisi</text>
      <text x="196" y="165" {...TEKS} fill={P}>ruang sampel</text>
    </>
  ),
  bangunRuang: (
    <>
      <rect x="90" y="70" width="110" height="85" fill="none" stroke={C} strokeWidth="2.5" />
      <rect x="125" y="38" width="110" height="85" fill="none" stroke={G} strokeWidth="2.5" />
      <line x1="90" y1="70" x2="125" y2="38" stroke={G} strokeWidth="2" />
      <line x1="200" y1="70" x2="235" y2="38" stroke={G} strokeWidth="2" />
      <line x1="90" y1="155" x2="125" y2="123" stroke={G} strokeWidth="2" strokeDasharray="5 4" />
      <line x1="200" y1="155" x2="235" y2="123" stroke={G} strokeWidth="2" />
      <text x="96" y="172" {...TEKS}>sisi</text>
      <text x="205" y="34" {...TEKS} fill={G}>rusuk</text>
    </>
  ),
  vektor: (
    <>
      <line x1="40" y1="145" x2="300" y2="145" stroke={W} strokeWidth="2" />
      <rect x="130" y="95" width="70" height="48" rx="6" fill="none" stroke={C} strokeWidth="2.5" />
      <line x1="165" y1="95" x2="165" y2="48" stroke={P} strokeWidth="2.5" />
      <path d="M157 58 l8-12 8 12" fill="none" stroke={P} strokeWidth="2.5" />
      <line x1="200" y1="119" x2="262" y2="119" stroke={G} strokeWidth="2.5" />
      <path d="M250 111 l14 8 -14 8" fill="none" stroke={G} strokeWidth="2.5" />
      <text x="150" y="38" {...TEKS} fill={P}>N = mg</text>
      <text x="232" y="108" {...TEKS} fill={G}>F</text>
      <text x="118" y="168" {...TEKS}>benda pada bidang datar</text>
    </>
  ),
  gelombang: (
    <>
      <path d="M30 100 Q70 35 110 100 T190 100 T270 100" fill="none" stroke={C} strokeWidth="2.5" />
      <line x1="30" y1="45" x2="290" y2="45" stroke={L} strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="30" y1="100" x2="290" y2="100" stroke={L} strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="70" y1="45" x2="70" y2="100" stroke={P} strokeWidth="2" />
      <line x1="70" y1="158" x2="190" y2="158" stroke={G} strokeWidth="2" />
      <path d="M70 151 l10 7 -10 7 M190 151 l-10 7 10 7" fill="none" stroke={G} strokeWidth="2" />
      <text x="80" y="72" {...TEKS} fill={P}>A</text>
      <text x="118" y="174" {...TEKS} fill={G}>λ (panjang gelombang)</text>
    </>
  ),
  listrik: (
    <>
      <rect x="60" y="45" width="200" height="95" fill="none" stroke={C} strokeWidth="2.5" />
      <line x1="140" y1="45" x2="140" y2="60" stroke={C} strokeWidth="2.5" />
      <line x1="128" y1="60" x2="152" y2="60" stroke={P} strokeWidth="3" />
      <line x1="134" y1="70" x2="146" y2="70" stroke={P} strokeWidth="3" />
      <circle cx="235" cy="92" r="20" fill="none" stroke={G} strokeWidth="2.5" />
      <path d="M223 80 l24 24 M247 80 l-24 24" stroke={G} strokeWidth="2" />
      <path d="M90 140 l18-16 14 12" fill="none" stroke={V} strokeWidth="2.5" />
      <text x="122" y="34" {...TEKS} fill={P}>baterai</text>
      <text x="222" y="78" {...TEKS} fill={G}>lampu</text>
      <text x="70" y="165" {...TEKS} fill={V}>sakelar</text>
    </>
  ),
  magnet: (
    <>
      <path d="M120 140 V85 a40 40 0 0 1 80 0 V140" fill="none" stroke={P} strokeWidth="10" />
      <rect x="112" y="128" width="16" height="22" fill={G} />
      <rect x="192" y="128" width="16" height="22" fill={C} />
      <text x="114" y="168" {...TEKS} fill={G}>S</text>
      <text x="196" y="168" {...TEKS} fill={C}>U</text>
      <path d="M95 150 a70 70 0 0 1 130 0" fill="none" stroke={V} strokeWidth="2" strokeDasharray="5 4" />
      <path d="M105 150 a52 52 0 0 1 110 0" fill="none" stroke={V} strokeWidth="2" strokeDasharray="5 4" />
      <text x="238" y="80" {...TEKS} fill={V}>garis medan</text>
    </>
  ),
  gerak: (
    <>
      <polygon points="45,150 150,150 45,85" fill="none" stroke={W} strokeWidth="2" />
      <rect x="70" y="112" width="34" height="24" rx="4" fill="none" stroke={C} strokeWidth="2.5" />
      <path d="M185 140 Q240 55 290 125" fill="none" stroke={P} strokeWidth="2.5" strokeDasharray="6 4" />
      <circle cx="185" cy="140" r="5" fill={G} />
      <circle cx="240" cy="96" r="5" fill={G} />
      <circle cx="290" cy="125" r="5" fill={G} />
      <text x="42" y="172" {...TEKS}>bidang miring</text>
      <text x="215" y="60" {...TEKS} fill={P}>lintasan gerak</text>
    </>
  ),
  optik: (
    <>
      <line x1="45" y1="95" x2="285" y2="95" stroke={L} strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M160 30 Q140 95 160 160 M160 30 Q180 95 160 160" fill="none" stroke={C} strokeWidth="2.5" />
      <line x1="65" y1="95" x2="65" y2="55" stroke={G} strokeWidth="3" />
      <path d="M57 63 l8-12 8 12" fill="none" stroke={G} strokeWidth="2.5" />
      <line x1="65" y1="62" x2="235" y2="120" stroke={P} strokeWidth="2" />
      <line x1="235" y1="120" x2="235" y2="80" stroke={P} strokeWidth="3" />
      <path d="M227 88 l8-12 8 12" fill="none" stroke={P} strokeWidth="2.5" />
      <text x="36" y="172" {...TEKS} fill={G}>benda</text>
      <text x="214" y="172" {...TEKS} fill={P}>bayangan</text>
      <text x="150" y="24" {...TEKS} fill={C}>lensa</text>
    </>
  ),
  atom: (
    <>
      <circle cx="160" cy="95" r="17" fill={P} opacity="0.85" />
      <circle cx="148" cy="88" r="7" fill={C} />
      <circle cx="172" cy="102" r="7" fill={G} />
      <ellipse cx="160" cy="95" rx="95" ry="38" fill="none" stroke={C} strokeWidth="2" transform="rotate(-18 160 95)" />
      <ellipse cx="160" cy="95" rx="95" ry="38" fill="none" stroke={G} strokeWidth="2" transform="rotate(28 160 95)" />
      <ellipse cx="160" cy="95" rx="95" ry="38" fill="none" stroke={V} strokeWidth="2" transform="rotate(72 160 95)" />
      <circle cx="242" cy="70" r="5" fill={C} /><circle cx="95" cy="130" r="5" fill={G} /><circle cx="190" cy="140" r="5" fill={V} />
      <text x="238" y="46" {...TEKS} fill={C}>elektron</text>
      <text x="128" y="168" {...TEKS} fill={P}>inti atom</text>
    </>
  ),
  molekul: (
    <>
      <line x1="160" y1="95" x2="160" y2="45" stroke={W} strokeWidth="3" />
      <line x1="160" y1="95" x2="160" y2="145" stroke={W} strokeWidth="3" />
      <line x1="160" y1="95" x2="105" y2="95" stroke={W} strokeWidth="3" />
      <line x1="160" y1="95" x2="215" y2="95" stroke={W} strokeWidth="3" />
      <circle cx="160" cy="95" r="17" fill={C} />
      <circle cx="160" cy="38" r="12" fill={P} /><circle cx="160" cy="152" r="12" fill={P} />
      <circle cx="98" cy="95" r="12" fill={G} /><circle cx="222" cy="95" r="12" fill={G} />
      <text x="148" y="100" {...TEKS}>A</text>
      <text x="205" y="48" {...TEKS} fill={P}>ikatan</text>
    </>
  ),
  reaksi: (
    <>
      <path d="M135 45 h50 M145 45 v40 l-32 75 a8 8 0 0 0 7 11 h80 a8 8 0 0 0 7-11 l-32-75 V45" fill="none" stroke={C} strokeWidth="2.5" />
      <path d="M122 125 h76" stroke={G} strokeWidth="3" />
      <circle cx="150" cy="140" r="5" fill={G} /><circle cx="172" cy="135" r="4" fill={G} /><circle cx="188" cy="148" r="5" fill={G} />
      <text x="215" y="85" {...TEKS} fill={P}>A + B →</text>
      <text x="205" y="105" {...TEKS} fill={P}>AB</text>
      <text x="128" y="168" {...TEKS} fill={G}>reaksi berlangsung</text>
    </>
  ),
  sel: (
    <>
      <ellipse cx="160" cy="95" rx="110" ry="62" fill="none" stroke={C} strokeWidth="2.5" />
      <circle cx="140" cy="95" r="24" fill="none" stroke={P} strokeWidth="2.5" />
      <circle cx="140" cy="95" r="9" fill={P} />
      <path d="M205 70 q22 -12 30 8 q6 18 -14 22 q-20 3 -16 -30Z" fill="none" stroke={G} strokeWidth="2.5" />
      <circle cx="225" cy="125" r="15" fill="none" stroke={V} strokeWidth="2.5" />
      <text x="108" y="60" {...TEKS} fill={P}>inti sel</text>
      <text x="192" y="52" {...TEKS} fill={G}>mitokondria</text>
      <text x="212" y="158" {...TEKS} fill={V}>vakuola</text>
    </>
  ),
  dna: (
    <>
      <path d="M120 25 Q200 75 120 125 Q70 155 120 165" fill="none" stroke={C} strokeWidth="2.5" transform="translate(30 0)" />
      <path d="M200 25 Q120 75 200 125 Q250 155 200 165" fill="none" stroke={P} strokeWidth="2.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={200 - Math.abs(2.5 - i) * 16} y1={38 + i * 24} x2={120 + Math.abs(2.5 - i) * 16} y2={38 + i * 24} stroke={G} strokeWidth="2" />
      ))}
      <text x="228" y="30" {...TEKS} fill={C}>rantai DNA</text>
      <text x="40" y="100" {...TEKS} fill={G}>basa nitrogen</text>
    </>
  ),
  ekosistem: (
    <>
      <circle cx="275" cy="38" r="16" fill="none" stroke={G} strokeWidth="2.5" />
      <path d="M275 54 v116" stroke={W} strokeWidth="2" />
      <path d="M275 85 q-35 -22 -48 4 q28 12 48 -4Z" fill="none" stroke={G} strokeWidth="2" />
      <path d="M275 105 q35 -22 48 4 q-28 12 -48 -4Z" fill="none" stroke={G} strokeWidth="2" />
      <line x1="35" y1="170" x2="295" y2="170" stroke={C} strokeWidth="2.5" />
      <path d="M90 170 q6 -26 20 -8 M130 170 q6 -26 20 -8 M180 170 q6 -26 20 -8" fill="none" stroke={P} strokeWidth="2.5" />
      <text x="52" y="30" {...TEKS} fill={G}>produsen</text>
      <text x="225" y="100" {...TEKS}>pohon-pohonan</text>
    </>
  ),
  orbit: (
    <>
      <circle cx="160" cy="95" r="15" fill={G} />
      <ellipse cx="160" cy="95" rx="62" ry="30" fill="none" stroke={C} strokeWidth="2" transform="rotate(-14 160 95)" />
      <ellipse cx="160" cy="95" rx="105" ry="52" fill="none" stroke={P} strokeWidth="2" transform="rotate(-14 160 95)" />
      <ellipse cx="160" cy="95" rx="140" ry="68" fill="none" stroke={V} strokeWidth="2" transform="rotate(-14 160 95)" />
      <circle cx="222" cy="72" r="6" fill={C} /><circle cx="92" cy="130" r="7" fill={P} /><circle cx="268" cy="105" r="5" fill={V} />
      <text x="140" y="70" {...TEKS} fill={G}>matahari</text>
      <text x="232" y="58" {...TEKS} fill={C}>planet</text>
    </>
  ),
  bintang: (
    <>
      <path d="M120 40 l10 28 30 1 -24 18 9 29 -25 -17 -25 17 9 -29 -24 -18 30 -1Z" fill="none" stroke={G} strokeWidth="2.5" />
      <circle cx="225" cy="55" r="4" fill={C} /><circle cx="260" cy="85" r="3" fill={P} /><circle cx="205" cy="105" r="3" fill={W} />
      <rect x="55" y="140" width="42" height="12" fill={P} />
      <rect x="97" y="140" width="42" height="12" fill={C} />
      <rect x="139" y="140" width="42" height="12" fill={G} />
      <rect x="181" y="140" width="42" height="12" fill={V} />
      <text x="228" y="140" {...TEKS}>spektrum</text>
      <text x="52" y="172" {...TEKS}>merah — biru</text>
    </>
  ),
  graf: (
    <>
      <line x1="70" y1="95" x2="140" y2="50" stroke={W} strokeWidth="2" />
      <line x1="140" y1="50" x2="210" y2="85" stroke={W} strokeWidth="2" />
      <line x1="210" y1="85" x2="245" y2="135" stroke={W} strokeWidth="2" />
      <line x1="245" y1="135" x2="140" y2="140" stroke={P} strokeWidth="2.5" />
      <line x1="140" y1="140" x2="70" y2="95" stroke={W} strokeWidth="2" />
      <line x1="140" y1="50" x2="140" y2="140" stroke={G} strokeWidth="2" strokeDasharray="5 4" />
      {[[70, 95, "A"], [140, 50, "B"], [210, 85, "C"], [245, 135, "D"], [140, 140, "E"]].map(([x, y, t]) => (
        <g key={t}>
          <circle cx={x} cy={y} r="14" fill="#0e0b1c" stroke={C} strokeWidth="2.5" />
          <text x={x - 4} y={y + 4} {...TEKS} fill={C}>{t}</text>
        </g>
      ))}
      <text x="225" y="45" {...TEKS}>simpul & sisi</text>
    </>
  ),
  algoritma: (
    <>
      {[42, 68, 34, 88, 56, 76].map((h, i) => (
        <rect key={i} x={55 + i * 38} y={155 - h} width="26" height={h} fill="none" stroke={i === 3 ? P : C} strokeWidth="2.5" />
      ))}
      <line x1="40" y1="155" x2="285" y2="155" stroke={W} strokeWidth="2" />
      <circle cx="196" cy="66" r="21" fill="none" stroke={G} strokeWidth="2.5" />
      <line x1="211" y1="81" x2="228" y2="98" stroke={G} strokeWidth="3" />
      <text x="205" y="45" {...TEKS} fill={G}>cari max</text>
      <text x="50" y="174" {...TEKS}>tinggi batang = nilai data</text>
    </>
  ),
  strukturData: (
    <>
      <line x1="160" y1="45" x2="95" y2="85" stroke={W} strokeWidth="2" />
      <line x1="160" y1="45" x2="225" y2="85" stroke={W} strokeWidth="2" />
      <line x1="95" y1="95" x2="65" y2="130" stroke={W} strokeWidth="2" />
      <line x1="95" y1="95" x2="125" y2="130" stroke={W} strokeWidth="2" />
      <line x1="225" y1="95" x2="195" y2="130" stroke={W} strokeWidth="2" />
      <line x1="225" y1="95" x2="255" y2="130" stroke={W} strokeWidth="2" />
      {[[160, 38, "8"], [95, 88, "4"], [225, 88, "12"], [65, 138, "2"], [125, 138, "6"], [195, 138, "10"], [255, 138, "14"]].map(([x, y, t]) => (
        <g key={t}>
          <circle cx={x} cy={y} r="15" fill="#0e0b1c" stroke={C} strokeWidth="2.5" />
          <text x={x - 4} y={y + 4} {...TEKS} fill={C}>{t}</text>
        </g>
      ))}
      <text x="100" y="172" {...TEKS}>pohon biner: akar → cabang → daun</text>
    </>
  ),
  kurvaEkonomi: (
    <>
      <line x1="55" y1="160" x2="295" y2="160" stroke={W} strokeWidth="2" />
      <line x1="55" y1="170" x2="55" y2="25" stroke={W} strokeWidth="2" />
      <line x1="85" y1="40" x2="240" y2="140" stroke={P} strokeWidth="2.5" />
      <line x1="85" y1="140" x2="240" y2="40" stroke={G} strokeWidth="2.5" />
      <circle cx="162" cy="90" r="6" fill={W} />
      <line x1="162" y1="90" x2="162" y2="160" stroke={L} strokeWidth="2" strokeDasharray="4 4" />
      <line x1="55" y1="90" x2="162" y2="90" stroke={L} strokeWidth="2" strokeDasharray="4 4" />
      <text x="30" y="32" {...TEKS}>P</text>
      <text x="282" y="176" {...TEKS}>Q</text>
      <text x="205" y="52" {...TEKS} fill={G}>S (penawaran)</text>
      <text x="205" y="140" {...TEKS} fill={P}>D (permintaan)</text>
      <text x="170" y="84" {...TEKS}>E</text>
    </>
  ),
  peta: (
    <>
      <rect x="45" y="30" width="230" height="130" rx="12" fill="none" stroke={C} strokeWidth="2.5" />
      <path d="M45 105 q60 -35 115 -10 t115 -25 v80 H45Z" fill="none" stroke={G} strokeWidth="2" />
      <path d="M70 60 q40 20 75 0" fill="none" stroke={P} strokeWidth="2" strokeDasharray="5 4" />
      <path d="M255 42 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6Z" fill={V} />
      <circle cx="145" cy="75" r="7" fill={P} />
      <text x="255" y="100" {...TEKS} fill={V}>U</text>
      <text x="55" y="178" {...TEKS}>skala peta membandingkan jarak gambar & aslinya</text>
    </>
  ),
  bumi: (
    <>
      <path d="M85 160 a75 75 0 0 1 150 0Z" fill="none" stroke={C} strokeWidth="2.5" />
      <path d="M95 160 a65 65 0 0 1 130 0" fill="none" stroke={G} strokeWidth="2" />
      <path d="M110 160 a50 50 0 0 1 100 0" fill="none" stroke={P} strokeWidth="2" />
      <polygon points="135,85 185,85 168,58" fill="none" stroke={V} strokeWidth="2.5" />
      <path d="M160 58 q-8 -14 4 -22 M172 58 q10 -12 2 -24" fill="none" stroke={W} strokeWidth="2" />
      <text x="238" y="120" {...TEKS}>lapisan Bumi</text>
      <text x="128" y="178" {...TEKS} fill={V}>gunung berapi</text>
    </>
  ),
  iklim: (
    <>
      <circle cx="65" cy="45" r="18" fill="none" stroke={G} strokeWidth="2.5" />
      <path d="M65 27 v-8 M47 45 h-8 M83 45 h8 M52 32 l-6 -6 M78 32 l6 -6" stroke={G} strokeWidth="2" />
      <ellipse cx="205" cy="55" rx="48" ry="20" fill="none" stroke={C} strokeWidth="2.5" />
      <ellipse cx="180" cy="45" rx="30" ry="16" fill="none" stroke={C} strokeWidth="2.5" />
      <path d="M180 85 l-8 22 M205 85 l-8 22 M230 85 l-8 22" stroke={P} strokeWidth="2.5" />
      <path d="M120 150 q40 -35 80 0" fill="none" stroke={V} strokeWidth="2.5" />
      <path d="M192 138 l10 14 -16 -2" fill="none" stroke={V} strokeWidth="2.5" />
      <text x="42" y="82" {...TEKS} fill={G}>matahari</text>
      <text x="225" y="128" {...TEKS} fill={P}>hujan</text>
      <text x="70" y="172" {...TEKS} fill={V}>penguapan</text>
    </>
  ),
  timeline: (
    <>
      <line x1="35" y1="105" x2="295" y2="105" stroke={W} strokeWidth="2.5" />
      {[70, 135, 200, 265].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="105" r="8" fill={[P, C, G, V][i]} />
          <line x1={x} y1="105" x2={x} y2={i % 2 ? 135 : 72} stroke={W} strokeWidth="2" />
          <rect x={x - 26} y={i % 2 ? 138 : 38} width="52" height="20" rx="5" fill="none" stroke={[P, C, G, V][i]} strokeWidth="2" />
        </g>
      ))}
      <text x="48" y="52" {...TEKS}>abad …</text>
      <text x="170" y="176" {...TEKS}>urutan peristiwa dari masa lalu ke masa kini</text>
    </>
  ),
  masyarakat: (
    <>
      <line x1="95" y1="80" x2="185" y2="60" stroke={W} strokeWidth="2" />
      <line x1="95" y1="80" x2="165" y2="135" stroke={W} strokeWidth="2" />
      <line x1="185" y1="60" x2="165" y2="135" stroke={P} strokeWidth="2.5" />
      <line x1="185" y1="60" x2="250" y2="110" stroke={W} strokeWidth="2" />
      <line x1="165" y1="135" x2="250" y2="110" stroke={W} strokeWidth="2" />
      {[[95, 80, C], [185, 60, P], [165, 135, G], [250, 110, V]].map(([x, y, col], i) => (
        <g key={i}>
          <circle cx={x} cy={y - 12} r="10" fill="none" stroke={col} strokeWidth="2.5" />
          <path d={`M${x - 14} ${y + 18} q14 -16 28 0`} fill="none" stroke={col} strokeWidth="2.5" />
        </g>
      ))}
      <text x="45" y="172" {...TEKS}>individu & kelompok saling berinteraksi</text>
    </>
  ),
  data: (
    <>
      <line x1="55" y1="155" x2="295" y2="155" stroke={W} strokeWidth="2" />
      <line x1="55" y1="165" x2="55" y2="30" stroke={W} strokeWidth="2" />
      {[55, 95, 40, 80].map((h, i) => (
        <rect key={i} x={85 + i * 52} y={155 - h} width="30" height={h} fill="none" stroke={[C, P, G, V][i]} strokeWidth="2.5" />
      ))}
      <text x="30" y="40" {...TEKS}>f</text>
      <text x="70" y="174" {...TEKS}>frekuensi tiap kategori data</text>
    </>
  ),
};

export default function GambarKonsep({ bidang, istilah = "", judul = "", konteks = "penjelasan", scene: scenePilihan, keterangan, className = "" }) {
  const scene = scenePilihan ?? pilihGambar({ bidang, istilah, judul });
  const label = labelGambar(scene);
  const chip = konteks === "soal" ? "Contoh soal" : konteks === "tryout" ? "Soal tryout" : "Penjelasan";
  const teksKeterangan =
    keterangan ??
    (konteks === "soal"
      ? `${label} — ilustrasi untuk mengerjakan contoh soal konsep “${istilah}”.`
      : `${label} — ilustrasi konsep “${istilah}”.`);

  return (
    <figure className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>
      <div className="relative">
        <svg viewBox="0 0 320 180" className="h-auto w-full" role="img" aria-label={teksKeterangan}>
          {SCENES[scene] ?? SCENES.grafik}
        </svg>
        <span
          className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[11px] font-medium ${
            konteks === "soal" || konteks === "tryout" ? "bg-pink/20 text-pink" : "bg-green/20 text-green"
          }`}
        >
          {chip}
        </span>
      </div>
      <figcaption className="border-t border-line/40 px-3 py-2 text-xs leading-5 text-white/60">
        {teksKeterangan}
      </figcaption>
    </figure>
  );
}
