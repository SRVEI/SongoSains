// Pencarian dan filter rumus untuk Artboard Rumus.
const normal = (teks) =>
  String(teks ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

// Semua kata pencarian harus cocok (AND) pada judul, kategori, rumus, atau
// keterangan. Tidak peka huruf besar/kecil dan aksen. Tidak mengubah daftar asli.
export function cariRumus(daftar, { kategori = "Semua", kata = "" } = {}) {
  const token = normal(kata).split(/\s+/).filter(Boolean);
  return daftar.filter((item) => {
    if (kategori !== "Semua" && item.kategori !== kategori) return false;
    if (token.length === 0) return true;
    const gudang = normal(`${item.judul} ${item.kategori} ${item.rumus} ${item.keterangan}`);
    return token.every((t) => gudang.includes(t));
  });
}
