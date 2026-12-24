/* Exam guides: format, scores, what to know, and the config for the mock test.
   sections: [name, what is asked, questions, minutes]
   mock.words: which words a question may use ({yct:n} = YCT level ≤ n, {hsk:n} = HSK 2.0 tag ≤ n, 7 = HSK 7–9)
   mock.stages: stages whose example sentences and dialogue lines may be used
   mock.parts: {sec, type, n}; types are built in app.js (l-judge, l-pic, l-mean, r-judge, r-pic, r-mean, r-sent, r-fill, w-order, w-hanzi)
   mock.plays: how often each recording may be played (2 unless given; HSK 4–6 play it once)
   note: a box above the format table
   mock.py: show pinyin on the paper (the real YCT 1–2 and HSK 1–2 papers print it) */
const SRC = {
  yct: ['chinesetest.cn — YCT (format dan tingkat)', 'https://www.chinesetest.cn/'],
  hsk: ['Wikipedia — Hanyu Shuiping Kaoshi', 'https://en.wikipedia.org/wiki/Hanyu_Shuiping_Kaoshi'],
  hsk3: ['Studycli — The New HSK (HSK 3.0)', 'https://www.studycli.org/hsk/the-new-hsk/'],
  ola: ['OLA China — HSK 3.0 mulai Desember 2026', 'https://olachina.org/hsk-3-0-exam-december-2026'],
  pass: ['HSK3Prep — format dan nilai lulus HSK 3.0', 'https://hsk3prep.com/hsk-3-0-exam-format/'],
  official: ['chinesetest.cn — situs resmi HSK', 'https://www.chinesetest.cn/']
};

