import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import HotspotPanel from "./HotspotPanel.jsx";

// Viewer 3D bergaya proyek anatomy: model dinormalkan ke kubus FIT_SIZE,
// diletakkan di atas plinth, dengan rig cahaya hangat dan OrbitControls.
const FIT_SIZE = 3.8;
const PLINTH_Y = -2.5;
const HOME_CAMERA = new THREE.Vector3(0, 1.05, 8.2);
const HOME_TARGET = new THREE.Vector3(0, 0.02, 0);

function disposeObject(root) {
  root.traverse((child) => {
    if (!child.isMesh) return;
    child.geometry?.dispose();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((m) => {
      Object.values(m).forEach((v) => v && v.isTexture && v.dispose());
      m.dispose();
    });
  });
}

export default function ModelViewer({ url, label, hotspots = [] }) {
  const mountRef = useRef(null);
  const apiRef = useRef({});
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [modeAr, setModeAr] = useState(false);
  const [pesanAr, setPesanAr] = useState("");
  const [hotspotAktif, setHotspotAktif] = useState(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let disposed = false;
    setLoading(true);
    setError(false);
    setProgress(0);

    const lowPower = window.matchMedia("(max-width: 780px)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: !lowPower, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.domElement.setAttribute("aria-label", "Model 3D interaktif: " + label);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.copy(HOME_CAMERA);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 4.8;
    controls.maxDistance = 12;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.65;
    controls.target.copy(HOME_TARGET);

    // Cahaya
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    scene.add(new THREE.HemisphereLight(0xfff8ee, 0x33252d, 0.9));
    const key = new THREE.DirectionalLight(0xfff3e7, 3.2);
    key.position.set(4.8, 6.5, 6.8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe6ecff, 1.1);
    fill.position.set(-4.5, 1.2, 5.2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffb7a5, 1.5);
    rim.position.set(-4, 3.5, -5.5);
    scene.add(rim);

    // Plinth
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3, 2.48, 0.34, 56),
      new THREE.MeshStandardMaterial({ color: 0xead7c1, roughness: 0.78, metalness: 0 })
    );
    plinth.position.y = PLINTH_Y;
    scene.add(plinth);

    let pivot = null;
    let meshes = [];
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let turun = 0; // pembatas klik vs seret (drag)

    function saatKlik(event) {
      if (!pivot || turun > 6) return; // dianggap seret, bukan klik
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const kena = raycaster.intersectObjects(meshes, false)[0];
      if (!kena) return;

      // Cocokkan nama mesh dengan daftar hotspot dari data modul.
      const nama = (kena.object?.name ?? "").toLowerCase();
      const cari = hotspots.find((h) =>
        (h.mesh ?? "").toLowerCase() === nama ||
        nama.includes((h.mesh ?? "#").toLowerCase()) ||
        (h.mesh ?? "#").toLowerCase().includes(nama && nama.split(/[^a-z]+/)[0])
      );
      if (cari) setHotspotAktif(cari);
    }

    function saatTurun(event) {
      turun = event.clientY;
    }

    renderer.domElement.addEventListener("pointerdown", saatTurun);
    renderer.domElement.addEventListener("pointerup", saatKlik);

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      url,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = FIT_SIZE / Math.max(size.x, size.y, size.z, 0.001);
        model.scale.setScalar(scale);
        model.position.copy(center.multiplyScalar(-scale));

        pivot = new THREE.Group();
        pivot.add(model);
        pivot.rotation.set(0.05, -0.28, 0);
        let nomor = 0;
        model.traverse((child) => {
          if (!child.isMesh) return;
          meshes.push(child);
          child.frustumCulled = false;
          // Mesh tanpa nama diberi nama generik agar bisa dicocokkan ke hotspot.
          if (!child.name) child.name = `bagian-${nomor}`;
          nomor += 1;
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            if (m.isMeshStandardMaterial) {
              m.roughness = THREE.MathUtils.clamp(m.roughness ?? 0.5, 0.42, 0.62);
              m.metalness = 0;
            }
          });
        });
        pivot.scale.setScalar(0.6);
        scene.add(pivot);
        apiRef.current.intro = 0;
        setLoading(false);
      },
      (e) => {
        if (!disposed && e.total > 0) setProgress(e.loaded / e.total);
      },
      () => {
        if (!disposed) {
          setLoading(false);
          setError(true);
        }
      }
    );

    function resize() {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    let frame = 0;
    function animate() {
      frame = requestAnimationFrame(animate);
      // Animasi masuk sederhana: model membesar ke skala 1
      if (pivot && pivot.scale.x < 1) {
        const s = Math.min(1, pivot.scale.x + (1 - pivot.scale.x) * 0.12 + 0.002);
        pivot.scale.setScalar(s);
      }
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    apiRef.current = {
      controls,
      setWireframe: (on) =>
        meshes.forEach((m) => {
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mat) => (mat.wireframe = on));
        }),
      reset: () => {
        camera.position.copy(HOME_CAMERA);
        controls.target.copy(HOME_TARGET);
        controls.update();
      },
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", saatTurun);
      renderer.domElement.removeEventListener("pointerup", saatKlik);
      controls.dispose();
      if (pivot) disposeObject(pivot);
      plinth.geometry.dispose();
      plinth.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      apiRef.current = {};
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [url, label]);

  // Reset hotspot saat model berganti.
  useEffect(() => {
    setHotspotAktif(null);
  }, [url]);

  useEffect(() => {
    if (apiRef.current.controls) apiRef.current.controls.autoRotate = autoRotate;
  }, [autoRotate, loading, url]);

  useEffect(() => {
    apiRef.current.setWireframe?.(wireframe);
  }, [wireframe, loading, url]);

  // Keluar dari mode AR saat model berganti.
  useEffect(() => {
    setModeAr(false);
    setPesanAr("");
  }, [url]);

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
        className={`relative h-[440px] md:h-[520px] rounded-2xl overflow-hidden ${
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
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <p>Memuat model 3D {Math.round(progress * 100)}%</p>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 p-6 text-center">
            <p>Model 3D gagal dimuat.</p>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button className={autoRotate ? "btn-primary" : "btn-secondary"} onClick={() => setAutoRotate(!autoRotate)}>
          Putar otomatis
        </button>
        <button className={wireframe ? "btn-primary" : "btn-secondary"} onClick={() => setWireframe(!wireframe)}>
          Wireframe
        </button>
        <button className="btn-secondary" onClick={() => apiRef.current.reset?.()}>
          Atur ulang
        </button>
        <button
          type="button"
          className={modeAr ? "btn-primary" : "btn-secondary"}
          onClick={modeAr ? hentikanAr : mulaiAr}
        >
          {modeAr ? "Keluar dari AR" : "Mode AR (kamera)"}
        </button>
        <span className="text-sm">Seret untuk memutar, scroll untuk zoom, klik bagian objek untuk penjelasan.</span>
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
