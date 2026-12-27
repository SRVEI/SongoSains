import * as THREE from "three";

// Tekstur kartun prosedural: tetap halus seperti kartun, tetapi punya detail
// nyata (serat kayu, awan, benua, rumput, bintang) agar terasa seperti dunia
// nyata yang digambar ulang, bukan bidang warna datar.
export function kanvasTekstur(w, h, gambar) {
  const k = document.createElement("canvas");
  k.width = w;
  k.height = h;
  const g = k.getContext("2d");
  gambar(g, w, h);
  const t = new THREE.CanvasTexture(k);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

function acak(benih) {
  let s = benih >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function bulat(g, x, y, r) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.closePath();
}

// Tekstur cakrawala langit: gradasi + awan bergaya kartun.
export function teksturLangit(atas, bawah, opsi = {}) {
  const { awan = 5, benih = 7, bintang = 0 } = opsi;
  return kanvasTekstur(1024, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, atas);
    grad.addColorStop(0.56, opsi.tengah || bawah);
    grad.addColorStop(1, bawah);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    if (bintang > 0) {
      const r = acak(benih + 3);
      for (let i = 0; i < bintang; i += 1) {
        g.globalAlpha = 0.35 + r() * 0.65;
        bulat(g, r() * w, r() * h * 0.86, 0.6 + r() * 2.1);
        g.fillStyle = r() > 0.8 ? "#bfe3ff" : "#fff6d8";
        g.fill();
      }
      g.globalAlpha = 1;
    }
    const r = acak(benih);
    for (let i = 0; i < awan; i += 1) {
      const cx = r() * w;
      const cy = h * (0.14 + r() * 0.42);
      const s = 26 + r() * 38;
      g.globalAlpha = 0.82;
      for (let j = 0; j < 5; j += 1) {
        bulat(g, cx + (j - 2) * s * 0.62, cy + Math.sin(j * 1.7) * s * 0.2, s * (0.5 + r() * 0.4));
        g.fillStyle = "#ffffff";
        g.fill();
      }
      g.globalAlpha = 0.28;
      for (let j = 0; j < 4; j += 1) {
        bulat(g, cx + (j - 1.5) * s * 0.62, cy + s * 0.34, s * 0.42);
        g.fillStyle = opsi.bayangan || "#9bb7d8";
        g.fill();
      }
      g.globalAlpha = 1;
    }
  });
}

export function teksturRumput() {
  return kanvasTekstur(512, 512, (g, w, h) => {
    g.fillStyle = "#4caf50";
    g.fillRect(0, 0, w, h);
    const r = acak(21);
    for (let i = 0; i < 1400; i += 1) {
      const x = r() * w;
      const y = r() * h;
      g.strokeStyle = r() > 0.5 ? "#6fd36f" : "#3c8f42";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (r() - 0.5) * 6, y - 7 - r() * 6);
      g.stroke();
    }
    for (let i = 0; i < 26; i += 1) {
      g.fillStyle = ["#fff6d8", "#ffe08a", "#ffb7a5"][i % 3];
      bulat(g, r() * w, r() * h, 2.4);
      g.fill();
    }
  });
}

export function teksturJalan() {
  return kanvasTekstur(512, 512, (g, w, h) => {
    g.fillStyle = "#5a5f6b";
    g.fillRect(0, 0, w, h);
    const r = acak(33);
    for (let i = 0; i < 900; i += 1) {
      bulat(g, r() * w, r() * h, 1 + r() * 2.4);
      g.fillStyle = r() > 0.5 ? "#6b717e" : "#4a4f5a";
      g.fill();
    }
    g.fillStyle = "#f5f0d8";
    for (let i = 0; i < 8; i += 1) {
      g.fillRect(w * 0.46, i * (h / 8) + 6, w * 0.08, h / 8 - 22);
    }
  });
}

export function teksturKayu(warna = "#b98a5a", benih = 5) {
  return kanvasTekstur(256, 256, (g, w, h) => {
    g.fillStyle = warna;
    g.fillRect(0, 0, w, h);
    const r = acak(benih);
    for (let i = 0; i < 34; i += 1) {
      g.strokeStyle = r() > 0.5 ? "rgba(80,45,20,0.28)" : "rgba(255,225,180,0.18)";
      g.lineWidth = 1 + r() * 2;
      g.beginPath();
      const y = r() * h;
      g.moveTo(0, y);
      g.bezierCurveTo(w * 0.33, y + (r() - 0.5) * 14, w * 0.66, y + (r() - 0.5) * 14, w, y);
      g.stroke();
    }
  });
}

