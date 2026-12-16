// Silabus OSN jenjang SMA untuk bidang eksakta.
// Setiap modul memuat ringkasan, poin konsep, rumus kunci, tryout, video, dan preset AR.
// model3d hanya dipakai pada modul anatomi/fisiologi yang relevan.
export const silabusSmaIpa = {
  matematika: [
    {
      slug: "aljabar",
      judul: "Aljabar",
      ringkas:
        "Aljabar OSN menuntut manipulasi ekspresi, sifat akar polinomial, dan penyelesaian sistem persamaan secara elegan. Fokusnya bukan sekadar berhitung, melainkan mengenali struktur dan memilih substitusi yang tepat.",
      poin: [
        {
          istilah: "Persamaan dan pertidaksamaan",
          isi: "Penyelesaian harus memperhatikan domain dan tanda, terutama pada bentuk rasional dan bentuk akar. Pertidaksamaan diselesaikan dengan titik kritis dan uji tanda pada garis bilangan.",
        },
        {
          istilah: "Fungsi kuadrat",
          isi: "Bentuk kanonik f(x) = a(x - h)² + k langsung menunjukkan titik puncak dan arah bukaan. Diskriminan menentukan jumlah serta sifat akar real.",
        },
        {
          istilah: "Sistem persamaan",
          isi: "Substitusi dan eliminasi menjadi dasar, tetapi sistem simetris lebih cepat diselesaikan dengan p = x + y dan q = xy. Sistem homogen sering memanfaatkan perbandingan antar variabel.",
        },
        {
          istilah: "Polinomial dan Vieta",
          isi: "Jumlah dan hasil kali akar memungkinkan penghitungan ekspresi simetris tanpa mencari akar satu per satu. Teorema sisa menghubungkan nilai polinomial dengan pembagian oleh (x - a).",
        },
        {
          istilah: "Fungsi dan persamaan fungsional",
          isi: "Soal OSN sering meminta menentukan f(x) dari relasi seperti f(x) + 2f(1/x) = 3x. Substitusi nilai dan pencocokan bentuk adalah strategi utamanya.",
        },
      ],
      rumus: [
        {
          nama: "Rumus abc",
          rumus: "x = (-b ± √(b² - 4ac)) / 2a",
          ket: "Menentukan akar persamaan kuadrat ax² + bx + c = 0 dengan a ≠ 0.",
        },
        {
          nama: "Diskriminan",
          rumus: "D = b² - 4ac",
          ket: "D > 0 dua akar real berbeda, D = 0 akar kembar, D < 0 tidak ada akar real.",
        },
        {
          nama: "Jumlah dan hasil kali akar",
          rumus: "x₁ + x₂ = -b/a dan x₁x₂ = c/a",
          ket: "Dipakai untuk menghitung ekspresi simetris akar tanpa mencari akarnya.",
        },
        {
          nama: "Bentuk puncak",
          rumus: "f(x) = a(x + b/2a)² + (4ac - b²)/4a",
          ket: "Titik puncak parabola berada di x = -b/2a.",
        },
      ],
      tryout: [
        {
          tanya: "Jika x₁ dan x₂ adalah akar persamaan x² - 5x + 3 = 0, maka nilai x₁² + x₂² adalah ...",
          pilihan: ["16", "19", "22", "25"],
          jawaban: 1,
          bahas: "Gunakan x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ = 25 - 6 = 19. Pengecoh 25 hanya memakai jumlah akar tanpa mengoreksi hasil kali.",
        },
        {
          tanya: "Fungsi f memenuhi f(x) + 2f(1/x) = 3x untuk x ≠ 0. Nilai f(2) adalah ...",
          pilihan: ["-1", "1", "2", "3"],
          jawaban: 0,
          bahas: "Substitusi x = 2 dan x = 1/2 menghasilkan dua persamaan linear; penyelesaiannya f(2) = -1. Pengecoh 1 muncul jika koefisien 2 pada f(1/x) diabaikan.",
        },
        {
          tanya: "Jika x + 1/x = 3, maka nilai x³ + 1/x³ adalah ...",
          pilihan: ["18", "21", "24", "27"],
          jawaban: 0,
          bahas: "Gunakan identitas a³ + b³ = (a + b)³ - 3ab(a + b), sehingga hasilnya 27 - 9 = 18. Pengecoh 27 hanya memangkatkan jumlah tanpa mengurangi suku silang.",
        },
      ],
      video: "aljabar OSN SMA pembahasan soal",
      ar: "grafik",
    },
    {
      slug: "geometri",
      judul: "Geometri",
      ringkas:
        "Geometri OSN menekankan pembuktian dan perhitungan pada segitiga, lingkaran, serta bangun ruang. Alat bantu seperti kesebangunan, aturan sinus, dan kuasa titik sering menjadi kunci penyelesaian.",
      poin: [
        {
          istilah: "Segitiga dan garis istimewa",
          isi: "Garis berat, garis tinggi, garis bagi, dan garis sumbu memiliki sifat perpotongan yang khas. Titik berat membagi garis berat dengan perbandingan 2 : 1 dari titik sudut.",
        },
        {
          istilah: "Lingkaran",
          isi: "Sudut keliling yang menghadap busur sama besarnya, sedangkan sudut pusat dua kali sudut keliling. Garis singgung selalu tegak lurus jari-jari di titik singgung.",
        },
        {
          istilah: "Kesebangunan dan perbandingan",
          isi: "Dua segitiga sebangun jika sudut-sudutnya bersesuaian atau sisi-sisinya sebanding. Perbandingan luas segitiga sebangun sama dengan kuadrat faktor skalanya.",
        },
        {
          istilah: "Kuasa titik",
          isi: "Untuk titik di luar lingkaran, hasil kali jarak ke dua titik potong pada sebarang garis potong selalu tetap. Sifat ini mempercepat perhitungan panjang tanpa mencari sudut.",
        },
        {
          istilah: "Koordinat dan vektor",
          isi: "Banyak soal geometri menjadi mudah jika titik diletakkan pada bidang koordinat. Vektor membantu membuktikan kolinearitas dan hubungan tegak lurus.",
        },
      ],
      rumus: [
        {
          nama: "Teorema Pythagoras",
          rumus: "c² = a² + b²",
          ket: "Berlaku pada segitiga siku-siku dengan c sebagai sisi miring.",
        },
        {
          nama: "Aturan sinus",
          rumus: "a / sin A = b / sin B = c / sin C = 2R",
          ket: "R adalah jari-jari lingkaran luar segitiga.",
        },
        {
          nama: "Rumus Heron",
          rumus: "L = √(s(s - a)(s - b)(s - c))",
          ket: "s = (a + b + c)/2 adalah setengah keliling segitiga.",
        },
        {
          nama: "Kuasa titik",
          rumus: "PA · PB = PC · PD",
          ket: "Berlaku untuk dua garis potong dari titik P di luar lingkaran.",
        },
      ],
      tryout: [
        {
          tanya: "Segitiga dengan panjang sisi 13, 14, dan 15 memiliki luas ...",
          pilihan: ["80", "84", "88", "90"],
          jawaban: 1,
          bahas: "Dengan s = 21, rumus Heron memberi √(21 × 8 × 7 × 6) = √7056 = 84. Pengecoh 90 sering muncul dari perkalian alas dan tinggi yang salah.",
        },
        {
          tanya: "Tali busur sebuah lingkaran berjari-jari 5 berjarak 3 dari pusat. Panjang tali busur tersebut adalah ...",
          pilihan: ["4", "6", "8", "10"],
          jawaban: 2,
          bahas: "Setengah tali busur = √(5² - 3²) = 4, sehingga panjang totalnya 8. Pengecoh 4 hanya mengambil setengah panjang tali busur.",
        },
        {
          tanya: "Dari titik P di luar lingkaran, garis potong pertama memotong lingkaran di A dan B dengan PA = 4 dan PB = 9. Garis potong kedua memotong di C dan D dengan PC = 3. Panjang PD adalah ...",
          pilihan: ["12", "10", "9", "15"],
          jawaban: 0,
          bahas: "Kuasa titik memberi PA · PB = PC · PD, sehingga 4 × 9 = 3 × PD dan PD = 12. Pengecoh 9 muncul jika PB dianggap sama dengan PD.",
        },
      ],
      video: "geometri OSN SMA lingkaran dan segitiga",
      ar: "bangun",
    },
    {
      slug: "teori-bilangan",
      judul: "Teori Bilangan",
      ringkas:
        "Teori bilangan OSN membahas keterbagian, kongruensi, dan persamaan bilangan bulat. Soal sering menuntut pola pikir modular serta penggunaan teorema klasik secara tepat.",
      poin: [
        {
          istilah: "Keterbagian dan faktor persekutuan",
          isi: "Algoritma Euclid menghitung FPB secara efisien melalui pembagian berulang. Identitas Bezout menjamin adanya kombinasi linear bilangan bulat yang sama dengan FPB.",
        },
        {
          istilah: "Kongruensi modular",
          isi: "Kongruensi menjaga operasi penjumlahan, pengurangan, dan perkalian. Pangkat besar disederhanakan dengan mencari periode sisa atau memakai teorema Fermat.",
        },
        {
          istilah: "Fungsi Euler dan sisa",
          isi: "φ(n) menghitung banyak bilangan 1 sampai n yang relatif prima terhadap n. Untuk n = pq dengan p dan q prima, φ(n) = (p - 1)(q - 1).",
        },
        {
          istilah: "Persamaan Diophantine",
          isi: "Persamaan linear ax + by = c memiliki solusi bulat jika dan hanya jika FPB(a, b) membagi c. Solusi umum dibangun dari satu solusi khusus.",
        },
        {
          istilah: "Aritmetika modulo lanjut",
          isi: "Teorema sisa Tiongkok menggabungkan beberapa kongruensi dengan modulus saling prima. Invers modulo hanya ada jika bilangan dan modulus relatif prima.",
        },
      ],
      rumus: [
        {
          nama: "Definisi kongruensi",
          rumus: "a ≡ b (mod m) ⇔ m membagi (a - b)",
          ket: "Kongruensi mempertahankan hasil operasi aritmetika dasar.",
        },
        {
          nama: "Teorema kecil Fermat",
          rumus: "a^(p - 1) ≡ 1 (mod p)",
          ket: "Berlaku untuk p prima dan a yang tidak habis dibagi p.",
        },
        {
          nama: "Fungsi Euler",
          rumus: "φ(n) = n × Π (1 - 1/p)",
          ket: "Perkalian dilakukan untuk setiap faktor prima p dari n.",
        },
        {
          nama: "Identitas Bezout",
          rumus: "ax + by = FPB(a, b)",
          ket: "Selalu ada bilangan bulat x dan y yang memenuhi persamaan tersebut.",
        },
      ],
      tryout: [
        {
          tanya: "Sisa pembagian 3²⁰²⁶ oleh 7 adalah ...",
          pilihan: ["4", "2", "6", "1"],
          jawaban: 0,
          bahas: "Karena 3⁶ ≡ 1 (mod 7) dan 2026 = 6 × 337 + 4, sisanya sama dengan 3⁴ = 81 ≡ 4. Pengecoh 1 muncul jika eksponen dianggap kelipatan 6.",
        },
        {
          tanya: "Banyak bilangan bulat dari 1 sampai 100 yang relatif prima terhadap 100 adalah ...",
          pilihan: ["40", "50", "60", "20"],
          jawaban: 0,
          bahas: "φ(100) = 100 × (1 - 1/2) × (1 - 1/5) = 40. Pengecoh 50 hanya membuang kelipatan 2 tanpa memperhitungkan kelipatan 5.",
        },
        {
          tanya: "Banyak pasangan bilangan bulat positif (x, y) yang memenuhi 7x + 11y = 100 adalah ...",
          pilihan: ["1", "2", "3", "0"],
          jawaban: 0,
          bahas: "Modulo 7 memberi 4y ≡ 2, sehingga y ≡ 4 (mod 7). Nilai y = 4 menghasilkan x = 8, sedangkan y = 11 sudah membuat x negatif, jadi hanya ada satu solusi.",
        },
      ],
      video: "teori bilangan OSN SMA kongruensi",
      ar: "grafik",
    },
    {
      slug: "kombinatorika",
      judul: "Kombinatorika",
      ringkas:
        "Kombinatorika OSN menguji cara menghitung secara sistematis tanpa mencacah satu per satu. Prinsip pencacahan, inklusi-eksklusi, dan pigeonhole menjadi perangkat utama.",
      poin: [
        {
          istilah: "Aturan perkalian dan penjumlahan",
          isi: "Pilihan yang terjadi bersamaan dikalikan, sedangkan pilihan yang saling lepas dijumlahkan. Memecah kasus dengan tepat mencegah penghitungan ganda.",
        },
        {
          istilah: "Permutasi dan kombinasi",
          isi: "Permutasi memperhatikan urutan, kombinasi tidak. Unsur yang identik harus dibagi dengan faktorial banyaknya pengulangan.",
        },
        {
          istilah: "Prinsip inklusi-eksklusi",
          isi: "Untuk dua himpunan, |A ∪ B| = |A| + |B| - |A ∩ B|. Untuk tiga himpunan, koreksi dilakukan bergantian hingga irisan ketiganya.",
        },
        {
          istilah: "Prinsip pigeonhole",
          isi: "Jika n objek dimasukkan ke k kotak dan n > k, minimal satu kotak berisi lebih dari satu objek. Versi diperumum memakai batas rata-rata.",
        },
        {
          istilah: "Bintang dan pembatas",
          isi: "Banyak solusi bilangan cacah x₁ + ... + xₖ = n adalah C(n + k - 1, k - 1). Syarat batas bawah diselesaikan dengan substitusi variabel baru.",
        },
      ],
      rumus: [
        {
          nama: "Permutasi",
          rumus: "P(n, r) = n! / (n - r)!",
          ket: "Menyusun r objek berbeda dari n objek dengan memperhatikan urutan.",
        },
        {
          nama: "Kombinasi",
          rumus: "C(n, r) = n! / (r!(n - r)!)",
          ket: "Memilih r objek dari n objek tanpa memperhatikan urutan.",
        },
        {
          nama: "Inklusi-eksklusi dua himpunan",
          rumus: "|A ∪ B| = |A| + |B| - |A ∩ B|",
          ket: "Mengoreksi elemen yang terhitung dua kali.",
        },
        {
          nama: "Bintang dan pembatas",
          rumus: "C(n + k - 1, k - 1)",
          ket: "Banyak solusi bilangan cacah dari persamaan dengan k variabel.",
        },
      ],
      tryout: [
        {
          tanya: "Banyak susunan huruf berbeda yang dapat dibentuk dari kata MATEMATIKA adalah ...",
          pilihan: ["151.200", "302.400", "604.800", "907.200"],
          jawaban: 0,
          bahas: "Huruf M, A, dan T masing-masing berulang 2, 3, dan 2 kali, sehingga banyak susunan = 10! / (2! × 3! × 2!) = 151.200. Pengecoh 302.400 muncul jika pengulangan A dianggap hanya 2.",
        },
        {
          tanya: "Banyak lintasan terpendek dari titik (0,0) ke (4,3) yang hanya boleh bergerak ke kanan atau ke atas adalah ...",
          pilihan: ["21", "35", "42", "56"],
          jawaban: 1,
          bahas: "Setiap lintasan memuat 4 langkah kanan dan 3 langkah atas, sehingga banyaknya C(7,3) = 35. Pengecoh 21 adalah C(7,2) yang keliru memilih jumlah langkah.",
        },
        {
          tanya: "Minimal banyak orang yang perlu dikumpulkan agar pasti ada dua orang yang lahir pada bulan yang sama adalah ...",
          pilihan: ["12", "13", "24", "25"],
          jawaban: 1,
          bahas: "Dengan 12 bulan sebagai kotak, 13 orang menjamin satu bulan berisi sedikitnya dua orang. Pengecoh 12 justru memungkinkan setiap bulan diisi tepat satu orang.",
        },
      ],
      video: "kombinatorika OSN SMA inklusi eksklusi",
      ar: "grafik",
    },
    {
      slug: "ketaksamaan",
      judul: "Ketaksamaan",
      ringkas:
        "Ketaksamaan OSN berfokus pada pembuktian batas dan pencarian nilai ekstrem. Penguasaan AM-GM, Cauchy-Schwarz, dan teknik substitusi sangat menentukan.",
      poin: [
        {
          istilah: "AM-GM",
          isi: "Rata-rata aritmetika selalu lebih besar atau sama dengan rata-rata geometri untuk bilangan nonnegatif. Kesamaan terjadi ketika semua bilangan sama.",
        },
        {
          istilah: "Cauchy-Schwarz",
          isi: "Ketaksamaan ini membatasi hasil kali jumlah kuadrat dengan kuadrat jumlah. Bentuknya sangat berguna untuk mencari batas atas atau bawah ekspresi simetris.",
        },
        {
          istilah: "Ketaksamaan segitiga",
          isi: "Nilai mutlak memenuhi |a + b| ≤ |a| + |b|. Sifat ini dipakai untuk membatasi jarak dan membuktikan kekonvergenan.",
        },
        {
          istilah: "Ketaksamaan rearrangement",
          isi: "Jumlah hasil kali dua barisan terbesar saat keduanya terurut searah. Menukar urutan menurunkan jumlah hasil kali.",
        },
        {
          istilah: "Fungsi cembung dan Jensen",
          isi: "Untuk fungsi cembung, nilai fungsi di rata-rata tidak melebihi rata-rata nilai fungsi. Jensen membantu membuktikan ketaksamaan banyak variabel.",
        },
      ],
      rumus: [
        {
          nama: "AM-GM dua bilangan",
          rumus: "(a + b)/2 ≥ √(ab)",
          ket: "Berlaku untuk a, b ≥ 0 dengan kesamaan saat a = b.",
        },
        {
          nama: "Cauchy-Schwarz",
          rumus: "(a² + b²)(x² + y²) ≥ (ax + by)²",
          ket: "Kesamaan terjadi ketika vektor (a, b) dan (x, y) sejajar.",
        },
        {
          nama: "Ketaksamaan segitiga",
          rumus: "|a + b| ≤ |a| + |b|",
          ket: "Berlaku untuk semua bilangan real dan dapat diperluas ke vektor.",
        },
        {
          nama: "AM-GM umum",
          rumus: "(x₁ + ... + xₙ)/n ≥ (x₁...xₙ)^(1/n)",
          ket: "Berlaku untuk bilangan nonnegatif dengan kesamaan saat semua sama.",
        },
      ],
      tryout: [
        {
          tanya: "Nilai minimum x + 4/x untuk x > 0 adalah ...",
          pilihan: ["2", "4", "5", "8"],
          jawaban: 1,
          bahas: "AM-GM memberi x + 4/x ≥ 2√4 = 4, dengan kesamaan saat x = 2. Pengecoh 8 muncul jika faktor 2 pada AM-GM terlupakan.",
        },
        {
          tanya: "Jika a + b = 10 dengan a, b ≥ 0, nilai maksimum ab adalah ...",
          pilihan: ["20", "25", "50", "100"],
          jawaban: 1,
          bahas: "Dari (a + b)² ≥ 4ab diperoleh 100 ≥ 4ab, sehingga ab ≤ 25 dan tercapai saat a = b = 5. Pengecoh 50 berasal dari membagi 100 dengan 2, bukan 4.",
        },
        {
          tanya: "Jika x² + y² = 8, nilai maksimum x + y adalah ...",
          pilihan: ["2", "2√2", "4", "8"],
          jawaban: 2,
          bahas: "Cauchy-Schwarz memberi (x + y)² ≤ (1 + 1)(x² + y²) = 16, sehingga x + y ≤ 4. Pengecoh 2√2 adalah nilai x = y, bukan jumlah maksimumnya.",
        },
      ],
      video: "ketaksamaan OSN SMA AM-GM Cauchy",
      ar: "grafik",
    },
    {
      slug: "analisis",
      judul: "Analisis",
      ringkas:
        "Analisis di OSN mencakup limit, turunan, integral, dan deret. Penekanannya pada pemahaman perilaku fungsi serta kemampuan menghitung secara tepat dan efisien.",
      poin: [
        {
          istilah: "Limit dan kekontinuan",
          isi: "Limit menggambarkan perilaku fungsi di sekitar suatu titik, bukan nilai di titik itu. Bentuk tak tentu diselesaikan dengan pemfaktoran, perkalian sekawan, atau aturan L'Hôpital.",
        },
        {
          istilah: "Turunan",
          isi: "Turunan mengukur laju perubahan sesaat dan kemiringan garis singgung. Turunan pertama menentukan kemonotonan, sedangkan turunan kedua menentukan kecekungan.",
        },
        {
          istilah: "Integral",
          isi: "Integral tentu menghitung akumulasi perubahan dan luas bertanda di bawah kurva. Teorema dasar kalkulus menghubungkan integral tentu dengan antiturunan.",
        },
        {
          istilah: "Deret dan barisan",
          isi: "Deret geometri konvergen jika |r| < 1. Uji rasio dan uji banding dipakai untuk menentukan kekonvergenan deret positif.",
        },
        {
          istilah: "Aplikasi optimasi",
          isi: "Nilai ekstrem dicari pada titik kritis dan titik batas daerah definisi. Soal cerita OSN sering memerlukan pemodelan fungsi sebelum dioptimasi.",
        },
      ],
      rumus: [
        {
          nama: "Limit trigonometri dasar",
          rumus: "lim (x→0) sin x / x = 1",
          ket: "Menjadi dasar banyak limit trigonometri lainnya.",
        },
        {
          nama: "Aturan pangkat turunan",
          rumus: "d/dx (xⁿ) = n x^(n - 1)",
          ket: "Berlaku untuk pangkat real dengan domain yang sesuai.",
        },
        {
          nama: "Integral pangkat",
          rumus: "∫ xⁿ dx = x^(n + 1)/(n + 1) + C",
          ket: "Berlaku untuk n ≠ -1.",
        },
        {
          nama: "Jumlah deret geometri tak hingga",
          rumus: "S = a / (1 - r)",
          ket: "Konvergen hanya jika |r| < 1.",
        },
      ],
      tryout: [
        {
          tanya: "Nilai lim (x→0) (1 - cos x) / x² adalah ...",
          pilihan: ["0", "1/2", "1", "2"],
          jawaban: 1,
          bahas: "Gunakan identitas 1 - cos x = 2 sin²(x/2), sehingga limitnya 2 × (1/2)² = 1/2. Pengecoh 1 muncul jika cos x didekati hanya dengan suku pertama.",
        },
        {
          tanya: "Nilai ∫₀¹ 3x² dx adalah ...",
          pilihan: ["1/3", "1", "2", "3"],
          jawaban: 1,
          bahas: "Antiturunan 3x² adalah x³, sehingga hasilnya 1³ - 0³ = 1. Pengecoh 3 muncul jika integran tidak diintegralkan tetapi langsung disubstitusi.",
        },
        {
          tanya: "Turunan f(x) = x² ln x di x = 1 adalah ...",
          pilihan: ["1", "0", "2", "e"],
          jawaban: 0,
          bahas: "Aturan hasil kali memberi f'(x) = 2x ln x + x, sehingga f'(1) = 1. Pengecoh 0 muncul jika suku x diabaikan.",
        },
      ],
      video: "kalkulus OSN SMA limit turunan integral",
      ar: "gelombang",
    },
  ],
  fisika: [
    {
      slug: "mekanika",
      judul: "Mekanika",
      ringkas:
        "Mekanika OSN mencakup kinematika, hukum Newton, energi, momentum, dan gerak melingkar. Soal sering menggabungkan beberapa prinsip sehingga analisis gaya dan pemilihan kerangka acuan menjadi kunci.",
      poin: [
        {
          istilah: "Kinematika",
          isi: "Gerak lurus dipercepat beraturan dijelaskan oleh hubungan antara posisi, kecepatan, dan percepatan. Arah gerak harus ditetapkan konsisten sebelum tanda besaran ditentukan.",
        },
        {
          istilah: "Hukum Newton",
          isi: "Gaya total menentukan percepatan, bukan kecepatan. Diagram gaya bebas membantu memisahkan komponen gaya pada bidang miring dan sistem katrol.",
        },
        {
          istilah: "Energi mekanik",
          isi: "Energi kinetik dan potensial dapat saling berubah ketika gaya konservatif bekerja. Gaya gesek mengubah energi mekanik menjadi energi termal.",
        },
        {
          istilah: "Momentum dan tumbukan",
          isi: "Momentum total sistem terisolasi tetap kekal. Tumbukan lenting sempurna juga mengekalkan energi kinetik, sedangkan tumbukan tidak lenting sama sekali tidak.",
        },
        {
          istilah: "Gerak melingkar",
          isi: "Percepatan sentripetal selalu menuju pusat lintasan dan besarnya v²/r. Pada ayunan dan tikungan, gaya tegangan atau gesekan berperan sebagai gaya sentripetal.",
        },
      ],
      rumus: [
        {
          nama: "Kinematika dipercepat",
          rumus: "v = v₀ + at dan s = v₀t + ½at²",
          ket: "Berlaku untuk percepatan konstan pada gerak lurus.",
        },
        {
          nama: "Hukum Newton kedua",
          rumus: "ΣF = ma",
          ket: "Gaya total searah percepatan benda.",
        },
        {
          nama: "Energi kinetik",
          rumus: "Ek = ½mv²",
          ket: "Bergantung pada massa dan kuadrat kecepatan.",
        },
        {
          nama: "Momentum linear",
          rumus: "p = mv",
          ket: "Momentum total sistem terisolasi selalu kekal.",
        },
      ],
      tryout: [
        {
          tanya: "Benda bermassa 2 kg mulai dari diam dan dipercepat 3 m/s² selama 4 s. Jarak yang ditempuh benda adalah ...",
          pilihan: ["12 m", "24 m", "36 m", "48 m"],
          jawaban: 1,
          bahas: "s = ½at² = ½ × 3 × 16 = 24 m. Pengecoh 48 m muncul jika faktor ½ pada rumus diabaikan.",
        },
        {
          tanya: "Bola dijatuhkan dari ketinggian 5 m tanpa kecepatan awal. Jika g = 10 m/s², kecepatan bola saat menyentuh tanah adalah ...",
          pilihan: ["5 m/s", "10 m/s", "20 m/s", "50 m/s"],
          jawaban: 1,
          bahas: "Gunakan v² = 2gh = 100, sehingga v = 10 m/s. Pengecoh 50 m/s berasal dari lupa menarik akar kuadrat.",
        },
        {
          tanya: "Benda 2 kg bergerak 4 m/s ke kanan dan benda 3 kg bergerak 2 m/s ke kiri. Keduanya bertumbukan tidak lenting sama sekali. Kecepatan bersama setelah tumbukan adalah ...",
          pilihan: ["0,2 m/s", "1,0 m/s", "0,4 m/s", "2,0 m/s"],
          jawaban: 2,
          bahas: "Momentum total = 2 × 4 - 3 × 2 = 2 kg·m/s, sehingga v = 2/5 = 0,4 m/s. Pengecoh 2,0 m/s muncul jika arah gerak benda kedua tidak diberi tanda negatif.",
        },
      ],
      video: "mekanika OSN SMA hukum Newton momentum",
      ar: "orbit",
    },
    {
      slug: "elektromagnetisme",
      judul: "Elektromagnetisme",
      ringkas:
        "Elektromagnetisme OSN menghubungkan medan listrik, rangkaian, medan magnet, dan induksi. Soal menuntut pemahaman arah medan serta penggunaan hukum kekekalan energi pada rangkaian.",
      poin: [
        {
          istilah: "Medan listrik dan hukum Coulomb",
          isi: "Gaya listrik antara dua muatan berbanding terbalik dengan kuadrat jarak. Medan listrik total di suatu titik dijumlahkan secara vektor.",
        },
        {
          istilah: "Rangkaian arus searah",
          isi: "Hambatan seri dijumlahkan langsung, sedangkan hambatan paralel dijumlahkan secara kebalikan. Hukum Kirchhoff menjaga kekekalan muatan dan energi pada rangkaian bercabang.",
        },
        {
          istilah: "Medan magnet dan gaya Lorentz",
          isi: "Muatan bergerak dalam medan magnet mengalami gaya tegak lurus terhadap kecepatan dan medan. Arahnya ditentukan oleh kaidah tangan kanan.",
        },
        {
          istilah: "Induksi elektromagnetik",
          isi: "Perubahan fluks magnetik menimbulkan gaya gerak listrik induksi. Hukum Lenz menyatakan arah arus induksi menentang perubahan fluks penyebabnya.",
        },
        {
          istilah: "Kapasitor dan energi medan",
          isi: "Kapasitor menyimpan energi dalam medan listriknya. Pada rangkaian RC, pengisian dan pengosongan berlangsung eksponensial dengan konstanta waktu RC.",
        },
      ],
      rumus: [
        {
          nama: "Hukum Coulomb",
          rumus: "F = k q₁q₂ / r²",
          ket: "k ≈ 9 × 10⁹ N·m²/C² dalam ruang hampa.",
        },
        {
          nama: "Hukum Ohm",
          rumus: "V = IR",
          ket: "Tegangan sebanding dengan arus dan hambatan.",
        },
        {
          nama: "Gaya Lorentz",
          rumus: "F = qvB sin θ",
          ket: "Gaya maksimum saat kecepatan tegak lurus medan magnet.",
        },
        {
          nama: "Hukum Faraday",
          rumus: "ε = -dΦ/dt",
          ket: "Tanda negatif menyatakan arah induksi sesuai hukum Lenz.",
        },
      ],
      tryout: [
        {
          tanya: "Dua muatan 2 μC dan 3 μC terpisah 0,1 m di ruang hampa. Besar gaya Coulomb antara keduanya adalah ...",
          pilihan: ["2,7 N", "0,54 N", "5,4 N", "54 N"],
          jawaban: 2,
          bahas: "F = 9 × 10⁹ × (2 × 10⁻⁶)(3 × 10⁻⁶) / 0,1² = 5,4 N. Pengecoh 54 N muncul jika jarak 0,1 m tidak dikuadratkan.",
        },
        {
          tanya: "Dua hambatan 4 Ω dan 6 Ω disusun paralel. Hambatan penggantinya adalah ...",
          pilihan: ["1,2 Ω", "2,4 Ω", "5 Ω", "10 Ω"],
          jawaban: 1,
          bahas: "1/Rp = 1/4 + 1/6 = 5/12, sehingga Rp = 2,4 Ω. Pengecoh 10 Ω adalah hasil penjumlahan langsung seperti susunan seri.",
        },
        {
          tanya: "Kawat lurus sepanjang 0,5 m dialiri arus 2 A dan berada tegak lurus dalam medan magnet 0,4 T. Besar gaya magnet pada kawat adalah ...",
          pilihan: ["0,2 N", "0,4 N", "0,8 N", "4 N"],
          jawaban: 1,
          bahas: "F = BIL sin 90° = 0,4 × 2 × 0,5 = 0,4 N. Pengecoh 0,8 N muncul jika panjang kawat dianggap 1 m.",
        },
      ],
      video: "elektromagnetisme OSN SMA induksi Lorentz",
      ar: "rangkaian",
    },
    {
      slug: "termodinamika",
      judul: "Termodinamika",
      ringkas:
        "Termodinamika OSN membahas gas ideal, proses termodinamika, kalor, dan entropi. Soal sering meminta analisis siklus serta efisiensi mesin kalor.",
      poin: [
        {
          istilah: "Gas ideal",
          isi: "Tekanan, volume, dan suhu gas ideal dihubungkan oleh PV = nRT. Energi dalam gas ideal monoatomik hanya bergantung pada suhu.",
        },
        {
          istilah: "Hukum pertama termodinamika",
          isi: "Perubahan energi dalam sama dengan kalor yang masuk dikurangi kerja yang dilakukan sistem. Konvensi tanda harus konsisten sepanjang perhitungan.",
        },
        {
          istilah: "Proses termodinamika",
          isi: "Proses isotermal menjaga suhu, isobarik menjaga tekanan, isokorik menjaga volume, dan adiabatik tidak bertukar kalor. Kurva proses ini berbeda pada diagram P-V.",
        },
        {
          istilah: "Mesin kalor dan efisiensi",
          isi: "Efisiensi adalah kerja berguna dibagi kalor masuk. Efisiensi Carnot menjadi batas maksimum yang mungkin dicapai antara dua reservoir.",
        },
        {
          istilah: "Entropi dan arah proses",
          isi: "Entropi total sistem terisolasi tidak pernah berkurang. Proses reversibel menghasilkan perubahan entropi total nol, sedangkan proses nyata menaikkannya.",
        },
      ],
      rumus: [
        {
          nama: "Persamaan gas ideal",
          rumus: "PV = nRT",
          ket: "R ≈ 8,314 J/(mol·K) untuk satuan SI.",
        },
        {
          nama: "Hukum pertama",
          rumus: "ΔU = Q - W",
          ket: "W adalah kerja yang dilakukan sistem terhadap lingkungan.",
        },
        {
          nama: "Efisiensi Carnot",
          rumus: "η = 1 - T_c / T_h",
          ket: "Suhu harus dinyatakan dalam kelvin.",
        },
        {
          nama: "Kerja proses isotermal",
          rumus: "W = nRT ln(V₂/V₁)",
          ket: "Berlaku untuk gas ideal pada suhu tetap.",
        },
      ],
      tryout: [
        {
          tanya: "Dua mol gas ideal berada pada suhu 300 K dan volume 0,05 m³. Tekanan gas tersebut kira-kira ...",
          pilihan: ["2,0 × 10⁵ Pa", "1,0 × 10⁵ Pa", "5,0 × 10⁴ Pa", "1,0 × 10⁴ Pa"],
          jawaban: 1,
          bahas: "P = nRT/V = 2 × 8,314 × 300 / 0,05 ≈ 1,0 × 10⁵ Pa. Pengecoh 2,0 × 10⁵ Pa muncul jika jumlah mol dianggap empat.",
        },
        {
          tanya: "Sebuah mesin Carnot bekerja antara reservoir 600 K dan 300 K. Efisiensi maksimum mesin tersebut adalah ...",
          pilihan: ["25%", "50%", "75%", "100%"],
          jawaban: 1,
          bahas: "η = 1 - 300/600 = 0,5 atau 50%. Pengecoh 75% muncul jika suhu rendah dan tinggi tertukar dalam rumus.",
        },
        {
          tanya: "Satu mol gas ideal memuai isotermal pada 300 K dari 10 L menjadi 20 L. Kerja yang dilakukan gas kira-kira ...",
          pilihan: ["0,86 kJ", "1,7 kJ", "3,4 kJ", "0,35 kJ"],
          jawaban: 1,
          bahas: "W = nRT ln 2 ≈ 8,314 × 300 × 0,693 ≈ 1,7 kJ. Pengecoh 3,4 kJ muncul jika volume akhir dianggap empat kali volume awal.",
        },
      ],
      video: "termodinamika OSN SMA mesin Carnot",
      ar: "grafik",
    },
    {
      slug: "optik",
      judul: "Optik",
      ringkas:
        "Optik OSN mencakup pemantulan, pembiasan, lensa, interferensi, dan difraksi. Soal menuntut penggabungan geometri sinar dengan sifat gelombang cahaya.",
      poin: [
        {
          istilah: "Pemantulan dan pembiasan",
          isi: "Sudut datang sama dengan sudut pantul pada cermin datar. Snellius menghubungkan sudut datang dan bias melalui indeks bias kedua medium.",
        },
        {
          istilah: "Lensa dan cermin",
          isi: "Rumus lensa tipis menentukan letak dan sifat bayangan. Perbesaran bergantung pada perbandingan jarak bayangan dan jarak benda.",
        },
        {
          istilah: "Interferensi",
          isi: "Dua gelombang koheren menghasilkan pola terang dan gelap. Beda lintasan menentukan apakah interferensi bersifat konstruktif atau destruktif.",
        },
        {
          istilah: "Difraksi dan kisi",
          isi: "Celah sempit menghasilkan pola difraksi yang melebar seiring panjang gelombang. Kisi dengan banyak celah menghasilkan puncak tajam pada sudut tertentu.",
        },
        {
          istilah: "Polarisasi",
          isi: "Cahaya terpolarisasi hanya bergetar pada satu bidang. Polarisasi dapat terjadi melalui pemantulan, absorpsi selektif, atau hamburan.",
        },
      ],
      rumus: [
        {
          nama: "Hukum Snellius",
          rumus: "n₁ sin θ₁ = n₂ sin θ₂",
          ket: "Menghubungkan sudut datang dan sudut bias di antarmuka dua medium.",
        },
        {
          nama: "Rumus lensa tipis",
          rumus: "1/f = 1/s + 1/s'",
          ket: "s adalah jarak benda dan s' jarak bayangan dari lensa.",
        },
        {
          nama: "Interferensi celah ganda",
          rumus: "d sin θ = mλ",
          ket: "m = 0, 1, 2, ... untuk pita terang.",
        },
        {
          nama: "Sudut kritis",
          rumus: "sin θ_c = n₂ / n₁",
          ket: "Berlaku saat cahaya merambat dari medium lebih rapat ke kurang rapat.",
        },
      ],
      tryout: [
        {
          tanya: "Cahaya merambat dari air (n = 1,33) menuju udara. Sudut kritisnya kira-kira ...",
          pilihan: ["30°", "48,8°", "60°", "41,2°"],
          jawaban: 1,
          bahas: "sin θc = 1/1,33 ≈ 0,752, sehingga θc ≈ 48,8°. Pengecoh 41,2° adalah sudut kritis bila arah rambat dibalik.",
        },
        {
          tanya: "Benda diletakkan 15 cm di depan lensa cembung berfokus 10 cm. Jarak bayangan yang terbentuk adalah ...",
          pilihan: ["6 cm", "15 cm", "30 cm", "25 cm"],
          jawaban: 2,
          bahas: "1/s' = 1/10 - 1/15 = 1/30, sehingga s' = 30 cm. Pengecoh 6 cm muncul jika tanda pada rumus lensa tertukar.",
        },
        {
          tanya: "Pada percobaan celah ganda, jarak celah 0,2 mm, layar 1 m, dan panjang gelombang 500 nm. Jarak antar pita terang berdekatan adalah ...",
          pilihan: ["2,5 mm", "1,25 mm", "5,0 mm", "0,25 mm"],
          jawaban: 0,
          bahas: "Δy = λL/d = (500 × 10⁻⁹ × 1) / (0,2 × 10⁻³) = 2,5 × 10⁻³ m. Pengecoh 0,25 mm muncul jika konversi nanometer ke meter keliru satu orde.",
        },
      ],
      video: "optik OSN SMA interferensi difraksi",
      ar: "gelombang",
    },
    {
      slug: "fisika-modern",
      judul: "Fisika Modern",
      ringkas:
        "Fisika modern OSN mencakup foton, efek fotolistrik, dualisme gelombang-partikel, model atom Bohr, dan relativitas. Soal menuntut pemahaman konsep sekaligus perhitungan energi berskala kecil.",
      poin: [
        {
          istilah: "Foton dan energi kuantum",
          isi: "Energi cahaya terkuantisasi dalam paket yang disebut foton. Energi foton berbanding lurus dengan frekuensi dan berbanding terbalik dengan panjang gelombang.",
        },
        {
          istilah: "Efek fotolistrik",
          isi: "Elektron terlepas hanya jika energi foton melebihi fungsi kerja logam. Energi kinetik maksimum elektron tidak bergantung pada intensitas cahaya.",
        },
        {
          istilah: "Dualisme gelombang-partikel",
          isi: "Partikel seperti elektron dapat menunjukkan sifat gelombang dengan panjang gelombang de Broglie. Makin besar momentum, makin pendek panjang gelombangnya.",
        },
        {
          istilah: "Model atom Bohr",
          isi: "Elektron menempati tingkat energi diskret dan memancarkan foton saat berpindah ke tingkat lebih rendah. Selisih energi menentukan panjang gelombang spektrum.",
        },
        {
          istilah: "Relativitas khusus",
          isi: "Kecepatan cahaya sama bagi semua pengamat inersia. Akibatnya waktu, panjang, dan massa relativistik berubah pada kecepatan mendekati c.",
        },
      ],
      rumus: [
        {
          nama: "Energi foton",
          rumus: "E = hf = hc/λ",
          ket: "h ≈ 6,63 × 10⁻³⁴ J·s dan c ≈ 3 × 10⁸ m/s.",
        },
        {
          nama: "Efek fotolistrik",
          rumus: "K_max = hf - W",
          ket: "W adalah fungsi kerja logam.",
        },
        {
          nama: "Panjang gelombang de Broglie",
          rumus: "λ = h/p",
          ket: "p adalah momentum partikel.",
        },
        {
          nama: "Tingkat energi hidrogen",
          rumus: "E_n = -13,6/n² eV",
          ket: "n = 1 adalah keadaan dasar atom hidrogen.",
        },
      ],
      tryout: [
        {
          tanya: "Energi foton dengan panjang gelombang 400 nm kira-kira ...",
          pilihan: ["2,5 eV", "3,1 eV", "4,1 eV", "1,55 eV"],
          jawaban: 1,
          bahas: "Gunakan E = 1240/λ(nm) eV, sehingga E = 1240/400 = 3,1 eV. Pengecoh 1,55 eV muncul jika 1240 dibagi 800 nm.",
        },
        {
          tanya: "Logam memiliki fungsi kerja 2 eV disinari cahaya berenergi foton 3,1 eV. Energi kinetik maksimum fotoelektron adalah ...",
          pilihan: ["1,1 eV", "5,1 eV", "0,5 eV", "2,0 eV"],
          jawaban: 0,
          bahas: "K_max = 3,1 - 2 = 1,1 eV. Pengecoh 5,1 eV muncul jika energi foton dan fungsi kerja dijumlahkan.",
        },
        {
          tanya: "Elektron dipercepat oleh beda potensial 100 V. Panjang gelombang de Broglie elektron kira-kira ...",
          pilihan: ["0,0123 nm", "1,23 nm", "0,123 nm", "12,3 nm"],
          jawaban: 2,
          bahas: "λ ≈ 1,227/√V nm = 0,123 nm. Pengecoh 1,23 nm muncul jika akar tegangan tidak dihitung.",
        },
      ],
      video: "fisika modern OSN SMA fotolistrik Bohr",
      ar: "atom",
    },
    {
      slug: "eksperimen",
      judul: "Eksperimen",
      ringkas:
        "Komponen eksperimen OSN menguji perancangan percobaan, pengukuran, dan analisis data. Penekanannya pada ketidakpastian, grafik, serta penarikan kesimpulan yang sahih.",
      poin: [
        {
          istilah: "Pengukuran dan angka penting",
          isi: "Hasil pengukuran harus dilaporkan bersama ketidakpastiannya. Jumlah angka penting mencerminkan ketelitian alat dan teknik pengukuran.",
        },
        {
          istilah: "Perambatan ketidakpastian",
          isi: "Ketidakpastian hasil operasi dihitung dari ketidakpastian besaran penyusunnya. Untuk penjumlahan, ketidakpastian absolut dijumlahkan; untuk perkalian, ketidakpastian relatif dijumlahkan.",
        },
        {
          istilah: "Grafik dan regresi linear",
          isi: "Data diubah ke bentuk linear agar gradien dan intersep bermakna fisis. Gradien ditentukan dengan regresi atau metode kuadrat terkecil, bukan sekadar dua titik ekstrem.",
        },
        {
          istilah: "Alat ukur dan kalibrasi",
          isi: "Jangka sorong dan mikrometer memiliki ketelitian berbeda sesuai skala terkecilnya. Kalibrasi mengurangi kesalahan sistematis sebelum data diambil.",
        },
        {
          istilah: "Rancangan percobaan",
          isi: "Variabel bebas, terikat, dan kontrol harus ditetapkan secara jelas. Pengulangan dan pengukuran dalam kondisi sama membantu menekan kesalahan acak.",
        },
      ],
      rumus: [
        {
          nama: "Ketidakpastian relatif",
          rumus: "Δx/x × 100%",
          ket: "Menyatakan ketelitian pengukuran dalam persen.",
        },
        {
          nama: "Perambatan hasil kali",
          rumus: "Δz/z = Δx/x + Δy/y",
          ket: "Untuk z = xy atau z = x/y dengan x, y positif.",
        },
        {
          nama: "Periode bandul sederhana",
          rumus: "T = 2π √(L/g)",
          ket: "Berlaku untuk simpangan kecil tanpa gesekan udara berarti.",
        },
        {
          nama: "Gradien grafik linear",
          rumus: "m = Δy/Δx",
          ket: "Gradien menyatakan besaran fisis sesuai sumbu yang dipilih.",
        },
      ],
      tryout: [
        {
          tanya: "Panjang 12,5 cm ± 0,1 cm dan lebar 4,0 cm ± 0,1 cm. Ketidakpastian relatif luas persegi panjang tersebut kira-kira ...",
          pilihan: ["1,6%", "2,5%", "3,3%", "5,0%"],
          jawaban: 2,
          bahas: "Ketidakpastian relatif luas = 0,1/12,5 + 0,1/4,0 = 0,008 + 0,025 = 3,3%. Pengecoh 2,5% hanya memakai ketidakpastian salah satu sisi.",
        },
        {
          tanya: "Bandul sederhana panjangnya 1 m. Dengan g = 9,8 m/s², periode osilasinya kira-kira ...",
          pilihan: ["1,0 s", "2,0 s", "3,1 s", "6,3 s"],
          jawaban: 1,
          bahas: "T = 2π√(1/9,8) ≈ 2,0 s. Pengecoh 6,3 s muncul jika rumus dipakai tanpa membagi dengan 2π.",
        },
        {
          tanya: "Grafik kecepatan terhadap waktu sebuah benda berbentuk garis lurus miring. Gradien grafik tersebut menyatakan ...",
          pilihan: ["Percepatan", "Jarak", "Perubahan percepatan", "Gaya"],
          jawaban: 0,
          bahas: "Gradien v-t adalah Δv/Δt, yaitu percepatan. Pengecoh jarak adalah luas daerah di bawah grafik, bukan gradiennya.",
        },
      ],
      video: "eksperimen fisika OSN SMA analisis data",
      ar: "grafik",
    },
  ],
  kimia: [
    {
      slug: "stoikiometri",
      judul: "Stoikiometri",
      ringkas:
        "Stoikiometri OSN menguji perhitungan kuantitatif dalam reaksi kimia, mulai dari mol hingga pereaksi pembatas. Ketelitian satuan dan penafsiran persamaan reaksi menjadi kunci.",
      poin: [
        {
          istilah: "Mol dan massa molar",
          isi: "Mol menghubungkan massa zat dengan jumlah partikel melalui bilangan Avogadro. Massa molar suatu senyawa dihitung dari jumlah massa atom relatif penyusunnya.",
        },
        {
          istilah: "Persamaan reaksi setara",
          isi: "Koefisien reaksi menyatakan perbandingan mol zat yang bereaksi dan hasil reaksi. Penyetaraan harus menjaga jumlah atom setiap unsur tetap.",
        },
        {
          istilah: "Pereaksi pembatas",
          isi: "Pereaksi pembatas habis lebih dahulu dan menentukan hasil maksimum. Pereaksi berlebih tidak ikut menentukan jumlah produk.",
        },
        {
          istilah: "Konsentrasi dan titrasi",
          isi: "Molaritas menyatakan mol zat terlarut per liter larutan. Pada titrasi, mol asam dan basa disetarakan sesuai koefisien reaksi.",
        },
        {
          istilah: "Rendemen dan kemurnian",
          isi: "Rendemen membandingkan hasil nyata dengan hasil teoretis. Kemurnian sampel memengaruhi massa zat aktif yang benar-benar bereaksi.",
        },
      ],
      rumus: [
        {
          nama: "Hubungan mol dan massa",
          rumus: "n = m / M",
          ket: "M adalah massa molar dalam gram per mol.",
        },
        {
          nama: "Molaritas",
          rumus: "M = n / V",
          ket: "V dinyatakan dalam liter untuk memperoleh satuan mol/L.",
        },
        {
          nama: "Pengenceran",
          rumus: "M₁V₁ = M₂V₂",
          ket: "Jumlah mol zat terlarut tetap saat pelarut ditambahkan.",
        },
        {
          nama: "Rendemen",
          rumus: "% rendemen = (hasil nyata / hasil teoretis) × 100%",
          ket: "Hasil teoretis dihitung dari pereaksi pembatas.",
        },
      ],
      tryout: [
        {
          tanya: "Sebanyak 4 g NaOH (M = 40 g/mol) dilarutkan dalam air. Jumlah mol NaOH tersebut adalah ...",
          pilihan: ["0,04 mol", "0,1 mol", "0,4 mol", "1,0 mol"],
          jawaban: 1,
          bahas: "n = m/M = 4/40 = 0,1 mol. Pengecoh 0,4 mol muncul jika pembagian dilakukan terbalik.",
        },
        {
          tanya: "Reaksi 2H₂ + O₂ → 2H₂O. Jika 2 mol H₂ direaksikan dengan 1 mol O₂, jumlah maksimum H₂O yang terbentuk adalah ...",
          pilihan: ["1 mol", "2 mol", "3 mol", "4 mol"],
          jawaban: 1,
          bahas: "Kedua pereaksi berada pada perbandingan stoikiometri, sehingga dihasilkan 2 mol H₂O. Pengecoh 4 mol muncul jika koefisien H₂O dianggap dua kali jumlah H₂.",
        },
        {
          tanya: "Sebanyak 25 mL HCl 0,1 M dititrasi dengan NaOH 0,1 M. Volume NaOH yang diperlukan untuk mencapai titik ekuivalen adalah ...",
          pilihan: ["10 mL", "12,5 mL", "25 mL", "50 mL"],
          jawaban: 2,
          bahas: "Mol HCl = 0,0025 mol dan perbandingan HCl : NaOH = 1 : 1, sehingga volume NaOH = 25 mL. Pengecoh 12,5 mL muncul jika perbandingan dianggap 2 : 1.",
        },
      ],
      video: "stoikiometri OSN SMA pereaksi pembatas",
      ar: "grafik",
    },
    {
      slug: "struktur-atom",
      judul: "Struktur Atom",
      ringkas:
        "Struktur atom OSN membahas model atom, bilangan kuantum, konfigurasi elektron, dan sifat periodik. Soal menuntut penalaran tentang energi orbital dan kecenderungan unsur.",
      poin: [
        {
          istilah: "Model atom",
          isi: "Model Bohr menjelaskan spektrum hidrogen melalui tingkat energi diskret. Model mekanika kuantum menggantikan lintasan pasti dengan probabilitas keberadaan elektron.",
        },
        {
          istilah: "Bilangan kuantum",
          isi: "Bilangan kuantum utama, azimut, magnetik, dan spin menentukan keadaan elektron. Orbital dengan n dan l tertentu memiliki bentuk dan orientasi khas.",
        },
        {
          istilah: "Konfigurasi elektron",
          isi: "Elektron mengisi orbital sesuai prinsip Aufbau, larangan Pauli, dan aturan Hund. Unsur transisi menunjukkan penyimpangan konfigurasi yang perlu dijelaskan secara khusus.",
        },
        {
          istilah: "Sifat periodik",
          isi: "Jari-jari atom mengecil dari kiri ke kanan dan membesar ke bawah. Energi ionisasi serta afinitas elektron mengikuti tren yang dipengaruhi muatan inti efektif.",
        },
        {
          istilah: "Spektrum atom",
          isi: "Transisi elektron antartingkat menghasilkan garis spektrum dengan panjang gelombang tertentu. Deret Lyman, Balmer, dan Paschen berada pada daerah yang berbeda.",
        },
      ],
      rumus: [
        {
          nama: "Energi tingkat hidrogen",
          rumus: "E_n = -13,6/n² eV",
          ket: "Semakin besar n, semakin tinggi energi elektron.",
        },
        {
          nama: "Beda energi transisi",
          rumus: "ΔE = 13,6 (1/n₁² - 1/n₂²) eV",
          ket: "Digunakan untuk transisi dari n₂ ke n₁ pada atom hidrogen.",
        },
        {
          nama: "Panjang gelombang foton",
          rumus: "λ = hc / ΔE",
          ket: "Energi harus dikonversi ke satuan SI sebelum perhitungan.",
        },
        {
          nama: "Jumlah orbital satu subkulit",
          rumus: "2l + 1",
          ket: "Subkulit s, p, d, dan f berturut-turut memiliki 1, 3, 5, dan 7 orbital.",
        },
      ],
      tryout: [
        {
          tanya: "Elektron dengan bilangan kuantum n = 3 dan l = 2 menempati orbital ...",
          pilihan: ["3p", "3d", "4d", "3s"],
          jawaban: 1,
          bahas: "l = 0, 1, 2, 3 berturut-turut menyatakan orbital s, p, d, f, sehingga n = 3 dan l = 2 adalah 3d. Pengecoh 3p muncul jika l = 2 dianggap p.",
        },
        {
          tanya: "Konfigurasi elektron atom besi (Z = 26) yang benar adalah ...",
          pilihan: ["[Ar] 3d⁸", "[Ar] 3d⁶ 4s²", "[Ar] 3d⁵ 4s² 4p¹", "[Ar] 3d⁴ 4s² 4p²"],
          jawaban: 1,
          bahas: "Setelah argon (18 elektron), enam elektron mengisi 3d dan dua mengisi 4s. Pengecoh [Ar] 3d⁸ mengabaikan urutan pengisian 4s.",
        },
        {
          tanya: "Transisi elektron hidrogen dari n = 3 ke n = 2 memancarkan foton berenergi ...",
          pilihan: ["0,66 eV", "1,89 eV", "3,40 eV", "10,2 eV"],
          jawaban: 1,
          bahas: "ΔE = 13,6(1/4 - 1/9) = 13,6 × 5/36 ≈ 1,89 eV. Pengecoh 10,2 eV adalah transisi dari n = 2 ke n = 1.",
        },
      ],
      video: "struktur atom OSN SMA bilangan kuantum",
      ar: "atom",
    },
    {
      slug: "ikatan-kimia",
      judul: "Ikatan Kimia",
      ringkas:
        "Ikatan kimia OSN menghubungkan susunan elektron dengan bentuk molekul dan sifat zat. Teori VSEPR, hibridisasi, dan polaritas sering muncul dalam soal analisis.",
      poin: [
        {
          istilah: "Ikatan ion dan kovalen",
          isi: "Ikatan ion terbentuk dari serah terima elektron, sedangkan ikatan kovalen dari pemakaian bersama pasangan elektron. Keelektronegatifan menentukan polaritas ikatan kovalen.",
        },
        {
          istilah: "Struktur Lewis dan muatan formal",
          isi: "Struktur Lewis menggambarkan pasangan elektron ikatan dan bebas. Muatan formal membantu memilih struktur resonansi yang paling masuk akal.",
        },
        {
          istilah: "Teori VSEPR",
          isi: "Pasangan elektron di sekitar atom pusat saling menjauh untuk meminimalkan tolakan. Pasangan bebas menekan sudut ikatan lebih kuat daripada pasangan ikatan.",
        },
        {
          istilah: "Hibridisasi",
          isi: "Orbital atom bercampur membentuk orbital hibrida dengan geometri tertentu. Jumlah domain elektron menentukan hibridisasi sp, sp², sp³, atau turunannya.",
        },
        {
          istilah: "Gaya antarmolekul",
          isi: "Gaya London, dipol-dipol, dan ikatan hidrogen memengaruhi titik didih serta kelarutan. Ikatan hidrogen jauh lebih kuat daripada gaya dipol biasa.",
        },
      ],
      rumus: [
        {
          nama: "Muatan formal",
          rumus: "MF = elektron valensi - (elektron bebas + ½ elektron ikatan)",
          ket: "Struktur terbaik memiliki muatan formal paling mendekati nol.",
        },
        {
          nama: "Jumlah domain elektron",
          rumus: "Domian = atom terikat + pasangan bebas",
          ket: "Menentukan geometri elektron dan hibridisasi atom pusat.",
        },
        {
          nama: "Momen dipol",
          rumus: "μ = q × d",
          ket: "Momen dipol total adalah jumlah vektor momen ikatan.",
        },
      ],
      tryout: [
        {
          tanya: "Bentuk molekul CH₄ menurut teori VSEPR adalah ...",
          pilihan: ["Segiempat planar", "Tetrahedral", "Trigonal planar", "Linear"],
          jawaban: 1,
          bahas: "Atom karbon memiliki empat domain ikatan tanpa pasangan bebas, sehingga bentuknya tetrahedral. Pengecoh segiempat planar muncul jika dua pasangan bebas dianggap ada.",
        },
        {
          tanya: "Sudut ikatan H-O-H pada molekul air kira-kira ...",
          pilihan: ["104,5°", "109,5°", "120°", "180°"],
          jawaban: 0,
          bahas: "Dua pasangan bebas pada oksigen menekan sudut tetrahedral menjadi sekitar 104,5°. Pengecoh 109,5° adalah sudut ideal tetrahedral tanpa pasangan bebas.",
        },
        {
          tanya: "Di antara molekul berikut, yang bersifat polar adalah ...",
          pilihan: ["CO₂", "CH₄", "NH₃", "BF₃"],
          jawaban: 2,
          bahas: "NH₃ memiliki pasangan bebas pada nitrogen sehingga momen dipol ikatannya tidak saling meniadakan. CO₂, CH₄, dan BF₃ simetris sehingga momen dipol totalnya nol.",
        },
      ],
      video: "ikatan kimia OSN SMA VSEPR hibridisasi",
      ar: "molekul",
    },
    {
      slug: "termokimia",
      judul: "Termokimia",
      ringkas:
        "Termokimia OSN membahas kalor reaksi, entalpi, dan kespontanan proses. Hukum Hess serta energi ikatan menjadi alat utama untuk menghitung perubahan energi yang sulit diukur langsung.",
      poin: [
        {
          istilah: "Sistem dan lingkungan",
          isi: "Reaksi eksoterm melepas kalor ke lingkungan, sedangkan endoterm menyerap kalor. Tanda ΔH negatif menandakan proses eksoterm.",
        },
        {
          istilah: "Kalorimetri",
          isi: "Kalor yang diserap atau dilepas dihitung dari massa, kalor jenis, dan perubahan suhu. Kalorimeter harus meminimalkan pertukaran kalor dengan lingkungan.",
        },
        {
          istilah: "Hukum Hess",
          isi: "Perubahan entalpi total tidak bergantung pada lintasan reaksi. Reaksi dapat dijumlahkan atau dibalik asalkan tanda entalpinya disesuaikan.",
        },
        {
          istilah: "Entalpi pembentukan dan energi ikatan",
          isi: "ΔH reaksi dihitung dari selisih entalpi pembentukan produk dan pereaksi. Pemutusan ikatan menyerap energi, sedangkan pembentukan ikatan melepas energi.",
        },
        {
          istilah: "Spontanitas dan energi Gibbs",
          isi: "ΔG negatif menandakan proses spontan pada suhu tertentu. Entalpi dan entropi dapat saling mendukung atau berlawanan tergantung suhu.",
        },
      ],
      rumus: [
        {
          nama: "Kalor kalorimetri",
          rumus: "q = m c ΔT",
          ket: "c adalah kalor jenis dan ΔT perubahan suhu.",
        },
        {
          nama: "Entalpi reaksi dari pembentukan",
          rumus: "ΔH = ΣΔHf(produk) - ΣΔHf(pereaksi)",
          ket: "Koefisien stoikiometri harus diperhitungkan.",
        },
        {
          nama: "Energi Gibbs",
          rumus: "ΔG = ΔH - TΔS",
          ket: "Proses spontan jika ΔG < 0 pada suhu T.",
        },
        {
          nama: "Entalpi dari energi ikatan",
          rumus: "ΔH = ΣE_ikatan putus - ΣE_ikatan terbentuk",
          ket: "Energi ikatan rata-rata dinyatakan dalam kJ/mol.",
        },
      ],
      tryout: [
        {
          tanya: "Sebanyak 100 g air dipanaskan dari 25 °C menjadi 35 °C. Jika kalor jenis air 4,18 J/(g·K), kalor yang diserap air adalah ...",
          pilihan: ["0,418 kJ", "4,18 kJ", "41,8 kJ", "418 kJ"],
          jawaban: 1,
          bahas: "q = 100 × 4,18 × 10 = 4180 J = 4,18 kJ. Pengecoh 41,8 kJ muncul jika perubahan suhu dianggap 100 K.",
        },
        {
          tanya: "Diketahui ΔHf CH₄ = -74,8 kJ/mol, CO₂ = -393,5 kJ/mol, dan H₂O = -285,8 kJ/mol. Entalpi pembakaran CH₄ adalah ...",
          pilihan: ["-604,5 kJ/mol", "-802,3 kJ/mol", "-890,3 kJ/mol", "-965,1 kJ/mol"],
          jawaban: 2,
          bahas: "ΔH = [-393,5 + 2(-285,8)] - (-74,8) = -890,3 kJ/mol. Pengecoh -802,3 muncul jika koefisien H₂O tidak dikalikan dua.",
        },
        {
          tanya: "Suatu reaksi memiliki ΔH = +50 kJ dan ΔS = +100 J/K pada 298 K. Reaksi tersebut ...",
          pilihan: ["Spontan", "Tidak spontan", "Tepat setimbang", "Tidak dapat ditentukan"],
          jawaban: 1,
          bahas: "ΔG = 50 - 298 × 0,1 = +20,2 kJ, sehingga reaksi tidak spontan pada suhu tersebut. Pengecoh spontan muncul jika tanda ΔG diabaikan.",
        },
      ],
      video: "termokimia OSN SMA hukum Hess",
      ar: "grafik",
    },
    {
      slug: "kinetika-kimia",
      judul: "Kinetika Kimia",
      ringkas:
        "Kinetika kimia OSN membahas laju reaksi, orde reaksi, dan faktor yang memengaruhinya. Hubungan antara data eksperimen dan hukum laju menjadi inti analisis.",
      poin: [
        {
          istilah: "Laju reaksi",
          isi: "Laju menyatakan perubahan konsentrasi per satuan waktu. Laju reaktan berkurang, sedangkan laju produk bertambah sesuai koefisien reaksi.",
        },
        {
          istilah: "Hukum laju dan orde",
          isi: "Orde reaksi ditentukan dari data eksperimen, bukan dari koefisien persamaan. Orde total adalah jumlah orde masing-masing pereaksi.",
        },
        {
          istilah: "Reaksi orde satu",
          isi: "Konsentrasi berkurang secara eksponensial terhadap waktu. Waktu paruh orde satu tetap dan tidak bergantung pada konsentrasi awal.",
        },
        {
          istilah: "Teori tumbukan dan energi aktivasi",
          isi: "Reaksi terjadi jika partikel bertumbukan dengan energi cukup dan orientasi tepat. Energi aktivasi adalah ambang energi minimum untuk berlangsungnya reaksi.",
        },
        {
          istilah: "Katalis dan persamaan Arrhenius",
          isi: "Katalis menurunkan energi aktivasi tanpa mengubah hasil reaksi. Persamaan Arrhenius menunjukkan ketergantungan kuat konstanta laju pada suhu.",
        },
      ],
      rumus: [
        {
          nama: "Hukum laju umum",
          rumus: "v = k [A]^m [B]^n",
          ket: "m dan n adalah orde reaksi terhadap A dan B.",
        },
        {
          nama: "Waktu paruh orde satu",
          rumus: "t₁/₂ = ln 2 / k ≈ 0,693 / k",
          ket: "Tidak bergantung pada konsentrasi awal.",
        },
        {
          nama: "Persamaan Arrhenius",
          rumus: "k = A e^(-Ea/RT)",
          ket: "A adalah faktor frekuensi dan Ea energi aktivasi.",
        },
        {
          nama: "Bentuk linear Arrhenius",
          rumus: "ln k = ln A - Ea/(RT)",
          ket: "Grafik ln k terhadap 1/T memiliki gradien -Ea/R.",
        },
      ],
      tryout: [
        {
          tanya: "Suatu reaksi orde satu memiliki konstanta laju 0,0693 s⁻¹. Waktu paruh reaksi tersebut adalah ...",
          pilihan: ["5 s", "10 s", "20 s", "100 s"],
          jawaban: 1,
          bahas: "t₁/₂ = 0,693/k = 0,693/0,0693 = 10 s. Pengecoh 5 s muncul jika rumus dibagi dua lagi.",
        },
        {
          tanya: "Pada percobaan, laju reaksi menjadi dua kali lipat ketika konsentrasi A digandakan, sedangkan konsentrasi B tetap. Orde reaksi terhadap A adalah ...",
          pilihan: ["0", "0,5", "1", "2"],
          jawaban: 2,
          bahas: "Jika laju berbanding lurus dengan konsentrasi, ordenya satu. Pengecoh 2 muncul jika laju dianggap naik empat kali.",
        },
        {
          tanya: "Konstanta laju meningkat dua kali ketika suhu naik dari 300 K ke 310 K. Energi aktivasi reaksi tersebut kira-kira ...",
          pilihan: ["5,36 kJ/mol", "26,8 kJ/mol", "53,6 kJ/mol", "107 kJ/mol"],
          jawaban: 2,
          bahas: "ln 2 = (Ea/R)(1/300 - 1/310) memberi Ea ≈ 53,6 kJ/mol. Pengecoh 26,8 kJ/mol muncul jika faktor 2 pada ln diabaikan.",
        },
      ],
      video: "kinetika kimia OSN SMA orde reaksi",
      ar: "gelombang",
    },
    {
      slug: "kimia-organik",
      judul: "Kimia Organik",
      ringkas:
        "Kimia organik OSN mencakup gugus fungsi, tata nama, isomer, dan mekanisme reaksi dasar. Kemampuan menghubungkan struktur dengan sifat dan hasil reaksi sangat penting.",
      poin: [
        {
          istilah: "Gugus fungsi",
          isi: "Alkohol, eter, aldehida, keton, asam karboksilat, ester, dan amina memiliki sifat khas. Gugus fungsi menentukan reaktivitas serta kelarutan dalam air.",
        },
        {
          istilah: "Tata nama IUPAC",
          isi: "Rantai terpanjang menjadi induk dan penomoran dipilih agar substituen mendapat nomor terkecil. Gugus fungsi berprioritas tinggi menentukan akhiran nama.",
        },
        {
          istilah: "Isomer",
          isi: "Isomer struktur memiliki rumus molekul sama tetapi susunan atom berbeda. Isomer geometri dan optik muncul akibat keterbatasan rotasi atau pusat kiral.",
        },
        {
          istilah: "Reaksi substitusi dan adisi",
          isi: "Alkana cenderung mengalami substitusi, sedangkan alkena dan alkuna mengalami adisi. Substitusi nukleofilik pada halogen alkana dapat berlangsung SN1 atau SN2.",
        },
        {
          istilah: "Eliminasi dan esterifikasi",
          isi: "Eliminasi menghasilkan ikatan rangkap dengan melepas molekul kecil. Esterifikasi menggabungkan asam karboksilat dan alkohol dengan bantuan katalis asam.",
        },
      ],
      rumus: [
        {
          nama: "Derajat ketidakjenuhan",
          rumus: "DoU = (2C + 2 + N - H - X) / 2",
          ket: "Setiap cincin atau ikatan rangkap menambah satu derajat ketidakjenuhan.",
        },
        {
          nama: "Rumus umum alkana",
          rumus: "CₙH₂ₙ₊₂",
          ket: "Alkena CₙH₂ₙ dan alkuna CₙH₂ₙ₋₂ memiliki ikatan rangkap.",
        },
        {
          nama: "Esterifikasi",
          rumus: "RCOOH + R'OH ⇌ RCOOR' + H₂O",
          ket: "Bersifat reversibel dan dikatalisis asam kuat.",
        },
      ],
      tryout: [
        {
          tanya: "Senyawa dengan struktur CH₃-CH(CH₃)-CH₂-CH₃ memiliki nama IUPAC ...",
          pilihan: ["2-metilbutana", "3-metilbutana", "2-metilpropana", "pentana"],
          jawaban: 0,
          bahas: "Rantai terpanjang memiliki empat karbon dengan metil pada posisi 2, sehingga namanya 2-metilbutana. Pengecoh 3-metilbutana memberi nomor yang lebih besar dari seharusnya.",
        },
        {
          tanya: "Banyak isomer struktur yang mungkin untuk C₄H₁₀ adalah ...",
          pilihan: ["1", "2", "3", "4"],
          jawaban: 1,
          bahas: "C₄H₁₀ memiliki n-butana dan 2-metilpropana, sehingga ada dua isomer. Pengecoh 3 muncul jika siklopropana ikut dihitung padahal rumus molekulnya berbeda.",
        },
        {
          tanya: "Senyawa berikut yang bereaksi dengan logam natrium menghasilkan gas hidrogen adalah ...",
          pilihan: ["Etana", "Etena", "Etuna", "Etanol"],
          jawaban: 3,
          bahas: "Etanol memiliki gugus hidroksil yang melepaskan H₂ saat bereaksi dengan natrium. Pengecoh etuna memiliki ikatan rangkap tetapi tidak memiliki proton asam seperti alkohol.",
        },
      ],
      video: "kimia organik OSN SMA gugus fungsi",
      ar: "molekul",
    },
  ],
  informatika: [
    {
      slug: "dasar-pemrograman",
      judul: "Dasar Pemrograman",
      ringkas:
        "Dasar pemrograman OSN menguji ketepatan membaca alur program, tipe data, dan rekursi. Soal sering meminta menelusuri keluaran kode atau memperbaiki logika yang keliru.",
      poin: [
        {
          istilah: "Tipe data dan operator",
          isi: "Bilangan bulat, bilangan pecahan, karakter, dan boolean memiliki perilaku berbeda. Pembagian bilangan bulat membuang bagian pecahan, sedangkan modulus memberi sisanya.",
        },
        {
          istilah: "Kontrol alur",
          isi: "Percabangan memilih jalur berdasarkan kondisi, sedangkan perulangan mengulang blok selama kondisi terpenuhi. Batas perulangan harus diperiksa agar tidak terjadi infinite loop.",
        },
        {
          istilah: "Fungsi dan prosedur",
          isi: "Fungsi menerima parameter dan mengembalikan nilai, sedangkan prosedur menekankan efek samping. Variabel lokal dan global memiliki cakupan berbeda.",
        },
        {
          istilah: "Rekursi",
          isi: "Fungsi rekursif memanggil dirinya sendiri dengan masalah yang lebih kecil. Basis kasus wajib ada agar rekursi berhenti.",
        },
        {
          istilah: "Array dan string",
          isi: "Array menyimpan banyak nilai dengan indeks, sedangkan string adalah rangkaian karakter. Indeks biasanya dimulai dari nol sehingga batas akhir harus hati-hati.",
        },
      ],
      rumus: [
        {
          nama: "Konversi biner ke desimal",
          rumus: "N = Σ bᵢ × 2ⁱ",
          ket: "bᵢ adalah bit pada posisi ke-i dari kanan.",
        },
        {
          nama: "Faktorial rekursif",
          rumus: "n! = n × (n - 1)! dengan 0! = 1",
          ket: "Basis kasus mencegah rekursi tak berujung.",
        },
        {
          nama: "Jumlah bilangan 1 sampai n",
          rumus: "1 + 2 + ... + n = n(n + 1)/2",
          ket: "Mengubah perulangan menjadi perhitungan langsung O(1).",
        },
      ],
      tryout: [
        {
          tanya: "Perhatikan potongan kode: sum = 0; for (i = 0; i < 5; i++) sum += i; Nilai akhir sum adalah ...",
          pilihan: ["5", "10", "15", "20"],
          jawaban: 1,
          bahas: "Nilai yang dijumlahkan adalah 0, 1, 2, 3, dan 4, sehingga sum = 10. Pengecoh 15 muncul jika perulangan dianggap berjalan sampai i = 5.",
        },
        {
          tanya: "Fungsi f didefinisikan f(0) = 0, f(1) = 1, dan f(n) = f(n - 1) + f(n - 2). Nilai f(6) adalah ...",
          pilihan: ["5", "6", "8", "13"],
          jawaban: 2,
          bahas: "Barisan yang terbentuk adalah 0, 1, 1, 2, 3, 5, 8, sehingga f(6) = 8. Pengecoh 13 adalah f(7).",
        },
        {
          tanya: "Pada banyak bahasa pemrograman, hasil 17 div 5 dan 17 mod 5 berturut-turut adalah ...",
          pilihan: ["3 dan 2", "2 dan 3", "3 dan 3", "4 dan 2"],
          jawaban: 0,
          bahas: "17 = 5 × 3 + 2, sehingga hasil bagi bulatnya 3 dan sisanya 2. Pengecoh 4 dan 2 muncul jika pembagian dibulatkan ke atas.",
        },
      ],
      video: "dasar pemrograman OSN SMA rekursi",
      ar: "grafik",
    },
    {
      slug: "algoritma",
      judul: "Algoritma",
      ringkas:
        "Algoritma OSN menekankan pemilihan strategi yang tepat, bukan sekadar menulis kode. Pengurutan, pencarian, greedy, dan pemrograman dinamis merupakan materi inti.",
      poin: [
        {
          istilah: "Pengurutan",
          isi: "Bubble sort dan insertion sort mudah dipahami tetapi lambat pada data besar. Merge sort dan quick sort lebih efisien dengan pendekatan bagi-dan-taklukkan.",
        },
        {
          istilah: "Pencarian biner",
          isi: "Pencarian biner hanya bekerja pada data terurut dan membagi ruang pencarian menjadi dua. Setiap langkah mengurangi ukuran masalah secara drastis.",
        },
        {
          istilah: "Algoritma greedy",
          isi: "Greedy memilih opsi terbaik saat itu tanpa mempertimbangkan seluruh kemungkinan. Strategi ini optimal hanya jika masalah memiliki sifat pilihan greedy dan substruktur optimal.",
        },
        {
          istilah: "Pemrograman dinamis",
          isi: "DP menyimpan hasil submasalah agar tidak dihitung berulang. Masalah harus memiliki overlapping subproblems dan optimal substructure.",
        },
        {
          istilah: "Bagi dan taklukkan",
          isi: "Masalah dipecah menjadi bagian lebih kecil, diselesaikan, lalu digabungkan. Kompleksitas ditentukan oleh cara pemecahan dan penggabungan.",
        },
      ],
      rumus: [
        {
          nama: "Batas pencarian biner",
          rumus: "⌈log₂ n⌉ + 1",
          ket: "Perkiraan jumlah perbandingan maksimum untuk n data terurut.",
        },
        {
          nama: "Rekurens merge sort",
          rumus: "T(n) = 2T(n/2) + O(n)",
          ket: "Menghasilkan kompleksitas O(n log n).",
        },
        {
          nama: "Rekurens Fibonacci DP",
          rumus: "F(n) = F(n - 1) + F(n - 2)",
          ket: "Dengan memoization, setiap submasalah dihitung sekali.",
        },
      ],
      tryout: [
        {
          tanya: "Pencarian biner pada 1000 data terurut memerlukan paling banyak sekitar ... perbandingan.",
          pilihan: ["10", "20", "100", "500"],
          jawaban: 0,
          bahas: "Karena 2¹⁰ = 1024, sekitar 10 pembagian cukup untuk mempersempit ruang menjadi satu elemen. Pengecoh 500 adalah pencarian linear, bukan biner.",
        },
        {
          tanya: "Pada masalah pemilihan aktivitas sebanyak mungkin yang tidak bertabrakan, strategi greedy yang optimal adalah memilih aktivitas ...",
          pilihan: [
            "yang mulai paling awal",
            "yang durasinya paling pendek",
            "yang selesai paling awal",
            "yang paling banyak bertabrakan",
          ],
          jawaban: 2,
          bahas: "Memilih aktivitas yang selesai paling awal menyisakan waktu terbanyak untuk aktivitas berikutnya. Memilih durasi terpendek dapat menghalangi dua aktivitas lain yang sebenarnya kompatibel.",
        },
        {
          tanya: "Perhitungan bilangan Fibonacci dengan pemrograman dinamis dari F(0) hingga F(n) memiliki kompleksitas waktu ...",
          pilihan: ["O(log n)", "O(n)", "O(n²)", "O(2ⁿ)"],
          jawaban: 1,
          bahas: "Setiap nilai Fibonacci dihitung sekali secara berurutan, sehingga totalnya O(n). Pengecoh O(2ⁿ) adalah rekursi naif tanpa memoization.",
        },
      ],
      video: "algoritma OSN SMA greedy dynamic programming",
      ar: "grafik",
    },
    {
      slug: "struktur-data",
      judul: "Struktur Data",
      ringkas:
        "Struktur data OSN membahas cara menyimpan dan mengakses data secara efisien. Pemilihan struktur yang tepat sangat memengaruhi kompleksitas solusi.",
      poin: [
        {
          istilah: "Stack dan queue",
          isi: "Stack bekerja dengan prinsip terakhir masuk pertama keluar, sedangkan queue pertama masuk pertama keluar. Keduanya dipakai pada penelusuran, parsing, dan simulasi.",
        },
        {
          istilah: "Linked list",
          isi: "Setiap simpul menyimpan data dan penunjuk ke simpul berikutnya. Penyisipan dan penghapusan cepat jika posisi simpul sudah diketahui, tetapi akses acak lambat.",
        },
        {
          istilah: "Pohon dan BST",
          isi: "Pohon biner pencarian menjaga nilai kiri lebih kecil dan nilai kanan lebih besar. Operasi pencarian bergantung pada tinggi pohon, sehingga pohon seimbang lebih efisien.",
        },
        {
          istilah: "Heap",
          isi: "Heap adalah pohon biner lengkap dengan sifat urutan tertentu. Min-heap menempatkan elemen terkecil di akar dan mendukung pengambilan minimum secara efisien.",
        },
        {
          istilah: "Hash table",
          isi: "Fungsi hash memetakan kunci ke indeks tabel. Tabrakan hash ditangani dengan chaining atau open addressing.",
        },
      ],
      rumus: [
        {
          nama: "Indeks anak pada heap biner",
          rumus: "kiri = 2i + 1 dan kanan = 2i + 2",
          ket: "Berlaku untuk heap yang disimpan dalam array dengan indeks mulai nol.",
        },
        {
          nama: "Tinggi minimum BST seimbang",
          rumus: "h = ⌊log₂ n⌋",
          ket: "Pencarian pada BST seimbang berjalan O(log n).",
        },
        {
          nama: "Prinsip stack",
          rumus: "LIFO (last in, first out)",
          ket: "Elemen terakhir yang dimasukkan adalah yang pertama dikeluarkan.",
        },
      ],
      tryout: [
        {
          tanya: "Ke dalam stack dimasukkan 1, lalu 2, lalu 3. Jika dilakukan dua kali pop, elemen paling atas yang tersisa adalah ...",
          pilihan: ["1", "2", "3", "Stack kosong"],
          jawaban: 0,
          bahas: "Pop pertama mengeluarkan 3 dan pop kedua mengeluarkan 2, sehingga tersisa 1. Pengecoh 3 muncul jika stack dianggap bekerja seperti queue.",
        },
        {
          tanya: "Pada min-heap, elemen yang selalu berada di akar adalah ...",
          pilihan: ["Elemen terbesar", "Elemen terkecil", "Median", "Elemen acak"],
          jawaban: 1,
          bahas: "Sifat min-heap menempatkan nilai minimum di akar agar dapat diambil dengan cepat. Pengecoh elemen terbesar adalah sifat max-heap.",
        },
        {
          tanya: "Pencarian pada binary search tree yang seimbang dengan n simpul memiliki kompleksitas waktu ...",
          pilihan: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          jawaban: 1,
          bahas: "Setiap perbandingan membuang kira-kira separuh subtree, sehingga pencarian berjalan O(log n). Pengecoh O(n) terjadi jika pohon sangat tidak seimbang berbentuk rantai.",
        },
      ],
      video: "struktur data OSN SMA stack queue tree",
      ar: "grafik",
    },
    {
      slug: "matematika-diskret",
      judul: "Matematika Diskret",
      ringkas:
        "Matematika diskret OSN menyediakan bahasa formal untuk logika, himpunan, relasi, dan pencacahan. Materi ini menjadi fondasi analisis algoritma dan pembuktian.",
      poin: [
        {
          istilah: "Logika proposisi",
          isi: "Konjungsi, disjungsi, implikasi, dan negasi memiliki tabel kebenaran yang khas. Negasi kuantor membalik semua menjadi ada atau sebaliknya.",
        },
        {
          istilah: "Himpunan dan relasi",
          isi: "Operasi himpunan mengikuti hukum distributif dan De Morgan. Relasi ekuivalen mempartisi himpunan menjadi kelas-kelas yang saling lepas.",
        },
        {
          istilah: "Aritmetika modular",
          isi: "Kongruensi mempertahankan operasi aritmetika dasar. Invers modulo ada jika faktor persekutuan terbesar bilangan dan modulus adalah satu.",
        },
        {
          istilah: "Induksi matematika",
          isi: "Pembuktian dimulai dari basis, lalu假设 langkah induktif untuk semua bilangan berikutnya. Induksi kuat mengasumsikan kebenaran untuk semua nilai yang lebih kecil.",
        },
        {
          istilah: "Pencacahan diskret",
          isi: "Prinsip penjumlahan, perkalian, dan inklusi-eksklusi menjadi dasar menghitung objek diskret. Fungsi pembangkit dipakai pada soal pencacahan lanjut.",
        },
      ],
      rumus: [
        {
          nama: "Hukum De Morgan",
          rumus: "¬(A ∧ B) ≡ ¬A ∨ ¬B",
          ket: "Berlaku pula untuk negasi disjungsi.",
        },
        {
          nama: "Inklusi-eksklusi",
          rumus: "|A ∪ B| = |A| + |B| - |A ∩ B|",
          ket: "Menghindari penghitungan ganda irisan.",
        },
        {
          nama: "Invers modulo Fermat",
          rumus: "a⁻¹ ≡ a^(p - 2) (mod p)",
          ket: "Berlaku untuk p prima dan a tidak habis dibagi p.",
        },
      ],
      tryout: [
        {
          tanya: "Negasi dari pernyataan semua siswa lulus ujian adalah ...",
          pilihan: [
            "Semua siswa tidak lulus ujian",
            "Ada siswa yang tidak lulus ujian",
            "Tidak ada siswa yang lulus ujian",
            "Semua siswa mengikuti remedial",
          ],
          jawaban: 1,
          bahas: "Negasi kuantor universal menjadi kuantor eksistensial dengan predikat dinegasikan. Pengecoh semua siswa tidak lulus terlalu kuat karena menyangkal seluruh siswa.",
        },
        {
          tanya: "Sisa pembagian 2¹⁰⁰ oleh 7 adalah ...",
          pilihan: ["0", "1", "2", "4"],
          jawaban: 2,
          bahas: "2³ ≡ 1 (mod 7), sehingga 2¹⁰⁰ = 2^(99) × 2 ≡ 1 × 2 = 2. Pengecoh 1 muncul jika eksponen dianggap kelipatan 3.",
        },
        {
          tanya: "Banyak himpunan bagian dari himpunan dengan 5 anggota adalah ...",
          pilihan: ["10", "25", "32", "64"],
          jawaban: 2,
          bahas: "Setiap anggota memiliki dua pilihan, yaitu masuk atau tidak, sehingga totalnya 2⁵ = 32. Pengecoh 25 muncul jika jumlah anggota dikuadratkan.",
        },
      ],
      video: "matematika diskret OSN SMA logika himpunan",
      ar: "grafik",
    },
    {
      slug: "graf",
      judul: "Graf",
      ringkas:
        "Teori graf OSN membahas keterhubungan, lintasan, pohon, dan pencarian rute. Banyak masalah nyata dimodelkan sebagai simpul dan sisi berbobot.",
      poin: [
        {
          istilah: "Representasi graf",
          isi: "Graf dapat disimpan sebagai matriks ketetanggaan atau daftar ketetanggaan. Daftar lebih hemat memori untuk graf jarang, sedangkan matriks cepat untuk pengecekan sisi.",
        },
        {
          istilah: "Lintasan dan siklus",
          isi: "Lintasan menghubungkan simpul tanpa mengulang sisi, sedangkan siklus kembali ke simpul awal. Graf terhubung memiliki lintasan antara setiap pasangan simpul.",
        },
        {
          istilah: "BFS dan DFS",
          isi: "BFS menjelajah berdasarkan jarak menggunakan queue, sedangkan DFS menyelam sedalam mungkin menggunakan stack atau rekursi. Keduanya berjalan O(V + E).",
        },
        {
          istilah: "Pohon dan MST",
          isi: "Pohon adalah graf terhubung tanpa siklus dengan E = V - 1. Minimum spanning tree menghubungkan semua simpul dengan bobot total minimum.",
        },
        {
          istilah: "Lintasan terpendek",
          isi: "Dijkstra mencari jarak minimum dari satu sumber pada graf berbobot nonnegatif. Bellman-Ford dapat menangani bobot negatif dan mendeteksi siklus negatif.",
        },
      ],
      rumus: [
        {
          nama: "Lemma jabat tangan",
          rumus: "Σ deg(v) = 2E",
          ket: "Jumlah derajat semua simpul sama dengan dua kali jumlah sisi.",
        },
        {
          nama: "Jumlah sisi pohon",
          rumus: "E = V - 1",
          ket: "Berlaku untuk pohon dengan V simpul.",
        },
        {
          nama: "Jumlah sisi graf lengkap",
          rumus: "E = V(V - 1)/2",
          ket: "Setiap pasangan simpul dihubungkan tepat satu sisi.",
        },
      ],
      tryout: [
        {
          tanya: "Graf lengkap dengan 5 simpul memiliki jumlah sisi sebanyak ...",
          pilihan: ["5", "10", "20", "25"],
          jawaban: 1,
          bahas: "Setiap pasangan simpul dihubungkan satu sisi, sehingga C(5,2) = 10. Pengecoh 20 muncul jika setiap sisi dihitung dua arah.",
        },
        {
          tanya: "Sebuah pohon memiliki 10 simpul. Jumlah sisinya adalah ...",
          pilihan: ["8", "9", "10", "11"],
          jawaban: 1,
          bahas: "Pada pohon berlaku E = V - 1 = 9. Pengecoh 10 adalah jumlah simpul, bukan jumlah sisi.",
        },
        {
          tanya: "Penelusuran graf dengan BFS menggunakan struktur data utama berupa ...",
          pilihan: ["Stack", "Queue", "Priority queue", "Hash table"],
          jawaban: 1,
          bahas: "BFS memakai queue agar simpul yang ditemukan lebih dulu diproses lebih dulu. Pengecoh stack adalah struktur utama DFS.",
        },
      ],
      video: "teori graf OSN SMA BFS DFS Dijkstra",
      ar: "peta",
    },
    {
      slug: "kompleksitas",
      judul: "Kompleksitas",
      ringkas:
        "Kompleksitas OSN menguji kemampuan memperkirakan waktu dan memori algoritma. Notasi asimtotik membantu membandingkan solusi sebelum implementasi.",
      poin: [
        {
          istilah: "Notasi Big-O",
          isi: "Big-O menggambarkan batas atas laju pertumbuhan fungsi untuk input besar. Konstanta dan suku berorde rendah diabaikan.",
        },
        {
          istilah: "Analisis perulangan",
          isi: "Perulangan bersarang mengalikan banyak iterasi, sedangkan perulangan berurutan dijumlahkan. Batas iterasi yang bergantung pada indeks luar menghasilkan deret.",
        },
        {
          istilah: "Rekurens",
          isi: "Kompleksitas algoritma rekursif dinyatakan dalam persamaan rekurens. Master theorem menangani bentuk T(n) = aT(n/b) + f(n).",
        },
        {
          istilah: "Batas bawah pengurutan",
          isi: "Pengurutan berbasis perbandingan tidak dapat lebih cepat dari Ω(n log n). Batas ini berasal dari banyaknya kemungkinan urutan.",
        },
        {
          istilah: "Kelas P dan NP",
          isi: "P adalah masalah yang dapat diselesaikan dalam waktu polinomial. NP adalah masalah yang solusinya dapat diverifikasi dalam waktu polinomial; apakah P = NP masih terbuka.",
        },
      ],
      rumus: [
        {
          nama: "Master theorem",
          rumus: "T(n) = aT(n/b) + f(n)",
          ket: "Bandingkan f(n) dengan n^(log_b a) untuk menentukan kompleksitas.",
        },
        {
          nama: "Pencarian biner",
          rumus: "T(n) = T(n/2) + O(1) = O(log n)",
          ket: "Ruang pencarian dibagi dua setiap langkah.",
        },
        {
          nama: "Merge sort",
          rumus: "T(n) = 2T(n/2) + O(n) = O(n log n)",
          ket: "Terdapat log n tingkat dan total kerja O(n) per tingkat.",
        },
      ],
      tryout: [
        {
          tanya: "Perulangan for (i = 1; i <= n; i++) for (j = 1; j <= i; j++) memiliki kompleksitas waktu ...",
          pilihan: ["O(n)", "O(n log n)", "O(n²)", "O(n³)"],
          jawaban: 2,
          bahas: "Jumlah iterasi adalah 1 + 2 + ... + n = n(n + 1)/2, sehingga kompleksitasnya O(n²). Pengecoh O(n) muncul jika perulangan dalam dianggap berjalan tetap.",
        },
        {
          tanya: "Kompleksitas waktu algoritma merge sort adalah ...",
          pilihan: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
          jawaban: 1,
          bahas: "Ada log n tingkat penggabungan dan setiap tingkat memproses O(n) elemen. Pengecoh O(n²) adalah kompleksitas bubble sort atau insertion sort.",
        },
        {
          tanya: "Algoritma dengan rekurens T(n) = T(n/2) + O(1) memiliki kompleksitas ...",
          pilihan: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          jawaban: 1,
          bahas: "Setiap langkah membagi ukuran masalah menjadi dua, sehingga banyak langkahnya log₂ n. Pengecoh O(n) muncul jika pembagian dianggap pengurangan satu per satu.",
        },
      ],
      video: "kompleksitas algoritma OSN SMA Big O",
      ar: "grafik",
    },
  ],
  // __BIOLOGI__
};
