export const PERAN_DEFAULT = "student";

export const DAFTAR_PERAN = [
  {
    nilai: "student",
    label: "Siswa",
    deskripsi: "Pelajar SMP & SMA",
  },
  {
    nilai: "teacher",
    label: "Guru",
    deskripsi: "Guru & pengajar",
  },
];

export function labelPeran(role) {
  if (role === "admin") return "Admin";
  return DAFTAR_PERAN.find((peran) => peran.nilai === role)?.label ?? "Siswa";
}

// Status peran akun: akun baru dari pendaftaran publik harus menunggu
// persetujuan admin sebelum peran Siswa/Guru aktif.
export function labelStatusPeran(user) {
  if (!user) return "";
  if (user.role_status === "pending") return "Menunggu peran";
  if (user.role_status === "rejected") return "Peran ditolak";
  return labelPeran(user.role);
}

export function perluAjukanPeran(user) {
  return Boolean(user && user.role_status && user.role_status !== "active");
}
