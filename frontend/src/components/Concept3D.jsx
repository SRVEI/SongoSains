import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { materialNyata } from "../lib/tekstur.js";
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

// Primitif bertekstur nyata: terima nama tekstur (marmer/organ/logam/...)
// dan buat material PBR dari pustaka tekstur.js.
function sphereNyata(group, radius, position, tekstur, opsi = {}) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), materialNyata(tekstur, opsi));
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function boxNyata(group, size, position, tekstur, opsi = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), materialNyata(tekstur, opsi));
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function cylinderNyata(group, radius, height, position, tekstur, opsi = {}) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 40), materialNyata(tekstur, opsi));
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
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
  // Matahari bertekstur permukaan matahari nyata (bintik & nyala).
  const sun = sphereNyata(group, 0.62, [0, 0, 0], "matahari", { ulang: 1.2, roughness: 0.6, bump: 0.5 });
  sun.userData.tanpaBayangan = true;
  sun.material.emissive = new THREE.Color(0xff9a2e);
  sun.material.emissiveIntensity = 0.35;
  sun.add(new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 16), material(GOLD, { transparent: true, opacity: 0.16 })));
  // Planet bertekstur kerak batuan/air sesuai karakternya.
  const planets = [
    { r: 1.3, size: 0.15, tex: "mars", tilt: 0.1 },
    { r: 1.9, size: 0.22, tex: "bumi", tilt: -0.18 },
    { r: 2.55, size: 0.18, tex: "mars", tilt: 0.25 },
    { r: 3.15, size: 0.28, tex: "batu", tilt: -0.05 },
  ];
  planets.forEach((planet, i) => {
    ring(group, planet.r, 0.012, DARK, [Math.PI / 2 + planet.tilt, 0, 0], { transparent: true, opacity: 0.3 });
    const angle = (i * Math.PI) / 2 + 0.4;
    sphereNyata(
      group,
      planet.size,
      [Math.cos(angle) * planet.r, Math.sin(planet.tilt) * planet.r, Math.sin(angle) * planet.r],
      planet.tex,
      { ulang: 0.6, roughness: 0.7, bump: 0.45 }
    );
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

// Anatomi: organ bertekstur daging nyata + kerangka kaca + meja marmer.
function cellScene() {
  const group = new THREE.Group();
  // Sel besar bertekstur organ (protoplasma)
  sphereNyata(group, 2.05, [0, 0, 0], "organ", { ulang: 1.4, roughness: 0.55, bump: 0.5 });
  const membrane = new THREE.Mesh(
    new THREE.SphereGeometry(2.12, 40, 28),
    new THREE.MeshPhysicalMaterial({
      color: 0xffdede,
      transparent: true,
      opacity: 0.25,
      roughness: 0.1,
      transmission: 0.6,
      thickness: 0.3,
    })
  );
  group.add(membrane);
  // Nukleus
  sphereNyata(group, 0.72, [-0.25, 0.25, 0], "organGelap", { ulang: 0.7, roughness: 0.4 });
  // Mitokondria kapsul memanjang
  const mito = [
    [1.1, 0.9, 0.2, 0.55],
    [-1.0, -1.0, 0.4, -0.7],
    [0.6, -1.2, -0.5, 0.3],
  ];
  mito.forEach(([x, y, z, rot]) => {
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.55, 12, 20), materialNyata("organ", { ulang: 0.5, roughness: 0.45 }));
    mesh.position.set(x, y, z);
    mesh.scale.set(1.8, 0.7, 0.7);
    mesh.rotation.z = rot;
    group.add(mesh);
  });
  sphereNyata(group, 0.42, [1.0, -0.55, 0.9], "otak", { ulang: 0.4, roughness: 0.5 });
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

// Anatomi otak: gulungan belia (gyri) bertekstur nyata ala anatomyatelier.
function otakScene() {
  const group = new THREE.Group();
  // Dua belahan otak bertekstur gyri
  [-0.62, 0.62].forEach((x) => {
    const belahan = sphereNyata(group, 0.95, [x, 0.15, 0], "otak", { ulang: 1.1, roughness: 0.55, bump: 0.85 });
    belahan.scale.set(1, 0.78, 1.25);
    // Celah belia (sulci) sebagai tonjolan gelap
    for (let i = 0; i < 7; i += 1) {
      const gulung = new THREE.Mesh(
        new THREE.TorusGeometry(0.55 - i * 0.04, 0.09, 10, 40, Math.PI),
        materialNyata("organGelap", { ulang: 0.4, roughness: 0.5 })
      );
      gulung.position.set(x, 0.15, -0.4 + i * 0.14);
      gulung.rotation.set(Math.PI / 2, 0, 0);
      gulung.scale.set(1, 1, 1.6);
      group.add(gulung);
    }
  });
  // Batang otak
  cylinderNyata(group, 0.22, 0.9, [0, -0.55, -0.75], "organ", { ulang: 0.4, roughness: 0.5 }).rotation.x = 0.5;
  // Serebelum bertekstur halus
  const serebelum = sphereNyata(group, 0.42, [0, -0.35, -0.95], "organGelap", { ulang: 0.4, roughness: 0.5 });
  serebelum.scale.set(1.4, 0.6, 0.8);
  serebelum.name = "serebelum";
  return group;
}

// Anatomi jantung: bentuk organ + pembuluh besar bertekstur otot.
function jantungScene() {
  const group = new THREE.Group();
  const badan = sphereNyata(group, 1.05, [0, 0, 0], "organ", { ulang: 1.2, roughness: 0.5, bump: 0.7 });
  badan.scale.set(1, 1.25, 0.85);
  badan.rotation.z = 0.35;
  // Aorta melengkung ke atas
  const aorta = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.17, 14, 40, Math.PI * 1.1), materialNyata("organGelap", { ulang: 0.5, roughness: 0.45 }));
  aorta.position.set(0.15, 0.95, 0);
  aorta.rotation.set(Math.PI / 2, 0, 0.4);
  aorta.name = "aorta";
  group.add(aorta);
  // Vena & arteri besar
  cylinderNyata(group, 0.16, 1.1, [-0.75, 0.85, -0.15], "organGelap", { ulang: 0.5, roughness: 0.5 }).rotation.z = 0.25;
  cylinderNyata(group, 0.13, 0.9, [0.8, 0.7, 0.15], "organGelap", { ulang: 0.5, roughness: 0.5 }).rotation.z = -0.4;
  // Pembuluh koroner di permukaan
  const koroner = [
    [-0.1, -0.2, 0], [0.25, -0.5, 0.15], [-0.4, -0.65, 0.1],
  ];
  koroner.forEach(([x, y], i) => {
    cylinderBetween(group, [x, y, 0.85], [x + 0.3, y - 0.35, 0.8], 0.045, 0x6e2222);
  });
  return group;
}

