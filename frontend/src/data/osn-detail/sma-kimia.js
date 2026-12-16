// Penjelasan konsep inti dan contoh soal OSN SMA bidang Kimia.
// Setiap entri memuat detail konsep serta satu contoh soal beserta pembahasan.
export const detailSmaKimia = {
  stoikiometri: {
    "Mol dan massa molar": {
      detail:
        "Mol adalah satuan jumlah zat yang menyatakan banyaknya partikel elementer (atom, molekul, atau ion) sebesar bilangan Avogadro, N_A ≈ 6,022 × 10²³ partikel/mol. Massa molar M suatu zat adalah massa satu mol zat tersebut dalam g/mol dan dihitung dari penjumlahan massa atom relatif (Ar) seluruh atom penyusunnya, sehingga berlaku n = m/M, N = n × N_A, dan untuk gas pada keadaan standar V = n × 22,4 L.\n\nKesalahan umum adalah tertukar antara Ar atom dan M molekul (misalnya Ar O = 16 tetapi M O₂ = 32), lupa mengalikan jumlah atom dalam rumus kimia, serta mencampur satuan gram dengan mol. Strategi OSN: ubah seluruh data menjadi mol lebih dahulu, baru gunakan perbandingan koefisien, dan periksa kembali satuan serta jumlah angka penting pada hasil akhir.",
      contohSoal: {
        soal: "Sebanyak 49 g asam sulfat (Ar H = 1, S = 32, O = 16) dilarutkan sempurna dalam air. Tentukan jumlah mol H₂SO₄ dan jumlah atom oksigen dalam larutan tersebut (N_A = 6,02 × 10²³ mol⁻¹).",
        jawaban: "0,5 mol H₂SO₄ dan 1,204 × 10²⁴ atom oksigen.",
        pembahasan:
          "Massa molar H₂SO₄ = 2(1) + 32 + 4(16) = 98 g/mol, sehingga n = 49/98 = 0,5 mol. Setiap molekul H₂SO₄ memuat 4 atom O, jadi mol atom O = 4 × 0,5 = 2 mol dan jumlah atomnya 2 × 6,02 × 10²³ = 1,204 × 10²⁴. Jebakan tersering adalah hanya mengalikan 2 atom O atau langsung mengalikan 49 g dengan bilangan Avogadro tanpa melewati mol.",
      },
    },
    "Persamaan reaksi setara": {
      detail:
        "Persamaan reaksi setara adalah representasi reaksi kimia yang jumlah atom setiap unsur (dan total muatan untuk spesi ion) sama di ruas kiri dan kanan. Penyetaraan dilakukan hanya dengan mengubah koefisien, tidak pernah mengubah indeks rumus kimia, karena indeks menentukan identitas zat. Koefisien menyatakan perbandingan mol zat yang bereaksi maupun terbentuk, sehingga menjadi dasar seluruh perhitungan stoikiometri.\n\nKesalahan umum: lupa bahwa unsur diatomik ditulis H₂, O₂, N₂, Cl₂; menyetarakan H dan O paling akhir sehingga koefisien menjadi pecahan; serta mengabaikan muatan pada reaksi ion. Strategi: setarakan unsur yang muncul paling sedikit dan paling kompleks lebih dahulu, perlakukan ion poliatomik (SO₄²⁻, NO₃⁻) sebagai satu kesatuan, lalu setarakan H dan O terakhir dan kalikan dengan faktor terkecil agar semua koefisien bulat.",
      contohSoal: {
        soal: "Setarakan pembakaran sempurna propana: C₃H₈(g) + O₂(g) → CO₂(g) + H₂O(g). Tentukan koefisien O₂ dan volume O₂ (T dan P sama) yang diperlukan untuk membakar sempurna 4 L propana.",
        jawaban: "Koefisien O₂ = 5; volume O₂ = 20 L.",
        pembahasan:
          "Persamaan setara adalah C₃H₈ + 5O₂ → 3CO₂ + 4H₂O; periksa oksigen 10 = 3(2) + 4(1) dan hidrogen 8 = 4(2). Karena T dan P sama, perbandingan volume gas sama dengan perbandingan mol (hipotesis Avogadro), sehingga V(O₂) = 5 × 4 L = 20 L. Jebakan umum adalah menyetarakan hidrogen lebih dahulu lalu lupa menyesuaikan koefisien oksigen.",
      },
    },
    "Pereaksi pembatas": {
      detail:
        "Pereaksi pembatas adalah pereaksi yang habis lebih dahulu dan karenanya menentukan jumlah maksimum produk yang dapat terbentuk; pereaksi lain disebut berlebih dan sebagian tersisa. Penentunya bukan massa atau mol terkecil, melainkan hasil bagi mol dengan koefisiennya: pereaksi dengan nilai mol/koefisien terkecil adalah pembatas.\n\nKesalahan umum adalah membandingkan mol secara langsung tanpa membagi koefisien, menganggap pereaksi dengan massa terkecil pasti habis, atau menghitung produk dari pereaksi berlebih. Strategi OSN: susun tabel mula-mula, bereaksi, dan sisa; hitung mol/koefisien untuk setiap pereaksi; lalu gunakan pereaksi pembatas untuk menghitung produk dan sisa pereaksi berlebih. Periksa bahwa jumlah atom sebelum dan sesudah reaksi tetap sama.",
      contohSoal: {
        soal: "Pada reaksi N₂(g) + 3H₂(g) → 2NH₃(g), 4 mol N₂ direaksikan dengan 9 mol H₂. Tentukan pereaksi pembatas, mol NH₃ yang terbentuk, dan mol N₂ yang tersisa.",
        jawaban: "H₂ sebagai pereaksi pembatas; terbentuk 6 mol NH₃; tersisa 1 mol N₂.",
        pembahasan:
          "Bagi mol dengan koefisien: N₂ memberi 4/1 = 4 dan H₂ memberi 9/3 = 3, sehingga H₂ habis lebih dahulu. Mol NH₃ = (2/3) × 9 = 6 mol, sedangkan N₂ yang bereaksi = (1/3) × 9 = 3 mol sehingga sisanya 4 - 3 = 1 mol. Jebakan klasik adalah memilih N₂ karena molnya lebih kecil padahal setelah dibagi koefisien H₂ justru pembatas.",
      },
    },
    "Konsentrasi dan titrasi": {
      detail:
        "Konsentrasi larutan dinyatakan sebagai molaritas M = n/V dengan V dalam liter, sehingga mol zat terlarut adalah n = M × V. Pada titrasi asam-basa, titik ekuivalen tercapai ketika mol ekuivalen asam sama dengan mol ekuivalen basa, yaitu a × M_a × V_a = b × M_b × V_b, dengan a dan b adalah jumlah ion H⁺ dan OH⁻ per rumus atau koefisien reaksi.\n\nKesalahan umum: memakai volume dalam mL tanpa konversi, mengabaikan koefisien pada asam atau basa poliprotik seperti H₂SO₄ dan Ca(OH)₂, serta menyamakan titik ekuivalen dengan titik akhir perubahan warna indikator. Strategi: tulis persamaan ion bersih, hitung mol dari data yang diketahui, terapkan perbandingan koefisien, lalu bagi dengan volume total bila konsentrasi hasil diminta. Untuk pengenceran gunakan M₁V₁ = M₂V₂ karena mol zat terlarut tetap.",
      contohSoal: {
        soal: "Sebanyak 25 mL larutan H₂SO₄ tepat dinetralkan oleh 30 mL larutan NaOH 0,1 M. Hitung konsentrasi H₂SO₄ tersebut.",
        jawaban: "0,06 M.",
        pembahasan:
          "Mol NaOH = 0,1 mol/L × 0,030 L = 0,003 mol. Reaksi H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O menunjukkan perbandingan 1 : 2, sehingga mol H₂SO₄ = 0,003/2 = 0,0015 mol. Konsentrasinya = 0,0015 mol / 0,025 L = 0,06 M. Jika faktor 2 terlewat, hasil keliru 0,12 M; ini jebakan paling sering pada titrasi asam diprotik.",
      },
    },
    "Rendemen dan kemurnian": {
      detail:
        "Rendemen (hasil persen) membandingkan massa produk yang benar-benar diperoleh dengan massa teoretis hasil perhitungan stoikiometri: % rendemen = (hasil nyata / hasil teoretis) × 100%. Hasil teoretis selalu dihitung dari pereaksi pembatas dengan menganggap reaksi berjalan sempurna, sedangkan kemurnian menyatakan fraksi massa zat aktif dalam sampel, sehingga massa efektif = massa sampel × kadar.\n\nKesalahan umum: memakai massa sampel kotor langsung sebagai mol zat aktif, menghitung hasil teoretis dari pereaksi berlebih, atau membalik pembilang dan penyebut pada rumus rendemen. Strategi OSN: kalikan massa sampel dengan kadar lebih dahulu, ubah ke mol, tentukan pembatas, hitung hasil teoretis, baru terapkan rendemen. Jika yang ditanyakan massa sampel yang diperlukan, jalankan urutan ini secara terbalik dan periksa satuan di setiap langkah.",
      contohSoal: {
        soal: "Sebanyak 100 g sampel batu kapur dengan kadar CaCO₃ 80% dipanaskan menurut CaCO₃(s) → CaO(s) + CO₂(g). Jika rendemen reaksi 90%, hitung massa CaO yang diperoleh (Ar Ca = 40, C = 12, O = 16).",
        jawaban: "40,32 g CaO.",
        pembahasan:
          "Massa CaCO₃ murni = 80% × 100 g = 80 g dan M CaCO₃ = 100 g/mol, sehingga n = 0,8 mol. Perbandingan 1 : 1 memberi mol CaO teoretis 0,8 mol; dengan M CaO = 56 g/mol diperoleh hasil teoretis 44,8 g. Rendemen 90% menghasilkan 0,90 × 44,8 = 40,32 g. Jebakan umum adalah memakai 100 g sampel langsung sehingga hasil menjadi 50,4 g, atau lupa mengalikan rendemen.",
      },
    },
  },
  "struktur-atom": {
    "Model atom": {
      detail:
        "Perkembangan model atom bergerak dari bola pejal Dalton, model Thomson (roti kismis), model Rutherford dengan inti bermuatan positif, model Bohr, hingga model mekanika kuantum. Model Bohr mengasumsikan elektron bergerak pada lintasan stasioner dengan momentum sudut terkuantisasi (mvr = nℏ), sehingga energi elektron hidrogen E_n = -13,6/n² eV dan jari-jari r_n = 0,529 n² Å. Model ini berhasil menjelaskan spektrum garis hidrogen tetapi gagal untuk atom berelektron banyak.\n\nKesalahan umum: menganggap lintasan Bohr sebagai jalur nyata elektron, memakai rumus Bohr untuk atom selain hidrogen, atau menyimpulkan bahwa model mekanika kuantum meniadakan tingkat energi. Strategi OSN: kaitkan setiap model dengan bukti eksperimen yang melahirkannya, dan gunakan model Bohr hanya untuk perhitungan hidrogen serta ion mirip hidrogen (He⁺, Li²⁺) dengan nomor atom Z yang sesuai.",
      contohSoal: {
        soal: "Menurut model Bohr, jari-jari orbit elektron hidrogen memenuhi r_n = 0,529 n² Å. Tentukan perbandingan jari-jari orbit n = 2 terhadap n = 3, lalu jelaskan mengapa model ini tidak dapat menjelaskan atom helium.",
        jawaban: "r₂ : r₃ = 4 : 9; model Bohr gagal karena tidak memperhitungkan tolakan antar-elektron pada atom berelektron banyak.",
        pembahasan:
          "Karena r_n sebanding dengan n², maka r₂ : r₃ = 2² : 3² = 4 : 9, dan nilai mutlaknya 2,116 Å : 4,761 Å. Model Bohr hanya menangani satu elektron di sekitar inti, sehingga tolakan elektron-elektron pada helium dan unsur lain tidak terwakili. Jebakan umum adalah menganggap r sebanding dengan n, atau memakai rumus Bohr untuk atom berelektron banyak tanpa koreksi muatan inti efektif.",
      },
    },
    "Bilangan kuantum": {
      detail:
        "Empat bilangan kuantum menentukan keadaan sebuah elektron. Bilangan utama n = 1, 2, 3, ... menyatakan kulit dan tingkat energi; bilangan azimut l = 0, 1, ..., n - 1 menyatakan subkulit (s, p, d, f) dan bentuk orbital; bilangan magnetik m = -l, ..., 0, ..., +l menyatakan orientasi orbital; dan spin s = +½ atau -½ menyatakan arah spin. Satu orbital menampung maksimum dua elektron dengan spin berlawanan (larangan Pauli), subkulit l memiliki 2l + 1 orbital, dan kulit n menampung maksimum 2n² elektron.\n\nKesalahan umum: membolehkan l = n, memberi m di luar rentang ±l, atau menuliskan spin selain ±½. Strategi OSN: periksa keempat syarat secara berurutan untuk menilai apakah suatu set bilangan kuantum mungkin, lalu hitung jumlah orbital dan elektron maksimum dari 2l + 1 dan 2(2l + 1). Ingat bahwa bilangan kuantum hanya menyatakan orbital, bukan posisi elektron secara pasti.",
      contohSoal: {
        soal: "Tentukan jumlah orbital dan jumlah elektron maksimum pada kulit n = 3, lalu sebutkan semua nilai bilangan kuantum magnetik yang mungkin untuk subkulit 3d.",
        jawaban: "9 orbital dan 18 elektron; m = -2, -1, 0, +1, +2.",
        pembahasan:
          "Kulit n = 3 memuat subkulit l = 0, 1, dan 2 dengan 1 + 3 + 5 = 9 orbital, dan setiap orbital menampung dua elektron sehingga maksimum 18 elektron (sesuai 2n²). Subkulit 3d memiliki l = 2 sehingga m berkisar dari -2 sampai +2. Jebakan umum adalah menjawab 3 orbital karena mengira n = 3 hanya berarti subkulit p.",
      },
    },
    "Konfigurasi elektron": {
      detail:
        "Konfigurasi elektron menggambarkan distribusi elektron pada orbital mengikuti tiga aturan: prinsip Aufbau (isi orbital dengan energi terendah lebih dahulu, urutan 1s 2s 2p 3s 3p 4s 3d 4p 5s ...), larangan Pauli (maksimal dua elektron per orbital dengan spin berlawanan), dan aturan Hund (elektron menempati orbital setara secara paralel sebelum berpasangan). Penyimpangan terjadi pada Cr ([Ar] 3d⁵ 4s¹) dan Cu ([Ar] 3d¹⁰ 4s¹) karena kestabilan subkulit terisi penuh atau setengah penuh.\n\nKesalahan umum: mengisi 3d sebelum 4s pada atom netral, salah menentukan elektron yang dilepas saat membentuk kation (elektron 4s dilepas lebih dahulu daripada 3d), serta lupa bahwa anion menerima elektron pada orbital energi terendah yang tersedia. Strategi OSN: tulis konfigurasi atom netral, sesuaikan jumlah elektron untuk ion, lalu hitung elektron tidak berpasangan dari diagram orbital Hund.",
      contohSoal: {
        soal: "Tuliskan konfigurasi elektron ion Fe²⁺ (Z = 26) dan tentukan jumlah elektron tidak berpasangan pada ion tersebut.",
        jawaban: "[Ar] 3d⁶ dengan 4 elektron tidak berpasangan.",
        pembahasan:
          "Atom Fe memiliki konfigurasi [Ar] 3d⁶ 4s². Saat membentuk kation, elektron 4s dilepas lebih dahulu karena berada pada kulit dengan n lebih besar, sehingga Fe²⁺ = [Ar] 3d⁶. Menurut aturan Hund, enam elektron pada lima orbital d tersusun sebagai satu pasangan dan empat elektron tunggal. Jebakan umum adalah menulis [Ar] 3d⁴ 4s², yaitu melepas elektron 3d lebih dahulu, padahal urutan pelepasan berbeda dari urutan pengisian.",
      },
    },
    "Sifat periodik": {
      detail:
        "Sifat periodik ditentukan oleh muatan inti efektif (Z_eff) dan jarak elektron valensi dari inti. Dalam satu periode dari kiri ke kanan, Z_eff bertambah sehingga jari-jari atom mengecil, energi ionisasi dan keelektronegatifan bertambah, sedangkan dalam satu golongan dari atas ke bawah kulit bertambah sehingga jari-jari membesar dan energi ionisasi menurun. Anion lebih besar daripada atom induknya, kation lebih kecil, dan pada deret isoelektronik (jumlah elektron sama) jari-jari mengecil seiring bertambahnya nomor atom.\n\nKesalahan umum: mengabaikan anomali energi ionisasi, misalnya IE Be > B dan IE N > O akibat subkulit terisi penuh atau setengah penuh, serta membandingkan jari-jari tanpa memperhatikan jumlah elektron. Strategi OSN: tentukan konfigurasi elektron dan Z_eff lebih dahulu, identifikasi apakah spesi isoelektronik, dan baru terapkan tren. Untuk soal urutan, tuliskan alasan singkat pada setiap perbandingan.",
      contohSoal: {
        soal: "Urutkan jari-jari ion berikut dari yang terkecil ke terbesar: O²⁻, F⁻, Na⁺, Mg²⁺. Jelaskan dasar pengurutannya.",
        jawaban: "Mg²⁺ < Na⁺ < F⁻ < O²⁻.",
        pembahasan:
          "Keempat ion isoelektronik dengan 10 elektron, sehingga kulit valensinya sama dan jari-jari ditentukan oleh tarikan inti. Jumlah proton berturut-turut 12, 11, 9, dan 8; semakin besar jumlah proton, semakin kuat tarikan sehingga jari-jari semakin kecil. Jebakan umum adalah mengurutkan berdasarkan nomor atom saja tanpa menyadari bahwa anion dan kation memiliki jumlah elektron berbeda dari atom netralnya.",
      },
    },
    "Spektrum atom": {
      detail:
        "Spektrum atom berupa garis-garis diskret karena elektron hanya dapat berpindah antar tingkat energi tertentu. Foton dipancarkan bila elektron turun ke tingkat lebih rendah dengan energi hf = ΔE, dan diserap bila elektron naik. Untuk hidrogen berlaku 1/λ = R(1/n₁² - 1/n₂²) dengan R = 1,097 × 10⁷ m⁻¹ dan n₂ > n₁; deret Lyman (n₁ = 1) berada di ultraviolet, Balmer (n₁ = 2) di daerah tampak, sedangkan Paschen (n₁ = 3) dan seterusnya di inframerah.\n\nKesalahan umum: menukar n₁ dan n₂ sehingga ΔE negatif, mencampur satuan R (m⁻¹) dengan panjang gelombang dalam nm, serta menganggap spektrum atom bersifat kontinu. Strategi OSN: hitung ΔE dalam eV atau joule, gunakan E(eV) ≈ 1240/λ(nm) untuk konversi cepat, dan periksa daerah spektrum dari nilai n₁. Untuk deret tertentu, λ terpendek terjadi saat n₂ → ∞ dan λ terpanjang saat n₂ = n₁ + 1.",
      contohSoal: {
        soal: "Hitung panjang gelombang foton yang dipancarkan pada transisi elektron hidrogen dari n = 4 ke n = 2 (R = 1,097 × 10⁷ m⁻¹), lalu sebutkan daerah spektrumnya.",
        jawaban: "λ ≈ 4,86 × 10⁻⁷ m = 486 nm; daerah tampak (deret Balmer).",
        pembahasan:
          "Gunakan 1/λ = R(1/2² - 1/4²) = R(1/4 - 1/16) = R × 3/16. Dengan R = 1,097 × 10⁷ m⁻¹ diperoleh 1/λ = 2,057 × 10⁶ m⁻¹ sehingga λ = 4,86 × 10⁻⁷ m = 486 nm. Nilai ini termasuk deret Balmer karena n₁ = 2, dan 486 nm berada di daerah cahaya tampak (biru-hijau). Jebakan umum adalah membalik urutan n sehingga energi menjadi negatif atau lupa mengubah nanometer ke meter.",
      },
    },
  },
  "ikatan-kimia": {
    "Ikatan ion dan kovalen": {
      detail:
        "Ikatan ion terbentuk ketika elektron valensi berpindah dari atom berenergi ionisasi rendah (umumnya logam) ke atom berafinitas elektron tinggi (nonlogam), menghasilkan kation dan anion yang tarik-menarik dalam kisi kristal. Kekuatan ikatan ion diukur oleh energi kisi yang berbanding lurus dengan hasil kali muatan dan berbanding terbalik dengan jarak antarion, sehingga MgO dengan muatan 2+ dan 2− jauh lebih tinggi titik lelehnya daripada NaCl. Ikatan kovalen terbentuk dari pemakaian bersama pasangan elektron, dan polaritasnya ditentukan selisih keelektronegatifan (ΔEN).\n\nKesalahan umum: menyimpulkan jenis ikatan hanya dari ada tidaknya logam (AlCl₃ dan BeCl₂ bersifat kovalen, NH₄Cl bersifat ion), serta menganggap ΔEN > 1,7 sebagai patokan mutlak. Strategi OSN: nilai sifat fisis seperti titik leleh, daya hantar lelehan, dan kelarutan dari struktur serta energi kisi, bukan sekadar rumus empiris.",
      contohSoal: {
        soal: "Jelaskan mengapa MgO memiliki titik leleh jauh lebih tinggi daripada NaCl, dan mengapa AlCl₃ padat menyublim pada suhu relatif rendah.",
        jawaban: "MgO memiliki energi kisi jauh lebih besar, sedangkan AlCl₃ bersifat kovalen molekuler dengan gaya antarmolekul lemah.",
        pembahasan:
          "Energi kisi berbanding lurus dengan q₁q₂/r; MgO melibatkan muatan 2+ dan 2− sehingga hasil kali muatannya empat kali NaCl dan jaraknya juga lebih pendek, sehingga titik lelehnya sangat tinggi (sekitar 2852 °C berbanding 801 °C). AlCl₃ memiliki karakter kovalen kuat, membentuk dimer molekuler Al₂Cl₆, sehingga yang diputus saat meleleh hanya gaya antarmolekul lemah. Jebakan umum adalah menyimpulkan bahwa setiap senyawa logam-nonlogam pasti ionik.",
      },
    },
    "Struktur Lewis dan muatan formal": {
      detail:
        "Struktur Lewis menggambarkan elektron valensi sebagai pasangan bebas dan pasangan ikatan, dengan tujuan memenuhi aturan oktet (kecuali H yang duplet dan unsur periode 3 ke atas yang dapat memakai orbital d sehingga oktet terlampaui). Muatan formal dihitung dengan MF = elektron valensi - (elektron bebas + ½ elektron ikatan). Struktur yang paling masuk akal memiliki muatan formal mendekati nol, muatan negatif pada atom yang lebih elektronegatif, dan muatan sejenis berjauhan; bila ada beberapa struktur setara, gunakan resonansi.\n\nKesalahan umum: salah menghitung total elektron untuk ion (tambahkan elektron untuk anion, kurangi untuk kation), menempatkan muatan negatif pada atom kurang elektronegatif, atau memaksakan oktet pada unsur periode 3. Strategi OSN: hitung total elektron valensi, susun kerangka, lengkapi oktet, lalu verifikasi dengan muatan formal dan jumlah elektron.",
      contohSoal: {
        soal: "Gambarkan struktur Lewis karbon monoksida (CO) dan hitung muatan formal atom C serta O.",
        jawaban: "Struktur C≡O dengan satu pasangan bebas pada masing-masing atom; MF C = -1 dan MF O = +1.",
        pembahasan:
          "Total elektron valensi = 4 + 6 = 10 elektron, yang terpenuhi oleh satu ikatan rangkap tiga (6 elektron) dan dua pasangan bebas. Muatan formal C = 4 - 2 - 6/2 = -1, sedangkan O = 6 - 2 - 6/2 = +1, sehingga totalnya nol. Jebakan umum adalah menulis C=O yang hanya memakai 8 elektron, atau menganggap muatan negatif pada C mustahil padahal struktur inilah yang memenuhi oktet kedua atom.",
      },
    },
    "Teori VSEPR": {
      detail:
        "Teori VSEPR menyatakan bahwa pasangan elektron di sekitar atom pusat saling menolak dan menempati posisi yang meminimalkan tolakan. Tolakan pasangan bebas-pasangan bebas > pasangan bebas-ikatan > ikatan-ikatan, sehingga pasangan bebas memperkecil sudut ikatan. Jumlah domain elektron menentukan geometri dasar: 2 linear, 3 trigonal planar, 4 tetrahedral, 5 bipiramida trigonal, dan 6 oktahedral; pasangan bebas mengubah bentuk molekul, misalnya AX₃E menjadi piramida trigonal dan AX₄E₂ menjadi segiempat planar.\n\nKesalahan umum: menghitung ikatan rangkap sebagai dua domain, lupa bahwa pasangan bebas mengubah bentuk tetapi tidak mengubah geometri elektron, dan menganggap sudut ikatan tetap ideal. Strategi OSN: hitung domain dengan rumus (elektron valensi atom pusat + jumlah atom monovalen - muatan)/2, tentukan notasi AXₙEₘ, lalu turunkan bentuk dan perkiraan sudutnya.",
      contohSoal: {
        soal: "Tentukan bentuk molekul, sudut ikatan, dan hibridisasi atom Xe pada XeF₄.",
        jawaban: "Segiempat planar dengan sudut 90°; hibridisasi sp³d².",
        pembahasan:
          "Xe memiliki 8 elektron valensi dan menerima 4 elektron dari empat atom F, sehingga ada 12 elektron atau 6 domain. Empat domain berupa ikatan dan dua berupa pasangan bebas, jadi notasinya AX₄E₂. Kedua pasangan bebas menempati posisi aksial yang berseberangan agar tolakannya minimum, sehingga empat atom F berada pada bidang dengan sudut 90°. Jebakan umum adalah menjawab tetrahedral karena hanya menghitung empat ikatan tanpa pasangan bebas.",
      },
    },
    "Hibridisasi": {
      detail:
        "Hibridisasi adalah pencampuran orbital atom pada atom pusat menjadi orbital hibrida yang setara energinya agar sesuai dengan geometri molekul. Satu orbital s dengan satu, dua, atau tiga orbital p menghasilkan hibridisasi sp (linear, 180°), sp² (trigonal planar, 120°), dan sp³ (tetrahedral, 109,5°); keterlibatan orbital d menghasilkan sp³d (bipiramida trigonal) dan sp³d² (oktahedral). Jumlah domain elektron sama dengan jumlah orbital hibrida, sedangkan ikatan rangkap terdiri atas satu ikatan σ dan satu atau dua ikatan π yang dibentuk orbital p tak terhibridisasi.\n\nKesalahan umum: menentukan hibridisasi dari orde ikatan, bukan dari jumlah domain, serta lupa bahwa pasangan bebas menempati orbital hibrida dan ikut menentukan geometri elektron. Strategi OSN: hitung bilangan sterik (atom terikat + pasangan bebas), petakan ke hibridisasi, lalu tentukan jumlah ikatan σ dan π untuk menjelaskan reaktivitas.",
      contohSoal: {
        soal: "Tentukan hibridisasi setiap atom karbon pada etena (CH₂=CH₂) dan jumlah ikatan σ serta π dalam molekul tersebut.",
        jawaban: "Kedua atom C berhibridisasi sp²; terdapat 5 ikatan σ dan 1 ikatan π.",
        pembahasan:
          "Setiap karbon terikat pada dua atom H dan satu karbon lain, sehingga memiliki tiga domain elektron dan berhibridisasi sp² dengan geometri trigonal planar. Ikatan σ berasal dari 4 ikatan C-H dan 1 ikatan C-C, sedangkan ikatan π terbentuk dari tumpang tindih orbital p yang tidak terhibridisasi pada kedua karbon. Jebakan umum adalah menyebut ikatan rangkap dua sebagai dua ikatan σ, padahal hanya satu yang σ dan satunya π.",
      },
    },
    "Gaya antarmolekul": {
      detail:
        "Gaya antarmolekul menentukan titik didih, titik leleh, tekanan uap, dan kelarutan. Urutan kekuatannya umumnya: ion-dipol > ikatan hidrogen > dipol-dipol > gaya London (dispersi). Ikatan hidrogen hanya terbentuk bila H terikat pada N, O, atau F dan berinteraksi dengan pasangan bebas N, O, atau F pada molekul lain. Gaya London timbul dari dipol sesaat dan menguat seiring bertambahnya jumlah elektron serta polarisabilitas, sehingga molekul besar dan panjang memiliki titik didih lebih tinggi.\n\nKesalahan umum: menyebut setiap interaksi yang melibatkan H sebagai ikatan hidrogen, mengabaikan gaya dispersi pada molekul besar, serta mencampur ikatan intramolekul dengan gaya antarmolekul. Strategi OSN: periksa keberadaan donor dan akseptor ikatan hidrogen, bandingkan massa molar dan bentuk molekul untuk gaya dispersi, lalu jelaskan tren titik didih dengan alasan yang eksplisit.",
      contohSoal: {
        soal: "Urutkan titik didih H₂S, H₂Se, dan H₂O dari yang terendah ke tertinggi, serta jelaskan alasannya.",
        jawaban: "H₂S < H₂Se < H₂O.",
        pembahasan:
          "H₂O memiliki ikatan hidrogen antarmolekul yang kuat karena H terikat pada O, sehingga titik didihnya paling tinggi (100 °C). H₂S dan H₂Se hanya memiliki gaya dipol-dipol dan dispersi; karena Se lebih besar dan memiliki lebih banyak elektron daripada S, polarisabilitas H₂Se lebih tinggi sehingga titik didihnya lebih tinggi (-41 °C berbanding -60 °C untuk H₂S). Jebakan umum adalah menganggap H₂S memiliki ikatan hidrogen hanya karena mengandung H.",
      },
    },
  },
  termokimia: {
    "Sistem dan lingkungan": {
      detail:
        "Sistem adalah bagian alam yang menjadi pusat perhatian, lingkungan adalah segala sesuatu di luarnya, dan gabungan keduanya disebut alam semesta. Sistem dibedakan menjadi terbuka (dapat bertukar materi dan energi), tertutup (hanya energi), dan terisolasi (tidak keduanya). Menurut konvensi IUPAC, kalor q positif bila sistem menyerap kalor dan negatif bila melepas; kerja w positif bila lingkungan melakukan kerja pada sistem, sehingga hukum pertama ditulis ΔU = q + w.\n\nKesalahan umum: tertukar tanda q dan w, memakai konvensi lama (ΔU = q - w) secara campur, serta menyamakan kalor dengan suhu. Strategi OSN: gambar panah perpindahan energi, tentukan arah aliran sebelum memasukkan angka, dan periksa bahwa proses eksoterm selalu menghasilkan q negatif. Nyatakan satuan energi dalam joule atau kilojoule secara konsisten.",
      contohSoal: {
        soal: "Suatu sistem melepas 150 J kalor ke lingkungan, sementara lingkungan melakukan kerja 200 J pada sistem. Hitung perubahan energi dalam sistem.",
        jawaban: "ΔU = +50 J.",
        pembahasan:
          "Karena sistem melepas kalor, q = -150 J; karena lingkungan melakukan kerja pada sistem, w = +200 J sesuai konvensi IUPAC. Maka ΔU = q + w = -150 + 200 = +50 J, artinya energi dalam sistem naik 50 J. Jebakan umum adalah memakai kedua tanda negatif atau menggunakan konvensi ΔU = q - w sehingga diperoleh -350 J yang keliru.",
      },
    },
    "Kalorimetri": {
      detail:
        "Kalorimetri mengukur kalor yang diserap atau dilepas melalui perubahan suhu: q = m c ΔT untuk zat dengan massa m dan kalor jenis c, atau q = C ΔT bila kapasitas kalor C diketahui seperti pada kalorimeter bom. Pada kalorimeter sederhana, kalor reaksi sama besar tetapi berlawanan tanda dengan kalor larutan, q_reaksi = -q_larutan, dan entalpi molar diperoleh dengan membagi q_reaksi dengan mol pereaksi pembatas. Perubahan suhu dalam °C sama besarnya dengan dalam K.\n\nKesalahan umum: lupa menjumlahkan massa kedua larutan, mengabaikan kapasitas kalor kalorimeter, salah tanda, serta membagi dengan mol yang salah. Strategi OSN: tentukan massa total dan c campuran (biasanya mendekati air), hitung q, ubah tanda, bagi dengan mol, lalu nyatakan ΔH per mol dengan satuan kJ/mol. Periksa apakah reaksi eksoterm, yaitu suhu naik dan ΔH negatif.",
      contohSoal: {
        soal: "Sebanyak 50 mL HCl 1 M dicampur dengan 50 mL NaOH 1 M dalam kalorimeter. Suhu campuran naik 6,5 °C. Dengan massa jenis larutan 1 g/mL dan c = 4,18 J/(g·K), hitung ΔH netralisasi per mol air yang terbentuk.",
        jawaban: "ΔH ≈ -54,3 kJ/mol.",
        pembahasan:
          "Massa total larutan = 100 mL × 1 g/mL = 100 g, sehingga q_larutan = 100 × 4,18 × 6,5 = 2717 J. Mol air yang terbentuk sama dengan mol pereaksi pembatas, yaitu 0,1 L × 1 M = 0,05 mol untuk masing-masing, jadi n = 0,05 mol. Karena kalor dilepas sistem, q_reaksi = -2717 J dan ΔH = -2717/0,05 = -54.340 J/mol ≈ -54,3 kJ/mol. Jebakan umum adalah memakai massa satu larutan saja atau lupa membalik tanda kalor.",
      },
    },
    "Hukum Hess": {
      detail:
        "Hukum Hess menyatakan bahwa perubahan entalpi reaksi hanya bergantung pada keadaan awal dan akhir, bukan pada lintasan, karena entalpi adalah fungsi keadaan. Karena itu persamaan reaksi dapat dijumlahkan seperti persamaan aljabar: reaksi yang dibalik berubah tanda ΔH-nya, dan reaksi yang dikalikan faktor k juga mengalikan ΔH dengan faktor tersebut. Hukum ini memungkinkan penentuan ΔH reaksi yang sulit diukur langsung dari data reaksi lain.\n\nKesalahan umum: membalik reaksi tetapi tidak mengubah tanda ΔH, mengalikan koefisien tanpa mengalikan ΔH, atau menjumlahkan ΔH tanpa memastikan zat antara saling menghapus. Strategi OSN: susun target di atas kertas, tentukan koefisien yang diperlukan untuk setiap reaksi yang diketahui, lakukan operasi yang sama pada ΔH, lalu periksa bahwa zat yang tidak muncul di target benar-benar saling meniadakan.",
      contohSoal: {
        soal: "Diketahui (1) C(s) + O₂(g) → CO₂(g) dengan ΔH = -393,5 kJ dan (2) CO(g) + ½O₂(g) → CO₂(g) dengan ΔH = -283,0 kJ. Hitung ΔH untuk C(s) + ½O₂(g) → CO(g).",
        jawaban: "ΔH = -110,5 kJ.",
        pembahasan:
          "Target dapat diperoleh dari reaksi (1) dikurangi reaksi (2), sehingga CO₂ di ruas kanan saling menghapus dan tersisa ½O₂ di ruas kiri. Operasi yang sama diterapkan pada entalpi: ΔH = -393,5 - (-283,0) = -110,5 kJ. Jebakan umum adalah menjumlahkan kedua ΔH sehingga diperoleh -676,5 kJ, padahal arah reaksi (2) harus dibalik lebih dahulu.",
      },
    },
    "Entalpi pembentukan dan energi ikatan": {
      detail:
        "Entalpi pembentukan standar ΔH°f adalah perubahan entalpi ketika satu mol senyawa terbentuk dari unsur-unsurnya dalam keadaan standar; ΔH°f unsur bebas dalam bentuk paling stabil (misalnya O₂, N₂, C grafit) bernilai nol. Entalpi reaksi dihitung dengan ΔH = Σ nΔH°f(produk) - Σ mΔH°f(pereaksi), dengan n dan m koefisien stoikiometri. Alternatifnya, untuk reaksi gas digunakan energi ikatan: ΔH = Σ energi ikatan yang diputus - Σ energi ikatan yang terbentuk, karena pemutusan menyerap energi dan pembentukan melepas energi.\n\nKesalahan umum: membalik rumus energi ikatan, lupa mengalikan energi ikatan dengan jumlah ikatan, mengabaikan wujud zat, serta memakai data energi ikatan rata-rata untuk senyawa dengan ikatan tak setara. Strategi OSN: gambar struktur molekul untuk menghitung jumlah ikatan dengan tepat, periksa fase, dan bandingkan hasil kedua metode secara wajar.",
      contohSoal: {
        soal: "Gunakan energi ikatan rata-rata C-H = 413, O=O = 498, C=O = 799, dan O-H = 463 kJ/mol untuk menghitung ΔH pembakaran gas metana: CH₄ + 2O₂ → CO₂ + 2H₂O (semua gas).",
        jawaban: "ΔH ≈ -802 kJ/mol.",
        pembahasan:
          "Ikatan yang diputus: 4 ikatan C-H dan 2 ikatan O=O, total 4(413) + 2(498) = 1652 + 996 = 2648 kJ. Ikatan yang terbentuk: 2 ikatan C=O pada CO₂ dan 4 ikatan O-H pada 2H₂O, total 2(799) + 4(463) = 1598 + 1852 = 3450 kJ. Maka ΔH = 2648 - 3450 = -802 kJ/mol, sesuai reaksi eksoterm. Jebakan umum adalah membalik urutan menjadi terbentuk dikurangi diputus sehingga tanda ΔH salah.",
      },
    },
    "Spontanitas dan energi Gibbs": {
      detail:
        "Energi Gibbs menggabungkan entalpi dan entropi: ΔG = ΔH - TΔS, dengan T dalam kelvin. Proses berlangsung spontan bila ΔG < 0, setimbang bila ΔG = 0, dan tidak spontan bila ΔG > 0. Analisis tanda menunjukkan empat kasus: ΔH negatif dan ΔS positif selalu spontan; ΔH positif dan ΔS negatif tidak pernah spontan; dua kasus lain bergantung suhu, dengan batas T = ΔH/ΔS. Hubungan dengan kesetimbangan adalah ΔG° = -RT ln K.\n\nKesalahan umum: memakai ΔH atau ΔS saja sebagai penentu spontanitas, mencampur satuan kJ dan J pada TΔS, serta memakai suhu Celsius. Strategi OSN: samakan satuan menjadi kJ, tentukan tanda ΔH dan ΔS, hitung ΔG pada suhu yang diminta, dan bila perlu tentukan rentang suhu dengan T = ΔH/ΔS. Ingat bahwa spontanitas tidak menyatakan laju reaksi.",
      contohSoal: {
        soal: "Suatu reaksi memiliki ΔH = +100 kJ dan ΔS = +200 J/K. Tentukan suhu minimum agar reaksi berlangsung spontan, lalu hitung ΔG pada 298 K.",
        jawaban: "Reaksi spontan pada T > 500 K; pada 298 K, ΔG = +40,4 kJ sehingga tidak spontan.",
        pembahasan:
          "Syarat spontan adalah ΔG < 0, yaitu ΔH - TΔS < 0, sehingga T > ΔH/ΔS = 100.000 J / 200 J·K⁻¹ = 500 K. Pada 298 K: ΔG = 100 kJ - 298 × 0,200 kJ/K = 100 - 59,6 = +40,4 kJ. Jebakan umum adalah memakai ΔS dalam joule tanpa mengubah ke kJ, yang menghasilkan nilai 100.000 kali terlalu besar, atau menyimpulkan bahwa reaksi endoterm tidak mungkin spontan.",
      },
    },
  },
  "kinetika-kimia": {
    "Laju reaksi": {
      detail:
        "Laju reaksi menyatakan perubahan konsentrasi per satuan waktu dan selalu positif. Untuk reaksi aA + bB → cC + dD berlaku laju = -(1/a) d[A]/dt = -(1/b) d[B]/dt = (1/c) d[C]/dt = (1/d) d[D]/dt, sehingga laju hilangnya reaktan dan terbentuknya produk dibagi koefisien masing-masing. Laju rata-rata dihitung dari selang waktu, sedangkan laju sesaat dari gradien garis singgung kurva konsentrasi terhadap waktu. Faktor yang memengaruhi laju antara lain konsentrasi, suhu, luas permukaan, dan katalis.\n\nKesalahan umum: memakai laju salah satu zat tanpa membagi koefisien, memberi tanda negatif pada laju produk, serta memakai massa atau mol sebagai pengganti konsentrasi. Strategi OSN: tulis definisi laju reaksi berdasarkan koefisien, konversi data ke konsentrasi, lalu gunakan satuan M/s. Untuk gas, laju dapat dinyatakan melalui perubahan tekanan parsial atau volume.",
      contohSoal: {
        soal: "Pada reaksi 2N₂O₅(g) → 4NO₂(g) + O₂(g), laju pembentukan O₂ terukur 0,020 M/s. Hitung laju reaksi dan laju berkurangnya N₂O₅.",
        jawaban: "Laju reaksi = 0,020 M/s dan laju berkurangnya N₂O₅ = 0,040 M/s.",
        pembahasan:
          "Laju reaksi didefinisikan sebagai (1/1) d[O₂]/dt karena koefisien O₂ adalah 1, sehingga nilainya 0,020 M/s. Untuk N₂O₅ dengan koefisien 2, berlaku -(1/2) d[N₂O₅]/dt = laju reaksi, sehingga laju berkurangnya N₂O₅ = 2 × 0,020 = 0,040 M/s. Jebakan umum adalah menyamakan laju pembentukan O₂ dengan laju penguraian N₂O₅ padahal keduanya berbeda faktor koefisien.",
      },
    },
    "Hukum laju dan orde": {
      detail:
        "Hukum laju menyatakan ketergantungan laju pada konsentrasi: v = k[A]^m[B]^n, dengan m dan n adalah orde reaksi terhadap A dan B, dan orde total = m + n. Orde ditentukan secara eksperimen, bukan dari koefisien persamaan reaksi, kecuali pada tahap elementer. Satuan k bergantung orde total: M·s⁻¹ untuk orde nol, s⁻¹ untuk orde satu, M⁻¹·s⁻¹ untuk orde dua, dan seterusnya. Metode laju awal membandingkan dua percobaan yang hanya satu konsentrasinya berubah.\n\nKesalahan umum: menyamakan orde dengan koefisien stoikiometri, memakai data ketika dua konsentrasi berubah sekaligus tanpa analisis, serta salah menulis satuan k. Strategi OSN: pilih pasangan data dengan satu variabel berubah, bandingkan rasio laju dengan rasio konsentrasi, selesaikan pangkatnya melalui logaritma bila perlu, lalu hitung k dari salah satu data dan periksa konsistensinya pada data lain.",
      contohSoal: {
        soal: "Data laju awal reaksi A + B → C: percobaan 1 dengan [A] = 0,10 M dan [B] = 0,10 M memberi v = 2,0 × 10⁻⁴ M/s; percobaan 2 dengan [A] = 0,20 M dan [B] = 0,10 M memberi v = 8,0 × 10⁻⁴ M/s; percobaan 3 dengan [A] = 0,10 M dan [B] = 0,20 M memberi v = 2,0 × 10⁻⁴ M/s. Tentukan orde terhadap A dan B, orde total, serta tetapan laju k.",
        jawaban: "Orde A = 2, orde B = 0, orde total = 2; k = 2,0 × 10⁻² M⁻¹·s⁻¹.",
        pembahasan:
          "Bandingkan percobaan 1 dan 2: [A] menjadi 2 kali dan laju menjadi 4 kali, sehingga 2^m = 4 dan m = 2. Bandingkan percobaan 1 dan 3: [B] menjadi 2 kali tetapi laju tetap, sehingga n = 0 dan B tidak memengaruhi laju. Maka v = k[A]² dan k = v/[A]² = 2,0 × 10⁻⁴ / (0,10)² = 2,0 × 10⁻² M⁻¹·s⁻¹. Jebakan umum adalah menjawab orde B = 1 karena koefisien B dianggap satu.",
      },
    },
    "Reaksi orde satu": {
      detail:
        "Pada reaksi orde satu, laju berbanding lurus dengan konsentrasi: -d[A]/dt = k[A]. Integrasinya menghasilkan [A] = [A]₀ e^(-kt) atau ln[A] = ln[A]₀ - kt, sehingga grafik ln[A] terhadap t berupa garis lurus dengan gradien -k. Waktu paruh orde satu konstan, t₁/₂ = ln 2/k ≈ 0,693/k, dan tidak bergantung pada konsentrasi awal; setelah n waktu paruh, sisa zat adalah [A]₀/2ⁿ.\n\nKesalahan umum: memakai grafik [A] terhadap t sebagai garis lurus, memakai rumus waktu paruh orde dua yaitu 1/(k[A]₀), atau lupa mengubah persen menjadi fraksi. Strategi OSN: identifikasi orde dari pola data atau dari pernyataan soal, tentukan k dari persamaan terintegrasi, lalu gunakan konsep waktu paruh untuk memperkirakan sisa zat. Periksa satuan k, yaitu s⁻¹ atau menit⁻¹.",
      contohSoal: {
        soal: "Suatu reaksi orde satu menguraikan 25% zat dalam 30 menit. Hitung tetapan laju k dan waktu paruh reaksi tersebut.",
        jawaban: "k ≈ 9,59 × 10⁻³ menit⁻¹ dan t₁/₂ ≈ 72 menit.",
        pembahasan:
          "Jika 25% terurai, zat yang tersisa adalah 75% atau [A]/[A]₀ = 0,75. Dari ln([A]/[A]₀) = -kt diperoleh k = -ln 0,75 / 30 = 0,2877/30 = 9,59 × 10⁻³ menit⁻¹. Waktu paruh = 0,693/k = 0,693/0,00959 ≈ 72 menit. Jebakan umum adalah memakai 0,25 sebagai fraksi tersisa atau memakai rumus t₁/₂ orde dua.",
      },
    },
    "Teori tumbukan dan energi aktivasi": {
      detail:
        "Teori tumbukan menyatakan bahwa reaksi terjadi hanya jika partikel bertumbukan dengan energi kinetik total minimal sama dengan energi aktivasi Ea dan dengan orientasi yang tepat. Tidak semua tumbukan efektif; fraksi tumbukan efektif meningkat tajam dengan naiknya suhu karena distribusi Maxwell-Boltzmann bergeser ke energi lebih tinggi. Energi aktivasi adalah selisih energi kompleks teraktivasi terhadap reaktan, sedangkan ΔH adalah selisih energi produk dan reaktan, sehingga Ea reaksi balik = Ea reaksi maju - ΔH.\n\nKesalahan umum: menganggap setiap tumbukan menghasilkan reaksi, menyamakan Ea dengan ΔH, atau menyimpulkan bahwa reaksi eksoterm selalu berlangsung cepat. Strategi OSN: gambar diagram energi dengan puncak dan tanda ΔH, tentukan Ea kedua arah, dan jelaskan pengaruh suhu serta katalis melalui perubahan fraksi tumbukan efektif atau penurunan Ea.",
      contohSoal: {
        soal: "Suatu reaksi memiliki energi aktivasi arah maju 80 kJ/mol dan ΔH = -40 kJ/mol. Tentukan energi aktivasi reaksi balik dan jelaskan posisinya pada diagram energi.",
        jawaban: "Ea balik = 120 kJ/mol.",
        pembahasan:
          "Karena ΔH = Ea maju - Ea balik, maka Ea balik = Ea maju - ΔH = 80 - (-40) = 120 kJ/mol. Produk berada 40 kJ lebih rendah daripada reaktan, sehingga dari sisi produk harus didaki puncak setinggi 120 kJ untuk kembali ke reaktan. Jebakan umum adalah menghitung 80 - 40 = 40 kJ dengan mengabaikan tanda negatif ΔH, atau menyimpulkan bahwa reaksi balik lebih cepat karena eksoterm.",
      },
    },
    "Katalis dan persamaan Arrhenius": {
      detail:
        "Katalis mempercepat reaksi dengan menyediakan lintasan alternatif berenergi aktivasi lebih rendah, sehingga lebih banyak tumbukan efektif; katalis tidak mengubah ΔH, ΔG, tetapan kesetimbangan, maupun hasil reaksi, dan tidak ikut terpakai. Persamaan Arrhenius k = A e^(-Ea/RT) dengan A faktor frekuensi, Ea energi aktivasi, R = 8,314 J/(mol·K), dan T dalam kelvin, menunjukkan kenaikan k yang sangat tajam terhadap suhu. Bentuk linear ln k = ln A - Ea/(RT) memberi gradien -Ea/R, dan bentuk dua titik: ln(k₂/k₁) = -(Ea/R)(1/T₂ - 1/T₁).\n\nKesalahan umum: salah tanda pada persamaan dua titik, memakai suhu Celsius, mencampur satuan Ea dalam J dan kJ, serta menganggap katalis menambah hasil reaksi. Strategi OSN: tentukan data yang berubah (k dan T), susun persamaan dua titik, selesaikan Ea, dan periksa kewajaran besarnya, yaitu puluhan hingga ratusan kJ/mol.",
      contohSoal: {
        soal: "Tetapan laju suatu reaksi menjadi dua kali lipat ketika suhu dinaikkan dari 300 K ke 310 K. Hitung energi aktivasi reaksi tersebut (R = 8,314 J/(mol·K)).",
        jawaban: "Ea ≈ 53,6 kJ/mol.",
        pembahasan:
          "Gunakan ln(k₂/k₁) = (Ea/R)(1/T₁ - 1/T₂) dengan k₂/k₁ = 2, sehingga ln 2 = 0,693. Selisih 1/300 - 1/310 = 10/93.000 = 1,075 × 10⁻⁴ K⁻¹. Maka Ea = 0,693 × 8,314 / (1,075 × 10⁻⁴) ≈ 53.590 J/mol ≈ 53,6 kJ/mol. Jebakan umum adalah membalik selisih suhu sehingga tanda Ea negatif, atau memakai 310 - 300 = 10 K secara langsung alih-alih selisih kebalikan suhu.",
      },
    },
  },
  "kimia-organik": {
    "Gugus fungsi": {
      detail:
        "Gugus fungsi adalah atom atau kelompok atom yang menentukan sifat kimia dan fisika suatu senyawa organik. Gugus fungsi utama meliputi alkohol (-OH), eter (-O-), aldehida (-CHO), keton (-CO-), asam karboksilat (-COOH), ester (-COO-), amina (-NH₂), dan amida (-CONH₂). Prioritas gugus fungsi menentukan penamaan dan reaktivitas; asam karboksilat lebih prioritas daripada aldehida, yang lebih prioritas daripada alkohol. Uji khas seperti Tollens dan Fehling untuk aldehida, air brom untuk alkena, serta NaHCO₃ untuk asam karboksilat sering dipakai dalam analisis.\n\nKesalahan umum: mencampur aldehida dengan keton, eter dengan ester, atau alkohol dengan fenol, serta lupa bahwa kelarutan dalam air menurun seiring bertambahnya rantai karbon. Strategi OSN: identifikasi gugus fungsi dari rumus struktur atau data uji, lalu hubungkan dengan reaksi khas dan sifat fisik seperti titik didih serta kelarutan.",
      contohSoal: {
        soal: "Suatu senyawa dengan rumus molekul C₃H₆O memberikan endapan cermin perak dengan pereaksi Tollens, tetapi tidak bereaksi dengan logam natrium. Tentukan gugus fungsi dan struktur senyawa tersebut, serta sebutkan isomer fungsionalnya.",
        jawaban: "Gugus aldehida; strukturnya propanal (CH₃CH₂CHO); isomer fungsionalnya propanon.",
        pembahasan:
          "Derajat ketidakjenuhan C₃H₆O adalah (2×3 + 2 - 6)/2 = 1, sehingga terdapat satu ikatan rangkap C=O. Uji Tollens positif menandakan aldehida, sedangkan tidak adanya reaksi dengan Na menunjukkan tidak ada gugus O-H. Dengan tiga karbon, aldehida yang mungkin hanya propanal, dan pasangan fungsionalnya adalah propanon (keton). Jebakan umum adalah menjawab propan-1-ol yang justru bereaksi dengan natrium.",
      },
    },
    "Tata nama IUPAC": {
      detail:
        "Tata nama IUPAC menetapkan rantai induk terpanjang yang memuat gugus fungsi utama, penomoran dari ujung yang memberi nomor terkecil pada gugus utama lalu substituen, serta penyebutan substituen menurut abjad dengan awalan di-, tri- yang tidak diurutkan. Akhiran nama ditentukan gugus fungsi berprioritas tertinggi (-ol, -al, -on, -oat, -amina), sedangkan substituen halogen disebut fluoro-, kloro-, bromo-, dan iodo-. Senyawa siklik diberi awalan siklo-, dan bila cincin menjadi substituen digunakan fenil atau sikloalkil.\n\nKesalahan umum: memilih rantai terpanjang yang salah, menomori dari ujung yang memberi nomor gugus utama lebih besar, menulis awalan pengulangan dalam urutan abjad, serta salah menempatkan tanda hubung dan koma. Strategi OSN: tentukan gugus utama dan rantai induk, nomori kedua arah dan bandingkan, susun substituen berabjad, lalu periksa kembali jumlah atom karbon.",
      contohSoal: {
        soal: "Tuliskan nama IUPAC senyawa CH₃-CH₂-CH(CH₃)-CH(Cl)-COOH.",
        jawaban: "Asam 2-kloro-3-metilpentanoat.",
        pembahasan:
          "Gugus utama adalah -COOH sehingga rantai induk berakhir sebagai asam pentanoat dengan C1 pada karbon karboksilat. Penomoran dari sisi COOH menempatkan Cl pada C2 dan metil pada C3; penomoran dari arah sebaliknya akan memberi nomor 3 dan 4 sehingga tidak dipilih. Substituen disusun menurut abjad, kloro sebelum metil. Jebakan umum adalah memilih rantai lurus yang tidak memuat COOH atau menomori dari ujung metil sehingga lokan menjadi lebih besar.",
      },
    },
    "Isomer": {
      detail:
        "Isomer adalah senyawa dengan rumus molekul sama tetapi susunan atom atau orientasi ruang berbeda. Isomer struktur meliputi isomer rantai, posisi, dan gugus fungsi; isomer ruang (stereoisomer) meliputi isomer geometri (cis-trans atau E-Z pada ikatan rangkap atau cincin) dan isomer optik (enantiomer pada atom karbon kiral dengan empat gugus berbeda). Derajat ketidakjenuhan DoU = (2C + 2 + N - H - X)/2 membantu menentukan jumlah ikatan rangkap dan cincin sebelum pencacahan.\n\nKesalahan umum: menghitung konformasi sebagai isomer, melupakan isomer geometri, atau menganggap setiap atom karbon dengan empat ikatan sebagai kiral padahal ada dua gugus sama. Strategi OSN: hitung DoU, daftarkan kerangka karbon secara sistematis dari rantai terpanjang ke terpendek, tandai posisi gugus fungsi, lalu periksa kiralitas dan isomer geometri. Bandingkan jumlah dengan rumus agar tidak ada yang terlewat.",
      contohSoal: {
        soal: "Tentukan jumlah isomer struktur alkena (tanpa sikloalkana) dengan rumus C₄H₈, lalu sebutkan isomer geometri yang mungkin.",
        jawaban: "Ada 3 isomer struktur, yaitu 1-butena, 2-butena, dan 2-metilpropena; 2-butena memiliki isomer cis dan trans.",
        pembahasan:
          "DoU C₄H₈ = (2×4 + 2 - 8)/2 = 1, sehingga molekul memiliki satu ikatan rangkap atau satu cincin; karena sikloalkana dikecualikan, hanya alkena yang dihitung. Rantai empat karbon memberi 1-butena dan 2-butena, sedangkan rantai bercabang memberi 2-metilpropena. Hanya 2-butena yang memiliki dua gugus berbeda pada setiap karbon ikatan rangkap sehingga memiliki pasangan cis-trans. Jebakan umum adalah menghitung sikloalkana atau melupakan isomer geometri.",
      },
    },
    "Reaksi substitusi dan adisi": {
      detail:
        "Alkana umumnya mengalami substitusi radikal bebas dengan bantuan cahaya atau panas, melalui tahap inisiasi, propagasi, dan terminasi, karena ikatannya jenuh. Alkena dan alkuna mengalami adisi elektrofilik: ikatan π dibuka dan dua gugus masuk, mengikuti aturan Markovnikov bahwa H terikat pada karbon yang sudah memiliki lebih banyak H, kecuali dengan HBr dan peroksida yang memberi hasil anti-Markovnikov. Pada turunan halogen alkana, substitusi nukleofilik berlangsung melalui SN1 (karbokation, laju bergantung substrat, racemisasi) atau SN2 (serangan langsung, inversi konfigurasi, bergantung pada nukleofil dan pelarut).\n\nKesalahan umum: membalik aturan Markovnikov, menganggap semua reaksi alkena adalah substitusi, serta memilih SN1 atau SN2 hanya dari kekuatan nukleofil. Strategi OSN: tentukan kelas substrat dan jenis pereaksi, gambar karbokation untuk menilai kestabilan dan kemungkinan penataan ulang, lalu prediksi produk mayor.",
      contohSoal: {
        soal: "Prediksikan produk utama adisi HBr pada propena (CH₃-CH=CH₂) tanpa peroksida dan dengan adanya peroksida.",
        jawaban: "Tanpa peroksida terbentuk 2-bromopropana; dengan peroksida terbentuk 1-bromopropana.",
        pembahasan:
          "Tanpa peroksida, adisi mengikuti aturan Markovnikov: H masuk ke C1 yang kaya H sehingga karbokation sekunder di C2 lebih stabil, lalu Br terikat di C2 menghasilkan 2-bromopropana. Dengan peroksida, mekanisme radikal memberi penambahan Br ke karbon terminal sehingga produknya 1-bromopropana (anti-Markovnikov). Jebakan umum adalah menempatkan Br pada karbon yang sama pada kedua kondisi, atau membalik stabilisasi karbokation.",
      },
    },
    "Eliminasi dan esterifikasi": {
      detail:
        "Eliminasi membentuk ikatan rangkap dengan melepaskan molekul kecil, misalnya dehidrasi alkohol dengan H₂SO₄ pekat dan pemanasan, atau dehidrohalogenasi halogen alkana dengan basa kuat. Mekanisme E2 berlangsung sekali jalan dan memerlukan posisi anti-periplanar, sedangkan E1 melalui karbokation; keduanya umumnya mengikuti aturan Zaitsev sehingga alkena lebih tersubstitusi menjadi produk mayor, kecuali basa berruah seperti t-BuOK yang memberi produk Hofmann. Esterifikasi Fischer mereaksikan asam karboksilat dengan alkohol memakai katalis asam dan bersifat reversibel, sehingga air harus dipisahkan agar kesetimbangan bergeser ke produk.\n\nKesalahan umum: memakai kondisi netral untuk esterifikasi, lupa bahwa reaksi reversibel, serta tidak mempertimbangkan persaingan substitusi versus eliminasi. Strategi OSN: hitung jumlah β-hidrogen untuk eliminasi, tentukan kondisi berupa basa kuat, panas, dan konsentrasi, lalu terapkan pergeseran kesetimbangan Le Chatelier pada esterifikasi.",
      contohSoal: {
        soal: "Sebanyak 46 g etanol (M = 46) direaksikan dengan 60 g asam asetat (M = 60) memakai katalis H₂SO₄. Jika rendemen esterifikasi 70%, hitung massa etil asetat yang diperoleh (M = 88).",
        jawaban: "61,6 g etil asetat.",
        pembahasan:
          "Mol etanol = 46/46 = 1 mol dan mol asam asetat = 60/60 = 1 mol, sehingga keduanya bereaksi habis dengan perbandingan 1 : 1. Hasil teoretis etil asetat = 1 mol × 88 g/mol = 88 g, lalu rendemen 70% memberi 0,70 × 88 = 61,6 g. Jebakan umum adalah menjumlahkan massa kedua pereaksi, memakai M air pada produk, atau lupa mengalikan rendemen karena reaksi dianggap berlangsung sempurna.",
      },
    },
  },
};
