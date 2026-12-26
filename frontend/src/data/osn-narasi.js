// Naskah cerita video animasi untuk seluruh modul OSN (12 bidang, 71 modul).
// Struktur: narasiOsn[jenjang][bidang][slug-modul] = { narasi, adegan, dialog?, dialogJudul? }
//
// - `adegan`  : daftar adegan cerita bergaya cartoon-3d-shorts (hook → cerita →
//               twist sains → kaitan sehari-hari), lengkap dengan preset visual
//               latar/tokoh/prop/aksi (osn-adegan-preset.js) untuk CartoonVideoScene.
// - `narasi`  : teks lengkap hasil gabungan semua adegan, dipakai TTS dan subtitle
//               pada VideoNarasi/KokBisaDialog.
// - `dialog`  : dialog "Kok Bisa" untuk modul yang memilikinya (tetap apa adanya).
//
// Naskah per bidang ditulis terpisah di folder osn-narasi/ agar mudah dirawat.
import { narasiPart as smpMatematikaIpa } from "./osn-narasi/smp-matematika-ipa.js";
import { narasiPart as smpIpsSmaMatematika } from "./osn-narasi/smp-ips-sma-matematika.js";
import { narasiPart as smaFisikaKimia } from "./osn-narasi/sma-fisika-kimia.js";
import { narasiPart as smaInformatikaBiologi } from "./osn-narasi/sma-informatika-biologi.js";
import { narasiPart as smaAstronomiEkonomi } from "./osn-narasi/sma-astronomi-ekonomi.js";
import { narasiPart as smaKebumianGeografi } from "./osn-narasi/sma-kebumian-geografi.js";

const bagian = [
  smpMatematikaIpa,
  smpIpsSmaMatematika,
  smaFisikaKimia,
  smaInformatikaBiologi,
  smaAstronomiEkonomi,
  smaKebumianGeografi,
];

// Gabungkan semua bagian; teks narasi dibuat dari adegan agar selalu sinkron.
function gabungNarasi(daftarBagian) {
  const hasil = {};
  for (const bagian of daftarBagian) {
    for (const [jenjang, bidangBidang] of Object.entries(bagian)) {
      hasil[jenjang] ??= {};
      for (const [bidang, modulModul] of Object.entries(bidangBidang)) {
        hasil[jenjang][bidang] ??= {};
        for (const [slug, isi] of Object.entries(modulModul)) {
          const adegan = isi.adegan ?? [];
          hasil[jenjang][bidang][slug] = {
            narasi: adegan.map((a) => a.teks).join(" "),
            adegan,
            ...(isi.dialog ? { dialog: isi.dialog } : {}),
            ...(isi.dialogJudul ? { dialogJudul: isi.dialogJudul } : {}),
          };
        }
      }
    }
  }
  return hasil;
}

export const narasiOsn = gabungNarasi(bagian);