function earthScene() {
  const group = new THREE.Group();
  // Bumi bertekstur benua/laut nyata
  sphereNyata(group, 1.5, [0, 0, 0], "bumi", { ulang: 1, roughness: 0.55, bump: 0.5 });
  ring(group, 2.2, 0.025, GREEN, [Math.PI / 2.15, 0.3, 0], { transparent: true, opacity: 0.7 });
  // Bulan bertekstur batuan
  sphereNyata(group, 0.32, [2.7, 0.6, 0.4], "batu", { ulang: 0.5, roughness: 0.9, bump: 0.6 });
  ring(group, 2.05, 0.012, DARK, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.2 });
  return group;
}

function PAPER_COLOR() {
  return 0xf3f3f3;
}

// Bintang: rasi dengan bintang bersinar dan garis penghubung.
function starScene() {
  const group = new THREE.Group();
  const posisi = [
    [-1.6, 1.0, -0.4], [-0.5, 1.5, 0.2], [0.4, 0.8, -0.3],
    [1.4, 1.3, 0.4], [0.9, 0.1, -0.5], [-0.2, -0.3, 0.3],
  ];
  posisi.forEach(([x, y, z]) => {
    const bintang = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), material(GOLD, { emissive: GOLD, emissiveIntensity: 0.8 }));
    bintang.position.set(x, y, z);
    group.add(bintang);
  });
  for (let i = 0; i < posisi.length - 1; i += 1) {
    cylinderBetween(group, posisi[i], posisi[i + 1], 0.02, SKY);
  }
  for (let i = 0; i < 80; i += 1) {
    const debu = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 8, 8),
      material(0xffffff, { transparent: true, opacity: 0.7 }),
    );
    debu.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4 - 1);
    group.add(debu);
  }
  return group;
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
  // Visual anatomi nyata ala anatomyatelier (organ bertekstur).
  otak: otakScene,
  jantung: jantungScene,
  ginjal: ginjalScene,
  mata: mataScene,
  // Preset tambahan agar tiap bab punya visual yang khas.
  faktor: primeScene,
  fungsi: functionScene,
  jaring: networkScene,
  batangukur: measureScene,
  proyektil: projectileScene,
  kalor: heatScene,
  lensa: lensScene,
  reaksi: reactionScene,
  kode: codeScene,
  galaksi: galaxyScene,
  pasar: marketScene,
  uang: moneyScene,
  lempeng: tectonicScene,
  cuaca: weatherScene,
  laut: oceanScene,
  fosil: fossilScene,
  lereng: terrainScene,
  kota: cityScene,
  satelit: satelliteScene,
};

