import * as THREE from "three";
import {
  teksturLangit,
  teksturRumput,
  teksturJalan,
  teksturKayu,
  teksturBatu,
  teksturBata,
  teksturPlanet,
  teksturBintang,
  teksturAwanLembut,
  teksturPapan,
  kanvasTekstur,
} from "./kartun-tekstur.js";

// Pabrik dunia kartun 3D: setiap latar dibangun sebagai satu set objek nyata
// (gedung, pohon, gunung, planet, langit berbintang) yang bergerak hidup.
// Semua fungsi mengembalikan { group, update(t), angkat (fokus langit) }.

const CACHE = new Map();
function simpan(kunci, buat) {
  if (!CACHE.has(kunci)) CACHE.set(kunci, buat());
  return CACHE.get(kunci);
}
function teksturCached(kunci, buat) {
  return simpan(`tex:${kunci}`, buat);
}

export function acakAman(benih = 1) {
  let s = benih >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function mat(kunci, warna, opsi = {}) {
  return simpan(`m:${kunci}:${warna}:${JSON.stringify(opsi)}`, () =>
    new THREE.MeshStandardMaterial({ color: warna, roughness: 0.85, metalness: 0.02, ...opsi })
  );
}

export function matTekstur(kunci, tekstur, opsi = {}) {
  return simpan(`mt:${kunci}:${JSON.stringify(opsi)}`, () =>
    new THREE.MeshStandardMaterial({ map: tekstur, roughness: 0.85, metalness: 0.02, ...opsi })
  );
}

export function kotak(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function bola(r, material, x = 0, y = 0, z = 0, seg = 24) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(12, seg / 2)), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function silinder(rAtas, rBawah, h, material, x = 0, y = 0, z = 0, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rAtas, rBawah, h, seg), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function kerucut(r, h, material, x = 0, y = 0, z = 0, seg = 16) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function bidang(w, h, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  m.position.set(x, y, z);
  m.receiveShadow = true;
  return m;
}

// ---------- Tanah & langit dasar ----------
export function tanahHijau(w = 60, d = 60) {
  const t = teksturCached("rumput", teksturRumput).clone();
  t.needsUpdate = true;
  t.repeat.set(w / 8, d / 8);
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 1 });
  const p = bidang(w, d, m);
  p.rotation.x = -Math.PI / 2;
  return p;
}

export function tanahJalan(w = 60, d = 60) {
  const t = teksturCached("jalan", teksturJalan).clone();
  t.needsUpdate = true;
  t.repeat.set(w / 10, d / 10);
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 1 });
  const p = bidang(w, d, m);
  p.rotation.x = -Math.PI / 2;
  return p;
}

export function tanahBatu(warna = "#8a7f72", w = 60, d = 60) {
  const t = teksturCached(`batu:${warna}`, () => teksturBatu(warna)).clone();
  t.needsUpdate = true;
  t.repeat.set(w / 6, d / 6);
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 1 });
  const p = bidang(w, d, m);
  p.rotation.x = -Math.PI / 2;
  return p;
}

export function langitBola(atas, bawah, opsi = {}) {
  const tex = teksturCached(`langit:${atas}:${bawah}:${JSON.stringify(opsi)}`, () =>
    teksturLangit(atas, bawah, opsi)
  );
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(120, 32, 20),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false })
  );
  return m;
}

// ---------- Elemen dunia nyata ----------
export function pohon(x, z, skala = 1, jenis = "pohon") {
  const g = new THREE.Group();
  if (jenis === "palm") {
    // Batang melengkung dari segmen, mahkota daun melengkung turun.
    const tinggi = 3.9 * skala;
    const batang = mat("batang", "#96704a");
    const glm = new THREE.Group();
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < 8; i += 1) {
      const t = i / 7;
      const h = tinggi / 8;
      const seg = silinder(0.11 + t * 0.05, 0.13 + t * 0.05, h * 1.08, batang, sx, sy + h / 2, 0, 8);
      const lengkung = Math.sin(t * 1.5) * 0.16 * skala;
      seg.position.x = lengkung * i;
      g.add(seg);
      sx = lengkung * i;
      sy += h * 0.94;
    }
    const puncak = new THREE.Vector3(sx, tinggi, 0);
    const daun = mat("daunpalm", "#2f9e52");
    const daunMuda = mat("daunpalm2", "#3fbf63");
    for (let i = 0; i < 9; i += 1) {
      const a = (i / 9) * Math.PI * 2 + 0.3;
      const panjang = (1.9 + (i % 3) * 0.25) * skala;
      const frond = new THREE.Group();
      frond.position.copy(puncak);
      frond.rotation.y = a;
      // 3 ruas daun: mulai mendatar lalu melengkung turun.
      let px = 0;
      let py = 0;
      let sudut = -0.38;
      for (let j = 0; j < 3; j += 1) {
        const len = panjang / 3;
        const ruas = new THREE.Mesh(
          new THREE.BoxGeometry(len, 0.05 * skala, (0.42 - j * 0.08) * skala),
          j === 0 ? daunMuda : daun
        );
        ruas.position.set(px + Math.cos(sudut) * len / 2, py + Math.sin(sudut) * len / 2, 0);
        ruas.rotation.z = sudut;
        ruas.castShadow = true;
        frond.add(ruas);
        px += Math.cos(sudut) * len;
        py += Math.sin(sudut) * len;
        sudut -= 0.36;
      }
      g.add(frond);
    }
    g.add(bola(0.24 * skala, mat("buahpalm", "#7a4a2a"), puncak.x, puncak.y - 0.12 * skala, 0, 8));
  } else if (jenis === "pin") {
    g.add(silinder(0.2, 0.28, 1.4 * skala, mat("batang", "#7a4f2a"), 0, 0.7 * skala, 0));
    const hijau = mat("daun", "#2f7d4a");
    for (let i = 0; i < 3; i += 1) {
      g.add(kerucut(1.3 * skala - i * 0.3, 1.6 * skala, hijau, 0, (1.5 + i * 0.9) * skala, 0, 10));
    }
  } else {
    g.add(silinder(0.22, 0.32, 2.4 * skala, mat("batang", "#8a5a2b"), 0, 1.2 * skala, 0));
    const daun = mat("daun", "#3aa657");
    const r = acakAman(Math.round((x + 50) * 13 + (z + 50) * 7));
    for (let i = 0; i < 5; i += 1) {
      g.add(
        bola(
          (0.8 + r() * 0.5) * skala,
          daun,
          (r() - 0.5) * 1.5 * skala,
          (2.7 + r() * 0.9) * skala,
          (r() - 0.5) * 1.5 * skala,
          14
        )
      );
    }
  }
  g.position.set(x, 0, z);
  return g;
}

export function semak(x, z, skala = 1) {
  const g = new THREE.Group();
  const r = acakAman(Math.round(x * 31 + z * 17 + 100));
  for (let i = 0; i < 4; i += 1) {
    g.add(bola((0.5 + r() * 0.35) * skala, mat("semak", "#4fb862"), (r() - 0.5) * 1.3 * skala, 0.4 * skala, (r() - 0.5) * 0.8 * skala, 12));
  }
  g.position.set(x, 0, z);
  return g;
}

export function batu(x, z, skala = 1) {
  const m = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.5 * skala, 0),
    mat("batu", "#9aa0a8", { roughness: 0.95 })
  );
  m.position.set(x, 0.32 * skala, z);
  m.rotation.set(x * 0.3, z * 0.2, 0.1);
  m.castShadow = true;
  return m;
}

export function awan(x, y, z, skala = 1) {
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({
    map: teksturCached("awanlembut", teksturAwanLembut),
    transparent: true,
    depthWrite: false,
    opacity: 0.95,
  });
  for (let i = 0; i < 4; i += 1) {
    const bill = new THREE.Sprite(new THREE.SpriteMaterial({ map: m.map, transparent: true, depthWrite: false, opacity: 0.95 }));
    bill.scale.set(2.6 * skala, 1.6 * skala, 1);
    bill.position.set((i - 1.5) * 1.4 * skala, Math.sin(i * 1.3) * 0.25 * skala, 0);
    g.add(bill);
  }
  g.position.set(x, y, z);
  return g;
}

export function gedungSekolah() {
  const g = new THREE.Group();
  const bata = matTekstur("bata", teksturCached("bata", teksturBata), { roughness: 0.9 });
  g.add(kotak(12, 4.5, 6, bata, 0, 2.25, 0));
  g.add(kotak(13, 0.3, 7, mat("atap", "#c8603f"), 0, 4.4, 0));
  // Pintu dan jendela
  const kaca = mat("kaca", "#9ed8ff", { roughness: 0.2, metalness: 0.1 });
  const kayu = mat("kayu", "#7a4f2a");
  g.add(kotak(1.6, 2.6, 0.18, kayu, 0, 1.3, 3.05));
  for (let i = -3; i <= 3; i += 1) {
    if (i === 0) continue;
    const j = kotak(1.3, 1.3, 0.12, kaca, i * 1.55, 2.4, 3.05);
    g.add(j);
    g.add(kotak(1.5, 0.1, 0.18, mat("kayu", "#7a4f2a"), i * 1.55, 1.7, 3.07));
  }
  // Kolam bendera
  g.add(silinder(0.12, 0.14, 3.2, mat("tiang", "#e8e8f0"), -6.5, 1.6, 6));
  const bender = kotak(1.3, 0.85, 0.05, mat("bendera", "#e23b3b"), -5.8, 2.75, 6);
  g.add(bender);
  return g;
}

