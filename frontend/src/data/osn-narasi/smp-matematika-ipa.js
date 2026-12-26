// Naskah cerita video animasi OSN — SMP matematika & IPA.
// Struktur: narasiPart.smp[bidang][slug] = { adegan: [...] }
export const narasiPart = {
  smp: {
    matematika: {
      "teori-bilangan": {
        adegan: [
          {
            teks:
              "Guru matematika melempar soal ke Rani: berapa sisa tujuh pangkat dua ribu dua puluh enam dibagi lima?",
            latar: "sekolah",
            tokoh: ["pakguru", "rani"],
            prop: "🔢",
            aksi: "menunjuk",
          },
          {
            teks: "Bima nyeletuk, soal kayak gitu butuh kalkulator sehari penuh cuma buat menebak.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
          {
            teks: "Rani diam sebentar, lalu bilang empat. Seisi kelas langsung hening.",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "mikir",
          },
          {
            teks: "Tunggu, kok bisa jawab secepat itu tanpa hitungan?",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Ternyata Rani cuma mencari pola sisa, bukan menghitung pangkat raksasa.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🔁",
            aksi: "menunjuk",
          },
          {
            teks: "Sisa dua dipangkatkan berulang berputar: dua, empat, tiga, satu, lalu mulai lagi.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🔄",
          },
          {
            teks:
              "Karena periodenya empat, dua ribu dua puluh enam dibagi empat sisanya dua, jadi jawabannya empat.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "➗",
          },
          {
            teks:
              "Rani juga hafal trik: angka habis dibagi tiga kalau jumlah digitnya juga habis dibagi tiga.",
            latar: "sekolah",
            tokoh: ["rani", "bima"],
            prop: "🔢",
          },
          {
            teks:
              "Bima pun takjub, tiga ratus enam puluh tinggal dipecah jadi dua pangkat tiga, tiga pangkat tiga, dan lima.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Tambah satu tiap pangkat, hasilnya dua puluh empat. Bima akhirnya paham!",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      aljabar: {
        adegan: [
          {
            teks:
              "Di koperasi sekolah, tiga buku dan dua pena diharga tiga puluh empat ribu rupiah.",
            latar: "sekolah",
            tokoh: ["rani", "bima"],
            prop: "📚",
          },
          {
            teks:
              "Dua buku dan tiga pena harganya tiga puluh satu ribu. Semua anak menghitung pelan-pelan.",
            latar: "sekolah",
            tokoh: ["rani"],
          },
          {
            teks: "Bima malah menyahut, empat buku dan empat pena harganya lima puluh dua ribu.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
          {
            teks: "Tunggu, kok bisa tanpa menghitung satu per satu?",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "kaget",
          },
          {
            teks:
              "Rani tersenyum, tinggal jumlahkan kedua belanja itu jadi lima buku dan lima pena.",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "menunjuk",
          },
          {
            teks: "Harganya enam puluh lima ribu, jadi satu pasang cukup tiga belas ribu.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🧾",
          },
          {
            teks: "Empat pasang tinggal empat kali tiga belas, yaitu lima puluh dua ribu.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🧮",
          },
          {
            teks:
              "Persamaan kuadrat pun sama: cukup cari jumlah dan hasil kali akarnya, nggak perlu akarnya.",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "mikir",
          },
          {
            teks:
              "Begitu juga x tambah satu bagi x sama tiga, pangkat tiganya tinggal delapan belas.",
            latar: "sekolah",
            tokoh: ["rani", "bima"],
            prop: "➕",
          },
          {
            teks:
              "Aljabar cuma soal melihat pola, bukan menghitung angka berjam-jam. Bima akhirnya ngerti.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      geometri: {
        adegan: [
          {
            teks:
              "Atap warung Nenek bocor, Bima langsung bilang jaraknya lima meter tanpa ngukur apa pun.",
            latar: "rumah",
            tokoh: ["nenek", "bima"],
            prop: "🏠",
            aksi: "menunjuk",
          },
          {
            teks: "Semua orang menatapnya heran. Kok bisa tahu persis tanpa penggaris?",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Ternyata Bima cuma mengukur dua sisi tegak lurus: tiga meter dan empat meter.",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "menunjuk",
          },
          {
            teks: "Tiga pangkat dua ditambah empat pangkat dua dua puluh lima, akarnya lima.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "📐",
          },
          {
            teks: "Itulah Teorema Pythagoras, andalan hampir semua soal geometri OSN, hafal tripel tiga empat lima.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "📐",
          },
          {
            teks: "Nenek lalu menunjuk jendela bundar berjari-jari sepuluh senti di dinding dapurnya.",
            latar: "dapur",
            tokoh: ["nenek"],
            prop: "🪟",
            aksi: "menunjuk",
          },
          {
            teks: "Sebuah talinya berjarak enam senti dari pusat lingkaran itu. Berapa panjang talinya?",
            latar: "dapur",
            tokoh: ["nenek", "bima"],
            aksi: "mikir",
          },
          {
            teks: "Sekali pakai Pythagoras, setengahnya delapan senti, jadi total talinya enam belas.",
            latar: "dapur",
            tokoh: ["bima"],
            prop: "📐",
          },
          {
            teks: "Nenek tersenyum, yang penting bisa ngukur tanpa alat asal paham bentuknya.",
            latar: "rumah",
            tokoh: ["nenek"],
            aksi: "tertawa",
          },
          {
            teks:
              "Besok Bima pakai trik itu buat ngukur tali layangannya sendiri, nggak perlu beli mistar.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "🪁",
            aksi: "berjalan",
          },
        ],
      },
      kombinatorika: {
        adegan: [
          {
            teks: "Di kelas, Pak Guru bertanya: berapa susunan huruf dari kata MATEMATIKA?",
            latar: "sekolah",
            tokoh: ["pakguru"],
            prop: "🔤",
            aksi: "menunjuk",
          },
          {
            teks:
              "Bima langsung menjawab seratus lima puluh satu ribu dua ratus, tanpa menulis satu susunan pun.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
          {
            teks: "Seisi kelas kaget, kok bisa sebanyak itu dihitung secepat kilat?",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "kaget",
          },
          {
            teks: "Ternyata cuma ada sepuluh huruf, tapi huruf A, M, dan T berulang.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🔤",
          },
          {
            teks:
              "Susun semuanya ada sepuluh faktorial, lalu bagikan yang kembar supaya nggak dihitung ganda.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🧮",
          },
          {
            teks:
              "Beda lagi kalau empat puluh siswa ditanya berapa yang pasti lahir di bulan sama.",
            latar: "sekolah",
            tokoh: ["pakguru"],
            aksi: "menunjuk",
          },
          {
            teks: "Jawabannya empat: dua belas bulan maksimal tiga orang, sisanya pasti menumpuk.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "📅",
          },
          {
            teks:
              "Memilih tim tanpa urutan ada lima puluh enam cara, lalu pilih ketua tiga cara.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "mikir",
          },
          {
            teks: "Perkalian bertahap: lima puluh enam kali tiga, yaitu seratus enam puluh delapan.",
            latar: "sekolah",
            tokoh: ["bima"],
            prop: "➕",
          },
          {
            teks: "Kombinatorika cuma bikin hitungan besar jadi kecil. Bima akhirnya jadi andalan kelas.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      statistika: {
        adegan: [
          {
            teks:
              "Rani kaget, rata-rata nilai kelas melonjak jadi sembilan setelah seorang siswa baru pindah.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "📊",
            aksi: "kaget",
          },
          {
            teks: "Anak itu dapat seratus, sementara teman-temannya rata-rata delapan. Rata-rata kelas ikut terangkat.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "📈",
          },
          {
            teks: "Tunggu, kok cuma satu anak bisa menarik rata-rata kelas sejauh itu?",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Rani lalu mengurutkan nilai dan mengambil nilai tengah: angkanya tetap delapan.",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "mikir",
          },
          {
            teks: "Median memang cuek dengan nilai ekstrem, dia cuma ambil posisi di tengah.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🎯",
          },
          {
            teks:
              "Jadi median delapan lebih jujur mewakili kelas; jangkauannya juga cuma dari delapan ke seratus.",
            latar: "sekolah",
            tokoh: ["rani", "pakguru"],
            aksi: "menunjuk",
          },
          {
            teks: "Pak Guru lalu menunjuk grafik nilai harian yang sumbunya mulai dari delapan.",
            latar: "sekolah",
            tokoh: ["pakguru"],
            prop: "📉",
            aksi: "menunjuk",
          },
          {
            teks: "Dari jauh kelihatan semua nilai hampir sama, padahal baru mulai dari delapan.",
            latar: "sekolah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Grafik yang nggak mulai dari nol bisa bikin kelihatan menipu.",
            latar: "sekolah",
            tokoh: ["rani"],
            aksi: "mikir",
          },
          {
            teks:
              "Sekarang Rani nggak gampang ketipu lagi, tiap lihat data dia cek median dan jangkauannya.",
            latar: "sekolah",
            tokoh: ["rani"],
            prop: "🔍",
          },
        ],
      },
    },
    ipa: {
      pengukuran: {
        adegan: [
          {
            teks:
              "Di laboratorium sekolah, Bima menulis hasil ukur: nol koma nol empat lima enam meter.",
            latar: "laboratorium",
            tokoh: ["bima"],
            prop: "📏",
          },
          {
            teks: "Pak Guru menggeleng, hasil ukur itu cuma punya empat angka penting, bukan tujuh.",
            latar: "laboratorium",
            tokoh: ["pakguru", "bima"],
            aksi: "menunjuk",
          },
          {
            teks: "Bima protes, kok nol di depan angka bukan nol malah nggak dihitung sama sekali?",
            latar: "laboratorium",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Nol di depan angka bukan nol cuma penanda koma, bukan hasil ukuranmu.",
            latar: "laboratorium",
            tokoh: ["pakguru"],
            aksi: "menunjuk",
          },
          {
            teks: "Tapi nol di belakang angka bukan nol, setelah koma, tetap ikut dihitung.",
            latar: "laboratorium",
            tokoh: ["pakguru"],
            prop: "🔢",
          },
          {
            teks: "Jadi hasilmu punya empat angka penting: empat, lima, enam, dan nol.",
            latar: "laboratorium",
            tokoh: ["bima"],
            aksi: "mikir",
          },
          {
            teks: "Besok Bima pakai jangka sorong yang keteliannya cuma nol koma satu mili.",
            latar: "laboratorium",
            tokoh: ["bima"],
            prop: "🔧",
          },
          {
            teks: "Benda setebal kertas pun bisa ketahuan bedanya, itu gunanya bagian nonius.",
            latar: "laboratorium",
            tokoh: ["bima"],
            prop: "📄",
          },
          {
            teks: "Hasilnya selalu ditulis sampai angka terakhir, biar jelas seberapa teliti kita.",
            latar: "laboratorium",
            tokoh: ["pakguru"],
            aksi: "menunjuk",
          },
          {
            teks: "Ngukur itu soal kejujuran angka, bukan sekadar angka yang banyak.",
            latar: "laboratorium",
            tokoh: ["bima"],
            aksi: "mikir",
          },
        ],
      },
      "gerak-dan-gaya": {
        adegan: [
          {
            teks:
              "Keranjang belanja di pasar terus melaju setelah Bima melepas tangannya, padahal nggak ada yang mendorong.",
            latar: "pasar",
            tokoh: ["bima"],
            prop: "🛒",
            aksi: "kaget",
          },
          {
            teks: "Semua pembeli di pasar kaget, kok bisa jalan sendiri tanpa didorong siapa-siapa?",
            latar: "pasar",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Ternyata benda mempertahankan geraknya, dan gesekanlah yang memperlambat keranjang itu sampai berhenti.",
            latar: "pasar",
            tokoh: ["bima"],
            aksi: "mikir",
          },
          {
            teks: "Kalau lapangannya licin, keranjang bisa makin jauh meluncur karena gesekannya kecil.",
            latar: "pasar",
            tokoh: ["bima"],
          },
          {
            teks: "Tunggu, kalau gaya bikin gerak, kenapa keranjangnya malah bisa berhenti sendiri?",
            latar: "pasar",
            tokoh: ["rani"],
            aksi: "kaget",
          },
          {
            teks: "Gaya gesek memang melawan arah gerak, jadi pelan-pelan menghapus kecepatan keranjang itu.",
            latar: "pasar",
            tokoh: ["bima"],
            aksi: "menunjuk",
          },
          {
            teks: "Bima lalu mendorong keranjang belanja yang lebih berat, hasilnya jelas lebih lambat.",
            latar: "pasar",
            tokoh: ["bima"],
            aksi: "berjalan",
          },
          {
            teks: "Besar percepatan sama dengan gaya dibagi massa, itu Hukum Newton kedua.",
            latar: "pasar",
            tokoh: ["bima"],
            prop: "🪨",
          },
          {
            teks: "Makin berat suatu benda, makin besar gaya yang dibutuhkan buat mempercepatnya.",
            latar: "pasar",
            tokoh: ["rani", "bima"],
            aksi: "mikir",
          },
          {
            teks: "Jadi besok, kalau dorong troli belanja, pilih yang paling ringan biar nggak pegel.",
            latar: "pasar",
            tokoh: ["bima"],
            prop: "🛒",
            aksi: "tertawa",
          },
        ],
      },
      "zat-dan-perubahannya": {
        adegan: [
          {
            teks: "Es balok di gelas Nenek mencair seluruhnya, tapi airnya nggak bertambah sama sekali.",
            latar: "dapur",
            tokoh: ["nenek", "bima"],
            prop: "🧊",
          },
          {
            teks: "Bima kaget, ke mana perginya sebagian besar es itu, padahal nggak ada yang meminum atau memindahkannya?",
            latar: "dapur",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Tunggu, kok bisa mencair sampai habis tapi volumenya malah berkurang?",
            latar: "dapur",
            tokoh: ["bima"],
            aksi: "mikir",
          },
          {
            teks: "Ternyata es dan air itu zat yang sama, cuma wujudnya yang berbeda saja.",
            latar: "dapur",
            tokoh: ["nenek"],
            aksi: "menunjuk",
          },
          {
            teks: "Partikelnya tidak hilang sama sekali, cuma jaraknya yang melebar saat suhunya naik.",
            latar: "dapur",
            tokoh: ["nenek"],
            prop: "💧",
          },
          {
            teks: "Jadi ini perubahan fisika, bukan kimia, karena nggak ada zat baru yang terbentuk.",
            latar: "dapur",
            tokoh: ["nenek", "bima"],
            aksi: "mikir",
          },
          {
            teks: "Besoknya Nenek menapis sayur sup, ampasnya tertinggal di saringan, itu namanya filtrasi.",
            latar: "dapur",
            tokoh: ["nenek"],
            prop: "🍲",
          },
          {
            teks: "Kalau gula dicampur pasir, tinggal larutkan dulu lalu saring, bedanya langsung ketahuan.",
            latar: "dapur",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
          {
            teks: "Air dan alkohol dipisah pakai distilasi karena titik didihnya beda.",
            latar: "dapur",
            tokoh: ["bima"],
            prop: "🧪",
          },
          {
            teks: "Bima akhirnya paham, yang berubah cuma wujud, bukan jenis zatnya.",
            latar: "dapur",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      "makhluk-hidup": {
        adegan: [
          {
            teks: "Kucing Nenek makan, bergerak, dan tidur. Bima bilang semua itu cuma ulah sel-sel kecil.",
            latar: "rumah",
            tokoh: ["nenek", "bima"],
            prop: "🐱",
          },
          {
            teks: "Nenek tertawa keras, sel kecil mana bisa makan dan lari sendirian?",
            latar: "rumah",
            tokoh: ["nenek"],
            aksi: "tertawa",
          },
          {
            teks: "Tunggu, kok bisa satu kucing terbentuk dari jutaan makhluk kecil?",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Tiap sel punya nukleus sebagai pusat perintah dan mitokondria sebagai pembangkit energi.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "🔬",
          },
          {
            teks: "Ribosomnya menyusun protein, kloroplas di daun menangkap cahaya buat bikin makanan.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "🌿",
          },
          {
            teks: "Sel sejenis berkumpul jadi jaringan, jaringan jadi organ, organ jadi sistem.",
            latar: "rumah",
            tokoh: ["nenek"],
            aksi: "menunjuk",
          },
          {
            teks: "Ototnya jaringan, jantungnya organ, dan seluruhnya bekerja bareng bikin kucing bisa lari.",
            latar: "rumah",
            tokoh: ["nenek", "bima"],
          },
          {
            teks: "Dia tumbuh dan bernapas, itu dua ciri makhluk hidup yang nggak dimiliki meja.",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "mikir",
          },
          {
            teks: "Nenek lalu bilang, nama ilmiah kucing itu Felis catus, dan selalu ditulis miring.",
            latar: "rumah",
            tokoh: ["nenek"],
            prop: "📝",
          },
          {
            teks: "Bima akhirnya ngerti: kucingnya bukan satu makhluk, tapi kota sel yang rapi banget.",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      ekosistem: {
        adegan: [
          {
            teks: "Di sawah Nenek, ada ular, tikus, padi, dan elang yang nggak pernah bicara.",
            latar: "sawah",
            tokoh: ["nenek", "bima"],
            prop: "🌾",
          },
          {
            teks: "Bima bingung, mereka kok bisa menjaga keseimbangan tanpa pernah sepakat atau bicara?",
            latar: "sawah",
            tokoh: ["bima"],
            aksi: "mikir",
          },
          {
            teks: "Tunggu, siapa yang mengatur semua keseimbangan di sawah ini?",
            latar: "sawah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Ternyata nggak ada yang mengatur, semuanya cuma saling makan dan dimakan.",
            latar: "sawah",
            tokoh: ["nenek"],
            aksi: "menunjuk",
          },
          {
            teks: "Padi jadi produsen, tikus konsumen pertama, ular konsumen kedua, elang di puncak.",
            latar: "sawah",
            tokoh: ["nenek", "bima"],
            prop: "🐍",
          },
          {
            teks: "Energi dari padi cuma sekitar sepuluh persen pindah ke tikus, sisanya jadi panas.",
            latar: "sawah",
            tokoh: ["bima"],
            prop: "⚡",
          },
          {
            teks: "Makanya elang cuma butuh sedikit, karena energinya menyusut di tiap anak tangga.",
            latar: "sawah",
            tokoh: ["bima"],
            prop: "🦅",
          },
          {
            teks: "Kalau ular diburu, tikus bebas, padi habis, dan elang ikut kelaparan.",
            latar: "sawah",
            tokoh: ["nenek"],
            aksi: "kaget",
          },
          {
            teks: "Satu rantai putus, seluruh jaring makanan ikut goyang. Nenek paham itu sejak lama.",
            latar: "sawah",
            tokoh: ["nenek", "bima"],
          },
          {
            teks: "Jadi kalau kamu lihat semut di kebun, ingat baik-baik, mereka bagian dari tim besar.",
            latar: "sawah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      "listrik-dan-magnet": {
        adegan: [
          {
            teks: "Lampu kamar Bima mati satu per satu padahal saklarnya semua menyala.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "💡",
            aksi: "kaget",
          },
          {
            teks: "Ayahnya bilang, satu bohlam seratus watt nyala lima jam tiap hari, tagihannya meroket.",
            latar: "rumah",
            tokoh: ["bima"],
          },
          {
            teks: "Tunggu, kok bisa cuma lampu kecil bikin tagihan besar?",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Hukum Ohm bilang tegangan sama dengan arus kali hambatan, dan dayanya V kali I.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "🔌",
            aksi: "mikir",
          },
          {
            teks: "Daya seratus watt dikali lima jam, lalu dikali tiga puluh hari: lima belas kilowatt-jam.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "🧮",
          },
          {
            teks: "Kalau tarifnya seribu lima ratus per kilowatt-jam, biayanya dua puluh dua ribu lima ratus.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "💰",
          },
          {
            teks: "Di rumah, lampu-lampu dipasang paralel supaya tegangannya sama dan bisa mati sendiri.",
            latar: "rumah",
            tokoh: ["rani"],
            aksi: "menunjuk",
          },
          {
            teks: "Bima lalu menempelkan paku ke kumparan kabel, paku itu jadi magnet.",
            latar: "rumah",
            tokoh: ["bima"],
            prop: "🧲",
          },
          {
            teks: "Arus listrik yang mengalir ternyata membangkitkan medan magnet di sekitarnya.",
            latar: "rumah",
            tokoh: ["bima"],
          },
          {
            teks: "Jadi matikan lampu yang nggak kepakai, tagihannya turun dan magnetnya tetap seru.",
            latar: "rumah",
            tokoh: ["bima"],
            aksi: "tertawa",
          },
        ],
      },
      "sistem-organ-manusia": {
        adegan: [
          {
            teks: "Bima berlari ke klinik, dan jantungnya berdetak seratus kali tiap menit tanpa dia minta.",
            latar: "klinik",
            tokoh: ["bima"],
            prop: "🫀",
            aksi: "berjalan",
          },
          {
            teks: "Dokter tersenyum, jantungmu memang kerja terus bahkan waktu kamu nggak sadar.",
            latar: "klinik",
            tokoh: ["dokter", "bima"],
            aksi: "menunjuk",
          },
          {
            teks: "Tunggu, siapa yang menyuruh jantungmu berdetak terus bahkan waktu kamu tidur?",
            latar: "klinik",
            tokoh: ["bima"],
            aksi: "kaget",
          },
          {
            teks: "Darah dari paru-paru masuk serambi kiri, lalu dipompa bilik kiri ke seluruh tubuh.",
            latar: "klinik",
            tokoh: ["dokter"],
            prop: "🫀",
          },
          {
            teks: "Oksigennya diserahkan di kapiler, karbon dioksida dibawa kembali lewat vena balik menuju jantung.",
            latar: "klinik",
            tokoh: ["dokter", "bima"],
          },
          {
            teks: "Di alveolus paru-paru, oksigen dan karbon dioksida berpindah sendiri lewat difusi.",
            latar: "klinik",
            tokoh: ["dokter"],
            prop: "🫁",
          },
          {
            teks: "Bima lalu mengunyah nasi, amilase di mulut mengubah amilum jadi gula.",
            latar: "klinik",
            tokoh: ["bima"],
            prop: "🍚",
          },
          {
            teks: "Di lambung, pepsin memecah protein; semua enzim kerja di suhu tubuh yang pas.",
            latar: "klinik",
            tokoh: ["dokter"],
            aksi: "menunjuk",
          },
          {
            teks: "Ginjal menyaring darah di glomerulus, zat berguna dipakai lagi, sisanya jadi urine.",
            latar: "klinik",
            tokoh: ["dokter", "bima"],
            prop: "🫘",
          },
          {
            teks: "Semua sistem bekerja sama menjaga tubuhmu tetap stabil, dan itu namanya homeostasis.",
            latar: "klinik",
            tokoh: ["dokter"],
            aksi: "tertawa",
          },
        ],
      },
    },
  },
};
