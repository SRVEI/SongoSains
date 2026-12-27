import * as THREE from "three";
import { buatLatar, buatOrang, buatObjekKucing } from "./kartun-dunia.js";

// Panggung kartun 3D: memetakan jenis tokoh (osn-adegan-preset.js) ke
// penampilan manusia kartun yang nyata (baju, rambut, aksesori), lalu
// menempatkan mereka di dunia sesuai latar dan aksinya.

export const PENAMPILAN = {
  rani: { nama: "Rani", baju: "#22b8e6", celana: "#33415c", kulit: "#f7c9a3", rambut: "hitam", gaya: "ponytail" },
  bima: { nama: "Bima", baju: "#e65a3c", celana: "#2f3a52", kulit: "#d9a377", rambut: "hitam", gaya: "topiBiru" },
  nenek: { nama: "Nenek", baju: "#b06ad8", celana: "#5c4a7a", kulit: "#e8bf9a", rambut: "uban", gaya: "konde" },
  pakguru: { nama: "Pak Guru", baju: "#2f9a6d", celana: "#3a3f5c", kulit: "#c98e62", rambut: "hitam", gaya: "pendek", kacamata: true },
  dokter: { nama: "Dokter", baju: "#f5f5fb", celana: "#2f7fd0", kulit: "#f0c39a", rambut: "coklat", gaya: "dokter" },
  ilmuwan: { nama: "Ilmuwan", baju: "#6a5fd8", celana: "#3a3f5c", kulit: "#f0c39a", rambut: "coklat", gaya: "rambutLiar" },
  astronot: { nama: "Astronot", baju: "#f2f2fa", celana: "#d7dce6", kulit: "#f0c39a", rambut: "hitam", gaya: "helm" },
  petani: { nama: "Petani", baju: "#c9302c", celana: "#5a4a3a", kulit: "#d9a377", rambut: "hitam", gaya: "topiCaping" },
  nelayan: { nama: "Nelayan", baju: "#3b7dd8", celana: "#33415c", kulit: "#c98e62", rambut: "hitam", gaya: "topiBiru" },
  programer: { nama: "Programer", baju: "#8a5fd8", celana: "#2b2b3a", kulit: "#f0c39a", rambut: "coklat", gaya: "headset" },
  robot: { nama: "Robot", baju: "#c7ccd6", celana: "#9aa0a8", kulit: "#c7ccd6", rambut: "hitam", gaya: "antena", robot: true },
  kucing: { nama: "Kucing", kucing: true },
};

// Pemetaan aksi tokoh 1-per-aksi ke gerak manusia kartun.
function aksiUntuk(namaTokoh, aksi) {
  if (aksi) return aksi;
  // Bila adegan tidak punya aksi, tetapkan gerak yang masuk akal.
  if (namaTokoh === "pakguru" || namaTokoh === "ilmuwan") return "menunjuk";
  if (namaTokoh === "bima" || namaTokoh === "rani") return "idle";
  return "idle";
}

// Posisi tokoh di dunia menurut latar (x mendekati kamera di z=0).
const POSISI_TOKOH = {
  "luar-angkasa": [[-7.5, 4.5, 2], [7.5, 4.5, 2]],
  default: [[-4.4, 0, 3.2], [4.4, 0, 3.2]],
};
// Skala manusia kartun: sedikit diperbesar agar wajah dan gerak jelas di layar.
const SKALA_TOKOH = { "luar-angkasa": 1.1, default: 1.22 };

