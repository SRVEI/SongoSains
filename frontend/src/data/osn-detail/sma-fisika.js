export const detailSmaFisika = {
  mekanika: {
    Kinematika: {
      detail:
        "Kinematika membahas gerak tanpa meninjau penyebabnya, dengan besaran utama posisi (x), perpindahan (Δx), kecepatan (v), dan percepatan (a). Untuk percepatan konstan berlaku v = v₀ + at, s = v₀t + ½at², dan v² = v₀² + 2as; ketiganya hanya sahih bila a tetap, sehingga soal dengan gaya berubah harus dipecah per selang. Satuan SI: m, m/s, dan m/s². Kesalahan umum adalah mencampur tanda arah (misalnya memakai g = +10 m/s² saat benda naik), memakai jarak alih-alih perpindahan, atau menganggap kecepatan nol berarti percepatan nol — di titik tertinggi pelemparan vertikal v = 0 tetapi a tetap g. Strategi OSN: tetapkan sumbu positif dan titik acuan lebih dahulu, tulis besaran yang diketahui lengkap dengan tanda, lalu pilih persamaan yang tidak memuat besaran yang tidak diminta; untuk gerak parabola, pisahkan arah horizontal (kecepatan tetap) dan vertikal (a = −g).\n\nGrafik juga sering diuji: gradien grafik x–t adalah kecepatan, gradien v–t adalah percepatan, dan luas di bawah grafik v–t adalah perpindahan. Pada gerak relatif, kecepatan benda terhadap pengamat adalah selisih vektor kecepatan keduanya, sehingga arah harus dijumlahkan secara vektor, bukan skalar.",
      contohSoal: {
        soal: "Sebuah bola dilempar vertikal ke atas dari permukaan tanah dengan kecepatan awal 20 m/s. Jika g = 10 m/s² dan hambatan udara diabaikan, tentukan tinggi maksimum bola serta selang waktu total sampai bola kembali menyentuh tanah.",
        jawaban: "Tinggi maksimum 20 m dan waktu total 4 s.",
        pembahasan:
          "Di titik tertinggi v = 0, sehingga 0 = v₀² − 2gh memberi h = v₀²/(2g) = 400/20 = 20 m. Waktu naik t = v₀/g = 2 s, dan karena lintasan simetris waktu turun sama besar sehingga total 4 s. Jebakan umum adalah memakai h = v₀²/g (lupa faktor 2) atau menjumlahkan waktu dengan tanda g yang berbeda.",
      },
    },
    "Hukum Newton": {
      detail:
        "Hukum Newton menghubungkan gaya total dengan perubahan gerak: ΣF = ma (hukum II), sedangkan hukum I menyatakan benda tetap diam atau bergerak lurus beraturan bila ΣF = 0, dan hukum III menyatakan pasangan aksi–reaksi sama besar, berlawanan arah, serta bekerja pada dua benda berbeda sehingga tidak saling menghapus. Gaya adalah besaran vektor bersatuan newton (N = kg·m/s²); resultan harus dijumlahkan secara vektor, bukan aritmetika biasa. Kesalahan klasik: memasukkan gaya aksi dan reaksi pada satu diagram gaya bebas, menganggap gaya normal selalu sama dengan berat (salah saat ada percepatan vertikal atau bidang miring), serta lupa bahwa tegangan tali pada katrol ideal sama di kedua sisi tetapi berbeda bila katrol bermassa.\n\nStrategi OSN: gambar diagram gaya bebas untuk setiap benda secara terpisah, pilih sumbu sejajar percepatan, tulis ΣF = ma per benda, lalu selesaikan sistem persamaan; untuk sistem terhubung, percepatan semua benda sama besar bila tali tidak mulur. Pada bidang miring tanpa gesekan, komponen berat sejajar bidang mg sin θ dan tegak lurus mg cos θ, sehingga a = g sin θ dan N = mg cos θ.",
      contohSoal: {
        soal: "Balok A bermassa 3 kg dan balok B bermassa 2 kg dihubungkan tali ringan di atas lantai licin. Gaya mendatar 10 N dikerjakan pada balok A sehingga sistem bergerak. Tentukan percepatan sistem dan tegangan tali.",
        jawaban: "Percepatan 2 m/s² dan tegangan tali 4 N.",
        pembahasan:
          "Karena tali tidak mulur, kedua balok memiliki percepatan sama: a = F/(m_A + m_B) = 10/5 = 2 m/s². Tinjau balok B yang hanya ditarik tali: T = m_B a = 2 × 2 = 4 N. Jebakan umum adalah menganggap T = F = 10 N, padahal gaya tersebut harus mempercepat kedua balok.",
      },
    },
    "Energi mekanik": {
      detail:
        "Energi mekanik adalah jumlah energi kinetik Ek = ½mv² dan energi potensial Ep = mgh (atau ½kx² untuk pegas). Bila hanya gaya konservatif yang bekerja, Em = Ek + Ep tetap, sehingga perubahan ketinggian dapat langsung dikonversi menjadi kecepatan. Gaya nonkonservatif seperti gesekan dan gaya luar mengubah energi mekanik: W_nc = ΔEm, dan pada gesekan energi itu berubah menjadi energi termal sebesar f·s. Satuan energi adalah joule (J). Kesalahan umum: memakai kekekalan energi mekanik padahal ada gesekan, salah memilih titik acuan ketinggian sehingga tanda Ep keliru, atau mengira energi kinetik bergantung pada arah kecepatan padahal bergantung pada v² sehingga selalu positif.\n\nStrategi OSN: pilih titik acuan terendah agar Ep minimal nol, bandingkan dua keadaan (awal dan akhir) alih-alih menelusuri gaya sepanjang lintasan, dan periksa apakah ada usaha luar atau gesekan. Untuk lintasan melengkung tanpa gesekan, kekekalan energi lebih cepat daripada analisis gaya, sedangkan syarat benda tetap menempel pada loop adalah N ≥ 0 yang setara dengan v² ≥ gR di titik tertinggi.",
      contohSoal: {
        soal: "Balok 2 kg meluncur dari keadaan diam di puncak bidang miring setinggi 5 m. Sepanjang lintasan, gesekan melakukan usaha −20 J. Dengan g = 10 m/s², tentukan kecepatan balok di dasar bidang.",
        jawaban: "≈ 8,9 m/s.",
        pembahasan:
          "Energi potensial awal mgh = 2 × 10 × 5 = 100 J dan energi kinetik awal nol. Usaha gesekan −20 J mengurangi energi mekanik, sehingga Ek di dasar = 100 − 20 = 80 J. Maka v = √(2Ek/m) = √(160/2) = √80 ≈ 8,9 m/s. Jebakan: mengabaikan gesekan akan memberi v = 10 m/s.",
      },
    },
    "Momentum dan tumbukan": {
      detail:
        "Momentum linear p = mv (kg·m/s) adalah besaran vektor, dan impuls I = FΔt sama dengan perubahan momentum. Pada sistem terisolasi (resultan gaya luar nol) momentum total kekal: m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'. Koefisien restitusi e = −(v₂' − v₁')/(v₂ − v₁) membedakan tumbukan: e = 1 lenting sempurna (energi kinetik kekal), 0 < e < 1 lenting sebagian, dan e = 0 tidak lenting sama sekali (benda menyatu, energi kinetik berkurang maksimum). Kesalahan umum: lupa memberi tanda negatif pada kecepatan yang berlawanan arah, memakai kekekalan energi kinetik pada tumbukan tidak lenting, atau mengira momentum hanya kekal pada tumbukan lenting.\n\nStrategi OSN: tetapkan arah positif, tulis momentum sebelum dan sesudah untuk satu sumbu, lalu gunakan persamaan tambahan (e atau kekekalan energi) bila variabel tak diketahui lebih dari satu. Pada ledakan atau pecahan, momentum total tetap nol bila sistem awalnya diam, dan energi kinetik justru bertambah dari energi kimia/internal.",
      contohSoal: {
        soal: "Bola 2 kg bergerak 6 m/s menumbuk bola 4 kg yang diam. Keduanya menempel setelah tumbukan. Tentukan kecepatan bersama dan energi kinetik yang hilang.",
        jawaban: "Kecepatan 2 m/s dan energi hilang 24 J.",
        pembahasan:
          "Momentum kekal: 2 × 6 = (2 + 4)v', sehingga v' = 12/6 = 2 m/s. Energi awal ½ × 2 × 36 = 36 J, energi akhir ½ × 6 × 4 = 12 J, jadi hilang 24 J menjadi panas dan deformasi. Jebakan: memakai kekekalan energi kinetik pada tumbukan tidak lenting akan memberi hasil yang salah.",
      },
    },
    "Gerak melingkar": {
      detail:
        "Pada gerak melingkar, kelajuan v dan jari-jari R menentukan percepatan sentripetal a_s = v²/R = ω²R yang selalu menuju pusat, sedangkan kecepatan linear selalu menyinggung lintasan sehingga keduanya tegak lurus. Gaya sentripetal bukan jenis gaya baru, melainkan resultan gaya nyata (tegangan, gesekan, gravitasi, gaya normal) yang berperan sebagai penunjuk pusat: ΣF_radial = mv²/R. Besaran sudut memakai radian: ω = 2π/T = 2πf dan v = ωR. Kesalahan umum: menambahkan gaya sentripetal sebagai gaya tambahan pada diagram, menganggap gaya sentrifugal nyata pada kerangka inersia, atau lupa bahwa pada ayunan tegangan berubah sepanjang lintasan karena sebagian menopang berat.\n\nStrategi OSN: tentukan pusat lingkaran, uraikan gaya pada arah radial dan tangensial, lalu terapkan ΣF_radial = mv²/R; pada titik tertinggi loop, tegangan dapat nol sehingga mg saja yang menjadi gaya sentripetal. Untuk tikungan dengan gesekan, v_max = √(μ_s gR), dan untuk tikungan miring tanpa gesekan berlaku tan θ = v²/(gR).",
      contohSoal: {
        soal: "Mobil bermassa 1000 kg melewati tikungan datar berjari-jari 50 m. Jika koefisien gesek statis antara ban dan jalan 0,5 serta g = 10 m/s², tentukan kelajuan maksimum mobil agar tidak tergelincir.",
        jawaban: "≈ 15,8 m/s (sekitar 57 km/jam).",
        pembahasan:
          "Gaya gesek statis maksimum f = μ_s N = μ_s mg berperan sebagai gaya sentripetal: μ_s mg = mv²/R, sehingga v = √(μ_s gR) = √(0,5 × 10 × 50) = √250 ≈ 15,8 m/s. Massa mobil saling menghapus, jadi tidak memengaruhi hasil. Jebakan: lupa menarik akar atau menganggap kelajuan maksimum bergantung pada massa.",
      },
    },
  },
  elektromagnetisme: {
    "Medan listrik dan hukum Coulomb": {
      detail:
        "Hukum Coulomb menyatakan gaya antara dua muatan titik F = k|q₁q₂|/r² dengan k ≈ 9 × 10⁹ N·m²/C², berbanding terbalik dengan kuadrat jarak dan bekerja sepanjang garis penghubung. Medan listrik E = F/q₀ = kq/r² adalah besaran vektor; resultan medan di suatu titik dijumlahkan secara vektor, sehingga arah (menjauhi muatan positif, menuju muatan negatif) wajib diperhatikan. Satuan E adalah N/C atau V/m dan muatan dinyatakan dalam coulomb (1 μC = 10⁻⁶ C). Kesalahan umum: menjumlahkan besar medan secara aljabar tanpa memperhatikan arah, lupa mengkuadratkan jarak, memakai jarak dalam cm tanpa konversi, atau menganggap medan nol selalu berada di tengah dua muatan padahal untuk muatan berbeda tanda titik itu berada di luar segmen.\n\nStrategi OSN: gambar arah medan dari setiap muatan di titik tinjau, uraikan menjadi komponen, lalu jumlahkan; untuk mencari titik medan nol, samakan besar medan dan selesaikan persamaan jarak dengan mempertimbangkan letak titik. Prinsip superposisi juga berlaku untuk distribusi muatan kontinu melalui integrasi.",
      contohSoal: {
        soal: "Muatan +4 μC dan −1 μC terpisah 0,3 m. Tentukan letak titik (selain tak berhingga) yang medan listrik totalnya nol.",
        jawaban: "0,3 m dari muatan −1 μC pada sisi yang membelakangi muatan +4 μC.",
        pembahasan:
          "Karena muatan berbeda tanda, medan keduanya searah di antara kedua muatan dan baru berlawanan di luar segmen, yaitu di sisi muatan yang magnitudonya lebih kecil. Misalkan x jarak dari −1 μC, maka k(4 μC)/(x + 0,3)² = k(1 μC)/x², sehingga 2x = x + 0,3 dan x = 0,3 m. Jebakan: menempatkan titik nol di tengah atau di sisi muatan besar.",
      },
    },
    "Rangkaian arus searah": {
      detail:
        "Pada rangkaian arus searah, hukum Ohm V = IR menghubungkan tegangan, arus, dan hambatan (Ω). Hambatan seri dijumlahkan R_s = R₁ + R₂ + …, sedangkan paralel dijumlahkan kebalikannya 1/R_p = 1/R₁ + 1/R₂ + …, sehingga hambatan pengganti paralel selalu lebih kecil dari hambatan terkecil. Daya listrik P = VI = I²R = V²/R. Hukum Kirchhoff I (simpul) menyatakan jumlah arus masuk sama dengan arus keluar, dan hukum II (loop) menyatakan jumlah aljabar beda potensial dalam loop tertutup nol. Kesalahan umum: menjumlahkan hambatan paralel secara langsung, mengabaikan hambatan dalam sumber sehingga tegangan jepit V = ε − Ir, atau salah tanda saat menyusuri loop.\n\nStrategi OSN: sederhanakan rangkaian bertahap dari cabang paling dalam, tetapkan arah arus tebakan (hasil negatif berarti arah berlawanan), dan gunakan hukum Kirchhoff bila rangkaian tidak dapat direduksi menjadi seri–paralel, misalnya jembatan Wheatstone. Periksa keseimbangan daya: daya sumber sama dengan daya terdisipasi ditambah daya pengisian baterai.",
      contohSoal: {
        soal: "Baterai dengan GGL 12 V dan hambatan dalam 1 Ω dihubungkan ke resistor 5 Ω. Tentukan kuat arus, tegangan jepit baterai, dan daya yang terdisipasi pada resistor luar.",
        jawaban: "Arus 2 A, tegangan jepit 10 V, dan daya luar 20 W.",
        pembahasan:
          "Arus total I = ε/(R + r) = 12/(5 + 1) = 2 A. Tegangan jepit V = ε − Ir = 12 − 2 × 1 = 10 V, yang sama dengan IR = 2 × 5. Daya pada resistor luar P = I²R = 4 × 5 = 20 W. Jebakan: memakai V = 12 V untuk menghitung daya luar, padahal sebagian tegangan jatuh pada hambatan dalam.",
      },
    },
    "Medan magnet dan gaya Lorentz": {
      detail:
        "Muatan bergerak dalam medan magnet mengalami gaya Lorentz F = qvB sin θ, dengan θ sudut antara v dan B; gaya bernilai nol bila v sejajar B dan maksimum bila tegak lurus. Arah gaya ditentukan kaidah tangan kanan (v × B untuk muatan positif, dibalik untuk muatan negatif) dan selalu tegak lurus v maupun B, sehingga tidak mengubah kelajuan, hanya arah gerak. Pada kawat berarus F = BIL sin θ. Karena gaya sentripetal disediakan gaya magnet, muatan yang masuk tegak lurus medan seragam bergerak melingkar dengan r = mv/(|q|B) dan periode T = 2πm/(|q|B) yang tidak bergantung kelajuan. Kesalahan umum: memakai aturan tangan kanan untuk muatan negatif tanpa membalik arah, menganggap gaya magnet melakukan usaha (usaha selalu nol karena F ⊥ v), atau lupa satuan tesla (T = N/(A·m)).\n\nStrategi OSN: tentukan bidang gerak dari arah v dan B, gambar lintasan, lalu gunakan kesetaraan qvB = mv²/r. Untuk partikel yang dipercepat beda potensial V lebih dahulu, gabungkan qV = ½mv² dengan rumus jari-jari untuk memperoleh r = (1/B)√(2mV/q).",
      contohSoal: {
        soal: "Proton (q = 1,6 × 10⁻¹⁹ C, m = 1,67 × 10⁻²⁷ kg) bergerak dengan kelajuan 2 × 10⁶ m/s tegak lurus medan magnet 0,5 T. Tentukan jari-jari lintasan lingkaran proton.",
        jawaban: "≈ 4,2 cm.",
        pembahasan:
          "Gaya magnet menjadi gaya sentripetal: qvB = mv²/r, sehingga r = mv/(qB) = (1,67 × 10⁻²⁷ × 2 × 10⁶)/(1,6 × 10⁻¹⁹ × 0,5) = 3,34 × 10⁻²¹ / 8,0 × 10⁻²⁰ ≈ 4,2 × 10⁻² m. Jebakan: memakai massa elektron atau lupa bahwa kelajuan tidak berubah sehingga energi kinetik tetap.",
      },
    },
    "Induksi elektromagnetik": {
      detail:
        "Hukum Faraday menyatakan gaya gerak listrik induksi ε = −N dΦ/dt, dengan fluks magnetik Φ = BA cos θ (satuan weber, Wb). Tanda negatif menyatakan hukum Lenz: arus induksi selalu menentang perubahan fluks penyebabnya, sehingga menaikkan B menghasilkan arus yang medannya berlawanan arah. GGL juga muncul pada batang yang bergerak memotong medan, ε = Bℓv, dan pada kumparan berputar ε = NBAω sin ωt. Kesalahan umum: memakai fluks bukan laju perubahan fluks, lupa mengalikan jumlah lilitan N, mengabaikan sudut antara B dan normal bidang, atau salah menerapkan arah Lenz sehingga tanda GGL terbalik.\n\nStrategi OSN: hitung fluks awal dan akhir, bagi selisihnya dengan selang waktu, lalu tentukan arah arus dengan aturan tangan kanan dan hukum Lenz; bila rangkaian memiliki hambatan R, arus induksi I = ε/R dan gaya penahan pada batang adalah F = B²ℓ²v/R. Pada kumparan berputar, GGL maksimum terjadi saat bidang kumparan sejajar medan (fluks nol tetapi laju perubahannya maksimum).",
      contohSoal: {
        soal: "Kumparan 200 lilitan dengan luas 0,01 m² berada tegak lurus medan magnet yang berubah dari 0,2 T menjadi 0,6 T dalam 0,1 s. Tentukan besar GGL induksi rata-rata.",
        jawaban: "8 V.",
        pembahasan:
          "Perubahan fluks tiap lilitan ΔΦ = ΔB × A = (0,6 − 0,2) × 0,01 = 4 × 10⁻³ Wb. Maka |ε| = N ΔΦ/Δt = 200 × 4 × 10⁻³/0,1 = 8 V. Jebakan: lupa faktor N atau memakai selisih waktu 0,1 s sebagai pembagi fluks total tanpa membaginya dengan waktu.",
      },
    },
    "Kapasitor dan energi medan": {
      detail:
        "Kapasitor menyimpan muatan Q = CV dengan C bersatuan farad (F); untuk kapasitor pelat sejajar C = ε₀A/d, sehingga kapasitansi bertambah bila luas pelat diperbesar atau jarak dirapatkan. Energi tersimpan U = ½CV² = ½QV = Q²/(2C), dan rapat energi medan listriknya u = ½ε₀E². Pada susunan seri, muatan setiap kapasitor sama dan 1/C_s = Σ1/Cᵢ; pada paralel, tegangan sama dan C_p = ΣCᵢ. Saat kapasitor terisolasi dihubungkan ke kapasitor lain, muatan total kekal tetapi energi total berkurang (hilang sebagai panas pada kawat), sedangkan bila tetap terhubung ke sumber, tegangan yang kekal. Kesalahan umum: menganggap energi selalu kekal pada penggabungan kapasitor, atau tertukar antara aturan seri dan paralel.\n\nStrategi OSN: identifikasi besaran yang kekal (Q total bila terisolasi, V bila terhubung sumber), hitung kapasitansi pengganti, lalu tentukan energi awal dan akhir. Pada rangkaian RC, pengisian mengikuti q = Q_max(1 − e^(−t/RC)) dengan konstanta waktu τ = RC.",
      contohSoal: {
        soal: "Kapasitor 4 μF dimuati hingga 100 V, lalu dilepas dari sumber dan dihubungkan paralel dengan kapasitor 6 μF yang kosong. Tentukan tegangan akhir dan energi yang hilang.",
        jawaban: "Tegangan akhir 40 V dan energi hilang 12 mJ.",
        pembahasan:
          "Muatan awal Q = CV = 4 μF × 100 V = 400 μC dan kekal karena sistem terisolasi. Kapasitansi total paralel 10 μF, sehingga V' = Q_total/C_total = 400/10 = 40 V. Energi awal ½ × 4 × 10⁻⁶ × 10⁴ = 0,02 J, energi akhir ½ × 10 × 10⁻⁶ × 1600 = 0,008 J, jadi hilang 0,012 J = 12 mJ. Jebakan: menganggap energi kekal sehingga tegangan tetap 100 V.",
      },
    },
  },
  termodinamika: {
    "Gas ideal": {
      detail:
        "Gas ideal dimodelkan sebagai partikel titik yang tidak berinteraksi kecuali saat tumbukan, sehingga memenuhi PV = nRT dengan R = 8,314 J/(mol·K) dan T dalam kelvin. Bentuk alternatifnya PV = NkT dengan k = 1,38 × 10⁻²³ J/K dan N jumlah molekul. Energi dalam gas ideal hanya bergantung pada suhu: U = (3/2)nRT untuk monoatomik dan (5/2)nRT untuk diatomik pada suhu sedang. Tekanan juga dapat ditafsirkan secara kinetik: P = (1/3)ρ⟨v²⟩, sehingga suhu sebanding dengan energi kinetik rata-rata translasi per molekul. Kesalahan umum: memakai suhu celsius langsung pada PV = nRT, mencampur satuan liter dengan R dalam J/(mol·K) tanpa konversi (1 L = 10⁻³ m³), atau menganggap energi dalam bergantung pada volume.\n\nStrategi OSN: selalu ubah suhu ke kelvin dan volume ke m³, tentukan derajat kebebasan sesuai jenis gas, dan gunakan perbandingan P₁V₁/T₁ = P₂V₂/T₂ untuk gas tertutup bermassa tetap. Pada campuran gas, gunakan jumlah mol total dan tekanan parsial masing-masing komponen.",
      contohSoal: {
        soal: "Sebanyak 0,5 mol gas ideal berada pada suhu 27 °C dalam wadah bervolume 10 L. Tentukan tekanan gas tersebut.",
        jawaban: "≈ 1,25 × 10⁵ Pa.",
        pembahasan:
          "Suhu harus diubah ke kelvin: T = 27 + 273 = 300 K, dan volume 10 L = 10⁻² m³. Maka P = nRT/V = (0,5 × 8,314 × 300)/10⁻² ≈ 1,25 × 10⁵ Pa. Jebakan paling umum adalah memakai 27 K atau lupa mengonversi liter ke meter kubik, yang akan menggeser hasil beberapa orde.",
      },
    },
    "Hukum pertama termodinamika": {
      detail:
        "Hukum pertama termodinamika adalah pernyataan kekekalan energi: ΔU = Q − W, dengan Q kalor yang masuk ke sistem dan W kerja yang dilakukan sistem terhadap lingkungan. Untuk proses kuasistatik, W = ∫P dV, sehingga kerja positif saat gas memuai dan negatif saat dimampatkan; pada volume tetap W = 0 sehingga ΔU = Q. Energi dalam U adalah fungsi keadaan, sehingga ΔU hanya bergantung pada keadaan awal dan akhir, tidak pada lintasan, sedangkan Q dan W bergantung lintasan. Kesalahan umum: tertukar tanda W (konvensi lain memakai ΔU = Q + W), memakai Q = mcΔT untuk gas tanpa memperhatikan prosesnya, atau menganggap Q nol pada proses isotermal padahal Q = W.\n\nStrategi OSN: tetapkan konvensi tanda secara eksplisit di awal, tentukan prosesnya (isokorik, isobarik, isotermal, adiabatik), lalu hitung dua dari tiga besaran. Untuk gas monoatomik C_V = (3/2)R dan C_P = (5/2)R; hubungan Mayer C_P − C_V = R dan γ = C_P/C_V sangat membantu pada proses adiabatik.",
      contohSoal: {
        soal: "Gas monoatomik menyerap 500 J kalor dan melakukan kerja 200 J terhadap lingkungan. Jika jumlah gas 0,5 mol, tentukan perubahan energi dalam dan perubahan suhunya.",
        jawaban: "ΔU = 300 J dan ΔT ≈ 48 K.",
        pembahasan:
          "Dengan konvensi ΔU = Q − W, diperoleh ΔU = 500 − 200 = 300 J. Untuk gas monoatomik ΔU = (3/2)nRΔT, sehingga ΔT = 2ΔU/(3nR) = 600/(3 × 0,5 × 8,314) ≈ 48 K. Jebakan: memakai ΔU = Q + W atau rumus kapasitas kalor diatomik.",
      },
    },
    "Proses termodinamika": {
      detail:
        "Proses termodinamika dibedakan oleh besaran yang dijaga tetap: isotermal (T tetap, ΔU = 0, W = nRT ln(V₂/V₁)), isobarik (P tetap, W = PΔV = nRΔT, Q = nC_PΔT), isokorik (V tetap, W = 0, Q = nC_VΔT), dan adiabatik (Q = 0, PV^γ tetap, W = −ΔU = nC_V(T₁ − T₂)). Pada diagram P–V, kerja adalah luas di bawah kurva, sehingga siklus searah jarum jam menghasilkan kerja neto positif. Kesalahan umum: memakai rumus isotermal untuk proses adiabatik, lupa bahwa kurva adiabatik lebih curam daripada isotermal, atau menghitung kerja dengan tekanan akhir padahal tekanan berubah.\n\nStrategi OSN: identifikasi proses dari kalimat soal, gambar sketsa P–V untuk melihat tanda kerja, dan gunakan kombinasi hukum pertama serta persamaan gas ideal. Pada siklus, efisiensi dihitung dari W_neto/Q_masuk, dengan Q_masuk hanya menjumlahkan kalor yang masuk, bukan yang keluar.",
      contohSoal: {
        soal: "Dua mol gas monoatomik dipanaskan pada tekanan tetap dari 300 K hingga 400 K. Tentukan kerja yang dilakukan gas dan kalor yang diserap.",
        jawaban: "W ≈ 1,66 kJ dan Q ≈ 4,16 kJ.",
        pembahasan:
          "Pada tekanan tetap W = nRΔT = 2 × 8,314 × 100 ≈ 1,66 × 10³ J. Kalor isobarik Q = nC_PΔT dengan C_P = (5/2)R untuk monoatomik, sehingga Q = 2 × 2,5 × 8,314 × 100 ≈ 4,16 × 10³ J. Periksa dengan ΔU = Q − W ≈ 2,49 kJ yang sama dengan (3/2)nRΔT. Jebakan: memakai C_V sehingga Q = W dan ΔU salah.",
      },
    },
    "Mesin kalor dan efisiensi": {
      detail:
        "Mesin kalor mengambil kalor Q_h dari reservoir panas, mengubah sebagian menjadi kerja W, dan membuang Q_c ke reservoir dingin, dengan W = Q_h − Q_c. Efisiensinya η = W/Q_h = 1 − Q_c/Q_h, dan untuk mesin Carnot yang bekerja reversibel antara T_h dan T_c berlaku η_Carnot = 1 − T_c/T_h dengan suhu dalam kelvin. Tidak ada mesin yang efisiensinya melampaui batas Carnot (teorema Carnot), dan η = 1 hanya mungkin bila T_c = 0 K yang tak tercapai. Koefisien daya guna mesin pendingin didefinisikan COP = Q_c/W. Kesalahan umum: memakai suhu celsius, memakai Q_c sebagai pembagi, atau menganggap mesin nyata dapat mencapai efisiensi Carnot.\n\nStrategi OSN: gambar diagram aliran energi, tentukan reservoir panas dan dingin dengan benar (jangan tertukar), lalu hitung η atau COP. Bila mesin digabungkan seri dengan mesin lain, kalor buangan mesin pertama menjadi masukan mesin kedua, sehingga efisiensi total harus dihitung dari keseluruhan aliran energi.",
      contohSoal: {
        soal: "Mesin Carnot bekerja antara reservoir 500 K dan 300 K serta menyerap 2000 J kalor dari reservoir panas setiap siklus. Tentukan kerja yang dihasilkan dan kalor yang dibuang setiap siklus.",
        jawaban: "W = 800 J dan Q_c = 1200 J.",
        pembahasan:
          "Efisiensi Carnot η = 1 − T_c/T_h = 1 − 300/500 = 0,4. Maka W = ηQ_h = 0,4 × 2000 = 800 J, dan Q_c = Q_h − W = 1200 J. Cara lain: Q_c/Q_h = T_c/T_h = 0,6 sehingga Q_c = 1200 J. Jebakan: memakai suhu celsius atau menukar posisi T_h dan T_c sehingga efisiensi terhitung 0,6.",
      },
    },
    "Entropi dan arah proses": {
      detail:
        "Entropi S adalah ukuran banyaknya cara mikroskopis suatu keadaan makroskopis tercapai, dengan ΔS = ∫dQ_rev/T untuk proses reversibel dan ΔS = k ln Ω secara statistik. Hukum kedua termodinamika menyatakan entropi total sistem terisolasi tidak pernah berkurang: ΔS_total ≥ 0, dengan kesamaan hanya untuk proses reversibel. Karena itu kalor mengalir spontan dari benda panas ke dingin, dan mesin kalor tidak dapat mengubah seluruh kalor menjadi kerja. Satuan entropi adalah J/K. Kesalahan umum: menganggap entropi hanya bertambah pada sistem (padahal bisa berkurang bila lingkungan bertambah lebih banyak), memakai Q untuk proses ireversibel pada rumus ΔS = Q/T, atau lupa bahwa suhu harus dalam kelvin.\n\nStrategi OSN: hitung perubahan entropi setiap bagian secara terpisah dengan lintasan reversibel yang menghubungkan keadaan awal dan akhir, lalu jumlahkan. Untuk reservoir bersuhu tetap, ΔS = Q/T; untuk gas ideal, ΔS = nC_V ln(T₂/T₁) + nR ln(V₂/V₁). Tanda ΔS_total menunjukkan apakah proses mungkin terjadi secara spontan.",
      contohSoal: {
        soal: "Kalor 1200 J mengalir dari reservoir 400 K ke reservoir 300 K. Tentukan perubahan entropi total dan jelaskan apakah proses itu spontan.",
        jawaban: "ΔS_total = +1 J/K, sehingga proses berlangsung spontan (ireversibel).",
        pembahasan:
          "Reservoir panas kehilangan entropi ΔS_h = −1200/400 = −3 J/K, sedangkan reservoir dingin bertambah ΔS_c = +1200/300 = +4 J/K. Jumlahnya ΔS_total = +1 J/K. Karena positif, proses memenuhi hukum kedua dan berlangsung spontan; sebaliknya aliran kalor dari 300 K ke 400 K akan memberi ΔS_total = −1 J/K yang mustahil.",
      },
    },
  },
  optik: {
    "Pemantulan dan pembiasan": {
      detail:
        "Pemantulan memenuhi hukum sudut datang sama dengan sudut pantul, keduanya diukur terhadap garis normal, dan sinar datang, sinar pantul, serta normal terletak pada satu bidang. Pembiasan dijelaskan hukum Snellius n₁ sin θ₁ = n₂ sin θ₂, dengan indeks bias n = c/v; cahaya yang masuk ke medium lebih rapat (n lebih besar) dibelokkan mendekati normal dan kelajuannya berkurang. Sudut kritis hanya ada saat cahaya merambat dari medium rapat ke renggang, dengan sin θ_c = n₂/n₁, dan bila θ₁ > θ_c terjadi pemantulan total. Kesalahan umum: mengukur sudut terhadap permukaan bukan normal, menukar n₁ dan n₂, atau memakai sudut kritis pada arah dari renggang ke rapat.\n\nStrategi OSN: gambar normal di titik datang, tentukan arah pembelokan secara fisis sebelum menghitung, dan periksa apakah sudut kritis mungkin terjadi. Untuk pelat planparalel, sinar keluar sejajar sinar datang tetapi bergeser; untuk prisma, deviasi minimum terjadi saat sudut datang sama dengan sudut keluar.",
      contohSoal: {
        soal: "Cahaya datang dari udara (n = 1) ke kaca (n = 1,5) dengan sudut datang 45°. Tentukan sudut biasnya.",
        jawaban: "≈ 28,1°.",
        pembahasan:
          "Hukum Snellius: 1 × sin 45° = 1,5 × sin θ₂, sehingga sin θ₂ = 0,7071/1,5 ≈ 0,4714 dan θ₂ ≈ 28,1°. Sudut bias lebih kecil dari sudut datang karena kaca lebih rapat optik. Jebakan: memakai sin θ₂ = 1,5 × 0,7071 (menukar indeks) yang menghasilkan nilai tak mungkin lebih dari 1.",
      },
    },
    "Lensa dan cermin": {
      detail:
        "Rumus lensa tipis 1/f = 1/s + 1/s' dan perbesaran M = −s'/s (atau h'/h) berlaku untuk lensa maupun cermin dengan konvensi tanda yang konsisten. Untuk lensa cembung f positif, cekung f negatif; s positif untuk benda nyata di depan lensa; s' positif berarti bayangan nyata di sisi berlawanan lensa dan negatif berarti maya di sisi yang sama dengan benda. Cermin cekung f positif dan cembung f negatif, dengan s' positif di depan cermin (nyata). Kekuatan lensa P = 1/f dalam dioptri (f dalam meter). Kesalahan umum: salah tanda f untuk lensa cekung, menganggap bayangan maya selalu tegak tanpa memeriksa M, atau lupa bahwa bayangan nyata dapat ditangkap layar sedangkan maya tidak.\n\nStrategi OSN: tuliskan f, s, dan tanda secara eksplisit, hitung s', lalu tentukan sifat bayangan dari tanda s' dan M (M negatif = terbalik, |M| > 1 = diperbesar). Untuk susunan dua lensa, bayangan lensa pertama menjadi benda lensa kedua dengan jarak yang dihitung dari lensa kedua, dan perbesaran total adalah hasil kali perbesaran.",
      contohSoal: {
        soal: "Benda diletakkan 12 cm di depan lensa cekung dengan jarak fokus 8 cm. Tentukan jarak bayangan dan perbesarannya.",
        jawaban: "s' = −4,8 cm (bayangan maya) dan M = 0,4 (tegak, diperkecil).",
        pembahasan:
          "Dengan f = −8 cm: 1/s' = 1/f − 1/s = −1/8 − 1/12 = −(3 + 2)/24 = −5/24, sehingga s' = −4,8 cm. Tanda negatif berarti bayangan maya di sisi yang sama dengan benda. Perbesaran M = −s'/s = −(−4,8)/12 = 0,4, jadi bayangan tegak dan diperkecil. Jebakan: memakai f = +8 cm sehingga bayangan tampak nyata.",
      },
    },
    Interferensi: {
      detail:
        "Interferensi terjadi saat dua gelombang koheren (beda fase tetap) bertemu; superposisi menghasilkan terang bila sefase dan gelap bila berlawanan fase. Pada celah ganda, beda lintasan Δ = d sin θ, dengan terang untuk d sin θ = mλ dan gelap untuk d sin θ = (m + ½)λ, m = 0, 1, 2, …; jarak pita pada layar berjarak L adalah Δy = λL/d. Pada lapisan tipis, interferensi dipengaruhi pemantulan di kedua permukaan: beda fase tambahan ½λ muncul bila pemantulan terjadi dari medium lebih rapat, sehingga syarat terang pada film indeks n dengan cahaya datang hampir tegak lurus adalah 2nt = (m + ½)λ bila satu permukaan mengalami pembalikan fase. Kesalahan umum: menukar syarat terang dan gelap, lupa konversi nm ke m, atau mengabaikan pembalikan fase pada lapisan tipis.\n\nStrategi OSN: tentukan jenis interferensi (celah ganda, lapisan tipis, cincin Newton), tulis syarat dengan benar termasuk pembalikan fase, dan periksa orde m yang masuk akal (sin θ ≤ 1).",
      contohSoal: {
        soal: "Sebuah lapisan sabun dengan indeks bias 1,33 dan ketebalan 100 nm disinari cahaya putih tegak lurus. Dengan anggapan terjadi satu pembalikan fase, panjang gelombang tampak yang dipantulkan secara konstruktif adalah …",
        jawaban: "≈ 532 nm (hijau).",
        pembahasan:
          "Syarat interferensi konstruktif lapisan tipis dengan satu pembalikan fase: 2nt = (m + ½)λ. Untuk m = 0, λ = 2nt/0,5 = 4nt = 4 × 1,33 × 100 nm = 532 nm. Orde m = 1 memberi λ ≈ 177 nm yang berada di ultraviolet, jadi tidak tampak. Jebakan: memakai 2nt = mλ sehingga memperoleh 266 nm.",
      },
    },
    "Difraksi dan kisi": {
      detail:
        "Difraksi adalah pembelokan gelombang saat melewati celah atau tepi penghalang, dan menjadi nyata bila lebar celah sebanding panjang gelombang. Pada celah tunggal lebar a, minimum terjadi saat a sin θ = mλ (m = 1, 2, …) dan lebar pola pusat pada layar L adalah 2λL/a. Kisi difraksi dengan jarak antar celah d = 1/N (N jumlah garis per satuan panjang) menghasilkan puncak tajam pada d sin θ = mλ; makin banyak celah, makin tajam puncaknya. Orde dibatasi sin θ ≤ 1, dan karena sin θ = 1 berarti berkas sejajar permukaan layar, orde tertinggi yang masih teramati memenuhi m < d/λ. Kesalahan umum: memakai rumus celah ganda untuk celah tunggal, lupa bahwa d = 1/N harus dikonversi ke meter, atau menganggap semua orde selalu teramati.\n\nStrategi OSN: hitung d dari kerapatan kisi, tentukan orde yang diminta, lalu periksa apakah sin θ masih ≤ 1. Untuk kisi dengan N garis per cm, d = 10⁻²/N meter; kesalahan konversi satuan di sini adalah sumber galat paling sering.",
      contohSoal: {
        soal: "Kisi difraksi memiliki 5000 garis per cm dan disinari cahaya 500 nm secara tegak lurus. Tentukan sudut orde pertama dan orde tertinggi yang masih dapat teramati.",
        jawaban: "θ₁ ≈ 14,5° dan orde tertinggi yang teramati adalah 3.",
        pembahasan:
          "Jarak antar celah d = 1/5000 cm = 2 × 10⁻⁴ cm = 2 × 10⁻⁶ m = 2000 nm. Orde pertama: sin θ₁ = λ/d = 500/2000 = 0,25 sehingga θ₁ ≈ 14,5°. Karena m ≤ d/λ = 4 dan m = 4 memberi sin θ = 1 (θ = 90°, tidak teramati), orde tertinggi yang tampak adalah 3. Jebakan: menjawab 4 tanpa memeriksa batas sin θ ≤ 1.",
      },
    },
    Polarisasi: {
      detail:
        "Polarisasi menunjukkan bahwa cahaya adalah gelombang transversal: medan listriknya bergetar pada satu bidang. Cahaya tak terpolarisasi memiliki arah getar acak dan dapat dipolarisasi melalui absorpsi selektif (polaroid), pemantulan (pada sudut Brewster tan θ_B = n₂/n₁), hamburan, atau bias ganda. Hukum Malus menyatakan intensitas setelah melewati polarisator kedua I = I₀ cos² θ, dengan θ sudut antara arah polarisasi kedua alat; cahaya tak terpolarisasi yang melewati satu polaroid menjadi terpolarisasi dengan intensitas setengahnya. Kesalahan umum: memakai cos θ bukan cos² θ, lupa faktor ½ untuk cahaya tak terpolarisasi, atau menganggap dua polaroid bersilang (90°) masih meneruskan cahaya.\n\nStrategi OSN: lacak intensitas tahap demi tahap, tentukan sudut relatif terhadap polarisator sebelumnya (bukan terhadap arah awal), dan ingat bahwa polarisasi juga dapat dianalisis dari komponen medan listrik. Pada pemantulan Brewster, sinar pantul terpolarisasi tegak lurus bidang datang dan sinar bias sebagian terpolarisasi.",
      contohSoal: {
        soal: "Cahaya tak terpolarisasi dengan intensitas I₀ melewati dua polaroid yang arahnya membentuk sudut 60°. Tentukan intensitas cahaya yang keluar.",
        jawaban: "I₀/8 atau 12,5% dari I₀.",
        pembahasan:
          "Setelah polaroid pertama, intensitas menjadi ½I₀ dan cahaya terpolarisasi. Hukum Malus pada polaroid kedua: I = (½I₀) cos² 60° = (½I₀)(¼) = I₀/8. Jebakan: langsung memakai I₀ cos² 60° = I₀/4 karena lupa faktor ½ dari polarisasi awal, atau memakai cos 60° bukan kuadratnya.",
      },
    },
  },
  "fisika-modern": {
    "Foton dan energi kuantum": {
      detail:
        "Cahaya berperilaku sebagai kumpulan kuanta energi yang disebut foton, dengan energi E = hf = hc/λ, h = 6,63 × 10⁻³⁴ J·s dan c = 3 × 10⁸ m/s. Karena E berbanding terbalik dengan λ, foton ultraviolet lebih energik daripada inframerah. Sering dipakai bentuk praktis E(eV) ≈ 1240/λ(nm), karena 1 eV = 1,6 × 10⁻¹⁹ J. Intensitas cahaya menyatakan jumlah foton per satuan waktu per satuan luas, bukan energi tiap foton, sehingga menaikkan intensitas tidak menambah energi foton. Kesalahan umum: memakai λ dalam nm pada E = hc/λ tanpa konversi, mencampur joule dan eV, atau menganggap foton memiliki massa diam.\n\nStrategi OSN: gunakan E = 1240/λ(nm) untuk cepatnya, lalu konversi ke joule bila diperlukan; untuk jumlah foton, bagi daya total dengan energi satu foton, N = Pλ/(hc). Foton tidak bermassa diam tetapi memiliki momentum p = E/c = h/λ, yang menjadi dasar tekanan radiasi dan efek Compton.",
      contohSoal: {
        soal: "Tentukan energi satu foton dengan panjang gelombang 500 nm dalam eV dan joule.",
        jawaban: "≈ 2,48 eV ≈ 3,97 × 10⁻¹⁹ J.",
        pembahasan:
          "Gunakan E = 1240/λ(nm) = 1240/500 = 2,48 eV. Konversi ke joule: 2,48 × 1,6 × 10⁻¹⁹ ≈ 3,97 × 10⁻¹⁹ J. Sebagai pemeriksaan, E = hc/λ = (6,63 × 10⁻³⁴ × 3 × 10⁸)/(500 × 10⁻⁹) ≈ 3,98 × 10⁻¹⁹ J. Jebakan: memakai λ = 500 (nm) langsung pada hc/λ sehingga hasilnya meleset 10⁹ kali.",
      },
    },
    "Efek fotolistrik": {
      detail:
        "Efek fotolistrik adalah terlepasnya elektron dari permukaan logam saat disinari cahaya dengan frekuensi di atas frekuensi ambang. Persamaan Einstein K_max = hf − W, dengan W fungsi kerja logam dan f₀ = W/h frekuensi ambang; potensial henti V₀ memenuhi eV₀ = K_max. Ciri khasnya: K_max hanya bergantung pada frekuensi (bukan intensitas), sedangkan jumlah fotoelektron sebanding dengan intensitas; tidak ada elektron terlepas bila f < f₀ sekuat apa pun cahayanya. Kesalahan umum: mengira intensitas besar dapat menambah energi kinetik, memakai panjang gelombang ambang secara terbalik, atau lupa mengonversi eV ke joule saat memakai h dalam J·s.\n\nStrategi OSN: bandingkan energi foton dengan fungsi kerja lebih dahulu untuk memastikan efek terjadi, lalu hitung K_max dan V₀. Grafik K_max terhadap f berbentuk garis lurus dengan gradien h dan intersep −W, sehingga kemiringan grafik dapat dipakai menentukan konstanta Planck.",
      contohSoal: {
        soal: "Logam dengan fungsi kerja 2,2 eV disinari cahaya berpanjang gelombang 400 nm. Tentukan energi kinetik maksimum fotoelektron dan potensial hentinya.",
        jawaban: "K_max = 0,9 eV dan V₀ = 0,9 V.",
        pembahasan:
          "Energi foton E = 1240/400 = 3,1 eV. Maka K_max = E − W = 3,1 − 2,2 = 0,9 eV. Potensial henti memenuhi eV₀ = K_max, sehingga V₀ = 0,9 V. Jebakan: menjumlahkan E dan W, atau lupa bahwa V₀ dalam volt secara numerik sama dengan K_max dalam eV.",
      },
    },
    "Dualisme gelombang-partikel": {
      detail:
        "Dualisme gelombang-partikel menyatakan bahwa materi dan radiasi dapat menunjukkan sifat gelombang maupun partikel tergantung percobaannya. Panjang gelombang de Broglie λ = h/p = h/(mv), sehingga partikel bermomentum besar memiliki panjang gelombang pendek dan sifat gelombangnya sulit diamati. Untuk elektron yang dipercepat beda potensial V, energi kinetik eV = p²/(2m) memberi λ = h/√(2meV) ≈ 1,227/√V nm. Sifat gelombang materi terbukti melalui difraksi elektron dan neutron. Kesalahan umum: memakai rumus foton E = hf untuk elektron nonrelativistik, lupa bahwa p bergantung pada akar tegangan, atau memakai massa diam pada kecepatan relativistik.\n\nStrategi OSN: tentukan momentum dari energi kinetik atau tegangan pemercepat, lalu gunakan λ = h/p; untuk elektron berenergi beberapa keV ke atas, pertimbangkan koreksi relativistik. Panjang gelombang de Broglie yang sebanding dengan ukuran celah atau jarak kisi menghasilkan pola difraksi yang jelas.",
      contohSoal: {
        soal: "Elektron dipercepat oleh beda potensial 400 V. Tentukan panjang gelombang de Broglie elektron tersebut.",
        jawaban: "≈ 0,061 nm.",
        pembahasan:
          "Gunakan λ ≈ 1,227/√V nm = 1,227/√400 = 1,227/20 ≈ 0,061 nm. Alternatif dari dasar: eV = p²/(2m) memberi p = √(2meV) ≈ 1,08 × 10⁻²³ kg·m/s, lalu λ = h/p ≈ 6,1 × 10⁻¹¹ m. Jebakan: lupa menarik akar tegangan sehingga memperoleh 1,23 nm, atau memakai massa proton.",
      },
    },
    "Model atom Bohr": {
      detail:
        "Model atom Bohr mengasumsikan elektron bergerak melingkar pada orbit stasioner tanpa memancarkan energi, dengan momentum sudut terkuantisasi L = nħ. Untuk atom hidrogen, energi tingkatnya E_n = −13,6/n² eV, jari-jari orbit r_n = n²a₀ dengan a₀ ≈ 0,529 Å, dan transisi antar tingkat memancarkan atau menyerap foton dengan hf = E_awal − E_akhir. Deret Lyman (n → 1) berada di ultraviolet, Balmer (n → 2) di tampak, Paschen (n → 3) di inframerah. Kesalahan umum: lupa tanda negatif energi terikat, memakai E_n = +13,6/n², atau menukar arah transisi sehingga panjang gelombang emisi dan absorpsi tertukar.\n\nStrategi OSN: hitung selisih energi dua tingkat, konversi ke panjang gelombang dengan λ(nm) = 1240/ΔE(eV), dan periksa deret spektrum untuk memastikan jawaban masuk akal. Model Bohr gagal untuk atom berelektron banyak dan intensitas garis, sehingga soal yang lebih maju memerlukan mekanika kuantum.",
      contohSoal: {
        soal: "Tentukan panjang gelombang foton yang dipancarkan saat elektron hidrogen berpindah dari tingkat n = 3 ke n = 2.",
        jawaban: "≈ 656 nm (merah, deret Balmer).",
        pembahasan:
          "Energi tingkat: E₃ = −13,6/9 ≈ −1,51 eV dan E₂ = −13,6/4 = −3,40 eV. Selisihnya ΔE = 3,40 − 1,51 = 1,89 eV. Maka λ = 1240/1,89 ≈ 656 nm. Jebakan: memakai E₃ − E₂ dengan tanda negatif sehingga energi menjadi negatif, atau membalik pembilang menjadi 1240 × 1,89.",
      },
    },
    "Relativitas khusus": {
      detail:
        "Relativitas khusus bertumpu pada dua postulat: hukum fisika sama pada semua kerangka inersia dan kelajuan cahaya di ruang hampa sama bagi semua pengamat. Akibatnya waktu mengalami dilatasi Δt = γΔt₀, panjang mengalami kontraksi L = L₀/γ, dan massa relativistik m = γm₀, dengan faktor Lorentz γ = 1/√(1 − v²/c²). Momentum relativistik p = γm₀v dan energi total E = γm₀c², energi diam E₀ = m₀c², serta energi kinetik K = (γ − 1)m₀c². Kesalahan umum: memakai rumus nonrelativistik pada v > 0,1c, menukar waktu proper dan waktu teramati, atau menganggap massa dan panjang berubah bagi pengamat yang bergerak bersama benda.\n\nStrategi OSN: hitung γ lebih dahulu karena hampir semua rumus memakainya, tentukan mana kerangka proper (waktu proper diukur oleh jam yang bergerak bersama benda), dan gunakan pendekatan binomial γ ≈ 1 + v²/(2c²) bila v ≪ c. Perhatikan bahwa kecepatan relativistik tidak dijumlahkan secara aritmetika sederhana.",
      contohSoal: {
        soal: "Sebuah muon memiliki waktu hidup 2,2 μs dalam kerangka diamnya dan bergerak dengan kelajuan 0,99c relatif terhadap Bumi. Tentukan waktu hidup muon menurut pengamat di Bumi dan jarak yang ditempuhnya.",
        jawaban: "≈ 15,6 μs dan ≈ 4,6 km.",
        pembahasan:
          "Faktor Lorentz γ = 1/√(1 − 0,99²) = 1/√0,0199 ≈ 7,09. Waktu hidup teramati Δt = γΔt₀ ≈ 7,09 × 2,2 μs ≈ 15,6 μs. Jarak di kerangka Bumi d = vΔt = 0,99 × 3 × 10⁸ × 15,6 × 10⁻⁶ ≈ 4,6 × 10³ m. Jebakan: memakai waktu hidup 2,2 μs sehingga jarak hanya sekitar 0,65 km, atau membagi dengan γ alih-alih mengalikan.",
      },
    },
  },
  eksperimen: {
    "Pengukuran dan angka penting": {
      detail:
        "Pengukuran selalu mengandung ketidakpastian, sehingga hasilnya dilaporkan sebagai (x ± Δx) dengan satuan. Angka penting mencerminkan ketelitian: aturan penjumlahan dan pengurangan mengikuti jumlah desimal paling sedikit, sedangkan perkalian dan pembagian mengikuti jumlah angka penting paling sedikit. Notasi ilmiah memudahkan penulisan angka penting, misalnya 2,50 × 10³ memiliki tiga angka penting. Ketidakpastian relatif Δx/x × 100% menyatakan mutu pengukuran, dan ketelitian alat biasanya setengah skala terkecil (untuk alat digital: satu digit terakhir). Kesalahan umum: menulis terlalu banyak angka dari kalkulator, membulatkan bertahap sehingga galat menumpuk, atau mencampur ketelitian alat dengan ketepatan (akurasi).\n\nStrategi OSN: hitung dengan angka lengkap, bulatkan hanya pada hasil akhir, dan laporkan ketidakpastian dengan satu angka penting (kecuali angka pertama 1). Bedakan kesalahan sistematis (alat belum dikalibrasi, bergeser satu arah) dari kesalahan acak (fluktuasi yang mengecil dengan pengulangan).",
      contohSoal: {
        soal: "Sebuah persegi panjang diukur memiliki panjang 2,54 cm dan lebar 1,2 cm. Tentukan luasnya dengan jumlah angka penting yang tepat.",
        jawaban: "3,0 cm².",
        pembahasan:
          "Hasil kali 2,54 × 1,2 = 3,048 cm². Karena 1,2 hanya memiliki dua angka penting, hasil harus dibulatkan menjadi dua angka penting, yaitu 3,0 cm². Jebakan: menulis 3,048 cm² karena menyalin semua digit kalkulator, padahal ketelitian lebar hanya dua angka penting.",
      },
    },
    "Perambatan ketidakpastian": {
      detail:
        "Ketidakpastian hasil perhitungan diturunkan dari ketidakpastian besaran penyusunnya. Untuk z = x ± y, ketidakpastian absolut dijumlahkan Δz = Δx + Δy (batas atas) atau dijumlahkan secara kuadratik Δz = √(Δx² + Δy²) bila galat saling bebas. Untuk z = xy atau z = x/y, ketidakpastian relatif dijumlahkan: Δz/z = Δx/x + Δy/y. Untuk z = xⁿ, berlaku Δz/z = |n|Δx/x, sehingga pangkat memperbesar ketidakpastian relatif. Kesalahan umum: menjumlahkan ketidakpastian relatif pada penjumlahan, memakai Δz = Δx + Δy pada perkalian tanpa membagi dengan z, atau lupa bahwa pangkat dua menggandakan ketidakpastian relatif.\n\nStrategi OSN: tulis rumus besaran turunan, tentukan operasi dominan, lalu terapkan aturan yang sesuai; jika perlu, hitung nilai maksimum dan minimum untuk memeriksa batas ketidakpastian. Selalu nyatakan hasil akhir dengan satuan dan jumlah angka penting yang konsisten dengan ketidakpastiannya.",
      contohSoal: {
        soal: "Tegangan terukur 12,0 V ± 0,1 V dan arus 2,00 A ± 0,05 A. Tentukan hambatan beserta ketidakpastiannya.",
        jawaban: "R = (6,0 ± 0,2) Ω.",
        pembahasan:
          "R = V/I = 12,0/2,00 = 6,0 Ω. Ketidakpastian relatif: ΔR/R = ΔV/V + ΔI/I = 0,1/12,0 + 0,05/2,00 ≈ 0,0083 + 0,025 = 0,0333. Maka ΔR = 0,0333 × 6,0 ≈ 0,2 Ω, sehingga R = (6,0 ± 0,2) Ω. Jebakan: menjumlahkan 0,1 dan 0,05 secara langsung sehingga ketidakpastian menjadi 0,15 Ω tanpa memperhitungkan skala besaran.",
      },
    },
    "Grafik dan regresi linear": {
      detail:
        "Grafik digunakan untuk menguji hubungan fisis dan menentukan konstanta. Data diubah ke bentuk linear y = mx + c agar gradien m dan intersep c bermakna fisis, misalnya pada bandul T² = (4π²/g)L sehingga grafik T² terhadap L memberi gradien 4π²/g. Regresi linear kuadrat terkecil meminimalkan jumlah kuadrat simpangan dan memberikan garis terbaik, bukan garis yang menghubungkan dua titik ekstrem. Gradien dihitung m = Δy/Δx dengan satuan sesuai sumbu, dan ketidakpastian gradien dapat diperoleh dari sebaran titik atau perangkat lunak. Kesalahan umum: memilih dua titik yang kebetulan pas, memakai skala yang tidak dimulai dari nol sehingga intersep menyesatkan, atau menyimpulkan korelasi sebagai sebab-akibat.\n\nStrategi OSN: linearkan persamaan lebih dahulu, beri label sumbu lengkap dengan satuan, gambar garis terbaik, dan tafsirkan gradien serta intersep secara fisis. Periksa apakah intersep mendekati nol sesuai teori; penyimpangan sistematis menunjukkan kesalahan kalibrasi atau efek yang belum diperhitungkan.",
      contohSoal: {
        soal: "Pada percobaan bandul, grafik T² terhadap panjang L berbentuk garis lurus dengan gradien 4,0 s²/m. Tentukan percepatan gravitasi yang diperoleh.",
        jawaban: "g ≈ 9,9 m/s².",
        pembahasan:
          "Dari T = 2π√(L/g) diperoleh T² = (4π²/g)L, sehingga gradien m = 4π²/g. Maka g = 4π²/m = 4π²/4,0 ≈ 9,87 ≈ 9,9 m/s². Jebakan: memakai gradien sebagai g langsung, atau memakai rumus T = 2π√(L/g) dengan satu titik data sehingga kesalahan acak tidak terata.",
      },
    },
    "Alat ukur dan kalibrasi": {
      detail:
        "Pemilihan alat ukur bergantung pada ketelitian yang dibutuhkan: penggaris (1 mm), jangka sorong (0,1 mm atau 0,05 mm), mikrometer sekrup (0,01 mm), neraca digital, dan termometer. Jangka sorong membaca skala utama ditambah skala nonius yang berimpit dikali ketelitian; mikrometer membaca skala tetap ditambah skala putar dikali 0,01 mm. Kalibrasi membandingkan alat dengan standar untuk menemukan kesalahan sistematis; kesalahan titik nol (zero error) dikoreksi dengan mengurangkan pembacaan awal dari hasil ukur. Kesalahan umum: lupa mengoreksi zero error, salah membaca skala nonius (mengalikan dengan 1 mm), atau menuliskan hasil tanpa ketidakpastian setengah skala terkecil.\n\nStrategi OSN: tentukan skala terkecil dan ketelitian alat, baca kedua skala dengan cermat, terapkan koreksi kalibrasi, lalu laporkan hasil dengan satuan dan ketidakpastian. Untuk pengukuran berulang, gunakan rata-rata dan simpangan baku sebagai taksiran ketidakpastian acak.",
      contohSoal: {
        soal: "Mikrometer sekrup memiliki kesalahan titik nol +0,02 mm (menunjukkan 0,02 mm saat rahang tertutup). Saat mengukur ketebalan pelat, pembacaannya 4,53 mm. Tentukan ketebalan sebenarnya.",
        jawaban: "4,51 mm.",
        pembahasan:
          "Karena alat membaca 0,02 mm terlalu besar saat tertutup, koreksinya adalah mengurangkan 0,02 mm dari setiap pembacaan. Ketebalan sebenarnya = 4,53 − 0,02 = 4,51 mm. Jebakan: menambahkan koreksi sehingga menjadi 4,55 mm; tanda koreksi harus ditentukan dari arah kesalahan alat.",
      },
    },
    "Rancangan percobaan": {
      detail:
        "Rancangan percobaan yang baik menetapkan variabel bebas (yang diubah), variabel terikat (yang diukur), dan variabel kontrol (yang dijaga tetap), serta prosedur yang dapat diulang. Pengukuran diulang beberapa kali untuk menekan kesalahan acak, dan data dicatat dalam tabel dengan satuan. Rancangan harus mempertimbangkan alat dengan ketelitian memadai, rentang data yang cukup lebar, serta cara analisis (grafik linear) yang menguji hubungan fisis. Kesalahan umum: mengubah lebih dari satu variabel sekaligus, mengambil data terlalu sedikit atau hanya di satu titik, mengabaikan variabel pengganggu seperti suhu dan gesekan, atau menyimpulkan hubungan sebab-akibat dari korelasi.\n\nStrategi OSN: rumuskan hipotesis dalam bentuk persamaan yang dapat diuji, pilih besaran yang diplot agar hubungannya linear, tentukan cara memperoleh konstanta dari gradien, dan sebutkan langkah mengurangi kesalahan sistematis (kalibrasi, koreksi titik nol) serta acak (pengulangan, rata-rata). Jelaskan juga asumsi yang dipakai, misalnya gesekan udara diabaikan atau massa tali sangat kecil.",
      contohSoal: {
        soal: "Seorang siswa ingin menentukan percepatan gravitasi dengan bandul sederhana. Dari data panjang L dan periode T, ia memperoleh grafik T² terhadap L dengan gradien 4,05 s²/m. Tentukan g dan sebutkan variabel kontrol utama percobaan tersebut.",
        jawaban: "g ≈ 9,75 m/s²; variabel kontrol utama: massa bandul, amplitudo simpangan kecil, dan jumlah ayunan yang dihitung.",
        pembahasan:
          "Dari T² = (4π²/g)L, gradien m = 4π²/g sehingga g = 4π²/4,05 ≈ 9,75 m/s². Variabel bebasnya panjang L, variabel terikatnya periode T, sedangkan massa bandul dan amplitudo dijaga tetap agar rumus bandul sederhana tetap sahih. Jebakan: mengubah massa bandul sebagai variabel bebas, padahal periode bandul sederhana tidak bergantung pada massa.",
      },
    },
  },
};