export function gedungRumah() {
  const g = new THREE.Group();
  const dinding = matTekstur("kayu", teksturCached("kayudinding", () => teksturKayu("#f0d9b8")), { roughness: 0.9 });
  g.add(kotak(7, 3.4, 5, dinding, 0, 1.7, 0));
  const atap = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.4, 4), mat("atap", "#b34a3a"));
  atap.position.set(0, 4.5, 0);
  atap.rotation.y = Math.PI / 4;
  atap.castShadow = true;
  g.add(atap);
  const kaca = mat("kaca", "#9ed8ff", { roughness: 0.2 });
  g.add(kotak(1.2, 2.4, 0.14, mat("kayu", "#7a4f2a"), 0, 1.2, 2.55));
  g.add(kotak(1.3, 1.2, 0.12, kaca, -2.1, 2.0, 2.55));
  g.add(kotak(1.3, 1.2, 0.12, kaca, 2.1, 2.0, 2.55));
  g.add(kotak(0.5, 1.6, 0.5, mat("cerobong", "#9b5b45"), 2.2, 5.2, -0.5));
  return g;
}

export function gedungTinggi(x, z, tinggi, warna) {
  const g = new THREE.Group();
  const m = mat(`gedung:${warna}`, warna, { roughness: 0.7 });
  g.add(kotak(3.4, tinggi, 3.4, m, 0, tinggi / 2, 0));
  const kaca = mat("kaca", "#f6e7a8", { roughness: 0.3, emissive: 0x554400, emissiveIntensity: 0.35 });
  const lantai = Math.floor(tinggi / 1.2);
  for (let i = 1; i <= lantai; i += 1) {
    if (i % 2 === 0) {
      g.add(kotak(3.5, 0.4, 0.1, kaca, 0, i * 1.1, 1.73));
      g.add(kotak(0.1, 0.4, 3.5, kaca, 1.73, i * 1.1, 0));
    }
  }
  g.position.set(x, 0, z);
  return g;
}

export function mobil(warna = "#e23b3b", x = 0, z = 0) {
  const g = new THREE.Group();
  g.add(kotak(2.6, 0.7, 1.3, mat(`mobil:${warna}`, warna, { roughness: 0.4 }), 0, 0.6, 0));
  g.add(kotak(1.4, 0.6, 1.15, mat(`mobil:${warna}`, warna, { roughness: 0.4 }), -0.1, 1.25, 0));
  g.add(kotak(0.9, 0.45, 0.06, mat("kaca", "#bfe8ff", { roughness: 0.15 }), -0.1, 1.28, 0.61));
  const roda = mat("ban", "#22222e");
  for (const [rx, rz] of [[-0.9, 0.7], [-0.9, -0.7], [0.9, 0.7], [0.9, -0.7]]) {
    const r = silinder(0.34, 0.34, 0.22, roda, rx, 0.36, rz);
    r.rotation.x = Math.PI / 2;
    g.add(r);
  }
  g.position.set(x, 0, z);
  return g;
}

export function bangku(x, z) {
  const g = new THREE.Group();
  const kayu = mat("kayu", "#9a6a3a");
  g.add(kotak(2.2, 0.14, 0.6, kayu, 0, 0.5, 0));
  g.add(kotak(2.2, 0.12, 0.14, kayu, 0, 0.92, -0.28));
  g.add(kotak(0.12, 0.5, 0.5, kayu, -0.9, 0.25, 0));
  g.add(kotak(0.12, 0.5, 0.5, kayu, 0.9, 0.25, 0));
  g.position.set(x, 0, z);
  return g;
}

export function bangkuSekolah(x, z, hadap = 0) {
  const g = new THREE.Group();
  const kayu = mat("kayu", "#b27a42");
  g.add(kotak(1.4, 0.1, 0.8, kayu, 0, 0.72, 0));
  g.add(kotak(1.4, 0.08, 0.5, kayu, 0, 0.4, 0));
  const besi = mat("besi", "#5c6370", { roughness: 0.5, metalness: 0.4 });
  for (const dx of [-0.6, 0.6]) {
    g.add(kotak(0.08, 0.72, 0.08, besi, dx, 0.36, 0.3));
    g.add(kotak(0.08, 0.4, 0.08, besi, dx, 0.2, -0.2));
  }
  g.position.set(x, 0, z);
  g.rotation.y = hadap;
  return g;
}

export function mejaTambal() {
  const g = new THREE.Group();
  const kayu = mat("kayu", "#9a6a3a");
  g.add(kotak(3.2, 0.16, 1.6, kayu, 0, 1.25, 0));
  for (const [dx, dz] of [[-1.4, -0.65], [1.4, -0.65], [-1.4, 0.65], [1.4, 0.65]]) {
    g.add(kotak(0.14, 1.25, 0.14, kayu, dx, 0.62, dz));
  }
  // Buku, gelas ukur, dan tabung reaksi di atas meja
  g.add(kotak(0.6, 0.1, 0.85, mat("buku", "#3b7dd8"), -1.0, 1.4, 0.1));
  g.add(kotak(0.6, 0.1, 0.85, mat("buku", "#e2a53b"), -1.0, 1.5, 0.12));
  for (let i = 0; i < 3; i += 1) {
    const t = silinder(0.1, 0.1, 0.7, mat("kaca", "#c9f0ff", { transparent: true, opacity: 0.55, roughness: 0.1 }), 0.6 + i * 0.35, 1.7, 0.35);
    g.add(t);
    const isi = silinder(0.08, 0.08, 0.35, mat(`cair${i}`, ["#ff5b7a", "#54d67a", "#4aa6ff"][i], { transparent: true, opacity: 0.8 }), 0.6 + i * 0.35, 1.58, 0.35);
    g.add(isi);
  }
  return g;
}

export function mejaKelas(x, z) {
  const g = new THREE.Group();
  const kayu = mat("kayu", "#b27a42");
  g.add(kotak(1.8, 0.12, 0.9, kayu, 0, 1.2, 0));
  g.add(kotak(0.1, 1.2, 0.1, kayu, -0.75, 0.6, -0.3));
  g.add(kotak(0.1, 1.2, 0.1, kayu, 0.75, 0.6, -0.3));
  g.add(kotak(0.1, 1.2, 0.1, kayu, -0.75, 0.6, 0.3));
  g.add(kotak(0.1, 1.2, 0.1, kayu, 0.75, 0.6, 0.3));
  g.add(kotak(1.0, 0.08, 0.7, mat("buku", "#f5f0d8"), 0, 1.3, 0.05));
  g.position.set(x, 0, z);
  return g;
}

export function rakBuku(x, z, tinggi = 3.2) {
  const g = new THREE.Group();
  const kayu = mat("kayu", "#8a5a2b");
  g.add(kotak(2.4, tinggi, 0.45, kayu, 0, tinggi / 2, 0));
  const warna = ["#e23b3b", "#3b7dd8", "#3bb36a", "#e2a53b", "#a64ad8", "#f5f0d8", "#1f9aa8"];
  const r = acakAman(41 + Math.round(z * 5));
  for (let s = 0; s < 4; s += 1) {
    const y = 0.5 + s * 0.72;
    for (let i = 0; i < 9; i += 1) {
      const w = 0.12 + r() * 0.12;
      const h = 0.42 + r() * 0.2;
      g.add(kotak(w, h, 0.3, mat(`buku:${warna[Math.floor(r() * warna.length)]}`, warna[Math.floor(r() * warna.length)]), -0.95 + i * 0.24, y + h / 2 - 0.22, 0.08));
    }
  }
  g.position.set(x, 0, z);
  return g;
}

export function kasurTidur(x, z) {
  const g = new THREE.Group();
  g.add(kotak(3.4, 0.4, 2.0, mat("kayu", "#8a5a2b"), 0, 0.35, 0));
  g.add(kotak(3.2, 0.3, 1.8, mat("kasur", "#e8d7c4"), 0, 0.7, 0));
  g.add(kotak(3.0, 0.14, 1.7, mat("selimut", "#3b7dd8"), 0.1, 0.9, 0.02));
  g.add(kotak(0.9, 0.18, 0.6, mat("bantal", "#f5f0d8"), -0.95, 0.94, 0));
  g.position.set(x, 0, z);
  return g;
}

export function komporDapur(x, z) {
  const g = new THREE.Group();
  g.add(kotak(3.2, 0.9, 1.6, mat("abang", "#d9d4c7"), 0, 0.45, 0));
  g.add(kotak(3.0, 0.08, 1.4, mat("wajan", "#3a3a48", { metalness: 0.5, roughness: 0.4 }), 0, 0.95, 0));
  g.add(silinder(0.45, 0.3, 0.16, mat("wajan", "#3a3a48", { metalness: 0.5, roughness: 0.4 }), -0.6, 1.05, 0));
  g.add(kotak(0.6, 0.08, 0.1, mat("wajan", "#3a3a48"), -0.2, 1.08, 0));
  // Panci berisi sup
  g.add(silinder(0.5, 0.45, 0.6, mat("panci", "#c7ccd6", { metalness: 0.6, roughness: 0.3 }), 0.85, 1.25, 0));
  g.add(silinder(0.44, 0.44, 0.06, mat("sup", "#e8a53b"), 0.85, 1.5, 0));
  g.position.set(x, 0, z);
  return g;
}

export function rakPiring(x, z) {
  const g = new THREE.Group();
  g.add(kotak(3.0, 2.2, 0.55, mat("kayu", "#a26a3a"), 0, 1.1, 0));
  for (let i = 0; i < 3; i += 1) {
    const p = silinder(0.42, 0.42, 0.06, mat("piring", "#f5f0d8"), -0.8 + i * 0.8, 1.8, 0.3);
    p.rotation.x = Math.PI / 2;
    g.add(p);
  }
  g.position.set(x, 0, z);
  return g;
}

