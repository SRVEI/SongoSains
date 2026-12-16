// Bank soal tryout tambahan OSN: pilihan ganda dan isian singkat bertipe
// HOTS, bercerita, dan berbasis studi kasus nyata, masing-masing disertai
// ilustrasi (scene dari GambarKonsep). Soal disebar ke modul sesuai bidangnya
// dan digabung ke tryout bab oleh osn-silabus.js.
// Format PG: { tipe:"pg", tanya, pilihan, jawaban (indeks), bahas }
// Format isian: { tipe:"isian", tanya, kunci, satuan?, bahas }

const pg = (modul, gambar, kasus, konteks, tanya, pilihan, jawaban, bahas) => ({
  tipe: "pg",
  level: "HOTS",
  modul,
  gambar,
  kasus,
  konteks,
  tanya,
  pilihan,
  jawaban,
  bahas,
});

const isian = (modul, gambar, kasus, konteks, tanya, kunci, bahas, satuan = "") => ({
  tipe: "isian",
  level: "HOTS",
  modul,
  gambar,
  kasus,
  konteks,
  tanya,
  kunci,
  satuan,
  bahas,
});

export const tryoutTambahan = {
  smp: {
    matematika: [
      pg(
        "teori-bilangan", "bilangan", "Kasus: Panitia OSN sekolah",
        "Panitia OSN membagi 12 siswa putra dan 18 siswa putri ke dalam kelompok-kelompok yang sama banyak tanpa sisa, untuk jaga stan pameran. Panitia ingin jumlah kelompok sesedikit mungkin.",
        "Berapa banyak kelompok yang terbentuk?",
        ["3 kelompok", "6 kelompok", "9 kelompok", "12 kelompok"], 1,
        "Jumlah kelompok terbanyak yang membagi habis keduanya adalah FPB(12, 18) = 6 kelompok berisi 2 putra dan 3 putri."
      ),
      pg(
        "aljabar", "grafik", "Kasus: Belanja alat tulis",
        "Di koperasi sekolah, harga 3 buku tulis dan 2 pensil adalah Rp47.000, sedangkan 2 buku dan 1 pensil adalah Rp29.000.",
        "Berapa harga satu buku tulis?",
        ["Rp9.000", "Rp10.000", "Rp11.000", "Rp12.000"], 2,
        "Misalkan b buku dan p pensil: 3b + 2p = 47.000 dan 2b + p = 29.000. Dari persamaan kedua p = 29.000 − 2b, substitusi memberi b = Rp11.000."
      ),
      pg(
        "geometri", "segitiga", "Kasus: Taman sekolah",
        "Sebidang taman sekolah berbentuk segitiga dengan alas 12 m dan tinggi 8 m. Separuh dari luas taman itu ditanami bunga.",
        "Berapa luas bagian yang ditanami bunga?",
        ["12 m²", "24 m²", "48 m²", "96 m²"], 1,
        "Luas segitiga = ½ × 12 × 8 = 48 m². Separuhnya untuk bunga adalah 24 m²."
      ),
      pg(
        "statistika", "data", "Kasus: Nilai ulangan kelas VII",
        "Nilai ulangan matematika 6 siswa adalah 6, 7, 8, 8, 9, dan 10. Guru ingin melaporkan nilai tengah kelas tersebut.",
        "Median dari nilai-nilai itu adalah …",
        ["7", "7,5", "8", "8,5"], 2,
        "Data terurut sudah: 6, 7, 8, 8, 9, 10. Karena banyak data genap, median = (8 + 8)/2 = 8."
      ),
      isian(
        "kombinatorika", "peluang", "Kasus: Petugas upacara",
        "Dari 8 siswa kelas VII akan dipilih 2 siswa sebagai pembawa bendera. Urutan pemilihan tidak penting.",
        "Berapa banyak pasangan siswa berbeda yang dapat terbentuk?", "28",
        "Ini kombinasi: C(8,2) = 8×7/2 = 28 pasangan."
      ),
      isian(
        "teori-bilangan", "bilangan", "Kasus: Lampu lalu lintas",
        "Lampu merah menyala tiap 6 detik, kuning tiap 8 detik, dan hijau tiap 10 detik. Ketiganya baru saja menyala bersamaan.",
        "Berapa detik lagi ketiganya menyala bersamaan?", "120",
        "Waktu bersama berikutnya adalah KPK(6, 8, 10) = 120 detik.", "detik"
      ),
      isian(
        "aljabar", "bilangan", "Kasus: Umur ibu dan anak",
        "Jumlah umur seorang ibu dan anaknya 56 tahun. Umur ibu tiga kali umur anaknya.",
        "Berapa umur ibu 5 tahun lagi?", "47",
        "Umur anak = 56/4 = 14 tahun, ibu = 42 tahun. Lima tahun lagi umur ibu = 47 tahun.", "tahun"
      ),
      isian(
        "geometri", "bangunRuang", "Kasus: Plakat kelas",
        "Sebuah plakat persegi memiliki keliling 48 cm dan akan dilapisi kertas warna seluruh permukaannya.",
        "Berapa luas plakat itu?", "144",
        "Sisi = 48/4 = 12 cm, luas = 12 × 12 = 144 cm².", "cm²"
      ),
    ],
    ipa: [
      pg(
        "pengukuran", "data", "Kasus: Praktikum IPA",
        "Mula-mula gelas ukur berisi 40 mL air. Setelah sebuah batu dimasukkan seluruhnya, permukaan air naik menjadi 58 mL.",
        "Volume batu itu adalah …",
        ["18 mL", "40 mL", "58 mL", "98 mL"], 0,
        "Volume batu = kenaikan permukaan = 58 − 40 = 18 mL (prinsip Archimedes untuk volume benda tak beraturan)."
      ),
      pg(
        "gerak-dan-gaya", "gerak", "Kasus: Bersepeda ke sekolah",
        "Budi bersepeda dengan kecepatan awal 5 m/s, lalu mempercepat sepedanya 1 m/s² selama 10 detik di jalan sepi.",
        "Kecepatan akhir sepeda Budi adalah …",
        ["10 m/s", "15 m/s", "25 m/s", "50 m/s"], 1,
        "v = v0 + at = 5 + 1 × 10 = 15 m/s."
      ),
      pg(
        "listrik-dan-magnet", "listrik", "Kasus: Lampu senter",
        "Sebuah baterai 12 V dipasang pada lampu dengan hambatan 4 Ω. Senter itu menyala terang normal.",
        "Arus yang mengalir pada lampu adalah …",
        ["3 A", "4 A", "12 A", "48 A"], 0,
        "Hukum Ohm: I = V/R = 12/4 = 3 A."
      ),
      pg(
        "ekosistem", "ekosistem", "Kasus: Sawah petani",
        "Petani di sebuah desa membasmi ular sawah karena takut gigitan. Setahun kemudian populasi tikus meledak dan panen padi turun drastis.",
        "Penjelasan paling tepat untuk peristiwa itu adalah …",
        ["berkurangnya predator membuat populasi tikus meningkat tak terkendali",
          "ular adalah produsen sehingga hilanglah sumber makanan padi",
          "tikus berpindah menjadi konsumen puncak",
          "berkurangnya ular menurunkan kesuburan tanah secara langsung"], 0,
        "Ular adalah predator tikus. Hilangnya predator memutus rantai makanan sehingga populasi tikus (mangsa) meningkat dan merusak tanaman padi."
      ),
      isian(
        "zat-dan-perubahannya", "reaksi", "Kasus: Es batu di teh",
        "Es batu 200 gram diletakkan pada teh hangat sampai melebur seluruhnya. Kalor lebur es = 334 J/g.",
        "Kalor yang diserap es untuk melebur adalah … (tulis tanpa titik ribuan)", "66800",
        "Q = m × L = 200 × 334 = 66.800 J.", "J"
      ),
      isian(
        "sistem-organ-manusia", "gelombang", "Kasus: Pemeriksaan nadi",
        "Denyut jantung seorang siswa saat istirahat adalah 72 kali per menit dan dianggap tetap.",
        "Berapa kali jantungnya berdenyut dalam 1 jam?", "4320",
        "72 × 60 = 4.320 kali.", "kali"
      ),
      isian(
        "makhluk-hidup", "ekosistem", "Kasus: Daun di bawah sinar matahari",
        "Daun tumbuhan hijau menyerap cahaya matahari dan gas karbon dioksida untuk membuat makanan (gula) serta melepas oksigen.",
        "Proses pembuatan makanan pada tumbuhan itu disebut …", "fotosintesis",
        "Fotosintesis mengubah CO2 dan air menjadi glukosa dengan bantuan cahaya matahari."
      ),
      isian(
        "pengukuran", "data", "Kasus: Menimbang benda di lab",
        "Seorang siswa menimbang batu di neraca Ohaus: anak timbang yang terpasang adalah 250 gram, 20 gram, dan 5 gram.",
        "Massa batu itu adalah …", "275",
        "Jumlah anak timbang = 250 + 20 + 5 = 275 gram.", "gram"
      ),
    ],
    ips: [
      pg(
        "geografi", "peta", "Kasus: Membaca peta wilayah",
        "Pada peta berskala 1:50.000, jarak dua desa pada peta adalah 4 cm.",
        "Jarak sebenarnya kedua desa adalah …",
        ["1 km", "2 km", "20 km", "200 km"], 1,
        "Jarak sebenarnya = 4 cm × 50.000 = 200.000 cm = 2 km."
      ),
      pg(
        "ekonomi", "kurvaEkonomi", "Kasus: Harga cabai di pasar",
        "Musim kemarau membuat pasokan cabai menyusut sehingga harga cabai di pasar tradisional melonjak. Pemerintah daerah membuka operasi pasar.",
        "Dampak paling langsung dari melonjaknya harga cabai terhadap jumlah yang diminta pembeli adalah …",
        ["jumlah cabai yang diminta turun", "jumlah cabai yang diminta naik", "penawaran cabai otomatis bertambah", "harga cabai kembali turun dengan sendirinya"], 0,
        "Sesuai hukum permintaan: bila harga naik (dan faktor lain tetap), jumlah yang diminta menurun. Operasi pasar menambah pasokan sehingga harga cenderung turun kembali."
      ),
      pg(
        "sejarah", "timeline", "Kasus: Prasasti pelabuhan kuno",
        "Arkeolog menemukan prasasti berbahasa Sanskerta di muara sungai Sumatra yang menyebut duta dagang dari India dan Tiongkok pada abad ke-7.",
        "Kesimpulan paling tepat dari temuan itu adalah …",
        ["wilayah tersebut sudah menjadi pusat perdagangan maritim internasional",
          "bahasa Sanskerta adalah bahasa asli penduduk setempat",
          "perdagangan laut baru dimulai pada abad ke-20",
          "prasasti hanya berfungsi sebagai patok batas desa"], 0,
        "Kehadiran duta dagang dari dua negara lain menunjukkan pelabuhan itu terhubung jaringan dagang internasional sejak abad ke-7."
      ),
      pg(
        "sosiologi", "masyarakat", "Kasus: Gotong royong di kampung",
        "Warga sebuah kampung bekerja bersama membersihkan sungai setiap Jumat tanpa dibayar, menggilir tugas secara sukarela.",
        "Bentuk interaksi sosial pada kegiatan itu adalah …",
        ["persaingan", "pertentangan tertutup", "kerja sama", "akomodasi paksa"], 2,
        "Gotong royong adalah bentuk kerja sama: beberapa pihak bekerja bersama mencapai tujuan bersama."
      ),
      isian(
        "interaksi-manusia-dan-lingkungan", "gerak", "Kasus: Perjalanan antarkota",
        "Sebuah bus menempuh jarak 60 km dalam waktu 1,5 jam dengan kecepatan tetap.",
        "Berapa kecepatan rata-rata bus itu?", "40",
        "v = s/t = 60/1,5 = 40 km/jam.", "km/jam"
      ),
      isian(
        "geografi", "peta", "Kasus: Garis bujur dan waktu",
        "Setiap selisih garis bujur 15° menyebabkan perbedaan waktu setempat sebesar …",
        "Berapa jam perbedaan waktu untuk selisih 15° bujur?", "1",
        "Bumi berputar 360° dalam 24 jam, sehingga 15° = 1 jam.", "jam"
      ),
      isian(
        "ekonomi", "kurvaEkonomi", "Kasus: Menabung di koperasi",
        "Sinta menabung Rp2.000.000 di koperasi sekolah dengan bunga tunggal 6% setahun.",
        "Berapa rupiah bunga yang diperoleh Sinta setelah satu tahun?", "120000",
        "Bunga = 6% × 2.000.000 = Rp120.000 per tahun.", "rupiah"
      ),
      isian(
        "sejarah", "timeline", "Kasus: Kerajaan maritim Sumatra",
        "Prasasti Kedukan Bukit (abad ke-7) ditemukan di Palembang dan menyebut pelayaran pendeta Buddha dari India. Kerajaan yang disebutkan dalam prasasti itu bercorak maritim dan menguasai jalur dagang selat.",
        "Kerajaan apakah yang dimaksud?", "Sriwijaya",
        "Sriwijaya berpusat di Palembang, Sumatra, dan menjadi kerajaan maritim besar pengendali perdagangan Selat Malaka."
      ),
    ],
  },
  sma: {
    matematika: [
      pg(
        "geometri", "segitiga", "Kasus: Rangka jembatan segitiga",
        "Rangka segitiga pada jembatan memiliki sisi AB = 13 m, AC = 15 m, dan BC = 14 m. Seorang insinyur perlu panjang garis berat dari titik A ke sisi BC.",
        "Panjang garis berat dari A adalah … (gunakan aturan Apollonius m_a² = (2b² + 2c² − a²)/4)",
        ["6,5 m", "√673/2 m ≈ 13,0 m", "13 m", "√673 m ≈ 25,9 m"], 1,
        "m_a² = (2×15² + 2×14² − 13²)/4 = (450 + 392 − 169)/4 = 673/4, sehingga m_a = √673/2 ≈ 13,0 m."
      ),
      pg(
        "teori-bilangan", "bilangan", "Kasus: Pola kode rahasia",
        "Sebuah sistem sandi sekolah memakai sisa pembagian 7^2026 dibagi 5 sebagai digit terakhir kode hari ini.",
        "Digit terakhir kode itu adalah …",
        ["1", "2", "3", "4"], 3,
        "7 ≡ 2 (mod 5). Siklus 2^n mod 5 berulang tiap 4: 2, 4, 3, 1. Karena 2026 mod 4 = 2, hasilnya 2² ≡ 4 (mod 5)."
      ),
      pg(
        "ketaksamaan", "grafik", "Kasus: Area parkir kendaraan",
        "Sebuah area parkir hanya boleh diisi kendaraan dengan panjang rantai keamanan yang memenuhi x² − 5x + 6 > 0 untuk lebar jalur x (meter).",
        "Lebar jalur yang diperbolehkan adalah …",
        ["2 < x < 3", "x < 2 atau x > 3", "−3 < x < −2", "x < −2 atau x > −3"], 1,
        "Faktorisasi (x − 2)(x − 3) > 0 terpenuhi di luar akar-akarnya: x < 2 atau x > 3."
      ),
      pg(
        "kombinatorika", "peluang", "Kasus: Panitia kelas",
        "Dari 10 siswa akan dipilih ketua, sekretaris, dan bendahara kelas. Jabatan-jabatan itu berbeda.",
        "Banyak cara memilih panitia adalah …",
        ["120", "720", "1.000", "45"], 1,
        "Urutan/jabatan penting sehingga permutasi: P(10,3) = 10 × 9 × 8 = 720."
      ),
      isian(
        "aljabar", "grafik", "Kasus: Akar persamaan kuadrat",
        "Andi menemukan α dan β adalah akar-akar persamaan x² − 6x + 8 = 0 dari latihan di kelas.",
        "Berapa nilai α² + β²?", "20",
        "α + β = 6 dan αβ = 8, sehingga α² + β² = (α + β)² − 2αβ = 36 − 16 = 20."
      ),
      isian(
        "analisis", "grafik", "Kasus: Laju sesaat grafik",
        "Sebuah grafik menunjukkan nilai limit fungsi f(x) = (x² − 4)/(x − 2) saat x mendekati 2.",
        "Berapa nilai limit itu?", "4",
        "Faktorkan: (x − 2)(x + 2)/(x − 2) = x + 2 untuk x ≠ 2, jadi limitnya 4."
      ),
      isian(
        "geometri", "lingkaran", "Kasus: Taman melingkar",
        "Sebuah taman melingkar berjari-jari 7 m. Jalan setapak mengikuti busur dengan sudut pusat 120°.",
        "Berapa panjang jalan setapak itu (π = 3,14, jawaban dua desimal)?", "14,66",
        "Panjang busur = (120/360) × 2π × 7 = (1/3) × 14π ≈ 14,66 m.", "m"
      ),
      isian(
        "teori-bilangan", "bilangan", "Kasus: Kode verifikasi",
        "Sebuah gerbang sekolah memakai kode verifikasi harian yang dihitung dari 3⁴ × 3³ dibagi 3⁵ oleh sistem absensi digital.",
        "Berapa digit hasil kodenya?", "9",
        "3⁴ × 3³ = 3⁷, lalu dibagi 3⁵ memberi 3² = 9."
      ),
    ],
    fisika: [
      pg(
        "mekanika", "vektor", "Kasus: Lift gedung",
        "Lift bermassa 500 kg bergerak ke atas dengan percepatan 2 m/s² dari keadaan diam. Kabel lift menahan beban lift beserta isinya (g = 10 m/s²).",
        "Gaya tegangan kabel lift adalah …",
        ["4.000 N", "6.000 N", "5.000 N", "10.000 N"], 1,
        "T − mg = ma sehingga T = m(g + a) = 500 × 12 = 6.000 N."
      ),
      pg(
        "elektromagnetisme", "magnet", "Kasus: Motor listrik sederhana",
        "Sebuah kawat bermuatan sepanjang 0,5 m dialiri arus 2 A tegak lurus medan magnet 0,4 T pada sebuah motor mainan.",
        "Gaya Lorentz maksimum pada kawat adalah …",
        ["0,4 N", "0,8 N", "1,6 N", "4 N"], 0,
        "F = BIL = 0,4 × 2 × 0,5 = 0,4 N (maksimum karena tegak lurus)."
      ),
      pg(
        "optik", "optik", "Kasus: Lensa kamera",
        "Lensa cembung kamera memiliki jarak fokus 20 cm. Sebuah benda diletakkan 30 cm di depan lensa.",
        "Jarak bayangan yang terbentuk dari lensa adalah …",
        ["12 cm", "30 cm", "60 cm", "120 cm"], 2,
        "1/f = 1/s + 1/s' → 1/s' = 1/20 − 1/30 = 1/60, jadi s' = 60 cm (bayangan nyata, diperbesar)."
      ),
      pg(
        "termodinamika", "grafik", "Kasus: Mesin pendingin",
        "Gas pada lemari pendingin menyerap kalor 100 J dari dalam kabin dan mengeluarkan kerja 40 J dalam satu siklus.",
        "Perubahan energi dalam gas dalam satu siklus itu adalah …",
        ["140 J", "60 J", "−60 J", "0 J"], 1,
        "Hukum I termodinamika: ΔU = Q − W = 100 − 40 = 60 J (gas menerima energi bersih)."
      ),
      isian(
        "mekanika", "gerak", "Kasus: Bola jatuh dari menara",
        "Sebuah bola dijatuhkan dari menara setinggi 20 m tanpa kecepatan awal (g = 10 m/s², abaikan hambatan udara).",
        "Berapa lama bola mencapai tanah?", "2",
        "h = ½gt² → 20 = 5t² → t² = 4 → t = 2 s.", "detik"
      ),
      isian(
        "eksperimen", "grafik", "Kasus: Praktikum gerak lurus",
        "Pada grafik v–t sebuah troli, kecepatan naik dari 0 menjadi 20 m/s dalam waktu 2 detik secara teratur.",
        "Percepatan troli dari kemiringan grafik adalah …", "10",
        "Kemiringan grafik v–t adalah percepatan: a = Δv/Δt = 20/2 = 10 m/s².", "m/s²"
      ),
      isian(
        "fisika-modern", "bintang", "Kasus: Lampu LED",
        "Lampu LED memancarkan cahaya berpanajang gelombang 600 nm. Gunakan tetapan hc ≈ 1.240 eV·nm.",
        "Berapa energi satu foton cahaya itu (dua desimal)?", "2,07",
        "E = hc/λ = 1.240/600 ≈ 2,07 eV.", "eV"
      ),
      isian(
        "elektromagnetisme", "listrik", "Kasus: Dua muatan uji",
        "Dua muatan titik masing-masing 1 μC terpisah sejauh 0,3 m di udara (k = 9×10⁹ N·m²/C²).",
        "Berapa gaya Coulomb antara keduanya?", "0,1",
        "F = k q1 q2/r² = 9×10⁹ × (10⁻⁶)² / 0,09 = 0,1 N.", "N"
      ),
    ],
    kimia: [
      pg(
        "stoikiometri", "molekul", "Kasus: Kompor gas rumah tangga",
        "Gas metana (CH₄) pada kompor dibakar sempurna: CH₄ + 2O₂ → CO₂ + 2H₂O. Sebanyak 16 gram metana habis terbakar (Ar C = 12, H = 1).",
        "Massa karbon dioksida yang dihasilkan adalah …",
        ["22 gram", "44 gram", "88 gram", "16 gram"], 1,
        "Mol CH₄ = 16/16 = 1 mol. Perbandingan koefisien CH₄:CO₂ = 1:1, jadi CO₂ = 1 mol = 44 gram."
      ),
      pg(
        "struktur-atom", "atom", "Kasus: Garam dapur",
        "Unsur klor (Cl) memiliki nomor atom 17 dan menjadi anion Cl⁻ pada garam dapur.",
        "Jumlah elektron pada kulit terluar atom Cl netral adalah …",
        ["1", "7", "8", "17"], 1,
        "Konfigurasi Cl: 2, 8, 7 — elektron terluar 7 (inilah yang diterima menjadi Cl⁻ hingga oktet)."
      ),
      pg(
        "kinetika-kimia", "reaksi", "Kasus: Es kulkas melawan basi",
        "Makanan yang disimpan di kulkas jauh lebih lambat membusuk daripada yang dibiarkan di suhu ruang, walaupun jenis makanannya sama.",
        "Penjelasan kinetika yang paling tepat adalah …",
        ["suhu rendah menurunkan energi kinetik rata-rata molekul sehingga tumbukan efektif berkurang",
          "suhu rendah mengubah kesetimbangan kimia makanan",
          "kulkas menambah katalis pada makanan",
          "suhu rendah menghentikan semua reaksi kimia"], 0,
        "Laju reaksi bergantung energi kinetik: suhu rendah membuat lebih sedikit molekul melampaui energi aktivasi, sehingga reaksi pembusukan melambat."
      ),
      pg(
        "termokimia", "reaksi", "Kasus: Bensin terbakar",
        "Pembakaran bensin pada mesin kendaraan melepaskan kalor ke lingkungan sehingga mesin menjadi panas.",
        "Tanda ΔH untuk reaksi pembakaran bensin adalah …",
        ["positif, karena kalor diserap", "nol, karena energi kekal", "negatif, karena kalor dilepas (eksoterm)", "tidak dapat ditentukan"], 2,
        "Reaksi eksoterm melepaskan kalor dari sistem ke lingkungan, sehingga ΔH < 0."
      ),
      isian(
        "ikatan-kimia", "molekul", "Kasus: Zat pendingin lama (freon)",
        "Molekul metana CH₄ terdiri atas satu atom karbon yang terikat pada atom-atom hidrogen dengan ikatan kovalen tunggal.",
        "Berapa jumlah ikatan kovalen dalam satu molekul metana?", "4",
        "Karbon mengikat 4 atom H secara kovalen → 4 ikatan C–H.", "ikatan"
      ),
      isian(
        "stoikiometri", "reaksi", "Kasus: Air minum",
        "Segelas air mengandung 9 gram H₂O murni. Massa molekul relatif air adalah 18.",
        "Berapa mol air dalam gelas itu?", "0,5",
        "n = massa/Mr = 9/18 = 0,5 mol.", "mol"
      ),
      isian(
        "kimia-organik", "molekul", "Kasus: Cairan pembersih peralatan lab",
        "Senyawa alkohol paling sederhana dengan rumus CH₃OH dipakai sebagai disinfektan dan pelarut di laboratorium sekolah.",
        "Nama senyawa itu adalah …", "metanol",
        "CH₃OH adalah metanol (alkohol satu karbon)."
      ),
      isian(
        "struktur-atom", "atom", "Kasus: Identifikasi unsur logam",
        "Sebuah atom netral yang diidentifikasi dari sampel batuan di laboratorium memiliki nomor massa 23 dan neutron 12.",
        "Berapa nomor atom unsur itu?", "11",
        "Proton = nomor massa − neutron = 23 − 12 = 11 (natrium)."
      ),
    ],
    informatika: [
      pg(
        "graf", "graf", "Kasus: Rute kurir desa",
        "Jalan desa membentuk graf 5 simpul. Dari depot A ke rumah E: lewat B berjarak 2 + 3 km, lewat C berjarak 1 + 5 km, lewat D saja 7 km.",
        "Rute terpendek dari A ke E adalah …",
        ["lewat B sejauh 5 km", "lewat C sejauh 6 km", "lewat D sejauh 7 km", "semua sama jauh"], 0,
        "Bandingkan total bobot: via B = 5 km adalah yang terkecil (ide algoritma jalur terpendek seperti Dijkstra)."
      ),
      pg(
        "algoritma", "algoritma", "Kasus: Mencari buku di katalog",
        "Katalog perpustakaan terurut berisi 16 judul. Pustakawan memakai pencarian biner (selalu memeriksa judul tengah lalu membuang separuh).",
        "Jumlah perbandingan maksimum untuk menemukan satu judul adalah …",
        ["16", "8", "4", "2"], 2,
        "Setiap langkah membuang separuh data: 16 → 8 → 4 → 2 → 1, yaitu log₂(16) = 4 langkah tengah yang diperiksa."
      ),
      pg(
        "kompleksitas", "algoritma", "Kasus: Program daftar hadir",
        "Program mencetak daftar hadir untuk n siswa dengan dua loop bersarang: loop luar untuk tiap siswa dan loop dalam untuk tiap kelas (juga n).",
        "Kompleksitas waktu program itu adalah …",
        ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], 2,
        "Dua loop bersarang masing-masing O(n) menghasilkan operasi total O(n²)."
      ),
      pg(
        "dasar-pemrograman", "algoritma", "Kasus: Program kasir Python",
        "Kasir menulis program Python: x = 5, lalu y = x * 2 + 1, lalu mencetak y.",
        "Keluaran program itu adalah …",
        ["10", "11", "12", "7"], 1,
        "y = 5 × 2 + 1 = 11."
      ),
      isian(
        "struktur-data", "strukturData", "Kasus: Antrean loket",
        "Empat orang mengantre di loket dengan urutan masuk A, B, C, D. Antrean bersifat FIFO (yang masuk lebih dulu dilayani lebih dulu) dan dua orang terdepan sudah dilayani.",
        "Siapa yang kini berada di depan antrean?", "C",
        "Setelah A dan B dilayani, yang di depan adalah C."
      ),
      isian(
        "matematika-diskret", "peluang", "Kasus: Subhimpunan menu kantin",
        "Kantin menyediakan 5 pilihan lauk berbeda dan siswa boleh mengambil himpunan lauk apa pun (boleh kosong, boleh semua).",
        "Berapa banyak himpunan lauk berbeda yang dapat dipilih?", "32",
        "Himpunan dengan 5 unsur memiliki 2⁵ = 32 subhimpunan."
      ),
      isian(
        "graf", "graf", "Kasus: Kabel antar gedung",
        "Lima gedung sekolah dihubungkan kabel sehingga setiap gedung terhubung langsung ke semua gedung lainnya (graf lengkap).",
        "Berapa banyak kabel yang dibutuhkan?", "10",
        "Graf lengkap K5 memiliki C(5,2) = 10 sisi."
      ),
      isian(
        "algoritma", "algoritma", "Kasus: Kamus digital raksasa",
        "Kamus digital berisi 1.024 kata terurut dicari dengan pencarian biner.",
        "Berapa perbandingan maksimum untuk menemukan satu kata?", "10",
        "log₂(1.024) = 10 langkah pembelahan data."
      ),
    ],
    biologi: [
      pg(
        "sel-dan-molekul", "sel", "Kasus: Pengamatan daun di mikroskop",
        "Sayatan daun yang diamati di mikroskop menunjukkan sel-sel berkloroplas hijau dan dinding sel, tetapi tidak ditemukan pada sel pipi manusia.",
        "Perbedaan struktur yang paling tepat adalah …",
        ["sel daun memiliki dinding sel dan kloroplas; sel manusia tidak",
          "sel manusia memiliki inti sel, sel daun tidak",
          "sel daun tidak memiliki membran plasma",
          "sel manusia berukuran selalu lebih besar"], 0,
        "Sel tumbuhan memiliki dinding sel (selulosa) dan kloroplas untuk fotosintesis; sel hewan tidak memiliki keduanya."
      ),
      pg(
        "genetika", "dna", "Kasus: Tanaman bunga di kebun sekolah",
        "Dua tanaman bunga ungu heterozigot (Bb) disilangkan. Alel b bersifat resesif dan menghasilkan bunga putih.",
        "Peluang keturunan berbunga putih adalah …",
        ["0%", "25%", "50%", "75%"], 1,
        "Persilangan Bb × Bb menghasilkan perbandingan genotipe 1 BB : 2 Bb : 1 bb, sehingga 25% bb berbunga putih."
      ),
      pg(
        "fisiologi-tumbuhan", "ekosistem", "Kasus: Daun layu di musim kemarau",
        "Pada siang hari yang panas, tumbuhan menutup stomatanya untuk mengurangi penguapan, tetapi fotosintesis ikut menurun.",
        "Mekanisme yang terjadi adalah …",
        ["stomata tertutup menurunkan kehilangan air (transpirasi) sekaligus membatasi CO₂ masuk",
          "stomata tertutup mempercepat fotosintesis tanpa batas",
          "akar berhenti menyerap air total pada siang hari",
          "daun berubah warna menjadi hijau tua permanen"], 0,
        "Penutupan stomata adalah kompromi: menghemat air (transpirasi turun) dengan mengorbankan pemasukan CO₂ sehingga fotosintesis menurun."
      ),
      pg(
        "evolusi", "ekosistem", "Kasus: Burung finch Galápagos",
        "Di kepulauan Galápagos, populasi burung finch di pulau berbeda mengalami variasi bentuk paruh yang berkaitan dengan jenis makanan tersedia di pulaunya.",
        "Penjelasan yang paling sesuai dengan teori evolusi adalah …",
        ["variasi yang sudah ada diseleksi alam sesuai lingkungan pulau",
          "paruh burung berubah karena kemauan individu",
          "semua burung memperoleh paruh baru secara turun-temurun tanpa variasi",
          "lingkungan menciptakan organ baru secara langsung pada semua individu"], 0,
        "Seleksi alam: variasi paruh yang menguntungkan pada makanan setempat lebih bertahan hidup dan diwariskan (teori Darwin)."
      ),
      isian(
        "ekologi", "ekosistem", "Kasus: Sawah dan rantai makanan",
        "Dalam rantai makanan sawah: padi dimakan tikus, tikus dimakan ular, ular dimakan elang.",
        "Organisme pertama (produsen) dalam rantai makanan itu adalah …", "padi",
        "Padi adalah produsen yang membuat makanan sendiri melalui fotosintesis."
      ),
      isian(
        "fisiologi-hewan", "sel", "Kasus: Denyut jantung mamalia",
        "Jantung mamalia (termasuk manusia) terbagi menjadi ruang-ruang untuk memisahkan darah kaya oksigen dan miskin oksigen.",
        "Berapa bilik (ventrikel) pada jantung mamalia?", "2",
        "Jantung mamalia memiliki 4 ruang: 2 serambi dan 2 bilik."
      ),
      isian(
        "sel-dan-molekul", "sel", "Kasus: Sumber energi sel",
        "Sel eukariotik menghasilkan sebagian besar ATP melalui respirasi aerob pada organel berbentuk oval dengan membran dalam berlipat.",
        "Organel itu adalah …", "mitokondria",
        "Mitokondria adalah tempat respirasi aerob penghasil ATP."
      ),
      isian(
        "genetika", "dna", "Kasus: Penyerbukan jagung manis",
        "Jagung manis bergenotipe homozigot dominan (TT) disilangkan dengan jagung biasa homozigot resesif (tt).",
        "Genotipe semua keturunan generasi pertama (F1) adalah …", "Tt",
        "TT × tt menghasilkan semua keturunan heterozigot Tt."
      ),
    ],
    astronomi: [
      pg(
        "tata-surya", "orbit", "Kasus: Wahana antariksa luar",
        "Sebuah wahana luar lintas melewati planet bercincin lebar yang terlihat jelas dari teleskop amatir dan memiliki banyak satelit alami besar.",
        "Planet yang dimaksud adalah …",
        ["Mars", "Venus", "Saturnus", "Merkurius"], 2,
        "Saturnus terkenal dengan sistem cincinnya yang lebar dan terang."
      ),
      pg(
        "mekanika-langit", "orbit", "Kasus: Planet baru di luar tata surya",
        "Sebuah eksoplanet berjarak rata-rata 2 SA dari bintang induknya. Periode Bumi adalah 1 tahun pada jarak 1 SA. Gunakan hukum Kepler III (T² sebanding a³).",
        "Periode revolusi eksoplanet itu kira-kira …",
        ["1,4 tahun", "2,8 tahun", "8 tahun", "0,35 tahun"], 1,
        "T = a^(3/2) = 2^(1,5) ≈ 2,83 tahun."
      ),
      pg(
        "bintang", "bintang", "Kasus: Pengamatan langit malam",
        "Dua bintang tampak sama terangnya di langit. Setelah diukur jaraknya, bintang pertama ternyata jauh lebih jauh daripada bintang kedua.",
        "Kesimpulan yang tepat adalah …",
        ["luminositas kedua bintang pasti sama", "bintang yang lebih jauh memiliki luminositas lebih besar", "magnitudo absolut keduanya sama", "yang lebih jauh pasti berwarna merah"], 1,
        "Kecerlangan semu menyamakan terang tampak; bintang jauh yang tetap sama terangnya berarti luminositas (daya pancar) lebih besar."
      ),
      pg(
        "astrofisika", "bintang", "Kasus: Galaksi menjauh",
        "Cahaya galaksi jauh mengalami pergeseran garis spektrum ke panjang gelombang yang lebih panjang (pergeseran merah).",
        "Fenomena itu menunjukkan galaksi tersebut …",
        ["mendekati Bumi dengan cepat", "menjauhi Bumi", "diam terhadap Bumi", "berhenti berotasi"], 1,
        "Efek Doppler: sumber yang menjauhi pengamat menggeser cahaya ke merah — bukti alam semesta mengembang."
      ),
      isian(
        "tata-surya", "orbit", "Kasus: Planet terdekat Matahari",
        "Dalam daftar planet tata surya, satu planet berbatu kecil sangat dekat Matahari dengan suhu siang ekstrem dan tahun yang sangat singkat (88 hari Bumi).",
        "Planet apakah itu?", "Merkurius",
        "Merkurius adalah planet terdekat dari Matahari dengan periode revolusi 88 hari."
      ),
      isian(
        "kosmologi", "bintang", "Kasus: Bukti alam semesta mengembang",
        "Pada 1929 Edwin Hubble menemukan galaksi-galaksi menjauhi Bumi dengan kecepatan sebanding jaraknya.",
        "Hukum yang dinamai darinya adalah hukum …", "Hubble",
        "Hukum Hubble menyatakan kecepatan resesi galaksi sebanding dengan jaraknya."
      ),
      isian(
        "galaksi", "orbit", "Kasus: Galaksi rumah kita",
        "Matahari dan Bumi berada dalam galaksi spiral berpalang besar yang dalam bahasa Indonesia disebut …",
        "Nama galaksi tersebut adalah …", "Bima Sakti",
        "Galaksi rumah tata surya adalah Bima Sakti (Milky Way)."
      ),
      isian(
        "mekanika-langit", "orbit", "Kasus: Satelit televisi",
        "Satelit TV ditempatkan pada orbit geostasioner: selalu berada di atas titik yang sama di Bumi karena periodenya sama dengan rotasi Bumi.",
        "Periode orbit satelit geostasioner adalah …", "24",
        "Satu putaran geostasioner = satu hari sideris, praktis 24 jam.", "jam"
      ),
    ],
    ekonomi: [
      pg(
        "mikroekonomi", "kurvaEkonomi", "Kasus: Harga beras naik",
        "Harga beras naik 10%, dan jumlah beras yang diminta masyarakat turun 20% (faktor lain tetap).",
        "Nilai elastisitas permintaan beras pada kasus itu adalah …",
        ["0,5 (inelastis)", "2 (elastis)", "10 (sangat elastis)", "0,2 (inelastis)"], 1,
        "Elastisitas = %ΔQ/%ΔP = 20%/10% = 2. Karena > 1, permintaan elastis."
      ),
      pg(
        "makroekonomi", "kurvaEkonomi", "Kasus: Ekonomi tahun berjalan",
        "Dalam setahun, PDB nominal suatu negara naik 8% sedangkan tingkat inflasi 5%.",
        "Pertumbuhan ekonomi riil kira-kira …",
        ["13%", "3%", "8%", "−3%"], 1,
        "Pertumbuhan riil ≈ pertumbuhan nominal − inflasi = 8% − 5% = 3%."
      ),
      pg(
        "keuangan", "data", "Kasus: Deposito pelajar",
        "Rani mendepositokan Rp1.000.000 dengan bunga majemuk 10% per tahun selama 2 tahun.",
        "Saldo Rani setelah 2 tahun adalah …",
        ["Rp1.100.000", "Rp1.200.000", "Rp1.210.000", "Rp1.020.000"], 2,
        "Bunga majemuk: 1.000.000 × (1,10)² = Rp1.210.000."
      ),
      pg(
        "studi-kasus", "masyarakat", "Kasus: Subsidi pupuk petani",
        "Pemerintah memberi subsidi pupuk sehingga biaya tanam petani turun dan produksi padi meningkat, pasokan beras bertambah.",
        "Dampak lanjutan yang paling mungkin terjadi adalah …",
        ["harga beras cenderung turun dan kesejahteraan petani membaik",
          "inflasi melonjak karena produksi naik",
          "permintaan pupuk hilang total",
          "impor beras wajib naik"], 0,
        "Rantai dampak: subsidi menurunkan biaya → produksi dan pasokan naik → harga cenderung turun; pendapatan petani dari hasil panen lebih stabil."
      ),
      isian(
        "ekonomi-internasional", "kurvaEkonomi", "Kasus: Impor komponen HP",
        "Sebuah perusahaan mengimpor komponen senilai $500 dari luar negeri. Kurs saat itu Rp16.000 per dolar AS.",
        "Berapa rupiah yang harus dibayar perusahaan itu?", "8000000",
        "500 × 16.000 = Rp8.000.000.", "rupiah"
      ),
      isian(
        "makroekonomi", "data", "Kasus: Data ketenagakerjaan",
        "Angkatan kerja suatu provinsi 80 juta orang, yang menganggur 8 juta orang.",
        "Berapa tingkat pengangguran terbuka provinsi itu?", "10",
        "TPT = 8/80 × 100% = 10%.", "%"
      ),
      isian(
        "keuangan", "data", "Kasus: Pinjaman koperasi",
        "Budi meminjam Rp2.000.000 dari koperasi dengan bunga tunggal 12% per tahun selama 8 bulan.",
        "Berapa rupiah bunga yang harus dibayar Budi?", "160000",
        "Bunga = 2.000.000 × 12% × 8/12 = Rp160.000.", "rupiah"
      ),
      isian(
        "mikroekonomi", "kurvaEkonomi", "Kasus: Titik impas warung",
        "Warung kopi memiliki biaya tetap Rp5.000.000 per bulan. Harga jual per gelas Rp20.000 dan biaya variabel per gelas Rp12.000.",
        "Berapa gelas kopi yang harus terjual agar warung mencapai titik impas (BEP)?", "625",
        "Marjin kontribusi per gelas = 20.000 − 12.000 = 8.000. BEP = 5.000.000/8.000 = 625 gelas.", "gelas"
      ),
    ],
    kebumian: [
      pg(
        "geologi", "bumi", "Kasus: Gempa di selatan Jawa",
        "Gempa berpusat di selatan Jawa akibat subduksi Lempeng Indo-Australia di bawah Lempeng Eurasia yang menghasilkan deretan gunung api aktif.",
        "Jenis batas lempeng yang terjadi adalah …",
        ["divergen", "konvergen (subduksi)", "transform", "bebas gerak"], 1,
        "Tumbukan dua lempeng (konvergen/subduksi) menunjamkan batuan ke mantel, melelehkan sebagian dan membentuk jalur magma/gunung api."
      ),
      pg(
        "meteorologi", "iklim", "Kasus: Hujan deras sore hari",
        "Pada siang yang terik, awan kumulus tumbuh cepat menjadi kumulonimbus dan sore harinya turun hujan lebat disertai petir.",
        "Kondisi atmosfer yang mendukung kejadian itu adalah …",
        ["udara hangat dan lembap naik tak stabil", "udara dingin kering turun terus-menerus", "tekanan sangat tinggi dan stabil", "tidak ada uap air di udara"], 0,
        "Udara lembap hangat naik dengan kuat (labil) membentuk awan Cb yang menghasilkan hujan lebat dan petir."
      ),
      pg(
        "oseanografi", "gelombang", "Kasus: Pasang tertinggi di pesisir",
        "Nelayan melaporkan pasang surut tertinggi (spring tide) terjadi saat bulan baru dan bulan purnama.",
        "Penyebabnya adalah …",
        ["gaya gravitasi Matahari dan Bulan saling menguatkan saat segaris",
          "gelombang angin laut dalam membesar",
          "rotasi Bumi melambat saat bulan baru",
          "tekanan udara pesisir menurun drastis"], 0,
        "Saat Bulan-Matahari-Bumi segaris (bulan baru/purnama), tarikan keduanya searah sehingga pasang menjadi maksimum."
      ),
      pg(
        "geofisika", "bumi", "Kasus: Stasiun seismograf",
        "Stasiun seismograf mencatat gelombang P tiba lebih dulu, disusul gelombang S yang amplitudonya lebih besar, dari satu gempa yang sama.",
        "Ini menunjukkan gelombang P …",
        ["merambat lebih cepat daripada gelombang S", "hanya merambat di permukaan", "tidak terekam seismograf", "selalu lebih besar amplitudonya"], 0,
        "Gelombang P (primer) paling cepat tiba pertama; gelombang S (sekunder) menyusul dengan amplitudo lebih besar dan lebih merusak."
      ),
      isian(
        "paleontologi", "bumi", "Kasus: Fosil di perbukitan kapur",
        "Fosil trilobit — artropoda laut bercangkang yang sangat melimpah pada awal evolusi hewan bertulang belakang — ditemukan melimpah dalam batuan kapur. Trilobit dominan pada periode …",
        "Fosil itu dominan dari periode …", "Kambrium",
        "Trilobit mengalami diversifikasi besar pada periode Kambrium (awal era Paleozoikum)."
      ),
      isian(
        "meteorologi", "iklim", "Kasus: Embun pagi hari",
        "Udara malam mendingin hingga uap air di dalamnya mulai mengembun menjadi titik-titik air di daun.",
        "Pada saat pengembunan itu terjadi, kelembapan relatif udara adalah …", "100",
        "Udara jenuh pada titik embun memiliki kelembapan relatif 100%.", "%"
      ),
      isian(
        "geologi", "bumi", "Kasus: Membandingkan dua gempa",
        "Gempa A bermagnitudo 6 dan gempa B bermagnitudo 5 terjadi di wilayah yang sama.",
        "Amplitudo gelombang gempa A berapa kali gempa B?", "10",
        "Kenaikan 1 satuan magnitudo (Richter) berarti amplitudo seismograf 10 kali lebih besar."
      ),
      isian(
        "oseanografi", "gelombang", "Kasus: Tsunami menyeberangi samudra",
        "Gelombang tsunami merambat pada kecepatan kira-kira 700 km/jam di laut dalam. Pusat gempa berada 700 km dari pantai tujuan.",
        "Berapa jam waktu tempuh tsunami itu ke pantai?", "1",
        "t = s/v = 700/700 = 1 jam.", "jam"
      ),
    ],
    geografi: [
      pg(
        "sig-dan-penginderaan-jauh", "peta", "Kasus: Peta banjir kota",
        "Pemerintah kota menumpangsusunkan peta curah hujan, peta permukiman, dan peta sungai pada sistem informasi geografis untuk menandai permukiman yang paling sering terendam.",
        "Manfaat utama tumpang-susun (overlay) itu adalah …",
        ["mengidentifikasi kawasan rawan banjir secara spasial",
          "menaikkan permukaan air sungai",
          "menggantikan pengukuran curah hujan lapangan",
          "menghapus kebutuhan peta dasar"], 0,
        "Overlay SIG menggabungkan lapisan-lapisan data menjadi satu analisis spasial untuk menilai kerawanan suatu wilayah."
      ),
      pg(
        "geografi-fisik", "peta", "Kasus: Lahan miring untuk permukiman",
        "Sebuah desa berencana membuka permukiman baru di lereng yang cukup curam dekat sungai.",
        "Upaya mitigasi longsor yang paling tepat pada pembangunan itu adalah …",
        ["mendirikan bangunan tanpa memperhatikan lereng", "membuat terasering dan drainase yang baik",
          "menebang semua pohon di lereng", "menimbun sungai agar rata"], 1,
        "Terasering memperlandai lereng dan drainase mencegah akumulasi air — mengurangi risiko longsor."
      ),
      pg(
        "geografi-manusia", "masyarakat", "Kasus: Urbanisasi ke kota besar",
        "Setiap tahun ribuan pendatang pindah ke kota besar mencari pekerjaan, sementara lapangan kerja formal tumbuh lebih lambat.",
        "Dampak sosial yang paling mungkin muncul adalah …",
        ["menurunnya kepadatan permukiman kota",
          "meningkatnya permukiman informal dan persaingan kerja",
          "hilangnya sektor informal seluruhnya",
          "menurunnya kebutuhan layanan publik"], 1,
        "Arus urbanisasi yang melampaui lapangan kerja memicu permukiman informal dan persaingan kerja di sektor informal."
      ),
      pg(
        "lingkungan", "iklim", "Kasus: Hulu sungai gundul",
        "Hutan di hulu sungai ditebangi, dan setiap musim hujan permukiman di hilir dilanda banjir bandang yang membawa lumpur.",
        "Upaya pemulihan daerah aliran sungai yang paling tepat adalah …",
        ["reboisasi hulu dan menjaga tutupan lahan penyangga",
          "memperlebar jembatan antar desa",
          "menambah pompa bensin di hilir",
          "membuang sampah ke sungai agar aliran deras"], 0,
        "Hulu yang gundul kehilangan kemampuan menahan air; reboisasi memulihkan infiltrasi dan mengurangi debit puncak banjir."
      ),
      isian(
        "geografi-regional", "peta", "Kasus: Pulau terbesar Indonesia",
        "Menurut luas wilayah, pulau terbesar di Indonesia terbagi menjadi provinsi Kalimantan Barat, Tengah, Selatan, Timur, dan Utara.",
        "Pulau terbesar Indonesia itu adalah …", "Kalimantan",
        "Pulau Kalimantan (±539 ribu km²) adalah pulau terbesar di Indonesia."
      ),
      isian(
        "geografi-fisik", "peta", "Kasus: Garis khayal ekuator",
        "Garis lintang 0° membagi Bumi menjadi belahan utara dan selatan dan menjadi acuan garis lintang.",
        "Garis lintang 0° itu disebut garis …", "khatulistiwa",
        "Lintang 0° adalah khatulistiwa/ekuator."
      ),
      isian(
        "perencanaan-ruang", "peta", "Kasus: Merencanakan jalan desa",
        "Pada peta perencanaan berskala 1:100.000, jarak rencana jalan antardesa tergambar 5 cm.",
        "Berapa kilometer jarak sebenarnya jalan itu?", "5",
        "5 cm × 100.000 = 500.000 cm = 5 km.", "km"
      ),
      isian(
        "geografi-manusia", "data", "Kasus: Angka kelahiran kasar",
        "Suatu kecamatan mencatat 2.000 kelahiran dalam setahun dari jumlah penduduk 100.000 jiwa.",
        "Angka kelahiran kasar (per 1.000 penduduk) kecamatan itu adalah …", "20",
        "CBR = 2.000/100.000 × 1.000 = 20 per mil.", "per mil"
      ),
    ],
  },
};

