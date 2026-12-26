// Narasi, subtitle, dialog "Kok Bisa", dan hotspot AR/3D untuk modul OSN.
// Struktur: narasiOsn[jenjang][bidang][slug-modul] = { narasi, dialog, dialogJudul }
// Modul yang tidak tercantum tetap mendapat penjelasan hotspot default
// bawaan Concept3D sesuai preset visualnya.
export const narasiOsn = {
  smp: {
    matematika: {
      "teori-bilangan": {
        narasi:
          "Teori bilangan mempelajari sifat bilangan bulat. Setiap bilangan dapat diuraikan menjadi faktor prima, dan dari uraian itu kita bisa menghitung banyaknya faktor. Keterbagian membantu kita menentukan sisa pembagian tanpa menghitung panjang. Konsep kongruensi membuat perhitungan sisa pangkat besar menjadi singkat.",
      },
      aljabar: {
        narasi:
          "Aljabar melatih kita melihat pola dan struktur. Identitas aljabar mempercepat penyederhanaan bentuk. Sistem persamaan diselesaikan dengan eliminasi atau substitusi. Kuncinya adalah mengenali bentuk sebelum menghitung.",
      },
      geometri: {
        narasi:
          "Geometri menghubungkan bentuk, ukuran, dan posisi. Teorema Pythagoras menghubungkan sisi segitiga siku-siku. Keliling dan luas bangun datar menjadi dasar menghitung volume bangun ruang. Selalu gambarkan sketsa sebelum menghitung.",
      },
      kombinatorika: {
        narasi:
          "Kombinatorika menghitung banyak susunan dan pilihan. Prinsip perkalian dipakai bila pilihan terjadi bertahap. Permutasi memperhatikan urutan, sedangkan kombinasi tidak. Soal OSN sering menambahkan syarat agar kita memilah kasus dengan cermat.",
      },
      statistika: {
        narasi:
          "Statistika merangkum data menjadi informasi. Mean adalah rata-rata, median adalah nilai tengah, dan modus adalah nilai tersering. Jangkauan menunjukkan sebaran data. Memilih ukuran yang tepat bergantung pada bentuk datanya.",
      },
    },
    ipa: {
      pengukuran: {
        narasi:
          "Pengukuran membandingkan besaran dengan satuan. Alat ukur memiliki ketelitian berbeda: jangka sorong lebih teliti daripada mistar. Angka penting menjaga kejujuran hasil ukur. Selalu tuliskan satuan pada setiap hasil.",
      },
      "gerak-dan-gaya": {
        narasi:
          "Gerak adalah perubahan posisi terhadap titik acuan. Kecepatan menyatakan perubahan posisi tiap satuan waktu. Gaya menyebabkan perubahan gerak, sebagaimana Hukum Newton. Gesekan melawan gerak, tetapi juga membuat kita bisa berjalan.",
      },
      "zat-dan-perubahannya": {
        narasi:
          "Zat memiliki tiga wujud: padat, cair, dan gas. Perubahan wujud dipicu kalor. Massa jenis menentukan apakah benda terapung atau tenggelam. Tekanan pada zat cair membesar bersama kedalaman.",
      },
      "makhluk-hidup": {
        narasi:
          "Sel adalah unit terkecil kehidupan. Uniseluler hidup mandiri, multiseluler bekerja sama melalui pembagian tugas. Fotosintesis mengubah energi cahaya menjadi energi kimia. Respirasi menghasilkan energi untuk aktivitas sel.",
      },
      ekosistem: {
        narasi:
          "Ekosistem mempertemukan makhluk hidup dengan lingkungannya. Energi mengalir dari produsen ke konsumen kemudian pengurai. Rantai makanan saling terjalin menjadi jaring-jaring. Gangguan pada satu jenis dapat menggoyang seluruh jaring.",
      },
      "listrik-dan-magnet": {
        narasi:
          "Listrik mengalir pada rangkaian tertutup. Hukum Ohm menghubungkan tegangan, arus, dan hambatan. Rangkaian seri membagi tegangan, paralel membagi arus. Arus listrik menciptakan medan magnet, dasar dari elektromagnet.",
      },
      "sistem-organ-manusia": {
        narasi:
          "Tubuh manusia bekerja lewat sistem organ yang saling mendukung. Pencernaan menguraikan makanan menjadi sari. Peredaran darah mengangkut oksigen dan nutrisi. Pernapasan mengambil oksigen dan membuang karbon dioksida.",
      },
    },
    ips: {
      geografi: {
        narasi:
          "Geografi mengkaji ruang dan interaksi manusia dengan lingkungan. Peta menyajikan lokasi dengan skala dan simbol. Letak astronomis Indonesia membentuk iklim tropis. Kondisi fisik memengaruhi pola penduduk dan ekonomi.",
        dialog: [
          { siapa: "penasaran", teks: "Kok bisa Indonesia punya dua musim saja, padahal letaknya di khatulistiwa?" },
          { siapa: "jelasha", teks: "Karena posisi matahari selalu bergeser di antara lintang 23,5 derajat utara dan selatan. Indonesia selalu dilewati sinar matahari hampir tegak lurus, sehingga paparan panasnya merata sepanjang tahun." },
          { siapa: "penasaran", teks: "Lalu kok bisa ada musim hujan dan kemarau kalau sinarnya selalu tegak?" },
          { siapa: "jelasha", teks: "Yang bergeser bukan panasnya, melainkan arah angin. Ketika matahari di utara, angin monsun barat membawa uap air dari laut Asia menyebabkan hujan. Saat matahari di selatan, angin monsun timur yang kering dari Australia menyebabkan kemarau." },
          { siapa: "penasaran", teks: "Berarti musim bukan karena jarak ke matahari ya?" },
          { siapa: "jelasha", teks: "Persis. Untuk Indonesia, musim ditentukan arah angin dan letak zona konvergensi, bukan oleh jarak Matahari. Ini contoh sederhana bagaimana geografi menjelaskan fenomena sehari-hari." },
        ],
        dialogJudul: "Kok bisa Indonesia cuma dua musim?",
      },
      sejarah: {
        narasi:
          "Sejarah mempelajari peristiwa masa lalu beserta sebab dan akibatnya. Sumber tertulis, benda, dan lisan menjadi bukti. Kerajaan Nusantara berkembang lewat perdagangan maritim. Kolonialisme mengubah tatanan sosial dan ekonomi.",
      },
      ekonomi: {
        narasi:
          "Ekonomi mempelajari cara manusia memenuhi kebutuhan terbatas. Kelangkaan memaksa kita memilih, dan setiap pilihan punya biaya peluang. Pasar menemukan harga dari pertemuan permintaan dan penawaran. Uang mempermudah tukar menukar.",
      },
      sosiologi: {
        narasi:
          "Sosiologi mengkaji interaksi dan struktur masyarakat. Interaksi sosial memerlukan kontak dan komunikasi. Nilai dan norma menjadi pedoman perilaku. Lembaga sosial menjaga agar masyarakat berfungsi tertib.",
      },
      "interaksi-manusia-dan-lingkungan": {
        narasi:
          "Manusia beradaptasi dengan lingkungannya sambil mengubahnya. Pola tanam, bentuk rumah, dan mata pencaharian mengikuti kondisi alam. Eksploitasi berlebihan memicu bencana. Pembangunan berkelanjutan menyeimbangkan kebutuhan dan pelestarian.",
      },
    },
  },
  sma: {
    matematika: {
      aljabar: {
        narasi:
          "Aljabar OSN menuntut pengenalan struktur. Simetri dan substitusi cerdas sering mempersingkat jalan penyelesaian. Fungsi dan polinomial punya sifat akar yang bisa dianalisis tanpa menghitung eksplisit. Latihan membentuk intuisi bentuk.",
      },
      geometri: {
        narasi:
          "Geometri kompetisi memadukan visual dan logika. Lingkaran menyimpan banyak teorema kuat seperti sudut keliling dan pangkal. Transformasi membantu melihat kesejajaran yang tersembunyi. Gambar akurat setengah dari solusi.",
      },
      "teori-bilangan": {
        narasi:
          "Teori bilangan SMA menekankan pembuktian. Modulo memangkas bilangan besar menjadi sisa kecil. Teorema Fermat kecil dan Euler menjadi alat standar. Identitas B├⌐zout mendasari solusi persamaan Diophantine.",
      },
      kombinatorika: {
        narasi:
          "Kombinatorika SMA menghadirkan kasus bersyarat. Prinsip bilik merpati menjamin keberadaan tanpa menghitung semua. Inklusi-eksklusi mengoreksi hitungan ganda. Bijeksi mengubah soal sulit menjadi hitungan sederhana.",
      },
      ketaksamaan: {
        narasi:
          "Ketaksamaan melatih ketelitian arah pertidaksamaan. AM-GM memberi batas bawah jumlah atau batas atas hasil kali. Cauchy-Schwarz muncul dalam banyak bentuk. Kesetaraan dicapai pada kondisi khusus yang harus disebutkan.",
      },
      analisis: {
        narasi:
          "Analisis mempelajari perubahan. Turunan menunjukkan laju dan titik balik. Integral menjumlahkan efek kecil menjadi total. Deret menghampiri fungsi yang rumit lewat penjumlahan tak hingga.",
      },
    },
    fisika: {
      mekanika: {
        narasi:
          "Mekanika menjelaskan gerak dan penyebabnya. Hukum Newton menghubungkan gaya dan percepatan. Usaha dan energi menyederhanakan masalah yang sulit dilacak gayanya. Momentum kekal pada tumbukan terisolasi.",
        dialog: [
          { siapa: "penasaran", teks: "Kok bisa astronot di stasiun luar angkasa melayang, padahal masih dalam pengaruh gravitasi Bumi?" },
          { siapa: "jelasha", teks: "Karena stasiun dan astronot sama-sama jatuh bebas ke Bumi. Mereka juga bergerak menyamping sangat cepat sehingga terus meleset dari Bumi, itulah orbit. Karena jatuh bersama-sama, tidak ada gaya pegas lantai yang menahan astronot." },
          { siapa: "penasaran", teks: "Jadi mereka tidak bebas gravitasi dong?" },
          { siapa: "jelasha", teks: "Betul. Gravitasi di ketinggian orbit masih sekitar 90 persen permukaan. Yang hilang adalah bobot, yakni gaya normal lantai. Ini yang disebut mikrogravitasi." },
          { siapa: "penasaran", teks: "Kalau begitu kok bisa stasiunnya tidak jatuh ke Bumi?" },
          { siapa: "jelasha", teks: "Karena kecepatan sampingnya pas sekitar 7,7 kilometer per detik. Lengkung jalurnya sama dengan lengkung Bumi, jadi ia terus mengitari tanpa mendekat. Itulah artinya orbit." },
        ],
        dialogJudul: "Kok bisa astronot melayang padahal gravitasinya masih ada?",
      },
      elektromagnetisme: {
        narasi:
          "Muatan menciptakan medan listrik, arus menciptakan medan magnet. Induksi Faraday membangkitkan tegangan saat fluks berubah. Medan yang berganti saling menjalin membentuk gelombang elektromagnetik.",
      },
      termodinamika: {
        narasi:
          "Kalor mengalir dari panas ke dingin. Hukum pertama menjaga energi, hukum kedua membatasi arah proses. Entropi mengukur banyaknya cara terjadinya keadaan. Mesin tak mungkin mengubah seluruh kalor menjadi kerja.",
      },
      optik: {
        narasi:
          "Cahaya merambat lurus dan berubah arah saat memotong medium. Pembiasan mengikuti indeks bias. Interferensi dan difraksi memperlihatkan sifat gelombang cahaya. Spektrum menjelaskan warna pelangi dan analisis bintang.",
      },
      "fisika-modern": {
        narasi:
          "Fisika modern menjelaskan dunia sangat kecil dan sangat cepat. Kuantisasi energi membatasi emisi atom. Dualisme gelombang partikel memperluas makna gerak. Relativitas mengubah pengertian waktu dan ruang.",
      },
      eksperimen: {
        narasi:
          "Eksperimen menguji dugaan dengan data. Variabel dikendalikan agar sebab akibat jelas. Ketidakpastian dilaporkan dengan jujur. Grafik dan regresi mengubah data menjadi kesimpulan.",
      },
    },
    kimia: {
      stoikiometri: {
        narasi:
          "Stoikiometri menghitung reaksi secara seimbang. Mol menjadi jembatan massa dan jumlah partikel. Perbandingan koefisien menjadi perbandingan mol. Pereaksi pembatas menentukan hasil maksimum.",
      },
      "struktur-atom": {
        narasi:
          "Model atom berkembang dari bola padat hingga orbital. Konfigurasi elektron menjelaskan letak unsur pada tabel periodik. Elektron valensi menentukan kecenderungan bereaksi. Prinsip Aufbau mengurutkan pengisian kulit.",
      },
      "ikatan-kimia": {
        narasi:
          "Ikatan terbentuk demi kestabilan. Kovalen berbagi elektron, ionik menyerahkannya. Geometri VSEPR menjelaskan bentuk molekul. Kepolaran menentukan kelarutan dan titik didih.",
      },
      termokimia: {
        narasi:
          "Termokimia mengukur kalor reaksi. Entalpi pembentukan standar menjadi acuan. Hukum Hess menyusun reaksi tak langsung dari reaksi langsung. Reaksi eksotermik melepas kalor, endotermik menyerap.",
      },
      "kinetika-kimia": {
        narasi:
          "Kinetika membahas kecepatan reaksi. Konsentrasi, suhu, katalis, dan luas permukaan memengaruhinya. Tiori tumbukan mensyaratkan energi cukup dan orientasi tepat. Orde reaksi ditentukan dari data eksperimen.",
      },
      "kimia-organik": {
        narasi:
          "Kimia organik mengkaji senyawa karbon. Rantai dan cincin membentuk kelompok fungsi. Isomer memiliki rumus sama tetapi sifat berbeda. Reaksi substitusi, adisi, dan eliminasi menjadi tiga pintu utama transformasi.",
      },
    },
    informatika: {
      "dasar-pemrograman": {
        narasi:
          "Pemrograman menerjemahkan logika menjadi instruksi. Variabel menyimpan keadaan, percabangan memilih jalur, perulangan mengulang kerja. Fungsi memecah masalah besar menjadi modul kecil. Uji coba kecil memastikan tiap bagian benar.",
      },
      algoritma: {
        narasi:
          "Algoritma adalah resep langkah yang pasti dan berhingga. Pencarian biner memangkas ruang cari setengah tiap langkah. Pengurutan memilih strategi sesuai data. Analisis kompleksitas membandingkan algoritma secara adil.",
      },
      "struktur-data": {
        narasi:
          "Struktur data mengatur memori agar akses efisien. Array menyimpan berjejer, daftar bertaut menyambung lewat penunjuk. Tumpukan bergaya LIFO, antrean FIFO. Peta dan himpunan menjawab keanggotaan dalam waktu hampir konstan.",
      },
      "matematika-diskret": {
        narasi:
          "Matematika diskret bekerja pada objek terpisah. Logika membangun pembuktian. Induksi matematika membuktikan pernyataan untuk semua bilangan asli. Teori himpunan dan relasi menjadi bahasa umum struktur data.",
      },
      graf: {
        narasi:
          "Graf memodelkan hubungan: simpul dan sisi. Penelusuran BFS mencari jalur terpendek tak berbobot, DFS menjelajah sedalam mungkin. Pohon adalah graf tanpa sirkuit. Graf berbobot memunculkan algoritma jalur terpendek seperti Dijkstra.",
      },
      kompleksitas: {
        narasi:
          "Kompleksitas mengukur biaya waktu dan memori saat masuk membesar. Notasi besar-O fokus pada laju tumbuh, bukan detik aktual. Kelas P berisi masalah yang bisa diselesaikan efisien. NP-lengkap menjadi tantangan terbuka yang terkenal.",
      },
    },
    biologi: {
      "sel-dan-molekul": {
        narasi:
          "Sel adalah unit dasar kehidupan yang memiliki membran, materi genetik, dan mesin kimia. Membran mengatur pertukaran zat, sementara organel membagi kerja menjadi kompartemen. Enzim mempercepat reaksi dengan menurunkan energi aktivasi tanpa habis dipakai.",
      },
      genetika: {
        narasi:
          "Meiosis membentuk gamet dan mengacak kombinasi alel melalui segregasi serta pindah silang. Gen diekspresikan melalui transkripsi dan translasi. Mutasi, rekombinasi, dan pola pewarisan membantu menjelaskan variasi yang dapat diwariskan.",
      },
      "fisiologi-tumbuhan": {
        narasi:
          "Akar menyerap air dan mineral, xilem mengangkutnya ke daun, dan floem mendistribusikan hasil fotosintesis. Bukaan stomata menyeimbangkan masuknya karbon dioksida dengan kehilangan air. Hormon membantu tumbuhan menanggapi cahaya, gravitasi, dan kekeringan.",
      },
      "fisiologi-hewan": {
        narasi:
          "Organ hewan bekerja sebagai sistem yang saling terhubung. Jantung dan pembuluh mengedarkan zat, paru-paru menukar gas, dan ginjal menjaga keseimbangan air serta ion. Umpan balik saraf dan hormon mempertahankan homeostasis.",
      },
      ekologi: {
        narasi:
          "Ekologi menelaah hubungan organisme dengan sesamanya dan lingkungan. Energi mengalir melalui tingkat trofik, sedangkan materi berputar dalam daur biogeokimia. Data populasi dan produktivitas dapat digunakan untuk menguji dampak perubahan lingkungan.",
      },
      evolusi: {
        narasi:
          "Evolusi adalah perubahan frekuensi alel dalam populasi dari generasi ke generasi. Seleksi alam bekerja pada variasi terwariskan, sementara mutasi, aliran gen, dan hanyutan genetik juga mengubah populasi. Isolasi reproduktif dapat mengawali terbentuknya spesies baru.",
      },
    },
    astronomi: {
      "tata-surya": {
        narasi:
          "Tata surya terbentuk dari nebula yang mengerut. Planet kebumian berbatu, sementara planet raksasa didominasi gas atau es. Hukum Kepler menggambarkan bentuk orbit dan perubahan kecepatan planet saat mengelilingi Matahari. Asteroid, komet, dan meteoroid melengkapi keluarga Matahari.",
      },
      bintang: {
        narasi:
          "Bintang lahir dari awan gas yang dipadatkan gravitasi. Fusi inti mengubah hidrogen menjadi helium. Diagram Hertzsprung-Russell mengelompokkan bintang menurut kecerahan dan suhu. Siklus hidup ditentukan massa awal.",
      },
      galaksi: {
        narasi:
          "Galaksi adalah kota bintang berskala miliaran. Bima Sakti berbentuk spiral berbatang. Awan Magellan menjadi galaksi satelit kita. Jarak antargalaksi diukur lewat bintang variabel Cepheid dan supernova.",
      },
      kosmologi: {
        narasi:
          "Kosmologi mempelajari asal dan evolusi alam semesta. Pergeseran merah menunjukkan galaksi menjauh. Radiasi latar mikro membekas dini semesta. Energi gelap mendorong pengembangan yang kini dipercepat.",
      },
      "mekanika-langit": {
        narasi:
          "Mekanika langit menerapkan gravitasi pada benda langit. Orbit elips memiliki kecepatan yang bervariasi. Koordinat ekuator dan waktu sideris membantu menentukan posisi benda dari lokasi pengamat. Hukum Kepler dan persamaan vis-viva menghubungkan periode, kecepatan, dan ukuran orbit.",
      },
      astrofisika: {
        narasi:
          "Astrofisika menjelaskan fisika di balik pengamatan. Spektrum membocorkan komposisi dan suhu. Luminositas dihitung dari radius dan suhu permukaan. Bintang kolosal berakhir sebagai neutron star atau lubang hitam.",
      },
    },
    ekonomi: {
      mikroekonomi: {
        narasi:
          "Mikroekonomi mengkaji pilihan individu. Kurva permintaan dan penawaran bertemu pada harga keseimbangan. Elastisitas mengukur kepekaan respons. Struktur pasar menentukan tingkat persaingan.",
        dialog: [
          { siapa: "penasaran", teks: "Kok bisa harga cabai melonjak dalam seminggu padahal penjualnya sama?" },
          { siapa: "jelasha", teks: "Karena pasokan yang berubah. Hujan atau hama menekan panen, kurva penawaran bergeser ke kiri. Dengan permintaan yang tetap, titik keseimbangan meluncur ke atas, artinya harga naik meski pembeli tidak bertambah." },
          { siapa: "penasaran", teks: "Lalu kok bisa petaninya tidak langsung menambah pasokan?" },
          { siapa: "jelasha", teks: "Karena cabai butuh sekitar dua sampai tiga bulan untuk panen. Jangka pendeknya pasokan tidak elastis, tidak bisa dipercepat. Setelah panen baru masuk, harga turun, dan kadang berlebih sehingga harga jatuh." },
          { siapa: "penasaran", teks: "Berarti siklus naik-turun ini kok bisa berulang terus?" },
          { siapa: "jelasha", teks: "Petani merespons harga kemarin, bukan harga bulan depan. Pola seperti ini disebut siklus laba-laba atau cobweb. Kebijakan gudang pangan dan informasi harga membantu meredamnya." },
        ],
        dialogJudul: "Kok bisa harga bahan pokok naik-turun begini?",
      },
      makroekonomi: {
        narasi:
          "Makroekonomi melihat perekonomian menyeluruh. PDB mengukur output, inflasi mengukur tingkat harga. Kebijakan fiskal bermain dengan pengeluaran pemerintah, moneter dengan suku bunga. Kompromi stabil harga dan lapangan kerja selalu diupayakan.",
      },
      keuangan: {
        narasi:
          "Keuangan mengelola dana antara pemberi dan pengguna. Nilai waktu uang membuat rupiah hari ini lebih berharga daripada setahun lagi. Risiko dan imbal hasil bergerak searah. Diversifikasi meredam risiko tanpa memangkas imbal hasil.",
      },
      "ekonomi-internasional": {
        narasi:
          "Perdagangan internasional menguntungkan lewat keunggulan komparatif. Kurs menghubungkan harga dua negara. Neraca pembayaran mencatat transaksi. Nilai tukar riil menentukan daya saing ekspor.",
      },
      "ekonomi-pembangunan": {
        narasi:
          "Pembangunan lebih dari pertumbuhan. Indeks pembangunan manusia menimbang pendidikan, kesehatan, dan pendapatan. Kemiskinan dipomok lewat lingkaran rendahnya tabungan dan investasi. Kebijakan meratakan akses memutus lingkaran itu.",
      },
      "studi-kasus": {
        narasi:
          "Studi kasus melatih membaca data nyata. Mulai dari fakta, lalu pilih teori yang cocok. Identifikasi penyebab sebelum menawarkan kebijakan. Selalu akui kompromi atau trade-off dari setiap pilihan.",
        dialog: [
          { siapa: "penasaran", teks: "Kok bisa harga BBM naik tapi ongkos transportasi online tidak langsung ikut naik?" },
          { siapa: "jelasha", teks: "Karena ada kontrak dan struktur biaya. Banyak pengemudi terikat tarif yang ditinjau berkala, bukan mengikuti harga harian. Selain itu persaingan antar platform menahan kenaikan agar pengguna tidak pindah." },
          { siapa: "penasaran", teks: "Lalu kok bisa lama-lama tarifnya tetap naik juga?" },
          { siapa: "jelasha", teks: "Kenaikan BBM menaikkan biaya variabel pengemudi. Kalau terus, sebagian pengemudi keluar sehingga pasokan turun, waktu tunggu memanjang. Untuk menjaga layanan, tarif akhirnya disesuaikan atau subsidi diberikan." },
          { siapa: "penasaran", teks: "Jadi ini contoh elastisitas ya?" },
          { siapa: "jelasha", teks: "Tepat, dan juga lagi penyesuaian harga yang tidak instan. Studi kasus seperti ini melatihmu menghubungkan konsep mikro dengan data yang bergerak." },
        ],
        dialogJudul: "Kok bisa tarif transportasi tidak langsung mengikuti harga BBM?",
      },
    },
    kebumian: {
      geologi: {
        narasi:
          "Geologi membaca sejarah Bumi dari batuan. Siklus batuan mengubah magma menjadi sedimen kembali. Lempeng tektonik menggerakkan benua dan memicu gempa. Stratigrafi menyusun kronologi dari lapisan.",
      },
      meteorologi: {
        narasi:
          "Cuaca lahir dari energi matahari di atmosfer. Uap air mengembun membentuk awan dan hujan. Tekanan rendah mendatangkan pertemuan angin yang naik. Prakiraan cuaca memanfaatkan model fisika dan data pengamatan.",
      },
      oseanografi: {
        narasi:
          "Lautan mengatur iklim lewat arus. Gelombang lahir dari tiupan angin, pasang surut dari tarikan bulan dan matahari. Arus termohalin bersirkulasi global. Salinitas dan suhu menentukan massa air.",
      },
      geofisika: {
        narasi:
          "Geofisika meneliti Bumi lewat gelombang dan medan. Gelombang seismik membocorkan lapisan dalam. Anomali gravitasi dan magnet menunjukkan struktur tersembunyi. Metode ini menjadi mata penginderaan kedalaman.",
      },
      paleontologi: {
        narasi:
          "Fosil adalah jendela kehidupan purba. Proses permineralisasi mengawetkan struktur. Prinsip superposisi mengurutkan usia. Fosil indeks membantu mengorelasi lapisan antarwilayah.",
      },
      "ilmu-keplanetan": {
        narasi:
          "Planetologi membandingkan Bumi dengan planet lain. Krater, gunung api, dan tektonik membentuk permukaan. Atmosfer tipis atau tebal mengubah suhu drastis. Data wahana orbit dan robot menjadikan perbandingan mungkin.",
      },
    },
    geografi: {
      "geografi-fisik": {
        narasi:
          "Geografi fisik mengkaji bentuk muka Bumi. Pelapukan dan erosi menata relief. Iklim dan vegetasi membentuk zona pembentukan. Sistem SIG membantu memetakan dinamika itu secara berkala.",
      },
      "geografi-manusia": {
        narasi:
          "Geografi manusia mengamati persebaran penduduk dan kegiatan. Migrasi mengikuti peluang dan konektivitas. Urbanisasi membentuk struktur kota. Interaksi desa-kota menjadi denyut pembangunan.",
      },
      "geografi-regional": {
        narasi:
          "Analisis regional menyatukan fisik dan manusia. Konsep wilayah fungsional membaca ketergantungan antar daerah. Basis ekonomi menentukan peran wilayah. Perencanaan memanfaatkan keunggulan komparatif lokal.",
      },
      "sig-dan-penginderaan-jauh": {
        narasi:
          "SIG menyimpan, menganalisis, dan menampilkan data spasial. Citra satelit menyediakan mata dari orbit. Model digital elevasi menghitung kemiringan dan arah lereng. Lapisan tematik digabung untuk analisis kesesuaian lahan.",
      },
      lingkungan: {
        narasi:
          "Isu lingkungan menghubungkan manusia dan ekosistem. Polusi melampaui daya dukung alam. Degradasi lahan dan perubahan iklim menuntut adaptasi. Pengelolaan berbasis komunitas terbukti efektif di banyak tempat.",
      },
      "perencanaan-ruang": {
        narasi:
          "Perencanaan ruang menata kegiatan agar tidak berbenturan. Struktur dan pola ruang menjadi dua instrumen utama. Zonasi memisahkan fungsi yang saling mengganggu. Keterlibatan publik menjaga keberlanjutan rencana.",
      },
    },
  },
};
