# Mandarin Ladder

Belajar bahasa Mandarin **dari nol sampai mahir**, langkah demi langkah, dalam bahasa Indonesia atau Inggris.
Satu halaman web statis (bisa dipasang sebagai aplikasi / PWA, dan tetap jalan offline setelah dibuka sekali).

- Bahasa Indonesia: <https://rendyhn.github.io/mandarinladder/>
- **English edition:** <https://rendyhn.github.io/mandarinladder/en/> – the complete course (lessons, guides, exams, mock tests, speaking practice) explained in English, with the sound lessons rewritten for English speakers. Switch languages with the EN/ID button in the top bar; progress and flashcards are shared.

## Isi

| Tahap | Isi | Setara ujian |
|---|---|---|
| 0 · Fondasi | Apa itu Mandarin, empat nada, inisial & final pinyin, perubahan nada, goresan & radikal hanzi, angka, cara belajar | – |
| 1 · Pemula | 12 pelajaran: salam, nama, keluarga, makan, waktu, belanja, tempat, sekolah, kerja, transportasi, hobi, cuaca | YCT 1–2, HSK 1, HSK 3.0 · 1 (sebagian) |
| 2 · Pemula lanjut | 12 pelajaran: rutinitas, arah, perjalanan, restoran, warna & pakaian, olahraga, 正在, 给, 比, 过/着, 因为/虽然 | YCT 3, HSK 2, HSK 3.0 · 1, YCT Speaking Dasar |
| 3 · Dasar mandiri | 15 pelajaran: penampilan, rumah & 把, kota & arah, belanja, kesehatan, sekolah, kantor, musim, perjalanan & 是…的, perasaan, bercerita, acara, kata penghubung, 被 & 地 | YCT 4, HSK 3, HSK 3.0 · 2, YCT Speaking Menengah |
| 4 · Menengah | 24 pelajaran (591 kata, lengkap): sifat orang, persahabatan, keluarga, melamar kerja, kantor, belanja, restoran, kesehatan, lalu lintas, perjalanan, rumah sewa, internet, belajar bahasa, kuliah, kenangan, alam, lingkungan, olahraga, seni, perasaan, masyarakat, pendapat, cita-cita, hari raya; setiap pelajaran punya bacaan pendek dengan pertanyaan. Ditambah panduan level | HSK 4, HSK 3.0 · 3–4 |
| 5 · Menengah atas | 50 pelajaran (1.300 kata, lengkap): kepribadian, keluarga, pernikahan, mode, rumah, dapur, menjamu tamu, rumah sakit, tubuh, gerakan, perasaan, pergaulan, waktu, kampus, menulis, pekerjaan, rapat, bisnis, uang, pabrik, komputer, media, sastra, sejarah, hari raya, cuaca, hewan, bencana, lalu lintas, olahraga, cita-cita, pemerintahan, hukum, sains, ukuran, perbandingan, debat, ekonomi, psikologi, relawan, desain, kebiasaan, masa muda, berita; bacaan lebih panjang dengan 4 pertanyaan. Ditambah panduan level | HSK 5, HSK 3.0 · 4–5 |
| 6 · Mahir | 50 pelajaran (2.500 kata, lengkap): contoh kalimat, dialog, dan bacaan (cerita klasik, sejarah, sains), ditambah panduan level | HSK 6 |
| 7 · Profesional | 14 dari 55 pelajaran (4.043 kata menurut tema), sisanya menyusul: contoh kalimat, dialog, dan bacaan (tokoh, sejarah, sastra, sains), ditambah panduan level | HSK 3.0 · 7–9 |

Setiap pelajaran berisi: tujuan, kosakata (hanzi, pinyin berwarna nada, arti, level YCT/HSK), tata bahasa dengan contoh, dialog, catatan budaya, dan latihan otomatis (arti, dengar, pinyin, gambar, menyusun kalimat, isian).

Fitur lain:

- **Ujian**: panduan format, jumlah kata, tips dan **simulasi bertimer** untuk YCT 1–4, YCT Speaking Dasar & Menengah, HSK 1–6 (2.0) dan HSK 3.0 level 1–6 serta 7–9.
- **Kartu hafalan** dengan pengulangan berjarak (kotak Leitner: 1, 3, 7, 16, 40 hari).
- **Kamus** semua kata, bisa dicari dengan hanzi, pinyin tanpa nada, atau arti.
- **Latihan berbicara**: dengar & ulangi, dengar & jawab, ceritakan gambar, jawab pertanyaan; rekam suaramu dan (di Chrome/Edge) dicocokkan otomatis.
- **Suara** memakai mesin suara Mandarin di perangkat (Web Speech API); **urutan goresan** memakai [Hanzi Writer](https://hanziwriter.org/).
- Mode malam, progres tersimpan di browser, cadangan/pulihkan progres.

Seluruh kosakata HSK 1–3 (600 kata) diajarkan di Tahap 1–3; `python build.py --check` memeriksa daftar ini, menghitung kata HSK 4 yang belum ada, pinyin setiap kata dan kalimat (jumlah suku kata = jumlah hanzi), serta kata yang terduplikasi.

## Menjalankan

```bash
python build.py            # periksa data dan tulis index.html (Indonesia), en/index.html (Inggris) dan sw.js
python i18n.py -l          # daftar teks yang belum punya terjemahan Inggris
python build.py --check    # hanya pemeriksaan data
python -m http.server 8000 # buka http://localhost:8000
```

Sumber ada di `src/` (`core.js`, `widgets.js`, `app.js`, `style.css`) dan `src/data/` (isi pelajaran, panduan ujian, latihan bicara). `build.py` menggabungkan semuanya menjadi satu `index.html`.

Edisi Inggris dibuat dari sumber yang sama: `src/en/<nama>.txt` berisi terjemahan setiap file data (kunci⇥Inggris), `src/en/ui.txt` teks tampilan, dan `src/en/foundation.js` pelajaran Fondasi yang ditulis ulang untuk penutur Inggris. `build.py` melaporkan teks yang belum diterjemahkan dan sisa bahasa Indonesia di halaman Inggris.

## Catatan

- Level YCT setiap kata diturunkan dari kesetaraan YCT ↔ HSK (YCT 2 ≈ HSK 1, YCT 3 ≈ HSK 2, YCT 4 ≈ HSK 3) dengan penyesuaian untuk kata anak-anak; daftar resmi YCT bisa sedikit berbeda.
- Kosakata HSK 1–6 (2.0) lengkap di pelajaran Tahap 1–6 (rencana kata: `tools/hsk5-plan.txt`, `tools/hsk6-plan.txt`). Tahap 7 (sedang diisi) mengajarkan 4.043 kata level 7–9 dari daftar standar 2021 (GF0025-2021) yang belum diajarkan di Tahap 1–6 (`tools/hsk7-plan.txt`); sebagian kata level 1–6 HSK 3.0 yang tidak ada di HSK 2.0 belum menjadi kata pelajaran.
- Format HSK 3.0 dirangkum dari silabus 2025 dan sumber publik (lihat halaman tiap ujian). Selalu cek situs resmi [chinesetest.cn](https://www.chinesetest.cn/) sebelum mendaftar.
- Konten disusun dengan bantuan AI dan belum ditinjau penuh oleh guru; laporkan kesalahan lewat issue.

## Lisensi

Kode: MIT (lihat `LICENSE`). Konten pelajaran: CC BY-NC 4.0 (lihat `LICENSE-CONTENT`).
