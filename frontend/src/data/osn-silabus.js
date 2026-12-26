import { useEffect, useState } from "react";
import { silabusSmp } from "./osn-smp.js";
import { silabusSmaIpa } from "./osn-sma-ipa.js";
import { silabusSmaIps } from "./osn-sma-ips.js";
import { silabusSmaAstronomi } from "./osn-sma-astronomi.js";
import { silabusSmaBiologi } from "./osn-sma-biologi.js";
import { narasiOsn } from "./osn-narasi.js";
import { presetUntuk } from "./osn-preset.js";
import { soalTambahanUntuk } from "./osn-tryout-tambahan.js";
import { soalModelLombaUntuk } from "./osn-tryout-model-lomba.js";

// Detail konsep dimuat per bidang agar pengguna tidak mengunduh seluruh konten OSN sekaligus.
const pemuatDetail = {
  smp: {
    matematika: () => import("./osn-detail/smp-matematika.js").then((m) => m.detailSmpMatematika),
    ipa: () => import("./osn-detail/smp-ipa.js").then((m) => m.detailSmpIpa),
    ips: () => import("./osn-detail/smp-ips.js").then((m) => m.detailSmpIps),
  },
  sma: {
    matematika: () => import("./osn-detail/sma-matematika.js").then((m) => m.detailSmaMatematika),
    fisika: () => import("./osn-detail/sma-fisika.js").then((m) => m.detailSmaFisika),
    kimia: () => import("./osn-detail/sma-kimia.js").then((m) => m.detailSmaKimia),
    informatika: () => import("./osn-detail/sma-informatika.js").then((m) => m.detailSmaInformatika),
    biologi: () => import("./osn-detail/sma-biologi.js").then((m) => m.detailSmaBiologi),
    astronomi: () => import("./osn-detail/sma-astronomi.js").then((m) => m.detailSmaAstronomi),
    ekonomi: () => import("./osn-detail/sma-ekonomi.js").then((m) => m.detailSmaEkonomi),
    kebumian: () => import("./osn-detail/sma-kebumian.js").then((m) => m.detailSmaKebumian),
    geografi: () => import("./osn-detail/sma-geografi.js").then((m) => m.detailSmaGeografi),
  },
};

const detailRequests = new Map();

// Narasi, subtitle, dialog "Kok Bisa", dan hotspot AR/3D per modul.
// Modul tanpa isi tambahan tetap mendapat penjelasan hotspot default
// bawaan Concept3D sesuai preset visualnya.
// Sisipkan narasi, dialog, dan hotspot dari osn-narasi.js, lalu timpa preset
// AR/3D dengan visual unik per bab (osn-preset.js) agar tidak semua modul
// memakai grafik/peta generik yang sama. Modul dengan model .glb tetap
// memakai modelnya, preset hanya mengganti visual prosedural.
// Sisipkan penjelasan lengkap + contoh soal ke setiap konsep inti berdasarkan
// istilahnya, agar kartu konsep bisa dibuka menjadi uraian yang detail.
function lengkapiPoin(modul, detailBidang) {
  const detailModul = detailBidang?.[modul.slug];
  if (!detailModul || !Array.isArray(modul.poin)) return modul;

  return {
    ...modul,
    poin: modul.poin.map((poin) => {
      const detail = detailModul[poin.istilah];
      return detail ? { ...poin, ...detail } : poin;
    }),
  };
}

