import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import HotspotPanel from "./HotspotPanel.jsx";

// Visualisasi AR/3D prosedural untuk topik OSN yang tidak punya model .glb.
// Setiap preset dibangun dari geometri Three.js sehingga tetap ringan dan
// bisa diputar/disorot seperti model 3D biasa.
const GREEN = 0xb9ff66;
const DARK = 0x191a23;
const SKY = 0xa5c9ff;
const CORAL = 0xffb7a5;
const GOLD = 0xffe08a;
const LILAC = 0xd7b3ff;

function material(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.05, ...extra });
}

function sphere(group, radius, position, color, extra) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), material(color, extra));
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function box(group, size, position, color, extra) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, extra));
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function ring(group, radius, tube, color, rotation = [Math.PI / 2, 0, 0], extra) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 96), material(color, extra));
  mesh.rotation.set(...rotation);
  group.add(mesh);
  return mesh;
}

function cylinderBetween(group, a, b, radius, color) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 16),
    material(color)
  );
  mesh.position.copy(start.clone().add(end).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize()
  );
  group.add(mesh);
  return mesh;
}

function atomScene() {
  const group = new THREE.Group();
  sphere(group, 0.55, [0, 0, 0], DARK);
  sphere(group, 0.26, [0.16, 0.18, 0.1], GREEN);
  const orbits = [
    [Math.PI / 2, 0, 0],
    [Math.PI / 2, 0, Math.PI / 3],
    [Math.PI / 3, Math.PI / 4, 0],
  ];
  orbits.forEach((rotation, i) => {
    ring(group, 1.7, 0.025, [GREEN, SKY, CORAL][i], rotation, { transparent: true, opacity: 0.6 });
    const angle = (i * Math.PI * 2) / 3;
    sphere(group, 0.14, [Math.cos(angle) * 1.7, Math.sin(angle) * 1.7, 0], [GREEN, SKY, CORAL][i]);
  });
  return group;
}

function orbitScene() {
  const group = new THREE.Group();
  const sun = sphere(group, 0.62, [0, 0, 0], GOLD, { emissive: GOLD, emissiveIntensity: 0.8 });
  sun.add(new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 16), material(GOLD, { transparent: true, opacity: 0.18 })));
  const planets = [
    { r: 1.3, size: 0.15, color: SKY, tilt: 0.1 },
    { r: 1.9, size: 0.22, color: CORAL, tilt: -0.18 },
    { r: 2.55, size: 0.18, color: GREEN, tilt: 0.25 },
    { r: 3.15, size: 0.28, color: LILAC, tilt: -0.05 },
  ];
  planets.forEach((planet, i) => {
    ring(group, planet.r, 0.012, DARK, [Math.PI / 2 + planet.tilt, 0, 0], { transparent: true, opacity: 0.3 });
    const angle = (i * Math.PI) / 2 + 0.4;
    sphere(group, planet.size, [Math.cos(angle) * planet.r, Math.sin(planet.tilt) * planet.r, Math.sin(angle) * planet.r], planet.color);
  });
  return group;
}

function moleculeScene() {
  const group = new THREE.Group();
  sphere(group, 0.55, [0, 0, 0], DARK);
  const nodes = [
    [1.35, 0.7, 0.4, GREEN],
    [-1.25, 0.8, -0.3, SKY],
    [0.35, -1.4, 0.5, CORAL],
    [-0.5, 0.2, -1.5, GOLD],
  ];
  nodes.forEach(([x, y, z, color]) => {
    cylinderBetween(group, [0, 0, 0], [x, y, z], 0.07, DARK);
    sphere(group, 0.34, [x, y, z], color);
  });
  ring(group, 2.2, 0.018, LILAC, [Math.PI / 3, Math.PI / 4, 0], { transparent: true, opacity: 0.3 });
  return group;
}

