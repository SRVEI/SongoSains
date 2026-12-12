import { useId } from "react";

// Animasi konsep berbasis SVG. Ini bukan berkas video, tetapi animasi
// ringkas yang memperlihatkan alur/struktur utama bab, ditemani tautan
// rekomendasi video animasi di YouTube pada halaman modul.
const PALETTE = {
  green: "#b9ff66",
  dark: "#191a23",
  sky: "#a5c9ff",
  coral: "#ffb7a5",
  gold: "#ffe08a",
  lilac: "#d7b3ff",
  paper: "#f3f3f3",
};

function Orbit({ uid, colors, planetCount = 3 }) {
  return (
    <g>
      <circle cx="320" cy="180" r="52" fill={colors[0]} />
      <circle cx="320" cy="180" r="70" fill={colors[0]} opacity="0.16" />
      {Array.from({ length: planetCount }).map((_, i) => {
        const rx = 120 + i * 38;
        const ry = 58 + i * 18;
        const dur = 9 + i * 3;
        return (
          <g key={i}>
            <ellipse
              cx="320"
              cy="180"
              rx={rx}
              ry={ry}
              fill="none"
              stroke={PALETTE.dark}
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
            <g>
              <circle cx={320 + rx} cy="180" r={12 - i * 2} fill={colors[(i + 1) % colors.length]} />
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 320 180`}
                to={`360 320 180`}
                dur={`${dur}s`}
                repeatCount="indefinite"
              />
            </g>
          </g>
        );
      })}
      <g opacity="0.9">
        <circle cx="320" cy="180" r="4" fill={PALETTE.dark} />
        <circle cx="320" cy="180" r="10" fill="none" stroke={PALETTE.dark} strokeWidth="1.2">
          <animate attributeName="r" values="6;18;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;0;0.9" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>
    </g>
  );
}

function Waves({ colors }) {
  const paths = [0, 1, 2];
  return (
    <g>
      {paths.map((i) => (
        <g key={i}>
          <path
            d={`M 40 ${150 + i * 50} C 110 ${90 + i * 30}, 170 ${210 + i * 20}, 250 ${150 + i * 50} S 390 ${90 + i * 30}, 460 ${150 + i * 50} S 560 ${210 + i * 20}, 600 ${150 + i * 50}`}
            fill="none"
            stroke={colors[i]}
            strokeWidth={5 - i}
            strokeLinecap="round"
            strokeDasharray="24 16"
          >
            <animate attributeName="stroke-dashoffset" from="0" to="-80" dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
          </path>
          <circle r={8 - i} fill={colors[i]}>
            <animateMotion
              dur={`${5 + i}s`}
              repeatCount="indefinite"
              path={`M 40 ${150 + i * 50} C 110 ${90 + i * 30}, 170 ${210 + i * 20}, 250 ${150 + i * 50} S 390 ${90 + i * 30}, 460 ${150 + i * 50} S 560 ${210 + i * 20}, 600 ${150 + i * 50}`}
            />
          </circle>
        </g>
      ))}
    </g>
  );
}

function Bars({ colors }) {
  const bars = [
    { x: 120, h: 80 },
    { x: 220, h: 150 },
    { x: 320, h: 110 },
    { x: 420, h: 190 },
    { x: 520, h: 140 },
  ];
  const baseline = 300;
  return (
    <g>
      <line x1="70" y1={baseline} x2="590" y2={baseline} stroke={PALETTE.dark} strokeWidth="3" />
      <line x1="70" y1="100" x2="70" y2={baseline} stroke={PALETTE.dark} strokeWidth="3" />
      {bars.map((bar, i) => {
        const color = colors[i % colors.length];
        const y = baseline - bar.h;
        return (
          <g key={i}>
            <rect x={bar.x} y={y} width="56" height={bar.h} rx="10" fill={color} stroke={PALETTE.dark} strokeWidth="2">
              <animate
                attributeName="height"
                values={`20;${bar.h};${bar.h * 0.7};${bar.h}`}
                dur={`${4 + i * 0.5}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values={`${baseline - 20};${y};${baseline - bar.h * 0.7};${y}`}
                dur={`${4 + i * 0.5}s`}
                repeatCount="indefinite"
              />
            </rect>
            <circle cx={bar.x + 28} cy={y - 18} r="4" fill={PALETTE.dark} opacity="0.35" />
          </g>
        );
      })}
    </g>
  );
}

