// Kumpulan penjelasan lengkap + contoh soal untuk setiap konsep inti OSN.
// Kunci objek mengikuti jenjang -> bidang -> slug modul -> istilah poin.
import { detailSmpMatematika } from "./smp-matematika.js";
import { detailSmpIpa } from "./smp-ipa.js";
import { detailSmpIps } from "./smp-ips.js";
import { detailSmaMatematika } from "./sma-matematika.js";
import { detailSmaFisika } from "./sma-fisika.js";
import { detailSmaKimia } from "./sma-kimia.js";
import { detailSmaInformatika } from "./sma-informatika.js";
import { detailSmaBiologi } from "./sma-biologi.js";
import { detailSmaAstronomi } from "./sma-astronomi.js";
import { detailSmaEkonomi } from "./sma-ekonomi.js";
import { detailSmaKebumian } from "./sma-kebumian.js";
import { detailSmaGeografi } from "./sma-geografi.js";

export const detailOsn = {
  smp: {
    matematika: detailSmpMatematika,
    ipa: detailSmpIpa,
    ips: detailSmpIps,
  },
  sma: {
    matematika: detailSmaMatematika,
    fisika: detailSmaFisika,
    kimia: detailSmaKimia,
    informatika: detailSmaInformatika,
    biologi: detailSmaBiologi,
    astronomi: detailSmaAstronomi,
    ekonomi: detailSmaEkonomi,
    kebumian: detailSmaKebumian,
    geografi: detailSmaGeografi,
  },
};
