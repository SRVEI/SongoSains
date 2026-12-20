// Logika murni untuk Papan Tulis (tanpa DOM) agar mudah diuji.

// Riwayat undo/redo generik berisi snapshot apa pun, dengan batas ukuran.
// mundur(sekarang) dan maju(sekarang) menerima kondisi saat ini supaya bisa
// dipindah ke tumpukan lawannya; keduanya mengembalikan snapshot tujuan atau null.
export function buatRiwayat(batas = 30) {
  let undo = [];
  let redo = [];
  const dorong = (tumpukan, nilai) => {
    tumpukan.push(nilai);
    if (tumpukan.length > batas) tumpukan.shift();
  };
  return {
    simpan(snapshot) {
      dorong(undo, snapshot);
      redo = [];
    },
    bisaUndo: () => undo.length > 0,
    bisaRedo: () => redo.length > 0,
    mundur(sekarang) {
      if (undo.length === 0) return null;
      dorong(redo, sekarang);
      return undo.pop();
    },
    maju(sekarang) {
      if (redo.length === 0) return null;
      dorong(undo, sekarang);
      return redo.pop();
    },
    kosongkan() {
      undo = [];
      redo = [];
    },
  };
}

// Membungkus teks menjadi baris-baris yang muat dalam lebarMaks.
// ukur(teks) mengembalikan lebar teks (mis. ctx.measureText(teks).width).
// Kata yang sendirinya lebih lebar dari papan dipotong per karakter.
export function bungkusTeks(teks, lebarMaks, ukur) {
  const hasil = [];
  for (const barisAsli of String(teks ?? "").split("\n")) {
    const kata = barisAsli.split(/\s+/).filter(Boolean);
    if (kata.length === 0) {
      hasil.push("");
      continue;
    }
    let baris = "";
    for (const k of kata) {
      const coba = baris ? `${baris} ${k}` : k;
      if (ukur(coba) <= lebarMaks) {
        baris = coba;
        continue;
      }
      if (baris) {
        hasil.push(baris);
        baris = "";
      }
      let sisa = k;
      while (ukur(sisa) > lebarMaks && sisa.length > 1) {
        let n = sisa.length - 1;
        while (n > 1 && ukur(sisa.slice(0, n)) > lebarMaks) n -= 1;
        hasil.push(sisa.slice(0, n));
        sisa = sisa.slice(n);
      }
      baris = sisa;
    }
    hasil.push(baris);
  }
  return hasil;
}