// Satelit: badan satelit dengan panel surya mengorbit di atas bumi.
function satelliteScene() {
  const group = new THREE.Group();
  const badan = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.5), material(SKY));
  badan.position.set(1.6, 0.9, 0.4);
  group.add(badan);
  [-1, 1].forEach((sisi) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 0.7), material(0x1e3a8a, { metalness: 0.6, roughness: 0.3 }));
    panel.position.set(1.6 + sisi * 1.05, 0.9, 0.4);
    group.add(panel);
    cylinderBetween(group, [1.6, 0.9, 0.4], [1.6 + sisi * 0.35, 0.9, 0.4], 0.04, DARK);
  });
  // Antena parabola ke bumi.
  const antena = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), material(0xffffff, { side: THREE.DoubleSide }));
  antena.position.set(1.6, 0.5, 0.4);
  antena.rotation.x = Math.PI;
  group.add(antena);
  // Orbit di atas bumi.
  ring(group, 3.4, 0.015, DARK, [Math.PI / 2.1, 0.2, 0], { transparent: true, opacity: 0.25 });
  const bumi = new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 32), material(0x2563eb, { roughness: 0.6 }));
  bumi.position.set(0, -0.6, 0);
  group.add(bumi);
  return group;
}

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
    { mesh: "orbit", judul: "Bumi dan satelitnya", penjelasan: "Bumi bertekstur benua dan lautan nyata: 71% permukaannya tertutup air. Rotasi 23 jam 56 menit dan kemiringan poros 23,5° menyebabkan pergantian musim.", rumus: { rumus: "g = G·M / r²", ket: "Percepatan gravitasi di permukaan bumi ≈ 9,8 m/s²." } },
  ],
  proyektil: [
    { mesh: "lintasan", judul: "Lintasan parabola", penjelasan: "Proyektil yang diluncurkan dengan sudut tertentu menempuh lintasan parabola: gerak horizontal konstan (tanpa percepatan) dan gerak vertikal dipercepat gravitasi.", rumus: { rumus: "y = x·tan θ − g·x² / (2·v₀²·cos² θ)", ket: "Persamaan lintasan gerak parabola." } },
    { mesh: "puncak", judul: "Titik puncak", penjelasan: "Di puncak lintasan, kecepatan vertikal sesaat menjadi nol sementara kecepatan horizontal tetap. Waktu mencapai puncak sama dengan setengah waktu tempuh total (lemparan di dataran sama tinggi).", rumus: { rumus: "t_puncak = v₀·sin θ / g", ket: "Waktu menuju titik tertinggi." } },
    { mesh: "vektor", judul: "Vektor kecepatan", penjelasan: "Kecepatan proyektil diuraikan menjadi komponen horizontal (vx = v₀·cos θ, tetap sepanjang gerak) dan vertikal (vy berubah karena gravitasi). Jarak terjauh tercapai pada sudut elevasi 45°.", rumus: { rumus: "x_maks = v₀²·sin 2θ / g", ket: "Jarak horizontal maksimum." } },
  ],
  otak: [
    { mesh: "serebelum", judul: "Serebelum", penjelasan: "Serebelum mengoordinasikan keseimbangan dan ketepatan gerak. Gulungan belia (gyri) memperluas permukaan korteks hingga sekitar 2.500 cm².", rumus: { rumus: "±86 miliar neuron", ket: "Korteks serebrum menyumbang ±16 miliar di antaranya." } },
  ],
  jantung: [
    { mesh: "aorta", judul: "Aorta", penjelasan: "Aorta adalah arteri terbesar, membawa darah beroksigen dari bilik kiri ke seluruh tubuh. Dindingnya elastis untuk meredam denyutan.", rumus: { rumus: "CO = HR × SV", ket: "Debit jantung = denyut per menit × volume sekuncup." } },
  ],
  ginjal: [
    { mesh: "ureter", judul: "Ureter", penjelasan: "Ureter membawa urine dari ginjal ke kandung kemih. Setiap ginjal berisi sekitar satu juta nefron penyaring.", rumus: { rumus: "Laju filtrasi glomerulus ≈ 125 mL/menit", ket: "Seluruh darah tubuh tersaring ±60 kali sehari." } },
  ],
  mata: [
    { mesh: "kornea", judul: "Kornea dan lensa", penjelasan: "Kornea memfokuskan cahaya bersama lensa ke retina. Rabun jauh berarti fokus jatuh di depan retina; rabun dekat di belakangnya.", rumus: { rumus: "1/f = 1/s + 1/s'", ket: "Persamaan lensa tipis." } },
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
    const renderer = new THREE.WebGLRenderer({
      antialias: !lowPower,
      alpha: true,
      // Bayangan lembut membuat objek tampak "berdiri" seperti foto.
      preserveDrawingBuffer: false,
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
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

    // Environment lighting dari ruang studio (PMREM): refleksi realistis
    // pada material PBR seperti objek difoto dalam lightbox.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    pmrem.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    scene.add(new THREE.HemisphereLight(0xfff8ee, 0x33252d, 0.5));
    const key = new THREE.DirectionalLight(0xfff3e7, 2.4);
    key.position.set(4, 7, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -6;
    key.shadow.camera.right = 6;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -6;
    key.shadow.radius = 4;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe6ecff, 0.8);
    fill.position.set(-4, 1, 5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffb7a5, 1.1);
    rim.position.set(-3, 3, -5);
    scene.add(rim);

    // Meja marmer sebagai panggung: bayangan objek jatuh di atasnya,
    // memberi kesan foto sungguhan ala anatomyatelier.
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(2.55, 2.72, 0.3, 56),
      materialNyata("marmer", { ulang: 2, roughness: 0.35, bump: 0.25 })
    );
    plinth.position.y = -2.3;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const lantai = new THREE.Mesh(
      new THREE.CircleGeometry(9, 48),
      materialNyata("batu", { ulang: 4, roughness: 0.9, bump: 0.2 })
    );
    lantai.rotation.x = -Math.PI / 2;
    lantai.position.y = -2.46;
    lantai.receiveShadow = true;
    scene.add(lantai);

    const build = PRESETS[preset] ?? geometryScene;
    const group = build();
    group.position.y = 0.15;

    // Objek utama melempar bayangan ke meja marmer.
    group.traverse((child) => {
      if (child.isMesh && !child.userData.tanpaBayangan) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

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

    const daftarPenjelasan =
      hotspots ??
      PENJELASAN_PRESET[preset] ?? [
        {
          judul: label ?? "Bagian objek",
          penjelasan:
            "Bagian dari visualisasi AR/3D ini. Klik bagian lain untuk penjelasan berbeda bila tersedia.",
        },
      ];
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let yTurun = null;

    function saatKlik(event) {
      if (daftarPenjelasan.length === 0 || yTurun === null) return;
      // Abaikan bila ini hasil seret (jarak tekan-lepas terlalu jauh).
      if (Math.abs(event.clientY - yTurun) > 6) return;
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
      lantai.geometry.dispose();
      lantai.material.dispose();
      env.dispose();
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

// ===== Preset visual unik per bab (menambah PRESETS di atas) =====

// Faktorisasi prima: bilangan besar dipecah menjadi blok faktor prima.
function primeScene() {
  const group = new THREE.Group();
  box(group, [1.4, 1.4, 1.4], [0, 0, 0], SKY);
  const primes = [
    [[-1.9, 0.9, 0.6], GREEN, 0.55],
    [[-1.9, -0.7, -0.5], CORAL, 0.4],
    [[1.9, 0.8, -0.4], GOLD, 0.5],
    [[1.9, -0.9, 0.5], LILAC, 0.35],
    [[0, 1.7, -1.2], SKY, 0.45],
  ];
  primes.forEach(([pos, color, r]) => {
    cylinderBetween(group, [0, 0, 0], pos, 0.05, DARK);
    sphere(group, r, pos, color);
  });
  ring(group, 2.6, 0.02, DARK, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.15 });
  return group;
}

// Fungsi kuadrat: parabola 3D dengan titik puncak dan akar.
function functionScene() {
  const group = new THREE.Group();
  const points = [];
  for (let i = 0; i <= 100; i += 1) {
    const x = -3 + (i / 100) * 6;
    points.push(new THREE.Vector3(x, 0.55 * x * x - 1.6, 0));
  }
  const parabola = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: GREEN, linewidth: 3 })
  );
  group.add(parabola);
  box(group, [6.4, 0.05, 0.05], [0, -1.6, 0], DARK); // sumbu x
  box(group, [0.05, 3.4, 0.05], [0, 0.15, 0], DARK); // sumbu y
  sphere(group, 0.2, [0, -1.6, 0], CORAL); // puncak/akar ganda
  [-1.8, 1.8].forEach((x) => sphere(group, 0.16, [x, -0.02, 0], GOLD));
  return group;
}

// Jaring-jaring makanan: simpul spesies dengan aliran energi.
function networkScene() {
  const group = new THREE.Group();
  const nodes = [
    [[0, 1.6, 0], GREEN, 0.45],
    [[-1.6, 0.4, 0.4], SKY, 0.3],
    [[1.6, 0.5, -0.3], CORAL, 0.3],
    [[-0.9, -1.2, -0.4], GOLD, 0.24],
    [[1.0, -1.3, 0.5], LILAC, 0.24],
    [[0, -0.2, 1.4], SKY, 0.26],
  ];
  nodes.forEach(([pos, color, r]) => sphere(group, r, pos, color));
  [[0, 1], [0, 2], [1, 3], [2, 4], [0, 5], [1, 5], [2, 5], [3, 4]].forEach(([a, b]) => {
    cylinderBetween(group, nodes[a][0], nodes[b][0], 0.04, DARK);
  });
  return group;
}

// Alat ukur: jangka sorong dan blok yang diukur.
function measureScene() {
  const group = new THREE.Group();
  box(group, [4.4, 0.22, 0.3], [0, 0, 0], DARK); // mistar
  for (let i = -2; i <= 2; i += 0.5) {
    box(group, [0.04, 0.14, 0.34], [i * 1.6, 0.2, 0], 0xf3f3f3);
  }
  box(group, [1.2, 1.2, 1.2], [-0.6, 0.85, 0], CORAL); // benda diukur
  cylinderBetween(group, [-2.2, 0.2, 0], [-1.2, 0.9, 0], 0.05, GREEN);
  sphere(group, 0.2, [-1.2, 0.95, 0], GREEN);
  ring(group, 2.4, 0.02, SKY, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.25 });
  return group;
}

