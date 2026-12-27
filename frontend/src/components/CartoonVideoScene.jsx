// Pemutar adegan video animasi kartun 3D.
// Setiap adegan menampilkan dunia kartun yang terasa nyata (sekolah, kota,
// laboratorium, angkasa dengan tata surya, dst.) lengkap dengan manusia kartun
// yang benar-benar bergerak: berjalan, menunjuk, kaget, berpikir, tertawa.
// Dialog dan penjelasan disampaikan dalam bahasa Indonesia, lengkap dengan
// suara (Web Speech API id-ID), gelembung dialog, dan gerak mulut tokoh.
// Naskah dan preset visual berasal dari osn-narasi.js + osn-adegan-preset.js.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { LATAR, TOKOH } from "../data/osn-adegan-preset.js";
import { buatPanggung } from "../lib/kartun-panggung.js";
import { dialogDariAdegan, teksUcapan } from "../lib/kartun-dialog.js";
import { adaSuaraIndonesia, bacakan, dukunganSuara, hentikanSuara } from "../lib/kartun-suara.js";

const LATAR_BAWAAN = ["sekolah", "rumah", "kota", "perpustakaan", "laboratorium", "sawah"];
const TOKOH_BAWAAN = ["rani", "bima"];
const AKSI_BAWAAN = ["kaget", "menunjuk", "mikir", "tertawa", "berjalan"];

