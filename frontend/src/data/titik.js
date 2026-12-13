// Letak titik penanda pada model .glb. Tiap titik ditentukan dari salah satu sisi
// model (v) dan posisi pada kotak pandang 10x10 (x ke kanan, y ke bawah).
// `dalam` (0..1): bagian berada di dalam organ, diukur dari permukaan depan ke belakang.
const t = (x, y, opsi = {}) => ({ v: "depan", x, y, ...opsi });

export const titikModel = {
  "/models/heart.glb": {
    atrium: [t(3.4, 4.6, { label: "Serambi kanan" }), t(6.65, 4.3, { label: "Serambi kiri" })],
    ventrikel: [t(4.3, 6.4, { label: "Bilik kanan" }), t(6.5, 7.0, { label: "Bilik kiri" })],
    katup: [t(5.0, 4.5, { dalam: 0.4 })],
    aorta: [t(5.5, 1.85)],
    "vena-cava": [t(3.8, 2.9)],
    pulmonalis: [t(6.6, 3.0)],
  },
  "/models/brain.glb": {
    cerebrum: [t(4.2, 1.9)],
    lobus: [
      t(1.6, 3.8, { label: "Lobus frontal" }),
      t(6.3, 2.4, { label: "Lobus parietal" }),
      t(5.3, 5.8, { label: "Lobus temporal" }),
      t(8.7, 4.7, { label: "Lobus oksipital" }),
    ],
    cerebellum: [t(7.0, 7.2)],
    "batang-otak": [t(5.9, 8.3)],
  },
  "/models/eyeball.glb": {
    kornea: [t(6.4, 4.4, { v: "kiri" })],
    "iris-pupil": [t(6.95, 5.1, { v: "kiri" })],
    lensa: [t(2.7, 5.1, { dalam: 0.5 })],
    retina: [t(6.6, 5.0, { dalam: 0.5 })],
    sklera: [t(3.4, 3.4)],
    "saraf-optik": [t(9.2, 5.5)],
  },
  "/models/kidneys.glb": {
    korteks: [t(1.4, 3.8, { dalam: 0.12 })],
    medula: [t(2.2, 5.9, { dalam: 0.5 })],
    nefron: [t(8.2, 3.9, { dalam: 0.3 })],
    pelvis: [t(3.0, 4.75, { dalam: 0.5 })],
    ureter: [t(3.5, 7.3)],
  },
  "/models/intestine.glb": {
    "usus-halus": [t(4.1, 4.3)],
    vili: [t(5.6, 5.1, { dalam: 0.2 })],
    "usus-besar": [
      t(2.1, 4.6, { label: "Kolon naik" }),
      t(5.0, 2.2, { label: "Kolon melintang" }),
      t(8.1, 3.8, { label: "Kolon turun" }),
    ],
    rektum: [t(5.0, 8.3)],
  },
};
