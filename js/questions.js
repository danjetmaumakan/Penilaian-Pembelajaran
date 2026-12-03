/**
 * Bank Soal & Data Zona untuk "INFORMATIKA QUEST: Selamatkan Server Nusantara!"
 *
 * Cara menambah soal baru:
 * Tambahkan objek baru ke array `BANK_SOAL` dengan format:
 * {
 *   id: 21,
 *   zona: 1, // 1: Dasar Digital, 2: Logika Kode, 3: Data & AI, 4: Benteng Siber
 *   isBoss: false, // true jika soal khusus Boss Battle
 *   kategori: "Dasar",
 *   pertanyaan: "Teks pertanyaan...",
 *   opsi: {
 *     A: "Pilihan A",
 *     B: "Pilihan B",
 *     C: "Pilihan C",
 *     D: "Pilihan D",
 *     E: "Pilihan E"
 *   },
 *   kunci: "A", // Huruf kunci jawaban yang benar (A-E)
 *   penjelasan: "Penjelasan singkat 2-3 kalimat kenapa jawaban tersebut benar."
 * }
 */

const DATA_ZONA = [
  {
    id: 1,
    nama: "Zona Dasar Digital",
    subjudul: "Fondasi Informatika, Internet & Jaringan",
    deskripsi: "Pulihkan node jaringan utama Server Nusantara yang diserang oleh packet-corruptor!",
    tema: "zona-1",
    warnaAksen: "#00f5d4",
    ikon: "🌐",
    musuhNormal: {
      nama: "Ping-Worm",
      tipe: "worm",
      hp: 4
    },
    boss: {
      nama: "Packet-Kraken",
      gelar: "Penghancur Jalur Jaringan",
      tipe: "kraken",
      hp: 1
    }
  },
  {
    id: 2,
    nama: "Zona Logika Kode",
    subjudul: "Algoritma, Dekomposisi & Pemrograman",
    deskripsi: "Perbaiki alur logika dan sintaks yang diacak-acak oleh bug pemrograman!",
    tema: "zona-2",
    warnaAksen: "#9b5de5",
    ikon: "⚡",
    musuhNormal: {
      nama: "Syntax-Gremlin",
      tipe: "gremlin",
      hp: 4
    },
    boss: {
      nama: "Infinite-Loopron",
      gelar: "Penguasa Perulangan Tanpa Akhir",
      tipe: "loopron",
      hp: 1
    }
  },
  {
    id: 3,
    nama: "Zona Data & AI",
    subjudul: "Basis Data, Analisis Data, AI & Cloud",
    deskripsi: "Lindungi gudang data dan model kecerdasan buatan dari korupsi memori!",
    tema: "zona-3",
    warnaAksen: "#00bbf9",
    ikon: "🧠",
    musuhNormal: {
      nama: "Data-Leech",
      tipe: "leech",
      hp: 4
    },
    boss: {
      nama: "Overfit-Overlord",
      gelar: "Mutasi AI Pemakan Data",
      tipe: "overlord",
      hp: 1
    }
  },
  {
    id: 4,
    nama: "Zona Benteng Siber",
    subjudul: "Keamanan Siber, Etika & Pengembangan Aplikasi",
    deskripsi: "Hadapi inti serangan Glitchzilla di benteng terakhir Server Nusantara!",
    tema: "zona-4",
    warnaAksen: "#f15bb5",
    ikon: "🛡️",
    musuhNormal: {
      nama: "Trojan-Drone",
      tipe: "drone",
      hp: 4
    },
    boss: {
      nama: "Glitchzilla",
      gelar: "Raja Virus Server Nusantara",
      tipe: "glitchzilla",
      hp: 1
    }
  }
];