/* ---------------- YCT: Youth Chinese Test, for pupils (SD–SMP) ---------------- */
exam({
  id: 'yct1', family: 'YCT', name: 'YCT 1', lv: 'var(--lv1)', words: '±80 kata', time: '±35 menit', score: '200 · lulus 120',
  who: 'Pelajar SD kelas awal yang baru mulai belajar (±1 semester, 1–2 jam per minggu).',
  learn: [['s0', 'Fondasi'], ['s1', 'Tahap 1 · pelajaran 1-1 sampai 1-6']],
  sections: [['Menyimak 听力', '4 bagian: mencocokkan gambar dengan kata, memilih gambar, menjawab pertanyaan pendek', 20, 15], ['Membaca 阅读', '3 bagian: mencocokkan kata dan gambar, kalimat dan gambar, pertanyaan dan jawaban', 15, 15]],
  cando: ['Mengenal kata sangat sederhana: angka, keluarga, warna, hewan, makanan', 'Memahami salam dan pertanyaan pendek tentang diri sendiri', 'Membaca kata sederhana dengan bantuan pinyin'],
  prep: ['Selesaikan Fondasi (nada, pinyin, angka)', 'Pelajari kata bertanda YCT 1 di Kamus', 'Latih soal gambar: dengarkan kata, tunjuk gambarnya', 'Kerjakan simulasi di bawah 2–3 kali'],
  mock: { words: { yct: 1 }, stages: ['s0', 's1'], py: true, minutes: 30, parts: [
    { sec: 'Menyimak', type: 'l-judge', n: 5 }, { sec: 'Menyimak', type: 'l-pic', n: 10 }, { sec: 'Menyimak', type: 'l-mean', n: 5 },
    { sec: 'Membaca', type: 'r-judge', n: 5 }, { sec: 'Membaca', type: 'r-pic', n: 5 }, { sec: 'Membaca', type: 'r-mean', n: 5 }] },
  src: [SRC.yct]
});
exam({
  id: 'yct2', family: 'YCT', name: 'YCT 2', lv: 'var(--lv1)', words: '±150 kata', time: '±50 menit', score: '200 · lulus 120',
  who: 'Pelajar SD yang sudah belajar ±1 tahun (2–3 jam per minggu).',
  learn: [['s1', 'Tahap 1 (lengkap)']],
  sections: [['Menyimak 听力', '4 bagian: gambar benar/salah, memilih gambar, dialog pendek, pertanyaan', 20, 20], ['Membaca 阅读', '4 bagian: kata–gambar, kalimat–gambar, pertanyaan–jawaban, isian', 20, 25]],
  cando: ['Memahami dan memakai kalimat sederhana tentang kegiatan sehari-hari', 'Menanyakan dan menjawab tentang waktu, tempat dan harga', 'Membaca kalimat pendek dengan pinyin'],
  prep: ['Selesaikan Tahap 1', 'Ulangi kartu hafalan setiap hari', 'Dengarkan dialog di setiap pelajaran tanpa melihat teks'],
  mock: { words: { yct: 2 }, stages: ['s0', 's1'], py: true, minutes: 40, parts: [
    { sec: 'Menyimak', type: 'l-judge', n: 5 }, { sec: 'Menyimak', type: 'l-pic', n: 5 }, { sec: 'Menyimak', type: 'l-mean', n: 10 },
    { sec: 'Membaca', type: 'r-pic', n: 5 }, { sec: 'Membaca', type: 'r-mean', n: 5 }, { sec: 'Membaca', type: 'r-sent', n: 5 }, { sec: 'Membaca', type: 'r-fill', n: 5 }] },
  src: [SRC.yct]
});
exam({
  id: 'yct3', family: 'YCT', name: 'YCT 3', lv: 'var(--lv2)', words: '±300 kata', time: '±60 menit', score: '200 · lulus 120',
  who: 'Pelajar SD kelas atas atau SMP yang sudah belajar ±2 tahun.',
  learn: [['s2', 'Tahap 2 (lengkap)']],
  sections: [['Menyimak 听力', '4 bagian (10, 10, 10, 5): gambar, dialog, pertanyaan tentang percakapan', 35, 25], ['Membaca 阅读', '4 bagian (5, 5, 5, 10): gambar, pasangan kalimat, isian, teks pendek', 25, 30]],
  cando: ['Berkomunikasi tentang sekolah, hobi, keluarga dan rencana', 'Memahami percakapan pendek tentang kehidupan sehari-hari', 'Membaca teks pendek tanpa bergantung penuh pada pinyin'],
  prep: ['Selesaikan Tahap 2', 'Latih membaca kalimat dengan pinyin disembunyikan (tombol “Pinyin”)', 'Kerjakan simulasi dengan timer'],
  mock: { words: { yct: 3 }, stages: ['s1', 's2'], py: false, minutes: 55, parts: [
    { sec: 'Menyimak', type: 'l-pic', n: 10 }, { sec: 'Menyimak', type: 'l-judge', n: 10 }, { sec: 'Menyimak', type: 'l-mean', n: 15 },
    { sec: 'Membaca', type: 'r-pic', n: 5 }, { sec: 'Membaca', type: 'r-mean', n: 5 }, { sec: 'Membaca', type: 'r-fill', n: 5 }, { sec: 'Membaca', type: 'r-sent', n: 10 }] },
  src: [SRC.yct]
});
exam({
  id: 'yct4', family: 'YCT', name: 'YCT 4', lv: 'var(--lv3)', words: '±600 kata', time: '85 menit', score: '300 · lulus 180',
  who: 'Pelajar SMP yang sudah belajar ±3 tahun. Level YCT tertinggi, mulai ada bagian <b>menulis</b>.',
  learn: [['s3', 'Tahap 3 (lengkap)']],
  sections: [['Menyimak 听力', 'Dialog dan monolog pendek, menjawab pertanyaan', 40, 30], ['Membaca 阅读', 'Isian, mencocokkan kalimat, memahami teks', 30, 30], ['Menulis 书写', 'Menyusun kata menjadi kalimat dan menulis hanzi', 10, 15]],
  cando: ['Bercerita dan menjelaskan pendapat dengan kalimat majemuk sederhana', 'Memahami teks pendek tentang sekolah, kesehatan, perjalanan', 'Menulis kalimat benar dan hanzi yang sering dipakai'],
  prep: ['Selesaikan Tahap 3', 'Latih menyusun kalimat (Latihan → Susun)', 'Latih menulis hanzi di pelajaran Fondasi 0-5 dan setiap kartu kata', 'Kerjakan simulasi dengan timer 85 menit'],
  mock: { words: { yct: 4 }, stages: ['s2', 's3'], py: false, minutes: 80, parts: [
    { sec: 'Menyimak', type: 'l-judge', n: 10 }, { sec: 'Menyimak', type: 'l-mean', n: 30 },
    { sec: 'Membaca', type: 'r-fill', n: 10 }, { sec: 'Membaca', type: 'r-mean', n: 10 }, { sec: 'Membaca', type: 'r-sent', n: 10 },
    { sec: 'Menulis', type: 'w-order', n: 5 }, { sec: 'Menulis', type: 'w-hanzi', n: 5 }] },
  src: [SRC.yct]
});
exam({
  id: 'yctk1', family: 'YCT Speaking', name: 'YCT Speaking Dasar', short: 'Bicara Dasar', lv: 'var(--lv2)', words: 'setara YCT 1–2', time: '19 menit (termasuk 7 menit persiapan)', score: '100 · lulus 60',
  who: 'Pelajar yang sudah bisa kalimat sederhana. Tes lisan di laboratorium bahasa: kamu menjawab ke mikrofon dan suaramu direkam.',
  learn: [['s1', 'Tahap 1'], ['bicara', 'Latihan Bicara · Dasar']], speak: 'dasar',
  sections: [['Bagian 1: Dengar & ulangi', 'Dengarkan kalimat pendek, lalu ulangi persis', 15, 5], ['Bagian 2: Dengar & jawab', 'Dengarkan pertanyaan, jawab dengan kalimat pendek', 5, 3], ['Bagian 3: Gambarkan gambar', 'Lihat gambar, ucapkan satu–dua kalimat', 5, 4]],
  cando: ['Mengucapkan kalimat pendek dengan nada yang jelas', 'Menjawab pertanyaan sederhana tentang diri sendiri', 'Menyebut apa yang terlihat di gambar: siapa, apa, di mana'],
  prep: ['Latih nada di Fondasi 0-1 dan 0-2', 'Buka <a href="#/bicara">Latihan Bicara</a> → Dasar, rekam dan dengarkan suaramu', 'Jawab dengan kalimat lengkap: 我是… / 他在… / 这是…'],
  src: [SRC.yct]
});
exam({
  id: 'yctk2', family: 'YCT Speaking', name: 'YCT Speaking Menengah', short: 'Bicara Menengah', lv: 'var(--lv3)', words: 'setara YCT 3–4', time: '21 menit (termasuk 10 menit persiapan)', score: '100 · lulus 60',
  who: 'Pelajar yang sudah bisa bercerita pendek dan menjawab dengan alasan.',
  learn: [['s3', 'Tahap 2–3'], ['bicara', 'Latihan Bicara · Menengah']], speak: 'menengah',
  sections: [['Bagian 1: Dengar & ulangi', 'Ulangi kalimat yang lebih panjang', 10, 4], ['Bagian 2: Gambarkan gambar', 'Ceritakan gambar dalam beberapa kalimat', 2, 4], ['Bagian 3: Jawab pertanyaan', 'Jawab pertanyaan terbuka dengan alasan (±1 menit)', 2, 3]],
  cando: ['Mengulang kalimat 10–15 karakter dengan lancar', 'Menceritakan gambar dengan urutan: 先…然后…最后…', 'Memberi pendapat dan alasan: 我觉得… 因为…'],
  prep: ['Selesaikan Tahap 2 dan 3', 'Buka <a href="#/bicara">Latihan Bicara</a> → Menengah', 'Siapkan kerangka jawaban 1 menit: jawaban → alasan → contoh → penutup'],
  src: [SRC.yct]
});

