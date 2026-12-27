// Dialog Indonesia untuk panggung animasi kartun.
// Naskah adegan (osn-narasi.js) umumnya berupa narasi orang ketiga
// ("Pak Guru menunjuk peta: ..." atau "Bima nyeletuk, ..."). Modul ini
// mengubah tiap adegan menjadi giliran bicara antar-tokoh berbahasa Indonesia:
// siapa yang berbicara dan kalimat yang diucapkan, sehingga animasi punya
// dialog yang dibacakan dengan suara Indonesia.

const NAMA = {
  rani: "Rani",
  bima: "Bima",
  nenek: "Nenek",
  pakguru: "Pak Guru",
  dokter: "Dokter",
  ilmuwan: "Ilmuwan",
  astronot: "Astronot",
  petani: "Petani",
  nelayan: "Nelayan",
  programer: "Programer",
  robot: "Robot",
  kucing: "Kucing",
};

export function namaTokoh(id) {
  return NAMA[id] ?? id ?? "Narator";
}

// Sebutan tokoh di naskah -> id tokoh.
const SEBUTAN = [
  [/\b(pak\s*guru|pakguru|guru(\s+matematika)?)\b/i, "pakguru"],
  [/\bnenek\b/i, "nenek"],
  [/\bdokter\b/i, "dokter"],
  [/\bilmuwan\b/i, "ilmuwan"],
  [/\bastronot\b/i, "astronot"],
  [/\bpetani\b/i, "petani"],
  [/\bnelayan\b/i, "nelayan"],
  [/\bprogramer\b/i, "programer"],
  [/\brobot\b/i, "robot"],
  [/\brani\b/i, "rani"],
  [/\bbima\b/i, "bima"],
  [/\bkucing\b/i, "kucing"],
];

// Nama tokoh di awal kalimat, mis. "Rani diam sebentar...", "Pak Guru menunjuk peta:".
const AWAL_NAMA =
  /^(?:di\s+[\w\s]{2,30},\s*)?(guru\s+matematika|pak\s*guru|pakguru|guru|rani|bima|nenek|dokter|ilmuwan|astronot|petani|nelayan|programer|robot|kucing)\b/i;

// Kata kerja pelapor: "Bima nyeletuk, ...", "Rani bilang ...", "Pak Guru bertanya: ...".
const KATA_LAPOR =
  "melontarkan|melempar|bertanya|bertanya|tanya|bilang|berkata|berteriak|nyeletuk|menyelutuk|menyahut|menjawab|menambah|menegaskan|menjelaskan|berujar|berseru|menyelipkan|berbisik|menimpali|menggetik|menulis|mengeluh|menggumam|menggerutu|tersenyum|tertawa|diam|yakin|bingung|kaget|heran|takjub|penasaran|garuk|menatap|menunjuk|menggeleng|menghela";

// Kalimat narasi tokoh (bukan ucapan): "<Nama> <aktivitas>, ..." — buang awalnya.
const NARASI_TOKOH = /^(rani|bima|nenek|guru|pak guru|pakguru|dokter|ilmuwan|astronot|petani|nelayan|programer|robot|kucing)\s+(.*)$/i;

// Ganti orang ketiga -> orang pertama saat tokoh mengucapkan kalimatnya.
const GANTI = [
  [/\bdirinya\b/gi, "aku"],
  [/\bdia\b/gi, "aku"],
  [/\bkalian\b/gi, "kami"],
];

function gantiSudutPandang(teks) {
  let hasil = teks;
  for (const [pola, ganti] of GANTI) hasil = hasil.replace(pola, ganti);
  return hasil;
}

// Rapikan kalimat: huruf besar di awal, spasi normal, tanda bekas narasi dibuang.
export function rapikanUcapan(teks) {
  const bersih = String(teks ?? "")
    .replace(/\s+/g, " ")
    .replace(/^[\s:;,\-–—]+/, "")
    .replace(/^["“]+|["”]+$/g, "")
    .trim();
  if (!bersih) return "";
  const awal = bersih.charAt(0).toUpperCase() + bersih.slice(1);
  return awal.replace(/\s+([,.!?])/g, "$1");
}

function tokohDariNama(teks, cadangan) {
  const m = String(teks).match(AWAL_NAMA);
  if (m) {
    for (const [pola, id] of SEBUTAN) {
      if (pola.test(m[1])) return id;
    }
    return cadangan ?? "narrator";
  }
  return cadangan ?? "narrator";
}