function cellScene() {
  const group = new THREE.Group();
  sphere(group, 2.05, [0, 0, 0], SKY, { transparent: true, opacity: 0.18 });
  const membrane = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 24, 18),
    new THREE.MeshBasicMaterial({ color: DARK, wireframe: true, transparent: true, opacity: 0.22 })
  );
  group.add(membrane);
  sphere(group, 0.72, [-0.25, 0.2, 0], DARK);
  sphere(group, 0.26, [-0.05, 0.35, 0.35], GREEN);
  const mito = [
    [1.1, 0.9, 0.2, 0.55],
    [-1.0, -1.0, 0.4, -0.7],
    [0.6, -1.2, -0.5, 0.3],
  ];
  mito.forEach(([x, y, z, rot]) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 14), material(CORAL));
    mesh.position.set(x, y, z);
    mesh.scale.set(1.8, 0.7, 0.7);
    mesh.rotation.z = rot;
    group.add(mesh);
  });
  sphere(group, 0.45, [1.0, -0.6, 0.9], LILAC, { transparent: true, opacity: 0.6 });
  return group;
}

function waveScene() {
  const group = new THREE.Group();
  [GREEN, SKY, CORAL].forEach((color, layer) => {
    const points = [];
    for (let i = 0; i <= 120; i += 1) {
      const x = -3 + (i / 120) * 6;
      const y = Math.sin((i / 120) * Math.PI * 4 + layer * 0.8) * (0.8 - layer * 0.12);
      points.push(new THREE.Vector3(x, y, -0.4 + layer * 0.4));
    }
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color, linewidth: 2 })
    );
    group.add(line);
  });
  ring(group, 2.6, 0.018, DARK, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.18 });
  return group;
}

function circuitScene() {
  const group = new THREE.Group();
  ring(group, 2, 0.05, DARK, [Math.PI / 2, 0, 0]);
  const nodes = [
    [2, 0, 0, GREEN],
    [0, 0, 2, SKY],
    [-2, 0, 0, CORAL],
    [0, 0, -2, GOLD],
  ];
  nodes.forEach(([x, y, z, color]) => sphere(group, 0.22, [x, y, z], color));
  box(group, [0.55, 0.35, 0.25], [0, 0.3, 2], DARK);
  box(group, [0.55, 0.35, 0.25], [0, 0.3, -2], DARK);
  cylinderBetween(group, [0, 0, 2], [0, 1.2, 2], 0.08, GOLD);
  sphere(group, 0.18, [0, 1.35, 2], GOLD, { emissive: GOLD, emissiveIntensity: 0.5 });
  return group;
}

function chartScene() {
  const group = new THREE.Group();
  box(group, [4.4, 0.06, 0.06], [0, -1.1, 0], DARK);
  box(group, [0.06, 3.2, 0.06], [-2.1, 0.5, 0], DARK);
  const bars = [
    [1.1, GREEN],
    [1.9, SKY],
    [1.5, CORAL],
    [2.6, GOLD],
    [2.1, LILAC],
  ];
  bars.forEach(([height, color], i) => {
    box(group, [0.52, height, 0.52], [-1.6 + i * 0.8, -1.05 + height / 2, 0], color);
  });
  for (let i = 0; i < 4; i += 1) {
    box(group, [4.2, 0.02, 0.02], [0, -0.8 + i * 0.6, 0], DARK, { transparent: true, opacity: 0.15 });
  }
  return group;
}

function mapScene() {
  const group = new THREE.Group();
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 3.4),
    material(SKY, { transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  plane.rotation.x = -Math.PI / 2;
  group.add(plane);
  for (let i = -2; i <= 2; i += 1) {
    box(group, [0.02, 0.02, 3.4], [i, 0.02, 0], DARK, { transparent: true, opacity: 0.2 });
  }
  for (let i = -1; i <= 1; i += 1) {
    box(group, [5, 0.02, 0.02], [0, 0.02, i], DARK, { transparent: true, opacity: 0.2 });
  }
  ring(group, 1.4, 0.03, GREEN, [Math.PI / 2, 0, 0]);
  ring(group, 0.9, 0.03, CORAL, [Math.PI / 2, 0, 0]);
  ring(group, 0.45, 0.03, GOLD, [Math.PI / 2, 0, 0]);
  [
    [-1.3, -0.6, GREEN],
    [0.9, 0.5, CORAL],
    [0.2, -0.4, GOLD],
  ].forEach(([x, z, color]) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 12), material(DARK));
    pin.position.set(x, 0.27, z);
    group.add(pin);
    sphere(group, 0.14, [x, 0.58, z], color);
  });
  return group;
}

