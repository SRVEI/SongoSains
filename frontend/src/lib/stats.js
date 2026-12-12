// Statistik ringkas katalog, aman dipanggil saat data belum siap (null).
export function semuaMateri(catalog) {
  const hasil = [];
  (catalog || []).forEach((j) =>
    j.mapel.forEach((m) =>
      m.kelas.forEach((k) =>
        k.materi.forEach((mt) =>
          hasil.push({ ...mt, jenjang: j.jenjang, jenjangNama: j.nama, mapel: m.slug, mapelNama: m.nama, kelas: k.nama })
        )
      )
    )
  );
  return hasil;
}

export function hitungStatistik(catalog) {
  const materi = semuaMateri(catalog);
  return {
    mapel: (catalog || []).reduce((n, j) => n + j.mapel.length, 0),
    materi: materi.length,
    model3d: materi.filter((m) => m.model3d).length,
    simulasi: materi.filter((m) => m.simulasi).length,
    video: materi.filter((m) => m.video).length,
  };
}