function MapScene({ colors }) {
  const markers = [
    { x: 190, y: 210, c: colors[0] },
    { x: 330, y: 150, c: colors[1] },
    { x: 470, y: 240, c: colors[2] },
    { x: 420, y: 120, c: colors[3] },
  ];
  return (
    <g>
      <rect x="80" y="80" width="480" height="220" rx="28" fill={PALETTE.paper} stroke={PALETTE.dark} strokeWidth="2" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v${i}`} x1={100 + i * 54} y1="92" x2={100 + i * 54} y2="288" stroke={PALETTE.dark} strokeOpacity="0.12" />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`h${i}`} x1="92" y1={110 + i * 55} x2="548" y2={110 + i * 55} stroke={PALETTE.dark} strokeOpacity="0.12" />
      ))}
      <ellipse cx="250" cy="190" rx="90" ry="52" fill="none" stroke={colors[0]} strokeWidth="3" />
      <ellipse cx="250" cy="190" rx="50" ry="28" fill="none" stroke={colors[1]} strokeWidth="3" />
      {markers.map((m, i) => (
        <g key={i}>
          <circle cx={m.x} cy={m.y} r="10" fill={m.c} stroke={PALETTE.dark} strokeWidth="2" />
          <circle cx={m.x} cy={m.y} r="10" fill="none" stroke={m.c} strokeWidth="2">
            <animate attributeName="r" values="10;26;10" dur={`${2.5 + i * 0.3}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur={`${2.5 + i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </g>
  );
}

function Cell({ colors }) {
  return (
    <g>
      <ellipse cx="320" cy="180" rx="210" ry="130" fill={colors[0]} opacity="0.25" stroke={PALETTE.dark} strokeWidth="3" />
      <circle cx="290" cy="170" r="58" fill={PALETTE.dark} />
      <circle cx="280" cy="158" r="18" fill={colors[1]} />
      {[
        { x: 190, y: 130, c: colors[2], r: 0.8 },
        { x: 420, y: 220, c: colors[3], r: 0.7 },
        { x: 440, y: 120, c: colors[4], r: 0.55 },
        { x: 220, y: 240, c: colors[5], r: 0.6 },
      ].map((o, i) => (
        <g key={i}>
          <ellipse cx={o.x} cy={o.y} rx={34 * o.r + 18} ry={16 * o.r + 8} fill={o.c} stroke={PALETTE.dark} strokeWidth="2" transform={`rotate(${i * 35} ${o.x} ${o.y})`}>
            <animate attributeName="opacity" values="0.65;1;0.65" dur={`${3 + i * 0.6}s`} repeatCount="indefinite" />
          </ellipse>
        </g>
      ))}
      <circle cx="460" cy="250" r="20" fill={colors[1]} opacity="0.5">
        <animate attributeName="r" values="16;24;16" dur="4s" repeatCount="indefinite" />
      </circle>
    </g>
  );
}

export default function ConceptAnimation({ preset = "bangun", label = "Animasi konsep" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const colors = [PALETTE.green, PALETTE.sky, PALETTE.coral, PALETTE.gold, PALETTE.lilac];

  let scene;
  if (["orbit", "atom", "bintang", "bangun"].includes(preset)) {
    scene = <Orbit uid={uid} colors={colors} planetCount={preset === "atom" ? 3 : 4} />;
  } else if (preset === "gelombang" || preset === "rangkaian") {
    scene = <Waves colors={colors} />;
  } else if (preset === "grafik" || preset === "ekonomi") {
    scene = <Bars colors={colors} />;
  } else if (preset === "peta" || preset === "bumi") {
    scene = <MapScene colors={colors} />;
  } else {
    scene = <Cell colors={colors} />;
  }

  return (
    <div>
      <div className="relative aspect-video rounded-2xl overflow-hidden border border-black bg-gradient-to-b from-white to-gray">
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label={`Animasi konsep: ${label}`}
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <pattern id={`grid-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke={PALETTE.dark} strokeOpacity="0.07" />
            </pattern>
            <linearGradient id={`fade-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor={PALETTE.paper} />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill={`url(#fade-${uid})`} />
          <rect width="640" height="360" fill={`url(#grid-${uid})`} />
          <g opacity="0.9">{scene}</g>
          <text x="28" y="336" fontSize="13" fill={PALETTE.dark} opacity="0.6" letterSpacing="1.2">
            ANIMASI KONSEP · {label.toUpperCase()}
          </text>
        </svg>
      </div>
      <p className="mt-3 text-sm">
        Animasi di atas merangkum struktur utama bab. Gunakan tombol di samping untuk membuka
        rekomendasi video animasi dari kanal edukasi tepercaya.
      </p>
    </div>
  );
}
