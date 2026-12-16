// Penjelasan lengkap dan contoh soal untuk setiap konsep inti OSN SMP bidang IPS.
// Kunci modul dan istilah harus sama persis dengan silabusSmp.ips di osn-smp.js.
export const detailSmpIps = {
  geografi: {
    "Letak dan batas Indonesia": {
      detail:
        "Letak astronomis Indonesia berada pada 6°LU–11°LS dan 95°BT–141°BT. Posisi dekat ekuator ini menjadikan Indonesia beriklim tropis dengan suhu hangat sepanjang tahun, curah hujan tinggi, keanekaragaman hayati besar, serta dua musim akibat pergeseran angin monsun. Rentang bujur sekitar 46° juga membentuk tiga zona waktu, yaitu WIB, WITA, dan WIT, dengan selisih satu jam setiap 15° bujur.\n\nSecara geografis Indonesia terletak di antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik, sehingga berada di jalur perdagangan, pelayaran, dan pengaruh budaya dunia. Batas darat Indonesia berbatasan dengan Malaysia, Papua Nugini, dan Timor Leste, sedangkan batas laut meliputi India, Thailand, Vietnam, Filipina, dan negara di sekitar Selat Malaka hingga Samudra Pasifik. Kesalahan umum adalah menyamakan letak astronomis dengan letak geografis atau mengira seluruh wilayah Indonesia memiliki waktu yang sama. Pada soal, gunakan data letak untuk menjelaskan dampak iklim, ekonomi, atau perbedaan waktu antardaerah.",
      contohSoal: {
        soal: "Pesawat lepas landas dari Jakarta (WIB) pukul 08.00 dan tiba di Jayapura (WIT) setelah 4 jam perjalanan. Pukul berapa waktu setempat pesawat tiba, dan bagaimana letak astronomis Indonesia menjelaskan perbedaan waktu tersebut?",
        jawaban: "Pukul 14.00 WIT.",
        pembahasan:
          "Pesawat tiba pukul 12.00 WIB setelah 4 jam terbang. WIT berada dua jam lebih awal daripada WIB, sehingga 12.00 WIB = 14.00 WIT. Perbedaan ini muncul karena rentang bujur Indonesia sekitar 95°BT–141°BT terbagi menjadi tiga zona waktu, dan setiap 15° bujur berselisih satu jam. Jebakan umum adalah langsung menambahkan empat jam lalu dua jam atau lupa mengonversi zona waktu; cara aman adalah menyamakan semua waktu ke satu zona terlebih dahulu.",
      },
    },
    "Kondisi fisik wilayah": {
      detail:
        "Kondisi fisik Indonesia sangat beragam, mulai dari pegunungan, dataran tinggi, dataran rendah, hingga pesisir dan kepulauan. Relief pegunungan seperti Bukit Barisan di Sumatra, rangkaian gunung api di Jawa, dan Pegunungan Jayawijaya membentuk tanah vulkanik yang subur namun juga berpotensi bencana. Sebagian besar wilayah berupa perairan, dengan garis pantai sangat panjang, terumbu karang, dan kekayaan laut yang besar; secara geologis wilayah barat dan tengah tergolong Paparan Sunda dan Wallacea, sedangkan timur tergolong Paparan Sahul.\n\nIklim tropis dipengaruhi angin monsun: monsun barat membawa udara basah dari Asia sehingga terjadi musim hujan, sedangkan monsun timur dari Australia membawa udara kering sehingga terjadi musim kemarau. Suhu turun sekitar 0,6°C setiap kenaikan 100 m, sehingga dataran tinggi lebih sejuk. Kesalahan umum adalah mengira seluruh Indonesia selalu basah sepanjang tahun atau menyamakan musim di semua pulau. Dalam soal, hubungkan relief dan iklim dengan jenis tanaman, pola permukiman, serta risiko bencana.",
      contohSoal: {
        soal: "Kota Dieng berada pada ketinggian 1.600 m dpl. Jika suhu rata-rata permukaan laut 26,3°C dan suhu turun 0,6°C setiap kenaikan 100 m, hitung suhu rata-rata Dieng, lalu jelaskan mengapa kawasan itu cocok untuk tanaman sayur dataran tinggi.",
        jawaban: "Suhu rata-rata Dieng sekitar 16,7°C.",
        pembahasan:
          "Kenaikan 1.600 m setara 16 kali 100 m, sehingga penurunan suhunya 0,6 × 16 = 9,6°C. Suhu Dieng = 26,3 − 9,6 = 16,7°C. Suhu sejuk ini memperlambat penguapan dan mendukung tanaman sayur dataran tinggi seperti kentang, kubis, dan wortel. Jebakan umum adalah mengalikan 0,6 dengan 1.600 tanpa membaginya 100 terlebih dahulu.",
      },
    },
    "Peta dan skala": {
      detail:
        "Peta adalah gambaran konvensional permukaan bumi pada bidang datar yang diperkecil dengan skala tertentu. Komponen pentingnya meliputi judul, skala, legenda, orientasi atau arah mata angin, garis koordinat, simbol, dan inset. Skala menunjukkan perbandingan jarak pada peta terhadap jarak sebenarnya, misalnya skala 1 : 500.000 berarti 1 cm di peta mewakili 5 km di lapangan karena 500.000 cm = 5 km. Skala dapat ditulis numerik, verbal, atau grafis.\n\nRumus utamanya: jarak sebenarnya = jarak pada peta × penyebut skala, dan jarak pada peta = jarak sebenarnya ÷ penyebut skala. Skala yang lebih besar (penyebut kecil, misalnya 1 : 10.000) menghasilkan peta lebih detail, sedangkan skala kecil (misalnya 1 : 1.000.000) mencakup wilayah lebih luas. Kesalahan umum adalah lupa mengonversi cm ke km atau terbalik mengalikan dan membagi. Jika peta diperbesar atau diperkecil, jarak sebenarnya tetap, sedangkan jarak peta dan skala berubah.",
      contohSoal: {
        soal: "Pada peta berskala 1 : 250.000, jarak dua titik adalah 6 cm. Jika peta tersebut diperbesar 2 kali, tentukan skala peta baru dan jarak dua titik pada peta baru. Jelaskan mengapa skala berubah.",
        jawaban: "Skala baru 1 : 125.000 dan jarak pada peta baru 12 cm.",
        pembahasan:
          "Jarak sebenarnya = 6 cm × 250.000 = 1.500.000 cm = 15 km dan nilainya tetap. Setelah diperbesar 2 kali, jarak pada peta menjadi 6 × 2 = 12 cm, sehingga skala baru = 12 cm : 1.500.000 cm = 1 : 125.000. Jadi memperbesar peta memperkecil angka penyebut skala agar peta lebih detail. Jebakan umum adalah mengalikan penyebut skala dengan 2 sehingga menjadi 1 : 500.000, padahal arahnya terbalik.",
      },
    },
    "Dinamika litosfer": {
      detail:
        "Litosfer adalah lapisan kerak bumi yang terpecah menjadi lempeng-lempeng tektonik yang bergerak akibat arus konveksi mantel. Batas lempeng dapat bersifat divergen (saling menjauh dan membentuk kerak baru), konvergen (saling mendekat sehingga terjadi tumbukan atau subduksi), dan transform (bergeser mendatar). Indonesia berada di pertemuan Lempeng Eurasia, Lempeng Indo-Australia, dan Lempeng Pasifik, sehingga menjadi salah satu wilayah paling aktif secara tektonik di dunia.\n\nSubduksi Lempeng Indo-Australia di bawah Eurasia membentuk palung Jawa, gempa megathrust, dan rangkaian gunung api di Sumatra sampai Nusa Tenggara. Pergerakan sesar di darat juga memicu gempa dangkal. Dampaknya meliputi gempa bumi, letusan gunung api, tsunami, dan perubahan bentuk permukaan. Kesalahan umum adalah mengira semua gempa disebabkan gunung api atau semua gempa menimbulkan tsunami; tsunami memerlukan gempa dangkal di bawah laut dengan pergeseran vertikal besar. Gunakan konsep batas lempeng untuk menjelaskan persebaran bencana di peta.",
      contohSoal: {
        soal: "Pesisir barat Sumatra berulang kali mengalami gempa besar di zona megathrust dan tsunami. Jelaskan proses lempeng yang menyebabkannya serta syarat gempa yang dapat memicu tsunami. Mengapa gempa darat berkekuatan besar belum tentu menimbulkan tsunami?",
        jawaban: "Karena subduksi Lempeng Indo-Australia di bawah Lempeng Eurasia; tsunami terjadi bila gempa dangkal laut menggeser dasar laut secara vertikal.",
        pembahasan:
          "Lempeng Indo-Australia menunjam ke bawah Lempeng Eurasia dan menumpuk tekanan di zona megathrust. Saat tekanan terlepas tiba-tiba, dasar laut terangkat atau turun dan mengusik kolom air sehingga terbentuk gelombang tsunami. Tsunami memerlukan pusat gempa di bawah laut, kedalaman dangkal, dan pergeseran vertikal yang besar; gempa darat umumnya tidak mengusik kolom air. Jebakan umum adalah mengira semua gempa kuat pasti berujung tsunami.",
      },
    },
    "Interaksi keruangan": {
      detail:
        "Interaksi keruangan adalah hubungan saling memengaruhi dan saling ketergantungan antarwilayah yang timbul karena perbedaan potensi sumber daya, penduduk, dan kebutuhan. Interaksi diperkuat oleh mobilitas penduduk, komunikasi, transportasi, dan teknologi yang menurunkan biaya serta waktu tempuh. Semakin besar perbedaan potensi dan semakin mudah akses, semakin kuat interaksi yang terjadi.\n\nKonsep ini menjelaskan pola permukiman yang memusat di dekat sungai, jalan, atau pusat ekonomi, pertanian intensif di dataran rendah, serta keterkaitan desa-kota. Desa memasok pangan dan tenaga kerja, sementara kota menyediakan barang, jasa, pendidikan, dan pasar. Kesalahan umum adalah menganggap wilayah terpencil pasti tidak berinteraksi atau menyamakan interaksi dengan perpindahan orang saja. Pada soal analisis kasus, sebutkan arah aliran (barang, orang, informasi, uang), dampak positif seperti peningkatan pendapatan, dan dampak negatif seperti urbanisasi atau eksploitasi sumber daya.",
      contohSoal: {
        soal: "Pembangunan jalan dan jaringan internet di sebuah desa terpencil membuat hasil pertanian cepat terjual ke kota, tetapi banyak pemuda kemudian merantau ke kota. Analisis dampak interaksi keruangan tersebut bagi desa dan berikan satu saran kebijakan.",
        jawaban: "Interaksi meningkat: pemasaran hasil tani membaik dan pendapatan naik, tetapi desa berisiko kehilangan tenaga kerja muda (urbanisasi); perlu pengembangan agribisnis atau UMKM lokal.",
        pembahasan:
          "Jalan dan internet menurunkan hambatan jarak sehingga arus barang, informasi, dan orang antara desa dan kota menguat. Di satu sisi pasar hasil pertanian meluas, tetapi di sisi lain mobilitas pemuda meningkat dan desa kekurangan tenaga kerja produktif. Saran yang tepat adalah menumbuhkan lapangan kerja lokal melalui pengolahan hasil pertanian atau wisata berbasis desa. Jebakan umum adalah hanya melihat dampak positif atau menyebut interaksi keruangan identik dengan urbanisasi.",
      },
    },
  },
  sejarah: {
    "Sumber dan historiografi": {
      detail:
        "Sumber sejarah adalah jejak atau kesaksian masa lalu yang digunakan untuk merekonstruksi peristiwa. Sumber primer berasal dari masa peristiwa atau dibuat oleh pelaku/saksi sezaman, misalnya prasasti, dokumen asli, artefak, foto, dan surat kabar sezaman. Sumber sekunder adalah karya yang disusun kemudian berdasarkan sumber lain, seperti buku teks dan artikel riset, sedangkan sumber tersier merupakan rujukan lanjutan seperti ensiklopedia.\n\nHistoriografi adalah proses menulis sejarah melalui metode sejarah: heuristik (mencari sumber), kritik ekstern (menguji keaslian bahan dan waktu), kritik intern (menilai kredibilitas isi), interpretasi, dan historiografi (penulisan). Sumber primer belum tentu benar karena bisa memuat kepentingan penulis, sehingga tetap perlu dikritik. Kesalahan umum adalah menganggap semua benda kuno sebagai sumber primer atau mengira sumber sekunder tidak berguna. Pada soal, tentukan jenis sumber, nilai keandalannya, dan langkah penelitian yang tepat.",
      contohSoal: {
        soal: "Seorang peneliti memakai dua bahan tentang peristiwa tahun 1948: (A) surat asli yang ditulis seorang pejabat pada tahun 1948 dan (B) artikel majalah tahun 2020 yang mengutip surat tersebut. Identifikasi jenis kedua sumber, urutkan langkah metode sejarah, dan jelaskan mengapa sumber primer tetap perlu dikritik.",
        jawaban: "A sumber primer, B sumber sekunder; langkahnya heuristik, kritik, interpretasi, lalu historiografi.",
        pembahasan:
          "Surat A dibuat pada masa peristiwa sehingga tergolong primer, sedangkan artikel B ditulis kemudian sehingga tergolong sekunder. Peneliti menjalankan heuristik untuk mengumpulkan sumber, kritik ekstern dan intern untuk menguji keaslian serta kredibilitas, interpretasi untuk menafsirkan, lalu menuliskan hasilnya secara historiografis. Sumber primer tetap dikritik karena penulisnya bisa berpihak atau keliru, dan artikel sekunder bisa salah mengutip. Jebakan umum adalah menganggap sumber primer selalu objektif atau sumber sekunder pasti tidak dapat dipakai.",
      },
    },
    "Masa praaksara": {
      detail:
        "Masa praaksara atau nirleka adalah periode sebelum manusia mengenal tulisan. Di Indonesia masa ini berakhir sekitar abad ke-4 Masehi dengan munculnya prasasti Yupa dari Kerajaan Kutai. Berdasarkan alat dan teknologi, masa praaksara dibagi menjadi Paleolitikum (alat batu kasar seperti kapak perimbas dan alat serpih, hidup nomaden berburu-meramu), Mesolitikum (kapak pebble atau kapak Sumatra, alat tulang, kjokkenmoddinger, abris sous roche), Neolitikum (kapak persegi dan kapak lonjong, gerabah, mulai bercocok tanam dan menetap), Megalitikum (menhir, dolmen, sarkofagus, waruga), dan zaman logam atau perundagian (kapak corong, nekara, moko, teknik cetak lilin).\n\nPerubahan dari food gathering ke food producing menandai Revolusi Neolitikum yang mendorong permukiman tetap, kepemilikan lahan, dan organisasi sosial lebih kompleks. Kesalahan umum adalah menganggap Megalitikum sebagai bagian Paleolitikum atau mengira praaksara berarti tanpa kebudayaan. Pada soal, identifikasi masa berdasarkan ciri alat dan pola hidup yang mendukungnya.",
      contohSoal: {
        soal: "Di sebuah gua dekat sungai ditemukan alat serpih dari batu, kapak berbentuk pebble, alat dari tulang, serta tumpukan kulit kerang di mulut gua. Tentukan masa budaya temuan tersebut, pola hidupnya, dan alasan berdasarkan bukti yang ada.",
        jawaban: "Mesolitikum, dengan pola hidup berburu-meramu dan mengumpulkan makanan laut secara semi nomaden.",
        pembahasan:
          "Kapak pebble (kapak Sumatra), alat tulang, abris sous roche (gua tempat tinggal), dan kjokkenmoddinger (tumpukan kulit kerang) adalah ciri khas Mesolitikum. Bukti kulit kerang menunjukkan pemanfaatan hasil laut, sedangkan alat batu dan tulang menunjukkan aktivitas berburu serta meramu. Pola hidupnya belum sepenuhnya menetap karena belum ada bukti pertanian dan gerabah seperti pada Neolitikum. Jebakan umum adalah menyebut Paleolitikum hanya karena ada alat batu kasar, atau menyebut Neolitikum karena sudah tinggal di gua.",
      },
    },
    "Hindu-Buddha dan Islam": {
      detail:
        "Masuknya pengaruh Hindu-Buddha ke Nusantara melibatkan jalur perdagangan laut India-Tiongkok dan teori Brahmana, Kshatriya, Waisya, Sudra, serta arus balik. Kerajaan Kutai di Kalimantan Timur meninggalkan prasasti Yupa, Tarumanegara dikenal melalui Prasasti Ciaruteun, Sriwijaya menjadi kerajaan maritim yang menguasai Selat Malaka dan meninggalkan Prasasti Kedukan Bukit (683 M), Mataram Kuno menghasilkan Candi Borobudur (Buddha) dan Prambanan (Hindu), sedangkan Majapahit mencapai puncak pada masa Hayam Wuruk dan Gajah Mada dengan Kitab Negarakretagama.\n\nIslam masuk melalui perdagangan, perkawinan, pendidikan pesantren, tasawuf, seni, dan politik. Kesultanan seperti Samudera Pasai, Demak, Banten, Mataram Islam, Gowa-Tallo, serta Ternate dan Tidore berkembang dengan akulturasi budaya, misalnya masjid beratap tumpang, gamelan sekaten, dan wayang. Kesalahan umum adalah mengira Islam masuk melalui penaklukan militer atau menyebut Majapahit sebagai kerajaan Islam. Pada soal, kaitkan peninggalan dengan kerajaan, fungsi, dan proses akulturasinya.",
      contohSoal: {
        soal: "Prasasti berangka tahun 683 M menyebut ekspedisi dari Minanga Tamwan yang dipimpin Dapunta Hyang dan berhasil menaklukkan wilayah. Identifikasi prasasti dan kerajaannya, lalu jelaskan dua faktor yang menjadikan kerajaan itu kuat sebagai kerajaan maritim.",
        jawaban: "Prasasti Kedukan Bukit dari Kerajaan Sriwijaya; letak strategis di jalur Selat Malaka dan kekuatan armada laut serta penguasaan perdagangan.",
        pembahasan:
          "Prasasti Kedukan Bukit mencatat perjalanan suci dan penaklukan oleh Dapunta Hyang, yang dikaitkan dengan kebesaran Sriwijaya. Sriwijaya berkembang karena menguasai Selat Malaka, jalur sempit pertemuan perdagangan India dan Tiongkok, serta memiliki armada laut yang mampu mengawasi pelayaran dan memungut upeti. Faktor geografis dan penguasaan teknologi pelayaran saling menguatkan. Jebakan umum adalah menukar Prasasti Kedukan Bukit dengan Prasasti Yupa (Kutai) atau mengaitkannya dengan Majapahit.",
      },
    },
    "Kolonialisme dan pergerakan": {
      detail:
        "Kedatangan bangsa Barat dipicu pencarian rempah-rempah dan semangat gold, glory, gospel. Portugis menguasai Malaka pada 1511, Belanda mendarat melalui Cornelis de Houtman pada 1596, dan VOC didirikan pada 1602 dengan hak octrooi untuk memonopoli perdagangan rempah. VOC menerapkan pelayaran Hongi dan hak ekstirpasi, lalu bangkrut dan dibubarkan pada 1799. Pemerintah kolonial menerapkan tanam paksa (Cultuurstelsel) sejak 1830, sistem liberal, dan Politik Etis pada 1901 yang membuka pendidikan bagi kalangan terpelajar.\n\nPendidikan dan diskriminasi kolonial melahirkan pergerakan nasional, dimulai dari Budi Utomo (1908), Sarekat Islam, Indische Partij (1912), Perhimpunan Indonesia, PNI (1927), hingga Sumpah Pemuda 28 Oktober 1928. Berbeda dengan perlawanan kedaerahan seperti Diponegoro (1825–1830) dan Pattimura yang bersenjata, pergerakan nasional bersifat modern, terorganisasi, dan menggunakan pers serta diplomasi. Kesalahan umum adalah menyamakan tanam paksa dengan kebijakan Inggris atau mengira semua perlawanan bersifat nasional. Pada soal, bandingkan tujuan, strategi, dan dampak tiap periode.",
      contohSoal: {
        soal: "Bandingkan perlawanan Pangeran Diponegoro (1825–1830) dengan berdirinya Budi Utomo (1908). Jelaskan perbedaan strategi dan cakupannya, lalu sebutkan dua faktor pendorong lahirnya pergerakan nasional.",
        jawaban: "Diponegoro bersifat kedaerahan dan bersenjata; Budi Utomo bersifat modern, terpelajar, dan berorientasi pendidikan; dipicu Politik Etis dan diskriminasi kolonial.",
        pembahasan:
          "Perlawanan Diponegoro berpusat di Jawa, dipimpin bangsawan dan tokoh agama, serta menggunakan kekuatan senjata untuk melawan Belanda. Budi Utomo berdiri pada 1908 sebagai organisasi modern kalangan terpelajar yang menekankan pendidikan dan kebudayaan, sehingga menandai awal pergerakan nasional. Faktor pendorongnya antara lain kebijakan Politik Etis yang melahirkan kaum terpelajar dan diskriminasi kolonial yang memicu kesadaran kebangsaan. Jebakan umum adalah menyebut semua perlawanan sebelum 1908 sebagai pergerakan nasional atau menganggap Budi Utomo organisasi bersenjata.",
      },
    },
    "Kemerdekaan dan reformasi": {
      detail:
        "Proklamasi Kemerdekaan dibacakan Soekarno didampingi Hatta pada 17 Agustus 1945 di Jalan Pegangsaan Timur 56, Jakarta. Teks disusun oleh Soekarno, Hatta, dan Ahmad Soebardjo, lalu disepakati melalui PPKI. Peristiwa Rengasdengklok pada 16 Agustus 1945 menunjukkan desakan golongan muda agar proklamasi segera dilakukan tanpa menunggu campur tangan Jepang. Setelah merdeka, bangsa Indonesia mempertahankan kemerdekaan melalui pertempuran seperti 10 November 1945 di Surabaya dan Serangan Umum 1 Maret 1949, hingga pengakuan kedaulatan dalam Konferensi Meja Bundar (27 Desember 1949).\n\nDinamika pemerintahan bergerak dari Demokrasi Liberal (1950–1959), Demokrasi Terpimpin (1959–1965), Orde Baru (1966–1998), hingga Reformasi sejak 21 Mei 1998. Reformasi menuntut amendemen UUD 1945, penghapusan dwifungsi ABRI, otonomi daerah, pemilu langsung, dan kebebasan pers. Kesalahan umum adalah mengira proklamasi disusun PPKI atau mencampur urutan periode. Pada soal kronologi, letakkan peristiwa pada tahun yang tepat dan jelaskan sebab-akibatnya.",
      contohSoal: {
        soal: "Mengapa peristiwa Rengasdengklok pada 16 Agustus 1945 penting dalam kronologi Proklamasi? Kaitkan dengan perbedaan sikap golongan muda dan golongan tua, serta jelaskan hasil kesepakatannya.",
        jawaban: "Karena golongan muda mendesak proklamasi segera tanpa campur tangan Jepang; golongan tua menginginkan melalui PPKI, lalu disepakati proklamasi pada 17 Agustus 1945.",
        pembahasan:
          "Golongan muda seperti Sukarni, Wikana, dan Chaerul Saleh membawa Soekarno-Hatta ke Rengasdengklok agar terhindar dari pengaruh Jepang dan proklamasi tidak dianggap hadiah Jepang. Golongan tua menginginkan proklamasi melalui PPKI agar tertib dan menghindari pertumpahan darah. Setelah Rengasdengklok, kedua golongan sepakat memproklamasikan kemerdekaan pada 17 Agustus 1945 setelah teks disusun di rumah Laksamana Maeda. Jebakan umum adalah mengira proklamasi terjadi di Rengasdengklok atau pada 16 Agustus 1945.",
      },
    },
  },
  ekonomi: {
    "Kelangkaan dan biaya peluang": {
      detail:
        "Kelangkaan ekonomi terjadi karena kebutuhan manusia tidak terbatas sedangkan sumber daya produktif terbatas. Sumber daya mencakup tanah, tenaga kerja, modal, dan kewirausahaan. Kelangkaan bersifat relatif: suatu barang langka bila dibandingkan dengan kebutuhan, bukan semata-mata karena jumlahnya sedikit. Karena kelangkaan, individu dan masyarakat harus membuat pilihan dan menentukan skala prioritas.\n\nSetiap pilihan menimbulkan biaya peluang (opportunity cost), yaitu nilai alternatif terbaik yang dikorbankan. Biaya peluang bukan jumlah seluruh alternatif yang tidak dipilih dan tidak selalu berbentuk uang; waktu dan manfaat yang hilang juga termasuk. Biaya eksplisit adalah pengeluaran nyata, sedangkan biaya implisit adalah nilai peluang dari sumber daya yang dimiliki sendiri. Kesalahan umum adalah menjumlahkan semua alternatif atau hanya menghitung uang yang dikeluarkan. Pada soal, urutkan manfaat alternatif lalu ambil yang tertinggi sebagai biaya peluang.",
      contohSoal: {
        soal: "Rina memiliki waktu libur dan dapat memilih tiga kegiatan: menonton film dengan kepuasan setara Rp60.000, bekerja paruh waktu dengan upah Rp75.000, atau mengikuti kursus memasak dengan manfaat setara Rp90.000. Jika Rina memilih kursus memasak, berapa biaya peluangnya dan mengapa bukan Rp60.000 atau Rp135.000?",
        jawaban: "Rp75.000, yaitu nilai alternatif terbaik yang dikorbankan.",
        pembahasan:
          "Biaya peluang hanya mengambil alternatif terbaik di antara pilihan yang tidak diambil, yaitu bekerja paruh waktu dengan nilai Rp75.000. Pilihan menonton film (Rp60.000) bukan yang terbaik sehingga tidak dihitung, dan Rp135.000 adalah jumlah kedua alternatif yang diabaikan yang justru merupakan kesalahan umum. Pilihan kursus dipilih karena manfaatnya paling tinggi, Rp90.000. Jebakan lainnya adalah menganggap biaya peluang selalu berupa uang tunai padahal waktu dan kepuasan juga bernilai.",
      },
    },
    "Permintaan dan penawaran": {
      detail:
        "Permintaan adalah jumlah barang yang ingin dan mampu dibeli konsumen pada berbagai tingkat harga, sedangkan penawaran adalah jumlah barang yang ingin dijual produsen. Hukum permintaan menyatakan hubungan negatif antara harga dan jumlah diminta, sedangkan hukum penawaran menyatakan hubungan positif. Perubahan harga barang itu sendiri menyebabkan pergerakan sepanjang kurva; perubahan pendapatan, selera, harga barang substitusi atau komplementer, teknologi, biaya produksi, pajak, subsidi, dan ekspektasi menggeser kurva.\n\nKeseimbangan pasar terjadi saat jumlah diminta sama dengan jumlah ditawarkan (Qd = Qs). Di atas harga keseimbangan terjadi surplus atau kelebihan penawaran, sedangkan di bawahnya terjadi shortage atau kelebihan permintaan. Elastisitas mengukur kepekaan jumlah terhadap harga; kebutuhan pokok cenderung tidak elastis. Kesalahan umum adalah mengira perubahan harga sendiri menggeser kurva atau salah menafsirkan tanda positif dan negatif pada fungsi. Pada soal, hitung ekuilibrium lalu bandingkan dengan kebijakan harga pemerintah.",
      contohSoal: {
        soal: "Diketahui Qd = 200 − 4P dan Qs = −40 + 6P, dengan Q dalam ribuan unit dan P dalam ribuan rupiah. Hitung harga dan kuantitas keseimbangan. Jika pemerintah menetapkan harga maksimum P = 15, apakah terjadi kelebihan permintaan atau penawaran? Hitung besarnya.",
        jawaban: "Keseimbangan P = 24 dan Q = 104 ribu unit; pada P = 15 terjadi kelebihan permintaan 90 ribu unit.",
        pembahasan:
          "Samakan Qd = Qs: 200 − 4P = −40 + 6P sehingga 240 = 10P dan P = 24; substitusi memberi Q = 200 − 96 = 104 ribu unit. Harga maksimum 15 berada di bawah harga keseimbangan, sehingga jumlah diminta = 200 − 60 = 140 ribu unit dan jumlah ditawarkan = −40 + 90 = 50 ribu unit. Selisihnya 140 − 50 = 90 ribu unit merupakan kelebihan permintaan (shortage). Jebakan umum adalah menghitung selisih dengan tanda terbalik atau lupa bahwa harga di bawah ekuilibrium memicu kelangkaan, bukan surplus.",
      },
    },
    "Inflasi dan indeks harga": {
      detail:
        "Inflasi adalah kenaikan harga barang dan jasa secara umum dan terus-menerus dalam periode tertentu. Inflasi diukur dengan indeks harga konsumen (IHK) melalui rumus (IHK_t − IHK_t−1) ÷ IHK_t−1 × 100%. Inflasi dapat disebabkan sisi permintaan (demand-pull), kenaikan biaya produksi (cost-push), atau gejolak harga impor. Berdasarkan lajunya, inflasi ringan di bawah 10%, sedang 10–30%, berat 30–100%, dan hiperinflasi di atas 100%.\n\nDampak inflasi adalah menurunnya daya beli, terutama bagi penerima pendapatan tetap; sebaliknya pinjaman dengan bunga tetap menjadi lebih ringan. Deflasi adalah penurunan harga secara umum, sedangkan disinflasi adalah laju inflasi yang melambat. Kebijakan untuk mengendalikannya meliputi kebijakan moneter (suku bunga dan likuiditas), fiskal (pajak dan belanja), serta operasi pasar. Kesalahan umum adalah mengira kenaikan harga satu komoditas sudah disebut inflasi atau membagi dengan IHK periode baru. Pada soal, hitung persentase dengan IHK tahun sebelumnya.",
      contohSoal: {
        soal: "Indeks Harga Konsumen suatu negara adalah 120 pada 2024, 132 pada 2025, dan 138,6 pada 2026. Hitung laju inflasi tahun 2025 dan 2026, lalu tentukan apakah kondisi 2026 disebut inflasi, deflasi, atau disinflasi. Jelaskan alasannya.",
        jawaban: "Inflasi 2025 = 10%; inflasi 2026 = 5%; kondisi 2026 disebut disinflasi karena laju inflasi melambat, meskipun harga masih naik.",
        pembahasan:
          "Inflasi 2025 = (132 − 120) ÷ 120 × 100% = 10%, sedangkan inflasi 2026 = (138,6 − 132) ÷ 132 × 100% = 6,6 ÷ 132 × 100% = 5%. Karena IHK masih naik tetapi dengan persentase lebih kecil, keadaan ini disinflasi, bukan deflasi yang berarti IHK turun. Jebakan umum adalah membagi dengan IHK tahun terbaru atau menyebut penurunan laju inflasi sebagai deflasi.",
      },
    },
    "Pendapatan nasional": {
      detail:
        "Pendapatan nasional adalah jumlah nilai barang dan jasa akhir yang dihasilkan suatu negara selama satu periode. Produk Domestik Bruto (PDB) menghitung output oleh seluruh faktor produksi di dalam wilayah negara, sedangkan Produk Nasional Bruto (PNB) = PDB + pendapatan warga negara di luar negeri − pendapatan warga asing di dalam negeri. PDB dapat dihitung dengan pendekatan produksi (nilai tambah), pengeluaran (Y = C + I + G + X − M), dan pendapatan (sewa + upah + bunga + laba).\n\nPDB harga berlaku dipengaruhi inflasi, sedangkan PDB riil atau konstan dipakai untuk mengukur pertumbuhan ekonomi: g = (PDB_t − PDB_t−1) ÷ PDB_t−1 × 100%. Pendapatan per kapita = PDB ÷ jumlah penduduk. Angka ini merupakan rata-rata agregat sehingga tidak menunjukkan distribusi pendapatan dan mengabaikan aktivitas informal serta kerusakan lingkungan. Kesalahan umum adalah menyamakan PDB dengan PNB atau membagi dengan angkatan kerja. Pada soal, perhatikan tahun dasar, satuan triliun, dan jumlah penduduk.",
      contohSoal: {
        soal: "Data suatu negara (triliun rupiah): PDB 2024 = 10.000, PDB 2025 = 10.500, pendapatan warga negara di luar negeri = 200, pendapatan warga asing di dalam negeri = 500, dan jumlah penduduk 2025 = 250 juta jiwa. Hitung pertumbuhan ekonomi 2025, PNB 2025, dan pendapatan per kapita berdasarkan PDB 2025.",
        jawaban: "Pertumbuhan ekonomi 5%; PNB Rp10.200 triliun; pendapatan per kapita Rp42 juta per jiwa.",
        pembahasan:
          "Pertumbuhan = (10.500 − 10.000) ÷ 10.000 × 100% = 5%. PNB = PDB + pendapatan warga di luar negeri − pendapatan warga asing di dalam negeri = 10.500 + 200 − 500 = 10.200 triliun. Pendapatan per kapita = 10.500 triliun ÷ 250 juta jiwa = Rp42 juta per jiwa. Jebakan umum adalah memakai PDB 2024 sebagai pembilang pertumbuhan, menukar arah penyesuaian PNB, atau membagi dengan angkatan kerja alih-alih total penduduk.",
      },
    },
    "Uang, bank, dan kebijakan": {
      detail:
        "Uang adalah benda yang diterima umum sebagai alat pembayaran dan memenuhi fungsi sebagai alat tukar, satuan nilai, penyimpan nilai, dan pembayaran utang. Syarat uang antara lain diterima umum, tahan lama, mudah dibagi, mudah dibawa, jumlahnya terbatas, dan nilainya stabil. Uang kartal (logam dan kertas) dan uang giral (simpanan di bank yang dapat ditarik dengan cek atau transfer) membentuk uang beredar. Bank sentral, yaitu Bank Indonesia, bertugas menjaga stabilitas nilai rupiah, mengatur uang beredar, menetapkan suku bunga acuan, dan mengawasi sistem pembayaran, sedangkan bank umum menghimpun dana lalu menyalurkannya sebagai kredit.\n\nKebijakan moneter bersifat ekspansif (menurunkan suku bunga, membeli surat berharga) untuk mendorong ekonomi, atau kontraktif (menaikkan suku bunga, menjual surat berharga) untuk menekan inflasi. Kebijakan fiskal dijalankan pemerintah melalui pajak, belanja, dan subsidi. Kesalahan umum adalah mengira bank umum mencetak uang atau menjual surat berharga justru menambah likuiditas. Pada soal kebijakan, jelaskan arah transmisinya sampai ke permintaan agregat dan inflasi.",
      contohSoal: {
        soal: "Untuk menahan kenaikan inflasi, Bank Indonesia menaikkan suku bunga acuan dan menjual surat berharga negara di pasar terbuka. Jelaskan mekanisme kedua langkah tersebut hingga dapat menurunkan tekanan inflasi, dan sebutkan jenis kebijakan yang ditempuh.",
        jawaban: "Kebijakan moneter kontraktif: suku bunga naik menurunkan kredit dan permintaan agregat, penjualan surat berharga menyerap likuiditas sehingga uang beredar berkurang dan inflasi mereda.",
        pembahasan:
          "Kenaikan suku bunga acuan meningkatkan biaya pinjaman sehingga konsumsi dan investasi yang dibiayai kredit menurun, lalu permintaan agregat melemah dan harga tidak terdorong naik. Menjual surat berharga negara di pasar terbuka menarik uang dari masyarakat ke bank sentral sehingga likuiditas dan uang beredar berkurang. Keduanya merupakan kebijakan moneter kontraktif yang bertujuan menekan inflasi. Jebakan umum adalah mengira menjual surat berharga menambah uang beredar, padahal membeli surat berharga yang bersifat ekspansif.",
      },
    },
  },
  sosiologi: {
    "Interaksi sosial": {
      detail:
        "Interaksi sosial adalah hubungan timbal balik antara individu, individu dengan kelompok, atau antarkelompok. Syaratnya adalah kontak sosial (dapat langsung atau tidak langsung melalui media) dan komunikasi yang mengandung makna. Faktor pendorongnya meliputi imitasi, identifikasi, sugesti, simpati, dan empati.\n\nBentuk interaksi asosiatif menyatukan masyarakat, yaitu kerja sama, akomodasi (kompromi, mediasi, konsiliasi, arbitrase), asimilasi, dan akulturasi. Sebaliknya, bentuk disosiatif merenggangkan hubungan, yaitu kompetisi, kontravensi, dan konflik. Akomodasi hanya meredakan pertentangan, bukan selalu menghilangkan akar masalah; asimilasi melebur identitas menjadi budaya baru, sedangkan akulturasi memadukan unsur budaya tanpa menghilangkan identitas asli. Kesalahan umum adalah menganggap kompetisi selalu berujung konflik atau menyamakan akulturasi dengan asimilasi. Pada soal, klasifikasikan contoh berdasarkan ada tidaknya kerja sama dan dampaknya terhadap persatuan.",
      contohSoal: {
        soal: "Dua sekolah bersaing ketat dalam lomba debat, tetapi setelah lomba keduanya bekerja sama mengadakan kegiatan donor darah bersama. Klasifikasikan bentuk interaksi sosial yang terjadi dan jelaskan alasan serta syarat yang terpenuhi.",
        jawaban: "Kompetisi (disosiatif) saat lomba dan kerja sama (asosiatif) saat donor darah; keduanya melibatkan kontak dan komunikasi.",
        pembahasan:
          "Saat lomba, kedua sekolah berusaha mencapai prestasi masing-masing tanpa saling menghancurkan, sehingga termasuk kompetisi yang bersifat disosiatif. Setelah lomba, mereka bekerja sama karena memiliki tujuan bersama yang menguntungkan, sehingga termasuk kerja sama yang bersifat asosiatif. Kedua bentuk interaksi terjadi karena ada kontak sosial dan komunikasi yang bermakna. Jebakan umum adalah menganggap kompetisi selalu identik dengan konflik atau mengira satu hubungan sosial hanya dapat mengandung satu bentuk interaksi.",
      },
    },
    "Nilai dan norma": {
      detail:
        "Nilai sosial adalah gagasan abstrak tentang apa yang dianggap baik, benar, indah, dan patut dalam masyarakat. Nilai berfungsi sebagai pedoman perilaku, alat pengendali sosial, dan identitas kelompok. Norma sosial adalah aturan konkret tentang perilaku yang disertai sanksi bagi pelanggar. Hubungannya, nilai menjadi dasar lahirnya norma, sedangkan norma menjabarkan nilai dalam perilaku sehari-hari.\n\nMenurut tingkatannya, norma meliputi cara (usage), kebiasaan (folkways), tata kelakuan (mores), dan adat istiadat (custom). Berdasarkan sumbernya dikenal norma kesopanan, kesusilaan, agama, dan hukum. Norma hukum memiliki sanksi paling tegas karena ditegakkan negara, sedangkan norma lain sanksinya berupa celaan sosial, rasa bersalah, atau sanksi agama. Kesalahan umum adalah menyamakan nilai dengan norma atau mengira adat memiliki sanksi formal seperti hukum. Pada soal kasus, tentukan jenis norma yang dilanggar, sumber sanksinya, dan fungsi norma dalam keteraturan sosial.",
      contohSoal: {
        soal: "Perhatikan tiga peristiwa: (A) siswa mengucapkan salam dan menghormati guru, (B) warga mengucilkan pelaku pencurian di kampung, (C) negara memenjarakan pelaku korupsi. Tentukan norma yang berlaku dan bentuk sanksinya pada masing-masing peristiwa.",
        jawaban: "A norma kesopanan (sanksi sosial ringan seperti teguran), B norma kebiasaan atau tata kelakuan (pengucilan sosial), C norma hukum (sanksi pidana oleh negara).",
        pembahasan:
          "Peristiwa A diatur norma kesopanan yang sanksinya berupa celaan atau teguran sosial apabila dilanggar. Peristiwa B melibatkan norma kebiasaan atau tata kelakuan dengan sanksi sosial berupa pengucilan dari masyarakat. Peristiwa C termasuk norma hukum karena pelanggarannya diancam sanksi tegas oleh negara melalui lembaga peradilan. Jebakan umum adalah menyebut semua sanksi sebagai sanksi hukum atau mengira norma kesopanan tidak memiliki sanksi sama sekali.",
      },
    },
    "Sosialisasi": {
      detail:
        "Sosialisasi adalah proses belajar nilai, norma, peran, dan keterampilan sosial agar individu dapat berfungsi dalam masyarakat. Sosialisasi berlangsung sepanjang hayat melalui agen keluarga, teman sebaya, sekolah, media massa, agama, dan lingkungan kerja. Keluarga merupakan agen sosialisasi primer yang membentuk dasar kepribadian dan kepercayaan, sedangkan sekolah dan teman sebaya termasuk sosialisasi sekunder yang memperluas peran di luar keluarga.\n\nPola sosialisasi dapat bersifat represif melalui hukuman dan kepatuhan, atau partisipatif melalui dialog dan penghargaan. Proses ini juga mencakup desosialisasi (melepaskan peran lama) dan resosialisasi (mempelajari peran baru), misalnya saat masuk panti atau lembaga pemasyarakatan. Kesalahan umum adalah mengira sosialisasi berakhir saat dewasa atau menyamakannya dengan interaksi sosial biasa. Pada soal kasus, identifikasi agen, jenis sosialisasi, dan nilai yang diinternalisasi.",
      contohSoal: {
        soal: "Seorang anak tumbuh dalam keluarga yang membiasakan membaca dan bermusyawarah. Di sekolah ia aktif dalam OSIS, dan saat magang ia belajar budaya kerja tim. Identifikasi agen sosialisasi primer dan sekunder dalam kasus tersebut, serta jelaskan fungsi sosialisasi primer bagi anak itu.",
        jawaban: "Keluarga adalah agen primer; sekolah (OSIS) dan tempat magang adalah agen sekunder; sosialisasi primer membentuk dasar nilai, kebiasaan, dan kepribadian.",
        pembahasan:
          "Keluarga menjadi agen sosialisasi primer karena menanamkan nilai membaca dan musyawarah sejak dini secara intim dan berulang. Sekolah melalui OSIS dan tempat magang berperan sebagai agen sekunder yang mengenalkan peran organisasi, kepemimpinan, dan kerja sama di luar keluarga. Sosialisasi primer penting karena menjadi fondasi kepribadian yang memengaruhi cara anak berinteraksi pada tahap berikutnya. Jebakan umum adalah menyebut sekolah sebagai agen primer atau menganggap sosialisasi hanya terjadi pada masa kanak-kanak.",
      },
    },
    "Kelompok dan stratifikasi": {
      detail:
        "Kelompok sosial adalah kumpulan individu yang berinteraksi secara teratur, memiliki kesadaran sebagai anggota, tujuan bersama, struktur, dan norma. Kelompok primer seperti keluarga dan sahabat bersifat kecil, intim, dan tatap muka, sedangkan kelompok sekunder seperti organisasi formal bersifat lebih besar, impersonal, dan berorientasi tujuan. Kelompok juga dapat dibedakan menjadi in-group dan out-group, membership group dan reference group, paguyuban (Gemeinschaft) dan patembayan (Gesellschaft).\n\nStratifikasi sosial adalah pelapisan masyarakat secara hierarkis berdasarkan kekayaan, kekuasaan, prestise, atau pendidikan. Stratifikasi bersifat tertutup bila status diwariskan seperti sistem kasta atau feodal, terbuka bila dipengaruhi usaha dan pendidikan, serta campuran bila sebagian dapat diubah. Diferensiasi sosial adalah perbedaan horizontal tanpa tingkatan, misalnya perbedaan suku, agama, atau pekerjaan. Kesalahan umum adalah menyamakan stratifikasi dengan diferensiasi atau mengira strata selalu didasarkan pada uang. Pada soal kasus, tentukan dasar, bentuk, dan sifat pelapisannya.",
      contohSoal: {
        soal: "Di suatu kota, keluarga pemilik tanah luas juga menduduki jabatan penting dan sangat dihormati. Di kota lain, guru, petani, dan pedagang memiliki pekerjaan berbeda tanpa ada yang dianggap lebih tinggi secara sosial. Bedakan kedua fenomena tersebut dan sebutkan dasar pembedanya.",
        jawaban: "Fenomena pertama stratifikasi sosial (vertikal) dengan dasar kekayaan, kekuasaan, dan prestise; fenomena kedua diferensiasi sosial (horizontal) berdasarkan pekerjaan.",
        pembahasan:
          "Fenomena pertama menunjukkan pelapisan bertingkat karena satu keluarga menikmati kekayaan, kekuasaan, dan kehormatan sekaligus sehingga berada di strata atas; ini stratifikasi dengan sifat cenderung tertutup atau campuran. Fenomena kedua menunjukkan perbedaan horizontal yang tidak menempatkan satu pekerjaan lebih tinggi daripada yang lain, sehingga termasuk diferensiasi sosial. Pembeda utamanya adalah ada tidaknya hierarki atau tingkatan. Jebakan umum adalah menyebut perbedaan pekerjaan sebagai stratifikasi atau mengira stratifikasi selalu didasarkan pada kekayaan saja.",
      },
    },
    "Mobilitas dan perubahan sosial": {
      detail:
        "Mobilitas sosial adalah perpindahan status atau kedudukan individu atau kelompok dalam struktur masyarakat. Mobilitas horizontal berupa perpindahan ke kedudukan setara, sedangkan mobilitas vertikal dapat naik (social climbing) atau turun (social sinking). Berdasarkan generasinya dibedakan mobilitas intragenerasi (dalam satu generasi) dan antargenerasi (antarorang tua dan anak), serta mobilitas geografis seperti transmigrasi dan urbanisasi. Faktor pendorongnya meliputi pendidikan, ekonomi, politik, teknologi, dan prestasi, sedangkan penghambatnya meliputi diskriminasi, kemiskinan, dan adat feodal.\n\nPerubahan sosial adalah pergeseran struktur, nilai, dan pola perilaku masyarakat. Perubahan dapat lambat (evolusi) atau cepat (revolusi), direncanakan atau tidak, serta dipicu teknologi, kontak budaya, konflik, dan penemuan baru. Kesalahan umum adalah mengira mobilitas vertikal hanya bergerak naik, menganggap semua perubahan cepat sebagai revolusi, atau mencampur mobilitas geografis dengan mobilitas status. Pada soal, sebutkan jenis mobilitas dan faktor penyebabnya secara spesifik.",
      contohSoal: {
        soal: "Bu Sari pindah mengajar dari SMA A ke SMA B dengan jabatan dan gaji setara. Tiga tahun kemudian ia diangkat menjadi kepala sekolah di SMA B. Identifikasi dua jenis mobilitas yang dialaminya dan jelaskan faktor pendorong yang paling mungkin.",
        jawaban: "Pindah sekolah setara = mobilitas horizontal (sekaligus geografis); diangkat menjadi kepala sekolah = mobilitas vertikal naik; didorong pendidikan, pengalaman, dan prestasi kerja.",
        pembahasan:
          "Perpindahan Bu Sari ke sekolah lain dengan jabatan dan gaji setara tidak mengubah kedudukan sosialnya, sehingga termasuk mobilitas horizontal dan juga mobilitas geografis. Pengangkatannya sebagai kepala sekolah menaikkan kedudukannya dalam struktur organisasi, sehingga termasuk mobilitas vertikal naik (social climbing). Faktor pendorong yang paling mungkin adalah pendidikan, pengalaman mengajar, dan prestasi kerjanya. Jebakan umum adalah menyebut pindah sekolah sebagai mobilitas vertikal atau mengira mobilitas horizontal berarti turun status.",
      },
    },
    "Lembaga sosial dan kontrol sosial": {
      detail:
        "Lembaga sosial adalah sistem norma dan nilai yang mengatur pemenuhan kebutuhan pokok masyarakat. Ciri lembaga sosial antara lain memiliki tujuan, tata tertib, lambang, alat kelengkapan, dan bertahan lebih lama daripada anggotanya. Lembaga keluarga menjalankan fungsi reproduksi, sosialisasi, ekonomi, afeksi, dan perlindungan; lembaga pendidikan berfungsi menransfer pengetahuan, sosialisasi, seleksi, dan inovasi; lembaga agama memberi pedoman hidup dan ketenteraman; lembaga ekonomi mengatur produksi, distribusi, dan konsumsi; serta lembaga politik mengatur kekuasaan dan integrasi.\n\nKontrol sosial adalah upaya menjaga keteraturan dengan mencegah atau menindak pelanggaran. Kontrol sosial preventif dilakukan sebelum pelanggaran, misalnya penyuluhan, nasihat, dan sosialisasi norma, sedangkan kontrol sosial represif dilakukan sesudah pelanggaran melalui sanksi atau hukuman. Caranya dapat persuasif (dialog, ajakan) atau koersif (paksaan, kekerasan). Kesalahan umum adalah menganggap kontrol sosial hanya urusan polisi atau menyamakan lembaga sosial dengan gedung. Pada soal, pisahkan tindakan preventif atau represif dan sebutkan agen yang berperan.",
      contohSoal: {
        soal: "Sebuah sekolah memasang rambu larangan merokok, mengadakan penyuluhan bahaya narkoba, dan memberi skorsing kepada siswa yang tetap melanggar. Analisis bentuk dan sifat kontrol sosial pada ketiga tindakan tersebut.",
        jawaban: "Rambu bersifat preventif, penyuluhan preventif-persuasif, dan skorsing represif; semuanya kontrol sosial untuk menjaga keteraturan.",
        pembahasan:
          "Rambu larangan dan penyuluhan dilakukan sebelum pelanggaran terjadi untuk mengingatkan serta mengajak siswa (persuasif), sehingga termasuk kontrol sosial preventif. Skorsing diberikan setelah pelanggaran sebagai sanksi, sehingga termasuk kontrol sosial represif. Ketiganya dijalankan sekolah sebagai agen kontrol sosial formal untuk menjaga ketertiban. Jebakan umum adalah menyebut sanksi sebagai tindakan preventif atau mengira kontrol sosial hanya berupa hukuman.",
      },
    },
  },
  "interaksi-manusia-dan-lingkungan": {
    "Pandangan hubungan manusia-lingkungan": {
      detail:
        "Determinisme lingkungan adalah pandangan yang menyatakan kondisi alam menentukan kehidupan, budaya, dan pola aktivitas manusia. Contohnya, iklim kering mendorong masyarakat menggantungkan hidup pada peternakan nomaden. Kelemahan pandangan ini adalah menganggap manusia pasif dan mengabaikan teknologi, kreativitas, serta pilihan budaya. Sebaliknya, posibilisme yang dikaitkan dengan Paul Vidal de la Blache menyatakan alam hanya menyediakan kemungkinan, sedangkan manusia memilih cara memanfaatkannya sesuai tingkat teknologi dan budaya.\n\nDalam perkembangannya, hubungan manusia dan lingkungan dipahami sebagai interaksi timbal balik: alam membatasi sekaligus memberi peluang, sementara manusia mengubah lingkungan melalui pertanian, permukiman, industri, dan konservasi. Kesalahan umum adalah mengira posibilisme berarti manusia bebas tanpa batas alam atau menganggap determinisme tidak relevan sama sekali. Pada soal narasi, cari bukti apakah alam mendominasi, manusia beradaptasi, atau keduanya saling memengaruhi.",
      contohSoal: {
        soal: "Penduduk lereng Gunung Merapi memanfaatkan tanah vulkanik yang subur untuk pertanian, tetapi mereka juga mengembangkan sistem peringatan dini dan jalur evakuasi menghadapi letusan. Pandangan hubungan manusia-lingkungan apa yang paling tepat menjelaskan kasus ini? Jelaskan alasannya.",
        jawaban: "Posibilisme atau interaksi timbal balik, bukan determinisme murni.",
        pembahasan:
          "Alam menyediakan peluang berupa tanah vulkanik yang subur sehingga penduduk dapat bertani, tetapi kesuburan itu disertai risiko letusan. Penduduk tidak sekadar pasrah pada alam, melainkan mengembangkan peringatan dini dan jalur evakuasi sebagai bentuk adaptasi berbasis teknologi dan organisasi sosial. Karena alam memberi kemungkinan dan manusia memilih serta mengelolanya, kasus ini cocok dengan posibilisme yang menekankan interaksi timbal balik. Jebakan umum adalah menyebut determinisme karena kesuburan tanah dianggap menentukan pertanian, padahal respons terhadap risiko menunjukkan peran aktif manusia.",
      },
    },
    "Sumber daya alam": {
      detail:
        "Sumber daya alam (SDA) adalah unsur lingkungan yang dapat dimanfaatkan untuk memenuhi kebutuhan hidup. Berdasarkan ketersediaannya, SDA dibagi menjadi dapat diperbarui (hutan, air, tanah, perikanan, energi surya dan angin) dan tidak dapat diperbarui (minyak bumi, gas alam, batu bara, serta mineral dan logam). SDA yang dapat diperbarui tetap bisa rusak atau habis jika laju eksploitasi melebihi kemampuan regenerasi dan daya dukung lingkungannya.\n\nPengelolaan SDA berkelanjutan menekankan prinsip hasil lestari, konservasi, reboisasi, terasering, rotasi tanam, daur ulang, dan diversifikasi energi. Masalah umum meliputi alih fungsi hutan, illegal logging, penangkapan ikan berlebih, tambang ilegal, dan pencemaran. Kesalahan umum adalah mengira semua energi terbarukan bebas dampak atau menganggap air selalu melimpah karena ada siklus hidrologi. Pada soal, bandingkan laju pemanfaatan dengan laju regenerasi lalu simpulkan keberlanjutannya.",
      contohSoal: {
        soal: "Sebuah kawasan hutan seluas 20.000 hektare memiliki potensi hasil lestari 2 m³ kayu per hektare per tahun. Perusahaan menebang 60.000 m³ per tahun. Apakah penebangan itu berkelanjutan? Hitung kelebihan penebangan per tahun dan jelaskan dua dampaknya.",
        jawaban: "Tidak berkelanjutan; hasil lestari 40.000 m³ per tahun, kelebihan penebangan 20.000 m³ per tahun; dampaknya antara lain banjir atau erosi dan hilangnya habitat.",
        pembahasan:
          "Hasil lestari = 20.000 ha × 2 m³/ha = 40.000 m³ per tahun, sedangkan penebangan 60.000 m³ per tahun melebihi batas itu sebesar 20.000 m³ per tahun. Karena panen melebihi kemampuan regenerasi, stok kayu dan tutupan hutan menurun sehingga risiko banjir, erosi, dan kehilangan habitat meningkat. Penebangan baru disebut berkelanjutan bila volumenya tidak melampaui hasil lestari dan dampak ekologisnya dikendalikan. Jebakan umum adalah mengira hutan selalu pulih cepat atau hanya membandingkan penebangan dengan luas hutan tanpa menghitung hasil lestari.",
      },
    },
    "Pencemaran lingkungan": {
      detail:
        "Pencemaran lingkungan adalah masuknya makhluk hidup, zat, energi, atau komponen lain ke lingkungan oleh kegiatan manusia sehingga kualitasnya turun melebihi baku mutu atau kemampuan asimilasi alam. Pencemaran dapat terjadi pada air, udara, dan tanah. Pencemaran air sering disebabkan limbah domestik dan industri; kelebihan fosfat dan nitrat dari deterjen atau pupuk memicu eutrofikasi, yaitu ledakan pertumbuhan alga yang kemudian mati dan diuraikan bakteri dengan mengonsumsi banyak oksigen terlarut sehingga ikan kekurangan oksigen.\n\nPencemaran udara meliputi karbon monoksida, sulfur dioksida, nitrogen oksida, partikulat, dan gas rumah kaca yang memicu hujan asam, gangguan pernapasan, serta pemanasan global. Pencemaran tanah berasal dari sampah, pestisida, dan logam berat. Pengendaliannya dapat preventif melalui AMDAL, baku mutu, dan tata ruang, atau kuratif dengan IPAL, 3R, filter, dan reklamasi. Kesalahan umum adalah mengira pencemaran hanya berasal dari pabrik atau menyamakan eutrofikasi dengan keracunan langsung. Pada soal data, hubungkan sumber, mekanisme, dampak, dan solusinya.",
      contohSoal: {
        soal: "Sungai dekat permukiman berubah hijau berlumut, kadar oksigen terlarut turun drastis, dan banyak ikan mati setelah limbah deterjen serta pupuk dari lahan pertanian masuk ke sungai. Jelaskan mekanisme pencemaran tersebut dan usulkan dua solusi yang tepat.",
        jawaban: "Terjadi eutrofikasi: fosfat dan nitrat memicu ledakan alga, alga mati diurai bakteri yang menghabiskan oksigen terlarut sehingga ikan mati; solusinya IPAL/pengolahan limbah dan pengurangan deterjen fosfat serta pupuk berlebih.",
        pembahasan:
          "Limbah deterjen dan pupuk menyumbang unsur hara fosfat dan nitrat dalam jumlah besar sehingga pertumbuhan alga meledak (blooming). Ketika alga mati, bakteri pengurai menguraikannya dan memakai oksigen terlarut dalam jumlah besar, sehingga kadar oksigen anjlok dan ikan mati lemas. Solusi yang tepat menyasar sumber pencemar, misalnya instalasi pengolahan air limbah, penggunaan deterjen ramah lingkungan, pemupukan berimbang, dan zona penyangga vegetasi di tepi sungai. Jebakan umum adalah mengira ikan mati langsung karena racun deterjen tanpa memperhatikan proses eutrofikasi dan penurunan oksigen.",
      },
    },
    "Pembangunan berkelanjutan": {
      detail:
        "Pembangunan berkelanjutan adalah pembangunan yang memenuhi kebutuhan generasi sekarang tanpa mengurangi kemampuan generasi mendatang untuk memenuhi kebutuhannya, sebagaimana dirumuskan dalam laporan Brundtland (1987). Konsep ini menyeimbangkan tiga pilar: ekonomi, sosial, dan lingkungan. Prinsipnya meliputi keadilan antargenerasi, keadilan intragenerasi, efisiensi sumber daya, kehati-hatian terhadap risiko, partisipasi masyarakat, dan pencemar membayar.\n\nPenerapannya antara lain melalui energi terbarukan, ekonomi sirkular, pengelolaan sampah, konservasi keanekaragaman hayati, pertanian berkelanjutan, dan ekowisata. Pembangunan berkelanjutan bukan berarti menghentikan pertumbuhan ekonomi, melainkan mengarahkannya agar tidak merusak daya dukung lingkungan dan tidak menimbulkan ketimpangan sosial. Kesalahan umum adalah menganggapnya hanya urusan lingkungan atau tanggung jawab pemerintah semata. Pada soal evaluasi proyek, nilai dampak dari ketiga pilar, bukan hanya keuntungan ekonomi jangka pendek.",
      contohSoal: {
        soal: "Sebuah perusahaan hendak membuka tambang di dekat desa. Rancang tiga syarat utama agar rencana itu selaras dengan pembangunan berkelanjutan, masing-masing mewakili pilar ekonomi, sosial, dan lingkungan.",
        jawaban: "Ekonomi: memberi nilai tambah dan lapangan kerja berkelanjutan; sosial: partisipasi warga dan ganti rugi adil; lingkungan: AMDAL dan reklamasi pascatambang.",
        pembahasan:
          "Pilar ekonomi menuntut proyek memberi manfaat berkelanjutan seperti pendapatan daerah dan lapangan kerja lokal, bukan hanya keuntungan jangka pendek perusahaan. Pilar sosial menuntut partisipasi masyarakat, perlindungan hak warga, keselamatan kerja, dan pembagian manfaat yang adil. Pilar lingkungan menuntut kajian AMDAL, pengelolaan limbah, perlindungan daerah aliran sungai, serta reklamasi dan pemulihan lahan pascatambang. Jebakan umum adalah hanya menyebut keuntungan ekonomi atau mengira keberlanjutan berarti proyek harus ditolak seluruhnya.",
      },
    },
    "Mitigasi dan adaptasi bencana": {
      detail:
        "Mitigasi bencana adalah serangkaian upaya untuk mengurangi risiko bencana, baik melalui pembangunan fisik maupun penyadaran dan peningkatan kemampuan menghadapi ancaman. Mitigasi struktural berupa bangunan dan rekayasa fisik seperti tanggul, talud, rumah tahan gempa, jalur evakuasi, dan penanaman mangrove. Mitigasi nonstruktural berupa peraturan tata ruang, peta kawasan rawan bencana, sosialisasi, pelatihan, dan sistem peringatan dini.\n\nAdaptasi adalah penyesuaian diri terhadap kondisi atau dampak bencana dan perubahan iklim, misalnya menanam varietas padi tahan kekeringan, mengubah pola tanam, memanen air hujan, atau membangun rumah panggung. Bedanya, mitigasi menekan risiko dan penyebab sebelum bencana, sedangkan adaptasi menyesuaikan kehidupan dengan kondisi yang sudah atau diperkirakan terjadi. Siklus manajemen bencana mencakup prabencana, tanggap darurat, dan pascabencana (rehabilitasi-rekonstruksi). Kesalahan umum adalah menyebut tindakan pascabencana sebagai mitigasi atau mencampur mitigasi dengan adaptasi. Pada soal, klasifikasikan tindakan berdasarkan waktu dan tujuannya.",
      contohSoal: {
        soal: "Pemerintah daerah melakukan: (A) menanam mangrove di pesisir, (B) menyusun peta rawan bencana dan peraturan tata ruang, (C) membangun tanggul sungai, (D) mengganti varietas padi dengan yang tahan kekeringan, dan (E) mengadakan sosialisasi jalur evakuasi. Kelompokkan tindakan tersebut ke dalam mitigasi struktural, mitigasi nonstruktural, dan adaptasi.",
        jawaban: "Mitigasi struktural: A dan C; mitigasi nonstruktural: B dan E; adaptasi: D.",
        pembahasan:
          "Mitigasi struktural berupa campur tangan fisik atau ekosistem untuk mengurangi risiko, yaitu penanaman mangrove (A) dan pembangunan tanggul (C). Mitigasi nonstruktural berupa kebijakan, perencanaan, dan penyadaran, yaitu peta rawan serta tata ruang (B) dan sosialisasi jalur evakuasi (E). Penggunaan varietas padi tahan kekeringan (D) merupakan adaptasi karena menyesuaikan produksi pertanian dengan kondisi iklim yang berubah. Jebakan umum adalah memasukkan sosialisasi atau peta rawan ke mitigasi struktural, atau menyebut semua tindakan sebagai adaptasi.",
      },
    },
    "Ketahanan pangan, air, dan energi": {
      detail:
        "Ketahanan pangan adalah kondisi terpenuhinya kebutuhan pangan bagi rumah tangga hingga individu secara cukup, aman, bermutu, bergizi, beragam, dan terjangkau. Ketahanan pangan bertumpu pada ketersediaan, keterjangkauan, pemanfaatan pangan, dan stabilitas. Ketahanan air merujuk pada ketersediaan air bersih yang cukup dan berkualitas untuk kebutuhan domestik, pertanian, industri, serta ekosistem. Ketahanan energi adalah kemampuan menjamin ketersediaan energi yang terjangkau, andal, dan berkelanjutan.\n\nKetiganya saling terkait dalam hubungan pangan-air-energi: irigasi pertanian membutuhkan air dan energi, sementara pembangkit listrik tenaga air membutuhkan aliran sungai yang sehat. Tekanan seperti pertumbuhan penduduk, alih fungsi lahan, pencemaran, dan perubahan iklim dapat menurunkan ketersediaan. Solusinya meliputi diversifikasi pangan lokal, efisiensi irigasi, panen air hujan, perlindungan daerah aliran sungai, pengurangan kehilangan pangan, serta transisi ke energi terbarukan. Kesalahan umum adalah menganggap ketahanan pangan hanya berarti swasembada beras. Pada soal, hitung neraca kebutuhan dibanding ketersediaan lalu usulkan kebijakan.",
      contohSoal: {
        soal: "Kota berpenduduk 500.000 jiwa membutuhkan air domestik rata-rata 120 liter per orang per hari. Kapasitas produksi PDAM hanya 50.000 m³ per hari. Hitung kebutuhan air harian dan defisitnya, lalu sebutkan dua kebijakan untuk mengurangi defisit tersebut.",
        jawaban: "Kebutuhan 60.000 m³ per hari; defisit 10.000 m³ per hari; misalnya mengurangi kebocoran jaringan dan memanen air hujan.",
        pembahasan:
          "Kebutuhan air = 500.000 jiwa × 120 L = 60.000.000 L = 60.000 m³ per hari (karena 1 m³ = 1.000 L). Defisit = kebutuhan − kapasitas = 60.000 − 50.000 = 10.000 m³ per hari. Kebijakan yang tepat antara lain menekan kebocoran jaringan distribusi, memanfaatkan panen air hujan atau daur ulang air, menerapkan tarif progresif, dan melindungi daerah resapan. Jebakan umum adalah lupa mengonversi liter ke m³ atau membagi kebutuhan dengan jumlah penduduk pada langkah yang salah.",
      },
    },
  },
};
