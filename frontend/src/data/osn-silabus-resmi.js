// Silabus resmi OSN per jenjang, disalin dari dokumen Pusat Prestasi Nasional (Kemendikdasmen).
// Struktur: kompetensi -> materi -> lingkup materi. Materi bertanda final hanya diujikan di babak final.
// Jenjang SMA belum ada: dokumen silabus resminya belum ditemukan di situs Puspresnas.
const m = (judul, lingkup, final = false) => ({ judul, lingkup, final });
const k = (no, kompetensi, materi) => ({ no, kompetensi, materi });

export const sumberSilabus = {
  smp: {
    judul: 'Silabus OSN SMP 2026',
    url: 'https://drive.google.com/file/d/1Bb9BcNWePIgTkcFaVTewyrD0FIgDFUET/view?usp=sharing',
    halaman:
      'https://pusatprestasinasional.kemendikdasmen.go.id/event/riset-dan-inovasi/smp/olimpiade-sains-nasional-2026-2026-smp',
  },
};

const matematikaSmp = [
  k('1', 'Menerapkan sifat dan operasi bilangan bulat, rasional, akar, serta bilangan berpangkat dalam menyelesaikan masalah', [
    m('Bilangan', [
      'Operasi bilangan bulat, rasional, akar, serta bilangan berpangkat dan sifat-sifatnya',
      'Faktor persekutuan terbesar (FPB) dan kelipatan persekutuan terkecil (KPK)',
      'Basis bilangan',
      'Sisa pembagian',
    ]),
  ]),
  k('2', 'Menerapkan konsep himpunan, relasi, fungsi, perbandingan, persamaan, pertidaksamaan, barisan, deret, dan operasi aljabar dalam menyelesaikan masalah', [
    m('Aljabar', [
      'Pengertian, notasi, dan operasi himpunan',
      'Relasi dan fungsi (pengertian relasi dan fungsi beserta grafiknya; operasi fungsi suku banyak, rasional, dan akar beserta sifat-sifatnya)',
      'Perbandingan senilai dan berbalik nilai',
      'Operasi aljabar melibatkan bilangan rasional, bilangan berpangkat, dan bilangan berbentuk akar',
      'Persamaan linear dan kuadrat dengan satu atau dua peubah',
      'Pertidaksamaan linear dan kuadrat dengan satu atau dua peubah',
      'Sistem persamaan linear dua peubah',
      'Pola bilangan, barisan, dan deret',
    ]),
  ]),
  k('3', 'Menerapkan konsep garis, sudut, teorema Pythagoras, sistem koordinat kartesius, dan transformasi pada bidang dan ruang dalam menyelesaikan masalah', [
    m('Geometri', [
      'Garis dan sudut (kedudukan dua garis; jarak dua titik dan jarak titik ke garis; sifat-sifat sudut)',
      'Bangun datar (sifat-sifat; keliling dan luas; kesebangunan dan kekongruenan)',
      'Teorema Pythagoras',
      'Transformasi (refleksi, translasi, rotasi, dilatasi)',
      'Sistem koordinat kartesius',
      'Luas permukaan dan volume bangun ruang',
    ]),
  ]),
  k('4', 'Menganalisis ukuran pemusatan data beserta penyajiannya dan menerapkan aturan pencacahan serta konsep peluang untuk menyelesaikan masalah', [
    m('Analisis Data dan Peluang', [
      'Analisis data: rata-rata, median, modus data tunggal dan penafsirannya',
      'Analisis data: penyajian data dalam bentuk tabel, diagram, grafik dan penafsirannya',
      'Peluang: aturan pencacahan (penjumlahan, perkalian, permutasi, kombinasi)',
      'Peluang suatu kejadian',
    ]),
  ]),
  k('5', 'Menyelesaikan masalah dengan melibatkan lebih dari satu konsep matematika', [
    m('Kapita Selekta', ['Pemecahan masalah kontekstual yang berkaitan dengan bilangan, aljabar, geometri, analisis data, dan peluang'], true),
  ]),
];