export function lapakPasar(x, z, warna = "#e23b3b") {
  const g = new THREE.Group();
  const kayu = mat("kayu", "#8a5a2b");
  g.add(kotak(2.6, 0.9, 1.3, kayu, 0, 0.45, 0));
  for (const dx of [-1.2, 1.2]) {
    g.add(kotak(0.1, 2.3, 0.1, kayu, dx, 1.15, 0));
  }
  const awning = kotak(3.0, 0.12, 1.8, mat(`awning:${warna}`, warna), 0, 2.35, 0.1);
  awning.rotation.x = 0.15;
  g.add(awning);
  const r = acakAman(Math.round(x * 11 + z * 3 + 50));
  for (let i = 0; i < 6; i += 1) {
    g.add(
      bola(
        0.16 + r() * 0.08,
        mat(`buah:${i % 3}`, ["#e23b3b", "#f5c542", "#4fb862"][i % 3]),
        -0.9 + i * 0.35,
        1.02,
        0.2 + (r() - 0.5) * 0.5,
        10
      )
    );
  }
  g.position.set(x, 0, z);
  return g;
}

export function sawahPetak(x, z, skala = 1) {
  const g = new THREE.Group();
  const air = bidang(8 * skala, 6 * skala, mat("air", "#5fb7c9", { roughness: 0.2, metalness: 0.1 }));
  air.rotation.x = -Math.PI / 2;
  air.position.y = 0.04;
  g.add(air);
  const padi = mat("padi", "#7ccf4a");
  for (let i = 0; i < 6; i += 1) {
    for (let j = 0; j < 5; j += 1) {
      const rumpun = silinder(0.06, 0.1, 0.7, padi, (i - 2.5) * 1.1 * skala, 0.35, (j - 2) * 1.0 * skala, 6);
      g.add(rumpun);
      const malai = bola(0.1, mat("malai", "#f0d264"), (i - 2.5) * 1.1 * skala, 0.76, (j - 2) * 1.0 * skala, 6);
      g.add(malai);
    }
  }
  g.position.set(x, 0, z);
  return g;
}

export function gunung(x, z, tinggi = 7, warna = "#5d7f6d", salju = true) {
  const g = new THREE.Group();
  g.add(kerucut(6.5, tinggi, mat(`gunung:${warna}`, warna, { roughness: 0.95 }), 0, tinggi / 2, 0, 9));
  if (salju) {
    g.add(kerucut(2.4, tinggi * 0.36, mat("salju", "#f3f7fb"), 0, tinggi * 0.82, 0, 9));
  }
  g.position.set(x, 0, z);
  return g;
}

export function awanDebu(x, z) {
  const g = new THREE.Group();
  const m = mat("debu", "#d9b48a", { transparent: true, opacity: 0.55 });
  const r = acakAman(77);
  for (let i = 0; i < 10; i += 1) {
    g.add(bola(1.2 + r() * 2.2, m, (r() - 0.5) * 12, 1 + r() * 2.5, (r() - 0.5) * 12, 10));
  }
  g.position.set(x, 0, z);
  return g;
}

export function bangunanMasjid(x, z) {
  const g = new THREE.Group();
  g.add(kotak(4, 3.4, 4, mat("masjid", "#f0ead8"), 0, 1.7, 0));
  const kubah = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat("kubah", "#2f9a6d"));
  kubah.position.y = 3.4;
  kubah.castShadow = true;
  g.add(kubah);
  g.add(silinder(0.08, 0.08, 1.4, mat("tiang", "#f0ead8"), 0, 5.4, 0));
  g.add(silinder(0.28, 0.34, 6, mat("masjid", "#f0ead8"), 3.0, 3, 0));
  g.position.set(x, 0, z);
  return g;
}

export function bagianTubuhJantung(x, y, z, skala = 1) {
  // Model jantung bergaya kartun (merah, berdenyut) untuk tema biologi.
  const g = new THREE.Group();
  const merah = mat("jantung", "#d63a4a", { roughness: 0.5 });
  const gelap = mat("jantunggelap", "#b5283a", { roughness: 0.5 });
  g.add(bola(0.85 * skala, merah, 0, 0, 0.1, 16));
  g.add(bola(0.6 * skala, merah, 0.55 * skala, 0.35 * skala, 0, 14));
  g.add(bola(0.45 * skala, gelap, 0.2 * skala, 0.75 * skala, 0, 12));
  g.add(silinder(0.14 * skala, 0.16 * skala, 1.5 * skala, merah, -0.35 * skala, 1.2 * skala, 0));
  g.add(silinder(0.12 * skala, 0.14 * skala, 1.2 * skala, mat("aorta", "#e07070"), -0.05 * skala, 1.4 * skala, 0.2 * skala));
  g.position.set(x, y, z);
  return g;
}

export function globeMini(x, y, z, skala = 1) {
  const g = new THREE.Group();
  g.add(bola(0.9 * skala, matTekstur("planet:bumi", teksturCached("planet:bumi", () => teksturPlanet("bumi")), { roughness: 0.6 }), 0, 0, 0, 20));
  const tiang = silinder(0.05, 0.05, 2.2 * skala, mat("tiang", "#d4a85a", { metalness: 0.4, roughness: 0.4 }), 0, -1.6 * skala, 0);
  g.add(tiang);
  g.position.set(x, y, z);
  return g;
}

export function pancuranAir(x, z) {
  // Pancuran taman: air memancar dan berulang.
  const g = new THREE.Group();
  g.add(silinder(0.9, 1.0, 0.4, mat("batu", "#9aa0a8"), 0, 0.2, 0));
  const air = mat("airpancur", "#bfe8ff", { transparent: true, opacity: 0.8 });
  const partikel = [];
  const r = acakAman(91);
  for (let i = 0; i < 26; i += 1) {
    const b = bola(0.05 + r() * 0.05, air, 0, 0.4, 0, 6);
    g.add(b);
    partikel.push({ mesh: b, sudut: r() * Math.PI * 2, v: 2.4 + r() * 1.8, t0: r() });
  }
  g.position.set(x, 0, z);
  g.userData.update = (t) => {
    partikel.forEach((p) => {
      const siklus = (t * 0.55 + p.t0) % 1;
      const tinggi = 0.4 + p.v * 2.6 * siklus - 4.9 * siklus * siklus;
      p.mesh.position.set(
        Math.cos(p.sudut) * 1.6 * siklus * (1 - siklus) * 2,
        Math.max(0.35, tinggi),
        Math.sin(p.sudut) * 1.6 * siklus * (1 - siklus) * 2
      );
    });
  };
  return g;
}

// ---------- Tatasurya & luar angkasa ----------
export const PLANET_DATA = [
  { nama: "merkurius", r: 0.42, jarak: 8.4, kecepatan: 1.6, warna: "#9b948a" },
  { nama: "venus", r: 0.62, jarak: 11.2, kecepatan: 1.22, warna: "#e8c27a" },
  { nama: "bumi", r: 0.66, jarak: 14.2, kecepatan: 1.0, warna: "#2f86e0" },
  { nama: "mars", r: 0.5, jarak: 17.2, kecepatan: 0.8, warna: "#c85a3a" },
  { nama: "jupiter", r: 1.5, jarak: 22.5, kecepatan: 0.45, warna: "#d9a066" },
  { nama: "saturnus", r: 1.25, jarak: 27.5, kecepatan: 0.34, warna: "#e3cf96", cincin: true },
  { nama: "uranus", r: 0.9, jarak: 32.0, kecepatan: 0.24, warna: "#8fe3e6" },
  { nama: "neptunus", r: 0.86, jarak: 36.0, kecepatan: 0.19, warna: "#3f5fe0" },
];

function teksturGarisOrbit() {
  return teksturCached("garisorbit", () => {
    const t = kanvasTekstur(256, 16, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "rgba(190,220,255,0.55)";
      g.fillRect(0, 5, w, 4);
    });
    t.repeat.set(1, 1);
    return t;
  });
}

