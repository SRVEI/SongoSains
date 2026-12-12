// Narasi suara + subtitle, dialog "Kok Bisa", dan hotspot 3D untuk materi
// katalog reguler (non-OSN). Kuncinya adalah judul materi, sehingga data
// dari backend (yang mengirim judul sama) juga otomatis mendapat narasi.
export const narasiCatalog = {
  "Struktur Sel": {
    narasi:
      "Sel adalah unit terkecil penyusun makhluk hidup. Dinding sel dan membran menjaga isi sel. Nukleus menyimpan DNA dan menjadi pusat kendali. Mitokondria menghasilkan energi, ribosoma merakit protein, dan vakuola menyimpan zat. Sel tumbuhan punya kloroplas dan dinding sel, sedangkan sel hewan tidak.",
    dialog: [
      { siapa: "penasaran", teks: "Kok bisa mitokondria disebut pembangkit listrik sel, padahal selnya tidak bersalutan listrik?" },
      { siapa: "jelasha", teks: "Karena mitokondria menghasilkan ATP, mata uang energi sel. Bukan listrik seperti di kabel, tetapi energi kimia yang langsung dipakai untuk aktivitas sel, dari menyerap nutrisi sampai membelah diri." },
      { siapa: "penasaran", teks: "Lalu kok bisa ATP-nya terus cukup?" },
      { siapa: "jelasha", teks: "Sel dengan aktivitas tinggi seperti sel otot punya mitokondria sangat banyak dan terus memproduksi ATP lewat respirasi. Kalau oksigen habis, jalur anaerob mengambil alih walau hasilnya lebih sedikit." },
      { siapa: "penasaran", teks: "Berarti setiap organel punya tugas spesifik ya, seperti divisi di perusahaan." },
      { siapa: "jelasha", teks: "Tepat, dan itulah konsep pembagian kerja sel. Kalau satu organel rusak, sel punya mekanisme perbaikan bahkan memprogram kematiannya sendiri agar tidak merusak sel lain." },
    ],
    dialogJudul: "Kok bisa sel punya pembangkit energi sendiri?",
  },
  "Klasifikasi Makhluk Hidup": {
    narasi:
      "Klasifikasi mengelompokkan makhluk hidup agar mudah dipelajari. Sistem lima kingdom memisahkan monera, protista, jamur, tumbuhan, dan hewan. Kunci determinasi membantu mengidentifikasi dengan ciri bertahap. Nama ilmiah memakai binomial dua kata.",
  },
  "Sistem Pencernaan": {
    narasi:
      "Pencernaan menguraikan makanan secara mekanis dan kimiawi. Amilase di mulut memecah karbohidrat. Lambung melanjutkan dengan asam dan enzim pepsin. Usus halus menjadi tempat penyerapan sari makanan terbesar, dibantu enzim pankreas dan empedu.",
    hotspots: [
      {
        mesh: "intestine",
        judul: "Usus halus",
        penjelasan:
          "Usus halus memiliki lipatan, jonjot, dan mikrovili sehingga luas permukaan penyerapan sangat besar. Enzim dari pankreas dan usus melengkapi pencernaan di sini.",
        rumus: { rumus: "Luas penyerapan ≈ 250 m² (dewasa)", ket: "Lipatan + jonjot + mikrovili memperluas permukaan hampir 600 kali." },
      },
    ],
  },
  "Sistem Peredaran Darah": {
    narasi:
      "Jantung memompa darah melalui dua sirkuit: ke paru-paru dan ke seluruh tubuh. Bilik kiri punya dinding paling tebal karena beban kerjanya jauh. Katup menjaga arah aliran. Pembuluh arteri membawa darah meninggalkan jantung, vena mengembalikannya.",
    hotspots: [
      {
        mesh: "heart",
        judul: "Bilik kiri jantung",
        penjelasan:
          "Bilik kiri memompa darah ke seluruh tubuh melalui aorta sehingga dindingnya paling tebal. Tekanan sistolnya mencapai sekitar 120 mmHg.",
        rumus: { rumus: "CO = HR × SV", ket: "Debit jantung = denyut per menit × volume sekuncup." },
      },
    ],
  },
  "Sistem Ekskresi": {
    narasi:
      "Ginjal menyaring darah di nefron: filtrasi di glomerulus, reabsorpsi di tubulus, dan sekresi. Urea, garam berlebih, dan air dibuang sebagai urine. Kulit dan paru-paru membantu membuang zat sisa.",
    hotspots: [
      {
        mesh: "kidneys",
        judul: "Nefron",
        penjelasan:
          "Setiap ginjal punya sekitar satu juta nefron. Filtrasi terjadi di glomerulus, lalu nutrisi dan sebagian air direabsorpsi di tubulus proximal dan loop Henle.",
        rumus: { rumus: "Laju filtrasi glomerulus ≈ 125 mL/menit", ket: "Seluruh darah tubuh tersaring sekitar 60 kali sehari." },
      },
    ],
  },
  "Indra Penglihatan": {
    narasi:
      "Cahaya masuk lewat kornea, diatur iris, dan difokuskan lensa ke retina. Fotoreceptor kerucut mengenali warna, batang mengenali cahaya redup. Sinyal dikirim optic nerve ke otak untuk ditafsirkan.",
    hotspots: [
      {
        mesh: "eyeball",
        judul: "Retina dan lensa",
        penjelasan:
          "Lensa memfokuskan cahaya tepat di retina (akomodasi). Rabun jauh berarti fokus jatuh di depan retina, rabun dekat di belakangnya.",
        rumus: { rumus: "1/f = 1/s + 1/s'", ket: "Persamaan lensa: f = jarak fokus, s = jarak objek, s' = jarak bayangan." },
      },
    ],
  },
  "Tata Surya": {
    narasi:
      "Tata surya terbentuk dari awan gas dan debu yang memadat. Matahari menampung hampir seluruh massa. Merkurius paling dekat, Neptunus paling jauh. Asteroid di antara Mars dan Jupiter, komet berasal dari luar orbit Neptunus.",
    dialog: [
      { siapa: "penasaran", teks: "Kok bisa planet mengitari matahari tanpa berhenti, padahal tidak ada sesuatu yang menariknya terus?" },
      { siapa: "jelasha", teks: "Karena di ruang hampa hampir tidak ada gesekan. Planet sekali mendapat kecepatan awal saat tata surya terbentuk, lalu gravitasi matahari hanya melengkungkan jalurnya, tidak melambatkan." },
      { siapa: "penasaran", teks: "Kalau begitu kok bisa ada planet yang orbitnya lambat sekali?" },
      { siapa: "jelasha", teks: "Karena makin jauh dari matahari, gravitasinya makin lemah. Kecepatan orbital yang dibutuhkan juga lebih kecil, sehingga periode revolusinya lebih panjang, persis seperti hukum Kepler ketiga." },
      { siapa: "penasaran", teks: "Berarti kalau matahari tiba-tiba hilang, planet langsung lepas ya?" },
      { siapa: "jelasha", teks: "Informasi gravitasi merambat dengan kecepatan cahaya, jadi setelah sekitar delapan menit planet baru bergerak lurus meninggalkan orbitnya." },
    ],
    dialogJudul: "Kok bisa planet terus mengorbit tanpa berhenti?",
  },
  "Gerak Lurus": {
    narasi:
      "GLB berarti kecepatan tetap sehingga percepatannya nol. GLBB memiliki percepatan tetap sehingga kecepatan berubah merata. Grafik posisi-waktu GLB berupa garis lurus miring, grafik kecepatan-waktu GLBB juga lurus tetapi miring.",
  },
  "Gelombang Mekanik": {
    narasi:
      "Gelombang merambat membawa energi. Transversal getarnya tegak lurus arah rambat seperti tali. Longitudinal searah seperti pegas dan bunyi. Cepat rambat sama dengan panjang gelombang kali frekuensi.",
  },
  "Struktur Atom": {
    narasi:
      "Atom punya inti berisi proton dan neutron, dikelilingi elektron. Nomor atom adalah jumlah proton. Konfigurasi elektron mengikuti prinsip Aufbau, Hund, dan larangan Pauli. Elektron valensi menentukan sifat kimia.",
  },
  "Sistem Saraf": {
    narasi:
      "Neuron mengirim sinyal lewat impuls listrik dan neurotransmitter. Sistem saraf pusat terdiri dari otak dan medula spinalis. Serebelum menjaga keseimbangan, medula oblongata mengatur napas dan denyut jantung.",
    hotspots: [
      {
        mesh: "brain",
        judul: "Serebrum dan serebelum",
        penjelasan:
          "Serebrum mengatur pikiran, gerak sadar, dan indera. Serebelum mengoordinasikan keseimbangan dan ketepatan gerak. Medula oblongata mengatur napas dan denyut jantung tanpa perlu dipikirkan.",
        rumus: { rumus: "Kecepatan impuls ≈ 120 m/s (serabut bermyelin)", ket: "Myelin membuat impuls melompat antar nodus Ranvier." },
      },
    ],
  },
  "DNA dan Sintesis Protein": {
    narasi:
      "DNA beruntai ganda dengan basa yang berpasangan spesifik: adenin-timin dan guanin-sitosin. Replikasi menduplikasi DNA sebelum sel membelah. Transkripsi membuat mRNA, translasi di ribosoma menyusun asam amino menjadi protein.",
    dialog: [
      { siapa: "penasaran", teks: "Kok bisa ribosoma tahu urutan asam amino yang benar saat menyusun protein?" },
      { siapa: "jelasha", teks: "Karena mRNA membawa cetakan. Setiap tiga basa, disebut kodon, mewakili satu asam amino tertentu. tRNA membawa asam amino yang cocok dengan antikodonnya, jadi urutannya tidak pernah salah asal mRNA-nya benar." },
      { siapa: "penasaran", teks: "Kalau satu basa saja berubah, kok bisa bisa berbahaya?" },
      { siapa: "jelasha", teks: "Satu basa berubah bisa mengganti satu asam amino. Pada hemoglobin, satu perubahan saja membuat sel darah merah melengkung dan menyebabkan anemia sel sabit. Tapi ada juga mutasi yang tidak mengubah asam amino sama sekali." },
      { siapa: "penasaran", teks: "Berarti tidak semua mutasi buruk?" },
      { siapa: "jelasha", teks: "Betul. Mutasi diam bahkan kadang menguntungkan dalam evolusi. Ini yang membuat variasi genetik bisa terjadi." },
    ],
    dialogJudul: "Kok bisa satu basa berubah bisa mengubah segalanya?",
  },
};
