// Konten penjelasan lengkap dan contoh soal OSN SMP bidang Matematika.
// Kunci modul dan istilah mengikuti silabusSmp.matematika di osn-smp.js.
export const detailSmpMatematika = {
  "teori-bilangan": {
    "Keterbagian": {
      detail:
        "Keterbagian membahas relasi antara dua bilangan bulat. Ditulis a | b (dibaca 'a membagi b') jika ada bilangan bulat k sehingga b = ak. Sifat penting: jika a | b dan a | c, maka a | (b ± c) dan a | (bn + cm) untuk sembarang bilangan bulat n, m; sifat ini sering dipakai untuk membuktikan keterbagian tanpa menghitung hasil bagi.\n\nAturan cepat: habis dibagi 2 jika digit terakhir genap, habis dibagi 3 atau 9 jika jumlah digitnya habis dibagi 3 atau 9, habis dibagi 4 jika dua digit terakhir habis dibagi 4, dan habis dibagi 11 jika selisih jumlah digit posisi ganjil dan genap habis dibagi 11. Kesalahan umum adalah mengira bilangan ganjil pasti prima atau lupa bahwa aturan 3 dan 9 hanya berlaku untuk penjumlahan digit. Pada soal, pecah bilangan menjadi bentuk yang memuat kelipatan pembagi lalu periksa syaratnya satu per satu.",
      contohSoal: {
        soal: "Suatu bilangan tiga digit 5A2 habis dibagi 6. Tentukan semua nilai digit A yang mungkin beserta jumlahnya.",
        jawaban: "A = 2, 5, atau 8; jumlahnya 15.",
        pembahasan:
          "Bilangan habis dibagi 6 berarti harus habis dibagi 2 dan 3. Karena digit terakhirnya 2, syarat habis dibagi 2 sudah terpenuhi; syarat habis dibagi 3 menuntut 5 + A + 2 = 7 + A habis dibagi 3, sehingga A ∈ {2, 5, 8}. Jebakan umum adalah hanya memeriksa aturan 3 tanpa memastikan faktor 2, atau lupa bahwa A boleh bernilai 0 dan 9 sehingga salah menyaring kandidat.",
      },
    },
    "Faktorisasi prima": {
      detail:
        "Setiap bilangan bulat lebih dari 1 dapat ditulis secara unik sebagai hasil kali bilangan prima, misalnya 360 = 2³ × 3² × 5. Prosesnya dilakukan dengan membagi bilangan secara berulang oleh prima terkecil yang mungkin atau memakai pohon faktor. Keunikan ini menjadikan faktorisasi prima alat utama untuk menghitung banyak faktor, FPB, KPK, dan menyederhanakan bentuk akar.\n\nJika n = p₁^a₁ × p₂^a₂ × … × pₖ^aₖ dengan prima berbeda, banyak faktor positifnya d(n) = (a₁ + 1)(a₂ + 1)…(aₖ + 1), karena setiap faktor memilih pangkat 0 sampai aᵢ untuk tiap prima. Jumlah semua faktor positifnya adalah Π (pᵢ^(aᵢ+1) − 1)/(pᵢ − 1). Kesalahan umum: menganggap 1 sebagai prima, lupa memasukkan pilihan pangkat 0, atau berhenti membagi sebelum hasilnya prima. Untuk mencari bilangan terkecil dengan banyak faktor tertentu, tempatkan pangkat terbesar pada prima terkecil.",
      contohSoal: {
        soal: "Tentukan bilangan asli terkecil yang memiliki tepat 12 faktor positif.",
        jawaban: "60",
        pembahasan:
          "Agar d(n) = 12, pola pangkat yang mungkin adalah 11; 5 dan 1; 3 dan 2; atau 2, 1, dan 1. Untuk memperkecil n, pakai prima terkecil dengan pangkat terbesar: 2² × 3 × 5 = 60 dengan banyak faktor (2 + 1)(1 + 1)(1 + 1) = 12, lebih kecil daripada 2⁵ × 3 = 96 atau 2³ × 3² = 72. Jebakan umum adalah memilih 2³ × 3² = 72 atau lupa bahwa faktor 1 dan n ikut dihitung.",
      },
    },
    "FPB dan KPK": {
      detail:
        "FPB (faktor persekutuan terbesar) adalah bilangan bulat positif terbesar yang membagi dua bilangan atau lebih, sedangkan KPK (kelipatan persekutuan terkecil) adalah bilangan bulat positif terkecil yang habis dibagi oleh semua bilangan tersebut. Dari faktorisasi prima, FPB diambil dari prima yang muncul di semua bilangan dengan pangkat terkecil, sedangkan KPK memakai semua prima yang muncul dengan pangkat terbesar.\n\nUntuk dua bilangan a dan b berlaku FPB(a, b) × KPK(a, b) = a × b, tetapi hubungan ini tidak berlaku untuk tiga bilangan atau lebih. FPB juga dapat dicari dengan algoritma Euklides, yaitu FPB(a, b) = FPB(b, a mod b) sampai sisanya 0. Kesalahan umum adalah tertukar antara soal 'paling banyak bungkus sama isi' (FPB) dan 'bertemu lagi setelah berapa hari' (KPK), serta memakai rumus hasil kali pada lebih dari dua bilangan. Tuliskan faktorisasi terlebih dahulu agar tidak keliru.",
      contohSoal: {
        soal: "Bu Sari memiliki 84 permen dan 126 cokelat. Keduanya akan dibagi ke dalam beberapa bungkus dengan isi permen dan cokelat sama banyak di setiap bungkus. Berapa bungkus terbanyak yang dapat dibuat, dan berapa permen serta cokelat dalam setiap bungkus?",
        jawaban: "42 bungkus; setiap bungkus berisi 2 permen dan 3 cokelat.",
        pembahasan:
          "Banyak bungkus harus membagi habis 84 dan 126, sehingga dicari FPB(84, 126). Faktorisasi 84 = 2² × 3 × 7 dan 126 = 2 × 3² × 7, sehingga FPB = 2 × 3 × 7 = 42. Setiap bungkus berisi 84 : 42 = 2 permen dan 126 : 42 = 3 cokelat. Jebakan umum adalah memakai KPK atau langsung membagi kedua bilangan tanpa memeriksa apakah isi tiap bungkus sama.",
      },
    },
    "Kongruensi": {
      detail:
        "Kongruensi adalah cara bekerja dengan sisa pembagian. Notasi a ≡ b (mod m) berarti m membagi a − b, atau a dan b bersisa sama saat dibagi m. Kongruensi dapat dijumlahkan, dikurangkan, dan dikalikan: jika a ≡ b (mod m) dan c ≡ d (mod m), maka a ± c ≡ b ± d (mod m) dan ac ≡ bd (mod m). Pembagian tidak bebas dilakukan; pembagian hanya boleh dilakukan dengan bilangan yang relatif prima terhadap m.\n\nUntuk menghitung pangkat besar, cari siklus sisa pangkat dari basis yang sudah direduksi modulo m, misalnya sisa 3ⁿ mod 7 berulang dengan periode 6. Teorema Euler membantu memangkas eksponen: a^φ(m) ≡ 1 (mod m) bila FPB(a, m) = 1. Kesalahan umum adalah menganggap a ≡ b selalu berarti a = b, atau membagi kedua ruas kongruensi tanpa memeriksa syarat FPB. Pada soal, sederhanakan basis dulu, temukan periodenya, lalu reduksi eksponen terhadap periode tersebut.",
      contohSoal: {
        soal: "Tentukan sisa pembagian 3^2025 oleh 7.",
        jawaban: "6",
        pembahasan:
          "Hitung sisa pangkat 3 modulo 7: 3¹ ≡ 3, 3² ≡ 2, 3³ ≡ 6, 3⁴ ≡ 4, 3⁵ ≡ 5, dan 3⁶ ≡ 1, sehingga periodenya 6. Karena 2025 = 6 × 337 + 3, maka 3^2025 ≡ 3³ ≡ 27 ≡ 6 (mod 7). Jebakan umum adalah memakai 2025 mod 6 sebagai sisa langsung atau lupa bahwa siklus dimulai dari pangkat 1, bukan 0.",
      },
    },
    "Bilangan prima": {
      detail:
        "Bilangan prima adalah bilangan bulat lebih dari 1 yang hanya memiliki dua faktor positif, yaitu 1 dan dirinya sendiri. Bilangan 1 bukan prima dan bukan komposit; 2 adalah satu-satunya prima genap, sedangkan semua prima lain ganjil. Untuk menguji keprimaan n, cukup memeriksa apakah n habis dibagi oleh bilangan prima p dengan p ≤ √n, karena jika n = ab dengan a, b > 1 maka salah satu faktornya paling besar √n.\n\nPrinsip inilah yang mendasari Saringan Eratosthenes: tulis bilangan 2 sampai n, coret kelipatan 2, 3, 5, dan seterusnya sampai √n, lalu bilangan yang tersisa adalah prima. Kesalahan umum: hanya menguji pembagi 2 dan 3, menganggap 1 prima, atau mengira 91 dan 87 prima padahal 91 = 7 × 13 dan 87 = 3 × 29. Dalam soal OSN, sifat bahwa di antara tiga bilangan berjarak 2 selalu ada kelipatan 3 sering dipakai untuk membatasi kemungkinan bilangan prima.",
      contohSoal: {
        soal: "Tentukan banyak bilangan prima p sehingga p, p + 2, dan p + 4 semuanya merupakan bilangan prima.",
        jawaban: "1 bilangan, yaitu p = 3.",
        pembahasan:
          "Untuk p = 3 diperoleh 3, 5, dan 7 yang semuanya prima. Untuk p > 3, bilangan p bersisa 1 atau 2 saat dibagi 3: jika p ≡ 1 (mod 3) maka p + 2 habis dibagi 3 dan lebih dari 3 sehingga komposit; jika p ≡ 2 (mod 3) maka p + 4 habis dibagi 3 dan lebih dari 3 sehingga komposit. Jebakan umum adalah lupa memeriksa p = 3 atau menganggap p = 2 memenuhi padahal 2 + 4 = 6 bukan prima.",
      },
    },
  },
  "aljabar": {
    "Operasi dan pemfaktoran": {
      detail:
        "Operasi aljabar meliputi penjumlahan, pengurangan, perkalian, dan pembagian bentuk aljabar. Suku sejenis (variabel dan pangkatnya sama) dapat digabung dengan menjumlahkan koefisiennya, sedangkan perkalian memakai sifat distributif a(b + c) = ab + ac. Pemfaktoran adalah kebalikannya: mengubah penjumlahan menjadi perkalian, dimulai dengan mengeluarkan faktor persekutuan lalu memakai identitas.\n\nIdentitas kunci: a² − b² = (a − b)(a + b), a² ± 2ab + b² = (a ± b)², dan a³ ± b³ = (a ± b)(a² ∓ ab + b²). Pemfaktoran silang dipakai untuk ax² + bx + c. Kesalahan umum adalah menulis (a + b)² = a² + b², salah tanda saat menguraikan −(x − 3), atau berhenti sebelum faktor linear habis. Pemfaktoran yang tepat menyederhanakan pecahan aljabar dan membantu menyelesaikan persamaan dengan mengubahnya menjadi bentuk hasil kali = 0.",
      contohSoal: {
        soal: "Faktorkan bentuk 4x² − 9y² + 6y − 1 menjadi hasil kali dua faktor linear.",
        jawaban: "(2x − 3y + 1)(2x + 3y − 1)",
        pembahasan:
          "Kelompokkan tiga suku terakhir sebagai bentuk kuadrat: 9y² − 6y + 1 = (3y − 1)². Maka 4x² − 9y² + 6y − 1 = (2x)² − (3y − 1)², yang merupakan selisih dua kuadrat sehingga terfaktor menjadi (2x − (3y − 1))(2x + (3y − 1)). Jebakan umum adalah salah mengeluarkan tanda minus sehingga (3y − 1) menjadi (3y + 1), atau mengira bentuk ini tidak dapat difaktorkan karena suku y berpangkat satu.",
      },
    },
    "Persamaan dan pertidaksamaan linear": {
      detail:
        "Persamaan linear satu variabel berbentuk ax + b = c dan diselesaikan dengan menjaga keseimbangan: setiap operasi dikenakan pada kedua ruas. Langkah praktisnya: hilangkan tanda kurung, kalikan dengan KPK penyebut, kumpulkan variabel di satu ruas dan konstanta di ruas lain, lalu bagi dengan koefisien variabel. Pertidaksamaan linear mengikuti langkah yang sama, tetapi solusinya berupa interval pada garis bilangan.\n\nAturan krusial: jika kedua ruas pertidaksamaan dikalikan atau dibagi bilangan negatif, arah tanda harus dibalik, misalnya −2x > 6 menjadi x < −3. Kesalahan umum adalah lupa membalik tanda, lupa mendistribusikan tanda minus ke semua suku dalam kurung, atau membagi dengan variabel yang bisa bernilai nol. Pada soal cerita, modelkan dulu kalimat menjadi persamaan atau pertidaksamaan, lalu periksa apakah jawaban masuk akal dan memenuhi batasan seperti banyak barang harus bilangan bulat tak negatif.",
      contohSoal: {
        soal: "Tentukan himpunan penyelesaian dari pertidaksamaan 5 − 2(x − 3) ≥ 3x − 4 untuk x bilangan real.",
        jawaban: "x ≤ 3",
        pembahasan:
          "Uraikan ruas kiri: 5 − 2x + 6 ≥ 3x − 4, sehingga 11 − 2x ≥ 3x − 4. Pindahkan suku: 15 ≥ 5x atau 5x ≤ 15, sehingga x ≤ 3. Jebakan umum adalah lupa mengubah −2(x − 3) menjadi −2x + 6, atau membagi 5x ≥ 15 tanpa memperhatikan bahwa tanda pertidaksamaan sudah dibalik saat variabel dipindahkan.",
      },
    },
    "Sistem persamaan linear dua variabel": {
      detail:
        "Sistem persamaan linear dua variabel (SPLDV) adalah dua atau lebih persamaan linear dengan dua variabel yang harus dipenuhi bersamaan, misalnya ax + by = c dan dx + ey = f. Metode eliminasi menghilangkan satu variabel dengan menyamakan koefisien lalu menjumlahkan atau mengurangkan persamaan; metode substitusi menyatakan satu variabel dari satu persamaan lalu memasukkannya ke persamaan lain; metode grafik mencari titik potong kedua garis.\n\nSPLDV memiliki tepat satu solusi jika garis berpotongan (a/d ≠ b/e), tidak memiliki solusi jika garis sejajar (a/d = b/e ≠ c/f), dan memiliki tak hingga solusi jika kedua garis berimpit. Kesalahan umum: salah tanda saat mengurangkan persamaan, mengeliminasi variabel tetapi lupa menyubstitusikan balik, atau tidak menjawab besaran yang ditanyakan. Pada soal cerita, definisikan variabel dengan jelas, susun dua persamaan, lalu periksa kembali dengan memasukkan nilai ke kedua persamaan awal.",
      contohSoal: {
        soal: "Di sebuah toko, harga 4 pensil dan 3 buku adalah Rp42.000, sedangkan harga 2 pensil dan 5 buku adalah Rp49.000. Tentukan harga 1 pensil dan 1 buku.",
        jawaban: "Rp12.500",
        pembahasan:
          "Misalkan harga pensil p dan buku b, maka 4p + 3b = 42.000 dan 2p + 5b = 49.000. Kalikan persamaan kedua dengan 2 menjadi 4p + 10b = 98.000, lalu kurangkan dengan persamaan pertama sehingga 7b = 56.000 dan b = 8.000; substitusi memberi 4p = 18.000 sehingga p = 4.500. Jadi p + b = 4.500 + 8.000 = Rp12.500. Jebakan umum adalah salah mengurangkan tanda atau menjawab harga salah satu barang saja padahal yang diminta jumlah keduanya.",
      },
    },
    "Persamaan kuadrat": {
      detail:
        "Persamaan kuadrat berbentuk ax² + bx + c = 0 dengan a ≠ 0. Akar-akarnya dapat dicari dengan pemfaktoran, melengkapkan kuadrat sempurna, atau rumus abc x = (−b ± √(b² − 4ac))/(2a). Diskriminan D = b² − 4ac menentukan jenis akar: D > 0 dua akar real berbeda, D = 0 dua akar real sama (kembar), dan D < 0 tidak memiliki akar real.\n\nJika x₁ dan x₂ adalah akar-akar, maka x₁ + x₂ = −b/a dan x₁x₂ = c/a. Dengan Vieta, bentuk simetris seperti x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ atau 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) dapat dihitung tanpa mencari akarnya. Kesalahan umum: lupa tanda negatif pada −b/a, mengira D = 0 berarti tidak punya akar, atau memakai rumus abc padahal pemfaktoran jauh lebih cepat. Selalu periksa apakah akar yang diminta real sebelum memakai sifat Vieta.",
      contohSoal: {
        soal: "Tentukan nilai m agar persamaan x² + (m − 3)x + m = 0 memiliki dua akar real yang berbeda.",
        jawaban: "m < 1 atau m > 9",
        pembahasan:
          "Dua akar real berbeda disyaratkan D > 0, dengan D = (m − 3)² − 4(1)(m) = m² − 10m + 9 = (m − 1)(m − 9). Pertidaksamaan (m − 1)(m − 9) > 0 dipenuhi oleh m < 1 atau m > 9. Jebakan umum adalah memakai D ≥ 0 yang juga memasukkan kasus akar kembar, atau salah menguraikan (m − 3)² menjadi m² − 9.",
      },
    },
    "Pola dan barisan": {
      detail:
        "Barisan bilangan adalah urutan bilangan yang mengikuti aturan tertentu, sedangkan deret adalah jumlah suku-sukunya. Barisan aritmetika memiliki beda tetap b = Uₙ − Uₙ₋₁ sehingga Uₙ = a + (n − 1)b dan jumlah n suku pertamanya Sₙ = n/2 (2a + (n − 1)b) = n/2 (a + Uₙ). Barisan geometri memiliki rasio tetap r = Uₙ/Uₙ₋₁ sehingga Uₙ = a rⁿ⁻¹ dan Sₙ = a(rⁿ − 1)/(r − 1) untuk r ≠ 1.\n\nJika pola belum jelas, buat tabel selisih tingkat pertama, kedua, dan seterusnya; barisan dengan selisih kedua konstan bersifat kuadratik. Kesalahan umum: salah menentukan banyak suku (off-by-one), menukar beda dengan rasio, atau memakai rumus Sₙ geometri untuk r = 1 yang seharusnya Sₙ = na. Pada soal OSN, cek apakah yang diminta suku ke-n, jumlah n suku, atau nilai n; sering jawabannya diperoleh dari menyamakan dua rumus Uₙ atau Sₙ.",
      contohSoal: {
        soal: "Suatu barisan aritmetika memiliki U₃ = 17 dan U₇ = 33. Tentukan jumlah 10 suku pertama barisan tersebut.",
        jawaban: "270",
        pembahasan:
          "Beda barisan b = (U₇ − U₃)/(7 − 3) = (33 − 17)/4 = 4. Dari U₃ = a + 2b = 17 diperoleh a = 17 − 8 = 9, sehingga S₁₀ = 10/2 (2 × 9 + 9 × 4) = 5(18 + 36) = 270. Jebakan umum adalah menganggap U₇ − U₃ = (7 − 3)b tetapi salah menghitung indeks awal, atau menulis U₃ = a + 3b padahal seharusnya a + 2b.",
      },
    },
  },
  "geometri": {
    "Sudut dan segitiga": {
      detail:
        "Sudut dibentuk oleh dua sinar yang bertemu di satu titik. Berdasarkan besar, sudut dikelompokkan menjadi lancip (< 90°), siku-siku (90°), tumpul (90° < x < 180°), dan lurus (180°). Jumlah sudut dalam segitiga selalu 180°, dan sudut luar sebuah segitiga sama dengan jumlah dua sudut dalam yang tidak berpelurus dengannya. Pada dua garis sejajar yang dipotong transversal, sudut sehadap, sudut dalam berseberangan, dan sudut luar berseberangan sama besar; sudut dalam sepihak berjumlah 180°.\n\nSegitiga juga memiliki sifat ketaksamaan: jumlah dua sisi selalu lebih besar dari sisi ketiga. Jenis segitiga dapat ditentukan dari sudut terbesar atau perbandingan kuadrat sisinya. Kesalahan umum: menganggap dua garis sejajar tanpa alasan, tertukar antara sudut dalam berseberangan dan sudut dalam sepihak, atau menjumlahkan sudut luar dengan sudut dalam yang berpelurus. Pada soal, tandai sudut yang sama dengan variabel, tuliskan persamaan dari sifat segitiga atau garis sejajar, lalu selesaikan.",
      contohSoal: {
        soal: "Pada segitiga ABC, besar ∠A = 45°. Garis bagi ∠B dan ∠C berpotongan di titik I. Tentukan besar ∠BIC.",
        jawaban: "112,5°",
        pembahasan:
          "Karena jumlah sudut segitiga ABC adalah 180°, maka ∠B + ∠C = 180° − 45° = 135°. Garis bagi membagi masing-masing sudut menjadi dua, sehingga dalam segitiga BIC berlaku ∠IBC + ∠ICB = (∠B + ∠C)/2 = 67,5°. Maka ∠BIC = 180° − 67,5° = 112,5°. Jebakan umum adalah menganggap ∠BIC = 90° + ∠A/2 tanpa menurunkan rumusnya, atau lupa bahwa jumlah ∠B + ∠C bukan 180°.",
      },
    },
    "Teorema Pythagoras": {
      detail:
        "Pada segitiga siku-siku, kuadrat sisi miring (hipotenusa) sama dengan jumlah kuadrat kedua sisi tegaknya: c² = a² + b². Sisi miring selalu berhadapan dengan sudut siku-siku dan merupakan sisi terpanjang. Kebalikannya juga berlaku: jika pada segitiga berlaku c² = a² + b² dengan c sisi terpanjang, maka segitiga itu siku-siku. Jika c² < a² + b² segitiga lancip, dan jika c² > a² + b² segitiga tumpul.\n\nTripel Pythagoras adalah tiga bilangan asli yang memenuhi teorema ini, misalnya 3-4-5, 5-12-13, 8-15-17, dan 7-24-25; kelipatannya juga tripel, seperti 6-8-10. Kesalahan umum: menempatkan sisi miring pada sisi yang salah, menjumlahkan akar secara langsung (√(a² + b²) ≠ a + b), atau lupa memeriksa apakah segitiga memang siku-siku. Pada soal kontekstual seperti tangga, bayangan, atau jarak titik, gambarlah sketsa dan identifikasi sisi miringnya terlebih dahulu.",
      contohSoal: {
        soal: "Sebuah tangga bersandar pada dinding tegak. Mula-mula jarak kaki tangga ke dinding 3 m dan ujung atasnya mencapai ketinggian 4 m. Jika kaki tangga digeser 1 m menjauhi dinding tanpa mengubah panjang tangga, berapa meter ujung atas tangga turun?",
        jawaban: "1 m",
        pembahasan:
          "Panjang tangga = √(3² + 4²) = √25 = 5 m. Setelah kaki tangga berjarak 4 m dari dinding, tinggi ujung atas = √(5² − 4²) = √9 = 3 m, sehingga turun 4 − 3 = 1 m. Jebakan umum adalah mengira panjang tangga berubah atau menggeser ketinggian dengan selisih yang sama seperti pergeseran kaki tangga.",
      },
    },
    "Kesebangunan dan kekongruenan": {
      detail:
        "Dua bangun disebut sebangun jika bentuknya sama: sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian sebanding. Untuk segitiga, cukup diperiksa salah satu syarat: dua pasang sudut sama (AA), ketiga sisi sebanding (SSS), atau dua sisi sebanding dan sudut yang diapit sama (SAS). Dua bangun kongruen jika bentuk dan ukurannya sama; segitiga kongruen dapat ditunjukkan dengan SSS, SAS, ASA, AAS, atau RHS (sisi miring dan satu sisi tegak untuk segitiga siku-siku).\n\nJika dua segitiga sebangun dengan faktor skala k, perbandingan keliling dan sisi-sisinya k, perbandingan luasnya k², dan untuk bangun ruang perbandingan volumenya k³. Kesalahan umum: memasangkan sisi yang tidak bersesuaian, menganggap dua segitiga sebangun hanya karena ada sudut yang sama tanpa memperhatikan posisi, atau memakai syarat kongruensi untuk kesebangunan. Pada soal, cari pasangan sudut sama terlebih dahulu (sering dari sudut bertolak belakang atau sudut dalam berseberangan), lalu tuliskan perbandingan sisi yang bersesuaian.",
      contohSoal: {
        soal: "Pada trapesium ABCD dengan AB sejajar CD, diagonal AC dan BD berpotongan di titik O. Jika AB = 12 cm dan CD = 8 cm, tentukan perbandingan luas segitiga AOB dan segitiga COD.",
        jawaban: "9 : 4",
        pembahasan:
          "Karena AB sejajar CD, sudut OAB = sudut OCD dan sudut OBA = sudut ODC (sudut dalam berseberangan), sehingga segitiga AOB sebangun dengan segitiga COD dengan faktor skala AB/CD = 12/8 = 3/2. Perbandingan luas dua segitiga sebangun sama dengan kuadrat perbandingan sisi bersesuaiannya, yaitu (3/2)² = 9/4, jadi luas AOB : luas COD = 9 : 4. Jebakan umum adalah menjawab 3 : 2 karena lupa bahwa luas berskala kuadrat, atau membalik perbandingan sehingga menjadi 4 : 9.",
      },
    },
    "Lingkaran": {
      detail:
        "Lingkaran adalah himpunan titik berjarak sama dari titik pusat. Rumus utamanya: keliling K = 2πr, luas L = πr², panjang busur = (α/360°) × 2πr, dan luas juring = (α/360°) × πr² untuk sudut pusat α. Sudut pusat besarnya dua kali sudut keliling yang menghadap busur yang sama, dan sudut keliling yang menghadap diameter selalu 90°. Segi empat tali busur memiliki sudut berhadapan yang berjumlah 180°.\n\nGaris singgung lingkaran tegak lurus jari-jari di titik singgung; dari titik luar P, dua garis singgung PA dan PB memiliki panjang sama. Panjang setengah tali busur yang berjarak d dari pusat adalah √(r² − d²), sehingga panjang tali busurnya 2√(r² − d²). Kesalahan umum: menukar diameter dan jari-jari, mengira sudut pusat sama dengan sudut keliling, atau memakai panjang busur untuk tali busur. Pada soal, buat sketsa, tarik jari-jari ke titik singgung atau titik busur, lalu gunakan Pythagoras atau sifat sudut lingkaran.",
      contohSoal: {
        soal: "Dari titik P di luar lingkaran berpusat O dan berjari-jari 10 cm, ditarik dua garis singgung PA dan PB dengan OP = 26 cm. Tentukan panjang PA dan luas layang-layang OAPB.",
        jawaban: "PA = 24 cm dan luas OAPB = 240 cm².",
        pembahasan:
          "Karena PA menyinggung lingkaran di A, maka OA ⊥ PA sehingga segitiga OAP siku-siku di A. Dengan Pythagoras, PA = √(OP² − OA²) = √(26² − 10²) = √(676 − 100) = √576 = 24 cm. Layang-layang OAPB terdiri atas dua segitiga siku-siku kongruen OAP dan OBP, sehingga luasnya 2 × (1/2 × 10 × 24) = 240 cm². Jebakan umum adalah menganggap OP sebagai sisi tegak atau menghitung luas hanya satu segitiga.",
      },
    },
    "Bangun ruang": {
      detail:
        "Bangun ruang tiga dimensi memiliki volume (isi) dan luas permukaan. Bentuk dasar yang wajib dikuasai: kubus (V = s³, LP = 6s²), balok (V = pℓt, LP = 2(pℓ + pt + ℓt)), prisma (V = luas alas × tinggi), limas (V = 1/3 × luas alas × tinggi), tabung (V = πr²t, LP = 2πr(r + t)), kerucut (V = 1/3 πr²t, LP = πr(r + s) dengan s = √(r² + t²)), dan bola (V = 4/3 πr³, LP = 4πr²).\n\nPada bangun gabungan, hitung volume dengan menjumlahkan bagian yang tidak tumpang tindih dan hitung luas permukaan hanya sisi yang benar-benar tampak di luar; jika dua bangun ditempel, permukaan kontaknya tidak dihitung. Selalu samakan satuan, misalnya 1 liter = 1 dm³ = 1.000 cm³. Kesalahan umum: lupa tutup atau alas pada wadah terbuka, mengurangkan luas bidang kontak dua kali, dan tertukar tinggi miring kerucut dengan tinggi tegak. Buat sketsa dan daftar bidang adalah langkah yang aman.",
      contohSoal: {
        soal: "Sebuah limas memiliki alas persegi bersisi 12 cm dan tinggi 8 cm. Tentukan volume dan luas permukaan limas tersebut.",
        jawaban: "Volume 384 cm³ dan luas permukaan 384 cm².",
        pembahasan:
          "Volume limas = 1/3 × luas alas × tinggi = 1/3 × 12² × 8 = 384 cm³. Tinggi sisi tegak = √(6² + 8²) = 10 cm (dari segitiga siku-siku yang dibentuk tinggi limas, apotema alas 6 cm, dan tinggi sisi tegak), sehingga luas permukaan = 144 + 4 × (1/2 × 12 × 10) = 144 + 240 = 384 cm². Jebakan umum adalah memakai tinggi limas 8 cm sebagai tinggi sisi tegak, padahal tinggi sisi tegak dihitung dengan Pythagoras.",
      },
    },
  },
  "kombinatorika": {
    "Aturan penjumlahan dan perkalian": {
      detail:
        "Aturan penjumlahan (aturan atau) dipakai ketika sebuah kejadian dapat terjadi melalui beberapa alternatif yang saling lepas. Jika ada m cara pada alternatif pertama dan n cara pada alternatif kedua, totalnya m + n cara. Aturan perkalian (aturan dan) dipakai untuk kejadian bertahap yang semuanya harus terjadi: jika tahap pertama m cara dan tahap kedua n cara, totalnya m × n cara. Aturan perkalian dapat digeneralisasi untuk sebarang banyak tahap.\n\nKunci penerapannya adalah mengenali kata hubung dan memastikan kasus tidak tumpang tindih; jika ada irisan, gunakan prinsip inklusi-eksklusi |A ∪ B| = |A| + |B| − |A ∩ B|. Kesalahan umum: menjumlahkan padahal tahapannya berurutan, mengalikan padahal alternatifnya saling lepas, atau menghitung susunan yang melanggar syarat lalu lupa menguranginya. Pada soal, pecah proses menjadi tahap-tahap, hitung cara tiap tahap, lalu kalikan; untuk syarat khusus, hitung total lalu kurangi kasus yang dilarang atau bagi per kasus.",
      contohSoal: {
        soal: "Dari kota A ke kota B tersedia 4 bus dan 3 kereta, sedangkan dari kota B ke kota C tersedia 2 bus dan 5 kereta. Tentukan banyak rute perjalanan dari A ke C melalui B jika tidak boleh menaiki jenis kendaraan yang sama dua kali berturut-turut.",
        jawaban: "26 rute",
        pembahasan:
          "Kasus pertama, naik bus dari A ke B lalu kereta dari B ke C: 4 × 5 = 20 cara. Kasus kedua, naik kereta dari A ke B lalu bus dari B ke C: 3 × 2 = 6 cara. Kedua kasus saling lepas sehingga totalnya 20 + 6 = 26 rute. Jebakan umum adalah menjawab 7 × 7 = 49 cara tanpa menerapkan syarat jenis kendaraan, atau menjumlahkan 4 + 5 + 3 + 2 alih-alih mengalikan cara tiap tahap.",
      },
    },
    "Permutasi": {
      detail:
        "Permutasi adalah banyak cara menyusun objek dengan memperhatikan urutan. Banyak permutasi r objek yang dipilih dari n objek adalah P(n, r) = n!/(n − r)!; jika semua n objek disusun, hasilnya n!. Fakta dasar 0! = 1 dan n! = n × (n − 1)!. Jika terdapat unsur yang sama, misalnya n₁ huruf sejenis, n₂ huruf sejenis lain, dan seterusnya, banyak susunan berbeda adalah n!/(n₁! n₂! … nₖ!).\n\nUntuk objek yang disusun melingkar, banyak susunannya (n − 1)! karena rotasi dianggap sama; jika ada dua objek yang harus berdampingan, ikat dulu keduanya sebagai satu blok lalu kalikan dengan banyak cara menukar posisi di dalam blok. Kesalahan umum: memakai kombinasi padahal posisi atau urutan berbeda, lupa membagi faktorial unsur yang sama, atau lupa mengalikan susunan internal blok. Tanyakan pada diri sendiri: apakah menukar dua objek menghasilkan susunan yang berbeda? Jika ya, gunakan permutasi.",
      contohSoal: {
        soal: "Lima orang duduk mengelilingi meja bundar. Jika dua orang tertentu harus selalu duduk berdampingan, tentukan banyak cara mereka duduk.",
        jawaban: "12 cara",
        pembahasan:
          "Ikat dua orang yang harus berdampingan sebagai satu blok, sehingga ada 4 objek yang disusun melingkar: (4 − 1)! = 3! = 6 cara. Di dalam blok, kedua orang dapat bertukar posisi sebanyak 2! = 2 cara, sehingga totalnya 6 × 2 = 12 cara. Jebakan umum adalah memakai 5! atau 4! tanpa mengalikan 2 susunan internal blok, atau lupa bahwa susunan melingkar dibagi banyak rotasi sehingga rumusnya (n − 1)!.",
      },
    },
    "Kombinasi": {
      detail:
        "Kombinasi adalah banyak cara memilih objek tanpa memperhatikan urutan. Banyak kombinasi r objek dari n objek ditulis C(n, r) dan dirumuskan C(n, r) = n!/(r!(n − r)!). Sifat penting: C(n, r) = C(n, n − r), C(n, 0) = C(n, n) = 1, dan C(n, r) = C(n − 1, r − 1) + C(n − 1, r) (identitas Pascal).\n\nPada soal pemilihan tim atau panitia, gunakan kombinasi karena urutan anggota tidak membedakan tim. Jika ada syarat seperti 'paling sedikit satu wanita' atau 'harus memuat anggota tertentu', uraikan menjadi kasus-kasus atau pakai komplemen (total dikurangi yang tidak memenuhi). Jika objek dibagi ke dalam beberapa kelompok berukuran sama tanpa nama, bagi dengan faktorial banyak kelompok agar tidak menghitung berulang. Kesalahan umum: memakai permutasi padahal urutan tidak penting, melupakan syarat khusus, atau menghitung kelompok yang berlabel sama sebagai benda berbeda.",
      contohSoal: {
        soal: "Dari 5 pria dan 5 wanita akan dibentuk tim yang terdiri atas 3 orang dengan syarat paling sedikit memuat 1 wanita. Tentukan banyak tim yang mungkin.",
        jawaban: "110 tim",
        pembahasan:
          "Cara tercepat adalah komplemen: total pemilihan 3 orang dari 10 orang adalah C(10, 3) = 120 tim, sedangkan tim tanpa wanita berarti memilih 3 dari 5 pria, yaitu C(5, 3) = 10 tim. Maka banyak tim dengan paling sedikit 1 wanita adalah 120 − 10 = 110. Jebakan umum adalah menjumlahkan kasus 1 wanita, 2 wanita, dan 3 wanita tetapi salah menghitung salah satu suku, atau menjawab 120 karena mengabaikan syarat.",
      },
    },
    "Prinsip sangkar burung": {
      detail:
        "Prinsip sangkar burung (pigeonhole principle) menyatakan bahwa jika n objek dimasukkan ke dalam k wadah, maka paling sedikit satu wadah berisi paling sedikit ⌈n/k⌉ objek, dengan ⌈x⌉ adalah bilangan bulat terkecil yang ≥ x. Bentuk dasarnya: jika n > k, pasti ada wadah berisi minimal dua objek. Prinsip ini membuktikan kepastian ('pasti ada'), bukan sekadar kemungkinan, sehingga sering muncul pada soal 'paling sedikit berapa ... agar dijamin ...'.\n\nStrategi menjawab: tentukan sangkar (kategori) dan burung (objek), cari skenario terburuk yang masih menghindari kesimpulan, lalu tambah satu objek agar kesimpulan pasti terjadi. Sering kali sangkar dikonstruksi dari sisa pembagian atau kelompok bilangan tertentu. Kesalahan umum: memakai floor alih-alih ceil, menukar banyak objek dan banyak wadah, atau menganggap prinsip berlaku untuk kasus yang belum tentu. Untuk soal selisih tertentu, kelompokkan bilangan ke dalam rantai atau pasangan yang berjarak tersebut lebih dahulu.",
      contohSoal: {
        soal: "Berapa banyak bilangan yang paling sedikit harus dipilih dari himpunan {1, 2, 3, …, 20} agar dijamin terdapat dua bilangan yang selisihnya 5?",
        jawaban: "11 bilangan",
        pembahasan:
          "Kelompokkan bilangan berdasarkan sisanya modulo 5 menjadi 5 rantai: {1, 6, 11, 16}, {2, 7, 12, 17}, {3, 8, 13, 18}, {4, 9, 14, 19}, dan {5, 10, 15, 20}. Dalam setiap rantai, dua bilangan berurutan berselisih 5, sehingga agar tidak ada dua bilangan berselisih 5 kita maksimal memilih 2 bilangan per rantai (misalnya posisi pertama dan ketiga), total 10 bilangan. Maka memilih 11 bilangan pasti memuat dua bilangan berselisih 5. Jebakan umum adalah mengira jawabannya 6 karena hanya ada 5 kategori sisa modulo, padahal tiap kategori masih memuat hingga 4 bilangan yang berjarak 5.",
      },
    },
    "Peluang": {
      detail:
        "Peluang suatu kejadian A adalah ukuran kemungkinan terjadinya A, dihitung P(A) = n(A)/n(S), dengan n(A) banyak hasil yang diinginkan dan n(S) banyak seluruh hasil yang mungkin. Rumus ini berlaku bila setiap hasil dalam ruang sampel S berpeluang sama. Nilai peluang selalu 0 ≤ P(A) ≤ 1; P(A) = 0 untuk kejadian mustahil dan P(A) = 1 untuk kejadian pasti. Peluang komplemen kejadian A adalah P(Aᶜ) = 1 − P(A).\n\nUntuk kejadian saling lepas berlaku P(A ∪ B) = P(A) + P(B); untuk kejadian saling bebas berlaku P(A ∩ B) = P(A) × P(B). Frasa 'paling sedikit satu' biasanya lebih mudah lewat komplemen 'tidak ada satu pun'. Kesalahan umum: menganggap semua hasil sama mungkin padahal tidak (misalnya dua koin dianggap memiliki tiga hasil), menjumlahkan peluang kejadian yang beririsan, atau lupa membedakan pengambilan dengan dan tanpa pengembalian. Pada pengambilan bertahap tanpa pengembalian, penyebut dan pembilang berubah setiap tahap.",
      contohSoal: {
        soal: "Dari 7 bola bernomor 1 sampai 7 diambil 2 bola sekaligus secara acak. Tentukan peluang jumlah kedua nomor bola yang terambil adalah bilangan ganjil.",
        jawaban: "4/7",
        pembahasan:
          "Jumlah dua bilangan ganjil jika dan hanya jika satu nomor ganjil dan satu nomor genap. Terdapat 4 nomor ganjil dan 3 nomor genap, sehingga banyak pasangan yang diinginkan 4 × 3 = 12, sedangkan seluruh pasangan adalah C(7, 2) = 21. Peluangnya 12/21 = 4/7. Jebakan umum adalah menganggap urutan pengambilan penting sehingga memakai 7 × 6 = 42 ruang sampel, padahal pengambilan sekaligus tidak memperhatikan urutan.",
      },
    },
  },
  "statistika": {
    "Penyajian data": {
      detail:
        "Data dapat disajikan dalam tabel distribusi frekuensi, diagram batang, diagram garis, diagram lingkaran, histogram, poligon, atau diagram kotak-garis. Diagram batang cocok untuk membandingkan kategori diskrit, diagram garis untuk menunjukkan perubahan dari waktu ke waktu, diagram lingkaran untuk proporsi bagian terhadap keseluruhan, sedangkan histogram untuk sebaran data numerik berkelompok dengan batang yang saling berhimpit.\n\nPada diagram lingkaran, besar sudut sektor = (frekuensi/total) × 360° dan persentase = (frekuensi/total) × 100%; jumlah seluruh sektor harus 360° atau 100%. Pada histogram, luas batang sebanding dengan frekuensi bila lebar kelas berbeda. Kesalahan umum: menjumlahkan persentase yang tidak 100%, salah membaca skala sumbu, menukar frekuensi dengan frekuensi relatif, atau memakai diagram garis untuk data kategorik. Sebelum menghitung, periksa total frekuensi dan satuan pada grafik.",
      contohSoal: {
        soal: "Diagram lingkaran data ekstrakurikuler 200 siswa menunjukkan sepak bola 30%, basket 25%, tari 20%, dan sisanya menyanyi. Tentukan banyak siswa yang menyanyi dan besar sudut sektor tari pada diagram lingkaran.",
        jawaban: "50 siswa menyanyi; sudut sektor tari 72°.",
        pembahasan:
          "Persentase siswa menyanyi = 100% − (30% + 25% + 20%) = 25%, sehingga banyaknya 25% × 200 = 50 siswa. Besar sudut sektor tari = 20% × 360° = 72°. Jebakan umum adalah menghitung sudut tari dari banyak siswa tanpa mengubahnya menjadi persentase, atau lupa bahwa persentase menyanyi harus dicari dari sisa 100% terlebih dahulu.",
      },
    },
    "Rata-rata": {
      detail:
        "Rata-rata (mean) adalah jumlah seluruh data dibagi banyak data: x̄ = (Σxᵢ)/n. Jika data disajikan dalam tabel frekuensi, x̄ = (Σfᵢxᵢ)/(Σfᵢ), bukan rata-rata biasa dari nilai yang berbeda. Rata-rata gabungan dua kelompok dihitung dengan menjumlahkan total nilai kedua kelompok lalu membagi total banyak data: x̄ = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂), sehingga kelompok yang datanya lebih banyak memiliki bobot lebih besar.\n\nRata-rata bersifat sangat dipengaruhi nilai ekstrem (outlier). Jika setiap data ditambah c, rata-ratanya bertambah c; jika setiap data dikali k, rata-ratanya dikali k. Kesalahan umum: merata-ratakan dua rata-rata tanpa memperhitungkan banyak data, lupa bahwa banyak data bertambah saat siswa baru bergabung, atau salah membagi saat menjumlahkan nilai. Gunakan hubungan jumlah data = rata-rata × banyak data untuk menyelesaikan soal perubahan rata-rata tanpa menghitung semua data satu per satu.",
      contohSoal: {
        soal: "Rata-rata nilai 30 siswa kelas A adalah 78, sedangkan rata-rata nilai 20 siswa kelas B adalah 84. Tentukan rata-rata nilai gabungan kedua kelas.",
        jawaban: "80,4",
        pembahasan:
          "Jumlah nilai kelas A = 30 × 78 = 2.340 dan kelas B = 20 × 84 = 1.680, sehingga jumlah seluruhnya 4.020 untuk 50 siswa. Rata-rata gabungan = 4.020 : 50 = 80,4. Jebakan umum adalah langsung merata-ratakan 78 dan 84 menjadi 81 tanpa membobot jumlah siswa tiap kelas yang berbeda.",
      },
    },
    "Median dan modus": {
      detail:
        "Median adalah nilai tengah data setelah diurutkan dari terkecil ke terbesar. Untuk n ganjil, median adalah data ke-(n + 1)/2; untuk n genap, median adalah rata-rata dua data tengah, yaitu data ke-n/2 dan ke-(n/2 + 1). Pada tabel frekuensi, median ditentukan dengan mencari kelas atau data tempat frekuensi kumulatif mencapai setengah total data. Modus adalah nilai yang paling sering muncul; suatu data dapat tidak memiliki modus atau memiliki lebih dari satu modus (bimodal/multimodal).\n\nMedian dan modus lebih tahan terhadap outlier dibanding rata-rata. Kesalahan umum: lupa mengurutkan data sebelum mencari median, lupa membagi dua dua data tengah pada n genap, atau mengira modus harus tunggal. Pada data simetris, mean, median, dan modus berdekatan; pada data miring, ketiganya dapat berbeda. Untuk melengkapi data yang hilang, jumlahkan frekuensi dan gunakan definisi posisi median, lalu periksa kembali urutan datanya.",
      contohSoal: {
        soal: "Data banyak buku yang dibaca 8 siswa: 2, 3, 3, 4, 5, 6, 8, 10. Tentukan median dan modus data tersebut. Jika data 10 diganti menjadi 4, tentukan median dan modus yang baru.",
        jawaban: "Semula median 4,5 dan modus 3; setelah perubahan median 4 dan modus 3 serta 4.",
        pembahasan:
          "Data semula sudah terurut dengan n = 8, sehingga median = (data ke-4 + data ke-5)/2 = (4 + 5)/2 = 4,5 dan modusnya 3 karena paling sering muncul. Setelah 10 diganti 4, data menjadi 2, 3, 3, 4, 4, 5, 6, 8 dengan median (4 + 4)/2 = 4, sedangkan nilai 3 dan 4 sama-sama muncul dua kali sehingga data menjadi bimodal. Jebakan umum adalah mengira modus harus satu nilai atau lupa mengurutkan ulang data setelah perubahan.",
      },
    },
    "Kuartil dan jangkauan": {
      detail:
        "Kuartil membagi data terurut menjadi empat bagian yang sama banyak. Q₁ (kuartil bawah) adalah median dari separuh data bawah, Q₂ adalah median seluruh data, dan Q₃ (kuartil atas) adalah median dari separuh data atas; untuk data berukuran genap, separuh bawah dan atas tidak menyertakan median. Jangkauan (range) R = x_maks − x_min menunjukkan sebaran seluruh data, sedangkan jangkauan antarkuartil JAK = Q₃ − Q₁ menunjukkan sebaran 50% data tengah dan lebih tahan terhadap outlier.\n\nJangkauan semiinterkuartil adalah (Q₃ − Q₁)/2. Data terurut dapat divisualisasikan dengan diagram kotak-garis yang menandai nilai minimum, Q₁, Q₂, Q₃, dan maksimum. Kesalahan umum: menghitung kuartil tanpa mengurutkan data, membingungkan JAK dengan jangkauan, atau salah membagi data saat n ganjil maupun genap. Pada soal perbandingan dua kelompok data, laporkan ukuran pemusatan dan penyebaran sekaligus karena dua kelompok dapat memiliki median sama tetapi sebaran berbeda.",
      contohSoal: {
        soal: "Diketahui data terurut: 4, 5, 6, 8, 9, 10, 12, 15. Tentukan Q₁, Q₃, jangkauan antarkuartil, dan jangkauan data tersebut.",
        jawaban: "Q₁ = 5,5; Q₃ = 11; JAK = 5,5; jangkauan = 11.",
        pembahasan:
          "Karena n = 8 genap, separuh bawah adalah 4, 5, 6, 8 sehingga Q₁ = (5 + 6)/2 = 5,5, dan separuh atas adalah 9, 10, 12, 15 sehingga Q₃ = (10 + 12)/2 = 11. Jadi JAK = Q₃ − Q₁ = 11 − 5,5 = 5,5, sedangkan jangkauan = 15 − 4 = 11. Jebakan umum adalah tertukar antara JAK (data tengah) dan jangkauan (seluruh data), atau membagi data dengan memasukkan median sehingga kuartil bergeser.",
      },
    },
    "Penafsiran data": {
      detail:
        "Penafsiran data adalah kemampuan membaca, membandingkan, dan menarik kesimpulan dari data secara kritis. Grafik dapat menyesatkan jika sumbu vertikal tidak dimulai dari nol, skala tidak konsisten, lebar batang berbeda, atau gambar tiga dimensi memperbesar perbedaan kecil. Karena itu, periksa dulu sumbu, satuan, banyak data, dan apakah data berasal dari sampel yang representatif sebelum menyimpulkan.\n\nDua hal pokok yang harus dibedakan: korelasi (dua variabel cenderung berubah bersama) tidak sama dengan kausalitas (satu menyebabkan yang lain), dan ukuran pemusatan saja tidak cukup tanpa ukuran penyebaran. Kesalahan umum: menyimpulkan sebab-akibat dari grafik, menggeneralisasi dari sampel kecil atau bias, serta mengabaikan variabel lain yang memengaruhi. Kesimpulan yang baik menyebut populasi atau sampel, ukuran yang dibandingkan, arah perbedaan, dan keterbatasannya. Dalam soal OSN, tanyakan apakah data cukup, apakah perbandingan adil, dan apakah ada penjelasan alternatif.",
      contohSoal: {
        soal: "Data penjualan es krim dan jumlah orang yang tenggelam di sebuah pantai sama-sama meningkat pada bulan-bulan musim panas. Seorang siswa menyimpulkan bahwa makan es krim menyebabkan orang tenggelam. Apakah kesimpulan itu tepat? Jelaskan.",
        jawaban: "Tidak tepat; hubungan tersebut hanya korelasi, bukan bukti sebab-akibat.",
        pembahasan:
          "Kenaikan kedua data terjadi bersamaan karena dipengaruhi faktor ketiga, yaitu musim panas: penjualan es krim naik dan lebih banyak orang berenang sehingga risiko tenggelam meningkat. Data yang hanya menunjukkan dua variabel bergerak searah tidak cukup membuktikan bahwa satu menyebabkan yang lain; diperlukan bukti tambahan atau eksperimen yang mengontrol variabel lain. Jebakan umum adalah langsung menyimpulkan kausalitas dari korelasi atau mengabaikan variabel perancu (confounding).",
      },
    },
  },
};
