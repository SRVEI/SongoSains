// Silabus OSN Biologi SMA dengan materi, rumus, latihan, video, dan preset AR.
export const silabusSmaBiologi = {
  biologi: [
    {
      slug: "sel-dan-molekul",
      judul: "Sel dan Biologi Molekuler",
      ringkas:
        "Pelajari organisasi sel, membran, organel, biomolekul, enzim, dan aliran informasi genetik. Soal OSN sering meminta penalaran dari data mikroskopi atau eksperimen, bukan sekadar menghafal nama struktur.",
      poin: [
        {
          istilah: "Organisasi dan teori sel",
          isi: "Sel adalah unit struktural dan fungsional kehidupan. Sel prokariotik tidak memiliki inti bermembran, sedangkan sel eukariotik memiliki kompartemen; ukuran kecil memberi rasio luas permukaan terhadap volume yang mendukung pertukaran zat.",
        },
        {
          istilah: "Membran dan transport",
          isi: "Model mosaik fluida menjelaskan membran sebagai dwilapis fosfolipid dengan protein dinamis. Difusi dan osmosis mengikuti gradien tanpa ATP, sedangkan pompa ion dan kotranspor dapat memindahkan zat melawan gradien.",
        },
        {
          istilah: "Organel dan kompartementalisasi",
          isi: "Nukleus menyimpan DNA; ribosom menerjemahkan mRNA; retikulum endoplasma dan badan Golgi memproses protein; mitokondria menghasilkan ATP melalui respirasi aerob; kloroplas menangkap energi cahaya pada tumbuhan.",
        },
        {
          istilah: "Biomolekul dan enzim",
          isi: "Karbohidrat, lipid, protein, dan asam nukleat tersusun dari unit kimia yang berbeda. Enzim menurunkan energi aktivasi tanpa mengubah ΔG atau posisi kesetimbangan; suhu dan pH ekstrem dapat mengubah konformasinya.",
        },
        {
          istilah: "Respirasi dan fotosintesis",
          isi: "Respirasi memindahkan elektron ke akseptor akhir dan membentuk gradien proton untuk sintesis ATP. Fotosintesis memisahkan reaksi terang pada tilakoid dan fiksasi karbon pada stroma; keduanya melibatkan aliran elektron dan kemiosmosis.",
        },
      ],
      rumus: [
        {
          nama: "Perbesaran mikroskop",
          rumus: "Perbesaran = ukuran bayangan / ukuran objek",
          ket: "Samakan satuan kedua panjang sebelum menghitung; perbesaran tidak memiliki satuan.",
        },
        {
          nama: "Persamaan Michaelis–Menten",
          rumus: "v = Vmax[S] / (Km + [S])",
          ket: "Untuk [S] = Km, laju reaksi v = 1/2 Vmax pada model enzim sederhana.",
        },
        {
          nama: "Keasaman larutan",
          rumus: "pH = -log10[H+]",
          ket: "[H+] dinyatakan dalam mol/L; perubahan satu unit pH berarti perubahan konsentrasi H+ sepuluh kali.",
        },
      ],
      tryout: [
        {
          tanya: "Bayangan sel berukuran 3,2 mm pada mikroskop dengan perbesaran total 400×. Berapa ukuran sebenarnya sel tersebut?",
          pilihan: ["0,8 μm", "8 μm", "80 μm", "800 μm"],
          jawaban: 1,
          bahas: "Ubah 3,2 mm menjadi 3.200 μm, lalu bagi 400: ukuran sel = 8 μm.",
        },
        {
          tanya: "Pada [S] = Km, berapakah laju awal reaksi menurut persamaan Michaelis–Menten?",
          pilihan: ["Vmax", "1/2 Vmax", "1/4 Vmax", "2 Vmax"],
          jawaban: 1,
          bahas: "Substitusi [S] = Km memberi v = Vmax·Km/(Km+Km) = 1/2 Vmax.",
        },
        {
          tanya: "Sel tumbuhan dimasukkan ke larutan yang lebih pekat daripada cairan sel. Perubahan yang paling mungkin terjadi adalah ...",
          pilihan: [
            "air masuk dan vakuola membesar",
            "air keluar dan membran menjauh dari dinding sel",
            "zat terlarut keluar tanpa perpindahan air",
            "dinding sel larut karena osmosis",
          ],
          jawaban: 1,
          bahas: "Larutan luar hipertonik memiliki potensial air lebih rendah. Air keluar dari sel melalui osmosis dan protoplas dapat mengalami plasmolisis.",
        },
      ],
      video: "biologi sel membran enzim respirasi fotosintesis OSN SMA",
      ar: "sel",
    },
    {
      slug: "genetika",
      judul: "Genetika dan Pewarisan Sifat",
      ringkas:
        "Hubungkan perilaku kromosom saat meiosis dengan pola pewarisan Mendel, ekspresi gen, pautan, dan genetika populasi. Latihan menekankan diagram persilangan, peluang, serta interpretasi data.",
      poin: [
        {
          istilah: "Meiosis dan variasi genetik",
          isi: "Pemisahan homolog pada meiosis I dan kromatid saudara pada meiosis II membentuk gamet haploid. Pindah silang pada profase I dan asortasi bebas menghasilkan kombinasi alel baru.",
        },
        {
          istilah: "Pewarisan Mendel",
          isi: "Hukum segregasi menyatakan dua alel berpisah saat pembentukan gamet. Asortasi bebas berlaku untuk gen yang tidak terpaut kuat; dominansi tidak berarti alel dominan lebih umum atau lebih menguntungkan.",
        },
        {
          istilah: "Ekspresi gen dan mutasi",
          isi: "Transkripsi menghasilkan RNA dari cetakan DNA, lalu translasi membaca kodon mRNA menjadi polipeptida. Mutasi dapat bersifat sinonim, missense, nonsense, atau frameshift; dampaknya bergantung pada konteks gen dan organisme.",
        },
        {
          istilah: "Pautan dan rekombinasi",
          isi: "Gen pada kromosom yang sama cenderung diwariskan bersama. Frekuensi rekombinasi meningkat dengan jarak gen, tetapi nilai teramati dibatasi 50% dan tidak sama dengan jarak fisik pada semua wilayah kromosom.",
        },
        {
          istilah: "Genetika populasi",
          isi: "Model Hardy–Weinberg menjadi acuan populasi besar yang kawin acak tanpa mutasi, migrasi, seleksi, atau hanyutan genetik. Penyimpangan dari model memberi petunjuk proses evolusi atau struktur populasi.",
        },
      ],
      rumus: [
        {
          nama: "Rasio fenotipe monohibrid",
          rumus: "Aa × Aa → 3 dominan : 1 resesif",
          ket: "Rasio fenotipe ini berlaku untuk dominansi penuh dan satu gen autosomal dengan segregasi Mendel.",
        },
        {
          nama: "Frekuensi rekombinasi",
          rumus: "RF = (keturunan rekombinan / seluruh keturunan) × 100%",
          ket: "Untuk jarak pendek, 1% rekombinasi sering diperkirakan setara 1 cM; pemetaan jarak jauh perlu memperhitungkan pindah silang ganda.",
        },
        {
          nama: "Kesetimbangan Hardy–Weinberg",
          rumus: "p + q = 1; p² + 2pq + q² = 1",
          ket: "p dan q adalah frekuensi dua alel; p², 2pq, q² adalah frekuensi genotipe pada kondisi model.",
        },
      ],
      tryout: [
        {
          tanya: "Pada persilangan Aa × Aa dengan dominansi penuh, peluang memperoleh keturunan aa adalah ...",
          pilihan: ["0%", "25%", "50%", "75%"],
          jawaban: 1,
          bahas: "Kombinasi genotipe adalah 1 AA : 2 Aa : 1 aa, sehingga peluang aa = 1/4 = 25%.",
        },
        {
          tanya: "Dalam populasi Hardy–Weinberg, frekuensi individu resesif aa adalah 0,16. Frekuensi heterozigot diperkirakan sebesar ...",
          pilihan: ["0,24", "0,36", "0,48", "0,64"],
          jawaban: 2,
          bahas: "q² = 0,16 sehingga q = 0,4 dan p = 0,6. Frekuensi heterozigot 2pq = 2(0,6)(0,4) = 0,48.",
        },
        {
          tanya: "Dari 200 keturunan uji silang, 30 memiliki kombinasi alel rekombinan. Frekuensi rekombinasinya adalah ...",
          pilihan: ["6%", "15%", "30%", "60%"],
          jawaban: 1,
          bahas: "RF = 30/200 × 100% = 15%. Untuk pemetaan jarak pendek, nilai ini diperkirakan sekitar 15 cM.",
        },
      ],
      video: "genetika Mendel meiosis pautan Hardy Weinberg OSN Biologi",
      ar: "dna",
    },
    {
      slug: "fisiologi-tumbuhan",
      judul: "Struktur dan Fisiologi Tumbuhan",
      ringkas:
        "Pelajari hubungan jaringan tumbuhan dengan transport air dan hasil fotosintesis, pertukaran gas, nutrisi mineral, serta respons terhadap lingkungan. Analisis eksperimen membantu membedakan korelasi dari mekanisme.",
      poin: [
        {
          istilah: "Jaringan dan organ",
          isi: "Xilem mengangkut air dan mineral terutama ke arah atas; floem memindahkan hasil fotosintesis dari sumber ke organ pengguna atau penyimpan. Akar, batang, dan daun tersusun untuk memperoleh serta mendistribusikan sumber daya.",
        },
        {
          istilah: "Potensial air dan transpirasi",
          isi: "Air bergerak dari potensial air lebih tinggi ke lebih rendah. Penguapan di daun menimbulkan tegangan pada kolom air xilem; kohesi antarmolekul air dan adhesi pada dinding pembuluh membantu mempertahankan kolom tersebut.",
        },
        {
          istilah: "Fotosintesis dan fotorespirasi",
          isi: "Siklus Calvin menggunakan ATP dan NADPH untuk mengikat karbon. Tumbuhan C4 dan CAM mengurangi fotorespirasi dengan memisahkan pengikatan CO2 menurut ruang atau waktu, suatu adaptasi yang berguna pada kondisi panas atau kering.",
        },
        {
          istilah: "Nutrisi mineral",
          isi: "Nitrogen diperlukan untuk asam amino dan nukleotida; magnesium menjadi bagian klorofil; fosfor terdapat pada ATP dan asam nukleat. Defisiensi unsur mobil sering tampak lebih dahulu pada daun tua karena unsur dipindahkan ke jaringan muda.",
        },
        {
          istilah: "Hormon dan respons",
          isi: "Auksin berperan dalam pemanjangan dan tropisme; giberelin dapat memacu perkecambahan; asam absisat membantu respons kekeringan dan dormansi; etilen terlibat dalam pematangan buah. Respons bergantung konsentrasi dan jaringan target.",
        },
      ],
      rumus: [
        {
          nama: "Potensial air",
          rumus: "Ψw = Ψs + Ψp",
          ket: "Ψw adalah potensial air, Ψs potensial zat terlarut, dan Ψp potensial tekanan; satuan lazimnya MPa.",
        },
        {
          nama: "Reaksi bersih fotosintesis",
          rumus: "6CO2 + 6H2O + cahaya → C6H12O6 + 6O2",
          ket: "Persamaan bersih yang disederhanakan; atom oksigen pada O2 yang dilepaskan berasal dari air pada reaksi terang.",
        },
        {
          nama: "Laju transpirasi",
          rumus: "Laju transpirasi = kehilangan massa air / waktu",
          ket: "Pada percobaan potometer, perubahan posisi gelembung dapat dipakai sebagai proksi laju penyerapan air, bukan pengukuran langsung seluruh transpirasi.",
        },
      ],
      tryout: [
        {
          tanya: "Sebuah sel tumbuhan memiliki Ψs = -0,8 MPa dan Ψp = 0,3 MPa. Potensial airnya adalah ...",
          pilihan: ["-1,1 MPa", "-0,5 MPa", "0,5 MPa", "1,1 MPa"],
          jawaban: 1,
          bahas: "Ψw = Ψs + Ψp = -0,8 + 0,3 = -0,5 MPa.",
        },
        {
          tanya: "Pada hari panas dan kering, respons stomata yang paling membantu mengurangi kehilangan air adalah ...",
          pilihan: [
            "membuka lebih lebar sepanjang hari",
            "menutup sebagian saat sinyal asam absisat meningkat",
            "mengubah xilem menjadi floem",
            "menghentikan respirasi mitokondria",
          ],
          jawaban: 1,
          bahas: "Kekeringan meningkatkan sinyal ABA yang mendorong penutupan stomata, mengurangi kehilangan air sekaligus membatasi masuknya CO2.",
        },
        {
          tanya: "Keuntungan utama fiksasi karbon awal pada tumbuhan C4 di lingkungan panas dan bercahaya kuat adalah ...",
          pilihan: [
            "meningkatkan fotorespirasi",
            "memusatkan CO2 di sekitar Rubisco sehingga fotorespirasi berkurang",
            "menghilangkan kebutuhan ATP",
            "mengubah kloroplas menjadi mitokondria",
          ],
          jawaban: 1,
          bahas: "Asam berkarbon empat mengangkut karbon ke seludang pembuluh dan melepaskan CO2 di sekitar Rubisco, menekan fotorespirasi pada kondisi panas.",
        },
      ],
      video: "fisiologi tumbuhan xilem floem fotosintesis hormon OSN",
      ar: "tumbuhan",
    },
    {
      slug: "fisiologi-hewan",
      judul: "Struktur dan Fisiologi Hewan",
      ringkas:
        "Hubungkan struktur organ dengan fungsi sistem pencernaan, peredaran darah, respirasi, saraf, hormon, dan ekskresi. Penekanan OSN ada pada mekanisme homeostasis dan membaca perubahan variabel fisiologis.",
      poin: [
        {
          istilah: "Pencernaan dan penyerapan",
          isi: "Enzim memecah molekul makanan menjadi unit yang dapat diserap. Permukaan usus halus diperluas oleh lipatan, vili, dan mikrovili; hasil pencernaan karbohidrat dan protein terutama masuk ke kapiler, sedangkan banyak lipid masuk ke pembuluh limfa.",
        },
        {
          istilah: "Peredaran dan transport gas",
          isi: "Jantung menggerakkan darah melalui sirkulasi pulmonal dan sistemik. Hemoglobin mengikat oksigen secara kooperatif; peningkatan CO2 dan suhu menggeser kurva disosiasi ke kanan sehingga pelepasan O2 di jaringan meningkat.",
        },
        {
          istilah: "Pertukaran gas",
          isi: "Difusi gas mengikuti gradien tekanan parsial dan dipercepat oleh luas permukaan besar, membran tipis, serta ventilasi dan perfusi yang memadai. Pada mamalia, alveolus menyediakan permukaan pertukaran gas yang luas.",
        },
        {
          istilah: "Sistem saraf dan endokrin",
          isi: "Potensial aksi merambat melalui perubahan permeabilitas ion pada membran neuron. Sistem endokrin mengirim sinyal hormon melalui darah; umpan balik negatif menstabilkan variabel seperti glukosa dan suhu.",
        },
        {
          istilah: "Ginjal dan osmoregulasi",
          isi: "Nefron menyaring plasma, lalu reabsorpsi selektif mengembalikan air dan zat berguna. ADH meningkatkan permeabilitas duktus kolektivus terhadap air, sedangkan aldosteron memengaruhi reabsorpsi natrium dan sekresi kalium.",
        },
      ],
      rumus: [
        {
          nama: "Curah jantung",
          rumus: "Curah jantung = frekuensi jantung × volume sekuncup",
          ket: "Jika frekuensi dalam denyut/menit dan volume sekuncup dalam mL/denyut, hasilnya mL/menit.",
        },
        {
          nama: "Ventilasi alveolar",
          rumus: "VA = (VT - VD) × f",
          ket: "VT adalah volume tidal, VD volume ruang mati, dan f frekuensi napas; samakan satuan volume.",
        },
        {
          nama: "Tekanan filtrasi bersih (bentuk sederhana)",
          rumus: "NFP ≈ tekanan hidrostatik glomerulus - tekanan kapsula - tekanan onkotik plasma",
          ket: "Persamaan kualitatif untuk memahami gaya filtrasi; nilainya berubah sepanjang kapiler dan tidak memasukkan semua faktor klinis.",
        },
      ],
      tryout: [
        {
          tanya: "Frekuensi jantung seseorang 75 denyut/menit dan volume sekuncupnya 70 mL/denyut. Curah jantungnya adalah ...",
          pilihan: ["0,525 L/menit", "5,25 L/menit", "52,5 L/menit", "105 L/menit"],
          jawaban: 1,
          bahas: "75 × 70 = 5.250 mL/menit = 5,25 L/menit.",
        },
        {
          tanya: "Volume tidal 500 mL, ruang mati 150 mL, dan frekuensi napas 12 kali/menit. Ventilasi alveolar adalah ...",
          pilihan: ["1,8 L/menit", "4,2 L/menit", "6,0 L/menit", "7,8 L/menit"],
          jawaban: 1,
          bahas: "VA = (500 - 150) × 12 = 4.200 mL/menit = 4,2 L/menit.",
        },
        {
          tanya: "Hormon ADH meningkat ketika tubuh kekurangan air. Dampak langsung yang paling tepat pada ginjal adalah ...",
          pilihan: [
            "reabsorpsi air di duktus kolektivus meningkat",
            "filtrasi protein besar meningkat",
            "semua nefron berhenti menyaring darah",
            "glukosa tidak dapat difiltrasi",
          ],
          jawaban: 0,
          bahas: "ADH meningkatkan pemasangan aquaporin pada duktus kolektivus sehingga lebih banyak air direabsorpsi dan urine menjadi lebih pekat.",
        },
      ],
      video: "fisiologi hewan sistem peredaran respirasi ginjal OSN",
      ar: "jantung",
    },
    {
      slug: "ekologi",
      judul: "Ekologi dan Biosfer",
      ringkas:
        "Analisis populasi, interaksi komunitas, aliran energi, daur materi, dan perubahan lingkungan dengan model kuantitatif. Soal OSN sering memadukan grafik, tabel pengamatan, dan penjelasan mekanisme.",
      poin: [
        {
          istilah: "Populasi dan dinamika",
          isi: "Ukuran populasi dipengaruhi kelahiran, kematian, imigrasi, dan emigrasi. Pertumbuhan eksponensial terjadi saat sumber daya tidak membatasi; pertumbuhan logistik mendekati kapasitas dukung ketika kompetisi meningkat.",
        },
        {
          istilah: "Interaksi antarorganisme",
          isi: "Kompetisi menurunkan akses terhadap sumber daya, predasi dan herbivori memengaruhi kepadatan, sedangkan mutualisme memberi manfaat bagi kedua pihak. Dampak interaksi dapat bergantung kondisi dan tahap kehidupan.",
        },
        {
          istilah: "Jaring makanan dan energi",
          isi: "Energi mengalir satu arah dari produsen ke konsumen dan sebagian besar terlepas sebagai panas pada setiap transfer. Biomassa atau jumlah organisme tidak selalu mengikuti pola energi karena ukuran tubuh dan waktu generasi berbeda.",
        },
        {
          istilah: "Produktivitas primer",
          isi: "Produktivitas primer bruto (GPP) adalah total energi yang difiksasi produsen; produktivitas primer netto (NPP) tersisa setelah respirasi produsen dan tersedia bagi pertumbuhan serta konsumen.",
        },
        {
          istilah: "Daur biogeokimia dan gangguan",
          isi: "Karbon, nitrogen, dan fosfor berpindah antara organisme dan lingkungan. Eutrofikasi akibat masukan nutrien berlebih dapat meningkatkan alga, lalu menurunkan oksigen terlarut saat biomassa mati diuraikan.",
        },
      ],
      rumus: [
        {
          nama: "Pertumbuhan logistik",
          rumus: "dN/dt = rN(1 - N/K)",
          ket: "N adalah ukuran populasi, r laju intrinsik, dan K kapasitas dukung lingkungan.",
        },
        {
          nama: "Produktivitas primer netto",
          rumus: "NPP = GPP - R",
          ket: "R adalah respirasi produsen; gunakan satuan energi atau karbon per luas per waktu yang konsisten.",
        },
        {
          nama: "Estimasi tangkap-tandai-tangkap kembali",
          rumus: "N ≈ (M × C) / R",
          ket: "M ditandai pada sampel pertama, C ditangkap pada sampel kedua, dan R adalah individu bertanda yang tertangkap kembali; asumsi populasi tertutup dan tanda tidak hilang.",
        },
      ],
      tryout: [
        {
          tanya: "Energi yang tersimpan pada produsen adalah 20.000 kJ. Jika efisiensi transfer ke konsumen primer 10%, energi yang diterima konsumen primer sekitar ...",
          pilihan: ["200 kJ", "2.000 kJ", "10.000 kJ", "18.000 kJ"],
          jawaban: 1,
          bahas: "Sepuluh persen dari 20.000 kJ adalah 2.000 kJ. Nilai ini perkiraan transfer energi, bukan hukum tetap untuk semua ekosistem.",
        },
        {
          tanya: "Suatu ekosistem memiliki GPP 2.200 kJ m⁻² tahun⁻¹ dan respirasi produsen 1.400 kJ m⁻² tahun⁻¹. NPP-nya adalah ...",
          pilihan: ["800 kJ m⁻² tahun⁻¹", "1.400 kJ m⁻² tahun⁻¹", "2.200 kJ m⁻² tahun⁻¹", "3.600 kJ m⁻² tahun⁻¹"],
          jawaban: 0,
          bahas: "NPP = GPP - R = 2.200 - 1.400 = 800 kJ m⁻² tahun⁻¹.",
        },
        {
          tanya: "Sebanyak 40 hewan ditandai. Pada sampel kedua tertangkap 50 hewan, dan 10 di antaranya bertanda. Estimasi ukuran populasi adalah ...",
          pilihan: ["100", "160", "200", "250"],
          jawaban: 2,
          bahas: "N ≈ (M × C)/R = (40 × 50)/10 = 200, dengan asumsi sampel representatif dan populasi tidak banyak berubah.",
        },
      ],
      video: "ekologi populasi aliran energi produktivitas OSN Biologi",
      ar: "jaring",
    },
    {
      slug: "evolusi",
      judul: "Evolusi dan Keanekaragaman Hayati",
      ringkas:
        "Pahami evolusi sebagai perubahan frekuensi alel antargenerasi melalui seleksi alam, hanyutan genetik, mutasi, dan aliran gen. Bukti fosil, anatomi, biogeografi, serta molekuler digunakan bersama untuk menilai kekerabatan.",
      poin: [
        {
          istilah: "Variasi dan seleksi alam",
          isi: "Variasi yang dapat diwariskan muncul antara lain melalui mutasi dan rekombinasi. Seleksi mengubah keberhasilan reproduksi relatif; individu tidak berevolusi karena kebutuhan, dan lingkungan tidak mengarahkan mutasi tertentu.",
        },
        {
          istilah: "Mekanisme evolusi",
          isi: "Mutasi menciptakan alel baru, aliran gen memindahkan alel antarpopulasi, seleksi mengubah keberhasilan genotipe, sedangkan hanyutan genetik menyebabkan perubahan acak yang kuat pada populasi kecil.",
        },
        {
          istilah: "Spesiasi dan isolasi",
          isi: "Isolasi geografis atau reproduktif dapat mengurangi aliran gen. Akumulasi perbedaan akhirnya menghasilkan spesies baru; penghalang pra-zigotik mencegah perkawinan atau pembuahan, sedangkan pasca-zigotik menurunkan keberhasilan hibrida.",
        },
        {
          istilah: "Bukti dan filogeni",
          isi: "Fosil, struktur homolog, embriologi, persebaran, dan urutan DNA dapat memberi bukti yang saling melengkapi. Pohon filogenetik menyatakan hipotesis kekerabatan dan titik percabangan bersama, bukan urutan kemajuan organisme.",
        },
        {
          istilah: "Seleksi dan adaptasi",
          isi: "Adaptasi adalah sifat terwariskan yang meningkatkan keberhasilan reproduksi pada konteks tertentu. Seleksi arah, stabilisasi, atau disruptif menggambarkan pola perubahan fenotipe; trade-off dapat membatasi adaptasi.",
        },
      ],
      rumus: [
        {
          nama: "Perubahan frekuensi alel",
          rumus: "Δp = p(generasi berikutnya) - p(generasi sekarang)",
          ket: "Perubahan frekuensi alel antargenerasi menunjukkan evolusi populasi pada lokus tersebut.",
        },
        {
          nama: "Kebugaran relatif",
          rumus: "wᵢ = Wᵢ / Wmaks",
          ket: "Wᵢ adalah keberhasilan reproduksi genotipe i; kebugaran relatif tertinggi dinormalisasi menjadi 1.",
        },
        {
          nama: "Kesetimbangan Hardy–Weinberg",
          rumus: "p² + 2pq + q² = 1",
          ket: "Dipakai sebagai model nol untuk mendeteksi penyimpangan; model tidak menyatakan bahwa evolusi berhenti selamanya.",
        },
      ],
      tryout: [
        {
          tanya: "Populasi kecil di sebuah pulau kehilangan banyak individu secara acak akibat badai. Perubahan frekuensi alel yang tersisa paling tepat disebut ...",
          pilihan: ["seleksi buatan", "hanyutan genetik", "aliran gen", "mutasi terarah"],
          jawaban: 1,
          bahas: "Badai menjadi bottleneck; perubahan acak frekuensi alel pada populasi kecil merupakan hanyutan genetik.",
        },
        {
          tanya: "Setelah antibiotik digunakan, proporsi bakteri resisten meningkat. Penjelasan evolusioner yang tepat adalah ...",
          pilihan: [
            "antibiotik sengaja membuat bakteri menyesuaikan mutasinya",
            "bakteri resisten yang sudah ada atau muncul secara acak lebih banyak bertahan dan bereproduksi",
            "semua bakteri mengubah gen yang sama karena membutuhkan",
            "antibiotik mengubah bakteri menjadi organisme lain",
          ],
          jawaban: 1,
          bahas: "Antibiotik menyeleksi variasi yang diwariskan; peningkatan resistensi pada populasi tidak berarti mutasi diarahkan oleh kebutuhan.",
        },
        {
          tanya: "Dua populasi terpisah lama oleh penghalang geografis, lalu individu dari keduanya tidak lagi menghasilkan keturunan fertil saat bertemu. Ini merupakan bukti kuat ...",
          pilihan: ["spesiasi dan isolasi reproduktif", "seleksi buatan", "suksesi primer", "konvergensi sesaat"],
          jawaban: 0,
          bahas: "Hambatan geografis dapat mengurangi aliran gen; ketidakmampuan menghasilkan keturunan fertil menunjukkan isolasi reproduktif.",
        },
      ],
      video: "evolusi seleksi alam hanyutan genetik spesiasi OSN Biologi",
      ar: "fosil",
    },
  ],
};