export function buatPanggung(scene) {
  let latar = null;
  let latarId = null;
  let tokoh = [];
  let waktu = 0;
  let update = () => { };
  let fokus = "tengah"; // sudut kamera: tengah | langit | kiri | kanan | dekat
  let pembicara = null; // id tokoh yang sedang bicara

  // Tandai tokoh yang sedang bicara agar mulutnya bergerak dan dia yang diarahkan.
  function bicara(siapa) {
    pembicara = siapa || null;
    tokoh.forEach((t) => {
      if (t.root.userData.bicara) t.root.userData.bicara(t.jenis === pembicara ? 1 : 0);
    });
  }

  // Sinkronkan dunia dengan satu adegan (latar, tokoh, aksi, sudut).
  function pasang(adegan) {
    const id = adegan.latar || "sekolah";
    if (latarId !== id) {
      if (latar) scene.remove(latar);
      latar = buatLatar(id);
      latarId = id;
      scene.add(latar);
    }
    // Bersihkan tokoh lama
    tokoh.forEach((t) => scene.remove(t.root));
    tokoh = [];
    pembicara = null;
    const daftar = (adegan.tokoh || []).slice(0, 2);
    const posisi = POSISI_TOKOH[id] || POSISI_TOKOH.default;
    daftar.forEach((jenis, i) => {
      const tampil = PENAMPILAN[jenis] || PENAMPILAN.rani;
      const pos = posisi[i] || posisi[0];
      const luarAngkasa = id === "luar-angkasa";
      let root;
      if (tampil.kucing) {
        root = buatObjekKucing();
      } else {
        root = buatOrang({
          ...tampil,
          skala: SKALA_TOKOH[id] || SKALA_TOKOH.default,
          fase: i * 1.7,
          suara: true,
        });
      }
      root.position.set(pos[0], pos[1], pos[2]);
      root.rotation.y = i === 0 ? 0.28 : -0.28;
      if (root.userData.set) root.userData.set(aksiUntuk(jenis, adegan.aksi));
      if (root.userData.bicara) root.userData.bicara(0);
      scene.add(root);
      tokoh.push({ jenis, root, posisi: pos, sisi: i, aksi: adegan.aksi, melayang: luarAngkasa });
    });
    // Aksi "berjalan": kali ini turun ke gerak langkah sungguhan.
    // (Tetap di update agar bisa bergerak bolak-balik di panggung.)

    // Fokus kamera mengikuti latar/aksi.
    if (id === "luar-angkasa") fokus = "langit";
    else if (id === "sekolah" && daftar.some((t) => t === "pakguru")) fokus = "kanan";
    else if (daftar.some((t) => t === "ilmuwan" || t === "dokter")) fokus = "dekat";
    else fokus = "tengah";

    cariUpdate();
  }

  function cariUpdate() {
    const latarUpdate = latar?.userData.update || (() => { });
    update = (dt, elapsed) => {
      waktu = elapsed;
      latarUpdate(elapsed);
      tokoh.forEach((t) => {
        const u = t.root.userData.update;
        if (u) u(elapsed);
        // Di luar angkasa, astronot melayang pelan tanpa gravitasi.
        if (t.melayang) {
          t.root.position.y = t.posisi[1] + Math.sin(elapsed * 0.7 + t.sisi * 1.4) * 0.35;
          t.root.rotation.z = Math.sin(elapsed * 0.5 + t.sisi) * 0.12;
        }
        // Aksi "berjalan": berjalan pelan di panggung, berbalik di ujung.
        if (t.aksi === "berjalan") {
          const arah = t.sisi === 0 ? 1 : -1;
          const x = t.posisi[0] + Math.sin(elapsed * 0.6 + t.sisi * 2) * 2.2 * arah;
          t.root.position.x = x;
          const jalan = Math.cos(elapsed * 0.6 + t.sisi * 2) * arah >= 0 ? 1 : -1;
          t.root.rotation.y = jalan > 0 ? 0.9 : -0.9;
          if (t.root.userData.set) t.root.userData.set("berjalan");
        }
      });
      void dt;
    };
  }

  function sudutKamera(now, kamera, target) {
    // Kamera berayun halus seperti operator kamera sungguhan.
    const ayun = Math.sin(now * 0.35) * 0.5;
    const ayun2 = Math.sin(now * 0.23 + 1) * 0.35;
    let pos;
    let lihat;
    if (fokus === "langit") {
      pos = new THREE.Vector3(ayun * 1.8, 6.2 + ayun2, 24);
      lihat = new THREE.Vector3(0, 2.0, 0);
    } else if (fokus === "dekat") {
      pos = new THREE.Vector3(ayun * 1.2, 2.9 + ayun2 * 0.35, 10.2);
      lihat = new THREE.Vector3(0, 1.95, 0);
    } else if (fokus === "kanan") {
      pos = new THREE.Vector3(0.9 + ayun * 1.1, 2.7 + ayun2 * 0.3, 10.8);
      lihat = new THREE.Vector3(0.8, 1.95, 0);
    } else {
      pos = new THREE.Vector3(ayun * 1.1, 2.6 + ayun2 * 0.3, 11.2);
      lihat = new THREE.Vector3(0, 1.95, 0);
    }
    kamera.position.lerp(pos, 0.045);
    target.lerp(lihat, 0.045);
    kamera.lookAt(target);
  }

  return {
    pasang,
    bicara,
    tik: (dt, elapsed) => update(dt, elapsed),
    sudutKamera,
  };
}
