# ⚡ INFORMATIKA QUEST: Selamatkan Server Nusantara!

Game web edukasi bertema cyberpunk-neon untuk siswa SMA Fase F (Informatika). Pemain berperan sebagai **Digital Hero** bersama maskot robot **Bit** untuk mengalahkan virus **Glitchzilla** di 4 zona inti Server Nusantara.

## 🚀 Cara Menjalankan
Proyek ini dibuat murni menggunakan HTML, CSS, dan JavaScript (vanilla) tanpa build step maupun dependensi eksternal:
1. Buka folder proyek `informatika-quest`.
2. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Firefox, atau Safari), **atau** jalankan server lokal sederhana seperti Live Server / `python -m http.server`.
3. Siap dimainkan di laptop, tablet, maupun HP!

## 📁 Struktur Proyek
```
informatika-quest/
├── index.html        # Halaman utama aplikasi
├── css/
│   └── style.css     # Desain cyberpunk-neon, animasi, responsif, mode terang/gelap
├── js/
│   ├── questions.js  # Bank soal (20 soal) & konfigurasi 4 zona
│   ├── audio.js      # Efek suara sintetis & musik chiptune (Web Audio API)
│   ├── game.js       # State management, mekanik combat, power-up, & localStorage
│   └── ui.js         # Render layar, maskot SVG "Bit", musuh SVG, & interaksi
└── README.md         # Dokumentasi proyek
```

## ✏️ Cara Menambah Soal Baru
Buka file `js/questions.js`, lalu tambahkan objek baru ke dalam array `BANK_SOAL`:
```javascript
{
  id: 21,
  zona: 1, // 1: Dasar Digital, 2: Logika Kode, 3: Data & AI, 4: Benteng Siber
  isBoss: false, // true jika soal khusus Boss Battle
  kategori: "Jaringan",
  pertanyaan: "Tulis pertanyaan di sini...",
  opsi: {
    A: "Pilihan A",
    B: "Pilihan B",
    C: "Pilihan C",
    D: "Pilihan D",
    E: "Pilihan E"
  },
  kunci: "A", // Huruf kunci jawaban yang benar (A-E)
  penjelasan: "Penjelasan singkat 2-3 kalimat kenapa jawaban tersebut benar."
}
```

## 🎮 Fitur Utama
- **4 Zona & Boss Battle**: Dasar Digital, Logika Kode, Data & AI, serta Benteng Siber (Glitchzilla).
- **Mekanik Game Lengkap**: 3 Nyawa, Timer 20 detik, Combo Multiplier hingga x5, dan 3 Power-Up (`50:50`, `Waktu Beku`, `Skip`).
- **Edukasi Aktif**: Panel **Penjelasan** muncul di setiap jawaban + fitur **Review Jawaban Salah** di akhir permainan.
- **Mode Bonus**: **Latihan Bebas** (tanpa timer & nyawa) dan **Duel Kilat** (10 soal acak dalam 90 detik).
- **Audio Sintetis**: Efek suara dan musik latar chiptune menggunakan Web Audio API dengan tombol Mute/Unmute.
- **Papan Peringkat & Progres**: Disimpan otomatis di `localStorage` browser.