const ipaSmp = [
  k('1', 'Menerapkan besaran, satuan dan konsep serta prinsip pengukuran, untuk menganalisis data dan gejala fisis yang sedang dipelajari', [
    m('Besaran, Satuan dan Pengukuran', [
      'Besaran pokok dan besaran turunan',
      'Satuan pokok dan satuan turunan',
      'Sistem satuan',
      'Standar satuan',
      'Konversi satuan',
      'Alat ukur dasar: mistar, jangka sorong, mikrometer, neraca, stopwatch, termometer, amperemeter, voltmeter',
      'Ketidakpastian hasil pengukuran',
      'Penerapan besaran dan satuan dalam mengukur pertumbuhan dan variabel fisiologis pada makhluk hidup',
    ]),
  ]),
  k('2', 'Menganalisis sifat termal dan kimiawi bahan serta pengaruh kalor terhadap bahan', [
    m('Zat dan Kalor', [
      'Zat dan wujudnya',
      'Atom, unsur, molekul dan senyawa',
      'Larutan dan campuran',
      'Reaksi kimia (asam, basa dan garam)',
      'Zat aditif dan adiktif/psikotropika',
      'Perubahan fisis: kalor dan perubahan temperatur (kalor jenis dan kapasitas kalor); kalor dan perubahan wujud; pemuaian',
      'Perubahan kimia: konsep reaksi kimia sederhana; kimia dalam kehidupan sehari-hari',
      'Perpindahan kalor: konduksi, konveksi, radiasi',
    ]),
  ]),
  k('3', 'Menerapkan konsep dan prinsip transformasi dan konservasi energi', [
    m('Energi', [
      'Sumber energi',
      'Usaha',
      'Energi kinetik',
      'Energi potensial',
      'Transformasi energi',
      'Hubungan usaha dan perubahan energi kinetik',
      'Hukum kekekalan energi mekanik',
      'Daya',
      'Energi terbarukan (sinar matahari, ombak, angin dan air)',
      'Metabolisme (respirasi, fotosintesis)',
      'Makanan sebagai sumber energi',
      'Pencernaan makanan',
    ]),
  ]),
  k('4', 'Menganalisis gerak benda dan pengaruh gaya terhadap gerak benda berdasarkan hukum-hukum gerak', [
    m('Gerak dan Gaya', [
      'Besaran fisika pada gerak benda',
      'Gerak lurus',
      'Gerak melingkar',
      'Gerak parabolik',
      'Jenis gaya',
      'Hukum-hukum Newton tentang gerak',
      'Pesawat sederhana',
      'Sistem gerak pada makhluk hidup',
    ]),
  ]),
  k('5', 'Menerapkan konsep dan prinsip mekanika pada zat cair dan menganalisis proses yang terjadi pada sistem biologi', [
    m('Fluida', [
      'Fluida statis: tekanan hidrostatis, prinsip Pascal, prinsip Archimedes, tegangan permukaan, miniskus dan kapilaritas',
      'Fluida dinamis',
      'Aliran fluida pada makhluk hidup (sistem peredaran darah, pernapasan, gerak, transport pada tumbuhan)',
    ]),
  ]),
  k('6', 'Menganalisis konsep dan prinsip getaran, gelombang mekanik dalam teknologi dan kehidupan sehari-hari', [
    m('Getaran, Gelombang dan Bunyi', [
      'Getaran harmonik sederhana',
      'Gelombang mekanik',
      'Gelombang bunyi',
      'Sistem pendengaran',
      'Sistem sonar hewan',
      'Sistem navigasi pada migrasi hewan',
    ]),
  ]),
  k('7', 'Menganalisis prinsip dan konsep cahaya dan optika pada alat-alat optik', [
    m('Cahaya dan Optika', [
      'Cahaya',
      'Optik geometrik',
      'Optik fisis',
      'Alat-alat optik',
      'Mata dan mekanisme kerja mata',
    ]),
  ]),
  k('8', 'Menerapkan konsep serta prinsip kelistrikan dan kemagnetan serta menganalisis karakteristik rangkaian arus', [
    m('Kelistrikan dan Kemagnetan', [
      'Listrik statis: gejala elektrostatis, muatan listrik, hukum Coulomb, medan listrik statis',
      'Isolator, semikonduktor, konduktor dan superkonduktor',
      'Arus, tegangan dan hambatan listrik',
      'Rangkaian arus searah',
      'Hukum Kirchhoff',
      'Energi dan daya listrik',
      'Magnet dan sifat-sifatnya',
      'Medan magnet di sekitar penghantar berarus listrik',
      'Gaya magnet pada muatan yang bergerak dalam medan magnet',
      'Gaya magnet pada penghantar berarus yang berada dalam medan magnet',
      'Ggl induksi',
      'Transformator',
      'Arus listrik pada sistem saraf',
    ]),
  ]),
  k('9', 'Menganalisis sistem tata surya dengan menerapkan hukum-hukum gerak dan menganalisis struktur bumi dan fenomena fisis yang terjadi padanya', [
    m('Ilmu Pengetahuan Bumi dan Antariksa (IPBA)', [
      'Sistem tata surya',
      'Matahari, Bumi, dan Bulan',
      'Struktur Bumi',
      'Fenomena gempa tektonik, gunung api dan tsunami',
      'Lapisan atmosfer',
    ]),
  ]),
  k('10', 'Menganalisis data ciri makhluk hidup, asal usul makhluk hidup dan faktor-faktor biotik dan abiotik yang mempengaruhinya', [
    m('Makhluk hidup dan lingkungannya', [
      'Asal usul makhluk hidup',
      'Ciri-ciri makhluk hidup',
      'Perbedaan makhluk hidup dan benda mati',
      'Pengukuran faktor abiotik dan biotik',
      'Interaksi faktor abiotik dengan abiotik, faktor biotik dengan abiotik, dan faktor biotik dengan biotik',
    ]),
  ]),
  k('11', 'Menerapkan konsep dan prinsip pengelompokan makhluk hidup untuk memahami konsep evolusi, keanekaragaman makhluk hidup dan pelestariannya', [
    m('Keanekaragaman dan pengelompokan makhluk hidup', [
      'Dasar-dasar klasifikasi',
      'Keanekaragaman tingkat gen, spesies, ekosistem',
      'Delapan dunia makhluk hidup (Regnum)',
      'Penyebab terjadinya keanekaragaman makhluk hidup',
      'Evolusi',
      'Usaha-usaha dan pentingnya pelestarian',
      'Metode atau teknik klasifikasi',
    ]),
  ]),
  k('12', 'Menganalisis struktur dan fungsi sel, peranan sel dan organisasi kehidupan', [
    m('Organisasi kehidupan', [
      'Struktur (bagian utama dan fungsi organel) dan fungsi sel',
      'Transportasi pada sel (difusi dan osmosis)',
      'Perbedaan sel tumbuhan dan sel hewan (eukariota) serta sel bakteri (prokariota)',
      'Konsep tingkatan organisasi kehidupan (sel, jaringan, organ, sistem organ, individu)',
    ]),
  ]),
  k('13', 'Menganalisis dinamika ekosistem, permasalahan lingkungan dan usaha-usaha konservasi lingkungan berdasarkan konsep dan prinsip ekologi', [
    m('Ekologi', [
      'Konsep spesies, populasi, komunitas, ekosistem dan biosfer',
      'Peran dan saling ketergantungan organisme dalam ekosistem',
      'Faktor-faktor yang mempengaruhi kelangsungan makhluk hidup',
      'Siklus biogeokimia',
      'Peranan organisme tanah',
      'Pengukuran kesuburan tanah',
      'Pentingnya tanah dan organisme yang hidup di tanah untuk keberlanjutan kehidupan',
      'Daya dukung lingkungan',
      'Habitat dan adaptasi makhluk hidup',
      'Konsep seleksi alam',
      'Konsep pencemaran lingkungan dan usaha-usaha penanggulangannya',
      'Dampak kegiatan industri terhadap lingkungan',
      'Hubungan kepadatan manusia terhadap kebutuhan air bersih, udara bersih, pangan, lahan, kesehatan dan kualitas lingkungan hidup',
      'Permasalahan lingkungan lokal, nasional, regional dan global',
      'Pemanasan global dan dampak bagi ekosistem',
      'Konservasi lingkungan',
      'Pembangunan berkelanjutan',
    ]),
  ]),
  k('14', 'Menganalisis struktur dan fungsi sel, jaringan dan organ pada tumbuhan, dan penyakit pada tumbuhan', [
    m('Struktur dan fungsi tumbuhan', [
      'Sel, jaringan dan organ pada tumbuhan',
      'Struktur serta fungsi organ tubuh tumbuhan',
      'Pemanfaatan prinsip tekanan pada transportasi tumbuhan',
      'Jenis hama dan penyakit yang umum menyerang tumbuhan',
    ]),
  ]),
  k('15', 'Menganalisis bagian, fungsi dan proses-proses metabolisme pada sistem organ, keterkaitan fungsi antara beberapa sistem organ, kelainan dan penyakit', [
    m('Sistem-sistem pada manusia dan hewan', [
      'Sistem pencernaan',
      'Sistem ekskresi',
      'Sistem pernapasan',
      'Sistem peredaran darah',
      'Sistem saraf dan indera',
      'Sistem gerak',
      'Sistem imun',
      'Sistem reproduksi',
      'Keterkaitan antar sistem organ dan homeostasis',
      'Kelainan dan penyakit pada sistem organ',
    ]),
  ]),
  k('16', 'Menganalisis data proses pada pewarisan sifat', [
    m('Pewarisan sifat', [
      'Konsep materi genetik (DNA, gen dan kromosom)',
      'Konsep resesif, dominan, dan intermediet (dominansi tak lengkap)',
      'Penyakit genetik',
      'Penerapan pewarisan sifat pada pemuliaan makhluk hidup',
      'Mutasi',
    ]),
  ]),
  k('17', 'Menguasai konsep, prinsip dan perkembangan bioteknologi dan perannya dalam kehidupan manusia', [
    m('Bioteknologi', [
      'Konsep bioteknologi dan cabang-cabang ilmu biologi yang berperan di dalamnya',
      'Produk bioteknologi konvensional dan modern yang ramah lingkungan',
      'Manfaat dan dampak bioteknologi',
      'GMO (genetically modified organisms)',
      'Aplikasi teknologi reproduksi',
      'Aplikasi bioteknologi pada sektor pangan, kesehatan dan lingkungan',
    ]),
  ]),
  k('18', 'Menganalisis data forensik untuk memecahkan kasus kriminal dan sengketa', [
    m('Forensik', [
      'Penerapan sains untuk pengungkapan kasus kriminal',
      'Sidik jari dan sidik jari DNA',
      'Identifikasi dalam forensik',
      'Penentuan jenis kelamin',
      'Tanda-tanda kematian',
      'Penyebab dan cara kematian',
      'Perkiraan waktu kematian korban',
      'Pemeriksaan korban kriminalitas',
      'Pengambilan sampel di tempat kejadian perkara',
    ], true),
  ]),
  k('19', 'Melakukan eksperimen, menganalisis data dan mengkomunikasikan hasil eksperimen', [
    m('Eksperimen', [
      'Merancang percobaan',
      'Menggunakan alat ukur sederhana',
      'Merangkai alat percobaan',
      'Melakukan observasi',
      'Mengumpulkan data',
      'Mengolah data',
      'Menginterpretasi data',
      'Menarik kesimpulan',
      'Memahami dan menerapkan keselamatan dan kesehatan kerja',
    ], true),
  ]),
];

