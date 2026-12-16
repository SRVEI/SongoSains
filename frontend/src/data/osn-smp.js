// Silabus dan latihan OSN jenjang SMP.
// Setiap modul mengikuti topik pada cakupan osn.js, dilengkapi konsep inti,
// rumus, tiga soal tryout, rekomendasi video, dan preset visual AR.
export const silabusSmp = {
  matematika: [
    {
      slug: "teori-bilangan",
      judul: "Teori Bilangan",
      ringkas:
        "Teori bilangan membahas sifat bilangan bulat, terutama keterbagian, faktorisasi prima, dan kongruensi. Materi ini menjadi dasar banyak soal OSN yang menuntut pengenalan pola dan pembuktian singkat. Sebagian besar soal diselesaikan dengan memecah bilangan menjadi faktor prima atau bekerja dalam modulo.",
      poin: [
        {
          istilah: "Keterbagian",
          isi: "Bilangan bulat a membagi b (ditulis a | b) jika ada bilangan bulat k sehingga b = ak. Aturan cepat: habis dibagi 3 atau 9 jika jumlah digitnya habis dibagi 3 atau 9, dan habis dibagi 11 jika selisih jumlah digit posisi ganjil dan genap habis dibagi 11.",
        },
        {
          istilah: "Faktorisasi prima",
          isi: "Setiap bilangan bulat lebih dari 1 dapat ditulis unik sebagai hasil kali bilangan prima. Jika n = p₁^a₁ × p₂^a₂ × …, banyak faktor positifnya adalah (a₁ + 1)(a₂ + 1)….",
        },
        {
          istilah: "FPB dan KPK",
          isi: "FPB adalah faktor persekutuan terbesar, sedangkan KPK adalah kelipatan persekutuan terkecil. Keduanya dapat ditentukan dari faktorisasi prima dengan mengambil pangkat terkecil atau terbesar untuk setiap prima.",
        },
        {
          istilah: "Kongruensi",
          isi: "a ≡ b (mod m) berarti m membagi a − b. Kongruensi dapat dijumlahkan, dikurangkan, dan dikalikan tanpa mengubah modulus, sehingga sisa pangkat besar dapat dihitung melalui siklus sisa.",
        },
        {
          istilah: "Bilangan prima",
          isi: "Bilangan prima hanya memiliki dua faktor positif, yaitu 1 dan dirinya sendiri. Untuk menguji keprimaan n cukup memeriksa pembagi prima sampai √n, gagasan yang mendasari Saringan Eratosthenes.",
        },
      ],
      rumus: [
        {
          nama: "Algoritma Euklides",
          rumus: "FPB(a, b) = FPB(b, a mod b)",
          ket: "Diulang sampai sisanya 0; FPB adalah pembagi terakhir yang bukan nol.",
        },
        {
          nama: "Hubungan FPB dan KPK",
          rumus: "FPB(a, b) × KPK(a, b) = a × b",
          ket: "Berlaku untuk bilangan asli a dan b.",
        },
        {
          nama: "Banyak faktor positif",
          rumus: "d(n) = (a₁ + 1)(a₂ + 1)…",
          ket: "Untuk n = p₁^a₁ × p₂^a₂ × … dengan p₁, p₂, … bilangan prima berbeda.",
        },
        {
          nama: "Teorema Euler",
          rumus: "a^φ(m) ≡ 1 (mod m) jika FPB(a, m) = 1",
          ket: "Sering dipakai untuk memangkas eksponen besar pada perhitungan sisa.",
        },
      ],
      tryout: [
        {
          tanya: "Sisa pembagian 7^2026 oleh 5 adalah ...",
          pilihan: ["1", "2", "3", "4"],
          jawaban: 3,
          bahas:
            "7 ≡ 2 (mod 5), dan sisa 2^n berulang 2, 4, 3, 1 dengan periode 4. Karena 2026 ≡ 2 (mod 4), sisanya adalah 4.",
        },
        {
          tanya: "Banyak faktor positif dari 360 adalah ...",
          pilihan: ["18", "20", "24", "30"],
          jawaban: 2,
          bahas:
            "360 = 2³ × 3² × 5, sehingga banyak faktornya (3 + 1)(2 + 1)(1 + 1) = 24.",
        },
        {
          tanya:
            "Banyak bilangan bulat n dengan 1 ≤ n ≤ 100 yang memenuhi 3n ≡ 1 (mod 7) adalah ...",
          pilihan: ["13", "14", "15", "16"],
          jawaban: 1,
          bahas:
            "3n ≡ 1 (mod 7) berarti n ≡ 5 (mod 7). Bilangan 5, 12, …, 96 sebanyak (96 − 5)/7 + 1 = 14.",
        },
      ],
      video: "teori bilangan OSN SMP keterbagian dan kongruensi",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
    {
      slug: "aljabar",
      judul: "Aljabar",
      ringkas:
        "Aljabar OSN SMP menekankan manipulasi bentuk, pemfaktoran, dan penyelesaian persamaan. Soal sering meminta nilai kombinasi akar atau pola bilangan tanpa menghitung akar satu per satu. Penguasaan identitas dan struktur persamaan menjadi kunci kecepatan menyelesaikan soal.",
      poin: [
        {
          istilah: "Operasi dan pemfaktoran",
          isi: "Suku-suku sejenis dapat digabung, sedangkan pemfaktoran memanfaatkan sifat distributif dan identitas seperti a² − b² = (a − b)(a + b). Pemfaktoran yang tepat sering menyederhanakan pecahan aljabar.",
        },
        {
          istilah: "Persamaan dan pertidaksamaan linear",
          isi: "Persamaan linear diselesaikan dengan menjaga keseimbangan kedua ruas. Pada pertidaksamaan, arah tanda berbalik ketika kedua ruas dikalikan atau dibagi bilangan negatif.",
        },
        {
          istilah: "Sistem persamaan linear dua variabel",
          isi: "SPLDV diselesaikan dengan substitusi, eliminasi, atau grafik. Soal cerita lebih mudah diselesaikan setelah dimodelkan, lalu dicari kombinasi yang benar-benar ditanyakan.",
        },
        {
          istilah: "Persamaan kuadrat",
          isi: "Bentuk ax² + bx + c = 0 memiliki diskriminan D = b² − 4ac yang menentukan jenis akar. Jumlah dan hasil kali akar dapat diperoleh langsung dari koefisien tanpa mencari akarnya.",
        },
        {
          istilah: "Pola dan barisan",
          isi: "Barisan aritmetika memiliki beda tetap, sedangkan barisan geometri memiliki rasio tetap. Pola bertingkat dapat diselesaikan dengan melihat selisih atau rasio berulang.",
        },
      ],
      rumus: [
        {
          nama: "Rumus abc",
          rumus: "x = (−b ± √(b² − 4ac)) / 2a",
          ket: "Dipakai untuk menyelesaikan persamaan kuadrat ax² + bx + c = 0.",
        },
        {
          nama: "Jumlah dan hasil kali akar",
          rumus: "x₁ + x₂ = −b/a dan x₁x₂ = c/a",
          ket: "Berlaku tanpa perlu mengetahui nilai akar satu per satu.",
        },
        {
          nama: "Suku ke-n barisan aritmetika",
          rumus: "Uₙ = a + (n − 1)b",
          ket: "a adalah suku pertama dan b adalah beda antarsuku.",
        },
        {
          nama: "Jumlah n suku pertama",
          rumus: "Sₙ = n/2 × (2a + (n − 1)b)",
          ket: "Untuk barisan aritmetika dengan suku pertama a dan beda b.",
        },
      ],
      tryout: [
        {
          tanya: "Jika x + 1/x = 3, maka nilai x³ + 1/x³ adalah ...",
          pilihan: ["15", "18", "21", "24"],
          jawaban: 1,
          bahas:
            "(x + 1/x)³ = x³ + 3(x + 1/x) + 1/x³, sehingga 27 = x³ + 1/x³ + 9 dan hasilnya 18.",
        },
        {
          tanya:
            "Harga 3 buku dan 2 pena adalah Rp34.000, sedangkan 2 buku dan 3 pena adalah Rp31.000. Harga 4 buku dan 4 pena adalah ...",
          pilihan: ["Rp48.000", "Rp50.000", "Rp52.000", "Rp56.000"],
          jawaban: 2,
          bahas:
            "Menjumlahkan kedua persamaan memberi 5 buku + 5 pena = Rp65.000, jadi 1 buku + 1 pena = Rp13.000. Dengan demikian 4 buku + 4 pena = Rp52.000.",
        },
        {
          tanya:
            "Jika p dan q adalah akar-akar x² − 5x + 6 = 0, maka nilai p² + q² adalah ...",
          pilihan: ["11", "12", "13", "14"],
          jawaban: 2,
          bahas:
            "p + q = 5 dan pq = 6, sehingga p² + q² = (p + q)² − 2pq = 25 − 12 = 13.",
        },
      ],
      video: "aljabar OSN SMP pemfaktoran persamaan kuadrat",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
    {
      slug: "geometri",
      judul: "Geometri",
      ringkas:
        "Geometri menguji hubungan sudut, panjang, luas, dan volume melalui penalaran atas gambar. Soal OSN sering menggabungkan Pythagoras, kesebangunan, dan sifat lingkaran. Ketelitian memilih informasi yang relevan lebih penting daripada menghafal banyak rumus.",
      poin: [
        {
          istilah: "Sudut dan segitiga",
          isi: "Jumlah sudut dalam segitiga adalah 180°, dan sudut luar sama dengan jumlah dua sudut dalam yang tidak berpelurus. Pada dua garis sejajar, sudut sehadap sama besar dan sudut dalam berseberangan sama besar.",
        },
        {
          istilah: "Teorema Pythagoras",
          isi: "Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi tegak. Tripel Pythagoras seperti 3-4-5 dan 5-12-13 sering muncul dan mempercepat perhitungan.",
        },
        {
          istilah: "Kesebangunan dan kekongruenan",
          isi: "Dua segitiga sebangun jika sudut-sudutnya sama atau sisi-sisinya sebanding. Kekongruenan menuntut bentuk dan ukuran sama, sehingga perbandingan sisi yang bersesuaian adalah 1.",
        },
        {
          istilah: "Lingkaran",
          isi: "Sudut pusat besarnya dua kali sudut keliling yang menghadap busur yang sama. Garis singgung tegak lurus jari-jari di titik singgung, dan panjang tali busur dapat dihitung dengan Pythagoras.",
        },
        {
          istilah: "Bangun ruang",
          isi: "Volume dan luas permukaan bergantung pada dimensi bangun. Pada bangun gabungan, hitung hanya bagian yang benar-benar menjadi permukaan luar agar tidak terjadi pengurangan ganda.",
        },
      ],
      rumus: [
        {
          nama: "Teorema Pythagoras",
          rumus: "c² = a² + b²",
          ket: "c adalah sisi miring segitiga siku-siku, sedangkan a dan b adalah sisi tegak.",
        },
        {
          nama: "Luas segitiga",
          rumus: "L = ½ × alas × tinggi",
          ket: "Tinggi harus tegak lurus terhadap alas yang dipilih.",
        },
        {
          nama: "Luas dan keliling lingkaran",
          rumus: "L = πr² dan K = 2πr",
          ket: "r adalah jari-jari lingkaran.",
        },
        {
          nama: "Panjang tali busur",
          rumus: "tali = 2√(r² − d²)",
          ket: "d adalah jarak tegak lurus pusat lingkaran ke tali busur.",
        },
      ],
      tryout: [
        {
          tanya:
            "Segitiga siku-siku memiliki panjang sisi tegak 9 cm dan 12 cm. Jari-jari lingkaran dalam segitiga tersebut adalah ...",
          pilihan: ["2 cm", "3 cm", "4 cm", "6 cm"],
          jawaban: 1,
          bahas:
            "Sisi miringnya 15 cm, sehingga r = (a + b − c)/2 = (9 + 12 − 15)/2 = 3 cm.",
        },
        {
          tanya:
            "Dua garis sejajar dipotong sebuah transversal. Sudut dalam berseberangan besarnya (3x + 10)° dan (5x − 30)°. Besar salah satu sudut itu adalah ...",
          pilihan: ["50°", "60°", "70°", "80°"],
          jawaban: 2,
          bahas:
            "Sudut dalam berseberangan sama besar: 3x + 10 = 5x − 30, sehingga x = 20 dan sudutnya 70°.",
        },
        {
          tanya:
            "Sebuah tali busur berjarak 6 cm dari pusat lingkaran berjari-jari 10 cm. Panjang tali busur tersebut adalah ...",
          pilihan: ["12 cm", "14 cm", "16 cm", "18 cm"],
          jawaban: 2,
          bahas:
            "Setengah tali busur = √(10² − 6²) = √64 = 8 cm, sehingga panjang tali busur 16 cm.",
        },
      ],
      video: "geometri OSN SMP lingkaran kesebangunan",
      ar: "bangun",
    },
    {
      slug: "kombinatorika",
      judul: "Kombinatorika",
      ringkas:
        "Kombinatorika membahas cara menghitung banyak susunan atau pilihan secara sistematis. Prinsip perkalian, permutasi, dan kombinasi menjadi alat utama. Soal OSN sering menambahkan syarat khusus agar siswa memilah kasus dengan cermat.",
      poin: [
        {
          istilah: "Aturan penjumlahan dan perkalian",
          isi: "Jika suatu kejadian dapat terjadi dalam m cara dan kejadian lain dalam n cara, pilihan salah satu terjadi dalam m + n cara. Jika kedua kejadian terjadi bersama, banyak caranya m × n.",
        },
        {
          istilah: "Permutasi",
          isi: "Permutasi memperhatikan urutan. Untuk memilih dan menyusun r objek dari n objek digunakan nPr = n!/(n − r)!. Jika ada unsur sama, hasilnya dibagi faktorial banyaknya unsur yang sama.",
        },
        {
          istilah: "Kombinasi",
          isi: "Kombinasi tidak memperhatikan urutan, sehingga nCr = n!/(r!(n − r)!). Gunakan kombinasi saat posisi atau urutan tidak membedakan hasil akhir.",
        },
        {
          istilah: "Prinsip sangkar burung",
          isi: "Jika n objek dimasukkan ke k wadah, minimal satu wadah berisi ceil(n/k) objek. Prinsip ini ampuh untuk soal yang menanyakan kepastian, bukan sekadar kemungkinan.",
        },
        {
          istilah: "Peluang",
          isi: "Peluang kejadian A adalah banyak hasil yang diinginkan dibagi banyak hasil yang mungkin, dengan syarat setiap hasil sama mungkin. Peluang komplemen kejadian A adalah 1 − P(A).",
        },
      ],
      rumus: [
        {
          nama: "Permutasi r dari n",
          rumus: "nPr = n! / (n − r)!",
          ket: "Digunakan saat urutan pemilihan diperhatikan.",
        },
        {
          nama: "Kombinasi r dari n",
          rumus: "nCr = n! / (r!(n − r)!)",
          ket: "Digunakan saat urutan pemilihan tidak diperhatikan.",
        },
        {
          nama: "Permutasi dengan unsur sama",
          rumus: "n! / (n₁! n₂! … nₖ!)",
          ket: "n₁, n₂, … adalah banyaknya masing-masing unsur yang identik.",
        },
        {
          nama: "Peluang kejadian",
          rumus: "P(A) = n(A) / n(S)",
          ket: "n(A) adalah banyak hasil yang diinginkan dan n(S) banyak seluruh hasil yang mungkin.",
        },
      ],
      tryout: [
        {
          tanya:
            "Banyak susunan huruf berbeda yang dapat dibentuk dari kata MATEMATIKA adalah ...",
          pilihan: ["75.600", "151.200", "302.400", "604.800"],
          jawaban: 1,
          bahas:
            "Kata MATEMATIKA memiliki 10 huruf dengan M muncul 2 kali, A 3 kali, dan T 2 kali. Banyak susunannya 10!/(2!3!2!) = 151.200.",
        },
        {
          tanya:
            "Dari 8 siswa akan dipilih 3 siswa untuk sebuah tim, lalu salah satu anggota tim ditunjuk sebagai ketua. Banyak cara yang mungkin adalah ...",
          pilihan: ["56", "112", "168", "336"],
          jawaban: 2,
          bahas:
            "Memilih 3 siswa dari 8 ada C(8, 3) = 56 cara, lalu memilih ketua dari 3 anggota ada 3 cara. Totalnya 56 × 3 = 168 cara.",
        },
        {
          tanya:
            "Dalam sebuah kelas terdapat 40 siswa. Paling sedikit berapa siswa yang pasti lahir pada bulan yang sama?",
          pilihan: ["3", "4", "5", "6"],
          jawaban: 1,
          bahas:
            "Dengan prinsip sangkar burung, ceil(40/12) = 4. Jika setiap bulan maksimal berisi 3 siswa, total hanya 36 siswa, sehingga minimal ada satu bulan dengan 4 siswa.",
        },
      ],
      video: "kombinatorika OSN SMP permutasi kombinasi",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
    {
      slug: "statistika",
      judul: "Statistika",
      ringkas:
        "Statistika membekali cara mengumpulkan, menyajikan, dan menafsirkan data. Ukuran pemusatan memberi gambaran nilai tipikal, sedangkan ukuran penyebaran menunjukkan keragaman data. Soal OSN menuntut pemilihan ukuran yang tepat dan pembacaan diagram secara kritis.",
      poin: [
        {
          istilah: "Penyajian data",
          isi: "Data dapat disajikan dalam tabel, diagram batang, garis, lingkaran, atau histogram. Setiap bentuk menonjolkan aspek berbeda, misalnya diagram lingkaran untuk proporsi dan histogram untuk sebaran.",
        },
        {
          istilah: "Rata-rata",
          isi: "Rata-rata dihitung dengan menjumlahkan semua data lalu membaginya dengan banyak data. Nilai ekstrem atau outlier dapat menarik rata-rata jauh dari nilai tipikal.",
        },
        {
          istilah: "Median dan modus",
          isi: "Median adalah nilai tengah setelah data diurutkan; untuk data genap diambil rata-rata dua nilai tengah. Modus adalah nilai yang paling sering muncul dan berguna untuk data kategorik.",
        },
        {
          istilah: "Kuartil dan jangkauan",
          isi: "Kuartil membagi data terurut menjadi empat bagian. Jangkauan adalah selisih data terbesar dan terkecil, sedangkan jangkauan antarkuartil mengukur sebaran 50% data tengah.",
        },
        {
          istilah: "Penafsiran data",
          isi: "Grafik dapat menyesatkan bila sumbu tidak dimulai dari nol atau skalanya tidak konsisten. Kesimpulan statistika harus menyebut populasi, sampel, dan ukuran yang dibandingkan.",
        },
      ],
      rumus: [
        {
          nama: "Rata-rata data tunggal",
          rumus: "x̄ = (Σxᵢ) / n",
          ket: "Σxᵢ adalah jumlah seluruh data dan n adalah banyak data.",
        },
        {
          nama: "Median data genap",
          rumus: "Me = (xₙ/₂ + xₙ/₂₊₁) / 2",
          ket: "Data harus diurutkan terlebih dahulu dari terkecil ke terbesar.",
        },
        {
          nama: "Jangkauan",
          rumus: "R = x_maks − x_min",
          ket: "Menunjukkan panjang interval seluruh data.",
        },
        {
          nama: "Jangkauan antarkuartil",
          rumus: "JAK = Q₃ − Q₁",
          ket: "Mengukur sebaran 50% data bagian tengah.",
        },
      ],
      tryout: [
        {
          tanya:
            "Rata-rata nilai 8 siswa adalah 7,5. Setelah seorang siswa baru bergabung, rata-ratanya menjadi 7,6. Nilai siswa baru tersebut adalah ...",
          pilihan: ["7,8", "8,0", "8,4", "8,6"],
          jawaban: 2,
          bahas:
            "Jumlah nilai awal 8 × 7,5 = 60, sedangkan jumlah setelah siswa baru 9 × 7,6 = 68,4. Nilai siswa baru adalah 68,4 − 60 = 8,4.",
        },
        {
          tanya:
            "Rata-rata 10 data adalah 6. Setelah satu data dibuang, rata-rata 9 data menjadi 5,8. Data yang dibuang adalah ...",
          pilihan: ["7,2", "7,8", "8,0", "8,2"],
          jawaban: 1,
          bahas:
            "Jumlah data semula 10 × 6 = 60, sedangkan jumlah setelah data dibuang 9 × 5,8 = 52,2. Data yang dibuang adalah 60 − 52,2 = 7,8.",
        },
        {
          tanya:
            "Data nilai: 5 (2 siswa), 6 (3 siswa), 7 (4 siswa), 8 (3 siswa), 9 (2 siswa), dan 10 (1 siswa). Selisih rata-rata dan median data tersebut adalah ...",
          pilihan: ["0,1", "0,2", "0,3", "0,4"],
          jawaban: 1,
          bahas:
            "Total siswa 15 dan jumlah nilai 108, sehingga rata-rata 7,2. Median adalah data ke-8, yaitu 7. Selisihnya 0,2.",
        },
      ],
      video: "statistika OSN SMP mean median kuartil",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
  ],
  ipa: [
    {
      slug: "pengukuran",
      judul: "Pengukuran",
      ringkas:
        "Pengukuran adalah proses membandingkan besaran dengan satuan yang sesuai. Ketelitian hasil bergantung pada alat, cara membaca skala, dan jumlah angka penting. OSN menuntut kemampuan memilih alat serta menafsirkan ketidakpastian pengukuran.",
      poin: [
        {
          istilah: "Besaran pokok dan turunan",
          isi: "Besaran pokok seperti panjang, massa, waktu, suhu, kuat arus, intensitas cahaya, dan jumlah zat memiliki satuan dasar SI. Besaran turunan seperti kecepatan dan massa jenis dibentuk dari besaran pokok.",
        },
        {
          istilah: "Alat ukur dan ketelitian",
          isi: "Jangka sorong biasa memiliki ketelitian 0,1 mm, sedangkan mikrometer sekrup 0,01 mm. Neraca mengukur massa, bukan berat, dan gelas ukur mengukur volume zat cair.",
        },
        {
          istilah: "Angka penting",
          isi: "Angka penting menunjukkan ketelitian hasil pengukuran. Nol di antara angka bukan nol selalu penting, sedangkan nol di depan angka bukan nol tidak penting.",
        },
        {
          istilah: "Notasi ilmiah dan konversi",
          isi: "Notasi ilmiah menulis bilangan sebagai a × 10ⁿ dengan 1 ≤ a < 10. Konversi satuan harus menjaga dimensi, misalnya 1 km/jam = 1/3,6 m/s.",
        },
        {
          istilah: "Ketidakpastian pengukuran",
          isi: "Ketidakpastian alat biasanya setengah dari skala terkecil. Pengukuran berulang dapat mengurangi kesalahan acak, tetapi tidak menghilangkan kesalahan sistematis seperti kalibrasi yang salah.",
        },
      ],
      rumus: [
        {
          nama: "Massa jenis",
          rumus: "ρ = m / V",
          ket: "m adalah massa dan V adalah volume benda.",
        },
        {
          nama: "Konversi suhu Celsius ke Fahrenheit",
          rumus: "t_F = (9/5)t_C + 32",
          ket: "Berlaku untuk skala Fahrenheit; Kelvin diperoleh dengan t_C + 273.",
        },
        {
          nama: "Konversi kecepatan",
          rumus: "1 km/jam = 1/3,6 m/s",
          ket: "Gunakan pembagian atau perkalian 3,6 untuk berpindah satuan.",
        },
        {
          nama: "Volume benda tak beraturan",
          rumus: "V = V_akhir − V_awal",
          ket: "Selisih volume air pada gelas ukur sebelum dan sesudah benda dicelupkan.",
        },
      ],
      tryout: [
        {
          tanya:
            "Jangka sorong menunjukkan skala utama 2,3 cm dan skala nonius 7. Jika ketelitiannya 0,01 cm, hasil pengukurannya adalah ...",
          pilihan: ["2,30 cm", "2,34 cm", "2,37 cm", "2,40 cm"],
          jawaban: 2,
          bahas:
            "Hasil = skala utama + (skala nonius × ketelitian) = 2,3 + (7 × 0,01) = 2,37 cm.",
        },
        {
          tanya:
            "Sebuah logam bermassa 270 g dimasukkan ke gelas ukur sehingga volume air naik dari 50 mL menjadi 150 mL. Massa jenis logam tersebut adalah ...",
          pilihan: ["1,7 g/cm³", "2,7 g/cm³", "7,9 g/cm³", "8,9 g/cm³"],
          jawaban: 1,
          bahas:
            "Volume logam 150 − 50 = 100 mL = 100 cm³, sehingga ρ = 270/100 = 2,7 g/cm³. Nilai ini mendekati massa jenis aluminium.",
        },
        {
          tanya: "Banyak angka penting pada hasil pengukuran 0,004560 m adalah ...",
          pilihan: ["3", "4", "5", "7"],
          jawaban: 1,
          bahas:
            "Nol di depan angka bukan nol tidak penting, sedangkan nol di belakang angka bukan nol setelah tanda desimal penting. Angka pentingnya adalah 4, 5, 6, dan 0, yaitu 4 angka.",
        },
      ],
      video: "pengukuran jangka sorong angka penting OSN SMP",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
    {
      slug: "gerak-dan-gaya",
      judul: "Gerak dan Gaya",
      ringkas:
        "Gerak dan gaya menjelaskan perubahan posisi benda serta penyebabnya. Kinematika mendeskripsikan gerak melalui besaran, sedangkan dinamika menghubungkannya dengan gaya. Soal OSN sering meminta analisis grafik, arah gaya, dan kekekalan energi.",
      poin: [
        {
          istilah: "Besaran gerak",
          isi: "Jarak adalah panjang lintasan, sedangkan perpindahan adalah perubahan posisi beserta arahnya. Kelajuan dan kecepatan dibedakan oleh ada tidaknya arah.",
        },
        {
          istilah: "GLB dan GLBB",
          isi: "Pada GLB kecepatan tetap sehingga grafik v-t mendatar. Pada GLBB percepatan tetap, sehingga grafik v-t miring dan jarak tempuh sama dengan luas di bawah grafik.",
        },
        {
          istilah: "Hukum Newton",
          isi: "Hukum I menyatakan benda mempertahankan keadaan geraknya jika resultan gaya nol. Hukum II menghubungkan resultan gaya dengan massa dan percepatan, sedangkan hukum III menyatakan aksi-reaksi sama besar dan berlawanan arah pada benda berbeda.",
        },
        {
          istilah: "Gaya gesek dan berat",
          isi: "Berat adalah gaya gravitasi w = mg, sedangkan massa tetap. Gaya gesek melawan kecenderungan gerak dan bergantung pada kekasaran permukaan serta gaya normal.",
        },
        {
          istilah: "Usaha dan energi",
          isi: "Usaha terjadi jika gaya menyebabkan perpindahan searah gaya. Energi kinetik bergantung pada massa dan kuadrat kecepatan, sedangkan energi potensial bergantung pada ketinggian.",
        },
      ],
      rumus: [
        {
          nama: "Kelajuan rata-rata",
          rumus: "v = s / t",
          ket: "s adalah jarak tempuh dan t adalah selang waktu.",
        },
        {
          nama: "Percepatan",
          rumus: "a = (v − v₀) / t",
          ket: "v₀ adalah kecepatan awal dan v kecepatan akhir.",
        },
        {
          nama: "Jarak pada GLBB",
          rumus: "s = v₀t + ½at²",
          ket: "Berlaku untuk percepatan tetap; jarak juga dapat dicari dari luas grafik v-t.",
        },
        {
          nama: "Hukum II Newton",
          rumus: "ΣF = m × a",
          ket: "Resultan gaya sebanding dengan massa dan percepatan benda.",
        },
        {
          nama: "Energi kinetik dan potensial",
          rumus: "Ek = ½mv² dan Ep = mgh",
          ket: "g adalah percepatan gravitasi dan h adalah ketinggian terhadap acuan.",
        },
      ],
      tryout: [
        {
          tanya:
            "Sebuah benda dijatuhkan dari keadaan diam pada ketinggian 20 m. Jika g = 10 m/s², waktu yang diperlukan untuk mencapai tanah adalah ...",
          pilihan: ["1 s", "2 s", "3 s", "4 s"],
          jawaban: 1,
          bahas:
            "Gunakan s = ½gt², sehingga 20 = 5t² dan t² = 4. Waktu tempuhnya 2 s.",
        },
        {
          tanya:
            "Sebuah balok bermassa 6 kg ditarik ke kanan dengan gaya 30 N dan ditarik ke kiri dengan gaya 12 N. Percepatan balok adalah ...",
          pilihan: ["2 m/s²", "3 m/s²", "4 m/s²", "5 m/s²"],
          jawaban: 1,
          bahas:
            "Resultan gaya 30 − 12 = 18 N ke kanan, sehingga a = F/m = 18/6 = 3 m/s².",
        },
        {
          tanya:
            "Sebuah mobil dipercepat dari 10 m/s menjadi 30 m/s dalam waktu 5 s. Jarak yang ditempuh mobil selama percepatan tersebut adalah ...",
          pilihan: ["50 m", "75 m", "100 m", "125 m"],
          jawaban: 2,
          bahas:
            "Kecepatan rata-rata = (10 + 30)/2 = 20 m/s, sehingga jarak = 20 × 5 = 100 m.",
        },
      ],
      video: "gerak dan gaya OSN SMP hukum Newton",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
    {
      slug: "zat-dan-perubahannya",
      judul: "Zat dan Perubahannya",
      ringkas:
        "Zat tersusun dari partikel yang senantiasa bergerak dan saling tarik-menarik. Sifat partikel menjelaskan wujud, perubahan, dan pemisahan campuran. Dalam OSN, konsep ini sering dipadukan dengan reaksi kimia sederhana dan perhitungan konsentrasi.",
      poin: [
        {
          istilah: "Wujud dan partikel",
          isi: "Zat padat memiliki partikel rapat dengan getaran terbatas, zat cair partikelnya lebih renggang dan mudah bergeser, sedangkan gas partikelnya sangat renggang. Perubahan wujud tidak mengubah jenis zat.",
        },
        {
          istilah: "Perubahan fisika dan kimia",
          isi: "Perubahan fisika tidak menghasilkan zat baru, misalnya es mencair atau garam larut. Perubahan kimia menghasilkan zat baru dengan sifat berbeda, seperti pembakaran dan perkaratan.",
        },
        {
          istilah: "Unsur, senyawa, dan campuran",
          isi: "Unsur terdiri atas satu jenis atom, senyawa terbentuk dari unsur-unsur yang berikatan dengan perbandingan tetap, dan campuran dapat dipisahkan secara fisika.",
        },
        {
          istilah: "Pemisahan campuran",
          isi: "Filtrasi memisahkan padatan dari cairan, distilasi memanfaatkan perbedaan titik didih, sublimasi memanfaatkan zat yang menyublim, dan kromatografi memisahkan berdasarkan perbedaan kecepatan merambat.",
        },
        {
          istilah: "Asam, basa, dan pH",
          isi: "Asam menghasilkan ion H⁺ dalam air dan memiliki pH kurang dari 7, sedangkan basa menghasilkan ion OH⁻ dan pH lebih dari 7. Indikator alami seperti ekstrak kunyit atau kulit manggis dapat menunjukkan sifat larutan.",
        },
      ],
      rumus: [
        {
          nama: "Massa jenis",
          rumus: "ρ = m / V",
          ket: "Massa jenis membantu membedakan zat dan menentukan apakah benda tenggelam atau terapung.",
        },
        {
          nama: "Konsentrasi persen massa",
          rumus: "% = (massa zat terlarut / massa larutan) × 100%",
          ket: "Massa larutan adalah massa zat terlarut ditambah massa pelarut.",
        },
        {
          nama: "Derajat keasaman",
          rumus: "pH = −log[H⁺]",
          ket: "Semakin besar konsentrasi H⁺, semakin kecil pH dan semakin asam larutan.",
        },
        {
          nama: "Hukum kekekalan massa",
          rumus: "massa reaktan = massa produk",
          ket: "Berlaku pada reaksi kimia dalam sistem tertutup.",
        },
      ],
      tryout: [
        {
          tanya:
            "Campuran air dan alkohol dapat dipisahkan berdasarkan perbedaan titik didihnya melalui ...",
          pilihan: ["Filtrasi", "Sublimasi", "Distilasi", "Kromatografi"],
          jawaban: 2,
          bahas:
            "Distilasi memanfaatkan perbedaan titik didih. Alkohol menguap lebih dahulu, lalu uapnya dikondensasikan kembali menjadi cairan.",
        },
        {
          tanya:
            "Suatu larutan memiliki konsentrasi ion H⁺ sebesar 1 × 10⁻⁴ M. pH larutan tersebut adalah ...",
          pilihan: ["2", "4", "10", "14"],
          jawaban: 1,
          bahas:
            "pH = −log(1 × 10⁻⁴) = 4. Karena pH kurang dari 7, larutan bersifat asam.",
        },
        {
          tanya:
            "Pada reaksi pembakaran sempurna karbon, 12 g karbon bereaksi dengan 32 g oksigen menghasilkan 44 g karbon dioksida. Jika 6 g karbon dibakar sempurna, massa karbon dioksida yang terbentuk adalah ...",
          pilihan: ["11 g", "16 g", "22 g", "44 g"],
          jawaban: 2,
          bahas:
            "Perbandingan massa C : O₂ : CO₂ = 12 : 32 : 44 = 3 : 8 : 11. Untuk 6 g karbon, massa CO₂ yang terbentuk adalah 22 g.",
        },
      ],
      video: "zat dan perubahannya OSN SMP asam basa pemisahan campuran",
      ar: "atom",
    },
    {
      slug: "makhluk-hidup",
      judul: "Makhluk Hidup",
      ringkas:
        "Makhluk hidup menunjukkan ciri kehidupan yang dapat diamati, dari respirasi hingga reproduksi. Kehidupan tersusun berjenjang dari sel, jaringan, organ, hingga sistem organ. Klasifikasi membantu ilmuwan mengenali hubungan kekerabatan dan menamai spesies secara universal.",
      poin: [
        {
          istilah: "Ciri makhluk hidup",
          isi: "Makhluk hidup bernapas, bergerak, tumbuh, berkembang biak, iritabel, dan mengeluarkan zat sisa. Ciri ini dimiliki bersama meskipun bentuk dan mekanismenya berbeda.",
        },
        {
          istilah: "Klasifikasi dan tata nama",
          isi: "Klasifikasi mengelompokkan makhluk hidup berdasarkan kesamaan ciri. Tata nama binomial terdiri atas genus dan spesies, ditulis miring dengan huruf awal genus kapital.",
        },
        {
          istilah: "Sel dan organel",
          isi: "Sel adalah unit struktural dan fungsional kehidupan. Nukleus mengendalikan aktivitas sel, mitokondria menghasilkan energi, ribosom menyusun protein, dan kloroplas menjadi tempat fotosintesis.",
        },
        {
          istilah: "Organisasi kehidupan",
          isi: "Sel-sel sejenis membentuk jaringan, jaringan membentuk organ, dan organ bekerja sama dalam sistem organ. Contohnya jantung tersusun dari jaringan otot, saraf, dan ikat.",
        },
        {
          istilah: "Fotosintesis dan respirasi",
          isi: "Fotosintesis menangkap energi cahaya untuk menyusun glukosa dari CO₂ dan H₂O serta melepaskan O₂. Respirasi sebaliknya memecah glukosa untuk menghasilkan energi yang dapat digunakan sel.",
        },
      ],
      rumus: [
        {
          nama: "Pembesaran total mikroskop",
          rumus: "M = M_okuler × M_objektif",
          ket: "Contoh: lensa okuler 10× dan objektif 40× memberi pembesaran 400×.",
        },
        {
          nama: "Laju pertumbuhan",
          rumus: "v = (h_akhir − h_awal) / t",
          ket: "h adalah tinggi atau panjang tubuh dan t adalah selang waktu pengamatan.",
        },
        {
          nama: "Reaksi fotosintesis",
          rumus: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          ket: "Berlangsung dengan bantuan cahaya dan klorofil pada kloroplas.",
        },
        {
          nama: "Frekuensi denyut jantung",
          rumus: "f = jumlah denyut / waktu",
          ket: "Satuan yang umum adalah denyut per menit.",
        },
      ],
      tryout: [
        {
          tanya:
            "Dalam nama ilmiah Oryza sativa, kata Oryza menunjukkan tingkat takson ...",
          pilihan: ["spesies", "genus", "famili", "ordo"],
          jawaban: 1,
          bahas:
            "Tata nama binomial menempatkan genus di depan dan spesies di belakang. Oryza adalah genus, sedangkan sativa adalah spesies.",
        },
        {
          tanya: "Organel sel yang berperan menyusun protein adalah ...",
          pilihan: ["Mitokondria", "Ribosom", "Lisosom", "Badan Golgi"],
          jawaban: 1,
          bahas:
            "Ribosom adalah tempat sintesis protein, baik yang bebas di sitoplasma maupun yang menempel pada retikulum endoplasma.",
        },
        {
          tanya:
            "Sebuah objek diamati dengan mikroskop berlensa okuler 10× dan objektif 40×. Jika panjang objek pada bayangan 2 mm, panjang objek sebenarnya adalah ...",
          pilihan: ["0,5 µm", "5 µm", "50 µm", "500 µm"],
          jawaban: 1,
          bahas:
            "Pembesaran total 10 × 40 = 400 kali, sehingga panjang sebenarnya 2 mm : 400 = 0,005 mm = 5 µm.",
        },
      ],
      video: "makhluk hidup sel jaringan organ OSN SMP",
      ar: "sel",
      model3d: "/models/heart.glb",
    },
    {
      slug: "ekosistem",
      judul: "Ekosistem",
      ringkas:
        "Ekosistem adalah kesatuan komponen biotik dan abiotik yang saling berinteraksi. Energi mengalir melalui rantai makanan, sedangkan materi berputar melalui siklus biogeokimia. Keseimbangan ekosistem bergantung pada keanekaragaman dan daya dukung lingkungan.",
      poin: [
        {
          istilah: "Komponen ekosistem",
          isi: "Komponen biotik mencakup produsen, konsumen, dan pengurai, sedangkan komponen abiotik meliputi cahaya, air, tanah, dan suhu. Keduanya saling memengaruhi dan tidak dapat dipisahkan.",
        },
        {
          istilah: "Rantai dan jaring makanan",
          isi: "Rantai makanan menunjukkan aliran energi dari produsen ke konsumen. Jaring-jaring makanan menggabungkan beberapa rantai sehingga menggambarkan hubungan yang lebih realistis.",
        },
        {
          istilah: "Aliran energi",
          isi: "Hanya sekitar 10% energi berpindah ke tingkat trofik berikutnya; sisanya hilang sebagai panas dan digunakan untuk aktivitas. Karena itu piramida energi selalu mengecil ke atas.",
        },
        {
          istilah: "Siklus biogeokimia",
          isi: "Karbon berpindah melalui fotosintesis, respirasi, dan pembusukan, sedangkan nitrogen difiksasi bakteri sebelum dapat digunakan tumbuhan. Air bersirkulasi melalui penguapan, kondensasi, dan presipitasi.",
        },
        {
          istilah: "Interaksi dan suksesi",
          isi: "Simbiosis mutualisme menguntungkan kedua pihak, parasitisme merugikan satu pihak, dan komensalisme menguntungkan satu pihak tanpa merugikan yang lain. Suksesi mengubah komunitas secara bertahap menuju klimaks.",
        },
      ],
      rumus: [
        {
          nama: "Efisiensi ekologis",
          rumus: "Efisiensi = (energi tingkat n+1 / energi tingkat n) × 100%",
          ket: "Umumnya hanya sekitar 10% energi yang diteruskan ke tingkat trofik berikutnya.",
        },
        {
          nama: "Kepadatan populasi",
          rumus: "K = jumlah individu / luas wilayah",
          ket: "Satuan yang umum digunakan adalah individu per meter persegi atau per hektare.",
        },
        {
          nama: "Energi pada tingkat trofik",
          rumus: "Eₙ ≈ E_produsen × (0,1)ⁿ",
          ket: "n adalah jumlah perpindahan tingkat trofik dari produsen.",
        },
      ],
      tryout: [
        {
          tanya:
            "Produsen pada suatu ekosistem menyimpan energi 10.000 kJ. Jika efisiensi aliran energi 10%, energi yang sampai ke konsumen tersier adalah ...",
          pilihan: ["1 kJ", "10 kJ", "100 kJ", "1.000 kJ"],
          jawaban: 1,
          bahas:
            "Dari produsen ke konsumen tersier terjadi tiga perpindahan, sehingga energinya 10.000 × (0,1)³ = 10 kJ.",
        },
        {
          tanya:
            "Lumut kerak (lichen) merupakan simbiosis antara alga dan jamur. Alga menyediakan makanan melalui fotosintesis, sedangkan jamur menyediakan tempat hidup dan menyerap air. Hubungan ini termasuk ...",
          pilihan: ["Parasitisme", "Komensalisme", "Mutualisme", "Amensalisme"],
          jawaban: 2,
          bahas:
            "Kedua pihak memperoleh keuntungan, sehingga hubungan alga dan jamur pada lichen termasuk mutualisme.",
        },
        {
          tanya:
            "Bakteri yang bersimbiosis dengan akar tanaman polong-polongan dan mampu mengikat nitrogen bebas adalah ...",
          pilihan: ["Nitrosomonas", "Rhizobium", "Nitrobacter", "Azotobacter"],
          jawaban: 1,
          bahas:
            "Rhizobium membentuk bintil akar pada tanaman polong-polongan dan memfiksasi nitrogen menjadi senyawa yang dapat digunakan tumbuhan.",
        },
      ],
      video: "ekosistem OSN SMP rantai makanan aliran energi",
      ar: "bumi",
      asset3d: "/models/barramundi-fish.glb",
      assetLabel: "Ikan Barramundi",
    },
    {
      slug: "listrik-dan-magnet",
      judul: "Listrik dan Magnet",
      ringkas:
        "Listrik dan magnet membahas muatan, arus, tegangan, hambatan, serta medan magnet. Rangkaian listrik dapat dianalisis dengan hukum Ohm dan aturan seri-paralel. OSN sering menggabungkan perhitungan energi listrik dengan gejala kemagnetan.",
      poin: [
        {
          istilah: "Muatan dan hukum Coulomb",
          isi: "Muatan sejenis tolak-menolak dan muatan berbeda tarik-menarik. Gaya Coulomb sebanding dengan hasil kali muatan dan berbanding terbalik dengan kuadrat jaraknya.",
        },
        {
          istilah: "Arus dan hukum Ohm",
          isi: "Arus listrik adalah laju aliran muatan dan diukur dalam ampere. Hukum Ohm menyatakan tegangan sebanding dengan kuat arus jika hambatan tetap.",
        },
        {
          istilah: "Rangkaian seri dan paralel",
          isi: "Pada rangkaian seri arus sama di setiap komponen dan hambatan total dijumlahkan. Pada rangkaian paralel tegangan sama, sedangkan kebalikan hambatan total adalah jumlah kebalikan masing-masing hambatan.",
        },
        {
          istilah: "Energi dan daya listrik",
          isi: "Daya listrik adalah laju penggunaan energi, P = VI. Energi yang digunakan dihitung dari daya dikali waktu dan biasanya dinyatakan dalam kWh.",
        },
        {
          istilah: "Kemagnetan",
          isi: "Magnet memiliki kutub utara dan selatan yang tidak dapat dipisahkan. Arus listrik menghasilkan medan magnet, dan perubahan medan magnet dapat menginduksi arus listrik.",
        },
      ],
      rumus: [
        {
          nama: "Hukum Ohm",
          rumus: "V = I × R",
          ket: "V adalah tegangan, I kuat arus, dan R hambatan.",
        },
        {
          nama: "Hambatan pengganti seri",
          rumus: "R_s = R₁ + R₂ + …",
          ket: "Arus yang mengalir sama besar pada setiap hambatan.",
        },
        {
          nama: "Hambatan pengganti paralel",
          rumus: "1/R_p = 1/R₁ + 1/R₂ + …",
          ket: "Tegangan pada setiap cabang paralel sama besar.",
        },
        {
          nama: "Daya dan energi listrik",
          rumus: "P = V × I dan W = P × t",
          ket: "Jika daya dalam watt dan waktu dalam jam, energi diperoleh dalam Wh.",
        },
        {
          nama: "Gaya Coulomb",
          rumus: "F = k × |q₁q₂| / r²",
          ket: "k ≈ 9 × 10⁹ N·m²/C² dan r adalah jarak antarmuatan.",
        },
      ],
      tryout: [
        {
          tanya:
            "Hambatan 6 Ω dan 3 Ω disusun paralel, lalu dihubungkan seri dengan hambatan 4 Ω. Jika rangkaian diberi tegangan 12 V, kuat arus totalnya adalah ...",
          pilihan: ["1 A", "2 A", "3 A", "4 A"],
          jawaban: 1,
          bahas:
            "Paralel 6 Ω dan 3 Ω menghasilkan 2 Ω. Hambatan total 2 + 4 = 6 Ω, sehingga I = V/R = 12/6 = 2 A.",
        },
        {
          tanya:
            "Lampu 100 W dinyalakan 5 jam setiap hari selama 30 hari. Jika tarif listrik Rp1.500 per kWh, biaya listrik lampu tersebut adalah ...",
          pilihan: ["Rp15.000", "Rp22.500", "Rp30.000", "Rp45.000"],
          jawaban: 1,
          bahas:
            "Energi = 100 W × 5 jam × 30 = 15.000 Wh = 15 kWh. Biayanya 15 × Rp1.500 = Rp22.500.",
        },
        {
          tanya:
            "Dua muatan 2 µC dan 3 µC terpisah sejauh 3 cm. Jika k = 9 × 10⁹ N·m²/C², gaya Coulomb antara keduanya adalah ...",
          pilihan: ["20 N", "40 N", "60 N", "90 N"],
          jawaban: 2,
          bahas:
            "F = 9 × 10⁹ × (2 × 10⁻⁶)(3 × 10⁻⁶) / (0,03)² = 54 × 10⁻³ / 9 × 10⁻⁴ = 60 N.",
        },
      ],
      video: "listrik dan magnet OSN SMP rangkaian hambatan",
      ar: "rangkaian",
    },
    {
      slug: "sistem-organ-manusia",
      judul: "Sistem Organ Manusia",
      ringkas:
        "Sistem organ manusia bekerja bersama untuk menjaga kondisi dalam tubuh tetap stabil. Setiap sistem memiliki struktur khusus yang mendukung fungsinya. Pendekatan OSN menuntut kemampuan menghubungkan struktur, fungsi, dan gangguan yang mungkin terjadi.",
      poin: [
        {
          istilah: "Organisasi dan homeostasis",
          isi: "Sel, jaringan, organ, dan sistem organ bekerja dalam mekanisme umpan balik untuk mempertahankan suhu, pH, gula darah, dan tekanan osmotik. Homeostasis adalah kestabilan lingkungan internal tubuh.",
        },
        {
          istilah: "Sistem pencernaan",
          isi: "Pencernaan mekanik terjadi di mulut dan lambung, sedangkan pencernaan kimia melibatkan enzim. Amilase memecah amilum, pepsin memecah protein di lambung, dan tripsin bekerja di usus halus.",
        },
        {
          istilah: "Sistem peredaran darah",
          isi: "Jantung memiliki empat ruang; bilik kiri memompa darah beroksigen ke seluruh tubuh melalui aorta. Vena membawa darah kembali ke jantung, sedangkan kapiler menjadi tempat pertukaran zat.",
        },
        {
          istilah: "Pernapasan dan ekskresi",
          isi: "Pertukaran gas terjadi di alveolus secara difusi. Ginjal menyaring darah di glomerulus, lalu mereabsorpsi zat berguna di tubulus dan mengeluarkan sisa sebagai urine.",
        },
        {
          istilah: "Saraf dan hormon",
          isi: "Neuron menghantarkan impuls listrik, sedangkan hormon bekerja lebih lambat melalui darah. Gerak refleks melewati sumsum tulang belakang tanpa melibatkan kesadaran otak terlebih dahulu.",
        },
      ],
      rumus: [
        {
          nama: "Indeks massa tubuh",
          rumus: "BMI = berat (kg) / tinggi (m)²",
          ket: "Digunakan sebagai indikator kasar status gizi, bukan diagnosis tunggal.",
        },
        {
          nama: "Frekuensi denyut jantung",
          rumus: "f = jumlah denyut / waktu",
          ket: "Dinyatakan dalam denyut per menit (bpm).",
        },
        {
          nama: "Kapasitas vital paru",
          rumus: "KV = V_tidal + V_cadangan inspirasi + V_cadangan ekspirasi",
          ket: "Kapasitas vital adalah volume udara maksimal yang dapat dihembuskan setelah inspirasi maksimal.",
        },
      ],
      tryout: [
        {
          tanya:
            "Enzim yang bekerja di lambung dan memecah protein menjadi pepton adalah ...",
          pilihan: ["Amilase", "Pepsin", "Tripsin", "Lipase"],
          jawaban: 1,
          bahas:
            "Pepsin diaktifkan oleh HCl di lambung dan memecah protein menjadi pepton. Amilase memecah amilum, sedangkan tripsin bekerja di usus halus.",
        },
        {
          tanya:
            "Darah yang kaya oksigen dari paru-paru masuk ke jantung melalui ...",
          pilihan: ["Serambi kanan", "Serambi kiri", "Bilik kanan", "Bilik kiri"],
          jawaban: 1,
          bahas:
            "Vena pulmonalis membawa darah beroksigen dari paru-paru ke serambi kiri. Darah tersebut kemudian dipompa bilik kiri ke seluruh tubuh.",
        },
        {
          tanya: "Urutan jalur impuls pada gerak refleks adalah ...",
          pilihan: [
            "reseptor → saraf sensorik → sumsum tulang belakang → saraf motorik → efektor",
            "reseptor → saraf motorik → otak → saraf sensorik → efektor",
            "efektor → saraf sensorik → sumsum tulang belakang → saraf motorik → reseptor",
            "reseptor → otak → sumsum tulang belakang → efektor → saraf motorik",
          ],
          jawaban: 0,
          bahas:
            "Impuls berjalan dari reseptor melalui saraf sensorik ke pusat refleks di sumsum tulang belakang, lalu diteruskan saraf motorik ke efektor.",
        },
      ],
      video: "sistem organ manusia OSN SMP pencernaan peredaran darah",
      ar: "otak",
      model3d: "/models/brain.glb",
    },
  ],
  ips: [
    {
      slug: "geografi",
      judul: "Geografi",
      ringkas:
        "Geografi mengkaji ruang, tempat, dan interaksi manusia dengan lingkungannya. Peta menjadi alat utama untuk menyajikan lokasi, jarak, dan pola keruangan. Soal OSN menuntut kemampuan membaca data spasial serta menghubungkan kondisi fisik dengan aktivitas penduduk.",
      poin: [
        {
          istilah: "Letak dan batas Indonesia",
          isi: "Secara astronomis Indonesia terletak antara 6°LU–11°LS dan 95°BT–141°BT. Letak ini memberi iklim tropis, sedangkan posisi di antara dua benua dan dua samudra menjadikannya jalur strategis.",
        },
        {
          istilah: "Kondisi fisik wilayah",
          isi: "Indonesia memiliki relief beragam dari pesisir hingga pegunungan, tanah vulkanik yang subur, dan perairan luas. Curah hujan tinggi serta dua musim dipengaruhi angin monsun.",
        },
        {
          istilah: "Peta dan skala",
          isi: "Peta menggambarkan permukaan bumi pada bidang datar dengan skala tertentu. Skala membandingkan jarak pada peta dengan jarak sebenarnya, sedangkan legenda dan orientasi membantu membaca informasi.",
        },
        {
          istilah: "Dinamika litosfer",
          isi: "Pergerakan lempeng menghasilkan gempa, gunung api, dan palung. Indonesia berada di pertemuan tiga lempeng utama sehingga rawan gempa dan letusan gunung api.",
        },
        {
          istilah: "Interaksi keruangan",
          isi: "Penduduk memanfaatkan lingkungan sesuai potensi wilayah, sehingga muncul pola permukiman, pertanian, dan perdagangan. Keterkaitan antarwilayah membentuk jaringan ekonomi dan mobilitas penduduk.",
        },
      ],
      rumus: [
        {
          nama: "Skala peta",
          rumus: "Skala = jarak pada peta / jarak sebenarnya",
          ket: "Jika skala 1 : 500.000, maka 1 cm pada peta mewakili 5 km pada kenyataan.",
        },
        {
          nama: "Kepadatan penduduk",
          rumus: "Kepadatan = jumlah penduduk / luas wilayah",
          ket: "Biasanya dinyatakan dalam jiwa per kilometer persegi.",
        },
        {
          nama: "Suhu udara menurut ketinggian",
          rumus: "T = 26,3°C − 0,6°C × (h / 100 m)",
          ket: "Setiap kenaikan 100 m, suhu rata-rata turun sekitar 0,6°C.",
        },
      ],
      tryout: [
        {
          tanya:
            "Pada peta berskala 1 : 500.000, jarak dua kota adalah 4 cm. Jarak sebenarnya kedua kota tersebut adalah ...",
          pilihan: ["10 km", "15 km", "20 km", "25 km"],
          jawaban: 2,
          bahas:
            "Jarak sebenarnya = 4 cm × 500.000 = 2.000.000 cm = 20 km.",
        },
        {
          tanya:
            "Letak astronomis Indonesia antara 6°LU–11°LS menyebabkan Indonesia ...",
          pilihan: [
            "beriklim subtropis",
            "beriklim tropis",
            "memiliki empat musim",
            "selalu bersalju",
          ],
          jawaban: 1,
          bahas:
            "Wilayah yang berada di sekitar ekuator antara 23,5°LU dan 23,5°LS beriklim tropis, dengan suhu rata-rata tinggi dan dua musim.",
        },
        {
          tanya:
            "Suhu rata-rata di permukaan laut 26,3°C. Jika suhu turun 0,6°C setiap kenaikan 100 m, suhu udara pada ketinggian 1.500 m adalah ...",
          pilihan: ["15,3°C", "17,3°C", "19,3°C", "20,3°C"],
          jawaban: 1,
          bahas:
            "Penurunan suhu = 0,6 × (1.500/100) = 9°C. Suhu pada ketinggian tersebut 26,3 − 9 = 17,3°C.",
        },
      ],
      video: "geografi OSN SMP letak Indonesia peta skala",
      ar: "peta",
    },
    {
      slug: "sejarah",
      judul: "Sejarah",
      ringkas:
        "Sejarah menelaah peristiwa masa lalu melalui sumber dan interpretasi. Kronologi dan periodisasi membantu menyusun peristiwa secara runtut. Dalam OSN, siswa dituntut menghubungkan sebab, proses, dan dampak peristiwa bagi kehidupan sekarang.",
      poin: [
        {
          istilah: "Sumber dan historiografi",
          isi: "Sumber primer berasal dari masa peristiwa, seperti prasasti dan dokumen asli, sedangkan sumber sekunder berupa tulisan atau kajian yang dibuat kemudian. Historiografi adalah proses menulis sejarah berdasarkan kritik sumber.",
        },
        {
          istilah: "Masa praaksara",
          isi: "Masa praaksara berakhir ketika manusia mengenal tulisan. Pembabakan berdasarkan alat menghasilkan Paleolitikum, Mesolitikum, Neolitikum, dan Megalitikum dengan ciri teknologi serta pola hidup berbeda.",
        },
        {
          istilah: "Hindu-Buddha dan Islam",
          isi: "Kerajaan Hindu-Buddha seperti Kutai, Sriwijaya, dan Majapahit meninggalkan prasasti, candi, serta sistem pemerintahan. Masuknya Islam melalui perdagangan membentuk kesultanan dengan akulturasi budaya.",
        },
        {
          istilah: "Kolonialisme dan pergerakan",
          isi: "VOC dan pemerintah kolonial menguasai perdagangan serta menerapkan tanam paksa. Pergerakan nasional tumbuh melalui organisasi modern, Sumpah Pemuda, dan kesadaran kebangsaan.",
        },
        {
          istilah: "Kemerdekaan dan reformasi",
          isi: "Proklamasi 17 Agustus 1945 membuka babak baru, diikuti perjuangan mempertahankan kemerdekaan. Perubahan pemerintahan dari Orde Lama, Orde Baru, hingga Reformasi mencerminkan dinamika politik dan sosial.",
        },
      ],
      rumus: [
        {
          nama: "Periodisasi",
          rumus: "Rentang = tahun akhir − tahun awal",
          ket: "Dipakai untuk menentukan lama suatu periode atau peristiwa sejarah.",
        },
        {
          nama: "Konversi satuan waktu sejarah",
          rumus: "1 abad = 100 tahun; 1 milenium = 1.000 tahun",
          ket: "Satu dasawarsa = 10 tahun dan satu windu = 8 tahun.",
        },
        {
          nama: "Konversi tahun Saka ke Masehi",
          rumus: "Tahun Masehi ≈ tahun Saka + 78",
          ket: "Selisih ini sering membantu menafsirkan angka tahun pada prasasti.",
        },
      ],
      tryout: [
        {
          tanya: "Candi Borobudur dibangun pada masa pemerintahan dinasti ...",
          pilihan: ["Sanjaya", "Syailendra", "Isyana", "Girindra"],
          jawaban: 1,
          bahas:
            "Borobudur merupakan candi Buddha yang dibangun oleh dinasti Syailendra pada abad ke-8 hingga ke-9 Masehi.",
        },
        {
          tanya: "Sumpah Pemuda yang menjadi tonggak persatuan bangsa diikrarkan pada tahun ...",
          pilihan: ["1908", "1928", "1945", "1966"],
          jawaban: 1,
          bahas:
            "Sumpah Pemuda diikrarkan pada 28 Oktober 1928 dalam Kongres Pemuda II di Jakarta.",
        },
        {
          tanya:
            "Contoh sumber primer untuk penelitian sejarah kerajaan Hindu-Buddha adalah ...",
          pilihan: ["Prasasti", "Buku teks sejarah", "Novel sejarah", "Film dokumenter"],
          jawaban: 0,
          bahas:
            "Prasasti dibuat pada masa peristiwa sehingga termasuk sumber primer. Buku, novel, dan film dokumenter umumnya merupakan sumber sekunder atau interpretasi kemudian.",
        },
      ],
      video: "sejarah OSN SMP kerajaan Hindu Buddha pergerakan nasional",
      ar: "peta",
    },
    {
      slug: "ekonomi",
      judul: "Ekonomi",
      ringkas:
        "Ekonomi mempelajari bagaimana masyarakat memenuhi kebutuhan dengan sumber daya terbatas. Permintaan, penawaran, dan harga menjadi inti analisis pasar. OSN menguji kemampuan menghitung indikator serta menafsirkan kebijakan ekonomi secara kritis.",
      poin: [
        {
          istilah: "Kelangkaan dan biaya peluang",
          isi: "Kelangkaan muncul karena kebutuhan manusia tidak terbatas sedangkan sumber daya terbatas. Setiap pilihan memiliki biaya peluang, yaitu nilai alternatif terbaik yang dikorbankan.",
        },
        {
          istilah: "Permintaan dan penawaran",
          isi: "Hukum permintaan menyatakan kenaikan harga cenderung menurunkan jumlah yang diminta, sedangkan hukum penawaran sebaliknya. Keseimbangan pasar terjadi saat jumlah diminta sama dengan jumlah ditawarkan.",
        },
        {
          istilah: "Inflasi dan indeks harga",
          isi: "Inflasi adalah kenaikan harga barang dan jasa secara umum dalam periode tertentu. Inflasi dihitung dari perubahan indeks harga konsumen dan memengaruhi daya beli masyarakat.",
        },
        {
          istilah: "Pendapatan nasional",
          isi: "PDB mengukur nilai barang dan jasa akhir yang dihasilkan suatu negara dalam satu tahun. Pertumbuhan ekonomi dan pendapatan per kapita menunjukkan perubahan kesejahteraan secara agregat.",
        },
        {
          istilah: "Uang, bank, dan kebijakan",
          isi: "Uang berfungsi sebagai alat tukar, satuan nilai, dan penyimpan nilai. Bank mengumpulkan dana masyarakat dan menyalurkan kredit, sedangkan pemerintah menggunakan pajak dan subsidi untuk mengarahkan ekonomi.",
        },
      ],
      rumus: [
        {
          nama: "Keseimbangan pasar",
          rumus: "Qd = Qs",
          ket: "Harga keseimbangan diperoleh saat jumlah yang diminta sama dengan jumlah yang ditawarkan.",
        },
        {
          nama: "Laju inflasi",
          rumus: "Inflasi = (IHK_t − IHK_t−1) / IHK_t−1 × 100%",
          ket: "IHK adalah indeks harga konsumen pada periode tertentu.",
        },
        {
          nama: "Pendapatan per kapita",
          rumus: "PDB per kapita = PDB / jumlah penduduk",
          ket: "Menunjukkan nilai output rata-rata per orang, bukan distribusi pendapatan.",
        },
        {
          nama: "Pertumbuhan ekonomi",
          rumus: "g = (PDB_t − PDB_t−1) / PDB_t−1 × 100%",
          ket: "Diukur dari perubahan PDB riil antarperiode.",
        },
      ],
      tryout: [
        {
          tanya:
            "Pada suatu pasar, Qd = 100 − 2P dan Qs = 40 + 4P. Harga keseimbangan pasar adalah ...",
          pilihan: ["Rp8", "Rp10", "Rp12", "Rp15"],
          jawaban: 1,
          bahas:
            "Keseimbangan terjadi saat Qd = Qs: 100 − 2P = 40 + 4P, sehingga 60 = 6P dan P = 10.",
        },
        {
          tanya:
            "Indeks Harga Konsumen naik dari 120 menjadi 126. Laju inflasi pada periode tersebut adalah ...",
          pilihan: ["4%", "5%", "6%", "10%"],
          jawaban: 1,
          bahas:
            "Inflasi = (126 − 120)/120 × 100% = 6/120 × 100% = 5%.",
        },
        {
          tanya:
            "PDB suatu negara Rp9.000 triliun dan jumlah penduduknya 300 juta jiwa. Pendapatan per kapita negara tersebut adalah ...",
          pilihan: ["Rp3 juta", "Rp30 juta", "Rp300 juta", "Rp3 miliar"],
          jawaban: 1,
          bahas:
            "Pendapatan per kapita = Rp9.000 triliun / 300 juta = Rp30 juta per jiwa.",
        },
      ],
      video: "ekonomi OSN SMP permintaan penawaran inflasi",
      ar: "ekonomi",
    },
    {
      slug: "sosiologi",
      judul: "Sosiologi",
      ringkas:
        "Sosiologi mempelajari masyarakat, interaksi sosial, dan perubahan yang menyertainya. Nilai, norma, serta proses sosialisasi membentuk perilaku individu dalam kelompok. Soal OSN menuntut kemampuan mengaitkan konsep dengan contoh kehidupan sehari-hari.",
      poin: [
        {
          istilah: "Interaksi sosial",
          isi: "Interaksi sosial memerlukan kontak sosial dan komunikasi. Bentuk asosiatif seperti kerja sama dan akomodasi menyatukan masyarakat, sedangkan bentuk disosiatif seperti kompetisi dan konflik memecah belah.",
        },
        {
          istilah: "Nilai dan norma",
          isi: "Nilai adalah pedoman tentang baik-buruk, sedangkan norma adalah aturan berperilaku dengan sanksi tertentu. Norma hukum memiliki sanksi paling tegas karena ditegakkan negara.",
        },
        {
          istilah: "Sosialisasi",
          isi: "Sosialisasi adalah proses belajar nilai dan peran agar individu dapat berfungsi dalam masyarakat. Sosialisasi primer berlangsung di keluarga, sedangkan sosialisasi sekunder terjadi di sekolah dan lingkungan pergaulan.",
        },
        {
          istilah: "Kelompok dan stratifikasi",
          isi: "Kelompok sosial terbentuk karena kesamaan kepentingan atau identitas. Stratifikasi membagi masyarakat secara hierarkis berdasarkan kekayaan, kekuasaan, atau prestise.",
        },
        {
          istilah: "Mobilitas dan perubahan sosial",
          isi: "Mobilitas sosial adalah perpindahan status individu atau kelompok, baik vertikal maupun horizontal. Perubahan sosial dapat berlangsung lambat atau cepat dan dipengaruhi teknologi, konflik, serta kontak budaya.",
        },
        {
          istilah: "Lembaga sosial dan kontrol sosial",
          isi: "Lembaga sosial seperti keluarga, pendidikan, agama, ekonomi, dan politik menjalankan fungsi sosialisasi, pengendalian, dan pemenuhan kebutuhan masyarakat. Kontrol sosial dapat bersifat preventif maupun represif untuk menjaga keteraturan.",
        },
      ],
      rumus: [
        {
          nama: "Tingkat partisipasi angkatan kerja",
          rumus: "TPAK = (angkatan kerja / penduduk usia kerja) × 100%",
          ket: "Menunjukkan proporsi penduduk usia kerja yang aktif secara ekonomi.",
        },
        {
          nama: "Rasio jenis kelamin",
          rumus: "RJK = (jumlah laki-laki / jumlah perempuan) × 100",
          ket: "Nilai di atas 100 berarti jumlah laki-laki lebih banyak daripada perempuan.",
        },
        {
          nama: "Tingkat pengangguran terbuka",
          rumus: "TPT = (jumlah penganggur / angkatan kerja) × 100%",
          ket: "Mengukur proporsi angkatan kerja yang tidak bekerja dan sedang mencari pekerjaan.",
        },
        {
          nama: "Tingkat kemiskinan",
          rumus: "Tingkat kemiskinan = (jumlah penduduk miskin / total penduduk) × 100%",
          ket: "Dipakai untuk membaca ketimpangan sosial dan keberhasilan program kesejahteraan.",
        },
      ],
      tryout: [
        {
          tanya: "Contoh interaksi sosial yang bersifat disosiatif adalah ...",
          pilihan: ["Kerja sama", "Akomodasi", "Asimilasi", "Kompetisi"],
          jawaban: 3,
          bahas:
            "Kompetisi termasuk bentuk disosiatif karena pihak-pihak yang bersaing berusaha mencapai tujuan masing-masing, meskipun tidak selalu berujung konflik terbuka.",
        },
        {
          tanya:
            "Pak Rudi yang semula seorang guru diangkat menjadi kepala sekolah. Perpindahan status tersebut termasuk ...",
          pilihan: [
            "Mobilitas horizontal",
            "Mobilitas vertikal naik",
            "Mobilitas vertikal turun",
            "Mobilitas antargenerasi",
          ],
          jawaban: 1,
          bahas:
            "Kepala sekolah memiliki kedudukan lebih tinggi daripada guru, sehingga perpindahannya termasuk mobilitas vertikal naik.",
        },
        {
          tanya: "Norma yang memiliki sanksi paling tegas karena ditegakkan oleh negara adalah ...",
          pilihan: ["Cara (folkways)", "Kebiasaan (mores)", "Hukum", "Adat"],
          jawaban: 2,
          bahas:
            "Pelanggaran norma hukum dapat dikenai sanksi pidana atau denda oleh negara, sehingga sanksinya paling tegas dibandingkan norma sosial lainnya.",
        },
      ],
      video: "sosiologi OSN SMP interaksi sosial mobilitas",
      ar: "grafik", // diambil alih oleh preset per-bab bila ada
    },
    {
      slug: "interaksi-manusia-dan-lingkungan",
      judul: "Interaksi Manusia dan Lingkungan",
      ringkas:
        "Manusia bergantung pada lingkungan sekaligus mengubahnya melalui aktivitas ekonomi dan permukiman. Hubungan ini dapat bersifat adaptif atau merusak tergantung cara pemanfaatan. OSN menuntut analisis dampak, mitigasi, dan pembangunan berkelanjutan.",
      poin: [
        {
          istilah: "Pandangan hubungan manusia-lingkungan",
          isi: "Determinisme lingkungan menekankan pengaruh alam terhadap manusia, sedangkan posibilisme menekankan kemampuan manusia beradaptasi dan memilih. Kenyataannya keduanya saling memengaruhi.",
        },
        {
          istilah: "Sumber daya alam",
          isi: "Sumber daya dapat diperbarui seperti hutan dan air, atau tidak diperbarui seperti minyak dan mineral. Eksploitasi yang melebihi daya dukung menimbulkan kelangkaan dan kerusakan.",
        },
        {
          istilah: "Pencemaran lingkungan",
          isi: "Pencemaran air, udara, dan tanah terjadi ketika zat atau energi masuk lingkungan melebihi kemampuan asimilasinya. Dampaknya meliputi gangguan kesehatan, kerusakan ekosistem, dan penurunan produktivitas.",
        },
        {
          istilah: "Pembangunan berkelanjutan",
          isi: "Pembangunan berkelanjutan memenuhi kebutuhan sekarang tanpa mengurangi kemampuan generasi mendatang. Prinsipnya mencakup efisiensi sumber daya, keadilan sosial, dan perlindungan lingkungan.",
        },
        {
          istilah: "Mitigasi dan adaptasi bencana",
          isi: "Mitigasi mengurangi risiko sebelum bencana, misalnya penanaman mangrove dan pembuatan jalur evakuasi. Adaptasi menyesuaikan kehidupan dengan kondisi baru, misalnya mengubah pola tanam di daerah rawan kekeringan.",
        },
        {
          istilah: "Ketahanan pangan, air, dan energi",
          isi: "Ketahanan pangan dan air bergantung pada produktivitas lahan, ketersediaan sumber daya, serta distribusi. Perubahan iklim dan alih fungsi lahan menekan ketahanan tersebut sehingga diperlukan diversifikasi, konservasi, dan pengelolaan berkelanjutan.",
        },
      ],
      rumus: [
        {
          nama: "Daya dukung lingkungan",
          rumus: "Daya dukung = luas lahan produktif / kebutuhan lahan per kapita",
          ket: "Hasilnya menunjukkan perkiraan jumlah penduduk yang dapat didukung secara berkelanjutan.",
        },
        {
          nama: "Estimasi emisi",
          rumus: "Emisi = faktor emisi × jumlah aktivitas",
          ket: "Contoh: faktor emisi bahan bakar dikalikan volume bahan bakar yang digunakan.",
        },
        {
          nama: "Kebutuhan air domestik",
          rumus: "Kebutuhan air = jumlah penduduk × konsumsi air per kapita",
          ket: "Dipakai memperkirakan kebutuhan penyediaan air bersih suatu wilayah per hari atau per tahun.",
        },
        {
          nama: "Laju alih fungsi lahan",
          rumus: "Laju = (luas awal - luas akhir) / periode",
          ket: "Contoh: penurunan luas hutan per tahun akibat pembukaan lahan atau permukiman.",
        },
      ],
      tryout: [
        {
          tanya: "Prinsip utama pembangunan berkelanjutan adalah ...",
          pilihan: [
            "memenuhi kebutuhan sekarang tanpa mengorbankan kemampuan generasi mendatang",
            "memaksimalkan eksploitasi sumber daya untuk pertumbuhan cepat",
            "menghentikan seluruh aktivitas industri",
            "memindahkan seluruh permukiman ke luar pulau",
          ],
          jawaban: 0,
          bahas:
            "Pembangunan berkelanjutan menyeimbangkan kebutuhan ekonomi, keadilan sosial, dan kelestarian lingkungan agar generasi mendatang tetap dapat memenuhi kebutuhannya.",
        },
        {
          tanya: "Contoh tindakan mitigasi bencana adalah ...",
          pilihan: [
            "mengubah pola tanam saat kekeringan",
            "membangun tanggul dan menanam mangrove",
            "migrasi ke daerah lain setelah banjir",
            "menambah konsumsi air tanah",
          ],
          jawaban: 1,
          bahas:
            "Mitigasi dilakukan sebelum bencana untuk mengurangi risiko. Tanggul dan mangrove mengurangi dampak banjir serta abrasi, sedangkan perubahan pola tanam dan migrasi lebih bersifat adaptasi.",
        },
        {
          tanya:
            "Sebuah desa memiliki 600 hektare lahan produktif. Jika kebutuhan lahan minimal 0,5 hektare per orang, daya dukung lingkungan desa tersebut adalah ...",
          pilihan: ["600 jiwa", "1.200 jiwa", "1.800 jiwa", "2.400 jiwa"],
          jawaban: 1,
          bahas:
            "Daya dukung = 600 ha / 0,5 ha per jiwa = 1.200 jiwa.",
        },
      ],
      video: "interaksi manusia dan lingkungan OSN SMP pembangunan berkelanjutan",
      ar: "bumi",
    },
  ],
};
