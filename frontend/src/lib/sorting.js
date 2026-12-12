// Generator langkah untuk visualisasi algoritma sorting.
// Setiap frame: { arr, cmp: [i, j], swap: bool, sorted: Set-able array indeks }.

export const ALGORITMA = {
  bubble: {
    nama: "Bubble Sort",
    kompleksitas: "O(n^2)",
    deskripsi: "Membandingkan dua elemen bersebelahan dan menukarnya bila urutannya salah, berulang sampai tidak ada penukaran.",
  },
  selection: {
    nama: "Selection Sort",
    kompleksitas: "O(n^2)",
    deskripsi: "Mencari elemen terkecil dari bagian yang belum urut, lalu menaruhnya di posisi paling depan.",
  },
  insertion: {
    nama: "Insertion Sort",
    kompleksitas: "O(n^2)",
    deskripsi: "Menyisipkan tiap elemen ke posisi yang tepat di bagian kiri yang sudah urut, seperti menyusun kartu.",
  },
  merge: {
    nama: "Merge Sort",
    kompleksitas: "O(n log n)",
    deskripsi: "Membagi array menjadi dua, mengurutkan masing-masing, lalu menggabungkannya kembali secara berurutan.",
  },
  quick: {
    nama: "Quick Sort",
    kompleksitas: "O(n log n) rata-rata",
    deskripsi: "Memilih pivot, memisahkan elemen yang lebih kecil dan lebih besar dari pivot, lalu mengulang pada tiap bagian.",
  },
};

export function acak(n) {
  const arr = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buatLangkah(kode, awal) {
  const a = awal.slice();
  const frames = [];
  const sorted = new Set();
  const push = (cmp = [], swap = false) =>
    frames.push({ arr: a.slice(), cmp, swap, sorted: Array.from(sorted) });
  const tukar = (i, j) => {
    [a[i], a[j]] = [a[j], a[i]];
    push([i, j], true);
  };

  push();
  const n = a.length;

  if (kode === "bubble") {
    for (let i = 0; i < n - 1; i++) {
      let ada = false;
      for (let j = 0; j < n - 1 - i; j++) {
        push([j, j + 1]);
        if (a[j] > a[j + 1]) {
          tukar(j, j + 1);
          ada = true;
        }
      }
      sorted.add(n - 1 - i);
      if (!ada) break;
    }
  } else if (kode === "selection") {
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      for (let j = i + 1; j < n; j++) {
        push([min, j]);
        if (a[j] < a[min]) min = j;
      }
      if (min !== i) tukar(i, min);
      sorted.add(i);
    }
  } else if (kode === "insertion") {
    sorted.add(0);
    for (let i = 1; i < n; i++) {
      let j = i;
      while (j > 0) {
        push([j - 1, j]);
        if (a[j - 1] > a[j]) {
          tukar(j - 1, j);
          j--;
        } else break;
      }
      sorted.add(i);
    }
  } else if (kode === "merge") {
    const gabung = (lo, mid, hi) => {
      const kiri = a.slice(lo, mid + 1);
      const kanan = a.slice(mid + 1, hi + 1);
      let i = 0;
      let j = 0;
      let k = lo;
      while (i < kiri.length && j < kanan.length) {
        push([lo + i, mid + 1 + j]);
        a[k++] = kiri[i] <= kanan[j] ? kiri[i++] : kanan[j++];
        push([k - 1], true);
      }
      while (i < kiri.length) {
        a[k++] = kiri[i++];
        push([k - 1], true);
      }
      while (j < kanan.length) {
        a[k++] = kanan[j++];
        push([k - 1], true);
      }
    };
    const urut = (lo, hi) => {
      if (lo >= hi) return;
      const mid = (lo + hi) >> 1;
      urut(lo, mid);
      urut(mid + 1, hi);
      gabung(lo, mid, hi);
    };
    urut(0, n - 1);
  } else if (kode === "quick") {
    const partisi = (lo, hi) => {
      const pivot = a[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        push([j, hi]);
        if (a[j] < pivot) {
          if (i !== j) tukar(i, j);
          i++;
        }
      }
      if (i !== hi) tukar(i, hi);
      sorted.add(i);
      return i;
    };
    const urut = (lo, hi) => {
      if (lo > hi) return;
      if (lo === hi) {
        sorted.add(lo);
        return;
      }
      const p = partisi(lo, hi);
      urut(lo, p - 1);
      urut(p + 1, hi);
    };
    urut(0, n - 1);
  }

  for (let i = 0; i < n; i++) sorted.add(i);
  push();
  return frames;
}
