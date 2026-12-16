// Penjelasan lengkap dan contoh soal untuk setiap konsep inti OSN SMA Astronomi.
// Kunci modul dan istilah harus sama persis dengan silabusSmaAstronomi.astronomi.
export const detailSmaAstronomi = {
  "tata-surya": {
    "Matahari dan anggota tata surya": {
      detail:
        "Matahari adalah bintang deret utama tipe G yang memuat sekitar 99,86% massa tata surya, sehingga hampir semua orbit benda lain ditentukan gravitasinya. Anggota tata surya meliputi delapan planet, planet katai (misalnya Ceres, Pluto, Eris), satelit alami, asteroid, komet, dan meteoroid. Sejak 2006, sebuah benda disebut planet katai bila mengorbit Matahari, cukup besar sehingga bentuknya mendekati bulat (kesetimbangan hidrostatik), tetapi belum membersihkan lingkungan orbitnya; klasifikasi tidak ditentukan hanya oleh ukuran.\n\nPada soal OSN, bedakan planet, planet katai, dan benda kecil dari kriteria dinamika orbit serta sifat fisiknya. Ingat bahwa asteroid umumnya berada di sabuk utama antara Mars dan Yupiter, komet berasal dari sabuk Kuiper atau awan Oort dan memiliki ekor saat mendekati Matahari, sedangkan meteoroid adalah benda kecil di ruang angkasa yang menjadi meteor saat memasuki atmosfer. Massa Matahari menjadi satuan penting: 1 M☉ ≈ 2,0 × 10³⁰ kg.",
      contohSoal: {
        soal: "Massa Yupiter sekitar 1,9 × 10²⁷ kg dan massa Matahari sekitar 2,0 × 10³⁰ kg. Berapa persen massa Matahari yang setara dengan massa Yupiter?",
        jawaban: "≈ 0,095%",
        pembahasan:
          "Rasio massa Yupiter terhadap Matahari adalah (1,9 × 10²⁷)/(2,0 × 10³⁰) = 0,95 × 10⁻³. Kalikan dengan 100% untuk memperoleh 0,095%. Jebakan umum adalah salah menghitung pangkat sepuluh atau mengira Yupiter menyamai Matahari karena merupakan planet terbesar; nyatanya seluruh massa planet jauh lebih kecil daripada massa Matahari.",
      },
    },
    "Orbit dan hukum Kepler": {
      detail:
        "Hukum I Kepler menyatakan orbit planet berbentuk elips dengan Matahari di salah satu fokus. Pada elips, jarak perihelion rp = a(1 − e) dan aphelion ra = a(1 + e), dengan a sumbu semi-mayor dan e eksentrisitas. Hukum II Kepler menyatakan garis hubung planet–Matahari menyapu luas sama dalam waktu sama, sehingga planet bergerak lebih cepat di dekat Matahari; untuk orbit elips berlaku rp·vp = ra·va. Hukum III Kepler menghubungkan periode P dan sumbu semi-mayor a melalui P² = a³ bila P dalam tahun dan a dalam AU, dengan asumsi massa planet diabaikan terhadap massa Matahari. Bentuk umumnya adalah P² = 4π²a³/[G(M + m)].\n\nSaat menyelesaikan soal, selalu cari dulu a = (rp + ra)/2, lalu gunakan P² = a³. Untuk membandingkan kecepatan di dua titik, pakai kekekalan momentum sudut atau hukum II, bukan rata-rata kecepatan. Kesalahan umum termasuk memakai diameter orbit sebagai a, menukar rp dan ra, atau lupa bahwa P² = a³ hanya berlaku untuk orbit mengelilingi Matahari dalam satuan surya. Untuk satelit planet, gunakan bentuk umum dengan massa pusat yang sesuai.",
      contohSoal: {
        soal: "Sebuah komet mengorbit Matahari dengan jarak perihelion 1 AU dan aphelion 9 AU. Tentukan periodenya dan perbandingan kecepatannya di perihelion terhadap aphelion.",
        jawaban: "P ≈ 11,2 tahun; vp/va = 9",
        pembahasan:
          "Sumbu semi-mayor a = (rp + ra)/2 = (1 + 9)/2 = 5 AU. Dengan hukum III Kepler, P = √(a³) = √125 ≈ 11,18 tahun. Kekekalan momentum sudut pada orbit elips memberi rp·vp = ra·va, sehingga vp/va = ra/rp = 9/1 = 9. Jebakan umum adalah mengira kecepatan sebanding dengan jarak atau memakai diameter 10 AU sebagai a.",
      },
    },
    "Fase dan elongasi": {
      detail:
        "Fase benda langit ditentukan oleh sudut fase α, yaitu sudut antara arah cahaya datang dari Matahari dan arah pandang pengamat. Fraksi bagian objek yang tampak terang adalah f = (1 + cos α)/2, sehingga α = 0° berarti purnama penuh (f = 1) dan α = 90° berarti setengah terang (f = 0,5). Elongasi ε adalah jarak sudut objek dari Matahari di langit. Planet dalam (Merkurius dan Venus) selalu dekat Matahari dan hanya tampak pada waktu subuh atau senja; elongasi maksimumnya mengikuti sin εmaks ≈ rplanet/rBumi untuk orbit lingkaran. Planet luar dapat berada pada oposisi (elongasi 180°) sehingga tampak hampir purnama.\n\nUntuk planet dalam, konfigurasi penting adalah elongasi barat/timur, konjungsi inferior (α ≈ 180°, fase sabit tipis), dan konjungsi superior (α ≈ 0°, purnama). Periode sinodis S antara dua konjungsi sejenis memenuhi 1/S = |1/P1 − 1/P2| untuk orbit searah. Kesalahan umum adalah mengira Venus selalu tampak purnama atau menyamakan elongasi dengan sudut fase; ingat bahwa pada elongasi maksimum planet dalam berada pada α = 90° sehingga tampak setengah terang.",
      contohSoal: {
        soal: "Dengan menganggap orbit Venus dan Bumi lingkaran, jari-jari orbit Venus 0,723 AU. Berapa elongasi maksimum Venus dari Matahari dan berapa fraksi fase terangnya saat itu?",
        jawaban: "εmaks ≈ 46,3°; fraksi terang ≈ 50%",
        pembahasan:
          "Pada elongasi maksimum, garis pandang dari Bumi menyinggung orbit Venus sehingga segitiga Bumi–Venus–Matahari siku-siku di Venus. Maka sin εmaks = rVenus/rBumi = 0,723, sehingga εmaks = arcsin(0,723) ≈ 46,3°. Karena sudut fase α = 90°, fraksi terang f = (1 + cos 90°)/2 = 0,5 atau 50%. Jebakan umum adalah memakai cos ε, padahal perbandingan jari-jari orbit muncul melalui sinus.",
      },
    },
    "Gerhana dan musim": {
      detail:
        "Gerhana Matahari terjadi saat Bulan berada di antara Matahari dan Bumi (fase Bulan Baru), sedangkan gerhana Bulan terjadi saat Bumi berada di antara Matahari dan Bulan (fase Bulan Purnama). Agar gerhana terjadi, ketiga benda harus hampir segaris dan Bulan berada dekat simpul orbitnya, karena bidang orbit Bulan miring sekitar 5,14° terhadap ekliptika. Gerhana Matahari dapat berupa total, sebagian, atau cincin tergantung ukuran sudut Bulan dan Matahari serta jarak Bumi–Bulan. Gerhana Bulan dapat total atau sebagian ketika Bulan masuk umbra Bumi; ada juga gerhana penumbra yang perubahan kecerahannya halus.\n\nMusim di Bumi terutama disebabkan kemiringan sumbu rotasi sekitar 23,44° terhadap bidang orbit, bukan perubahan jarak Bumi–Matahari. Kemiringan ini membuat deklinasi Matahari berubah antara −23,44° dan +23,44° sepanjang tahun, sehingga sudut datang cahaya dan lama siang berubah. Pada saat transit di meridian, ketinggian Matahari adalah h = 90° − |φ − δ|. Kesalahan umum adalah menyebut jarak Bumi–Matahari sebagai penyebab musim; justru Bumi berada dekat Matahari pada awal Januari, saat musim dingin di belahan utara.",
      contohSoal: {
        soal: "Seorang pengamat berada di lintang 40° LU. Pada solstis Juni, deklinasi Matahari +23,44°. Berapa ketinggian Matahari saat kulminasi (transit atas) di meridian?",
        jawaban: "h ≈ 73,4°",
        pembahasan:
          "Gunakan rumus ketinggian transit atas h = 90° − |φ − δ|. Substitusi φ = 40° dan δ = +23,44° memberi h = 90° − |40° − 23,44°| = 90° − 16,56° = 73,44° ≈ 73,4°. Jebakan umum adalah menjumlahkan sudut secara keliru atau mengira ketinggian maksimum selalu 90°; di lintang di luar daerah tropis Matahari tidak pernah tepat di zenith.",
      },
    },
    "Skala dan metode eksplorasi": {
      detail:
        "Satuan astronomi (AU) didefinisikan sebagai jarak rata-rata Bumi–Matahari, yaitu 1 AU = 1,496 × 10⁸ km ≈ 1,496 × 10¹¹ m; cahaya menempuh 1 AU dalam sekitar 8,3 menit. Untuk jarak antarbintang digunakan parsec (1 pc = 206.265 AU ≈ 3,086 × 10¹⁶ m ≈ 3,26 tahun cahaya) dan tahun cahaya. Radar menentukan jarak benda tata surya dari waktu tempuh pulang-pergi: d = cΔt/2. Transit planet ekstrasurya mengukur penurunan fluks sebesar (Rp/Rbintang)², sehingga radius planet dapat diperkirakan bila radius bintang diketahui. Spektroskopi memberi kecepatan radial dan komposisi atmosfer, sedangkan wahana dan pengamatan orbit memberi massa melalui hukum Kepler.\n\nPada soal OSN, perhatikan satuan dan faktor 2 pada radar. Transit hanya memberi rasio radius, bukan massa; massa planet biasanya dari metode kecepatan radial atau variasi waktu transit. Kesalahan umum adalah lupa mengubah AU ke meter, memakai diameter alih-alih jari-jari pada kedalaman transit, atau menganggap satu metode dapat menentukan semua sifat benda langit.",
      contohSoal: {
        soal: "Sinyal radar dipancarkan ke sebuah asteroid dan gema diterima kembali 600 s kemudian. Jika laju cahaya 3,0 × 10⁸ m/s dan 1 AU = 1,496 × 10¹¹ m, berapa jarak asteroid dalam km dan AU?",
        jawaban: "d = 9,0 × 10⁷ km ≈ 0,602 AU",
        pembahasan:
          "Sinyal menempuh jarak bolak-balik, sehingga d = cΔt/2 = (3,0 × 10⁸ × 600)/2 = 9,0 × 10¹⁰ m = 9,0 × 10⁷ km. Bagi dengan 1,496 × 10¹¹ m per AU menghasilkan 0,602 AU. Jebakan paling umum adalah lupa membagi dua karena menganggap 600 s sebagai waktu tempuh satu arah.",
      },
    },
  },
  "bintang": {
    "Warna dan spektrum": {
      detail:
        "Warna permukaan bintang ditentukan oleh suhu efektifnya sesuai hukum Wien, λmaks·T ≈ 2,90 × 10⁻³ m·K. Bintang panas memancarkan puncak spektrum pada panjang gelombang lebih pendek sehingga tampak biru, sedangkan bintang dingin tampak merah. Urutan kelas spektrum dari panas ke dingin adalah O, B, A, F, G, K, M, dengan suhu khas dari puluhan ribu kelvin hingga sekitar 3.000 K. Matahari adalah bintang tipe G2 dengan T ≈ 5.800 K dan puncak panjang gelombang sekitar 500 nm.\n\nSpektrum bintang juga memuat garis absorpsi yang memberi informasi unsur, tingkat ionisasi, tekanan/gravitasi permukaan, dan gerak radial melalui pergeseran Doppler Δλ/λ ≈ vr/c. Garis yang bergeser ke panjang gelombang lebih besar (redshift) menandakan menjauh, sedangkan blueshift menandakan mendekat. Kesalahan umum adalah mengira warna berkaitan dengan jarak atau komposisi saja, atau memakai hukum Wien dengan suhu dalam Celsius; suhu harus dalam kelvin dan λmaks dalam meter bila konstanta 2,90 × 10⁻³ m·K yang dipakai.",
      contohSoal: {
        soal: "Puncak spektrum sebuah bintang teramati pada panjang gelombang 290 nm. Berapa suhu efektif bintang tersebut?",
        jawaban: "T ≈ 1,0 × 10⁴ K",
        pembahasan:
          "Gunakan hukum Wien T = (2,90 × 10⁻³ m·K)/λmaks. Karena 290 nm = 2,90 × 10⁻⁷ m, diperoleh T = (2,90 × 10⁻³)/(2,90 × 10⁻⁷) = 1,0 × 10⁴ K. Jebakan umum adalah lupa mengubah nanometer menjadi meter atau membalik perbandingan sehingga bintang menjadi lebih dingin saat λmaks mengecil; seharusnya panjang gelombang pendek berarti suhu tinggi.",
      },
    },
    "Luminositas dan magnitudo": {
      detail:
        "Luminositas L adalah daya total yang dipancarkan bintang, dengan satuan watt (L☉ ≈ 3,8 × 10²⁶ W). Fluks F yang diterima pengamat pada jarak d mengikuti F = L/(4πd²), sehingga luminositas sama tetapi jarak dua kali lebih jauh membuat fluks menjadi seperempatnya. Magnitudo adalah skala logaritmik terbalik: m1 − m2 = −2,5 log(F1/F2), sehingga selisih 5 magnitudo berarti perbandingan fluks 100 kali dan angka lebih kecil berarti lebih terang. Magnitudo tampak m diukur di Bumi, sedangkan magnitudo mutlak M adalah magnitudo jika bintang berada pada jarak 10 pc. Hubungannya adalah modulus jarak m − M = 5 log10(d) − 5 dengan d dalam parsec.\n\nPada soal, bedakan m dan M serta selalu periksa apakah Jarak dalam pc. Jika ada ekstingsi antarbintang A, rumus menjadi m − M = 5 log10(d) − 5 + A. Kesalahan umum adalah membalik tanda magnitudo atau memakai logaritma natural; gunakan logaritma basis 10. Ingat pula bahwa magnitudo mutlak dapat dihitung dari L melalui M = M☉ − 2,5 log(L/L☉) dengan M☉ ≈ 4,8.",
      contohSoal: {
        soal: "Sebuah bintang memiliki magnitudo tampak m = 10 dan berada pada jarak 100 pc tanpa ekstingsi. Berapa magnitudo mutlaknya?",
        jawaban: "M = 5",
        pembahasan:
          "Modulus jarak untuk d = 100 pc adalah m − M = 5 log10(100) − 5 = 5(2) − 5 = 5. Maka M = m − 5 = 10 − 5 = 5. Jebakan umum adalah salah menuliskan tanda pada −5 atau mengira bintang lebih jauh selalu memiliki M lebih besar; magnitudo mutlak adalah sifat intrinsik sehingga jarak hanya memengaruhi m.",
      },
    },
    "Diagram Hertzsprung–Russell": {
      detail:
        "Diagram Hertzsprung–Russell (H–R) memplot luminositas atau magnitudo mutlak terhadap suhu efektif (sumbu suhu biasanya dibalik: panas di kiri) atau warna/kelas spektrum. Deret utama adalah pita tempat bintang membakar hidrogen di inti, mencakup bintang panas terang (O/B) hingga dingin redup (M). Di luar deret utama terdapat raksasa merah dan superraksasa (terang tetapi dingin) serta katai putih (panas tetapi sangat redup karena radiusnya kecil). Untuk bintang deret utama berlaku pendekatan L/L☉ ≈ (M/M☉)^3,5 dan umur t ≈ 10¹⁰ (M/M☉)/(L/L☉) tahun ≈ 10¹⁰ (M/M☉)^−2,5 tahun.\n\nPosisi bintang pada diagram H–R tidak langsung menunjukkan jaraknya; diagram yang dipakai untuk bintang nyata membutuhkan luminositas intrinsik (dari jarak dan magnitudo tampak) atau suhu dari spektrum/warna. Bintang yang tampak terang di langit bisa berupa bintang deret utama panas yang dekat atau raksasa dingin yang jauh. Kesalahan umum adalah mengira semua bintang merah pasti redup, atau mengira katai putih dingin; katai putih justru panas tetapi berradius sangat kecil.",
      contohSoal: {
        soal: "Sebuah bintang deret utama bermassa 10 M☉ memiliki luminositas sekitar 10³·⁵ L☉. Perkirakan umur deret utamanya dengan umur Matahari 10¹⁰ tahun.",
        jawaban: "t ≈ 3,2 × 10⁷ tahun",
        pembahasan:
          "L/L☉ = 10^3,5 ≈ 3,16 × 10³. Maka t/t☉ ≈ (M/M☉)/(L/L☉) = 10/(3,16 × 10³) ≈ 3,16 × 10⁻³. Dengan t☉ = 10¹⁰ tahun, diperoleh t ≈ 3,16 × 10⁷ tahun. Jebakan umum adalah mengira bintang lebih masif hidup lebih lama karena bahan bakarnya lebih banyak; laju pembakarannya jauh lebih cepat sehingga umurnya lebih pendek.",
      },
    },
    "Keseimbangan dan sumber energi": {
      detail:
        "Bintang yang stabil berada dalam keseimbangan hidrostatik: gradien tekanan ke luar mengimbangi gaya gravitasi ke dalam, dP/dr = −GM(r)ρ(r)/r². Kesetimbangan ini disertai keseimbangan termal atau virial, ketika energi yang hilang sebagai radiasi digantikan oleh sumber energi inti. Pada bintang deret utama, fusi hidrogen menjadi helium terjadi di inti bersuhu sekitar 1,5 × 10⁷ K untuk Matahari melalui rantai proton–proton, sedangkan bintang yang lebih masif dan panas menggunakan siklus CNO. Sekitar 0,7% massa yang bereaksi berubah menjadi energi menurut E = Δm c², sehingga defek massa menjadi sumber luminositas bintang.\n\nLaju kehilangan massa akibat radiasi Matahari adalah dm/dt = L/c², yang untuk L = 3,8 × 10²⁶ W hanya sekitar 4,2 × 10⁹ kg/s. Massa awal bintang sangat menentukan suhu inti, laju fusi, luminositas, dan lintasan evolusinya; kehilangan massa melalui angin bintang juga penting untuk bintang masif. Kesalahan umum adalah mengira fusi membakar hidrogen dengan oksigen atau bahwa tekanan bintang berasal dari tekanan gas saja tanpa memperhitungkan gravitasi; keseimbangan berarti kedua gaya saling mengimbangi.",
      contohSoal: {
        soal: "Luminositas Matahari sekitar 3,8 × 10²⁶ W dan c = 3,0 × 10⁸ m/s. Berapa massa yang berubah menjadi energi setiap detik di Matahari?",
        jawaban: "≈ 4,2 × 10⁹ kg/s",
        pembahasan:
          "Dari E = mc², daya radiasi L = (dm/dt)c², sehingga dm/dt = L/c². Hitung kuadrat c: (3,0 × 10⁸)² = 9,0 × 10¹⁶ m²/s². Maka dm/dt = (3,8 × 10²⁶)/(9,0 × 10¹⁶) ≈ 4,2 × 10⁹ kg/s. Jebakan umum adalah membagi dengan c, bukan c², atau mengira seluruh massa Matahari hilang setiap detik; angka ini hanya sekitar 4 juta ton per detik dibandingkan massa Matahari yang sangat besar.",
      },
    },
    "Tahap akhir bintang": {
      detail:
        "Bintang bermassa rendah dan menengah (di bawah sekitar 8 M☉) setelah menghabiskan hidrogen inti akan mengembang menjadi raksasa merah, lalu melepaskan selubungnya sebagai nebula planet dan menyisakan katai putih yang terutama terdiri atas karbon–oksigen. Katai putih tidak lagi mengalami fusi dan hanya mendingin perlahan; massanya dibatasi oleh batas Chandrasekhar sekitar 1,4 M☉ karena tekanan degenerasi elektron. Bintang yang lebih masif dapat menjalani fusi lanjutan sampai besi, lalu meledak sebagai supernova tipe II dan meninggalkan bintang neutron (radius sekitar 10–20 km) atau lubang hitam jika massa sisa cukup besar. Sistem biner dengan katai putih yang menyerap massa dapat menghasilkan supernova tipe Ia, yang penting sebagai lilin standar.\n\nLubang hitam memiliki radius Schwarzschild Rs = 2GM/c², sekitar 3 km per massa Matahari. Pada soal, cocokkan massa awal dengan produk akhir: bintang mirip Matahari berakhir sebagai katai putih, sedangkan bintang masif berakhir sebagai bintang neutron atau lubang hitam. Kesalahan umum adalah mengira Matahari akan meledak sebagai supernova atau mengira katai putih masih memancarkan energi fusi.",
      contohSoal: {
        soal: "Berapa radius Schwarzschild lubang hitam bermassa 10 M☉? Gunakan G = 6,67 × 10⁻¹¹ N·m²/kg², c = 3,0 × 10⁸ m/s, dan 1 M☉ = 1,99 × 10³⁰ kg.",
        jawaban: "Rs ≈ 29,5 km",
        pembahasan:
          "Gunakan Rs = 2GM/c². Massa 10 M☉ = 1,99 × 10³¹ kg, sehingga 2GM = 2 × 6,67 × 10⁻¹¹ × 1,99 × 10³¹ ≈ 2,65 × 10²¹ m³/s². Bagi dengan c² = 9,0 × 10¹⁶ m²/s² menghasilkan 2,95 × 10⁴ m = 29,5 km. Jebakan umum adalah lupa faktor 2 pada rumus atau salah mengonversi satuan M☉ ke kg.",
      },
    },
  },
  "galaksi": {
    "Struktur Bima Sakti": {
      detail:
        "Bima Sakti adalah galaksi spiral berbatang (tipe SBbc) dengan diameter cakram sekitar 100.000 tahun cahaya atau 30 kpc. Strukturnya meliputi tonjolan pusat berisi bintang tua, cakram tipis dan tebal yang kaya gas, debu, dan bintang muda, lengan spiral tempat pembentukan bintang aktif, serta halo berisi bintang tua dan gugus bola. Pusat galaksi diarahkan ke rasi Sagittarius dan mengandung lubang hitam supermasif Sagittarius A* dengan massa sekitar 4,3 × 10⁶ M☉. Tata Surya berada di cakram, sekitar 8 kpc dari pusat, dan mengorbit pusat galaksi dengan kecepatan sekitar 220 km/s dalam waktu sekitar 220–250 juta tahun.\n\nDebu antarbintang menyerap dan menghamburkan cahaya tampak, terutama ke arah pusat galaksi, sehingga pengamatan inframerah, radio (misalnya garis 21 cm hidrogen netral), dan sinar-X penting untuk memetakan struktur dan medan magnet. Kesalahan umum adalah mengira Bima Sakti berhenti di pita cahaya susu di langit atau bahwa Matahari berada di pusat galaksi; Matahari justru berada cukup jauh dari pusat dan bergerak mengelilinginya.",
      contohSoal: {
        soal: "Anggap Matahari mengorbit pusat Bima Sakti pada lintasan lingkaran berjari-jari 8 kpc dengan kecepatan 220 km/s. Berapa periode orbitnya? Gunakan 1 pc = 3,086 × 10¹⁶ m dan 1 tahun = 3,156 × 10⁷ s.",
        jawaban: "T ≈ 2,2 × 10⁸ tahun (≈ 220 juta tahun)",
        pembahasan:
          "Keliling orbit = 2πR = 2π(8 × 3,086 × 10¹⁹ m) ≈ 1,55 × 10²¹ m. Waktu tempuh T = keliling/v = (1,55 × 10²¹)/(2,2 × 10⁵ m/s) ≈ 7,05 × 10¹⁵ s. Bagi dengan 3,156 × 10⁷ s/tahun menghasilkan ≈ 2,23 × 10⁸ tahun. Jebakan umum adalah lupa mengubah kpc ke meter atau memakai diameter alih-alih jari-jari.",
      },
    },
    "Klasifikasi galaksi": {
      detail:
        "Klasifikasi morfologi Hubble membagi galaksi menjadi elips (E0–E7), lentikular (S0), spiral (Sa–Sc), spiral berbatang (SBa–SBc), dan tak beraturan (Irr). Pada galaksi elips, angka n menunjukkan eliptisitas: n = 10(1 − b/a), dengan a dan b sumbu semimayor dan semiminor tampak; E0 tampak bulat, E7 paling lonjong. Spiral dicirikan oleh cakram, lengan spiral, dan porsi gas/bintang muda yang signifikan, sedangkan elips didominasi bintang tua dengan sedikit gas dingin. Klasifikasi ini bersifat morfologi dan dipengaruhi orientasi pandang serta efek debu, sehingga tidak dengan sendirinya menentukan usia tunggal atau sejarah evolusi galaksi.\n\nGalaksi tak beraturan seringkali kecil atau mengalami gangguan gravitasi dan kaya gas. Pada soal, gunakan ciri-ciri seperti lengan spiral, batang, dominasi warna merah/biru, dan rasio sumbu untuk menentukan tipe. Kesalahan umum adalah menganggap elips selalu lebih tua daripada spiral dalam arti mutlak, atau mengira galaksi lentikular memiliki lengan spiral yang jelas; S0 memiliki cakram tanpa lengan spiral yang menonjol.",
      contohSoal: {
        soal: "Sebuah galaksi elips tampak memiliki rasio sumbu minor terhadap sumbu mayor b/a = 0,5. Tentukan kelas morfologinya menurut skema Hubble.",
        jawaban: "E5",
        pembahasan:
          "Pada skema Hubble, kelas elips didefinisikan sebagai En dengan n = 10(1 − b/a). Substitusi b/a = 0,5 memberi n = 10(1 − 0,5) = 5, sehingga galaksi tergolong E5. Jebakan umum adalah mengira n = 10(b/a) atau lupa bahwa rasio yang dipakai adalah sumbu tampak; orientasi dan proyeksi dapat membuat galaksi elips intrinsik tampak berbeda.",
      },
    },
    "Kurva rotasi dan massa": {
      detail:
        "Kurva rotasi galaksi memplot kecepatan orbit bintang atau gas terhadap jarak dari pusat galaksi. Untuk distribusi massa simetris bola, kecepatan orbit melingkar memenuhi v² = GM(r)/r, dengan M(r) massa terkurung di dalam radius r. Jika seluruh massa terkonsentrasi di pusat, v akan menurun mengikuti v ∝ r⁻¹/² (kurva Keplerian). Pengamatan justru menunjukkan kurva rotasi tetap mendatar pada radius besar, artinya v hampir konstan sehingga M(r) = v²r/G bertambah proporsional terhadap r. Hal ini menjadi bukti adanya halo materi gelap yang tidak memancarkan cahaya dan massanya jauh melebihi massa baryonik yang terlihat.\n\nPada soal, gunakan v² = GM(r)/r untuk menghitung massa terkurung; ingat konversi kpc ke meter dan km/s ke m/s. Jika kurva datar, kerapatan rata-rata di dalam r menurun sekitar ρ ∝ r⁻². Kesalahan umum adalah mengira kurva datar berarti tidak ada gravitasi atau massa berhenti bertambah, atau memakai rumus massa total galaksi tanpa memperhatikan radius acuan.",
      contohSoal: {
        soal: "Sebuah galaksi memiliki kurva rotasi datar dengan v = 200 km/s pada radius r = 10 kpc. Perkirakan massa terkurung di dalam radius tersebut. Gunakan G = 6,674 × 10⁻¹¹ N·m²/kg², 1 kpc = 3,086 × 10¹⁹ m, dan 1 M☉ = 1,989 × 10³⁰ kg.",
        jawaban: "M(10 kpc) ≈ 9,3 × 10¹⁰ M☉",
        pembahasan:
          "Ubah satuan: v = 2,0 × 10⁵ m/s dan r = 10 × 3,086 × 10¹⁹ = 3,086 × 10²⁰ m. Maka M = v²r/G = (2,0 × 10⁵)² × (3,086 × 10²⁰)/(6,674 × 10⁻¹¹) ≈ 1,85 × 10⁴¹ kg. Bagi dengan 1,989 × 10³⁰ kg/M☉ menghasilkan ≈ 9,3 × 10¹⁰ M☉. Jebakan umum adalah lupa mengonversi km/s ke m/s sehingga massa meleset beberapa orde besaran.",
      },
    },
    "Pergeseran merah": {
      detail:
        "Pergeseran merah z didefinisikan dari pergeseran panjang gelombang garis spektrum: z = (λteramati − λlaboratorium)/λlaboratorium = Δλ/λ0. Untuk gerak radial nonrelativistik (z jauh lebih kecil dari 1), v ≈ cz, dengan z positif berarti menjauh (redshift) dan z negatif berarti mendekat (blueshift). Pada kecepatan mendekati laju cahaya, efek Doppler relativistik harus dipakai, yaitu 1 + z = √[(1 + β)/(1 − β)] untuk gerak radial dengan β = v/c. Pada skala kosmologis, redshift terutama disebabkan pemuaian ruang selama perjalanan cahaya, sehingga hubungannya adalah 1 + z = a(sekarang)/a(saat dipancarkan) dan v = cz bukan kecepatan fisis galaksi yang tepat untuk z besar.\n\nPada soal, bedakan redshift Doppler akibat gerak peculiar dan redshift kosmologis; untuk z kecil keduanya memberi angka mirip. Kesalahan umum adalah memakai v = cz untuk z orde 1 atau lebih, atau lupa bahwa λ0 harus panjang gelombang laboratorium unsur yang sama. Selalu periksa apakah data yang diberikan dalam nanometer atau angstrom dan konsistenkan satuannya.",
      contohSoal: {
        soal: "Garis Hα dengan panjang gelombang laboratorium 656,3 nm teramati pada 662,9 nm dalam spektrum sebuah galaksi. Tentukan redshift dan perkiraan kecepatan resesinya (c = 3,0 × 10⁵ km/s).",
        jawaban: "z ≈ 0,010; v ≈ 3,0 × 10³ km/s menjauh",
        pembahasan:
          "Hitung Δλ = 662,9 − 656,3 = 6,6 nm, lalu z = 6,6/656,3 ≈ 0,01006. Karena z << 1, gunakan pendekatan nonrelativistik v ≈ cz = 0,01006 × 3,0 × 10⁵ ≈ 3,0 × 10³ km/s. Nilai z positif menandakan galaksi menjauh. Jebakan umum adalah membagi Δλ dengan λteramati, bukan λlaboratorium, atau lupa mengubah persentase z menjadi kecepatan dengan faktor c.",
      },
    },
    "Jarak galaksi": {
      detail:
        "Tangga jarak kosmik adalah rangkaian metode yang saling mengkalibrasi. Paralaks bintang (d = 1/p) menjadi dasar untuk jarak terdekat; bintang variabel Cepheid memiliki relasi periode–luminositas sehingga dapat berfungsi sebagai lilin standar pada galaksi terdekat; supernova tipe Ia yang seragam menjadi lilin standar hingga jarak kosmologis; metode lain meliputi Tully–Fisher untuk galaksi spiral, gugus bola, dan hukum Hubble v = H0d untuk skala sangat jauh. Setiap metode hanya berlaku pada rentang jarak tertentu dan memiliki ketidakpastian sistematik, misalnya ekstingsi debu atau kalibrasi titik nol.\n\nUntuk lilin standar, jarak dihitung dari modulus jarak m − M = 5 log10(d) − 5 setelah mengoreksi ekstingsi. Aturan penting: makin dekat, makin kecil ketidakpastian acak tetapi metode harus dikalibrasi lokal; makin jauh, metode harus cukup terang tetapi dipengaruhi evolusi dan efek kosmologis. Kesalahan umum adalah mengira jarak galaksi diukur dengan paralaks langsung atau mengabaikan koreksi ekstingsi saat memakai Cepheid dan supernova.",
      contohSoal: {
        soal: "Sebuah Cepheid dalam galaksi lain teramati dengan magnitudo tampak m = 20 dan magnitudo mutlak rata-rata M = −5 (setelah koreksi ekstingsi). Berapa jarak galaksi tersebut dalam Mpc?",
        jawaban: "d = 1,0 Mpc",
        pembahasan:
          "Modulus jarak: m − M = 20 − (−5) = 25. Gunakan 25 = 5 log10(d) − 5, sehingga 5 log10(d) = 30 dan log10(d) = 6. Maka d = 10⁶ pc = 1,0 Mpc. Jebakan umum adalah salah memasukkan tanda M negatif atau lupa bahwa hasil d dalam parsec, sehingga perlu dibagi 10⁶ untuk memperoleh Mpc.",
      },
    },
  },
  "kosmologi": {
    "Pengembangan alam semesta": {
      detail:
        "Pengamatan menunjukkan galaksi-galaksi jauh umumnya menjauh dengan kecepatan resesi yang sebanding jarak, v ≈ H0d (hukum Hubble–Lemaître), dengan H0 ≈ 70 km s⁻¹ Mpc⁻¹. Pada skala besar alam semesta homogen dan isotropik; pemuaian ruang tidak memiliki pusat ledakan, melainkan setiap jarak antargalaksi yang tidak terikat gravitasi bertambah menurut faktor skala a(t). Karena ruang yang sama memuai, semua pengamat serupa melihat galaksi lain menjauh. Sistem yang terikat gravitasi seperti galaksi, gugus, dan tata surya tidak ikut memuai. Bukti utama meliputi redshift galaksi, radiasi latar gelombang mikro kosmik, kelimpahan unsur ringan, dan struktur skala besar.\n\nPada soal, gunakan v = H0d hanya untuk redshift kecil, dan perhatikan satuan: bila H0 dalam km s⁻¹ Mpc⁻¹ maka d harus dalam Mpc agar v dalam km/s. Kesalahan umum adalah mengira Bumi atau pusat galaksi tertentu merupakan pusat alam semesta, atau membayangkan galaksi bergerak menembus ruang yang diam; yang memuai adalah metrik ruang itu sendiri.",
      contohSoal: {
        soal: "Dengan H0 = 70 km s⁻¹ Mpc⁻¹, berapa kecepatan resesi sebuah galaksi yang berjarak 200 Mpc menurut pendekatan Hubble?",
        jawaban: "v ≈ 1,4 × 10⁴ km/s",
        pembahasan:
          "Gunakan v ≈ H0d = (70 km s⁻¹ Mpc⁻¹)(200 Mpc) = 14.000 km/s = 1,4 × 10⁴ km/s. Satuan Mpc saling menghapus sehingga hasilnya langsung dalam km/s. Jebakan umum adalah mengira galaksi yang lebih jauh bergerak lebih lambat atau lupa bahwa pada jarak sangat besar hubungan linear perlu diganti model kosmologis lengkap.",
      },
    },
    "Radiasi latar kosmik": {
      detail:
        "Radiasi latar gelombang mikro kosmik (CMB) adalah sisa radiasi panas dari alam semesta awal yang terlihat hampir seragam di seluruh langit. Spektrumnya sangat mendekati benda hitam sempurna dengan suhu T0 = 2,725 K, sehingga puncak panjang gelombangnya menurut hukum Wien berada sekitar λmaks = (2,90 × 10⁻³)/(2,725) ≈ 1,06 mm. CMB awalnya dipancarkan saat rekombinasi, ketika elektron dan proton bergabung menjadi atom hidrogen pada zaman sekitar 380.000 tahun setelah Big Bang dan suhu sekitar 3.000 K; sejak itu panjang gelombangnya teregang oleh ekspansi sehingga menjadi radio/mikro. Anisotropi suhunya hanya sekitar seperseratus ribu (ΔT/T ≈ 10⁻⁵) dan menjadi benih struktur skala besar.\n\nPada soal, hubungan suhu dan redshift adalah T = T0(1 + z); untuk z ≈ 1090, T ≈ 2,725 × 1090 ≈ 2.970 K, cocok dengan suhu rekombinasi. Kesalahan umum adalah mengira CMB berasal dari bintang atau Matahari, atau mengira CMB adalah cahaya tampak saat ini; redshift kosmologis telah menggesernya ke panjang gelombang milimeter.",
      contohSoal: {
        soal: "Untuk z = 1089, berapa suhu CMB saat cahaya tersebut dipancarkan? Gunakan T0 = 2,725 K.",
        jawaban: "T ≈ 2,97 × 10³ K",
        pembahasan:
          "Suhu CMB berskala sesuai T = T0(1 + z). Substitusi memberi T = 2,725 × (1 + 1089) = 2,725 × 1090 ≈ 2,97 × 10³ K. Suhu ini mendekati suhu rekombinasi ketika alam semesta menjadi transparan terhadap radiasi. Jebakan umum adalah memakai T = T0·z saja dan lupa faktor (1 + z), atau mengira suhu CMB saat ini juga sekitar 3.000 K.",
      },
    },
    "Nukleosintesis awal": {
      detail:
        "Nukleosintesis Big Bang berlangsung pada menit-menit pertama alam semesta (kira-kira detik pertama hingga 20 menit), ketika suhu turun dari sekitar 10¹⁰ K ke 10⁹ K. Proton dan neutron sempat berada dalam kesetimbangan lemah; setelah pendinginan cukup, deuterium terbentuk dan menjadi jembatan menuju helium-4, disertai sedikit deuterium, helium-3, dan litium-7. Sintesis berhenti ketika suhu dan kerapatan turun sehingga reaksi tidak lagi berlanjut secara efisien. Model memprediksi sekitar 75% massa hidrogen dan 25% massa helium-4, dengan D/H sekitar 2,5 × 10⁻⁵; hasil ini sangat sensitif terhadap kerapatan baryonik alam semesta dan cocok dengan nilai yang disimpulkan dari CMB.\n\nUnsur yang lebih berat dari helium sebagian besar dibentuk di dalam bintang dan supernova. Pada soal, jika diketahui rasio jumlah inti n(He)/n(H), hitung fraksi massa helium sebagai 4n(He)/[4n(He) + 1·n(H)], bukan sekadar perbandingan jumlah. Kesalahan umum adalah mengira semua unsur terbentuk saat Big Bang atau menganggap helium-4 terbentuk langsung tanpa perantara deuterium.",
      contohSoal: {
        soal: "Misalkan pada materi primordial jumlah inti helium-4 dibandingkan jumlah inti hidrogen adalah n(He)/n(H) = 1/12. Berapa fraksi massa helium-4 tersebut?",
        jawaban: "Y ≈ 0,25 atau 25%",
        pembahasan:
          "Setiap inti He-4 bermassa sekitar 4 satuan massa atom, sedangkan H sekitar 1. Untuk 1 inti He dan 12 inti H, massa He ≈ 4 dan massa H ≈ 12, sehingga fraksi massa Y = 4/(4 + 12) = 4/16 = 0,25 atau 25%. Jebakan umum adalah menjawab 1/(1 + 12) ≈ 7,7% karena lupa bahwa helium-4 empat kali lebih masif daripada hidrogen.",
      },
    },
    "Materi dan energi kosmik": {
      detail:
        "Model kosmologi standar ΛCDM menggambarkan alam semesta datar yang komposisinya didominasi energi gelap dan materi gelap, dengan materi baryonik hanya sebagian kecil. Parameter kerapatan relatif terhadap kerapatan kritis ρc = 3H²/(8πG) kira-kira Ωb ≈ 0,05, Ωmateri gelap ≈ 0,265, Ωm ≈ 0,315, dan ΩΛ ≈ 0,685; kontribusi radiasi saat ini sangat kecil (Ωrad ≈ 5 × 10⁻⁵). Materi baryonik adalah proton, neutron, dan elektron yang membentuk bintang, gas, serta planet; materi gelap tidak memancarkan cahaya tetapi terdeteksi dari kurva rotasi galaksi, lensa gravitasi, dan CMB; energi gelap diwujudkan sebagai konstanta kosmologis yang menyebabkan ekspansi dipercepat.\n\nNilai parameter kosmologi diperoleh dengan menggabungkan CMB, supernova tipe Ia, dan survei struktur skala besar, bukan dari satu pengukuran. Untuk H0 = 70 km s⁻¹ Mpc⁻¹, ρc ≈ 9,2 × 10⁻²⁷ kg/m³, setara sekitar 5,5 massa proton per meter kubik. Kesalahan umum adalah mengira materi gelap sama dengan lubang hitam atau gas gelap biasa, atau mengira Ω menyatakan massa total dalam satuan kg.",
      contohSoal: {
        soal: "Dengan H0 = 70 km s⁻¹ Mpc⁻¹, hitung kerapatan kritis alam semesta. Gunakan 1 Mpc = 3,086 × 10²² m, G = 6,674 × 10⁻¹¹ N·m²/kg², dan π ≈ 3,1416.",
        jawaban: "ρc ≈ 9,2 × 10⁻²⁷ kg/m³",
        pembahasan:
          "Ubah H0: H0 = 70 × 1000/(3,086 × 10²²) ≈ 2,268 × 10⁻¹⁸ s⁻¹. Maka H0² ≈ 5,145 × 10⁻³⁶ s⁻². Gunakan ρc = 3H0²/(8πG) = [3 × 5,145 × 10⁻³⁶]/[8 × 3,1416 × 6,674 × 10⁻¹¹] ≈ 9,2 × 10⁻²⁷ kg/m³. Jebakan umum adalah lupa mengonversi Mpc ke meter atau km ke meter, sehingga satuan H0 tidak konsisten.",
      },
    },
    "Skala dan umur kosmik": {
      detail:
        "Faktor skala a(t) menyatakan perubahan relatif jarak kosmik; biasanya a(sekarang) = 1. Panjang gelombang cahaya yang dipancarkan pada saat aemit dan diamati sekarang memenuhi 1 + z = a(sekarang)/aemit, sehingga semakin besar redshift semakin awal cahaya dipancarkan. Laju ekspansi Hubble didefinisikan H = adot/a dan bernilai H0 saat ini. Waktu Hubble tH = 1/H0 adalah skala waktu karakteristik ekspansi sekarang; untuk H0 = 70 km s⁻¹ Mpc⁻¹, tH ≈ 14,0 miliar tahun.\n\ntH bukan umur alam semesta yang tepat karena H berubah sepanjang sejarah. Pada model materi saja (Ωm = 1) umur alam semesta adalah 2/(3H0) ≈ 9,3 miliar tahun, sedangkan pada model ΛCDM dengan energi gelap yang mempercepat ekspansi, umur sebenarnya sekitar 13,8 miliar tahun, sedikit lebih muda daripada tH. Kesalahan umum adalah menyamakan tH dengan umur alam semesta atau lupa konversi satuan H0 sebelum menghitung 1/H0.",
      contohSoal: {
        soal: "Jika H0 = 70 km s⁻¹ Mpc⁻¹, berapa waktu Hubble tH = 1/H0 dalam miliar tahun? Gunakan 1 Mpc = 3,086 × 10¹⁹ km dan 1 tahun = 3,156 × 10⁷ s.",
        jawaban: "tH ≈ 14,0 miliar tahun",
        pembahasan:
          "Ubah H0 menjadi s⁻¹: H0 = 70/(3,086 × 10¹⁹) ≈ 2,268 × 10⁻¹⁸ s⁻¹. Maka tH = 1/H0 ≈ 4,41 × 10¹⁷ s. Bagi dengan 3,156 × 10⁷ s/tahun memberi ≈ 1,40 × 10¹⁰ tahun = 14,0 miliar tahun. Jebakan umum adalah langsung membalik angka 70 tanpa konversi satuan, atau menganggap tH pasti sama dengan umur alam semesta 13,8 miliar tahun.",
      },
    },
  },
  "mekanika-langit": {
    "Koordinat bola langit": {
      detail:
        "Sistem koordinat ekuator menggunakan asensio rekta (RA) dan deklinasi (δ). RA diukur dari titik Aries ke arah timur sepanjang ekuator langit, dinyatakan dalam jam, menit, detik, dengan 24 jam = 360° dan 1 jam = 15°. Deklinasi diukur dari ekuator langit, positif ke utara hingga +90° dan negatif ke selatan hingga −90°. Sistem horizon menggunakan azimut (A, diukur dari utara ke arah timur) dan ketinggian (h, dari horizon ke zenith +90°), yang bergantung pada lintang pengamat φ dan waktu. Ekuator langit miring sekitar 23,44° terhadap ekliptika. Koordinat ekuator bintang hampir tetap dalam skala waktu manusia, walaupun perlahan berubah karena presesi.\n\nSaat transit di meridian, ketinggian benda langit adalah h = 90° − |φ − δ|. Benda sirkumpolar tidak pernah terbenam bila |δ| > 90° − |φ| untuk belahan yang sesuai. Kesalahan umum adalah menukar RA dan deklinasi, mengira ketinggian zenith sama dengan lintang pengamat untuk semua bintang, atau lupa bahwa azimut dan ketinggian berubah setiap saat akibat rotasi Bumi.",
      contohSoal: {
        soal: "Seorang pengamat berada di lintang 40° LU. Sebuah bintang berdeklinasi +50° sedang transit di meridian. Berapa ketinggian bintang tersebut dan apakah ia sirkumpolar?",
        jawaban: "h = 80°; ya, sirkumpolar karena δ > 50°",
        pembahasan:
          "Gunakan h = 90° − |φ − δ| = 90° − |40° − 50°| = 90° − 10° = 80°. Syarat sirkumpolar di belahan utara adalah δ > 90° − φ = 50°; karena δ = +50° tepat di batas (hampir menyinggung horizon utara), bintang berada di ambang sirkumpolar. Jebakan umum adalah memakai h = 90° − φ − δ tanpa nilai mutlak atau salah menentukan arah utara/selatan.",
      },
    },
    "Sudut jam dan waktu sideris": {
      detail:
        "Waktu sideris lokal (LST) mengukur sudut jam titik Aries dan merefleksikan orientasi rotasi Bumi terhadap bintang. Sudut jam H sebuah benda adalah jarak sudut dari meridian pengamat ke arah barat: H = LST − RA, dengan RA dan LST dalam satuan jam atau derajat. Karena Bumi berputar 360° per hari sideris penuh, 1 jam waktu setara 15° sudut. H = 0 saat benda transit di meridian (LST = RA); H negatif berarti benda di timur meridian (belum transit), H positif berarti di barat meridian (sudah transit). Satu hari sideris berdurasi sekitar 23 jam 56 menit 4 detik, lebih pendek daripada satu hari Matahari 24 jam.\n\nPada soal konversi, jumlahkan atau kurangi 24 jam bila LST − RA keluar dari rentang 0–24 jam, lalu ubah ke derajat dengan faktor 15°/jam. Kesalahan umum adalah membalik rumus menjadi RA − LST, memakai 24 jam sebagai hari sideris, atau mengira sudut jam tetap sama sepanjang malam padahal bertambah terus sekitar 15° per jam.",
      contohSoal: {
        soal: "Waktu sideris lokal saat pengamatan adalah 14 jam 30 menit dan RA sebuah bintang adalah 11 jam 00 menit. Tentukan sudut jam bintang tersebut dalam jam dan derajat serta posisinya terhadap meridian.",
        jawaban: "H = 3 jam 30 menit = 52,5° di barat meridian",
        pembahasan:
          "H = LST − RA = 14h30m − 11h00m = 3h30m = 3,5 jam. Kalikan dengan 15°/jam sehingga H = 3,5 × 15° = 52,5°. Karena H positif, bintang sudah melewati meridian dan berada di barat meridian. Jebakan umum adalah menghitung RA − LST sehingga tanda posisi terbalik, atau mengira 3,5 jam sama dengan 3,5° tanpa faktor konversi 15°.",
      },
    },
    "Gerak harian dan tahunan": {
      detail:
        "Gerak semu harian langit adalah akibat rotasi Bumi dari barat ke timur, sehingga benda langit tampak bergerak dari timur ke barat sekeliling sumbu langit dengan periode satu hari sideris. Akibat revolusi Bumi mengelilingi Matahari, Matahari tampak bergerak ke timur sepanjang ekliptika sekitar 1° per hari terhadap latar bintang. Karena kombinasi rotasi dan revolusi ini, hari Matahari (24 jam) lebih panjang sekitar 4 menit daripada hari sideris (23 jam 56 menit 4 detik), dan sebuah bintang terbit/bertransit sekitar 4 menit lebih awal setiap hari atau sekitar 2 jam lebih awal setiap bulan. Rasi yang tampak pada malam hari berubah sepanjang tahun.\n\nGerak tahunan ini berbeda dari gerak intrinsik bintang (proper motion) yang kecil untuk bintang jauh; presesi sumbu Bumi dengan periode sekitar 26.000 tahun juga menggeser koordinat bintang perlahan. Kesalahan umum adalah mengira bintang benar-benar berpindah rasi setiap bulan atau menyamakan hari sideris dengan hari Matahari; keduanya berbeda karena Bumi harus berotasi sekitar 1° tambahan agar Matahari kembali ke meridian.",
      contohSoal: {
        soal: "Sebuah bintang teramati transit di meridian pada pukul 21.00 waktu lokal malam ini. Kira-kira pukul berapa bintang tersebut transit 30 hari kemudian?",
        jawaban: "≈ pukul 19.00",
        pembahasan:
          "Dalam satu hari, transit bintang terjadi sekitar 4 menit lebih awal karena revolusi Bumi. Dalam 30 hari, pergeserannya sekitar 30 × 4 menit = 120 menit = 2 jam lebih awal. Maka transit berikutnya sekitar pukul 21.00 − 2 jam = 19.00. Jebakan umum adalah mengira bintang transit pada jam yang sama setiap malam atau mengalikan dengan 24 jam; gunakan laju sekitar 4 menit per hari atau 2 jam per bulan.",
      },
    },
    "Paralaks dan jarak": {
      detail:
        "Paralaks tahunan p adalah setengah sudut pergeseran semu posisi bintang terhadap latar jauh akibat perubahan posisi Bumi dalam orbitnya, dengan baseline 1 AU. Untuk sudut kecil, berlaku d(pc) = 1/p(arcsec), sehingga bintang dengan paralaks 1 detik busur berjarak 1 parsec. Satu parsec setara 206.265 AU ≈ 3,26 tahun cahaya ≈ 3,086 × 10¹⁶ m. Semakin jauh bintang, semakin kecil paralaksnya; misi Gaia mampu mengukur paralaks hingga orde 0,01 milidetik busur untuk bintang terdekat dan menengah. Paralaks juga dapat diukur untuk benda tata surya (paralaks diurnal) dengan baseline radius Bumi.\n\nPada soal, pastikan p dalam detik busur; bila diberikan milidetik busur, bagi dengan 1.000. Jarak dari paralaks hanya berlaku akurat untuk p kecil (pendekatan sudut kecil). Kesalahan umum adalah mengira bintang dengan paralaks besar lebih jauh, memakai diameter orbit Bumi sebagai baseline, atau mengira paralaks adalah ukuran fisik bintang.",
      contohSoal: {
        soal: "Sebuah bintang memiliki paralaks tahunan 0,05 detik busur. Berapa jaraknya dalam parsec dan tahun cahaya? Gunakan 1 pc = 3,26 tahun cahaya.",
        jawaban: "d = 20 pc ≈ 65,2 tahun cahaya",
        pembahasan:
          "Gunakan d(pc) = 1/p(arcsec) = 1/0,05 = 20 pc. Kalikan dengan 3,26 tahun cahaya/pc sehingga d ≈ 20 × 3,26 = 65,2 tahun cahaya. Jebakan umum adalah membalik rumus menjadi d = p sehingga bintang dianggap sangat dekat, atau lupa bahwa satuan p harus detik busur bukan derajat.",
      },
    },
    "Orbit dan hukum gravitasi": {
      detail:
        "Gravitasi Newton antara dua massa adalah F = GMm/r² dan berperan sebagai gaya sentripetal pada orbit. Untuk orbit lingkaran berjari-jari r, kecepatan orbit v = √(GM/r); untuk orbit elips dengan sumbu semi-mayor a, persamaan vis-viva memberi v² = GM(2/r − 1/a). Kecepatan lepas dari jarak r adalah vesc = √(2GM/r) = √2 kali kecepatan orbit lingkaran pada jarak itu. Energi mekanik total orbit terikat adalah E = −GMm/(2a) (negatif), sedangkan lintasan parabola/ hiperbola memiliki E ≥ 0. Hukum ketiga Kepler bentuk umum: P² = 4π²a³/[G(M + m)], dan gangguan gravitasi benda lain dapat menyebabkan presesi atau penyimpangan kecil dari elips sempurna.\n\nPada soal, tentukan dulu apakah yang ditanya kecepatan orbit lingkaran, kecepatan di titik tertentu orbit elips, atau kecepatan lepas; jangan tertukar antara vc dan vesc. Kesalahan umum adalah memakai jari-jari alih-alih sumbu semi-mayor pada vis-viva, lupa faktor 2 pada kecepatan lepas, atau menganggap energi orbit terikat positif.",
      contohSoal: {
        soal: "Dengan G = 6,674 × 10⁻¹¹ N·m²/kg², massa Bumi 5,972 × 10²⁴ kg, dan jari-jari Bumi 6,371 km, hitung kecepatan lepas dari permukaan Bumi.",
        jawaban: "vesc ≈ 11,2 km/s",
        pembahasan:
          "Gunakan vesc = √(2GM/R). Hitung 2GM/R = 2 × 6,674 × 10⁻¹¹ × 5,972 × 10²⁴/(6,371 × 10³) ≈ 1,251 × 10⁸ m²/s². Akar kuadratnya ≈ 1,119 × 10⁴ m/s = 11,2 km/s. Jebakan umum adalah lupa faktor 2 sehingga memperoleh kecepatan orbit lingkaran sekitar 7,9 km/s, atau memakai jari-jari dalam km tanpa konversi ke meter.",
      },
    },
  },
  "astrofisika": {
    "Cahaya sebagai foton dan gelombang": {
      detail:
        "Cahaya memiliki sifat gelombang dan partikel. Sebagai gelombang, frekuensi f, panjang gelombang λ, dan laju c ≈ 3,00 × 10⁸ m/s berhubungan melalui c = fλ. Sebagai foton, energi cahaya terkuantisasi E = hf = hc/λ, dengan konstanta Planck h = 6,626 × 10⁻³⁴ J·s; makin pendek panjang gelombang, makin besar energi foton. Nilai praktis yang sering dipakai: hc ≈ 1,986 × 10⁻²⁵ J·m atau E(eV) ≈ 1240/λ(nm), dengan 1 eV = 1,602 × 10⁻¹⁹ J. Foton juga memiliki momentum p = h/λ. Spektrum elektromagnetik meliputi radio, inframerah, cahaya tampak, ultraviolet, sinar-X, dan gamma; atmosfer Bumi terutama meneruskan cahaya tampak dan sebagian radio, sedangkan ultraviolet, sinar-X, dan gamma sebagian besar diserap.\n\nPada soal, perhatikan konversi nm ke m dan eV ke joule. Jebakan umum adalah mengira energi foton sebanding dengan panjang gelombang (seharusnya berbanding terbalik), atau memakai frekuensi alih-alih panjang gelombang tanpa konversi.",
      contohSoal: {
        soal: "Berapa energi satu foton dengan panjang gelombang 500 nm dalam joule dan elektronvolt? Gunakan h = 6,626 × 10⁻³⁴ J·s, c = 3,00 × 10⁸ m/s, dan 1 eV = 1,602 × 10⁻¹⁹ J.",
        jawaban: "E ≈ 3,98 × 10⁻¹⁹ J ≈ 2,48 eV",
        pembahasan:
          "Ubah λ = 500 nm = 5,00 × 10⁻⁷ m. Maka E = hc/λ = (6,626 × 10⁻³⁴ × 3,00 × 10⁸)/(5,00 × 10⁻⁷) ≈ 3,98 × 10⁻¹⁹ J. Bagi dengan 1,602 × 10⁻¹⁹ J/eV menghasilkan ≈ 2,48 eV, sesuai rumus praktis 1240/500 = 2,48 eV. Jebakan umum adalah lupa mengubah nanometer ke meter sehingga energi meleset 10⁹ kali.",
      },
    },
    "Spektroskopi": {
      detail:
        "Spektroskopi memisahkan cahaya berdasarkan panjang gelombang untuk memperoleh spektrum kontinu, emisi, atau absorpsi. Garis absorpsi gelap terbentuk saat cahaya dari sumber kontinu melewati gas yang lebih dingin dan menyerap foton pada panjang gelombang karakteristik unsur dan tingkat ionisasinya; garis emisi muncul saat gas panas memancarkan pada panjang gelombang yang sama. Garis hidrogen yang penting adalah deret Balmer, misalnya Hα 656,3 nm dan Hβ 486,1 nm. Pergeseran garis mengukur kecepatan radial melalui Δλ/λ0 ≈ vr/c untuk kecepatan nonrelativistik; redshift berarti menjauh. Pelebaran garis memberi informasi tentang rotasi, tekanan, suhu, atau gerak turbulen, sedangkan daya pisah spektrograf adalah R = λ/Δλ.\n\nPada soal, selalu bandingkan panjang gelombang teramati dengan nilai laboratorium unsur yang sama dan periksa tanda pergeseran. Kesalahan umum adalah memakai λteramati sebagai penyebut z, mengira garis spektrum hanya menunjukkan suhu, atau memakai pendekatan nonrelativistik untuk kecepatan yang mendekati c.",
      contohSoal: {
        soal: "Garis Hα (λ0 = 656,3 nm) dari sebuah bintang teramati pada 662,9 nm. Tentukan kecepatan radial bintang tersebut dan apakah menjauh atau mendekat (c = 3,0 × 10⁵ km/s).",
        jawaban: "vr ≈ 3,0 × 10³ km/s, menjauh",
        pembahasan:
          "Hitung Δλ = 662,9 − 656,3 = 6,6 nm. Maka z = Δλ/λ0 = 6,6/656,3 ≈ 0,01006. Untuk z kecil, vr ≈ cz = 0,01006 × 3,0 × 10⁵ ≈ 3,0 × 10³ km/s. Karena λteramati lebih panjang (redshift), bintang menjauh. Jebakan umum adalah membagi dengan λteramati atau salah tanda sehingga menyimpulkan bintang mendekat.",
      },
    },
    "Fotometri dan fluks": {
      detail:
        "Fotometri mengukur fluks atau kecerlangan benda langit pada pita panjang gelombang tertentu, misalnya sistem UBVRI atau pita lebar modern. Fluks adalah energi per satuan luas per waktu, dengan satuan W/m², dan untuk sumber isotropik F = L/(4πd²). Sistem magnitudo bersifat logaritmik: m1 − m2 = −2,5 log10(F1/F2), sehingga selisih 5 magnitudo berarti perbandingan fluks 100 kali dan 1 magnitudo sekitar 2,512 kali. Indeks warna seperti B − V adalah selisih magnitudo pada dua pita; nilai yang lebih kecil (lebih negatif) menunjukkan warna lebih biru dan suhu lebih tinggi. Ekstingsi antarbintang A_λ melemahkan serta memerahkan cahaya dan harus dikoreksi dengan fotometri standar atau kalibrasi instrumen.\n\nKesalahan umum adalah membalik tanda magnitudo (objek lebih terang memiliki m lebih kecil) atau mengira indeks warna bergantung pada jarak tanpa ekstingsi. Untuk mengukur perubahan fluks variabel atau transit, digunakan bintang pembanding dan kalibrasi bias, dark, serta flat.",
      contohSoal: {
        soal: "Bintang A memiliki fluks 100 kali lebih besar daripada bintang B pada pita yang sama. Berapa selisih magnitudonya dan bintang mana yang magnitudonya lebih kecil?",
        jawaban: "mA − mB = −5; bintang A lebih terang dan magnitudonya lebih kecil",
        pembahasan:
          "Gunakan m1 − m2 = −2,5 log10(F1/F2). Dengan F_A/F_B = 100, log10(100) = 2, sehingga m_A − m_B = −2,5 × 2 = −5. Artinya bintang A lebih terang 5 magnitudo dan angka magnitudonya lebih kecil 5 daripada bintang B. Jebakan umum adalah menjawab +5 atau mengira fluks 100 kali berarti magnitudo 100 kali lebih kecil; skala magnitudo bersifat logaritmik.",
      },
    },
    "Teleskop dan resolusi": {
      detail:
        "Teleskop berfungsi mengumpulkan cahaya dan membentuk bayangan; diameter objektif D menentukan luas pengumpul cahaya (sebanding D²) dan batas resolusi difraksi. Untuk apertur lingkaran ideal, batas resolusi Rayleigh adalah θ ≈ 1,22λ/D dalam radian, dengan λ panjang gelombang dan D diameter apertur. Makin besar D atau makin pendek λ, makin kecil θ sehingga detail sudut halus makin terpisah. Konversi ke detik busur: kalikan θ (radian) dengan 206.265. Resolusi teleskop di Bumi sering dibatasi seeing atmosfer sekitar 0,5–1″; teleskop antariksa atau optik adaptif dapat mendekati batas difraksi. Perbesaran okuler hanya memperbesar bayangan dan tidak menambah resolusi atau kecerlangan permukaan; interferometri dengan baseline panjang meningkatkan resolusi sudut.\n\nKesalahan umum adalah mengira diameter lebih besar hanya membuat perbesaran lebih tinggi, lupa mengonversi radian ke detik busur, atau memakai λ dalam nm tanpa mengubahnya ke meter.",
      contohSoal: {
        soal: "Teleskop berdiameter 10 cm mengamati pada panjang gelombang 550 nm. Berapa batas resolusi Rayleigh idealnya dalam detik busur? (1 rad = 206.265″)",
        jawaban: "θ ≈ 1,38″",
        pembahasan:
          "Ubah D = 0,10 m dan λ = 5,50 × 10⁻⁷ m. Maka θ = 1,22λ/D = (1,22 × 5,50 × 10⁻⁷)/0,10 ≈ 6,71 × 10⁻⁶ rad. Kalikan dengan 206.265″/rad menghasilkan ≈ 1,38″. Jebakan umum adalah memakai diameter dalam cm atau lupa faktor 1,22 untuk apertur bundar; perhatikan juga bahwa seeing nyata bisa lebih besar dari nilai ideal ini.",
      },
    },
    "Rancangan pengamatan dan galat": {
      detail:
        "Rancangan pengamatan yang baik memilih target, panjang gelombang, eksposur, dan instrumen sesuai tujuan. Sinyal fotometri dari sumber dan langit menjadi jumlah foton acak yang mengikuti statistik Poisson, sehingga derau acak berskala √N untuk N fotoelektron. Pada rezim source-limited, SNR = N/√N = √N, sehingga SNR bertambah hanya sebanding √t; untuk meningkatkan SNR sepuluh kali diperlukan waktu eksposur 100 kali lebih lama. Selain derau foton, terdapat derau baca detektor, arus gelap, derau langit latar, dan galat sistematik seperti kalibrasi atau ekstingsi. Kalibrasi bias, dark, dan flat, pengamatan bintang pembanding, pengulangan, serta pelaporan ketidakpastian penting untuk memisahkan sinyal dari bias dan memahami batas pengukuran.\n\nKesalahan umum adalah mengira SNR sebanding dengan waktu eksposur secara linear, mengira eksposur lebih lama dapat menghilangkan derau sistematik, atau melupakan koreksi langit yang mengurangi SNR untuk objek redup. Untuk pengukuran besaran turunan, rambatkan ketidakpastian dengan aturan yang sesuai, misalnya galat relatif berlipat untuk pangkat.",
      contohSoal: {
        soal: "Sebuah pengamatan fotometri dibatasi derau foton dari sumber. Jika eksposur awal memberi SNR = 20, berapa kali waktu eksposur harus dinaikkan agar SNR menjadi 100?",
        jawaban: "25 kali lebih lama",
        pembahasan:
          "Pada rezim source-limited, N ∝ t dan SNR ∝ √t, sehingga SNR₂/SNR₁ = √(t₂/t₁). Maka t₂/t₁ = (SNR₂/SNR₁)² = (100/20)² = 5² = 25. Jadi eksposur harus 25 kali lebih lama. Jebakan umum adalah menjawab 5 kali karena mengira SNR sebanding langsung dengan waktu, padahal derau Poisson juga bertambah.",
      },
    },
  },
};