function lengkapiModul(silabus, jenjang, bidang, detailBidang = null) {
  return silabus.map((modul) => {
    const ekstra = narasiOsn[jenjang]?.[bidang]?.[modul.slug] ?? {};
    const preset = presetUntuk(jenjang, bidang, modul.slug);
    const lengkap = detailBidang ? lengkapiPoin(modul, detailBidang) : modul;
    // Soal tryout ditulis apa adanya mengikuti model soal lomba: stimulus
    // hanya bila soal memang membutuhkannya dan terintegrasi dengan data
    // soal — tidak lagi disisipi cerita pembuka generik yang tidak terkait
    // isi soal (model lama yang tidak menyerupai naskah lomba).
    const hasil = { ...lengkap, ...ekstra, ...(preset && !modul.model3d ? { ar: preset } : {}) };
    // Soal tambahan: konteks cerita digabung ke awal teks soal.
    const soalTambahan = soalTambahanUntuk(jenjang, bidang, modul.slug).map((soal) => ({
      ...soal,
      konteks: undefined,
      tanya: `${soal.konteks} ${soal.tanya}`,
    }));
    // Soal latihan model lomba (stimulus bersama, Benar/Salah, pilihan
    // jamak, uraian, pemrograman) dari osn-tryout-model-lomba.js.
    const soalModelLomba = soalModelLombaUntuk(jenjang, bidang, modul.slug);
    return {
      ...hasil,
      ...(soalTambahan.length ? { soalTambahan } : {}),
      ...(soalModelLomba.length ? { soalModelLomba } : {}),
    };
  });
}

function adaKonten(nilai) {
  if (Array.isArray(nilai)) return nilai.length > 0;
  if (typeof nilai === "string") return nilai.trim().length > 0;
  return nilai != null;
}

function gabungkanModul(modul, lokal) {
  const hasil = { ...lokal, ...modul };
  const bidangKonten = [
    "judul",
    "ringkas",
    "poin",
    "rumus",
    "tryout",
    "soalTambahan",
    "soalModelLomba",
    "video",
    "ar",
    "model3d",
    "asset3d",
    "assetLabel",
    "hotspots",
    "narasi",
    "adegan",
    "dialog",
    "dialogJudul",
  ];

  bidangKonten.forEach((bidang) => {
    if (!adaKonten(modul[bidang]) && adaKonten(lokal?.[bidang])) {
      hasil[bidang] = lokal[bidang];
    }
  });

  // Server lama mungkin belum menyimpan detail konsep; lengkapi dari data lokal
  // agar tombol "Buka penjelasan lengkap" tetap berisi uraian dan contoh soal.
  if (Array.isArray(hasil.poin) && Array.isArray(lokal?.poin)) {
    const petaLokal = new Map(lokal.poin.map((poin) => [poin.istilah, poin]));
    hasil.poin = hasil.poin.map((poin) => {
      const lokalPoin = petaLokal.get(poin.istilah);
      if (!lokalPoin) return poin;
      return {
        ...poin,
        detail: poin.detail || lokalPoin.detail,
        contohSoal: poin.contohSoal || lokalPoin.contohSoal,
      };
    });
  }

  return hasil;
}

export const osnSilabus = {
  smp: Object.fromEntries(
    Object.entries(silabusSmp).map(([bidang, daftar]) => [bidang, lengkapiModul(daftar, "smp", bidang)])
  ),
  sma: Object.fromEntries(
    Object.entries({
      ...silabusSmaIpa,
      ...silabusSmaIps,
      ...silabusSmaBiologi,
      ...silabusSmaAstronomi,
    }).map(([bidang, daftar]) => [bidang, lengkapiModul(daftar, "sma", bidang)])
  ),
};

// Versi aktif: diperbarui dari API dan detail bidang yang diminta pengguna.
let silabusAktif = osnSilabus;

export function muatDetailBidang(jenjang, bidang) {
  const pemuat = pemuatDetail[jenjang]?.[bidang];
  if (!pemuat || !silabusAktif[jenjang]?.[bidang]) {
    return Promise.resolve(silabusAktif);
  }

  const kunci = `${jenjang}/${bidang}`;
  if (!detailRequests.has(kunci)) {
    const request = pemuat().then((detailBidang) => {
      const daftar = silabusAktif[jenjang]?.[bidang] ?? [];
      silabusAktif[jenjang][bidang] = daftar.map((modul) =>
        lengkapiPoin(modul, detailBidang)
      );
      return silabusAktif;
    });
    detailRequests.set(kunci, request);
    request.catch(() => detailRequests.delete(kunci));
  }

  return detailRequests.get(kunci);
}