// Proyektil: lintasan parabola dengan vektor kecepatan.
function projectileScene() {
  const group = new THREE.Group();
  const points = [];
  for (let i = 0; i <= 80; i += 1) {
    const t = i / 80;
    points.push(new THREE.Vector3(-2.6 + t * 5.2, 3.2 * t - 2.6 * t * t, 0));
  }
  group.add(
    new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: CORAL, linewidth: 3 })
    )
  );
  sphere(group, 0.22, [0, 1.6, 0], DARK); // titik puncak
  cylinderBetween(group, [0, 1.6, 0], [0.9, 2.1, 0], 0.05, GREEN); // vektor vx
  cylinderBetween(group, [0, 1.6, 0], [0, 2.5, 0], 0.05, SKY); // vektor vy
  box(group, [5.6, 0.08], [0, -0.05, 0], DARK); // tanah
  return group;
}

// Kalor: partikel bergetar lebih cepat saat dipanaskan.
function heatScene() {
  const group = new THREE.Group();
  const beaker = new THREE.Mesh(
    new THREE.CylinderGeometry(1.7, 1.4, 2.6, 32, 1, true),
    material(SKY, { transparent: true, opacity: 0.3, side: THREE.DoubleSide })
  );
  beaker.position.y = -0.4;
  group.add(beaker);
  const api = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.9, 20), material(GOLD, { emissive: GOLD, emissiveIntensity: 0.9 }));
  api.position.y = -2.0;
  group.add(api);
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    const r = 0.4 + Math.random() * 0.9;
    sphere(group, 0.09 + Math.random() * 0.05, [Math.cos(a) * r, -0.6 + Math.random() * 1.6, Math.sin(a) * r], CORAL);
  }
  return group;
}

