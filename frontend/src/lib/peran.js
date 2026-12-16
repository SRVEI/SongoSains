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
  return DAFTAR_PERAN.find((peran) => peran.nilai === role)?.label ?? "Siswa";
}
