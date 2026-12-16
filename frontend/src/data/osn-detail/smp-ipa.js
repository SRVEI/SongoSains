// Penjelasan konsep inti dan contoh soal OSN SMP bidang IPA.
// Setiap entri memakai istilah yang sama persis dengan silabusSmp.ipa.
export const detailSmpIpa = {
  pengukuran: {
    "Besaran pokok dan turunan": {
      detail:
        "Besaran adalah segala sesuatu yang dapat diukur dan dinyatakan dengan angka serta satuan. Besaran pokok adalah besaran yang satuannya ditetapkan lebih dahulu dan tidak diturunkan dari besaran lain: panjang (meter), massa (kilogram), waktu (sekon), suhu (kelvin), kuat arus (ampere), intensitas cahaya (kandela), dan jumlah zat (mol). Besaran turunan terbentuk dari kombinasi besaran pokok, misalnya kecepatan (m/s), gaya (kg·m/s²), tekanan (kg·m⁻¹·s⁻²), dan energi (kg·m²/s²).\n\nDimensi menunjukkan susunan besaran pokok penyusun suatu besaran, ditulis dengan kurung siku seperti [M][L]²[T]⁻² untuk energi. Dua besaran yang dijumlahkan harus memiliki dimensi sama, sedangkan hasil perkalian dimensinya juga dikalikan. Kesalahan umum adalah menyamakan massa dengan berat, menulis satuan turunan tanpa memeriksa dimensi, atau menganggap pascal sebagai besaran pokok. Pada soal, uraikan satuan menjadi besaran pokok untuk memeriksa kebenaran rumus atau mengenali besaran yang ditanyakan.",
      contohSoal: {
        soal:
          "Tekanan didefinisikan sebagai gaya per satuan luas. Tentukan satuan SI dan dimensi tekanan, lalu jelaskan mengapa tekanan termasuk besaran turunan.",
        jawaban:
          "Satuan N/m² atau kg·m⁻¹·s⁻²; dimensi [M][L]⁻¹[T]⁻²; tekanan turunan karena dibentuk dari massa, panjang, dan waktu.",
        pembahasan:
          "Gaya = massa × percepatan = kg·m/s², lalu dibagi luas m² sehingga diperoleh kg/(m·s²) = kg·m⁻¹·s⁻². Satuan ini tersusun dari tiga besaran pokok, jadi tekanan adalah besaran turunan. Jebakan umum adalah menyebut pascal sebagai besaran pokok atau lupa membagi dengan luas saat menurunkan satuan.",
      },
    },
    "Alat ukur dan ketelitian": {
      detail:
        "Alat ukur dipilih berdasarkan besaran yang diukur dan ketelitian yang dibutuhkan. Panjang diukur dengan penggaris (skala terkecil 1 mm), jangka sorong (0,1 mm atau 0,05 mm), atau mikrometer sekrup (0,01 mm). Massa diukur dengan neraca, bukan berat, karena berat adalah gaya dan satuannya newton. Volume zat cair diukur dengan gelas ukur atau pipet volume, sedangkan suhu dengan termometer dan kuat arus dengan amperemeter yang dipasang seri.\n\nCara membaca alat berskala nonius: hasil = skala utama + (skala nonius yang berimpit × ketelitian). Ketelitian jangka sorong 0,1 mm berarti tiap satu skala nonius bernilai 0,1 mm; pada mikrometer sekrup, skala putar dibagi 50 bagian sehingga satu bagian bernilai 0,01 mm. Kesalahan umum adalah menjumlahkan skala nonius dalam satuan milimeter pada mikrometer, membaca skala utama sebelum garis nol nonius, atau memakai gelas ukur untuk volume benda padat tanpa memperhitungkan volume air. Selalu catat hasil dengan ketelitian alat dan satuan yang konsisten.",
      contohSoal: {
        soal:
          "Diameter kawat diukur dengan mikrometer sekrup. Skala utama menunjukkan 2,5 mm dan skala putar berimpit pada angka 34. Jika ketelitian alat 0,01 mm, tentukan diameter kawat beserta ketidakpastian mutlaknya.",
        jawaban: "(2,84 ± 0,005) mm.",
        pembahasan:
          "Hasil = skala utama + skala putar × ketelitian = 2,5 + 34 × 0,01 = 2,84 mm. Ketidakpastian mutlak alat analog adalah setengah skala terkecil, yaitu 0,005 mm. Jebakan: menjumlahkan angka 34 sebagai mm atau memakai 0,01 mm penuh sebagai ketidakpastian.",
      },
    },
    "Angka penting": {
      detail:
        "Angka penting adalah angka yang diperoleh dari pengukuran dan menunjukkan ketelitian hasil. Semua angka bukan nol penting; nol di antara angka bukan nol penting; nol di belakang angka bukan nol setelah tanda desimal penting; nol di depan angka bukan nol (seperti pada 0,0045) tidak penting. Jadi 0,004560 memiliki empat angka penting, yaitu 4, 5, 6, dan 0 terakhir. Notasi ilmiah memudahkan penulisan: 0,004560 = 4,560 × 10⁻³.\n\nPada penjumlahan dan pengurangan, hasil mengikuti jumlah angka di belakang desimal paling sedikit. Pada perkalian dan pembagian, hasil mengikuti jumlah angka penting paling sedikit. Kesalahan umum adalah menulis semua digit kalkulator seolah-olah teliti, membulatkan terlalu awal, atau menganggap nol di belakang tanpa desimal selalu penting (pada 1.500 tanpa tanda desimal, jumlah angka penting ambigu). Terapkan aturan ini pada hasil akhir, bukan pada angka antara, agar jawaban tidak menyimpang jauh.",
      contohSoal: {
        soal:
          "Massa sebuah batu 12,5 g dan volumenya 2,5 mL. Hitung massa jenis batu dan tuliskan hasilnya dengan jumlah angka penting yang benar.",
        jawaban: "5,0 g/mL (dua angka penting).",
        pembahasan:
          "ρ = m/V = 12,5 ÷ 2,5 = 5. Karena 2,5 memiliki dua angka penting, hasil pembagian harus ditulis dengan dua angka penting menjadi 5,0 g/mL. Jebakan: menulis 5 (satu angka penting) atau 5,00 karena mengikuti semua angka pada kalkulator.",
      },
    },
    "Notasi ilmiah dan konversi": {
      detail:
        "Notasi ilmiah menulis bilangan sebagai a × 10ⁿ dengan 1 ≤ a < 10 dan n bilangan bulat. Bentuk ini memudahkan penulisan bilangan sangat besar atau sangat kecil, misalnya massa elektron 9,1 × 10⁻³¹ kg dan jarak 1 tahun cahaya sekitar 9,46 × 10¹⁵ m. Untuk mengubah bilangan biasa, geser titik desimal sampai bagian depan berada antara 1 dan 10; banyaknya geseran menjadi pangkat, positif jika titik bergeser ke kiri dan negatif jika ke kanan.\n\nKonversi satuan harus menjaga dimensi dan faktor pangkat sepuluh. Panjang: 1 km = 10³ m, 1 cm = 10⁻² m, 1 mm = 10⁻³ m. Volume: 1 L = 1 dm³ = 10⁻³ m³ dan 1 mL = 1 cm³. Kecepatan: 1 km/jam = 1/3,6 m/s ≈ 0,278 m/s. Massa jenis: 1 g/cm³ = 1.000 kg/m³. Kesalahan umum adalah mengalikan dengan 3,6 saat mengubah km/jam ke m/s, lupa mengkuadratkan faktor konversi pada satuan luas atau volume, dan mencampur satuan dalam satu rumus. Tulis konversi sebagai pecahan agar satuan lama saling menghapus.",
      contohSoal: {
        soal:
          "Nyatakan kecepatan 72 km/jam dalam m/s dan massa jenis 0,8 g/cm³ dalam kg/m³.",
        jawaban: "20 m/s dan 800 kg/m³.",
        pembahasan:
          "72 km/jam = 72 ÷ 3,6 = 20 m/s karena 1 km/jam = 1/3,6 m/s. Massa jenis: 1 g/cm³ = 1.000 kg/m³ sehingga 0,8 × 1.000 = 800 kg/m³. Jebakan: mengalikan 72 dengan 3,6 atau membagi 0,8 dengan 1.000 karena salah arah konversi.",
      },
    },
    "Ketidakpastian pengukuran": {
      detail:
        "Setiap pengukuran mengandung ketidakpastian. Untuk alat analog, ketidakpastian mutlak biasanya setengah skala terkecil; penggaris dengan skala 1 mm memberi Δx = 0,5 mm = 0,05 cm. Ketidakpastian relatif = (Δx / x) × 100%, dan semakin kecil nilainya semakin teliti pengukuran. Pengukuran berulang dapat diringkas dengan nilai rata-rata dan simpangan, misalnya simpangan baku, untuk mengurangi pengaruh kesalahan acak.\n\nKesalahan sistematis berasal dari alat yang tidak terkalibrasi, titik nol bergeser, atau cara membaca yang selalu sama; kesalahan ini tidak hilang dengan pengulangan. Kesalahan acak berasal dari fluktuasi lingkungan atau pembacaan dan dapat dikurangi dengan banyak pengulangan. Ketepatan (akurasi) menyatakan kedekatan hasil dengan nilai sebenarnya, sedangkan ketelitian (presisi) menyatakan kedekatan hasil-hasil pengulangan satu sama lain. Kesalahan umum adalah menyebut pengukuran berulang pasti menghilangkan semua kesalahan, atau memakai skala terkecil penuh sebagai ketidakpastian. Pada soal, tulis hasil sebagai x ± Δx dengan satuan sama.",
      contohSoal: {
        soal:
          "Panjang sebuah benda diukur 25,0 cm dengan penggaris yang skala terkecilnya 1 mm. Hitung ketidakpastian mutlak dan ketidakpastian relatif pengukuran tersebut.",
        jawaban: "Δx = 0,05 cm dan ketidakpastian relatif 0,2%.",
        pembahasan:
          "Ketidakpastian mutlak = ½ × 1 mm = 0,5 mm = 0,05 cm. Ketidakpastian relatif = (0,05 ÷ 25,0) × 100% = 0,2%. Jebakan: memakai 1 mm = 0,1 cm sebagai ketidakpastian atau lupa mengubah satuan sehingga hasilnya salah sepuluh kali.",
      },
    },
  },
  "gerak-dan-gaya": {
    "Besaran gerak": {
      detail:
        "Jarak adalah panjang seluruh lintasan yang ditempuh dan merupakan besaran skalar, sedangkan perpindahan adalah perubahan posisi dari titik awal ke titik akhir beserta arahnya sehingga merupakan besaran vektor. Kelajuan adalah jarak per satuan waktu, sedangkan kecepatan adalah perpindahan per satuan waktu. Kelajuan rata-rata = jarak total ÷ waktu total; kecepatan rata-rata = perpindahan ÷ waktu total. Percepatan adalah perubahan kecepatan per satuan waktu, a = (v − v₀)/t.\n\nKesalahan umum adalah memakai jarak saat menghitung kecepatan, menjumlahkan kelajuan tanpa memperhatikan waktu pada tiap bagian perjalanan, atau menganggap kelajuan rata-rata sama dengan rata-rata dua kelajuan. Jika perjalanan terdiri atas beberapa bagian, hitung total jarak dan total waktu lebih dahulu; jangan merata-ratakan angka kelajuan secara langsung. Arah perpindahan juga menentukan tanda positif atau negatif, misalnya gerak ke kiri diberi tanda negatif. Pada soal grafik, kemiringan grafik posisi-waktu menyatakan kecepatan.",
      contohSoal: {
        soal:
          "Seorang siswa berjalan 300 m ke timur lalu 400 m ke utara dalam waktu 5 menit. Tentukan kelajuan rata-rata dan besar kecepatan rata-ratanya.",
        jawaban:
          "Kelajuan rata-rata ≈ 2,33 m/s; besar kecepatan rata-rata ≈ 1,67 m/s.",
        pembahasan:
          "Waktu 5 menit = 300 s. Jarak total 300 + 400 = 700 m sehingga kelajuan = 700/300 ≈ 2,33 m/s. Perpindahan adalah sisi miring √(300² + 400²) = 500 m, sehingga kecepatan = 500/300 ≈ 1,67 m/s. Jebakan: memakai jarak 700 m untuk menghitung kecepatan atau lupa mengubah menit ke sekon.",
      },
    },
    "GLB dan GLBB": {
      detail:
        "Gerak lurus beraturan (GLB) memiliki kecepatan tetap sehingga percepatan nol, jarak s = v × t, dan grafik v-t berupa garis mendatar. Gerak lurus berubah beraturan (GLBB) memiliki percepatan tetap; berlaku v = v₀ + at, s = v₀t + ½at², dan v² = v₀² + 2as. Pada grafik v-t, jarak tempuh sama dengan luas daerah di bawah grafik, sedangkan kemiringan grafik menyatakan percepatan.\n\nPada gerak dipercepat, a bertanda positif; pada gerak diperlambat, a bertanda negatif dan benda dapat berhenti sebelum bergerak balik. Kesalahan umum adalah memakai s = vt ketika kecepatan berubah, lupa menambahkan v₀t, atau mencampur satuan km/jam dengan sekon. Bila soal terdiri atas beberapa tahap, hitung tiap tahap terpisah: tentukan kecepatan akhir tahap pertama sebagai kecepatan awal tahap berikutnya. Untuk benda jatuh bebas, v₀ = 0 dan a = g; untuk dilempar ke atas, gunakan a = −g dengan arah atas positif.",
      contohSoal: {
        soal:
          "Mobil bergerak 10 m/s lalu dipercepat 2 m/s² selama 4 s. Setelah itu mobil bergerak dengan kecepatan konstan selama 2 s. Hitung total jarak yang ditempuh.",
        jawaban: "92 m.",
        pembahasan:
          "Tahap dipercepat: s₁ = v₀t + ½at² = 10(4) + ½(2)(4²) = 40 + 16 = 56 m dan kecepatan akhir 10 + 2(4) = 18 m/s. Tahap konstan: s₂ = 18 × 2 = 36 m. Total 56 + 36 = 92 m. Jebakan: memakai 10 m/s pada tahap kedua atau lupa menghitung kecepatan akhir setelah percepatan.",
      },
    },
    "Hukum Newton": {
      detail:
        "Hukum I Newton menyatakan benda tetap diam atau bergerak lurus beraturan jika resultan gaya nol; sifat ini disebut inersia. Hukum II Newton menyatakan ΣF = m × a, sehingga percepatan searah resultan gaya dan berbanding terbalik dengan massa. Hukum III Newton menyatakan setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah, tetapi kedua gaya bekerja pada benda berbeda sehingga tidak saling menghapus.\n\nDalam soal, gambar gaya-gaya yang bekerja pada satu benda, lalu jumlahkan secara vektor. Pada lift yang dipercepat ke atas berlaku N − mg = ma sehingga N = m(g + a); saat dipercepat ke bawah N = m(g − a); saat lift jatuh bebas N = 0 (tanpa bobot). Kesalahan umum adalah menjumlahkan gaya aksi dan reaksi pada benda yang sama, menganggap gaya normal selalu sama dengan berat, atau memakai massa sebagai berat. Jika resultan gaya nol, percepatan nol meskipun benda sedang bergerak; kecepatan tidak harus nol. Periksa selalu arah gaya dan satuan newton.",
      contohSoal: {
        soal:
          "Sebuah benda bermassa 4 kg berada di lantai lift. Lift bergerak ke atas dengan percepatan 2 m/s². Jika g = 10 m/s², hitung gaya normal yang dikerjakan lantai pada benda.",
        jawaban: "48 N.",
        pembahasan:
          "Gaya ke atas N dan gaya berat mg ke bawah; resultan ke atas menyebabkan percepatan. N − mg = ma sehingga N = m(g + a) = 4(10 + 2) = 48 N. Jebakan: menjawab N = mg = 40 N dengan mengabaikan percepatan lift atau mengurangkan a padahal lift dipercepat ke atas.",
      },
    },
    "Gaya gesek dan berat": {
      detail:
        "Berat adalah gaya gravitasi yang bekerja pada benda, w = m × g, dengan satuan newton; massa adalah jumlah materi dan tetap di mana pun benda berada. Gaya normal N adalah gaya tegak lurus permukaan sebagai reaksi terhadap tekanan benda, dan besarnya tidak selalu sama dengan berat, misalnya pada bidang miring atau saat ada gaya lain. Gaya gesek statis menyesuaikan gaya pendorong sampai batas maksimum f_s ≤ μ_s × N; setelah benda bergerak, bekerja gaya gesek kinetis f_k = μ_k × N.\n\nKesalahan umum adalah langsung memakai f = μ × m × g padahal N berubah, menganggap gaya gesek selalu sama dengan μ_sN, atau menyamakan μk dengan μs. Pada soal, bandingkan gaya tarik dengan f_s maksimum terlebih dahulu untuk memutuskan benda bergerak atau tidak; jika belum melebihi, percepatan nol dan gaya gesek statis sama besar dengan gaya tarik. Jika sudah bergerak, gunakan μk dan hitung resultan gaya. Arah gesek selalu melawan kecenderungan gerak relatif permukaan, bukan selalu melawan arah gerak benda.",
      contohSoal: {
        soal:
          "Balok 5 kg di atas meja ditarik dengan gaya horizontal 20 N. Jika μs = 0,5, μk = 0,3, dan g = 10 m/s², tentukan apakah balok bergerak dan percepatannya.",
        jawaban: "Balok tidak bergerak, percepatan 0 m/s².",
        pembahasan:
          "Gaya normal N = mg = 50 N sehingga gesek statis maksimum 0,5 × 50 = 25 N. Gaya tarik 20 N lebih kecil daripada 25 N, maka gaya gesek statis menyesuaikan menjadi 20 N dan resultan gaya nol. Jebakan: langsung memakai μk = 0,3 lalu menghitung percepatan padahal balok belum bergerak.",
      },
    },
    "Usaha dan energi": {
      detail:
        "Usaha didefinisikan W = F × s × cos θ, dengan θ sudut antara gaya dan perpindahan. Usaha bernilai positif jika gaya searah perpindahan, negatif jika berlawanan (misalnya gesekan), dan nol jika gaya tegak lurus perpindahan, seperti gaya normal saat benda bergeser mendatar. Energi kinetik Ek = ½mv² bergantung pada kuadrat kecepatan, sedangkan energi potensial gravitasi Ep = mgh bergantung pada ketinggian terhadap acuan.\n\nJika hanya gaya konservatif yang bekerja, energi mekanik kekal: ½mv₁² + mgh₁ = ½mv₂² + mgh₂. Gesekan mengubah sebagian energi mekanik menjadi energi panas sehingga jumlahnya berkurang. Daya adalah laju usaha, P = W/t = F × v. Kesalahan umum adalah menganggap benda yang dipindahkan mendatar selalu mendapat usaha dari berat atau gaya normal, lupa bahwa massa tidak memengaruhi tinggi maksimum pada lemparan vertikal, dan salah memilih acuan ketinggian. Pada soal, tuliskan energi awal dan akhir, lalu periksa apakah ada energi yang hilang.",
      contohSoal: {
        soal:
          "Bola 0,5 kg dilempar vertikal ke atas dari tanah dengan kecepatan 10 m/s. Jika g = 10 m/s² dan gesekan udara diabaikan, tentukan tinggi maksimum serta kecepatan bola pada ketinggian 2 m.",
        jawaban: "Tinggi maksimum 5 m; kecepatan pada 2 m ≈ 7,75 m/s.",
        pembahasan:
          "Energi mekanik kekal: ½v₀² = gh_maks sehingga h_maks = 10²/(2 × 10) = 5 m. Pada h = 2 m: v² = v₀² − 2gh = 100 − 40 = 60, jadi v = √60 ≈ 7,75 m/s. Jebakan: mengira massa memengaruhi tinggi maksimum atau lupa bahwa kecepatan masih ada sebelum mencapai titik tertinggi.",
      },
    },
  },
  "zat-dan-perubahannya": {
    "Wujud dan partikel": {
      detail:
        "Zat tersusun atas partikel yang selalu bergerak dan saling tarik-menarik. Pada zat padat, partikel tersusun rapat dan teratur dengan getaran di tempat; pada zat cair, partikel lebih renggang dan dapat bergeser; pada gas, partikel sangat renggang dan bergerak bebas. Jarak, susunan, dan gerak partikel menjelaskan sifat bentuk, volume, serta kemampuan zat mengalir dan termampatkan.\n\nPerubahan wujud meliputi mencair, membeku, menguap, mengembun, menyublim, dan mengkristal. Perubahan ini bersifat fisika karena jenis zat tidak berubah. Selama perubahan wujud pada suhu tetap, kalor yang diberikan dipakai untuk mengubah susunan ikatan antarmolekul, bukan menaikkan suhu, sehingga grafik suhu-waktu memiliki bagian mendatar dan Q = m × L. Kesalahan umum adalah menganggap massa berkurang saat es mencair, memakai Q = mcΔT pada bagian mendatar, atau menyimpulkan bahwa partikel berhenti bergerak saat suhu tetap. Pada soal, pisahkan tahap menaikkan suhu dan tahap perubahan wujud.",
      contohSoal: {
        soal:
          "Sebongkah es bermassa 100 g pada 0°C dipanaskan hingga seluruhnya mencair. Jika kalor lebur es 336 J/g, hitung kalor yang diperlukan dan jelaskan mengapa suhu tetap 0°C selama proses mencair.",
        jawaban:
          "33.600 J; suhu tetap karena kalor dipakai mengubah wujud, bukan menaikkan suhu.",
        pembahasan:
          "Pada perubahan wujud berlaku Q = m × L = 100 × 336 = 33.600 J. Selama mencair, energi dipakai memutus ikatan antarmolekul sehingga susunan berubah dari padat ke cair tanpa menaikkan suhu. Jebakan: memakai Q = mcΔT sehingga hasilnya nol karena ΔT = 0, padahal kalor tetap diperlukan.",
      },
    },
    "Perubahan fisika dan kimia": {
      detail:
        "Perubahan fisika tidak menghasilkan zat baru dan umumnya dapat dibalik, misalnya es mencair, gula larut, kertas disobek, atau lilin meleleh. Perubahan kimia menghasilkan zat baru dengan sifat berbeda dan tidak mudah dikembalikan; cirinya antara lain terbentuk gas, endapan, perubahan warna, perubahan suhu, atau cahaya. Contohnya pembakaran, perkaratan besi, fermentasi, dan reaksi asam dengan basa.\n\nKesalahan umum adalah menganggap semua perubahan pada lilin sebagai perubahan kimia padahal hanya pembakarannya yang kimia, atau menyebut melarutkan garam sebagai reaksi kimia karena garam seolah hilang. Pada pelarutan, zat terlarut masih dapat diperoleh kembali melalui penguapan. Pada pembakaran, massa zat tampak berkurang karena sebagian berubah menjadi gas yang menyebar, tetapi dalam sistem tertutup massa total tetap menurut hukum kekekalan massa. Untuk menjawab soal, tanyakan apakah ada zat baru dengan sifat berbeda; jangan hanya melihat perubahan bentuk atau warna secara sepintas.",
      contohSoal: {
        soal:
          "Tentukan mana yang merupakan perubahan kimia dan jelaskan alasannya: (a) lilin meleleh, (b) lilin terbakar, (c) gula larut dalam air, (d) besi berkarat.",
        jawaban: "(b) dan (d), karena menghasilkan zat baru.",
        pembahasan:
          "Lilin terbakar menghasilkan CO₂, uap air, dan jelaga yang sifatnya berbeda dari lilin. Besi berkarat membentuk oksida besi terhidrat yang berbeda dari besi. Meleleh, melarut, dan perubahan bentuk lain hanya mengubah wujud atau penampilan tanpa membentuk zat baru. Jebakan: menganggap semua perubahan pada lilin sebagai perubahan kimia atau menganggap gula yang tampak hilang telah bereaksi.",
      },
    },
    "Unsur, senyawa, dan campuran": {
      detail:
        "Unsur adalah zat tunggal yang terdiri atas satu jenis atom dan tidak dapat diuraikan secara kimia, misalnya oksigen (O₂), besi (Fe), dan emas (Au). Senyawa terbentuk dari dua unsur atau lebih yang berikatan kimia dengan perbandingan massa tetap, misalnya air (H₂O) dan garam dapur (NaCl); senyawa hanya dapat dipisahkan melalui reaksi kimia. Campuran terdiri atas dua zat atau lebih tanpa ikatan kimia, perbandingannya tidak tetap, dan dapat dipisahkan secara fisika. Campuran homogen tampak serba sama (larutan garam), sedangkan campuran heterogen masih memperlihatkan bagian-bagiannya (air dan pasir).\n\nKesalahan umum adalah menyebut udara sebagai senyawa padahal udara adalah campuran gas, menyebut kuningan sebagai senyawa padahal kuningan adalah campuran tembaga dan seng, atau menganggap air garam dapat diuraikan dengan cara yang sama seperti air. Untuk membedakannya, periksa apakah perbandingan komponen tetap dan apakah pemisahan memerlukan reaksi kimia. Unsur diberi lambang, senyawa memiliki rumus kimia, sedangkan campuran tidak memiliki rumus tetap. Pada soal klasifikasi, sebutkan alasan berdasarkan ketiga ciri tersebut.",
      contohSoal: {
        soal:
          "Kelompokkan zat berikut menjadi unsur, senyawa, dan campuran: oksigen, air, udara, garam dapur, kuningan, dan susu.",
        jawaban:
          "Unsur: oksigen. Senyawa: air dan garam dapur. Campuran: udara, kuningan, dan susu.",
        pembahasan:
          "Oksigen (O₂) tersusun dari satu jenis atom sehingga merupakan unsur. Air (H₂O) dan garam dapur (NaCl) tersusun dari unsur berbeda dengan perbandingan tetap melalui ikatan kimia. Udara, kuningan, dan susu tersusun dari beberapa zat tanpa perbandingan tetap dan dapat dipisahkan secara fisika. Jebakan: menyebut udara atau kuningan sebagai senyawa karena tampak serba sama.",
      },
    },
    "Pemisahan campuran": {
      detail:
        "Pemisahan campuran memanfaatkan perbedaan sifat fisika komponennya. Filtrasi memisahkan padatan tak larut dari cairan berdasarkan ukuran partikel; evaporasi menguapkan pelarut untuk memperoleh zat terlarut; distilasi memisahkan cairan berdasarkan perbedaan titik didih; sublimasi memanfaatkan zat yang berubah langsung dari padat ke gas; kromatografi memisahkan zat berdasarkan perbedaan kelarutan dan kecepatan merambat pada fase diam; corong pisah memisahkan dua cairan yang tidak saling larut; sentrifugasi memisahkan berdasarkan massa jenis.\n\nKesalahan umum adalah memilih filtrasi untuk garam yang larut dalam air, memakai distilasi ketika hanya ingin mengambil padatan terlarut secara cepat, atau menganggap kromatografi memisahkan berdasarkan titik didih. Pada soal, kenali wujud dan sifat khas campuran lebih dahulu, lalu pilih metode yang sesuai. Contoh: air dan minyak dipisahkan dengan corong pisah, air laut menjadi garam dengan evaporasi, tinta diuji dengan kromatografi kertas, dan kapur barus dicampur pasir dipisahkan dengan sublimasi. Sebutkan juga alasan pemilihan agar jawaban lengkap.",
      contohSoal: {
        soal:
          "Pilih metode pemisahan yang paling tepat untuk: (a) air dan minyak, (b) air dan pasir, (c) garam dari air laut, (d) zat warna dalam tinta.",
        jawaban:
          "(a) corong pisah, (b) filtrasi, (c) evaporasi, (d) kromatografi.",
        pembahasan:
          "Air dan minyak tidak saling larut serta membentuk dua lapisan sehingga dipisahkan dengan corong pisah. Pasir tidak larut sehingga tertahan kertas saring pada filtrasi. Garam larut dalam air; pemanasan menguapkan air dan menyisakan garam. Zat warna tinta memiliki kelarutan berbeda sehingga terpisah pada kromatografi kertas. Jebakan: memakai filtrasi untuk garam terlarut atau distilasi untuk memisahkan pasir.",
      },
    },
    "Asam, basa, dan pH": {
      detail:
        "Asam menurut Arrhenius menghasilkan ion H⁺ dalam air, sedangkan basa menghasilkan ion OH⁻. pH menyatakan tingkat keasaman: pH = −log[H⁺], dan pada suhu 25°C larutan netral memiliki pH 7. Semakin besar [H⁺], semakin kecil pH dan semakin asam larutan; pH 3 sepuluh kali lebih asam daripada pH 4 karena konsentrasi H⁺ berbeda satu pangkat sepuluh. Basa memiliki pH lebih dari 7, dan reaksi asam dengan basa disebut netralisasi.\n\nKekuatan asam ditentukan oleh derajat ionisasi, bukan hanya konsentrasi. HCl adalah asam kuat yang terionisasi sempurna, sedangkan CH₃COOH adalah asam lemah yang terionisasi sebagian, sehingga pada konsentrasi sama pH CH₃COOH lebih tinggi. Kesalahan umum adalah menganggap semua asam berbahaya atau semua basa bersifat kaustik, menganggap pH selalu 0–14 pada semua suhu, dan lupa bahwa pengenceran sepuluh kali menaikkan pH asam kuat mendekati satu satuan. Indikator seperti lakmus, metil jingga, dan fenolftalein menunjukkan perubahan warna pada rentang pH tertentu. Pada soal hitung, ubah konsentrasi ke bentuk pangkat sepuluh lebih dahulu.",
      contohSoal: {
        soal:
          "Larutan HCl 0,01 M dan larutan CH₃COOH 0,01 M dibandingkan. Mana yang memiliki pH lebih rendah, dan berapa pH HCl tersebut?",
        jawaban: "HCl memiliki pH lebih rendah, yaitu pH = 2.",
        pembahasan:
          "HCl adalah asam kuat yang terionisasi sempurna sehingga [H⁺] = 0,01 M = 10⁻² M dan pH = −log 10⁻² = 2. CH₃COOH adalah asam lemah yang hanya terionisasi sebagian sehingga [H⁺] < 10⁻² M dan pH-nya lebih besar dari 2. Jebakan: menganggap konsentrasi sama berarti pH sama tanpa memperhatikan derajat ionisasi.",
      },
    },
  },
  "makhluk-hidup": {
    "Ciri makhluk hidup": {
      detail:
        "Ciri umum makhluk hidup meliputi bernapas (respirasi seluler), memerlukan nutrisi, bergerak, tumbuh dan berkembang, berkembang biak, peka terhadap rangsang (iritabilitas), mengeluarkan zat sisa (ekskresi), serta beradaptasi terhadap lingkungan. Ciri-ciri ini bekerja bersama dalam metabolisme, yaitu keseluruhan reaksi kimia yang menyusun dan memecah zat di dalam tubuh.\n\nKesalahan umum adalah menyimpulkan bahwa benda bergerak pasti hidup, padahal mobil bergerak karena energi luar dan tidak melakukan metabolisme; kristal garam dapat bertambah besar, tetapi pertumbuhannya terjadi karena penambahan lapisan dari luar, bukan pertumbuhan dari dalam. Virus juga diperdebatkan karena dapat bereproduksi hanya di dalam sel hidup dan tidak memiliki metabolisme sendiri. Untuk menjawab soal, jangan berhenti pada satu ciri; gunakan beberapa ciri sekaligus dan jelaskan mekanismenya. Misalnya, tumbuhan tampak tidak bergerak berpindah, tetapi tetap bergerak melalui gerak tropisme dan melakukan respirasi serta ekskresi.",
      contohSoal: {
        soal:
          "Kristal garam dapat bertambah besar dan air dapat mengalir. Jelaskan mengapa keduanya bukan makhluk hidup dengan menggunakan minimal tiga ciri kehidupan.",
        jawaban:
          "Keduanya tidak bernapas, tidak melakukan metabolisme, serta tidak berkembang biak dan tidak peka terhadap rangsang secara biologis.",
        pembahasan:
          "Pertumbuhan kristal terjadi karena penambahan lapisan zat dari luar, bukan pertumbuhan dari dalam akibat metabolisme. Air mengalir karena gaya luar, bukan gerak aktif yang dikendalikan sistem saraf atau sistem lain. Makhluk hidup melakukan respirasi, memerlukan nutrisi, mengeluarkan zat sisa, dan bereproduksi. Jebakan: menyimpulkan sesuatu hidup hanya karena bergerak atau bertambah besar tanpa memeriksa ciri lainnya.",
      },
    },
    "Klasifikasi dan tata nama": {
      detail:
        "Klasifikasi mengelompokkan makhluk hidup berdasarkan kesamaan ciri dan hubungan kekerabatan. Urutan takson dari umum ke khusus adalah kingdom, filum (untuk hewan) atau divisi (untuk tumbuhan), kelas, ordo, famili, genus, dan spesies. Semakin rendah tingkat takson, semakin sedikit anggotanya dan semakin banyak kesamaan cirinya. Tata nama binomial yang diperkenalkan Carolus Linnaeus memakai dua kata: genus diawali huruf kapital dan spesies ditulis dengan huruf kecil.\n\nNama ilmiah dicetak miring atau digarisbawahi secara terpisah, misalnya Oryza sativa untuk padi. Setelah disebut lengkap, genus dapat disingkat, seperti O. sativa, asalkan tidak menimbulkan kebingungan. Kesalahan umum adalah membalik urutan genus dan spesies, menulis kedua kata dengan huruf kapital, atau menganggap nama ilmiah sama dengan nama daerah. Kunci determinasi membantu mengenali spesies melalui pilihan ciri berpasangan. Pada soal, perhatikan ejaan, huruf kapital, dan cara penulisan; nama ilmiah bukan sekadar terjemahan nama lokal.",
      contohSoal: {
        soal:
          "Nama ilmiah padi adalah Oryza sativa. Tentukan genus dan spesiesnya, lalu tuliskan nama tersebut dengan benar jika ditulis tangan dalam laporan.",
        jawaban:
          "Genus Oryza, spesies sativa; ditulis Oryza sativa dengan garis bawah terpisah.",
        pembahasan:
          "Tata nama binomial menempatkan genus di depan dengan huruf kapital dan spesies di belakang dengan huruf kecil. Saat ditulis tangan, nama ilmiah digarisbawahi, sedangkan pada cetakan ditulis miring. Jebakan: menulis Sativa Oryza, menulis kedua kata kapital, atau menggarisbawahi seluruh nama sebagai satu kesatuan.",
      },
    },
    "Sel dan organel": {
      detail:
        "Sel adalah unit struktural dan fungsional terkecil kehidupan. Sel prokariotik (bakteri) tidak memiliki membran inti, sedangkan sel eukariotik memiliki inti bermembran dan organel bermembran. Nukleus menyimpan DNA dan mengendalikan aktivitas sel; mitokondria melakukan respirasi seluler untuk menghasilkan ATP; ribosom menyusun protein; retikulum endoplasma kasar membantu sintesis dan pengangkutan protein; badan Golgi memodifikasi dan mengemas; lisosom mencerna zat; kloroplas melakukan fotosintesis; vakuola menyimpan air dan zat; dinding sel memberi bentuk dan perlindungan.\n\nSel hewan tidak memiliki dinding sel dan kloroplas, tetapi memiliki sentriol; sel tumbuhan memiliki dinding sel, kloroplas, dan vakuola besar. Kesalahan umum adalah mengatakan mitokondria membuat energi, padahal mitokondria mengubah energi kimia makanan menjadi ATP; energi tidak diciptakan. Kesalahan lain adalah menganggap tumbuhan tidak memiliki mitokondria. Pada soal, hubungkan organel dengan fungsi dan kebutuhan sel: sel otot aktif membutuhkan banyak mitokondria, sel kelenjar membutuhkan ribosom dan Golgi yang banyak, sedangkan sel daun membutuhkan kloroplas.",
      contohSoal: {
        soal:
          "Sebuah sel memiliki dinding sel, kloroplas, dan vakuola besar, tetapi tidak memiliki sentriol. Tentukan jenis sel tersebut dan jelaskan mengapa sel itu tetap memerlukan mitokondria.",
        jawaban:
          "Sel tumbuhan; mitokondria tetap diperlukan untuk respirasi seluler menghasilkan ATP.",
        pembahasan:
          "Dinding sel, kloroplas, dan vakuola besar merupakan ciri khas sel tumbuhan, sedangkan sentriol umumnya terdapat pada sel hewan. Kloroplas hanya bekerja saat ada cahaya, sedangkan respirasi seluler berlangsung terus-menerus untuk menyediakan ATP. Jebakan: menganggap sel tumbuhan tidak memiliki mitokondria karena sudah memiliki kloroplas.",
      },
    },
    "Organisasi kehidupan": {
      detail:
        "Kehidupan tersusun berjenjang: sel → jaringan → organ → sistem organ → organisme. Sel-sel dengan bentuk dan fungsi sama membentuk jaringan; beberapa jaringan bekerja sama membentuk organ dengan fungsi khusus; beberapa organ bekerja sama membentuk sistem organ; dan sistem organ bekerja bersama membentuk organisme. Di atas organisme terdapat populasi (individu sejenis di suatu tempat), komunitas (semua populasi), ekosistem (komunitas dengan lingkungan abiotik), dan biosfer.\n\nJaringan hewan meliputi epitel, otot, ikat, dan saraf; jaringan tumbuhan meliputi epidermis, parenkim, kolenkim, sklerenkim, xilem, dan floem. Kesalahan umum adalah menempatkan sistem organ sebelum organ, menyebut jantung sebagai jaringan karena tersusun dari otot, atau menganggap populasi mencakup semua jenis makhluk. Jantung adalah organ karena tersusun dari beberapa jaringan (otot, saraf, ikat, epitel) dan memiliki fungsi khusus. Pada soal urutan, tuliskan tingkat dari kecil ke besar dan sebutkan contoh pada setiap tingkat agar alasanmu jelas.",
      contohSoal: {
        soal:
          "Seorang siswa menulis urutan: sel otot → jaringan otot → sistem peredaran darah → jantung → manusia. Perbaiki urutan tersebut dan jelaskan kesalahannya.",
        jawaban:
          "Sel otot → jaringan otot → jantung → sistem peredaran darah → manusia.",
        pembahasan:
          "Jantung adalah organ karena tersusun dari beberapa jaringan, misalnya otot, saraf, dan ikat. Organ-organ yang bekerja bersama, termasuk jantung dan pembuluh darah, membentuk sistem peredaran darah. Siswa tersebut menempatkan sistem organ sebelum organ sehingga urutannya terbalik. Jebakan: menganggap jantung sebagai sistem organ karena ukurannya besar atau fungsinya vital.",
      },
    },
    "Fotosintesis dan respirasi": {
      detail:
        "Fotosintesis berlangsung di kloroplas dan mengubah energi cahaya menjadi energi kimia: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ dengan bantuan klorofil. Bahan bakunya karbon dioksida dan air, hasilnya glukosa dan oksigen. Respirasi seluler terjadi di sitoplasma dan mitokondria, memecah glukosa dengan oksigen menjadi CO₂, H₂O, dan ATP: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energi. Fotosintesis menyimpan energi, respirasi melepaskannya.\n\nKesalahan umum adalah menganggap tumbuhan hanya berfotosintesis pada siang hari dan tidak bernapas, padahal respirasi berlangsung terus-menerus; pada siang hari laju fotosintesis biasanya lebih besar sehingga oksigen bersih dilepas. Fotosintesis dipengaruhi intensitas cahaya, konsentrasi CO₂, suhu, dan air; jika salah satu faktor terbatas, laju tidak lagi meningkat meskipun cahaya ditambah. Pada soal hitung, gunakan perbandingan koefisien dan massa molar: 6 mol CO₂ (264 g) menghasilkan 1 mol glukosa (180 g). Periksa apakah soal menanyakan massa, mol, atau volume gas.",
      contohSoal: {
        soal:
          "Fotosintesis mengikuti persamaan 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Jika Mr glukosa = 180 dan Mr CO₂ = 44, hitung massa CO₂ minimal yang diperlukan untuk menghasilkan 90 g glukosa.",
        jawaban: "132 g CO₂.",
        pembahasan:
          "90 g glukosa = 90/180 = 0,5 mol. Perbandingan koefisien CO₂ : glukosa = 6 : 1, sehingga diperlukan 3 mol CO₂. Massa CO₂ = 3 × 44 = 132 g. Jebakan: memakai perbandingan massa 1 : 1 atau lupa mengalikan koefisien 6.",
      },
    },
  },
  ekosistem: {
    "Komponen ekosistem": {
      detail:
        "Ekosistem terdiri atas komponen biotik dan abiotik yang saling berinteraksi. Komponen biotik meliputi produsen (tumbuhan hijau, alga, fitoplankton) yang menyusun bahan organik dari bahan anorganik melalui fotosintesis; konsumen (herbivora, karnivora, omnivora) yang memperoleh energi dengan memakan organisme lain; dan pengurai (bakteri, jamur) yang menguraikan sisa organik menjadi zat anorganik sehingga unsur hara kembali ke lingkungan. Komponen abiotik meliputi cahaya, suhu, air, tanah, udara, pH, dan salinitas.\n\nKesalahan umum adalah menyebut bakteri pengurai sebagai konsumen puncak atau menganggap semua tumbuhan pasti produsen di semua kondisi. Pada ekosistem air, fitoplankton berperan sebagai produsen utama, bukan ikan besar. Komponen abiotik membatasi kehidupan: cahaya menentukan kedalaman tumbuhan air, suhu memengaruhi laju metabolisme, dan air menentukan tipe vegetasi. Pada soal, kelompokkan tiap komponen berdasarkan peran dan jelaskan apa yang terjadi jika salah satu komponen hilang, misalnya pengurai hilang maka sisa organik menumpuk dan siklus hara terhambat.",
      contohSoal: {
        soal:
          "Dalam sebuah kolam terdapat fitoplankton, zooplankton, ikan kecil, ikan besar, bakteri pengurai, cahaya, dan suhu. Kelompokkan komponen biotik berdasarkan perannya dan jelaskan peran bakteri pengurai.",
        jawaban:
          "Produsen fitoplankton; konsumen I zooplankton; konsumen II ikan kecil; konsumen III ikan besar; pengurai bakteri; abiotik cahaya dan suhu.",
        pembahasan:
          "Fitoplankton berfotosintesis sehingga menjadi produsen, sedangkan zooplankton memakan fitoplankton dan seterusnya membentuk tingkat trofik. Bakteri pengurai menguraikan sisa organik menjadi zat anorganik yang dapat digunakan produsen kembali. Cahaya dan suhu bukan organisme sehingga termasuk komponen abiotik. Jebakan: menempatkan bakteri sebagai konsumen atau menyebut semua tumbuhan sebagai produsen tanpa memeriksa kemampuannya berfotosintesis.",
      },
    },
    "Rantai dan jaring makanan": {
      detail:
        "Rantai makanan menggambarkan perpindahan energi dan materi dari produsen ke konsumen melalui tingkat trofik: produsen → konsumen I → konsumen II → konsumen III → pengurai. Arah panah menunjukkan aliran energi, yaitu dari organisme yang dimakan menuju organisme yang memakan. Jaring-jaring makanan menggabungkan beberapa rantai makanan yang saling berhubungan sehingga lebih mendekati kenyataan karena satu organisme dapat memakan atau dimakan beberapa jenis lain.\n\nKesalahan umum adalah membalik arah panah, menganggap setiap konsumen hanya menempati satu tingkat trofik, atau menyimpulkan bahwa pemusnahan predator puncak selalu menguntungkan. Dalam jaring makanan, perubahan satu populasi merambat ke populasi lain melalui efek berantai, tetapi predator dapat beralih ke mangsa lain sehingga keseimbangan baru tidak selalu sederhana. Pada soal prediksi, urutkan dampak dari mangsa ke pemangsa dan sebutkan kemungkinan alternatif. Ingat bahwa pengurai tidak selalu digambarkan dalam rantai utama, tetapi tetap penting karena mengembalikan unsur hara ke produsen.",
      contohSoal: {
        soal:
          "Pada rantai makanan rumput → belalang → katak → ular → elang, populasi ular menurun drastis karena perburuan. Prediksikan dampaknya terhadap katak, belalang, dan rumput.",
        jawaban:
          "Katak meningkat, belalang menurun, rumput meningkat, tetapi keseimbangan baru dapat terganggu karena elang dapat beralih mangsa.",
        pembahasan:
          "Ular adalah predator katak; berkurangnya ular mengurangi tekanan predasi sehingga populasi katak naik. Katak yang lebih banyak memakan lebih banyak belalang sehingga populasi belalang turun, dan tekanan pada rumput berkurang sehingga rumput meningkat. Prediksi ini tidak mutlak karena elang dapat memangsa katak atau ular lain. Jebakan: hanya melihat satu mata rantai atau membalik arah panah aliran energi.",
      },
    },
    "Aliran energi": {
      detail:
        "Energi memasuki ekosistem melalui cahaya matahari yang ditangkap produsen. Ketika satu organisme dimakan, hanya sebagian energinya berpindah ke tingkat trofik berikutnya, umumnya sekitar 10%, sedangkan sisanya digunakan untuk respirasi, aktivitas, pertumbuhan, dan hilang sebagai panas. Karena itu piramida energi selalu mengecil ke atas dan rantai makanan yang panjang hanya mampu menopang sedikit individu di puncak.\n\nEnergi tidak berputar seperti materi; energi mengalir satu arah dan akhirnya terdispersi sebagai panas. Materi seperti karbon dan nitrogen dapat didaur ulang melalui siklus biogeokimia. Kesalahan umum adalah menganggap energi dapat didaur ulang, menghitung efisiensi dengan membagi energi tingkat bawah dengan tingkat atas, atau lupa bahwa setiap perpindahan mengurangi energi. Jika produsen menyimpan 100.000 kJ dan efisiensi 10%, konsumen I menerima 10.000 kJ, konsumen II 1.000 kJ, dan konsumen III 100 kJ. Pada soal, hitung jumlah perpindahan, bukan jumlah tingkat trofik.",
      contohSoal: {
        soal:
          "Produsen dalam suatu ekosistem menyimpan energi 500.000 kJ. Jika efisiensi perpindahan energi 10%, hitung energi yang sampai ke konsumen sekunder dan jelaskan ke mana energi sisanya pergi.",
        jawaban:
          "5.000 kJ; sisanya digunakan untuk aktivitas, respirasi, dan hilang sebagai panas.",
        pembahasan:
          "Dari produsen ke konsumen I: 500.000 × 10% = 50.000 kJ. Dari konsumen I ke konsumen II: 50.000 × 10% = 5.000 kJ, atau 500.000 × (0,1)². Energi yang tidak berpindah dipakai untuk metabolisme, pertumbuhan, dan terdispersi sebagai panas. Jebakan: hanya menghitung satu perpindahan atau menganggap energi dapat didaur ulang.",
      },
    },
    "Siklus biogeokimia": {
      detail:
        "Siklus biogeokimia adalah perpindahan unsur kimia antara komponen biotik dan abiotik. Pada siklus karbon, CO₂ diambil tumbuhan melalui fotosintesis, diubah menjadi bahan organik, lalu dikembalikan melalui respirasi, dekomposisi, dan pembakaran bahan bakar fosil. Pada siklus nitrogen, nitrogen udara (N₂) tidak dapat langsung digunakan tumbuhan; bakteri Rhizobium yang bersimbiosis dengan akar polong-polongan serta Azotobacter memfiksasi N₂ menjadi amonia. Bakteri nitrifikasi (Nitrosomonas dan Nitrobacter) mengubah amonia menjadi nitrit lalu nitrat yang dapat diserap tumbuhan, sedangkan bakteri denitrifikasi mengembalikan nitrogen ke udara.\n\nSiklus air berlangsung melalui evaporasi, transpirasi, kondensasi, presipitasi, dan infiltrasi. Siklus fosfor tidak memiliki fase gas sehingga fosfor bergerak melalui batuan, tanah, dan organisme. Kesalahan umum adalah menganggap tumbuhan dapat menyerap N₂ langsung dari udara, menyebut Rhizobium sebagai pengurai, atau menukar peran Nitrosomonas dan Nitrobacter. Pada soal, urutkan proses dari bentuk yang tidak tersedia menjadi bentuk yang dapat diserap, lalu sebutkan organisme yang berperan pada setiap tahap.",
      contohSoal: {
        soal:
          "Jelaskan urutan proses yang memungkinkan nitrogen bebas (N₂) di udara menjadi protein pada tanaman polong-polongan, dan sebutkan bakteri yang berperan pada tahap pertama.",
        jawaban: "Fiksasi N₂ oleh Rhizobium → amonia → asam amino → protein.",
        pembahasan:
          "Rhizobium membentuk bintil akar dan memfiksasi N₂ menjadi amonia yang dapat diolah tumbuhan. Amonia kemudian diubah menjadi senyawa nitrogen organik, termasuk asam amino, yang dirangkai menjadi protein. Bakteri nitrifikasi seperti Nitrosomonas dan Nitrobacter berperan mengubah amonia menjadi nitrit dan nitrat di tanah, tetapi bukan tahap pertama fiksasi. Jebakan: menganggap tumbuhan dapat menyerap N₂ langsung atau menukar peran Rhizobium dengan bakteri nitrifikasi.",
      },
    },
    "Interaksi dan suksesi": {
      detail:
        "Interaksi antarpopulasi meliputi predasi (satu memangsa yang lain), kompetisi (kedua pihak bersaing untuk sumber daya terbatas), dan simbiosis. Mutualisme menguntungkan kedua pihak, misalnya lebah dan bunga atau Rhizobium dan tanaman polong; komensalisme menguntungkan satu pihak tanpa memengaruhi pihak lain, misalnya ikan remora yang mengikuti hiu; parasitisme menguntungkan parasit dan merugikan inang, misalnya tali putri pada tanaman inang. Amensalisme merugikan satu pihak tanpa menguntungkan pihak lain.\n\nSuksesi adalah perubahan komunitas secara bertahap menuju komunitas klimaks. Suksesi primer terjadi pada lahan yang belum bervegetasi, misalnya batuan vulkanik baru, dimulai dari organisme perintis seperti lumut kerak. Suksesi sekunder terjadi setelah gangguan yang masih menyisakan tanah dan biji, misalnya kebakaran hutan atau lahan pertanian yang ditinggalkan. Kesalahan umum adalah menyebut kebakaran hutan sebagai suksesi primer atau menganggap semua interaksi yang tampak menguntungkan satu pihak sebagai mutualisme. Pada soal, periksa dampak bagi kedua pihak secara terpisah.",
      contohSoal: {
        soal:
          "Tentukan jenis interaksi pada pasangan berikut dan jelaskan: (a) tali putri pada tanaman inang, (b) lebah dengan bunga, (c) ikan remora dengan hiu.",
        jawaban: "(a) parasitisme, (b) mutualisme, (c) komensalisme.",
        pembahasan:
          "Tali putri menyerap makanan dari tanaman inang sehingga parasit untung dan inang dirugikan. Lebah memperoleh nektar dan bunga terbantu penyerbukannya sehingga keduanya untung. Ikan remora memperoleh sisa makanan dan perlindungan, sedangkan hiu tidak dirugikan maupun diuntungkan. Jebakan: menyebut ikan remora sebagai parasit karena menempel, atau menyebut hubungan lebah dan bunga sebagai komensalisme karena hanya lebah yang tampak mengambil makanan.",
      },
    },
  },
  "listrik-dan-magnet": {
    "Muatan dan hukum Coulomb": {
      detail:
        "Muatan listrik ada dua jenis, positif dan negatif; muatan sejenis tolak-menolak dan muatan berbeda tarik-menarik. Hukum Coulomb menyatakan besar gaya listrik antara dua muatan titik F = k × |q₁q₂| / r², dengan k ≈ 9 × 10⁹ N·m²/C² dan r jarak antarmuatan. Gaya berbanding lurus dengan hasil kali muatan dan berbanding terbalik dengan kuadrat jarak, sehingga jarak dua kali lipat membuat gaya menjadi seperempat.\n\nGaya Coulomb termasuk gaya vektor sehingga arahnya harus diperhatikan; pada lebih dari dua muatan, resultan gaya dihitung dengan penjumlahan vektor. Medan listrik E = F/q = k × q/r² menyatakan gaya per satuan muatan uji positif. Kesalahan umum adalah lupa mengubah µC menjadi 10⁻⁶ C, lupa mengkuadratkan jarak, mencampur sentimeter dengan meter, atau menganggap gaya tetap sama setelah muatan dipindahkan ke medium lain. Pada soal titik seimbang, letakkan titik di antara dua muatan yang sejenis atau di luar pasangan muatan berbeda, lalu samakan besar kedua gaya dan perhatikan akar kuadratnya.",
      contohSoal: {
        soal:
          "Dua muatan +4 µC dan +1 µC terpisah sejauh 6 cm. Tentukan letak titik di antara kedua muatan yang memiliki resultan medan listrik nol.",
        jawaban:
          "4 cm dari muatan +4 µC atau 2 cm dari muatan +1 µC.",
        pembahasan:
          "Misalkan titik berjarak x dari muatan 4 µC, maka berjarak 6 − x dari muatan 1 µC. Medan listrik nol jika 4/x² = 1/(6 − x)², sehingga 2/x = 1/(6 − x) dan x = 4 cm. Titik harus di antara kedua muatan karena keduanya sejenis dan medan keduanya berlawanan arah di daerah itu. Jebakan: meletakkan titik di luar kedua muatan atau lupa mengkuadratkan jarak.",
      },
    },
    "Arus dan hukum Ohm": {
      detail:
        "Arus listrik adalah laju perpindahan muatan, I = Q/t, dengan satuan ampere (1 A = 1 C/s). Hukum Ohm menyatakan V = I × R untuk konduktor pada suhu tetap; tegangan sebanding dengan arus dan hambatan merupakan tetapan perbandingan. Hambatan kawat juga dipengaruhi panjang, luas penampang, dan jenis bahan: R = ρL/A, sehingga kawat lebih panjang atau lebih tipis memiliki hambatan lebih besar.\n\nAmperemeter dipasang seri untuk mengukur arus, sedangkan voltmeter dipasang paralel untuk mengukur tegangan. Kesalahan umum adalah menganggap arus berkurang setelah melewati hambatan pada rangkaian seri, padahal arus sama di setiap titik; yang berkurang adalah tegangan. Kesalahan lain adalah memakai satuan menit tanpa mengubahnya ke sekon atau menganggap hambatan bergantung pada tegangan. Pada soal, tentukan dulu besaran yang diketahui, gambar rangkaian, lalu gunakan V = IR secara konsisten. Hukum Ohm berlaku untuk komponen ohmik; lampu pijar dapat berubah hambatannya saat suhu naik.",
      contohSoal: {
        soal:
          "Muatan sebesar 180 C mengalir melalui sebuah penghantar selama 2 menit. Hitung kuat arus yang mengalir, lalu tentukan tegangan pada hambatan 20 Ω yang dilaluinya.",
        jawaban: "I = 1,5 A dan V = 30 V.",
        pembahasan:
          "Waktu 2 menit = 120 s sehingga I = Q/t = 180/120 = 1,5 A. Hukum Ohm memberi V = I × R = 1,5 × 20 = 30 V. Jebakan: memakai t = 2 sekon atau menganggap arus berkurang setelah melewati hambatan.",
      },
    },
    "Rangkaian seri dan paralel": {
      detail:
        "Pada rangkaian seri, komponen disusun berurutan sehingga arus yang mengalir sama di setiap komponen: I = I₁ = I₂, hambatan total R_s = R₁ + R₂ + …, dan tegangan total merupakan jumlah tegangan tiap komponen, V = V₁ + V₂. Pada rangkaian paralel, komponen bercabang sehingga tegangan sama di setiap cabang, V = V₁ = V₂, arus total merupakan jumlah arus cabang, dan kebalikan hambatan total adalah jumlah kebalikan hambatan: 1/R_p = 1/R₁ + 1/R₂ + …\n\nUntuk dua hambatan paralel berlaku R_p = (R₁ × R₂)/(R₁ + R₂). Kesalahan umum adalah menjumlahkan hambatan paralel secara langsung, menganggap arus total sama dengan arus satu cabang, atau lupa menyelesaikan kebalikan pada akhir perhitungan. Rangkaian paralel memiliki hambatan total lebih kecil daripada hambatan terkecil sehingga arus total lebih besar. Pada soal campuran, sederhanakan bagian paralel lebih dahulu, lalu jumlahkan dengan hambatan seri. Periksa hasil dengan menghitung daya atau tegangan tiap cabang.",
      contohSoal: {
        soal:
          "Tiga hambatan masing-masing 6 Ω disusun: (a) semua seri, (b) semua paralel, (c) dua paralel lalu diseri dengan yang ketiga. Hitung hambatan pengganti setiap susunan.",
        jawaban: "(a) 18 Ω, (b) 2 Ω, (c) 9 Ω.",
        pembahasan:
          "Seri: 6 + 6 + 6 = 18 Ω. Paralel: 1/R = 1/6 + 1/6 + 1/6 = 3/6 sehingga R = 2 Ω. Campuran: dua paralel menghasilkan 3 Ω, lalu ditambah 6 Ω menjadi 9 Ω. Jebakan: menjumlahkan langsung hambatan paralel menjadi 18 Ω atau lupa membalik hasil akhir paralel.",
      },
    },
    "Energi dan daya listrik": {
      detail:
        "Daya listrik adalah laju penggunaan energi, P = V × I = I²R = V²/R, dengan satuan watt (1 W = 1 J/s). Energi listrik W = P × t; jika daya dalam watt dan waktu dalam jam, hasilnya watt-jam (Wh), dan 1 kWh = 1.000 Wh = 3,6 × 10⁶ J. Tagihan listrik dihitung dari energi dalam kWh dikalikan tarif per kWh.\n\nKesalahan umum adalah mencampur watt dengan kilowatt, memakai waktu dalam menit tanpa konversi, atau menganggap daya alat tetap sama saat tegangannya berubah. Untuk lampu yang hambatannya dianggap tetap, P berbanding lurus dengan V², sehingga penurunan tegangan menjadi setengah membuat daya menjadi seperempat. Pada soal biaya, hitung energi harian, kalikan jumlah hari, ubah ke kWh, lalu kalikan tarif. Jika beberapa alat digunakan bersamaan, jumlahkan daya untuk memperkirakan daya total dan pastikan tidak melebihi kapasitas rangkaian. Tulis satuan pada setiap langkah agar tidak keliru.",
      contohSoal: {
        soal:
          "Lampu bertuliskan 60 W/220 V dipasang pada sumber tegangan 110 V. Dengan menganggap hambatan lampu tetap, hitung daya yang benar-benar digunakan lampu.",
        jawaban: "15 W.",
        pembahasan:
          "Hambatan lampu R = V²/P = 220²/60, dan daya pada tegangan baru P' = V'²/R = P × (V'/V)². Karena tegangan menjadi setengah, daya menjadi (½)² = ¼ dari 60 W, yaitu 15 W. Jebakan: menganggap daya tetap 60 W karena tulisan pada lampu tidak berubah.",
      },
    },
    Kemagnetan: {
      detail:
        "Magnet memiliki kutub utara dan selatan; kutub sejenis tolak-menolak dan berlawanan tarik-menarik. Kutub magnet selalu berpasangan dan tidak dapat dipisahkan menjadi kutub tunggal. Medan magnet digambarkan dengan garis-garis gaya yang keluar dari kutub utara dan masuk ke kutub selatan. Arus listrik menghasilkan medan magnet (elektromagnet), dan sebaliknya perubahan medan magnet dalam kumparan dapat menginduksi gaya gerak listrik (GGL) menurut Faraday: ε = −N ΔΦ/Δt.\n\nKaidah tangan kanan membantu menentukan arah medan magnet di sekitar kawat berarus, sedangkan dinamo dan generator mengubah energi gerak menjadi energi listrik. Kesalahan umum adalah menganggap magnet dapat memisahkan kutubnya, menganggap GGL induksi bergantung pada besar fluks (bukan perubahannya), atau lupa mengalikan jumlah lilitan. Pada soal, hitung perubahan fluks ΔΦ = Φ_akhir − Φ_awal lebih dahulu, bagi dengan selang waktu, lalu kalikan jumlah lilitan; tanda negatif menunjukkan arah berlawanan menurut hukum Lenz, bukan mengurangi besar GGL.",
      contohSoal: {
        soal:
          "Sebuah kumparan memiliki 200 lilitan. Fluks magnetik yang melaluinya berubah dari 0,02 Wb menjadi 0,06 Wb dalam waktu 0,1 s. Hitung besar GGL induksi yang timbul.",
        jawaban: "80 V.",
        pembahasan:
          "Perubahan fluks ΔΦ = 0,06 − 0,02 = 0,04 Wb. GGL induksi ε = N × ΔΦ/Δt = 200 × 0,04/0,1 = 80 V. Tanda negatif hanya menunjukkan arah GGL yang berlawanan dengan perubahan fluks menurut hukum Lenz. Jebakan: memakai fluks akhir 0,06 Wb tanpa menghitung selisih atau lupa mengalikan jumlah lilitan.",
      },
    },
  },
  "sistem-organ-manusia": {
    "Organisasi dan homeostasis": {
      detail:
        "Tubuh manusia tersusun dari sel, jaringan, organ, sistem organ, dan organisme yang bekerja bersama. Homeostasis adalah upaya menjaga lingkungan internal tetap stabil, misalnya suhu tubuh sekitar 37°C, pH darah sekitar 7,4, kadar gula darah, dan tekanan osmotik. Mekanisme utamanya adalah umpan balik negatif: jika suatu nilai menyimpang, respons tubuh mengembalikannya ke kisaran normal.\n\nContohnya, saat suhu tubuh naik, pembuluh darah kulit melebar dan keringat keluar sehingga panas dilepas; saat gula darah tinggi, pankreas melepaskan insulin yang membantu sel menyerap glukosa. Umpan balik positif memperkuat perubahan dan lebih jarang, misalnya kontraksi rahim saat persalinan. Kesalahan umum adalah menganggap homeostasis berarti nilai yang benar-benar tetap, padahal nilainya berfluktuasi dalam batas sempit, atau menyebut semua respons sebagai umpan balik positif. Pada soal, identifikasi sensor, pusat pengatur, dan efektor, lalu jelaskan arah respons terhadap penyimpangan.",
      contohSoal: {
        soal:
          "Saat suhu tubuh meningkat di bawah terik matahari, tubuh berkeringat dan pembuluh darah di kulit melebar. Jelaskan bagaimana respons ini mengembalikan suhu tubuh dan sebutkan jenis umpan baliknya.",
        jawaban:
          "Keringat menguap dan menyerap panas; pembuluh melebar memperbesar pelepasan panas; umpan balik negatif.",
        pembahasan:
          "Penguapan keringat memerlukan kalor sehingga menurunkan suhu kulit, sedangkan vasodilatasi meningkatkan aliran darah ke permukaan tubuh dan pelepasan panas ke lingkungan. Kedua respons mengurangi penyimpangan suhu dari nilai normal, sehingga termasuk umpan balik negatif. Jebakan: menyebutnya umpan balik positif karena responsnya memperkuat keringat, padahal yang dilihat adalah arah perubahan suhu tubuh.",
      },
    },
    "Sistem pencernaan": {
      detail:
        "Sistem pencernaan meliputi saluran pencernaan (mulut, kerongkongan, lambung, usus halus, usus besar, rektum, anus) dan kelenjar pencernaan (kelenjar ludah, hati, pankreas). Pencernaan mekanik menghancurkan makanan menjadi bagian lebih kecil, sedangkan pencernaan kimia memecah molekul besar dengan enzim. Amilase ludah mengubah amilum menjadi maltosa; pepsin di lambung memecah protein menjadi pepton pada pH asam; tripsin dari pankreas melanjutkan pemecahan protein di usus halus; lipase memecah lemak menjadi asam lemak dan gliserol.\n\nPenyerapan zat gizi terjadi di usus halus melalui vili yang memperluas permukaan, sedangkan usus besar menyerap air dan garam mineral. Kesalahan umum adalah menempatkan tripsin di lambung, menganggap lambung menyerap sebagian besar sari makanan, atau menganggap enzim bekerja tanpa dipengaruhi pH dan suhu. Enzim memiliki pH optimum dan dapat terdenaturasi pada suhu terlalu tinggi. Pada soal, hubungkan organ, enzim, substrat, dan hasil pemecahan; sebutkan pula bahwa HCl membunuh kuman dan mengaktifkan pepsinogen menjadi pepsin.",
      contohSoal: {
        soal:
          "Pepsin bekerja optimal pada pH sekitar 2 di lambung, sedangkan tripsin bekerja optimal pada pH sekitar 8 di usus halus. Jelaskan mengapa pepsin tidak mampu bekerja dengan baik di usus halus dan enzim apa yang menggantikannya.",
        jawaban:
          "pH usus halus terlalu basa sehingga pepsin tidak aktif; tripsin menggantikannya.",
        pembahasan:
          "Enzim memiliki pH optimum; perubahan pH di luar rentang itu mengubah struktur sisi aktif sehingga aktivitas enzim menurun. Di usus halus, pH netral hingga basa menonaktifkan pepsin, sedangkan tripsin dari pankreas bekerja memecah protein menjadi peptida lebih kecil. Jebakan: menganggap pepsin rusak karena suhu atau mengira protein tidak dicerna sama sekali di usus halus.",
      },
    },
    "Sistem peredaran darah": {
      detail:
        "Jantung manusia memiliki empat ruang: serambi kanan dan kiri serta bilik kanan dan kiri. Darah dari seluruh tubuh yang miskin oksigen masuk ke serambi kanan melalui vena cava, dipompa bilik kanan ke paru-paru melalui arteri pulmonalis, lalu kembali kaya oksigen melalui vena pulmonalis ke serambi kiri dan dipompa bilik kiri ke seluruh tubuh melalui aorta. Sirkulasi paru-paru disebut sirkulasi pulmonal, sedangkan sirkulasi tubuh disebut sirkulasi sistemik.\n\nArteri membawa darah keluar jantung dengan dinding tebal dan elastis; vena membawa darah kembali ke jantung dan memiliki katup; kapiler berdinding tipis untuk pertukaran zat. Kesalahan umum adalah menganggap semua arteri membawa darah kaya oksigen, padahal arteri pulmonalis miskin oksigen, atau menganggap darah dari paru-paru masuk serambi kanan. Pada soal jalur darah, sebutkan ruang, pembuluh, dan katup secara berurutan. Bilik kiri berotot paling tebal karena harus memompa darah ke seluruh tubuh dengan tekanan tinggi.",
      contohSoal: {
        soal:
          "Lacak jalur darah dari vena cava inferior hingga aorta, dengan menyebutkan ruang jantung dan pembuluh yang dilalui.",
        jawaban:
          "Serambi kanan → bilik kanan → arteri pulmonalis → paru-paru → vena pulmonalis → serambi kiri → bilik kiri → aorta.",
        pembahasan:
          "Darah miskin oksigen dari tubuh masuk serambi kanan, dipompa bilik kanan ke paru-paru melalui arteri pulmonalis. Setelah pertukaran gas, darah kaya oksigen kembali melalui vena pulmonalis ke serambi kiri dan dipompa bilik kiri ke aorta. Jebakan: memasukkan darah dari paru-paru ke serambi kanan atau menukar arteri pulmonalis dengan vena pulmonalis.",
      },
    },
    "Pernapasan dan ekskresi": {
      detail:
        "Pernapasan meliputi pertukaran gas di paru-paru dan respirasi seluler di jaringan. Saat inspirasi, diafragma berkontraksi dan turun, otot antartulang rusuk mengangkat tulang rusuk sehingga rongga dada membesar dan tekanan udara menurun; udara masuk. Saat ekspirasi, otot berelaksasi, rongga dada mengecil, dan udara keluar. Pertukaran O₂ dan CO₂ terjadi di alveolus secara difusi karena perbedaan tekanan parsial. Kapasitas vital = volume tidal + cadangan inspirasi + cadangan ekspirasi, sedangkan kapasitas total paru = kapasitas vital + volume residu.\n\nGinjal menyaring darah di glomerulus (filtrasi), mereabsorpsi zat berguna seperti glukosa dan air di tubulus, lalu mengeluarkan sisa sebagai urine. Kesalahan umum adalah menganggap inspirasi terjadi karena paru-paru menarik udara sendiri, memasukkan volume residu ke kapasitas vital, atau menganggap semua zat yang difiltrasi dibuang. Pada soal volume paru, jumlahkan hanya komponen yang diminta dan perhatikan satuan; pada soal ginjal, bedakan filtrasi, reabsorpsi, dan augmentasi.",
      contohSoal: {
        soal:
          "Volume tidal 500 mL, volume cadangan inspirasi 2.500 mL, volume cadangan ekspirasi 1.000 mL, dan volume residu 1.200 mL. Hitung kapasitas vital dan kapasitas total paru.",
        jawaban: "Kapasitas vital 4.000 mL; kapasitas total 5.200 mL.",
        pembahasan:
          "Kapasitas vital = volume tidal + cadangan inspirasi + cadangan ekspirasi = 500 + 2.500 + 1.000 = 4.000 mL. Kapasitas total = kapasitas vital + volume residu = 4.000 + 1.200 = 5.200 mL. Jebakan: memasukkan volume residu ke dalam kapasitas vital atau menjumlahkan semua volume dua kali.",
      },
    },
    "Saraf dan hormon": {
      detail:
        "Sistem saraf tersusun dari neuron yang menghantarkan impuls listrik. Neuron memiliki dendrit yang menerima rangsang, badan sel, dan akson yang meneruskan impuls; antarneuron berhubungan melalui sinapsis dengan bantuan neurotransmiter. Sistem saraf pusat terdiri atas otak dan sumsum tulang belakang, sedangkan sistem saraf tepi menghubungkan pusat dengan reseptor dan efektor.\n\nGerak refleks berjalan melalui jalur reseptor → saraf sensorik → sumsum tulang belakang → saraf motorik → efektor, sehingga respons terjadi sebelum kesadaran di otak. Hormon bekerja melalui darah, lebih lambat, tetapi efeknya dapat lebih lama dan menyebar ke banyak organ; contohnya insulin menurunkan gula darah, adrenalin meningkatkan denyut jantung saat stres, dan ADH meningkatkan reabsorpsi air di ginjal. Kesalahan umum adalah menganggap refleks pusatnya otak, menyebut hormon bekerja lebih cepat daripada saraf, atau menganggap satu hormon hanya memengaruhi satu organ. Pada soal, bandingkan kecepatan, jalur, dan lama kerja kedua sistem.",
      contohSoal: {
        soal:
          "Seorang siswa menyentuh panci panas dan segera menarik tangannya sebelum menyadari rasa panas. Jelaskan jalur impuls yang terjadi dan mengapa respons berlangsung sangat cepat.",
        jawaban:
          "Reseptor → saraf sensorik → sumsum tulang belakang → saraf motorik → efektor; respons tidak menunggu pengolahan sadar di otak.",
        pembahasan:
          "Gerak refleks melewati pusat refleks di sumsum tulang belakang sehingga impuls tidak perlu menunggu keputusan otak. Impuls menuju otak tetap dikirim, tetapi kesadaran baru terbentuk setelah gerakan terjadi. Jebakan: menganggap otak adalah pusat gerak refleks atau menyebut jalur motorik lebih dahulu daripada sensorik.",
      },
    },
  },
};
