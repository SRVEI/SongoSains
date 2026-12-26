import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { buatLapisanTitik, cariTitik } from "../lib/titik.js";
import { titikModel } from "../data/titik.js";
import { mulaiPenempatanWebXR } from "../lib/webxr-ar.js";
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

export default function ModelViewer({ url, label, model, hotspots = [], bagian = [], aktif = null, onPilih, arAwal = false }) {
  const [tampilTitik, setTampilTitik] = useState(true);
  const titikRef = useRef({});
  titikRef.current = { aktif, onPilih, bagian, tampil: tampilTitik };
  const overlayRef = useRef(null);
  const mountRef = useRef(null);
  const apiRef = useRef({});
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const penempatanRef = useRef(null);
  const arConfigRef = useRef(null);
  const fallbackVisRef = useRef(null);
  const arDimulaiRef = useRef(false);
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
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !lowPower, alpha: true });
    } catch {
      // WebGL tidak tersedia (perangkat lama atau dinonaktifkan di browser)
      setLoading(false);
      setError(true);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.setClearColor(0x000000, 0);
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
      new THREE.MeshStandardMaterial({ color: 0x333962, roughness: 0.78, metalness: 0 })
    );
    plinth.position.y = PLINTH_Y;
    scene.add(plinth);

    let pivot = null;
    let meshes = [];
    let lapisan = null;
    const arahBagian = {};
    let fokus = null;
    let terakhir = null;
    controls.addEventListener("start", () => (fokus = null));
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDown = null;
    function saatTekan(event) {
      if (penempatanRef.current) {
        event.preventDefault();
        event.stopPropagation();
        penempatanRef.current.place();
        pointerDown = null;
        return;
      }
      if (event.button !== 0) return;
      pointerDown = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }

    function saatKlik(event) {
      if (!pivot || !pointerDown || pointerDown.id !== event.pointerId) return;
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

    function saatBatal() {
      pointerDown = null;
    }

    renderer.domElement.addEventListener("pointerdown", saatTekan);
    renderer.domElement.addEventListener("pointerup", saatKlik);
    renderer.domElement.addEventListener("pointercancel", saatBatal);

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      url,
      (gltf) => {
        if (disposed) return;
        const obj = gltf.scene;
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = FIT_SIZE / Math.max(size.x, size.y, size.z, 0.001);
        obj.scale.setScalar(scale);
        obj.position.copy(center.multiplyScalar(-scale));

        pivot = new THREE.Group();
        pivot.add(obj);
        pivot.rotation.set(0.05, -0.28, 0);
        let nomor = 0;
        obj.traverse((child) => {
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

        const daftar = [];
        titikRef.current.bagian.forEach((b, i) => {
          (titikModel[model]?.[b.id] || []).forEach((a) => {
            const hasil = cariTitik(pivot, meshes, a);
            if (!hasil) return;
            arahBagian[b.id] ??= hasil.arah;
            const p = new THREE.Vector3();
            const n = new THREE.Vector3();
            daftar.push({
              id: b.id,
              nomor: i + 1,
              nama: a.label || b.nama,
              dalam: Boolean(a.dalam),
              dunia: (v) => pivot.localToWorld(v.copy(hasil.pos)),
              hadap: hasil.normal
                ? (cam) => {
                    n.copy(hasil.normal).applyQuaternion(pivot.quaternion);
                    return n.dot(p.copy(cam.position).sub(pivot.localToWorld(hasil.pos.clone()))) > 0;
                  }
                : null,
            });
          });
        });
        lapisan = buatLapisanTitik(container, daftar, (id) => titikRef.current.onPilih?.(id));

        pivot.scale.setScalar(0.6);
        scene.add(pivot);
        if (arConfigRef.current) arConfigRef.current.model = pivot;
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

    renderer.setAnimationLoop((_, xrFrame) => {
      // Animasi masuk sederhana: model membesar ke skala 1
      if (!penempatanRef.current && pivot && pivot.scale.x < 1) {
        const s = Math.min(1, pivot.scale.x + (1 - pivot.scale.x) * 0.12 + 0.002);
        pivot.scale.setScalar(s);
      }
      // Saat bagian dipilih, kamera berputar ke sisi tempat bagian itu berada.
      const { aktif: id, tampil } = titikRef.current;
      if (id !== terakhir) {
        terakhir = id;
        fokus = arahBagian[id] || null;
      }
      controls.autoRotate = apiRef.current.autoRotate !== false && !id;
      if (fokus && !penempatanRef.current) {
        const jarak = camera.position.clone().sub(controls.target);
        const arah = jarak.clone().normalize();
        const putar = new THREE.Quaternion().setFromUnitVectors(arah, fokus);
        jarak.applyQuaternion(new THREE.Quaternion().slerp(putar, 0.12));
        camera.position.copy(controls.target).add(jarak);
        if (arah.angleTo(fokus) < 0.02) fokus = null;
      }
      penempatanRef.current?.update(xrFrame);
      if (!penempatanRef.current) controls.update();
      renderer.render(scene, camera);
      lapisan?.perbarui(camera, id, tampil);
    });
    arConfigRef.current = {
      renderer,
      scene,
      model: pivot,
      controls,
      hideWhileAR: [plinth],
    };

    apiRef.current = {
      autoRotate: apiRef.current.autoRotate,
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
      renderer.setAnimationLoop(null);
      const penempatanAktif = penempatanRef.current;
      penempatanRef.current = null;
      if (penempatanAktif) {
        penempatanAktif.end().catch((endError) => {
          console.error("Gagal mengakhiri sesi AR saat viewer ditutup.", endError);
        });
      }
      arConfigRef.current = null;
      fallbackVisRef.current = null;
      ro.disconnect();
      lapisan?.hapus();
      renderer.domElement.removeEventListener("pointerdown", saatTekan);
      renderer.domElement.removeEventListener("pointerup", saatKlik);
      renderer.domElement.removeEventListener("pointercancel", saatBatal);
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
  }, [url, label, model]);

  // Reset hotspot saat model berganti.
  useEffect(() => {
    setHotspotAktif(null);
  }, [url]);

  useEffect(() => {
    arDimulaiRef.current = false;
  }, [url]);

  useEffect(() => {
    if (arAwal && !loading && !error && !arDimulaiRef.current) {
      arDimulaiRef.current = true;
      mulaiAr();
    }
  }, [arAwal, loading, error, url]);

  useEffect(() => {
    apiRef.current.autoRotate = autoRotate;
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
    let errorWebXR = null;
    const konfigurasi = arConfigRef.current;
    if (!konfigurasi?.model) {
      setPesanAr("Model 3D belum siap untuk AR.");
      return;
    }
    try {
      const penempatan = await mulaiPenempatanWebXR({
        ...konfigurasi,
        overlayRoot: overlayRef.current,
        scale: 0.18,
        onEnded: () => {
          penempatanRef.current = null;
          konfigurasi.controls.enabled = true;
          konfigurasi.controls.autoRotate = autoRotate;
          setArPermukaan(false);
          setModeAr(false);
          setPesanAr("");
        },
      });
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

    let stream;
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("akses kamera tidak didukung");
      }
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (!videoRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        if (streamRef.current === stream) streamRef.current = null;
        return;
      }
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      fallbackVisRef.current = konfigurasi.hideWhileAR.map((object) => object.visible);
      konfigurasi.hideWhileAR.forEach((object) => {
        object.visible = false;
      });
      setArPermukaan(false);
      setModeAr(true);
      setPesanAr(
        "AR permukaan tidak tersedia pada browser ini. Kamera hanya menjadi latar; objek tidak terlacak atau terikat pada permukaan."
      );
    } catch (error) {
      stream?.getTracks().forEach((track) => track.stop());
      if (streamRef.current === stream) streamRef.current = null;
      if (videoRef.current) {
        if (videoRef.current.srcObject === stream) videoRef.current.srcObject = null;
        const detail = errorWebXR ? ` AR permukaan: ${errorWebXR.message}.` : "";
        setPesanAr(
          `${detail} Kamera tidak tersedia atau izinnya ditolak. Gunakan mode 3D atau browser/perangkat dengan WebXR AR.`
        );
      }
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
    if (fallbackVisRef.current) {
      arConfigRef.current?.hideWhileAR.forEach((object, index) => {
        object.visible = fallbackVisRef.current[index];
      });
      fallbackVisRef.current = null;
    }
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
        className={`relative h-[440px] md:h-[520px] rounded-2xl overflow-hidden ${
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
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/70">
            <p>Memuat model 3D {Math.round(progress * 100)}%</p>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/80 p-6 text-center">
            <p>Model 3D gagal dimuat.</p>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button className={autoRotate ? "btn-primary" : "btn-secondary"} disabled={modeAr} onClick={() => setAutoRotate(!autoRotate)}>
          Putar otomatis
        </button>
        <button className={wireframe ? "btn-primary" : "btn-secondary"} disabled={modeAr} onClick={() => setWireframe(!wireframe)}>
          Wireframe
        </button>
        <button className={tampilTitik ? "btn-primary" : "btn-secondary"} disabled={modeAr} onClick={() => setTampilTitik(!tampilTitik)}>
          Titik penanda
        </button>
        <button className="btn-secondary" disabled={modeAr} onClick={() => apiRef.current.reset?.()}>
          Atur ulang
        </button>
        <button
          type="button"
          className={modeAr ? "btn-primary" : "btn-secondary"}
          disabled={loading || error}
          onClick={modeAr ? hentikanAr : mulaiAr}
        >
          {modeAr ? "Keluar dari AR" : "Coba AR"}
        </button>
        <span className="text-sm">
          {modeAr
            ? "Ketuk permukaan yang terdeteksi untuk meletakkan atau memindahkan model."
            : "Seret untuk memutar, scroll untuk zoom, klik bagian objek untuk penjelasan."}
        </span>
      </div>
      {pesanAr && (
        <p role="status" className="mt-3 rounded-2xl border border-line bg-raised p-3 text-sm">
          {pesanAr}
        </p>
      )}
      {hotspotAktif && (
        <HotspotPanel hotspot={hotspotAktif} onClose={() => setHotspotAktif(null)} />
      )}
    </div>
  );
}
