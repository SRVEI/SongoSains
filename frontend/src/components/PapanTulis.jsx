import { useEffect, useRef, useState } from "react";
import { buatRiwayat, bungkusTeks } from "../lib/papan.js";

// Papan tulis interaktif: gambar bebas (mouse, sentuhan, atau pena) dengan
// warna, ketebalan, penghapus, teks rumus yang ditempel, undo/redo (juga lewat
// Ctrl+Z / Ctrl+Y), bersihkan, dan unduh PNG.
const WARNA = ["#ffffff", "#22e6ff", "#7CFC9B", "#ff4bd8", "#ffd166"];
const NAMA_WARNA = {
  "#ffffff": "putih",
  "#22e6ff": "cyan",
  "#7CFC9B": "hijau",
  "#ff4bd8": "merah muda",
  "#ffd166": "kuning",
};
const LATAR = "#101528";
const LEBAR = 1200;
const TINGGI = 640;
const MARGIN = 60;

// tempel: { id, teks } — objek baru tiap kali menempel, sehingga rumus yang
// sama bisa ditempel berulang tanpa me-remount (dan menghapus) papan.
export default function PapanTulis({ tempel = null, onTempelSelesai }) {
  const kanvasRef = useRef(null);
  const riwayat = useRef(buatRiwayat(30));
  const menggambar = useRef(false);
  const terakhir = useRef(null);
  const offsetTempel = useRef(0);
  const urutanPulih = useRef(0);
  const [warna, setWarna] = useState(WARNA[0]);
  const [tebal, setTebal] = useState(3);
  const [alat, setAlat] = useState("pena"); // pena | penghapus
  const [status, setStatus] = useState({ undo: false, redo: false });
  const [pesan, setPesan] = useState("");

  const konteks = () => kanvasRef.current?.getContext("2d") ?? null;
  const segarkanStatus = () =>
    setStatus({ undo: riwayat.current.bisaUndo(), redo: riwayat.current.bisaRedo() });

  const ambil = () => {
    try {
      return kanvasRef.current?.toDataURL() ?? null;
    } catch {
      return null;
    }
  };

  const simpanUndo = () => {
    const snapshot = ambil();
    if (snapshot) riwayat.current.simpan(snapshot);
    segarkanStatus();
  };

  const pulihkan = (dataUrl) => {
    const ctx = konteks();
    if (!ctx || !dataUrl) return;
    const urutan = (urutanPulih.current += 1);
    const img = new Image();
    img.onload = () => {
      // Abaikan hasil yang sudah basi bila ada undo/redo lebih baru.
      if (urutan !== urutanPulih.current) return;
      ctx.clearRect(0, 0, LEBAR, TINGGI);
      ctx.drawImage(img, 0, 0);
    };
    img.src = dataUrl;
  };

  const undo = () => {
    const sekarang = ambil();
    const tujuan = sekarang ? riwayat.current.mundur(sekarang) : null;
    if (tujuan) pulihkan(tujuan);
    segarkanStatus();
  };

  const redo = () => {
    const sekarang = ambil();
    const tujuan = sekarang ? riwayat.current.maju(sekarang) : null;
    if (tujuan) pulihkan(tujuan);
    segarkanStatus();
  };

  const posisi = (e) => {
    const rect = kanvasRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
    return {
      x: (e.clientX - rect.left) * (LEBAR / rect.width),
      y: (e.clientY - rect.top) * (TINGGI / rect.height),
    };
  };

  const gambarSegmen = (dari, ke, e) => {
    const ctx = konteks();
    if (!ctx) return;
    const hapus = alat === "penghapus";
    // Pena yang peka tekanan menebalkan garis; mouse/sentuhan memakai tebal tetap.
    const tekanan = e.pointerType === "pen" && e.pressure > 0 ? 0.4 + e.pressure * 1.2 : 1;
    ctx.save();
    ctx.globalCompositeOperation = hapus ? "destination-out" : "source-over";
    ctx.strokeStyle = hapus ? "#000" : warna;
    ctx.lineWidth = (hapus ? tebal * 8 : tebal) * tekanan;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(dari.x, dari.y);
    ctx.lineTo(ke.x, ke.y);
    ctx.stroke();
    ctx.restore();
  };

  const mulai = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    simpanUndo();
    menggambar.current = true;
    const titik = posisi(e);
    terakhir.current = titik;
    gambarSegmen(titik, titik, e); // satu klik tetap menghasilkan titik
  };

  const geser = (e) => {
    if (!menggambar.current) return;
    const titik = posisi(e);
    gambarSegmen(terakhir.current, titik, e);
    terakhir.current = titik;
  };

  const berhenti = () => {
    menggambar.current = false;
    terakhir.current = null;
  };

  // Tempel teks rumus: dibungkus agar tidak terpotong, lalu disusun ke bawah
  // dari tempelan sebelumnya (kembali ke atas bila papan penuh).
  useEffect(() => {
    if (!tempel?.teks) return;
    const ctx = konteks();
    if (!ctx) return;
    simpanUndo();
    const ukuran = 30;
    const jarak = ukuran + 8;
    ctx.save();
    ctx.font = `${ukuran}px Georgia, serif`;
    ctx.fillStyle = "#22e6ff";
    ctx.textAlign = "center";
    const baris = bungkusTeks(tempel.teks, LEBAR - MARGIN * 2, (s) => ctx.measureText(s).width);
    const tinggiBlok = baris.length * jarak;
    let y = MARGIN + ukuran + offsetTempel.current;
    if (y + (baris.length - 1) * jarak > TINGGI - MARGIN) {
      offsetTempel.current = 0;
      y = MARGIN + ukuran;
    }
    baris.forEach((teks, i) => ctx.fillText(teks, LEBAR / 2, y + i * jarak));
    ctx.restore();
    offsetTempel.current += tinggiBlok + 16;
    setPesan("Rumus ditempel ke papan.");
    onTempelSelesai?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempel]);

  const bersihkan = () => {
    const ctx = konteks();
    if (!ctx) return;
    simpanUndo();
    ctx.clearRect(0, 0, LEBAR, TINGGI);
    offsetTempel.current = 0;
    setPesan("Papan dibersihkan. Tekan Undo atau Ctrl+Z untuk membatalkan.");
  };

  // Latar gelap digambar ke salinan agar PNG hasil unduhan tidak transparan.
  const unduh = () => {
    const kanvas = kanvasRef.current;
    if (!kanvas) return;
    const salinan = document.createElement("canvas");
    salinan.width = LEBAR;
    salinan.height = TINGGI;
    const ctx = salinan.getContext("2d");
    ctx.fillStyle = LATAR;
    ctx.fillRect(0, 0, LEBAR, TINGGI);
    ctx.drawImage(kanvas, 0, 0);
    const link = document.createElement("a");
    link.download = "papan-rumus-songosains.png";
    link.href = salinan.toDataURL("image/png");
    link.click();
    setPesan("Gambar papan diunduh.");
  };

  const tekanTombol = (e) => {
    const kombinasi = e.ctrlKey || e.metaKey;
    if (!kombinasi) return;
    const tombol = e.key.toLowerCase();
    if (tombol === "z" && !e.shiftKey) {
      e.preventDefault();
      undo();
    } else if (tombol === "y" || (tombol === "z" && e.shiftKey)) {
      e.preventDefault();
      redo();
    }
  };

  return (
    <div className="rounded-[35px] border border-line bg-raised p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="group" aria-label="Pilih warna pena">
          {WARNA.map((w) => (
            <button
              key={w}
              type="button"
              aria-label={`Warna ${NAMA_WARNA[w]}`}
              aria-pressed={warna === w && alat === "pena"}
              onClick={() => {
                setWarna(w);
                setAlat("pena");
              }}
              className={`h-8 w-8 rounded-full border-2 transition-transform ${
                warna === w && alat === "pena" ? "scale-110 border-white" : "border-line"
              }`}
              style={{ backgroundColor: w }}
            />
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm">
          Tebal
          <input
            type="range"
            min="1"
            max="12"
            value={tebal}
            onChange={(e) => setTebal(Number(e.target.value))}
            className="accent-[#22e6ff]"
          />
        </label>
        <button
          type="button"
          aria-pressed={alat === "penghapus"}
          className={`btn-mini ${alat === "penghapus" ? "bg-green text-ink" : ""}`}
          onClick={() => setAlat(alat === "penghapus" ? "pena" : "penghapus")}
        >
          {alat === "penghapus" ? "Mode penghapus aktif" : "Penghapus"}
        </button>
        <button type="button" className="btn-mini" onClick={undo} disabled={!status.undo}>
          Undo
        </button>
        <button type="button" className="btn-mini" onClick={redo} disabled={!status.redo}>
          Redo
        </button>
        <button type="button" className="btn-mini" onClick={bersihkan}>
          Bersihkan
        </button>
        <button type="button" className="btn-mini" onClick={unduh}>
          Unduh PNG
        </button>
      </div>
      <canvas
        ref={kanvasRef}
        width={LEBAR}
        height={TINGGI}
        tabIndex={0}
        className="mt-4 w-full cursor-crosshair touch-none rounded-2xl border border-line"
        style={{ backgroundColor: LATAR }}
        onPointerDown={mulai}
        onPointerMove={geser}
        onPointerUp={berhenti}
        onPointerCancel={berhenti}
        onKeyDown={tekanTombol}
        aria-label="Papan tulis interaktif. Gambar dengan mouse, sentuhan, atau pena. Ctrl+Z untuk undo, Ctrl+Y untuk redo."
      />
      <p className="mt-3 text-sm text-white/60">
        Gambar langsung di papan dengan mouse, sentuhan, atau pena. Klik “Tempel” pada rumus di
        sebelah kiri untuk menuliskannya otomatis ke papan. Pintasan: Ctrl+Z undo, Ctrl+Y redo.
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {pesan}
      </p>
    </div>
  );
}