/* ---------------- HSK 2.0 (levels 1–6) ---------------- */
const OLD20 = BOX('key', 'Format lama', '<p>Sejak <b>13 Desember 2026</b>, ujian reguler HSK 1–6 memakai <a href="#/ujian/hsk30">format HSK 3.0</a>. Jadwal reguler format 2.0 yang terakhir dilaporkan 7 November 2026, dan sampai saat itu belum ada jadwal 2.0 untuk 2027. Nomor levelnya sama di kedua format, jadi periksa versi ujian di pendaftaranmu. Halaman ini tetap berguna sebagai tangga belajar dan untuk pusat ujian yang masih memakai format lama.</p>');
const HSKK = BOX('tip', 'Ujian lisan terpisah: HSKK', `<p>Di format HSK 2.0, ujian berbicara terpisah bernama <b>HSKK</b>: 初级 Dasar (setara HSK 1–2: ulangi 15 kalimat, jawab 10 pertanyaan, 2 pertanyaan terbuka), 中级 Menengah (HSK 3–4: ulangi 10 kalimat, gambarkan 2 gambar, 2 pertanyaan) dan 高级 Lanjut (HSK 5–6: ulangi 3 kalimat, membaca keras 1 teks, 2 pertanyaan). Di HSK 3.0, berbicara menjadi bagian wajib mulai level 3.</p>`);
exam({
  id: 'hsk1', family: 'HSK 2.0', note: OLD20, name: 'HSK 1', lv: 'var(--lv1)', words: '150 kata', time: '±40 menit', score: '200 · lulus 120',
  who: 'Pemula yang sudah belajar ±1 semester (±2–3 jam per minggu). Kertas ujian mencetak pinyin.',
  learn: [['s0', 'Fondasi'], ['s1', 'Tahap 1 (lengkap)']],
  sections: [['Menyimak 听力', '4 bagian × 5: kata–gambar benar/salah, memilih gambar, dialog–gambar, pertanyaan pendek', 20, 15], ['Membaca 阅读', '4 bagian × 5: kata–gambar, kalimat–gambar, pertanyaan–jawaban, isian', 20, 17]],
  cando: ['Memahami dan memakai kata serta kalimat yang sangat sederhana', 'Memperkenalkan diri, bertanya waktu, tempat, harga', 'Memenuhi kebutuhan komunikasi paling dasar'],
  prep: ['Selesaikan Fondasi dan Tahap 1; semua 150 kata HSK 1 ada di sana', 'Kartu hafalan: pastikan semua kata Tahap 1 sudah di kotak 3 ke atas', 'Kerjakan simulasi sampai skor ≥ 160'],
  extra: HSKK,
  mock: { words: { hsk: 1 }, stages: ['s0', 's1'], py: true, minutes: 35, parts: [
    { sec: 'Menyimak', type: 'l-judge', n: 5 }, { sec: 'Menyimak', type: 'l-pic', n: 5 }, { sec: 'Menyimak', type: 'l-mean', n: 10 },
    { sec: 'Membaca', type: 'r-judge', n: 5 }, { sec: 'Membaca', type: 'r-pic', n: 5 }, { sec: 'Membaca', type: 'r-sent', n: 5 }, { sec: 'Membaca', type: 'r-fill', n: 5 }] },
  src: [SRC.hsk, SRC.hsk3, SRC.official]
});
exam({
  id: 'hsk2', family: 'HSK 2.0', note: OLD20, name: 'HSK 2', lv: 'var(--lv2)', words: '300 kata', time: '±55 menit', score: '200 · lulus 120',
  who: 'Pelajar yang sudah belajar ±2 semester. Kertas ujian masih mencetak pinyin.',
  learn: [['s2', 'Tahap 2 (lengkap)']],
  sections: [['Menyimak 听力', '4 bagian (10, 10, 10, 5): kalimat–gambar, dialog–gambar, dialog pendek, dialog lebih panjang', 35, 25], ['Membaca 阅读', '4 bagian (5, 5, 5, 10): kalimat–gambar, isian, benar/salah, pasangan kalimat', 25, 22]],
  cando: ['Berkomunikasi sederhana dan langsung tentang hal sehari-hari', 'Memahami percakapan pendek tentang hal yang dikenal'],
  prep: ['Selesaikan Tahap 2; semua 300 kata HSK 1–2 ada di Tahap 1–2', 'Latih membedakan 了, 过, 着 dan kalimat 比', 'Kerjakan simulasi dengan timer'],
  extra: HSKK,
  mock: { words: { hsk: 2 }, stages: ['s1', 's2'], py: true, minutes: 50, parts: [
    { sec: 'Menyimak', type: 'l-judge', n: 10 }, { sec: 'Menyimak', type: 'l-pic', n: 10 }, { sec: 'Menyimak', type: 'l-mean', n: 15 },
    { sec: 'Membaca', type: 'r-pic', n: 5 }, { sec: 'Membaca', type: 'r-fill', n: 5 }, { sec: 'Membaca', type: 'r-sent', n: 15 }] },
  src: [SRC.hsk, SRC.hsk3, SRC.official]
});
exam({
  id: 'hsk3', family: 'HSK 2.0', note: OLD20, name: 'HSK 3', lv: 'var(--lv3)', words: '600 kata', time: '±90 menit', score: '300 · lulus 180',
  who: 'Pelajar yang sudah belajar ±3 semester. Tanpa pinyin; mulai ada bagian menulis.',
  learn: [['s3', 'Tahap 3 (lengkap)']],
  sections: [['Menyimak 听力', '4 bagian × 10: dialog–gambar, benar/salah, dialog pendek, dialog lebih panjang', 40, 35], ['Membaca 阅读', '3 bagian × 10: pasangan kalimat, isian, memahami teks pendek', 30, 30], ['Menulis 书写', '5 menyusun kalimat + 5 menulis hanzi dari pinyin', 10, 15]],
  cando: ['Berkomunikasi dalam kehidupan sehari-hari, sekolah dan pekerjaan', 'Menangani sebagian besar situasi perjalanan di Tiongkok'],
  prep: ['Selesaikan Tahap 3; semua 600 kata HSK 1–3 ada di Tahap 1–3', 'Latih menulis hanzi tangan (bagian menulis)', 'Pelajari kalimat 把, 被, 是…的 dan pelengkap hasil/arah/kemampuan', 'Kerjakan simulasi 90 menit'],
  extra: HSKK,
  mock: { words: { hsk: 3 }, stages: ['s2', 's3'], py: false, minutes: 85, parts: [
    { sec: 'Menyimak', type: 'l-pic', n: 10 }, { sec: 'Menyimak', type: 'l-judge', n: 10 }, { sec: 'Menyimak', type: 'l-mean', n: 20 },
    { sec: 'Membaca', type: 'r-sent', n: 10 }, { sec: 'Membaca', type: 'r-fill', n: 10 }, { sec: 'Membaca', type: 'r-mean', n: 10 },
    { sec: 'Menulis', type: 'w-order', n: 5 }, { sec: 'Menulis', type: 'w-hanzi', n: 5 }] },
  src: [SRC.hsk, SRC.hsk3, SRC.official]
});
exam({
  id: 'hsk4', family: 'HSK 2.0', note: OLD20, name: 'HSK 4', lv: 'var(--lv4)', words: '1.200 kata', time: '±105 menit', score: '300 · lulus 180',
  who: 'Pelajar menengah (±4 semester intensif). Sering menjadi syarat beasiswa dan kuliah berbahasa Mandarin di Tiongkok.',
  learn: [['s4', 'Tahap 4 · pelajaran dan panduan HSK 4']],
  sections: [['Menyimak 听力', '3 bagian: benar/salah (10), dialog pendek (15), dialog dan monolog panjang (20)', 45, 30], ['Membaca 阅读', '3 bagian: isian (10), mengurutkan 3 kalimat (10), memahami teks (20)', 40, 40], ['Menulis 书写', 'Menyusun kalimat (10) + menulis kalimat dari gambar dan kata (5)', 15, 25]],
  cando: ['Berdiskusi tentang berbagai topik dengan lancar', 'Berkomunikasi dengan penutur asli dengan cukup lancar'],
  prep: ['Ikuti rencana 6 bulan di Tahap 4', 'Kuasai pola kata penghubung (连…都, 无论…都, 即使…也, 只要…就)', 'Latih bagian mengurutkan kalimat: cari kata penghubung dan kata ganti'],
  extra: HSKK,
  mock: { words: { hsk: 4 }, stages: ['s3', 's4'], py: false, minutes: 50, short: true, plays: 1, parts: [
    { sec: 'Menyimak', type: 'l-mean', n: 15 }, { sec: 'Membaca', type: 'r-fill', n: 10 }, { sec: 'Membaca', type: 'r-mean', n: 10 }, { sec: 'Membaca', type: 'r-sent', n: 10 },
    { sec: 'Menulis', type: 'w-order', n: 5 }] },
  src: [SRC.hsk, SRC.hsk3, SRC.official]
});
exam({
  id: 'hsk5', family: 'HSK 2.0', note: OLD20, name: 'HSK 5', lv: 'var(--lv5)', words: '2.500 kata', time: '±125 menit', score: '300 · lulus 180',
  who: 'Pelajar menengah atas. Syarat umum program sarjana/magister berbahasa Mandarin.',
  learn: [['s5', 'Tahap 5 · pelajaran dan panduan HSK 5']],
  sections: [['Menyimak 听力', '2 bagian: dialog pendek (20), dialog dan monolog panjang (25)', 45, 30], ['Membaca 阅读', '3 bagian: isian dalam teks (15), memilih ringkasan (10), memahami teks panjang (20)', 45, 45], ['Menulis 书写', 'Menyusun kalimat (8) + 2 karangan ±80 karakter (dari kata dan dari gambar)', 10, 40]],
  cando: ['Membaca koran dan majalah, menonton film dan acara TV', 'Memberi pidato lengkap dalam bahasa Mandarin'],
  prep: ['Ikuti rencana di Tahap 5', 'Latih karangan 80 karakter setiap minggu', 'Latih membaca cepat: 45 soal dalam 45 menit'],
  extra: HSKK,
  mock: { words: { hsk: 5 }, stages: ['s4', 's5'], py: false, minutes: 40, short: true, plays: 1, parts: [
    { sec: 'Menyimak', type: 'l-mean', n: 10 }, { sec: 'Membaca', type: 'r-fill', n: 10 }, { sec: 'Membaca', type: 'r-mean', n: 15 }, { sec: 'Membaca', type: 'r-sent', n: 5 },
    { sec: 'Menulis', type: 'w-order', n: 5 }] },
  src: [SRC.hsk, SRC.hsk3, SRC.official]
});
exam({
  id: 'hsk6', family: 'HSK 2.0', note: OLD20, name: 'HSK 6', lv: 'var(--lv6)', words: '5.000+ kata', time: '±140 menit', score: '300 · lulus 180',
  who: 'Pelajar mahir. Level tertinggi HSK 2.0.',
  learn: [['s6', 'Tahap 6 · pelajaran dan panduan HSK 6']],
  sections: [['Menyimak 听力', '3 bagian: memilih kalimat yang sesuai (15), wawancara (15), monolog panjang (20)', 50, 35], ['Membaca 阅读', '4 bagian: kalimat salah 病句 (10), isian (10), kalimat dalam teks (10), memahami teks (20)', 50, 50], ['Menulis 书写', 'Meringkas 缩写: baca ±1.000 karakter (10 menit), tulis ringkasan ±400 karakter (35 menit)', 1, 45]],
  cando: ['Memahami informasi lisan dan tulisan dengan mudah', 'Mengungkapkan pendapat dengan lancar, lisan maupun tulis'],
  prep: ['Ikuti strategi di Tahap 6', 'Latih 病句: kolokasi, kata berlebih, bagian kalimat hilang', 'Latih 缩写 setiap minggu dengan batas waktu'],
  extra: HSKK,
  mock: { words: { hsk: 6 }, stages: ['s5', 's6'], py: false, minutes: 40, short: true, plays: 1, parts: [
    { sec: 'Menyimak', type: 'l-mean', n: 10 }, { sec: 'Membaca', type: 'r-fill', n: 10 }, { sec: 'Membaca', type: 'r-mean', n: 15 }, { sec: 'Membaca', type: 'r-sent', n: 5 },
    { sec: 'Menulis', type: 'w-order', n: 5 }] },
  src: [SRC.hsk, SRC.hsk3, SRC.official]
});

