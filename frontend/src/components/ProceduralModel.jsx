import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buatLapisanTitik } from "../lib/titik.js";

// Model 3D dibuat lewat kode (tanpa file .glb): "tata-surya" dan "atom".
const PLANET = [
  { nama: "Merkurius", r: 0.18, jarak: 2.2, warna: 0xa8a29e, kec: 1.6 },
  { nama: "Venus", r: 0.28, jarak: 3.1, warna: 0xe6c27a, kec: 1.2 },
  { nama: "Bumi", r: 0.3, jarak: 4.1, warna: 0x3b82f6, kec: 1.0 },
  { nama: "Mars", r: 0.22, jarak: 5.0, warna: 0xdc5b3a, kec: 0.8 },
  { nama: "Jupiter", r: 0.7, jarak: 6.6, warna: 0xd9a066, kec: 0.45 },
  { nama: "Saturnus", r: 0.6, jarak: 8.3, warna: 0xe8d8a0, kec: 0.34, cincin: true },
  { nama: "Uranus", r: 0.4, jarak: 9.7, warna: 0x7fdbe0, kec: 0.24 },
  { nama: "Neptunus", r: 0.38, jarak: 10.9, warna: 0x3f5fe0, kec: 0.19 },
];

function bangunTataSurya(scene, anim) {
  const matahari = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd23f })
  );
  scene.add(matahari);
  const objek = { matahari: [matahari] };
  scene.add(new THREE.PointLight(0xffffff, 450, 0, 2));
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  PLANET.forEach((p, i) => {
    const orbit = new THREE.Mesh(
      new THREE.RingGeometry(p.jarak - 0.012, p.jarak + 0.012, 128),
      new THREE.MeshBasicMaterial({ color: 0x888888, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
    );
    orbit.rotation.x = Math.PI / 2;
    scene.add(orbit);

    const pivot = new THREE.Group();
    const bola = new THREE.Mesh(
      new THREE.SphereGeometry(p.r, 24, 24),
      new THREE.MeshStandardMaterial({ color: p.warna, roughness: 0.8 })
    );
    bola.position.x = p.jarak;
    pivot.add(bola);
    objek[p.nama.toLowerCase()] = [bola];
    if (p.cincin) {
      const c = new THREE.Mesh(
        new THREE.RingGeometry(p.r * 1.4, p.r * 2.2, 64),
        new THREE.MeshBasicMaterial({ color: 0xcdb98a, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
      );
      c.rotation.x = Math.PI / 2.4;
      c.position.x = p.jarak;
      pivot.add(c);
    }
    pivot.rotation.y = i * 0.9;
    scene.add(pivot);
    anim.push((dt) => {
      pivot.rotation.y += dt * p.kec * 0.35;
      bola.rotation.y += dt * 0.8;
    });
  });
  anim.push((dt) => (matahari.rotation.y += dt * 0.2));
  return { jarak: 20, tinggi: 9, objek };
}

function bangunAtom(scene, anim) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const lampu = new THREE.DirectionalLight(0xffffff, 2.2);
  lampu.position.set(4, 6, 6);
  scene.add(lampu);

  const inti = new THREE.Group();
  const proton = [];
  const neutron = [];
  const semuaE = [];
  const kulitE = [[], []];
  const geo = new THREE.SphereGeometry(0.28, 20, 20);
  const mp = new THREE.MeshStandardMaterial({ color: 0xe5484d, roughness: 0.5 });
  const mn = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.5 });
  const letak = [[0, 0, 0], [0.3, 0.1, 0.1], [-0.2, 0.25, 0.1], [0.05, -0.28, 0.2], [-0.2, -0.1, -0.25], [0.2, 0.15, -0.25]];
  letak.forEach((p, i) => {
    const b = new THREE.Mesh(geo, i % 2 ? mn : mp);
    b.position.set(...p);
    inti.add(b);
    (i % 2 ? neutron : proton).push(b);
  });
  scene.add(inti);

  const lintasanKulit = [];
  const kulit = [{ r: 2.2, n: 2 }, { r: 3.6, n: 4 }];
  kulit.forEach((k, ki) => {
    const grup = new THREE.Group();
    grup.rotation.set(ki * 0.9, 0, ki * 0.5);
    const lintasan = new THREE.Mesh(
      new THREE.RingGeometry(k.r - 0.02, k.r + 0.02, 96),
      new THREE.MeshBasicMaterial({ color: 0x777777, side: THREE.DoubleSide })
    );
    lintasan.rotation.x = Math.PI / 2;
    grup.add(lintasan);
    const sudut = [];
    for (let i = 0; i < k.n; i++) {
      const e = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 })
      );
      grup.add(e);
      semuaE.push(e);
      kulitE[ki].push(e);
      sudut.push({ e, a: (i / k.n) * Math.PI * 2 });
    }
    scene.add(grup);
    // Titik tetap pada lintasan untuk penanda kulit.
    const penanda = new THREE.Object3D();
    penanda.position.set(-k.r * 0.7, 0, k.r * 0.714);
    grup.add(penanda);
    lintasanKulit.push(penanda);
    anim.push((dt) =>
      sudut.forEach((s) => {
        s.a += dt * (1.6 - ki * 0.5);
        s.e.position.set(Math.cos(s.a) * k.r, 0, Math.sin(s.a) * k.r);
      })
    );
  });
  return {
    jarak: 10,
    tinggi: 2.5,
    // Acuan titik penanda; bagian inti digeser agar tidak bertumpuk.
    titik: {
      inti: { o: inti, dy: -55 },
      proton: { o: proton[0], dx: -55, dy: 20 },
      neutron: { o: neutron[0], dx: 55, dy: 20 },
      kulit1: { o: lintasanKulit[0] },
      kulit2: { o: lintasanKulit[1] },
      elektron: { o: semuaE[2] },
    },
    objek: { inti: [...proton, ...neutron], proton, neutron, kulit1: kulitE[0], kulit2: kulitE[1], elektron: semuaE },
  };
}