const BANK_SOAL = [
  // ==========================================
  // ZONA 1: ZONA DASAR DIGITAL (4 Normal + 1 Boss)
  // ==========================================
  {
    id: 1,
    zona: 1,
    isBoss: false,
    kategori: "Dasar",
    pertanyaan: "Apa yang dimaksud dengan informatika?",
    opsi: {
      A: "Ilmu yang mempelajari tentang komputer dan teknologi informasi",
      B: "Ilmu yang mempelajari tentang tanaman dan hewan",
      C: "Ilmu yang mempelajari tentang sejarah manusia",
      D: "Ilmu yang mempelajari tentang politik dan ekonomi",
      E: "Ilmu yang mempelajari tentang fisika dan matematika"
    },
    kunci: "A",
    penjelasan: "Informatika adalah bidang ilmu yang mempelajari perancangan, pengolahan, dan pemanfaatan sistem komputasi serta teknologi informasi. Ilmu ini mencakup cara berpikir komputasional untuk menyelesaikan berbagai masalah di dunia nyata."
  },
  {
    id: 3,
    zona: 1,
    isBoss: false,
    kategori: "Dasar",
    pertanyaan: "Apa yang dimaksud dengan berpikir kritis dalam konteks informatika?",
    opsi: {
      A: "Kemampuan untuk menghasilkan uang dari internet",
      B: "Kemampuan untuk mengambil keputusan yang baik dengan menggunakan data dan informasi yang tersedia",
      C: "Kemampuan untuk mempercepat koneksi internet",
      D: "Kemampuan untuk memanipulasi data dengan mudah",
      E: "Kemampuan untuk menggunakan komputer dengan efektif"
    },
    kunci: "B",
    penjelasan: "Berpikir kritis di bidang informatika berarti mengevaluasi fakta, data, dan informasi secara objektif sebelum menarik kesimpulan. Dengan begitu, kita tidak mudah termakan hoaks dan bisa mengambil keputusan yang tepat."
  },
  {
    id: 5,
    zona: 1,
    isBoss: false,
    kategori: "Jaringan",
    pertanyaan: "Apa yang dimaksud dengan jaringan komputer?",
    opsi: {
      A: "Kumpulan tanaman dan hewan di sebuah hutan",
      B: "Kumpulan manusia yang tinggal di lingkungan yang sama",
      C: "Kumpulan komputer yang terhubung satu sama lain",
      D: "Kumpulan orang yang memiliki hobi yang sama",
      E: "Kumpulan orang yang memiliki ciri fisik yang sama"
    },
    kunci: "C",
    penjelasan: "Jaringan komputer adalah dua atau lebih perangkat komputasi yang saling terhubung melalui media kabel maupun nirkabel. Koneksi ini memungkinkan perangkat saling bertukar data, berbagi file, dan memakai sumber daya bersama."
  },
  {
    id: 6,
    zona: 1,
    isBoss: false,
    kategori: "Jaringan",
    pertanyaan: "Apa yang dimaksud dengan internet?",
    opsi: {
      A: "Kumpulan tanaman dan hewan di sebuah hutan",
      B: "Kumpulan manusia yang tinggal di lingkungan yang sama",
      C: "Jaringan komputer global yang terhubung seluruh dunia",
      D: "Kumpulan orang yang memiliki hobi yang sama",
      E: "Kumpulan orang yang memiliki ciri fisik yang sama"
    },
    kunci: "C",
    penjelasan: "Internet merupakan jaringan komunikasi raksasa yang menghubungkan miliaran komputer dan perangkat di seluruh dunia. Melalui protokol standar seperti TCP/IP, informasi bisa dikirim antarnegara dalam hitungan milidetik."
  },
  {
    id: 14,
    zona: 1,
    isBoss: true,
    kategori: "Jaringan",
    pertanyaan: "Apa yang dimaksud dengan IP Address?",
    opsi: {
      A: "Nama situs web yang diakses pengguna",
      B: "Kecepatan transfer data pada jaringan",
      C: "Program pengaman jaringan komputer",
      D: "Alamat unik yang mengidentifikasi perangkat dalam jaringan",
      E: "Kabel penghubung antarperangkat jaringan"
    },
    kunci: "D",
    penjelasan: "IP Address (Internet Protocol Address) berfungsi seperti alamat rumah bagi setiap perangkat di dalam jaringan. Alamat unik ini memastikan paket data yang dikirim sampai ke perangkat tujuan yang tepat."
  },

  // ==========================================
  // ZONA 2: ZONA LOGIKA KODE (4 Normal + 1 Boss)
  // ==========================================
  {
    id: 11,
    zona: 2,
    isBoss: false,
    kategori: "Algoritma",
    pertanyaan: "Apa yang dimaksud dengan algoritma?",
    opsi: {
      A: "Bahasa pemrograman tingkat tinggi",
      B: "Urutan langkah logis dan sistematis untuk menyelesaikan suatu masalah",
      C: "Program yang dijalankan oleh komputer",
      D: "Perangkat keras untuk memproses data",
      E: "Kumpulan data yang tersimpan di komputer"
    },
    kunci: "B",
    penjelasan: "Algoritma adalah rangkaian instruksi yang disusun secara logis, jelas, dan berurutan untuk memecahkan masalah. Sebelum menulis kode program, programmer merancang algoritma agar komputer tahu langkah apa yang harus dijalankan."
  },
  {
    id: 13,
    zona: 2,
    isBoss: false,
    kategori: "Algoritma",
    pertanyaan: "Apa yang dimaksud dengan dekomposisi dalam berpikir komputasional?",
    opsi: {
      A: "Memecah masalah besar menjadi bagian-bagian yang lebih kecil",
      B: "Mengenali pola pada suatu masalah",
      C: "Mengabaikan detail yang tidak penting",
      D: "Menyusun langkah penyelesaian masalah",
      E: "Menggabungkan beberapa program menjadi satu"
    },
    kunci: "A",
    penjelasan: "Dekomposisi adalah teknik memecah masalah kompleks menjadi sub-masalah kecil yang lebih mudah dikelola. Dengan cara ini, tim developer bisa menyelesaikan tiap bagian satu per satu tanpa kewalahan."
  },
  {
    id: 17,
    zona: 2,
    isBoss: false,
    kategori: "Pemrograman",
    pertanyaan: "Apa fungsi dari variabel dalam pemrograman?",
    opsi: {
      A: "Menampilkan hasil program ke layar",
      B: "Menyimpan data sementara yang nilainya dapat berubah selama program berjalan",
      C: "Menghubungkan program dengan internet",
      D: "Memperbaiki kesalahan pada kode program",
      E: "Menjalankan perintah secara berulang"
    },
    kunci: "B",
    penjelasan: "Variabel ibarat kotak berlabel di memori komputer yang dipakai untuk menyimpan nilai, seperti skor pemain atau nama pengguna. Nilai di dalam variabel ini dapat dibaca dan diperbarui kapan saja saat program berjalan."
  },
  {
    id: 18,
    zona: 2,
    isBoss: false,
    kategori: "Pemrograman",
    pertanyaan: "Apa yang dimaksud dengan perulangan (looping) dalam pemrograman?",
    opsi: {
      A: "Perintah untuk menghentikan program",
      B: "Perintah untuk menyimpan data ke dalam file",
      C: "Pernyataan untuk memilih satu dari dua kondisi",
      D: "Struktur untuk menjalankan sekelompok perintah secara berulang selama kondisi terpenuhi",
      E: "Perintah untuk menghapus variabel"
    },
    kunci: "D",
    penjelasan: "Perulangan (looping) memungkinkan program mengeksekusi blok kode yang sama berkali-kali secara otomatis. Ini sangat menghemat waktu dan baris kode dibanding mengetik perintah yang sama secara manual."
  },
  {
    id: 2,
    zona: 2,
    isBoss: true,
    kategori: "Algoritma",
    pertanyaan: "Apa yang dimaksud dengan strategi algoritmik?",
    opsi: {
      A: "Cara untuk merancang dan menyelesaikan masalah dengan menggunakan algoritma",
      B: "Cara untuk menggunakan komputer dengan efektif",
      C: "Cara untuk memanipulasi data dengan mudah",
      D: "Cara untuk menghasilkan uang dari internet",
      E: "Cara untuk mempercepat koneksi internet"
    },
    kunci: "A",
    penjelasan: "Strategi algoritmik adalah pendekatan terstruktur dalam memilih dan merancang algoritma terbaik untuk suatu tantangan. Contohnya meliputi strategi greedy, divide and conquer, maupun pemrograman dinamis agar solusi lebih efisien."
  },

  // ==========================================
  // ZONA 3: ZONA DATA & AI (4 Normal + 1 Boss)
  // ==========================================
  {
    id: 12,
    zona: 3,
    isBoss: false,
    kategori: "Data",
    pertanyaan: "Apa yang dimaksud dengan basis data (database)?",
    opsi: {
      A: "Kumpulan program untuk mengedit gambar",
      B: "Perangkat keras untuk menyimpan data",
      C: "Kumpulan data terstruktur yang disimpan dan dikelola secara sistematis",
      D: "Jaringan komputer yang menghubungkan banyak pengguna",
      E: "Aplikasi untuk menjelajah internet"
    },
    kunci: "C",
    penjelasan: "Basis data (database) menyimpan data secara terorganisir dalam tabel, dokumen, atau struktur tertentu. Pengelolaan yang sistematis membuat pencarian, pembaruan, dan pengamanan data menjadi jauh lebih cepat dan akurat."
  },
  {
    id: 8,
    zona: 3,
    isBoss: false,
    kategori: "Data",
    pertanyaan: 'Apa yang dimaksud dengan proyek analisis data: "Hutanku Dulu, Kini, dan yang Akan Datang"?',
    opsi: {
      A: "Proyek yang bertujuan untuk menganalisis data tentang perubahan hutan",
      B: "Proyek yang bertujuan untuk menganalisis data tentang sejarah manusia",
      C: "Proyek yang bertujuan untuk menganalisis data tentang hewan dan tumbuhan",
      D: "Proyek yang bertujuan untuk menganalisis data tentang politik dan ekonomi",
      E: "Proyek yang bertujuan untuk menganalisis data tentang alam semesta"
    },
    kunci: "A",
    penjelasan: "Proyek analisis data tersebut memanfaatkan data historis dan terkini untuk mengamati perubahan tutupan atau kondisi hutan dari waktu ke waktu. Hasil analisisnya membantu memprediksi tren di masa depan dan mendukung pelestarian lingkungan."
  },
  {
    id: 16,
    zona: 3,
    isBoss: false,
    kategori: "AI",
    pertanyaan: "Apa yang dimaksud dengan kecerdasan artifisial (AI)?",
    opsi: {
      A: "Mesin yang hanya dapat menyimpan data dalam jumlah besar",
      B: "Program yang hanya menjalankan perintah tanpa dapat beradaptasi",
      C: "Teknologi yang memungkinkan komputer meniru kemampuan manusia seperti belajar dan mengambil keputusan",
      D: "Perangkat keras dengan kecepatan prosesor tinggi",
      E: "Sistem jaringan yang menghubungkan seluruh dunia"
    },
    kunci: "C",
    penjelasan: "Kecerdasan artifisial (AI) membuat sistem komputer mampu mengenali pola, belajar dari data, dan mengambil keputusan layaknya kecerdasan manusia. Teknologi ini dipakai di asisten virtual, rekomendasi konten, hingga diagnosis medis."
  },
  {
    id: 7,
    zona: 3,
    isBoss: false,
    kategori: "AI",
    pertanyaan: "Apa yang dimaksud dengan library kecerdasan artifisial?",
    opsi: {
      A: "Kumpulan buku tentang kecerdasan buatan",
      B: "Kumpulan kode program yang digunakan untuk membangun aplikasi kecerdasan buatan",
      C: "Kumpulan program komputer yang digunakan untuk memanipulasi data",
      D: "Kumpulan situs web yang menyediakan layanan kecerdasan buatan",
      E: "Kumpulan algoritma yang digunakan untuk membangun aplikasi kecerdasan buatan"
    },
    kunci: "B",
    penjelasan: "Library AI adalah pustaka berisi kumpulan kode siap pakai (seperti TensorFlow, PyTorch, atau scikit-learn) untuk membangun model kecerdasan buatan. Developer tidak perlu menulis rumus matematika rumit dari nol karena fungsinya sudah tersedia."
  },
  {
    id: 19,
    zona: 3,
    isBoss: true,
    kategori: "Cloud",
    pertanyaan: "Apa yang dimaksud dengan cloud computing?",
    opsi: {
      A: "Penyimpanan data hanya pada flash disk",
      B: "Layanan komputasi dan penyimpanan melalui internet tanpa harus bergantung pada perangkat lokal",
      C: "Jaringan komputer yang terbatas di satu ruangan",
      D: "Program untuk memprediksi cuaca",
      E: "Perangkat keras untuk mempercepat prosesor"
    },
    kunci: "B",
    penjelasan: "Cloud computing memungkinkan pengguna mengakses server, penyimpanan data, hingga perangkat lunak secara langsung lewat internet. Dengan layanan awan, kapasitas komputasi bisa diperbesar dengan fleksibel tanpa membeli perangkat keras fisik sendiri."
  },

  // ==========================================
  // ZONA 4: ZONA BENTENG SIBER (4 Normal + 1 Boss)
  // ==========================================
  {
    id: 4,
    zona: 4,
    isBoss: false,
    kategori: "Etika",
    pertanyaan: "Apa yang menjadi dampak positif dari perkembangan teknologi informatika?",
    opsi: {
      A: "Memperburuk kualitas hidup manusia",
      B: "Meningkatkan kesenjangan sosial dan ekonomi",
      C: "Meningkatkan diskriminasi dan stereotip",
      D: "Memudahkan akses informasi dan komunikasi",
      E: "Memperkuat konflik sosial"
    },
    kunci: "D",
    penjelasan: "Salah satu dampak positif terbesar informatika adalah kemudahan mengakses ilmu pengetahuan dan berkomunikasi jarak jauh secara instan. Hal ini mendorong kolaborasi global, pendidikan terbuka, serta efisiensi layanan publik."
  },
  {
    id: 9,
    zona: 4,
    isBoss: false,
    kategori: "Aplikasi",
    pertanyaan: "Apa yang menjadi tujuan dari pengembangan aplikasi mobile?",
    opsi: {
      A: "Meningkatkan penghasilan perusahaan pengembang aplikasi",
      B: "Meningkatkan popularitas merek perusahaan",
      C: "Memperkuat dominasi perusahaan di pasar aplikasi mobile",
      D: "Menjaga keamanan data pengguna aplikasi",
      E: "Membuat aplikasi yang mudah digunakan dan bermanfaat bagi penggunanya"
    },
    kunci: "E",
    penjelasan: "Tujuan utama pengembangan aplikasi mobile adalah menghadirkan solusi digital yang intuitif, nyaman dipakai, dan benar-benar membantu kebutuhan pengguna sehari-hari. Ketika pengguna terbantu, barulah nilai bisnis dan kepercayaan ikut tumbuh."
  },
  {
    id: 10,
    zona: 4,
    isBoss: false,
    kategori: "Pemrograman",
    pertanyaan: "Apa yang dimaksud dengan debugging dalam pemrograman?",
    opsi: {
      A: "Proses merancang dan mengembangkan kode program",
      B: "Proses mengidentifikasi dan memperbaiki kesalahan dalam kode program",
      C: "Proses memanipulasi data dalam kode program",
      D: "Proses menghasilkan uang dari kode program",
      E: "Proses mempercepat koneksi internet dalam kode program"
    },
    kunci: "B",
    penjelasan: "Debugging adalah langkah mencari penyebab error atau perilaku aneh (bug) di dalam aplikasi lalu memperbaikinya. Proses ini sangat penting sebelum aplikasi dirilis agar sistem berjalan stabil dan aman bagi pengguna."
  },
  {
    id: 20,
    zona: 4,
    isBoss: false,
    kategori: "Etika",
    pertanyaan: "Apa yang dimaksud dengan etika dalam menggunakan teknologi informasi?",
    opsi: {
      A: "Aturan untuk menghasilkan keuntungan sebesar-besarnya",
      B: "Cara menggunakan teknologi dengan bertanggung jawab, menghormati hak orang lain, dan mematuhi aturan",
      C: "Kemampuan mengakses data milik orang lain",
      D: "Teknik membuat program tanpa batasan",
      E: "Cara menyebarkan informasi tanpa memeriksa kebenarannya"
    },
    kunci: "B",
    penjelasan: "Etika digital menuntun kita agar menggunakan teknologi secara bijak, tidak melakukan plagiarisme, menjaga privasi orang lain, serta menjauhi ujaran kebencian. Sikap bertanggung jawab ini menciptakan ruang siber yang aman bagi semua orang."
  },
  {
    id: 15,
    zona: 4,
    isBoss: true,
    kategori: "Keamanan",
    pertanyaan: "Apa yang dimaksud dengan phishing?",
    opsi: {
      A: "Teknik menipu pengguna agar memberikan data pribadi melalui pesan atau situs palsu",
      B: "Program yang mempercepat koneksi internet",
      C: "Proses mencadangkan data secara berkala",
      D: "Teknik mengompres ukuran file",
      E: "Aplikasi untuk memindai virus"
    },
    kunci: "A",
    penjelasan: "Phishing adalah serangan siber berupa penyamaran sebagai pihak tepercaya (misalnya bank atau layanan resmi) untuk mencuri kata sandi, PIN, atau data pribadi korban. Selalu periksa alamat URL dan jangan sembarangan mengeklik tautan mencurigakan!"
  }
];
