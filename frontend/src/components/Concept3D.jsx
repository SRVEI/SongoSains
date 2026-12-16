import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { materialBerwarna, materialNyata } from "../lib/tekstur.js";
import { mulaiPenempatanWebXR } from "../lib/webxr-ar.js";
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
  return materialBerwarna(color, extra);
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
  const nukleon = [
    [-0.16, 0.08, 0.08, 0xd9534f],
    [0.12, 0.17, -0.02, 0x777b83],
    [0.08, -0.13, 0.13, 0xd9534f],
    [-0.08, -0.16, -0.12, 0x777b83],
    [0.18, 0, 0.1, 0xd9534f],
    [-0.18, 0, 0.14, 0x777b83],
  ];
  nukleon.forEach(([x, y, z, warna], i) => {
    const partikel = sphere(group, 0.21, [x, y, z], warna, { roughness: 0.38, metalness: 0.08 });
    partikel.name = i % 2 === 0 ? "proton" : "neutron";
  });
  const orbits = [
    [Math.PI / 2, 0, 0],
    [Math.PI / 2, 0, Math.PI / 3],
    [Math.PI / 3, Math.PI / 4, 0],
  ];
  orbits.forEach((rotation, i) => {
    ring(group, 1.7, 0.012, [GREEN, SKY, CORAL][i], rotation, { transparent: true, opacity: 0.35 });
    const angle = (i * Math.PI * 2) / 3;
    const elektron = sphere(group, 0.095, [Math.cos(angle) * 1.7, Math.sin(angle) * 1.7, 0], 0x72c8ff, { roughness: 0.22, metalness: 0.35 });
    elektron.name = "elektron";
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
  const karbon = sphere(group, 0.32, [0, 0, 0], 0x32363c, { roughness: 0.32 });
  karbon.name = "karbon";
  const nodes = [
    [0.85, 0.85, 0.85],
    [-0.85, -0.85, 0.85],
    [-0.85, 0.85, -0.85],
    [0.85, -0.85, -0.85],
  ];
  nodes.forEach(([x, y, z], i) => {
    const ikatan = cylinderBetween(group, [0, 0, 0], [x, y, z], 0.045, 0xbfc4cb);
    ikatan.name = "ikatan";
    const hidrogen = sphere(group, 0.2, [x, y, z], 0xf3f4f6, { roughness: 0.28 });
    hidrogen.name = `hidrogen-${i + 1}`;
  });
  return group;
}

function dnaScene() {
  const group = new THREE.Group();
  const untaiA = [];
  const untaiB = [];
  const langkah = 36;
  for (let i = 0; i <= langkah; i += 1) {
    const t = i / langkah;
    const sudut = t * Math.PI * 4;
    const y = -1.8 + t * 3.6;
    untaiA.push(new THREE.Vector3(Math.cos(sudut) * 0.72, y, Math.sin(sudut) * 0.72));
    untaiB.push(new THREE.Vector3(Math.cos(sudut + Math.PI) * 0.72, y, Math.sin(sudut + Math.PI) * 0.72));
  }
  [untaiA, untaiB].forEach((untai, i) => {
    const backbone = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(untai), 144, 0.075, 12, false),
      material(i === 0 ? 0x3977c5 : 0xd9534f, { roughness: 0.46 })
    );
    backbone.name = "dna";
    group.add(backbone);
  });
  for (let i = 2; i < langkah; i += 3) {
    const a = untaiA[i];
    const b = untaiB[i];
    const pasangan = cylinderBetween(group, a.toArray(), b.toArray(), 0.035, i % 2 ? 0x7db65a : 0xe7bd57);
    pasangan.name = "pasangan-basa";
    [a, b].forEach((posisi, j) => {
      const basa = sphere(group, 0.085, posisi.toArray(), i % 2 ? [0x3977c5, 0xd9534f][j] : [0xe7bd57, 0x7db65a][j], { roughness: 0.4 });
      basa.name = "dna";
    });
  }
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
  boxNyata(group, [5.4, 0.16, 1.1], [0, -1.4, 0], "kayu", { ulang: 1.2 });
  [-2.4, 2.4].forEach((x) => {
    const penjepit = cylinderNyata(group, 0.16, 0.48, [x, -1.05, 0], "logam", { roughness: 0.3, metalness: 0.65 });
    penjepit.name = "ujung-tali";
  });
  const points = [];
  for (let i = 0; i <= 120; i += 1) {
    const x = -2.4 + (i / 120) * 4.8;
    const y = Math.sin((i / 120) * Math.PI * 4) * 0.72;
    points.push(new THREE.Vector3(x, y, 0));
  }
  const tali = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 120, 0.035, 10, false),
    material(0xd8c6a5, { roughness: 0.92 })
  );
  tali.name = "gelombang";
  group.add(tali);
  const penyangga = cylinderBetween(group, [0, -1.28, 0], [0, -0.78, 0], 0.09, 0x777e87);
  penyangga.name = "medium";
  return group;
}