export function tataSurya(cermin = false) {
  void cermin;
  void teksturGarisOrbit;
  const g = new THREE.Group();
  const bintangTex = teksturCached("bintang", teksturBintang);
  const langit = new THREE.Mesh(
    new THREE.SphereGeometry(150, 32, 20),
    new THREE.MeshBasicMaterial({
      map: teksturCached("langit:angkasa", () => teksturLangit("#05081c", "#1b1040", { bintang: 900, awan: 0, benih: 5 })),
      side: THREE.BackSide,
      depthWrite: false,
    })
  );
  g.add(langit);

  const rBintang = acakAman(2024);
  const bintang = [];
  for (let i = 0; i < 320; i += 1) {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: bintangTex,
        transparent: true,
        depthWrite: false,
        color: rBintang() > 0.8 ? 0xbfe3ff : 0xffffff,
      })
    );
    const a = rBintang() * Math.PI * 2;
    const b = Math.acos(2 * rBintang() - 1);
    const d = 70 + rBintang() * 60;
    s.position.set(Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d * 0.7, Math.sin(b) * Math.sin(a) * d);
    const ukuran = 0.4 + rBintang() * 0.9;
    s.scale.set(ukuran, ukuran, 1);
    g.add(s);
    bintang.push({ s, fase: rBintang() * Math.PI * 2, ukuran });
  }

  // Matahari dengan cahaya berpijar
  const matahariTex = teksturCached("planet:matahari", () => teksturPlanet("matahari"));
  const matahari = bola(2.6, new THREE.MeshBasicMaterial({ map: matahariTex }), 0, 0, 0, 32);
  g.add(matahari);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: teksturCached("halo", teksturAwanLembut),
      color: 0xffc94a,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  halo.scale.set(14, 14, 1);
  g.add(halo);

  const cahaya = new THREE.PointLight(0xfff2cc, 420, 0, 2);
  g.add(cahaya);
  g.add(new THREE.AmbientLight(0x6a7bb8, 0.5));

  const orbit = [];
  PLANET_DATA.forEach((p) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(p.jarak - 0.05, p.jarak + 0.05, 160),
      new THREE.MeshBasicMaterial({ color: 0x89a8e8, side: THREE.DoubleSide, transparent: true, opacity: 0.42 })
    );
    ring.rotation.x = -Math.PI / 2;
    g.add(ring);

    const tex = teksturCached(`planet:${p.nama}`, () => teksturPlanet(p.nama));
    const pivot = new THREE.Group();
    const mesh = bola(p.r, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, metalness: 0.0 }), p.jarak, 0, 0, 28);
    pivot.add(mesh);
    if (p.cincin) {
      const c = new THREE.Mesh(
        new THREE.RingGeometry(p.r * 1.4, p.r * 2.3, 48),
        new THREE.MeshBasicMaterial({
          map: teksturCached("cincin", () => {
            const t = kanvasTekstur(128, 8, (gc, w, h) => {
              gc.fillStyle = "#e8d9a8";
              gc.fillRect(0, 0, w, h);
              gc.fillStyle = "rgba(150,120,70,0.35)";
              for (let i = 0; i < 6; i += 1) gc.fillRect(i * 22 + 4, 0, 3, h);
            });
            return t;
          }), side: THREE.DoubleSide, transparent: true, opacity: 0.85
        })
      );
      c.rotation.x = -Math.PI / 2.25;
      c.position.x = p.jarak;
      c.castShadow = false;
      pivot.add(c);
    }
    g.add(pivot);
    orbit.push({ pivot, mesh, p, sudut: (p.jarak * 0.37) % (Math.PI * 2) });
  });

  g.userData.update = (t) => {
    halo.material.opacity = 0.58 + Math.sin(t * 2.2) * 0.14;
    halo.scale.setScalar(13 + Math.sin(t * 1.7) * 1.2);
    matahari.rotation.y = t * 0.06;
    orbit.forEach((o) => {
      o.pivot.rotation.y = -(t * 0.18 * o.p.kecepatan);
      o.mesh.rotation.y = t * 0.5;
    });
    bintang.forEach((b) => {
      const k = 0.62 + Math.sin(t * 1.8 + b.fase) * 0.38;
      b.s.scale.set(b.ukuran * k, b.ukuran * k, 1);
      b.s.material.opacity = 0.5 + k * 0.5;
    });
  };
  g.userData.angkat = true;
  return g;
}

export function langitMalam(x, y, z) {
  // Kubah bintang + bulan + awan tipis untuk lubar angkasa dekat, tetap bisa bergerak.
  const g = new THREE.Group();
  const bulan = bola(1.5, mat("bulan", "#f2edc8", { emissive: 0x8a8255, emissiveIntensity: 0.5, roughness: 0.9 }), 0, 0, 0, 20);
  g.add(bulan);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: teksturCached("halo", teksturAwanLembut), color: 0xfff4c2, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  halo.scale.set(5.5, 5.5, 1);
  g.add(halo);
  g.position.set(x, y, z);
  return g;
}

export function satelitKartun(x, y, z) {
  const g = new THREE.Group();
  g.add(kotak(0.7, 0.7, 0.7, mat("satelit", "#d7dce6", { metalness: 0.5, roughness: 0.4 }), 0, 0, 0));
  g.add(kotak(1.6, 0.1, 0.6, mat("panel", "#2f5fd0"), -1.3, 0, 0));
  g.add(kotak(1.6, 0.1, 0.6, mat("panel", "#2f5fd0"), 1.3, 0, 0));
  g.add(silinder(0.18, 0.18, 0.2, mat("satelit", "#d7dce6"), 0, 0.45, 0));
  g.position.set(x, y, z);
  return g;
}

