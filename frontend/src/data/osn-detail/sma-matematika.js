// Penjelasan lengkap + contoh soal untuk setiap konsep inti OSN SMA Matematika.
// Kunci objek mengikuti slug modul -> istilah poin pada silabusSmaIpa.matematika.
export const detailSmaMatematika = {
  aljabar: {
    "Persamaan dan pertidaksamaan": {
      detail:
        "Persamaan dan pertidaksamaan adalah fondasi aljabar OSN. Dua persamaan disebut ekuivalen bila himpunan penyelesaiannya sama; operasi yang aman adalah menambah atau mengurangi kedua ruas dengan bentuk yang sama, mengalikan dengan konstanta tak nol, dan menerapkan fungsi injektif pada domain yang tepat. Mengkuadratkan kedua ruas bukan operasi ekuivalen karena dapat memunculkan akar palsu, sehingga setiap kandidat wajib diuji ke persamaan asal. Pada pertidaksamaan, mengalikan atau membagi dengan bilangan negatif membalik tanda, sedangkan mengalikan dengan bentuk yang tandanya belum diketahui tidak boleh dilakukan.\n\nUntuk pertidaksamaan rasional, pindahkan semua suku ke satu ruas, faktorkan pembilang dan penyebut, lalu buat garis bilangan berisi titik nol dan titik yang membuat penyebut nol. Uji satu nilai pada setiap interval dan ingat bahwa titik penyebut selalu dikeluarkan dari himpunan penyelesaian. Pada bentuk akar, tetapkan syarat radikan tidak negatif dan ruas lainnya tidak negatif sebelum mengkuadratkan. Strategi umum OSN adalah menentukan domain lebih dahulu, memecah kasus tanda atau nilai mutlak, lalu memeriksa kembali setiap jawaban pada persamaan atau pertidaksamaan awal.",
      contohSoal: {
        soal: "Tentukan semua bilangan real x yang memenuhi √(x + 5) = x - 1.",
        jawaban: "x = 4.",
        pembahasan:
          "Kuadratkan kedua ruas: x + 5 = x² - 2x + 1, sehingga x² - 3x - 4 = 0 dan (x - 4)(x + 1) = 0. Syarat ruas kanan x - 1 ≥ 0 memberi x ≥ 1, jadi x = -1 langsung gugur; alternatifnya uji ke persamaan asal, √4 = 2 ≠ -2. Hanya x = 4 yang memenuhi karena √9 = 3. Jebakan utamanya adalah berhenti setelah mengkuadratkan tanpa memeriksa akar palsu.",
      },
    },
    "Fungsi kuadrat": {
      detail:
        "Fungsi kuadrat f(x) = ax² + bx + c dengan a ≠ 0 memiliki grafik parabola. Bentuk kanonik f(x) = a(x - h)² + k dengan h = -b/(2a) dan k = (4ac - b²)/(4a) langsung memberi titik puncak (h, k), sumbu simetri x = h, dan daerah hasil. Jika a > 0, nilai minimum k dan daerah hasil [k, ∞); jika a < 0, nilai maksimum k dan daerah hasil (-∞, k]. Diskriminan D = b² - 4ac menentukan banyak akar real: D > 0 dua akar berbeda, D = 0 akar kembar, D < 0 tidak ada akar real. Namun D < 0 tidak otomatis berarti f selalu positif; itu hanya berlaku bila a > 0.\n\nSifat simetri f(h + t) = f(h - t) sering memungkinkan menjumlahkan atau mengeliminasi parameter tanpa mencari akar. Untuk soal parameter seperti f(x) > 0 untuk semua x, syaratnya a > 0 dan D < 0; untuk f(x) ≥ 0 dipakai D ≤ 0. Soal posisi akar (keduanya positif, satu di kiri dan satu di kanan suatu bilangan) lebih aman diselesaikan dengan kombinasi jumlah dan hasil kali akar, tanda nilai f di titik tertentu, dan diskriminan. Kesalahan umum adalah tertukar tanda h, lupa syarat a ≠ 0, atau menyimpulkan tanda fungsi hanya dari diskriminan.",
      contohSoal: {
        soal: "Tentukan semua nilai m agar x² - 2mx + m + 2 > 0 untuk setiap bilangan real x.",
        jawaban: "-1 < m < 2.",
        pembahasan:
          "Karena koefisien x² positif, parabola terbuka ke atas dan selalu di atas sumbu-x tepat ketika diskriminan negatif. Hitung D = (-2m)² - 4(1)(m + 2) = 4m² - 4m - 8 = 4(m² - m - 2), lalu syarat D < 0 memberi m² - m - 2 < 0, yaitu (m - 2)(m + 1) < 0. Karena pertidaksamaan kuadrat ini negatif di antara akarnya, diperoleh -1 < m < 2. Jebakan: memakai D ≤ 0 akan keliru memasukkan nilai yang membuat fungsi menyentuh nol.",
      },
    },
    "Sistem persamaan": {
      detail:
        "Sistem persamaan OSN jarang diselesaikan dengan eliminasi buta; kuncinya mengenali struktur. Sistem simetris dalam x dan y dapat ditulis memakai p = x + y dan q = xy, sehingga persamaan berderajat tinggi berubah menjadi persamaan dalam p dan q. Untuk tiga variabel, gunakan jumlah, jumlah hasil kali pasangan, dan hasil kali ketiganya; ketiganya adalah koefisien polinomial yang akarnya x, y, dan z. Sistem homogen, yaitu semua suku berderajat sama, dapat diselesaikan dengan memisalkan y = tx atau membandingkan variabel, lalu menentukan rasio.\n\nSistem nonlinear juga dapat dipandang secara geometri: banyaknya solusi real sama dengan banyaknya titik potong kurva-kurvanya. Hindari membagi dengan variabel atau ekspresi yang mungkin nol karena solusi bisa hilang; faktorkan dan bahas kasus nol secara terpisah. Setelah memperoleh kandidat, substitusikan kembali ke semua persamaan asal untuk membuang solusi palsu. Strategi lain adalah menjumlahkan atau mengurangkan persamaan untuk membentuk kuadrat sempurna, atau memakai ketaksamaan untuk membatasi nilai variabel.",
      contohSoal: {
        soal: "Tentukan semua tripel bilangan real (x, y, z) yang memenuhi x + y + z = 6, x² + y² + z² = 14, dan xyz = 6.",
        jawaban: "Semua permutasi dari (1, 2, 3).",
        pembahasan:
          "Dari (x + y + z)² = x² + y² + z² + 2(xy + yz + zx) diperoleh 36 = 14 + 2(xy + yz + zx), sehingga xy + yz + zx = 11. Maka x, y, z adalah akar polinomial t³ - 6t² + 11t - 6 = 0. Faktorkan dengan mencoba t = 1: diperoleh (t - 1)(t - 2)(t - 3) = 0, jadi himpunan akarnya {1, 2, 3}. Karena sistem simetris, urutan bebas sehingga semua permutasi memenuhi. Jebakan: hanya menuliskan (1, 2, 3) dan melupakan lima permutasi lainnya.",
      },
    },
    "Polinomial dan Vieta": {
      detail:
        "Polinomial p(x) = a_n x^n + ... + a_0 dengan a_n ≠ 0 memiliki teorema sisa: sisa pembagian p(x) oleh (x - a) adalah p(a), dan (x - a) faktor p(x) tepat ketika p(a) = 0. Untuk pembagi berderajat lebih tinggi, tulis p(x) = q(x)d(x) + s(x) dengan derajat s kurang dari derajat d. Rumus Vieta menghubungkan akar dan koefisien: jumlah semua akar = -a_{n-1}/a_n, jumlah hasil kali dua akar = a_{n-2}/a_n, dan hasil kali semua akar = (-1)^n a_0/a_n. Tanda bergantian ini sumber kesalahan paling sering.\n\nEkspresi simetris akar, seperti jumlah kuadrat, jumlah pangkat tiga, atau Σ1/x_i, dihitung dari jumlah dan hasil kali tanpa mencari akar. Untuk soal yang memberi nilai p di beberapa titik, trik ampuh adalah membentuk q(x) = p(x) - g(x) dengan g polinomial sederhana yang cocok di titik-titik tersebut; akar q yang diketahui lalu menentukan q secara faktor. Jika koefisien bulat dan akar rasional, kandidat akar berbentuk pembagi a_0 dibagi pembagi a_n. Periksa multiplisitas akar dan jangan anggap semua akar real hanya karena soal menyebut akar.",
      contohSoal: {
        soal: "Polinomial monik p(x) berderajat 3 memenuhi p(1) = 1, p(2) = 4, dan p(3) = 9. Tentukan p(4).",
        jawaban: "22.",
        pembahasan:
          "Perhatikan bahwa nilai yang diberikan memenuhi p(k) = k² untuk k = 1, 2, 3. Definisikan q(x) = p(x) - x²; q berderajat 3, monik, dan memiliki akar 1, 2, 3, sehingga q(x) = (x - 1)(x - 2)(x - 3). Maka p(4) = 4² + (3)(2)(1) = 16 + 6 = 22. Jebakan: langsung menganggap p(x) = x², padahal p berderajat 3 sehingga masih ada suku yang hilang di tiga titik tersebut.",
      },
    },
    "Fungsi dan persamaan fungsional": {
      detail:
        "Persamaan fungsional meminta menentukan fungsi dari relasi yang berlaku untuk semua x dalam domain. Langkah pertama adalah mencatat domain dan mencari nilai khusus dengan substitusi x = 0, 1, -1, atau x sama dengan pasangannya. Relasi yang memuat f(x) dan f(1/x) atau f(-x) diselesaikan sebagai sistem: tulis persamaan untuk x dan untuk transformasinya, lalu eliminasi salah satu fungsi. Untuk relasi yang memuat f(x + y), f(xy), atau f(f(x)), tunjukkan sifat injektif atau surjektif bila diperlukan sebelum menyimpulkan bentuk fungsi.\n\nJangan langsung mengasumsikan f linear atau f(x) = cx; asumsi itu harus dibuktikan. Setelah memperoleh kandidat, selalu verifikasi ke persamaan asal karena manipulasi aljabar dapat memunculkan fungsi yang tidak memenuhi. Pada persamaan Cauchy f(x + y) = f(x) + f(y), tanpa syarat tambahan seperti kontinuitas, monotonisitas, atau keterbatasan di suatu interval, masih ada solusi patologis. Strategi OSN: cari nilai f(0) dan f(1), buktikan periodisitas atau injektivitas, lalu tentukan nilai yang diminta tanpa harus menemukan rumus umum.",
      contohSoal: {
        soal: "Fungsi f terdefinisi untuk x ≠ 0 dan memenuhi f(x) + 2f(1/x) = 3x untuk semua x ≠ 0. Tentukan f(2).",
        jawaban: "f(2) = -1.",
        pembahasan:
          "Substitusi x = 2 memberi f(2) + 2f(1/2) = 6. Substitusi x = 1/2 memberi f(1/2) + 2f(2) = 3/2. Kalikan persamaan kedua dengan 2: 2f(1/2) + 4f(2) = 3. Kurangkan persamaan pertama dari hasil ini: 3f(2) = 3 - 6 = -3, sehingga f(2) = -1. Jebakan: mengabaikan koefisien 2 pada f(1/x) atau hanya memakai satu substitusi sehingga sistem belum terselesaikan.",
      },
    },
  },
  geometri: {
    "Segitiga dan garis istimewa": {
      detail:
        "Segitiga memiliki empat titik istimewa utama. Titik berat adalah perpotongan garis berat dan membagi setiap garis berat dengan perbandingan 2 : 1 dari titik sudut, sehingga jarak titik berat ke titik sudut sama dengan dua pertiga panjang garis berat. Titik bagi adalah perpotongan garis bagi dan berjarak sama ke ketiga sisi; garis bagi dari titik sudut membagi sisi di hadapannya dengan perbandingan panjang dua sisi yang berdekatan. Titik pusat lingkaran luar berjarak sama ke ketiga titik sudut, sedangkan titik tinggi adalah perpotongan garis tinggi. Ketiga titik pusat luar, berat, dan tinggi segaris pada garis Euler.\n\nPanjang garis berat dari titik sudut A memenuhi m_a = ½√(2b² + 2c² - a²), dengan a sisi di hadapan A. Luas segitiga dapat dihitung dengan ½ab sin C atau rumus Heron L = √(s(s - a)(s - b)(s - c)). Kesalahan umum adalah memakai perbandingan 2 : 1 dari sisi, bukan dari titik sudut, atau menukar sisi yang bersesuaian pada rumus garis berat dan aturan sinus. Bila soal tampak rumit, letakkan segitiga pada koordinat atau gunakan vektor; banyak perbandingan panjang menjadi penjumlahan vektor yang mudah.",
      contohSoal: {
        soal: "Segitiga ABC memiliki AB = 13, AC = 15, dan BC = 14. Tentukan panjang garis berat dari titik A.",
        jawaban: "2√37.",
        pembahasan:
          "Gunakan m_a = ½√(2b² + 2c² - a²) dengan a = BC = 14, b = AC = 15, dan c = AB = 13. Maka m_a = ½√(2 × 225 + 2 × 169 - 196) = ½√(450 + 338 - 196) = ½√592. Karena 592 = 16 × 37, diperoleh m_a = ½ × 4√37 = 2√37. Jebakan: menukar a dengan sisi yang bersebelahan ke titik A sehingga suku yang dikurangkan salah.",
      },
    },
    Lingkaran: {
      detail:
        "Pada lingkaran, sudut pusat besarnya dua kali sudut keliling yang menghadap busur sama. Semua sudut keliling yang menghadap busur sama juga sama besar. Akibat pentingnya, segiempat tali busur memiliki jumlah sudut berhadapan 180°, dan sudut yang menghadap tali busur yang sama dari sisi berlawanan saling melengkapi. Garis singgung tegak lurus jari-jari di titik singgung, sedangkan sudut antara garis singgung dan tali busur sama dengan sudut keliling pada busur di sisi lain tali busur itu.\n\nPanjang tali busur yang berjarak d dari pusat berjari-jari r adalah 2√(r² - d²). Untuk dua tali busur yang berpotongan di dalam lingkaran berlaku hasil kali segmen sama, dan untuk titik di luar berlaku kuasa titik. Kesalahan umum adalah menggandakan sudut keliling yang salah, menganggap pusat selalu terletak pada tali busur, atau memakai diameter sebagai jari-jari. Strategi OSN: gambar busur yang dipakai, tandai sudut-sudut yang menghadap busur sama, lalu tambahkan garis bantu seperti diameter, jari-jari ke titik singgung, atau tali busur yang membentuk segiempat tali busur.",
      contohSoal: {
        soal: "ABCD adalah segiempat tali busur dengan ∠ABC = 110° dan ∠CAD = 30°. Tentukan besar ∠ACD.",
        jawaban: "80°.",
        pembahasan:
          "Karena ABCD siklik, sudut berhadapan saling melengkapi: ∠ADC = 180° - ∠ABC = 180° - 110° = 70°. Pada segitiga ACD, jumlah sudutnya 180°, sehingga ∠ACD = 180° - ∠CAD - ∠ADC = 180° - 30° - 70° = 80°. Jebakan: memakai 110° langsung sebagai sudut dalam segitiga ACD, padahal 110° adalah sudut di B yang berhadapan dengan ∠ADC.",
      },
    },
    "Kesebangunan dan perbandingan": {
      detail:
        "Dua segitiga sebangun bila sudut-sudutnya bersesuaian sama besar (AA), ketiga sisi sebanding (SSS), atau dua sisi sebanding dan sudut apitnya sama (SAS). Jika faktor skala liniernya k, maka perbandingan panjang sisi adalah k, perbandingan luas adalah k², dan perbandingan volume bangun ruang adalah k³. Kesalahan paling sering adalah memakai perbandingan sisi langsung untuk luas atau salah mencocokkan sisi yang bersesuaian karena gambar diputar atau dicerminkan.\n\nGaris sejajar di dalam segitiga menghasilkan segitiga kecil yang sebangun dengan segitiga besar, sehingga perbandingan panjang pada satu garis dapat dipindahkan ke garis lain. Pada trapesium, perpotongan diagonal membagi diagonal dengan perbandingan panjang sisi sejajar. Teorema Menelaus dan Ceva membantu soal kolinearitas dan konkurensi, sedangkan garis bagi memanfaatkan perbandingan sisi yang berdekatan. Strategi praktis: cari dua sudut yang sama, tuliskan perbandingan sisi dengan urutan titik sudut yang konsisten, lalu gunakan luas sebagai jembatan bila panjang sulit dihitung.",
      contohSoal: {
        soal: "Pada segitiga ABC, titik D terletak pada AB dan E pada AC dengan DE sejajar BC. Jika AD : DB = 2 : 3 dan luas segitiga ADE = 8, tentukan luas segitiga ABC.",
        jawaban: "50.",
        pembahasan:
          "Karena DE ∥ BC, segitiga ADE sebangun dengan ABC. Perbandingan sisi AD : AB = 2 : (2 + 3) = 2 : 5, sehingga faktor skala liniernya 2/5. Perbandingan luas adalah kuadrat faktor skala, yaitu 4/25. Maka luas ABC = 8 × 25/4 = 50. Jebakan: memakai 2/3 sebagai faktor skala, padahal AB adalah seluruh ruas 2 + 3 = 5 bagian.",
      },
    },
    "Kuasa titik": {
      detail:
        "Kuasa titik P terhadap lingkaran berpusat O dan berjari-jari r didefinisikan sebagai OP² - r². Jika P di luar lingkaran, kuasa bernilai positif dan sama dengan kuadrat panjang garis singgung dari P. Untuk sebarang garis potong yang melalui P dan memotong lingkaran di A lalu B, berlaku PA · PB = OP² - r², sehingga hasil kali itu tetap untuk semua garis potong. Jika P di dalam lingkaran, hasil kali segmen tetap sama tetapi bertanda negatif dalam definisi kuasa; panjangnya tetap dapat dihitung dengan PA · PB = r² - OP².\n\nSifat ini sangat efisien karena tidak memerlukan sudut. Untuk dua lingkaran, himpunan titik berkuasa sama adalah garis radikal, yang tegak lurus garis pusat; titik potong garis radikal dengan garis pusat membagi jarak pusat menurut selisih kuadrat jari-jari. Kesalahan umum adalah memakai jarak ke titik terjauh sebagai PA, menganggap PA · PB = PT² untuk P di dalam lingkaran, atau lupa bahwa garis singgung hanya ada dari titik di luar. Selalu identifikasi titik terdekat A dan terjauh B pada garis potong, lalu susun persamaan panjang ruas yang diminta.",
      contohSoal: {
        soal: "Dari titik P di luar lingkaran dibuat garis singgung PT dengan PT = 8. Garis potong melalui P memotong lingkaran berturut-turut di A dan B dengan PA = 4. Tentukan panjang AB.",
        jawaban: "12.",
        pembahasan:
          "Kuasa titik memberi PT² = PA · PB, sehingga 64 = 4 · PB dan PB = 16. Karena A berada di antara P dan B, AB = PB - PA = 16 - 4 = 12. Jebakan: menjawab 16 karena berhenti pada PB, padahal yang diminta adalah panjang tali busur AB di dalam lingkaran.",
      },
    },
    "Koordinat dan vektor": {
      detail:
        "Metode koordinat mengubah soal geometri menjadi aljabar: jarak dua titik memakai rumus Pythagoras, titik tengah adalah rata-rata koordinat, dan pembagian ruas dengan perbandingan m : n memakai rumus bagian. Vektor memungkinkan pembuktian kesejajaran (kelipatan skalar), ketegaklurusan (hasil kali titik nol), dan kolinearitas (determinan dua vektor nol). Luas segitiga dengan titik A, B, C adalah setengah nilai mutlak determinan vektor AB dan AC, atau setengah nilai mutlak jumlah silang koordinat (rumus shoelace).\n\nKesalahan umum meliputi membalik urutan pengurangan koordinat, lupa tanda mutlak pada luas, dan mencampur hasil kali titik dengan hasil kali silang. Pada soal OSN, memilih titik asal yang tepat, misalnya titik sudut siku-siku atau pusat lingkaran, dapat menyederhanakan bentuk aljabar secara drastis. Untuk bangun simetris, letakkan sumbu simetri pada sumbu koordinat. Setelah memperoleh jawaban aljabar, tafsirkan kembali dalam bahasa geometri dan periksa apakah hasilnya masuk akal, misalnya luas positif dan titik bagi berada di antara kedua ujung ruas.",
      contohSoal: {
        soal: "Diberikan titik A(1, 1), B(5, 3), dan C(3, 7). Tentukan luas segitiga ABC.",
        jawaban: "10.",
        pembahasan:
          "Vektor BA = A - B = (-4, -2) dan BC = C - B = (-2, 4). Hasil kali titiknya (-4)(-2) + (-2)(4) = 8 - 8 = 0, jadi AB tegak lurus BC dan segitiga siku-siku di B. Panjang BA = √20 dan BC = √20, sehingga luas = ½ × √20 × √20 = ½ × 20 = 10. Jebakan: memakai rumus determinan dengan urutan titik yang salah hingga tanda negatif, padahal luas harus diambil nilai mutlaknya.",
      },
    },
  },
  "teori-bilangan": {
    "Keterbagian dan faktor persekutuan": {
      detail:
        "Algoritma pembagian menyatakan setiap bilangan bulat a dapat ditulis a = bq + r dengan 0 ≤ r < |b|. Algoritma Euclid menghitung FPB melalui pembagian berulang: FPB(a, b) = FPB(b, r), dan berhenti saat sisa nol. Identitas Bezout menjamin adanya bilangan bulat x dan y sehingga ax + by = FPB(a, b); identitas ini sekaligus menjadi dasar mencari invers modulo. Hubungan FPB dan KPK adalah FPB(a, b) · KPK(a, b) = ab untuk a, b positif. Dua bilangan relatif prima berarti FPB-nya 1, dan setiap faktor persekutuan selalu membagi kombinasi linear apa pun.\n\nSifat pangkat yang sering muncul adalah FPB(a^m - 1, a^n - 1) = a^{FPB(m,n)} - 1. Kesalahan umum adalah memakai a^{min(m,n)} - 1 atau mengira FPB dari selisih pangkat sama dengan selisih FPB pangkatnya. Untuk membuktikan keterbagian, tulis bilangan dalam bentuk modulo atau faktorkan menjadi selisih kuadrat. Strategi OSN: cari kombinasi linear yang menghasilkan konstanta, gunakan algoritma Euclid untuk menurunkan derajat, dan manfaatkan bahwa setiap pembagi bersama juga membagi sisa pembagian.",
      contohSoal: {
        soal: "Tentukan FPB(2⁶⁰ - 1, 2⁴⁰ - 1).",
        jawaban: "2²⁰ - 1 = 1.048.575.",
        pembahasan:
          "Gunakan identitas FPB(a^m - 1, a^n - 1) = a^{FPB(m,n)} - 1. Karena FPB(60, 40) = 20, hasilnya adalah 2²⁰ - 1. Nilai 2²⁰ = 1.048.576, sehingga FPB = 1.048.575. Jebakan: memakai pangkat terkecil 40 atau selisih pangkat 20 secara keliru; yang benar adalah FPB dari eksponennya, bukan selisihnya.",
      },
    },
    "Kongruensi modular": {
      detail:
        "Kongruensi a ≡ b (mod m) berarti m membagi a - b. Kongruensi kompatibel dengan penjumlahan, pengurangan, dan perkalian, tetapi pembagian hanya boleh dilakukan bila pembaginya relatif prima terhadap modulus; jika tidak, modulus harus dibagi FPB terlebih dahulu. Invers modulo a⁻¹ ada tepat ketika FPB(a, m) = 1 dan dapat dicari dengan algoritma Euclid yang diperluas. Teorema kecil Fermat menyatakan a^{p-1} ≡ 1 (mod p) untuk p prima dan a tidak habis dibagi p, sedangkan teorema Euler memperluasnya menjadi a^{φ(m)} ≡ 1 bila FPB(a, m) = 1.\n\nUntuk menghitung pangkat besar, jangan mereduksi eksponen modulo m; reduksilah modulo φ(m) atau cari periode sisa dengan mengamati 2 sampai 3 pangkat awal. Menggunakan residu negatif sering mempercepat, misalnya 2026 ≡ -1 (mod 7). Kesalahan umum lainnya adalah menyimpulkan a ≡ b dari a² ≡ b², padahal implikasi itu tidak berlaku umum. Strategi OSN: pilih modulus yang membunuh suku dominan, pecah menjadi kasus sisa, dan gabungkan beberapa kongruensi dengan teorema sisa Tiongkok setelah memastikan syarat modulusnya.",
      contohSoal: {
        soal: "Tentukan sisa pembagian 2²⁰²⁶ oleh 13.",
        jawaban: "10.",
        pembahasan:
          "Karena 13 prima dan FPB(2, 13) = 1, teorema kecil Fermat memberi 2¹² ≡ 1 (mod 13). Tulis 2026 = 12 × 168 + 10, sehingga 2²⁰²⁶ ≡ 2¹⁰ (mod 13). Hitung 2¹⁰ = 1024 = 13 × 78 + 10, jadi sisanya 10. Jebakan: mereduksi eksponen modulo 13 (bukan modulo 12) sehingga pangkat yang dihitung salah.",
      },
    },
    "Fungsi Euler dan sisa": {
      detail:
        "Fungsi Euler φ(n) menghitung banyak bilangan bulat dari 1 sampai n yang relatif prima terhadap n. Jika n = p₁^{k₁} ... p_t^{k_t}, maka φ(n) = n ∏ (1 - 1/p_i), dan rumus ini hanya memerlukan faktor prima berbeda, bukan pangkatnya. Fungsi φ bersifat multiplikatif: φ(mn) = φ(m)φ(n) bila FPB(m, n) = 1. Identitas jumlah Σ_{d|n} φ(d) = n sering muncul dalam soal hitung, sedangkan teorema Euler a^{φ(n)} ≡ 1 (mod n) berlaku bila FPB(a, n) = 1.\n\nUntuk n = 1 didefinisikan φ(1) = 1, dan φ(n) selalu genap untuk n > 2. Kesalahan umum adalah memakai n - 1, lupa membagi pangkat prima, atau memakai φ(n) sebagai periode pangkat ketika basis tidak relatif prima terhadap modulus. Pada soal sisa, periksa dulu apakah FPB basis dan modulus 1; jika tidak, faktorkan modulus dan gunakan teorema sisa Tiongkok. Strategi lain adalah menghitung bilangan yang tidak relatif prima melalui inklusi-eksklusi, lalu mengurangkannya dari n.",
      contohSoal: {
        soal: "Tentukan banyak bilangan bulat dari 1 sampai 2025 yang relatif prima terhadap 2025.",
        jawaban: "1080.",
        pembahasan:
          "Faktorkan 2025 = 81 × 25 = 3⁴ × 5². Gunakan φ(2025) = 2025 × (1 - 1/3) × (1 - 1/5) = 2025 × 2/3 × 4/5. Hitung 2025 × 2/3 = 1350, lalu 1350 × 4/5 = 1080. Jebakan: memakai 2025 - 1 atau hanya membuang kelipatan 3 tanpa memperhitungkan kelipatan 5; rumus φ tetap memakai faktor prima berbeda meskipun pangkatnya besar.",
      },
    },
    "Persamaan Diophantine": {
      detail:
        "Persamaan Diophantine linear ax + by = c memiliki solusi bulat jika dan hanya jika d = FPB(a, b) membagi c. Setelah satu solusi khusus (x₀, y₀) ditemukan, semua solusi berbentuk x = x₀ + (b/d)t dan y = y₀ - (a/d)t untuk t bilangan bulat. Untuk syarat x, y positif, batasi t dengan dua pertidaksamaan; banyak solusi dihitung dari banyak nilai t yang memenuhi. Persamaan nonlinear biasanya diselesaikan dengan faktorisasi, pemisahan variabel, atau pembatasan ukuran karena ruas kanan tetap.\n\nKesalahan umum adalah berhenti pada satu solusi, lupa membagi langkah dengan d, atau mengabaikan syarat positif sehingga menghitung solusi negatif. Jika modulus memberi hambatan, misalnya ruas kiri selalu habis dibagi 3 sedangkan ruas kanan tidak, maka tidak ada solusi; ini cara cepat membuktikan ketiadaan solusi. Untuk persamaan eksponensial atau bentuk kuadrat, gunakan modulo kecil untuk menyaring, lalu turunkan secara tak hingga (infinite descent) atau diskriminan kuadrat sempurna. Strategi OSN: cari satu solusi dengan Euclid, tulis solusi umum, lalu terjemahkan batas positif atau cacah menjadi rentang t.",
      contohSoal: {
        soal: "Tentukan banyak pasangan bilangan bulat positif (x, y) yang memenuhi 5x + 7y = 2026.",
        jawaban: "58 pasangan.",
        pembahasan:
          "Modulo 7: 5x ≡ 2026 ≡ 3 (mod 7). Invers 5 modulo 7 adalah 3 karena 5 × 3 = 15 ≡ 1, sehingga x ≡ 9 ≡ 2 (mod 7). Tulis x = 2 + 7t; substitusi memberi y = (2026 - 10 - 35t)/7 = 288 - 5t. Syarat x > 0 memberi t ≥ 0, sedangkan y > 0 memberi 288 - 5t > 0, yaitu t ≤ 57. Jadi t = 0, 1, ..., 57, sebanyak 58 nilai. Jebakan: lupa membatasi t sehingga menghitung tak hingga solusi, atau salah menentukan tanda saat menyelesaikan 5x ≡ 3 (mod 7).",
      },
    },
    "Aritmetika modulo lanjut": {
      detail:
        "Teorema sisa Tiongkok (CRT) menyatakan sistem kongruensi x ≡ a_i (mod m_i) dengan modulus m_i yang saling prima memiliki solusi tunggal modulo M = ∏ m_i. Konstruksinya: hitung M_i = M/m_i, cari invers M_i modulo m_i, lalu x ≡ Σ a_i M_i (M_i⁻¹ mod m_i) (mod M). Jika modulus tidak saling prima, sistem hanya konsisten bila a_i ≡ a_j (mod FPB(m_i, m_j)) untuk setiap pasangan, dan solusinya tunggal modulo KPK semua modulus.\n\nInvers modulo dihitung dengan algoritma Euclid diperluas; ia ada hanya jika FPB bilangan dan modulus sama dengan 1. Kesalahan umum adalah memakai CRT tanpa memeriksa koprimalan, salah tanda pada invers, atau lupa bahwa jawaban hanya unik modulo hasil kali modulus. Pada soal OSN, CRT sering dipakai untuk menggabungkan syarat sisa dari beberapa modulus kecil, menghitung banyak solusi dalam rentang tertentu, atau menyelesaikan sistem yang tampak rumit menjadi satu kongruensi. Selalu uji kembali solusi pada setiap kongruensi asal.",
      contohSoal: {
        soal: "Tentukan bilangan bulat positif terkecil x yang memenuhi x ≡ 2 (mod 3), x ≡ 3 (mod 5), dan x ≡ 2 (mod 7).",
        jawaban: "23.",
        pembahasan:
          "Gabungkan dua kongruensi pertama: bilangan yang ≡ 2 (mod 3) dan ≡ 3 (mod 5) adalah 8 mod 15. Tulis x = 8 + 15k, lalu syarat modulo 7 memberi 8 + 15k ≡ 2 (mod 7), yaitu 1 + k ≡ 2 (mod 7) karena 8 ≡ 1 dan 15 ≡ 1. Maka k ≡ 1 (mod 7), dan nilai terkecil k = 1 menghasilkan x = 23. Uji: 23 ≡ 2 (mod 3), 23 ≡ 3 (mod 5), dan 23 ≡ 2 (mod 7). Jebakan: menjawab 8 karena hanya menggabungkan dua kongruensi pertama.",
      },
    },
  },
  kombinatorika: {
    "Aturan perkalian dan penjumlahan": {
      detail:
        "Aturan perkalian dipakai ketika suatu proses terdiri atas tahap-tahap berurutan dan setiap pilihan tahap berikutnya harus dikombinasikan dengan semua pilihan sebelumnya; banyak cara total adalah hasil kali banyak pilihan tiap tahap. Aturan penjumlahan dipakai ketika kasus-kasus saling lepas dan kita hanya memilih salah satu kasus; banyak cara total adalah jumlah cara setiap kasus. Jika kasus tidak saling lepas, penjumlahan langsung menyebabkan penghitungan ganda sehingga perlu inklusi-eksklusi atau pemecahan kasus yang lebih rapi.\n\nStrategi penting adalah mencacah pelengkap: hitung semua kemungkinan lalu kurangi yang melanggar syarat, terutama untuk syarat seperti minimal satu, tidak boleh berdekatan, atau tidak memuat pola tertentu. Pilih juga sudut pandang pencacahan yang membuat objek mudah dibedakan, misalnya mengisi posisi paling terbatas lebih dahulu. Kesalahan umum meliputi mencampur aturan perkalian dan penjumlahan, lupa bahwa angka pertama bilangan tidak boleh nol, serta menghitung objek identik sebagai objek berbeda. Untuk soal OSN, tuliskan struktur kasus secara eksplisit sebelum berhitung.",
      contohSoal: {
        soal: "Tentukan banyak bilangan bulat empat angka yang semua digitnya berbeda dan tidak memuat angka 0 sebagai digit pertama.",
        jawaban: "4536.",
        pembahasan:
          "Digit pertama dapat dipilih dari 1 sampai 9, yaitu 9 pilihan. Digit kedua boleh 0 tetapi tidak boleh sama dengan digit pertama, sehingga tersisa 9 pilihan. Digit ketiga tersisa 8 pilihan dan digit keempat 7 pilihan. Dengan aturan perkalian, banyaknya 9 × 9 × 8 × 7 = 4536. Jebakan: memakai 10 × 9 × 8 × 7 = 5040, yang keliru karena memasukkan bilangan dengan angka pertama 0.",
      },
    },
    "Permutasi dan kombinasi": {
      detail:
        "Permutasi dipakai saat urutan diperhatikan, dengan rumus P(n, r) = n!/(n - r)!; kombinasi dipakai saat urutan tidak diperhatikan, dengan C(n, r) = n!/(r!(n - r)!). Jika unsur boleh berulang, banyak susunan panjang r dari n jenis adalah n^r, sedangkan jika sebagian unsur identik, banyak susunan adalah n! dibagi hasil kali faktorial banyaknya setiap unsur yang sama. Susunan melingkar n objek berbeda dihitung (n - 1)! karena rotasi dianggap sama, dan untuk kalung yang boleh dibalik hasilnya dibagi 2.\n\nSoal dengan syarat seperti bersebelahan, tidak bersebelahan, atau setidaknya sejumlah anggota diselesaikan dengan memecah kasus atau menggabungkan objek yang harus bersebelahan menjadi satu blok. Untuk pemilihan panitia, tentukan dulu apakah jabatan berbeda (permutasi) atau hanya keanggotaan (kombinasi). Kesalahan umum adalah memakai kombinasi padahal urutan penting, lupa membagi faktorial unsur identik, dan menghitung ganda pada syarat setidaknya. Identitas Pascal dan Vandermonde dapat mempercepat penjumlahan kombinasi.",
      contohSoal: {
        soal: "Dari 6 pria dan 5 wanita akan dibentuk panitia beranggotakan 4 orang. Tentukan banyak panitia yang memuat sedikitnya 2 wanita.",
        jawaban: "215.",
        pembahasan:
          "Pecah menjadi kasus 2, 3, dan 4 wanita. Untuk 2 wanita dan 2 pria: C(5,2)C(6,2) = 10 × 15 = 150. Untuk 3 wanita dan 1 pria: C(5,3)C(6,1) = 10 × 6 = 60. Untuk 4 wanita: C(5,4) = 5. Jumlahnya 150 + 60 + 5 = 215. Jebakan: menghitung C(5,2)C(9,2) tanpa syarat, yang bisa memuat lebih dari 4 wanita atau menghitung ganda; pemecahan kasus yang saling lepas lebih aman.",
      },
    },
    "Prinsip inklusi-eksklusi": {
      detail:
        "Prinsip inklusi-eksklusi mengoreksi penghitungan ganda. Untuk dua himpunan, |A ∪ B| = |A| + |B| - |A ∩ B|; untuk tiga himpunan, |A ∪ B ∪ C| = Σ|A| - Σ|A ∩ B| + |A ∩ B ∩ C|. Pola tandanya bergantian: tambah irisan berukuran ganjil, kurangi irisan berukuran genap. Untuk menghitung objek yang tidak memiliki satu pun sifat buruk, gunakan komplemen: |semua| - |gabungan sifat buruk|.\n\nPrinsip ini sangat berguna untuk soal keterbagian, penyusunan kata dengan huruf terlarang, fungsi onto, dan derangement. Banyaknya fungsi dari himpunan berukuran m ke himpunan berukuran n yang surjektif adalah Σ_{k=0}^{n} (-1)^k C(n,k)(n - k)^m. Kesalahan umum adalah lupa mengurangkan irisan, lupa menambahkan kembali irisan tripel, atau salah menghitung banyak anggota irisan karena batas bawah dan pembulatan. Strategi OSN: definisikan setiap sifat buruk sebagai himpunan, hitung semua irisan dengan cermat menggunakan floor atau kombinasi, lalu terapkan tanda bergantian.",
      contohSoal: {
        soal: "Tentukan banyak bilangan bulat dari 1 sampai 1000 yang tidak habis dibagi 2, 3, maupun 5.",
        jawaban: "266.",
        pembahasan:
          "Hitung yang habis dibagi 2, 3, atau 5. Banyaknya: ⌊1000/2⌋ + ⌊1000/3⌋ + ⌊1000/5⌋ = 500 + 333 + 200 = 1033. Kurangi irisan pasangan: ⌊1000/6⌋ + ⌊1000/10⌋ + ⌊1000/15⌋ = 166 + 100 + 66 = 332. Tambahkan irisan tripel ⌊1000/30⌋ = 33. Jadi yang habis dibagi salah satu = 1033 - 332 + 33 = 734, sehingga yang tidak habis dibagi ketiganya = 1000 - 734 = 266. Jebakan: lupa menambahkan kembali 33 karena bilangan kelipatan 30 terkurangi terlalu banyak.",
      },
    },
    "Prinsip pigeonhole": {
      detail:
        "Prinsip pigeonhole menyatakan jika n objek ditempatkan ke k kotak dan n > k, maka sedikitnya satu kotak berisi lebih dari satu objek. Versi diperumum: jika n objek ke k kotak, ada kotak berisi sedikitnya ⌈n/k⌉ objek. Prinsip ini tidak memberi tahu kotak mana atau objek apa, tetapi cukup untuk membuktikan keberadaan. Untuk soal yang menanyakan jaminan, pikirkan konfigurasi terburuk yang memaksimalkan penyebaran objek tanpa memenuhi kesimpulan, lalu tambahkan satu objek.\n\nKotak tidak harus berupa wadah nyata; kotak dapat berupa sisa modulo, interval, kategori warna, atau pasangan titik. Pada soal geometri, bagi daerah menjadi bagian-bagian kecil dan bandingkan jarak maksimum di dalam satu bagian. Kesalahan umum adalah memakai n ≥ k, salah membulatkan ke atas, atau mengabaikan bahwa objek dan kotak harus didefinisikan dengan tepat. Untuk membuktikan batas minimal, tunjukkan konstruksi yang menghindari kesimpulan pada n - 1 objek, lalu gunakan pigeonhole pada n objek.",
      contohSoal: {
        soal: "Tentukan banyak orang minimal yang harus dikumpulkan agar pasti ada sedikitnya tiga orang yang lahir pada bulan yang sama.",
        jawaban: "25 orang.",
        pembahasan:
          "Ada 12 bulan sebagai kotak. Jika setiap bulan berisi paling banyak 2 orang, total maksimum adalah 12 × 2 = 24 orang tanpa ada tiga orang pada bulan yang sama. Dengan 25 orang, pigeonhole yang diperumum memberi ⌈25/12⌉ = 3, sehingga pasti ada bulan yang berisi sedikitnya tiga orang. Jebakan: menjawab 24, padahal 24 masih memungkinkan tepat dua orang per bulan; jawaban harus satu lebihnya.",
      },
    },
    "Bintang dan pembatas": {
      detail:
        "Banyak solusi bilangan cacah dari x₁ + ... + x_k = n adalah C(n + k - 1, k - 1), diperoleh dengan menyusun n bintang dan k - 1 pembatas. Jika setiap variabel minimal 1, substitusi y_i = x_i - 1 mengubahnya menjadi masalah cacah dengan total n - k, sehingga banyaknya C(n - 1, k - 1). Jika ada batas atas, gunakan inklusi-eksklusi: kurangi solusi yang melanggar satu batas, tambahkan yang melanggar dua batas, dan seterusnya.\n\nUntuk variabel yang harus berbeda, pilih nilainya terlebih dahulu lalu hitung permutasi; untuk syarat urutan x₁ ≤ x₂ ≤ ... ≤ x_k, gunakan kombinasi dengan pengulangan atau substitusi selisih. Kesalahan umum adalah keliru antara bintang dan pembatas (tertukar n dan k), lupa mengubah total setelah substitusi, dan mengabaikan batas atas sehingga menghitung solusi yang tidak sah. Strategi OSN: tetapkan apakah variabel cacah, positif, atau memiliki batas, lakukan substitusi yang tepat, lalu periksa hasil dengan kasus kecil untuk memastikan rumusnya konsisten.",
      contohSoal: {
        soal: "Tentukan banyak solusi bilangan bulat (x₁, x₂, x₃) dari x₁ + x₂ + x₃ = 10 dengan 0 ≤ x_i ≤ 4 untuk setiap i.",
        jawaban: "6.",
        pembahasan:
          "Tanpa batas atas, banyak solusi cacah adalah C(10 + 3 - 1, 3 - 1) = C(12, 2) = 66. Kurangi solusi dengan x_i ≥ 5: untuk satu variabel, substitusi x_i = y_i + 5 menyisakan total 5, sehingga setiap kasus memberi C(7, 2) = 21, total 3 × 21 = 63. Tambahkan kembali kasus dua variabel sekaligus ≥ 5: total tersisa 0, sehingga setiap pasangan memberi 1 solusi, total C(3, 2) = 3. Tiga variabel tidak mungkin karena total minimal 15 > 10. Hasilnya 66 - 63 + 3 = 6, yaitu permutasi dari (4, 4, 2) dan (4, 3, 3). Jebakan: hanya mengurangkan 63 tanpa menambahkan kembali 3.",
      },
    },
  },
  ketaksamaan: {
    "AM-GM": {
      detail:
        "AM-GM menyatakan untuk bilangan nonnegatif a₁, ..., a_n berlaku (a₁ + ... + a_n)/n ≥ (a₁ ... a_n)^{1/n}, dengan kesamaan tepat ketika semua bilangan sama. Untuk dua bilangan, (a + b)/2 ≥ √(ab). Syarat nonnegatif mutlak; menerapkan AM-GM pada bilangan negatif menghasilkan kesimpulan yang salah. Sering dipakai bentuk ekuivalen a + b ≥ 2√(ab) atau x + 1/x ≥ 2 untuk x > 0.\n\nKunci soal OSN adalah memilih suku-suku yang hasil kalinya konstan atau saling menghapus, lalu memastikan titik kesamaan dapat dicapai. Jika ekspresi memiliki pangkat berbeda, pecah suku menjadi beberapa bagian dengan bobot yang tepat, misalnya x² + 2/x + 2/x, agar hasil kali variabelnya hilang. Kesalahan umum meliputi lupa faktor 2, memakai AM-GM pada ekspresi yang tidak selalu nonnegatif, dan menyimpulkan nilai minimum tanpa memeriksa kesamaan. Untuk batas atas, gunakan AM-GM pada kebalikan atau kombinasikan dengan ketaksamaan lain.",
      contohSoal: {
        soal: "Tentukan nilai minimum x² + 4/x untuk x > 0.",
        jawaban: "3∛4.",
        pembahasan:
          "Tulis 4/x sebagai 2/x + 2/x, sehingga x² + 2/x + 2/x. Ketiga suku positif, dan AM-GM memberi x² + 2/x + 2/x ≥ 3∛(x² · 2/x · 2/x) = 3∛4. Kesamaan tercapai ketika x² = 2/x, yaitu x³ = 2 atau x = ∛2, yang memang positif. Jebakan: memakai AM-GM dua suku pada x² dan 4/x sehingga hasil kalinya masih memuat x dan batasnya tidak konstan.",
      },
    },
    "Cauchy-Schwarz": {
      detail:
        "Ketaksamaan Cauchy-Schwarz menyatakan (a₁² + ... + a_n²)(b₁² + ... + b_n²) ≥ (a₁b₁ + ... + a_nb_n)² untuk bilangan real, dengan kesamaan ketika vektor (a_i) dan (b_i) sebanding. Bentuk ini dapat dipandang sebagai batas hasil kali titik dua vektor oleh hasil kali panjangnya. Versi Engel (Titu) menyatakan Σ x_i²/a_i ≥ (Σx_i)²/Σa_i untuk a_i > 0, dan sangat berguna untuk menjumlahkan pecahan.\n\nUntuk mencari nilai maksimum bentuk linear di bawah kendala jumlah kuadrat, susun vektor koefisien dan vektor variabel, lalu gunakan Cauchy-Schwarz. Untuk mencari minimum jumlah pecahan, gunakan bentuk Engel setelah menulis pembilang sebagai kuadrat. Kesalahan umum adalah salah memilih pasangan vektor, lupa syarat a_i > 0 pada bentuk Engel, atau mengklaim kesamaan tanpa memeriksa apakah vektor benar-benar sebanding dan memenuhi kendala. Strategi OSN: tulis ruas yang ingin dibatasi sebagai hasil kali titik, pilih vektor kedua agar kendala muncul, lalu selesaikan kondisi kesamaan.",
      contohSoal: {
        soal: "Jika x, y, z bilangan real dengan x² + y² + z² = 27, tentukan nilai maksimum x + 2y + 2z.",
        jawaban: "9√3.",
        pembahasan:
          "Terapkan Cauchy-Schwarz pada vektor (x, y, z) dan (1, 2, 2): (x + 2y + 2z)² ≤ (x² + y² + z²)(1² + 2² + 2²) = 27 × 9 = 243. Maka x + 2y + 2z ≤ √243 = 9√3. Kesamaan tercapai ketika (x, y, z) sebanding dengan (1, 2, 2), yaitu (√3, 2√3, 2√3), yang memenuhi x² + y² + z² = 27. Jebakan: memakai vektor (1, 1, 1) sehingga batas yang diperoleh terlalu longgar dan tidak tajam.",
      },
    },
    "Ketaksamaan segitiga": {
      detail:
        "Ketaksamaan segitiga menyatakan |a + b| ≤ |a| + |b| untuk semua bilangan real, dengan kesamaan ketika ab ≥ 0 (keduanya bertanda sama atau salah satu nol). Bentuk umumnya |a₁ + ... + a_n| ≤ |a₁| + ... + |a_n|. Versi kebalikannya, ||a| - |b|| ≤ |a - b|, memberi batas bawah selisih jarak. Untuk vektor, |u + v| ≤ |u| + |v|, dan kesamaan terjadi ketika vektor searah.\n\nKetaksamaan ini sering dipakai untuk membatasi jarak, membuktikan kekonvergenan, atau mencari nilai minimum jumlah nilai mutlak. Bentuk |x - a| + |x - b| dapat ditafsirkan sebagai jumlah jarak titik x ke a dan b; nilainya minimum |a - b| dan tercapai untuk x di antara a dan b. Untuk tiga titik, pasangkan titik terjauh lalu gunakan sisa suku. Kesalahan umum adalah mengabaikan syarat kesamaan, menganggap tanda selalu positif, atau menerapkan ketaksamaan pada arah yang salah. Pada soal OSN, cari pasangan suku yang selisihnya konstan agar batas bawahnya tajam.",
      contohSoal: {
        soal: "Tentukan nilai minimum |x - 2| + |x - 5| + |x - 7| untuk x bilangan real.",
        jawaban: "5.",
        pembahasan:
          "Pasangkan suku terjauh: |x - 2| + |x - 7| ≥ |7 - 2| = 5, dengan kesamaan untuk setiap x di antara 2 dan 7. Suku sisanya |x - 5| ≥ 0, dengan kesamaan hanya di x = 5. Karena x = 5 berada di antara 2 dan 7, kedua ketaksamaan mencapai kesamaan sekaligus, sehingga nilai minimumnya 5. Jebakan: memilih x sebagai rata-rata 14/3 sehingga |x - 5| tidak nol dan hasilnya lebih dari 5.",
      },
    },
    "Ketaksamaan rearrangement": {
      detail:
        "Ketaksamaan rearrangement menyatakan jika a₁ ≤ ... ≤ a_n dan b₁ ≤ ... ≤ b_n, maka untuk sebarang permutasi σ berlaku Σ a_i b_{n+1-i} ≤ Σ a_i b_{σ(i)} ≤ Σ a_i b_i. Jumlah terbesar diperoleh dengan mengurutkan kedua barisan searah, dan terkecil dengan urutan berlawanan arah. Buktinya memakai pertukaran dua posisi: jika x ≤ y dan u ≤ v, maka xu + yv - (xv + yu) = (y - x)(v - u) ≥ 0, sehingga menukar pasangan yang tidak searah selalu memperbesar jumlah.\n\nPrinsip ini berlaku untuk bilangan real, tidak harus positif, asalkan kedua barisan terurut. Kesamaan dapat terjadi meskipun barisan tidak identik jika ada nilai yang sama, sehingga soal nilai maksimum harus memeriksa apakah susunan yang diklaim benar-benar mungkin. Kesalahan umum adalah mengurutkan hanya satu barisan, membalik arah ketaksamaan, atau memakai rearrangement pada barisan yang tidak terurut tanpa menyortir lebih dahulu. Strategi OSN: identifikasi dua barisan yang dipasangkan, sortir keduanya, lalu gunakan pertukaran untuk membuktikan klaim.",
      contohSoal: {
        soal: "Diberikan barisan a = (4, 1, 3, 2) dan b = (7, 10, 2, 5). Tentukan nilai maksimum Σ a_i b_{σ(i)} atas semua permutasi σ.",
        jawaban: "73.",
        pembahasan:
          "Urutkan kedua barisan naik: a menjadi (1, 2, 3, 4) dan b menjadi (2, 5, 7, 10). Menurut rearrangement, jumlah maksimum diperoleh dengan memasangkan posisi yang sama, yaitu 1 × 2 + 2 × 5 + 3 × 7 + 4 × 10 = 2 + 10 + 21 + 40 = 73. Jebakan: memasangkan posisi berdasarkan urutan asli tanpa menyortir, atau memasangkan terbesar dengan terkecil yang justru menghasilkan jumlah minimum.",
      },
    },
    "Fungsi cembung dan Jensen": {
      detail:
        "Fungsi f disebut cembung pada interval I jika f(λx + (1 - λ)y) ≤ λf(x) + (1 - λ)f(y) untuk semua x, y ∈ I dan 0 ≤ λ ≤ 1. Secara geometri, grafik terletak di bawah tali busur yang menghubungkan dua titik. Jika f memiliki turunan kedua, f cembung tepat ketika f''(x) ≥ 0 pada interval tersebut. Ketaksamaan Jensen menyatakan f((x₁ + ... + x_n)/n) ≤ (f(x₁) + ... + f(x_n))/n; untuk fungsi cekung, arah ketaksamaan dibalik.\n\nFungsi x², |x|, e^x, dan -ln x bersifat cembung, sedangkan ln x dan sin x pada (0, π) bersifat cekung. Kesamaan biasanya terjadi ketika semua x_i sama, sehingga syarat kendala perlu diperiksa untuk memastikan titik kesamaan berada di domain. Kesalahan umum adalah memakai arah yang salah untuk fungsi cekung, menerapkan Jensen pada interval yang bukan domain kecembungan, atau mengabaikan syarat kesamaan. Strategi OSN: kenali bentuk rata-rata pada kendala, pilih fungsi yang tepat, tentukan kecekungan lewat turunan kedua, lalu verifikasi kesamaan.",
      contohSoal: {
        soal: "Jika A, B, C adalah sudut-sudut sebuah segitiga, tentukan nilai maksimum sin A + sin B + sin C.",
        jawaban: "3√3/2.",
        pembahasan:
          "Fungsi sin x cekung pada (0, π), sehingga Jensen memberi (sin A + sin B + sin C)/3 ≤ sin((A + B + C)/3) = sin 60° = √3/2. Maka jumlahnya paling besar 3√3/2. Kesamaan tercapai ketika A = B = C = 60°, yaitu segitiga sama sisi, dan nilai ini benar-benar mungkin. Jebakan: memakai arah ketaksamaan untuk fungsi cembung sehingga diperoleh batas bawah, bukan maksimum.",
      },
    },
  },
  analisis: {
    "Limit dan kekontinuan": {
      detail:
        "Limit menggambarkan nilai yang didekati fungsi ketika variabel mendekati suatu titik, tanpa harus sama dengan nilai fungsi di titik itu. Kekontinuan di a mensyaratkan limit kiri, limit kanan, dan nilai f(a) semuanya ada serta sama. Bentuk tak tentu 0/0 dan ∞/∞ diselesaikan dengan pemfaktoran, perkalian sekawan, identitas trigonometri, atau aturan L'Hôpital. L'Hôpital hanya boleh dipakai setelah memastikan bentuknya benar-benar 0/0 atau ∞/∞ dan fungsi-fungsi di sekitarnya terdiferensialkan.\n\nLimit trigonometri dasar lim_{x→0} sin x/x = 1 dan lim_{x→0} (1 - cos x)/x² = 1/2 sangat sering muncul. Untuk limit yang tampak rumit, ekspansi Taylor beberapa suku biasanya lebih aman daripada L'Hôpital berulang karena menghindari turunan yang membengkak. Kesalahan umum adalah mencoret faktor yang sama padahal tandanya berbeda, memakai L'Hôpital pada bentuk yang bukan tak tentu, atau mengabaikan limit satu sisi pada titik di mana fungsi berubah definisi. Strategi OSN: sederhanakan dulu secara aljabar, baru pilih alat limit yang paling efisien.",
      contohSoal: {
        soal: "Tentukan nilai lim_{x→0} (tan x - sin x)/x³.",
        jawaban: "1/2.",
        pembahasan:
          "Faktorkan tan x - sin x = sin x(1/cos x - 1) = sin x(1 - cos x)/cos x. Maka bentuknya menjadi [sin x/x] · [(1 - cos x)/x²] · [1/cos x]. Ketiga faktor berturut-turut menuju 1, 1/2, dan 1, sehingga limitnya 1 × 1/2 × 1 = 1/2. Jebakan: mengganti tan x dengan x dan sin x dengan x sejak awal sehingga diperoleh 0, padahal suku orde rendah saling menghapus dan suku orde tiga yang menentukan.",
      },
    },
    Turunan: {
      detail:
        "Turunan f'(x) = lim_{h→0} (f(x + h) - f(x))/h mengukur laju perubahan sesaat dan kemiringan garis singgung. Aturan turunan mencakup aturan pangkat, hasil kali, hasil bagi, dan rantai; aturan rantai adalah yang paling sering salah diterapkan karena faktor turunan fungsi dalam sering terlupakan. Untuk fungsi berbentuk f(x)^{g(x)}, gunakan diferensiasi logaritmik: ln y = g(x) ln f(x), lalu turunkan kedua ruas. Turunan pertama menentukan kemonotonan dan titik kritis, sedangkan turunan kedua menentukan kecekungan dan jenis titik kritis.\n\nPada soal OSN, turunan sering dipakai untuk membuktikan ketaksamaan, menghitung limit, atau menentukan banyak akar. Jika f'(x) > 0 pada suatu interval, f naik tegas di interval itu; jika f'(x) = 0 di seluruh interval, f konstan. Kesalahan umum adalah menyimpulkan titik kritis pasti ekstrem, lupa memeriksa titik batas domain, atau salah menerapkan aturan hasil kali pada konstanta. Strategi: tentukan domain, cari f', susun tanda f', lalu bandingkan nilai di titik kritis dan titik batas.",
      contohSoal: {
        soal: "Untuk x > 0, tentukan turunan f(x) = x^x di x = 1.",
        jawaban: "f'(1) = 1.",
        pembahasan:
          "Tulis y = x^x, lalu ambil logaritma natural: ln y = x ln x. Turunkan kedua ruas terhadap x: y'/y = ln x + 1. Maka f'(x) = x^x(ln x + 1). Di x = 1, f'(1) = 1¹(0 + 1) = 1. Jebakan: memakai aturan pangkat biasa dan menulis turunannya x · x^{x-1} = x^x, yang hanya kebetulan benar di x = 1 tetapi salah untuk x lain karena basis dan eksponen keduanya berubah.",
      },
    },
    Integral: {
      detail:
        "Integral tentu ∫_a^b f(x) dx didefinisikan sebagai limit jumlah Riemann dan menafsirkan luas bertanda di bawah kurva. Teorema dasar kalkulus menyatakan ∫_a^b f(x) dx = F(b) - F(a), dengan F antiturunan f. Integral tak tentu memuat konstanta C, sedangkan integral tentu tidak. Teknik utama adalah substitusi, integrasi parsial ∫u dv = uv - ∫v du, dan dekomposisi pecahan. Integral fungsi ganjil pada interval simetris [-a, a] bernilai 0, sedangkan fungsi genap bernilai dua kali integral pada [0, a].\n\nUntuk soal OSN, kenali simetri dan sifat periodik sebelum menghitung; sering kali integral rumit menjadi sederhana setelah substitusi x → a + b - x atau pemanfaatan fungsi genap-ganjil. Kesalahan umum adalah lupa mengubah batas saat substitusi, salah tanda saat membalik batas, atau menuliskan +C pada integral tentu. Jika integran berbentuk pecahan rasional, bagi pembilang dengan penyebut atau lengkapi kuadrat sebelum memakai antiturunan arctan. Periksa hasil dengan menurunkan antiturunan atau membandingkan dengan perkiraan luas.",
      contohSoal: {
        soal: "Hitung ∫₀¹ x²/(1 + x²) dx.",
        jawaban: "1 - π/4.",
        pembahasan:
          "Tulis x²/(1 + x²) = 1 - 1/(1 + x²), sehingga integralnya ∫₀¹ 1 dx - ∫₀¹ 1/(1 + x²) dx. Antiturunan 1/(1 + x²) adalah arctan x, maka hasilnya [x - arctan x]₀¹ = (1 - π/4) - (0 - 0) = 1 - π/4. Jebakan: mencoba substitusi langsung atau menganggap integral 1/(1 + x²) adalah ln(1 + x²), yang sebenarnya turunan dari ln(1 + x²) adalah 2x/(1 + x²).",
      },
    },
    "Deret dan barisan": {
      detail:
        "Barisan adalah daftar bilangan berurutan, sedangkan deret adalah jumlah suku-sukunya. Deret aritmetika memiliki beda tetap dan jumlah S_n = n/2 (2a + (n - 1)b); deret geometri memiliki rasio tetap dan S_n = a(1 - r^n)/(1 - r) untuk r ≠ 1. Deret geometri tak hingga konvergen tepat ketika |r| < 1, dengan jumlah a/(1 - r); jika |r| ≥ 1, deret divergen. Untuk deret positif, uji rasio, uji akar, uji banding, dan uji integral membantu menentukan kekonvergenan, sedangkan deret berganti tanda memerlukan uji tersendiri.\n\nDeret teleskopik diselesaikan dengan memecah suku menjadi selisih dua bentuk berdekatan sehingga suku tengah saling menghapus. Kesalahan umum adalah memisahkan deret yang divergen menjadi selisih dua deret divergen, memakai rumus geometri tanpa memeriksa |r| < 1, atau mengabaikan indeks awal. Strategi OSN: tentukan jenis deret, tulis beberapa suku untuk melihat pola, gunakan dekomposisi pecahan parsial untuk teleskopik, dan nyatakan batas jumlah parsial secara eksplisit sebelum mengambil limit.",
      contohSoal: {
        soal: "Tentukan nilai Σ_{n=1}^{∞} (3^n + 2^n)/6^n.",
        jawaban: "3/2.",
        pembahasan:
          "Pecah suku menjadi (3/6)^n + (2/6)^n = (1/2)^n + (1/3)^n. Kedua deret geometri konvergen karena rasionya 1/2 dan 1/3, keduanya kurang dari 1. Jumlahnya masing-masing (1/2)/(1 - 1/2) = 1 dan (1/3)/(1 - 1/3) = 1/2, sehingga totalnya 1 + 1/2 = 3/2. Jebakan: memisahkan deret tanpa memeriksa kekonvergenan, atau memakai suku pertama 3 dan 2 sehingga hasilnya jauh terlalu besar.",
      },
    },
    "Aplikasi optimasi": {
      detail:
        "Aplikasi optimasi mencari nilai maksimum atau minimum fungsi pada domain yang diberikan. Langkahnya: nyatakan semua besaran dalam satu variabel memakai kendala, tentukan domain yang sah, cari titik kritis dengan f'(x) = 0 atau f' tidak ada, lalu bandingkan nilai di titik kritis dan titik batas. Turunan kedua atau uji tanda turunan pertama menentukan jenis ekstrem, tetapi pada domain tertutup perbandingan nilai di semua kandidat lebih aman. Untuk kendala multidimensi, pengali Lagrange menyamakan gradien fungsi objektif dan gradien kendala.\n\nSoal cerita OSN sering menyembunyikan kendala geometri, seperti volume tetap, keliling tetap, atau benda berada di dalam bangun lain. Gambarkan situasi, beri nama variabel, dan tulis fungsi objektif sebelum menurunkan. Kesalahan umum meliputi mengoptimasi besaran yang salah, lupa titik batas, mengabaikan satuan, dan menyimpulkan maksimum hanya dari f' = 0 padahal titik itu minimum atau bahkan bukan ekstrem. Setelah memperoleh jawaban, periksa apakah nilainya masuk akal dan memenuhi semua kendala.",
      contohSoal: {
        soal: "Sebuah tabung berada di dalam bola berjari-jari R dengan sumbu tabung melalui pusat bola. Tentukan volume maksimum tabung tersebut.",
        jawaban: "4πR³/(3√3).",
        pembahasan:
          "Misalkan jari-jari tabung r dan tingginya h. Karena tabung berada di dalam bola, r² + (h/2)² = R², sehingga r² = R² - h²/4. Volume V = πr²h = π(R²h - h³/4), dengan 0 < h < 2R. Turunkan: V'(h) = π(R² - 3h²/4) = 0 memberi h = 2R/√3. Maka r² = R² - R²/3 = 2R²/3, dan V = π(2R²/3)(2R/√3) = 4πR³/(3√3). Jebakan: memakai r² + h² = R² (menganggap tinggi tabung adalah jari-jari bola) atau lupa memeriksa titik batas h = 0 dan h = 2R yang volumenya nol.",
      },
    },
  },
};
