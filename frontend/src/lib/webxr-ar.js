import * as THREE from "three";

export async function mulaiPenempatanWebXR({
  renderer,
  scene,
  model,
  overlayRoot,
  hideWhileAR = [],
  scale = 0.18,
  onEnded,
}) {
  const xr = navigator.xr;
  if (!xr?.requestSession) return null;

  const opsiSesi = {
    requiredFeatures: ["hit-test"],
    optionalFeatures: overlayRoot ? ["dom-overlay"] : [],
  };
  if (overlayRoot) opsiSesi.domOverlay = { root: overlayRoot };

  const session = await xr.requestSession("immersive-ar", opsiSesi);
  let hitTestSource;
  try {
    renderer.xr.enabled = true;
    renderer.xr.setReferenceSpaceType("local");
    await renderer.xr.setSession(session);
    const viewerSpace = await session.requestReferenceSpace("viewer");
    hitTestSource = await session.requestHitTestSource({ space: viewerSpace });
  } catch (error) {
    if (hitTestSource) hitTestSource.cancel();
    try {
      await session.end();
    } catch (endError) {
      console.error("Gagal mengakhiri sesi WebXR yang tidak berhasil dimulai.", endError);
    }
    throw error;
  }

  const parentAsal = model.parent ?? scene;
  const posisiAsal = model.position.clone();
  const skalaAsal = model.scale.clone();
  const rotasiAsal = model.rotation.clone();
  const visibilitasAsal = hideWhileAR.map((object) => object.visible);
  const penempatan = new THREE.Group();
  const reticle = new THREE.Mesh(
    new THREE.RingGeometry(0.075, 0.1, 32).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: 0xb9ff66,
      side: THREE.DoubleSide,
      depthTest: false,
    })
  );
  reticle.matrixAutoUpdate = false;
  reticle.visible = false;

  scene.remove(model);
  scene.add(penempatan, reticle);
  penempatan.add(model);
  model.position.set(0, 0, 0);
  model.scale.setScalar(scale);
  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(model);
  if (!bounds.isEmpty()) model.position.y = -bounds.min.y + 0.01;
  hideWhileAR.forEach((object) => {
    object.visible = false;
  });

  let selesai = false;
  function pulihkan() {
    if (selesai) return;
    selesai = true;
    try {
      hitTestSource.cancel();
    } catch (error) {
      console.warn("Hit-test WebXR sudah tidak aktif.", error);
    }
    scene.remove(penempatan, reticle);
    parentAsal.add(model);
    model.position.copy(posisiAsal);
    model.scale.copy(skalaAsal);
    model.rotation.copy(rotasiAsal);
    hideWhileAR.forEach((object, index) => {
      object.visible = visibilitasAsal[index];
    });
    reticle.geometry.dispose();
    reticle.material.dispose();
    onEnded?.();
  }
  session.addEventListener("end", pulihkan, { once: true });

  return {
    update(frame) {
      if (!frame || selesai) return;
      const hasil = frame.getHitTestResults(hitTestSource)[0];
      const ruang = renderer.xr.getReferenceSpace();
      const pose = hasil && ruang ? hasil.getPose(ruang) : null;
      if (!pose) {
        reticle.visible = false;
        return;
      }
      reticle.matrix.fromArray(pose.transform.matrix);
      reticle.visible = true;
    },
    place() {
      if (!reticle.visible || selesai) return false;
      penempatan.matrix.copy(reticle.matrix);
      penempatan.matrix.decompose(
        penempatan.position,
        penempatan.quaternion,
        penempatan.scale
      );
      return true;
    },
    end() {
      return session.end();
    },
  };
}