export function soalTambahanUntuk(jenjang, bidang, slugModul) {
  const daftar = tryoutTambahan?.[jenjang]?.[bidang] ?? [];
  return daftar.filter((soal) => soal.modul === slugModul);
}

// Cerita pembuka studi kasus untuk soal tryout lama: setiap soal diawali
// cerita terlebih dahulu berdasarkan kasus nyata sesuai bidangnya, baru
// pertanyaan diajukan. {judul} diganti judul bab modul terkait.
const CERITA_PER_BIDANG = {
  matematika: [
    "Sebuah tim proyek sekolah mencatat ukuran rangka segitiga atap aula dan membandingkan beberapa alternatif desain sebelum bahan dipotong. Catatan pengukuran itu menjadi bahan latihan pada bab {judul}.",
    "Panitia seleksi internal OSN menyusun soal latihan dari contoh-contoh nyata di sekitar sekolah, seperti pembagian kelompok peserta, pengukuran taman, dan rekap nilai kelas. Pada bab {judul}, peserta diminta menyelesaikan persoalan berikut secara runtut.",
    "Seorang tutor les mengaitkan materi bab {judul} dengan peristiwa sehari-hari agar siswa melihat guna konsepnya sebelum mengerjakan soal. Ia kemudian memberikan persoalan berikut untuk diselesaikan dengan cermat.",
  ],
  fisika: [
    "Di bengkel sekolah, teknisi memeriksa lift barang, dinamo sepeda, dan rangka jembatan mini untuk memahami cara kerja gaya dan energi dalam keseharian. Temuannya menjadi konteks bab {judul} berikut.",
    "Petugas museum sains mendemonstrasikan alat peraga gerak dan kelistrikan kepada pengunjung, lalu mencatat pertanyaan yang paling sering muncul. Demonstrasi itu berhubungan dengan bab {judul}.",
    "Saat kunjungan ke pembangkit listrik tenaga air, siswa melihat turbin, generator, dan panel kontrol yang bekerja setiap hari. Pengamatan langsung itu menjadi konteks bab {judul} berikut.",
  ],
  kimia: [
    "Di laboratorium sekolah, guru mendemonstrasikan reaksi yang aman dan mencatat perubahan warna serta gas yang terbentuk pada setiap percobaan. Demonstrasi itu berkaitan dengan bab {judul}.",
    "Petugas koperasi sekolah memeriksa label pupuk, sabun, dan bahan pembersih untuk memastikan penggunaannya aman bagi siswa. Pemeriksaan tersebut menjadi konteks bab {judul}.",
    "Sebuah keluarga memasak dengan kompor gas dan mengamati nyala api serta perubahan bahan makanan selama pemanasan. Peristiwa sehari-hari itu berhubungan dengan bab {judul}.",
  ],
  informatika: [
    "Panitia perpustakaan sekolah menerapkan sistem antrean dan katalog digital untuk melayani ratusan peminjam setiap minggu. Pengalaman itu menginspirasi latihan pada bab {judul}.",
    "Sebuah tim kecil mengembangkan aplikasi kasir untuk kantin sekolah agar antrean pembayaran lebih cepat dan tercatat rapi. Pengembangan aplikasi itu menjadi konteks bab {judul}.",
    "Dalam lomba pemrograman tingkat kabupaten, peserta diminta merancang program yang efisien untuk data yang terus bertambah. Tantangan itu berkaitan dengan bab {judul}.",
  ],
  biologi: [
    "Petani di sawah sekitar sekolah mengamati pertumbuhan padi, hama tikus, dan burung pemakan serangga sepanjang musim tanam. Pengamatan lapangan itu menjadi konteks bab {judul}.",
    "Siswa melakukan pengamatan mikroorganisme dan daun di laboratorium sekolah, lalu mencatat struktur yang terlihat di bawah mikroskop. Kegiatan itu berhubungan dengan bab {judul}.",
    "Di kebun sekolah, siswa membandingkan pertumbuhan tanaman dengan perlakuan cahaya dan air yang berbeda selama beberapa minggu. Percobaan sederhana itu menjadi konteks bab {judul}.",
  ],
  astronomi: [
    "Kelompok pencinta langit di sekolah mengadakan pengamatan rutin dengan teleskop amatir dan mencatat posisi planet serta kecerlangan bintang dari malam ke malam. Catatan itu menjadi konteks bab {judul}.",
    "Sebuah satelit cuaca mengorbit Bumi dan mengirimkan citra awan setiap hari untuk prakiraan hujan. Mekanisme pengamatannya berkaitan dengan bab {judul}.",
    "Pada malam pembelajaran astronomi di planetarium, pemandu menjelaskan gerak benda langit dengan simulasi langit malam. Penjelasan itu menjadi konteks bab {judul} berikut.",
  ],
  ekonomi: [
    "Di pasar tradisional, pedagang mengatur harga cabai dan beras mengikuti pasokan dari petani dan daya beli pembeli setiap pagi. Aktivitas itu menjadi konteks bab {judul}.",
    "Pengelola koperasi sekolah mencatat simpanan, pinjaman, dan bunga yang berlaku untuk anggota siswa dan guru. Catatan keuangan itu berhubungan dengan bab {judul}.",
    "Sebuah warung kopi menghitung modal, biaya bahan, dan titik impas penjualan sebelum memutuskan harga menu baru. Perhitungan itu menjadi konteks bab {judul}.",
  ],
  kebumian: [
    "Warga pesisir nelayan di selatan Jawa terbiasa membaca tanda pasang surut dan cuaca sebelum melaut, terutama setelah gempa besar tercatat di lepas pantai. Pengalaman itu menjadi konteks bab {judul}.",
    "Tim pemantau gunung api mencatat kegempaan dan perubahan kawah dari pos pantau setiap hari. Data lapangan itu berkaitan dengan bab {judul}.",
    "Siswa mengamati batuan di sungai dan singkapan tebing untuk membaca sejarah lapisan Bumi di wilayahnya. Pengamatan itu menjadi konteks bab {judul} berikut.",
  ],
  geografi: [
    "Pemerintah daerah memetakan kawasan rawan banjir dengan menumpangsusunkan data sungai, permukiman, dan curah hujan. Upaya itu menjadi konteks bab {judul}.",
    "Warga lereng gunung beradaptasi dengan lahan miring melalui terasering agar tetap aman dari longsor saat musim hujan. Adaptasi itu berkaitan dengan bab {judul}.",
    "Perencana kota menyusun rencana jalan dan permukiman baru berdasarkan peta skala dan data kependudukan. Perencanaan itu menjadi konteks bab {judul}.",
  ],
  ipa: [
    "Di laboratorium IPA sekolah, siswa mengukur volume, massa, dan gerak benda dengan alat ukur sederhana sebelum menarik kesimpulan. Kegiatan praktikum itu menjadi konteks bab {judul}.",
    "Seorang siswa mengamati sepeda yang dikendarainya ke sekolah dan senter yang menyala di malam hari untuk memahami gaya dan listrik. Pengamatan itu berhubungan dengan bab {judul}.",
    "Petani ikan di kolam belakang rumahnya menjaga kebersihan air dan memberi pakan sesuai kebutuhan hewan ternaknya. Perawatan itu menjadi konteks bab {judul} berikut.",
  ],
  ips: [
    "Warga sebuah desa di tepi sungai menata kembali permukiman dan sumber air setelah banjir besar menerjang musim lalu. Pengalaman itu menjadi konteks bab {judul}.",
    "Di pasar desa, harga hasil kebun berubah mengikuti musim panen dan permintaan pembeli dari kota. Perubahan itu berkaitan dengan bab {judul}.",
    "Siswa mengunjungi situs sejarah dan museum daerah untuk membaca bukti-bukti masa lalu yang tersimpan di lingkungan mereka. Kunjungan itu menjadi konteks bab {judul} berikut.",
  ],
};