function geometryScene() {
  const group = new THREE.Group();
  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), material(GREEN, { flatShading: true }));
  ico.position.set(-0.6, 0.35, 0);
  group.add(ico);
  const cube = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), material(SKY));
  cube.position.set(1.15, -0.45, 0.4);
  cube.rotation.set(0.3, 0.6, 0.1);
  group.add(cube);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.3, 24), material(CORAL));
  cone.position.set(0.4, -1.0, -1.3);
  group.add(cone);
  ring(group, 2.4, 0.02, DARK, [Math.PI / 2.2, 0, 0], { transparent: true, opacity: 0.2 });
  return group;
}

function starScene() {
  const group = new THREE.Group();
  const star = sphere(group, 0.85, [0, 0, 0], GOLD, { emissive: GOLD, emissiveIntensity: 1.1 });
  star.add(new THREE.Mesh(new THREE.SphereGeometry(1.25, 24, 16), material(GOLD, { transparent: true, opacity: 0.12 })));
  ring(group, 1.7, 0.02, SKY, [Math.PI / 2.2, 0.3, 0], { transparent: true, opacity: 0.5 });
  const positions = [];
  for (let i = 0; i < 320; i += 1) {
    const radius = 4 + Math.random() * 4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions.push(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  }
  const stars = new THREE.BufferGeometry();
  stars.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  group.add(new THREE.Points(stars, new THREE.PointsMaterial({ color: 0xffffff, size: 0.045 })));
  return group;
}

function earthScene() {
  const group = new THREE.Group();
  sphere(group, 1.5, [0, 0, 0], 0x6fa8ff);
  const grid = new THREE.Mesh(
    new THREE.SphereGeometry(1.51, 24, 16),
    new THREE.MeshBasicMaterial({ color: DARK, wireframe: true, transparent: true, opacity: 0.18 })
  );
  group.add(grid);
  ring(group, 2.2, 0.025, GREEN, [Math.PI / 2.15, 0.3, 0], { transparent: true, opacity: 0.7 });
  sphere(group, 0.32, [2.7, 0.6, 0.4], PAPER_COLOR());
  sphere(group, 0.12, [2.7, 0.6, 0.4], CORAL);
  ring(group, 2.05, 0.012, DARK, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.2 });
  return group;
}

function PAPER_COLOR() {
  return 0xf3f3f3;
}

function economyScene() {
  const group = new THREE.Group();
  box(group, [4.2, 0.08, 2.4], [0, -1.1, 0], GREEN, { transparent: true, opacity: 0.5 });
  const bars = [
    [1.0, GREEN],
    [1.7, SKY],
    [1.35, CORAL],
    [2.4, GOLD],
    [1.95, LILAC],
  ];
  bars.forEach(([height, color], i) => {
    box(group, [0.5, height, 0.5], [-1.5 + i * 0.75, -1.05 + height / 2, 0.3], color);
  });
  [0, 1, 2].forEach((i) => {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 32), material(GOLD));
    coin.position.set(1.3, -1.0 + i * 0.14, -0.9);
    coin.rotation.x = Math.PI / 2;
    group.add(coin);
  });
  cylinderBetween(group, [-1.6, 0.2, -0.4], [1.6, 1.3, -0.4], 0.03, DARK);
  [0.0, 0.55, 1.0].forEach((t) => {
    sphere(group, 0.08, [-1.6 + t * 3.2, 0.2 + t * 1.1, -0.4], DARK);
  });
  return group;
}

const PRESETS = {
  atom: atomScene,
  orbit: orbitScene,
  molekul: moleculeScene,
  sel: cellScene,
  gelombang: waveScene,
  rangkaian: circuitScene,
  grafik: chartScene,
  peta: mapScene,
  bangun: geometryScene,
  bintang: starScene,
  bumi: earthScene,
  ekonomi: economyScene,
};

