import { useCallback, useEffect, useRef, useState } from "react";

// Papan tulis interaktif: kanvas gambar bebas dengan warna, ketebalan,
// penghapus, teks rumus yang ditempel, undo, bersihkan, dan unduh PNG.
const WARNA = ["#ffffff", "#22e6ff", "#7CFC9B", "#ff4bd8", "#ffd166"];
const LATAR = "#101528";

export default function PapanTulis({ tempelTeks = null, onTempelSelesai }) {
  const kanvasRef = useRef(null);
  const [warna, setWarna] = useState(WARNA[0]);
  const [tebal, setTebal] = useState(3);
  const [alat, setAlat] = useState("pena"); // pena | penghapus
  const menggambar = useRef(false);
  const terakhir = useRef(null);
  const riwayat = useRef([]);
  const [bisaUndo, setBisaUndo] = useState(false);

  const konteks = () => kanvasRef.current?.getContext("2d") ?? null;

  const posisi = (e) => {
    const kanvas = kanvasRef.current;
    const rect = kanvas.getBoundingClientRect();
    return {
      x: ((e.clientX ?? e.touches?.[0]?.clientX) - rect.left) * (kanvas.width / rect.width),
      y: ((e.clientY ?? e.touches?.[0]?.clientY) - rect.top) * (kanvas.height / rect.height),
    };
  };

  // Simpan kondisi kanvas saat ini ke riwayat untuk undo.
  const simpanUndo = () => {
    const kanvas = kanvasRef.current;
    if (!kanvas) return;
    try {
      riwayat.current.push(kanvas.toDataURL());
      if (riwayat.current.length > 30) riwayat.current.shift();
      setBisaUndo(true);
    } catch {
      // kanvas belum siap, abaikan
    }
  };

  const mulai = useCallback(
    (e) => {
      e.preventDefault();
      simpanUndo();
      menggambar.current = true;
      terakhir.current = posisi(e);
    },
    []
  );

  const geser = useCallback(
    (e) => {
      if (!menggambar.current) return;
      e.preventDefault();
      const ctx = konteks();
      if (!ctx) return;
      const titik = posisi(e);
      ctx.strokeStyle = alat === "penghapus" ? LATAR : warna;
      ctx.lineWidth = alat === "penghapus" ? tebal * 8 : tebal;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(terakhir.current.x, terakhir.current.y);
      ctx.lineTo(titik.x, titik.y);
      ctx.stroke();
      terakhir.current = titik;
    },
    [alat, warna, tebal]
  );

  const berhenti = useCallback(() => {
    menggambar.current = false;
  }, []);

  // Tempel teks rumus yang dipilih guru ke papan, sedikit acak agar tidak tumpuk.
  useEffect(() => {
    if (!tempelTeks) return;
    const kanvas = kanvasRef.current;
    const ctx = konteks();
    if (!kanvas || !ctx) return;
    simpanUndo();
    const ukuran = 30;
    ctx.save();
    ctx.font = `${ukuran}px Georgia, serif`;
    ctx.fillStyle = "#22e6ff";
    ctx.textAlign = "center";
    const baris = tempelTeks.split("\n");
    const tengahY = kanvas.height / 2 - ((baris.length - 1) * ukuran) / 2 + (Math.random() * 160 - 80);
    baris.forEach((t, i) => ctx.fillText(t, kanvas.width / 2, tengahY + i * (ukuran + 6)));
    ctx.restore();
    onTempelSelesai?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempelTeks]);

  const undo = () => {
    const ctx = konteks();
    const data = riwayat.current.pop();
    if (!ctx || !data) return;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = data;
    setBisaUndo(riwayat.current.length > 0);
  };

  const bersihkan = () => {
    const ctx = konteks();
    if (!ctx) return;
    simpanUndo();
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  };

  const unduh = () => {
    const kanvas = kanvasRef.current;
    if (!kanvas) return;
    const link = document.createElement("a");
    link.download = "papan-rumus-songosains.png";
    link.href = kanvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="rounded-[35px] border border-line bg-raised p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="group" aria-label="Pilih warna pena">
          {WARNA.map((w) => (
            <button
              key={w}
              type="button"
              aria-label={`Warna ${w}`}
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
          className={`btn-mini ${alat === "penghapus" ? "bg-green text-ink" : ""}`}
          onClick={() => setAlat(alat === "penghapus" ? "pena" : "penghapus")}
        >
          {alat === "penghapus" ? "Mode penghapus aktif" : "Penghapus"}
        </button>
        <button type="button" className="btn-mini" onClick={undo} disabled={!bisaUndo}>
          Undo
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
        width={1200}
        height={640}
        className="mt-4 w-full cursor-crosshair touch-none rounded-2xl border border-line"
        style={{ backgroundColor: LATAR }}
        onMouseDown={mulai}
        onMouseMove={geser}
        onMouseUp={berhenti}
        onMouseLeave={berhenti}
        onTouchStart={mulai}
        onTouchMove={geser}
        onTouchEnd={berhenti}
        aria-label="Papan tulis interaktif"
      />
      <p className="mt-3 text-sm text-white/60">
        Gambar langsung di papan dengan mouse atau sentuhan. Klik “Tempel” pada rumus di sebelah
        kiri untuk menuliskannya otomatis ke papan.
      </p>
    </div>
  );
}
