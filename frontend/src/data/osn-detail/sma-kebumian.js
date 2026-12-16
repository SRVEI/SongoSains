export const detailSmaKebumian = {
  geologi: {
    "Mineral dan siklus batuan": {
      detail:
        "Mineral adalah padatan anorganik alami dengan komposisi kimia tertentu dan struktur kristal teratur. Identifikasinya menggunakan sifat fisik: kekerasan skala Mohs (1–10), belahan atau pecahan, kilap, warna, gores, densitas, dan reaksi asam (karbonat bereaksi dengan HCl). Siklus batuan menjelaskan hubungan dinamis magma, batuan beku, sedimen, dan metamorf: magma membeku menjadi batuan beku; pelapukan, erosi, transportasi, deposisi, dan litifikasi membentuk batuan sedimen; panas dan tekanan mengubahnya menjadi batuan metamorf; peleburan mengembalikannya menjadi magma. Jalur siklus tidak selalu satu arah dan tidak harus melewati semua tahap.\n\nKesalahan umum: menganggap siklus batuan selalu berurutan maju, mengira batuan metamorf pasti lebih tua daripada batuan beku di dekatnya, atau hanya mengandalkan warna untuk mengenali mineral. Pada soal OSN, susun tabel sifat fisik untuk membedakan mineral, lalu analisis tekstur dan hubungan lapangan untuk menempatkan batuan dalam siklus.",
      contohSoal: {
        soal:
          "Dalam praktikum, mineral M mampu menggores ortoklas (kekerasan Mohs 6) tetapi tidak mampu menggores topas (Mohs 8). Mineral M tidak mempunyai belahan dan berkilap kaca. Perkirakan rentang kekerasan dan nama mineral M tersebut.",
        jawaban: "Kekerasan 6 < H < 8 (sekitar 7), yaitu kuarsa.",
        pembahasan:
          "Kemampuan menggores ortoklas berarti kekerasan M > 6, sedangkan ketidakmampuan menggores topas berarti kekerasan M < 8. Nilai pada skala Mohs yang khas di antara keduanya adalah 7, sesuai kuarsa. Kuarsa juga tidak memiliki belahan (hanya pecahan konkoide) dan berkilap kaca, sehingga ciri tersebut konsisten. Jebakan umum adalah menyimpulkan kekerasan tepat 6 atau 8 hanya dari mineral pembandingnya.",
      },
    },
    "Tektonik lempeng": {
      detail:
        "Litosfer tersusun atas kerak dan mantel bagian atas yang kaku dan terpecah menjadi lempeng-lempeng yang bergerak di atas astenosfer yang plastis dengan kecepatan sekitar 1–10 cm/tahun. Batas divergen (punggungan tengah samudra, lembah rift) menghasilkan kerak baru, gempa dangkal, dan vulkanisme basaltik. Batas konvergen dapat berupa subduksi samudra-samudra (palung dan busur pulau), subduksi samudra-benua (palung, busur vulkanik, zona gempa Benioff), atau tumbukan benua-benua yang membentuk pegunungan lipatan seperti Himalaya. Batas transform berupa sesar geser mendatar yang tidak menambah atau menghancurkan kerak. Bukti utama teori ini adalah pita anomali magnetik simetris, pertambahan umur kerak menjauhi punggungan, sebaran gempa dan gunung api, serta kesamaan fosil dan garis pantai.\n\nKesalahan umum: mengira batas divergen adalah tumbukan, menganggap sesar transform selalu menghasilkan gunung api, atau menukar arah gerak lempeng. Pada soal OSN, kenali tipe batas dari fitur morfologi lalu hitung laju pemekaran dari data umur dan jarak pita magnetik.",
      contohSoal: {
        soal:
          "Pita anomali magnetik sezaman berada 90 km di sebelah barat dan 90 km di sebelah timur punggungan tengah samudra. Jika umur kerak pada pita tersebut 6 juta tahun, hitung laju pemekaran setengah (half-spreading rate) dan laju pemekaran penuh (full spreading rate) dalam mm/tahun.",
        jawaban: "Laju setengah 15 mm/tahun; laju penuh 30 mm/tahun.",
        pembahasan:
          "Laju setengah adalah jarak dari punggungan dibagi umur kerak: 90 km / 6 juta tahun = 15 km/juta tahun. Karena 1 km/juta tahun setara 1 mm/tahun, hasilnya 15 mm/tahun. Laju penuh adalah penjumlahan kedua sisi atau dua kali laju setengah: 2 × 15 = 30 mm/tahun. Jebakan umum adalah memakai jarak total 180 km lalu lupa membedakan istilah laju setengah dan laju penuh.",
      },
    },
    "Struktur geologi dan deformasi": {
      detail:
        "Gaya tektonik menyebabkan batuan mengalami deformasi elastis, plastis (lipatan), atau rapuh (sesar dan rekahan). Tegangan kompresi membentuk lipatan dan sesar naik/reverse, tensi membentuk sesar normal dan graben, sedangkan tegangan geser membentuk sesar mendatar. Pada lipatan, antiklin memiliki lapisan tertua di inti, sedangkan sinklin memiliki lapisan termuda di inti; keduanya tidak selalu sama dengan bentuk topografi karena erosi dapat membentuk lembah antiklin. Pada sesar, hanging wall adalah blok di atas bidang sesar; pada sesar normal hanging wall turun, pada sesar reverse hanging wall naik. Urutan kejadian ditentukan dengan hukum potong-memotong (yang memotong lebih muda), superposisi, inklusi, dan ketidakselarasan.\n\nKesalahan umum: menganggap antiklin identik dengan bukit, mengira sesar normal dibentuk kompresi, atau menentukan umur tanpa memeriksa hubungan potong-memotong. Pada soal OSN, buat daftar kejadian lalu urutkan berdasarkan prinsip relatif tersebut.",
      contohSoal: {
        soal:
          "Pada singkapan, lapisan batupasir A berada di bawah lapisan serpih B. Intrusi granit G memotong A dan B, tetapi tidak memotong konglomerat C yang menindih tidak selaras batuan di bawahnya. Di atas C terendapkan batugamping D secara selaras. Urutkan kejadian dari yang tertua ke termuda.",
        jawaban: "A → B → G → C → D.",
        pembahasan:
          "Superposisi menempatkan A lebih tua daripada B. Intrusi G memotong A dan B sehingga G lebih muda daripada B. Konglomerat C menindih permukaan erosi di atas B dan G tanpa dipotong G, sehingga C lebih muda daripada G dan B. Batugamping D di atas C secara selaras sehingga D paling muda. Jebakan umum adalah mengira intrusi G lebih tua karena berada di bawah C, padahal hubungan potong-memotong menunjukkan sebaliknya.",
      },
    },
    "Kebencanaan geologi": {
      detail:
        "Kebencanaan geologi mencakup gempa bumi, letusan gunung api, dan gerakan massa tanah/batuan. Risiko gempa dipengaruhi magnitudo, kedalaman, jarak episentrum, kondisi tapak (batuan lunak dan sedimen jenuh memperbesar guncangan serta memicu likuefaksi), dan kerentanan bangunan. Bahaya gunung api meliputi aliran lava, awan piroklastik, lahar, jatuhan abu, gas beracun, dan tsunami letusan; tingkat kekuatan letusan dinyatakan dengan VEI 0–8. Gerakan massa seperti longsor dan runtuhan dipengaruhi kemiringan lereng, litologi, pelapukan, tekanan air pori, getaran, dan tutupan lahan. Mitigasi terdiri atas struktural (bangunan tahan gempa, sabo dam, tanggul, perkuatan lereng) dan nonstruktural (peta bahaya, tata ruang, sistem peringatan dini, edukasi, jalur evakuasi).\n\nKesalahan umum: menyamakan magnitudo dengan intensitas, mengira gempa dapat diprediksi secara pasti, atau mengabaikan peran kondisi lokal. Pada soal OSN, analisis peta bahaya dan hitung faktor keamanan lereng atau percepatan tanah.",
      contohSoal: {
        soal:
          "Sebuah lereng memiliki faktor keamanan (FS = gaya penahan / gaya penggerak) sebesar 1,8. Hujan ekstrem menaikkan tekanan air pori sehingga gaya penahan turun 25%, sementara gaya penggerak tetap. Hitung FS baru dan tentukan apakah lereng masih stabil.",
        jawaban: "FS baru = 1,35; lereng masih stabil tetapi mendekati batas kritis.",
        pembahasan:
          "Karena FS berbanding lurus dengan gaya penahan, penurunan 25% membuat gaya penahan menjadi 0,75 kali semula: FS baru = 1,8 × 0,75 = 1,35. Lereng dinyatakan stabil bila FS > 1 dan tidak stabil bila FS < 1, sehingga 1,35 masih stabil. Namun nilainya makin dekat ke 1, artinya margin keamanan menipis dan diperlukan mitigasi seperti drainase lereng. Jebakan umum adalah mengurangi FS dengan 25% dari 1,8 (menjadi 1,55), padahal yang turun adalah gaya penahan.",
      },
    },
    "Batuan beku, sedimen, dan metamorf": {
      detail:
        "Batuan beku diklasifikasikan dari tekstur dan komposisi mineral. Tekstur faneritik (kristal kasar) menandakan pendinginan lambat di bawah permukaan (intrusif, contoh granit dan gabro), sedangkan afanitik atau porfiritik menandakan pendinginan cepat (ekstrusif, contoh basalt dan andesit); komposisi berurutan dari felsik (granit, riolit) ke intermediet (diorit, andesit), mafik (gabro, basalt), dan ultramafik (peridotit). Batuan sedimen dibedakan menjadi klastik berdasarkan ukuran butir (konglomerat > 2 mm, batupasir 1/16–2 mm, batulanau, batulempung), kimia (batugamping, dolomit, rijang, evaporit), dan organik (batu bara). Batuan metamorf dibedakan menjadi foliasi (sabak, sekis, gneis) dan nonfoliasi (marmer, kuarsit, hornfels); metamorfisme kontak dipengaruhi panas magma, sedangkan metamorfisme regional dipengaruhi tekanan dan suhu luas akibat orogeni.\n\nKesalahan umum: menyebut marmer berfoliasi, mengira batuan metamorf pasti meleleh, atau salah menentukan protolit. Ingat jalur khas: batulempung → sabak → sekis → gneis, batugamping → marmer, batupasir → kuarsit.",
      contohSoal: {
        soal:
          "Batuan X bertekstur faneritik dan tersusun atas kuarsa, ortoklas, dan mika. Batuan Y bertekstur afanitik dan tersusun atas plagioklas, piroksen, serta olivin. Tentukan nama, golongan komposisi, dan lingkungan pembentukan batuan X dan Y.",
        jawaban: "X = granit (felsik, intrusif); Y = basalt (mafik, ekstrusif).",
        pembahasan:
          "Tekstur faneritik menunjukkan kristal tumbuh lambat di bawah permukaan, dan mineral kuarsa serta ortoklas kaya silika sehingga X adalah granit yang felsik dan intrusif. Tekstur afanitik menunjukkan pendinginan cepat di permukaan, sedangkan plagioklas, piroksen, dan olivin miskin silika sehingga Y adalah basalt yang mafik dan ekstrusif. Jebakan umum adalah memasangkan gabro dengan afanitik atau andesit dengan faneritik; ingat pasangan ekstrusif-intrusif: basalt-gabro, riolit-granit, andesit-diorit.",
      },
    },
    "Stratigrafi dan skala waktu geologi": {
      detail:
        "Stratigrafi menyusun urutan lapisan batuan menggunakan prinsip superposisi (lapisan di bawah lebih tua pada strata tak terbalik), horizontalitas awal, kesinambungan lateral, potong-memotong, inklusi, dan suksesi fauna. Ketidakselarasan menandai hiatus atau erosi: angular unconformity (lapisan miring tererosi lalu ditindih lapisan horizontal), nonconformity (sedimen di atas batuan beku atau metamorf), dan disconformity (lapisan sejajar dengan bidang erosi di antaranya). Skala waktu geologi membagi sejarah Bumi menjadi eon Hadean (4,6–4,0 miliar tahun), Arkean (4,0–2,5 miliar tahun), Proterozoikum (2,5–0,541 miliar tahun), dan Fanerozoikum (541 juta tahun–kini). Fanerozoikum terdiri atas era Paleozoikum, Mesozoikum, dan Kenozoikum, yang dirinci menjadi periode dari Kambrium hingga Kuarter. Batas waktu ditandai perubahan fosil dan peristiwa global, misalnya kepunahan massal P-Tr (252 juta tahun) dan K-Pg (66 juta tahun).\n\nKesalahan umum: membalik urutan periode, mengira Hadean kaya fosil, atau mengira ketidakselarasan selalu berarti lapisan hilang seluruhnya. Pada soal OSN, cocokkan fosil indeks dengan rentang periodenya dan gunakan prinsip relatif untuk mengurutkan kejadian.",
      contohSoal: {
        soal:
          "Dalam kolom batuan tak terbalik, lapisan P mengandung fosil trilobita, lapisan Q di atasnya mengandung fosil amonit, dan lapisan R di atas Q mengandung fosil foraminifera besar Nummulites. Tentukan era geologi tiap lapisan dan urutan umurnya.",
        jawaban: "P = Paleozoikum, Q = Mesozoikum, R = Kenozoikum; P paling tua lalu Q lalu R.",
        pembahasan:
          "Trilobita berjaya pada Paleozoikum, amonit merupakan fosil khas Mesozoikum, sedangkan Nummulites berkembang pada Kenozoikum (Paleogen). Karena kolom tidak terbalik, prinsip superposisi memastikan P lebih tua daripada Q dan Q lebih tua daripada R. Urutan ini konsisten dengan suksesi era Paleozoikum → Mesozoikum → Kenozoikum. Jebakan umum adalah mengira amonit sudah ada di Kambrium atau lupa bahwa Nummulites adalah fosil Tersier.",
      },
    },
  },
  meteorologi: {
    "Struktur dan komposisi atmosfer": {
      detail:
        "Atmosfer dibagi berdasarkan profil suhu vertikalnya. Troposfer (0 hingga sekitar 8 km di kutub dan 18 km di ekuator) mengalami penurunan suhu rata-rata 6,5 °C/km, mengandung sebagian besar uap air dan massa atmosfer, serta menjadi tempat hampir semua cuaca. Tropopause menandai batas atasnya. Stratosfer (sekitar 12–50 km) suhunya naik karena ozon menyerap radiasi ultraviolet, sehingga relatif stabil. Mesosfer (50–85 km) suhunya turun hingga sekitar -90 °C dan banyak meteor terbakar. Termosfer/ionosfer (di atas 85 km) suhunya naik karena penyerapan radiasi matahari dan lapisan ionnya memantulkan gelombang radio. Komposisi udara kering: N2 sekitar 78%, O2 21%, Ar 0,93%, dan CO2 sekitar 0,04%, dengan uap air bervariasi 0–4%.\n\nKesalahan umum: mengira suhu terus turun ke atas, mengira ozon stratosfer buruk (yang berbahaya adalah ozon troposfer), atau menganggap komposisi atmosfer seragam. Pada soal OSN, hitung suhu pada ketinggian tertentu dengan lapse rate lalu tentukan lapisannya dari profil suhu.",
      contohSoal: {
        soal:
          "Jika suhu permukaan 27 °C dan gradien suhu troposfer rata-rata 6,5 °C/km, berapa suhu udara kira-kira pada ketinggian 8 km dan pada lapisan apa ketinggian itu berada?",
        jawaban: "Suhu ≈ -25 °C; berada di troposfer.",
        pembahasan:
          "Penurunan suhu = 6,5 °C/km × 8 km = 52 °C, sehingga suhu pada 8 km = 27 °C − 52 °C = -25 °C. Ketinggian 8 km masih di bawah tropopause rata-rata sehingga masih termasuk troposfer. Jebakan umum adalah menambahkan penurunan suhu atau lupa bahwa lapse rate lingkungan rata-rata bukan laju adiabatik kering 9,8 °C/km.",
      },
    },
    "Kelembapan dan pembentukan awan": {
      detail:
        "Kelembapan menyatakan kandungan uap air di udara. Kelembapan relatif RH = (e/es) × 100%, dengan e tekanan uap aktual dan es tekanan uap jenuh pada suhu yang sama; titik embun adalah suhu ketika udara jenuh (RH 100%) tanpa penambahan uap air. Udara yang naik akan mengembang dan mendingin secara adiabatik: laju adiabatik kering sekitar 9,8 °C/km, sedangkan setelah jenuh laju adiabatik basah sekitar 5–6 °C/km karena pelepasan kalor laten kondensasi. Uap air tidak langsung menjadi hujan; pengembunan memerlukan inti kondensasi seperti debu, garam laut, atau aerosol, lalu tetes awan membesar hingga cukup berat untuk jatuh sebagai presipitasi. Pendinginan utama pembentuk awan adalah pengangkatan orografik, konvektif, frontal, dan siklonik. Awan dikelompokkan menjadi awan tinggi (sirus), menengah (altostratus, altokumulus), rendah (stratus, stratokumulus, nimbostratus), dan pertumbuhan vertikal (kumulus, kumulonimbus); kabut adalah awan yang menyentuh permukaan.\n\nKesalahan umum: mengira RH 100% pasti hujan, atau mengira udara dingin selalu mengandung lebih banyak uap air. Pada soal OSN, gunakan selisih suhu dan titik embun untuk memperkirakan ketinggian dasar awan (LCL).",
      contohSoal: {
        soal:
          "Udara bersuhu 25 °C dan titik embun 15 °C naik secara kering. Dengan laju adiabatik kering 10 °C/km, perkirakan ketinggian dasar awan (LCL) dan jelaskan mengapa awan terbentuk di ketinggian itu.",
        jawaban: "LCL ≈ 1 km (1.000 m).",
        pembahasan:
          "Udara harus mendingin dari 25 °C sampai mencapai titik embun 15 °C, yaitu turun 10 °C. Dengan laju 10 °C/km, kenaikan yang diperlukan adalah 10 °C / (10 °C/km) = 1 km. Pada ketinggian itu udara menjadi jenuh, uap air mulai mengembun pada inti kondensasi dan membentuk dasar awan. Jebakan umum adalah memakai laju adiabatik basah untuk udara yang belum jenuh atau membagi dengan 9,8 tanpa memperhatikan pembulatan yang diminta soal.",
      },
    },
    "Tekanan udara dan angin": {
      detail:
        "Tekanan udara adalah berat kolom udara per satuan luas; di permukaan laut rata-rata 1 atm = 1.013,25 hPa ≈ 101,3 kPa. Tekanan berkurang terhadap ketinggian sesuai persamaan hidrostatik dp/dz = -ρg, sekitar 1 hPa setiap 8–10 m di dekat permukaan dan tinggal separuh pada ketinggian sekitar 5,5 km. Angin digerakkan gaya gradien tekanan dari tekanan tinggi ke rendah, lalu dibelokkan oleh gaya Coriolis f = 2Ω sin φ (Ω = 7,29 × 10⁻⁵ rad/s, nol di ekuator dan maksimum di kutub) serta dimodifikasi gesekan dan gaya sentrifugal. Di belahan utara, Coriolis membelokkan angin ke kanan arah geraknya. Angin geostropik di atas lapisan gesekan sejajar isobar dengan tekanan rendah di sisi kiri di belahan utara; angin permukaan menyilang isobar sekitar 30–45° menuju tekanan rendah. Isobar yang rapat menandakan gradien tekanan besar dan angin kencang.\n\nKesalahan umum: membalik arah defleksi Coriolis antar belahan, mengira tekanan rendah membuat angin menjauhi pusat, atau menyamakan angin geostropik dengan angin permukaan. Pada soal OSN, hitung parameter Coriolis lalu tentukan arah sirkulasi siklon atau antisiklon.",
      contohSoal: {
        soal:
          "Di lintang 30° LU, hitung parameter Coriolis f = 2Ω sin φ jika Ω = 7,29 × 10⁻⁵ rad/s dan sin 30° = 0,5. Ke arah mana angin permukaan dibelokkan di belahan utara?",
        jawaban: "f = 7,29 × 10⁻⁵ s⁻¹; angin dibelokkan ke kanan arah geraknya.",
        pembahasan:
          "Substitusi: f = 2 × (7,29 × 10⁻⁵ rad/s) × 0,5 = 7,29 × 10⁻⁵ s⁻¹. Nilai sin 30° = 0,5 membuat faktor 2 sin φ = 1, sehingga f sama dengan Ω. Di belahan utara Coriolis membelokkan angin ke kanan, sehingga angin di sekitar tekanan rendah berputar berlawanan arah jarum jam dan konvergen. Jebakan umum adalah memakai sudut 30 radian atau lupa faktor 2, padahal f bernilai nol di ekuator dan maksimum di kutub.",
      },
    },
    "Sistem cuaca dan front": {
      detail:
        "Massa udara yang berbeda sifat (maritim/benua, tropis/polar) bertemu membentuk front. Front dingin terjadi saat udara dingin maju agresif dan mengangkat udara hangat secara cepat, menghasilkan awan kumulonimbus, hujan lebat sesaat, angin kencang, dan penurunan suhu tajam; front hangat terjadi saat udara hangat naik perlahan di atas udara dingin, menghasilkan awan sirus, altostratus, nimbostratus, dan hujan ringan yang luas; front oklusi terjadi ketika front dingin menyusul front hangat di sekitar pusat siklon ekstratropis. Siklon ekstratropis di belahan utara berputar berlawanan jarum jam dengan front yang memanjang dari pusatnya. Siklon tropis memerlukan suhu permukaan laut minimal sekitar 26,5 °C, kelembapan tinggi, gangguan awal, shear vertikal rendah, dan parameter Coriolis yang cukup sehingga tidak terbentuk persis di ekuator. Energinya berasal dari pelepasan kalor laten pengembunan uap air; strukturnya memiliki mata, dinding mata, dan pita spiral, dan kekuatannya dikelompokkan dengan skala Saffir-Simpson kategori 1–5 berdasarkan kecepatan angin maksimum. Antisiklon bersifat subsidensi sehingga cuaca umumnya cerah.\n\nKesalahan umum: mengira siklon tropis dapat terbentuk di ekuator, mengira siklon tropis menguat saat masuk darat, atau menyamakan front dingin dengan massa udara dingin yang diam. Pada soal OSN, analisis citra satelit, simbol front, dan data angin.",
      contohSoal: {
        soal:
          "Citra satelit menunjukkan siklon tropis dengan kecepatan angin maksimum 120 knot. Konversikan kecepatan itu ke km/jam (1 knot = 1,852 km/jam), lalu tentukan kategorinya menurut Saffir-Simpson (Kategori 1: 64–82 knot; 2: 83–95; 3: 96–112; 4: 113–136; 5: ≥ 137 knot).",
        jawaban: "222,2 km/jam; Kategori 4.",
        pembahasan:
          "Konversi: 120 × 1,852 = 222,24 km/jam ≈ 222,2 km/jam. Kecepatan 120 knot berada pada rentang 113–136 knot, sehingga termasuk Kategori 4. Siklon ini masih memerlukan laut hangat untuk mempertahankan energi panas latennya dan akan melemah bila bergerak ke daratan atau perairan dingin. Jebakan umum adalah mengira 120 km/jam sudah Kategori 4, padahal satuan knot harus dikonversi lebih dulu.",
      },
    },
    "Radiasi dan neraca energi atmosfer": {
      detail:
        "Matahari memancarkan radiasi gelombang pendek (puncak sekitar 0,5 μm) dengan rata-rata sekitar 340 W/m² di puncak atmosfer. Dari 100% energi tersebut, sekitar 30% dipantulkan kembali ke angkasa oleh awan, aerosol, es, dan permukaan (albedo rata-rata Bumi sekitar 0,30), sekitar 19% diserap atmosfer dan awan, serta sekitar 51% diserap permukaan. Permukaan memancarkan radiasi inframerah gelombang panjang (sekitar 10 μm); sebagian kecil lolos langsung ke angkasa, sebagian besar diserap gas rumah kaca (H2O, CO2, CH4, N2O, O3) lalu dipancarkan kembali ke segala arah, termasuk ke permukaan, sehingga menghasilkan efek rumah kaca alami. Keseimbangan radiasi global menjaga suhu rata-rata Bumi sekitar 288 K (15 °C), lebih hangat daripada suhu efektif sekitar 255 K (-18 °C). Hukum Stefan-Boltzmann E = σT⁴ dengan σ = 5,67 × 10⁻⁸ W m⁻² K⁻⁴, dan suhu kesetimbangan planet dapat dihitung dari T = [S(1 - A)/(4σ)]^(1/4).\n\nKesalahan umum: mengira atmosfer terutama dipanaskan langsung oleh sinar matahari, menganggap O2 dan N2 sebagai gas rumah kaca utama, atau mengira tanpa atmosfer Bumi membeku total. Pada soal OSN, hitung neraca energi dan pengaruh albedo terhadap suhu kesetimbangan.",
      contohSoal: {
        soal:
          "Sebuah planet memiliki konstanta surya S = 1.361 W/m² dan albedo 0,30. Dengan emisivitas 1 dan σ = 5,67 × 10⁻⁸ W m⁻² K⁻⁴, hitung suhu efektif kesetimbangannya.",
        jawaban: "T ≈ 255 K (≈ -18 °C).",
        pembahasan:
          "Daya serap rata-rata per satuan luas = S(1 - A)/4 = 1.361 × 0,70 / 4 = 238,2 W/m². Setarakan dengan emisi σT⁴: T⁴ = 238,2 / (5,67 × 10⁻⁸) ≈ 4,20 × 10⁹ K⁴, sehingga T = (4,20 × 10⁹)^(1/4) ≈ 255 K. Suhu ini lebih rendah daripada suhu permukaan Bumi sebenarnya (≈ 288 K) karena belum memperhitungkan efek rumah kaca alami. Jebakan umum adalah lupa membagi 4 (karena luas penampang tangkap bola berbeda dari luas permukaan bola) atau memakai albedo 1 - A tanpa faktor tersebut.",
      },
    },
    "Stabilitas atmosfer dan cuaca ekstrem": {
      detail:
        "Stabilitas atmosfer ditentukan dengan membandingkan lapse rate lingkungan (ELR) terhadap laju pendinginan adiabatik. Udara stabil bila ELR < laju adiabatik basah (SALR ≈ 5–6 °C/km), tidak stabil mutlak bila ELR > laju adiabatik kering (DALR ≈ 9,8 °C/km), dan stabil bersyarat (kondisional) bila SALR < ELR < DALR: stabil bagi udara kering tetapi tidak stabil bagi udara jenuh. Jika parsel yang terangkat lebih hangat daripada lingkungannya, parsel menjadi lebih ringan dan terus naik; jika lebih dingin, parsel kembali turun. Inversi suhu (suhu naik dengan ketinggian) membuat atmosfer sangat stabil dan menekan konveksi; inversi dapat terjadi karena pendinginan radiasi malam hari, subsidensi, front, atau genangan udara dingin di lembah. Ketidakstabilan memicu awan kumulonimbus, badai guntur, hujan lebat, angin kencang, dan hujan es. Cuaca ekstrem di Indonesia dipengaruhi monsun, MJO, ENSO, dan IOD.\n\nKesalahan umum: menyamakan DALR dengan SALR, mengira inversi memicu badai, atau menganggap awan tebal selalu berarti atmosfer tidak stabil mutlak. Pada soal OSN, hitung suhu parsel dan lingkungan pada ketinggian yang sama lalu bandingkan.",
      contohSoal: {
        soal:
          "Suhu permukaan 30 °C dan lapse rate lingkungan 8 °C/km. Sebuah parsel udara jenuh naik dengan laju adiabatik basah 6 °C/km. Setelah naik 2 km, bandingkan suhu parsel dengan lingkungan dan tentukan jenis stabilitasnya (DALR = 9,8 °C/km).",
        jawaban: "Suhu parsel 18 °C, lingkungan 14 °C; atmosfer stabil bersyarat (kondisional).",
        pembahasan:
          "Suhu lingkungan pada 2 km = 30 − (8 × 2) = 14 °C, sedangkan suhu parsel jenuh = 30 − (6 × 2) = 18 °C. Karena parsel lebih hangat 4 °C daripada lingkungan, parsel jenuh tetap timbul dan naik sehingga tidak stabil bagi udara jenuh. Namun karena SALR (6) < ELR (8) < DALR (9,8), udara kering justru mendingin lebih cepat daripada lingkungan sehingga stabil; inilah stabilitas bersyarat. Jebakan umum adalah langsung menyebut tidak stabil mutlak tanpa membandingkan ELR dengan DALR.",
      },
    },
  },
  oseanografi: {
    "Sifat fisik air laut": {
      detail:
        "Air laut adalah larutan garam dengan salinitas rata-rata sekitar 35‰ (35 g garam per kg air laut). Salinitas, suhu, dan tekanan menentukan densitas air laut yang berkisar 1.024–1.028 kg/m³. Densitas meningkat ketika salinitas naik, suhu turun, dan tekanan bertambah; air laut dengan salinitas 35 membeku pada sekitar -1,9 °C. Tekanan hidrostatik bertambah sekitar 1 atm setiap kedalaman 10 m dengan p = ρgh. Kolom air laut umumnya berstratifikasi: lapisan tercampur di permukaan, termoklin tempat suhu turun cepat, haloklin tempat salinitas berubah cepat, dan piknoklin tempat densitas meningkat tajam; lapisan dalam yang dingin dan padat berada di bawahnya. Evaporasi dan pembentukan es laut menaikkan salinitas air yang tersisa, sedangkan presipitasi, pencairan es, dan limpasan sungai menurunkannya. Kapasitas panas air laut yang tinggi membuat laut berperan sebagai penyimpan panas iklim.\n\nKesalahan umum: mengira air laut membeku pada 0 °C, mengira salinitas adalah persen massa garam, atau mengira suhu dan salinitas tidak saling memengaruhi densitas. Pada soal OSN, hitung perubahan salinitas akibat penguapan/pencampuran dan gunakan konsep stratifikasi untuk menjelaskan stabilitas kolom air.",
      contohSoal: {
        soal:
          "Sebuah sampel air laut bermassa 1.000 g mengandung 35 g garam terlarut. Jika 100 g air murni menguap dan seluruh garam tetap tinggal, berapa salinitas akhir sampel tersebut dalam ‰?",
        jawaban: "38,9‰ (≈ 39‰).",
        pembahasan:
          "Massa air laut tersisa = 1.000 g − 100 g = 900 g, sedangkan massa garam tetap 35 g. Salinitas = (massa garam / massa air laut) × 1.000‰ = (35 / 900) × 1.000‰ = 38,89‰ ≈ 38,9‰. Penguapan hanya mengangkat air murni sehingga garam terpekat. Jebakan umum adalah membagi 35 g dengan 1.000 g semula atau mengira garam ikut menguap.",
      },
    },
    "Sirkulasi arus laut": {
      detail:
        "Arus permukaan terutama dibangkitkan oleh stres angin dan dipengaruhi Coriolis serta bentuk benua. Di lapisan Ekman, arus permukaan dibelokkan sekitar 45° ke kanan arah angin di belahan utara dan ke kiri di belahan selatan, sedangkan transport netto lapisan Ekman membelok 90°. Interaksi angin, Coriolis, dan batas benua membentuk gyre laut: gyre subtropis berputar searah jarum jam di belahan utara dan berlawanan di belahan selatan, dengan arus barat batas kuat seperti Gulf Stream, Kuroshio, dan Agulhas. Sirkulasi termohalin global digerakkan perbedaan densitas akibat suhu dan salinitas: air dingin dan asin tenggelam di Atlantik Utara dan sekitar Antartika, mengalir ke selatan sebagai arus dasar, lalu naik (upwelling) di Samudra Hindia dan Pasifik dan kembali sebagai arus hangat di dekat permukaan dalam sabuk konveyor yang berlangsung sekitar 1.000 tahun. Di Indonesia, Arus Lintas Indonesia (ITF) mengalirkan massa air dari Pasifik ke Hindia melalui selat-selat. Upwelling angin lepas pantai mengangkat air dalam yang kaya nutrien ke zona fotik dan meningkatkan produktivitas perikanan.\n\nKesalahan umum: mengira arus termohalin digerakkan langsung oleh angin, mengira arah gyre sama di kedua belahan, atau lupa bahwa transport Ekman tegak lurus angin. Pada soal OSN, tentukan arah angin, belahan bumi, arah transport Ekman, lalu simpulkan upwelling atau downwelling.",
      contohSoal: {
        soal:
          "Di pesisir barat Peru (belahan bumi selatan), angin pasat bertiup sejajar pantai ke arah utara. Ke arah mana transport Ekman netto bergerak, dan fenomena apa yang terjadi di lepas pantai?",
        jawaban: "Transport Ekman ke barat (lepas pantai) sehingga terjadi upwelling air dingin kaya nutrien.",
        pembahasan:
          "Di belahan selatan, transport Ekman netto membelok 90° ke kiri dari arah angin. Angin ke utara, maka 90° ke kiri adalah ke barat, yaitu menjauhi pantai barat Amerika Selatan yang lautnya berada di sebelah barat daratan. Pergerakan air lepas pantai itu harus digantikan air dari kedalaman, sehingga terjadi upwelling. Jebakan umum adalah membelokkan ke kanan seperti di belahan utara atau salah mengira arah lepas pantai.",
      },
    },
    "Gelombang dan pasang surut": {
      detail:
        "Gelombang laut dicirikan oleh panjang gelombang λ, tinggi H, periode T, dan kecepatan fasa c = λ/T. Gelombang laut dalam (kedalaman > λ/2) memiliki c = √(gλ/2π) ≈ 1,56T (m/s), sehingga gelombang panjang merambat lebih cepat dan mengalami dispersi. Di laut dangkal (kedalaman < λ/20), c ≈ √(gd). Gelombang permukaan umumnya dibangkitkan angin dan bergantung pada kecepatan angin, durasi, dan fetch; saat mendekati pantai terjadi shoaling (tinggi naik, λ dan c turun), refraksi mengikuti kontur dasar, dan gelombang pecah bila H/d mencapai sekitar 0,78. Tsunami adalah gelombang panjang dengan λ puluhan hingga ratusan kilometer dan periode jam, dipicu gempa dangkal sesar naik, longsor, atau letusan; di laut dalam kecepatannya √(gd) mencapai 700–800 km/jam dengan amplitudo kecil, lalu naik drastis saat shoaling di pantai. Pasang surut berasal dari gaya gravitasi Bulan dan Matahari yang bekerja bersama rotasi Bumi-Bulan; pengaruh Bulan sekitar 2,2 kali Matahari. Puncak pasang maksimum (spring tide) terjadi saat Bulan baru atau purnama ketika tiga benda segaris, sedangkan pasang minimum (neap tide) saat Bulan kuartal (tegak lurus).\n\nKesalahan umum: mengira tsunami akibat angin atau pasang surut, menganggap amplitudo tsunami besar di laut dalam, atau mengira pasang purnama terjadi saat kuartal. Pada soal OSN, hitung c, T, atau λ dan bedakan gelombang angin dari tsunami.",
      contohSoal: {
        soal:
          "Sebuah gelombang laut dalam memiliki panjang gelombang 100 m. Gunakan g = 9,8 m/s² dan π ≈ 3,14, hitung kecepatan fasa c = √(gλ/2π) dan periode gelombang T = λ/c.",
        jawaban: "c ≈ 12,5 m/s; T ≈ 8,0 s.",
        pembahasan:
          "Hitung gλ/(2π) = (9,8 × 100)/(2 × 3,14) = 980/6,28 ≈ 156,05 m²/s², lalu c = √156,05 ≈ 12,5 m/s. Periode T = λ/c = 100/12,5 ≈ 8,0 s. Gelombang dengan panjang lebih besar akan memiliki kecepatan dan periode lebih besar pula. Jebakan umum adalah memakai rumus laut dangkal √(gd) tanpa kedalaman yang diketahui atau lupa mengubah satuan.",
      },
    },
    "Interaksi laut-atmosfer": {
      detail:
        "Laut dan atmosfer bertukar panas, uap air, dan momentum. Laut berkapasitas panas tinggi sehingga menyimpan panas dan mengatur iklim; evaporasi memindahkan panas laten ke atmosfer dan menyuplai uap air untuk konveksi serta siklon. Di Pasifik ekuatorial normal, angin pasat bertiup dari timur ke barat, mendorong air hangat ke Pasifik barat (sekitar Indonesia) tempat konveksi dan hujan intens, sementara upwelling di Pasifik timur (Peru) mengangkat air dingin kaya nutrien; sirkulasi ini disebut sirkulasi Walker. El Niño terjadi ketika angin pasat melemah, upwelling Pasifik timur melemah, termoklin timur menurun, dan SST Pasifik tengah-timur menghangat; konveksi bergeser ke tengah/timur Pasifik sehingga Indonesia cenderung lebih kering. La Niña adalah kebalikannya: angin pasat menguat, SST Pasifik timur lebih dingin, dan Indonesia cenderung lebih basah. Indeks ONI memakai anomali SST Nino 3.4 dengan ambang ±0,5 °C. Fenomena lain adalah IOD di Samudra Hindia, MJO, dan monsun.\n\nKesalahan umum: mengira El Niño membuat laut Indonesia menghangat dan basah, mengira El Niño selalu berarti kekeringan di seluruh Indonesia, atau mengira La Niña terjadi bersamaan dengan El Niño. Pada soal OSN, analisis diagram Walker, data anomali SST, dan hubungkan dengan pola konveksi serta curah hujan regional.",
      contohSoal: {
        soal:
          "Data anomali suhu permukaan laut rata-rata tiga bulanan di wilayah Nino 3.4 menunjukkan +0,9 °C (JAS), +1,2 °C (ASO), dan +1,3 °C (SON). Fenomena ENSO apa yang sedang berlangsung, ke mana pusat konveksi bergeser, dan apa kecenderungan curah hujan di Indonesia bagian timur?",
        jawaban: "El Niño; pusat konveksi bergeser ke Pasifik tengah/timur; Indonesia bagian timur cenderung lebih kering.",
        pembahasan:
          "Anomali SST positif yang menetap di atas +0,5 °C di Nino 3.4 menandakan El Niño. Melemahnya angin pasat dan berkurangnya upwelling membuat Pasifik tengah-timur menghangat, sehingga massa udara naik dan konveksi bergeser ke wilayah tersebut. Akibatnya subsidensi relatif terjadi di sekitar Indonesia dan curah hujan cenderung menurun, terutama di bagian timur. Jebakan umum adalah mengira anomali positif berarti La Niña atau mengira Indonesia selalu basah saat El Niño.",
      },
    },
    "Topografi dasar laut dan sedimen": {
      detail:
        "Relief dasar laut meliputi paparan benua (shelf, kedalaman < 200 m, sangat landai), lereng benua (curam, sekitar 1–4°), kaki benua, dataran abisal (4.000–6.000 m), palung hadal (> 6.000 m, terdalam Palung Mariana sekitar 11.000 m), punggungan tengah samudra, gunung laut dan guyot, atol/terumbu, serta kanion laut. Sedimen laut berasal dari daratan (terigen: pasir, lanau, lempung, sering diangkut turbidit ke laut dalam), organisme (biogenik: cangkang karbonat foraminifera dan koral, silika diatom dan radiolaria), vulkanisme (piroklastik, abu), dan proses autigenik (lempung merah pelagik, nodul mangan). Di laut dalam, kalsium karbonat larut di bawah kedalaman kompensasi karbonat (CCD), yang di Pasifik sekitar 4.000–4.500 m dan lebih dalam di Atlantik; karena itu sedimen di bawah CCD miskin karbonat. Laju pengendapan tinggi di dekat daratan (mm hingga cm per tahun) dan sangat lambat di dataran abisal (orde mm per 1.000 tahun).\n\nKesalahan umum: mengira palung adalah punggungan, mengira semua sedimen laut berasal dari darat, atau mengira fosil karbonat melimpah di dasar palung dalam. Pada soal OSN, kaitkan kedalaman, CCD, jenis sedimen, dan laju sedimentasi.",
      contohSoal: {
        soal:
          "Inti sedimen di dataran abisal Pasifik pada kedalaman 5.000 m memiliki lapisan pelagik setebal 50 cm dengan umur bagian bawah 250.000 tahun. Hitung laju sedimentasi dalam mm per 1.000 tahun dan jelaskan mengapa lapisan tersebut hampir tidak mengandung foraminifera karbonat.",
        jawaban: "Laju sedimentasi 2 mm per 1.000 tahun; kedalaman 5.000 m melewati CCD Pasifik sehingga karbonat larut.",
        pembahasan:
          "Tebal 50 cm = 500 mm; umur 250.000 tahun = 250 satuan 1.000 tahun, sehingga laju = 500 mm / 250 = 2 mm per 1.000 tahun. Kedalaman 5.000 m di Pasifik berada di bawah CCD (≈ 4.000–4.500 m), tempat air laut dalam yang dingin, bertekanan tinggi, dan sedikit lebih asam melarutkan CaCO3. Karena itu cangkang foraminifera karbonat tidak terawetkan dan yang tersisa umumnya sedimen silika/lempung merah. Jebakan umum adalah lupa mengubah cm ke mm atau mengira CCD sama di semua samudra.",
      },
    },
    "Kimia air laut dan siklus karbon": {
      detail:
        "Air laut mengandung garam terlarut sekitar 35 g/kg dengan komposisi utama Cl⁻ (± 55% massa garam), Na⁺ (± 30,6%), SO4²⁻, Mg²⁺, Ca²⁺, dan K⁺; perbandingan antargaram relatif konstan di laut terbuka (prinsip proporsi tetap). pH permukaan laut sekitar 8,1 (sedikit basa) dan menurun akibat penyerapan CO2 antropogenik (pengasaman laut). Sistem karbonat laut: CO2(g) ⇌ CO2(aq) + H2O ⇌ H2CO3 ⇌ HCO3⁻ + H⁺ ⇌ CO3²⁻ + 2H⁺. Ketika CO2 larut, ion H⁺ bertambah sehingga pH turun dan ion karbonat (CO3²⁻) berkurang; ini menghambat kalsifikasi organisme bercangkang seperti koral, moluska, foraminifera, dan pteropoda. Laut menyerap CO2 melalui pompa biologis (fotosintesis fitoplankton, karbon organik tenggelam), pompa karbonat (CaCO3), pompa kelarutan, dan pompa fisik termohalin. Nutrien N, P, dan Si mengatur produktivitas, sedangkan oksigen terlarut menurun di laut dalam akibat respirasi.\n\nKesalahan umum: mengira pH laut bersifat asam (pH < 7), mengira salinitas hanya NaCl, atau mengira pengasaman berarti laut menjadi asam kuat. Pada soal OSN, bandingkan pH dan konsentrasi H⁺ secara logaritmik lalu kaitkan dengan ketersediaan ion karbonat.",
      contohSoal: {
        soal:
          "Jika pH air laut permukaan turun dari 8,10 menjadi 7,90, berapa persen kenaikan konsentrasi ion H⁺?",
        jawaban: "Meningkat sekitar 58,5% (faktor ≈ 1,58).",
        pembahasan:
          "Konsentrasi ion H⁺ = 10^(-pH). Pada pH 8,10: [H⁺] = 10⁻⁸·¹⁰; pada pH 7,90: [H⁺] = 10⁻⁷·⁹⁰. Rasio [H⁺] akhir/awal = 10^(8,10 − 7,90) = 10^0,20 ≈ 1,585, sehingga kenaikannya (1,585 − 1) × 100% ≈ 58,5%. Penurunan pH 0,2 satuan tampak kecil, tetapi berarti kenaikan ion H⁺ hampir 60%. Jebakan umum adalah mengurangi pH secara linear dan menyimpulkan kenaikan 0,2% atau 2,5%.",
      },
    },
  },
  geofisika: {
    "Gelombang seismik": {
      detail:
        "Gempa menghasilkan gelombang badan dan gelombang permukaan. Gelombang P (primer) adalah gelombang longitudinal/kompresi, paling cepat (sekitar 6 km/s di kerak), dan dapat merambat melalui padat, cair, maupun gas. Gelombang S (sekunder) adalah gelombang transversal/geser, lebih lambat (sekitar 3,5 km/s di kerak), dan hanya merambat melalui padatan karena fluida tidak mendukung tegangan geser. Kecepatan keduanya memenuhi Vp = √((K + 4μ/3)/ρ) dan Vs = √(μ/ρ), dengan Vp/Vs ≈ √3 ≈ 1,73 untuk batuan Poisson solid. Gelombang permukaan Love (gerak horizontal) dan Rayleigh (gerak elips seperti gelombang laut) merambat lebih lambat tetapi beramplitudo besar sehingga banyak merusak bangunan. Waktu tempuh dari episentrum berjarak D adalah tp = D/Vp dan ts = D/Vs, sehingga selisih waktu tiba Δt = D(1/Vs − 1/Vp) makin besar untuk episentrum yang lebih jauh. Gelombang juga mengalami refleksi, refraksi (hukum Snell), dan konversi di batas lapisan.\n\nKesalahan umum: mengira P transversal, mengira gelombang permukaan paling cepat, atau mengira S dapat melewati air/laut. Pada soal OSN, gunakan selisih waktu S − P untuk menghitung jarak episentrum, dan gunakan tiga stasiun untuk triangulasi lokasi.",
      contohSoal: {
        soal:
          "Stasiun seismik mencatat gelombang P tiba pukul 08:00:00 dan gelombang S tiba pukul 08:00:32. Jika Vp = 6,0 km/s dan Vs = 3,5 km/s, berapa jarak episentrum dari stasiun?",
        jawaban: "≈ 268,8 km (≈ 269 km).",
        pembahasan:
          "Selisih waktu tiba Δt = 32 s. Gunakan Δt = D(1/Vs − 1/Vp): 1/Vs − 1/Vp = 1/3,5 − 1/6 ≈ 0,2857 − 0,1667 = 0,1190 s/km. Maka D = 32 / 0,1190 ≈ 268,8 km. Periksa: tp = 268,8/6 = 44,8 s dan ts = 268,8/3,5 = 76,8 s, selisihnya 32,0 s. Jebakan umum adalah membagi Δt dengan selisih kecepatan (6 − 3,5) atau memakai Vs − Vp secara terbalik.",
      },
    },
    "Struktur interior Bumi": {
      detail:
        "Berdasarkan komposisi dan sifat fisiknya, interior Bumi terbagi menjadi kerak, mantel, inti luar, dan inti dalam. Kerak benua tebalnya 30–40 km (hingga sekitar 70 km di bawah pegunungan) dan bersifat granitik (densitas ≈ 2,7 g/cm³), sedangkan kerak samudra tebalnya 5–10 km dan bersifat basaltik (densitas ≈ 3,0 g/cm³). Batas kerak-mantel adalah diskontinuitas Moho, tempat kecepatan P melonjak dari sekitar 6,8 menjadi 8,1 km/s. Mantel (sampai kedalaman 2.900 km) tersusun peridotit padat; bagian atas yang kaku bersama kerak membentuk litosfer, di bawahnya terdapat astenosfer plastis. Batas mantel-inti adalah diskontinuitas Gutenberg pada 2.900 km: kecepatan P turun dari sekitar 13,7 menjadi 8,1 km/s dan gelombang S menghilang karena inti luar berwujud cair (Fe-Ni cair yang konvektif dan menghasilkan medan magnet melalui efek dinamo). Diskontinuitas Lehmann pada 5.150 km memisahkan inti luar cair dari inti dalam padat (Fe-Ni, tekanan sangat tinggi), yang ditandai kenaikan kecepatan P dari sekitar 10,3 menjadi 11,2 km/s. Zona bayangan S berada pada sudut episentral > 103°, sedangkan zona bayangan P berada pada 103°–142° akibat pembiasan gelombang di inti luar.\n\nKesalahan umum: mengira inti luar padat, mengira Moho adalah batas mantel-inti, atau mengira S hilang karena diserap. Pada soal OSN, interpretasikan grafik kecepatan seismik terhadap kedalaman dan sudut kedatangan gelombang.",
      contohSoal: {
        soal:
          "Sebuah gempa menghasilkan gelombang P yang tiba di stasiun dengan sudut episentral 120°. Apakah stasiun tersebut berada di zona bayangan gelombang P? Jelaskan mekanismenya.",
        jawaban: "Ya, 120° berada dalam zona bayangan P (103°–142°).",
        pembahasan:
          "Zona bayangan gelombang P terbentuk karena gelombang yang menembus inti luar dibiaskan (dibelokkan) oleh penurunan kecepatan mendadak di batas mantel-inti, sehingga tidak ada gelombang P langsung pada rentang sudut sekitar 103°–142° dari episentrum. Sudut 120° berada di dalam rentang tersebut, sehingga P langsung tidak tercatat di stasiun itu (hanya gelombang lemah hasil difraksi atau pantulan). Pada sudut > 103° gelombang S juga tidak tercatat karena tidak dapat melewati inti luar yang cair. Jebakan umum adalah mengira zona bayangan P sama dengan zona bayangan S atau mengira P selalu terdeteksi di semua jarak.",
      },
    },
    "Medan gravitasi dan magnet Bumi": {
      detail:
        "Percepatan gravitasi permukaan mengikuti g = GM/r² dan rata-rata 9,81 m/s². Nilainya bervariasi karena bentuk Bumi yang oblate dan rotasi (sekitar 9,78 m/s² di ekuator dan 9,83 m/s² di kutub), ketinggian, serta distribusi massa di bawah permukaan. Anomali gravitasi (free-air dan Bouguer) mencerminkan kontras densitas batuan: batuan padat atau bijih memberi anomali positif, sedangkan rongga, sedimen lunak, atau air tawar cenderung negatif. Prinsip isostasi menjelaskan mengapa kerak mengapung seimbang di atas mantel padat. Medan magnet Bumi bersifat mirip dipol yang miring sekitar 11° dari sumbu rotasi, dengan kuat medan sekitar 25–65 μT di permukaan. Sumbernya adalah gerakan konveksi cairan besi di inti luar yang berinteraksi dengan rotasi Bumi (dinamo geodynamo). Kutub selatan magnet berada dekat kutub utara geografis, sehingga ujung utara kompas menunjuk ke utara geografis. Deklinasi adalah sudut antara utara magnet dan utara geografis, sedangkan inklinasi adalah sudut medan terhadap bidang horizontal (0° di ekuator magnet, 90° di kutub magnet). Polaritas medan magnet Bumi berbalik secara tidak teratur (rata-rata tiap beberapa ratus ribu tahun) dan terekam sebagai pita magnetik simetris pada basal dasar laut yang membeku di punggungan tengah samudra, menjadi bukti pemekaran lantai samudra.\n\nKesalahan umum: mengira kutub magnet berimpit dengan kutub geografis, mengira gravitasi lebih besar di ekuator, atau mengira medan magnet berasal dari inti dalam padat. Pada soal OSN, hitung g dan anomali, atau interpretasikan peta pita magnetik dan paleopolaritas.",
      contohSoal: {
        soal:
          "Sebuah planet X bermassa 6,0 × 10²⁴ kg dan berjari-jari 6,4 × 10⁶ m. Dengan G = 6,67 × 10⁻¹¹ N m²/kg², hitung percepatan gravitasi di permukaannya.",
        jawaban: "g ≈ 9,77 m/s².",
        pembahasan:
          "Gunakan g = GM/r²: pembilang = (6,67 × 10⁻¹¹)(6,0 × 10²⁴) = 4,002 × 10¹⁴ N m²/kg, penyebut = (6,4 × 10⁶)² = 4,096 × 10¹³ m². Maka g = 4,002 × 10¹⁴ / 4,096 × 10¹³ ≈ 9,77 m/s². Nilai ini mendekati gravitasi Bumi, menunjukkan planet X berdensitas mirip Bumi. Jebakan umum adalah lupa mengkuadratkan jari-jari atau salah menangani pangkat sepuluh pada notasi ilmiah.",
      },
    },
    "Metode survei geofisika": {
      detail:
        "Survei geofisika memanfaatkan kontras sifat fisik batuan untuk memetakan struktur bawah permukaan tanpa menggali langsung. Metode seismik aktif (refleksi dan refraksi) mengukur kontras impedansi akustik Z = ρV dan banyak dipakai untuk minyak, gas, dan struktur dalam; seismik pasif memanfaatkan gempa. Metode gravitasi mengukur kontras densitas, magnetik mengukur suseptibilitas magnetik (tinggi pada batuan beku basalt dan bijih besi), dan geolistrik mengukur resistivitas listrik ρ = RA/L: lempung dan air asin sangat konduktif (ρ rendah), sedangkan batuan padat kering dan kuarsa resistif (ρ tinggi). Metode resistivitas konfigurasi Wenner/Schlumberger digunakan luas untuk eksplorasi air tanah dan panas bumi; kedalaman penetrasi kira-kira sebanding dengan spasi elektroda. GPR memakai gelombang elektromagnetik frekuensi tinggi untuk survei dangkal, dan metode IP peka terhadap mineral sulfida. Setiap metode memiliki resolusi yang menurun dengan kedalaman serta ambiguitas (ekuivalensi), sehingga interpretasi harus dikontrol data geologi, sumur bor, atau data metode lain.\n\nKesalahan umum: mengira resistivitas tinggi pasti air, mengira gravitasi hanya mengukur massa total, atau mengira satu metode cukup untuk memastikan komposisi. Pada soal OSN, pilih metode berdasarkan kontras sifat fisik target dan hitung besaran fisika dasarnya.",
      contohSoal: {
        soal:
          "Sebuah blok batuan berbentuk silinder memiliki panjang L = 10 cm dan luas penampang A = 50 cm². Dari pengukuran geolistrik, hambatannya R = 200 Ω. Hitung resistivitas batuan ρ = RA/L dalam Ω·m, lalu sebutkan kemungkinan litologinya.",
        jawaban: "ρ = 10 Ω·m; rendah, kemungkinan lempung basah atau batuan dengan air asin.",
        pembahasan:
          "Ubah satuan: L = 0,10 m dan A = 50 cm² = 50 × 10⁻⁴ m² = 5,0 × 10⁻³ m². Maka ρ = R A/L = 200 × (5,0 × 10⁻³) / 0,10 = 10 Ω·m. Nilai 10 Ω·m tergolong rendah sehingga menunjukkan material konduktif seperti lempung jenuh air atau zona dengan air asin, bukan batuan kristalin kering yang resistivitasnya jauh lebih tinggi. Jebakan umum adalah tidak mengubah cm² ke m² atau membalik rumus menjadi ρ = RL/A.",
      },
    },
    "Seismologi dan karakterisasi gempa": {
      detail:
        "Gempa bumi adalah pelepasan energi regangan elastis secara tiba-tiba di litosfer, umumnya akibat slip pada sesar (gempa tektonik), letusan gunung api, runtuhan, atau aktivitas manusia. Menurut teori elastic rebound, batuan menumpuk regangan selama periode interseismic, lalu pecah dan bergeser saat tegangan melampaui kekuatan batuan; titik pecahnya disebut fokus (hiposentrum) dan proyeksinya di permukaan adalah episentrum. Gempa dangkal < 70 km, menengah 70–300 km, dan dalam 300–700 km. Magnitudo mengukur energi/skala gempa dan bernilai tunggal, sedangkan intensitas (skala MMI I–XII) menggambarkan kerusakan di suatu lokasi dan bervariasi menurut jarak serta kondisi tapak. Momen seismik M0 = μAD dengan μ rigiditas (≈ 3 × 10¹⁰ N/m²), A luas bidang sesar, dan D slip; magnitudo momen Mw = (2/3) log10(M0) − 10,7 untuk M0 dalam dyne·cm. Kenaikan magnitudo 1 satuan berarti amplitudo sekitar 10 kali dan energi sekitar 32 kali (energi naik sekitar 1,5 satuan log10). Gempa dangkal sesar naik di bawah laut dapat menggeser dasar laut dan memicu tsunami.\n\nKesalahan umum: mengira magnitudo 7 energinya 2 kali magnitudo 6, mengira intensitas sama di semua lokasi, atau mengira gempa dalam memicu tsunami besar. Pada soal OSN, hitung Mw dari M0, konversi energi, dan tentukan mekanisme fokus atau lokasi episentrum.",
      contohSoal: {
        soal:
          "Sebuah gempa memiliki momen seismik M0 = 1,0 × 10²⁷ dyne·cm. Hitung magnitudo momen Mw menggunakan Mw = (2/3) log10(M0) − 10,7.",
        jawaban: "Mw = 7,3.",
        pembahasan:
          "log10(1,0 × 10²⁷) = 27. Maka Mw = (2/3) × 27 − 10,7 = 18 − 10,7 = 7,3. Gempa ini berukuran besar dan setara dengan energi yang jauh lebih besar daripada gempa magnitudo 6, karena setiap kenaikan 1 magnitudo menambah energi sekitar 32 kali. Jebakan umum adalah memakai M0 dalam satuan N·m dengan konstanta 10,7 (seharusnya konstanta untuk N·m berbeda), atau lupa mengalikan 2/3 lebih dahulu sebelum mengurangi.",
      },
    },
    "Gaya berat, isostasi, dan metode geolistrik": {
      detail:
        "Massa adalah jumlah materi (kg), sedangkan berat adalah gaya gravitasi W = mg (newton). Anomali gaya berat diukur setelah koreksi drift, pasang surut, lintang, elevasi (free-air ≈ 0,3086 mGal per meter), dan koreksi Bouguer lempeng (≈ 0,0419 mGal per meter untuk ρ = 1 g/cm³); anomali sisa mencerminkan kontras densitas batuan bawah permukaan. Isostasi adalah keseimbangan hidrostatik litosfer di atas mantel yang lebih rapat. Model Airy menganggap kerak dengan densitas seragam mengambang dan membentuk akar yang lebih dalam di bawah pegunungan; model Pratt menganggap kerak mencapai kedalaman kompensasi yang sama tetapi densitasnya berbeda dari tempat ke tempat. Untuk pegunungan setinggi h di atas kerak berdensitas ρc yang mengambang di mantel berdensitas ρm, kedalaman akar Airy r ≈ h ρc/(ρm − ρc). Survei geolistrik mengukur resistivitas untuk memetakan akuifer, lempung, intrusi air asin, dan struktur geotermal; metode gravitasi, magnetik, seismik, dan geolistrik saling melengkapi.\n\nKesalahan umum: menyamakan massa dengan berat, mengira pegunungan selalu memiliki anomali gravitasi positif besar tanpa kompensasi, atau mengira isostasi berarti kerak benar-benar mengapung di air. Pada soal OSN, hitung akar isostasi, anomali gravitasi, atau resistivitas dari data lapangan.",
      contohSoal: {
        soal:
          "Sebuah pegunungan setinggi 4 km berada di atas kerak benua berdensitas 2,7 g/cm³ yang mengambang di atas mantel berdensitas 3,0 g/cm³. Menurut model isostasi Airy, berapa kedalaman akar kerak (root) di bawah pegunungan tersebut?",
        jawaban: "Akar kerak ≈ 36 km.",
        pembahasan:
          "Kesetimbangan kolom Airy: ρc(h + r) = ρm r, sehingga r = h ρc/(ρm − ρc). Substitusi: r = 4 km × 2,7/(3,0 − 2,7) = 10,8/0,3 = 36 km. Artinya bagian kerak yang menonjol ke mantel jauh lebih tebal daripada tinggi topografi karena selisih densitas kerak-mantel kecil. Jebakan umum adalah memakai ρm − ρc di pembilang atau mengira akar setara tinggi gunung (4 km).",
      },
    },
  },
  paleontologi: {
    "Fosilisasi dan jenis fosil": {
      detail:
        "Fosil adalah sisa atau jejak organisme purba yang terawetkan dalam batuan sedimen atau material lain, umumnya berumur lebih dari 10.000 tahun. Fosilisasi jarang terjadi karena jaringan lunak cepat terurai; peluangnya tinggi bila organisme memiliki bagian keras (cangkang kalsium karbonat, silika, kitin, tulang kalsium fosfat), terkubur cepat oleh sedimen halus, dan berada di lingkungan rendah energi serta minim oksigen. Proses utama meliputi permineralisasi (mineral air tanah mengisi pori tulang atau kayu), penggantian/petrifikasi (molekul asli diganti mineral seperti silika), karbonisasi (sisa karbon tipis pada batulempung), cetakan (mold) dan isian/cast, serta keawetan dalam amber atau es. Fosil tidak hanya berupa tulang atau cangkang (body fossil), tetapi juga jejak aktivitas seperti jejak kaki, liang, dan kotoran (trace fossil/iknofosil), serta sisa molekul (biomarker).\n\nKesalahan umum: mengira semua fosil berupa tulang, mengira batu biasa adalah fosil, menganggap fosil harus utuh, atau mengira umur fosil cukup ribuan tahun. Pada soal OSN, identifikasi jenis preservasi dari deskripsi dan hubungkan dengan syarat lingkungan pengawetan.",
      contohSoal: {
        soal:
          "Sebuah fosil daun ditemukan sebagai lapisan tipis karbon hitam pada batulempung, sedangkan fosil kayu di dekatnya terisi mineral silika sehingga struktur selnya masih terlihat. Tentukan proses fosilisasi yang paling mungkin untuk daun dan kayu tersebut.",
        jawaban: "Daun mengalami karbonisasi (kompresi); kayu mengalami permineralisasi/petrifikasi silika.",
        pembahasan:
          "Daun tipis kehilangan unsur volatil dan menyisakan lapisan karbon pada batulempung, yang khas untuk karbonisasi. Kayu yang pori-porinya terisi silika dari air tanah tanpa kehilangan struktur sel merupakan permineralisasi hingga petrifikasi (silisifikasi). Keduanya memerlukan penguburan cepat oleh sedimen halus dan minim oksigen agar tidak terurai. Jebakan umum adalah menyebut keduanya sama-sama 'membatu' tanpa membedakan karbonisasi dari permineralisasi.",
      },
    },
    "Prinsip stratigrafi dan umur relatif": {
      detail:
        "Stratigrafi relatif menyusun urutan kejadian geologi tanpa angka umur mutlak. Prinsip superposisi menyatakan bahwa pada lapisan sedimen yang belum terbalik, lapisan bawah lebih tua daripada lapisan di atasnya. Prinsip horizontalitas awal menyatakan sedimen diendapkan hampir horizontal; jika kini miring atau terlipat, berarti ada deformasi setelah pengendapan. Prinsip kesinambungan lateral menyatakan lapisan dapat dilacak ke samping hingga menipis atau berubah fasies. Prinsip potong-memotong menyatakan fitur yang memotong fitur lain lebih muda (sesar, intrusi, atau dike yang memotong lapisan lebih muda daripada lapisan itu). Prinsip inklusi menyatakan fragmen batuan di dalam batuan lain lebih tua daripada batuan pembungkusnya. Ketidakselarasan adalah bidang erosi atau hiatus: angular unconformity (lapisan bawah miring, atas horizontal), nonconformity (sedimen di atas batuan beku/metamorf), dan disconformity (lapisan sejajar dengan permukaan erosi di antaranya). Korelasi lapisan menggunakan kesamaan litologi dan terutama kandungan fosil (biostratigrafi).\n\nKesalahan umum: mengira intrusi lebih tua daripada lapisan yang dipotongnya, mengira lapisan miring berarti terbalik, atau mengabaikan ketidakselarasan. Pada soal OSN, urutkan kejadian dari hubungan potong-memotong dan superposisi.",
      contohSoal: {
        soal:
          "Batuan dasar metamorf M ditindih tidak selaras oleh batupasir A. Di atas A terendapkan serpih B. Dike D memotong A dan B, lalu permukaan erosi meratakan sebagian B dan D dan di atasnya diendapkan konglomerat C. Urutkan kejadian dari yang tertua ke termuda.",
        jawaban: "M → A → B → D → C.",
        pembahasan:
          "M adalah batuan dasar yang lebih tua daripada sedimen A yang menindihnya tidak selaras (nonconformity). Superposisi menempatkan A lebih tua daripada B. Dike D memotong A dan B sehingga D lebih muda daripada B. Konglomerat C diendapkan di atas permukaan erosi yang meratakan B dan D, sehingga C paling muda. Jebakan umum adalah menempatkan D sebelum B karena berada di bawah C, padahal hubungan potong-memotong menunjukkan D lebih muda daripada B.",
      },
    },
    "Fosil indeks dan korelasi": {
      detail:
        "Fosil indeks adalah fosil yang paling efektif untuk menentukan umur relatif dan mengorelasikan lapisan antarwilayah. Kriteria fosil indeks yang baik: sebaran geografis luas (kosmopolit, mudah menyebar), rentang waktu hidup pendek sehingga cepat berubah secara evolusi, kelimpahan tinggi, mudah dikenali dengan morfologi khas, serta relatif tidak terikat fasies tertentu. Contoh fosil indeks antara lain trilobita untuk Paleozoikum awal, graptolit untuk Ordovisium–Silur, amonit untuk Mesozoikum, foraminifera planktonik untuk Mesozoikum–Kenozoikum, dan konodont untuk Kambrium–Trias. Sebaliknya, organisme yang berumur panjang (misalnya Lingula) atau terikat lingkungan sempit seperti koral terumbu kurang baik sebagai fosil indeks. Korelasi biostratigrafi mengelompokkan lapisan berdasarkan kemunculan dan kepunahan fosil (zona), sedangkan kesamaan fauna antarletak dapat diukur secara kuantitatif, misalnya dengan koefisien Jaccard J = c/(a + b − c).\n\nKesalahan umum: mengira fosil yang tersebar luas otomatis merupakan fosil indeks tanpa memperhatikan rentang waktunya, mengira fosil indeks memberi umur absolut, atau menyamakan korelasi litologi dengan biostratigrafi. Pada soal OSN, pilih fosil indeks berdasarkan kriteria dan hitung indeks kesamaan fauna.",
      contohSoal: {
        soal:
          "Lokasi A memiliki 12 spesies fosil, lokasi B memiliki 10 spesies, dan 6 spesies ditemukan di kedua lokasi. Hitung indeks kesamaan Jaccard J = c/(a + b − c) dan berikan interpretasinya.",
        jawaban: "J = 0,375 (37,5%); kemiripan fauna sedang/rendah sehingga korelasi belum kuat.",
        pembahasan:
          "Diketahui a = 12, b = 10, c = 6, maka J = 6/(12 + 10 − 6) = 6/16 = 0,375. Nilai J mendekati 1 menunjukkan komposisi fauna sangat mirip, sedangkan 0,375 menunjukkan hanya sekitar 37,5% fauna yang sama sehingga umur atau lingkungan pengendapan kedua lokasi kemungkinan berbeda. Interpretasi ini perlu didukung fosil indeks dan data litologi. Jebakan umum adalah memakai penyebut a + b (22) atau mengira nilai 0,375 berarti 37,5% lapisan berumur sama.",
      },
    },
    "Evolusi dan lingkungan purba": {
      detail:
        "Fosil merekam evolusi melalui perubahan morfologi dari waktu ke waktu, kemunculan spesies baru (spesiasi dan radiasi adaptif), serta kepunahan. Fosil transisi seperti Archaeopteryx (dinosaurus–burung), Tiktaalik (ikan–tetrapoda), dan rangkaian cetacea Purba (Pakicetus hingga Basilosaurus) menunjukkan bentuk peralihan, sedangkan fosil indeks menjadi dasar biostratigrafi. Kepunahan massal besar antara lain terjadi pada akhir Ordovisium, akhir Devonian, akhir Permian (sekitar 252 juta tahun lalu, menghapus ± 90% spesies laut), akhir Trias, dan akhir Kapur (K-Pg, 66 juta tahun lalu akibat tumbukan asteroid di Chicxulub dan vulkanisme Dekkan). Asosiasi fosil dan litologi dipakai merekonstruksi lingkungan purba (paleoenvironment): koral koloni, foraminifera besar, dan alga karbonat menandakan laut dangkal tropis hangat dan jernih; amonit, belemnit, dan radiolaria menandakan laut terbuka; graptolit sering dipakai untuk laut dalam; bivalvia air tawar, gastropoda, kayu, dan fosil vertebrata darat menandakan lingkungan air tawar/darat; batubara menandakan rawa tropis lembap; evaporit dan stromatolit menandakan laguna/hipersalin. Fosil laut di puncak pegunungan menunjukkan pengangkatan tektonik, bukan banjir global.\n\nKesalahan umum: mengira fosil laut di gunung berarti laut pernah mencapai puncak tanpa pengangkatan, mengira evolusi selalu linear, atau mengira koral hidup di laut dalam tanpa cahaya. Pada soal OSN, gabungkan bukti litologi dan beberapa takson untuk menyimpulkan lingkungan.",
      contohSoal: {
        soal:
          "Suatu lapisan batugamping mengandung fosil amonit, belemnit, dan radiolaria, tetapi tidak mengandung koral koloni maupun fosil tumbuhan darat. Simpulkan lingkungan pengendapan purba yang paling mungkin dan jelaskan alasannya.",
        jawaban: "Laut terbuka (pelagik) yang relatif dalam, bukan terumbu dangkal dan bukan darat.",
        pembahasan:
          "Amonit dan belemnit adalah karnivora nektonik laut terbuka, sedangkan radiolaria adalah plankton laut dalam yang cangkang silikanya mudah terawetkan di bawah CCD. Tidak adanya koral koloni (yang memerlukan air dangkal hangat dan cahaya) serta fosil darat menyingkirkan lingkungan terumbu dangkal dan darat. Kombinasi ini khas sedimen pelagik laut terbuka. Jebakan umum adalah langsung menyimpulkan laut dangkal hanya karena litologinya batugamping.",
      },
    },
    "Tafonomi dan lingkungan pengendapan": {
      detail:
        "Tafonomi mempelajari seluruh proses dari kematian organisme hingga sisa-sisanya ditemukan atau menjadi fosil. Tahap biostratinomi meliputi pembusukan jaringan lunak, disartikulasi (terlepasnya sendi atau cangkang), transportasi oleh arus, abrasi, orientasi oleh aliran, dan penguburan. Tahap diagenesis meliputi kompaksi, sementasi, permineralisasi, rekristalisasi, dan pelarutan setelah terkubur. Fosil lebih terawetkan pada penguburan cepat, energi rendah, lingkungan minim oksigen atau hipoksik, suhu rendah, pH netral hingga basa, dan sedimen halus. Lingkungan berenergi tinggi menghasilkan fosil terfragmentasi, terabrasi, terdisartikulasi, dan mungkin tercampur dari berbagai umur (time-averaging); arus turbidit dapat memindahkan fosil laut dangkal ke laut dalam. Fosil yang masih articulated (sendi utuh) dengan cangkang menyatu umumnya terkubur di tempat (autochthonous), sedangkan fosil terfragmentasi dan terorientasi menunjukkan transportasi (allochthonous).\n\nKesalahan umum: mengira fosil selalu terkubur di tempat hidupnya, mengira lingkungan energi tinggi menyimpan fosil utuh, atau mengabaikan peran penguburan cepat. Pada soal OSN, bandingkan keutuhan, orientasi, dan sortasi fosil untuk menafsirkan energi serta proses tafonomi.",
      contohSoal: {
        soal:
          "Lapisan X mengandung fosil bivalvia dengan kedua cangkang masih menyatu utuh dalam batulempung berlapis halus, sedangkan lapisan Y mengandung cangkang bivalvia yang hancur, terabrasi, dan berorientasi sejajar. Bandingkan kondisi energi dan proses tafonomi kedua lapisan.",
        jawaban: "X: energi rendah, terkubur cepat di tempat (autochthonous); Y: energi tinggi, tertransportasi (allochthonous).",
        pembahasan:
          "Cangkang yang masih articulated dan utuh dalam sedimen halus menunjukkan organisme tidak berpindah jauh setelah mati dan segera terkubur, yaitu lingkungan rendah energi tanpa bioturbasi atau arus kuat. Sebaliknya cangkang hancur, terabrasi, dan tersortir sejajar menunjukkan transportasi oleh arus atau gelombang berenergi tinggi sebelum terkubur. Perbedaan ini penting untuk merekonstruksi lingkungan pengendapan dan menghindari salah tafsir bahwa posisi fosil sama dengan habitat aslinya. Jebakan umum adalah mengira lapisan Y merupakan lingkungan hidup bivalvia yang sama dengan lapisan X.",
      },
    },
    "Fosil dan rekonstruksi evolusi": {
      detail:
        "Fosil mencakup sisa tubuh (body fossil), jejak aktivitas (trace fossil/iknofosil seperti jejak kaki, liang, koprolit, dan gastrolit), serta fosil molekuler atau kimia (biomarker). Untuk merekonstruksi hubungan kekerabatan, ahli paleontologi membandingkan morfologi fosil dengan organisme modern dan memakai kladistik: kemiripan karena homologi (struktur warisan nenek moyang bersama, misalnya tulang lengan depan tetrapoda) menunjukkan kekerabatan, sedangkan kemiripan karena analogi atau konvergensi (fungsi sama tetapi asal berbeda, misalnya sayap serangga versus sayap burung) tidak menunjukkan kekerabatan dekat. Fosil transisi membantu memahami asal kelompok besar: Archaeopteryx antara dinosaurus dan burung, Tiktaalik antara ikan dan tetrapoda, Pakicetus–Basilosaurus untuk cetacea, serta rangkaian kuda Eohippus hingga Equus. Kepunahan massal menghilangkan banyak takson lalu memicu radiasi adaptif kelompok yang bertahan, seperti mamalia setelah K-Pg. Istilah fosil hidup (coelacanth, Ginkgo) hanya berarti perubahan morfologi lambat, bukan berhenti berevolusi.\n\nKesalahan umum: menyamakan analogi dengan homologi, mengira evolusi selalu linear menuju manusia, atau menganggap fosil transisi sempurna tanpa bentuk moyang. Pada soal OSN, tentukan homologi/analogi dan gunakan sifat turunan bersama untuk menyusun atau membaca kladogram.",
      contohSoal: {
        soal:
          "Sayap kelelawar, sayap burung, dan sayap serangga sama-sama digunakan untuk terbang. Jelaskan mana yang homolog dan mana yang analog, serta apa implikasinya bagi rekonstruksi kekerabatan ketiganya.",
        jawaban: "Sayap kelelawar dan burung homolog sebagai tungkai depan tetrapoda tetapi analog sebagai alat terbang; sayap serangga analog terhadap keduanya.",
        pembahasan:
          "Sayap kelelawar dan burung tersusun dari tulang tungkai depan tetrapoda yang sama (humerus, radius-ulna, karpal, dan jari) sebagai warisan nenek moyang bersama, sehingga homolog dan menunjukkan kelelawar serta burung sama-sama vertebrata tetrapoda. Namun struktur sayap untuk terbang berevolusi terpisah pada keduanya, sehingga fungsi terbangnya analog (konvergensi). Sayap serangga tidak memiliki tulang dan berkembang dari lipatan kutikula, sehingga analog terhadap sayap vertebrata dan tidak menunjukkan kekerabatan dekat. Jebakan umum adalah menyimpulkan ketiganya berkerabat dekat karena sama-sama bersayap.",
      },
    },
  },
  "ilmu-keplanetan": {
    "Pembentukan tata surya": {
      detail:
        "Tata surya terbentuk sekitar 4,57 miliar tahun lalu dari kolaps gravitasi awan molekul gas dan debu yang disebut nebula surya. Karena konservasi momentum sudut, awan yang berotasi memipih menjadi piringan protoplanet dengan Matahari di pusatnya. Piringan memiliki gradien suhu: bagian dalam panas (> 1.000 K) hanya memungkinkan logam dan silikat memadat sehingga terbentuk planet kebumian kecil berbatu (Merkurius, Venus, Bumi, Mars); bagian luar yang dingin memungkinkan es air, amonia, metana, dan karbon dioksida memadat, membentuk inti besar yang menangkap hidrogen dan helium menjadi raksasa gas (Jupiter, Saturnus) dan raksasa es (Uranus, Neptunus). Batas sekitar 2,7–5 AU dikenal sebagai garis salju (frost line). Proses akresi berjalan dari debu menjadi planetesimal, lalu tabrakan dan tarikan gravitasi membentuk embrio planet hingga planet penuh. Sabuk asteroid dan Sabuk Kuiper adalah sisa planetesimal yang gagal bergabung, sedangkan Bulan kemungkinan terbentuk dari tumbukan raksasa sekitar 4,5 miliar tahun lalu. Umur meteorit terkondensasi paling tua sekitar 4,567 miliar tahun menjadi penanda usia tata surya.\n\nKesalahan umum: mengira planet terbentuk dengan memadat langsung dari gas dalam kondisi diam, mengira sabuk asteroid adalah pecahan satu planet yang hancur, atau mengira Matahari terbentuk setelah planet. Pada soal OSN, hubungkan gradien suhu piringan dengan komposisi planet dan gunakan hukum fisika orbit untuk menguji model.",
      contohSoal: {
        soal:
          "Suhu piringan protoplanet dapat didekati dengan T ≈ 280/√r kelvin, dengan r dalam AU. Pada jarak berapa (AU) suhu turun hingga 140 K sehingga es air dapat mengembun dan membentuk garis salju?",
        jawaban: "r = 4 AU.",
        pembahasan:
          "Setarakan 280/√r = 140, sehingga √r = 280/140 = 2. Kuadratkan kedua ruas: r = 4 AU. Pada jarak ini suhu cukup rendah untuk pembekuan air, sehingga di luar garis salju tersedia banyak material es yang membantu pertumbuhan inti raksasa gas/es. Jebakan umum adalah mengira T menurun linear terhadap r (bukan sebanding dengan 1/√r), atau lupa mengkuadratkan nilai √r.",
      },
    },
    "Karakteristik planet kebumian": {
      detail:
        "Empat planet kebumian adalah Merkurius, Venus, Bumi, dan Mars. Merkurius (0,39 AU, jari-jari 0,38 kali Bumi, massa 0,055 kali Bumi) memiliki atmosfer sangat tipis (eksosfer), medan magnet lemah, permukaan penuh kawah, suhu ekstrem -180 hingga 430 °C, rotasi 59 hari, dan tahun 88 hari dengan resonansi 3:2. Venus (0,72 AU, jari-jari 0,95 Bumi, massa 0,815 Bumi) memiliki atmosfer CO2 sekitar 96% dengan tekanan permukaan sekitar 92 atm, awan asam sulfat, efek rumah kaca tak terkendali dengan suhu permukaan sekitar 465 °C, rotasi retrograde 243 hari, dan medan magnet intrinsik yang lemah. Bumi (1 AU) memiliki atmosfer N2–O2, sekitar 71% permukaan tertutup air cair, tektonik lempeng aktif, medan magnet kuat, dan suhu rata-rata sekitar 15 °C. Mars (1,52 AU, jari-jari 0,53 Bumi, massa 0,107 Bumi) memiliki atmosfer CO2 tipis (sekitar 6 hPa), Olympus Mons, Valles Marineris, es di kutub, medan magnet remanen di kerak, dan dua satelit kecil Phobos serta Deimos. Faktor pendukung kehidupan di Bumi antara lain jarak di zona layak huni, gravitasi sedang, medan magnet pelindung, atmosfer, air cair, dan siklus karbon.\n\nKesalahan umum: mengira Merkurius lebih panas daripada Venus, mengira Venus berotasi prograde, atau mengira Mars memiliki atmosfer tebal. Pada soal OSN, bandingkan data massa, jari-jari, dan atmosfer untuk menjelaskan perbedaan evolusi planet.",
      contohSoal: {
        soal:
          "Massa Venus 4,87 × 10²⁴ kg dan jari-jarinya 6,05 × 10⁶ m. Dengan G = 6,67 × 10⁻¹¹ N m²/kg², hitung percepatan gravitasi permukaan Venus dan bandingkan dengan Bumi (g ≈ 9,81 m/s²).",
        jawaban: "g ≈ 8,87 m/s², sekitar 90% gravitasi Bumi.",
        pembahasan:
          "g = GM/r² = (6,67 × 10⁻¹¹ × 4,87 × 10²⁴) / (6,05 × 10⁶)². Pembilang = 3,248 × 10¹⁴ N m²/kg dan penyebut = 3,660 × 10¹³ m², sehingga g ≈ 8,87 m/s². Perbandingan dengan Bumi: 8,87/9,81 ≈ 0,904 atau sekitar 90%. Jebakan umum adalah lupa mengkuadratkan jari-jari atau mengira Venus yang lebih kecil massa dan ukurannya pasti memiliki gravitasi jauh lebih kecil daripada Bumi.",
      },
    },
    "Benda kecil tata surya": {
      detail:
        "Benda kecil tata surya meliputi asteroid, komet, dan meteoroid. Sebagian besar asteroid berada di sabuk utama antara Mars dan Jupiter (sekitar 2,2–3,3 AU), dengan komposisi karbon (tipe C, paling umum dan gelap), silikat (tipe S), atau logam (tipe M); Ceres adalah planet katai di sabuk utama, sedangkan asteroid Trojan mengiringi Jupiter di titik L4/L5. Asteroid dekat Bumi (NEA) dapat berpotensi bahaya jika orbitnya mendekati Bumi. Komet memiliki inti berisi es air, CO, CO2, dan debu; saat mendekati Matahari es menyublim membentuk koma dan ekor gas serta ekor debu yang selalu mengarah menjauhi Matahari akibat angin dan radiasi matahari. Komet periode pendek berasal dari Sabuk Kuiper, sedangkan periode panjang dari awan Oort; hujan meteor terjadi saat Bumi melewati lintasan puing komet. Meteoroid yang masuk atmosfer terbakar menjadi meteor (biasanya pada ketinggian 80–120 km), dan bila tersisa hingga mencapai permukaan disebut meteorit. Meteorit kondrit bersifat primitif, mengandung kondrule, dan berumur sekitar 4,56 miliar tahun sehingga memberikan informasi usia serta komposisi awal tata surya; tumbukan besar meninggalkan kawah seperti Barringer dan Chicxulub.\n\nKesalahan umum: mengira sabuk asteroid sangat rapat, mengira ekor komet selalu tertinggal di belakang arah gerak, atau mengira meteorit adalah meteor yang terbakar habis. Pada soal OSN, hitung periode atau jarak orbit benda kecil dengan hukum Kepler dan klasifikasikan jenis benda berdasarkan cirinya.",
      contohSoal: {
        soal:
          "Sebuah komet memiliki periode orbit 76 tahun mengelilingi Matahari. Dengan hukum Kepler III dalam bentuk T² = a³ (T dalam tahun, a dalam AU), hitung sumbu semi-mayor orbitnya dalam AU.",
        jawaban: "a ≈ 17,9 AU.",
        pembahasan:
          "Dari T² = a³, maka a = T^(2/3) = 76^(2/3). Akar kubik 76 ≈ 4,236, lalu dikuadratkan menghasilkan ≈ 17,94 AU. Orbit komet yang sangat eksentrik tetap memenuhi hukum Kepler III karena gerak orbitnya ditentukan gravitasi Matahari. Jebakan umum adalah mengira a = T² (sehingga 5.776 AU) atau memakai T = 76 tahun sebagai jarak; ingat bentuk yang benar T² sebanding a³ hanya berlaku untuk orbit mengelilingi Matahari dengan satuan tahun dan AU.",
      },
    },
    "Eksplorasi dan penginderaan planet": {
      detail:
        "Eksplorasi planet memakai wahana antariksa, rover, pendarat, dan teleskop untuk memperoleh data tanpa harus mengambil sampel melimpah. Penginderaan jauh meliputi citra resolusi tinggi untuk geomorfologi, spektroskopi multispektral dan hiperspektral untuk komposisi mineral (olivin, piroksen, oksida besi, lempung, karbonat, es air), radar untuk menembus awan tebal Venus dan memetakan permukaan bawah permukaan Mars, laser altimeter untuk topografi, gravitasi untuk struktur interior dan mascon, serta magnetometer untuk medan magnet sisa, misalnya di Mars. Kawah tumbukan menjadi alat stratigrafi planet: kepadatan kawah yang tinggi menunjukkan permukaan lebih tua, sedangkan erosi, vulkanisme, atau pengisian sedimen menghapus kawah sehingga permukaan tampak lebih muda. Prinsip superposisi juga berlaku: alur, lava, atau kawah yang memotong/menutupi fitur lain lebih muda. Misi contohnya Magellan (radar Venus), Mars Global Surveyor dan rover Perseverance (Mars), Cassini–Huygens (Saturnus, Titan, Enceladus), New Horizons (Pluto), serta Europa Clipper dan JUICE untuk dunia berair bawah es. Interpretasi data penginderaan memerlukan kalibrasi dengan analog Bumi dan model fisika.\n\nKesalahan umum: mengira kepadatan kawah tinggi berarti permukaan muda, mengira citra berwarna langsung menunjukkan komposisi tanpa spektrum, atau mengira radar sama dengan foto cahaya tampak. Pada soal OSN, analisis peta/citra untuk mengurutkan umur permukaan dan pilih instrumen yang sesuai dengan target.",
      contohSoal: {
        soal:
          "Citra orbit Mars menunjukkan wilayah A dengan kepadatan kawah 40 kawah per 10⁶ km², sedangkan wilayah B yang berbatasan dan menutupi sebagian kawah di A memiliki kepadatan 8 kawah per 10⁶ km². Wilayah mana yang lebih tua, berapa rasio kepadatan kawahnya, dan prinsip geologi apa yang dipakai?",
        jawaban: "Wilayah A lebih tua; rasio 5 : 1; prinsip superposisi (dan kepadatan kawah sebagai indikator umur relatif).",
        pembahasan:
          "Rasio kepadatan kawah = 40 / 8 = 5, sehingga A memiliki kawah lima kali lebih banyak daripada B. Permukaan yang lebih lama terpapar tumbukan mengumpulkan lebih banyak kawah, maka A lebih tua daripada B. Hubungan B yang menutupi sebagian kawah A juga sesuai prinsip superposisi bahwa B lebih muda daripada kawah yang ditutupinya. Jebakan umum adalah mengira kepadatan kawah tinggi menandakan aktivitas geologi baru atau mengira B lebih tua karena menutupi A.",
      },
    },
    "Atmosfer, iklim, dan magnetosfer planet": {
      detail:
        "Atmosfer planet terbentuk dari gas yang keluar dari interior (outgassing vulkanik) dan volatile yang tertangkap, lalu dipertahankan atau hilang bergantung gravitasi, suhu, dan medan magnet. Kecepatan lepas v_esc = √(2GM/R) menentukan kemampuan planet menahan gas: molekul dengan kecepatan termal mendekati atau melebihi kecepatan lepas dapat hilang ke angkasa (jeans escape), sehingga planet kecil dan panas seperti Merkurius serta Mars sulit mempertahankan atmosfer tebal, terutama gas ringan H2 dan He. Medan magnet intrinsik yang dihasilkan dinamo inti cair melindungi atmosfer dari erosi angin matahari; Mars diduga kehilangan banyak atmosfer setelah medan magnetnya melemah. Suhu permukaan ditentukan oleh fluks Matahari (berbanding terbalik kuadrat jarak), albedo, dan efek rumah kaca. Suhu kesetimbangan planet tanpa atmosfer dihitung dengan T = [S(1 − A)/(4σ)]^(1/4), dengan S konstanta surya di planet dan A albedo. Venus dengan albedo tinggi (0,76) memiliki suhu efektif sekitar 229 K, tetapi atmosfer CO2 tebal menghasilkan efek rumah kaca ekstrem hingga permukaan sekitar 737 K (465 °C); Mars dengan atmosfer tipis bersuhu rata-rata sekitar 210 K (-63 °C); Bumi sekitar 255 K efektif dan 288 K permukaan. Magnetosfer membentuk sabuk radiasi Van Allen dan aurora di dekat kutub.\n\nKesalahan umum: mengira Venus dingin karena awan tebalnya memantulkan cahaya, mengira Merkurius lebih panas daripada Venus, atau mengira medan magnet melindungi planet dari meteor. Pada soal OSN, hitung kecepatan lepas atau suhu kesetimbangan lalu bandingkan dengan suhu sebenarnya untuk menilai efek rumah kaca.",
      contohSoal: {
        soal:
          "Mars memiliki konstanta surya S ≈ 590 W/m² dan albedo 0,25. Dengan σ = 5,67 × 10⁻⁸ W m⁻² K⁻⁴, hitung suhu kesetimbangan efektif Mars menggunakan T = [S(1 − A)/(4σ)]^(1/4).",
        jawaban: "T ≈ 210 K (≈ -63 °C).",
        pembahasan:
          "S(1 − A)/4 = 590 × 0,75 / 4 = 110,625 W/m². Maka T⁴ = 110,625 / (5,67 × 10⁻⁸) ≈ 1,951 × 10⁹ K⁴, sehingga T = (1,951 × 10⁹)^(1/4) ≈ 210 K atau sekitar -63 °C. Nilai ini dekat dengan suhu rata-rata Mars sebenarnya karena atmosfernya sangat tipis sehingga efek rumah kacanya lemah. Jebakan umum adalah lupa membagi 4 atau mengira Mars lebih dingin dari suhu efektifnya karena albedo; albedo tinggi justru menurunkan suhu kesetimbangan.",
      },
    },
    "Metode deteksi eksoplanet dan eksplorasi": {
      detail:
        "Eksoplanet (planet di luar tata surya) dideteksi secara tidak langsung dan langsung. Metode transit mengukur penurunan kecerlangan bintang saat planet melintas di depan bintang; kedalamannya ΔF/F ≈ (Rp/R*)², sehingga jari-jari planet dapat diperkirakan, dan periodisitasnya memberi periode orbit. Syaratnya bidang orbit hampir sejajar garis pandang. Metode kecepatan radial (Doppler) mengukur goyangan bintang akibat tarikan planet melalui pergeseran garis spektrum; metode ini memberi massa minimum m sin i (karena inklinasi i tidak diketahui) dan sangat sensitif untuk planet masif yang dekat bintang. Metode mikrolensa gravitasi memanfaatkan pembesaran cahaya bintang latar oleh gravitasi bintang+planet, cocok untuk planet dingin berjarak jauh meskipun peristiwanya jarang. Pencitraan langsung memblok cahaya bintang dengan koronograf untuk melihat planet muda yang besar dan jauh, sedangkan astrometri mengukur posisi bintang. Gabungan transit dan kecepatan radial memberi massa dan jari-jari sehingga densitas planet dapat diketahui. Teleskop seperti Kepler dan TESS menemukan ribuan kandidat transit; JWST menganalisis spektrum atmosfer (H2O, CO2, CH4) melalui transmisi saat transit. Eksplorasi tata surya oleh rover Mars, misi Europa Clipper, JUICE, dan Dragonfly mengkaji air, geologi, dan potensi kehidupan.\n\nKesalahan umum: mengira transit terjadi untuk semua orientasi orbit, mengira ΔF/F sebanding Rp/R* (bukan kuadrat), mengira kecepatan radial memberi massa pasti tanpa sin i, atau menyamakan mikrolensa dengan transit. Pada soal OSN, hitung radius planet dari kedalaman transit dan massa minimum dari data kecepatan radial.",
      contohSoal: {
        soal:
          "Sebuah bintang berjari-jari 1 R☉ (R☉ = 6,96 × 10⁸ m) mengalami penurunan kecerlangan 1% (ΔF/F = 0,01) saat transit. Dengan ΔF/F ≈ (Rp/R*)², perkirakan jari-jari planet dalam satuan R☉ dan R⊕ (R⊕ = 6,37 × 10⁶ m).",
        jawaban: "Rp ≈ 0,10 R☉ ≈ 6,96 × 10⁷ m ≈ 10,9 R⊕.",
        pembahasan:
          "Akar kuadrat kedalaman transit: Rp/R* = √0,01 = 0,10, sehingga Rp = 0,10 × 6,96 × 10⁸ = 6,96 × 10⁷ m. Bagi dengan jari-jari Bumi: 6,96 × 10⁷ / 6,37 × 10⁶ ≈ 10,9 R⊕, seukuran Jupiter. Penurunan 1% tampak kecil tetapi berasal dari planet raksasa karena luas piringan planet dibandingkan luas piringan bintang. Jebakan umum adalah memakai Rp/R* = 0,01 tanpa akar kuadrat atau lupa mengubah satuan persen.",
      },
    },
  },
};
