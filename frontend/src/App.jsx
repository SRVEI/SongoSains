import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Katalog from "./pages/Katalog.jsx";
import MapelDetail from "./pages/MapelDetail.jsx";
import MateriDetail from "./pages/MateriDetail.jsx";
import Cari from "./pages/Cari.jsx";
import Tentang from "./pages/Tentang.jsx";
import Osn from "./pages/Osn.jsx";
import OsnBidang from "./pages/OsnBidang.jsx";
import OsnModul from "./pages/OsnModul.jsx";
import Masuk from "./pages/Masuk.jsx";
import Daftar from "./pages/Daftar.jsx";
import MintaPeran from "./pages/MintaPeran.jsx";
import Profil from "./pages/Profil.jsx";
import SoalTingkat from "./pages/SoalTingkat.jsx";
import PapanRumus from "./pages/PapanRumus.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useAuth } from "./lib/auth.jsx";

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
    window.scrollTo(0, 0);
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
      </main>
      <Footer />
    </div>
  );
}
