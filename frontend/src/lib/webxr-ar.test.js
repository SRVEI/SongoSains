import assert from "node:assert/strict";
import { test } from "node:test";
import * as THREE from "three";
import { mulaiPenempatanWebXR } from "./webxr-ar.js";

function setNavigator(value) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value,
  });
  return () => {
    if (descriptor) Object.defineProperty(globalThis, "navigator", descriptor);
    else delete globalThis.navigator;
  };
}

test("returns null when WebXR is unavailable", async () => {
  const pulihkanNavigator = setNavigator({});
  try {
    assert.equal(
      await mulaiPenempatanWebXR({
        renderer: {},
        scene: new THREE.Scene(),
        model: new THREE.Group(),
      }),
      null
    );
  } finally {
    pulihkanNavigator();
  }
});

test("places on a hit-tested surface and restores the viewer when the session ends", async () => {
  let dibatalkan = false;
  const session = new EventTarget();
  session.requestReferenceSpace = async () => ({});
  session.requestHitTestSource = async () => ({
    cancel() {
      dibatalkan = true;
    },
  });
  session.end = async () => {
    session.dispatchEvent(new Event("end"));
  };
  const pulihkanNavigator = setNavigator({
    xr: {
      async requestSession() {
        return session;
      },
    },
  });
  const scene = new THREE.Scene();
  const model = new THREE.Group();
  model.add(
    new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial())
  );
  model.position.set(0.1, 0.3, 0.2);
  model.scale.setScalar(1.5);
  model.rotation.y = 0.25;
  scene.add(model);
  const panggung = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.2, 2),
    new THREE.MeshBasicMaterial()
  );
  scene.add(panggung);
  const renderer = {
    xr: {
      enabled: false,
      setReferenceSpaceType() {},
      async setSession() {},
      getReferenceSpace() {
        return {};
      },
    },
  };

  try {
    const penempatan = await mulaiPenempatanWebXR({
      renderer,
      scene,
      model,
      hideWhileAR: [panggung],
      scale: 0.5,
    });
    assert.equal(renderer.xr.enabled, true);
    assert.equal(model.scale.x, 0.5);
    assert.equal(panggung.visible, false);
    assert.equal(penempatan.place(), false);

    const matriks = new THREE.Matrix4().makeTranslation(1, 0, -2).toArray();
    penempatan.update({
      getHitTestResults() {
        return [
          {
            getPose() {
              return { transform: { matrix: matriks } };
            },
          },
        ];
      },
    });
    assert.equal(penempatan.place(), true);
    assert.deepEqual(
      scene.children.find((child) => child.isGroup)?.position.toArray(),
      [1, 0, -2]
    );

    await penempatan.end();
    assert.equal(model.parent, scene);
    assert.deepEqual(model.position.toArray(), [0.1, 0.3, 0.2]);
    assert.equal(model.scale.x, 1.5);
    assert.equal(model.rotation.y, 0.25);
    assert.equal(panggung.visible, true);
    assert.equal(dibatalkan, true);
  } finally {
    pulihkanNavigator();
  }
});
