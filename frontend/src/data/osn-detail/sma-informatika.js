// Penjelasan konsep dan contoh soal untuk setiap poin silabus OSN SMA Informatika.
export const detailSmaInformatika = {
  "dasar-pemrograman": {
    "Tipe data dan operator": {
      detail:
        "Setiap nilai dalam program memiliki tipe data yang menentukan rentang nilai, operasi yang sah, dan cara penyimpanan di memori. Bilangan bulat (int), bilangan pecahan (float/double), karakter (char), boolean, dan string berperilaku berbeda; misalnya pembagian dua bilangan bulat membuang bagian pecahan ke arah nol, sedangkan modulus memberi sisa pembagian. Ekspresi campuran dapat dikonversi secara implisit ke tipe yang lebih luas, sehingga urutan evaluasi dan tipe operand harus diperhatikan.\n\nPada soal OSN, telusuri tipe setiap subekspresi sebelum menghitung nilainya dan waspadai jebakan seperti pembagian bulat yang terjadi sebelum konversi ke double, overflow pada tipe terbatas, prioritas operator, serta tanda sisa untuk bilangan negatif yang bergantung bahasa (C/Java memotong ke nol, Python memakai lantai). Operator relasional, logika, dan bitwise juga sering diuji lewat soal trace kode.",
      contohSoal: {
        soal:
          "Perhatikan potongan kode berikut dengan a dan b bertipe int: int a = 7, b = 2; int c = a / b; int d = a % b; double e = a / b; int f = c * b + d; Nilai c, d, e, dan f berturut-turut adalah ...",
        jawaban: "c = 3, d = 1, e = 3.0, f = 7",
        pembahasan:
          "Pembagian dua bilangan bulat membuang bagian pecahan sehingga c = 7 / 2 = 3 dan sisanya d = 7 − 3 × 2 = 1. Karena a dan b bertipe int, a / b dihitung sebagai pembagian bulat lebih dahulu sebelum hasilnya dikonversi ke double, jadi e = 3.0 bukan 3.5. Nilai f = 3 × 2 + 1 = 7, konsisten dengan identitas a = c × b + d. Jebakan umum adalah mengira e bernilai 3.5 karena variabel tujuan bertipe double.",
      },
    },
    "Kontrol alur": {
      detail:
        "Kontrol alur menentukan urutan eksekusi pernyataan melalui percabangan (if, else-if, else, switch) dan perulangan (for, while, do-while). Percabangan memilih blok berdasarkan nilai kondisi boolean dan hanya jalur pertama yang terpenuhi yang dijalankan pada rangkaian if-else. Perulangan for memeriksa kondisi sebelum setiap iterasi, while memeriksa kondisi di awal, sedangkan do-while menjalankan blok minimal satu kali. Pernyataan break menghentikan perulangan terdekat, sedangkan continue melompat ke iterasi berikutnya.\n\nKesalahan umum adalah off-by-one pada batas perulangan, lupa memperbarui variabel sehingga terjadi infinite loop, dan salah memahami cakupan break pada perulangan bersarang. Strategi ampuh untuk soal OSN adalah membuat tabel trace berisi nilai setiap variabel di awal dan akhir iterasi, lalu memeriksa kondisi penghentian secara eksplisit.",
      contohSoal: {
        soal:
          "Berapa nilai akhir s dari potongan kode berikut? int s = 0; for (int i = 1; i <= 10; i++) { if (i % 3 == 0) continue; if (i == 8) break; s += i; }",
        jawaban: "19",
        pembahasan:
          "Perulangan menjumlahkan i = 1, 2, 4, 5, dan 7, sedangkan nilai i yang habis dibagi 3 dilewati oleh continue. Saat i = 8, pernyataan break menghentikan seluruh perulangan sebelum s += i dijalankan, sehingga i = 8, 9, dan 10 tidak ikut dijumlahkan. Totalnya 1 + 2 + 4 + 5 + 7 = 19. Jebakan umum adalah tetap menambahkan 8 karena break dianggap hanya melewati satu iterasi seperti perilaku continue.",
      },
    },
    "Fungsi dan prosedur": {
      detail:
        "Fungsi adalah subprogram yang menerima parameter, menjalankan kode, lalu mengembalikan sebuah nilai melalui return, sedangkan prosedur menekankan efek samping seperti mengubah variabel global atau mencetak keluaran. Parameter dapat diteruskan berdasarkan nilai (pass-by-value) sehingga perubahan di dalam fungsi tidak memengaruhi variabel pemanggil, atau berdasarkan referensi (pass-by-reference) bila alamat memori diteruskan. Variabel lokal hanya hidup di dalam blok fungsi, variabel global dapat diakses dari banyak tempat, dan shadowing terjadi bila nama lokal menutupi nama global.\n\nPada soal OSN, fokus pada cakupan variabel, nilai yang dikembalikan, dan urutan pemanggilan. Kesalahan umum adalah mengira parameter pass-by-value mengubah argumen pemanggil, lupa bahwa return langsung menghentikan fungsi, atau mencampur variabel global dan lokal dengan nama sama. Telusuri fungsi dari dalam ke luar dan tuliskan nilai return untuk setiap pemanggilan.",
      contohSoal: {
        soal:
          "Perhatikan program berikut. int g = 3; int f(int x) { int g = x * 2; return g + 1; } Berapa nilai dari f(4) + g?",
        jawaban: "12",
        pembahasan:
          "Di dalam f, variabel lokal g menutupi (shadowing) variabel global g, sehingga g = 4 × 2 = 8 dan fungsi mengembalikan 8 + 1 = 9. Variabel global g di luar fungsi tetap bernilai 3 karena g lokal dan parameter x hanya berlaku di dalam fungsi. Jadi f(4) + g = 9 + 3 = 12. Jebakan umum adalah mengira perubahan g di dalam fungsi memengaruhi g global atau mengira parameter x mengubah argumen pemanggil.",
      },
    },
    Rekursi: {
      detail:
        "Rekursi adalah teknik ketika fungsi memanggil dirinya sendiri dengan persoalan yang lebih kecil. Setiap fungsi rekursif wajib memiliki kasus basis (base case) yang berhenti tanpa memanggil dirinya lagi, serta langkah rekursif yang selalu mendekati kasus basis. Pemanggilan rekursif disimpan di call stack; setiap pemanggilan menunggu hasil pemanggilan berikutnya sebelum menggabungkan jawaban, sehingga kedalaman rekursi dibatasi memori stack.\n\nKompleksitas rekursi dapat sangat bervariasi: rekursi linear seperti faktorial berjalan O(n), rekursi bercabang tanpa memoization seperti Fibonacci naif berjalan O(2^n), dan versi dengan memoization turun menjadi O(n). Kesalahan umum adalah tidak adanya kasus basis, kasus basis kurang lengkap, atau lupa bahwa nilai yang sama dihitung berulang kali. Untuk soal trace, gambar pohon pemanggilan dan hitung nilai dari daun menuju akar.",
      contohSoal: {
        soal:
          "Fungsi f didefinisikan f(n) = n untuk n ≤ 2, dan f(n) = f(n − 1) + f(n − 2) untuk n > 2. Jika dipanggil f(5), berapa nilai yang dikembalikan dan berapa total pemanggilan fungsi termasuk panggilan awal?",
        jawaban: "Nilai 8 dengan total 9 pemanggilan fungsi",
        pembahasan:
          "Nilai dihitung sebagai f(3) = 2 + 1 = 3, f(4) = 3 + 2 = 5, dan f(5) = 5 + 3 = 8. Total pemanggilan memenuhi C(1) = C(2) = 1, C(3) = 1 + C(2) + C(1) = 3, C(4) = 1 + C(3) + C(2) = 5, dan C(5) = 1 + C(4) + C(3) = 9. Perhatikan bahwa submasalah seperti f(3) dihitung berulang kali, yang menjelaskan mengapa rekursi naif Fibonacci berkompleksitas O(2^n). Jebakan umum adalah melupakan panggilan awal saat menghitung total pemanggilan.",
      },
    },
    "Array dan string": {
      detail:
        "Array adalah kumpulan elemen bertipe sama yang disimpan berurutan dan diakses melalui indeks, umumnya dimulai dari 0 hingga n − 1. String adalah rangkaian karakter yang pada banyak bahasa diperlakukan sebagai array karakter atau objek tak berubah (immutable). Akses elemen array O(1), pencarian pada array tak terurut O(n), dan menelusuri seluruh elemen memerlukan O(n). Pada string, operasi seperti penggabungan atau pemotongan dapat menyalin karakter sehingga biayanya perlu diperhitungkan.\n\nKesalahan umum pada soal OSN adalah mengakses indeks di luar batas (a[n] atau a[-1] di bahasa yang tidak mendukung), salah menghitung panjang sebagai indeks terakhir, serta mengira string dapat diubah langsung di tempat. Biasakan menggambar array beserta indeksnya, tentukan rentang loop secara eksplisit, dan perhatikan nilai awal serta langkah indeks pada offset gasal-genap.",
      contohSoal: {
        soal:
          "Diberikan array a = {4, 1, 7, 2, 9}. Berapa nilai x setelah potongan kode berikut? int x = 0; for (int i = 0; i < 5; i += 2) x += a[i];",
        jawaban: "20",
        pembahasan:
          "Indeks yang dikunjungi adalah 0, 2, dan 4 karena i bertambah 2 dan syarat i < 5, sehingga nilai yang dijumlahkan adalah a[0] = 4, a[2] = 7, dan a[4] = 9. Jumlahnya 4 + 7 + 9 = 20. Jebakan umum adalah mengira loop berjalan sampai i = 5 sehingga mengakses a[5] yang berada di luar batas array (out of bounds), atau salah mengira indeks dimulai dari 1.",
      },
    },
  },

  algoritma: {
    Pengurutan: {
      detail:
        "Pengurutan (sorting) menyusun elemen agar terurut menurut kunci tertentu. Bubble sort, insertion sort, dan selection sort sederhana dengan kompleksitas O(n²); insertion sort cepat pada data yang hampir terurut, sedangkan selection sort selalu melakukan O(n²) perbandingan dengan sedikit pertukaran. Merge sort memakai bagi-dan-taklukkan dengan kompleksitas O(n log n) di semua kasus dan stabil, tetapi memerlukan O(n) memori tambahan. Quick sort rata-rata O(n log n) dan in-place, namun memburuk menjadi O(n²) jika pivot selalu tidak seimbang, misalnya memilih elemen pertama pada data yang sudah terurut.\n\nHeap sort memberikan O(n log n) tanpa memori tambahan tetapi tidak stabil. Pada soal OSN, ketahui sifat stabilitas, jumlah perbandingan atau pertukaran, kasus terbaik/terburuk, dan mampukah menelusuri satu pass algoritma. Kesalahan umum adalah mengira quick sort selalu O(n log n) atau merge sort berjalan in-place.",
      contohSoal: {
        soal:
          "Array [5, 2, 4, 1, 3] diurutkan naik dengan insertion sort. Berapa total pergeseran (shift) elemen yang terjadi ketika menyisipkan setiap elemen ke bagian kiri yang sudah terurut?",
        jawaban: "7 pergeseran",
        pembahasan:
          "Insertion sort menyisipkan elemen berikutnya dengan menggeser elemen lebih besar satu posisi ke kanan: menyisipkan 2 menggeser 5 (1 kali), menyisipkan 4 menggeser 5 (1 kali), menyisipkan 1 menggeser 5, 4, dan 2 (3 kali), serta menyisipkan 3 menggeser 5 dan 4 (2 kali). Totalnya 1 + 1 + 3 + 2 = 7 pergeseran. Pada data terurut terbalik insertion sort melakukan pergeseran maksimum sekitar n(n − 1)/2 = O(n²). Jebakan umum adalah mengira data yang hampir terurut tetap mahal; justru di situlah insertion sort sangat efisien.",
      },
    },
    "Pencarian biner": {
      detail:
        "Pencarian biner (binary search) menentukan posisi suatu nilai pada array terurut dengan membandingkan nilai target terhadap elemen tengah, lalu membuang separuh ruang pencarian yang tidak mungkin memuat target. Dengan indeks low dan high, langkah mid = low + (high − low) / 2 menghindari overflow, lalu low dinaikkan atau high diturunkan bergantung hasil perbandingan. Setiap langkah memperkecil ukuran menjadi sekitar setengah, sehingga waktu O(log n), lebih baik daripada pencarian linear O(n).\n\nSyarat mutlaknya data harus terurut; pada data tak terurut pencarian biner memberi jawaban salah. Kesalahan umum adalah salah menetapkan batas while (low <= high atau low < high), lupa memperbarui low/high sehingga infinite loop, serta ambigu pada duplikat (lower_bound versus upper_bound). Pada soal OSN, hitung jumlah perbandingan dengan mencatat rentang indeks setiap iterasi.",
      contohSoal: {
        soal:
          "Pada array terurut [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], berapa banyak perbandingan yang dilakukan binary search untuk menemukan 23? Gunakan indeks mulai 0 dan mid = ⌊(low + high) / 2⌋.",
        jawaban: "3 perbandingan",
        pembahasan:
          "Mula-mula low = 0 dan high = 9, sehingga mid = 4 dengan nilai 16 < 23; ruang kiri dibuang dan low menjadi 5. Berikutnya mid = ⌊(5 + 9) / 2⌋ = 7 dengan nilai 56 > 23, sehingga high menjadi 6. Terakhir mid = ⌊(5 + 6) / 2⌋ = 5 dengan nilai 23, target ditemukan setelah 3 perbandingan. Jebakan umum adalah menghitung jumlah iterasi dengan rumus log₂ n secara mentah atau salah menghitung mid ketika rentang tinggal dua elemen.",
      },
    },
    "Algoritma greedy": {
      detail:
        "Algoritma greedy membangun solusi langkah demi langkah dengan selalu memilih opsi yang tampak paling menguntungkan saat itu, tanpa meninjau ulang keputusan sebelumnya. Greedy dapat optimal bila masalah memiliki substruktur optimal dan sifat pilihan greedy yang dapat dibuktikan, misalnya lewat exchange argument atau argumen matroid. Masalah seperti pemilihan aktivitas (pilih yang selesai paling awal) dan pecahan knapsack (pilih rasio nilai/bobot terbesar) dapat diselesaikan greedy dengan benar.\n\nNamun greedy tidak selalu optimal: coin change dengan pecahan 1, 3, 4 untuk nilai 6 menghasilkan 3 koin, padahal optimumnya 2 koin (3 + 3), dan 0-1 knapsack tidak cocok dengan greedy rasio. Kesalahan umum di OSN adalah berasumsi greedy selalu benar hanya karena terlihat masuk akal pada contoh kecil. Selalu cari counterexample atau bukti pertukaran, dan bandingkan dengan DP bila ada ketergantungan pilihan.",
      contohSoal: {
        soal:
          "Tersedia koin pecahan 1, 3, dan 4. Algoritma greedy selalu memilih koin terbesar yang tidak melebihi sisa nilai. Untuk membentuk nilai 6, berapa banyak koin yang dihasilkan greedy dan berapa jumlah koin minimum yang sebenarnya?",
        jawaban: "Greedy menghasilkan 3 koin (4 + 1 + 1), sedangkan minimum 2 koin (3 + 3)",
        pembahasan:
          "Greedy memilih 4 terlebih dahulu, lalu sisa 2 hanya dapat diisi dua koin 1, sehingga totalnya 3 koin. Kombinasi 3 + 3 hanya memakai 2 koin, jadi greedy tidak optimal untuk sistem pecahan ini. Ini menunjukkan greedy perlu dibuktikan optimal lewat pertukaran atau sifat khusus masalah, seperti pemilihan aktivitas yang selesai paling awal. Jebakan umum adalah menyimpulkan greedy selalu optimal karena terbiasa dengan sistem pecahan seperti rupiah.",
      },
    },
    "Pemrograman dinamis": {
      detail:
        "Pemrograman dinamis (dynamic programming, DP) menyelesaikan masalah dengan memecahnya menjadi submasalah yang saling tumpang tindih (overlapping subproblems) dan memiliki substruktur optimal, lalu menyimpan hasil submasalah agar tidak dihitung ulang. Pendekatan top-down memakai memoization bersama rekursi, sedangkan pendekatan bottom-up mengisi tabel secara iteratif sesuai urutan dependensi. Kompleksitas waktu biasanya ditentukan oleh banyak state dikali banyak transisi per state, sedangkan kompleksitas memori sebanding dengan jumlah state yang disimpan.\n\nKunci mengerjakan soal DP adalah mendefinisikan state secara tepat, menuliskan relasi transisi, menentukan basis, dan memastikan urutan pengisian benar. Kesalahan umum adalah state kurang lengkap, loop kapasitas naik pada 0-1 knapsack sehingga barang dipakai berulang (unbounded knapsack), atau lupa inisialisasi nilai tak tercapai. Contoh klasik meliputi Fibonacci, tangga, LCS, dan 0-1 knapsack.",
      contohSoal: {
        soal:
          "Ada 4 barang dengan (bobot, nilai): (2, 3), (3, 4), (4, 5), dan (5, 6). Kapasitas tas adalah 5 dan setiap barang boleh diambil paling banyak sekali. Berapa nilai maksimum yang dapat dicapai?",
        jawaban: "7",
        pembahasan:
          "Dengan DP 0-1 knapsack, state dp[c] menyimpan nilai maksimum untuk kapasitas c dan setiap barang diproses sekali dengan loop kapasitas menurun agar tidak dipakai dua kali. Kombinasi barang (2, 3) dan (3, 4) memiliki total bobot 5 dan nilai 7, mengalahkan pengambilan barang (5, 6) bernilai 6 maupun (4, 5) bernilai 5. Jebakan umum adalah memakai loop kapasitas naik yang membuat barang bisa diambil berulang, atau hanya memilih satu barang dengan nilai terbesar tanpa mencoba kombinasi.",
      },
    },
    "Bagi dan taklukkan": {
      detail:
        "Paradigma bagi-dan-taklukkan (divide and conquer) memecah masalah berukuran n menjadi beberapa submasalah berukuran lebih kecil yang independen, menyelesaikan masing-masing secara rekursif, lalu menggabungkan hasilnya. Kompleksitasnya dinyatakan rekurens T(n) = aT(n/b) + f(n), dengan a banyak submasalah, b faktor pembagian ukuran, dan f(n) biaya penggabungan. Contoh terkenal adalah merge sort dengan T(n) = 2T(n/2) + O(n) = O(n log n), binary search dengan T(n) = T(n/2) + O(1) = O(log n), serta quick sort dan quickselect.\n\nKesalahan umum adalah menganggap semua algoritma bagi-dan-taklukkan berorde O(n log n); padahal jika penggabungan O(1) seperti mencari nilai maksimum, hasilnya O(n). Perhatikan juga biaya penyalinan array dan kedalaman rekursi. Pada soal OSN, gambar pohon rekursi untuk melihat jumlah submasalah dan total kerja tiap tingkat.",
      contohSoal: {
        soal:
          "Untuk mencari nilai maksimum array, fungsi maxDC(l, r) bekerja: jika l == r kembalikan a[l]; selain itu m = ⌊(l + r) / 2⌋ dan kembalikan max(maxDC(l, m), maxDC(m + 1, r)). Berapa total pemanggilan maxDC, termasuk panggilan awal, untuk array dengan 8 elemen?",
        jawaban: "15 pemanggilan",
        pembahasan:
          "Setiap pemanggilan dengan l < r bercabang menjadi dua pemanggilan anak, dan berhenti ketika l = r sehingga ada 8 pemanggilan daun untuk 8 elemen. Pohon rekursi biner penuh dengan 8 daun memiliki 8 − 1 = 7 simpul internal, sehingga total pemanggilan 8 + 7 = 15. Kompleksitas waktunya O(n) karena penggabungan berupa operasi max O(1), sesuai rekurens T(n) = 2T(n/2) + O(1). Jebakan umum adalah mengira bagi-dan-taklukkan selalu O(n log n) atau lupa menghitung panggilan internal.",
      },
    },
  },

  "struktur-data": {
    "Stack dan queue": {
      detail:
        "Stack adalah struktur data LIFO (last in, first out): elemen yang terakhir dimasukkan adalah yang pertama dikeluarkan, dengan operasi utama push dan pop di satu ujung (top). Queue adalah struktur data FIFO (first in, first out): elemen yang lebih dulu masuk lebih dulu keluar, dengan operasi enqueue di belakang dan dequeue di depan. Pada implementasi yang baik, kedua operasi berjalan O(1); queue biasanya diimplementasikan dengan array melingkar atau linked list agar tidak boros saat elemen depan dihapus.\n\nStack dipakai pada evaluasi ekspresi, pengecekan tanda kurung seimbang, undo, dan penelusuran DFS, sedangkan queue dipakai pada BFS, simulasi antrean, dan penjadwalan. Kesalahan umum adalah tertukar antara LIFO dan FIFO, lupa kondisi kosong/penuh, serta salah melacak urutan operasi campuran. Untuk soal OSN, gambar isi struktur data setiap kali operasi dilakukan.",
      contohSoal: {
        soal:
          "Ke dalam queue kosong dimasukkan berurutan 4, 7, 1, dan 9 melalui enqueue. Kemudian dilakukan dequeue, enqueue(5), lalu dequeue. Elemen yang keluar secara berurutan dan isi queue akhir dari depan ke belakang adalah ...",
        jawaban: "Keluaran 4 lalu 7; isi akhir [1, 9, 5]",
        pembahasan:
          "Setelah empat enqueue, isi queue dari depan adalah [4, 7, 1, 9]. Dequeue pertama mengeluarkan elemen paling depan, yaitu 4, sehingga tersisa [7, 1, 9]. Enqueue(5) menambahkan 5 di belakang menjadi [7, 1, 9, 5], lalu dequeue kedua mengeluarkan 7 dan menyisakan [1, 9, 5]. Jebakan umum adalah mengeluarkan elemen terakhir seperti stack; pada queue, elemen yang lebih dulu masuk selalu keluar lebih dulu.",
      },
    },
    "Linked list": {
      detail:
        "Linked list adalah kumpulan simpul (node) yang masing-masing menyimpan data dan penunjuk (pointer) ke simpul berikutnya. Pada singly linked list hanya ada penunjuk next, pada doubly linked list ada next dan prev, sedangkan circular linked list menghubungkan simpul terakhir kembali ke simpul pertama. Akses ke elemen ke-k memerlukan penelusuran O(k) sehingga tidak ada akses acak O(1) seperti array, tetapi penyisipan dan penghapusan O(1) dapat dilakukan bila penunjuk ke posisi tersebut sudah diketahui.\n\nLinked list mengalokasikan memori secara dinamis dan tidak memerlukan pergeseran elemen seperti array, namun setiap simpul memerlukan memori tambahan untuk pointer dan kurang ramah cache. Kesalahan umum adalah kehilangan referensi next saat menyisipkan atau menghapus, lupa memperbarui head/tail, dan mengakses null. Pada soal OSN, gambar ulang rantai simpul setelah setiap operasi dan perhatikan urutan perubahan pointer.",
      contohSoal: {
        soal:
          "Linked list tunggal berisi simpul 1 → 2 → 3 → 4 → 5. Kemudian dijalankan operasi: (1) hapus simpul tepat setelah simpul 2, (2) sisipkan simpul 7 tepat setelah simpul 4, (3) sisipkan simpul 6 di depan (head). Tuliskan isi list dari depan ke belakang.",
        jawaban: "6 → 1 → 2 → 4 → 7 → 5",
        pembahasan:
          "Langkah pertama menghapus simpul 3 sehingga list menjadi 1 → 2 → 4 → 5 dengan simpul 2 diarahkan ke 4. Langkah kedua menyisipkan 7 setelah 4 sehingga menjadi 1 → 2 → 4 → 7 → 5. Langkah ketiga menempatkan 6 sebagai head baru, menghasilkan 6 → 1 → 2 → 4 → 7 → 5. Jebakan umum adalah salah mengarahkan pointer saat menghapus (seharusnya next dari simpul 2 menunjuk ke 4) atau lupa memperbarui head saat menyisipkan di depan.",
      },
    },
    "Pohon dan BST": {
      detail:
        "Pohon adalah graf terhubung tanpa siklus dengan satu simpul akar (root), simpul daun (leaf) tanpa anak, serta hubungan induk-anak. Konsep penting meliputi kedalaman, tinggi, subtree, dan penelusuran preorder (akar-kiri-kanan), inorder (kiri-akar-kanan), postorder (kiri-kanan-akar), serta level order. Binary search tree (BST) adalah pohon biner dengan sifat semua nilai di subtree kiri lebih kecil daripada akar dan semua nilai di subtree kanan lebih besar. Penelusuran inorder BST menghasilkan urutan terurut menaik.\n\nPencarian, penyisipan, dan penghapusan BST berjalan O(h) dengan h tinggi pohon; jika seimbang h = O(log n), tetapi jika berbentuk rantai seperti hasil penyisipan data terurut, h = O(n). Kesalahan umum adalah mengira BST harus selalu seimbang, salah memahami urutan traversal, atau lupa aturan pengganti saat menghapus simpul bercabang dua. Gambar pohon secara bertahap saat menyisipkan data.",
      contohSoal: {
        soal:
          "Ke dalam BST kosong disisipkan secara berurutan 50, 30, 70, 20, 40, 60, 80, dan 35. Tuliskan urutan hasil penelusuran inorder.",
        jawaban: "20, 30, 35, 40, 50, 60, 70, 80",
        pembahasan:
          "Penelusuran inorder mengunjungi subtree kiri, akar, lalu subtree kanan. Karena sifat BST, urutan inorder selalu menghasilkan data terurut menaik, sehingga cukup mengurutkan semua nilai yang dimasukkan menjadi 20, 30, 35, 40, 50, 60, 70, 80. Jika diminta preorder, hasilnya adalah 50, 30, 20, 40, 35, 70, 60, 80. Jebakan umum adalah mengira urutan penyisipan sama dengan urutan inorder atau salah menempatkan 35 sebagai anak kanan 30 padahal 35 > 30 sehingga masuk subtree kanan 40.",
      },
    },
    Heap: {
      detail:
        "Heap adalah pohon biner lengkap yang disimpan dalam array dan memenuhi sifat urutan heap: pada min-heap setiap induk lebih kecil atau sama dengan anak-anaknya sehingga nilai minimum berada di akar, sedangkan pada max-heap setiap induk lebih besar atau sama dengan anaknya. Untuk indeks 0-based, anak kiri simpul i berada di 2i + 1, anak kanan di 2i + 2, dan induk di ⌊(i − 1)/2⌋. Operasi insert memakai sift-up O(log n), extract-min memakai sift-down O(log n), sedangkan membangun heap dari array dapat dilakukan dalam O(n).\n\nHeap mendasari priority queue dan heap sort (O(n log n)). Penting diingat bahwa heap tidak terurut penuh; hanya menjamin urutan induk-anak, sehingga mencari elemen tertentu selain ekstrem tetap O(n). Kesalahan umum adalah mengira array heap terurut dari kiri ke kanan atau salah menghitung indeks anak. Pada soal OSN, gambar pohon heaping setiap pertukaran.",
      contohSoal: {
        soal:
          "Min-heap disimpan dalam array 0-based [3, 5, 8, 9, 7, 12, 10]. Dilakukan satu operasi extract-min: akar dihapus, elemen terakhir dipindahkan ke akar, lalu sift-down dengan menukar ke anak terkecil. Tuliskan isi array setelah operasi.",
        jawaban: "[5, 7, 8, 9, 10, 12]",
        pembahasan:
          "Akar 3 dihapus dan elemen terakhir, yaitu 10, dipindahkan ke indeks 0 sehingga array menjadi [10, 5, 8, 9, 7, 12]. Anak-anak indeks 0 adalah indeks 1 bernilai 5 dan indeks 2 bernilai 8; tukar 10 dengan 5 terkecil menghasilkan [5, 10, 8, 9, 7, 12]. Di indeks 1, anak-anaknya bernilai 9 dan 7, sehingga 10 ditukar dengan 7 dan array akhirnya [5, 7, 8, 9, 10, 12]. Jebakan umum adalah langsung mengurutkan array atau menukar dengan anak kiri tanpa membandingkan kedua anak.",
      },
    },
    "Hash table": {
      detail:
        "Hash table menyimpan pasangan kunci-nilai dengan memetakan kunci ke indeks array melalui fungsi hash, biasanya h(k) = k mod m atau fungsi acak yang lebih baik. Operasi pencarian, penyisipan, dan penghapusan rata-rata O(1) jika fungsi hash menyebar kunci secara merata dan faktor beban (load factor) terjaga. Ketika dua kunci berbeda dipetakan ke indeks sama terjadi kolisi (collision), yang ditangani dengan chaining (daftar tertaut per slot) atau open addressing seperti linear probing, quadratic probing, dan double hashing.\n\nJika banyak kolisi, misalnya semua kunci kongruen modulo m, operasi dapat memburuk menjadi O(n). Rehashing dilakukan saat faktor beban melewati ambang. Kesalahan umum adalah menganggap hash table selalu O(1) untuk semua kasus, mengira hash table menyimpan urutan kunci, atau salah melacak probing linier yang dapat menyebabkan clustering. Pada soal OSN, telusuri indeks awal setiap kunci lalu periksa tabrakan sesuai aturan resolusi.",
      contohSoal: {
        soal:
          "Tabel hash berukuran 7 dengan indeks 0–6 memakai fungsi h(k) = k mod 7 dan resolusi kolisi linear probing. Kunci 15, 8, 22, 1, dan 29 dimasukkan berurutan. Pada indeks berapa kunci 29 akhirnya disimpan?",
        jawaban: "Indeks 5",
        pembahasan:
          "Semua kunci kongruen 1 modulo 7 (15 mod 7 = 8 mod 7 = 22 mod 7 = 1 mod 7 = 29 mod 7 = 1), sehingga 15 menempati indeks 1 dan setiap kunci berikutnya bergeser satu sel ke kanan karena linear probing. Urutan penempatannya adalah 15 di indeks 1, 8 di indeks 2, 22 di indeks 3, 1 di indeks 4, dan 29 di indeks 5. Kasus ini menunjukkan primary clustering yang dapat membuat pencarian memburuk menjadi O(n). Jebakan umum adalah menganggap hash table selalu O(1) atau mengira kunci bisa menimpa kunci sebelumnya.",
      },
    },
  },

  "matematika-diskret": {
    "Logika proposisi": {
      detail:
        "Proposisi adalah pernyataan yang bernilai benar atau salah, bukan pertanyaan atau perintah. Operator logika meliputi negasi (¬), konjungsi (∧), disjungsi (∨), implikasi (→), dan biimplikasi (↔). Implikasi p → q ekuivalen dengan ¬p ∨ q dan hanya salah ketika p benar tetapi q salah; kontraposisinya ¬q → ¬p ekuivalen dengan implikasi asal, sedangkan konvers dan invers tidak selalu ekuivalen. Pernyataan majemuk dapat berupa tautologi (selalu benar), kontradiksi (selalu salah), atau kontingensi.\n\nHukum De Morgan, ¬(p ∧ q) ≡ ¬p ∨ ¬q, serta negasi kuantor sangat sering muncul: ¬(∀x P(x)) ≡ ∃x ¬P(x) dan ¬(∃x P(x)) ≡ ∀x ¬P(x). Negasi implikasi berkuantor ∀x(P(x) → Q(x)) adalah ∃x(P(x) ∧ ¬Q(x)), bukan ∃x(P(x) → ¬Q(x)). Kesalahan umum adalah membalik implikasi atau salah menegasikan kuantor. Gunakan tabel kebenaran atau manipulasi aljabar logika untuk memeriksa.",
      contohSoal: {
        soal:
          "Tuliskan negasi dari pernyataan: Semua bilangan bulat n yang habis dibagi 4 juga habis dibagi 2. Nyatakan dalam bentuk logika kuantor.",
        jawaban: "Ada bilangan bulat n yang habis dibagi 4 tetapi tidak habis dibagi 2, yaitu ∃n (4 | n ∧ 2 ∤ n)",
        pembahasan:
          "Pernyataan asal berbentuk ∀n (P(n) → Q(n)) dengan P(n) menyatakan 4 membagi n dan Q(n) menyatakan 2 membagi n. Negasi kuantor universal menghasilkan kuantor eksistensial, dan negasi implikasi P → Q adalah P ∧ ¬Q, sehingga muncul ∃n (P(n) ∧ ¬Q(n)). Jadi negasinya adalah ada bilangan bulat n yang habis dibagi 4 dan tidak habis dibagi 2. Jebakan umum adalah menuliskan ∀n (P(n) → ¬Q(n)) atau mengira negasinya adalah tidak ada bilangan bulat yang habis dibagi 4.",
      },
    },
    "Himpunan dan relasi": {
      detail:
        "Himpunan adalah kumpulan objek berbeda; operasi dasarnya meliputi gabungan (A ∪ B), irisan (A ∩ B), selisih (A − B), komplemen, dan hasil kali Cartesius A × B. Himpunan bagian A ⊆ B berarti setiap anggota A juga anggota B, dan banyak himpunan bagian dari himpunan berukuran n adalah 2^n. Hukum distributif dan De Morgan berlaku: (A ∪ B)' = A' ∩ B' dan (A ∩ B)' = A' ∪ B'. Relasi pada himpunan A adalah himpunan pasangan terurut dari A × A.\n\nRelasi ekuivalen memenuhi sifat refleksif, simetris, dan transitif, serta mempartisi himpunan menjadi kelas-kelas ekuivalen yang saling lepas. Relasi terurut parsial memenuhi refleksif, antisimetris, dan transitif. Kesalahan umum adalah mencampur ⊆ dengan ∈, lupa bahwa himpunan kosong ∅ adalah himpunan bagian setiap himpunan, atau mengira relasi ekuivalen selalu identitas. Pada soal OSN, klasifikasikan anggota berdasarkan sifat relasinya.",
      contohSoal: {
        soal:
          "Pada himpunan A = {1, 2, 3, 4, 5, 6}, relasi R didefinisikan a R b jika dan hanya jika a − b habis dibagi 3. Berapa banyak kelas ekuivalen yang terbentuk dan sebutkan anggotanya.",
        jawaban: "3 kelas: {1, 4}, {2, 5}, dan {3, 6}",
        pembahasan:
          "Relasi selisih habis dibagi 3 bersifat refleksif (a − a = 0 habis dibagi 3), simetris (jika 3 | (a − b) maka 3 | (b − a)), dan transitif, sehingga merupakan relasi ekuivalen. Dua bilangan berelasi tepat ketika keduanya memiliki sisa yang sama saat dibagi 3, sehingga terbentuk kelas sisa 1 yaitu {1, 4}, sisa 2 yaitu {2, 5}, dan sisa 0 yaitu {3, 6}. Jebakan umum adalah mengira ada 6 kelas karena setiap bilangan berdiri sendiri, padahal bilangan dengan sisa bagi 3 sama saling berelasi.",
      },
    },
    "Aritmetika modular": {
      detail:
        "Kongruensi a ≡ b (mod m) berarti m membagi a − b, dan kongruensi mempertahankan penjumlahan, pengurangan, serta perkalian, tetapi tidak selalu pembagian. Invers modulo a⁻¹ modulo m ada jika dan hanya jika FPB(a, m) = 1, dan dapat dicari dengan extended Euclidean algorithm. Untuk modulus prima p, teorema kecil Fermat memberi a^(p − 1) ≡ 1 (mod p) sehingga a⁻¹ ≡ a^(p − 2) (mod p) untuk a tidak habis dibagi p. Teorema Euler memperumumnya dengan a^φ(m) ≡ 1 (mod m) bila FPB(a, m) = 1.\n\nPangkat besar dihitung efisien dengan mencari periode sisa atau binary exponentiation O(log n). Sistem kongruensi dengan modulus saling prima diselesaikan dengan teorema sisa Tiongkok (CRT). Kesalahan umum adalah membagi kedua ruas kongruensi dengan bilangan yang tidak relatif prima terhadap modulus, atau lupa mengambil sisa positif terkecil. Pada soal OSN, sederhanakan pangkat modulo dengan teorema Fermat/Euler.",
      contohSoal: {
        soal:
          "Berapa nilai x dengan 0 ≤ x < 11 yang memenuhi 7x ≡ 5 (mod 11)?",
        jawaban: "x = 7",
        pembahasan:
          "Karena FPB(7, 11) = 1, invers 7 modulo 11 ada; diperoleh 7 × 8 = 56 = 5 × 11 + 1 ≡ 1 (mod 11), sehingga 8 adalah invers dari 7 modulo 11. Kalikan kedua ruas dengan 8 sehingga x ≡ 5 × 8 = 40 ≡ 7 (mod 11). Verifikasi: 7 × 7 = 49 = 4 × 11 + 5 ≡ 5 (mod 11). Jebakan umum adalah membagi 5 dengan 7 seperti bilangan biasa atau mengira balikan modulo selalu bernilai sama untuk semua modulus.",
      },
    },
    "Induksi matematika": {
      detail:
        "Induksi matematika membuktikan pernyataan P(n) untuk semua bilangan bulat n ≥ n₀ melalui dua langkah: basis (tunjukkan P(n₀) benar) dan langkah induktif (asumsikan P(k) benar untuk suatu k ≥ n₀, lalu buktikan P(k + 1) benar). Prinsip ini bekerja karena himpunan bilangan asli terurut dengan baik. Induksi kuat mengasumsikan P(n₀), P(n₀ + 1), ..., P(k) benar untuk membuktikan P(k + 1), dan sering dipakai pada soal keterbagian serta rekursi. Induksi struktural memperluas ide ini pada objek yang didefinisikan rekursif seperti pohon dan string.\n\nKesalahan umum adalah menganggap P(k) sebagai fakta tanpa pembuktian, langsung memakai P(k + 1) (penalaran lingkaran), tidak memeriksa basis, atau memakai langkah yang tidak valid untuk semua k ≥ n₀. Strategi OSN: tuliskan dengan jelas apa yang diasumsikan dan apa yang hendak dibuktikan, lalu hubungkan keduanya lewat manipulasi aljabar atau argumen kombinatorial.",
      contohSoal: {
        soal:
          "Akan dibuktikan bahwa 1 + 3 + 5 + ... + (2n − 1) = n² untuk setiap n ≥ 1. Basis n = 1 benar karena 1 = 1². Jika diasumsikan S(k) = 1 + 3 + ... + (2k − 1) = k², tuliskan S(k + 1) lalu sederhanakan hingga membuktikan rumus untuk n = k + 1.",
        jawaban: "S(k + 1) = k² + (2(k + 1) − 1) = k² + 2k + 1 = (k + 1)²",
        pembahasan:
          "Langkah induktif menambahkan suku berikutnya, yaitu bilangan ganjil ke-(k + 1) sebesar 2k + 1, ke jumlah yang menurut hipotesis induksi bernilai k². Hasilnya k² + 2k + 1 yang dapat difaktorkan menjadi (k + 1)², tepat sesuai rumus untuk n = k + 1. Karena basis n = 1 benar, prinsip induksi menyimpulkan rumus berlaku untuk semua n ≥ 1. Jebakan umum adalah langsung mensubstitusi n = k + 1 pada rumus yang hendak dibuktikan, yang berarti menganggap kebenaran yang belum dibuktikan, atau lupa memeriksa basis.",
      },
    },
    "Pencacahan diskret": {
      detail:
        "Pencacahan diskret menghitung banyak objek atau susunan dengan aturan yang sistematis. Prinsip penjumlahan dipakai untuk kasus saling lepas, prinsip perkalian untuk pilihan berurutan, permutasi untuk susunan yang memperhatikan urutan, dan kombinasi untuk pemilihan tanpa urutan. Prinsip inklusi-eksklusi mengoreksi elemen yang terhitung ganda: |A ∪ B| = |A| + |B| − |A ∩ B|, dan untuk tiga himpunan ditambah |A ∩ B ∩ C|. Prinsip pigeonhole menjamin suatu kotak berisi lebih dari satu objek jika jumlah objek melebihi jumlah kotak.\n\nTeknik lanjutan mencakup bintang dan pembatas untuk solusi bilangan cacah x₁ + ... + xₖ = n sebanyak C(n + k − 1, k − 1), fungsi pembangkit, serta pencacahan lewat komplemen. Kesalahan umum adalah menghitung susunan berulang tanpa membagi faktorial pengulangan, lupa koreksi irisan, atau salah memodelkan batas bawah/atas variabel. Pada soal OSN, pastikan setiap kasus saling lepas sebelum menjumlahkan.",
      contohSoal: {
        soal:
          "Berapa banyak bilangan bulat positif kurang dari 1000 yang habis dibagi 3 atau habis dibagi 5?",
        jawaban: "466",
        pembahasan:
          "Bilangan positif kurang dari 1000 adalah 1 sampai 999. Banyak kelipatan 3 adalah ⌊999/3⌋ = 333 dan kelipatan 5 adalah ⌊999/5⌋ = 199, sedangkan kelipatan 15 (habis dibagi keduanya) adalah ⌊999/15⌋ = 66. Dengan inklusi-eksklusi diperoleh 333 + 199 − 66 = 466. Jebakan umum adalah langsung menjumlahkan 333 + 199 = 532 sehingga bilangan kelipatan 15 terhitung dua kali, atau memakai batas 1000 sehingga hasilnya kelebihan satu.",
      },
    },
  },

  graf: {
    "Representasi graf": {
      detail:
        "Graf G = (V, E) terdiri atas himpunan simpul (vertex) dan himpunan sisi (edge); graf dapat tak berarah atau berarah, tak berbobot atau berbobot, serta sederhana bila tanpa loop dan sisi ganda. Representasi umumnya ada tiga: matriks ketetanggaan berukuran V × V yang memakai O(V²) memori namun mengecek keberadaan sisi dalam O(1); daftar ketetanggaan yang memakai O(V + E) memori untuk graf berarah dan O(V + 2E) untuk graf tak berarah; serta daftar sisi berisi pasangan ujung dan bobot, berguna untuk algoritma seperti Kruskal.\n\nPada graf jarang (E jauh lebih kecil daripada V²), daftar ketetanggaan jauh lebih hemat, sedangkan pada graf rapat matriks bisa lebih praktis. Kesalahan umum adalah lupa menghitung dua arah pada graf tak berarah, salah mengira matriks selalu lebih baik, atau mengabaikan bobot saat memilih struktur. Pada soal OSN, bandingkan kompleksitas memori dan waktu pengecekan sisi sebelum memilih representasi.",
      contohSoal: {
        soal:
          "Sebuah graf tak berarah sederhana memiliki V = 1000 simpul dan E = 2000 sisi. Berapa rasio banyak entri yang disimpan matriks ketetanggaan dibanding daftar ketetanggaan, jika setiap sisi tak berarah disimpan dua kali pada daftar (abaikan array kepala)?",
        jawaban: "250 : 1",
        pembahasan:
          "Matriks ketetanggaan berukuran 1000 × 1000 memerlukan 1.000.000 entri. Daftar ketetanggaan menyimpan dua entri per sisi, yaitu 2 × 2000 = 4.000 entri, sehingga rasionya 1.000.000 : 4.000 = 250 : 1. Karena E jauh lebih kecil daripada V², graf ini jarang sehingga daftar ketetanggaan lebih hemat memori, sementara matriks tetap unggul untuk pengecekan sisi O(1). Jebakan umum adalah lupa mengalikan E dengan 2 sehingga salah memperoleh rasio 500 : 1.",
      },
    },
    "Lintasan dan siklus": {
      detail:
        "Dalam teori graf, walk adalah barisan simpul bertetangga yang boleh mengulang, trail adalah walk tanpa mengulang sisi, path (lintasan) sederhana tidak mengulang simpul, dan cycle (siklus) adalah lintasan tertutup yang kembali ke simpul awal tanpa mengulang simpul lain. Graf terhubung memiliki lintasan antara setiap pasangan simpul; komponen terhubung adalah bagian maksimal yang saling terhubung. Graf pohon adalah graf terhubung tanpa siklus dengan E = V − 1.\n\nLintasan Euler mengunjungi setiap sisi tepat sekali; syaratnya graf terhubung dan memiliki 0 atau 2 simpul berderajat ganjil (0 untuk siklus Euler, 2 untuk lintasan Euler terbuka). Sebaliknya, siklus Hamilton mengunjungi setiap simpul tepat sekali dan pencariannya termasuk masalah NP-complete. Kesalahan umum adalah mengira graf dengan dua simpul ganjil tidak punya lintasan Euler, atau menganggap setiap graf terhubung memiliki siklus. Periksa derajat dan keterhubungan terlebih dahulu.",
      contohSoal: {
        soal:
          "Sebuah graf terhubung memiliki 5 simpul dengan derajat 4, 3, 3, 2, dan 2. Apakah graf tersebut memiliki lintasan Euler terbuka? Apakah memiliki siklus Euler? Jelaskan.",
        jawaban: "Memiliki lintasan Euler terbuka, tetapi tidak memiliki siklus Euler",
        pembahasan:
          "Jumlah derajat adalah 14 (genap), sesuai lemma jabat tangan, dan terdapat tepat dua simpul berderajat ganjil, yaitu dua simpul berderajat 3. Syarat lintasan Euler terbuka terpenuhi: lintasan dimulai di satu simpul ganjil dan berakhir di simpul ganjil lainnya. Siklus Euler memerlukan semua simpul berderajat genap, sehingga tidak ada siklus Euler di sini. Jebakan umum adalah mengira adanya simpul berderajat ganjil langsung berarti tidak ada lintasan Euler, padahal dua simpul ganjil justru menjadi syarat lintasan Euler terbuka.",
      },
    },
    "BFS dan DFS": {
      detail:
        "Breadth-first search (BFS) menjelajahi graf lapisan demi lapisan dari simpul sumber menggunakan queue, sedangkan depth-first search (DFS) menyelam sedalam mungkin sebelum mundur menggunakan stack atau rekursi. Keduanya memerlukan array visited agar setiap simpul diproses sekali dan berjalan O(V + E) dengan memori O(V). BFS menemukan jarak terpendek dalam graf tak berbobot dan dapat dipakai untuk uji bipartit, sedangkan DFS berguna untuk komponen terhubung, deteksi siklus, topological sort (postorder), dan komponen terhubung kuat.\n\nUrutan kunjungan bergantung pada urutan tetangga di daftar ketetanggaan. Kesalahan umum adalah lupa menandai simpul sebagai visited saat dimasukkan ke queue (bukan saat dikeluarkan) sehingga simpul bisa masuk berulang, memakai stack untuk BFS, atau mengira BFS menemukan jalur terpendek pada graf berbobot. Pada soal OSN, gambar antrean/tumpukan dan urutan kunjungan langkah demi langkah.",
      contohSoal: {
        soal:
          "Graf tak berarah dengan simpul 1–6 dan sisi 1–2, 1–3, 2–4, 2–5, 3–5, 4–6. Dilakukan BFS dari simpul 1 dengan tetangga diproses berurutan menaik dan simpul dicatat saat pertama kali dikunjungi. Tuliskan urutan kunjungannya.",
        jawaban: "1, 2, 3, 4, 5, 6",
        pembahasan:
          "BFS mengunjungi 1 lalu memasukkan tetangganya 2 dan 3 ke queue. Simpul 2 diproses dan memasukkan 4 serta 5, sedangkan saat 3 diproses tetangganya (1 dan 5) sudah dikunjungi. Berikutnya 4 diproses dan memasukkan 6, lalu 5 tidak menambah simpul baru, terakhir 6. Urutan kunjungan adalah 1, 2, 3, 4, 5, 6. Jebakan umum adalah memproses dengan stack (menjadi DFS, misalnya 1, 2, 4, 6, 5, 3) atau mencatat simpul saat dikeluarkan dari queue tanpa menjaga visited.",
      },
    },
    "Pohon dan MST": {
      detail:
        "Minimum spanning tree (MST) adalah pohon rentang (spanning tree) dari graf terhubung berbobot yang menghubungkan semua simpul dengan jumlah bobot sisi minimum. Setiap spanning tree memiliki V − 1 sisi. Dua algoritma klasiknya adalah Kruskal, yang mengurutkan semua sisi dari bobot terkecil lalu menambahkan sisi bila tidak membentuk siklus (memakai union-find/disjoint set), dan Prim, yang tumbuh dari satu simpul dengan selalu memilih sisi terkecil yang menghubungkan pohon saat ini ke simpul di luar (memakai priority queue). Kruskal berjalan O(E log E) dan Prim O(E log V).\n\nKebenaran keduanya berasal dari cut property: sisi berbobot minimum yang melintasi suatu potongan pasti aman dimasukkan ke MST. Jika semua bobot sisi berbeda, MST-nya unik. Kesalahan umum adalah mengira MST sama dengan shortest path tree, atau lupa memeriksa siklus saat Kruskal. Pada soal OSN, telusuri pemilihan sisi dan pastikan terbentuk pohon dengan V − 1 sisi.",
      contohSoal: {
        soal:
          "Graf dengan simpul A, B, C, D dan sisi berbobot AB = 1, BD = 2, BC = 3, AC = 4, dan CD = 5. Berapa total bobot minimum spanning tree-nya dan sisi mana saja yang dipilih?",
        jawaban: "Total bobot 6 dengan sisi AB, BD, dan BC",
        pembahasan:
          "Kruskal mengurutkan sisi menjadi AB(1), BD(2), BC(3), AC(4), CD(5). Sisi AB dan BD diterima karena belum membentuk siklus, lalu BC diterima karena menghubungkan C ke komponen {A, B, D} tanpa siklus. Setelah tiga sisi terpilih, semua empat simpul terhubung dan V − 1 = 3, sehingga proses berhenti dengan total bobot 1 + 2 + 3 = 6. Sisi AC(4) atau CD(5) akan menggantikan sisi yang lebih murah dan membentuk siklus. Jebakan umum adalah memilih sisi berbobot kecil yang membentuk siklus atau mengira MST harus berbentuk lintasan lurus.",
      },
    },
    "Lintasan terpendek": {
      detail:
        "Masalah lintasan terpendek mencari jalur dengan total bobot minimum antara simpul. Pada graf tak berbobot, BFS sudah mencukupi; pada graf berbobot nonnegatif, Dijkstra memilih simpul dengan jarak sementara terkecil menggunakan priority queue, dengan kompleksitas O((V + E) log V). Inti operasi adalah relaksasi: jika jarak ke u ditambah bobot sisi (u, v) lebih kecil daripada jarak ke v, perbarui jarak v. Dijkstra tidak boleh dipakai bila ada sisi berbobot negatif karena jarak yang sudah dikunci bisa jadi belum optimal.\n\nBellman-Ford menangani bobot negatif dengan melakukan relaksasi semua sisi V − 1 kali dalam O(VE) dan mendeteksi siklus negatif pada iterasi ke-V. Floyd-Warshall menghitung jarak semua pasangan dalam O(V³). Kesalahan umum adalah memakai Dijkstra pada sisi negatif, lupa memakai priority queue sehingga boros, atau mengira Floyd-Warshall hanya menghitung jarak dari satu sumber. Pada soal OSN, buat tabel jarak sementara dan lakukan relaksasi bertahap.",
      contohSoal: {
        soal:
          "Graf berarah memiliki sisi berbobot: A→B = 4, A→C = 1, C→B = 2, B→D = 5, C→D = 8, D→E = 3, dan B→E = 10. Berapa jarak terpendek dari A ke E?",
        jawaban: "11",
        pembahasan:
          "Dijkstra memilih simpul dengan jarak sementara terkecil: pertama C = 1 dari A, lalu B = 1 + 2 = 3 (mengalahkan A→B = 4), lalu D = 3 + 5 = 8 (mengalahkan C→D = 9), dan akhirnya E = 8 + 3 = 11. Jalur terpendeknya adalah A → C → B → D → E dengan total 1 + 2 + 5 + 3 = 11, mengalahkan A → C → B → E = 13. Jebakan umum adalah mengambil jalur langsung dengan sisi sedikit atau tidak memperbarui jarak B ketika ditemukan jalur yang lebih murah melalui C.",
      },
    },
  },

  kompleksitas: {
    "Notasi Big-O": {
      detail:
        "Notasi Big-O menggambarkan batas atas pertumbuhan waktu atau memori algoritma saat ukuran input n membesar. Secara formal, f(n) = O(g(n)) jika ada konstanta c > 0 dan n₀ sehingga 0 ≤ f(n) ≤ c·g(n) untuk semua n ≥ n₀. Notasi Ω menyatakan batas bawah, sedangkan Θ menyatakan batas atas dan bawah yang sama (tight bound). Dalam Big-O, konstanta perkalian dan suku berorde lebih rendah diabaikan, dan basis logaritma tidak memengaruhi kelas karena berbeda hanya konstanta.\n\nUrutan pertumbuhan umum dari lambat ke cepat adalah O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2^n), dan O(n!). Big-O biasanya menyatakan kasus terburuk, meskipun bisa juga dipakai untuk kasus rata-rata. Kesalahan umum adalah mempertahankan koefisien seperti O(3n), mengira O(n² log n) sama dengan O(n²), atau lupa menghitung beberapa variabel seperti O(V + E). Sederhanakan dengan mengambil suku dominan.",
      contohSoal: {
        soal:
          "Tentukan kelas Big-O paling sederhana untuk f(n) = 3n² log n + 5n² + 100n + 7.",
        jawaban: "O(n² log n)",
        pembahasan:
          "Untuk n yang besar, suku dengan pertumbuhan tercepat mendominasi: n² log n tumbuh lebih cepat daripada n², n, dan konstanta. Koefisien 3 serta suku-suku berorde lebih rendah diabaikan dalam notasi Big-O, sehingga f(n) = O(n² log n). Memang f(n) juga O(n³), tetapi O(n² log n) adalah batas paling sederhana dan paling ketat. Jebakan umum adalah mempertahankan koefisien atau memilih O(n²) karena mengira faktor log n hanya konstanta.",
      },
    },
    "Analisis perulangan": {
      detail:
        "Analisis perulangan menghitung banyak iterasi sebagai fungsi ukuran input n. Perulangan berurutan dijumlahkan sehingga yang mendominasi adalah yang terbesar, sedangkan perulangan bersarang dikalikan banyak iterasinya. Perulangan dengan batas tetap seperti for (j = 0; j < n; j++) berjalan n kali; perulangan yang batasnya bergantung indeks luar seperti for (j = i; j < n; j++) menghasilkan deret n + (n − 1) + ... + 1 = n(n + 1)/2 = O(n²). Perulangan yang mengalikan atau membagi variabel dengan 2 berjalan O(log n) karena banyak langkahnya logaritmik.\n\nKesalahan umum adalah mengira dua perulangan bersarang selalu O(n²) tanpa memeriksa batas dalam, lupa bahwa perulangan dengan i *= 2 hanya berjalan ⌊log₂ n⌋ + 1 kali, atau mengabaikan pernyataan di dalam loop yang berkompleksitas tinggi. Pada soal OSN, tuliskan jumlah iterasi sebagai deret atau sigma, lalu ambil orde dominannya.",
      contohSoal: {
        soal:
          "Berapa kompleksitas waktu Big-O potongan kode berikut? for (int i = 1; i <= n; i *= 2) { for (int j = 0; j < n; j++) { operasi_O1(); } }",
        jawaban: "O(n log n)",
        pembahasan:
          "Nilai i berjalan 1, 2, 4, 8, dan seterusnya hingga melewati n, sehingga perulangan luar berjalan sebanyak ⌊log₂ n⌋ + 1 kali. Untuk setiap nilai i, perulangan dalam berjalan tetap n kali tanpa bergantung pada i, sehingga total iterasi adalah n × (⌊log₂ n⌋ + 1) dan kompleksitasnya O(n log n). Jebakan umum adalah mengira perulangan luar berjalan n kali sehingga menghasilkan O(n²), atau hanya menghitung perulangan luar menjadi O(log n) tanpa mengalikan perulangan dalam.",
      },
    },
    Rekurens: {
      detail:
        "Persamaan rekurens menyatakan kompleksitas algoritma rekursif dalam nilai T untuk ukuran lebih kecil, misalnya T(n) = 2T(n/2) + O(n) pada merge sort. Rekurens diselesaikan dengan metode unrolling/substitusi, pohon rekursi, atau Master Theorem. Untuk bentuk T(n) = aT(n/b) + f(n) dengan a ≥ 1 dan b > 1, bandingkan f(n) dengan n^(log_b a): jika f(n) lebih kecil secara polinomial, maka T(n) = Θ(n^(log_b a)); jika sama besar, T(n) = Θ(n^(log_b a) log n); jika f(n) lebih besar dan memenuhi syarat keteraturan, T(n) = Θ(f(n)).\n\nBentuk lain seperti T(n) = T(n − 1) + O(1) menghasilkan O(n), sedangkan T(n) = 2T(n − 1) + O(1) menghasilkan O(2^n). Kesalahan umum adalah menerapkan Master Theorem pada pengurangan ukuran (n − 1), salah menghitung log_b a, atau menganggap koefisien a dan b sembarang selalu menghasilkan n log n. Untuk skema seperti T(n) = T(n/2) + O(1), hasilnya O(log n) karena setiap tingkat hanya satu submasalah.",
      contohSoal: {
        soal:
          "Selesaikan rekurens T(n) = 4T(n/2) + n dengan T(1) = 1. Berapa kompleksitas asimtotiknya?",
        jawaban: "Θ(n²) atau O(n²)",
        pembahasan:
          "Pada Master Theorem, a = 4, b = 2, dan f(n) = n, sehingga n^(log_b a) = n^(log₂ 4) = n². Karena f(n) = n = O(n^(2 − ε)) dengan ε = 1, ini kasus pertama sehingga T(n) = Θ(n²). Secara pohon rekursi, pada tingkat k terdapat 4^k submasalah berukuran n/2^k dengan total kerja n × 2^k, dan tingkat daun mendominasi sebesar n². Jebakan umum adalah menjawab O(n log n) karena mengira koefisien 4 dengan pembagi 2 selalu seperti merge sort.",
      },
    },
    "Batas bawah pengurutan": {
      detail:
        "Model pengurutan berbasis perbandingan hanya memperoleh informasi melalui pertanyaan apakah satu elemen lebih kecil, sama, atau lebih besar daripada elemen lain. Setiap algoritma semacam ini dapat dimodelkan sebagai pohon keputusan biner: setiap daun mewakili satu kemungkinan urutan dari n! permutasi, dan tinggi pohon menyatakan banyak perbandingan terburuk. Karena pohon biner dengan tinggi h memiliki paling banyak 2^h daun, harus berlaku 2^h ≥ n!, sehingga h ≥ log₂(n!) = Ω(n log n) (dengan pendekatan Stirling).\n\nBatas Ω(n log n) menunjukkan tidak ada algoritma pengurutan berbasis perbandingan yang lebih cepat secara asimtotik, dan merge sort/heap sort mencapai batas ini. Namun counting sort, radix sort, dan bucket sort dapat berjalan linear bila kunci berupa bilangan bulat dengan rentang terbatas karena tidak memakai perbandingan langsung. Kesalahan umum adalah mengira Ω(n log n) berlaku untuk semua algoritma pengurutan atau lupa batasan model perbandingan. Pada soal OSN, gunakan n! dan pohon keputusan untuk menghitung batas bawah.",
      contohSoal: {
        soal:
          "Pengurutan berbasis perbandingan untuk 4 elemen berbeda. Berdasarkan model pohon keputusan, berapa batas bawah jumlah perbandingan terburuk yang diperlukan?",
        jawaban: "5 perbandingan",
        pembahasan:
          "Terdapat 4! = 24 kemungkinan urutan yang harus dibedakan, sehingga pohon keputusan memiliki paling sedikit 24 daun. Pohon biner dengan tinggi h hanya memiliki paling banyak 2^h daun, sehingga 2^h ≥ 24 dan h ≥ ⌈log₂ 24⌉ = 5 karena 2⁴ = 16 < 24 ≤ 32 = 2⁵. Jadi setiap algoritma pengurutan berbasis perbandingan memerlukan paling sedikit 5 perbandingan pada kasus terburuk untuk n = 4. Jebakan umum adalah memakai ⌊log₂ 24⌋ = 4 atau mengira batas ini juga menghalangi counting sort yang tidak berbasis perbandingan.",
      },
    },
    "Kelas P dan NP": {
      detail:
        "Kelas P adalah himpunan masalah keputusan yang dapat diselesaikan oleh algoritma deterministik dalam waktu polinomial terhadap ukuran input. Kelas NP adalah himpunan masalah keputusan yang jawaban ya-nya dapat diverifikasi dalam waktu polinomial bila diberikan sertifikat/bukti, atau ekuivalen dengan diselesaikan mesin nondeterministik dalam waktu polinomial. Setiap masalah di P juga termasuk NP karena kita dapat memverifikasi jawaban dengan menyelesaikannya sendiri, sehingga P ⊆ NP; apakah P = NP merupakan masalah terbuka paling terkenal dalam ilmu komputer.\n\nMasalah NP-complete adalah masalah di NP yang setiap masalah NP dapat direduksi kepadanya dalam waktu polinomial; contohnya SAT, clique, vertex cover, dan subset sum. Jika satu saja masalah NP-complete dapat diselesaikan dalam waktu polinomial, maka P = NP. NP-hard tidak harus berada di NP. Kesalahan umum adalah mengartikan NP sebagai not polynomial atau mengira semua masalah NP-complete pasti memerlukan waktu eksponensial. Pada soal OSN, pahami definisi lengkap, peran sertifikat, dan implikasi reduksi.",
      contohSoal: {
        soal:
          "Manakah pernyataan yang benar? (A) Semua masalah dalam NP terbukti tidak dapat diselesaikan dalam waktu polinomial. (B) Setiap masalah dalam P juga termasuk dalam NP. (C) NP adalah singkatan dari Not Polynomial. (D) Jika P = NP, maka semua masalah NP-complete berada dalam P.",
        jawaban: "B dan D benar",
        pembahasan:
          "B benar karena masalah yang dapat diselesaikan dalam waktu polinomial tentu dapat diverifikasi dalam waktu polinomial, sehingga P ⊆ NP. D benar karena masalah NP-complete adalah bagian dari NP; jika P = NP, setiap masalah NP dapat diselesaikan dalam waktu polinomial sehingga NP-complete juga berada di P. A salah karena belum diketahui apakah P = NP, jadi tidak ada bukti semua masalah NP memerlukan waktu superpolinomial, sedangkan C salah karena NP berarti nondeterministic polynomial time. Jebakan umum adalah mengira NP berarti masalah yang tidak dapat diselesaikan dalam waktu polinomial.",
      },
    },
  },
};