// Lensa: berkas cahaya dibiaskan fokus ke satu titik.
function lensScene() {
  const group = new THREE.Group();
  const lensa = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 28, 20),
    material(LILAC, { transparent: true, opacity: 0.45 })
  );
  lensa.scale.set(0.35, 1.6, 1);
  group.add(lensa);
  [-0.8, 0, 0.8].forEach((y, i) => {
    const garis = [
      new THREE.Vector3(-3.4, y * 0.6, 0),
      new THREE.Vector3(0, y, 0),
      new THREE.Vector3(2.8, 0, 0),
    ];
    group.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(garis),
        new THREE.LineBasicMaterial({ color: [SKY, GOLD, CORAL][i], linewidth: 2 })
      )
    );
  });
  sphere(group, 0.18, [2.8, 0, 0], GOLD, { emissive: GOLD, emissiveIntensity: 0.7 }); // titik fokus
  return group;
}

// Reaksi kimia: dua molekul bertumbukan menghasilkan produk + energi.
function reactionScene() {
  const group = new THREE.Group();
  // Pereaksi kiri
  sphere(group, 0.5, [-1.7, 0.4, 0], SKY);
  sphere(group, 0.32, [-1.0, 0.9, 0.3], GREEN);
  cylinderBetween(group, [-1.7, 0.4, 0], [-1.0, 0.9, 0.3], 0.06, DARK);
  // Pereaksi kanan
  sphere(group, 0.5, [1.7, -0.3, 0], CORAL);
  sphere(group, 0.32, [1.05, -0.85, -0.2], GOLD);
  cylinderBetween(group, [1.7, -0.3, 0], [1.05, -0.85, -0.2], 0.06, DARK);
  // Tanda tumbukan/aktivasi
  ring(group, 0.75, 0.03, DARK, [0, 0, 0], { transparent: true, opacity: 0.6 });
  // Produk di tengah atas
  sphere(group, 0.55, [0.1, 1.7, 0.2], LILAC);
  cylinderBetween(group, [-0.3, 0.9, 0], [0.1, 1.7, 0.2], 0.05, DARK);
  cylinderBetween(group, [0.55, 0.85, 0], [0.1, 1.7, 0.2], 0.05, DARK);
  return group;
}