function ringkasNaskah(naskah) {
  return String(naskah ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

// Durasi baca satu giliran dialog (dipakai bila suara dimatikan).
function durasiGiliran(teks) {
  const kata = String(teks).split(/\s+/).filter(Boolean).length;
  return Math.min(9000, Math.max(2600, 1600 + kata * 290));
}

function adeganDariNaskah(naskah) {
  const kalimat = ringkasNaskah(naskah)
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return kalimat.map((teks, i) => ({
    teks,
    latar: LATAR_BAWAAN[i % LATAR_BAWAAN.length],
    tokoh: [TOKOH_BAWAAN[i % TOKOH_BAWAAN.length]],
    aksi: AKSI_BAWAAN[i % AKSI_BAWAAN.length],
  }));
}

// Panggung Three.js: satu renderer, dunia diganti saat adegan berganti.
function Panggung({ adegan, berjalan, onSiap, panggungRef }) {
  const wadahRef = useRef(null);
  const jalanRef = useRef(berjalan);

  useEffect(() => {
    jalanRef.current = berjalan;
  }, [berjalan]);

  useEffect(() => {
    const wadah = wadahRef.current;
    if (!wadah) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      onSiap?.(false);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    wadah.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const kamera = new THREE.PerspectiveCamera(45, 1, 0.1, 260);
    const target = new THREE.Vector3(0, 1.8, 0);
    kamera.position.set(0, 2.8, 13);

    // Cahaya matahari berbayang hangat + langit lembut.
    const matahari = new THREE.DirectionalLight(0xfff4e0, 2.6);
    matahari.position.set(-12, 18, 14);
    matahari.castShadow = true;
    matahari.shadow.mapSize.set(1024, 1024);
    matahari.shadow.camera.left = -22;
    matahari.shadow.camera.right = 22;
    matahari.shadow.camera.top = 22;
    matahari.shadow.camera.bottom = -22;
    matahari.shadow.camera.far = 60;
    matahari.shadow.bias = -0.0012;
    scene.add(matahari);
    scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x6b7a5a, 1.35));
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    const panggung = buatPanggung(scene);
    if (panggungRef) panggungRef.current = panggung;
    panggung.pasang(adegan);

    const jam = new THREE.Clock();
    let elapsed = 0;
    let frame = 0;

    const ukur = () => {
      const w = wadah.clientWidth || 640;
      const h = wadah.clientHeight || 360;
      renderer.setSize(w, h, false);
      kamera.aspect = w / h;
      kamera.updateProjectionMatrix();
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(wadah);

    const gambar = () => {
      frame = requestAnimationFrame(gambar);
      const dt = Math.min(0.05, jam.getDelta());
      if (jalanRef.current) elapsed += dt;
      panggung.tik(dt, elapsed);
      panggung.sudutKamera(elapsed, kamera, target);
      renderer.render(scene, kamera);
    };
    gambar();
    onSiap?.(true);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      if (panggungRef) panggungRef.current = null;
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === wadah) wadah.removeChild(renderer.domElement);
    };
    // Renderer cukup dibuat sekali per pemasangan komponen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ganti dunia saat adegan aktif berganti.
  useEffect(() => {
    if (panggungRef?.current) panggungRef.current.pasang(adegan);
  }, [adegan, panggungRef]);

  return <div ref={wadahRef} className="absolute inset-0" aria-hidden="true" />;
}

export default function CartoonVideoScene({ judul, naskah = "", adegan, penjelasan = [] }) {
  const [berjalan, setBerjalan] = useState(true);
  const [suaraNyala, setSuaraNyala] = useState(true);
  const [indeks, setIndeks] = useState(0);
  const [giliranKe, setGiliranKe] = useState(0);
  const [sedangBicara, setSedangBicara] = useState(false);
  const [webglAda, setWebglAda] = useState(true);
  const [adaSuaraId, setAdaSuaraId] = useState(true);
  const panggungRef = useRef(null);
  const suaraSiap = useRef(dukunganSuara());

  const daftar = useMemo(() => {
    if (Array.isArray(adegan) && adegan.length > 0) return adegan;
    return adeganDariNaskah(naskah);
  }, [adegan, naskah]);

  const adeganAktif = daftar[indeks] ?? null;

  // Dialog berbahasa Indonesia untuk adegan aktif: siapa bicara & ucapannya.
  const dialogAktif = useMemo(() => dialogDariAdegan(adeganAktif ? [adeganAktif] : []), [adeganAktif]);
  const giliran = dialogAktif[giliranKe] ?? dialogAktif[0] ?? null;
  const teksGiliran = giliran ? teksUcapan(giliran) : "";

  // Saat pindah adegan: mulai lagi dari giliran pertama.
  useEffect(() => {
    setGiliranKe(0);
    setSedangBicara(false);
  }, [indeks, adegan, naskah]);

  // Maju ke giliran berikutnya, atau ke adegan berikutnya bila giliran habis.
  // Dihitung dari nilai terkini agar aman saat ramah StrictMode.
  const lanjut = useCallback(() => {
    if (giliranKe + 1 < dialogAktif.length) {
      setGiliranKe(giliranKe + 1);
    } else {
      setGiliranKe(0);
      setIndeks((i) => (i + 1) % Math.max(1, daftar.length));
    }
  }, [giliranKe, dialogAktif.length, daftar.length]);

  // Bacakan giliran aktif dengan suara Indonesia; mulut tokoh ikut bergerak.
  useEffect(() => {
    if (!giliran || !berjalan) return undefined;
    let batal = false;

    const kursor = panggungRef.current;
    const nyalakan = () => {
      if (!batal) setSedangBicara(true);
      if (kursor) kursor.bicara(giliran.siapa);
    };
    const matikan = () => {
      if (!batal) setSedangBicara(false);
      if (kursor) kursor.bicara(null);
    };

    if (!suaraNyala || !suaraSiap.current) {
      // Tanpa suara: tampilkan dialog selama durasi baca wajar.
      nyalakan();
      const timer = window.setTimeout(() => {
        matikan();
        lanjut();
      }, durasiGiliran(teksGiliran));
      return () => {
        batal = true;
        window.clearTimeout(timer);
        matikan();
      };
    }

    nyalakan();
    const mulai = Date.now();
    let selesai = false;
    let timerJeda = null;
    bacakan(teksGiliran, {
      siapa: giliran.siapa,
      kecepatan: 0.92,
      onMulai: nyalakan,
    }).then(() => {
      if (selesai || batal) return;
      selesai = true;
      matikan();
      const lewat = Date.now() - mulai;
      // Jangan langsung lompat kalau ucapan gagal/terlalu cepat.
      const sisa = Math.max(0, 900 - lewat);
      timerJeda = window.setTimeout(() => {
        if (!batal) lanjut();
      }, Math.min(sisa, 900));
    });

    return () => {
      batal = true;
      window.clearTimeout(timerJeda);
      hentikanSuara();
      matikan();
    };
  }, [giliran, teksGiliran, berjalan, suaraNyala, lanjut, indeks]);

  // Deteksi ketersediaan suara bahasa Indonesia setelah daftar suara dimuat.
  useEffect(() => {
    if (!suaraSiap.current) return undefined;
    const cek = () => {
      setAdaSuaraId(adaSuaraIndonesia());
    };
    cek();
    window.speechSynthesis.addEventListener?.("voiceschanged", cek);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", cek);
  }, []);

  // Kembali ke awal saat konten berganti (pindah modul).
  useEffect(() => {
    setIndeks(0);
  }, [adegan, naskah]);

  if (!adeganAktif) {
    return (
      <div className="rounded-2xl border border-line bg-raised p-6 text-center text-white/70">
        Naskah animasi belum tersedia untuk materi ini.
      </div>
    );
  }

  const latar = LATAR[adeganAktif.latar] ?? LATAR.sekolah;
  const tokoh = (adeganAktif.tokoh ?? []).slice(0, 2);
  const namaTokohAktif = tokoh.map((t) => TOKOH[t]?.nama ?? t);
  const namaPembicara = giliran ? giliran.nama : TOKOH[tokoh[0]]?.nama ?? tokoh[0] ?? "Narator";

  // Satu penjelasan per adegan, dipilih bergiliran dari daftar konsep.
  const penjelasanAktif = useMemo(() => {
    if (!Array.isArray(penjelasan) || penjelasan.length === 0) return null;
    const item = penjelasan[indeks % penjelasan.length];
    if (!item) return null;
    return typeof item === "string" ? { isi: item } : item;
  }, [penjelasan, indeks]);

  const suaraTersedia = suaraSiap.current;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-raised to-ink">
      <div className="relative h-[300px] sm:h-[420px]" aria-label={`Panggung animasi kartun: ${judul}`}>
        {webglAda ? (
          <Panggung adegan={adeganAktif} berjalan={berjalan} onSiap={(ok) => setWebglAda(ok !== false)} panggungRef={panggungRef} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-white/70">
            Browser ini belum mendukung tampilan 3D (WebGL). Cerita tetap berjalan di bawah.
          </div>
        )}

        {/* Lapisan sinematik: gradasi gelap agar teks terbaca di atas 3D */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Arahan panggung: latar + tokoh */}
        <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {latar.nama}
          </span>
          {namaTokohAktif.length > 0 && (
            <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs text-white/90 backdrop-blur">
              {namaTokohAktif.join(" & ")}
            </span>
          )}
          {!suaraTersedia && (
            <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs text-white/80 backdrop-blur">
              🔇 suara tidak tersedia
            </span>
          )}
        </div>

        <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-line bg-black/60 px-3 py-1 text-xs">
          Adegan {indeks + 1}/{daftar.length}
        </span>

        {/* Gelembung dialog berbahasa Indonesia */}
        <div
          key={`dialog-${indeks}-${giliranKe}`}
          className="adegan-teks pointer-events-none absolute inset-x-4 bottom-4 mx-auto max-w-[92%] sm:max-w-[78%]"
        >
          <div className="rounded-2xl border border-white/20 bg-ink/90 px-4 py-3 text-center text-white shadow-xl backdrop-blur">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-green">
              {namaPembicara}
            </p>
            <p className="text-sm leading-relaxed sm:text-base">{giliran ? giliran.teks : adeganAktif.teks}</p>
          </div>
        </div>

        {/* Penanda sedang berbicara */}
        {sedangBicara && (
          <span className="pointer-events-none absolute left-4 top-14 rounded-full bg-green/90 px-2.5 py-0.5 text-[11px] font-medium text-ink">
            🔊 {namaPembicara} sedang berkata
          </span>
        )}
      </div>

      {penjelasanAktif && (
        <div className="border-t border-line bg-surface/80 px-4 py-3">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-green">
            <span aria-hidden="true">💡</span> Penjelasan sains (bahasa Indonesia)
          </p>
          <p className="mt-1 text-sm leading-relaxed text-white/85">
            {penjelasanAktif.istilah && (
              <span className="font-medium text-white">{penjelasanAktif.istilah}. </span>
            )}
            {penjelasanAktif.isi}
          </p>
        </div>
      )}

      {/* Transkrip dialog adegan aktif dari awal sampai akhir */}
      {dialogAktif.length > 1 && (
        <div className="border-t border-line px-4 py-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-white/60">Dialog adegan ini</p>
          <ol className="space-y-1">
            {dialogAktif.map((g, i) => (
              <li
                key={i}
                className={
                  i === giliranKe
                    ? "rounded-lg bg-green/15 px-2 py-1 text-sm text-white"
                    : "rounded-lg px-2 py-1 text-sm text-white/55"
                }
              >
                <span className="font-medium">{g.nama}:</span> {g.teks}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="btn-mini"
            onClick={() => setIndeks((nilai) => (nilai - 1 + daftar.length) % daftar.length)}
            aria-label="Adegan sebelumnya"
          >
            ←
          </button>
          <button
            type="button"
            className="btn-mini"
            aria-pressed={berjalan}
            onClick={() => setBerjalan((nilai) => !nilai)}
          >
            {berjalan ? "Jeda" : "Putar"}
          </button>
          <button
            type="button"
            className="btn-mini"
            onClick={() => setIndeks((nilai) => (nilai + 1) % daftar.length)}
            aria-label="Adegan berikutnya"
          >
            →
          </button>
          <button
            type="button"
            className={suaraNyala ? "btn-mini border-green text-green" : "btn-mini"}
            aria-pressed={suaraNyala}
            disabled={!suaraTersedia}
            title={suaraTersedia ? "Nyalakan/matikan suara dialog bahasa Indonesia" : "Browser ini tidak mendukung suara"}
            onClick={() => setSuaraNyala((nilai) => !nilai)}
          >
            {suaraNyala ? "🔊 Suara Indonesia nyala" : "🔇 Suara Indonesia mati"}
          </button>
          <div className="ml-2 flex gap-1" aria-hidden="true">
            {daftar.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${i === indeks ? "bg-green" : "bg-white/30"}`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-white/70">
          Dialog bahasa Indonesia — ikuti ceritanya di panggung
        </p>
      </div>

      {(!suaraTersedia || !adaSuaraId) && (
        <div className="border-t border-line px-4 py-2 text-xs text-white/60">
          {!suaraTersedia
            ? "Browser ini tidak mendukung suara. Dialog tetap tampil sebagai teks berbahasa Indonesia."
            : "Suara bahasa Indonesia belum terpasang di perangkat ini, jadi suara dialog memakai suara bawaan. Pasang paket suara Indonesia (Windows: Pengaturan → Waktu & bahasa → Bahasa), lalu muat ulang halaman."}
        </div>
      )}
    </div>
  );
}