// ---------- Pabrik latar utama ----------
// Mengembalikan { group, update(t) } siap dipasang di panggung.
export function buatLatar(id) {
  const g = new THREE.Group();
  const r = acakAman(id.length * 97 + 13);
  let update = () => { };
  let angkat = false; // langit gelap/angkasa: kamera boleh melihat ke atas

  if (id === "luar-angkasa") {
    const surya = tataSurya();
    g.add(surya);
    g.add(satelitKartun(12, 6, -10));
    g.children[g.children.length - 1].userData.orbit = { r: 20, y: 6, fase: 1.2 };
    angkat = true;
    update = (t) => {
      surya.userData.update(t);
      const s = g.children[g.children.length - 1];
      s.position.set(Math.cos(t * 0.2 + 1.2) * 20, 6 + Math.sin(t * 0.7) * 1.2, Math.sin(t * 0.2 + 1.2) * 20);
      s.rotation.y = -t * 0.2;
    };
  } else {
    const palet = {
      sekolah: ["#6ec1ff", "#e8f6ff"],
      rumah: ["#ffd9a8", "#ffeef2"],
      dapur: ["#fff0c2", "#ffe2c4"],
      pasar: ["#ffec99", "#fff4c2"],
      sawah: ["#6ec1ff", "#e2f7d9"],
      kota: ["#7f9dd1", "#e2e8f0"],
      laboratorium: ["#c7b8ff", "#f3f0ff"],
      perpustakaan: ["#d9a77a", "#f8e8d8"],
      laut: ["#5fb4f0", "#d0ebff"],
      hutan: ["#5fcf88", "#d3f9d8"],
      klinik: ["#a9e8ef", "#e7f5ff"],
    }[id] || ["#6ec1ff", "#e8f6ff"];
    g.add(langitBola(palet[0], palet[1], { awan: id === "luar-angkasa" ? 0 : 6, benih: id.length + 3 }));
    const indoor = ["dapur", "laboratorium", "perpustakaan"].includes(id);

    if (indoor) {
      // Lantai + dinding dalam ruangan
      const lantaiColor = { dapur: "#b08968", laboratorium: "#8e87a3", perpustakaan: "#9c6644", klinik: "#99e9f2" }[id];
      const t = { dapur: teksturKayu, perpustakaan: teksturKayu, laboratorium: teksturBatu, klinik: teksturBatu }[id](lantaiColor);
      const pp = bidang(40, 30, matTekstur(`indoor:${id}`, t, { roughness: 1 }));
      pp.rotation.x = -Math.PI / 2;
      g.add(pp);
      const dinding = mat(`dinding:${id}`, { dapur: "#f1d9b5", laboratorium: "#d9d2ee", perpustakaan: "#e2b78f", klinik: "#dff5f7" }[id]);
      g.add(kotak(40, 12, 0.4, dinding, 0, 6, -9));
      g.add(kotak(0.4, 12, 30, dinding, -14, 6, 0));
      g.add(kotak(0.4, 12, 30, dinding, 14, 6, 0));
      // Jendela dinding belakang
      for (let i = -2; i <= 2; i += 1) {
        g.add(kotak(2.2, 2.6, 0.12, mat("kaca", "#c7ecff", { roughness: 0.2 }), i * 4.6, 6.2, -8.75));
        g.add(kotak(2.5, 0.14, 0.2, mat("kayujendela", "#7a4f2a"), i * 4.6, 4.8, -8.7));
      }
      // Plafon + lampu gantung agar ruangan terasa seperti ruangan nyata
      g.add(kotak(40, 0.25, 30, mat(`plafon:${id}`, "#f6f2ea"), 0, 8.6, 0));
      for (const lx of [-7, 7]) {
        g.add(silinder(0.07, 0.07, 2.2, mat("tiang", "#3a3a48"), lx, 7.4, -2));
        g.add(bola(0.5, mat("lampu", "#fff3b0", { emissive: 0xaa8822, emissiveIntensity: 0.6 }), lx, 6.2, -2, 14));
        g.add(new THREE.PointLight(0xfff1c9, 14, 26, 2).translateY(6.2).translateX(lx));
      }
      // Cahaya isi ruangan supaya dinding dan perabot tidak tampak gelap.
      g.add(new THREE.PointLight(0xfff6e0, 26, 34, 2));
      // Jendela diisi pemandangan luar (langit + pohon) agar tidak tampak kosong.
      for (let i = -2; i <= 2; i += 1) {
        const pemandangan = new THREE.Mesh(
          new THREE.PlaneGeometry(2.2, 2.6),
          new THREE.MeshBasicMaterial({
            map: teksturCached(`jendela:${id}:${i}`, () =>
              teksturLangit("#7fc4ff", "#dff3ff", { awan: 3, benih: 11 + i })
            ),
          })
        );
        pemandangan.position.set(i * 4.6, 6.2, -8.82);
        g.add(pemandangan);
        // Palang jendela
        g.add(kotak(0.1, 2.6, 0.08, mat("kayujendela", "#7a4f2a"), i * 4.6, 6.2, -8.74));
        g.add(kotak(2.2, 0.1, 0.08, mat("kayujendela", "#7a4f2a"), i * 4.6, 6.2, -8.74));
      }
    } else if (id === "kota") {
      g.add(tanahJalan(80, 80));
      const trotoar = bidang(80, 8, mat("trotoar", "#b9bec8", { roughness: 1 }), 0, 0.03, -11);
      trotoar.rotation.x = -Math.PI / 2;
      g.add(trotoar);
      // Deretan gedung tinggi dua sisi
      const warnaGedung = ["#6b7fa8", "#8a7fae", "#5f9a9a", "#a88a7a", "#7a8fb8", "#9a7aa8"];
      for (let i = -4; i <= 4; i += 1) {
        const h = 7 + ((i + 5) % 4) * 2.4;
        const gr = gedungTinggi(i * 5.5, -16 - ((i + 5) % 3) * 2.5, h, warnaGedung[(i + 8) % warnaGedung.length]);
        g.add(gr);
        const gr2 = gedungTinggi(i * 5.5 + 2.2, -24, 16 + ((i + 3) % 3) * 3, warnaGedung[(i + 3) % warnaGedung.length]);
        g.add(gr2);
      }
      // Mobil-mobil berjalan
      const mobilA = mobil("#e23b3b", -20, 6);
      const mobilB = mobil("#3b7dd8", 20, 9);
      const mobilC = mobil("#f5c542", -10, 6.5);
      g.add(mobilA, mobilB, mobilC);
      // Lampu lalu lintas
      const tiang = new THREE.Group();
      tiang.add(silinder(0.1, 0.12, 5, mat("tiang", "#5c6370"), 0, 2.5, 0));
      tiang.add(kotak(0.7, 1.8, 0.45, mat("lampu", "#22222e"), 0, 5.2, 0));
      const lampu = [0xd83b3b, 0xf5c542, 0x3bb36a].map((c, i) => {
        const b = bola(0.2, new THREE.MeshBasicMaterial({ color: c }), 0, 5.7 - i * 0.5, 0.25, 10);
        return b;
      });
      g.add(tiang, ...lampu);
      tiang.position.set(7, 0, -4);
      update = (t) => {
        mobilA.position.x += 0.035;
        if (mobilA.position.x > 26) mobilA.position.x = -26;
        mobilB.position.x -= 0.045;
        if (mobilB.position.x < -26) mobilB.position.x = 26;
        mobilC.position.x += 0.03;
        if (mobilC.position.x > 26) mobilC.position.x = -26;
        const nyala = Math.floor(t / 1.2) % 2;
        lampu.forEach((b, i) => {
          b.material.color.setHex(i === (nyala ? 2 : 0) ? [0xff4b4b, 0xffe066, 0x4bff8a][i] : [0x552222, 0x554d22, 0x225533][i]);
        });
      };
    } else if (id === "sekolah") {
      g.add(tanahHijau(70, 70));
      const sekolah = gedungSekolah();
      sekolah.position.set(0, 0, -10);
      g.add(sekolah);
      for (let i = 0; i < 5; i += 1) {
        g.add(pohon(-14 + i * 7, -16 - (i % 2) * 1.5, 0.85 + (i % 3) * 0.12));
      }
      for (let i = 0; i < 8; i += 1) {
        g.add(semak(-11 + i * 3.1, -5.6, 0.8 + r() * 0.4));
      }
      // Bangku & lapangan berumput
      g.add(bangku(-9, 3), bangku(9, 3));
      g.add(pohon(12, -2, 1.1, "palm"), pohon(-13, -1, 1.0, "palm"));
      g.add(globeMini(-10.5, 1.8, 2, 0.85));
      // Bendera berjalan
      update = (t) => {
        const bendera = sekolah.children[sekolah.children.length - 1];
        bendera.rotation.y = Math.sin(t * 2.4) * 0.18;
        bendera.scale.x = 1 + Math.sin(t * 3) * 0.04;
      };
    } else if (id === "rumah") {
      g.add(tanahHijau(70, 70));
      const rumah = gedungRumah();
      rumah.position.set(0, 0, -11);
      g.add(rumah);
      g.add(pohon(-13, -4, 1.05), pohon(13, -3, 1.2), semak(-7, -3, 1), semak(6.5, -3.4, 0.9));
      g.add(bangku(8, 2), bangku(-8, 2));
      const kasur = kasurTidur(-5, 4);
      kasur.scale.setScalar(0.8);
      g.add(kasur);
      g.add(globeMini(9.5, 1.7, 2.5, 0.8));
      // Kucing oranye berjalan di halaman
      const kucing = buatObjekKucing();
      kucing.position.set(-2, 0, 3.5);
      g.add(kucing);
      update = (t) => {
        kucing.position.x = Math.sin(t * 0.35) * 7;
        kucing.rotation.y = Math.cos(t * 0.35) > 0 ? 0 : Math.PI;
        kucing.userData.update(t);
      };
    }
    // Perabot ruangan dalam: dibuat terpisah karena ruangannya sudah dibangun di blok indoor di atas.
    if (id === "dapur") {
      g.add(komporDapur(-3, -5));
      g.add(rakPiring(4, -7));
      g.add(silinder(0.5, 0.5, 1.1, mat("meja", "#c98a5b"), -9, 0.55, 0));
      // Uap dari panci
      const uap = [];
      for (let i = 0; i < 10; i += 1) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: teksturCached("halo", teksturAwanLembut), transparent: true, opacity: 0.5, depthWrite: false }));
        s.scale.set(0.7, 0.7, 1);
        g.add(s);
        uap.push({ s, fase: i / 10 });
      }
      update = (t) => {
        uap.forEach((u) => {
          const k = (t * 0.4 + u.fase) % 1;
          u.s.position.set(-2.15 + Math.sin(k * 6 + u.fase * 10) * 0.25, 1.8 + k * 3, 0.2);
          u.s.material.opacity = 0.5 * (1 - k);
          u.s.scale.setScalar(0.5 + k * 1.4);
        });
      };
    }
    if (id === "pasar") {
      g.add(tanahJalan(70, 70));
      const warna = ["#e23b3b", "#3b7dd8", "#3bb36a", "#e2a53b", "#a64ad8"];
      for (let i = 0; i < 6; i += 1) {
        g.add(lapakPasar(-13 + i * 5.2, -6 - (i % 2) * 1.8, warna[i % warna.length]));
      }
      // Pembeli berjalan
      const pembeli = buatOrang({ baju: "#3bb36a", kulit: "#f0c39a", rambut: "coklat" });
      const pembeli2 = buatOrang({ baju: "#d85fa8", kulit: "#d9a377", rambut: "hitam" });
      g.add(pembeli, pembeli2);
      g.add(pohon(-13, 3, 0.9, "palm"), pohon(13, 3, 0.9, "palm"));
      update = (t) => {
        pembeli.position.x = Math.sin(t * 0.4) * 10;
        pembeli.position.z = 3;
        pembeli.rotation.y = Math.cos(t * 0.4) > 0 ? Math.PI / 2 : -Math.PI / 2;
        pembeli.userData.update(t);
        pembeli2.position.x = Math.sin(t * 0.33 + 2) * 10;
        pembeli2.position.z = 5;
        pembeli2.rotation.y = Math.cos(t * 0.33 + 2) > 0 ? Math.PI / 2 : -Math.PI / 2;
        pembeli2.userData.update(t);
      };
    }
    if (id === "sawah") {
      g.add(tanahHijau(70, 70));
      g.add(sawahPetak(-4, -3, 1.0), sawahPetak(5, -7, 1.0), sawahPetak(-6, 6, 0.9));
      g.add(pohon(13, -4, 1.2, "palm"), pohon(-14, -6, 1.2, "palm"), semak(11, 4, 1));
      g.add(gunung(-4, -26, 9, "#5d7f6d"), gunung(10, -30, 11, "#6a8a7a"));
      // Petani mencangkul
      const petani = buatOrang({ baju: "#c9302c", kulit: "#d9a377", rambut: "hitam", gaya: "topiCaping" });
      petani.position.set(3, 0, 2);
      petani.rotation.y = -0.4;
      g.add(petani);
      update = (t) => petani.userData.update(t);
    }
    if (id === "laboratorium") {
      g.add(mejaTambal());
      g.add(rakBuku(-9, -8, 3), rakBuku(9, -8, 3));
      // Meja samping dengan mikroskop
      const samping = new THREE.Group();
      samping.add(kotak(2.4, 1.0, 1.3, mat("kayu", "#9a6a3a"), 0, 0.5, 0));
      samping.add(silinder(0.18, 0.22, 0.9, mat("mikroskop", "#c7ccd6", { metalness: 0.5 }), 0, 1.45, 0));
      samping.add(silinder(0.28, 0.16, 0.5, mat("mikroskop", "#c7ccd6", { metalness: 0.5 }), 0.25, 2.0, 0));
      samping.add(bola(0.16, mat("lensa", "#4aa6ff"), 0.4, 2.2, 0, 10));
      samping.position.set(7, 0, -5.5);
      g.add(samping);
      g.add(globeMini(-10.5, 1.7, -3, 0.8));
      // Rak reagen + poster periodik di dinding agar laboratorium terlihat terisi.
      const rak = new THREE.Group();
      rak.add(kotak(4.2, 0.14, 0.9, mat("kayu", "#9a6a3a"), 0, 1.9, 0));
      const warnaCair = ["#ff5b7a", "#54d67a", "#4aa6ff", "#ffd23f", "#b98cff"];
      for (let i = 0; i < 5; i += 1) {
        const x = -1.6 + i * 0.8;
        rak.add(silinder(0.16, 0.18, 0.5, mat("botol", "#d9f2ff", { transparent: true, opacity: 0.5, roughness: 0.1 }), x, 2.22, 0, 12));
        rak.add(silinder(0.12, 0.13, 0.26, mat(`cairb:${i}`, warnaCair[i], { transparent: true, opacity: 0.85 }), x, 2.12, 0, 12));
      }
      rak.position.set(-6.5, 0, -8.2);
      g.add(rak);
      const poster = new THREE.Group();
      poster.add(kotak(4.4, 2.8, 0.08, mat("poster", "#f6f2e6"), 0, 4.9, 0));
      for (let i = 0; i < 4; i += 1) {
        poster.add(kotak(0.9, 0.5, 0.05, mat(`posterisi:${i}`, ["#e23b3b", "#3b7dd8", "#3bb36a", "#e2a53b"][i]), -1.55 + i * 1.03, 5.5, 0.06));
      }
      poster.position.set(3.5, 0, -8.7);
      g.add(poster);
      update = (t) => {
        samping.rotation.y = Math.sin(t * 0.4) * 0.1;
      };
    }
    if (id === "perpustakaan") {
      for (let i = -2; i <= 2; i += 1) {
        g.add(rakBuku(i * 4.6, -8, 3.4));
      }
      g.add(mejaKelas(0, 1), mejaKelas(-5, 1), mejaKelas(5, 1));
      g.add(silinder(0.06, 0.08, 4.5, mat("tiang", "#7a4f2a"), -10, 2.25, -3));
      g.add(bola(0.8, mat("lampu", "#fff3b0", { emissive: 0xaa8822, emissiveIntensity: 0.5 }), -10, 4.6, -3, 14));
      g.add(silinder(0.06, 0.08, 4.5, mat("tiang", "#7a4f2a"), 10, 2.25, -3));
      g.add(bola(0.8, mat("lampu", "#fff3b0", { emissive: 0xaa8822, emissiveIntensity: 0.5 }), 10, 4.6, -3, 14));
      update = () => { };
    }
    if (id === "laut") {
      g.add(tanahBatu("#e8d39a", 70, 70));
      const air = bidang(80, 60, mat("airlaut", "#2f7fd0", { roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.92 }), 0, 0.1, -10);
      air.rotation.x = -Math.PI / 2;
      g.add(air);
      // Perahu nelayan
      const perahu = new THREE.Group();
      const kayu = mat("kayuperahu", "#9a6a3a");
      perahu.add(kotak(3.4, 0.6, 1.3, kayu, 0, 0.5, 0));
      perahu.add(kotak(2.8, 0.5, 1.0, mat("catperahu", "#e23b3b"), 0, 0.9, 0));
      perahu.add(silinder(0.07, 0.08, 3.4, mat("tiang", "#d9d9e0"), 0, 2.4, 0));
      const layar = kotak(2.2, 2.0, 0.06, mat("layar", "#f5f0d8"), 0, 2.7, 0);
      perahu.add(layar);
      perahu.position.set(-4, 0.1, -6);
      g.add(perahu);
      // Gelombang memakai cincin torus
      const gel = [];
      for (let i = 0; i < 6; i += 1) {
        const tor = new THREE.Mesh(
          new THREE.TorusGeometry(1.2 + i * 0.5, 0.05, 6, 24),
          mat("busa", "#eaf7ff", { transparent: true, opacity: 0.6 })
        );
        tor.rotation.x = Math.PI / 2;
        tor.position.set(3 + (i % 2) * 2, 0.2, -8 + i);
        g.add(tor);
        gel.push(tor);
      }
      g.add(pohon(-13, 3, 1.0, "palm"), pohon(13, 3, 1.0, "palm"), semak(-11, 2, 0.9));
      update = (t) => {
        perahu.position.y = 0.1 + Math.sin(t * 1.4) * 0.12;
        perahu.rotation.z = Math.sin(t * 1.2) * 0.06;
        perahu.rotation.x = Math.cos(t * 1.1) * 0.04;
        layar.rotation.y = Math.sin(t * 0.9) * 0.1;
        gel.forEach((tor, i) => {
          const k = (t * 0.5 + i / 6) % 1;
          tor.scale.setScalar(0.6 + k * 1.5);
          tor.material.opacity = 0.6 * (1 - k);
        });
      };
    }
    if (id === "hutan") {
      g.add(tanahHijau(70, 70));
      for (let i = 0; i < 22; i += 1) {
        const x = (r() - 0.5) * 26;
        const z = -4 - r() * 16;
        g.add(pohon(x, z, 0.9 + r() * 0.6, r() > 0.5 ? "pin" : "pohon"));
      }
      for (let i = 0; i < 10; i += 1) {
        g.add(semak((r() - 0.5) * 22, 2 + r() * 6, 0.7 + r() * 0.6));
      }
      g.add(batu(-9, 4, 1.2), batu(10, 5, 0.8));
      // Cahaya matahari menyaring lewat pepohonan + kunang-kunang
      const kunang = [];
      for (let i = 0; i < 16; i += 1) {
        const s = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: teksturCached("halo", teksturAwanLembut), color: 0xfff2a0, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })
        );
        s.scale.set(0.35, 0.35, 1);
        g.add(s);
        kunang.push({ s, x: (r() - 0.5) * 20, y: 1 + r() * 3, z: -2 + r() * 8, f: r() * 6 });
      }
      update = (t) => {
        kunang.forEach((k) => {
          k.s.position.set(k.x + Math.sin(t * 0.6 + k.f) * 0.8, k.y + Math.sin(t * 1.1 + k.f) * 0.4, k.z);
          k.s.material.opacity = 0.35 + Math.sin(t * 3 + k.f) * 0.3;
        });
      };
    }
    if (id === "klinik") {
      g.add(tanahBatu("#dfeef2", 70, 70));
      // Gedung klinik
      const klinik = new THREE.Group();
      klinik.add(kotak(10, 5, 6, mat("klinik", "#ffffff"), 0, 2.5, 0));
      klinik.add(kotak(10.4, 0.4, 6.4, mat("atapklinik", "#c7e9ef"), 0, 5.1, 0));
      klinik.add(kotak(1.6, 2.6, 0.14, mat("kacaklinik", "#9ed8ff", { roughness: 0.2 }), 0, 1.3, 3.05));
      for (const dx of [-3, 3]) {
        klinik.add(kotak(1.5, 1.4, 0.12, mat("kacaklinik", "#9ed8ff", { roughness: 0.2 }), dx, 2.5, 3.05));
      }
      // Tanda palang merah
      klinik.add(kotak(1.6, 0.55, 0.12, mat("palangmerah", "#e23b3b"), 0, 5.9, 3.05));
      klinik.add(kotak(0.55, 1.6, 0.12, mat("palangmerah", "#e23b3b"), 0, 5.9, 3.05));
      klinik.position.set(0, 0, -8);
      g.add(klinik);
      g.add(bangku(-6, 2), bangku(6, 2), semak(-9, -4, 0.9), semak(9, -4, 0.9));
      g.add(pohon(-13, -3, 1.0), pohon(13, -3, 1.0));
      // Ambulans
      const amb = new THREE.Group();
      amb.add(kotak(3.0, 1.5, 1.6, mat("ambulans", "#ffffff"), 0, 1.0, 0));
      amb.add(kotak(1.6, 1.1, 1.5, mat("ambulans", "#ffffff"), 1.9, 0.9, 0));
      amb.add(kotak(0.8, 0.16, 0.06, mat("palangmerah", "#e23b3b"), 0.1, 1.15, 0.83));
      amb.add(kotak(0.16, 0.8, 0.06, mat("palangmerah", "#e23b3b"), 0.1, 1.15, 0.83));
      const lampu = new THREE.MeshBasicMaterial({ color: 0x4b8bff });
      amb.add(kotak(0.5, 0.22, 0.3, lampu, 0.4, 1.85, 0));
      for (const [rx, rz] of [[-0.9, 0.85], [-0.9, -0.85], [1.3, 0.85], [1.3, -0.85]]) {
        const w = silinder(0.34, 0.34, 0.22, mat("ban", "#22222e"), rx, 0.36, rz);
        w.rotation.x = Math.PI / 2;
        amb.add(w);
      }
      amb.position.set(-14, 0, 7);
      g.add(amb);
      update = (t) => {
        amb.position.x += 0.04;
        if (amb.position.x > 18) amb.position.x = -18;
        lampu.color.setHex(Math.floor(t * 4) % 2 ? 0xff4b4b : 0x4b8bff);
      };
    }

    // Tanah bawaan hanya untuk latar yang tidak punya tanah sendiri.
    const punyaTanah = indoor || ["kota", "sekolah", "rumah", "pasar", "sawah", "laut", "hutan", "klinik"].includes(id);
    if (!punyaTanah) {
      g.add(tanahHijau(70, 70));
    }

    // Awan melayang untuk latar luar
    if (!indoor && id !== "kota") {
      const awanDaftar = [];
      for (let i = 0; i < 7; i += 1) {
        const a = awan(-26 + i * 8, 13 + (i % 3) * 2.2, -30 - (i % 2) * 8, 1.4 + (i % 3) * 0.3);
        g.add(a);
        awanDaftar.push({ a, x: a.position.x, kecepatan: 0.25 + (i % 3) * 0.12 });
      }
      const updLama = update;
      update = (t) => {
        updLama(t);
        awanDaftar.forEach((c) => {
          c.a.position.x = ((((c.x + 30 + t * c.kecepatan) % 60) + 60) % 60) - 30;
        });
      };
    }
    g.userData.angkat = angkat;
  }

  g.userData.update = update;
  g.userData.angkat = angkat;
  return g;
}