function circuitScene() {
  const group = new THREE.Group();
  const papan = box(group, [4.6, 0.14, 2.8], [0, -0.35, 0], 0x176642, { roughness: 0.58 });
  papan.name = "papan-rangkaian";
  const lintasan = [
    [[-1.6, -0.26, -0.65], [-1.15, -0.26, -0.65], [-0.7, -0.26, -0.65]],
    [[0.55, -0.26, -0.65], [1.55, -0.26, -0.65], [1.55, -0.26, 0.65]],
    [[1.55, -0.26, 0.65], [0.5, -0.26, 0.65], [-0.65, -0.26, 0.65]],
    [[-0.65, -0.26, 0.65], [-1.55, -0.26, 0.65], [-1.55, -0.26, -0.65]],
  ];
  lintasan.forEach((titik) => {
    const jalur = new THREE.CatmullRomCurve3(titik.map((p) => new THREE.Vector3(...p)));
    const tembaga = new THREE.Mesh(
      new THREE.TubeGeometry(jalur, 20, 0.035, 8, false),
      material(0xc87839, { metalness: 0.72, roughness: 0.32 })
    );
    group.add(tembaga);
  });
  const baterai = cylinderNyata(group, 0.22, 0.9, [-1.2, 0.22, -0.65], "logam", { roughness: 0.28, metalness: 0.55 });
  baterai.rotation.z = Math.PI / 2;
  baterai.name = "sumber-tegangan";
  const resistor = cylinderNyata(group, 0.14, 0.72, [-0.05, 0.22, -0.65], "kayu", { roughness: 0.65 });
  resistor.rotation.z = Math.PI / 2;
  resistor.name = "hambatan";
  [-0.28, -0.1, 0.1, 0.28].forEach((x, i) => {
    const gelang = ring(group, 0.145, 0.018, [GOLD, CORAL, DARK, GOLD][i], [0, Math.PI / 2, 0]);
    gelang.position.set(-0.05 + x, 0.22, -0.65);
  });
  const kakiLampu = cylinderBetween(group, [0.45, -0.18, -0.65], [0.45, 0.08, -0.65], 0.045, 0xbfc4cb);
  kakiLampu.name = "lampu";
  const lampu = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 32, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0xffdf83,
      emissive: 0xffa51e,
      emissiveIntensity: 1.2,
      roughness: 0.18,
      transmission: 0.18,
      transparent: true,
      opacity: 0.9,
    })
  );
  lampu.position.set(0.45, 0.36, -0.65);
  lampu.name = "lampu";
  group.add(lampu);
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
  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), materialNyata("batu", { ulang: 0.7, roughness: 0.84, bump: 0.35 }));
  ico.position.set(-0.6, 0.35, 0);
  ico.name = "bangun-ruang";
  group.add(ico);
  const cube = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), materialNyata("marmer", { ulang: 0.8, roughness: 0.5, bump: 0.12 }));
  cube.position.set(1.15, -0.45, 0.4);
  cube.rotation.set(0.3, 0.6, 0.1);
  cube.name = "kubus";
  group.add(cube);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.3, 48), materialNyata("kayu", { ulang: 0.6, roughness: 0.68, bump: 0.18 }));
  cone.position.set(0.4, -1.0, -1.3);
  cone.name = "kerucut";
  group.add(cone);
  ring(group, 2.4, 0.02, DARK, [Math.PI / 2.2, 0, 0], { transparent: true, opacity: 0.2 });
  return group;
}

function daunNyata(group, posisi, rotasi, skala = 1, kemiringan = 0) {
  const cabang = new THREE.Group();
  cabang.position.set(...posisi);
  cabang.rotation.set(kemiringan, kemiringan * 0.35, rotasi);
  cabang.scale.setScalar(skala);

  const bentuk = new THREE.Shape();
  bentuk.moveTo(0, 0);
  bentuk.bezierCurveTo(0.24, 0.22, 0.63, 0.18, 0.86, 0);
  bentuk.bezierCurveTo(0.63, -0.18, 0.24, -0.22, 0, 0);
  const mesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bentuk, {
      depth: 0.045,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.012,
      bevelThickness: 0.012,
    }),
    materialNyata("daun", { ulang: 0.45, roughness: 0.72, bump: 0.08, lain: { side: THREE.DoubleSide } })
  );
  mesh.name = "daun";
  cabang.add(mesh);
  const tulangDaun = cylinderBetween(cabang, [0.04, 0, 0.05], [0.8, 0, 0.05], 0.012, 0x9db66a);
  tulangDaun.name = "tulang-daun";
  group.add(cabang);
  return cabang;
}

function plantScene() {
  const group = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.53, 0.38, 0.72, 48, 1, true),
    material(0xa55235, { roughness: 0.86 })
  );
  pot.position.y = -1.08;
  pot.name = "pot";
  group.add(pot);
  const tanah = new THREE.Mesh(
    new THREE.CircleGeometry(0.49, 40),
    materialNyata("batuGelap", { ulang: 0.5, roughness: 0.94, bump: 0.4 })
  );
  tanah.rotation.x = -Math.PI / 2;
  tanah.position.y = -0.71;
  group.add(tanah);

  cylinderBetween(group, [0, -0.72, 0], [0, 1.65, 0], 0.075, 0x725037).name = "batang";
  [-0.15, 0.35, 0.8, 1.2].forEach((y, i) => {
    const sisi = i % 2 === 0 ? 1 : -1;
    cylinderBetween(group, [0, y, 0], [sisi * 0.56, y + 0.3, 0], 0.035, 0x725037);
    daunNyata(group, [0, y + 0.16, 0], sisi > 0 ? 0.42 : Math.PI - 0.42, 0.78);
    daunNyata(group, [sisi * 0.52, y + 0.26, 0], sisi > 0 ? 0.08 : Math.PI - 0.08, 0.72);
  });
  [-0.32, 0, 0.32].forEach((x) => {
    cylinderBetween(group, [0, -0.68, 0], [x, -1.42, 0.08], 0.025, 0x8c6547);
  });
  return group;
}