export function teksturBatu(warna = "#9aa3ad", benih = 11) {
  return kanvasTekstur(256, 256, (g, w, h) => {
    g.fillStyle = warna;
    g.fillRect(0, 0, w, h);
    const r = acak(benih);
    for (let i = 0; i < 420; i += 1) {
      bulat(g, r() * w, r() * h, 1 + r() * 3.2);
      g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.16)" : "rgba(40,40,55,0.18)";
      g.fill();
    }
    for (let i = 0; i < 8; i += 1) {
      g.strokeStyle = "rgba(50,50,70,0.28)";
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(r() * w, r() * h);
      g.lineTo(r() * w, r() * h);
      g.stroke();
    }
  });
}

export function teksturBata() {
  return kanvasTekstur(512, 512, (g, w, h) => {
    g.fillStyle = "#d9b9a3";
    g.fillRect(0, 0, w, h);
    const bh = 42;
    const bw = 92;
    for (let row = 0; row < Math.ceil(h / bh); row += 1) {
      for (let col = -1; col < Math.ceil(w / bw) + 1; col += 1) {
        const x = col * bw + (row % 2 ? bw / 2 : 0);
        const y = row * bh;
        g.fillStyle = ["#c8603f", "#d0704c", "#b9563a", "#c96a48"][(row * 7 + col * 3 + 99) % 4];
        g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
        g.fillStyle = "rgba(255,255,255,0.1)";
        g.fillRect(x + 3, y + 3, bw - 6, 4);
      }
    }
  });
}

// Tekstur planet: pita awan dan benua sederhana agar bola terlihat nyata.
export function teksturPlanet(jenis) {
  return kanvasTekstur(512, 256, (g, w, h) => {
    const r = acak(jenis.length * 17 + 3);
    if (jenis === "bumi") {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#8fd3ff");
      grad.addColorStop(0.5, "#2f86e0");
      grad.addColorStop(1, "#8fd3ff");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i += 1) {
        const cx = r() * w;
        const cy = h * (0.2 + r() * 0.6);
        g.fillStyle = r() > 0.45 ? "#5fbf6a" : "#e8d39a";
        g.beginPath();
        g.ellipse(cx, cy, 20 + r() * 42, 12 + r() * 26, r() * 3, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = "rgba(255,255,255,0.72)";
      for (let i = 0; i < 12; i += 1) {
        g.beginPath();
        g.ellipse(r() * w, h * (0.16 + r() * 0.68), 22 + r() * 40, 5 + r() * 8, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, w, 16);
      g.fillRect(0, h - 16, w, 16);
    } else if (jenis === "matahari") {
      const grad = g.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w * 0.62);
      grad.addColorStop(0, "#fff7c2");
      grad.addColorStop(0.55, "#ffd23f");
      grad.addColorStop(1, "#ff8b2c");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i += 1) {
        bulat(g, r() * w, r() * h, 2 + r() * 7);
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.35)" : "rgba(220,90,20,0.28)";
        g.fill();
      }
    } else {
      const palet = {
        merkurius: ["#9b948a", "#7c746b", "#b8b0a3"],
        venus: ["#e8c27a", "#d3a45a", "#f3ddb0"],
        mars: ["#c85a3a", "#a8472d", "#e07a5a"],
        jupiter: ["#d9a066", "#b57c4a", "#f0c998", "#e3b27a"],
        saturnus: ["#e3cf96", "#c9b27a", "#f2e3b8"],
        uranus: ["#8fe3e6", "#6cc9cf", "#b8f0f0"],
        neptunus: ["#3f5fe0", "#3450c0", "#5d80f0"],
      }[jenis] || ["#cccccc", "#aaaaaa"];
      g.fillStyle = palet[0];
      g.fillRect(0, 0, w, h);
      const pita = 14;
      for (let i = 0; i < pita; i += 1) {
        g.fillStyle = palet[(i + 1) % palet.length];
        g.globalAlpha = 0.42 + r() * 0.36;
        g.fillRect(0, (i / pita) * h, w, h / pita + 2);
      }
      g.globalAlpha = 1;
      for (let i = 0; i < 40; i += 1) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.16)" : "rgba(40,30,20,0.16)";
        g.beginPath();
        g.ellipse(r() * w, r() * h, 6 + r() * 30, 3 + r() * 6, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  });
}

export function teksturBintang() {
  return kanvasTekstur(64, 64, (g, w, h) => {
    const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.9)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(255,255,255,0.9)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(w / 2, 6);
    g.lineTo(w / 2, h - 6);
    g.moveTo(6, h / 2);
    g.lineTo(w - 6, h / 2);
    g.stroke();
  });
}

export function teksturAwanLembut() {
  return kanvasTekstur(128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.6, "rgba(255,255,255,0.6)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
}

// Tanda luar gedung: papan nama / jendela menyala.
export function teksturPapan(teks, latar = "#ffffff", warna = "#1a1a2e") {
  return kanvasTekstur(512, 160, (g, w, h) => {
    g.fillStyle = latar;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#2b2b45";
    g.lineWidth = 10;
    g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = warna;
    g.font = "bold 64px sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(teks, w / 2, h / 2 + 4);
  });
}