// ---------- Karakter kartun manusia ----------
// Kucing oranye sederhana (properti rumah), bisa berjalan.
export function buatObjekKucing() {
  const g = new THREE.Group();
  const jingga = mat("kucing", "#f59a3c");
  const putih = mat("kucingputih", "#fff5e0");
  const ekor = new THREE.Group();
  ekor.add(silinder(0.08, 0.1, 1.1, jingga, 0, 0.55, 0, 8));
  ekor.position.set(0, 0.5, -0.5);
  ekor.rotation.x = -0.7;
  g.add(ekor);
  g.add(bola(0.42, jingga, 0, 0.42, 0, 14));
  g.add(bola(0.34, jingga, 0, 0.88, 0.28, 14));
  g.add(bola(0.14, putih, 0, 0.84, 0.55, 10));
  for (const dx of [-0.2, 0.2]) {
    g.add(kerucut(0.12, 0.24, jingga, dx, 1.16, 0.26, 6));
  }
  const kaki = [];
  for (const [dx, dz] of [[-0.2, 0.18], [0.2, 0.18], [-0.2, -0.18], [0.2, -0.18]]) {
    const k = silinder(0.07, 0.08, 0.3, jingga, dx, 0.15, dz, 6);
    g.add(k);
    kaki.push(k);
  }
  for (const dx of [-0.16, 0.16]) {
    const mata = bola(0.045, new THREE.MeshBasicMaterial({ color: 0x111111 }), dx, 0.96, 0.57, 6);
    g.add(mata);
  }
  g.userData.update = (t) => {
    ekor.rotation.z = Math.sin(t * 3) * 0.5;
    kaki.forEach((k, i) => {
      k.rotation.x = Math.sin(t * 8 + i) * 0.3;
    });
    g.position.y = Math.abs(Math.sin(t * 8)) * 0.03;
  };
  return g;
}

