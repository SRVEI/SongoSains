// Penjelasan lengkap dan contoh soal untuk setiap poin silabus OSN SMA bidang Ekonomi.
// Struktur: detailSmaEkonomi[slug-modul][istilah] = { detail, contohSoal }
export const detailSmaEkonomi = {
  mikroekonomi: {
    "Permintaan, penawaran, dan keseimbangan": {
      detail:
        "Permintaan adalah berbagai kuantitas barang yang ingin dan mampu dibeli konsumen pada setiap tingkat harga selama periode tertentu, sedangkan penawaran adalah kuantitas yang ingin dijual produsen. Hukum permintaan menyatakan hubungan terbalik antara harga dan kuantitas diminta; hukum penawaran menyatakan hubungan searah. Keseimbangan pasar terjadi ketika Qd = Qs. Pada harga di bawah keseimbangan timbul kelebihan permintaan (shortage) yang menekan harga naik, sedangkan pada harga di atas keseimbangan timbul kelebihan penawaran (surplus) yang menekan harga turun.\n\nKunci analisis OSN adalah membedakan pergerakan sepanjang kurva dari pergeseran kurva. Perubahan harga barang itu sendiri hanya mengubah kuantitas yang diminta atau ditawarkan, bukan menggeser kurva. Pergeseran permintaan disebabkan pendapatan, preferensi, harga barang substitusi atau komplementer, jumlah pembeli, dan ekspektasi; pergeseran penawaran disebabkan teknologi, biaya input, pajak atau subsidi, jumlah penjual, dan ekspektasi. Kesalahan umum adalah menukar arah pergeseran atau langsung menyimpulkan harga naik tanpa membandingkan keseimbangan lama dan baru.",
      contohSoal: {
        soal: "Fungsi permintaan pasar sebuah barang Qd = 120 − 2P dan fungsi penawaran Qs = −30 + 3P, dengan Q dalam ribuan unit dan P dalam ribuan rupiah. Setelah pendapatan konsumen naik, permintaan bergeser menjadi Qd = 150 − 2P. Tentukan harga dan kuantitas keseimbangan sebelum dan sesudah pergeseran, lalu jelaskan arah perubahannya.",
        jawaban:
          "Sebelum: P = Rp30 ribu dan Q = 60 ribu unit. Sesudah: P = Rp36 ribu dan Q = 78 ribu unit, sehingga harga dan kuantitas sama-sama naik.",
        pembahasan:
          "Keseimbangan awal: 120 − 2P = −30 + 3P → 150 = 5P → P = 30 dan Q = 120 − 60 = 60 (cek penawaran: −30 + 90 = 60). Setelah permintaan bergeser: 150 − 2P = −30 + 3P → 180 = 5P → P = 36 dan Q = 150 − 72 = 78 (cek penawaran: −30 + 108 = 78). Kenaikan pendapatan menggeser kurva permintaan ke kanan karena barang tersebut normal, sehingga harga dan kuantitas keseimbangan meningkat. Jebakan umum: hanya menambah 30 pada Q tanpa menghitung ulang P, atau menggeser kurva penawaran padahal faktor yang berubah adalah pendapatan konsumen.",
      },
    },
    "Elastisitas": {
      detail:
        "Elastisitas mengukur seberapa besar respons satu variabel terhadap perubahan variabel lain, dinyatakan dalam persentase agar bebas satuan. Elastisitas harga permintaan Ed = (ΔQ/ΔP) × (P/Q); nilainya negatif karena kurva menurun, sehingga interpretasi memakai nilai mutlak. |Ed| > 1 elastis, = 1 uniter, < 1 inelastis, dan 0 inelastis sempurna. Metode titik tengah (busur) memakai rata-rata P dan Q agar hasil tidak berbeda saat arah perubahan dibalik. Elastisitas pendapatan memisahkan barang normal (positif), inferior (negatif), dan kebutuhan pokok (antara 0 dan 1); elastisitas silang positif menandakan substitusi dan negatif menandakan komplementer.\n\nElastisitas menentukan dampak pajak dan strategi harga. Pihak yang kurvanya lebih inelastis menanggung beban pajak lebih besar. Bila permintaan elastis, penurunan harga menaikkan penerimaan total; bila inelastis, kenaikan harga menaikkan penerimaan. Determinan elastisitas antara lain ketersediaan substitusi, proporsi pendapatan, sifat kebutuhan, jangka waktu, dan tingkat agregasi pasar. Jebakan OSN: memakai persentase perubahan sederhana pada angka besar, lupa tanda negatif, atau menyimpulkan elastisitas dari kemiringan kurva padahal elastisitas berubah sepanjang kurva linear.",
      contohSoal: {
        soal: "Harga sebuah barang turun dari Rp10.000 menjadi Rp8.000 per unit, dan kuantitas yang diminta naik dari 400 menjadi 520 unit. Hitung elastisitas harga permintaan dengan metode titik pada harga awal, lalu jelaskan dampaknya terhadap penerimaan total penjual.",
        jawaban:
          "Ed = −1,5 sehingga permintaan elastis; penerimaan total naik dari Rp4.000.000 menjadi Rp4.160.000.",
        pembahasan:
          "ΔQ/ΔP = 120/(−2.000) = −0,06, lalu Ed = −0,06 × (10.000/400) = −1,5. Karena |Ed| > 1, penurunan harga 20% menaikkan kuantitas 30% sehingga penerimaan total naik: 10.000 × 400 = 4.000.000 dan 8.000 × 520 = 4.160.000. Metode titik tengah memberi |Ed| ≈ 1,17 dengan kesimpulan tetap elastis. Jebakan: memakai ΔQ/ΔP saja tanpa mengalikan P/Q, atau menyimpulkan penerimaan turun karena harga turun padahal permintaannya elastis.",
      },
    },
    "Teori perilaku konsumen dan produsen": {
      detail:
        "Konsumen memaksimumkan utilitas dengan dua syarat: seluruh anggaran terpakai (Px·X + Py·Y = I) dan utilitas marjinal per rupiah sama untuk setiap barang (MUx/Px = MUy/Py). Syarat kedua setara dengan MRS = MUx/MUy = Px/Py, yaitu kemiringan kurva indiferen sama dengan kemiringan garis anggaran. Kurva indiferen cembung ke titik asal karena utilitas marjinal menurun; solusi sudut muncul bila salah satu barang terlalu mahal atau utilitasnya selalu lebih tinggi. Perubahan pendapatan menggeser garis anggaran sejajar, sedangkan perubahan harga memutar garis anggaran dan menghasilkan efek substitusi serta efek pendapatan.\n\nDi sisi produsen, laba maksimum tercapai saat MR = MC dan MC memotong MR dari bawah; dalam persaingan sempurna P = MR sehingga syaratnya P = MC. Hukum hasil marjinal yang menurun menjelaskan mengapa MC akhirnya naik. Kesalahan umum: menyamakan utilitas total maksimum dengan utilitas marjinal nol, memakai MUx = MUy tanpa membagi harga, atau menganggap MR = MC selalu menjamin laba positif padahal bisa jadi itu titik laba minimum yang sebaiknya ditutup.",
      contohSoal: {
        soal: "Seorang konsumen memiliki fungsi utilitas marjinal MUx = 24 − X dan MUy = 36 − 2Y, dengan harga Px = Rp2.000, Py = Rp4.000, dan pendapatan I = Rp48.000. Tentukan kombinasi konsumsi X dan Y yang memaksimumkan utilitas.",
        jawaban: "X = 12 unit dan Y = 6 unit.",
        pembahasan:
          "Syarat optimum: MUx/Px = MUy/Py, yaitu (24 − X)/2 = (36 − 2Y)/4. Dari kendala anggaran 2X + 4Y = 48 diperoleh X = 24 − 2Y, sehingga (24 − (24 − 2Y))/2 = Y = 9 − 0,5Y. Maka 1,5Y = 9 → Y = 6 dan X = 24 − 12 = 12. Cek: MUx = 12 dan MUy = 24, sehingga 12/2 = 24/4 = 6, dan anggaran 2(12) + 4(6) = 48 terpakai habis. Jebakan: menyamakan MUx dengan MUy tanpa membagi harga, atau memakai anggaran tanpa memasukkan harga.",
      },
    },
    "Struktur pasar dan kegagalan pasar": {
      detail:
        "Empat struktur pasar dibedakan oleh jumlah penjual, sifat produk, hambatan masuk, dan kekuatan menentukan harga. Persaingan sempurna memiliki banyak penjual, produk homogen, dan informasi sempurna sehingga harga ditentukan pasar dan P = MR = MC. Persaingan monopolistik memiliki banyak penjual dengan produk terdiferensiasi sehingga kurva permintaan sedikit menurun. Oligopoli dikuasai sedikit penjual yang saling bergantung, sehingga analisisnya memakai teori permainan, kartel, serta model Cournot atau Stackelberg. Monopoli hanya satu penjual dengan hambatan masuk tinggi; karena kurva permintaan menurun, MR < P dan output lebih rendah daripada persaingan sehingga muncul deadweight loss.\n\nKegagalan pasar terjadi bila mekanisme harga tidak mencapai efisiensi: eksternalitas negatif seperti polusi menyebabkan output berlebih dan perlu pajak Pigou, eksternalitas positif menyebabkan output kurang dan perlu subsidi, barang publik bersifat non-rival dan non-excludable sehingga terjadi free rider, informasi asimetris menimbulkan seleksi merugikan dan moral hazard, serta kekuatan monopoli menurunkan kesejahteraan. Jebakan: memakai P = MC pada monopoli, lupa bahwa MR memiliki kemiringan dua kali kurva permintaan linear, atau menyamakan laba ekonomi dengan laba akuntansi.",
      contohSoal: {
        soal: "Sebuah monopoli menghadapi permintaan P = 100 − 2Q dengan biaya total TC = 20Q + 100 (P dalam ribu rupiah, Q dalam unit). Hitung kuantitas dan harga yang memaksimumkan laba, besar labanya, serta deadweight loss dibandingkan hasil persaingan sempurna dengan P = MC.",
        jawaban:
          "Q = 20 unit, P = Rp60 ribu, laba = Rp700 ribu, dan deadweight loss = Rp400 ribu.",
        pembahasan:
          "TR = 100Q − 2Q² sehingga MR = 100 − 4Q. Laba maksimum saat MR = MC: 100 − 4Q = 20 → Q = 20 dan P = 100 − 40 = 60. Laba = TR − TC = 60(20) − (20(20) + 100) = 1.200 − 500 = 700. Hasil efisien terjadi saat P = MC: 100 − 2Q = 20 → Q = 40 dan P = 20. DWL = ½ × (60 − 20) × (40 − 20) = 400. Jebakan: menyamakan P dengan MC pada monopoli, atau lupa bahwa MR bukan P sehingga output monopoli lebih kecil.",
      },
    },
    "Teori produksi dan biaya": {
      detail:
        "Dalam jangka pendek, produksi memakai input tetap dan variabel. Produk total (TP) mula-mula naik cepat, lalu melambat, mencapai maksimum, dan menurun; produk marjinal (MP) memotong produk rata-rata (AP) tepat di titik AP maksimum. Hukum hasil marjinal yang menurun menyatakan tambahan output dari satu unit input variabel akhirnya menurun. Dalam jangka panjang semua input variabel; skala hasil bisa meningkat, konstan, atau menurun, dan isokuan menggambarkan kombinasi input yang menghasilkan output sama dengan MRTS = MPL/MPK.\n\nStruktur biaya: TC = FC + VC, AC = TC/Q, AVC = VC/Q, AFC = FC/Q, dan MC = ΔTC/ΔQ. Kurva MC memotong AC dan AVC di titik minimumnya karena saat MC < AC, AC turun, dan saat MC > AC, AC naik. Perusahaan bersaing sempurna memaksimumkan laba pada P = MC dan tetap berproduksi selama P ≥ AVC; bila P < AVC, lebih baik tutup usaha karena masih harus menanggung FC. Kesalahan umum: menganggap biaya tetap memengaruhi keputusan produksi jangka pendek, mencampur laba akuntansi dengan laba ekonomi yang mengurangi biaya implisit, atau lupa bahwa MC tidak bergantung pada FC.",
      contohSoal: {
        soal: "Biaya total sebuah perusahaan TC = 0,5Q² + 10Q + 200 (dalam ribu rupiah). Tentukan output yang meminimumkan biaya rata-rata beserta nilai AC dan MC pada titik itu. Jika harga pasar Rp40 ribu, tentukan output yang memaksimumkan laba dan besar labanya.",
        jawaban:
          "AC minimum pada Q = 20 dengan AC = MC = Rp30 ribu. Pada harga Rp40 ribu, output optimal Q = 30 dan laba = Rp250 ribu.",
        pembahasan:
          "MC = dTC/dQ = Q + 10 dan AC = 0,5Q + 10 + 200/Q. AC minimum saat MC = AC: Q + 10 = 0,5Q + 10 + 200/Q → 0,5Q = 200/Q → Q² = 400 → Q = 20, sehingga AC = 10 + 10 + 10 = 30 dan MC = 30. Laba maksimum pada P = MC: 40 = Q + 10 → Q = 30, TR = 1.200, TC = 450 + 300 + 200 = 950, laba = 250. Jebakan: memakai AC minimum sebagai output laba maksimum, atau lupa memasukkan biaya tetap saat menghitung laba.",
      },
    },
    "Kesejahteraan pasar dan intervensi pemerintah": {
      detail:
        "Surplus konsumen (CS) adalah selisih antara kesediaan membayar dan harga yang dibayar, digambarkan sebagai area di atas harga keseimbangan dan di bawah kurva permintaan; surplus produsen (PS) adalah selisih harga diterima dengan biaya marjinal, area di bawah harga dan di atas kurva penawaran. Jumlah keduanya adalah surplus total yang maksimum pada keseimbangan kompetitif. Pada kurva linear, CS = ½ × (P_maks − P*) × Q* dan PS = ½ × (P* − P_min) × Q*.\n\nPajak per unit menciptakan baji antara harga konsumen dan harga produsen; beban terbagi menurut elastisitas relatif, pihak yang lebih inelastis menanggung lebih banyak. Pajak selalu menimbulkan deadweight loss berbentuk segitiga karena sebagian transaksi yang saling menguntungkan hilang. Subsidi menurunkan harga dan menaikkan kuantitas tetapi membebani anggaran. Harga eceran tertinggi di bawah keseimbangan menimbulkan kekurangan dan pasar gelap, sedangkan harga dasar di atas keseimbangan menimbulkan surplus yang biasanya dibeli pemerintah. Kuota impor mirip tarif, tetapi pendapatannya menjadi rente bagi pemegang lisensi. Jebakan: menghitung DWL sebesar seluruh pajak, atau lupa bahwa tarif menimbulkan dua segitiga DWL yaitu distorsi produksi dan konsumsi.",
      contohSoal: {
        soal: "Permintaan Qd = 100 − P dan penawaran Qs = 2P − 20. Pemerintah mengenakan pajak per unit sebesar Rp15 yang dibebankan pada penjual. Hitung harga dan kuantitas keseimbangan sebelum pajak, harga yang dibayar konsumen dan diterima penjual sesudah pajak, penerimaan pajak, serta deadweight loss.",
        jawaban:
          "Sebelum pajak P = 40 dan Q = 60. Sesudah pajak konsumen membayar 50, penjual menerima 35, Q = 50, penerimaan pajak = 750, dan DWL = 75.",
        pembahasan:
          "Keseimbangan awal: 100 − P = 2P − 20 → 120 = 3P → P = 40 dan Q = 60. Pajak pada penjual menggeser penawaran menjadi Qs = 2(P − 15) − 20 = 2P − 50, sehingga 100 − P = 2P − 50 → P = 50 dan Q = 50; penjual menerima 50 − 15 = 35. Penerimaan pajak = 15 × 50 = 750, sedangkan DWL = ½ × 15 × (60 − 50) = 75. Jebakan: menganggap penjual menanggung seluruh pajak, atau menghitung DWL dari seluruh kuantitas sesudah pajak.",
      },
    },
  },
  makroekonomi: {
    "Pendapatan nasional dan PDB": {
      detail:
        "Produk Domestik Bruto (PDB) adalah nilai pasar seluruh barang dan jasa akhir yang diproduksi dalam batas wilayah suatu negara selama satu periode. PDB dapat dihitung dengan pendekatan pengeluaran Y = C + I + G + (X − M), pendekatan pendapatan melalui penjumlahan upah, sewa, bunga, dan laba, atau pendekatan produksi melalui penjumlahan nilai tambah untuk menghindari penghitungan ganda. Produk Nasional Bruto (PNB) = PDB + pendapatan faktor neto dari luar negeri. PDB nominal memakai harga berlaku, PDB riil memakai harga tahun dasar, dan deflator PDB = PDB nominal/PDB riil × 100.\n\nYang tidak masuk PDB: transaksi keuangan, penjualan barang bekas, pembayaran transfer, produksi rumah tangga tanpa pasar, dan aktivitas informal yang tidak tercatat. PDB per kapita = PDB/penduduk dan hanya indikator kasar kesejahteraan karena mengabaikan distribusi, kerusakan lingkungan, dan kerja tidak dibayar. Kesalahan umum: mencampur PDB dengan PNB, menambahkan nilai output antara sehingga terjadi double counting, atau membandingkan PDB nominal antarnegara tanpa menyesuaikan kurs dan paritas daya beli.",
      contohSoal: {
        soal: "Data suatu negara (dalam triliun rupiah): konsumsi rumah tangga 600, investasi 250, belanja pemerintah 180, ekspor 220, impor 190, dan pendapatan faktor neto dari luar negeri −40. Deflator PDB adalah 125. Hitung PDB, PNB, dan PDB riil.",
        jawaban: "PDB = 1.060 triliun, PNB = 1.020 triliun, dan PDB riil = 848 triliun rupiah.",
        pembahasan:
          "PDB = C + I + G + (X − M) = 600 + 250 + 180 + (220 − 190) = 1.060. PNB = PDB + NFIA = 1.060 + (−40) = 1.020. PDB riil = PDB nominal/deflator × 100 = 1.060/125 × 100 = 848. Jebakan: menambahkan impor, lupa bahwa NFIA dapat negatif, atau membagi deflator terbalik sehingga hasilnya tidak masuk akal.",
      },
    },
    "Inflasi dan pengangguran": {
      detail:
        "Inflasi adalah kenaikan tingkat harga umum secara terus-menerus, diukur dengan indeks harga konsumen (IHK), indeks harga produsen, atau deflator PDB. Laju inflasi = (IHK_t − IHK_t−1)/IHK_t−1 × 100%. Inflasi inti mengeluarkan harga pangan bergejolak dan harga diatur pemerintah untuk menangkap tekanan permintaan. Inflasi tarikan permintaan muncul saat permintaan agregat tumbuh melebihi kapasitas, sedangkan inflasi dorongan biaya muncul dari kenaikan input, depresiasi, atau guncangan pasokan dan cenderung disertai output turun (stagflasi).\n\nPengangguran mencakup friksional (masa transisi), struktural (ketidakcocokan keterampilan), siklikal (akibat resesi), dan musiman. Tingkat pengangguran alamiah adalah jumlah friksional dan struktural. Hukum Okun menghubungkan kesenjangan output dengan pengangguran: setiap 2% output di bawah potensial kira-kira menaikkan pengangguran 1 poin persentase. Kurva Phillips jangka pendek menunjukkan trade-off inflasi dan pengangguran, tetapi jangka panjang kurva vertikal pada tingkat alamiah. Suku bunga riil menurut Fisher: (1 + i) = (1 + r)(1 + π), sehingga r ≈ i − π. Jebakan: mengurangkan persentase secara langsung untuk perubahan besar, atau menganggap penurunan inflasi berarti harga turun (disinflasi bukan deflasi).",
      contohSoal: {
        soal: "IHK naik dari 120 menjadi 126 dalam setahun, upah nominal pekerja naik 8%, dan suku bunga nominal 9%. Pertumbuhan ekonomi aktual 3% sedangkan pertumbuhan potensial 5%; koefisien Okun 2. Hitung inflasi, pertumbuhan upah riil, suku bunga riil (pendekatan Fisher), dan perubahan tingkat pengangguran.",
        jawaban:
          "Inflasi 5%; upah riil naik ≈2,86%; suku bunga riil ≈3,81%; pengangguran naik ≈1 poin persentase.",
        pembahasan:
          "Inflasi = (126 − 120)/120 × 100% = 5%. Upah riil = 1,08/1,05 − 1 = 2,86%, bukan 8% − 5% = 3% karena persentase tidak boleh dikurangkan langsung untuk angka besar. Suku bunga riil eksak = 1,09/1,05 − 1 = 3,81% (aproksimasi 9% − 5% = 4%). Okun: selisih pertumbuhan 2 poin → pengangguran naik 2/2 = 1 poin persentase di atas tingkat alamiah. Jebakan: menganggap kenaikan upah nominal 8% berarti daya beli naik 8%.",
      },
    },
    "Kebijakan fiskal dan moneter": {
      detail:
        "Kebijakan fiskal mengatur penerimaan dan belanja pemerintah untuk memengaruhi permintaan agregat, distribusi, dan stabilitas. Kebijakan ekspansif berupa kenaikan belanja atau pemotongan pajak mendorong output tetapi memperbesar defisit; kebijakan kontraktif mendinginkan ekonomi. Multiplier belanja = 1/(1 − MPC), atau 1/(1 − MPC(1 − t)) bila pajak proporsional, sedangkan multiplier pajak lump-sum = −MPC/(1 − MPC). Pajak dan transfer berfungsi sebagai stabilisator otomatis. Pembiayaan defisit melalui utang dapat menimbulkan crowding out bila menaikkan suku bunga dan menekan investasi swasta.\n\nKebijakan moneter dijalankan bank sentral melalui operasi pasar terbuka, suku bunga acuan, rasio cadangan wajib, dan kebijakan makroprudensial. Pelonggaran moneter menurunkan suku bunga, menaikkan kredit dan investasi, serta cenderung melemahkan kurs; pengetatan melakukan sebaliknya. Transmisinya memerlukan waktu dan bisa terhambat dalam liquidity trap ketika suku bunga mendekati nol. Kebijakan fiskal dan moneter harus dikoordinasikan karena sasaran ganda memerlukan instrumen ganda menurut aturan Tinbergen. Jebakan: memakai multiplier yang sama untuk pajak dan belanja, mengabaikan crowding out, atau menganggap bank sentral dapat menargetkan inflasi dan kurs sekaligus tanpa batas (trilemma).",
      contohSoal: {
        soal: "Dalam perekonomian tertutup, MPC = 0,75. Pemerintah mempertimbangkan dua opsi: menaikkan belanja Rp80 triliun atau memotong pajak lump-sum Rp80 triliun. Hitung dampak masing-masing terhadap pendapatan keseimbangan dan tentukan opsi yang lebih efektif.",
        jawaban:
          "Belanja menaikkan pendapatan Rp320 triliun, pemotongan pajak menaikkan Rp240 triliun; belanja lebih efektif dengan selisih Rp80 triliun.",
        pembahasan:
          "Multiplier belanja = 1/(1 − 0,75) = 4 sehingga ΔY = 4 × 80 = 320. Multiplier pajak = −0,75/0,25 = −3 sehingga pemotongan pajak 80 menaikkan Y sebesar 3 × 80 = 240. Selisih 80 muncul karena sebagian pajak yang dipotong ditabung dan tidak langsung dibelanjakan. Jebakan: memakai multiplier 4 untuk pajak, atau lupa tanda negatif pada multiplier pajak sehingga arah dampaknya salah.",
      },
    },
    "Model AD-AS dan multiplier": {
      detail:
        "Model AD-AS menjelaskan keseimbangan agregat melalui kurva permintaan agregat yang menurun dan kurva penawaran agregat. AD menurun karena efek kekayaan, efek suku bunga, dan efek kurs. SRAS menanjak karena upah dan harga kaku dalam jangka pendek, sedangkan LRAS vertikal pada output potensial yang ditentukan teknologi, tenaga kerja, dan modal. Guncangan permintaan menggeser AD dan mengubah harga serta output jangka pendek; guncangan pasokan menggeser SRAS sehingga output turun dan harga naik (stagflasi). Dalam jangka panjang harga dan upah menyesuaikan sehingga output kembali ke potensial.\n\nDalam model sederhana, Y = C + I + G + NX dengan C = a + b(Y − T). Keseimbangan Y = (a + I + G + NX − bT)/(1 − b), sehingga multiplier = 1/(1 − b). Pajak proporsional t mengubah multiplier menjadi 1/(1 − b(1 − t)). Multiplier belanja seimbang bernilai 1 bila kenaikan belanja dibiayai pajak lump-sum yang sama. Output gap = (Y − Y*)/Y* × 100%; gap positif berarti tekanan inflasi, gap negatif berarti pengangguran siklikal. Kesalahan umum: menganggap LRAS ikut bergeser karena perubahan harga, atau lupa bahwa pajak mengurangi konsumsi sebelum multiplier bekerja.",
      contohSoal: {
        soal: "Diketahui C = 200 + 0,8Yd, I = 300, G = 400, T = 250, dan NX = −50 (dalam triliun rupiah). Hitung pendapatan keseimbangan. Jika pemerintah menaikkan G sebesar 100, hitung pendapatan baru dan output gap terhadap potensial 3.500.",
        jawaban:
          "Y = 3.250 triliun; setelah ΔG = 100 menjadi 3.750 triliun; gap output = +250 atau ≈ +7,14% (gap inflasioner).",
        pembahasan:
          "Y = 200 + 0,8(Y − 250) + 300 + 400 − 50 = 650 + 0,8Y, sehingga 0,2Y = 650 dan Y = 3.250. Multiplier = 1/0,2 = 5, jadi ΔG 100 menaikkan Y sebesar 500 menjadi 3.750. Gap = (3.750 − 3.500)/3.500 × 100% ≈ 7,14% dan bernilai positif, artinya ekonomi beroperasi di atas potensial sehingga tekanan inflasi cenderung naik. Jebakan: lupa mengalikan MPC dengan (Y − T) atau memperlakukan T sebagai tarif pajak.",
      },
    },
    "Uang, perbankan, dan kebijakan moneter": {
      detail:
        "Uang berfungsi sebagai alat tukar, satuan hitung, penyimpan nilai, dan pembayaran utang. Uang beredar terdiri atas M0 (uang primer), M1 (uang kartal dan giro), dan M2 (M1 ditambah tabungan serta deposito). Bank umum menciptakan uang melalui pemberian kredit berdasarkan cadangan; dengan rasio cadangan wajib rr, tanpa uang tunai di masyarakat dan tanpa kelebihan cadangan, multiplier uang = 1/rr. Secara lebih lengkap m = (1 + c)/(rr + e + c), dengan c rasio uang kartal terhadap deposito dan e rasio kelebihan cadangan; M = m × B, di mana B adalah uang primer.\n\nBank sentral mengendalikan uang primer dan suku bunga melalui operasi pasar terbuka, fasilitas diskonto, dan cadangan wajib. Teori kuantitas MV = PY menyatakan dalam jangka panjang pertumbuhan uang yang melebihi pertumbuhan output cenderung menjadi inflasi. Transmisi kebijakan moneter berjalan melalui jalur suku bunga, kredit, harga aset, dan kurs. Kesalahan umum: menganggap bank hanya meminjamkan kembali uang deposan tanpa menciptakan uang baru, memakai 1/rr ketika masyarakat memegang uang kartal, atau menganggap cadangan wajib 100% tetap menciptakan uang padahal multiplier menjadi 1.",
      contohSoal: {
        soal: "Masyarakat memegang uang kartal sebesar 20% dari deposito, rasio cadangan wajib 10%, dan bank tidak menyimpan cadangan berlebih. Jika uang primer (base money) Rp120 triliun, hitung multiplier uang dan jumlah uang beredar.",
        jawaban: "Multiplier uang = 4 dan jumlah uang beredar = Rp480 triliun.",
        pembahasan:
          "Gunakan m = (1 + c)/(rr + e + c) = (1 + 0,2)/(0,1 + 0 + 0,2) = 1,2/0,3 = 4. Maka M = m × B = 4 × 120 = 480 triliun. Jika masyarakat tidak memegang uang kartal (c = 0), multiplier menjadi 1/0,1 = 10, tetapi hasil itu terlalu tinggi untuk kasus ini. Jebakan: memakai 1/rr tanpa memperhitungkan kebocoran uang kartal, atau mengalikan uang primer dengan rasio cadangan.",
      },
    },
    "Siklus ekonomi dan kesenjangan output": {
      detail:
        "Siklus ekonomi adalah fluktuasi output, kesempatan kerja, dan harga di sekitar tren jangka panjang, terdiri atas ekspansi, puncak, resesi, dan pemulihan. Indikator utama (leading) seperti kepercayaan konsumen dan pesanan baru mendahului kegiatan, indikator bersamaan (coincident) bergerak bersama output, dan indikator tertinggal (lagging) seperti pengangguran jangka panjang baru menyesuaikan kemudian. Kesenjangan output (output gap) = (Y − Y*)/Y* × 100%; nilai negatif menunjukkan ekonomi beroperasi di bawah potensial dan pengangguran siklikal meningkat.\n\nHukum Okun menyatakan setiap 2% kesenjangan output kira-kira berkaitan dengan 1 poin persentase kenaikan pengangguran. Kebijakan stabilisasi berusaha memperkecil gap, tetapi respons yang terlambat dapat memperparah siklus. Histeresis menggambarkan pengangguran panjang yang mengubah kapasitas potensial karena keterampilan pekerja menurun. Teori siklus mencakup penyebab permintaan, guncangan pasokan, siklus kredit, dan faktor psikologis. Jebakan: menganggap pertumbuhan negatif satu kuartal selalu resesi, atau menyamakan output gap dengan laju pertumbuhan output.",
      contohSoal: {
        soal: "PDB aktual suatu negara 4.800 triliun rupiah sedangkan PDB potensial 5.000 triliun. Tingkat pengangguran alamiah 5% dan koefisien Okun 2. Hitung output gap dan perkiraan tingkat pengangguran aktual, lalu sebutkan fase siklusnya.",
        jawaban:
          "Output gap = −4%; pengangguran aktual ≈7%; ekonomi berada pada fase resesi atau di bawah potensial.",
        pembahasan:
          "Output gap = (4.800 − 5.000)/5.000 × 100% = −4%. Menurut Okun, kesenjangan 4% berkaitan dengan kenaikan pengangguran 4/2 = 2 poin persentase, sehingga pengangguran ≈5% + 2% = 7%. Gap negatif berarti sumber daya menganggur dan tekanan inflasi lemah, sehingga kebijakan ekspansif dapat dipertimbangkan. Jebakan: membalik tanda gap, atau menambahkan 4 poin persentase secara langsung tanpa membagi koefisien Okun.",
      },
    },
  },
  keuangan: {
    "Nilai waktu uang": {
      detail:
        "Nilai waktu uang menyatakan bahwa satu rupiah hari ini lebih bernilai daripada satu rupiah di masa depan karena dapat diinvestasikan dan karena ketidakpastian. Future value FV = PV(1 + i)^n, sedangkan present value PV = FV/(1 + i)^n. Discounting adalah proses kebalikannya. Untuk arus kas majemuk, NPV = Σ CF_t/(1 + i)^t − investasi awal; proyek layak jika NPV > 0 atau IRR > biaya modal. Anuitas biasa memiliki PV = PMT × [1 − (1 + i)^−n]/i dan FV = PMT × [(1 + i)^n − 1]/i; perpetuitas PV = PMT/i.\n\nAsumsi penting: tingkat diskonto mencerminkan risiko dan biaya peluang, arus kas terjadi pada akhir periode, dan tidak ada pajak atau biaya transaksi kecuali disebutkan. Perbandingan proyek harus memakai nilai sekarang, bukan jumlah nominal, karena waktu arus kas berbeda. Jika inflasi diperhitungkan, gunakan suku bunga riil atau arus kas nominal dengan tingkat nominal secara konsisten. Kesalahan umum: menjumlahkan arus kas tanpa diskonto, memakai suku bunga tahunan untuk periode bulanan tanpa menyesuaikan, atau memasukkan biaya hangus (sunk cost) yang seharusnya diabaikan.",
      contohSoal: {
        soal: "Sebuah proyek membutuhkan investasi awal Rp20.000.000 dan menghasilkan arus kas masuk Rp8.000.000 per tahun selama 3 tahun, diterima pada akhir setiap tahun. Jika biaya modal 10%, hitung NPV dan tentukan apakah proyek layak dijalankan.",
        jawaban:
          "NPV ≈ −Rp105.184, sehingga proyek tidak layak meskipun total arus kas nominal Rp24.000.000 lebih besar dari investasi Rp20.000.000.",
        pembahasan:
          "PV arus kas = 8.000.000/1,1 + 8.000.000/1,21 + 8.000.000/1,331 = 7.272.727 + 6.611.570 + 6.010.518 = 19.894.816. NPV = 19.894.816 − 20.000.000 = −105.184, sehingga proyek ditolak karena tidak menutup biaya modal 10%. Jebakan paling umum adalah membandingkan total arus kas nominal dengan investasi tanpa mendiskontokan, yang keliru menyimpulkan proyek untung Rp4 juta.",
      },
    },
    "Sistem dan instrumen keuangan": {
      detail:
        "Sistem keuangan memindahkan dana dari unit surplus (rumah tangga, investor) ke unit defisit (perusahaan, pemerintah) melalui intermediasi, sehingga dana produktif teralokasi dan risiko terbagi. Fungsinya meliputi mobilisasi tabungan, alokasi kredit, sistem pembayaran, manajemen risiko, dan penyediaan informasi harga. Pasar uang menangani instrumen jangka pendek seperti SBI, deposito antarbank, dan commercial paper, sedangkan pasar modal menangani jangka panjang seperti saham, obligasi, dan reksa dana. Pasar primer adalah penawaran pertama (IPO, lelang surat berharga negara), pasar sekunder adalah perdagangan lanjutan yang memberi likuiditas.\n\nHarga instrumen berpendapatan tetap berhubungan terbalik dengan suku bunga: saat yield naik, harga obligasi turun. Pada obligasi, harga = Σ kupon/(1 + y)^t + nilai nominal/(1 + y)^n; jika kupon lebih kecil dari yield, obligasi dijual diskon, dan sebaliknya. Current yield = kupon/harga, sedangkan yield to maturity memperhitungkan seluruh arus kas. Di Indonesia, Bank Indonesia mengatur moneter dan stabilitas sistem pembayaran, OJK mengawasi bank serta pasar modal, dan LPS menjamin simpanan sampai batas tertentu. Jebakan: menganggap harga obligasi naik saat suku bunga naik, atau menyamakan current yield dengan YTM.",
      contohSoal: {
        soal: "Obligasi bernilai nominal Rp1.000.000 membayar kupon 8% per tahun selama 3 tahun dan jatuh tempo pada nilai nominal. Jika yield pasar 10%, hitung harga wajarnya dan current yield-nya. Jelaskan mengapa harga berada di bawah nominal.",
        jawaban:
          "Harga wajar ≈ Rp950.263 (diskon), current yield ≈ 8,42%, sedangkan YTM 10%.",
        pembahasan:
          "Harga = 80.000 × (1/1,1 + 1/1,21 + 1/1,331) + 1.000.000/1,331 = 80.000 × 2,486852 + 751.315 ≈ 198.948 + 751.315 = 950.263. Current yield = 80.000/950.263 ≈ 8,42%, lebih rendah dari YTM karena pembeli juga memperoleh keuntungan kenaikan harga menuju nominal. Harga di bawah nominal terjadi karena kupon 8% lebih kecil daripada imbal hasil yang diminta pasar 10%, sehingga harga harus turun agar YTM menarik. Jebakan: menjumlahkan kupon tanpa diskonto, atau menyimpulkan harga naik karena kuponnya tetap.",
      },
    },
    "Risiko, imbal hasil, dan diversifikasi": {
      detail:
        "Imbal hasil yang diharapkan E(R) = Σ p_i·R_i, sedangkan risiko diukur dengan varians σ² = Σ p_i[R_i − E(R)]² dan standar deviasi σ = √σ². Untuk portofolio dua aset, E(Rp) = wA·E(RA) + wB·E(RB) dan σp² = wA²σA² + wB²σB² + 2·wA·wB·ρ·σA·σB. Korelasi ρ berkisar −1 sampai +1; semakin rendah korelasi, semakin besar manfaat diversifikasi. Dengan ρ = +1, standar deviasi portofolio sama dengan rata-rata tertimbang; dengan ρ < 1, risiko portofolio lebih rendah daripada rata-rata tertimbang.\n\nRisiko sistematis seperti pasar, suku bunga, dan resesi tidak dapat dihilangkan melalui diversifikasi dan diukur dengan beta; risiko tidak sistematis yang spesifik perusahaan dapat dihilangkan. CAPM: E(R) = Rf + β[E(Rm) − Rf]. Sharpe ratio = [E(Rp) − Rf]/σp mengukur imbal hasil per unit risiko. Kesalahan umum: menganggap diversifikasi menghilangkan semua risiko, menganggap korelasi nol sebagai jaminan risiko turun drastis, atau membandingkan imbal hasil tanpa menyesuaikan risiko.",
      contohSoal: {
        soal: "Portofolio terdiri atas 60% aset A dengan E(RA) = 12% dan σA = 20%, serta 40% aset B dengan E(RB) = 6% dan σB = 10%. Korelasi kedua aset 0,2. Hitung imbal hasil yang diharapkan dan standar deviasi portofolio, lalu bandingkan dengan rata-rata tertimbang standar deviasi.",
        jawaban:
          "E(Rp) = 9,6%; σp = √179,2 ≈ 13,39%, lebih rendah daripada rata-rata tertimbang 16% sehingga diversifikasi menurunkan risiko.",
        pembahasan:
          "E(Rp) = 0,6(12%) + 0,4(6%) = 7,2% + 2,4% = 9,6%. Varians = 0,36(400) + 0,16(100) + 2(0,6)(0,4)(0,2)(20)(10) = 144 + 16 + 19,2 = 179,2, sehingga σp = √179,2 ≈ 13,39%. Rata-rata tertimbang σ = 0,6(20%) + 0,4(10%) = 16%, jadi diversifikasi menghemat risiko ≈2,61 poin persentase. Jebakan: menjumlahkan standar deviasi secara linear, atau lupa suku silang kovarians dalam perhitungan varians.",
      },
    },
    "Laporan keuangan dasar": {
      detail:
        "Laporan keuangan utama terdiri atas neraca (posisi pada satu tanggal), laporan laba rugi (kinerja selama periode), laporan arus kas, dan laporan perubahan ekuitas. Persamaan dasar neraca: Aset = Liabilitas + Ekuitas. Laporan laba rugi: laba bersih = pendapatan − HPP − beban operasional − bunga − pajak. Akuntansi akrual mencatat pendapatan saat diperoleh dan beban saat terjadi, bukan saat kas berpindah, sehingga laba tidak sama dengan arus kas.\n\nRasio keuangan: current ratio = aset lancar/liabilitas lancar; quick ratio = (aset lancar − persediaan)/liabilitas lancar; DER = total utang/ekuitas; margin laba bersih = laba bersih/penjualan; ROA = laba bersih/total aset; ROE = laba bersih/ekuitas. Analisis DuPont: ROE = margin × perputaran aset × pengganda ekuitas. Rasio harus dibandingkan dengan industri dan tren, bukan angka absolut. Jebakan: menyimpulkan likuiditas hanya dari current ratio tanpa melihat kualitas persediaan, atau menganggap ROE tinggi selalu baik padahal bisa berasal dari utang yang sangat besar.",
      contohSoal: {
        soal: "Sebuah perusahaan memiliki aset lancar Rp600 juta (termasuk persediaan Rp250 juta), liabilitas lancar Rp300 juta, total utang Rp900 juta, ekuitas Rp600 juta, penjualan Rp1.800 juta, dan laba bersih Rp180 juta. Hitung current ratio, quick ratio, DER, ROA, dan ROE, lalu uraikan ROE dengan DuPont.",
        jawaban:
          "Current ratio 2,0; quick ratio ≈1,17; DER 1,5; ROA 12%; ROE 30% = margin 10% × perputaran aset 1,2 × pengganda ekuitas 2,5.",
        pembahasan:
          "Current ratio = 600/300 = 2,0 dan quick ratio = (600 − 250)/300 = 1,167. DER = 900/600 = 1,5. Total aset = liabilitas + ekuitas = 900 + 600 = 1.500, sehingga ROA = 180/1.500 = 12% dan ROE = 180/600 = 30%. DuPont: margin = 180/1.800 = 10%, perputaran aset = 1.800/1.500 = 1,2, pengganda ekuitas = 1.500/600 = 2,5, dan 10% × 1,2 × 2,5 = 30%. Jebakan: memakai total aset sebagai penyebut DER, atau menganggap persediaan pasti likuid.",
      },
    },
    "Bunga majemuk dan anuitas": {
      detail:
        "Bunga majemuk menghitung bunga atas bunga: FV = PV(1 + i)^n, dengan i suku bunga per periode dan n jumlah periode. Jika bunga dibayarkan m kali per tahun, FV = PV(1 + i/m)^(m·n) dan suku bunga efektif tahunan EAR = (1 + i/m)^m − 1, selalu lebih besar dari suku bunga nominal bila m > 1. Aturan 72 memperkirakan waktu penggandaan ≈ 72/(i dalam persen). Anuitas adalah serangkaian pembayaran sama besar; untuk anuitas biasa FV = PMT × [(1 + i)^n − 1]/i dan PV = PMT × [1 − (1 + i)^−n]/i. Anuitas di muka bernilai (1 + i) kali anuitas biasa karena pembayaran terjadi di awal periode.\n\nAmortisasi pinjaman membagi angsuran menjadi bunga atas saldo dan pokok; porsi bunga menurun seiring waktu. Sinking fund adalah setoran periodik untuk melunasi kewajiban di masa depan. Kesalahan umum: memakai i × n sebagai pengganti bunga majemuk, mencampur periode bulanan dengan suku bunga tahunan, atau lupa bahwa setoran awal periode menghasilkan bunga satu periode lebih banyak.",
      contohSoal: {
        soal: "Seseorang menabung Rp2.000.000 setiap akhir tahun selama 15 tahun dengan bunga 8% per tahun. Hitung nilai tabungan pada akhir tahun ke-15. Jika bunga 8% tersebut bersifat nominal dengan pembayaran bulanan, hitung EAR.",
        jawaban:
          "FV ≈ Rp54.304.228 (sekitar Rp54,3 juta) dan EAR ≈ 8,30%.",
        pembahasan:
          "FV anuitas biasa = 2.000.000 × [(1,08)^15 − 1]/0,08. Nilai (1,08)^15 ≈ 3,172169, sehingga faktor = 2,172169/0,08 = 27,1521 dan FV ≈ 54.304.228. EAR = (1 + 0,08/12)^12 − 1 = 1,006667^12 − 1 ≈ 8,30%. Jebakan: memakai 2.000.000 × 15 × 1,08 = 32,4 juta yang mengabaikan bunga majemuk, atau memakai 8% langsung untuk periode bulanan.",
      },
    },
    "Pasar modal dan lembaga keuangan": {
      detail:
        "Pasar modal mempertemukan perusahaan yang membutuhkan dana dengan investor melalui saham dan obligasi. Penawaran umum perdana (IPO) dilakukan di pasar primer; setelah tercatat, saham diperdagangkan di pasar sekunder melalui perantara pedagang efek. Indeks harga saham merangkum pergerakan harga sekelompok saham dan menjadi tolok ukur kinerja. Nilai intrinsik saham dapat didekati dengan model diskonto dividen P = D1/(r − g) bila g < r, atau dengan kelipatan harga seperti P/E dan PBV. Efisiensi pasar menyatakan harga cepat menyerap informasi; dalam bentuk kuat, tidak ada strategi yang konsisten menghasilkan abnormal return.\n\nLembaga keuangan meliputi bank, perusahaan sekuritas, manajer investasi, dana pensiun, dan asuransi. Reksa dana menghimpun dana masyarakat dan dikelola manajer investasi sesuai profil risiko. OJK mengatur dan mengawasi pasar modal, sedangkan organisasi self-regulatory seperti IDX dan KPEI menjalankan aturan bursa dan kliring. Kesalahan umum: menganggap harga pasar selalu sama dengan nilai intrinsik, memakai P/E tanpa membandingkan pertumbuhan dan risiko, atau menganggap IPO pasti menguntungkan karena fenomena underpricing tidak menjamin kinerja jangka panjang.",
      contohSoal: {
        soal: "Saham diperkirakan membayar dividen Rp240 per lembar tahun depan dan tumbuh 5% per tahun selamanya. Tingkat imbal hasil yang diminta investor 13%, sedangkan harga pasar saat ini Rp3.300 dan EPS Rp300. Hitung nilai intrinsik, P/E, dan simpulkan apakah saham overvalued atau undervalued.",
        jawaban:
          "Nilai intrinsik Rp3.000; P/E = 10; harga pasar Rp3.300 berarti saham overvalued sekitar 10%.",
        pembahasan:
          "Model diskonto dividen: P = D1/(r − g) = 240/(0,13 − 0,05) = 240/0,08 = 3.000. P/E = 3.300/300 = 11 bila memakai harga pasar, atau 10 bila memakai nilai intrinsik (3.000/300). Karena harga pasar 3.300 > nilai intrinsik 3.000, saham dinilai terlalu mahal sekitar (3.300 − 3.000)/3.000 = 10%. Jebakan: memakai D0 bukan D1, atau menyimpulkan saham murah hanya karena P/E rendah tanpa memperhatikan pertumbuhan dan risiko.",
      },
    },
  },
  "ekonomi-internasional": {
    "Keunggulan komparatif dan manfaat perdagangan": {
      detail:
        "Keunggulan absolut berarti suatu negara dapat memproduksi barang dengan biaya atau input lebih sedikit daripada negara lain. Keunggulan komparatif berarti negara tersebut memiliki biaya peluang (opportunity cost) lebih rendah untuk barang itu, sehingga spesialisasi dan perdagangan tetap menguntungkan meskipun salah satu negara unggul absolut pada semua barang. Biaya peluang dihitung dari kemiringan kurva kemungkinan produksi (PPF): jika sumber daya tertentu dapat menghasilkan a tekstil atau b elektronik, biaya peluang 1 tekstil = b/a elektronik.\n\nDengan spesialisasi penuh dan perdagangan, total output dunia meningkat dan kedua negara dapat mengonsumsi di luar PPF masing-masing selama harga relatif dunia berada di antara biaya peluang kedua negara. Rentang harga ini menentukan pembagian keuntungan perdagangan. Model Heckscher-Ohlin menjelaskan pola perdagangan dari kelimpahan faktor, sedangkan keunggulan komparatif dapat berubah secara dinamis karena teknologi dan kebijakan. Kesalahan umum: menyimpulkan negara tanpa keunggulan absolut tidak perlu berdagang, membandingkan produktivitas total alih-alih biaya peluang, atau menetapkan harga perdagangan di luar rentang yang menguntungkan kedua pihak.",
      contohSoal: {
        soal: "Dalam satu hari, Indonesia dapat menghasilkan 100 unit tekstil atau 50 unit elektronik, sedangkan Malaysia dapat menghasilkan 60 unit tekstil atau 60 unit elektronik. Tentukan keunggulan komparatif masing-masing negara, hitung tambahan output bila keduanya berspesialisasi penuh (dibandingkan membagi sumber daya sama rata), dan tentukan rentang harga tukar yang menguntungkan.",
        jawaban:
          "Indonesia unggul komparatif pada tekstil dan Malaysia pada elektronik; total output naik dari 80 tekstil + 55 elektronik menjadi 100 tekstil + 60 elektronik; harga 1 tekstil berada antara 0,5 dan 1 elektronik.",
        pembahasan:
          "Biaya peluang 1 tekstil di Indonesia = 50/100 = 0,5 elektronik, sedangkan di Malaysia = 60/60 = 1 elektronik, sehingga Indonesia unggul komparatif pada tekstil. Sebaliknya biaya peluang 1 elektronik = 2 tekstil di Indonesia dan 1 tekstil di Malaysia, sehingga Malaysia unggul pada elektronik. Sebelum spesialisasi masing-masing membagi sumber daya sama rata: Indonesia 50 tekstil + 25 elektronik dan Malaysia 30 tekstil + 30 elektronik, total 80 tekstil + 55 elektronik. Setelah spesialisasi penuh total menjadi 100 tekstil + 60 elektronik, sehingga ada tambahan 20 tekstil dan 5 elektronik. Jebakan: memakai keunggulan absolut (Indonesia unggul di tekstil, Malaysia di elektronik) tanpa memeriksa biaya peluang, atau memilih harga tukar di luar rentang 0,5 sampai 1.",
      },
    },
    "Neraca pembayaran": {
      detail:
        "Neraca pembayaran mencatat seluruh transaksi ekonomi penduduk dengan bukan penduduk dalam satu periode. Akun berjalan mencakup neraca perdagangan barang, jasa, pendapatan primer berupa upah dan investasi, dan pendapatan sekunder berupa transfer. Akun modal dan finansial mencatat transaksi aset nonfinansial serta investasi langsung, portofolio, dan investasi lainnya. Selisih perhitungan (errors and omissions) menyeimbangkan catatan karena perbedaan sumber data. Identitas neraca pembayaran: akun berjalan + akun modal + akun finansial + perubahan cadangan devisa = 0 dengan konvensi tanda tertentu.\n\nDefisit akun berjalan berarti negara mengimpor lebih banyak barang, jasa, dan pendapatan daripada yang diekspornya; defisit ini harus dibiayai arus modal masuk atau pengurangan cadangan devisa. Defisit tidak selalu buruk bila dipakai untuk investasi produktif, tetapi menjadi risiko bila dipicu konsumsi dan dibiayai utang jangka pendek. Surplus akun berjalan menambah cadangan devisa tetapi dapat menandakan permintaan domestik lemah. Jebakan: menjumlahkan transaksi tanpa memperhatikan tanda debit-kredit, menganggap defisit perdagangan sama dengan defisit akun berjalan, atau lupa bahwa investasi asing masuk dicatat sebagai surplus finansial, bukan pendapatan berjalan.",
      contohSoal: {
        soal: "Neraca pembayaran suatu negara mencatat ekspor barang 250, impor barang 210, neraca jasa −30, pendapatan primer −40, dan pendapatan sekunder +20 (dalam miliar dolar). Arus modal finansial masuk neto 30 dan selisih perhitungan nol. Hitung saldo akun berjalan dan perubahan cadangan devisa.",
        jawaban:
          "Akun berjalan defisit 10 miliar dolar; secara keseluruhan neraca surplus 20 sehingga cadangan devisa bertambah 20 miliar dolar.",
        pembahasan:
          "Akun berjalan = 250 − 210 − 30 − 40 + 20 = −10. Akun finansial neto +30, sehingga total di luar cadangan = −10 + 30 = +20. Agar identitas neraca pembayaran seimbang, cadangan devisa meningkat 20 miliar dolar (dalam identitas ditulis Δcadangan = −20 karena kenaikan cadangan merupakan arus keluar). Jebakan: hanya melihat neraca perdagangan 250 − 210 = +40 lalu menyimpulkan surplus, padahal jasa dan pendapatan primer masih harus dimasukkan.",
      },
    },
    "Nilai tukar": {
      detail:
        "Kurs nominal adalah harga mata uang asing dalam mata uang domestik, misalnya rupiah per dolar AS. Depresiasi rupiah berarti butuh lebih banyak rupiah per dolar, sehingga ekspor relatif lebih murah dan impor lebih mahal; apresiasi sebaliknya. Kurs riil = kurs nominal × (harga luar negeri/harga domestik), sehingga mengukur daya saing relatif. Perubahan kurs riil ≈ perubahan kurs nominal + inflasi luar negeri − inflasi domestik. Kurs ditentukan permintaan dan penawaran valuta asing yang dipengaruhi ekspor-impor, arus modal, suku bunga, ekspektasi, dan intervensi bank sentral.\n\nParitas suku bunga menyatakan selisih suku bunga kira-kira mencerminkan ekspektasi perubahan kurs; jika suku bunga domestik naik, arus modal masuk dan rupiah cenderung menguat. Kurva J menjelaskan bahwa neraca perdagangan awalnya memburuk setelah depresiasi karena kontrak lama, lalu membaik ketika volume menyesuaikan. Pass-through kurs ke harga impor memengaruhi inflasi. Kesalahan umum: menyamakan depresiasi dengan inflasi, menganggap kurs menguat selalu baik, atau lupa menyesuaikan kurs nominal dengan inflasi saat menilai daya saing.",
      contohSoal: {
        soal: "Kurs USD/IDR bergerak dari Rp15.000 menjadi Rp15.600. Dalam periode yang sama inflasi Indonesia 6% dan inflasi Amerika Serikat 2%. Hitung persentase depresiasi rupiah secara nominal dan perubahan kurs riil, lalu simpulkan dampaknya terhadap daya saing.",
        jawaban:
          "Rupiah terdepresiasi 4% secara nominal, tetapi kurs riil tidak berubah (0%), sehingga daya saing relatif tetap.",
        pembahasan:
          "Depresiasi nominal = (15.600 − 15.000)/15.000 × 100% = 4%. Perubahan kurs riil ≈ 4% + 2% − 6% = 0%, karena kenaikan harga domestik yang lebih tinggi menghapus keunggulan depresiasi nominal. Dengan kurs riil konstan, insentif ekspor dan impor tidak berubah secara relatif. Jebakan: menyimpulkan ekspor otomatis lebih kompetitif hanya dari depresiasi nominal, atau membalik tanda inflasi domestik dan luar negeri.",
      },
    },
    "Proteksi dan integrasi ekonomi": {
      detail:
        "Proteksi perdagangan mencakup tarif, kuota, subsidi ekspor, larangan impor, standar teknis, dan hambatan administratif. Tarif menaikkan harga domestik, menguntungkan produsen dalam negeri, merugikan konsumen, dan menghasilkan penerimaan pemerintah; kesejahteraan neto turun karena dua segitiga deadweight loss, yaitu distorsi produksi dan distorsi konsumsi. Kuota membatasi kuantitas impor dan menciptakan rente bagi pemegang izin, sedangkan subsidi ekspor menaikkan harga domestik dan membebani anggaran.\n\nIntegrasi ekonomi berjenjang: kawasan perdagangan bebas (FTA) menghapus tarif antaranggota, uni pabean menyamakan tarif eksternal, pasar bersama menambah mobilitas faktor, dan uni ekonomi atau moneter menambahkan koordinasi kebijakan. Integrasi dapat menciptakan perdagangan (trade creation) bila impor beralih dari produsen mahal dalam negeri ke produsen anggota yang lebih efisien, tetapi dapat menimbulkan pengalihan perdagangan (trade diversion) bila impor beralih dari produsen dunia yang lebih murah ke anggota yang kurang efisien hanya karena tarif. Jebakan: menganggap semua perdagangan bebas pasti menyejahterakan, atau mengabaikan biaya penyesuaian dan aturan asal barang.",
      contohSoal: {
        soal: "Harga dunia suatu barang 100 dolar per unit. Pemerintah mengenakan tarif 25%, sehingga harga domestik menjadi 125. Pada harga 125, permintaan domestik 200 unit dan penawaran domestik 80 unit; pada harga dunia 100, permintaan 250 unit dan penawaran 50 unit. Hitung perubahan impor, kerugian konsumen, keuntungan produsen, penerimaan tarif, dan deadweight loss.",
        jawaban:
          "Impor turun dari 200 menjadi 120 unit; konsumen rugi 5.625, produsen untung 1.625, penerimaan tarif 3.000, dan DWL 1.000 (satuan harga × kuantitas).",
        pembahasan:
          "Impor sebelum tarif = 250 − 50 = 200 dan sesudah tarif = 200 − 80 = 120. Kerugian konsumen = 25 × (250 + 200)/2 = 5.625; keuntungan produsen = 25 × (50 + 80)/2 = 1.625; penerimaan tarif = 25 × 120 = 3.000. DWL = ½ × 25 × (80 − 50) + ½ × 25 × (250 − 200) = 375 + 625 = 1.000, yang juga sama dengan 5.625 − 1.625 − 3.000. Jebakan: menghitung kerugian konsumen dari kuantitas impor, atau lupa salah satu segitiga DWL.",
      },
    },
    "Kurs dan paritas daya beli": {
      detail:
        "Paritas daya beli (PPP) berakar pada hukum satu harga: barang identik seharusnya berharga sama setelah dikonversi ke mata uang yang sama. PPP absolut menyatakan kurs = harga domestik/harga luar negeri; PPP relatif menyatakan perubahan kurs ≈ selisih inflasi kedua negara. Indeks Big Mac adalah aplikasi sederhana PPP dengan keranjang satu burger. Penyimpangan PPP terjadi karena barang nontradable, tarif, biaya transportasi, perbedaan kualitas, dan produktivitas; efek Balassa-Samuelson menyatakan negara dengan produktivitas tinggi cenderung memiliki harga jasa lebih mahal dan kurs riil lebih kuat.\n\nParitas suku bunga covered menghubungkan selisih suku bunga dengan premi forward, sedangkan versi uncovered menghubungkannya dengan ekspektasi perubahan kurs. Carry trade memanfaatkan selisih suku bunga tetapi rentan terhadap pembalikan kurs. Kesalahan umum: menganggap PPP berlaku persis dalam jangka pendek, memakai satu barang untuk menyimpulkan seluruh perekonomian, atau mencampur kurs nominal dan riil saat menghitung daya saing. Pada soal OSN, biasanya diminta menghitung kurs PPP implisit lalu menilai undervaluation relatif terhadap kurs pasar.",
      contohSoal: {
        soal: "Harga Big Mac di Indonesia Rp36.000 dan di Amerika Serikat 5 dolar. Kurs pasar saat ini Rp15.000 per dolar, sedangkan inflasi Indonesia 8% dan Amerika Serikat 2%. Hitung kurs PPP implisit, derajat undervaluasi rupiah terhadap PPP, dan kurs yang diharapkan menurut PPP relatif satu tahun kemudian.",
        jawaban:
          "Kurs PPP ≈ Rp7.200 per dolar; kurs pasar Rp15.000 berarti rupiah terdepresiasi ≈52% terhadap PPP; PPP relatif memprediksi kurs ≈ Rp15.900 per dolar.",
        pembahasan:
          "PPP absolut = 36.000/5 = 7.200. Selisih relatif = (7.200 − 15.000)/15.000 = −0,52, sehingga rupiah dinilai 52% lebih lemah daripada level PPP (bukan berarti 52% dari nilai seharusnya). PPP relatif: depresiasi yang diharapkan ≈ 8% − 2% = 6%, sehingga kurs ≈ 15.000 × 1,06 = 15.900. Jebakan: membalik pembagian harga sehingga PPP menjadi 75.000, atau memakai selisih inflasi dengan tanda terbalik.",
      },
    },
    "Kebijakan perdagangan dan integrasi ekonomi": {
      detail:
        "Kebijakan perdagangan mencakup instrumen tarif dan nontarif serta strategi integrasi. Pilihan kebijakan dipengaruhi kepentingan produsen domestik, konsumen, penerimaan pemerintah, dan tujuan strategis. WTO menyediakan kerangka aturan, prinsip non-diskriminasi (most favoured nation dan national treatment), serta mekanisme penyelesaian sengketa. Perjanjian regional seperti AFTA dan RCEP menurunkan hambatan antaranggota dengan aturan asal barang (rules of origin) untuk mencegah pengalihan perdagangan tidak sah. Kebijakan industri dan safeguards dapat dipakai untuk melindungi industri strategis atau menghadapi lonjakan impor.\n\nEvaluasi kebijakan membandingkan manfaat berupa efisiensi, akses pasar, dan transfer teknologi dengan biaya berupa hilangnya kesejahteraan konsumen, rente, biaya administrasi, dan ketegangan dagang. Integrasi cenderung menyejahterakan bila trade creation lebih besar daripada trade diversion dan bila biaya penyesuaian tenaga kerja dapat dikelola. Kesalahan umum: menyamakan FTA dengan uni pabean, mengabaikan aturan asal barang, atau menilai kebijakan hanya dari surplus perdagangan tanpa melihat kesejahteraan neto.",
      contohSoal: {
        soal: "Negara A mengenakan tarif 20% atas impor dari seluruh dunia. Harga barang dari produsen dunia 100 dolar, sedangkan produsen di negara B (anggota uni pabean baru) memproduksi dengan biaya 110 dolar. Setelah uni pabean dibentuk, tarif antaranggota dihapus tetapi tarif eksternal tetap 20%. Jelaskan apakah kasus ini trade creation atau trade diversion dan hitung dampaknya per unit.",
        jawaban:
          "Ini trade diversion: impor beralih dari produsen dunia seharga 100 dolar ke anggota B seharga 110 dolar, sehingga terjadi kerugian 10 dolar per unit ditambah distorsi konsumsi.",
        pembahasan:
          "Sebelum integrasi, harga domestik di A adalah 100 × 1,2 = 120 dolar dan impor berasal dari produsen dunia paling murah. Setelah integrasi, barang dari B masuk bebas tarif dengan harga 110 dolar, sehingga konsumen membayar lebih murah (120 → 110) tetapi negara justru beralih dari pemasok paling efisien (100 dolar) ke pemasok kurang efisien (110 dolar). Kerugian fiskal dan alokatif neto setidaknya 10 dolar per unit, meskipun konsumen menikmati penurunan harga 10 dolar. Bila biaya produsen B hanya 90 dolar, terjadi trade creation karena impor beralih ke anggota yang lebih efisien. Jebakan: menyimpulkan integrasi selalu menguntungkan hanya karena harga konsumen turun.",
      },
    },
  },
  "ekonomi-pembangunan": {
    "Pertumbuhan dan pembangunan ekonomi": {
      detail:
        "Pertumbuhan ekonomi adalah kenaikan output riil agregat, diukur dengan laju PDB riil = (PDB_t − PDB_t−1)/PDB_t−1 × 100%, atau PDB per kapita bila memperhitungkan penduduk. Pembangunan ekonomi lebih luas: mencakup peningkatan pendapatan, pengurangan kemiskinan dan ketimpangan, perbaikan kesehatan dan pendidikan, transformasi struktur ekonomi, serta keberlanjutan lingkungan. Pertumbuhan merupakan syarat perlu tetapi bukan syarat cukup untuk pembangunan; pertumbuhan yang tidak inklusif dapat disertai ketimpangan dan kerusakan lingkungan.\n\nIndikator pembangunan meliputi PDB per kapita, IPM, angka kemiskinan, rasio Gini, angka harapan hidup, dan tingkat melek huruf. Transformasi struktural menggambarkan perpindahan tenaga kerja dari pertanian berproduktivitas rendah ke industri dan jasa. Kurva Kuznets menghipotesiskan ketimpangan naik pada tahap awal pembangunan lalu turun, meskipun bukti empiris tidak seragam. Kualitas pertumbuhan juga dilihat dari keberlanjutan fiskal, penciptaan lapangan kerja, dan dampak lingkungan. Jebakan: menyimpulkan pembangunan berhasil hanya dari pertumbuhan PDB tinggi, atau membandingkan PDB per kapita antarnegara tanpa PPP.",
      contohSoal: {
        soal: "PDB riil suatu negara naik dari 1.500 triliun menjadi 1.590 triliun rupiah dalam setahun, sedangkan jumlah penduduk tumbuh 1,5%. Hitung laju pertumbuhan ekonomi dan laju pertumbuhan PDB per kapita, lalu jelaskan mengapa hasilnya bukan sekadar selisih kedua angka.",
        jawaban:
          "Pertumbuhan ekonomi 6% dan pertumbuhan PDB per kapita ≈4,43%, bukan 4,5% hasil pengurangan sederhana.",
        pembahasan:
          "Pertumbuhan = (1.590 − 1.500)/1.500 × 100% = 6%. PDB per kapita tumbuh = (1,06/1,015) − 1 = 0,04433 ≈ 4,43%, karena pendapatan per kapita merupakan rasio sehingga harus dibagi, bukan dikurangi. Aproksimasi 6% − 1,5% = 4,5% hanya mendekati nilai eksak. Jebakan: memakai selisih pertumbuhan untuk angka yang cukup besar, atau menyimpulkan pembangunan membaik hanya dari pertumbuhan output tanpa melihat distribusi dan indikator sosial.",
      },
    },
    "Kemiskinan dan ketimpangan": {
      detail:
        "Kemiskinan absolut diukur terhadap garis kemiskinan yang mencerminkan kebutuhan minimum kalori dan nonmakanan; kemiskinan relatif membandingkan posisi seseorang terhadap distribusi pendapatan masyarakat. Indeks headcount (P0) = jumlah penduduk miskin/total penduduk. Poverty gap index (P1) mengukur kedalaman kemiskinan: rata-rata selisih pendapatan orang miskin terhadap garis kemiskinan dibagi garis kemiskinan, dengan orang tidak miskin dihitung nol. Indeks P2 dari Foster-Greer-Thorbecke memberi bobot lebih besar pada yang paling miskin.\n\nKetimpangan diukur dengan kurva Lorenz dan koefisien Gini, dengan 0 berarti sempurna merata dan 1 berarti sempurna timpang. Gini = Σ|xi − xj|/(2n² × rata-rata). Rasio Palma = pendapatan 10% teratas dibagi 40% terbawah. Pertumbuhan mengurangi kemiskinan tergantung elastisitas pertumbuhan terhadap kemiskinan dan perubahan distribusi. Redistribusi dapat berupa pajak progresif, transfer tunai, dan belanja publik yang berpihak pada orang miskin. Kesalahan umum: menganggap Gini rendah berarti tidak ada kemiskinan, atau memakai headcount saja tanpa melihat kedalaman kemiskinan.",
      contohSoal: {
        soal: "Pendapatan lima penduduk (juta rupiah) adalah 2, 3, 4, 5, dan 6. Garis kemiskinan 3,5. Hitung koefisien Gini, indeks headcount, dan poverty gap index.",
        jawaban:
          "Gini = 0,10; headcount = 40%; poverty gap index ≈ 11,43%.",
        pembahasan:
          "Rata-rata pendapatan = 20/5 = 4. Jumlah selisih absolut semua pasangan = 20, sehingga Gini = 20/(2 × 25 × 4) = 0,10. Penduduk dengan pendapatan di bawah 3,5 adalah 2 dan 3, jadi headcount = 2/5 = 40%. Poverty gap = (1/5)[(3,5 − 2)/3,5 + (3,5 − 3)/3,5] = (1/5)(0,4286 + 0,1429) = 0,1143 ≈ 11,43%. Jebakan: membagi jumlah selisih dengan n² saja, atau menghitung poverty gap hanya dari orang miskin tanpa membagi total penduduk.",
      },
    },
    "Modal manusia dan institusi": {
      detail:
        "Modal manusia adalah akumulasi pengetahuan, keterampilan, dan kesehatan yang meningkatkan produktivitas. Investasi melalui pendidikan, pelatihan, gizi, dan layanan kesehatan memberikan imbal hasil berupa upah lebih tinggi dan pertumbuhan ekonomi. Persamaan Mincer memperkirakan pendapatan sebanding dengan e^(r·S), sehingga tambahan satu tahun sekolah menaikkan pendapatan sekitar r persen. Kualitas pendidikan lebih penting daripada sekadar lama sekolah; skor PISA dan hasil belajar menggambarkan kualitas. Kesehatan memengaruhi partisipasi kerja dan produktivitas; angka harapan hidup dan prevalensi stunting menjadi indikator penting.\n\nInstitusi adalah aturan formal dan informal yang membentuk insentif: hak milik yang aman, penegakan kontrak, kualitas birokrasi, pengendalian korupsi, dan akuntabilitas politik. Institusi inklusif mendorong investasi dan inovasi, sedangkan institusi ekstraktif menghambat. Modal sosial berupa kepercayaan dan jaringan juga memengaruhi transaksi. Brain drain dapat mengurangi stok modal manusia domestik, tetapi remitansi dan transfer pengetahuan dapat memberi manfaat. Jebakan: menganggap lama sekolah otomatis meningkatkan produktivitas, atau mengabaikan kualitas institusi saat menjelaskan perbedaan pendapatan antarnegara.",
      contohSoal: {
        soal: "Program beasiswa membutuhkan biaya Rp60 juta per siswa. Lulusan diperkirakan memperoleh tambahan penghasilan Rp10 juta per tahun selama 30 tahun kerja. Dengan tingkat diskonto 8%, hitung PV tambahan penghasilan, NPV, dan simpulkan kelayakannya.",
        jawaban:
          "PV manfaat ≈ Rp112,58 juta, NPV ≈ Rp52,58 juta, sehingga investasi pendidikan layak.",
        pembahasan:
          "PV anuitas 30 tahun = 10 juta × [1 − (1,08)^−30]/0,08. Nilai (1,08)^30 ≈ 10,0627, sehingga faktor anuitas ≈ 11,2578 dan PV ≈ 112,58 juta. NPV = 112,58 − 60 = 52,58 juta > 0, jadi program layak secara finansial. Jebakan: menjumlahkan Rp10 juta × 30 = Rp300 juta tanpa diskonto, atau lupa bahwa manfaat baru diterima setelah lulus sehingga seharusnya ada jeda waktu.",
      },
    },
    "Pembangunan berkelanjutan": {
      detail:
        "Pembangunan berkelanjutan menurut Brundtland adalah pembangunan yang memenuhi kebutuhan generasi sekarang tanpa mengorbankan kemampuan generasi mendatang. Tiga pilarnya adalah ekonomi, sosial, dan lingkungan. Konsep ini menuntut penilaian atas eksternalitas, penggunaan sumber daya terbarukan dan tidak terbarukan, serta keadilan antargenerasi. Eksternalitas negatif menyebabkan biaya sosial marjinal lebih besar dari biaya privat, sehingga output pasar berlebih; solusinya pajak Pigou sebesar biaya eksternal marjinal, regulasi, atau perundingan Coase bila hak milik jelas dan biaya transaksi rendah.\n\nSumber daya milik bersama (common pool) rentan terhadap tragedi commons karena non-excludable tetapi rival; solusinya regulasi kuota, hak akses terdefinisi, atau pengelolaan komunitas. Kurva Kuznets lingkungan menghipotesiskan degradasi naik lalu turun seiring pendapatan, tetapi tidak otomatis terjadi. Akuntansi hijau menyesuaikan PDB dengan depresiasi sumber daya alam dan kerusakan lingkungan. SDGs menetapkan 17 tujuan dengan indikator terukur. Tingkat diskonto memengaruhi penilaian manfaat masa depan: diskonto tinggi cenderung merugikan generasi mendatang. Jebakan: menganggap pertumbuhan dan lingkungan selalu bertentangan, atau menghitung pajak Pigou dari total biaya, bukan biaya eksternal marjinal.",
      contohSoal: {
        soal: "Sebuah pabrik memiliki biaya marjinal privat MC = 20 + 0,5Q dan menimbulkan biaya eksternal marjinal konstan 10 per unit. Permintaan pasar P = 80 − Q. Hitung output dan harga keseimbangan pasar, output optimal secara sosial, besar pajak Pigou, dan deadweight loss.",
        jawaban:
          "Keseimbangan pasar Q = 40 dan P = 40; optimum sosial Q ≈ 33,33 dan P ≈ 46,67; pajak Pigou = 10; DWL ≈ 33,33.",
        pembahasan:
          "Keseimbangan pasar: 80 − Q = 20 + 0,5Q → 60 = 1,5Q → Q = 40 dan P = 40. Biaya sosial marjinal = 30 + 0,5Q, sehingga optimum sosial: 80 − Q = 30 + 0,5Q → 50 = 1,5Q → Q ≈ 33,33 dan P ≈ 46,67. Pajak Pigou sebesar biaya eksternal marjinal 10 membuat produsen menginternalisasi eksternalitas. DWL = ½ × 10 × (40 − 33,33) ≈ 33,33. Jebakan: memakai total biaya eksternal sebagai pajak per unit, atau menganggap output pasar sudah efisien karena permintaan sama dengan penawaran.",
      },
    },
    "Teori pertumbuhan dan sumber pertumbuhan": {
      detail:
        "Model Harrod-Domar menyatakan laju pertumbuhan g = s/k, dengan s tingkat tabungan dan k rasio modal-output inkremental (ICOR). Model ini menekankan tabungan dan investasi, tetapi mengabaikan teknologi dan mengasumsikan koefisien tetap. Model Solow menambahkan tenaga kerja dan kemajuan teknologi; pertumbuhan output jangka panjang hanya berasal dari kemajuan teknologi (TFP), sedangkan akumulasi modal mengalami diminishing returns. Model ini memprediksi konvergensi bersyarat: negara dengan modal per pekerja rendah tumbuh lebih cepat bila memiliki tabungan, pendidikan, dan institusi serupa.\n\nAkuntansi pertumbuhan: ΔY/Y = α·ΔK/K + (1 − α)·ΔL/L + ΔA/A, dengan α pangsa modal dan ΔA/A pertumbuhan TFP. Model pertumbuhan endogen menekankan riset dan pengembangan, modal manusia, serta knowledge spillover sehingga skala hasil meningkat dan pertumbuhan dapat berkelanjutan. Model Lewis menjelaskan transformasi melalui surplus tenaga kerja pertanian ke industri. Kesalahan umum: menyimpulkan tabungan tinggi selalu menghasilkan pertumbuhan tinggi tanpa melihat efisiensi investasi (ICOR), atau menganggap konvergensi berlaku otomatis bagi semua negara.",
      contohSoal: {
        soal: "Sebuah negara memiliki tingkat tabungan 30% dan ICOR 5. Hitung laju pertumbuhan menurut Harrod-Domar dan tingkat tabungan yang dibutuhkan untuk mencapai pertumbuhan 8%. Jika pangsa modal 0,4, modal tumbuh 6%, tenaga kerja tumbuh 2%, dan output tumbuh 5%, hitung kontribusi TFP.",
        jawaban:
          "g = 6%; untuk target 8% dibutuhkan tabungan 40%; kontribusi TFP = 1,4 poin persentase.",
        pembahasan:
          "Harrod-Domar: g = s/k = 0,30/5 = 6%. Untuk g = 8% dengan k = 5, s = g × k = 0,08 × 5 = 40%. Akuntansi pertumbuhan: kontribusi modal = 0,4 × 6% = 2,4% dan tenaga kerja = 0,6 × 2% = 1,2%, total 3,6%; TFP = 5% − 3,6% = 1,4%. Jebakan: membalik rumus menjadi k/s, atau membagi sisa pertumbuhan dengan α sehingga kontribusi TFP menjadi terlalu besar.",
      },
    },
    "Indeks pembangunan manusia dan capaian sosial": {
      detail:
        "Indeks Pembangunan Manusia (IPM/HDI) mengukur capaian rata-rata tiga dimensi: kesehatan, pendidikan, dan standar hidup layak. Indeks kesehatan = (angka harapan hidup − 20)/(85 − 20). Indeks pendidikan = rata-rata dari indeks harapan lama sekolah (EYS/18) dan indeks rata-rata lama sekolah (MYS/15). Indeks pendapatan = [ln(GNI per kapita PPP) − ln(100)]/[ln(75.000) − ln(100)]. IPM adalah rata-rata geometrik ketiga indeks: IPM = (I_kesehatan × I_pendidikan × I_pendapatan)^(1/3). Rata-rata geometrik menghukum ketimpangan antardimensi: satu dimensi yang sangat rendah menurunkan IPM secara signifikan.\n\nKategori IPM: rendah di bawah 0,550, sedang 0,550 sampai 0,699, tinggi 0,700 sampai 0,799, dan sangat tinggi 0,800 ke atas. IHDI menyesuaikan IPM dengan ketimpangan, GII mengukur kesenjangan gender, dan MPI mengukur kemiskinan multidimensi. Data berasal dari survei dengan tahun berbeda sehingga perbandingan antarnegara perlu hati-hati. Kesalahan umum: memakai rata-rata aritmetika, lupa batas normalisasi, atau membandingkan IPM tanpa memperhatikan PPP dan revisi data.",
      contohSoal: {
        soal: "Suatu negara memiliki angka harapan hidup 70 tahun, rata-rata lama sekolah 9 tahun, harapan lama sekolah 13 tahun, dan GNI per kapita PPP 5.000 dolar. Hitung indeks kesehatan, indeks pendidikan, indeks pendapatan, dan IPM, lalu tentukan kategorinya.",
        jawaban:
          "Indeks kesehatan ≈ 0,769; pendidikan ≈ 0,661; pendapatan ≈ 0,591; IPM ≈ 0,670 sehingga termasuk kategori sedang.",
        pembahasan:
          "Kesehatan = (70 − 20)/(85 − 20) = 50/65 ≈ 0,769. Pendidikan = [(9/15) + (13/18)]/2 = (0,600 + 0,722)/2 ≈ 0,661. Pendapatan = (ln 5.000 − ln 100)/(ln 75.000 − ln 100) = (8,517 − 4,605)/(11,225 − 4,605) ≈ 0,591. IPM = (0,769 × 0,661 × 0,591)^(1/3) ≈ 0,670, masuk kategori sedang karena berada antara 0,550 dan 0,699. Jebakan: memakai rata-rata aritmetika yang memberi 0,674, atau lupa bahwa indeks pendapatan memakai logaritma.",
      },
    },
  },
  "studi-kasus": {
    "Diagnosis masalah ekonomi": {
      detail:
        "Diagnosis masalah ekonomi adalah proses merumuskan persoalan secara tepat sebelum memilih solusi. Langkahnya: identifikasi gejala seperti inflasi tinggi, kumpulkan data relevan, pisahkan gejala dari akar penyebab, rumuskan hipotesis yang dapat diuji, dan tentukan counterfactual berupa kondisi yang akan terjadi tanpa intervensi. Alat bantu seperti 5 whys, diagram tulang ikan, dan pemetaan pemangku kepentingan membantu memastikan analisis menyeluruh dan tidak tumpang tindih (MECE).\n\nDalam soal OSN, diagnosis yang baik menyebutkan besaran, arah, dan sumber masalah, misalnya membandingkan inflasi headline dengan inflasi inti dan inflasi pangan untuk membedakan tekanan permintaan dari guncangan pasokan. Perhatikan juga konteks: output gap, tingkat pengangguran, suku bunga riil, dan kendala fiskal. Kesalahan umum: langsung menyarankan kebijakan sebelum diagnosis, menyamakan korelasi dengan sebab akibat, atau mengabaikan kelompok rentan dan efek jangka panjang.",
      contohSoal: {
        soal: "Data suatu negara: inflasi headline 6,7% dengan bobot kelompok inti 50%, pangan bergejolak 35%, dan harga diatur pemerintah 15%. Inflasi inti 3,0%, pangan bergejolak 14%, harga diatur 2%. Pertumbuhan ekonomi 5,1%, pengangguran 5,2%, dan suku bunga acuan 5,75%. Lakukan diagnosis atas sumber inflasi dan nilai kesesuaian respons kebijakan moneter.",
        jawaban:
          "Inflasi terutama berasal dari guncangan pangan: kontribusi ≈4,9 dari 6,7 poin, sedangkan inti hanya 1,5 poin. Suku bunga riil ≈ −0,95%, sehingga respons moneter sudah longgar dan kebijakan yang lebih tepat adalah intervensi pasokan pangan yang tertarget.",
        pembahasan:
          "Kontribusi = bobot × inflasi kelompok: inti 0,50 × 3,0 = 1,5; pangan 0,35 × 14 = 4,9; diatur 0,15 × 2 = 0,3; total 6,7 sesuai headline. Karena inflasi inti masih dalam sasaran dan pengangguran tidak jauh dari alamiah, kenaikan headline lebih bersifat cost-push. Suku bunga riil = 5,75% − 6,7% ≈ −0,95%, artinya kebijakan moneter sudah akomodatif sehingga pengetatan agresif berisiko menekan output tanpa menyelesaikan akar masalah pasokan. Jebakan: hanya melihat headline 6,7% lalu menyimpulkan overheating, atau mengabaikan bobot kelompok inflasi.",
      },
    },
    "Analisis data dan grafik": {
      detail:
        "Analisis data menuntut kejelasan satuan, tahun dasar, dan perbedaan nilai nominal dengan riil. Pertumbuhan = (nilai_t − nilai_t−1)/nilai_t−1 × 100%. Untuk membandingkan nilai antarwaktu dengan harga berubah, deflasi nilai nominal dengan indeks harga: nilai riil = nilai nominal/indeks × 100. Laju pertumbuhan tahunan majemuk (CAGR) = (nilai akhir/nilai awal)^(1/n) − 1. Data per kapita membagi nilai dengan jumlah penduduk, dan data indeks harus dibaca terhadap tahun dasar.\n\nGrafik perlu dibaca dengan memperhatikan skala, sumbu, dan apakah memakai skala linear atau logaritmik; skala logaritmik membuat laju pertumbuhan konstan tampak sebagai garis lurus. Korelasi tidak membuktikan kausalitas; variabel ketiga, arah sebab akibat terbalik, dan data musiman dapat menyesatkan. Jebakan umum: menghitung rata-rata sederhana dari laju pertumbuhan, memakai persentase perubahan dari angka yang sangat kecil, atau membandingkan PDB nominal antarnegara tanpa kurs dan PPP.",
      contohSoal: {
        soal: "PDB nominal suatu negara naik dari 800 triliun pada 2020 menjadi 1.200 triliun pada 2025. Indeks harga (2020 = 100) mencapai 125 pada 2025. Hitung pertumbuhan nominal, pertumbuhan riil selama lima tahun, dan CAGR riil per tahun.",
        jawaban:
          "Nominal +50%; riil +20%; CAGR riil ≈3,71% per tahun.",
        pembahasan:
          "Pertumbuhan nominal = (1.200 − 800)/800 × 100% = 50%. PDB riil 2025 = 1.200/125 × 100 = 960, sehingga pertumbuhan riil = (960 − 800)/800 × 100% = 20%. CAGR = (960/800)^(1/5) − 1 = 1,2^0,2 − 1 ≈ 3,71%. Jebakan: menyimpulkan pertumbuhan 50% sebagai pertumbuhan nyata, atau membagi 20% dengan 5 dan menyebutnya 4% per tahun padahal efek majemuk membuatnya 3,71%.",
      },
    },
    "Pemilihan instrumen kebijakan": {
      detail:
        "Pemilihan instrumen kebijakan menghubungkan tujuan dengan alat yang paling efektif, efisien, adil, dan layak secara politik serta administratif. Aturan Tinbergen menyatakan jumlah instrumen minimal sama dengan jumlah sasaran; dua sasaran seperti inflasi dan output memerlukan dua instrumen atau penetapan prioritas. Prinsip penugasan menyarankan kebijakan moneter untuk stabilitas harga dan kebijakan fiskal untuk stabilisasi output atau redistribusi. Pertimbangkan lag pengenalan, lag keputusan, dan lag dampak, serta kendala utang dan kredibilitas.\n\nDalam praktik, pilihan jatuh pada kombinasi kebijakan: penurunan suku bunga bila output gap negatif dan inflasi terkendali, belanja bersubsidi tepat sasaran bila terjadi guncangan pasokan pangan, atau pengetatan bila inflasi inti naik dan ekonomi overheating. Setiap instrumen memiliki biaya: pelonggaran moneter dapat melemahkan kurs dan mendorong impor, sedangkan ekspansi fiskal dapat menimbulkan crowding out. Kesalahan umum: memakai satu instrumen untuk banyak sasaran yang saling bertentangan, atau mengabaikan besaran multiplier dan kapasitas fiskal.",
      contohSoal: {
        soal: "Output gap suatu negara −3% dari PDB potensial 5.000 triliun, sehingga dibutuhkan tambahan output 150 triliun. Multiplier belanja pemerintah diperkirakan 1,5, tetapi crowding out membuat multiplier efektif menjadi 1,2. Hitung tambahan belanja yang diperlukan pada kedua skenario dan jelaskan implikasinya bagi pemilihan instrumen.",
        jawaban:
          "Tanpa crowding out diperlukan tambahan belanja Rp100 triliun; dengan multiplier efektif 1,2 diperlukan Rp125 triliun.",
        pembahasan:
          "Kebutuhan output = 3% × 5.000 = 150 triliun. Dengan multiplier 1,5, ΔG = 150/1,5 = 100 triliun; dengan multiplier efektif 1,2, ΔG = 150/1,2 = 125 triliun. Selisih 25 triliun menunjukkan bahwa crowding out menaikkan biaya fiskal untuk mencapai sasaran yang sama, sehingga perlu dipertimbangkan bauran dengan kebijakan moneter atau belanja yang lebih tepat sasaran. Jebakan: mengalikan gap dengan multiplier, atau mengabaikan kendala defisit dan kapasitas pelaksanaan.",
      },
    },
    "Evaluasi dampak dan trade-off": {
      detail:
        "Evaluasi dampak membandingkan hasil yang diamati dengan counterfactual, yaitu apa yang akan terjadi tanpa kebijakan. Metode yang kuat mencakup eksperimen acak (RCT), difference-in-differences, regresi diskontinuitas, dan pencocokan (matching). Analisis juga harus memisahkan dampak jangka pendek dari jangka panjang, dampak langsung dari tidak langsung, serta mempertimbangkan siapa yang menanggung biaya dan siapa yang menerima manfaat (insidensi).\n\nTrade-off umum adalah efisiensi versus pemerataan, pertumbuhan versus lingkungan, dan fleksibilitas pasar kerja versus perlindungan pekerja. Elastisitas membantu mengukur besaran respons: elastisitas permintaan tenaga kerja terhadap upah minimum, elastisitas harga terhadap pajak, atau elastisitas pendapatan terhadap kemiskinan. Analisis sensitivitas menguji apakah kesimpulan berubah bila asumsi diubah. Kesalahan umum: membandingkan sebelum-sesudah tanpa kelompok pembanding, mengabaikan tren yang sudah berjalan, atau menyimpulkan kebijakan berhasil hanya karena indikator membaik padahal faktor lain juga berubah.",
      contohSoal: {
        soal: "Upah minimum dinaikkan 10% dari Rp4,0 juta menjadi Rp4,4 juta. Jumlah pekerja turun dari 1.000.000 menjadi 970.000. Hitung elastisitas permintaan tenaga kerja terhadap upah, perubahan total upah yang dibayarkan, dan jelaskan trade-off yang muncul.",
        jawaban:
          "Elastisitas ≈ −0,3; total upah naik ≈6,7% meskipun 30.000 pekerja kehilangan pekerjaan.",
        pembahasan:
          "Perubahan pekerjaan = (970.000 − 1.000.000)/1.000.000 = −3%, sehingga elastisitas = −3%/10% = −0,3 (inelastis). Total upah sebelum = 4,0 juta × 1.000.000 = Rp4,0 triliun; sesudah = 4,4 juta × 970.000 = Rp4,268 triliun, naik ≈6,7%. Trade-off-nya adalah kenaikan pendapatan bagi pekerja yang tetap bekerja berhadapan dengan hilangnya lapangan kerja bagi sebagian pekerja, sehingga evaluasi harus melihat siapa yang menanggung biaya. Jebakan: menyimpulkan kebijakan berhasil hanya dari total upah yang naik, atau memakai perubahan absolut tanpa persentase.",
      },
    },
    "Kerangka analisis biaya-manfaat dan marjinal": {
      detail:
        "Analisis biaya-manfaat (CBA) membandingkan nilai sekarang seluruh manfaat dengan seluruh biaya, termasuk biaya peluang dan eksternalitas. NPV = PV manfaat − PV biaya; proyek layak bila NPV > 0. Rasio manfaat-biaya BCR = PV manfaat/PV biaya, layak bila lebih besar dari 1. IRR adalah tingkat diskonto yang membuat NPV = 0; proyek layak bila IRR melebihi biaya modal. Semua arus kas masa depan didiskontokan, dan biaya hangus (sunk cost) tidak boleh dimasukkan karena tidak dapat diubah oleh keputusan sekarang.\n\nAnalisis marjinal membandingkan manfaat marjinal (MB) dengan biaya marjinal (MC): tambah kegiatan selama MB > MC, dan berhenti pada MB = MC. Ini berlaku untuk output, jam belajar, tingkat pajak, atau luas program. Dalam CBA publik, manfaat dan biaya sosial sering berbeda dari privat karena eksternalitas, pajak, dan distribusi. Kesalahan umum: menjumlahkan manfaat nominal tanpa diskonto, memasukkan biaya yang sudah dikeluarkan, atau memilih proyek dengan BCR tertinggi tanpa memeriksa skala dan anggaran.",
      contohSoal: {
        soal: "Sebuah proyek membutuhkan biaya awal Rp50 miliar dan menghasilkan manfaat Rp12 miliar per tahun selama 6 tahun. Proyek juga menimbulkan biaya eksternal Rp2 miliar per tahun. Dengan tingkat diskonto 10%, hitung PV manfaat neto, NPV, dan BCR, lalu simpulkan kelayakannya. Tunjukkan pula kesalahan bila eksternalitas diabaikan.",
        jawaban:
          "PV manfaat neto ≈ Rp43,55 miliar; NPV ≈ −Rp6,45 miliar; BCR ≈ 0,87, sehingga proyek tidak layak. Tanpa eksternalitas NPV menjadi +Rp2,26 miliar sehingga proyek keliru diterima.",
        pembahasan:
          "Faktor anuitas 6 tahun pada 10% = [1 − (1,1)^−6]/0,1 ≈ 4,35526. Manfaat bruto = 12 × 4,35526 ≈ 52,26 miliar dan biaya eksternal = 2 × 4,35526 ≈ 8,71 miliar, sehingga manfaat neto ≈ 43,55 miliar. NPV = 43,55 − 50 = −6,45 miliar dan BCR = 43,55/50 ≈ 0,87 < 1, jadi proyek ditolak. Bila eksternalitas diabaikan, NPV = 52,26 − 50 = +2,26 miliar dan proyek salah diterima. Jebakan: memakai arus kas nominal tanpa diskonto, atau lupa memasukkan biaya eksternal sebagai biaya sosial.",
      },
    },
    "Validitas data dan komunikasi rekomendasi": {
      detail:
        "Validitas data bergantung pada sumber, definisi, cakupan, dan metode pengumpulan. Sampel acak berukuran n memiliki margin of error kira-kira 1/√n; semakin besar sampel, semakin kecil galat, tetapi galat tidak hilang. Perbedaan antar survei juga dipengaruhi definisi seperti garis kemiskinan, waktu pengumpulan, dan revisi data. Data resmi seperti BPS, Bank Indonesia, dan Kementerian Keuangan memiliki metadata tahun dasar dan cakupan yang harus dibaca sebelum dikutip.\n\nKomunikasi rekomendasi yang baik memuat ringkasan eksekutif, temuan kunci dengan angka dan sumber, analisis sebab akibat, pilihan kebijakan beserta trade-off, serta rekomendasi yang SMART yaitu spesifik, terukur, dapat dicapai, relevan, dan berbatas waktu. Sertakan ketidakpastian dan asumsi secara terbuka. Hindari grafik dengan sumbu terpotong, memilih periode yang menguntungkan (cherry-picking), atau menyamakan korelasi dengan kausalitas. Kesalahan umum: menyajikan angka tanpa satuan dan tahun, mengutip satu survei kecil sebagai bukti tunggal, atau memberi rekomendasi tanpa menyebut pelaksana dan cara evaluasinya.",
      contohSoal: {
        soal: "Survei A dengan 1.000 responden melaporkan dukungan 52% dan margin of error ±3,1 poin persentase. Survei B dengan 100 responden melaporkan dukungan 48% dan margin of error ±9,8 poin persentase. Selisih kedua hasil 4 poin persentase. Nilai apakah perbedaan itu signifikan secara statistik dan berikan rekomendasi komunikasinya.",
        jawaban:
          "Tidak signifikan: margin of error gabungan ≈ ±10,3 poin persentase, jauh lebih besar daripada selisih 4 poin. Kesimpulan sebaiknya menyatakan kedua survei belum cukup untuk membedakan dukungan.",
        pembahasan:
          "Untuk selisih dua proporsi, galat gabungan ≈ √(3,1² + 9,8²) = √(9,61 + 96,04) = √105,65 ≈ 10,28 poin persentase. Karena 4 < 10,28, perbedaan 4 poin berada dalam rentang ketidakpastian dan tidak dapat dianggap nyata. Survei B terlalu kecil untuk klaim yang presisi; rekomendasinya adalah menambah ukuran sampel, menyamakan definisi dan waktu survei, serta menyajikan interval kepercayaan. Jebakan: membandingkan dua angka persentase tanpa menghitung galat, atau menganggap selisih apa pun sebagai bukti perbedaan.",
      },
    },
  },
};
