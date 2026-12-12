import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Katalog from "./pages/Katalog.jsx";
import MapelDetail from "./pages/MapelDetail.jsx";
import MateriDetail from "./pages/MateriDetail.jsx";
import Osn from "./pages/Osn.jsx";
import OsnBidang from "./pages/OsnBidang.jsx";
import OsnModul from "./pages/OsnModul.jsx";
import Masuk from "./pages/Masuk.jsx";
import Daftar from "./pages/Daftar.jsx";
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
          <Route path="/katalog/:jenjang" element={<Katalog />} />
          <Route path="/katalog/:jenjang/:mapel" element={<MapelDetail />} />
          <Route path="/materi/:jenjang/:mapel/:slug" element={<MateriDetail />} />
          <Route path="/osn" element={<Osn />} />
          <Route path="/osn/:jenjang" element={<Osn />} />
          <Route path="/osn/:jenjang/:bidang" element={<OsnBidang />} />
          <Route path="/osn/:jenjang/:bidang/:modul" element={<OsnModul />} />
          <Route path="/masuk" element={<Masuk />} />
          <Route path="/daftar" element={<Daftar />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