// Algoritma/kode: balok instruksi tersusun dengan cabang percabangan.
function codeScene() {
  const group = new THREE.Group();
  const blok = [
    [-0.9, 1.5, 0],
    [-0.9, 0.5, 0],
    [-0.9, -0.5, 0],
  ];
  blok.forEach((pos, i) => box(group, [1.6, 0.62, 0.4], pos, [GREEN, SKY, CORAL][i]));
  // Percabangan
  box(group, [1.2, 0.62, 0.4], [0.9, 0.5, 0], GOLD);
  box(group, [1.2, 0.62, 0.4], [1.9, -0.4, 0], LILAC);
  box(group, [1.2, 0.62, 0.4], [1.9, 0.5, -0.9], DARK);
  cylinderBetween(group, [0.15, 0.5, 0], [0.3, 0.5, 0], 0.05, DARK);
  cylinderBetween(group, [1.5, 0.5, 0], [1.9, 0.5, -0.45], 0.05, DARK);
  cylinderBetween(group, [1.5, 0.5, 0], [1.9, -0.4, 0], 0.05, DARK);
  return group;
}

// Galaksi: cakram spiral dengan pusat terang.
function galaxyScene() {
  const group = new THREE.Group();
  const pusat = sphere(group, 0.6, [0, 0, 0], GOLD, { emissive: GOLD, emissiveIntensity: 1.0 });
  pusat.add(new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 16), material(GOLD, { transparent: true, opacity: 0.18 })));
  for (let lengan = 0; lengan < 3; lengan += 1) {
    const points = [];
    for (let i = 0; i <= 60; i += 1) {
      const t = i / 60;
      const a = lengan * (Math.PI * 2 / 3) + t * Math.PI * 1.6;
      const r = 0.7 + t * 2.9;
      points.push(new THREE.Vector3(Math.cos(a) * r, (Math.random() - 0.5) * 0.18, Math.sin(a) * r));
    }
    group.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: [SKY, CORAL, LILAC][lengan], transparent: true, opacity: 0.7 })
      )
    );
    for (let i = 0; i < 22; i += 1) {
      const t = Math.random();
      const a = lengan * (Math.PI * 2 / 3) + t * Math.PI * 1.6;
      const r = 0.7 + t * 2.9;
      sphere(group, 0.05 + Math.random() * 0.05, [Math.cos(a) * r, (Math.random() - 0.5) * 0.3, Math.sin(a) * r], 0xffffff);
    }
  }
  return group;
}

// Pasar: kurva permintaan & penawaran bersilangan di harga keseimbangan.
function marketScene() {
  const group = new THREE.Group();
  const kurva = (offset) => {
    const points = [];
    for (let i = 0; i <= 50; i += 1) {
      const x = -2.4 + (i / 50) * 4.8;
      points.push(new THREE.Vector3(x, offset + x * 0.55, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  };
  group.add(new THREE.Line(kurva(-0.9), new THREE.LineBasicMaterial({ color: SKY, linewidth: 3 }))); // penawaran
  const permintaan = [];
  for (let i = 0; i <= 50; i += 1) {
    const x = -2.4 + (i / 50) * 4.8;
    permintaan.push(new THREE.Vector3(x, 0.9 - x * 0.55, 0));
  }
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(permintaan), new THREE.LineBasicMaterial({ color: CORAL, linewidth: 3 })));
  box(group, [5.4, 0.05], [0, 0, 0], DARK);
  sphere(group, 0.2, [0, 0, 0], GOLD, { emissive: GOLD, emissiveIntensity: 0.6 }); // keseimbangan
  return group;
}

// Uang & nilai waktu: koin tumbuh dengan bunga majemuk.
function moneyScene() {
  const group = new THREE.Group();
  [0.55, 0.85, 1.2, 1.65].forEach((r, i) => {
    const koin = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.12, 40), material([GOLD, CORAL, SKY, GREEN][i]));
    koin.position.set(0, -1.4 + i * 0.75, 0);
    koin.rotation.x = Math.PI / 2;
    koin.rotation.z = i * 0.25;
    group.add(koin);
  });
  const panah = pointsToLine([[0, -1.2, 0], [0, 1.9, 0]]);
  group.add(new THREE.Line(panah, new THREE.LineBasicMaterial({ color: DARK, linewidth: 3 })));
  return group;
}

function pointsToLine(list) {
  return new THREE.BufferGeometry().setFromPoints(list.map((p) => new THREE.Vector3(...p)));
}