const PEMBANGUN = { "tata-surya": bangunTataSurya, atom: bangunAtom };
const KETERANGAN = {
  "tata-surya": "Delapan planet mengorbit Matahari. Skala jarak dan ukuran disederhanakan.",
  atom: "Inti (proton merah, neutron abu-abu) dikelilingi elektron biru pada kulit atom.",
};

export default function ProceduralModel({ kind, label, bagian = [], aktif = null, onPilih }) {
  const sorot = aktif;
  const [tampilTitik, setTampilTitik] = useState(true);
  const titikRef = useRef({});
  titikRef.current = { aktif, onPilih, bagian, tampil: tampilTitik };
  const objekRef = useRef({});
  const mountRef = useRef(null);
  const [error, setError] = useState(false);
  const [jalan, setJalan] = useState(true);
  const jalanRef = useRef(true);
  jalanRef.current = jalan;

  useEffect(() => {
    const container = mountRef.current;
    const bangun = PEMBANGUN[kind];
    if (!container || !bangun) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setError(true);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-label", "Model 3D interaktif: " + label);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    const anim = [];
    const pos = bangun(scene, anim);
    objekRef.current = pos.objek || {};
    camera.position.set(0, pos.tinggi, pos.jarak);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 4;
    controls.maxDistance = 40;

    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const daftar = titikRef.current.bagian.flatMap((b, i) => {
      const t = pos.titik?.[b.id] || (pos.objek[b.id] && { o: pos.objek[b.id][0], dy: -26 });
      if (!t) return [];
      return [{ id: b.id, nomor: i + 1, nama: b.nama, dx: t.dx, dy: t.dy, dunia: (v) => t.o.getWorldPosition(v) }];
    });
    const lapisan = buatLapisanTitik(container, daftar, (id) => titikRef.current.onPilih?.(id));

    const clock = new THREE.Clock();
    let frame = 0;
    const loop = () => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (jalanRef.current) anim.forEach((f) => f(dt));
      controls.update();
      renderer.render(scene, camera);
      lapisan.perbarui(camera, titikRef.current.aktif, titikRef.current.tampil);
    };
    loop();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      lapisan.hapus();
      controls.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [kind, label]);

  // Sorot bagian terpilih: perbesar dan beri cahaya sendiri pada objeknya.
  useEffect(() => {
    const semua = Object.values(objekRef.current).flat();
    semua.forEach((o) => {
      o.scale.setScalar(1);
      if (o.material && o.material.emissive) o.material.emissiveIntensity = 0;
    });
    (objekRef.current[sorot] || []).forEach((o) => {
      o.scale.setScalar(1.7);
      if (o.material && o.material.emissive) {
        o.material.emissive.setHex(0xffffff);
        o.material.emissiveIntensity = 0.55;
      }
    });
  }, [sorot, kind, label]);

  return (
    <div>
      <div className="relative h-[440px] md:h-[520px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#0b0d1a] to-[#1b1f3a]">
        <div ref={mountRef} className="absolute inset-0" />
        {error && (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-white">
            <p>Model 3D gagal dimuat. Pastikan WebGL aktif di browser.</p>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button className={jalan ? "btn-primary" : "btn-secondary"} onClick={() => setJalan(!jalan)}>
          {jalan ? "Jeda animasi" : "Putar animasi"}
        </button>
        <button className={tampilTitik ? "btn-primary" : "btn-secondary"} onClick={() => setTampilTitik(!tampilTitik)}>
          Titik penanda
        </button>
        <span className="text-sm">{KETERANGAN[kind]} Seret untuk memutar, scroll untuk zoom.</span>
      </div>
    </div>
  );
}
