import { useEffect } from "react";

const SUFFIX = "SongoSains Project";

// Atur document.title per halaman agar tab, bookmark, dan hasil pencarian
// menampilkan judul yang sesuai. Nilai null/undefined dibiarkan, sehingga
// halaman 404 (komponen anak) tetap bisa memasang judulnya sendiri.
export default function usePageTitle(title) {
  useEffect(() => {
    if (title == null) return;
    document.title = title ? `${title} | ${SUFFIX}` : SUFFIX;
  }, [title]);
}