export function buatCeritaPembuka(bidang, judulModul = "", indeks = 0) {
  const daftar = CERITA_PER_BIDANG[bidang] ?? CERITA_PER_BIDANG.matematika;
  const templat = daftar[Math.abs(indeks) % daftar.length];
  return templat.replaceAll("{judul}", judulModul || "materi ini");
}

// Pencocokan jawaban isian singkat: teks dinormalisasi (huruf kecil, spasi
// dirapikan) dan angka dibandingkan sebagai nilai (toleransi kecil),
// menerima pemisah ribuan titik Indonesia maupun koma desimal.
export function cocokJawaban(jawabanPengguna, soal) {
  const mentah = String(jawabanPengguna ?? "").trim();
  if (!mentah) return false;
  const kunci = String(soal.kunci ?? "").trim();

  const sebagaiAngka = (teks) => {
    let t = teks.toLowerCase().replace(/\s+/g, "");
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) {
      // Format ribuan Indonesia: 66.800 atau 1.234,5
      t = t.replace(/\./g, "");
    }
    t = t.replace(",", ".");
    const angka = Number.parseFloat(t);
    return Number.isFinite(angka) && /^[-+]?[\d.,]+$/.test(t) ? angka : null;
  };

  const a = sebagaiAngka(mentah);
  const b = sebagaiAngka(kunci);
  if (a !== null && b !== null) {
    return Math.abs(a - b) <= Math.max(0.05, Math.abs(b) * 0.01);
  }
  const norm = (teks) => teks.toLowerCase().replace(/\s+/g, " ").replace(/[.!?]$/, "");
  return norm(mentah) === norm(kunci);
}