/* ---------------- HSK 3.0 (9 levels, from 13 Dec 2026) ---------------- */
exam({
  id: 'hsk30', family: 'HSK 3.0', name: 'HSK 3.0 · ringkasan', short: 'Ringkasan 3.0', lv: 'var(--lv8)', words: 'sampai ±11.000 kata', time: '40–210 menit', score: 'lihat di bawah',
  who: 'Format baru HSK dengan 9 level dalam 3 tahap: 初等 Dasar (1–3), 中等 Menengah (4–6), 高等 Lanjut (7–9). Ujian reguler level 1–6 dengan format ini dimulai <b>13 Desember 2026</b>.',
  info: true,
  html: () => `
<h3>Apa yang berubah dari HSK 2.0?</h3>
<ul><li><b>Lebih banyak kata per level.</b> HSK 3.0 level 1 sudah 300 kata (HSK 2.0 level 1 hanya 150).</li>
<li><b>Hanzi tulisan tangan diuji</b> mulai level 2, dengan daftar hanzi yang harus bisa ditulis.</li>
<li><b>Berbicara wajib</b> mulai level 3, bukan ujian terpisah lagi.</li>
<li><b>Level 7–9</b> baru: satu ujian, skornya menentukan level 7, 8 atau 9, dan ada bagian menerjemahkan.</li>
<li>Sertifikat HSK 2.0 tetap berlaku seperti biasa (umumnya diakui 2 tahun untuk pendaftaran kuliah).</li></ul>
<h3>Ukuran setiap level (silabus revisi 2025)</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Level</th><th>Kata (kumulatif)</th><th>Hanzi dikenali</th><th>Hanzi ditulis</th><th>Poin tata bahasa</th><th>Di Mandarin Ladder</th></tr></thead><tbody>
<tr><td>1</td><td>300</td><td>246</td><td>–</td><td>70</td><td>Tahap 1–2</td></tr>
<tr><td>2</td><td>500</td><td>371</td><td>100</td><td>148</td><td>Tahap 2–3</td></tr>
<tr><td>3</td><td>1.000</td><td>655</td><td>250</td><td>244</td><td>Tahap 3–4</td></tr>
<tr><td>4</td><td>2.000</td><td>1.096</td><td>400</td><td>339</td><td>Tahap 4–5</td></tr>
<tr><td>5</td><td>3.600</td><td>1.527</td><td>550</td><td>409</td><td>Tahap 5–6</td></tr>
<tr><td>6</td><td>5.400</td><td>1.940</td><td>700</td><td>459</td><td>Tahap 6</td></tr>
<tr><td>7–9</td><td>±11.000</td><td>3.088</td><td>1.200</td><td>593</td><td>Tahap 7</td></tr>
</tbody></table></div>
<h3>Format ujian per level</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Level</th><th>Menyimak</th><th>Membaca</th><th>Menulis</th><th>Berbicara</th><th>Menerjemahkan</th><th>Total ±</th></tr></thead><tbody>
<tr><td>1</td><td>20</td><td>20</td><td>–</td><td>–</td><td>–</td><td>40 soal · 40 mnt</td></tr>
<tr><td>2</td><td>25</td><td>25</td><td>10</td><td>–</td><td>–</td><td>60 soal · 60 mnt</td></tr>
<tr><td>3</td><td>30</td><td>30</td><td>10</td><td>15 butir</td><td>–</td><td>70 soal · 83 mnt</td></tr>
<tr><td>4</td><td>32</td><td>32</td><td>6</td><td>5</td><td>–</td><td>70 soal · 85 mnt</td></tr>
<tr><td>5</td><td>35</td><td>35</td><td>2</td><td>5</td><td>–</td><td>72 soal · 110 mnt</td></tr>
<tr><td>6</td><td>40</td><td>40</td><td>2</td><td>5</td><td>–</td><td>82 soal · 125 mnt</td></tr>
<tr><td>7–9</td><td>40</td><td>40</td><td>2</td><td>5</td><td>2</td><td>±91–98 soal · ±200–210 mnt</td></tr>
</tbody></table></div>
${BOX('tip', 'Catatan', '<p>Angka di atas dirangkum dari silabus 2025 dan sumber di bawah. <b>Nilai lulus</b> yang dilaporkan dari halaman level di chinesetest.cn per akhir November 2026: level 1 = 120 dari 200, level 2–4 = 180 dari 300, dan ujian berbicara level 3–6 = 60 dari 100. Untuk level 5 dan 6 (maksimal 300) belum tercantum nilai lulus, sedangkan di 7–9 skor menentukan levelmu; simulasi untuk level-level ini memakai patokan 60%. Sebelum mendaftar, selalu cek detail terbaru di situs resmi chinesetest.cn atau pusat ujian setempat.</p>')}`,
  src: [SRC.hsk, SRC.hsk3, SRC.pass, SRC.ola, SRC.official]
});
const STAGE_NAMES = Object.fromEntries(STAGES.map(s => [s.id, `Tahap ${s.no} · ${s.name}`]));
/* pass marks reported from chinesetest.cn at the end of November 2026; levels 5 and 6 list a maximum score but no pass mark */
const SCORE30 = { h31: '200 · lulus 120', h32: '300 · lulus 180', h33: '300 · lulus 180', h34: '300 · lulus 180', h35: '300 · batas lulus belum ada', h36: '300 · batas lulus belum ada', h379: 'menentukan level 7–9' };
const H30 = [
  ['h31', 'HSK 3.0 · 1', 'var(--lv1)', '300 kata', '±40 menit', [['Menyimak', 20, 12], ['Membaca', 20, 20]], 's2', { hsk: 2 }, ['s1', 's2'], [['l-pic', 5], ['l-judge', 5], ['l-mean', 10], ['r-pic', 5], ['r-mean', 5], ['r-sent', 10]]],
  ['h32', 'HSK 3.0 · 2', 'var(--lv2)', '500 kata', '±60 menit', [['Menyimak', 25, 20], ['Membaca', 25, 25], ['Menulis', 10, 15]], 's3', { hsk: 3 }, ['s2', 's3'], [['l-judge', 10], ['l-mean', 15], ['r-fill', 10], ['r-sent', 15], ['w-order', 5], ['w-hanzi', 5]]],
  ['h33', 'HSK 3.0 · 3', 'var(--lv3)', '1.000 kata', '±83 menit', [['Menyimak', 30, 25], ['Membaca', 30, 30], ['Menulis', 10, 15], ['Berbicara', 15, 15]], 's4', { hsk: 4 }, ['s3', 's4'], [['l-mean', 20], ['r-fill', 10], ['r-mean', 10], ['r-sent', 10], ['w-order', 5], ['w-hanzi', 5]]],
  ['h34', 'HSK 3.0 · 4', 'var(--lv4)', '2.000 kata', '±85 menit', [['Menyimak', 32, 25], ['Membaca', 32, 35], ['Menulis', 6, 15], ['Berbicara', 5, 10]], 's5', { hsk: 5 }, ['s4', 's5'], [['l-mean', 12], ['r-fill', 10], ['r-mean', 12], ['r-sent', 10], ['w-order', 6]]],
  ['h35', 'HSK 3.0 · 5', 'var(--lv5)', '3.600 kata', '±110 menit', [['Menyimak', 35, 30], ['Membaca', 35, 40], ['Menulis', 2, 25], ['Berbicara', 5, 15]], 's5', { hsk: 5 }, ['s5'], [['l-mean', 10], ['r-fill', 10], ['r-mean', 15], ['r-sent', 10]]],
  ['h36', 'HSK 3.0 · 6', 'var(--lv6)', '5.400 kata', '±125 menit', [['Menyimak', 40, 30], ['Membaca', 40, 45], ['Menulis', 2, 30], ['Berbicara', 5, 20]], 's6', { hsk: 6 }, ['s5', 's6'], [['l-mean', 10], ['r-fill', 10], ['r-mean', 15], ['r-sent', 10]]],
  ['h379', 'HSK 3.0 · 7–9', 'var(--lv7)', '±11.000 kata', '±210 menit', [['Menyimak', 40, 40], ['Membaca', 40, 60], ['Menulis', 2, 55], ['Menerjemahkan', 2, 30], ['Berbicara', 5, 25]], 's7', { hsk: 7 }, ['s6', 's7'], [['l-mean', 10], ['r-fill', 10], ['r-mean', 20], ['r-sent', 10]]]
];
H30.forEach(([id, name, lv, words, time, secs, st, w, stages, parts]) => exam({
  id, family: 'HSK 3.0', name, lv, words, time, score: SCORE30[id],
  who: `Lihat <a href="#/ujian/hsk30">ringkasan HSK 3.0</a> untuk ukuran level dan perbedaannya dengan HSK 2.0.${/^h3[3-6]$/.test(id) ? ' Berbicara dinilai terpisah: maksimal 100, lulus 60.' : ''}`,
  learn: [[st, STAGE_NAMES[st]]],
  sections: secs.map(([s, n, m]) => [s, '', n, m]),
  cando: [],
  prep: ['Pelajari tahap yang disarankan di atas', 'Untuk bagian berbicara, latih di <a href="#/bicara">Latihan Bicara</a>', 'Kerjakan simulasi ringkas di bawah'],
  mock: { words: w, stages, py: id === 'h31', minutes: 45, short: true, plays: /^h3[123]$/.test(id) ? 2 : 1, parts: parts.map(([type, n]) => ({ sec: type[0] === 'l' ? 'Menyimak' : type[0] === 'r' ? 'Membaca' : 'Menulis', type, n })) },
  src: [SRC.hsk3, SRC.pass, SRC.hsk, SRC.official]
}));