function ecosystemScene() {
  const group = new THREE.Group();
  const tanah = boxNyata(group, [5.2, 0.18, 3.2], [0, -1.45, 0], "rumput", { ulang: 1.4, roughness: 0.96, bump: 0.14 });
  tanah.name = "ekosistem";

  const batang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.24, 2.0, 32),
    materialNyata("kayu", { ulang: 0.55, roughness: 0.9, bump: 0.3 })
  );
  batang.position.set(-1.25, -0.42, -0.35);
  batang.name = "pohon";
  group.add(batang);
  [
    [[-1.25, 0.05, -0.35], [-1.9, 0.78, -0.4]],
    [[-1.25, 0.15, -0.35], [-0.55, 0.86, -0.3]],
    [[-1.25, 0.35, -0.35], [-1.15, 1.12, 0.25]],
  ].forEach(([a, b]) => cylinderBetween(group, a, b, 0.07, 0x725037));

  [
    [-1.75, 0.55, -0.35, 0.5],
    [-1.15, 0.62, -0.7, 0.48],
    [-0.78, 0.62, -0.2, 0.46],
    [-1.62, 1.02, -0.1, 0.48],
    [-1.12, 1.08, -0.48, 0.53],
    [-1.45, 0.83, 0.08, 0.42],
  ].forEach(([x, y, z, radius], i) => {
    const daun = sphereNyata(group, radius, [x, y, z], "daun", { ulang: 0.55, roughness: 0.86, bump: 0.06 });
    daun.scale.set(1.1, 0.86, 0.95);
    daun.rotation.z = (i % 3 - 1) * 0.18;
    daun.name = "pohon";
  });
  [
    [-1.55, 0.72, 0.22],
    [-1.1, 0.92, 0.12],
    [-0.92, 0.76, -0.4],
  ].forEach(([x, y, z], i) => {
    daunNyata(group, [x, y, z], i % 2 ? 0.15 : -0.2, 0.65, 0.25);
  });

  const badan = sphere(group, 0.4, [0.55, -0.65, 0.2], 0xa9815c, { roughness: 0.9 });
  badan.scale.set(1.35, 0.8, 0.72);
  badan.name = "herbivora";
  sphere(group, 0.25, [1.0, -0.45, 0.18], 0xa9815c, { roughness: 0.88 }).name = "herbivora";
  sphere(group, 0.13, [0.06, -0.6, 0.23], 0xf0e8d8, { roughness: 0.9 }).name = "herbivora";
  sphere(group, 0.045, [1.19, -0.4, 0.4], 0x231e1a, { roughness: 0.26 }).name = "herbivora";
  sphere(group, 0.045, [1.25, -0.49, 0.42], 0x8e4b45, { roughness: 0.3 }).name = "herbivora";
  [-0.2, 0.25].forEach((x) => {
    const telinga = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.34, 8, 12), material(0xa9815c, { roughness: 0.9 }));
    telinga.position.set(1.0 + x, -0.12, 0.16);
    telinga.rotation.z = x > 0 ? 0.15 : -0.15;
    telinga.name = "herbivora";
    group.add(telinga);
  });
  [-0.15, 0.38].forEach((x) => {
    [-0.12, 0.4].forEach((z) => {
      const kaki = cylinderNyata(group, 0.055, 0.28, [0.55 + x, -0.94, z], "kayu", { roughness: 0.9 });
      kaki.name = "herbivora";
    });
  });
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
  const bentuk = new THREE.Shape();
  bentuk.moveTo(0, -0.95);
  bentuk.bezierCurveTo(-0.22, -0.58, -1.22, 0.2, -1.08, 0.82);
  bentuk.bezierCurveTo(-0.96, 1.36, -0.24, 1.35, 0, 0.72);
  bentuk.bezierCurveTo(0.24, 1.35, 0.96, 1.36, 1.08, 0.82);
  bentuk.bezierCurveTo(1.22, 0.2, 0.22, -0.58, 0, -0.95);
  const badan = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bentuk, {
      depth: 0.72,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 2,
      bevelSize: 0.12,
      bevelThickness: 0.12,
    }),
    materialNyata("organ", { ulang: 1, roughness: 0.5, bump: 0.4 })
  );
  badan.geometry.center();
  badan.rotation.z = 0.22;
  badan.name = "jantung";
  group.add(badan);
  // Aorta melengkung ke atas
  const aorta = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.17, 14, 40, Math.PI * 1.1), materialNyata("organGelap", { ulang: 0.5, roughness: 0.45 }));
  aorta.position.set(0.15, 1.05, 0.06);
  aorta.rotation.set(Math.PI / 2, 0, 0.4);
  aorta.name = "aorta";
  group.add(aorta);
  // Vena & arteri besar
  cylinderNyata(group, 0.16, 1.1, [-0.75, 0.9, -0.15], "organGelap", { ulang: 0.5, roughness: 0.5 }).rotation.z = 0.25;
  cylinderNyata(group, 0.13, 0.9, [0.8, 0.8, 0.15], "organGelap", { ulang: 0.5, roughness: 0.5 }).rotation.z = -0.4;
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
  dna: dnaScene,
  sel: cellScene,
  gelombang: waveScene,
  rangkaian: circuitScene,
  grafik: chartScene,
  peta: mapScene,
  bangun: geometryScene,
  ekosistem: ecosystemScene,
  tumbuhan: plantScene,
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
  const badan = boxNyata(group, [0.7, 0.5, 0.5], [1.6, 0.9, 0.4], "logam", { metalness: 0.72, roughness: 0.3 });
  badan.position.set(1.6, 0.9, 0.4);
  badan.name = "satelit";
  [-1, 1].forEach((sisi) => {
    const panel = box(group, [1.4, 0.05, 0.7], [1.6 + sisi * 1.05, 0.9, 0.4], 0x153b75, { metalness: 0.55, roughness: 0.28 });
    panel.name = "panel-surya";
    for (let garis = -2; garis <= 2; garis += 1) {
      box(group, [0.025, 0.06, 0.68], [1.6 + sisi * 1.05 + garis * 0.2, 0.9, 0.4], 0x8fb8db, { metalness: 0.72, roughness: 0.26 });
    }
    cylinderBetween(group, [1.6, 0.9, 0.4], [1.6 + sisi * 0.35, 0.9, 0.4], 0.04, DARK);
  });
  // Antena parabola menghadap bumi.
  const antena = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2),
    materialNyata("logam", { side: THREE.DoubleSide, metalness: 0.7, roughness: 0.26 })
  );
  antena.position.set(1.6, 0.5, 0.4);
  antena.rotation.x = Math.PI;
  antena.name = "antena";
  group.add(antena);
  // Orbit di atas bumi.
  ring(group, 3.4, 0.015, DARK, [Math.PI / 2.1, 0.2, 0], { transparent: true, opacity: 0.25 });
  sphereNyata(group, 1.3, [0, -0.6, 0], "bumi", { roughness: 0.56, bump: 0.42 });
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
  ekosistem: [
    { mesh: "pohon", judul: "Produsen", penjelasan: "Tumbuhan mengubah energi cahaya menjadi energi kimia melalui fotosintesis, sehingga menjadi sumber energi awal bagi banyak rantai makanan." },
    { mesh: "herbivora", judul: "Konsumen tingkat I", penjelasan: "Herbivora memperoleh energi dengan memakan produsen. Energi yang berpindah ke tingkat trofik berikutnya selalu lebih kecil karena sebagian digunakan untuk hidup dan terlepas sebagai panas." },
    { mesh: "ikan", judul: "Konsumen akuatik", penjelasan: "Barramundi adalah ikan predator air tawar dan payau. Ia menjadi konsumen dalam jaring makanan perairan dan berinteraksi dengan mangsa, predator, serta kualitas habitatnya." },
  ],
  tumbuhan: [
    { mesh: "daun", judul: "Daun", penjelasan: "Daun menangkap cahaya dan menjadi tempat utama fotosintesis. Stomata mengatur pertukaran karbon dioksida, oksigen, dan uap air." },
    { mesh: "batang", judul: "Batang dan jaringan pengangkut", penjelasan: "Xilem mengangkut air dan mineral dari akar, sedangkan floem menyalurkan hasil fotosintesis ke bagian tumbuhan lain." },
  ],
  dna: [
    { mesh: "dna", judul: "Heliks ganda DNA", penjelasan: "Dua untai DNA tersusun antiparalel dan berpilin membentuk heliks ganda. Basa nitrogen berpasangan secara komplementer: adenin dengan timin, serta guanin dengan sitosin." },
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
    mats.forEach((m) => disposeMaterial(m));
  });
}

