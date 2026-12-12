// Pustaka tekstur realistis prosedural (Canvas 2D) untuk visual AR/3D.
// Tanpa file gambar eksternal: pola dihitung sehingga tampak seperti
// foto material sungguhan (marmer, kayu, batu, logam, dll.), ala
// penyaji 3D anatomi/sains yang realistis. Hasilnya dipakai sebagai
// map, bumpMap, dan roughnessMap Three.js.
import * as THREE from "three";

function kanvas(ukuran = 512) {
  const c = document.createElement("canvas");
  c.width = ukuran;
  c.height = ukuran;
  return { c, ctx: c.getContext("2d") };
}

function tekstur(canvas, ulang = 1, warna = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(ulang, ulang);
  if (warna) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function abuAbu(canvas) {
  // Versi grayscale untuk bump/roughnessMap.
  const c = document.createElement("canvas");
  c.width = canvas.width;
  c.height = canvas.height;
  const ctx = c.getContext("2d");
  ctx.drawImage(canvas, 0, 0);
  const img = ctx.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < img.data.length; i += 4) {
    const y = 0.3 * img.data[i] + 0.59 * img.data[i + 1] + 0.11 * img.data[i + 2];
    img.data[i] = img.data[i + 1] = img.data[i + 2] = y;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ----- Generator pola material -----

// Marmer: urat putih-belang di atas dasar terang (patung, anatomi).
function marmer(dasar = "#f2efe9", urat = "#b9b4aa") {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i += 1) {
    ctx.beginPath();
    let x = Math.random() * 1024;
    let y = -20;
    ctx.moveTo(x, y);
    ctx.strokeStyle = urat;
    ctx.globalAlpha = 0.12 + Math.random() * 0.3;
    ctx.lineWidth = 0.6 + Math.random() * 2.4;
    while (y < 1044) {
      y += 14 + Math.random() * 18;
      x += (Math.random() - 0.5) * 46;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Bintik halus
  for (let i = 0; i < 2600; i += 1) {
    ctx.fillStyle = Math.random() > 0.5 ? "#ffffff" : urat;
    ctx.globalAlpha = 0.05 + Math.random() * 0.1;
    ctx.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2);
  }
  ctx.globalAlpha = 1;
  return c;
}

// Kayu: serat lingkaran tahun.
function kayu(dasar = "#8a5a33", gelap = "#5e3a1e") {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 60; i += 1) {
    ctx.beginPath();
    ctx.strokeStyle = gelap;
    ctx.globalAlpha = 0.18 + Math.random() * 0.25;
    ctx.lineWidth = 1 + Math.random() * 3;
    const y = Math.random() * 1024;
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.012 + i) * 9 + (Math.random() - 0.5) * 4);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Batu: bintik kasar dan retakan (batuan, lempeng, gunung).
function batu(dasar = "#9a958c", gelap = "#57524b") {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i += 1) {
    ctx.fillStyle = Math.random() > 0.5 ? gelap : "#ffffff";
    ctx.globalAlpha = 0.04 + Math.random() * 0.14;
    const r = 1 + Math.random() * 4;
    ctx.beginPath();
    ctx.arc(Math.random() * 1024, Math.random() * 1024, r, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 30; i += 1) {
    ctx.beginPath();
    ctx.strokeStyle = gelap;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1 + Math.random();
    let x = Math.random() * 1024;
    let y = Math.random() * 1024;
    ctx.moveTo(x, y);
    for (let k = 0; k < 12; k += 1) {
      x += (Math.random() - 0.5) * 120;
      y += (Math.random() - 0.5) * 120;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Logam: goresan halus searah (brushed metal) — rangka alat, satelit.
function logam(dasar = "#c9ccd2") {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 1) {
    ctx.strokeStyle = Math.random() > 0.5 ? "#ffffff" : "#8f949c";
    ctx.globalAlpha = 0.06 + Math.random() * 0.1;
    ctx.beginPath();
    ctx.moveTo(0, y + Math.random());
    ctx.lineTo(1024, y + Math.random());
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Kulit organ: bintik pori lembut kemerahan (jantung, otot, organ).
function organ(dasar = "#c94f4f", gelap = "#8e2f2f") {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 60; i += 1) {
    // Pembuluh halus bercabang
    ctx.beginPath();
    ctx.strokeStyle = gelap;
    ctx.globalAlpha = 0.25 + Math.random() * 0.3;
    ctx.lineWidth = 1 + Math.random() * 2.5;
    let x = Math.random() * 1024;
    let y = Math.random() * 1024;
    ctx.moveTo(x, y);
    for (let k = 0; k < 8; k += 1) {
      x += (Math.random() - 0.5) * 160;
      y += (Math.random() - 0.5) * 160;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 5000; i += 1) {
    ctx.fillStyle = Math.random() > 0.5 ? gelap : "#ffffff";
    ctx.globalAlpha = 0.05 + Math.random() * 0.12;
    ctx.beginPath();
    ctx.arc(Math.random() * 1024, Math.random() * 1024, 1 + Math.random() * 3, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Jaringan otak: gulungan belia (gyri & sulci).
function otak(dasar = "#d8a4a0", gelap = "#9c5f5c") {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 140; i += 1) {
    ctx.beginPath();
    ctx.strokeStyle = gelap;
    ctx.globalAlpha = 0.3 + Math.random() * 0.3;
    ctx.lineWidth = 4 + Math.random() * 6;
    const y0 = Math.random() * 1024;
    ctx.moveTo(-20, y0);
    for (let x = 0; x <= 1044; x += 24) {
      ctx.lineTo(x, y0 + Math.sin(x * 0.02 + i * 1.7) * 26);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

function daun(dasar = "#3e8b47", gelap = "#236b36") {
  const { c, ctx } = kanvas(1024);
  const g = ctx.createLinearGradient(0, 0, 1024, 1024);
  g.addColorStop(0, "#75aa52");
  g.addColorStop(0.5, dasar);
  g.addColorStop(1, gelap);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.strokeStyle = "#b5d17b";
  ctx.globalAlpha = 0.54;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(40, 510);
  ctx.quadraticCurveTo(510, 480, 984, 512);
  ctx.stroke();
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 2;
  for (let i = 1; i <= 14; i += 1) {
    const t = i / 15;
    const x = 40 + t * 944;
    const y = 510 + Math.sin(t * Math.PI) * 28;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 24, y - 110, x + 120, y - 170);
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 24, y + 110, x + 120, y + 170);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

function rumput() {
  const { c, ctx } = kanvas(1024);
  const g = ctx.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0, "#71994a");
  g.addColorStop(1, "#294d2c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i += 1) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    ctx.strokeStyle = Math.random() > 0.5 ? "#a3bd62" : "#1d4228";
    ctx.globalAlpha = 0.12 + Math.random() * 0.24;
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 9, y - 3 - Math.random() * 12);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Air laut: riak permukaan biru bergradasi.
function air(dasar = "#1d6fb8", terang = "#7fc4ef") {
  const { c, ctx } = kanvas(1024);
  const g = ctx.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0, terang);
  g.addColorStop(0.5, dasar);
  g.addColorStop(1, "#0a3d6b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 120; i += 1) {
    ctx.beginPath();
    ctx.strokeStyle = "#ffffff";
    ctx.globalAlpha = 0.06 + Math.random() * 0.18;
    ctx.lineWidth = 1 + Math.random() * 2;
    const y = Math.random() * 1024;
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 28) {
      ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 7);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Permukaan planet: kawah dan laut (Matahari, Bumi, Mars).
function planet(dasar, gelap, terang) {
  const { c, ctx } = kanvas(1024);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 46; i += 1) {
    // Benua/badai besar
    ctx.beginPath();
    ctx.fillStyle = Math.random() > 0.5 ? gelap : terang;
    ctx.globalAlpha = 0.2 + Math.random() * 0.3;
    let x = Math.random() * 1024;
    let y = Math.random() * 1024;
    ctx.moveTo(x, y);
    for (let k = 0; k < 10; k += 1) {
      x += (Math.random() - 0.5) * 220;
      y += (Math.random() - 0.5) * 220;
      ctx.quadraticCurveTo(x + 60, y - 40, x, y);
    }
    ctx.fill();
  }
  for (let i = 0; i < 40; i += 1) {
    // Kawah
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    const r = 3 + Math.random() * 18;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = gelap;
    ctx.fill();
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.75, 0, 7);
    ctx.fillStyle = terang;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return c;
}

// Kain/kertas alat tulah: serat halus.
function kertas(dasar = "#e8e2d4") {
  const { c, ctx } = kanvas(512);
  ctx.fillStyle = dasar;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i += 1) {
    ctx.strokeStyle = Math.random() > 0.5 ? "#ffffff" : "#b7ad99";
    ctx.globalAlpha = 0.05 + Math.random() * 0.1;
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 18, y + (Math.random() - 0.5) * 18);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return c;
}

// ===== Cache supaya tekstur hanya dibuat sekali per sesi =====
const cache = new Map();
const permukaanCache = new Map();

function teksturPermukaan(warna) {
  const dasar = new THREE.Color(warna);
  const kunci = dasar.getHexString();
  if (permukaanCache.has(kunci)) return permukaanCache.get(kunci);

  const srgb = dasar.clone().convertLinearToSRGB();
  const seed = dasar.getHex();
  const ukuran = 256;
  const kanvasWarna = document.createElement("canvas");
  const kanvasBump = document.createElement("canvas");
  kanvasWarna.width = kanvasWarna.height = ukuran;
  kanvasBump.width = kanvasBump.height = ukuran;
  const ctxWarna = kanvasWarna.getContext("2d");
  const ctxBump = kanvasBump.getContext("2d");
  const warnaData = ctxWarna.createImageData(ukuran, ukuran);
  const bumpData = ctxBump.createImageData(ukuran, ukuran);

  for (let y = 0; y < ukuran; y += 1) {
    for (let x = 0; x < ukuran; x += 1) {
      const fase = seed * 0.0001;
      const lebar = Math.sin((x / ukuran) * Math.PI * 12 + fase) *
        Math.cos((y / ukuran) * Math.PI * 8 - fase);
      const halus = Math.sin((x * 0.19 + y * 0.13) + fase) *
        Math.cos((x * 0.07 - y * 0.23) - fase);
      const butir = Math.sin((x * 1.7 + y * 2.3) + fase) *
        Math.cos((x * 2.1 - y * 1.3) - fase);
      const tekstur = lebar * 0.025 + halus * 0.012 + butir * 0.004;
      const indeks = (y * ukuran + x) * 4;

      warnaData.data[indeks] = Math.max(0, Math.min(255, Math.round(srgb.r * 255 * (1 + tekstur))));
      warnaData.data[indeks + 1] = Math.max(0, Math.min(255, Math.round(srgb.g * 255 * (1 + tekstur))));
      warnaData.data[indeks + 2] = Math.max(0, Math.min(255, Math.round(srgb.b * 255 * (1 + tekstur))));
      warnaData.data[indeks + 3] = 255;

      const tinggi = Math.round(128 + tekstur * 700);
      bumpData.data[indeks] = tinggi;
      bumpData.data[indeks + 1] = tinggi;
      bumpData.data[indeks + 2] = tinggi;
      bumpData.data[indeks + 3] = 255;
    }
  }

  ctxWarna.putImageData(warnaData, 0, 0);
  ctxBump.putImageData(bumpData, 0, 0);
  const map = tekstur(kanvasWarna, 1);
  const bumpMap = tekstur(kanvasBump, 1, false);
  const permukaan = { map, bumpMap };
  permukaanCache.set(kunci, permukaan);
  return permukaan;
}

export function materialBerwarna(warna, opsi = {}) {
  const { map, bumpMap } = teksturPermukaan(warna);
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map,
    bumpMap,
    bumpScale: 0.018,
    roughness: 0.68,
    metalness: 0.025,
    ...opsi,
  });
  material.userData.teksturBersama = true;
  return material;
}

function buat(nama) {
  if (cache.has(nama)) return cache.get(nama);

  let warna, abu;
  switch (nama) {
    case "marmer":
      warna = marmer();
      break;
    case "kayu":
      warna = kayu();
      break;
    case "batu":
      warna = batu();
      break;
    case "batuGelap":
      warna = batu("#5a554d", "#2e2b26");
      break;
    case "logam":
      warna = logam();
      break;
    case "organ":
      warna = organ();
      break;
    case "organGelap":
      warna = organ("#a63d3d", "#6e2222");
      break;
    case "otak":
      warna = otak();
      break;
    case "daun":
      warna = daun();
      break;
    case "rumput":
      warna = rumput();
      break;
    case "kayuGelap":
      warna = kayu("#4a3020", "#2a1a0e");
      break;
    case "air":
      warna = air();
      break;
    case "bumi":
      warna = planet("#2e6fb8", "#2f7a3d", "#c8b78a");
      break;
    case "matahari":
      warna = planet("#ffb02e", "#c96a12", "#ffe8a3");
      break;
    case "mars":
      warna = planet("#b5623a", "#7c3a20", "#e0a173");
      break;
    case "bulatPutih":
      warna = kertas();
      break;
    default:
      warna = kertas();
  }
  abu = abuAbu(warna);

  const paket = {
    map: tekstur(warna, 1),
    bump: tekstur(abu, 1, false),
  };
  cache.set(nama, paket);
  return paket;
}

// Material PBR siap pakai dari nama tekstur.
export function materialNyata(nama, opsi = {}) {
  const { map, bump } = buat(nama);
  const ulang = opsi.ulang ?? 1;
  const m1 = map.clone();
  const b1 = bump.clone();
  m1.repeat.set(ulang, ulang);
  b1.repeat.set(ulang, ulang);
  m1.needsUpdate = b1.needsUpdate = true;

  return new THREE.MeshStandardMaterial({
    map: m1,
    bumpMap: b1,
    bumpScale: opsi.bump ?? 0.35,
    roughnessMap: b1,
    roughness: opsi.roughness ?? 0.75,
    metalness: opsi.metalness ?? 0.04,
    ...opsi.lain,
  });
}