// Manusia kartun lengkap: kepala, rambut, wajah ekspresif, baju, lengan, kaki,
// dan animasi gerak nyata (berjalan, menunjuk, melompat kaget, berpikir, tertawa).
const WARNA_KULIT = { terang: "#f7c9a3", sawo: "#d9a377", gelap: "#9a6a4a" };
const WARNA_RAMBUT = { hitam: "#22202b", coklat: "#5a3825", pirang: "#e2b85a", uban: "#d9d9e2" };

export function buatOrang(opsi = {}) {
  const {
    baju = "#22e6ff",
    celana = "#3a3f5c",
    kulit = WARNA_KULIT.sawo,
    rambut = "hitam",
    gaya = "pendek", // pendek | ponytail | konde | topi | helm | topiCaping | topiBiru | headset | rambutLiar | antena
    skala = 1,
    suara = false,
  } = opsi;
  // bicara > 0 saat tokoh sedang mengucapkan dialog (digambar dari panggung).
  const bicara = { nilai: 0 };
  const g = new THREE.Group();
  const warnaRambut = WARNA_RAMBUT[rambut] || WARNA_RAMBUT.hitam;
  const mKulit = mat(`kulit:${kulit}`, kulit, { roughness: 0.75 });
  const mBaju = mat(`baju:${baju}`, baju, { roughness: 0.8 });
  const mCelana = mat(`celana:${celana}`, celana, { roughness: 0.85 });

  // Pinggul (akar gerak)
  const pinggul = new THREE.Group();
  pinggul.position.y = 1.05;
  g.add(pinggul);

  // Kaki: dua pasang (paha + betis) agar bisa melangkah
  const kaki = [];
  for (const sisi of [-1, 1]) {
    const paha = new THREE.Group();
    paha.position.set(sisi * 0.18, 0, 0);
    const gpaha = silinder(0.14, 0.12, 0.55, mCelana, 0, -0.27, 0, 10);
    paha.add(gpaha);
    const betis = new THREE.Group();
    betis.position.y = -0.55;
    betis.add(silinder(0.12, 0.1, 0.5, mCelana, 0, -0.25, 0, 10));
    const sepatu = kotak(0.26, 0.16, 0.44, mat("sepatu", "#2b2b3a"), 0, -0.5, 0.08);
    betis.add(sepatu);
    paha.add(betis);
    pinggul.add(paha);
    kaki.push({ paha, betis, sisi });
  }

  // Badan
  const badan = new THREE.Group();
  badan.position.y = 0.05;
  pinggul.add(badan);
  badan.add(silinder(0.3, 0.26, 0.6, mBaju, 0, 0.3, 0, 14));
  // Kerah / aksesoris baju
  if (gaya === "dokter") {
    badan.add(kotak(0.2, 0.92, 0.06, mat("jas", "#ffffff"), -0.05, 0.28, 0.3));
    badan.add(silinder(0.04, 0.04, 0.4, mat("stetoskop", "#2b2b3a"), 0.2, 0.32, 0.26));
  }
  if (gaya === "helm") {
    // Baju astronot putih dengan panel dada
    badan.add(kotak(0.34, 0.2, 0.06, mat("panel", "#2f5fd0"), 0, 0.42, 0.3));
  }
  if (gaya === "topiCaping" || gaya === "petani") {
    badan.add(kotak(0.55, 0.3, 0.04, mat("celemek", "#5f8a4a"), 0, 0.2, 0.29));
  }

  // Lengan: bahu (satu sumbu) + siku
  const lengan = [];
  for (const sisi of [-1, 1]) {
    const bahu = new THREE.Group();
    bahu.position.set(sisi * 0.38, 0.52, 0);
    const lenganAtas = silinder(0.1, 0.09, 0.42, mBaju, 0, -0.21, 0, 10);
    bahu.add(lenganAtas);
    const siku = new THREE.Group();
    siku.position.y = -0.42;
    siku.add(silinder(0.09, 0.08, 0.4, mKulit, 0, -0.2, 0, 10));
    const tangan = bola(0.13, mKulit, 0, -0.43, 0, 10);
    siku.add(tangan);
    bahu.add(siku);
    badan.add(bahu);
    lengan.push({ bahu, siku, sisi });
  }

  // Leher & kepala
  const leher = new THREE.Group();
  leher.position.y = 0.65;
  badan.add(leher);
  leher.add(silinder(0.12, 0.14, 0.15, mKulit, 0, 0.07, 0, 10));

  const kepala = new THREE.Group();
  kepala.position.y = 0.48;
  leher.add(kepala);
  const wajah = bola(0.34, mKulit, 0, 0, 0, 24);
  kepala.add(wajah);

  // Mata dengan kelopak + alis
  const mata = [];
  for (const sisi of [-1, 1]) {
    const mk = new THREE.Group();
    mk.position.set(sisi * 0.13, 0.06, 0.29);
    const putih = bola(0.075, mat("mataputih", "#ffffff", { roughness: 0.3 }), 0, 0, 0, 12);
    const hitam = bola(0.045, new THREE.MeshBasicMaterial({ color: 0x1b1b2a }), sisi * 0.008, 0, 0.055, 10);
    const kilap = bola(0.016, new THREE.MeshBasicMaterial({ color: 0xffffff }), sisi * 0.022, 0.024, 0.086, 6);
    mk.add(putih, hitam, kilap);
    kepala.add(mk);
    const alis = kotak(0.15, 0.03, 0.03, new THREE.MeshBasicMaterial({ color: warnaRambut }), sisi * 0.13, 0.2, 0.3);
    alis.rotation.z = sisi * -0.16;
    kepala.add(alis);
    mata.push({ mk, alis, sisi });
  }
  // Mulut: setengah lingkaran atau elips (buka saat bicara/tertawa)
  const mulut = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0x8a2f3a })
  );
  mulut.scale.set(1, 0.38, 0.3);
  mulut.position.set(0, -0.15, 0.31);
  kepala.add(mulut);
  // Hidung
  kepala.add(bola(0.045, mKulit, 0, -0.05, 0.33, 8));
  // Pipi kemerahan
  for (const sisi of [-1, 1]) {
    const pipi = bola(0.055, mat("pipi", "#f08a7a", { transparent: true, opacity: 0.55 }), sisi * 0.2, -0.07, 0.26, 8);
    pipi.scale.z = 0.3;
    kepala.add(pipi);
  }
  if (opsi.kacamata) {
    for (const sisi of [-1, 1]) {
      const lensa = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 16), mat("kacamata", "#2b2b3a"));
      lensa.position.set(sisi * 0.13, 0.06, 0.335);
      kepala.add(lensa);
    }
  }

  // Rambut & penutup kepala bergaya nyata (kartun)
  const mRambut = mat(`rambut:${warnaRambut}`, warnaRambut, { roughness: 0.9 });
  if (gaya === "pendek" || gaya === "petani" || gaya === "berdasi") {
    const rambut = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      mRambut
    );
    rambut.position.y = 0.03;
    rambut.rotation.x = -0.22;
    kepala.add(rambut);
    // Pola poni
    const poni = bola(0.17, mRambut, 0.14, 0.2, 0.22, 10);
    poni.scale.set(1.2, 0.6, 0.7);
    kepala.add(poni);
  } else if (gaya === "ponytail") {
    const rambut = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
      mRambut
    );
    rambut.position.y = 0.03;
    rambut.rotation.x = -0.2;
    kepala.add(rambut);
    const ekor = new THREE.Group();
    ekor.position.set(0, 0.05, -0.3);
    ekor.add(bola(0.15, mRambut, 0, -0.18, -0.18, 10));
    ekor.add(bola(0.11, mRambut, 0, -0.42, -0.24, 10));
    ekor.add(bola(0.07, mRambut, 0, -0.62, -0.28, 8));
    kepala.add(ekor);
    kepala.userData.ekor = ekor;
    // Ikat rambut
    kepala.add(bola(0.06, mat("ikat", "#ff4bd8"), 0, 0.02, -0.35, 8));
  } else if (gaya === "konde") {
    const rambut = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      mat("rambut:uban", WARNA_RAMBUT.uban, { roughness: 0.9 })
    );
    rambut.position.y = 0.03;
    rambut.rotation.x = -0.22;
    kepala.add(rambut);
    kepala.add(bola(0.15, mat("rambut:uban2", "#c9c9d4"), 0, 0.16, -0.34, 12));
  } else if (gaya === "topiCaping" || gaya === "topi") {
    const atas = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      mRambut
    );
    atas.position.y = 0.03;
    atas.rotation.x = -0.22;
    kepala.add(atas);
    const kon = kerucut(0.6, 0.34, mat("caping", "#d9b26a"), 0, 0.42, 0, 22);
    kepala.add(kon);
    const lebar = silinder(0.62, 0.72, 0.05, mat("caping", "#d9b26a"), 0, 0.27, 0, 22);
    kepala.add(lebar);
  } else if (gaya === "topiBiru") {
    const atas = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      mRambut
    );
    atas.position.y = 0.03;
    atas.rotation.x = -0.22;
    kepala.add(atas);
    kepala.add(silinder(0.33, 0.37, 0.22, mat("topi", "#2f5fd0"), 0, 0.34, 0, 20));
    kepala.add(silinder(0.42, 0.42, 0.05, mat("topi", "#2f5fd0"), 0, 0.22, 0.06, 20));
  } else if (gaya === "helm") {
    // Helmet astronot
    kepala.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.44, 24, 18),
        mat("helm", "#f5f5fb", { roughness: 0.3, metalness: 0.1 })
      )
    );
    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 20, 14, Math.PI * 0.18, Math.PI * 0.64, Math.PI * 0.3, Math.PI * 0.5),
      mat("visor", "#7fd0ff", { roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.7 })
    );
    visor.rotation.y = Math.PI / 2;
    visor.position.set(0, 0.02, 0.14);
    kepala.add(visor);
    kepala.add(silinder(0.1, 0.12, 0.12, mat("helmdetail", "#d7dce6"), 0, -0.42, 0, 12));
    // Antena kecil menyala
    const led = bola(0.03, new THREE.MeshBasicMaterial({ color: 0xff4bd8 }), 0.3, 0.32, 0, 6);
    kepala.add(led);
    kepala.userData.led = led;
  } else if (gaya === "headset") {
    const atas = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      mRambut
    );
    atas.position.y = 0.03;
    atas.rotation.x = -0.22;
    kepala.add(atas);
    const pita = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.035, 8, 20, Math.PI),
      mat("headset", "#2b2b3a")
    );
    pita.position.y = 0.05;
    kepala.add(pita);
    for (const sisi of [-1, 1]) {
      kepala.add(bola(0.11, mat("headset", "#2b2b3a"), sisi * 0.35, 0.02, 0, 10));
      kepala.add(bola(0.07, mat("headset", "#39ff88"), sisi * 0.4, 0.02, 0, 8));
    }
  } else if (gaya === "rambutLiar") {
    const atom = mat("rambutliar", "#b9b9c9");
    for (let i = 0; i < 14; i += 1) {
      const a = (i / 14) * Math.PI * 2;
      const x = Math.cos(a) * 0.24;
      const z = Math.sin(a) * 0.2;
      const b = bola(0.13, atom, x, 0.3 + Math.abs(Math.sin(a)) * 0.08, z, 8);
      kepala.add(b);
    }
    kepala.add(bola(0.3, atom, 0, 0.26, 0, 12));
    // Kacamata laboratorium
    for (const sisi of [-1, 1]) {
      const lensa = new THREE.Mesh(
        new THREE.TorusGeometry(0.1, 0.02, 8, 16),
        mat("kacamata", "#2b2b3a")
      );
      lensa.position.set(sisi * 0.13, 0.06, 0.32);
      kepala.add(lensa);
    }
  } else if (gaya === "antena") {
    kepala.add(silinder(0.02, 0.02, 0.2, mat("antena", "#5c6370"), 0, 0.42, 0, 6));
    kepala.add(bola(0.07, mat("antena", "#ff4bd8"), 0, 0.55, 0, 8));
    // Mata LED robot
    for (const sisi of [-1, 1]) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.07, 0.03), new THREE.MeshBasicMaterial({ color: 0x22e6ff }));
      led.position.set(sisi * 0.13, 0.06, 0.33);
      kepala.add(led);
    }
  }

  // Mulut & ekspresi: buka-tutup saat "suara" aktif, bentuk mengikuti aksi.
  const fase = opsi.fase ?? 0;

  // Byte animasi per aksi, dipanggil engine tiap frame.
  g.userData = {
    tinggi: 2.2 * skala,
    set: (nama) => {
      g.userData.aksi = nama || "idle";
    },
    // Intensitas berbicara 0..1; makin besar makin lebar bukaan mulut.
    bicara: (nilai) => {
      bicara.nilai = Math.max(0, Math.min(1, Number(nilai) || 0));
    },
    aksi: opsi.aksi || "idle",
    update: (t) => {
      const aksi = g.userData.aksi;
      /* eslint-disable no-unused-vars */
      const siklus = t * 1.6 + fase;
      let berjalan = 0;
      let lenganAyun = 0;
      if (aksi === "berjalan") {
        berjalan = 1;
      }
      // Gerak berjalan: paha dan betis melangkah bergantian, lengan ikut mengayun.
      const langkah = Math.sin(siklus * 5.2);
      const langkah2 = Math.sin(siklus * 5.2 + Math.PI);
      if (berjalan) {
        kaki[0].paha.rotation.x = langkah * 0.55;
        kaki[1].paha.rotation.x = langkah2 * 0.55;
        kaki[0].betis.rotation.x = Math.max(0, -langkah * 0.7);
        kaki[1].betis.rotation.x = Math.max(0, -langkah2 * 0.7);
        pinggul.position.y = 1.05 + Math.abs(Math.cos(siklus * 5.2)) * 0.06;
        lengan[0].bahu.rotation.x = langkah2 * 0.5;
        lengan[1].bahu.rotation.x = langkah * 0.5;
        lengan[0].bahu.rotation.z = -0.12;
        lengan[1].bahu.rotation.z = 0.12;
        lengan[0].siku.rotation.x = -0.25;
        lengan[1].siku.rotation.x = -0.25;
        lenganAyun = 1;
      }
      // Saat tidak berjalan, tubuh bernapas pelan dan lengan kembali rileks.
      if (!berjalan) {
        const napas = Math.sin(t * 2.1 + fase) * 0.5 + 0.5;
        pinggul.position.y = 1.05 + napas * 0.025;
        kaki.forEach((k) => {
          k.paha.rotation.x += (0 - k.paha.rotation.x) * 0.15;
          k.betis.rotation.x += (0 - k.betis.rotation.x) * 0.15;
        });
        lengan.forEach((l) => {
          l.bahu.rotation.x += (0 - l.bahu.rotation.x) * 0.12;
          l.bahu.rotation.z += ((-l.sisi * 0.1) - l.bahu.rotation.z) * 0.12;
          l.siku.rotation.x += (-0.12 - l.siku.rotation.x) * 0.12;
        });
      }
      // Aksi cerita: tiap tokoh punya gerak khas yang jelas kelihatan.
      if (aksi === "kaget") {
        // Melompat kaget: kedua lengan terangkat ke atas-samping (ke arah luar).
        pinggul.position.y += 0.26 + Math.sin(t * 12) * 0.05;
        lengan[0].bahu.rotation.z = -2.05;
        lengan[1].bahu.rotation.z = 2.05;
        lengan[0].bahu.rotation.x = -0.25;
        lengan[1].bahu.rotation.x = -0.25;
        kepala.rotation.x = -0.22;
      }
      if (aksi === "menunjuk" && !lenganAyun) {
        // Lengan kanan (sisi = 1) diangkat ke samping dan menunjuk ke arah objek.
        lengan[1].bahu.rotation.z = 1.25 + Math.sin(t * 2.2) * 0.08;
        lengan[1].bahu.rotation.x = -0.45;
        lengan[1].siku.rotation.x = -0.05;
        kepala.rotation.y = 0.24;
      }
      if (aksi === "mikir") {
        // Tangan kanan menyentuh dagu, kepala sedikit miring.
        lengan[1].bahu.rotation.z = -0.6;
        lengan[1].bahu.rotation.x = -1.6;
        lengan[1].siku.rotation.x = -1.5;
        kepala.rotation.z = 0.1;
        kepala.rotation.y = -0.14;
      }
      if (aksi === "tertawa") {
        pinggul.position.y += Math.abs(Math.sin(t * 9)) * 0.05;
        kepala.rotation.x = Math.sin(t * 9) * 0.1;
        badan.rotation.x = 0.08;
        lengan[0].bahu.rotation.z = -1.05;
        lengan[1].bahu.rotation.z = 1.05;
        lengan[0].siku.rotation.x = -0.9;
        lengan[1].siku.rotation.x = -0.9;
      }
      if (aksi !== "menunjuk") {
        kepala.rotation.y += (0 - kepala.rotation.y) * 0.12;
      }
      if (aksi !== "mikir") {
        kepala.rotation.z += (0 - kepala.rotation.z) * 0.12;
      }
      if (aksi !== "kaget" && aksi !== "tertawa") {
        kepala.rotation.x += (0 - kepala.rotation.x) * 0.12;
        badan.rotation.x += (0 - badan.rotation.x) * 0.12;
      }
      // Kedip mata alami
      const kedipFase = (t * 0.9 + fase) % 3.2;
      const kedip = kedipFase < 0.13 ? 0.15 : 1;
      mata.forEach((m) => {
        if (aksi === "menunjuk") m.mk.scale.y = 0.9;
        else m.mk.scale.y = kedip;
        if (aksi === "tertawa") m.mk.scale.y = 0.55;
        if (aksi === "kaget") m.mk.scale.y = 1.15;
      });
      // Mulut: buka-tutup saat tokoh sedang bicara (dialog bersuara).
      let buka = 0.1;
      if (bicara.nilai > 0) buka = 0.25 + bicara.nilai * (0.35 + Math.abs(Math.sin(t * 9 + fase)) * 0.9);
      else if (suara) buka = 0.18 + Math.abs(Math.sin(t * 4.5 + fase)) * 0.25;
      if (aksi === "tertawa") buka = 0.35 + Math.abs(Math.sin(t * 10 + fase)) * 0.9;
      if (aksi === "kaget") buka = 0.85;
      if (aksi === "mikir" && bicara.nilai <= 0) buka = 0.2;
      mulut.scale.y = 0.2 + buka * 0.45;
      mulut.scale.x = 1 - buka * 0.18;
      // Ekor rambut bergoyang
      if (kepala.userData.ekor) {
        kepala.userData.ekor.rotation.z = Math.sin(t * 2.4 + fase) * 0.16;
        kepala.userData.ekor.rotation.x = 0.08 + Math.sin(t * 1.6) * 0.06;
      }
      if (kepala.userData.led) {
        kepala.userData.led.material.color.setHex(Math.floor(t * 3) % 2 ? 0xff4bd8 : 0x39ff88);
      }
    },
  };

  g.scale.setScalar(skala);
  return g;
}

export { teksturPapan };