// Lempeng tektonik: dua lempeng bergerak dengan batas gempa.
function tectonicScene() {
  const group = new THREE.Group();
  const kiri = box(group, [2.6, 0.5, 2.2], [-1.4, -0.6, 0], GREEN, { flatShading: true });
  kiri.rotation.z = -0.12;
  const kanan = box(group, [2.6, 0.5, 2.2], [1.5, -0.75, 0.2], SKY, { flatShading: true });
  kanan.rotation.z = 0.1;
  // Gunung di batas lempeng
  const gunung = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.0, 6), material(CORAL, { flatShading: true }));
  gunung.position.set(0.05, 0.4, 0);
  group.add(gunung);
  // Gelombang gempa
  ring(group, 1.4, 0.035, GOLD, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.7 });
  ring(group, 2.1, 0.025, GOLD, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.4 });
  return group;
}

// Cuaca: awan, tetes hujan, dan sikap uap air naik.
function weatherScene() {
  const group = new THREE.Group();
  [[-0.9, 1.1, 0], [0.2, 1.35, 0.2], [1.1, 1.0, -0.2]].forEach(([x, y, z], i) => {
    sphere(group, 0.55 - i * 0.06, [x, y, z], 0xffffff, { transparent: true, opacity: 0.92 });
  });
  // Matahari kecil di belakang
  sphere(group, 0.45, [2.3, 1.9, -1.5], GOLD, { emissive: GOLD, emissiveIntensity: 0.8 });
  // Tetes hujan
  for (let i = 0; i < 9; i += 1) {
    const x = -1.4 + (i / 8) * 2.8;
    cylinderBetween(group, [x, 0.3, 0], [x - 0.1, -0.9, 0], 0.035, SKY);
  }
  // Uap air naik
  for (let i = 0; i < 5; i += 1) {
    sphere(group, 0.09, [-1.8 + i * 0.9, -1.7 + Math.random() * 0.4, 0.3], 0xf3f3f3, { transparent: true, opacity: 0.7 });
  }
  box(group, [4.6, 0.08, 1.6], [0, -2.05, 0], GREEN); // permukaan tanah/laut
  return group;
}

// Arus laut: permukaan bergelombang dan arus bawah.
function oceanScene() {
  const group = new THREE.Group();
  const permukaan = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 3.2, 24, 12),
    material(SKY, { transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  );
  permukaan.rotation.x = -Math.PI / 2.4;
  permukaan.position.y = 0.9;
  group.add(permukaan);
  // Arus bawah (panah melengkung)
  const arus = [];
  for (let i = 0; i <= 40; i += 1) {
    const t = i / 40;
    arus.push(new THREE.Vector3(-2.2 + t * 4.4, 0.5 - Math.sin(t * Math.PI) * 1.1, 0.4));
  }
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arus), new THREE.LineBasicMaterial({ color: DARK, linewidth: 2.5 })));
  // Ikan sederhana
  [[-1.4, -0.6, 0.8], [1.5, -0.2, -0.6]].forEach(([x, y, z]) => {
    const ikan = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 12), material(CORAL));
    ikan.position.set(x, y, z);
    ikan.rotation.z = Math.PI / 2;
    group.add(ikan);
  });
  return group;
}

// Fosil: kerangka dalam lapisan batuan.
function fossilScene() {
  const group = new THREE.Group();
  box(group, [4.6, 0.5, 2.4], [0, -1.2, 0], GREEN, { flatShading: true }); // lapisan bawah
  box(group, [4.6, 0.5, 2.4], [0, -0.6, 0], CORAL, { flatShading: true }); // lapisan fosil
  box(group, [4.6, 0.5, 2.4], [0, 0.0, 0], SKY, { flatShading: true }); // lapisan atas
  // Ammonite (spiral)
  const spiral = [];
  for (let i = 0; i <= 70; i += 1) {
    const t = i / 70;
    const a = t * Math.PI * 3.4;
    const r = 0.12 + t * 0.55;
    spiral.push(new THREE.Vector3(Math.cos(a) * r - 0.6, -0.6 + Math.sin(a) * r * 0.7, 0.3));
  }
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(spiral), new THREE.LineBasicMaterial({ color: DARK, linewidth: 3 })));
  // Tulang sederhana di lapisan lain
  cylinderBetween(group, [1.0, 0.0, 0.4], [1.9, 0.0, 0.2], 0.07, 0xf3f3f3);
  sphere(group, 0.14, [1.0, 0.0, 0.4], 0xf3f3f3);
  sphere(group, 0.14, [1.9, 0.0, 0.2], 0xf3f3f3);
  return group;
}

