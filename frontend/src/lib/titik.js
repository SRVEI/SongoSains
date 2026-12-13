import * as THREE from "three";

// Sisi pandang: [arah ke kamera, kanan, atas]
export const SISI = {
  depan: [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
  belakang: [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  kanan: [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
  kiri: [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
  atas: [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
  bawah: [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
};

// Menempelkan titik ke permukaan model dengan sinar sejajar dari sisi pandang.
// Dipanggil saat pivot masih berskala 1; hasilnya dalam koordinat pivot.
export function cariTitik(pivot, meshes, a) {
  const [d, r, u] = SISI[a.v].map((s) => new THREE.Vector3(...s));
  const asal = d
    .clone()
    .multiplyScalar(10)
    .addScaledVector(r, a.x * 0.44 - 2.2)
    .addScaledVector(u, 2.2 - a.y * 0.44);
  const sinar = new THREE.Raycaster(asal, d.clone().negate());
  const sisiAsli = new Map();
  meshes.forEach((m) =>
    [m.material].flat().forEach((mat) => {
      if (!sisiAsli.has(mat)) sisiAsli.set(mat, mat.side);
      mat.side = THREE.DoubleSide;
    })
  );
  pivot.updateMatrixWorld(true);
  const kena = sinar.intersectObjects(meshes, false);
  sisiAsli.forEach((side, mat) => (mat.side = side));
  if (!kena.length) return null;

  const awal = kena[0];
  const pos = awal.point.clone();
  let normal = null;
  if (a.dalam) {
    pos.lerp(kena[kena.length - 1].point, a.dalam);
  } else {
    normal = awal.face.normal.clone().transformDirection(awal.object.matrixWorld);
    if (normal.dot(sinar.ray.direction) > 0) normal.negate();
    normal.applyQuaternion(pivot.quaternion.clone().invert());
  }
  return { pos: pivot.worldToLocal(pos), normal, arah: d };
}

const KELAS = "absolute left-0 top-0 pointer-events-auto flex items-center justify-center rounded-full w-6 h-6 text-xs font-medium border-2 shadow-lg transition-colors";

// Titik bernomor di atas kanvas. Tiap item: { id, nomor, nama, dalam, dx, dy, dunia(v), hadap(camera) }.
export function buatLapisanTitik(container, daftar, onPilih) {
  const lapisan = document.createElement("div");
  lapisan.className = "absolute inset-0 overflow-hidden pointer-events-none";
  container.appendChild(lapisan);
  const v = new THREE.Vector3();

  const item = daftar.map((d) => {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.textContent = d.nomor;
    tombol.title = d.nama;
    tombol.setAttribute("aria-label", d.nama);
    tombol.addEventListener("click", () => onPilih(d.id));
    const nama = document.createElement("span");
    nama.textContent = d.nama;
    nama.className = "absolute left-0 top-0 whitespace-nowrap rounded-full bg-ink/90 border border-pink px-2 py-0.5 text-xs text-white";
    // Garis penunjuk untuk titik yang digeser agar tidak bertumpuk.
    const garis = document.createElement("span");
    garis.className = "absolute left-0 top-0 h-px bg-white origin-left";
    garis.hidden = !d.dx && !d.dy;
    lapisan.append(garis, tombol, nama);
    return { d, tombol, nama, garis };
  });

  return {
    perbarui(camera, aktif, tampil) {
      lapisan.hidden = !tampil;
      if (!tampil) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      item.forEach(({ d, tombol, nama, garis }) => {
        d.dunia(v).project(camera);
        const x = ((v.x + 1) / 2) * w;
        const y = ((1 - v.y) / 2) * h;
        const bx = x + (d.dx || 0);
        const by = y + (d.dy || 0);
        const dipilih = aktif === d.id;
        const depan = d.hadap ? d.hadap(camera) : true;
        const gaya = dipilih
          ? "bg-pink text-ink border-white scale-125"
          : d.dalam
            ? "bg-ink/80 text-cyan border-cyan border-dashed"
            : "bg-green text-ink border-ink";
        const kelas = `${KELAS} ${gaya}`;
        if (tombol.className !== kelas) tombol.className = kelas;
        tombol.style.translate = `${bx - 12}px ${by - 12}px`;
        tombol.style.opacity = depan || dipilih ? "1" : "0.25";
        tombol.style.zIndex = dipilih ? "2" : "1";
        nama.hidden = !dipilih;
        nama.style.translate = `${bx + 18}px ${by - 11}px`;
        nama.style.zIndex = "3";
        if (!garis.hidden) {
          garis.style.width = `${Math.hypot(d.dx || 0, d.dy || 0)}px`;
          garis.style.translate = `${x}px ${y}px`;
          garis.style.rotate = `${Math.atan2(d.dy || 0, d.dx || 0)}rad`;
        }
      });
    },
    hapus() {
      lapisan.remove();
    },
  };
}
