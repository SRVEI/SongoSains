// Silabus OSN Astronomi SMA dengan konsep, persamaan, latihan, video, dan AR.
export const silabusSmaAstronomi = {
  astronomi: [
    {
      slug: "tata-surya",
      judul: "Tata Surya dan Pengamatan Planet",
      ringkas:
        "Kenali Matahari, planet, satelit, benda kecil, serta konfigurasi langit yang terlihat dari Bumi. Soal menuntut penggunaan skala astronomi, geometri fase, hukum Kepler, dan interpretasi pengamatan.",
      poin: [
        {
          istilah: "Matahari dan anggota tata surya",
          isi: "Matahari memuat hampir seluruh massa tata surya. Planet, planet katai, satelit, asteroid, komet, dan meteoroid dibedakan oleh sifat fisik serta dinamika orbit; klasifikasi tidak ditentukan hanya oleh ukuran.",
        },
        {
          istilah: "Orbit dan hukum Kepler",
          isi: "Orbit planet berbentuk elips dengan Matahari di salah satu fokus. Planet bergerak lebih cepat saat dekat Matahari; periode orbit dan ukuran sumbu semi-mayor berkaitan melalui hukum ketiga Kepler.",
        },
        {
          istilah: "Fase dan elongasi",
          isi: "Fase Bulan dan planet dalam ditentukan geometri Matahari–objek–pengamat. Elongasi adalah jarak sudut dari Matahari; planet dalam tampak sebagai sabit atau fase cembung, sedangkan planet luar dapat tampak hampir purnama.",
        },
        {
          istilah: "Gerhana dan musim",
          isi: "Gerhana terjadi ketika Matahari, Bumi, dan Bulan hampir segaris dekat simpul orbit Bulan. Musim di Bumi terutama disebabkan kemiringan sumbu rotasi, bukan perubahan jarak Bumi–Matahari.",
        },
        {
          istilah: "Skala dan metode eksplorasi",
          isi: "Satuan astronomi (AU) sesuai untuk jarak tata surya. Radar, transit, spektroskopi, wahana, dan pengamatan orbit memberi batasan massa, ukuran, atmosfer, serta komposisi benda langit.",
        },
      ],
      rumus: [
        {
          nama: "Hukum ketiga Kepler (satuan surya)",
          rumus: "P² = a³",
          ket: "Untuk orbit mengitari Matahari, P dinyatakan dalam tahun dan sumbu semi-mayor a dalam AU; bentuk sederhana ini menganggap massa planet jauh lebih kecil daripada Matahari.",
        },
        {
          nama: "Periode sinodis",
          rumus: "1/S = |1/P1 - 1/P2|",
          ket: "S adalah waktu antara konfigurasi relatif berulang; P1 dan P2 periode sideris dua benda pada orbit searah.",
        },
        {
          nama: "Diameter sudut kecil",
          rumus: "θ ≈ D/d rad",
          ket: "D adalah diameter fisik dan d jarak pengamat; pendekatan sudut kecil berlaku saat θ jauh di bawah satu radian.",
        },
      ],
      tryout: [
        {
          tanya: "Sebuah planet mengorbit Matahari pada sumbu semi-mayor 4 AU. Menurut hukum ketiga Kepler dalam satuan surya, periodenya sekitar ...",
          pilihan: ["2 tahun", "4 tahun", "8 tahun", "16 tahun"],
          jawaban: 2,
          bahas: "P² = 4³ = 64, sehingga P = 8 tahun.",
        },
        {
          tanya: "Penyebab utama pergantian musim di Bumi adalah ...",
          pilihan: [
            "perubahan besar jarak Bumi–Matahari setiap bulan",
            "kemiringan sumbu rotasi Bumi terhadap bidang orbit",
            "bayangan Bulan yang menutupi Matahari",
            "perubahan kecepatan rotasi harian Bumi",
          ],
          jawaban: 1,
          bahas: "Kemiringan sumbu membuat sudut datang cahaya dan lama siang berbeda sepanjang tahun; jarak Bumi–Matahari bukan penyebab utama musim.",
        },
        {
          tanya: "Mengapa gerhana Matahari tidak terjadi pada setiap Bulan Baru?",
          pilihan: [
            "Bulan tidak memiliki orbit",
            "bidang orbit Bulan miring terhadap bidang orbit Bumi",
            "Matahari hanya terlihat pada siang hari",
            "Bulan selalu berada di belakang Bumi saat Bulan Baru",
          ],
          jawaban: 1,
          bahas: "Bulan Baru biasanya melintas di atas atau di bawah garis Matahari–Bumi karena bidang orbitnya miring; gerhana perlu Bulan berada dekat simpul orbit.",
        },
      ],
      video: "tata surya fase Bulan hukum Kepler OSN Astronomi SMA",
      ar: "orbit",
    },
    {
      slug: "bintang",
      judul: "Bintang dan Evolusi Bintang",
      ringkas:
        "Hubungkan warna, suhu, luminositas, massa, dan tahap hidup bintang dengan data fotometri serta spektrum. Diagram Hertzsprung–Russell membantu mengelompokkan bintang dan menalar evolusinya.",
      poin: [
        {
          istilah: "Warna dan spektrum",
          isi: "Warna permukaan bintang berkaitan dengan suhu efektif: bintang biru umumnya lebih panas daripada bintang merah. Spektrum juga memuat garis absorpsi yang menunjukkan unsur, kondisi fisik, dan gerak radial.",
        },
        {
          istilah: "Luminositas dan magnitudo",
          isi: "Luminositas adalah energi yang dipancarkan per waktu, sedangkan fluks yang diterima berkurang terhadap kuadrat jarak. Magnitudo bersifat terbalik: angka magnitudo lebih kecil berarti objek tampak lebih terang.",
        },
        {
          istilah: "Diagram Hertzsprung–Russell",
          isi: "Deret utama menghubungkan fusi hidrogen inti dengan luminositas dan suhu. Raksasa dan katai putih menempati wilayah berbeda; posisi pada diagram tidak langsung menunjukkan jarak bintang.",
        },
        {
          istilah: "Keseimbangan dan sumber energi",
          isi: "Bintang stabil mendekati keseimbangan hidrostatik antara gravitasi ke dalam dan tekanan ke luar. Fusi nuklir memasok energi; lintasan evolusi selanjutnya sangat dipengaruhi massa awal dan kehilangan massa.",
        },
        {
          istilah: "Tahap akhir bintang",
          isi: "Bintang bermassa rendah/menengah dapat menjadi raksasa merah, melepaskan selubung, lalu menyisakan katai putih. Bintang masif dapat mengalami supernova dan membentuk bintang neutron atau lubang hitam.",
        },
      ],
      rumus: [
        {
          nama: "Hukum Stefan–Boltzmann",
          rumus: "L = 4πR²σT⁴",
          ket: "L luminositas, R jari-jari, T suhu efektif, dan σ konstanta Stefan–Boltzmann.",
        },
        {
          nama: "Modulus jarak",
          rumus: "m - M = 5 log10(d) - 5",
          ket: "d dalam parsec, m magnitudo tampak, M magnitudo mutlak; rumus ini mengabaikan ekstingsi antarbintang.",
        },
        {
          nama: "Hukum Wien",
          rumus: "λmaks T ≈ 2,90 × 10⁻³ m·K",
          ket: "Panjang gelombang puncak spektrum benda hitam berbanding terbalik dengan suhu.",
        },
      ],
      tryout: [
        {
          tanya: "Dua bintang bersuhu sama. Jika jari-jari bintang A dua kali jari-jari bintang B, perbandingan luminositas LA/LB adalah ...",
          pilihan: ["1/4", "1/2", "2", "4"],
          jawaban: 3,
          bahas: "Pada suhu sama, L sebanding R². Karena RA/RB = 2, maka LA/LB = 2² = 4.",
        },
        {
          tanya: "Bintang memiliki magnitudo tampak m = 8 dan berada pada jarak 10 pc tanpa ekstingsi. Magnitudo mutlaknya adalah ...",
          pilihan: ["3", "5", "8", "13"],
          jawaban: 2,
          bahas: "Untuk d = 10 pc, modulus jarak m - M = 5 log10(10) - 5 = 0, sehingga M = m = 8.",
        },
        {
          tanya: "Bintang biru dibandingkan bintang merah umumnya memiliki suhu permukaan ...",
          pilihan: ["lebih tinggi", "lebih rendah", "selalu sama", "tidak dapat diperkirakan dari warna"],
          jawaban: 0,
          bahas: "Hukum Wien menunjukkan puncak spektrum pada panjang gelombang lebih pendek berkaitan dengan suhu lebih tinggi; warna biru menandakan suhu efektif yang lebih tinggi.",
        },
      ],
      video: "bintang diagram HR luminositas magnitudo evolusi OSN Astronomi",
      ar: "bintang",
    },
    {
      slug: "galaksi",
      judul: "Galaksi dan Struktur Skala Besar",
      ringkas:
        "Pelajari struktur Bima Sakti, klasifikasi galaksi, kurva rotasi, jarak ekstragalaksi, dan pergeseran merah. Data spektrum serta kurva kecepatan digunakan untuk membangun model massa dan gerak galaksi.",
      poin: [
        {
          istilah: "Struktur Bima Sakti",
          isi: "Bima Sakti adalah galaksi spiral berbatang dengan cakram, lengan spiral, tonjolan pusat, dan halo. Tata Surya berada di cakram, jauh dari pusat; debu antarbintang menyerap cahaya tampak sehingga pengamatan inframerah dan radio penting.",
        },
        {
          istilah: "Klasifikasi galaksi",
          isi: "Galaksi dapat berbentuk spiral, elips, atau tak beraturan. Bentuk tampak dipengaruhi orientasi dan debu; klasifikasi morfologi tidak dengan sendirinya menentukan usia tunggal atau sejarah galaksi.",
        },
        {
          istilah: "Kurva rotasi dan massa",
          isi: "Kecepatan orbit bintang/gas dipetakan terhadap jarak dari pusat. Kecepatan yang tetap pada radius besar mengindikasikan massa terkurung terus bertambah, termasuk kontribusi materi gelap yang tidak memancarkan cahaya.",
        },
        {
          istilah: "Pergeseran merah",
          isi: "Garis spektrum yang bergeser ke panjang gelombang lebih besar memiliki pergeseran merah. Pada kecepatan radial kecil dibanding laju cahaya, pergeseran ini dapat diperkirakan sebagai efek Doppler; pada skala kosmologis, interpretasinya memerlukan relativitas dan ekspansi ruang.",
        },
        {
          istilah: "Jarak galaksi",
          isi: "Tangga jarak kosmik memadukan metode paralaks, bintang variabel, supernova tipe Ia, dan relasi empiris. Setiap metode memiliki rentang berlaku dan ketidakpastian sistematik yang perlu diperhitungkan.",
        },
      ],
      rumus: [
        {
          nama: "Hukum Hubble–Lemaître (jarak dekat)",
          rumus: "v ≈ H0 d",
          ket: "v kecepatan resesi, d jarak, dan H0 konstanta Hubble; pendekatan ini digunakan untuk galaksi ber-redshift kecil.",
        },
        {
          nama: "Pergeseran merah",
          rumus: "z = (λteramati - λlaboratorium) / λlaboratorium",
          ket: "Untuk gerak radial nonrelativistik, v ≈ cz; pada redshift besar, gunakan hubungan kosmologis yang sesuai.",
        },
        {
          nama: "Kecepatan orbit melingkar",
          rumus: "v² = GM(r) / r",
          ket: "M(r) adalah massa yang terkurung di dalam radius r untuk distribusi massa yang mendekati simetri bola.",
        },
      ],
      tryout: [
        {
          tanya: "Gunakan H0 = 70 km s⁻¹ Mpc⁻¹. Kecepatan resesi galaksi pada jarak 100 Mpc menurut pendekatan Hubble adalah ...",
          pilihan: ["700 km/s", "7.000 km/s", "70.000 km/s", "140 km/s"],
          jawaban: 1,
          bahas: "v ≈ H0d = 70 × 100 = 7.000 km/s.",
        },
        {
          tanya: "Untuk redshift kecil z = 0,01, perkiraan kecepatan radial menggunakan v ≈ cz dan c = 300.000 km/s adalah ...",
          pilihan: ["300 km/s", "3.000 km/s", "30.000 km/s", "300.000 km/s"],
          jawaban: 1,
          bahas: "v ≈ 0,01 × 300.000 = 3.000 km/s; pendekatan ini berlaku untuk z kecil.",
        },
        {
          tanya: "Kurva rotasi galaksi tetap mendatar pada radius besar. Kesimpulan yang paling sesuai adalah ...",
          pilihan: [
            "massa terkurung berhenti bertambah",
            "massa terkurung terus bertambah terhadap radius",
            "semua bintang berhenti mengorbit",
            "galaksi tidak memiliki gravitasi",
          ],
          jawaban: 1,
          bahas: "Dari v² = GM(r)/r, jika v tetap maka M(r) sebanding r. Pengamatan ini menjadi salah satu bukti adanya massa tak tampak pada halo galaksi.",
        },
      ],
      video: "galaksi Bima Sakti kurva rotasi redshift OSN Astronomi",
      ar: "galaksi",
    },
    {
      slug: "kosmologi",
      judul: "Kosmologi dan Alam Semesta",
      ringkas:
        "Gunakan bukti pengembangan alam semesta, radiasi latar gelombang mikro kosmik, kelimpahan unsur ringan, dan struktur skala besar untuk menilai model kosmologi. Bedakan umur Hubble dari umur alam semesta yang dihitung dalam model.",
      poin: [
        {
          istilah: "Pengembangan alam semesta",
          isi: "Hubungan redshift dan jarak menunjukkan bahwa skala alam semesta bertambah. Pada skala besar, pemuaian ruang membuat jarak antargalaksi yang tidak terikat gravitasi meningkat, tanpa harus ada pusat ledakan di ruang.",
        },
        {
          istilah: "Radiasi latar kosmik",
          isi: "Radiasi latar gelombang mikro kosmik adalah sisa panas alam semesta awal yang kini teramati hampir seragam dengan anisotropi kecil. Spektrumnya mendekati benda hitam bersuhu sekitar 2,7 K.",
        },
        {
          istilah: "Nukleosintesis awal",
          isi: "Model Big Bang memprediksi pembentukan sebagian besar hidrogen dan helium serta sejumlah kecil deuterium dan litium pada menit-menit awal. Kelimpahan unsur menjadi uji kuantitatif terhadap kondisi awal.",
        },
        {
          istilah: "Materi dan energi kosmik",
          isi: "Dinamika ekspansi dipengaruhi materi baryonik, materi gelap, radiasi, dan energi gelap. Nilai parameter kosmologi diperoleh dengan menggabungkan beberapa jenis observasi, bukan dari satu pengukuran tunggal.",
        },
        {
          istilah: "Skala dan umur kosmik",
          isi: "Faktor skala a(t) menggambarkan perubahan jarak kosmik relatif. Waktu Hubble 1/H0 memberi skala waktu ekspansi saat ini, tetapi bukan umur tepat tanpa mengetahui sejarah ekspansi.",
        },
      ],
      rumus: [
        {
          nama: "Redshift kosmologis",
          rumus: "1 + z = a(sekarang) / a(saat dipancarkan)",
          ket: "Panjang gelombang cahaya membesar seiring faktor skala alam semesta selama perjalanan kosmologisnya.",
        },
        {
          nama: "Waktu Hubble",
          rumus: "tH = 1 / H0",
          ket: "Skala waktu karakteristik ekspansi saat ini; konversi satuan H0 diperlukan dan tH tidak sama persis dengan umur alam semesta.",
        },
        {
          nama: "Kerapatan kritis",
          rumus: "ρc = 3H² / (8πG)",
          ket: "Kerapatan kritis adalah nilai acuan pada model Friedmann; H adalah parameter ekspansi pada zaman yang ditinjau.",
        },
      ],
      tryout: [
        {
          tanya: "Sebuah spektrum teramati memiliki redshift kosmologis z = 1. Faktor skala saat cahaya dipancarkan relatif terhadap sekarang adalah ...",
          pilihan: ["1", "1/2", "2", "1/4"],
          jawaban: 1,
          bahas: "Dengan a(sekarang) dinormalisasi 1, 1 + z = 2 = 1/a(pancaran), sehingga a(pancaran) = 1/2.",
        },
        {
          tanya: "Radiasi latar gelombang mikro kosmik yang teramati saat ini memiliki suhu sekitar ...",
          pilihan: ["2,7 K", "27 K", "270 K", "2.700 K"],
          jawaban: 0,
          bahas: "Suhu radiasi latar kosmik saat ini sekitar 2,725 K, setelah panjang gelombangnya teregang oleh ekspansi alam semesta.",
        },
        {
          tanya: "Mengapa waktu Hubble 1/H0 tidak otomatis sama dengan umur alam semesta?",
          pilihan: [
            "karena H0 tidak pernah dapat diukur",
            "karena laju ekspansi berubah sepanjang sejarah kosmos",
            "karena semua galaksi tidak bergerak",
            "karena waktu tidak berlaku di luar Bumi",
          ],
          jawaban: 1,
          bahas: "Umur kosmos bergantung pada riwayat ekspansi yang dipengaruhi komposisi materi, radiasi, dan energi gelap; 1/H0 hanya skala waktu saat ini.",
        },
      ],
      video: "kosmologi redshift CMB Big Bang OSN Astronomi SMA",
      ar: "galaksi",
    },
    {
      slug: "mekanika-langit",
      judul: "Mekanika Langit dan Bola Langit",
      ringkas:
        "Kuasai koordinat ekuator dan horizon, waktu sideris, gerak semu harian dan tahunan, paralaks, serta orbit. Konversi sudut dan waktu dengan teliti agar posisi benda langit dapat diprediksi dari lokasi pengamat.",
      poin: [
        {
          istilah: "Koordinat bola langit",
          isi: "Asensio rekta (RA) dan deklinasi (Dec) membentuk sistem ekuator langit, sedangkan azimut dan ketinggian bergantung lokasi serta waktu pengamatan. Koordinat suatu bintang relatif terhadap ekuator hampir tetap dalam skala waktu manusia.",
        },
        {
          istilah: "Sudut jam dan waktu sideris",
          isi: "Sudut jam mengukur jarak sudut benda dari meridian pengamat ke arah barat. Waktu sideris lokal menghubungkan RA benda yang sedang transit dengan orientasi rotasi Bumi terhadap bintang.",
        },
        {
          istilah: "Gerak harian dan tahunan",
          isi: "Rotasi Bumi menyebabkan gerak semu harian langit dari timur ke barat. Revolusi Bumi menyebabkan rasi yang tampak pada malam hari berubah sepanjang tahun; gerak tersebut berbeda dari gerak intrinsik bintang.",
        },
        {
          istilah: "Paralaks dan jarak",
          isi: "Paralaks tahunan adalah pergeseran posisi semu bintang akibat perubahan sudut pandang saat Bumi mengorbit Matahari. Sudut yang kecil dapat memberi jarak dalam parsec, tetapi ketidakpastian pengukuran perlu dipertimbangkan.",
        },
        {
          istilah: "Orbit dan hukum gravitasi",
          isi: "Gravitasi Newton menjelaskan orbit sebagai gerak terikat, elips, atau lintasan lepas. Hukum Kepler berguna untuk prediksi periode dan ukuran orbit; gangguan dari benda lain menyebabkan penyimpangan kecil.",
        },
      ],
      rumus: [
        {
          nama: "Sudut jam",
          rumus: "H = LST - RA",
          ket: "LST adalah waktu sideris lokal; konversi 1 jam waktu menjadi 15° sudut dan atur selisih pada rentang sudut yang sesuai.",
        },
        {
          nama: "Hubungan paralaks dan jarak",
          rumus: "d(pc) = 1 / p(arcsec)",
          ket: "Berlaku untuk paralaks tahunan p dalam detik busur; semakin kecil paralaks, semakin jauh bintang.",
        },
        {
          nama: "Ketinggian pada meridian",
          rumus: "h = 90° - |φ - δ|",
          ket: "φ adalah lintang pengamat dan δ deklinasi benda; rumus berlaku saat transit atas di meridian lokal.",
        },
      ],
      tryout: [
        {
          tanya: "Waktu sideris lokal 10 jam dan RA sebuah bintang 7 jam. Sudut jamnya adalah ...",
          pilihan: ["0 jam", "3 jam atau 45° ke barat meridian", "7 jam atau 105° ke timur meridian", "17 jam"],
          jawaban: 1,
          bahas: "H = LST - RA = 10h - 7h = 3h. Setiap jam sudut setara 15°, sehingga 3h = 45°; H positif berarti ke barat meridian.",
        },
        {
          tanya: "Bintang memiliki paralaks tahunan 0,2 detik busur. Jaraknya adalah ...",
          pilihan: ["0,2 pc", "2 pc", "5 pc", "20 pc"],
          jawaban: 2,
          bahas: "d = 1/p = 1/0,2 = 5 pc.",
        },
        {
          tanya: "Pada saat sebuah bintang melintasi meridian lokal, nilai sudut jamnya adalah ...",
          pilihan: ["0 jam", "6 jam", "12 jam", "24 jam"],
          jawaban: 0,
          bahas: "Saat transit, RA bintang sama dengan waktu sideris lokal sehingga H = LST - RA = 0.",
        },
      ],
      video: "koordinat bola langit RA deklinasi waktu sideris OSN",
      ar: "satelit",
    },
    {
      slug: "astrofisika",
      judul: "Astrofisika dan Teknik Pengamatan",
      ringkas:
        "Gunakan sifat cahaya untuk mengukur suhu, komposisi, gerak, luminositas, dan posisi benda langit. Pilih instrumen dan panjang gelombang yang sesuai, lalu perhitungkan resolusi, sensitivitas, serta sumber galat.",
      poin: [
        {
          istilah: "Cahaya sebagai foton dan gelombang",
          isi: "Energi foton meningkat saat panjang gelombang mengecil. Spektrum elektromagnetik dari radio hingga gamma mengungkap proses fisik berbeda; atmosfer Bumi hanya meneruskan sebagian rentang panjang gelombang.",
        },
        {
          istilah: "Spektroskopi",
          isi: "Garis spektrum mengidentifikasi unsur dan tingkat ionisasi. Pergeseran garis mengukur kecepatan radial, sedangkan pelebaran garis dapat memberi informasi rotasi, tekanan, atau gerak turbulen.",
        },
        {
          istilah: "Fotometri dan fluks",
          isi: "Fotometri mengukur kecerlangan pada pita panjang gelombang tertentu. Perbandingan fluks antarpita memberi indeks warna; ekstingsi debu dan kalibrasi instrumen perlu dikoreksi.",
        },
        {
          istilah: "Teleskop dan resolusi",
          isi: "Diameter objektif yang lebih besar mengumpulkan lebih banyak cahaya dan meningkatkan resolusi difraksi. Seeing atmosfer, fokus, detektor, dan panjang gelombang juga membatasi detail yang benar-benar terekam.",
        },
        {
          istilah: "Rancangan pengamatan dan galat",
          isi: "Eksposur lebih lama meningkatkan sinyal objek redup tetapi juga mengumpulkan derau. Pengamatan pembanding, kalibrasi gelap/datar, pengulangan, dan pelaporan ketidakpastian membantu memisahkan sinyal dari bias.",
        },
      ],
      rumus: [
        {
          nama: "Energi foton",
          rumus: "E = hc / λ",
          ket: "h adalah konstanta Planck, c laju cahaya, dan λ panjang gelombang.",
        },
        {
          nama: "Fluks sumber isotropik",
          rumus: "F = L / (4πd²)",
          ket: "L luminositas dan d jarak; hubungan ini menganggap perambatan tanpa absorpsi atau lensa gravitasi.",
        },
        {
          nama: "Batas resolusi Rayleigh",
          rumus: "θ ≈ 1,22 λ / D",
          ket: "θ dalam radian untuk apertur bundar ideal; λ panjang gelombang dan D diameter apertur.",
        },
      ],
      tryout: [
        {
          tanya: "Dibandingkan foton berpanjang gelombang 600 nm, energi foton dengan panjang gelombang 300 nm adalah ...",
          pilihan: ["setengahnya", "sama", "dua kali", "empat kali"],
          jawaban: 2,
          bahas: "E berbanding terbalik dengan λ. Mengurangi panjang gelombang menjadi setengah membuat energi foton menjadi dua kali.",
        },
        {
          tanya: "Jika diameter teleskop digandakan pada panjang gelombang yang sama, batas resolusi Rayleigh ideal menjadi ...",
          pilihan: ["dua kali lebih besar", "setengahnya", "empat kali lebih besar", "tidak berubah"],
          jawaban: 1,
          bahas: "θ ≈ 1,22λ/D, sehingga saat D digandakan, θ menjadi setengah dan detail sudut yang lebih kecil dapat dipisahkan.",
        },
        {
          tanya: "Sebuah bintang berjarak dua kali lebih jauh dan luminositasnya tetap. Fluks yang diterima dibandingkan semula menjadi ...",
          pilihan: ["dua kali", "setengah", "seperempat", "empat kali"],
          jawaban: 2,
          bahas: "F sebanding 1/d². Pada jarak 2d, fluks menjadi 1/2² = 1/4 dari semula.",
        },
      ],
      video: "astrofisika spektrum teleskop fotometri OSN Astronomi",
      ar: "bintang",
    },
  ],
};