// Dipakai oleh tes konten untuk memvalidasi semua detail tanpa mengubah strategi
// pemuatan aplikasi produksi yang hanya mengambil bidang yang sedang dibuka.
export async function muatSemuaDetailLokal() {
  const pekerjaan = Object.entries(pemuatDetail).flatMap(([jenjang, bidangList]) =>
    Object.keys(bidangList).map((bidang) => muatDetailBidang(jenjang, bidang))
  );
  await Promise.all(pekerjaan);
  return silabusAktif;
}

// Coba ambil konten OSN dari backend sekali saat aplikasi menyala.
// Bila backend belum berjalan, data lokal tetap dipakai.
let osnRequest = null;

function muatOsn() {
  return fetch("/api/osn", { headers: { Accept: "application/json" } })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status))))
    .then((data) => {
      if (data && typeof data === "object" && Object.keys(data).length > 0) {
        const konten = { ...osnSilabus };
        Object.entries(data).forEach(([jenjang, bidangList]) => {
          if (!bidangList || typeof bidangList !== "object") return;
          konten[jenjang] = { ...(konten[jenjang] ?? {}), ...bidangList };
          Object.entries(bidangList).forEach(([bidang, daftar]) => {
            if (!Array.isArray(daftar)) return;
            const modulLokal = osnSilabus[jenjang]?.[bidang] ?? [];
            const modulApi = new Map(daftar.map((modul) => [modul.slug, modul]));
            const slugLokal = new Set(modulLokal.map((modul) => modul.slug));
            const lokalLengkap = modulLokal.map((lokal) =>
              modulApi.has(lokal.slug)
                ? gabungkanModul(modulApi.get(lokal.slug), lokal)
                : lokal
            );
            const modulTambahan = daftar
              .filter((modul) => !slugLokal.has(modul.slug))
              .map((modul) => gabungkanModul(modul, null));

            konten[jenjang][bidang] = [...lokalLengkap, ...modulTambahan];
          });
        });
        Object.entries(konten).forEach(([jenjang, daftarBidang]) => {
          silabusAktif[jenjang] = daftarBidang;
        });
      }
      return silabusAktif;
    })
    .catch(() => silabusAktif);
}

export function fetchOsnSilabus() {
  if (!osnRequest) osnRequest = muatOsn();
  return osnRequest;
}

// Hook agar komponen otomatis memakai konten terbaru dari server.
export function useOsnSilabus(jenjang, bidang) {
  const [, setVersi] = useState(0);

  useEffect(() => {
    let aktif = true;

    async function muat() {
      await fetchOsnSilabus();
      if (jenjang && bidang) await muatDetailBidang(jenjang, bidang);
      if (aktif) setVersi((nilai) => nilai + 1);
    }

    muat().catch(() => {
      if (aktif) setVersi((nilai) => nilai + 1);
    });

    return () => {
      aktif = false;
    };
  }, [jenjang, bidang]);

  return silabusAktif;
}

export function getSilabus(jenjang, bidang) {
  return silabusAktif[jenjang]?.[bidang] ?? null;
}

export function getModulSilabus(jenjang, bidang, slug) {
  return getSilabus(jenjang, bidang)?.find((modul) => modul.slug === slug) ?? null;
}

export function statistikModul(modul) {
  return {
    poin: modul?.poin?.length ?? 0,
    rumus: modul?.rumus?.length ?? 0,
    tryout: (modul?.tryout?.length ?? 0) + (modul?.soalTambahan?.length ?? 0) + (modul?.soalModelLomba?.length ?? 0),
    video: Boolean(modul?.video),
    ar: Boolean(modul?.ar || modul?.model3d),
  };
}

export function statistikSilabus(daftar = []) {
  return daftar.reduce(
    (total, modul) => {
      const stat = statistikModul(modul);
      return {
        modul: total.modul + 1,
        poin: total.poin + stat.poin,
        rumus: total.rumus + stat.rumus,
        tryout: total.tryout + stat.tryout,
        video: total.video + (stat.video ? 1 : 0),
        ar: total.ar + (stat.ar ? 1 : 0),
      };
    },
    { modul: 0, poin: 0, rumus: 0, tryout: 0, video: 0, ar: 0 }
  );
}
