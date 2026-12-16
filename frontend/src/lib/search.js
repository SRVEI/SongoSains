// Pencocokan teks sederhana: abaikan huruf besar/kecil, aksen, dan spasi berlebih.
export function normalisasi(teks) {
  return String(teks ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// Semua kata pada query harus muncul di teks, urutan bebas.
export function cocok(teks, query) {
  const kata = normalisasi(query).split(/\s+/).filter(Boolean);
  if (kata.length === 0) return true;
  const isi = normalisasi(teks);
  return kata.every((k) => isi.includes(k));
}

// Kumpulkan semua materi beserta lokasi jenjang/mapel/kelasnya.
export function semuaMateri(catalog) {
  return (catalog ?? []).flatMap((j) =>
    (j.mapel ?? []).flatMap((m) =>
      (m.kelas ?? []).flatMap((k) =>
        (k.materi ?? []).map((mt) => ({
          ...mt,
          jenjang: j.jenjang,
          jenjangNama: j.nama,
          mapel: m.slug,
          mapelNama: m.nama,
          kelasNama: k.nama,
        }))
      )
    )
  );
}
