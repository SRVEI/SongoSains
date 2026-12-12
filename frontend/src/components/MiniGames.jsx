import { useEffect, useMemo, useRef, useState } from "react";

// Skor terbaik disimpan di localStorage per kunci mini game (tanpa akun).
function bacaSkor(kunci) {
  try {
    const raw = JSON.parse(localStorage.getItem("songosains:skor") ?? "{}");
    return raw[kunci] ?? {};
  } catch {
    return {};
  }
}

function simpanSkor(kunci, skor) {
  try {
    const raw = JSON.parse(localStorage.getItem("songosains:skor") ?? "{}");
    raw[kunci] = { ...raw[kunci], skor: Math.max(raw[kunci]?.skor ?? 0, skor) };
    localStorage.setItem("songosains:skor", JSON.stringify(raw));
  } catch {
    /* abaikan */
  }
}

function kocok(daftar) {
  const hasil = [...daftar];
  for (let i = hasil.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }
  return hasil;
}

function persen(benar, total) {
  return total > 0 ? Math.round((benar / total) * 100) : 0;
}

function KartuSkor({ judul, nilai, children }) {
  return (
    <div className="rounded-2xl border-2 border-black bg-white p-5">
      <p className="text-sm uppercase tracking-wide">{judul}</p>
      <p className="mt-1 text-3xl font-medium">{nilai}</p>
      {children}
    </div>
  );
}

