import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Katalog from "./pages/Katalog.jsx";
import MapelDetail from "./pages/MapelDetail.jsx";
import MateriDetail from "./pages/MateriDetail.jsx";
import Cari from "./pages/Cari.jsx";
import Tentang from "./pages/Tentang.jsx";
import Dokumentasi from "./pages/Dokumentasi.jsx";
import NotFound from "./pages/NotFound.jsx";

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
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToHash />
      <Navbar />
      <main className="flex-1 pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cari" element={<Cari />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/dokumentasi" element={<Dokumentasi />} />
        <Route path="/katalog/:jenjang" element={<Katalog />} />
          <Route path="/katalog/:jenjang/:mapel" element={<MapelDetail />} />
          <Route path="/materi/:jenjang/:mapel/:slug" element={<MateriDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