// Lereng/terrain: model ketinggian dengan kontur.
function terrainScene() {
  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(5, 3.6, 30, 22);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.sin(x * 1.2) * 0.35 + Math.cos(y * 1.5) * 0.3 + Math.sin((x + y) * 0.8) * 0.2);
  }
  geo.computeVertexNormals();
  const bukit = new THREE.Mesh(geo, material(GREEN, { flatShading: true, side: THREE.DoubleSide }));
  bukit.rotation.x = -Math.PI / 2.6;
  bukit.position.y = -0.5;
  group.add(bukit);
  // Garis kontur di udara
  [0.25, 0.55].forEach((h, i) => {
    const kontur = [];
    for (let k = 0; k <= 50; k += 1) {
      const t = k / 50;
      kontur.push(new THREE.Vector3(-2.4 + t * 4.8, h + Math.sin(t * Math.PI * 3 + i) * 0.12, -0.9 + i * 1.2));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(kontur), new THREE.LineBasicMaterial({ color: CORAL, transparent: true, opacity: 0.85 })));
  });
  return group;
}

// Kota: grid blok perkotaan dengan zona berbeda.
function cityScene() {
  const group = new THREE.Group();
  box(group, [5.2, 0.1, 3.6], [0, -1.3, 0], GREEN, { transparent: true, opacity: 0.6 });
  const zona = [
    [[-1.8, -1.1], SKY, 0.9],
    [[-0.6, -1.0], SKY, 1.4],
    [[0.7, -1.2], CORAL, 0.7],
    [[1.9, -0.9], CORAL, 1.1],
    [[-1.2, 0.4], GOLD, 0.5],
    [[0.2, 0.3], GOLD, 0.8],
    [[1.6, 0.6], LILAC, 1.6],
    [[-0.2, 1.2], LILAC, 0.6],
  ];
  zona.forEach(([pos, color, tinggi]) => {
    box(group, [0.72, tinggi, 0.72], [pos[0], -1.25 + tinggi / 2, pos[1]], color);
  });
  // Jalan
  box(group, [5.2, 0.04, 0.18], [0, -1.22, 0], DARK);
  box(group, [0.18, 0.04, 3.6], [0, -1.22, 0], DARK);
  return group;
}

// Satelit: badan + panel surya mengorbit bumi kecil.
// Anatomi ginjal: bentuk kacang bertekstur organ + ureter.
function ginjalScene() {
  const group = new THREE.Group();
  [-0.75, 0.75].forEach((x) => {
    const ginjal = sphereNyata(group, 0.72, [x, 0.1, 0], "organGelap", { ulang: 0.8, roughness: 0.45, bump: 0.6 });
    ginjal.scale.set(0.75, 1.25, 0.62);
    ginjal.rotation.z = x > 0 ? -0.12 : 0.12;
  });
  // Meja bedah kayu gelap sebagai panggung
  const meja = boxNyata(group, [4.4, 0.22, 2.8], [0, -1.55, 0], "kayuGelap", { ulang: 2, roughness: 0.6 });
  meja.userData.tanpaBayangan = false;
  // Ureter menuju kandung kemih
  cylinderNyata(group, 0.1, 1.5, [0, -0.85, 0], "organ", { ulang: 0.5, roughness: 0.5 });
  sphereNyata(group, 0.32, [0, -1.6, 0], "organ", { ulang: 0.4, roughness: 0.45 });
  return group;
}

// Anatomi mata: bola mata bertekstur + iris + optik nerve.
function mataScene() {
  const group = new THREE.Group();
  // Sklera putih bertekstur kertas/serat
  const bola = sphereNyata(group, 1.0, [0, 0, 0], "bulatPutih", { ulang: 1.6, roughness: 0.35, bump: 0.15 });
  bola.scale.set(1, 1, 1.15);
  // Iris biru bertekstur air
  const iris = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 40),
    materialNyata("air", { ulang: 0.5, roughness: 0.25 })
  );
  iris.position.set(0, 0, 1.01);
  group.add(iris);
  const pupil = new THREE.Mesh(
    new THREE.CircleGeometry(0.17, 32),
    new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2 })
  );
  pupil.position.set(0, 0, 1.02);
  group.add(pupil);
  // Kornea transparan di depan iris
  const kornea = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2.6),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.05, transmission: 0.85 })
  );
  kornea.position.z = 0.92;
  kornea.rotation.x = Math.PI;
  group.add(kornea);
  // Saraf optik di belakang
  cylinderNyata(group, 0.18, 1.0, [0, -0.15, -1.3], "organGelap", { ulang: 0.5, roughness: 0.5 }).rotation.x = 0.25;
  // Otot mata
  [[0.6, 0.55], [-0.6, 0.55]].forEach(([x, y]) => {
    cylinderBetween(group, [x * 1.2, y * 0.8, -0.3], [x * 0.5, y * 0.35, 0.75], 0.09, 0xa63d3d);
  });
  return group;
}