function KuisKilat({ soal, kunci }) {
  const [mulai, setMulai] = useState(false);
  const [selesai, setSelesai] = useState(false);
  const [pertanyaan, setPertanyaan] = useState([]);
  const [indeks, setIndeks] = useState(0);
  const [benar, setBenar] = useState(0);
  const [dijawab, setDijawab] = useState(0);
  const [pilihan, setPilihan] = useState(null);
  const [sisa, setSisa] = useState(60);
  const tersimpan = useRef(false);
  const skorTerbaik = bacaSkor(kunci).skor;

  useEffect(() => {
    if (!mulai || selesai) return undefined;
    if (sisa <= 0) {
      setSelesai(true);
      return undefined;
    }
    const timer = setTimeout(() => setSisa((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [mulai, selesai, sisa]);

  useEffect(() => {
    if (pilihan === null || selesai) return undefined;
    const timer = setTimeout(() => {
      if (indeks + 1 >= pertanyaan.length) {
        setSelesai(true);
      } else {
        setIndeks((n) => n + 1);
        setPilihan(null);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [pilihan, indeks, pertanyaan.length, selesai]);

  useEffect(() => {
    if (!selesai || tersimpan.current) return;
    tersimpan.current = true;
    simpanSkor(kunci, persen(benar, dijawab));
  }, [selesai, benar, dijawab, kunci]);

  function mulaiKuis() {
    setPertanyaan(kocok(soal));
    setIndeks(0);
    setBenar(0);
    setDijawab(0);
    setPilihan(null);
    setSisa(60);
    setSelesai(false);
    setMulai(true);
    tersimpan.current = false;
  }

  if (soal.length === 0) {
    return <p className="p-6 text-center">Soal kuis kilat belum tersedia untuk bab ini.</p>;
  }

  if (!mulai) {
    return (
      <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8">
        <h3 className="text-2xl font-medium">Kuis Kilat 60 detik</h3>
        <p className="mt-2 max-w-xl">
          Jawab sebanyak mungkin soal dengan benar sebelum waktu habis. Setiap jawaban langsung
          diberi umpan balik.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <KartuSkor judul="Soal tersedia" nilai={soal.length} />
          <KartuSkor judul="Skor terbaik" nilai={skorTerbaik != null ? `${skorTerbaik}%` : "—"} />
        </div>
        <button className="btn-primary mt-6" onClick={mulaiKuis}>
          Mulai kuis kilat
        </button>
      </div>
    );
  }

  if (selesai) {
    const nilai = persen(benar, dijawab);
    return (
      <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8">
        <h3 className="text-2xl font-medium">Waktu habis!</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <KartuSkor judul="Benar" nilai={benar} />
          <KartuSkor judul="Dijawab" nilai={dijawab} />
          <KartuSkor judul="Akurasi" nilai={`${nilai}%`} />
        </div>
        <p className="mt-4">
          {nilai >= 80
            ? "Kecepatan dan ketepatanmu sudah bagus. Coba lagi untuk mempertajam refleks."
            : "Baca ulang materi dan pembahasan tryout, lalu ulangi kuis kilat."}
        </p>
        <button className="btn-primary mt-6" onClick={mulaiKuis}>
          Main lagi
        </button>
      </div>
    );
  }

  const kini = pertanyaan[indeks];

  return (
    <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">
          Soal {indeks + 1} / {pertanyaan.length}
        </p>
        <p className={`rounded-full border border-black px-3 py-1 text-sm ${sisa <= 10 ? "bg-red-100" : "bg-green"}`}>
          Sisa waktu: {sisa} detik
        </p>
      </div>
      <p className="mt-2 text-sm">
        Benar {benar} · Dijawab {dijawab}
      </p>
      <h3 className="mt-5 text-xl font-medium">{kini.tanya}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {kini.pilihan.map((opsi, i) => {
          const dipilih = pilihan === i;
          const kunciJawaban = kini.jawaban === i;
          let kelas = "border-black bg-white hover:bg-gray";
          if (pilihan !== null) {
            if (kunciJawaban) kelas = "border-black bg-green";
            else if (dipilih) kelas = "border-red-600 bg-red-50";
            else kelas = "border-black/20 bg-white opacity-60";
          }
          return (
            <button
              key={`${opsi}-${i}`}
              type="button"
              disabled={pilihan !== null}
              onClick={() => {
                setPilihan(i);
                setDijawab((n) => n + 1);
                if (i === kini.jawaban) setBenar((n) => n + 1);
              }}
              className={`rounded-2xl border-2 p-4 text-left transition-colors ${kelas}`}
            >
              <span className="font-medium mr-2">{"ABCD"[i]}.</span>
              {opsi}
            </button>
          );
        })}
      </div>
      {pilihan !== null && (
        <p className="mt-4 text-sm">
          {pilihan === kini.jawaban ? "Benar!" : `Belum tepat. Jawaban: ${"ABCD"[kini.jawaban]}.`}{" "}
          {kini.bahas}
        </p>
      )}
    </div>
  );
}

function CocokkanKonsep({ poin, kunci }) {
  const pasangan = useMemo(() => poin.slice(0, 4).map((p, i) => ({ id: i, ...p })), [poin]);
  const [istilah, setIstilah] = useState(() => kocok(pasangan));
  const [definisi, setDefinisi] = useState(() => kocok(pasangan));
  const [dipilih, setDipilih] = useState(null);
  const [cocok, setCocok] = useState([]);
  const [salah, setSalah] = useState(null);
  const tersimpan = useRef(false);
  const selesai = cocok.length === pasangan.length && pasangan.length > 0;
  const skorTerbaik = bacaSkor(kunci).skor;

  useEffect(() => {
    if (!selesai || tersimpan.current) return;
    tersimpan.current = true;
    simpanSkor(kunci, 100);
  }, [selesai, kunci]);

  function ulang() {
    setIstilah(kocok(pasangan));
    setDefinisi(kocok(pasangan));
    setDipilih(null);
    setCocok([]);
    setSalah(null);
    tersimpan.current = false;
  }

  function pilihIstilah(id) {
    if (cocok.includes(id)) return;
    setDipilih(dipilih === id ? null : id);
  }

  function pilihDefinisi(id) {
    if (cocok.includes(id) || dipilih === null) return;
    if (dipilih === id) {
      setCocok((prev) => [...prev, id]);
      setDipilih(null);
    } else {
      setSalah(id);
      setTimeout(() => setSalah(null), 500);
      setDipilih(null);
    }
  }

  if (pasangan.length < 2) {
    return <p className="p-6 text-center">Konsep untuk permainan ini belum cukup.</p>;
  }

  return (
    <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-medium">Cocokkan Konsep</h3>
          <p className="text-sm mt-1">
            Klik satu istilah di kiri, lalu klik definisi yang tepat di kanan.
          </p>
        </div>
        <p className="text-sm">
          Cocok: <span className="font-medium">{cocok.length}</span>/{pasangan.length} · Terbaik:{" "}
          {skorTerbaik != null ? `${skorTerbaik}%` : "—"}
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wide">Istilah</p>
          <div className="space-y-3">
            {istilah.map((item) => {
              const aktif = dipilih === item.id;
              const beres = cocok.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-peran="istilah"
                  data-id={item.id}
                  disabled={beres}
                  onClick={() => pilihIstilah(item.id)}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition-colors ${
                    beres
                      ? "border-black bg-green opacity-70"
                      : aktif
                        ? "border-black bg-sky-100"
                        : "border-black bg-white hover:bg-gray"
                  }`}
                >
                  {item.istilah}
                  {beres && <span className="ml-2 text-sm">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wide">Definisi</p>
          <div className="space-y-3">
            {definisi.map((item) => {
              const beres = cocok.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-peran="definisi"
                  data-id={item.id}
                  disabled={beres}
                  onClick={() => pilihDefinisi(item.id)}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition-colors ${
                    beres
                      ? "border-black bg-green opacity-70"
                      : salah === item.id
                        ? "border-red-600 bg-red-50"
                        : "border-black bg-white hover:bg-gray"
                  }`}
                >
                  {item.isi}
                  {beres && <span className="ml-2 text-sm">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selesai && (
        <div role="status" className="mt-6 rounded-2xl border-2 border-black bg-green p-5">
          <p className="text-lg font-medium">Semua pasangan cocok!</p>
          <p className="text-sm">Kamu sudah menguasai istilah kunci bab ini.</p>
          <button className="btn-secondary mt-4" onClick={ulang}>
            Acak ulang
          </button>
        </div>
      )}
    </div>
  );
}

function KartuKonsep({ poin, kunci }) {
  const [indeks, setIndeks] = useState(0);
  const [terbuka, setTerbuka] = useState(false);
  const [paham, setPaham] = useState([]);
  const [selesai, setSelesai] = useState(false);
  const tersimpan = useRef(false);
  const skorTerbaik = bacaSkor(kunci).skor;

  useEffect(() => {
    if (!selesai || tersimpan.current) return;
    tersimpan.current = true;
    simpanSkor(kunci, persen(paham.length, poin.length));
  }, [selesai, paham.length, poin.length, kunci]);

  function ulang() {
    setIndeks(0);
    setTerbuka(false);
    setPaham([]);
    setSelesai(false);
    tersimpan.current = false;
  }

  function lanjut(kuasai) {
    if (kuasai) setPaham((prev) => [...prev, indeks]);
    if (indeks + 1 >= poin.length) {
      setSelesai(true);
    } else {
      setIndeks((n) => n + 1);
      setTerbuka(false);
    }
  }

  if (poin.length === 0) {
    return <p className="p-6 text-center">Kartu konsep belum tersedia untuk bab ini.</p>;
  }

  if (selesai) {
    const nilai = persen(paham.length, poin.length);
    return (
      <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8">
        <h3 className="text-2xl font-medium">Selesai membaca kartu</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <KartuSkor judul="Dipahami" nilai={paham.length} />
          <KartuSkor judul="Total kartu" nilai={poin.length} />
          <KartuSkor judul="Penguasaan" nilai={`${nilai}%`} />
        </div>
        <p className="mt-4">
          {nilai >= 80
            ? "Konsep kunci sudah kamu kuasai. Lanjut ke tryout untuk menguji penerapan."
            : "Ulangi kartu yang belum dipahami, lalu coba lagi."}
        </p>
        <button className="btn-primary mt-6" onClick={ulang}>
          Ulangi kartu
        </button>
      </div>
    );
  }

  const kartu = poin[indeks];

  return (
    <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-medium">Kartu Konsep</h3>
          <p className="text-sm mt-1">Balik kartu, lalu tandai apakah kamu sudah paham.</p>
        </div>
        <p className="text-sm">
          Kartu {indeks + 1}/{poin.length} · Terbaik:{" "}
          {skorTerbaik != null ? `${skorTerbaik}%` : "—"}
        </p>
      </div>

      <button
        type="button"
        data-peran="kartu"
        onClick={() => setTerbuka((v) => !v)}
        className="mt-6 min-h-[220px] w-full rounded-3xl border-2 border-black bg-gray p-8 text-left transition-colors hover:bg-green/40"
        aria-pressed={terbuka}
      >
        <p className="text-sm uppercase tracking-wide">{terbuka ? "Penjelasan" : "Istilah"}</p>
        <p className="mt-3 text-2xl font-medium">{terbuka ? kartu.isi : kartu.istilah}</p>
        <p className="mt-5 text-sm underline underline-offset-4">
          {terbuka ? "Sembunyikan penjelasan" : "Klik untuk membalik kartu"}
        </p>
      </button>

      <div className="mt-5 flex flex-wrap gap-3">
        <button className="btn-primary" onClick={() => lanjut(true)}>
          Sudah paham
        </button>
        <button className="btn-secondary" onClick={() => lanjut(false)}>
          Ulangi nanti
        </button>
      </div>
    </div>
  );
}

export default function MiniGames({ modul, modulKey }) {
  const [game, setGame] = useState("kilat");
  const poin = (modul.poin ?? []).filter((p) => p.istilah && p.isi);
  const soal = modul.tryout ?? [];

  const pilihan = [
    { id: "kilat", label: "Kuis Kilat" },
    { id: "cocok", label: "Cocokkan Konsep" },
    { id: "kartu", label: "Kartu Konsep" },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6" role="tablist" aria-label="Pilih mini games">
        {pilihan.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={game === item.id}
            className={game === item.id ? "btn-primary" : "btn-secondary"}
            onClick={() => setGame(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {game === "kilat" && <KuisKilat soal={soal} kunci={`${modulKey}#kilat`} />}
      {game === "cocok" && <CocokkanKonsep poin={poin} kunci={`${modulKey}#cocok`} />}
      {game === "kartu" && <KartuKonsep poin={poin} kunci={`${modulKey}#kartu`} />}
    </div>
  );
}