// Ubah satu kalimat narasi menjadi ucapan tokoh.
function jadiUcapan(kalimat) {
  let k = String(kalimat ?? "").trim();
  if (!k) return "";

  // 1) Pola titik dua: "Pak Guru menunjuk peta: musim lahir dari ...".
  const iTitikDua = k.indexOf(":");
  if (iTitikDua > 0 && iTitikDua < k.length - 3) {
    const sebelum = k.slice(0, iTitikDua);
    if (AWAL_NAMA.test(sebelum) || new RegExp(`\\b(${KATA_LAPOR})\\b`, "i").test(sebelum)) {
      k = k.slice(iTitikDua + 1).trim();
      // Jawaban super pendek seperti "Ada." tetap diucapkan, tetapi diberi
      // konteks agar terdengar seperti orang yang sedang menjawab.
      if (k.length <= 14 && !/\s/.test(k.replace(/[.!?…,"“”]/g, ""))) {
        k = `Jawabannya ${k.replace(/[.!?…]+$/, "")}.`;
      }
    }
  }

  // 2) Pola "<Nama> ... <kata pelapor>, <ucapan>".
  const reLapor = new RegExp(
    `^(?:di\\s+[\\w\\s]{2,30},\\s*)?(?:guru\\s+matematika|pak\\s*guru|pakguru|guru|rani|bima|nenek|dokter|ilmuwan|astronot|petani|nelayan|programer|robot|kucing)\\s+[^.!?]*?\\b(?:${KATA_LAPOR})\\b[^,:]*[:,]\\s*(.+)$`,
    "i"
  );
  const m = k.match(reLapor);
  if (m && m[1]) k = m[1];

  // 3) Narasi tokoh di awal: buang "<Nama>", lalu ubah kata ganti.
  const mNarasi = k.match(NARASI_TOKOH);
  if (mNarasi) {
    const sisa = mNarasi[2].trim();
    if (sisa.length > 6) {
      const kataAwal = sisa.split(/\s+/)[0].toLowerCase();
      if (["diam", "menunjuk", "tersenyum", "tertawa", "menggeleng", "menghela", "garuk", "menatap"].includes(kataAwal)) {
        k = `Aku ${sisa}`;
      } else {
        k = sisa;
      }
    }
  }

  // 4) Pola "lalu bilang empat" -> "Aku bilang: empat" lebih jelas sebagai dialog.
  k = k.replace(/^lalu\s+bilang\s+/i, "Aku lalu bilang, ");
  k = k.replace(/^lalu\s+bertanya\s+/i, "Aku lalu bertanya, ");
  k = k.replace(/^ternyata\s+/i, "");

  // 5) Nama tokoh lain di tengah kalimat -> kata sapaan, bukan orang ketiga.
  //    "Ternyata Rani cuma mencari pola" -> "Aku cuma mencari pola"
  if (/^rani\b/i.test(k) || /^bima\b/i.test(k)) {
    k = `Aku ${k.replace(/^(rani|bima)\s+/i, "")}`;
  }

  k = gantiSudutPandang(k);
  return rapikanUcapan(k);
}

// Pecah teks menjadi kalimat: tiap . ! ? diikuti spasi, tetapi elipsis "..."
// atau "..." di tengah kalimat tidak memutus kalimat.
function pecahKalimat(teks) {
  return String(teks ?? "")
    .replace(/\.{2,}/g, "…")
    .split(/(?<=[.!?])\s+(?=[A-Z“"'0-9])/)
    .map((k) => k.trim())
    .filter(Boolean);
}

export { pecahKalimat };

// Pecah satu adegan menjadi giliran bicara.
// Keluaran: [{ siapa, nama, teks }] — minimal satu giliran.
export function giliranDariAdegan(adegan) {
  const tokoh = Array.isArray(adegan?.tokoh) ? adegan.tokoh : [];
  const utama = tokoh[0] ?? "narrator";
  const kedua = tokoh[1] ?? null;
  const teksMentah = String(adegan?.teks ?? "").trim();
  if (!teksMentah) return [];

  const kalimatAsli = pecahKalimat(teksMentah);
  // Kalimat pembuka yang cuma satu kata ("Ada.", "Betul.") bukan kalimat utuh:
  // gabungkan dengan kalimat sesudahnya agar pembicara yang sama mengucapkannya.
  const kalimat =
    kalimatAsli.length > 1 && kalimatAsli[0].replace(/[.!?…]+$/, "").split(/\s+/).length === 1
      ? [kalimatAsli.slice(0, 2).join(" "), ...kalimatAsli.slice(2)]
      : kalimatAsli;
  const pertama = kalimat[0] ?? teksMentah;

  // Pembicara kalimat pertama: tokoh yang disebut di awal, atau tokoh utama.
  const disebut = tokohDariNama(pertama, utama);
  const pembicara1 = tokoh.includes(disebut) ? disebut : utama;

  // 1) Satu kalimat: diucapkan tokoh yang disebut (atau utama).
  if (kalimat.length === 1) {
    return [{ siapa: pembicara1, nama: namaTokoh(pembicara1), teks: `“${jadiUcapan(teksMentah)}”` }];
  }

  // 2) Beberapa kalimat: kalimat pertama oleh tokoh yang disebut,
  //    sisanya oleh tokoh lain (bila ada) sebagai jawaban/tanggapan.
  const giliran = [
    { siapa: pembicara1, nama: namaTokoh(pembicara1), teks: `“${jadiUcapan(pertama)}”` },
  ];
  const sisa = kalimat.slice(1);
  const lain = tokoh.find((t) => t !== pembicara1) ?? kedua;
  const disebut2 = tokohDariNama(sisa[0], lain ?? pembicara1);
  const pembicara2 = lain && tokoh.includes(disebut2) ? disebut2 : lain ?? pembicara1;
  const ucapan2 = sisa.map((k) => jadiUcapan(k)).filter(Boolean).join(" ");
  if (ucapan2) {
    giliran.push({ siapa: pembicara2, nama: namaTokoh(pembicara2), teks: `“${ucapan2}”` });
  }
  return giliran;
}

// Susun dialog penuh satu modul dari daftar adegannya.
// Giliran berurutan dari tokoh yang sama digabung agar tidak terputus-putus.
export function dialogDariAdegan(daftarAdegan) {
  if (!Array.isArray(daftarAdegan)) return [];
  const hasil = [];
  for (const adegan of daftarAdegan) {
    for (const giliran of giliranDariAdegan(adegan)) {
      const akhir = hasil[hasil.length - 1];
      if (akhir && akhir.siapa === giliran.siapa) {
        const a = akhir.teks.replace(/[”"“]+$/, "");
        const b = giliran.teks.replace(/^["“]+/, "");
        akhir.teks = `${a} ${b}`;
      } else {
        hasil.push({ ...giliran });
      }
    }
  }
  return hasil;
}

// Teks untuk mesin suara: tanpa tanda kutip.
export function teksUcapan(giliran) {
  return String(giliran?.teks ?? "")
    .replace(/[“”"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
