import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { useAuth } from "./lib/auth.jsx";

// Load halaman saat dibutuhkan agar bundle awal tetap ringan.
const Home = lazy(() => import("./pages/Home.jsx"));
const Katalog = lazy(() => import("./pages/Katalog.jsx"));
const MapelDetail = lazy(() => import("./pages/MapelDetail.jsx"));
const MateriDetail = lazy(() => import("./pages/MateriDetail.jsx"));
const Cari = lazy(() => import("./pages/Cari.jsx"));
const Tentang = lazy(() => import("./pages/Tentang.jsx"));
const Osn = lazy(() => import("./pages/Osn.jsx"));
const OsnBidang = lazy(() => import("./pages/OsnBidang.jsx"));
const OsnModul = lazy(() => import("./pages/OsnModul.jsx"));
const Masuk = lazy(() => import("./pages/Masuk.jsx"));
const Daftar = lazy(() => import("./pages/Daftar.jsx"));
const MintaPeran = lazy(() => import("./pages/MintaPeran.jsx"));
const Profil = lazy(() => import("./pages/Profil.jsx"));
const SoalTingkat = lazy(() => import("./pages/SoalTingkat.jsx"));
const PapanRumus = lazy(() => import("./pages/PapanRumus.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function PageFallback() {
  return (
    <div className="container-page py-12" role="status" aria-live="polite">
      <div className="h-2 w-24 rounded-full bg-green" />
      <p className="mt-4 text-sm text-white/60">Memuat halaman...</p>
    </div>
  );
}

// Menggulir ke #anchor setelah pindah halaman, atau ke atas jika tanpa hash.
function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // CSS html { scroll-behavior: smooth } akan menganimasikan scrollTo biasa
    // sehingga halaman terlihat meluncur/berkedip tiap pindah rute.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { syncError, authError, clearErrors } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {(authError || syncError) && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-[60] max-w-md rounded-2xl border border-red-500 bg-raised p-4 text-red-200 shadow-lg"
        >
          <p>
            {authError
              ? authError
              : `Skor tersimpan di perangkat, tetapi gagal disinkronkan: ${syncError}`}
          </p>
          <button className="mt-2 underline" onClick={clearErrors}>
            Tutup
          </button>
        </div>
      )}

      <ScrollToHash />
      <Navbar />

      <main className="flex-1 pt-24">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cari" element={<Cari />} />
            <Route path="/tentang" element={<Tentang />} />
            <Route path="/katalog/:jenjang" element={<Katalog />} />
            <Route path="/katalog/:jenjang/:mapel" element={<MapelDetail />} />
            <Route path="/materi/:jenjang/:mapel/:slug" element={<MateriDetail />} />
            <Route path="/osn" element={<Osn />} />
            <Route path="/osn/:jenjang" element={<Osn />} />
            <Route path="/osn/:jenjang/:bidang" element={<OsnBidang />} />
            <Route path="/osn/:jenjang/:bidang/:modul" element={<OsnModul />} />
            <Route path="/masuk" element={<Masuk />} />
            <Route path="/daftar" element={<Daftar />} />
            <Route path="/minta-peran" element={<MintaPeran />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/soal" element={<Navigate to="/soal/osn-k" replace />} />
            <Route path="/soal/:tingkat" element={<SoalTingkat />} />
            <Route path="/soal/:tingkat/:jenjang/:bidang" element={<SoalTingkat />} />
            <Route path="/papan-rumus" element={<PapanRumus />} />
            <Route path="/papan-rumus/:jenjang" element={<PapanRumus />} />
            <Route path="/papan-rumus/:jenjang/:bidang" element={<PapanRumus />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
