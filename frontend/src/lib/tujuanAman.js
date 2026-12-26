// Memastikan tujuan redirect hanya berupa path internal aplikasi.
// Menolak URL absolut, protocol-relative (//host), backslash, dan karakter
// kontrol (tab/newline) yang dipakai untuk membelokkan navigasi ke situs lain.
export function tujuanInternal(nilai, cadangan = "/") {
  if (typeof nilai !== "string" || nilai === "") return cadangan;
  if (!nilai.startsWith("/")) return cadangan;
  if (nilai.startsWith("//")) return cadangan;
  if (/[\\\u0000-\u001F\u007F]/.test(nilai)) return cadangan;
  return nilai;
}