const ipsSmp = [
  k('1', 'Menganalisis interaksi antar ruang dan pengaruhnya terhadap kehidupan manusia dalam aspek sosial, ekonomi, budaya dan pendidikan di wilayah Indonesia melalui peta, tabel dan grafik', [
    m('Kondisi Geografis Indonesia', [
      'Keunggulan letak, luas, dan geostrategis wilayah Indonesia',
      'Keadaan iklim dan cuaca Indonesia',
      'Bentuk muka bumi dan aktivitas penduduk Indonesia',
      'Keragaman flora dan fauna Indonesia',
      'Potensi dan persebaran sumber daya tanah',
      'Potensi dan persebaran sumber daya air',
      'Potensi dan persebaran sumber daya hutan',
      'Potensi dan persebaran sumber daya tambang',
      'Potensi dan persebaran sumber daya laut',
      'Peta dan pemanfaatannya dalam kehidupan',
      'Pengaruh letak wilayah terhadap keadaan alam Indonesia',
      'Kondisi tanah dan keuntungannya terhadap aktivitas pertanian',
      'Jaringan dan sarana transportasi berdasarkan kondisi geografis',
      'Pengaruh keadaan alam terhadap keragaman mata pencaharian',
      'Pengaruh kondisi geografis terhadap keragaman sosial budaya bangsa',
      'Kearifan lokal masyarakat berdasarkan kondisi lingkungan fisik dan manusia',
      'Pengaruh keunggulan lokasi terhadap kegiatan ekonomi (produksi, distribusi, dan konsumsi), transportasi, dan komunikasi',
      'Kegiatan wirausaha berbasis teknologi dengan pemanfaatan potensi sumber daya alam dan sumber daya manusia',
      'Peranan penduduk, modal, dan teknologi dalam pembangunan nasional',
      'Identifikasi wilayah NKRI dan hubungannya dengan pertahanan dan keamanan nasional',
      'Isu global dan dampaknya terhadap pembangunan nasional',
      'Konsep interaksi manusia dengan lingkungan alam',
      'Pengaruh konversi lahan pertanian menjadi lahan industri',
      'Potensi sumber daya alam serta kaitannya dengan mitigasi kebencanaan',
    ]),
  ]),
  k('2', 'Menganalisis perubahan keruangan dan interaksi antar ruang yang diakibatkan faktor alam, manusia, dan pengaruhnya terhadap kelangsungan kehidupan di negara ASEAN melalui grafik, tabel dan gambar secara kritis', [
    m('Interaksi antar ruang yang diakibatkan faktor alam dan manusia di negara-negara dunia', [
      'Kondisi geografis negara-negara di dunia',
      'Pluralitas masyarakat negara-negara di dunia dari etnis, agama, pekerjaan dan status sosial',
      'Keunggulan dan keterbatasan ruang dalam kegiatan sosial, ekonomi dan politik di negara-negara di dunia',
      'Peningkatan kualitas penduduk dalam menghadapi persaingan bebas masyarakat dunia',
      'Dinamika penduduk benua-benua di dunia',
    ]),
  ]),
  k('3', 'Mengevaluasi perubahan keruangan dan interaksi antar ruang negara-negara Asia dan negara-negara di benua lainnya serta dampaknya bagi kehidupan manusia', [
    m('Perubahan keruangan dan interaksi antar ruang negara-negara Asia dan benua lainnya', [
      'Karakteristik fisik dan sosial di negara-negara Asia dan pengaruhnya terhadap kegiatan ekonomi, sosial, dan budaya',
      'Sejarah persebaran bangsa-bangsa Asia dan pengaruhnya terhadap kehidupan sosial dan budaya',
      'Kerja sama antar negara Asia dan negara-negara di benua lain dalam bidang ekonomi, budaya dan pendidikan',
    ]),
  ]),
  k('4', 'Menganalisis jenis-jenis kelembagaan sosial, budaya, ekonomi dan politik dalam masyarakat', [
    m('Kelembagaan Sosial (Institusi Sosial)', [
      'Pengertian dan fungsi kelembagaan sosial',
      'Ciri-ciri kelembagaan sosial',
      'Jenis dan peran lembaga sosial',
      'Jenis dan peran lembaga politik/pemerintahan',
      'Jenis dan peran lembaga ekonomi',
      'Jenis dan peran lembaga agama',
      'Jenis dan peran lembaga kesehatan',
      'Jenis dan peran lembaga keluarga',
      'Fungsi lembaga sosial dalam peningkatan kualitas penduduk Indonesia',
      'Peran dan fungsi keragaman sosial, budaya dan religi dalam kehidupan sosial',
    ]),
  ]),
  k('5', 'Mengevaluasi fungsi dan peran kelembagaan sosial, budaya, ekonomi dan politik dalam masyarakat', [
    m('Fungsi dan Peran Institusi Sosial dalam menjaga Ketertiban Masyarakat', [
      'Pengertian penyimpangan sosial',
      'Jenis penyimpangan sosial',
      'Faktor-faktor penyebab timbulnya penyimpangan sosial',
      'Peranan dan fungsi kelembagaan sosial di masyarakat (sosial, budaya, ekonomi dan politik) dalam menangani penyimpangan sosial',
      'Strategi memecahkan masalah yang berkaitan dengan fungsi dan peran kelembagaan sosial dalam menangani penyimpangan sosial',
      'Strategi memecahkan masalah yang berkaitan dengan fungsi dan peran kelembagaan politik dalam menangani penyimpangan sosial',
      'Strategi memecahkan masalah yang berkaitan dengan fungsi dan peran kelembagaan ekonomi dalam menangani penyimpangan sosial',
    ]),
  ]),
  k('6', 'Menganalisis bentuk-bentuk dan sifat dinamika interaksi manusia dengan lingkungan alam, sosial, budaya, dan ekonomi', [
    m('Interaksi Manusia dengan Lingkungan Alam, Sosial, Budaya, dan Ekonomi', [
      'Pengertian interaksi sosial',
      'Pengertian sosialisasi',
      'Agen-agen sosialisasi',
      'Bentuk-bentuk interaksi manusia dengan lingkungan alam, sosial, budaya, dan ekonomi',
      'Faktor penyebab dan permasalahan yang timbul akibat interaksi manusia dengan lingkungan alam, sosial, budaya, dan ekonomi',
      'Cara mencegah dan mengatasi permasalahan yang timbul akibat interaksi manusia dengan lingkungan alam, sosial, budaya, dan ekonomi',
    ]),
    m('Dinamika Interaksi Sosial Manusia dengan Lingkungannya dalam Konteks Pembangunan di Indonesia', [
      'Pengertian dinamika interaksi',
      'Perubahan sosial ekonomi pada masa Orde Baru',
      'Perubahan sosial ekonomi pada masa Reformasi',
      'Dampak positif perubahan sosial pada era Reformasi',
      'Dampak negatif perubahan sosial pada era Reformasi',
      'Dampak globalisasi dan modernisasi pada perubahan tatanan sosial',
      'Dampak globalisasi pada perubahan tatanan budaya',
    ]),
  ]),
  k('7', 'Menganalisis pengaruh interaksi sosial terhadap kehidupan sosial dan kebangsaan', [
    m('Mobilitas sosial', [
      'Pengertian mobilitas sosial',
      'Bentuk mobilitas sosial',
      'Faktor pendorong mobilitas sosial',
      'Faktor penghambat mobilitas sosial',
      'Saluran mobilitas sosial',
      'Dampak mobilitas sosial bagi kehidupan',
    ]),
    m('Pluralitas', [
      'Perbedaan agama pada masyarakat Indonesia',
      'Perbedaan suku bangsa pada masyarakat Indonesia',
      'Perbedaan jenis pekerjaan pada masyarakat Indonesia',
      'Perbedaan jenis kelamin dan gender',
      'Potensi pluralitas masyarakat Indonesia',
    ]),
    m('Konflik dan Integrasi', [
      'Konflik dalam kehidupan sosial',
      'Faktor penyebab terjadinya konflik pada masyarakat Indonesia',
      'Integrasi sosial pada masyarakat Indonesia',
      'Faktor pendorong integrasi sosial',
      'Demokrasi dan kebebasan berpendapat yang bertanggung jawab di era digital',
      'Diaspora Indonesia',
    ]),
    m('Pemberdayaan masyarakat', [
      'Uang, pendapatan, investasi dan literasi keuangan',
      'Peranan komunitas dalam keluarga',
    ]),
  ]),
  k('8a', 'Menganalisis interaksi antara manusia dalam memenuhi kebutuhan manusia', [
    m('Pemenuhan kebutuhan manusia', [
      'Kelangkaan dan kebutuhan manusia',
      'Kegiatan ekonomi',
      'Tindakan, motif dan prinsip ekonomi',
    ]),
  ]),
  k('8b', 'Menganalisis peran pelaku ekonomi dalam perekonomian', [
    m('Pelaku kegiatan ekonomi', [
      'Peran BUMN dan BUMS dalam mengelola sumber daya alam',
      'Peran koperasi/UMKM dengan pemanfaatan teknologi dalam mengelola sumber daya alam',
      'Kewirausahaan',
      'Peran perdagangan internasional dan pasar bebas dalam kegiatan ekonomi',
    ]),
  ]),
  k('8c', 'Menganalisis peran pelaku ekonomi secara individual di dalam perekonomian', [
    m('Peran pelaku ekonomi secara individual', [
      'Permintaan dan penawaran',
      'Keseimbangan konsumen dan produsen',
      'Elastisitas permintaan dan penawaran',
      'Struktur pasar',
      'Pasar sebagai wadah interaksi sosial di bidang ekonomi',
      'Nilai guna barang dan jasa',
    ]),
  ]),
  k('8d', 'Menganalisis kegiatan perekonomian secara keseluruhan', [
    m('Kegiatan perekonomian secara keseluruhan (agregat)', [
      'Kebijakan ekonomi',
      'Diagram lingkar kegiatan ekonomi',
      'Uang dalam kegiatan ekonomi',
      'Inflasi',
      'Bank dan lembaga keuangan',
      'Ketenagakerjaan',
      'Pendapatan nasional',
      'Pertumbuhan ekonomi',
      'Sistem ekonomi',
    ]),
  ]),
  k('8e', 'Menganalisis interaksi sosial-ekonomi masyarakat dengan lingkungannya dalam konteks pembangunan ekonomi di Indonesia', [
    m('Pembangunan ekonomi', [
      'Kependudukan dan dampaknya terhadap pembangunan nasional',
      'Ekonomi maritim dan agrikultur',
      'Peran ASEAN dalam perekonomian',
      'Ekonomi kreatif dan digital',
      'Pusat keunggulan ekonomi',
      'Dinamika interaksi antar ruang dalam perekonomian di Indonesia',
      'Dinamika interaksi antar ruang dalam perekonomian secara regional maupun global',
    ]),
  ]),
  k('9', 'Menganalisis perubahan dan kesinambungan masyarakat di Nusantara pada masa Pra Aksara, Hindu-Buddha dan Islam untuk menghargai warisan sejarah dan nasionalisme', [
    m('Perubahan dan kesinambungan masyarakat Indonesia pada masa Pra Aksara, Hindu-Buddha dan Islam', [
      'Asal usul penduduk Indonesia',
      'Jalur migrasi nenek moyang bangsa Indonesia',
      'Perdagangan kurun niaga dan pengaruhnya',
      'Kehidupan sosial, ekonomi, budaya, dan perkembangan teknologi masyarakat Nusantara pada masa Pra Aksara',
      'Kehidupan sosial, ekonomi, budaya, dan perkembangan teknologi masyarakat Nusantara pada masa Hindu-Buddha',
      'Kehidupan sosial, budaya, ekonomi dan perkembangan teknologi di Nusantara pada masa Islam',
    ]),
  ]),
  k('10', 'Mengevaluasi perubahan dan kesinambungan dari masa penjajahan sampai tumbuhnya semangat kebangsaan', [
    m('Perubahan dan kesinambungan sosial, budaya, ekonomi, politik dari masa penjajahan sampai tumbuhnya semangat kebangsaan', [
      'Aspek geostrategis terhadap munculnya kolonialisme Barat di Indonesia',
      'Dampak Revolusi Industri bagi Indonesia',
      'Perubahan budaya, ekonomi, sosial, pendidikan dan teknologi pada masa Jepang',
      'Perubahan budaya, sosial, pendidikan, teknologi dan ekonomi (monopoli, kerja paksa, sewa tanah, tanam paksa) pada masa kolonial Barat',
      'Perjuangan rakyat Indonesia dalam menentang kolonialisme dan imperialisme',
    ]),
    m('Munculnya organisasi pergerakan dan tumbuhnya semangat kebangsaan', [
      'Perkembangan semangat kebangsaan pada masa pergerakan nasional',
      'Tokoh-tokoh pada masa pergerakan nasional',
    ]),
  ]),
  k('11', 'Mengevaluasi perubahan dan kesinambungan ruang dari masa kemerdekaan sampai awal reformasi', [
    m('Perubahan awal kemerdekaan ditinjau dari segi sosial, politik, ekonomi', [
      'Usaha perjuangan mempertahankan kemerdekaan Indonesia',
      'Peristiwa-peristiwa politik dan ekonomi pasca pengakuan kedaulatan',
      'Tokoh-tokoh pada awal kemerdekaan',
      'Dorongan internal dan eksternal kebangsaan yang berpengaruh pada masa awal kemerdekaan',
      'Interaksi Indonesia dengan negara-negara di dunia',
      'Dinamika politik, perubahan sosial ekonomi pada masa Orde Baru dan Reformasi',
      'Perkembangan teknologi pada masa awal kemerdekaan sampai awal Reformasi',
    ]),
  ]),
  k('12', 'Melakukan observasi bidang kajian IPS di lingkungan tempat tinggal peserta', [
    m('Observasi Lapangan', [
      'Menyajikan video observasi lapangan bidang IPS yang mengintegrasikan subbidang kajian geografi, sosiologi, ekonomi dan sejarah',
    ], true),
  ]),
];

export const silabusResmi = {
  smp: {
    matematika: matematikaSmp,
    ipa: ipaSmp,
    ips: ipsSmp,
  },
};