// Daftar penjelasan default per preset (klik pada bagian objek memunculkan
// penjelasan lengkap + rumus bila relevan). Data modul bisa menimpanya
// lewat prop hotspots.
const PENJELASAN_PRESET = {
  atom: [
    { mesh: "intinya", judul: "Nukleus (inti atom)", penjelasan: "Inti atom berisi proton bermuatan positif dan neutron netral. Hampir seluruh massa atom terkonsentrasi di sini, sedangkan elektron berputar di sekitarnya pada tingkat energi tertentu.", rumus: { rumus: "Z = jumlah proton; A = Z + N", ket: "Z = nomor atom, A = nomor massa, N = jumlah neutron." } },
    { mesh: "elektron", judul: "Elektron pada orbit", penjelasan: "Elektron menempati kulit/tingkat energi dengan kapasitas maksimum 2n² elektron (n = nomor kulit). Perpindahan elektron antar tingkat energi menyerap atau memancarkan energi.", rumus: { rumus: "E = −13,6 eV / n² (model hidrogen)", ket: "Energi tingkat ke-n elektron hidrogen." } },
  ],
  orbit: [
    { mesh: "matahari", judul: "Matahari (pusat tata surya)", penjelasan: "Matahari memegang 99,8% massa tata surya dan gravitasinya mengikat seluruh planet. Periode revolusi planet membesar seiring jaraknya dari Matahari (Hukum Kepler III).", rumus: { rumus: "T² ∝ a³", ket: "T = periode revolusi (tahun), a = jarak rata-rata (AU)." } },
    { mesh: "planet", judul: "Planet", penjelasan: "Planet mengitari Matahari pada orbit elips (Hukum Kepler I) dengan kecepatan yang berubah: dekat Matahari lebih cepat, jauh lebih lambat (Hukum Kepler II).", rumus: { rumus: "F = G·m₁·m₂ / r²", ket: "Gaya gravitasi antara dua benda bermassa." } },
  ],
  molekul: [
    { mesh: "ikatan", judul: "Ikatan kimia", penjelasan: "Atom-atom terikat karena berbagi pasangan elektron (ikatan kovalen) atau karena tarikan ion bermuatan berlawanan (ikatan ionik). Panjang dan kekuatan ikatan menentukan sifat molekul.", rumus: { rumus: "E_ikatan = Σ energi putus ikatan (reaktan) − Σ (produk)", ket: "Perkiraan energi reaksi dari energi ikatan." } },
  ],
  sel: [
    { mesh: "nukleus", judul: "Nukleus sel", penjelasan: "Nukleus menyimpan DNA dan mengatur seluruh aktivitas sel: pembelahan, ekspresi gen, dan sintesis protein melalui transkripsi.", rumus: { rumus: "DNA → (transkripsi) → mRNA → (translasi) → protein", ket: "Aliran informasi genetik (dogma sentral)." } },
    { mesh: "mito", judul: "Mitokondria", penjelasan: "Mitokondria menghasilkan ATP lewat respirasi sel: glukosa dioksidasi dengan oksigen menjadi CO₂ dan air. Sel otot dan jantung memiliki mitokondria paling banyak.", rumus: { rumus: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36–38 ATP", ket: "Persamaan respirasi aerob." } },
  ],
  gelombang: [
    { mesh: "gelombang", judul: "Gelombang", penjelasan: "Gelombang merambat membawa energi tanpa memindahkan medium secara permanen. Panjang gelombang adalah jarak satu puncak ke puncak berikutnya; frekuensi adalah banyak gelombang per detik.", rumus: { rumus: "v = λ × f", ket: "Kecepatan rambat = panjang gelombang × frekuensi." } },
  ],
  rangkaian: [
    { mesh: "sumber", judul: "Sumber tegangan", penjelasan: "Sumber tegangan (baterai/generator) mendorong muatan mengalir pada rangkaian tertutup. Arah arus konvensional dari kutub positif ke negatif melalui rangkaian luar.", rumus: { rumus: "V = I × R", ket: "Hukum Ohm: tegangan = arus × hambatan." } },
    { mesh: "lampu", judul: "Komponen rangkaian", penjelasan: "Pada rangkaian seri arus sama di semua komponen dan tegangan terbagi; pada paralel tegangan sama dan arus terbagi. Hambatan total: seri dijumlahkan, paralel dijumlahkan kebalikannya.", rumus: { rumus: "Seri: R = R₁ + R₂ … · Paralel: 1/R = 1/R₁ + 1/R₂ …", ket: "Penggabungan hambatan." } },
  ],
  grafik: [
    { mesh: "batang", judul: "Batang data", penjelasan: "Tinggi batang mewakili nilai frekuensi. Statistika deskriptif merangkum data melalui ukuran pemusatan (mean, median, modus) dan ukuran penyebaran (jangkauan, simpangan baku).", rumus: { rumus: "x̄ = Σx / n", ket: "Rata-rata (mean) aritmetika sederhana." } },
  ],
  peta: [
    { mesh: "pin", judul: "Penanda lokasi", penjelasan: "Lokasi pada peta dinyatakan dengan koordinat lintang dan bujur. Skala peta menghubungkan jarak di peta dengan jarak sebenarnya; proyeksi peta memengaruhi bentuk dan luas.", rumus: { rumus: "skala = jarak di peta / jarak sebenarnya", ket: "Contoh skala 1:1.000.000 berarti 1 cm = 10 km." } },
  ],
  bangun: [
    { mesh: "kubus", judul: "Bangun ruang", penjelasan: "Bangun ruang memiliki volume dan luas permukaan. Mengetahui rumusnya memudahkan menyelesaikan soal geometri ruang pada OSN.", rumus: { rumus: "Kubus: V = s³, L = 6s² · Bola: V = (4/3)πr³, L = 4πr²", ket: "Volume dan luas permukaan bangun dasar." } },
  ],
  bintang: [
    { mesh: "bintang", judul: "Bintang", penjelasan: "Bintang bersinar karena fusi hidrogen menjadi helium di intinya. Magnitudo menentukan kecerahan semu; warna menunjukkan suhu permukaan (merah lebih dingin, biru lebih panas).", rumus: { rumus: "L = 4πR²σT⁴", ket: "Luminositas bintang dari radius dan suhu (Stefan–Boltzmann)." } },
  ],
  bumi: [
    { mesh: "orbit", judul: "Bumi dan satelitnya", penjelasan: "Bumi berotasi pada porosnya (23 jam 56 menit) dan berevolusi mengelilingi Matahari (365,25 hari). Kemiringan poros 23,5° menyebabkan pergantian musim.", rumus: { rumus: "g = G·M / r²", ket: "Percepatan gravitasi di permukaan bumi ≈ 9,8 m/s²." } },
  ],
  ekonomi: [
    { mesh: "batang", judul: "Indikator ekonomi", penjelasan: "Grafik seperti ini menampilkan pertumbuhan PDB, inflasi, atau pengangguran. Analisis membandingkan arah tren, magnitudo perubahan, dan keterkaitan antar indikator.", rumus: { rumus: "Pertumbuhan = (PDB_t − PDB_t−1) / PDB_t−1 × 100%", ket: "Persentase pertumbuhan ekonomi periode ke periode." } },
  ],
};

function disposeObject(root) {
  root.traverse((child) => {
    if (!child.isMesh && !child.isLine && !child.isPoints) return;
    child.geometry?.dispose();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((m) => m?.dispose());
  });
}

export default function Concept3D({ preset = "bangun", label = "Konsep 3D", hotspots }) {
  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [modeAr, setModeAr] = useState(false);
  const [pesanAr, setPesanAr] = useState("");
  const [hotspotAktif, setHotspotAktif] = useState(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const lowPower = window.matchMedia("(max-width: 780px)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: !lowPower, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.setAttribute("aria-label", `Visualisasi 3D interaktif: ${label}`);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 1.2, 8);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.5;
    controls.maxDistance = 13;
    controls.target.set(0, 0, 0);
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.7;
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    scene.add(new THREE.HemisphereLight(0xfff8ee, 0x33252d, 0.8));
    const key = new THREE.DirectionalLight(0xfff3e7, 2.8);
    key.position.set(4, 6, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe6ecff, 1.0);
    fill.position.set(-4, 1, 5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffb7a5, 1.4);
    rim.position.set(-3, 3, -5);
    scene.add(rim);

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(2.55, 2.72, 0.3, 56),
      material(0xead7c1, { roughness: 0.8 })
    );
    plinth.position.y = -2.3;
    scene.add(plinth);

    const build = PRESETS[preset] ?? geometryScene;
    const group = build();
    group.position.y = 0.15;

    // Setiap mesh diberi nama bagian-<i> dan dapat diklik untuk penjelasan.
    const daftarMesh = [];
    let nomor = 0;
    group.traverse((child) => {
      if (child.isMesh || child.isLine || child.isPoints) {
        child.name = child.name || `bagian-${nomor}`;
        nomor += 1;
        daftarMesh.push(child);
      }
    });
    scene.add(group);

    const daftarPenjelasan = hotspots ?? PENJELASAN_PRESET[preset] ?? [];
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let yTurun = 0;

    function saatKlik(event) {
      if (daftarPenjelasan.length === 0 || yTurun > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const kena = raycaster.intersectObjects(daftarMesh, false)[0];
      if (!kena) return;
      // Klik pada bagian mana pun membuka penjelasan berikutnya secara bergilir,
      // sehingga setiap bagian tetap bisa dijelaskan tanpa menandai mesh satu-satu.
      const idx = Number(kena.object.name.split("-").pop() ?? 0);
      const terpilih = daftarPenjelasan[idx % daftarPenjelasan.length];
      setHotspotAktif(terpilih);
    }

    function saatTurun(event) {
      yTurun = event.clientY;
    }

    renderer.domElement.addEventListener("pointerdown", saatTurun);
    renderer.domElement.addEventListener("pointerup", saatKlik);

    function resize() {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let frame = 0;
    const clock = new THREE.Clock();
    function animate() {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y += 0.0022;
      group.position.y = 0.15 + Math.sin(t * 0.8) * 0.06;
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", saatTurun);
      renderer.domElement.removeEventListener("pointerup", saatKlik);
      controls.dispose();
      disposeObject(group);
      plinth.geometry.dispose();
      plinth.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      controlsRef.current = null;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [preset, label]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  // Keluar dari mode AR saat preset berganti.
  useEffect(() => {
    setModeAr(false);
    setPesanAr("");
  }, [preset]);

  async function mulaiAr() {
    setPesanAr("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setPesanAr("Perangkat ini tidak mendukung akses kamera. Mode 3D tetap bisa dipakai.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (!videoRef.current) return;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setModeAr(true);
    } catch {
      setPesanAr("Kamera tidak tersedia atau izin ditolak. Mode 3D tetap bisa dipakai.");
    }
  }

  function hentikanAr() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setModeAr(false);
  }

  return (
    <div>
      <div
        className={`relative h-[420px] md:h-[520px] rounded-2xl overflow-hidden ${
          modeAr ? "bg-black" : "bg-gradient-to-b from-white to-gray"
        }`}
      >
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover ${modeAr ? "block" : "hidden"}`}
          playsInline
          muted
          aria-hidden="true"
        />
        <div ref={mountRef} className="absolute inset-0" />
        {modeAr && (
          <span className="absolute left-4 top-4 rounded-full border border-black bg-green px-3 py-1 text-sm font-medium">
            Mode AR · kamera aktif
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button
          type="button"
          className={autoRotate ? "btn-primary" : "btn-secondary"}
          onClick={() => setAutoRotate((v) => !v)}
        >
          Putar otomatis
        </button>
        <button type="button" className="btn-secondary" onClick={() => controlsRef.current?.reset?.()}>
          Atur ulang
        </button>
        <button
          type="button"
          className={modeAr ? "btn-primary" : "btn-secondary"}
          onClick={modeAr ? hentikanAr : mulaiAr}
        >
          {modeAr ? "Keluar dari AR" : "Mode AR (kamera)"}
        </button>
        <span className="text-sm">Seret untuk memutar, scroll untuk zoom, klik objek untuk penjelasan.</span>
      </div>
      {pesanAr && (
        <p role="status" className="mt-3 rounded-2xl border border-black bg-white p-3 text-sm">
          {pesanAr}
        </p>
      )}
      {hotspotAktif && (
        <HotspotPanel hotspot={hotspotAktif} onClose={() => setHotspotAktif(null)} />
      )}
    </div>
  );
}
