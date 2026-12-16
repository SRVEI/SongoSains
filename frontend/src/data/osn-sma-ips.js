export const silabusSmaIps = {
  ekonomi: [
    {
      slug: "mikroekonomi",
      judul: "Mikroekonomi",
      ringkas:
        "Mikroekonomi mempelajari perilaku agen ekonomi individual seperti rumah tangga dan perusahaan dalam mengambil keputusan alokasi sumber daya terbatas. Analisisnya menekankan mekanisme harga, interaksi pasar, dan kondisi kesejahteraan pada berbagai struktur pasar.",
      poin: [
        {
          istilah: "Permintaan, penawaran, dan keseimbangan",
          isi: "Harga keseimbangan terbentuk saat kuantitas yang diminta sama dengan yang ditawarkan; pergeseran kurva akibat faktor non-harga (pendapatan, preferensi, teknologi, biaya input) mengubah harga dan kuantitas ekuilibrium.",
        },
        {
          istilah: "Elastisitas",
          isi: "Mengukur sensitivitas respons kuantitas terhadap perubahan harga, pendapatan, atau harga barang lain; nilainya menentukan beban pajak, strategi harga, dan sifat barang (normal, inferior, substitusi, komplementer).",
        },
        {
          istilah: "Teori perilaku konsumen dan produsen",
          isi: "Konsumen memaksimumkan utilitas dengan kendala anggaran (MUx/Px = MUy/Py), sedangkan produsen memaksimumkan laba ketika penerimaan marjinal sama dengan biaya marjinal (MR = MC) dengan mempertimbangkan hukum hasil marginal yang menurun.",
        },
        {
          istilah: "Struktur pasar dan kegagalan pasar",
          isi: "Persaingan sempurna, monopolistik, oligopoli, dan monopoli berbeda dalam kekuatan harga, hambatan masuk, dan efisiensi; kegagalan pasar muncul akibat eksternalitas, barang publik, informasi asimetris, dan kekuatan monopoli.",
        },
        {
          istilah: "Teori produksi dan biaya",
          isi: "Produksi jangka pendek tunduk pada hukum hasil marjinal yang menurun, sedangkan jangka panjang ditentukan oleh skala hasil (increasing, constant, atau decreasing returns to scale). Struktur biaya memisahkan biaya tetap dan variabel serta membedakan biaya rata-rata (AC) dan biaya marjinal (MC).",
        },
        {
          istilah: "Kesejahteraan pasar dan intervensi pemerintah",
          isi: "Surplus konsumen dan produsen mengukur manfaat perdagangan. Intervensi seperti pajak, subsidi, harga eceran tertinggi atau terendah, dan kuota mengubah keseimbangan serta dapat menimbulkan deadweight loss. Analisis OSN menuntut perbandingan kesejahteraan sebelum dan sesudah intervensi.",
        },
      ],
      rumus: [
        {
          nama: "Elastisitas harga permintaan (titik)",
          rumus: "Ed = (ΔQ/ΔP) × (P/Q)",
          ket: "Nilai mutlak Ed > 1 elastis, = 1 uniter, < 1 inelastis. Tanda negatif menunjukkan hubungan terbalik harga dan kuantitas.",
        },
        {
          nama: "Kondisi optimum konsumen",
          rumus: "MUx/Px = MUy/Py dan Px·X + Py·Y = I",
          ket: "Utilitas maksimum tercapai saat utilitas marjinal per rupiah sama untuk semua barang dan seluruh pendapatan I terpakai.",
        },
        {
          nama: "Laba ekonomi",
          rumus: "π = TR - TC = P·Q - TC",
          ket: "Laba maksimum dicapai saat penerimaan marjinal sama dengan biaya marjinal (MR = MC).",
        },
        {
          nama: "Surplus konsumen pada permintaan linear",
          rumus: "CS = ½ × (P_maks - P*) × Q*",
          ket: "Selisih antara harga maksimum yang mau dibayar konsumen dan harga keseimbangan P* dikalikan kuantitas keseimbangan Q*.",
        },
      ],
      tryout: [
        {
          tanya:
            "Harga beras naik dari Rp12.000 menjadi Rp13.200 per kg dan kuantitas yang diminta turun dari 100 kg menjadi 94 kg. Dengan metode titik, permintaan beras bersifat...",
          pilihan: ["Elastis (|Ed| = 1,5)", "Inelastis (|Ed| = 0,6)", "Uniter (|Ed| = 1)", "Elastis sempurna"],
          jawaban: 1,
          bahas:
            "Ed = (ΔQ/ΔP) × (P/Q) = (-6/1.200) × (12.000/100) = (-0,005) × 120 = -0,6, sehingga |Ed| = 0,6 < 1 (inelastis). Persentase penurunan kuantitas lebih kecil daripada persentase kenaikan harga.",
        },
        {
          tanya:
            "Sebuah perusahaan monopoli menghadapi kurva permintaan menurun. Jika pada output saat ini MR = 40 dan MC = 55, keputusan yang memaksimumkan laba adalah...",
          pilihan: [
            "Menambah output karena MR positif",
            "Mengurangi output sampai MR = MC",
            "Menjaga output karena laba sudah maksimum",
            "Menurunkan harga agar penjualan naik",
          ],
          jawaban: 1,
          bahas:
            "Laba maksimum tercapai saat MR = MC. Karena MC (55) > MR (40), unit terakhir justru menambah biaya lebih besar daripada penerimaan, sehingga output harus dikurangi hingga MR naik/MC turun bertemu.",
        },
        {
          tanya:
            "Pemerintah mengenakan pajak per unit pada barang dengan permintaan sangat inelastis dan penawaran elastis. Dampak insidensi pajak yang paling tepat adalah...",
          pilihan: [
            "Beban pajak sebagian besar ditanggung produsen",
            "Beban pajak sebagian besar ditanggung konsumen",
            "Beban pajak terbagi rata antara konsumen dan produsen",
            "Pajak tidak menimbulkan beban mati (deadweight loss)",
          ],
          jawaban: 1,
          bahas:
            "Pihak yang kurvanya lebih inelastis menanggung beban pajak lebih besar karena lebih sulit menyesuaikan kuantitas. Dengan permintaan sangat inelastis, konsumen hampir tidak mengurangi pembelian sehingga harga naik hampir sebesar pajak.",
        },
      ],
      video: "mikroekonomi permintaan penawaran elastisitas OSN SMA",
      ar: "ekonomi",
    },
    {
      slug: "makroekonomi",
      judul: "Makroekonomi",
      ringkas:
        "Makroekonomi menganalisis kinerja perekonomian secara agregat melalui indikator seperti output, inflasi, pengangguran, dan neraca pembayaran. Fokusnya adalah memahami fluktuasi siklus bisnis serta peran kebijakan fiskal dan moneter dalam menstabilkan ekonomi.",
      poin: [
        {
          istilah: "Pendapatan nasional dan PDB",
          isi: "PDB mengukur nilai barang dan jasa akhir yang diproduksi dalam wilayah pada periode tertentu; pendekatan pengeluaran (C+I+G+NX), pendapatan, dan produksi harus menghasilkan nilai yang setara.",
        },
        {
          istilah: "Inflasi dan pengangguran",
          isi: "Inflasi adalah kenaikan tingkat harga umum yang diukur CPI/IHK, sedangkan pengangguran mencerminkan tenaga kerja yang mencari kerja; jangka pendek terdapat trade-off (kurva Phillips), tetapi jangka panjang ditentukan faktor struktural.",
        },
        {
          istilah: "Kebijakan fiskal dan moneter",
          isi: "Kebijakan fiskal mengatur pajak dan belanja pemerintah untuk memengaruhi permintaan agregat, sementara kebijakan moneter mengendalikan jumlah uang beredar dan suku bunga untuk menjaga stabilitas harga dan mendukung pertumbuhan.",
        },
        {
          istilah: "Model AD-AS dan multiplier",
          isi: "Keseimbangan makro terjadi pada perpotongan permintaan agregat dan penawaran agregat; perubahan belanja otonom diperbesar oleh efek pengganda yang besarnya dipengaruhi kecenderungan mengonsumsi marjinal dan kebocoran.",
        },
        {
          istilah: "Uang, perbankan, dan kebijakan moneter",
          isi: "Jumlah uang beredar (M1, M2) dipengaruhi operasi pasar terbuka, suku bunga diskonto, dan rasio cadangan wajib. Bank sentral menjaga stabilitas nilai rupiah dan inflasi melalui instrumen tersebut serta koordinasi dengan kebijakan fiskal.",
        },
        {
          istilah: "Siklus ekonomi dan kesenjangan output",
          isi: "Perekonomian berfluktuasi antara ekspansi, puncak, resesi, dan pemulihan. Output gap mengukur selisih PDB aktual terhadap PDB potensial; pengangguran siklikal dan tekanan inflasi bergerak mengikuti fase siklus ekonomi.",
        },
      ],
      rumus: [
        {
          nama: "PDB pendekatan pengeluaran",
          rumus: "Y = C + I + G + (X - M)",
          ket: "C konsumsi, I investasi, G belanja pemerintah, X ekspor, M impor. (X-M) adalah ekspor neto.",
        },
        {
          nama: "Pengganda pengeluaran sederhana",
          rumus: "k = 1 / (1 - MPC) = 1 / MPS",
          ket: "MPC kecenderungan mengonsumsi marjinal, MPS kecenderungan menabung marjinal. Perubahan output ΔY = k × ΔA.",
        },
        {
          nama: "PDB riil dan deflator PDB",
          rumus: "PDB riil = (PDB nominal / Deflator PDB) × 100",
          ket: "Deflator PDB = (PDB nominal / PDB riil) × 100; dipakai untuk memisahkan perubahan harga dari perubahan kuantitas.",
        },
        {
          nama: "Persamaan kuantitas uang",
          rumus: "M × V = P × T",
          ket: "M jumlah uang beredar, V perputaran uang, P tingkat harga, T volume transaksi. Dalam jangka panjang pertumbuhan uang berlebihan mendorong inflasi.",
        },
      ],
      tryout: [
        {
          tanya:
            "Pada perekonomian tertutup sederhana, MPC = 0,8 dan pemerintah menaikkan belanja sebesar 50 triliun rupiah. Kenaikan pendapatan keseimbangan sebesar...",
          pilihan: ["50 triliun", "200 triliun", "250 triliun", "400 triliun"],
          jawaban: 2,
          bahas:
            "Pengganda k = 1/(1-MPC) = 1/0,2 = 5. Maka ΔY = k × ΔG = 5 × 50 = 250 triliun. Pilihan 200 triliun salah karena menggunakan k=4 (lupa menambah dampak awal).",
        },
        {
          tanya:
            "Bank sentral menjual surat berharga pemerintah di pasar terbuka. Mekanisme transmisi yang paling tepat adalah...",
          pilihan: [
            "Cadangan bank naik, suku bunga turun, investasi naik",
            "Cadangan bank turun, suku bunga naik, permintaan agregat turun",
            "Jumlah uang beredar naik, inflasi langsung turun",
            "Nilai tukar melemah sehingga impor naik",
          ],
          jawaban: 1,
          bahas:
            "Penjualan SBN menyerap likuiditas sehingga cadangan bank berkurang, suku bunga cenderung naik, investasi dan konsumsi sensitif bunga melemah, lalu permintaan agregat turun. Ini kebijakan moneter kontraktif.",
        },
        {
          tanya:
            "Jika PDB nominal naik 9% sementara inflasi (deflator PDB) 5%, maka pertumbuhan PDB riil kira-kira...",
          pilihan: ["14%", "4%", "45%", "-4%"],
          jawaban: 1,
          bahas:
            "Pertumbuhan riil ≈ pertumbuhan nominal − inflasi = 9% − 5% = 4%. PDB riil menghilangkan efek kenaikan harga sehingga mencerminkan perubahan volume output sebenarnya.",
        },
      ],
      video: "makroekonomi PDB inflasi kebijakan fiskal moneter OSN SMA",
      ar: "ekonomi",
    },
    {
      slug: "keuangan",
      judul: "Keuangan",
      ringkas:
        "Topik keuangan membahas pengelolaan uang, instrumen pasar keuangan, serta keputusan investasi dan pendanaan oleh individu maupun perusahaan. Pemahaman nilai waktu uang, risiko-imbal hasil, dan fungsi intermediasi keuangan sangat penting untuk analisis ekonomi modern.",
      poin: [
        {
          istilah: "Nilai waktu uang",
          isi: "Uang hari ini lebih bernilai daripada jumlah sama di masa depan karena potensi imbal hasil; konsep nilai kini dan nilai masa depan dipakai untuk menilai investasi, pinjaman, dan anuitas.",
        },
        {
          istilah: "Sistem dan instrumen keuangan",
          isi: "Bank, pasar modal, dan lembaga keuangan nonbank menyalurkan dana dari pihak surplus ke defisit melalui instrumen seperti deposito, obligasi, saham, dan reksa dana dengan profil risiko-return berbeda.",
        },
        {
          istilah: "Risiko, imbal hasil, dan diversifikasi",
          isi: "Imbal hasil yang lebih tinggi umumnya menuntut risiko lebih besar; diversifikasi portofolio menurunkan risiko tidak sistematis, sedangkan risiko sistematis tetap ada dan dikompensasi premi risiko.",
        },
        {
          istilah: "Laporan keuangan dasar",
          isi: "Neraca, laporan laba rugi, dan arus kas memberikan informasi posisi, kinerja, dan likuiditas; rasio keuangan digunakan untuk menilai profitabilitas, solvabilitas, dan efisiensi perusahaan.",
        },
        {
          istilah: "Bunga majemuk dan anuitas",
          isi: "Nilai uang berubah karena bunga majemuk dan inflasi. Anuitas mengubah rangkaian pembayaran sama besar menjadi nilai kini atau nilai akhir; prinsip ini dipakai untuk menghitung cicilan kredit, tabungan pensiun, dan imbal hasil investasi.",
        },
        {
          istilah: "Pasar modal dan lembaga keuangan",
          isi: "Saham, obligasi, dan reksa dana memfasilitasi aliran dana dari penabung ke pelaku usaha. Harga aset mencerminkan ekspektasi arus kas dan risiko; bank, asuransi, dan pasar modal diawasi untuk menjaga stabilitas sistem keuangan.",
        },
      ],
      rumus: [
        {
          nama: "Nilai kini (present value)",
          rumus: "PV = FV / (1 + r)^n",
          ket: "FV nilai masa depan, r suku bunga per periode, n jumlah periode. Digunakan untuk mendiskontokan arus kas masa depan.",
        },
        {
          nama: "Rasio lancar (current ratio)",
          rumus: "Current Ratio = Aset Lancar / Liabilitas Jangka Pendek",
          ket: "Mengukur kemampuan memenuhi kewajiban jangka pendek; nilai terlalu rendah menandakan risiko likuiditas.",
        },
        {
          nama: "Bunga majemuk",
          rumus: "FV = PV × (1 + r)^n",
          ket: "FV nilai akhir, PV nilai kini, r suku bunga per periode, n jumlah periode. Jika bunga dimajemukkan m kali per tahun, r dibagi m dan n dikali m.",
        },
        {
          nama: "Nilai bersih sekarang (NPV)",
          rumus: "NPV = Σ (CF_t / (1 + r)^t) - C0",
          ket: "CF_t arus kas periode t, C0 investasi awal, r tingkat diskonto. Proyek layak dilanjutkan bila NPV positif.",
        },
      ],
      tryout: [
        {
          tanya:
            "Sebuah obligasi membayar Rp1.100.000 satu tahun lagi. Jika suku bunga pasar 10% per tahun, nilai kini obligasi tersebut adalah...",
          pilihan: ["Rp1.000.000", "Rp1.010.000", "Rp1.100.000", "Rp1.210.000"],
          jawaban: 0,
          bahas:
            "PV = FV/(1+r)^n = 1.100.000/(1,1)^1 = 1.000.000. Jika suku bunga pasar naik, PV akan turun, yang menjelaskan hubungan terbalik harga obligasi dan suku bunga.",
        },
        {
          tanya:
            "Seorang investor memegang saham dari banyak emiten di berbagai sektor. Tindakan ini paling efektif mengurangi...",
          pilihan: [
            "Risiko sistematis seperti resesi global",
            "Risiko tidak sistematis seperti gagal panen satu emiten",
            "Seluruh risiko sehingga imbal hasil pasti",
            "Risiko suku bunga pada seluruh obligasi negara",
          ],
          jawaban: 1,
          bahas:
            "Diversifikasi menyebar paparan pada kejadian spesifik perusahaan/sektor (risiko tidak sistematis). Risiko sistematis yang memengaruhi pasar secara luas tidak bisa dihilangkan dengan diversifikasi saja.",
        },
        {
          tanya:
            "Perusahaan A memiliki aset lancar Rp400 juta dan liabilitas jangka pendek Rp500 juta, sedangkan laba bersihnya meningkat. Pernyataan yang paling tepat adalah...",
          pilihan: [
            "Likuiditas baik karena laba meningkat",
            "Likuiditas tertekan karena current ratio 0,8",
            "Solvabilitas pasti buruk karena laba tidak relevan",
            "Perusahaan tidak memiliki risiko kebangkrutan",
          ],
          jawaban: 1,
          bahas:
            "Current ratio = 400/500 = 0,8 (< 1), artinya aset lancar tidak cukup menutup kewajiban jangka pendek. Laba meningkat tidak otomatis menjamin likuiditas karena laba bukan kas dan bisa tertahan di piutang/persediaan.",
        },
      ],
      video: "nilai waktu uang dan pasar modal OSN ekonomi SMA",
      ar: "ekonomi",
    },
    {
      slug: "ekonomi-internasional",
      judul: "Ekonomi Internasional",
      ringkas:
        "Ekonomi internasional mempelajari perdagangan antarnegara, aliran modal, dan sistem pembayaran internasional. Analisisnya menjelaskan mengapa negara berdagang, bagaimana nilai tukar terbentuk, serta dampak kebijakan proteksi dan integrasi ekonomi.",
      poin: [
        {
          istilah: "Keunggulan komparatif dan manfaat perdagangan",
          isi: "Negara memperoleh manfaat dengan berspesialisasi pada barang berbiaya peluang relatif lebih rendah (keunggulan komparatif), lalu berdagang; dasar ini tetap berlaku meski satu negara unggul mutlak di semua barang.",
        },
        {
          istilah: "Neraca pembayaran",
          isi: "Mencatat transaksi ekonomi dengan luar negeri dalam akun berjalan, akun modal/finansial, dan selisih perhitungan; defisit akun berjalan berarti negara membiayai selisihnya dengan arus modal masuk atau penurunan cadangan devisa.",
        },
        {
          istilah: "Nilai tukar",
          isi: "Harga mata uang asing dapat bersifat mengambang, tetap, atau terkendali; apresiasi membuat impor lebih murah dan ekspor lebih mahal, sedangkan depresiasi memberi efek sebaliknya dengan jeda penyesuaian (J-curve).",
        },
        {
          istilah: "Proteksi dan integrasi ekonomi",
          isi: "Tarif, kuota, dan subsidi melindungi produsen domestik tetapi menimbulkan distorsi dan kerugian kesejahteraan; integrasi seperti kawasan perdagangan bebas menurunkan hambatan antaranggota namun bisa menciptakan trade creation/diversion.",
        },
        {
          istilah: "Kurs dan paritas daya beli",
          isi: "Nilai tukar nominal menyatakan harga mata uang asing dalam rupiah, sedangkan nilai tukar riil memperhitungkan perbedaan tingkat harga. Paritas daya beli (PPP) menjelaskan kecenderungan kurs jangka panjang menuju kesamaan daya beli antarnegara.",
        },
        {
          istilah: "Kebijakan perdagangan dan integrasi ekonomi",
          isi: "Tarif, kuota, subsidi ekspor, dan standar teknis memengaruhi volume serta kesejahteraan perdagangan. Integrasi seperti FTA, customs union, dan pasar bersama menurunkan hambatan antarnegara, tetapi dapat menimbulkan trade diversion.",
        },
      ],
      rumus: [
        {
          nama: "Nilai tukar riil",
          rumus: "RER = E × (P*/P)",
          ket: "E nilai tukar nominal (rupiah per dolar), P* harga luar negeri, P harga domestik. RER naik berarti barang domestik relatif lebih murah/kompetitif.",
        },
        {
          nama: "Syarat perdagangan (terms of trade)",
          rumus: "TOT = (Indeks Harga Ekspor / Indeks Harga Impor) × 100",
          ket: "TOT naik berarti nilai ekspor relatif membaik terhadap impor, sehingga daya beli ekspor meningkat.",
        },
        {
          nama: "Paritas daya beli (PPP)",
          rumus: "E_PPP = P_domestik / P_asing",
          ket: "Kurs teoretis ketika satu unit mata uang memiliki daya beli yang sama di kedua negara; dalam praktik sering ditulis E = P/P*.",
        },
        {
          nama: "Harga domestik dengan tarif ad valorem",
          rumus: "P_d = P_w × (1 + t)",
          ket: "P_w harga dunia, t tarif dalam desimal. Tarif menaikkan harga bagi konsumen, melindungi produsen domestik, dan mengurangi surplus konsumen.",
        },
      ],
      tryout: [
        {
          tanya:
            "Negara A dapat memproduksi 1 unit kain dengan biaya peluang 2 unit beras, sedangkan Negara B dengan biaya peluang 3 unit beras. Berdasarkan keunggulan komparatif...",
          pilihan: [
            "Negara B mengekspor kain karena biayanya lebih besar",
            "Negara A mengekspor kain dan Negara B mengekspor beras",
            "Kedua negara tidak akan berdagang",
            "Negara A mengekspor beras karena lebih efisien mutlak",
          ],
          jawaban: 1,
          bahas:
            "Biaya peluang kain lebih rendah di Negara A (2 < 3), sehingga A memiliki keunggulan komparatif pada kain. Sebaliknya B memiliki keunggulan komparatif pada beras (1/3 kain < 1/2 kain). Spesialisasi ini meningkatkan output total.",
        },
        {
          tanya:
            "Rupiah terdepresiasi tajam terhadap dolar AS, sementara permintaan ekspor-impor Indonesia sangat inelastis dalam jangka pendek. Dampak awal yang paling mungkin adalah...",
          pilihan: [
            "Neraca perdagangan langsung membaik",
            "Neraca perdagangan sementara memburuk (efek J-curve)",
            "Ekspor turun karena harga dolar naik",
            "Impor langsung turun drastis tanpa perubahan nilai",
          ],
          jawaban: 1,
          bahas:
            "Saat volume belum sempat menyesuaikan (inelastis jangka pendek), nilai impor dalam rupiah melonjak lebih cepat daripada kenaikan penerimaan ekspor, sehingga neraca perdagangan awalnya memburuk sebelum membaik ketika volume menyesuaikan (J-curve).",
        },
        {
          tanya:
            "Pemerintah mengenakan tarif impor pada baja. Efek kesejahteraan domestik yang paling tepat adalah...",
          pilihan: [
            "Surplus konsumen naik, surplus produsen turun",
            "Surplus produsen naik, surplus konsumen turun, ada deadweight loss",
            "Total kesejahteraan pasti naik karena produksi lokal tumbuh",
            "Harga domestik turun mendekati harga dunia",
          ],
          jawaban: 1,
          bahas:
            "Tarif menaikkan harga domestik: produsen dalam negeri diuntungkan (surplus naik), konsumen dirugikan lebih besar (surplus turun), pemerintah mendapat penerimaan tarif, namun ada deadweight loss dari konsumsi yang hilang dan produksi tidak efisien.",
        },
      ],
      video: "keunggulan komparatif nilai tukar neraca pembayaran OSN ekonomi",
      ar: "ekonomi",
    },
    {
      slug: "ekonomi-pembangunan",
      judul: "Ekonomi Pembangunan",
      ringkas:
        "Ekonomi pembangunan mengkaji proses peningkatan taraf hidup jangka panjang melalui pertumbuhan, pemerataan, dan perbaikan kualitas sumber daya manusia. Isu utamanya mencakup kemiskinan, ketimpangan, peran institusi, dan keberlanjutan pembangunan.",
      poin: [
        {
          istilah: "Pertumbuhan dan pembangunan ekonomi",
          isi: "Pertumbuhan menekankan kenaikan output riil/PDB per kapita, sedangkan pembangunan mencakup perubahan struktural, penurunan kemiskinan, dan peningkatan kualitas hidup yang diukur juga oleh IPM.",
        },
        {
          istilah: "Kemiskinan dan ketimpangan",
          isi: "Kemiskinan absolut diukur terhadap garis kemiskinan, sementara ketimpangan distribusi pendapatan digambarkan oleh kurva Lorenz dan indeks Gini; pertumbuhan tidak otomatis menurunkan ketimpangan.",
        },
        {
          istilah: "Modal manusia dan institusi",
          isi: "Pendidikan, kesehatan, dan keterampilan meningkatkan produktivitas tenaga kerja; institusi yang kredibel (kepastian hukum, tata kelola baik) menurunkan biaya transaksi dan mendorong investasi.",
        },
        {
          istilah: "Pembangunan berkelanjutan",
          isi: "Pembangunan berkelanjutan menyeimbangkan tujuan ekonomi, sosial, dan lingkungan agar kebutuhan kini terpenuhi tanpa mengorbankan kemampuan generasi mendatang, termasuk pengelolaan sumber daya dan eksternalitas lingkungan.",
        },
        {
          istilah: "Teori pertumbuhan dan sumber pertumbuhan",
          isi: "Model Harrod-Domar menekankan tabungan dan rasio modal-output, sedangkan model Solow menambahkan tenaga kerja dan kemajuan teknologi sebagai sumber pertumbuhan jangka panjang. Pertumbuhan ekonomi diperlukan, tetapi belum cukup untuk pembangunan yang inklusif.",
        },
        {
          istilah: "Indeks pembangunan manusia dan capaian sosial",
          isi: "IPM menggabungkan dimensi kesehatan (umur harapan hidup), pendidikan (harapan dan rata-rata lama sekolah), serta standar hidup layak (pendapatan per kapita PPP). Indikator kemiskinan multidimensi melengkapi gambaran kesejahteraan.",
        },
      ],
      rumus: [
        {
          nama: "Indeks Gini dari kurva Lorenz",
          rumus: "G = A / (A + B)",
          ket: "A luas antara garis kesetaraan sempurna dan kurva Lorenz, A+B luas segitiga total. G mendekati 0 merata, mendekati 1 timpang.",
        },
        {
          nama: "PDB per kapita",
          rumus: "PDB per kapita = PDB riil / Jumlah penduduk",
          ket: "Indikator kasar rata-rata output per orang; tidak menangkap distribusi pendapatan dan kualitas lingkungan.",
        },
        {
          nama: "Model pertumbuhan Harrod-Domar",
          rumus: "g = s / k",
          ket: "g laju pertumbuhan ekonomi, s tingkat tabungan, k rasio modal-output inkremental (ICOR). Semakin tinggi efisiensi modal, semakin besar pertumbuhan.",
        },
        {
          nama: "Indeks Pembangunan Manusia (IPM)",
          rumus: "IPM = (I_kesehatan × I_pendidikan × I_pendapatan)^(1/3)",
          ket: "Setiap dimensi dinormalisasi ke rentang 0-1 lalu dirata-ratakan secara geometris; nilainya dikali 100 untuk skala 0-100.",
        },
      ],
      tryout: [
        {
          tanya:
            "Negara X mengalami pertumbuhan PDB riil 6% per tahun, tetapi indeks Gini naik dari 0,36 menjadi 0,42. Interpretasi yang paling tepat adalah...",
          pilihan: [
            "Pertumbuhan pasti menurunkan kemiskinan absolut",
            "Ekonomi tumbuh tetapi distribusi pendapatan menjadi lebih timpang",
            "Pendapatan seluruh penduduk turun",
            "Ketimpangan menurun karena PDB naik",
          ],
          jawaban: 1,
          bahas:
            "Kenaikan PDB riil menunjukkan pertumbuhan, namun kenaikan Gini berarti distribusi pendapatan makin tidak merata. Pertumbuhan bisa tidak inklusif bila manfaatnya terkonsentrasi pada kelompok tertentu.",
        },
        {
          tanya:
            "Sebuah program beasiswa vokasi meningkatkan keterampilan kerja lulusan miskin. Dalam kerangka pembangunan, dampak utama yang ditargetkan adalah...",
          pilihan: [
            "Meningkatkan modal manusia dan produktivitas tenaga kerja",
            "Menurunkan PDB potensial karena biaya pendidikan",
            "Meningkatkan inflasi melalui permintaan agregat saja",
            "Mengurangi ekspor barang modal",
          ],
          jawaban: 0,
          bahas:
            "Pendidikan vokasi meningkatkan modal manusia (human capital), yang menaikkan produktivitas dan peluang pendapatan. Ini mendukung pembangunan jangka panjang, bukan sekadar pertumbuhan output sesaat.",
        },
        {
          tanya:
            "Jika kurva Lorenz suatu negara mendekati garis diagonal kesetaraan sempurna, maka...",
          pilihan: [
            "Indeks Gini mendekati 1",
            "Distribusi pendapatan semakin merata",
            "Pendapatan per kapita pasti tinggi",
            "Tidak ada penduduk miskin absolut",
          ],
          jawaban: 1,
          bahas:
            "Kurva Lorenz yang dekat diagonal berarti porsi penduduk menerima porsi pendapatan yang hampir sebanding, sehingga area A mengecil dan Gini mendekati 0 (merata). Ini tidak otomatis menentukan tingkat pendapatan atau kemiskinan absolut.",
        },
      ],
      video: "ekonomi pembangunan kemiskinan indeks gini IPM OSN SMA",
      ar: "ekonomi",
    },
    {
      slug: "studi-kasus",
      judul: "Studi Kasus",
      ringkas:
        "Studi kasus ekonomi melatih kemampuan menerapkan konsep mikro, makro, dan keuangan pada persoalan nyata berbasis data. Peserta dituntut membaca grafik/tabel, mengidentifikasi masalah, memilih instrumen kebijakan, dan mengevaluasi dampak serta trade-off yang muncul.",
      poin: [
        {
          istilah: "Diagnosis masalah ekonomi",
          isi: "Langkah awal adalah mengidentifikasi indikator kunci (pertumbuhan, inflasi, pengangguran, defisit, nilai tukar) dan membedakan gejala dari penyebab struktural atau siklikal.",
        },
        {
          istilah: "Analisis data dan grafik",
          isi: "Membaca tren, menghitung laju perubahan, dan menafsirkan hubungan antarvariabel dari tabel atau grafik; kesimpulan harus konsisten dengan data, bukan asumsi umum.",
        },
        {
          istilah: "Pemilihan instrumen kebijakan",
          isi: "Kebijakan fiskal, moneter, atau struktural dipilih berdasarkan sumber masalah dan lag kebijakan; kombinasi kebijakan perlu memperhatikan konflik tujuan seperti stabilitas harga versus pertumbuhan.",
        },
        {
          istilah: "Evaluasi dampak dan trade-off",
          isi: "Setiap kebijakan memiliki biaya peluang dan efek distribusi; evaluasi yang baik membandingkan manfaat, risiko, dan kelompok yang terdampak dalam jangka pendek maupun panjang.",
        },
        {
          istilah: "Kerangka analisis biaya-manfaat dan marjinal",
          isi: "Keputusan ekonomi dievaluasi dengan membandingkan manfaat dan biaya marjinal, bukan rata-rata. Analisis biaya-manfaat serta perhitungan opportunity cost dipakai untuk menilai kelayakan proyek atau kebijakan.",
        },
        {
          istilah: "Validitas data dan komunikasi rekomendasi",
          isi: "Kesimpulan harus memisahkan fakta, asumsi, dan opini serta mempertimbangkan keterbatasan data. Rekomendasi kebijakan yang baik disertai kriteria keberhasilan, indikator terukur, dan penilaian risiko implementasi.",
        },
      ],
      rumus: [
        {
          nama: "Laju inflasi (IHK)",
          rumus: "Inflasi = ((IHKt - IHKt-1) / IHKt-1) × 100%",
          ket: "Mengukur persentase kenaikan tingkat harga umum antarperiode berdasarkan indeks harga konsumen.",
        },
        {
          nama: "Tingkat pengangguran terbuka",
          rumus: "TPT = (Jumlah penganggur / Angkatan kerja) × 100%",
          ket: "Angkatan kerja adalah penduduk bekerja plus penganggur yang aktif mencari kerja.",
        },
        {
          nama: "Nilai bersih sekarang (NPV) proyek",
          rumus: "NPV = Σ (B_t - C_t) / (1 + r)^t",
          ket: "B_t manfaat dan C_t biaya pada periode t, r tingkat diskonto sosial. Proyek layak bila NPV > 0.",
        },
        {
          nama: "Rasio manfaat-biaya (BCR)",
          rumus: "BCR = Σ (B_t / (1 + r)^t) / Σ (C_t / (1 + r)^t)",
          ket: "BCR > 1 menunjukkan manfaat terdiskonto melebihi biaya terdiskonto; semakin besar nilainya semakin layak proyek.",
        },
      ],
      tryout: [
        {
          tanya:
            "Data suatu negara: inflasi 8% (tinggi), pertumbuhan 1% (melambat), dan defisit anggaran 5% PDB. Kebijakan yang paling koheren untuk stabilisasi jangka pendek adalah...",
          pilihan: [
            "Fiskal ekspansif dan moneter longgar",
            "Fiskal kontraktif terukur dipadukan moneter ketat",
            "Menaikkan belanja pemerintah dan menurunkan suku bunga",
            "Mencetak uang untuk menutup defisit",
          ],
          jawaban: 1,
          bahas:
            "Masalah utama adalah inflasi tinggi dengan defisit besar. Fiskal kontraktif (menahan defisit/belanja) dan moneter ketat (menaikkan suku bunga) menekan permintaan agregat dan inflasi; opsi ekspansif atau monetisasi defisit justru memperburuk inflasi.",
        },
        {
          tanya:
            "IHK tahun 2024 = 120 dan IHK tahun 2025 = 126. Tingkat inflasi tahun 2025 adalah...",
          pilihan: ["5%", "6%", "10,5%", "20%"],
          jawaban: 0,
          bahas:
            "Inflasi = ((126-120)/120) × 100% = (6/120) × 100% = 5%. Penyebutnya IHK tahun dasar pembanding (2024), bukan 126.",
        },
        {
          tanya:
            "Pemerintah daerah menaikkan upah minimum secara tajam di sektor padat karya. Analisis trade-off yang paling tepat adalah...",
          pilihan: [
            "Hanya meningkatkan kesejahteraan tanpa efek samping",
            "Dapat menaikkan pendapatan pekerja yang terserap, tetapi berisiko menambah pengangguran bagi pekerja berproduktivitas rendah",
            "Selalu menurunkan inflasi karena daya beli naik",
            "Pasti meningkatkan ekspor karena biaya produksi turun",
          ],
          jawaban: 1,
          bahas:
            "Kenaikan upah minimum membantu pekerja yang tetap bekerja, tetapi jika melampaui produktivitas marjinal, perusahaan dapat mengurangi perekrutan atau jam kerja. Dampaknya bergantung pada elastisitas permintaan tenaga kerja dan kondisi pasar.",
        },
      ],
      video: "studi kasus ekonomi inflasi pengangguran kebijakan OSN SMA",
      ar: "ekonomi",
    },
  ],
  kebumian: [
    {
      slug: "geologi",
      judul: "Geologi",
      ringkas:
        "Geologi mempelajari materi penyusun Bumi, struktur, proses pembentukannya, dan sejarahnya sepanjang waktu geologis. Topik ini menjadi dasar memahami batuan, siklus geologi, tektonik lempeng, serta sumber daya dan kebencanaan geologi.",
      poin: [
        {
          istilah: "Mineral dan siklus batuan",
          isi: "Mineral dikenali dari sifat fisik (kekerasan, belahan, kilap) dan kimia; siklus batuan menjelaskan transformasi batuan beku, sedimen, dan metamorf melalui pembekuan, pelapukan, litifikasi, metamorfisme, dan peleburan.",
        },
        {
          istilah: "Tektonik lempeng",
          isi: "Litosfer terpecah menjadi lempeng yang bergerak di atas astenosfer; interaksi batas divergen, konvergen, dan transform menghasilkan punggungan tengah samudra, busur gunung api, palung, gempa, dan pembentukan pegunungan.",
        },
        {
          istilah: "Struktur geologi dan deformasi",
          isi: "Gaya tektonik menghasilkan lipatan, sesar, dan rekahan; prinsip superposisi, potong-memotong, dan hubungan inklusi digunakan untuk menafsir urutan kejadian geologi.",
        },
        {
          istilah: "Kebencanaan geologi",
          isi: "Gempa, letusan gunung api, dan gerakan massa dipengaruhi kondisi geologi lokal; mitigasi memerlukan pemahaman sumber, jalur, dan karakter material Bumi.",
        },
        {
          istilah: "Batuan beku, sedimen, dan metamorf",
          isi: "Batuan beku diklasifikasikan berdasarkan komposisi mineral dan tekstur (faneritik atau afanitik), batuan sedimen berdasarkan ukuran butir dan asal (klastik, kimia, organik), sedangkan batuan metamorf berdasarkan jenis metamorfisme (kontak atau regional) dan tekstur foliasi.",
        },
        {
          istilah: "Stratigrafi dan skala waktu geologi",
          isi: "Prinsip superposisi, horizontalitas awal, kesinambungan lateral, dan biostratigrafi menyusun urutan lapisan. Eon, era, periode, dan kala membagi sejarah Bumi dari Hadean hingga Kuarter; batas waktu ditandai perubahan fosil dan peristiwa global.",
        },
      ],
      rumus: [
        {
          nama: "Hukum umur paruh peluruhan radioaktif",
          rumus: "N = N0 × (1/2)^(t/T1/2)",
          ket: "N sisa isotop induk, N0 jumlah awal, t waktu berlalu, T1/2 waktu paruh. Dasar penentuan umur absolut batuan/mineral.",
        },
        {
          nama: "Gradien geotermal",
          rumus: "G = ΔT / Δz",
          ket: "Perubahan suhu per satuan kedalaman; rata-rata kerak benua sekitar 25-30 °C/km namun bervariasi menurut setting tektonik.",
        },
        {
          nama: "Porositas batuan",
          rumus: "φ = (V_rongga / V_total) × 100%",
          ket: "Perbandingan volume ruang kosong terhadap volume total batuan; menentukan kemampuan menyimpan fluida seperti air atau minyak.",
        },
        {
          nama: "Hukum Darcy (aliran air tanah)",
          rumus: "Q = K × A × (Δh / L)",
          ket: "Q debit aliran, K konduktivitas hidrolik, A luas penampang, Δh/L gradien hidrolik. Menggambarkan aliran laminar melalui medium berpori.",
        },
      ],
      tryout: [
        {
          tanya:
            "Suatu mineral radioaktif memiliki waktu paruh 100 juta tahun. Jika dalam sampel tersisa 25% isotop induk, umur sampel tersebut adalah...",
          pilihan: ["50 juta tahun", "100 juta tahun", "200 juta tahun", "400 juta tahun"],
          jawaban: 2,
          bahas:
            "Sisa 25% = (1/2)^2, berarti telah berlangsung 2 kali waktu paruh. Umur = 2 × 100 juta = 200 juta tahun. Sisa 50% baru satu kali waktu paruh.",
        },
        {
          tanya:
            "Zona subduksi antara lempeng samudra dan lempeng benua umumnya ditandai oleh...",
          pilihan: [
            "Palung laut, busur gunung api, dan gempa benioff",
            "Punggungan tengah samudra dan sesar transform",
            "Dataran abisal tanpa aktivitas seismik",
            "Pembentukan kerak samudra baru secara simetris",
          ],
          jawaban: 0,
          bahas:
            "Pada subduksi, lempeng samudra menunjam membentuk palung, melepas fluida yang memicu peleburan dan busur gunung api, serta menghasilkan gempa pada zona Benioff. Punggungan tengah samudra justru ciri divergen.",
        },
        {
          tanya:
            "Pada singkapan batuan yang tidak terbalik, lapisan A terpotong oleh sesar F dan lapisan B menindih A secara horizontal. Urutan kejadian dari tertua ke termuda adalah...",
          pilihan: ["B, A, F", "A, F, B", "A, B, F", "F, A, B"],
          jawaban: 1,
          bahas:
            "Menurut superposisi A lebih tua dari B karena ada di bawah. Sesar F memotong A tetapi tidak disebut memotong B, dan B menindih A setelah deformasi; urutan paling konsisten: A terendapkan, lalu F memotong A, lalu B terendapkan.",
        },
      ],
      video: "geologi tektonik lempeng siklus batuan OSN kebumian SMA",
      ar: "bumi",
    },
    {
      slug: "meteorologi",
      judul: "Meteorologi",
      ringkas:
        "Meteorologi mempelajari atmosfer, proses fisika yang mengendalikan cuaca, serta dinamika sirkulasi udara. Pemahaman variabel tekanan, suhu, kelembapan, dan kestabilan atmosfer penting untuk menjelaskan awan, presipitasi, dan fenomena cuaca ekstrem.",
      poin: [
        {
          istilah: "Struktur dan komposisi atmosfer",
          isi: "Atmosfer tersusun berlapis (troposfer hingga termosfer) dengan profil suhu berbeda; troposfer menjadi tempat sebagian besar cuaca karena mengandung uap air dan mengalami pemanasan dari permukaan.",
        },
        {
          istilah: "Kelembapan dan pembentukan awan",
          isi: "Udara naik mengembang dan mendingin secara adiabatik; ketika mencapai titik embun, uap air mengembun pada inti kondensasi membentuk awan dan berpotensi presipitasi bergantung pada kestabilan dan kadar air.",
        },
        {
          istilah: "Tekanan udara dan angin",
          isi: "Perbedaan tekanan menghasilkan gaya gradien tekanan yang menggerakkan udara; gaya Coriolis dan gesekan memodifikasi arah angin sehingga membentuk sirkulasi siklon/antisiklon dan angin geostropik.",
        },
        {
          istilah: "Sistem cuaca dan front",
          isi: "Pertemuan massa udara berbeda sifat memunculkan front dingin, hangat, atau oklusi; sistem tropis seperti siklon tropis memperoleh energi dari pelepasan panas laten di atas laut hangat.",
        },
        {
          istilah: "Radiasi dan neraca energi atmosfer",
          isi: "Atmosfer memanas terutama dari permukaan bumi melalui radiasi inframerah, konduksi, dan konveksi. Neraca radiasi menentukan suhu rata-rata Bumi dan menjadi dasar pemahaman efek rumah kaca serta perubahan iklim.",
        },
        {
          istilah: "Stabilitas atmosfer dan cuaca ekstrem",
          isi: "Udara yang naik mendingin mengikuti lapse rate; stabilitas atmosfer menentukan apakah awan tumbuh vertikal. Ketidakstabilan memicu badai konvektif, sedangkan interaksi monsun, El Niño-La Niña, dan siklon tropis membentuk pola cuaca ekstrem di Indonesia.",
        },
      ],
      rumus: [
        {
          nama: "Kelembapan relatif",
          rumus: "RH = (e / es) × 100%",
          ket: "e tekanan uap aktual, es tekanan uap jenuh pada suhu yang sama. RH 100% menunjukkan udara jenuh.",
        },
        {
          nama: "Laju susut adiabatik kering (DALR)",
          rumus: "Γd ≈ 9,8 °C/km",
          ket: "Parsel udara kering tak jenuh mendingin sekitar 9,8 °C tiap naik 1 km; dibandingkan dengan laju lapse lingkungan untuk menilai kestabilan.",
        },
        {
          nama: "Parameter Coriolis",
          rumus: "f = 2Ω sin φ",
          ket: "Ω kecepatan sudut rotasi Bumi (7,29 × 10^-5 rad/s), φ lintang. Menentukan pembelokan angin dan arus laut; nol di ekuator.",
        },
        {
          nama: "Persamaan hidrostatik atmosfer",
          rumus: "dp/dz = -ρ g",
          ket: "Tekanan berkurang terhadap ketinggian sesuai densitas udara ρ dan gravitasi g; dasar perhitungan tekanan dan ketinggian atmosfer.",
        },
      ],
      tryout: [
        {
          tanya:
            "Suhu udara permukaan 30 °C dengan laju lapse lingkungan 12 °C/km. Jika parsel udara kering naik, kondisi atmosfer bersifat...",
          pilihan: [
            "Stabil mutlak karena udara naik selalu lebih hangat",
            "Tidak stabil karena parsel lebih hangat dari lingkungan saat naik",
            "Netral karena suhu turun",
            "Inversi suhu",
          ],
          jawaban: 1,
          bahas:
            "Parsel kering mendingin 9,8 °C/km, lebih lambat dari lingkungan (12 °C/km). Akibatnya parsel yang terangkat tetap lebih hangat dan kurang rapat daripada lingkungannya, sehingga terus naik (tidak stabil).",
        },
        {
          tanya:
            "Pada belahan bumi utara, angin di sekitar pusat tekanan rendah dekat permukaan berputar...",
          pilihan: [
            "Searah jarum jam dan menjauhi pusat",
            "Berlawanan jarum jam dan menuju pusat",
            "Searah jarum jam dan menuju pusat",
            "Lurus mengikuti isobar tanpa belok",
          ],
          jawaban: 1,
          bahas:
            "Gaya gradien tekanan menuju pusat rendah, gaya Coriolis membelokkan ke kanan di belahan bumi utara, dan gesekan dekat permukaan membuat angin menyilang isobar menuju pusat. Hasilnya sirkulasi siklonik berlawanan jarum jam yang konvergen.",
        },
        {
          tanya:
            "Jika suhu udara tetap tetapi kandungan uap air meningkat, maka kelembapan relatif akan...",
          pilihan: ["Turun", "Tetap", "Naik", "Menjadi nol"],
          jawaban: 2,
          bahas:
            "RH = (e/es) × 100%. Suhu tetap berarti es (tekanan uap jenuh) tetap, sedangkan tambahan uap air menaikkan e. Karena pembilang naik dan penyebut tetap, RH meningkat.",
        },
      ],
      video: "meteorologi atmosfer awan angin front OSN kebumian SMA",
      ar: "bumi",
    },
    {
      slug: "oseanografi",
      judul: "Oseanografi",
      ringkas:
        "Oseanografi mempelajari sifat fisik, kimia, geologi, dan dinamika lautan serta interaksinya dengan atmosfer dan iklim. Topik ini mencakup struktur kolom air laut, sirkulasi arus, gelombang, pasang surut, dan peran laut dalam sistem Bumi.",
      poin: [
        {
          istilah: "Sifat fisik air laut",
          isi: "Salinitas, suhu, dan tekanan menentukan densitas air laut; stratifikasi membentuk lapisan permukaan, termoklin/haloklin, dan massa air dalam yang mengendalikan pencampuran vertikal.",
        },
        {
          istilah: "Sirkulasi arus laut",
          isi: "Arus permukaan digerakkan angin dan dibelokkan oleh efek Coriolis serta konfigurasi benua (gyre), sedangkan sirkulasi termohalin digerakkan perbedaan densitas akibat suhu dan salinitas.",
        },
        {
          istilah: "Gelombang dan pasang surut",
          isi: "Gelombang permukaan terutama dibangkitkan angin, sementara tsunami dipicu gangguan dasar laut; pasang surut dihasilkan gaya gravitasi Bulan-Matahari dan dipengaruhi resonansi bentuk cekungan.",
        },
        {
          istilah: "Interaksi laut-atmosfer",
          isi: "Pertukaran panas dan uap air antara laut dan atmosfer memengaruhi cuaca-iklim; fenomena ENSO (El Nino/La Nina) mengubah pola suhu permukaan laut Pasifik dan berdampak pada presipitasi regional.",
        },
        {
          istilah: "Topografi dasar laut dan sedimen",
          isi: "Relief dasar laut meliputi paparan benua, lereng benua, palung, punggungan tengah samudra, dan dataran abisal. Sedimen laut berasal dari daratan, vulkanisme, dan sisa organisme; laju pengendapannya mencerminkan kedalaman serta arus.",
        },
        {
          istilah: "Kimia air laut dan siklus karbon",
          isi: "Salinitas, pH, dan gas terlarut menentukan kehidupan laut. Laut menyerap karbon dioksida atmosfer dan mengangkutnya ke laut dalam melalui pompa biologis serta sirkulasi termohalin; pengasaman laut mengganggu organisme bercangkang.",
        },
      ],
      rumus: [
        {
          nama: "Kecepatan gelombang laut dalam (aproksimasi)",
          rumus: "c = √(gλ / 2π)",
          ket: "Untuk gelombang air dalam (kedalaman > λ/2), c kecepatan fasa, g percepatan gravitasi, λ panjang gelombang. Gelombang panjang merambat lebih cepat.",
        },
        {
          nama: "Salinitas praktis (konsep)",
          rumus: "S ≈ (massa garam terlarut / massa air laut) × 1000‰",
          ket: "Salinitas rata-rata laut ~35‰. Naik jika evaporasi tinggi atau pembentukan es laut, turun karena presipitasi dan limpasan sungai.",
        },
        {
          nama: "Tekanan hidrostatik laut",
          rumus: "p = ρ × g × h",
          ket: "Tekanan bertambah sekitar 1 atm setiap kenaikan kedalaman 10 meter karena densitas air laut sekitar 1.025 kg/m³.",
        },
        {
          nama: "Periode gelombang",
          rumus: "T = λ / c",
          ket: "T periode, λ panjang gelombang, c kecepatan rambat. Untuk gelombang laut dalam berlaku c = √(gλ / 2π).",
        },
      ],
      tryout: [
        {
          tanya:
            "Di wilayah laut subtropis dengan evaporasi tinggi dan curah hujan rendah, salinitas permukaan cenderung...",
          pilihan: [
            "Lebih rendah dari rata-rata karena air menguap",
            "Lebih tinggi dari rata-rata karena air murni lebih banyak menguap",
            "Sama dengan rata-rata global selalu",
            "Nol karena garam ikut menguap",
          ],
          jawaban: 1,
          bahas:
            "Evaporasi mengangkat air murni tetapi meninggalkan garam terlarut, sehingga konsentrasi garam (salinitas) meningkat. Presipitasi/limpasan besar justru menurunkan salinitas.",
        },
        {
          tanya:
            "Upwelling pantai yang kuat umumnya berdampak pada produktivitas perikanan karena...",
          pilihan: [
            "Air permukaan hangat menumpuk di pantai",
            "Air dalam yang kaya nutrien naik ke permukaan",
            "Salinitas turun drastis sehingga ikan bertelur",
            "Gelombang tsunami membawa plankton",
          ],
          jawaban: 1,
          bahas:
            "Upwelling mengangkat massa air dingin dari kedalaman yang kaya nitrat/fosfat ke zona fotik. Nutrien ini memacu fitoplankton sebagai dasar rantai makanan, sehingga produktivitas perikanan meningkat.",
        },
        {
          tanya:
            "Saat terjadi El Nino di Pasifik ekuatorial, kondisi yang umum teramati adalah...",
          pilihan: [
            "Pemanasan SST Pasifik timur dan pergeseran konveksi ke timur",
            "Penguatan trade wind dan pendinginan Pasifik timur",
            "SST Pasifik timur mendingin drastis",
            "Tidak ada perubahan pola hujan global",
          ],
          jawaban: 0,
          bahas:
            "El Nino ditandai melemahnya angin pasat, berkurangnya upwelling di Pasifik timur, dan pemanasan SST di timur-tengah. Zona konveksi hujan bergeser ke timur, mengubah pola curah hujan termasuk kekeringan di Indonesia bagian timur.",
        },
      ],
      video: "oseanografi arus laut upwelling ENSO OSN kebumian SMA",
      ar: "bumi",
    },
    {
      slug: "geofisika",
      judul: "Geofisika",
      ringkas:
        "Geofisika menerapkan prinsip fisika untuk memahami interior Bumi, medan fisisnya, dan proses dinamis seperti gempa. Metode geofisika digunakan untuk mencitra struktur bawah permukaan, memantau bahaya, serta eksplorasi sumber daya.",
      poin: [
        {
          istilah: "Gelombang seismik",
          isi: "Gempa menghasilkan gelombang badan P (longitudinal, lebih cepat, lewat padat-cair) dan S (transversal, hanya lewat padat) serta gelombang permukaan; perbedaan waktu tiba digunakan untuk melokalisasi episentrum dan mempelajari interior Bumi.",
        },
        {
          istilah: "Struktur interior Bumi",
          isi: "Diskontinuitas kecepatan seismik (Moho, Gutenberg, Lehmann) menandai batas kerak-mantel-inti; zona bayangan gelombang S membuktikan inti luar bersifat cair.",
        },
        {
          istilah: "Medan gravitasi dan magnet Bumi",
          isi: "Anomali gravitasi mencerminkan variasi densitas bawah permukaan, sedangkan medan magnet Bumi yang bersifat dipol dan berubah-ubah terekam sebagai paleomagnetisme pada batuan dasar laut.",
        },
        {
          istilah: "Metode survei geofisika",
          isi: "Metode seismik, gravitasi, magnetik, dan geolistrik saling melengkapi untuk mengidentifikasi struktur, reservoir, atau patahan; interpretasi memerlukan model fisis dan kontrol geologi.",
        },
        {
          istilah: "Seismologi dan karakterisasi gempa",
          isi: "Gelombang P (longitudinal) lebih cepat daripada gelombang S (transversal), dan hanya P yang merambat melalui cairan sehingga struktur inti Bumi dapat disimpulkan. Magnitudo mengukur energi gempa, sedangkan intensitas menggambarkan dampak di permukaan.",
        },
        {
          istilah: "Gaya berat, isostasi, dan metode geolistrik",
          isi: "Anomali gaya berat mencerminkan perbedaan densitas batuan dan keadaan isostasi kerak. Survei gravitasi, magnetik, seismik, dan resistivitas listrik digunakan untuk memetakan struktur bawah permukaan, geotermal, dan sumber daya.",
        },
      ],
      rumus: [
        {
          nama: "Selisih waktu tiba gelombang P dan S",
          rumus: "Δt = ts - tp = D (1/Vs - 1/Vp)",
          ket: "D jarak episentrum ke stasiun, Vp dan Vs kecepatan gelombang P dan S. Semakin besar Δt, semakin jauh episentrum.",
        },
        {
          nama: "Hukum gravitasi Newton (dasar anomali)",
          rumus: "g = G M / r^2",
          ket: "Percepatan gravitasi bergantung massa M dan jarak r; variasi lokal g menunjukkan kontras densitas bawah permukaan.",
        },
        {
          nama: "Magnitudo momen gempa",
          rumus: "M_w = (2/3) log10(M_0) - 10,7",
          ket: "M0 momen seismik dalam dyne·cm. Skala magnitudo momen lebih akurat untuk gempa besar dibandingkan skala Richter.",
        },
        {
          nama: "Hukum Snell pada gelombang seismik",
          rumus: "sin i1 / V1 = sin i2 / V2",
          ket: "i sudut datang terhadap normal, V kecepatan gelombang pada lapisan. Menjelaskan pembiasan dan pemantulan gelombang di batas lapisan.",
        },
      ],
      tryout: [
        {
          tanya:
            "Stasiun seismik mencatat gelombang P tiba pukul 10:00:00 dan gelombang S pukul 10:00:40. Jika Vp = 6 km/s dan Vs = 4 km/s, jarak episentrum dari stasiun adalah...",
          pilihan: ["120 km", "240 km", "480 km", "960 km"],
          jawaban: 2,
          bahas:
            "Δt = 40 s. D = Δt / (1/Vs - 1/Vp) = 40 / (1/4 - 1/6) = 40 / ((3-2)/12) = 40 / (1/12) = 480 km. Gunakan selisih slowness (1/V), bukan selisih kecepatan.",
        },
        {
          tanya:
            "Keberadaan zona bayangan gelombang S pada sudut 103°-180° dari episentrum menjadi bukti bahwa...",
          pilihan: [
            "Kerak Bumi sangat tipis",
            "Inti luar Bumi berwujud cair",
            "Mantel Bumi berwujud gas",
            "Gelombang P tidak bisa melewati inti",
          ],
          jawaban: 1,
          bahas:
            "Gelombang S tidak dapat merambat melalui fluida. Hilangnya S pada zona bayangan luas menunjukkan adanya lapisan cair, yaitu inti luar. Gelombang P tetap melewati inti tetapi dibiaskan.",
        },
        {
          tanya:
            "Pola pita anomali magnetik simetris di kedua sisi punggungan tengah samudra terutama menunjukkan...",
          pilihan: [
            "Pemuaian termal kerak benua",
            "Pembentukan kerak baru dan pembalikan polaritas medan magnet",
            "Erosi sedimen oleh arus turbidit",
            "Perubahan massa jenis inti dalam",
          ],
          jawaban: 1,
          bahas:
            "Saat magma membeku di punggungan, mineral magnetik merekam arah medan magnet saat itu. Karena polaritas Bumi berbalik berkala dan kerak baru bergerak menjauh simetris, terbentuk pita magnetik cermin di kedua sisi (bukti seafloor spreading).",
        },
      ],
      video: "geofisika gelombang seismik struktur bumi OSN kebumian SMA",
      ar: "gelombang",
    },
    {
      slug: "paleontologi",
      judul: "Paleontologi",
      ringkas:
        "Paleontologi mempelajari kehidupan masa lalu melalui fosil dan jejaknya dalam batuan sedimen. Disiplin ini penting untuk merekonstruksi evolusi, lingkungan purba, serta korelasi dan penentuan umur relatif lapisan batuan.",
      poin: [
        {
          istilah: "Fosilisasi dan jenis fosil",
          isi: "Fosil terbentuk melalui proses seperti permineralisasi, cetakan, jejak, dan amber; peluang fosilisasi tinggi pada organisme bercangkang keras yang terkubur cepat dalam sedimen.",
        },
        {
          istilah: "Prinsip stratigrafi dan umur relatif",
          isi: "Superposisi, suksesi fauna, dan hubungan potong-memotong digunakan menentukan urutan umur relatif; fosil indeks membantu korelasi lapisan antarwilayah.",
        },
        {
          istilah: "Fosil indeks dan korelasi",
          isi: "Fosil indeks ideal memiliki sebaran geografis luas, kelimpahan tinggi, tetapi rentang waktu hidup pendek, sehingga efektif menandai interval waktu geologi tertentu.",
        },
        {
          istilah: "Evolusi dan lingkungan purba",
          isi: "Perubahan morfologi fosil merekam evolusi dan kepunahan; asosiasi fosil dan sedimen dipakai merekonstruksi paleolingkungan seperti laut dangkal, delta, atau darat.",
        },
        {
          istilah: "Tafonomi dan lingkungan pengendapan",
          isi: "Tafonomi mempelajari proses dari kematian organisme hingga menjadi fosil: pembusukan, transportasi, penguburan, dan mineralisasi. Lingkungan pengendapan berenergi rendah dan minim oksigen lebih mendukung keawetan fosil.",
        },
        {
          istilah: "Fosil dan rekonstruksi evolusi",
          isi: "Fosil tidak hanya tulang, tetapi juga jejak kaki, kotoran, dan cetakan. Perbandingan morfologi fosil dengan organisme modern membantu merekonstruksi hubungan kekerabatan, evolusi, dan peristiwa kepunahan massal.",
        },
      ],
      rumus: [
        {
          nama: "Penentuan umur absolut radiometrik",
          rumus: "t = (T1/2 / ln 2) × ln(1 + D/P)",
          ket: "D jumlah isotop anak, P isotop induk tersisa, T1/2 waktu paruh. Digunakan bila sistem tertutup sejak mineral terbentuk.",
        },
        {
          nama: "Laju sedimentasi",
          rumus: "Laju = tebal lapisan / selang waktu",
          ket: "Dinyatakan dalam mm/tahun atau m/juta tahun; membantu memperkirakan lama pengendapan suatu formasi.",
        },
        {
          nama: "Kesamaan fauna Jaccard (korelasi biostratigrafi)",
          rumus: "J = c / (a + b - c)",
          ket: "a jumlah spesies lokasi A, b jumlah spesies lokasi B, c spesies yang sama. Nilai mendekati 1 menunjukkan umur dan lingkungan pengendapan yang mirip.",
        },
      ],
      tryout: [
        {
          tanya:
            "Suatu fosil ditemukan tersebar luas di banyak benua tetapi hanya hadir pada lapisan berumur sempit. Fosil tersebut paling tepat digunakan sebagai...",
          pilihan: [
            "Fosil indeks untuk korelasi umur relatif",
            "Bukti mutlak umur batuan beku intrusi",
            "Penentu suhu inti Bumi",
            "Indikator mineral ekonomi",
          ],
          jawaban: 0,
          bahas:
            "Kriteria fosil indeks adalah sebaran geografis luas dan rentang waktu hidup pendek. Kombinasi ini membuatnya sangat baik untuk mengorelasikan lapisan sezaman di lokasi berbeda secara relatif.",
        },
        {
          tanya:
            "Dalam satu kolom batuan tak terbalik, lapisan bawah mengandung trilobita dan lapisan atas mengandung amonit. Kesimpulan yang paling tepat adalah...",
          pilihan: [
            "Lapisan bawah lebih muda karena fosilnya lebih kompleks",
            "Lapisan bawah lebih tua daripada lapisan atas",
            "Kedua lapisan berumur sama",
            "Amonit hidup lebih dulu daripada trilobita",
          ],
          jawaban: 1,
          bahas:
            "Prinsip superposisi menyatakan lapisan bawah terendapkan lebih dulu sehingga lebih tua. Kehadiran fosil yang berbeda juga mencerminkan suksesi fauna; secara geologis trilobita memang umumnya lebih tua daripada amonit.",
        },
        {
          tanya:
            "Sebuah lapisan batugamping mengandung fosil koral koloni dan foraminifera bentik besar. Lingkungan pengendapan purba yang paling mungkin adalah...",
          pilihan: [
            "Laut dangkal hangat jernih",
            "Puncak gunung es glasial",
            "Gurun pasir eolian kering",
            "Dasar samudra sangat dalam di bawah CCD tanpa cahaya",
          ],
          jawaban: 0,
          bahas:
            "Koral koloni memerlukan air laut hangat, jernih, dan cukup cahaya (zona fotik), sedangkan foraminifera bentik besar umum di laut dangkal. Kombinasi ini khas lingkungan karbonat laut dangkal tropis.",
        },
      ],
      video: "paleontologi fosil indeks stratigrafi OSN kebumian SMA",
      ar: "bumi",
    },
    {
      slug: "ilmu-keplanetan",
      judul: "Ilmu Keplanetan",
      ringkas:
        "Ilmu keplanetan mempelajari planet, satelit, asteroid, komet, dan proses pembentukan sistem keplanetan. Dalam kebumian, fokusnya pada perbandingan Bumi dengan benda langit lain untuk memahami evolusi permukaan, interior, dan atmosfer planet.",
      poin: [
        {
          istilah: "Pembentukan tata surya",
          isi: "Tata surya terbentuk dari kolaps nebula surya menjadi piringan protoplanet; gradien suhu menjelaskan perbedaan planet kebumian berbatu di dalam dan raksasa gas/es di luar.",
        },
        {
          istilah: "Karakteristik planet kebumian",
          isi: "Merkurius, Venus, Bumi, dan Mars berbeda dalam ukuran, atmosfer, aktivitas tektonik, dan medan magnet; perbandingan ini menjelaskan mengapa Bumi mendukung air cair dan kehidupan.",
        },
        {
          istilah: "Benda kecil tata surya",
          isi: "Asteroid, komet, dan meteoroid adalah sisa material purba; tumbukan meteorit memengaruhi evolusi permukaan planet dan dapat menjadi sumber informasi usia tata surya.",
        },
        {
          istilah: "Eksplorasi dan penginderaan planet",
          isi: "Data wahana, spektrum, dan kawah tumbukan digunakan menafsirkan komposisi, umur permukaan relatif, dan proses geologi planet lain tanpa sampel langsung yang melimpah.",
        },
        {
          istilah: "Atmosfer, iklim, dan magnetosfer planet",
          isi: "Atmosfer planet terbentuk dari gas yang tertahan gravitasi dan keluaran vulkanik; planet kecil seperti Mars dan Merkurius lebih mudah kehilangan atmosfer. Efek rumah kaca, albedo, dan jarak dari Matahari menentukan suhu permukaan, sedangkan medan magnet melindungi atmosfer dari angin matahari.",
        },
        {
          istilah: "Metode deteksi eksoplanet dan eksplorasi",
          isi: "Eksoplanet dideteksi melalui transit (penurunan cahaya bintang), kecepatan radial (pergeseran Doppler), microlensing, dan pencitraan langsung. Misi luar angkasa dan rover mempelajari geologi, air, dan potensi kehidupan di Mars, Europa, dan Titan.",
        },
      ],
      rumus: [
        {
          nama: "Hukum Kepler III (bentuk Newton)",
          rumus: "T^2 = (4π^2 / (G(M+m))) × a^3",
          ket: "T periode orbit, a sumbu semi-mayor, M dan m massa benda. Untuk planet mengitari Matahari, M >> m sehingga T^2 sebanding a^3.",
        },
        {
          nama: "Kecepatan lepas",
          rumus: "v_esc = √(2GM/R)",
          ket: "Kecepatan minimum lepas dari pengaruh gravitasi benda bermassa M dan jari-jari R; menentukan kemampuan planet mempertahankan atmosfer.",
        },
        {
          nama: "Kedalaman transit eksoplanet",
          rumus: "ΔF / F ≈ (R_p / R_*)²",
          ket: "R_p jari-jari planet, R_* jari-jari bintang. Semakin besar planet relatif terhadap bintangnya, semakin dalam penurunan kecerlangan saat transit.",
        },
        {
          nama: "Hukum Titius-Bode (empiris)",
          rumus: "a ≈ 0,4 + 0,3 × 2^n AU",
          ket: "n = -∞, 0, 1, 2, ... memberikan jarak orbit planet Tata Surya secara pendekatan. Ini pola empiris, bukan hukum fisika yang diturunkan dari dinamika.",
        },
      ],
      tryout: [
        {
          tanya:
            "Planet A memiliki massa dan jari-jari lebih kecil daripada Bumi sehingga kecepatan lepasnya jauh lebih rendah. Implikasi yang paling mungkin adalah...",
          pilihan: [
            "Planet A lebih mudah mempertahankan atmosfer tebal",
            "Planet A lebih sulit mempertahankan molekul gas ringan di atmosfernya",
            "Gravitasi permukaan planet A pasti lebih besar",
            "Suhu planet A pasti lebih tinggi",
          ],
          jawaban: 1,
          bahas:
            "Kecepatan lepas v_esc = √(2GM/R). Jika v_esc kecil, molekul gas (terutama yang ringan dan bergerak cepat) lebih mudah mencapai kecepatan lepas dan hilang ke ruang angkasa, sehingga atmosfer tipis atau hilang.",
        },
        {
          tanya:
            "Sebuah asteroid mengorbit Matahari pada jarak rata-rata 4 SA. Periode orbitnya menurut hukum Kepler III adalah...",
          pilihan: ["2 tahun", "4 tahun", "8 tahun", "16 tahun"],
          jawaban: 2,
          bahas:
            "Untuk orbit sekitar Matahari, T^2 = a^3 (T dalam tahun, a dalam SA). Maka T^2 = 4^3 = 64, sehingga T = 8 tahun. Ini contoh langsung penggunaan hukum Kepler III.",
        },
        {
          tanya:
            "Permukaan planet yang dipenuhi kawah tumbukan dan hampir tidak ada tanda vulkanisme aktif umumnya menunjukkan...",
          pilihan: [
            "Permukaan geologis sangat muda dan aktif",
            "Permukaan tua dengan aktivitas geologi internal yang sudah lemah",
            "Atmosfer tebal yang menghapus kawah",
            "Adanya lempeng tektonik yang cepat",
          ],
          jawaban: 1,
          bahas:
            "Kawah tumbukan bertahan lama jika tidak dihapus oleh vulkanisme, tektonik, atau erosi. Banyaknya kawah menandakan permukaan tua dan pendinginan interior sehingga aktivitas geologi endogen melemah.",
        },
      ],
      video: "ilmu keplanetan tata surya hukum kepler OSN kebumian SMA",
      ar: "bintang",
    },
  ],
  geografi: [
    {
      slug: "geografi-fisik",
      judul: "Geografi Fisik",
      ringkas:
        "Geografi fisik mempelajari proses dan pola alam pada litosfer, atmosfer, hidrosfer, dan biosfer yang membentuk permukaan Bumi. Pemahamannya penting untuk menjelaskan bentang alam, iklim, hidrologi, dan dinamika ekosistem fisik.",
      poin: [
        {
          istilah: "Geomorfologi",
          isi: "Bentang alam terbentuk oleh interaksi proses endogen (tektonik, vulkanisme) dan eksogen (pelapukan, erosi, transportasi, sedimentasi) yang menghasilkan morfologi khas seperti lembah sungai, delta, dan karst.",
        },
        {
          istilah: "Klimatologi dasar",
          isi: "Iklim dipengaruhi lintang, ketinggian, jarak dari laut, arus laut, dan pola sirkulasi atmosfer; klasifikasi iklim membantu menjelaskan persebaran vegetasi dan aktivitas manusia.",
        },
        {
          istilah: "Hidrologi",
          isi: "Siklus hidrologi mengatur aliran air melalui presipitasi, infiltrasi, limpasan, dan penguapan; karakteristik DAS menentukan respons banjir dan ketersediaan air.",
        },
        {
          istilah: "Biogeografi fisik",
          isi: "Persebaran bioma dipengaruhi iklim, tanah, dan relief; perubahan kondisi fisik dapat menggeser batas ekosistem dan keanekaragaman hayati.",
        },
        {
          istilah: "Pedosfer dan proses pembentukan tanah",
          isi: "Tanah terbentuk dari pelapukan batuan induk yang dipengaruhi iklim, organisme, topografi, dan waktu. Profil tanah terdiri atas horizon O, A, B, C, dan R; tekstur, struktur, pH, serta bahan organik menentukan kesuburannya.",
        },
        {
          istilah: "Bentukan lahan dan tenaga geologi",
          isi: "Tenaga endogen (tektonik dan vulkanisme) membentuk struktur relief, sedangkan tenaga eksogen (pelapukan, erosi, transportasi, sedimentasi) meratakan dan membentuk bentang lahan fluvial, karst, aeolian, dan glasial.",
        },
      ],
      rumus: [
        {
          nama: "Debit sungai",
          rumus: "Q = A × v",
          ket: "Q debit (m^3/s), A luas penampang basah (m^2), v kecepatan aliran rata-rata (m/s).",
        },
        {
          nama: "Lapse rate suhu (rata-rata troposfer)",
          rumus: "ΔT ≈ -6,5 °C per 1 km kenaikan",
          ket: "Suhu udara rata-rata turun sekitar 0,65 °C per 100 m pada atmosfer standar; variasi lokal dipengaruhi kelembapan dan kondisi cuaca.",
        },
        {
          nama: "Gradien sungai",
          rumus: "S = Δh / L",
          ket: "Δh beda tinggi antara dua titik, L jarak horizontal. Gradien besar menandakan aliran cepat dan erosi kuat dari hulu ke hilir.",
        },
        {
          nama: "Indeks ariditas de Martonne",
          rumus: "I = P / (T + 10)",
          ket: "P curah hujan tahunan (mm), T suhu rata-rata tahunan (°C). Nilai kecil menunjukkan iklim kering; dipakai mengklasifikasikan zona iklim.",
        },
      ],
      tryout: [
        {
          tanya:
            "Sebuah sungai memiliki penampang basah 20 m^2 dan kecepatan aliran rata-rata 1,5 m/s. Debit sungai tersebut adalah...",
          pilihan: ["13,3 m^3/s", "30 m^3/s", "21,5 m^3/s", "300 m^3/s"],
          jawaban: 1,
          bahas:
            "Q = A × v = 20 × 1,5 = 30 m^3/s. Debit menyatakan volume air yang lewat per satuan waktu, sehingga dipengaruhi ukuran penampang dan kecepatan aliran.",
        },
        {
          tanya:
            "Kota di kaki gunung bersuhu 26 °C pada ketinggian 0 m. Dengan lapse rate rata-rata 6,5 °C/km, perkiraan suhu di ketinggian 2.000 m adalah...",
          pilihan: ["13 °C", "19,5 °C", "32,5 °C", "39 °C"],
          jawaban: 0,
          bahas:
            "Penurunan suhu = 6,5 °C/km × 2 km = 13 °C. Jadi suhu ≈ 26 - 13 = 13 °C. Suhu menurun dengan ketinggian pada troposfer karena tekanan udara dan pemanasan permukaan berkurang.",
        },
        {
          tanya:
            "Bentang alam karst yang didominasi dolina dan gua bawah tanah paling erat terkait dengan proses...",
          pilihan: [
            "Pelapukan kimia pelarutan batuan karbonat",
            "Sedimentasi fluvial di dataran banjir",
            "Abrasi gelombang laut",
            "Deposisi eolian gurun pasir",
          ],
          jawaban: 0,
          bahas:
            "Karst berkembang terutama pada batugamping/dolomit yang larut oleh air asam lemah (mengandung CO2). Pelarutan membentuk rongga, gua, dan runtuhan permukaan berupa dolina, berbeda dari proses fluvial, marin, atau eolian.",
        },
      ],
      video: "geografi fisik geomorfologi hidrologi iklim OSN SMA",
      ar: "bumi",
    },
    {
      slug: "geografi-manusia",
      judul: "Geografi Manusia",
      ringkas:
        "Geografi manusia mengkaji persebaran, aktivitas, dan interaksi manusia dalam ruang. Fokusnya meliputi dinamika penduduk, pola permukiman, mobilitas, serta hubungan antara budaya, ekonomi, dan organisasi ruang.",
      poin: [
        {
          istilah: "Dinamika kependudukan",
          isi: "Kelompok umur, kelahiran, kematian, dan migrasi menentukan pertumbuhan penduduk serta struktur piramida penduduk yang berimplikasi pada kebutuhan layanan dan tenaga kerja.",
        },
        {
          istilah: "Persebaran dan permukiman",
          isi: "Pola permukiman (memusat, menyebar, linier) dipengaruhi sumber daya, relief, akses transportasi, dan sejarah; urbanisasi mengubah fungsi ruang desa-kota.",
        },
        {
          istilah: "Mobilitas dan interaksi spasial",
          isi: "Migrasi, komuter, dan sirkulasi dipengaruhi faktor pendorong-penarik; interaksi antarwilayah meningkat bila massa besar dan jarak/biaya lebih kecil (model gravitasi).",
        },
        {
          istilah: "Aktivitas ekonomi dalam ruang",
          isi: "Lokasi kegiatan pertanian, industri, dan jasa dipengaruhi akses bahan baku, pasar, transportasi, dan aglomerasi; teori lokasi membantu menjelaskan pola pusat pertumbuhan.",
        },
        {
          istilah: "Teori interaksi spasial dan pusat pertumbuhan",
          isi: "Interaksi antarwilayah dipengaruhi jarak, jumlah penduduk, dan aksesibilitas; model gravitasi dan teori tempat pusat (Christaller) menjelaskan hierarki kota dan jangkauan layanan. Pusat pertumbuhan menyebarkan dampak positif ke wilayah sekitarnya.",
        },
        {
          istilah: "Urbanisasi dan dinamika sosial ruang",
          isi: "Urbanisasi terjadi melalui pertumbuhan alami, migrasi desa-kota, dan reklasifikasi wilayah. Dampaknya meliputi perubahan guna lahan, kepadatan, kemacetan, dan munculnya permukiman kumuh bila tidak diimbangi penyediaan infrastruktur.",
        },
      ],
      rumus: [
        {
          nama: "Kepadatan penduduk",
          rumus: "KP = Jumlah penduduk / Luas wilayah",
          ket: "Dinyatakan dalam jiwa/km^2; menunjukkan beban penduduk terhadap ruang secara umum.",
        },
        {
          nama: "Rasio ketergantungan",
          rumus: "DR = ((P0-14 + P65+) / P15-64) × 100",
          ket: "Persentase penduduk usia nonproduktif terhadap usia produktif; semakin tinggi berarti beban ekonomi lebih besar.",
        },
        {
          nama: "Model gravitasi interaksi",
          rumus: "I_AB = k × (P_A × P_B) / d_AB²",
          ket: "P jumlah penduduk, d jarak antarpusat, k konstanta. Interaksi makin kuat bila penduduk besar dan jarak dekat.",
        },
        {
          nama: "Proyeksi penduduk geometris",
          rumus: "P_t = P_0 × (1 + r)^t",
          ket: "P_t penduduk tahun t, P_0 penduduk awal, r laju pertumbuhan tahunan, t jumlah tahun.",
        },
      ],
      tryout: [
        {
          tanya:
            "Kota A berpenduduk 250.000 jiwa dengan luas 50 km^2. Kepadatan penduduknya adalah...",
          pilihan: ["500 jiwa/km^2", "2.500 jiwa/km^2", "5.000 jiwa/km^2", "12.500 jiwa/km^2"],
          jawaban: 2,
          bahas:
            "KP = 250.000 / 50 = 5.000 jiwa/km^2. Satuan harus konsisten (jiwa per km^2), bukan dibalik.",
        },
        {
          tanya:
            "Suatu wilayah memiliki penduduk usia 0-14 sebanyak 3.000, usia 15-64 sebanyak 5.000, dan usia 65+ sebanyak 500. Rasio ketergantungannya adalah...",
          pilihan: ["35", "60", "70", "170"],
          jawaban: 2,
          bahas:
            "DR = ((3.000 + 500) / 5.000) × 100 = (3.500/5.000) × 100 = 70. Artinya setiap 100 penduduk produktif menanggung 70 penduduk nonproduktif.",
        },
        {
          tanya:
            "Desa X mengalami banyak pemuda merantau ke kota karena lapangan kerja terbatas, sementara kota menawarkan upah lebih tinggi. Dalam analisis migrasi, kondisi ini paling tepat dijelaskan sebagai...",
          pilihan: [
            "Faktor pendorong di desa dan faktor penarik di kota",
            "Faktor penarik di desa dan pendorong di kota",
            "Migrasi paksa akibat bencana alam",
            "Sirkulasi harian tanpa perubahan tempat tinggal",
          ],
          jawaban: 0,
          bahas:
            "Lapangan kerja terbatas di desa adalah faktor pendorong (push), sedangkan upah lebih tinggi di kota adalah faktor penarik (pull). Ini pola migrasi voluntir, bukan sirkulasi harian karena melibatkan perpindahan tempat tinggal.",
        },
      ],
      video: "geografi manusia kependudukan migrasi permukiman OSN SMA",
      ar: "peta",
    },
    {
      slug: "geografi-regional",
      judul: "Geografi Regional",
      ringkas:
        "Geografi regional mempelajari karakteristik wilayah berdasarkan kesamaan dan perbedaan ciri fisik maupun manusia. Pendekatan ini menekankan pewilayahan, keterkaitan antarwilayah, dan pemahaman konteks ruang pada skala lokal hingga global.",
      poin: [
        {
          istilah: "Konsep wilayah dan pewilayahan",
          isi: "Wilayah formal memiliki keseragaman ciri (misalnya iklim atau bahasa), wilayah fungsional terikat oleh interaksi/pusat layanan, sedangkan wilayah vernakular dibentuk persepsi masyarakat.",
        },
        {
          istilah: "Regionalisasi dan skala",
          isi: "Pembagian wilayah bergantung kriteria dan skala analisis; batas wilayah bisa tegas administratif atau gradual berdasarkan fenomena kontinu seperti suhu dan budaya.",
        },
        {
          istilah: "Keterkaitan antarwilayah",
          isi: "Wilayah saling berhubungan melalui aliran barang, manusia, informasi, dan modal; konsep pusat-pinggiran menjelaskan ketimpangan dan ketergantungan antarwilayah.",
        },
        {
          istilah: "Analisis kawasan",
          isi: "Membandingkan kawasan (misalnya Asia Tenggara, Eropa) menuntut sintesis faktor fisik, demografi, ekonomi, dan geopolitik untuk menjelaskan karakter serta isu regional.",
        },
        {
          istilah: "Wilayah formal, fungsional, dan nodal",
          isi: "Wilayah formal memiliki keseragaman ciri (administrasi, iklim), wilayah fungsional dicirikan keterkaitan antarbagian (hinterland kota), dan wilayah nodal berpusat pada simpul aktivitas. Delimitasi wilayah dipilih sesuai tujuan analisis.",
        },
        {
          istilah: "Pusat pertumbuhan dan ketimpangan wilayah",
          isi: "Pertumbuhan yang tidak merata membentuk wilayah inti dan pinggiran. Teori kutub pertumbuhan, trickle-down effect, dan analisis disparitas dipakai untuk menilai kebijakan pemerataan antarkawasan.",
        },
      ],
      rumus: [
        {
          nama: "Indeks lokasi (Location Quotient) sederhana",
          rumus: "LQ = (si/S) / (ni/N)",
          ket: "si sektor i di wilayah, S total wilayah, ni sektor i nasional, N total nasional. LQ > 1 menunjukkan sektor basis/unggulan relatif.",
        },
        {
          nama: "Kepadatan ekonomi regional",
          rumus: "Kepadatan ekonomi = PDRB / luas wilayah",
          ket: "Menunjukkan konsentrasi aktivitas ekonomi per satuan luas; berguna membandingkan wilayah inti dan pinggiran.",
        },
        {
          nama: "Laju pertumbuhan PDRB",
          rumus: "g = ((PDRB_t - PDRB_t-1) / PDRB_t-1) × 100%",
          ket: "Dihitung atas dasar harga konstan agar tidak terpengaruh inflasi.",
        },
      ],
      tryout: [
        {
          tanya:
            "Sebuah kota yang menjadi pusat layanan kesehatan dan belanja bagi desa-desa sekitarnya paling tepat dikategorikan sebagai...",
          pilihan: ["Wilayah formal", "Wilayah fungsional", "Wilayah vernakular", "Wilayah homogen iklim"],
          jawaban: 1,
          bahas:
            "Wilayah fungsional dibentuk oleh keterkaitan/interaksi menuju pusat (node), seperti arus pelayanan dari desa ke kota. Wilayah formal justru didasarkan keseragaman ciri, bukan hubungan fungsional.",
        },
        {
          tanya:
            "Provinsi X memiliki 20% tenaga kerja di sektor pertanian (dari total provinsi), sedangkan nasional 10% (dari total nasional). Nilai LQ sektor pertanian provinsi X adalah...",
          pilihan: ["0,5", "1", "2", "10"],
          jawaban: 2,
          bahas:
            "LQ = (si/S)/(ni/N) = (0,20/1)/(0,10/1) = 2. Nilai LQ > 1 menunjukkan pertanian adalah sektor basis yang relatif terspesialisasi dibanding nasional.",
        },
        {
          tanya:
            "Batas 'wilayah budaya Melayu' sulit digambar sebagai garis tegas karena perbedaan bahasa dan adat berangsur. Hal ini menunjukkan sifat wilayah sebagai...",
          pilihan: [
            "Fenomena dengan batas gradual/transition zone",
            "Wilayah administratif yang selalu baku",
            "Ruang absolut tanpa konteks sosial",
            "Wilayah yang hanya ditentukan koordinat",
          ],
          jawaban: 0,
          bahas:
            "Fenomena budaya sering berubah secara berangsur (gradual) sehingga batasnya berupa zona transisi, bukan garis tajam. Ini berbeda dengan batas administratif yang ditetapkan secara hukum.",
        },
      ],
      video: "geografi regional pewilayahan wilayah formal fungsional OSN SMA",
      ar: "peta",
    },
    {
      slug: "sig-dan-penginderaan-jauh",
      judul: "SIG dan Penginderaan Jauh",
      ringkas:
        "Sistem Informasi Geografis (SIG) dan penginderaan jauh menyediakan cara memperoleh, mengelola, menganalisis, dan menyajikan data spasial. Keduanya krusial untuk pemetaan, pemantauan perubahan lingkungan, dan pengambilan keputusan berbasis lokasi.",
      poin: [
        {
          istilah: "Komponen dan data SIG",
          isi: "SIG mengelola data vektor (titik, garis, poligon) dan raster (grid piksel) yang terhubung dengan atribut; analisisnya mencakup overlay, buffer, dan query spasial.",
        },
        {
          istilah: "Penginderaan jauh",
          isi: "Citra diperoleh dari sensor pasif (memanfaatkan cahaya matahari) atau aktif (memancarkan energi sendiri seperti radar); resolusi spasial, spektral, temporal, dan radiometrik menentukan kegunaan data.",
        },
        {
          istilah: "Interpretasi citra",
          isi: "Unsur interpretasi meliputi rona/warna, bentuk, ukuran, pola, tekstur, bayangan, situs, dan asosiasi; komposit band digunakan menonjolkan objek seperti vegetasi atau badan air.",
        },
        {
          istilah: "Aplikasi pemetaan",
          isi: "SIG-PJ digunakan untuk pemetaan tutupan lahan, bahaya bencana, kesesuaian lahan, dan perencanaan jaringan; akurasi hasil bergantung pada kualitas data dan validasi lapangan.",
        },
        {
          istilah: "Resolusi citra dan sistem penginderaan",
          isi: "Citra penginderaan jauh dibedakan berdasarkan resolusi spasial (objek terkecil yang tampak), spektral (jumlah dan lebar saluran), radiometrik (kepekaan nilai digital), dan temporal (frekuensi perekaman). Sensor aktif memancarkan energi sendiri seperti radar dan LiDAR, sedangkan sensor pasif merekam pantulan atau pancaran objek.",
        },
        {
          istilah: "Klasifikasi dan kualitas data spasial",
          isi: "Interpretasi visual memakai unsur rona, bentuk, ukuran, pola, tekstur, bayangan, dan situs; klasifikasi digital menggunakan algoritma terbimbing atau tak terbimbing. Akurasi hasil dinilai dengan matriks kesalahan, overall accuracy, dan koefisien kappa.",
        },
      ],
      rumus: [
        {
          nama: "Skala peta",
          rumus: "Skala = Jarak peta / Jarak sebenarnya",
          ket: "Skala 1:50.000 berarti 1 cm di peta mewakili 50.000 cm (500 m) di lapangan. Skala besar = detail tinggi.",
        },
        {
          nama: "NDVI (indeks vegetasi)",
          rumus: "NDVI = (NIR - Red) / (NIR + Red)",
          ket: "NIR pantulan inframerah dekat, Red pantulan merah. Nilai mendekati 1 menandakan vegetasi rapat/sehat, mendekati 0 atau negatif untuk non-vegetasi/air.",
        },
        {
          nama: "Overall accuracy (akurasi keseluruhan)",
          rumus: "OA = (Σ diagonal matriks konfusi / total sampel) × 100%",
          ket: "Menghitung proporsi sampel yang terklasifikasi benar; belum memperhitungkan kesepakatan yang terjadi secara kebetulan.",
        },
        {
          nama: "Koefisien kappa",
          rumus: "κ = (OA - P_e) / (1 - P_e)",
          ket: "P_e proporsi kesepakatan yang diharapkan secara kebetulan. Nilai κ > 0,8 umumnya menunjukkan kesesuaian sangat baik.",
        },
      ],
      tryout: [
        {
          tanya:
            "Jarak dua titik pada peta berskala 1:100.000 adalah 4 cm. Jarak sebenarnya di lapangan adalah...",
          pilihan: ["0,4 km", "4 km", "40 km", "400 km"],
          jawaban: 1,
          bahas:
            "Jarak sebenarnya = 4 cm × 100.000 = 400.000 cm = 4.000 m = 4 km. Ingat konversi cm ke km (100.000 cm = 1 km).",
        },
        {
          tanya:
            "Suatu piksel citra memiliki nilai pantulan NIR = 0,6 dan Red = 0,2. Nilai NDVI piksel tersebut adalah...",
          pilihan: ["0,25", "0,4", "0,5", "0,8"],
          jawaban: 2,
          bahas:
            "NDVI = (NIR - Red) / (NIR + Red) = (0,6 - 0,2) / (0,6 + 0,2) = 0,4 / 0,8 = 0,5. Nilai positif cukup tinggi ini mengindikasikan keberadaan vegetasi.",
        },
        {
          tanya:
            "Untuk memetakan area banjir pada malam hari saat tertutup awan tebal, sensor penginderaan jauh yang paling sesuai adalah...",
          pilihan: [
            "Kamera foto udara pankromatik siang hari",
            "Sensor optik multispektral pasif",
            "Radar (SAR) aktif",
            "Termometer lapangan",
          ],
          jawaban: 2,
          bahas:
            "Radar SAR adalah sensor aktif yang memancarkan gelombang mikro sendiri sehingga dapat beroperasi malam hari dan menembus awan. Sensor optik pasif bergantung cahaya matahari dan terhalang awan.",
        },
      ],
      video: "SIG penginderaan jauh interpretasi citra NDVI OSN geografi SMA",
      ar: "peta",
    },
    {
      slug: "lingkungan",
      judul: "Lingkungan",
      ringkas:
        "Kajian lingkungan dalam geografi menelaah hubungan timbal balik manusia dengan lingkungan alam serta dampaknya terhadap keberlanjutan. Isu utamanya meliputi degradasi lahan, kualitas air-udara, perubahan iklim, dan pengelolaan sumber daya.",
      poin: [
        {
          istilah: "Ekosistem dan jasa ekosistem",
          isi: "Ekosistem menyediakan jasa penyediaan, pengaturan, pendukung, dan budaya; gangguan pada komponen biotik-abiotik dapat menurunkan fungsi layanan ekosistem bagi manusia.",
        },
        {
          istilah: "Degradasi lingkungan",
          isi: "Deforestasi, erosi, pencemaran, dan penurunan muka tanah akibat eksploitasi berlebih menurunkan daya dukung lahan dan meningkatkan risiko bencana.",
        },
        {
          istilah: "Perubahan iklim dan mitigasi-adaptasi",
          isi: "Peningkatan gas rumah kaca mendorong pemanasan global yang mengubah pola curah hujan dan muka laut; respons meliputi mitigasi emisi dan adaptasi pada sektor rentan.",
        },
        {
          istilah: "Pengelolaan sumber daya berkelanjutan",
          isi: "Pendekatan daya dukung dan jejak ekologis menilai keseimbangan konsumsi dengan kapasitas regenerasi; konservasi dan restorasi diperlukan untuk menjaga keberlanjutan.",
        },
        {
          istilah: "Daya dukung, jejak ekologis, dan AMDAL",
          isi: "Daya dukung adalah kemampuan lingkungan menopang aktivitas manusia secara berkelanjutan. Jejak ekologis membandingkan konsumsi sumber daya dengan kapasitas bioproduktif Bumi; AMDAL dan UKL-UPL menilai dampak penting rencana usaha sebelum berjalan.",
        },
        {
          istilah: "Pengelolaan sampah, air, dan adaptasi iklim",
          isi: "Pengelolaan sampah berkelanjutan menerapkan prinsip 3R (reduce, reuse, recycle) dan pengolahan berjenjang. Perlindungan daerah aliran sungai, konservasi lahan, serta adaptasi berbasis ekosistem seperti mangrove dan restorasi gambut mengurangi risiko bencana hidrometeorologi.",
        },
      ],
      rumus: [
        {
          nama: "Erosi tanah (USLE bentuk umum)",
          rumus: "A = R × K × LS × C × P",
          ket: "A kehilangan tanah, R erosivitas hujan, K erodibilitas tanah, LS faktor panjang-kemiringan lereng, C pengelolaan tanaman, P praktik konservasi.",
        },
        {
          nama: "Daya dukung lahan",
          rumus: "DD = luas lahan produktif / kebutuhan lahan per kapita",
          ket: "Menghasilkan perkiraan jumlah penduduk yang dapat didukung secara berkelanjutan oleh suatu wilayah.",
        },
        {
          nama: "Jejak ekologis",
          rumus: "EF = konsumsi sumber daya / produktivitas biologis",
          ket: "Dinyatakan dalam gha per kapita lalu dibandingkan dengan biocapacity. Jika EF melebihi kapasitas, terjadi defisit ekologis.",
        },
      ],
      tryout: [
        {
          tanya:
            "Sebuah lereng pertanian diubah dari hutan menjadi lahan terbuka tanpa terasering. Berdasarkan faktor USLE, dampak yang paling mungkin adalah...",
          pilihan: [
            "Nilai C dan P memburuk sehingga erosi meningkat",
            "Nilai R turun karena hujan berkurang",
            "Faktor LS hilang sehingga erosi nol",
            "Erosi menurun karena tanah lebih terbuka",
          ],
          jawaban: 0,
          bahas:
            "Hilangnya vegetasi meningkatkan faktor C (tutupan tanaman buruk) dan tanpa terasering membuat faktor P (praktik konservasi) juga buruk, sehingga A (kehilangan tanah) meningkat. R (hujan) dan LS (lereng) tidak otomatis turun karena alih fungsi lahan.",
        },
        {
          tanya:
            "Kota pesisir menghadapi kenaikan muka laut. Tindakan membangun ruang terbuka hijau untuk meredam limpasan dan menaikkan elevasi bangunan termasuk strategi...",
          pilihan: ["Mitigasi emisi", "Adaptasi", "Eksploitasi", "Eksplorasi"],
          jawaban: 1,
          bahas:
            "Adaptasi adalah upaya menyesuaikan diri terhadap dampak perubahan iklim yang sudah/akan terjadi (mis. banjir rob). Mitigasi berfokus menurunkan penyebab seperti emisi gas rumah kaca.",
        },
        {
          tanya:
            "Jika jejak ekologis suatu wilayah melebihi biokapasitasnya, maka kondisi yang terjadi adalah...",
          pilihan: [
            "Defisit ekologis karena konsumsi melebihi kemampuan regenerasi",
            "Surplus ekologis yang stabil selamanya",
            "Keseimbangan daya dukung otomatis",
            "Tidak ada dampak pada sumber daya",
          ],
          jawaban: 0,
          bahas:
            "Jejak ekologis mengukur permintaan sumber daya/penyerapan limbah, sedangkan biokapasitas mengukur kemampuan regenerasi. Jika jejak > biokapasitas, terjadi defisit ekologis yang berarti pemanfaatan melebihi daya dukung.",
        },
      ],
      video: "geografi lingkungan daya dukung perubahan iklim OSN SMA",
      ar: "peta",
    },
    {
      slug: "perencanaan-ruang",
      judul: "Perencanaan Ruang",
      ringkas:
        "Perencanaan ruang mengatur pemanfaatan ruang untuk mencapai keseimbangan pembangunan, keselamatan, dan keberlanjutan. Geografi berperan melalui analisis kesesuaian lahan, struktur ruang, dan dampak spasial dari kebijakan pembangunan.",
      poin: [
        {
          istilah: "Struktur dan pola ruang",
          isi: "Struktur ruang menggambarkan susunan pusat permukiman dan jaringan infrastruktur, sedangkan pola ruang menunjukkan distribusi peruntukan seperti lindung dan budidaya dalam RTRW.",
        },
        {
          istilah: "Kesesuaian lahan",
          isi: "Analisis kesesuaian lahan membandingkan karakteristik fisik (lereng, tanah, drainase, rawan bencana) dengan persyaratan penggunaan tertentu untuk meminimalkan risiko dan konflik.",
        },
        {
          istilah: "Zonasi dan pengendalian pemanfaatan ruang",
          isi: "Zonasi menetapkan aturan peruntukan dan intensitas pemanfaatan; instrumen pengendalian mencakup perizinan, insentif-disinsentif, dan sanksi agar pembangunan sesuai rencana.",
        },
        {
          istilah: "Dampak spasial pembangunan",
          isi: "Pembangunan infrastruktur memicu perubahan tutupan lahan, aksesibilitas, dan nilai tanah; analisis dampak spasial membantu mengantisipasi urban sprawl, banjir, dan ketimpangan wilayah.",
        },
        {
          istilah: "Tata ruang nasional dan hierarki rencana",
          isi: "Penataan ruang disusun berjenjang dari RTRW nasional, provinsi, hingga kabupaten/kota, dilengkapi rencana detail tata ruang (RDTR). Rencana memuat struktur ruang (pusat pelayanan dan jaringan infrastruktur) serta pola ruang (kawasan lindung dan budi daya).",
        },
        {
          istilah: "Konflik ruang, partisipasi, dan pengawasan",
          isi: "Konflik pemanfaatan ruang muncul ketika klaim berbagai sektor bertumpang tindih; penyelesaiannya memerlukan data spasial, mediasi, dan penegakan hukum. Partisipasi masyarakat, konsultasi publik, dan sistem informasi spasial meningkatkan legitimasi serta pengawasan rencana.",
        },
      ],
      rumus: [
        {
          nama: "Skor kesesuaian lahan (overlay berbobot)",
          rumus: "S = Σ (wi × xi)",
          ket: "wi bobot parameter ke-i, xi skor kelas parameter. Nilai S lebih tinggi menunjukkan kesesuaian lebih baik sesuai kriteria yang ditetapkan.",
        },
        {
          nama: "Kebutuhan lahan permukiman",
          rumus: "Kebutuhan lahan = jumlah penduduk / kepadatan bersih rencana",
          ket: "Kepadatan bersih dinyatakan dalam jiwa per hektare; hasilnya menjadi dasar alokasi ruang permukiman dalam rencana tata ruang.",
        },
        {
          nama: "Kebutuhan ruang terbuka hijau (RTH)",
          rumus: "Kebutuhan RTH = 30% × luas wilayah",
          ket: "Sesuai UU Penataan Ruang, minimal 30% wilayah kota dialokasikan untuk RTH, terdiri atas 20% RTH publik dan 10% RTH privat.",
        },
      ],
      tryout: [
        {
          tanya:
            "Sebuah kawasan memiliki lereng curam, rawan longsor, dan berfungsi sebagai daerah resapan. Peruntukan paling tepat dalam RTRW adalah...",
          pilihan: [
            "Kawasan budidaya industri padat",
            "Kawasan lindung",
            "Kawasan permukiman intensitas tinggi",
            "Kawasan pusat perbelanjaan",
          ],
          jawaban: 1,
          bahas:
            "Karakteristik lereng curam, rawan longsor, dan fungsi resapan menunjukkan kerentanan tinggi serta fungsi ekosistem penting. Peruntukan lindung meminimalkan risiko dan menjaga fungsi hidrologis.",
        },
        {
          tanya:
            "Analisis kesesuaian lahan permukiman memakai dua parameter: lereng (bobot 0,6, skor 3) dan drainase (bobot 0,4, skor 4). Skor totalnya adalah...",
          pilihan: ["2,8", "3,4", "3,6", "7,0"],
          jawaban: 1,
          bahas:
            "S = Σ(wi × xi) = (0,6 × 3) + (0,4 × 4) = 1,8 + 1,6 = 3,4. Perhitungan overlay berbobot menggabungkan tingkat kepentingan parameter dan skor kelasnya.",
        },
        {
          tanya:
            "Pembangunan jalan tol baru di pinggiran kota memicu konversi sawah menjadi permukiman tersebar. Fenomena spasial yang paling tepat menggambarkan dampak ini adalah...",
          pilihan: [
            "Urban sprawl akibat peningkatan aksesibilitas",
            "Reboisasi kawasan lindung",
            "Pemadatan kembali pusat kota",
            "Penurunan nilai tanah di koridor jalan",
          ],
          jawaban: 0,
          bahas:
            "Peningkatan aksesibilitas oleh jalan tol mendorong perkembangan permukiman menyebar ke pinggiran (urban sprawl) dan konversi lahan. Ini umum dikaji dalam analisis dampak spasial perencanaan ruang.",
        },
      ],
      video: "perencanaan tata ruang kesesuaian lahan RTRW OSN geografi SMA",
      ar: "peta",
    },
  ],
};
