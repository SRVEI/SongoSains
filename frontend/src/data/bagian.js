// Penjelasan per bagian untuk tiap model 3D. Kunci: nilai `model3d` pada materi.
// `sorot`: id objek yang disorot di model buatan kode (kosong untuk model .glb).
export const bagianModel = {
  "procedural:tata-surya": [
    { id: "matahari", nama: "Matahari", isi: "Bintang di pusat tata surya. Menyumbang sekitar 99,8% massa seluruh tata surya dan memancarkan cahaya serta panas dari fusi hidrogen menjadi helium." },
    { id: "merkurius", nama: "Merkurius", isi: "Planet terdekat dari Matahari dan yang terkecil. Hampir tanpa atmosfer, sehingga suhu siang dan malamnya sangat berbeda." },
    { id: "venus", nama: "Venus", isi: "Planet terpanas. Atmosfernya tebal dan kaya karbon dioksida sehingga menahan panas lewat efek rumah kaca." },
    { id: "bumi", nama: "Bumi", isi: "Satu-satunya planet yang diketahui memiliki kehidupan. Permukaannya memiliki air dalam bentuk cair dan atmosfernya mengandung oksigen." },
    { id: "mars", nama: "Mars", isi: "Dikenal sebagai planet merah karena permukaannya mengandung besi oksida. Memiliki atmosfer tipis dan dua bulan kecil." },
    { id: "jupiter", nama: "Jupiter", isi: "Planet terbesar, berupa gas raksasa. Salah satu cirinya adalah Bintik Merah Besar, badai raksasa yang telah berlangsung sangat lama." },
    { id: "saturnus", nama: "Saturnus", isi: "Gas raksasa dengan cincin yang tersusun dari es dan kepingan batuan. Massa jenis rata-ratanya lebih kecil daripada air." },
    { id: "uranus", nama: "Uranus", isi: "Raksasa es dengan sumbu rotasi sangat miring (sekitar 98 derajat), sehingga seolah berguling saat mengorbit." },
    { id: "neptunus", nama: "Neptunus", isi: "Planet terjauh dari Matahari. Memiliki angin yang sangat kencang dan warna biru karena kandungan metana di atmosfernya." },
  ],
  "procedural:atom": [
    { id: "inti", nama: "Inti atom", isi: "Pusat atom yang terdiri dari proton dan neutron. Hampir seluruh massa atom terpusat di sini, meski ukurannya sangat kecil dibanding atom secara keseluruhan." },
    { id: "proton", nama: "Proton", isi: "Partikel bermuatan positif di dalam inti (bola merah). Jumlah proton menentukan nomor atom dan jenis unsur." },
    { id: "neutron", nama: "Neutron", isi: "Partikel tak bermuatan di dalam inti (bola abu-abu). Neutron menambah massa atom dan ikut menentukan isotop." },
    { id: "kulit1", nama: "Kulit pertama (K)", isi: "Tingkat energi terdekat dengan inti, maksimal berisi 2 elektron. Di model ini terisi penuh." },
    { id: "kulit2", nama: "Kulit kedua (L)", isi: "Tingkat energi berikutnya, maksimal berisi 8 elektron. Di model ini berisi 4 elektron, sehingga total 6 elektron seperti atom karbon." },
    { id: "elektron", nama: "Elektron", isi: "Partikel bermuatan negatif (bola biru) yang bergerak di sekitar inti pada kulit-kulit atom. Pada atom netral, jumlahnya sama dengan jumlah proton." },
  ],
  "/models/heart.glb": [
    { id: "atrium", nama: "Serambi (atrium)", isi: "Dua ruang bagian atas jantung. Serambi kanan menerima darah dari tubuh, serambi kiri menerima darah dari paru-paru." },
    { id: "ventrikel", nama: "Bilik (ventrikel)", isi: "Dua ruang bagian bawah dengan dinding otot tebal. Bilik kanan memompa darah ke paru-paru, bilik kiri memompanya ke seluruh tubuh." },
    { id: "katup", nama: "Katup jantung", isi: "Menjaga darah mengalir satu arah dan mencegahnya berbalik antar ruang jantung." },
    { id: "aorta", nama: "Aorta", isi: "Pembuluh arteri terbesar. Membawa darah kaya oksigen dari bilik kiri ke seluruh tubuh." },
    { id: "vena-cava", nama: "Vena kava", isi: "Pembuluh balik besar yang membawa darah miskin oksigen dari tubuh kembali ke serambi kanan." },
    { id: "pulmonalis", nama: "Arteri pulmonalis", isi: "Membawa darah miskin oksigen dari bilik kanan ke paru-paru untuk mengambil oksigen." },
  ],
  "/models/brain.glb": [
    { id: "cerebrum", nama: "Otak besar (cerebrum)", isi: "Bagian terbesar otak. Mengatur berpikir, ingatan, bahasa, penglihatan, dan gerakan sadar. Terbagi menjadi belahan kiri dan kanan." },
    { id: "lobus", nama: "Lobus", isi: "Otak besar dibagi menjadi lobus frontal (berpikir dan gerak), parietal (perabaan), temporal (pendengaran dan ingatan), dan oksipital (penglihatan)." },
    { id: "cerebellum", nama: "Otak kecil (cerebellum)", isi: "Terletak di belakang bawah. Mengatur keseimbangan, koordinasi, dan kehalusan gerakan." },
    { id: "batang-otak", nama: "Batang otak", isi: "Menghubungkan otak dengan sumsum tulang belakang. Mengatur fungsi vital seperti pernapasan, detak jantung, dan tekanan darah." },
  ],
  "/models/eyeball.glb": [
    { id: "kornea", nama: "Kornea", isi: "Lapisan bening di depan mata. Membiaskan sebagian besar cahaya yang masuk." },
    { id: "iris-pupil", nama: "Iris dan pupil", isi: "Iris adalah bagian berwarna yang mengatur ukuran pupil. Pupil, lubang di tengahnya, melebar saat gelap dan menyempit saat terang." },
    { id: "lensa", nama: "Lensa", isi: "Bening dan dapat berubah cembung atau pipih untuk memfokuskan bayangan ke retina (akomodasi)." },
    { id: "retina", nama: "Retina", isi: "Lapisan peka cahaya di belakang mata. Sel batang peka pada cahaya redup, sel kerucut peka pada warna." },
    { id: "sklera", nama: "Sklera", isi: "Bagian putih mata yang kuat. Melindungi dan menjaga bentuk bola mata." },
    { id: "saraf-optik", nama: "Saraf optik", isi: "Mengirim sinyal dari retina ke otak untuk diolah menjadi gambar." },
  ],
  "/models/kidneys.glb": [
    { id: "korteks", nama: "Korteks", isi: "Lapisan luar ginjal. Di sinilah darah pertama kali disaring di bagian awal nefron." },
    { id: "medula", nama: "Medula", isi: "Lapisan dalam berbentuk piramida. Air dan zat terlarut diserap kembali di sini sehingga urine menjadi pekat." },
    { id: "nefron", nama: "Nefron", isi: "Unit penyaring terkecil ginjal. Setiap ginjal memiliki sekitar satu juta nefron yang menghasilkan urine." },
    { id: "pelvis", nama: "Pelvis ginjal", isi: "Rongga yang mengumpulkan urine sebelum dialirkan ke ureter." },
    { id: "ureter", nama: "Ureter", isi: "Saluran yang membawa urine dari ginjal ke kandung kemih." },
  ],
  "/models/intestine.glb": [
    { id: "usus-halus", nama: "Usus halus", isi: "Tempat utama pencernaan akhir dan penyerapan sari makanan. Terdiri dari duodenum, jejunum, dan ileum." },
    { id: "vili", nama: "Vili", isi: "Tonjolan kecil seperti jari di dinding usus halus. Memperluas permukaan sehingga penyerapan nutrisi lebih efisien." },
    { id: "usus-besar", nama: "Usus besar (kolon)", isi: "Menyerap air dan mineral dari sisa makanan, lalu membentuk feses." },
    { id: "rektum", nama: "Rektum", isi: "Bagian akhir usus besar yang menampung feses sebelum dikeluarkan lewat anus." },
  ],
};

// Model .glb berupa satu mesh utuh, jadi bagiannya tidak bisa disorot di model.
export const bisaDisorot = (url) => url.startsWith("procedural:");