function disposeMaterial(material) {
  const daftar = Array.isArray(material) ? material : [material];
  daftar.forEach((m) => {
    if (!m?.userData?.teksturBersama) {
      Object.values(m ?? {}).forEach((value) => {
        if (value?.isTexture) value.dispose();
      });
    }
    m?.dispose();
  });
}

export default function Concept3D({
  preset = "bangun",
  label = "Konsep 3D",
  hotspots,
  assetUrl,
  assetLabel = "Model 3D tambahan",
}) {
  const overlayRef = useRef(null);
  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const penempatanRef = useRef(null);
  const arConfigRef = useRef(null);
  const fallbackVisRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [modeAr, setModeAr] = useState(false);
  const [arPermukaan, setArPermukaan] = useState(false);
  const [pesanAr, setPesanAr] = useState("");
  const [assetLoading, setAssetLoading] = useState(false);
  const [assetError, setAssetError] = useState("");
  const [hotspotAktif, setHotspotAktif] = useState(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;
    let disposed = false;
    setAssetLoading(Boolean(assetUrl));
    setAssetError("");

    const lowPower = window.matchMedia("(max-width: 780px)").matches;
    const renderer = new THREE.WebGLRenderer({
      antialias: !lowPower,
      alpha: true,
      // Bayangan lembut membuat objek tampak "berdiri" seperti foto.
      preserveDrawingBuffer: false,
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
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
    renderer.setClearColor(0x000000, 0);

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

    if (assetUrl) {
      if (preset === "ekosistem") {
        const kolam = new THREE.Mesh(
          new THREE.CircleGeometry(0.82, 48),
          new THREE.MeshPhysicalMaterial({
            color: 0x4c9ba3,
            roughness: 0.22,
            metalness: 0.08,
            clearcoat: 0.8,
            clearcoatRoughness: 0.14,
            transparent: true,
            opacity: 0.72,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        );
        kolam.name = "habitat-air";
        kolam.rotation.x = -Math.PI / 2;
        kolam.scale.y = 0.58;
        kolam.position.set(1.55, -1.34, 0.6);
        group.add(kolam);
      }

      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
      loader.load(
        assetUrl,
        (gltf) => {
          if (disposed) {
            disposeObject(gltf.scene);
            return;
          }
          const model = gltf.scene;
          const bounds = new THREE.Box3().setFromObject(model);
          const size = bounds.getSize(new THREE.Vector3());
          const center = bounds.getCenter(new THREE.Vector3());
          const scale = 1.35 / Math.max(size.x, size.y, size.z, 0.001);
          model.scale.setScalar(scale);
          model.position.copy(center).multiplyScalar(-scale);

          const organism = new THREE.Group();
          organism.name = assetLabel;
          organism.add(model);
          if (preset === "ekosistem") {
            organism.position.set(1.55, -1.34 + (size.y * scale) / 2, 0.6);
          }
          model.traverse((child) => {
            if (!child.isMesh) return;
            child.name = "ikan";
            child.castShadow = true;
            child.receiveShadow = true;
            daftarMesh.push(child);
          });
          group.add(organism);
          setAssetLoading(false);
        },
        undefined,
        (error) => {
          if (disposed) return;
          console.error(`Gagal memuat aset 3D ${assetUrl}.`, error);
          setAssetLoading(false);
          setAssetError(`${assetLabel} gagal dimuat; visualisasi 3D dasar tetap tersedia.`);
        }
      );
    }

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
    let pointerDown = null;
    let urutanKlik = 0;

    function saatKlik(event) {
      if (daftarPenjelasan.length === 0 || !pointerDown || pointerDown.id !== event.pointerId) return;
      // Abaikan bila ini hasil seret (jarak tekan-lepas terlalu jauh).
      const berpindah = Math.hypot(
        event.clientX - pointerDown.x,
        event.clientY - pointerDown.y
      );
      pointerDown = null;
      if (berpindah > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const kena = raycaster.intersectObjects(daftarMesh, false)[0];
      if (!kena) return;
      const nama = (kena.object.name ?? "").toLowerCase();
      const cocok = daftarPenjelasan.find((item) => {
        const mesh = item.mesh?.toLowerCase();
        return mesh && (nama === mesh || nama.includes(mesh));
      });
      const terpilih = cocok ?? daftarPenjelasan[urutanKlik % daftarPenjelasan.length];
      urutanKlik += 1;
      setHotspotAktif(terpilih);
    }

    function saatTurun(event) {
      if (event.button !== 0) return;
      pointerDown = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }

    function saatBatal() {
      pointerDown = null;
    }

    function saatTekan(event) {
      if (penempatanRef.current) {
        event.preventDefault();
        event.stopPropagation();
        penempatanRef.current.place();
        pointerDown = null;
        return;
      }
      saatTurun(event);
    }

    renderer.domElement.addEventListener("pointerdown", saatTekan);
    renderer.domElement.addEventListener("pointerup", saatKlik);
    renderer.domElement.addEventListener("pointercancel", saatBatal);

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

    const mulai = performance.now();
    renderer.setAnimationLoop((_, xrFrame) => {
      const t = (performance.now() - mulai) / 1000;
      if (!penempatanRef.current) {
        group.rotation.y += 0.0022;
        group.position.y = 0.15 + Math.sin(t * 0.8) * 0.06;
      }
      penempatanRef.current?.update(xrFrame);
      if (!penempatanRef.current) controls.update();
      renderer.render(scene, camera);
    });
    arConfigRef.current = {
      renderer,
      scene,
      model: group,
      controls,
      hideWhileAR: [plinth, lantai],
    };

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      const penempatanAktif = penempatanRef.current;
      penempatanRef.current = null;
      if (penempatanAktif) {
        penempatanAktif.end().catch((error) => {
          console.error("Gagal mengakhiri sesi AR saat viewer ditutup.", error);
        });
      }
      arConfigRef.current = null;
      fallbackVisRef.current = null;
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", saatTekan);
      renderer.domElement.removeEventListener("pointerup", saatKlik);
      renderer.domElement.removeEventListener("pointercancel", saatBatal);
      controls.dispose();
      disposeObject(group);
      plinth.geometry.dispose();
      disposeMaterial(plinth.material);
      lantai.geometry.dispose();
      disposeMaterial(lantai.material);
      env.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      controlsRef.current = null;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [preset, label, assetUrl, assetLabel]);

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
    let errorWebXR = null;
    try {
      const konfigurasi = arConfigRef.current;
      const penempatan = konfigurasi
        ? await mulaiPenempatanWebXR({
            ...konfigurasi,
            overlayRoot: overlayRef.current,
            scale: 0.16,
            onEnded: () => {
              penempatanRef.current = null;
              konfigurasi.controls.enabled = true;
              konfigurasi.controls.autoRotate = autoRotate;
              setArPermukaan(false);
              setModeAr(false);
              setPesanAr("");
            },
          })
        : null;
      if (penempatan) {
        penempatanRef.current = penempatan;
        konfigurasi.controls.enabled = false;
        konfigurasi.controls.autoRotate = false;
        setArPermukaan(true);
        setModeAr(true);
        setPesanAr("Arahkan kamera ke permukaan datar; ketuk layar untuk meletakkan atau memindahkan objek.");
        return;
      }
    } catch (error) {
      errorWebXR = error;
    }
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("akses kamera tidak didukung");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (!videoRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        return;
      }
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      const objekPanggung = arConfigRef.current?.hideWhileAR ?? [];
      fallbackVisRef.current = objekPanggung.map((object) => object.visible);
      objekPanggung.forEach((object) => {
        object.visible = false;
      });
      setArPermukaan(false);
      setModeAr(true);
      setPesanAr(
        "AR permukaan tidak tersedia pada browser ini. Kamera hanya menjadi latar; objek tidak terlacak atau terikat pada permukaan."
      );
    } catch (error) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
      setArPermukaan(false);
      const detail = errorWebXR ? ` AR permukaan: ${errorWebXR.message}.` : "";
      setPesanAr(
        `${detail} Kamera tidak tersedia atau izinnya ditolak. Gunakan mode 3D atau browser/perangkat dengan WebXR AR.`
      );
    }
  }

  function hentikanAr() {
    const penempatan = penempatanRef.current;
    if (penempatan) {
      penempatan.end().catch((error) => {
        setPesanAr(`Gagal mengakhiri sesi AR: ${error.message}`);
      });
      return;
    }
    arConfigRef.current?.hideWhileAR.forEach((object, index) => {
      object.visible = fallbackVisRef.current?.[index] ?? true;
    });
    fallbackVisRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setArPermukaan(false);
    setModeAr(false);
    setPesanAr("");
  }

  return (
    <div ref={overlayRef}>
      <div
        className={`relative h-[420px] md:h-[520px] rounded-2xl overflow-hidden ${
          modeAr ? "bg-black" : "bg-gradient-to-b from-raised to-ink"
        }`}
      >
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover ${modeAr && !arPermukaan ? "block" : "hidden"}`}
          playsInline
          muted
          aria-hidden="true"
        />
        <div ref={mountRef} className="absolute inset-0" />
        {modeAr && (
          <span className="absolute left-4 top-4 rounded-full border border-line bg-green px-3 py-1 text-sm font-medium text-ink">
            {arPermukaan ? "AR permukaan · WebXR" : "Overlay kamera · tanpa pelacakan"}
          </span>
        )}
        {modeAr && arPermukaan && (
          <span className="absolute bottom-4 left-4 rounded-lg bg-black/70 px-3 py-2 text-sm text-white">
            Arahkan ke permukaan datar, lalu ketuk untuk meletakkan objek.
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button
          type="button"
          className={autoRotate ? "btn-primary" : "btn-secondary"}
          disabled={modeAr}
          onClick={() => setAutoRotate((v) => !v)}
        >
          Putar otomatis
        </button>
        <button type="button" className="btn-secondary" disabled={modeAr} onClick={() => controlsRef.current?.reset?.()}>
          Atur ulang
        </button>
        <button
          type="button"
          className={modeAr ? "btn-primary" : "btn-secondary"}
          onClick={modeAr ? hentikanAr : mulaiAr}
        >
          {modeAr ? "Keluar dari AR" : "Coba AR"}
        </button>
        <span className="text-sm">
          {modeAr
            ? "Ketuk permukaan yang terdeteksi untuk meletakkan atau memindahkan objek."
            : "Seret untuk memutar, scroll untuk zoom, klik objek untuk penjelasan."}
        </span>
      </div>
      {pesanAr && (
        <p role="status" className="mt-3 rounded-2xl border border-line bg-raised p-3 text-sm">
          {pesanAr}
        </p>
      )}
      {assetLoading && (
        <p role="status" className="mt-3 text-sm">
          Memuat {assetLabel}…
        </p>
      )}
      {assetError && (
        <p role="status" className="mt-3 rounded-2xl border border-line bg-raised p-3 text-sm">
          {assetError}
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
  const batang = box(group, [4.6, 0.12, 0.24], [0, 0, 0], 0x9ca3aa, { metalness: 0.78, roughness: 0.24 });
  batang.name = "batangukur";
  for (let i = 0; i <= 40; i += 1) {
    const x = -2.15 + i * 0.1075;
    const panjang = i % 10 === 0 ? 0.2 : i % 5 === 0 ? 0.14 : 0.08;
    box(group, [0.018, panjang, 0.018], [x, 0.095 + panjang / 2, 0], 0x252a30, { roughness: 0.62 });
  }
  const tetap = box(group, [0.12, 0.9, 0.38], [-1.9, 0.46, 0], 0x858c94, { metalness: 0.72, roughness: 0.28 });
  tetap.name = "rahang-tetap";
  const geser = box(group, [0.42, 0.5, 0.4], [0.45, 0.36, 0], 0x737b84, { metalness: 0.68, roughness: 0.3 });
  geser.name = "rahang-geser";
  box(group, [0.12, 0.72, 0.38], [0.62, 0.73, 0], 0x858c94, { metalness: 0.72, roughness: 0.28 });
  const benda = boxNyata(group, [1.15, 0.68, 0.32], [-0.64, 0.35, 0], "batu", { ulang: 0.5, roughness: 0.8 });
  benda.name = "benda-ukur";
  const sekrup = cylinderNyata(group, 0.12, 0.2, [0.45, 0.68, 0.24], "logam", { metalness: 0.8, roughness: 0.22 });
  sekrup.rotation.x = Math.PI / 2;
  sekrup.name = "sekrup-pengunci";
  return group;
}

// Proyektil: lintasan parabola dengan vektor kecepatan.
function projectileScene() {
  const group = new THREE.Group();
  const meja = boxNyata(group, [6.4, 0.18, 2.4], [0, -1.65, 0], "kayu", { ulang: 1.5, roughness: 0.72, bump: 0.16 });
  meja.name = "bidang-gerak";
  [-2.5, 2.5].forEach((x) => {
    [-0.8, 0.8].forEach((z) => {
      boxNyata(group, [0.16, 1.1, 0.16], [x, -2.27, z], "kayuGelap", { ulang: 0.5 });
    });
  });

  const dudukan = box(group, [1.15, 0.18, 0.55], [-2.15, -1.48, 0], 0x45484e, { metalness: 0.58, roughness: 0.35 });
  dudukan.name = "peluncur";
  const laras = cylinderBetween(group, [-2.55, -1.34, 0], [-1.8, -0.52, 0], 0.14, 0x777e87);
  laras.material.metalness = 0.62;
  laras.material.roughness = 0.3;
  laras.name = "peluncur";
  const bola = sphere(group, 0.16, [-1.78, -0.37, 0], 0xbfc6ce, { metalness: 0.48, roughness: 0.24 });
  bola.name = "vektor";

  const points = [];
  for (let i = 0; i <= 96; i += 1) {
    const t = i / 96;
    points.push(new THREE.Vector3(-1.78 + t * 4.35, -0.37 + t * 7.6 - t * t * 7.6, 0));
  }
  const lintasan = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 96, 0.018, 8, false),
    material(CORAL, { emissive: CORAL, emissiveIntensity: 0.2, roughness: 0.42 })
  );
  lintasan.name = "lintasan";
  group.add(lintasan);

  const puncak = new THREE.Vector3(-1.78 + 0.5 * 4.35, -0.37 + 1.9, 0);
  const penandaPuncak = sphere(group, 0.08, puncak.toArray(), GOLD, { emissive: GOLD, emissiveIntensity: 0.35 });
  penandaPuncak.name = "puncak";
  const vektorX = cylinderBetween(group, puncak.toArray(), [puncak.x + 0.62, puncak.y, 0], 0.035, GREEN);
  vektorX.name = "vektor";
  const vektorY = cylinderBetween(group, puncak.toArray(), [puncak.x, puncak.y + 0.58, 0], 0.035, SKY);
  vektorY.name = "vektor";
  return group;
}

// Kalor: partikel bergetar lebih cepat saat dipanaskan.
function heatScene() {
  const group = new THREE.Group();
  const beaker = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 0.88, 2.2, 48, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xe7f7ff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.08,
      transmission: 0.88,
      thickness: 0.12,
      side: THREE.DoubleSide,
    })
  );
  beaker.position.y = -0.3;
  beaker.name = "beaker";
  group.add(beaker);
  const bibir = new THREE.Mesh(
    new THREE.TorusGeometry(1.04, 0.055, 12, 48),
    new THREE.MeshPhysicalMaterial({ color: 0xeaf7ff, transparent: true, opacity: 0.48, roughness: 0.08, transmission: 0.8 })
  );
  bibir.position.y = 0.8;
  bibir.rotation.x = Math.PI / 2;
  group.add(bibir);
  const cairan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.75, 0.95, 48, 1, false),
    new THREE.MeshPhysicalMaterial({ color: 0x53bde8, transparent: true, opacity: 0.76, roughness: 0.18, transmission: 0.22 })
  );
  cairan.position.y = -0.72;
  cairan.name = "kalor";
  group.add(cairan);
  const alasPembakar = cylinderNyata(group, 0.56, 0.22, [0, -1.65, 0], "logam", { metalness: 0.7, roughness: 0.28 });
  alasPembakar.name = "pembakar";
  cylinderNyata(group, 0.18, 0.65, [0, -1.22, 0], "logam", { metalness: 0.65, roughness: 0.3 });
  const api = new THREE.Mesh(
    new THREE.ConeGeometry(0.27, 0.75, 32),
    new THREE.MeshStandardMaterial({ color: 0x4ab8ff, emissive: 0x168cff, emissiveIntensity: 0.8, roughness: 0.3 })
  );
  api.position.y = -0.93;
  api.name = "api";
  group.add(api);
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    const r = 0.25 + (i % 3) * 0.22;
    const gelembung = sphere(group, 0.055 + (i % 2) * 0.025, [Math.cos(a) * r, -0.35 + (i % 4) * 0.28, Math.sin(a) * r], 0xd8f7ff, { transparent: true, opacity: 0.78, roughness: 0.12 });
    gelembung.name = "gelembung";
  }
  return group;
}

// Lensa: berkas cahaya dibiaskan fokus ke satu titik.
function lensScene() {
  const group = new THREE.Group();
  const profil = [
    new THREE.Vector2(0, -0.22),
    new THREE.Vector2(0.52, -0.18),
    new THREE.Vector2(0.78, -0.1),
    new THREE.Vector2(0.88, 0),
    new THREE.Vector2(0.78, 0.1),
    new THREE.Vector2(0.52, 0.18),
    new THREE.Vector2(0, 0.22),
  ];
  const lensa = new THREE.Mesh(
    new THREE.LatheGeometry(profil, 64),
    new THREE.MeshPhysicalMaterial({
      color: 0xe8f4ff,
      transparent: true,
      opacity: 0.52,
      roughness: 0.06,
      transmission: 0.92,
      thickness: 0.4,
      ior: 1.5,
      side: THREE.DoubleSide,
    })
  );
  lensa.rotation.x = Math.PI / 2;
  lensa.name = "kornea";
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
  const atom = (nama, radius, posisi, warna) => {
    const mesh = sphere(group, radius, posisi, warna, { roughness: 0.28 });
    mesh.name = nama;
    return mesh;
  };
  const ikat = (a, b) => {
    const mesh = cylinderBetween(group, a, b, 0.055, 0xbfc4cb);
    mesh.name = "ikatan";
    return mesh;
  };
  // 2H₂ + O₂ → 2H₂O, shown with standard ball-and-stick atom colors.
  const hidrogen = (posisi) => atom("hidrogen", 0.19, posisi, 0xf4f5f7);
  const oksigen = (posisi) => atom("oksigen", 0.32, posisi, 0xd94a45);
  const h2a = [[-2.15, 0.72, 0], [-1.68, 0.72, 0]];
  const h2b = [[-2.15, -0.22, 0], [-1.68, -0.22, 0]];
  const o2 = [[1.45, 0.25, 0], [2.05, 0.25, 0]];
  [...h2a, ...h2b].forEach(hidrogen);
  o2.forEach(oksigen);
  ikat(...h2a);
  ikat(...h2b);
  ikat(...o2);
  const water = [
    { o: [-0.85, 1.15, 0], h1: [-1.2, 1.48, 0], h2: [-0.45, 1.55, 0] },
    { o: [0.75, -0.35, 0], h1: [0.4, -0.02, 0], h2: [1.15, 0.05, 0] },
  ];
  water.forEach(({ o, h1, h2 }) => {
    oksigen(o);
    hidrogen(h1);
    hidrogen(h2);
    ikat(o, h1);
    ikat(o, h2);
  });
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
  const kiri = boxNyata(group, [2.6, 0.5, 2.2], [-1.4, -0.6, 0], "batuGelap", { ulang: 0.8, roughness: 0.92, bump: 0.5 });
  kiri.rotation.z = -0.12;
  kiri.name = "lempeng";
  const kanan = boxNyata(group, [2.6, 0.5, 2.2], [1.5, -0.75, 0.2], "batu", { ulang: 0.8, roughness: 0.92, bump: 0.5 });
  kanan.rotation.z = 0.1;
  kanan.name = "lempeng";
  // Gunung di batas lempeng
  const gunung = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.0, 24), materialNyata("batuGelap", { ulang: 0.7, roughness: 0.94, bump: 0.55 }));
  gunung.position.set(0.05, 0.4, 0);
  gunung.name = "gunung-api";
  group.add(gunung);
  // Gelombang gempa
  ring(group, 1.4, 0.035, GOLD, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.7 });
  ring(group, 2.1, 0.025, GOLD, [Math.PI / 2, 0, 0], { transparent: true, opacity: 0.4 });
  return group;
}

// Cuaca: awan, tetes hujan, dan sikap uap air naik.
function weatherScene() {
  const group = new THREE.Group();
  const awan = [
    [-1.2, 1.25, 0, 0.53],
    [-0.55, 1.55, 0.05, 0.67],
    [0.2, 1.42, 0, 0.62],
    [0.9, 1.2, -0.05, 0.48],
  ];
  awan.forEach(([x, y, z, r]) => {
    const bentukAwan = sphere(group, r, [x, y, z], 0xe7edf2, { roughness: 0.96 });
    bentukAwan.scale.set(1.25, 0.78, 0.9);
  });
  // Matahari kecil di belakang
  sphereNyata(group, 0.45, [2.3, 1.9, -1.5], "matahari", { roughness: 0.6, bump: 0.35 });
  // Tetes hujan
  for (let i = 0; i < 9; i += 1) {
    const x = -1.4 + (i / 8) * 2.8;
    const hujan = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 18, 12),
      new THREE.MeshPhysicalMaterial({ color: 0x7cc9ed, roughness: 0.08, transmission: 0.78, transparent: true, opacity: 0.8 })
    );
    hujan.position.set(x, 0.2 - (i % 3) * 0.2, 0.1);
    hujan.scale.set(0.68, 1.5, 0.68);
    hujan.name = "hujan";
    group.add(hujan);
  }
  // Uap air naik
  for (let i = 0; i < 5; i += 1) {
    sphere(group, 0.09, [-1.8 + i * 0.9, -1.7 + Math.random() * 0.4, 0.3], 0xe8edf0, { transparent: true, opacity: 0.35, roughness: 0.95 });
  }
  boxNyata(group, [4.6, 0.12, 1.6], [0, -2.05, 0], "batu", { ulang: 1.5, roughness: 0.92, bump: 0.3 });
  return group;
}

// Arus laut: permukaan bergelombang dan arus bawah.
function oceanScene() {
  const group = new THREE.Group();
  const permukaan = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 3.2, 24, 12),
    materialNyata("air", { ulang: 1.2, transparent: true, opacity: 0.8, side: THREE.DoubleSide, roughness: 0.24, bump: 0.2 })
  );
  permukaan.rotation.x = -Math.PI / 2.4;
  permukaan.position.y = 0.9;
  permukaan.name = "permukaan-laut";
  group.add(permukaan);
  // Arus bawah (panah melengkung)
  const arus = [];
  for (let i = 0; i <= 40; i += 1) {
    const t = i / 40;
    arus.push(new THREE.Vector3(-2.2 + t * 4.4, 0.5 - Math.sin(t * Math.PI) * 1.1, 0.4));
  }
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arus), new THREE.LineBasicMaterial({ color: DARK, linewidth: 2.5 })));
  // Siluet ikan dengan badan, sirip, dan ekor yang terpisah.
  [[-1.4, -0.6, 0.8, 1], [1.5, -0.2, -0.6, -1]].forEach(([x, y, z, arah]) => {
    const badanIkan = sphereNyata(group, 0.24, [x, y, z], "batu", { ulang: 0.4, roughness: 0.48, bump: 0.1 });
    badanIkan.scale.set(1.8, 0.75, 0.62);
    badanIkan.rotation.z = arah > 0 ? 0 : Math.PI;
    badanIkan.name = "ikan";
    const ekor = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 20), material(0xdba45a, { roughness: 0.54 }));
    ekor.position.set(x - arah * 0.48, y, z);
    ekor.rotation.z = arah > 0 ? Math.PI / 2 : -Math.PI / 2;
    group.add(ekor);
    sphere(group, 0.035, [x + arah * 0.22, y + 0.055, z + 0.13], 0x111827, { roughness: 0.25 });
  });
  return group;
}

// Fosil: kerangka dalam lapisan batuan.
function fossilScene() {
  const group = new THREE.Group();
  boxNyata(group, [4.6, 0.5, 2.4], [0, -1.2, 0], "batuGelap", { ulang: 1.1, roughness: 0.94, bump: 0.55 });
  boxNyata(group, [4.6, 0.5, 2.4], [0, -0.6, 0], "batu", { ulang: 1.1, roughness: 0.94, bump: 0.5 });
  boxNyata(group, [4.6, 0.5, 2.4], [0, 0.0, 0], "batuGelap", { ulang: 0.85, roughness: 0.94, bump: 0.55 });
  // Ammonite (spiral)
  const spiral = [];
  for (let i = 0; i <= 70; i += 1) {
    const t = i / 70;
    const a = t * Math.PI * 3.4;
    const r = 0.12 + t * 0.55;
    spiral.push(new THREE.Vector3(Math.cos(a) * r - 0.6, -0.6 + Math.sin(a) * r * 0.7, 0.3));
  }
  const cangkang = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiral), 70, 0.045, 10, false),
    materialNyata("batu", { ulang: 0.25, roughness: 0.88, bump: 0.2 })
  );
  cangkang.name = "fosil";
  group.add(cangkang);
  // Tulang sederhana di lapisan lain
  const tulang = cylinderNyata(group, 0.1, 0.9, [1.45, 0.06, 0.3], "bulatPutih", { roughness: 0.82, bump: 0.12 });
  tulang.rotation.z = Math.PI / 2;
  tulang.name = "fosil";
  sphereNyata(group, 0.15, [1.0, 0.06, 0.3], "bulatPutih", { roughness: 0.8 });
  sphereNyata(group, 0.15, [1.9, 0.06, 0.3], "bulatPutih", { roughness: 0.8 });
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
  const bukit = new THREE.Mesh(
    geo,
    materialNyata("batu", { ulang: 1.4, roughness: 0.92, bump: 0.38, side: THREE.DoubleSide })
  );
  bukit.rotation.x = -Math.PI / 2.6;
  bukit.position.y = -0.5;
  bukit.name = "medan";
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
  boxNyata(group, [5.2, 0.1, 3.6], [0, -1.3, 0], "batu", { ulang: 1.2, roughness: 0.86 });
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
    const gedung = box(group, [0.72, tinggi, 0.72], [pos[0], -1.25 + tinggi / 2, pos[1]], color, { roughness: 0.76 });
    gedung.name = "gedung";
    const jumlahJendela = Math.max(1, Math.floor(tinggi / 0.28));
    for (let lantai = 0; lantai < jumlahJendela; lantai += 1) {
      [-0.18, 0.18].forEach((dx) => {
        const jendela = box(group, [0.12, 0.13, 0.018], [pos[0] + dx, -1.25 + 0.18 + lantai * 0.27, pos[1] + 0.37], 0xcce7ff, { emissive: 0x27405d, emissiveIntensity: 0.1, roughness: 0.24 });
        jendela.name = "jendela";
      });
    }
  });
  // Jalan
  box(group, [5.2, 0.04, 0.5], [0, -1.22, 0], 0x34383d, { roughness: 0.92 });
  box(group, [0.5, 0.04, 3.6], [0, -1.22, 0], 0x34383d, { roughness: 0.92 });
  for (let x = -2; x <= 2; x += 0.7) {
    box(group, [0.34, 0.012, 0.035], [x, -1.19, 0], 0xf4dfa0, { roughness: 0.65 });
  }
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
