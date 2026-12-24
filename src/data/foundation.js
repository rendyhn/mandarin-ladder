/* Tahap 0 — Fondasi: before the first real lesson. Sound system, tones, characters, numbers, how to study. */
stage({
  id: 's0', no: 0, name: 'Fondasi', zh: '基础', lv: 'var(--lv0)',
  targets: ['Untuk semua', 'Wajib sebelum YCT/HSK'],
  blurb: 'Mulai dari nol mutlak: apa itu Mandarin, pinyin, empat nada, bunyi yang sulit bagi penutur Indonesia, cara hanzi dibentuk, angka, dan cara belajar yang efektif.',
  lessons: [
    {
      id: '0-1', title: 'Mengenal bahasa Mandarin', zh: '认识汉语',
      goals: ['Tahu apa itu Mandarin (普通话), hanzi dan pinyin', 'Tahu mengapa nada itu penting', 'Tahu urutan belajar di situs ini'],
      html: () => `
<h2>Bahasa apa yang sebenarnya kita pelajari?</h2>
<p>Yang biasa kita sebut "bahasa Mandarin" adalah bahasa Tionghoa standar, di Tiongkok disebut ${Z('普通话', 'Pǔtōnghuà')} ("bahasa umum") dan dalam ujian disebut ${Z('汉语', 'Hànyǔ')} ("bahasa Han"). Bahasa ini dipakai di Tiongkok, Taiwan dan Singapura, dan menjadi bahasa ujian YCT dan HSK. Bahasa Tionghoa lain seperti Hokkien, Kanton atau Hakka (yang banyak terdengar di Indonesia) <b>berbeda pengucapannya</b>; situs ini hanya mengajarkan Mandarin standar.</p>
${BOX('key', 'Tiga hal yang membentuk bahasa Mandarin', `<ol>
<li><b>Hanzi (汉字)</b>: tulisan Mandarin. Setiap karakter adalah satu suku kata dan biasanya punya makna sendiri, misalnya ${Z('人', 'rén')} = orang, ${Z('大', 'dà')} = besar.</li>
<li><b>Pinyin (拼音)</b>: cara menulis bunyi hanzi dengan huruf Latin. Pinyin adalah "jembatan" untuk pemula; tujuan akhirnya tetap membaca hanzi.</li>
<li><b>Nada (声调)</b>: tinggi-rendah suara pada setiap suku kata. Suku kata yang sama dengan nada berbeda = kata yang berbeda.</li></ol>`)}
<h3>Contoh: satu suku kata, empat arti</h3>
<p>Ketuk setiap kata untuk mendengar. Hurufnya sama, <i>ma</i>, tetapi nadanya berbeda:</p>
${EX(`妈|mā|ibu (nada 1: datar tinggi)
麻|má|rami (nada 2: naik)
马|mǎ|kuda (nada 3: turun lalu naik)
骂|mà|memarahi (nada 4: turun tajam)
吗|ma|partikel tanya (nada netral: pendek, ringan)`)}
<h3>Kabar baik untuk penutur bahasa Indonesia</h3>
<ul>
<li><b>Tidak ada perubahan bentuk kata.</b> Tidak ada konjugasi, jenis kelamin kata atau bentuk jamak yang rumit, sama seperti bahasa Indonesia: ${Z('我吃', 'wǒ chī')} = saya makan, ${Z('他吃', 'tā chī')} = dia makan.</li>
<li><b>Urutan dasar kalimat mirip:</b> Subjek + Predikat + Objek. ${Z('我喝水。', 'Wǒ hē shuǐ.')} = Saya minum air.</li>
<li><b>Waktu ditunjukkan dengan kata keterangan</b>, seperti "kemarin", "sudah", bukan dengan mengubah kata kerja.</li>
<li>Banyak kata Indonesia berasal dari bahasa Tionghoa (Hokkien): <i>teh, bakpao, cawan, loteng, gua (saya), lu (kamu)</i>. Pengucapan Mandarinnya berbeda, tapi akarnya sama.</li>
</ul>
<h3>Yang perlu perhatian khusus</h3>
<ul>
<li><b>Nada</b>: bahasa Indonesia tidak memakai nada untuk membedakan arti, jadi telinga perlu dilatih. Tahap ini menyediakan latihan dengar.</li>
<li><b>Bunyi yang tidak ada di bahasa Indonesia</b>: zh, ch, sh, r, x, q, ü, dan perbedaan b/p, d/t, g/k (hembusan udara).</li>
<li><b>Hanzi</b>: harus dihafal satu per satu, tetapi hanzi tersusun dari bagian-bagian (radikal) yang berulang, jadi makin lama makin mudah.</li>
<li><b>Urutan keterangan</b>: keterangan waktu dan tempat diletakkan <i>sebelum</i> kata kerja. ${Z('我在家吃饭。', 'Wǒ zài jiā chī fàn.')} = harfiah "Saya di rumah makan" (Saya makan di rumah).</li>
</ul>
<h3>Hanzi sederhana dan tradisional</h3>
<p>Ada dua bentuk hanzi. <b>Hanzi sederhana (简体字)</b> dipakai di Tiongkok daratan, Singapura, Malaysia, dan di ujian YCT/HSK. <b>Hanzi tradisional (繁體字)</b> dipakai di Taiwan dan Hong Kong. Situs ini memakai hanzi sederhana. Contoh: 学 (sederhana) = 學 (tradisional), artinya "belajar".</p>
<h3>Bagaimana situs ini disusun</h3>
<ol>
<li><b>Tahap 0 · Fondasi</b> (sekarang): bunyi, nada, hanzi, angka, cara belajar.</li>
<li><b>Tahap 1–3</b>: pelajaran bertahap dengan kosakata, tata bahasa, dialog dan latihan. Selesai Tahap 3, kosakata kamu setara HSK 3 / YCT 4 (600 kata).</li>
<li><b>Tahap 4</b> (HSK 4): pelajaran dengan bacaan pendek, ditambah panduan level.</li>
<li><b>Tahap 5</b> (HSK 5): 50 pelajaran dengan 1.300 kata baru dan bacaan lebih panjang. Selesai Tahap 5, kosakata kamu setara HSK 5 (2.500 kata).</li>
<li><b>Tahap 6</b> (HSK 6): 50 pelajaran dengan 2.500 kata baru; bacaannya banyak cerita klasik yang sering dirujuk dalam ujian. Selesai Tahap 6, kosakata kamu setara HSK 6 (5.000 kata).</li>
<li><b>Tahap 7</b> (HSK 7–9): 55 pelajaran dengan 4.043 kata baru yang disusun menurut tema, dari watak dan keluarga sampai hukum, sains dan sastra, ditambah panduan level.</li>
<li><b>Ujian</b>: penjelasan format dan simulasi YCT 1–4, YCT Speaking, HSK 1–6 dan HSK 3.0.</li>
</ol>
${BOX('tip', 'Saran', '<p>Jangan lompati Tahap 0, walaupun terasa lambat. Pengucapan dan nada yang benar sejak awal jauh lebih mudah daripada memperbaiki kebiasaan yang salah nanti.</p>')}
`,
      quiz: [
        { q: 'Bahasa yang diujikan di YCT dan HSK adalah…', o: ['Mandarin standar (普通话)', 'Hokkien', 'Kanton', 'Hakka'], a: 0, why: 'YCT dan HSK menguji bahasa Tionghoa standar, Putonghua.' },
        { q: 'Pinyin adalah…', o: ['Tulisan bunyi Mandarin dengan huruf Latin', 'Nama lain hanzi tradisional', 'Logat dari Beijing', 'Nama ujian bahasa'], a: 0, why: 'Pinyin menuliskan bunyi dengan huruf Latin, lengkap dengan tanda nada.' },
        { q: 'Dengarkan lalu pilih artinya.', say: '马', o: ['kuda (mǎ)', 'ibu (mā)', 'memarahi (mà)', 'rami (má)'], a: 0, why: '马 mǎ: nada 3, turun lalu naik.' },
        { q: 'Hanzi yang dipakai di ujian HSK adalah…', o: ['Hanzi sederhana (简体字)', 'Hanzi tradisional (繁體字)', 'Keduanya wajib', 'Tidak ada hanzi, hanya pinyin'], a: 0, why: 'HSK dan YCT memakai hanzi sederhana.' },
        { q: '“我在家吃饭” artinya…', o: ['Saya makan di rumah', 'Saya di rumah makan orang', 'Rumah saya makan', 'Saya memasak di rumah'], a: 0, why: 'Tempat (在家) diletakkan sebelum kata kerja (吃饭).' }
      ]
    },
    {
      id: '0-2', title: 'Empat nada dan nada netral', zh: '四个声调',
      goals: ['Mengucapkan nada 1, 2, 3, 4 dan nada netral', 'Mengenali nada saat mendengar', 'Membaca tanda nada dalam pinyin'],
      html: () => `
<p>Bayangkan suaramu punya skala 1 (paling rendah) sampai 5 (paling tinggi). Setiap nada adalah "gerakan" suara pada skala itu. Ketuk kartu untuk mendengar.</p>
${W('tones')}
${BOX('key', 'Cara membuat setiap nada', `<ul>
<li><b>Nada 1 ( ˉ )</b>, misalnya <i>mā</i>: tinggi dan datar, seperti menyanyi satu nada panjang "maaa", atau seperti dokter menyuruh "aaa".</li>
<li><b>Nada 2 ( ˊ )</b>, misalnya <i>má</i>: naik dari tengah ke atas, seperti bertanya kaget "Hah?" atau "Apa?".</li>
<li><b>Nada 3 ( ˇ )</b>, misalnya <i>mǎ</i>: turun ke paling rendah lalu sedikit naik, seperti "Hmm…" saat ragu. Dalam percakapan cepat sering hanya bagian rendahnya saja.</li>
<li><b>Nada 4 ( ˋ )</b>, misalnya <i>mà</i>: jatuh tajam dari atas ke bawah, seperti membentak "Tidak!" atau "Stop!".</li>
<li><b>Nada netral</b> (tanpa tanda), misalnya <i>ma</i>: pendek, ringan, tidak ditekan.</li>
</ul>`)}
<h3>Di mana tanda nada ditulis?</h3>
<p>Tanda nada diletakkan di atas huruf vokal: <b>a</b> atau <b>e</b> lebih dulu (hǎo, méi); pada <b>ou</b> di atas o (gǒu); selain itu di vokal terakhir (duì, liù, guó).</p>
<h3>Latih telinga: pasangan nada</h3>
<p>Kata Mandarin kebanyakan terdiri dari dua suku kata. Dengarkan kombinasi nada yang paling sering muncul:</p>
${EX(`中国|Zhōngguó|Tiongkok (1 + 2)
飞机|fēijī|pesawat (1 + 1)
老师|lǎoshī|guru (3 + 1)
学生|xuésheng|pelajar (2 + netral)
电视|diànshì|televisi (4 + 4)
你好|nǐ hǎo|halo (3 + 3, dibaca ní hǎo)
米饭|mǐfàn|nasi (3 + 4)
喝茶|hē chá|minum teh (1 + 2)`)}
${W('tonepairs')}
${BOX('tip', 'Latihan harian 3 menit', '<p>Ucapkan keras-keras: <b>mā má mǎ mà</b>, lalu <b>bā bá bǎ bà</b>, lalu <b>yī yí yǐ yì</b>. Gerakkan tangan mengikuti bentuk nada (datar, naik, turun-naik, turun). Rekam suaramu di halaman Latihan berbicara dan bandingkan.</p>')}
`,
      quizGen: 'tones'
    },
    {
      id: '0-3', title: 'Bunyi awal (inisial)', zh: '声母',
      goals: ['Mengucapkan 21 bunyi awal pinyin', 'Membedakan b/p, d/t, g/k (dengan dan tanpa hembusan)', 'Menguasai bunyi sulit: zh ch sh r, j q x, z c s'],
      html: () => `
<p>Suku kata Mandarin = <b>bunyi awal</b> (inisial) + <b>bunyi akhir</b> (final) + <b>nada</b>. Contoh: <i>m + ā = mā</i>. Ada 21 inisial. Banyak yang mirip bahasa Indonesia, tetapi beberapa <b>sangat berbeda</b>. Ketuk setiap kotak untuk mendengar contoh.</p>
${W('initials')}
${BOX('key', 'Rahasia b/p, d/t, g/k: hembusan udara', `<p>Dalam bahasa Indonesia, "b" dan "p" berbeda karena pita suara bergetar atau tidak. Dalam Mandarin, bedanya adalah <b>hembusan udara</b>:</p>
<ul><li><b>b, d, g</b> = seperti p, t, k Indonesia yang <i>lembut tanpa hembusan</i>.</li>
<li><b>p, t, k</b> = p, t, k dengan <i>hembusan kuat</i>. Coba pegang kertas tipis di depan mulut: kertas harus bergerak saat mengucap <i>pà</i>, tapi diam saat mengucap <i>bà</i>.</li></ul>
<p>Pasangan yang sama berlaku untuk <b>z/c</b>, <b>zh/ch</b> dan <b>j/q</b>.</p>`)}
<h3>Tiga kelompok yang sering tertukar</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kelompok</th><th>Posisi lidah</th><th>Kira-kira seperti</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>z c s</b></td><td>ujung lidah di belakang gigi atas</td><td>z = "ds", c = "ts" + hembusan, s = "s"</td><td>${Z('字', 'zì')} ${Z('菜', 'cài')} ${Z('四', 'sì')}</td></tr>
<tr><td><b>zh ch sh r</b></td><td>ujung lidah <b>ditekuk ke atas</b> ke langit-langit</td><td>zh = "j" berat, ch = "c" berat + hembusan, sh = "sy" berat, r = "r" tanpa getar</td><td>${Z('中', 'zhōng')} ${Z('吃', 'chī')} ${Z('是', 'shì')} ${Z('热', 'rè')}</td></tr>
<tr><td><b>j q x</b></td><td>ujung lidah di belakang gigi <b>bawah</b>, bibir tersenyum; selalu diikuti i atau ü</td><td>j = "j" tipis, q = "c" tipis + hembusan, x = "sy" tipis</td><td>${Z('鸡', 'jī')} ${Z('七', 'qī')} ${Z('西', 'xī')}</td></tr>
</tbody></table></div>
${BOX('tip', 'Jebakan huruf "i"', `<p>Setelah <b>z c s zh ch sh r</b>, huruf <b>i</b> <u>tidak</u> dibaca "i". Bunyinya hanya kelanjutan dengung dari konsonan itu. Jadi ${Z('四', 'sì')} bukan "si" seperti kata Indonesia "si", melainkan "sssz". Bandingkan ${Z('四', 'sì')} (empat) dengan ${Z('戏', 'xì')} (drama).</p>`)}
<h3>Bunyi h dan r</h3>
<ul><li><b>h</b> lebih "serak" daripada h Indonesia, diucapkan dari belakang mulut, mendekati "kh" yang lembut: ${Z('好', 'hǎo')}, ${Z('喝', 'hē')}.</li>
<li><b>r</b> tidak bergetar seperti "r" Indonesia. Tekuk lidah seperti untuk <i>sh</i>, lalu bersuara: ${Z('人', 'rén')}, ${Z('日', 'rì')}.</li></ul>
`,
      quizGen: 'initials'
    },
    {
      id: '0-4', title: 'Bunyi akhir (final) dan aturan ejaan', zh: '韵母',
      goals: ['Mengucapkan vokal a o e i u ü dan final gabungan', 'Membedakan -n dan -ng', 'Memahami ejaan y, w dan titik pada ü'],
      html: () => `
<p>Final adalah bagian suku kata setelah inisial. Ada 6 vokal dasar dan sekitar 30 gabungan. Ketuk untuk mendengar.</p>
${W('finals')}
${BOX('key', 'Bunyi yang tidak ada di bahasa Indonesia', `<ul>
<li><b>e</b>: bukan "e" seperti "enak". Mulai dari "ə" (seperti e pada "emas") tetapi tarik lidah ke belakang: ${Z('饿', 'è')}, ${Z('喝', 'hē')}.</li>
<li><b>ü</b>: ucapkan "i" sambil membulatkan bibir seperti mau bersiul: ${Z('鱼', 'yú')}, ${Z('女', 'nǚ')}.</li>
<li><b>-n</b> vs <b>-ng</b>: <i>-n</i> berakhir dengan ujung lidah di gigi atas, <i>-ng</i> berakhir di belakang mulut. ${Z('饭', 'fàn')} (nasi) ≠ ${Z('放', 'fàng')} (menaruh).</li>
<li><b>ian</b> dibaca "yen", bukan "yan": ${Z('天', 'tiān')}, ${Z('见', 'jiàn')}.</li>
<li><b>er</b>: "ar" dengan lidah ditekuk: ${Z('二', 'èr')}.</li>
</ul>`)}
<h3>Aturan ejaan yang perlu dihafal</h3>
<ol>
<li><b>y dan w</b> menggantikan i dan u di awal suku kata: i → <b>yi</b>, ia → <b>ya</b>, ie → <b>ye</b>, u → <b>wu</b>, uo → <b>wo</b>, ü → <b>yu</b>.</li>
<li><b>Titik ü hilang</b> setelah j, q, x dan y, tetapi bunyinya tetap ü: ${Z('去', 'qù')} (qü), ${Z('学', 'xué')} (xüé), ${Z('鱼', 'yú')} (yü). Setelah n dan l, titik tetap ditulis: ${Z('女', 'nǚ')} ≠ ${Z('努', 'nǔ')}.</li>
<li><b>Bentuk singkat</b>: iou → <b>iu</b> (${Z('六', 'liù')}), uei → <b>ui</b> (${Z('对', 'duì')}), uen → <b>un</b> (${Z('春', 'chūn')}). Bunyinya tetap ada "o"/"e" kecil di tengah.</li>
<li><b>Apostrof</b> memisahkan suku kata yang bisa salah baca: ${Z('西安', "Xī'ān")} (kota Xi'an, dua suku kata) ≠ ${Z('先', 'xiān')} (dulu, satu suku kata).</li>
</ol>
`,
      quizGen: 'finals'
    },
    {
      id: '0-5', title: 'Perubahan nada dan nada netral', zh: '变调',
      goals: ['Menerapkan perubahan nada 3 + 3', 'Mengucapkan 不 dan 一 dengan benar', 'Mengenali nada netral dan akhiran 儿'],
      html: () => `
<p>Dalam ucapan nyata, beberapa nada berubah supaya lebih mudah diucapkan. Kamus menulis nada aslinya, jadi aturan ini harus dihafal.</p>
<h3>1. Nada 3 + nada 3 → nada 2 + nada 3</h3>
<p>Jika dua nada 3 berurutan, yang pertama berubah menjadi nada 2. Tulisan tetap nada 3.</p>
${EX(`你好|nǐ hǎo → ní hǎo|halo
很好|hěn hǎo → hén hǎo|sangat baik
可以|kěyǐ → kéyǐ|boleh
水果|shuǐguǒ → shuíguǒ|buah`)}
<p>Nada 3 sebelum nada lain biasanya hanya diucapkan bagian rendahnya ("setengah nada 3"): ${Z('好吃', 'hǎochī')}, ${Z('老师', 'lǎoshī')}.</p>
<h3>2. 不 bù</h3>
<p>不 (tidak) bernada 4, tetapi menjadi <b>nada 2</b> bila diikuti nada 4. Di situs ini, seperti di buku HSK, pinyin kalimat sudah ditulis dengan nada yang diucapkan.</p>
${EX(`不是|bú shì|bukan
不要|bú yào|jangan / tidak mau
不好|bù hǎo|tidak baik
不来|bù lái|tidak datang`)}
<h3>3. 一 yī</h3>
<p>一 (satu) berubah mengikuti nada berikutnya:</p>
<ul><li>sebelum nada 4 → <b>yí</b>: ${Z('一个', 'yí ge')}, ${Z('一样', 'yíyàng')}</li>
<li>sebelum nada 1, 2, 3 → <b>yì</b>: ${Z('一天', 'yì tiān')}, ${Z('一年', 'yì nián')}, ${Z('一起', 'yìqǐ')}</li>
<li>tetap <b>yī</b> saat menghitung, di akhir kata, atau sebagai nomor urut: ${Z('一', 'yī')}, ${Z('十一', 'shíyī')}, ${Z('第一', 'dì-yī')}, ${Z('一月', 'yīyuè')}</li></ul>
<h3>4. Nada netral</h3>
<p>Beberapa suku kata diucapkan pendek dan ringan tanpa nada: partikel (${Z('吗', 'ma')} ${Z('呢', 'ne')} ${Z('的', 'de')} ${Z('了', 'le')}), akhiran ${Z('们', 'men')}, dan suku kata kedua pada kata berulang.</p>
${EX(`妈妈|māma|ibu
爸爸|bàba|ayah
谢谢|xièxie|terima kasih
朋友|péngyou|teman
我们|wǒmen|kami / kita`)}
<h3>5. Akhiran 儿 (er)</h3>
<p>Di Beijing dan Tiongkok utara, banyak kata diberi akhiran <b>-r</b> (ditulis 儿). Di selatan dan di Indonesia orang lebih sering tidak memakainya. Keduanya benar.</p>
${EX(`哪儿|nǎr|di mana (= 哪里 nǎlǐ)
这儿|zhèr|di sini (= 这里 zhèlǐ)
一点儿|yìdiǎnr|sedikit`)}
`,
      quiz: [
        { q: '你好 diucapkan…', say: '你好', o: ['ní hǎo', 'nǐ hǎo', 'nǐ háo', 'nì hǎo'], a: 0, why: 'Nada 3 + nada 3: nada 3 pertama berubah menjadi nada 2.' },
        { q: '不是 (bukan) diucapkan…', say: '不是', o: ['bú shì', 'bù shì', 'bǔ shì', 'bū shì'], a: 0, why: '不 sebelum nada 4 berubah menjadi nada 2.' },
        { q: '一天 (satu hari) diucapkan…', say: '一天', o: ['yì tiān', 'yī tiān', 'yí tiān', 'yǐ tiān'], a: 0, why: '一 sebelum nada 1 diucapkan nada 4 (yì).' },
        { q: '一个 (satu buah) diucapkan…', say: '一个', o: ['yí ge', 'yì ge', 'yī ge', 'yǐ ge'], a: 0, why: '个 aslinya nada 4 (gè), jadi 一 menjadi nada 2.' },
        { q: 'Mana yang memakai nada netral pada suku kata kedua?', o: ['谢谢 xièxie', '中国 Zhōngguó', '电视 diànshì', '飞机 fēijī'], a: 0, why: 'Kata berulang seperti 谢谢, 妈妈, 爸爸 memakai nada netral pada suku kata kedua.' },
        { q: '第一 (yang pertama) diucapkan…', o: ['dì-yī', 'dì-yí', 'dì-yì', 'dí-yī'], a: 0, why: 'Sebagai nomor urut, 一 tetap yī.' }
      ]
    },
    {
      id: '0-6', title: 'Mengenal hanzi: goresan, urutan, radikal', zh: '认识汉字',
      goals: ['Mengenal 8 goresan dasar', 'Menerapkan aturan urutan goresan', 'Memakai radikal untuk menebak makna'],
      html: () => `
<p>Hanzi tampak rumit, tetapi semuanya dibangun dari <b>goresan</b> (笔画) yang sedikit jumlahnya, dan banyak hanzi tersusun dari <b>komponen</b> yang berulang.</p>
<h3>Delapan goresan dasar</h3>
${W('strokes')}
<h3>Tujuh aturan urutan goresan (笔顺)</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Aturan</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Horizontal dulu, lalu vertikal (先横后竖)</td><td>${Z('十')}</td></tr>
<tr><td>Ke kiri bawah (撇) dulu, lalu ke kanan bawah (捺)</td><td>${Z('人')} ${Z('八')}</td></tr>
<tr><td>Dari atas ke bawah (从上到下)</td><td>${Z('三')}</td></tr>
<tr><td>Dari kiri ke kanan (从左到右)</td><td>${Z('明')} ${Z('你')}</td></tr>
<tr><td>Dari luar ke dalam (从外到内)</td><td>${Z('月')} ${Z('同')}</td></tr>
<tr><td>Isi dulu, baru tutup (先里头后封口)</td><td>${Z('日')} ${Z('国')}</td></tr>
<tr><td>Tengah dulu, lalu kedua sisi (先中间后两边)</td><td>${Z('小')} ${Z('水')}</td></tr>
</tbody></table></div>
<p>Coba sendiri: pilih hanzi, tonton animasinya, lalu tulis dengan jari atau mouse di kotak.</p>
${W('writer', 'data-c="人大口中日月水火木好"')}
<h3>Radikal: kunci untuk menebak makna</h3>
<p>Sebagian besar hanzi terdiri dari <b>bagian makna</b> (radikal) dan <b>bagian bunyi</b>. Contoh: ${Z('妈', 'mā')} = 女 (perempuan, makna) + 马 (mǎ, bunyi). Mengenal 20 radikal di bawah ini sudah sangat membantu.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Radikal</th><th>Makna</th><th>Contoh</th></tr></thead><tbody>
${[['亻 (人)', 'orang', '你 他 们 住'], ['口', 'mulut', '吃 喝 叫 吗'], ['女', 'perempuan', '妈 她 好 姐'], ['木', 'pohon, kayu', '树 椅 桌 杯'], ['氵(水)', 'air', '河 汤 洗 游'], ['灬 (火)', 'api, panas', '热 点 照 熊'], ['忄/心', 'hati, perasaan', '忙 快 想 意'], ['扌(手)', 'tangan', '打 找 拿 把'], ['日', 'matahari, hari', '明 时 早 晚'], ['月', 'bulan; tubuh', '朋 服 脸 腿'], ['讠(言)', 'kata, bicara', '说 话 语 谁'], ['钅(金)', 'logam', '钱 铅 银 错'], ['艹', 'rumput, tanaman', '草 花 茶 菜'], ['宀', 'atap, rumah', '家 字 安 室'], ['门', 'pintu', '们 问 间 闻'], ['饣(食)', 'makanan', '饭 饿 饱 馆'], ['纟(丝)', 'benang', '红 绿 给 经'], ['辶', 'berjalan', '这 进 远 近'], ['⻊(足)', 'kaki', '跑 跳 踢 路'], ['目', 'mata', '看 眼 睛 睡']].map(r => `<tr><td class="zh" style="font-size:1.3rem">${r[0]}</td><td>${r[1]}</td><td>${r[2].split(' ').map(c => Z(c)).join(' ')}</td></tr>`).join('')}
</tbody></table></div>
<h3>Empat bentuk susunan hanzi</h3>
<ul><li><b>Tunggal</b>: ${Z('人')} ${Z('大')} ${Z('中')}</li><li><b>Kiri-kanan</b>: ${Z('明')} = 日 + 月, ${Z('你')} = 亻 + 尔</li><li><b>Atas-bawah</b>: ${Z('字')} = 宀 + 子, ${Z('爸')} = 父 + 巴</li><li><b>Mengelilingi</b>: ${Z('国')} = 囗 + 玉, ${Z('问')} = 门 + 口</li></ul>
${BOX('tip', 'Cara menghafal hanzi', '<ol><li>Pelajari hanzi <b>di dalam kata</b>, bukan sendirian: 学 lebih mudah diingat lewat 学生, 学校, 学习.</li><li>Buat cerita dari komponennya: 好 = 女 (perempuan) + 子 (anak) → "ibu dan anak = baik".</li><li>Tulis 3–5 kali dengan urutan goresan yang benar sambil mengucapkan bunyinya.</li><li>Ulangi dengan kartu hafalan: besok, 3 hari lagi, seminggu lagi.</li></ol>')}
`,
      quiz: [
        { q: 'Goresan pertama pada 十 adalah…', o: ['horizontal (横)', 'vertikal (竖)', 'titik (点)', 'kait (钩)'], a: 0, why: 'Aturan: horizontal dulu, lalu vertikal.' },
        { q: 'Radikal 氵 berhubungan dengan…', o: ['air', 'api', 'tangan', 'orang'], a: 0, why: '氵 adalah bentuk 水 (air) di sisi kiri, misalnya 河 (sungai), 洗 (mencuci).' },
        { q: '妈 terdiri dari 女 + 马. Bagian mana yang memberi bunyi?', o: ['马 (mǎ)', '女 (nǚ)', 'keduanya', 'tidak ada'], a: 0, why: '马 mǎ memberi bunyi "ma"; 女 memberi makna "perempuan".' },
        { q: 'Pada 国, kapan goresan penutup bawah ditulis?', o: ['paling akhir', 'paling awal', 'setelah goresan kiri', 'tidak ada aturan'], a: 0, why: 'Isi dulu, baru tutup: bingkai bawah ditulis terakhir.' },
        { q: 'Radikal 扌 berarti…', o: ['tangan', 'kaki', 'mata', 'hati'], a: 0, why: '扌 = 手 (tangan): 打 (memukul), 找 (mencari), 拿 (mengambil).' },
        { q: 'Hanzi dengan radikal 讠 biasanya berhubungan dengan…', o: ['bicara / kata', 'logam', 'makanan', 'pintu'], a: 0, why: '讠 = 言 (kata), misalnya 说 (berbicara), 话 (perkataan).' }
      ]
    },
    {
      id: '0-7', title: 'Angka 0 sampai 10.000', zh: '数字',
      goals: ['Menghitung 0–99 dan ratusan', 'Membedakan 二 dan 两', 'Membaca nomor telepon dan tahun'],
      words: `
一|yī|satu|1 y1|1️⃣
二|èr|dua|1 y1|2️⃣
三|sān|tiga|1 y1|3️⃣
四|sì|empat|1 y1|4️⃣
五|wǔ|lima|1 y1|5️⃣
六|liù|enam|1 y1|6️⃣
七|qī|tujuh|1 y1|7️⃣
八|bā|delapan|1 y1|8️⃣
九|jiǔ|sembilan|1 y1|9️⃣
十|shí|sepuluh|1 y1|🔟
零|líng|nol|2
两|liǎng|dua (untuk jumlah)|2
百|bǎi|ratus|2 y2
千|qiān|ribu|2
万|wàn|sepuluh ribu|3`,
      html: () => `
<p>Angka Mandarin sangat teratur. Cukup hafal 0–10, sisanya tinggal digabung. Ketuk angka untuk mendengar.</p>
${W('numbers')}
<h3>11 sampai 99: seperti menyusun balok</h3>
${EX(`十一|shíyī|11 (sepuluh-satu)
十五|shíwǔ|15
二十|èrshí|20 (dua-sepuluh)
二十一|èrshíyī|21
四十八|sìshíbā|48
九十九|jiǔshíjiǔ|99`)}
<h3>Ratusan, ribuan, puluhan ribu</h3>
${EX(`一百|yìbǎi|100
一百零五|yìbǎi líng wǔ|105 (nol di tengah dibaca 零)
三百二十|sānbǎi èrshí|320
一千|yìqiān|1.000
一万|yíwàn|10.000 (Mandarin punya satuan 万 = sepuluh ribu)
十万|shíwàn|100.000`)}
${BOX('key', '二 èr atau 两 liǎng?', `<ul><li><b>二</b> untuk menghitung, angka dalam bilangan, nomor urut, tanggal: ${Z('二', 'èr')}, ${Z('十二', 'shí\'èr')}, ${Z('二月', 'èryuè')} (Februari), ${Z('第二', 'dì-èr')}.</li>
<li><b>两</b> untuk "dua buah/dua orang" di depan kata satuan: ${Z('两个人', 'liǎng ge rén')} (dua orang), ${Z('两点', 'liǎng diǎn')} (jam dua).</li></ul>`)}
<h3>Nomor telepon, kamar, dan tahun</h3>
<p>Dibaca angka per angka. Angka 1 sering dibaca <b>yāo</b> agar tidak tertukar dengan 七 qī.</p>
${EX(`我的电话是一三八…|wǒ de diànhuà shì yāo sān bā…|nomor telepon saya 138…
二〇二六年|èr líng èr liù nián|tahun 2026
三零五房间|sān líng wǔ fángjiān|kamar 305`)}
${BOX('id', 'Budaya', '<p>Angka <b>8 (八 bā)</b> dianggap membawa keberuntungan karena bunyinya mirip 发 (fā, makmur). Angka <b>4 (四 sì)</b> dihindari karena mirip 死 (sǐ, mati). Orang Tionghoa juga punya isyarat tangan untuk angka 6–10, misalnya 6 = jempol dan kelingking.</p>')}
`,
      quizGen: 'numbers'
    },
    {
      id: '0-8', title: 'Cara belajar dan peta ujian', zh: '怎么学',
      goals: ['Punya rutinitas belajar harian', 'Bisa mengetik hanzi dengan pinyin', 'Memilih jalur: YCT atau HSK'],
      html: () => `
<h2>Rutinitas 30 menit sehari</h2>
<p>Belajar sedikit tetapi <b>setiap hari</b> jauh lebih efektif daripada 3 jam sekali seminggu. Contoh rutinitas:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Menit</th><th>Kegiatan</th><th>Di situs ini</th></tr></thead><tbody>
<tr><td>5</td><td>Ulangi kata lama</td><td><a href="#/kartu">Kartu hafalan</a></td></tr>
<tr><td>10</td><td>Pelajaran baru: dengar dulu, lalu baca pinyin, lalu lihat hanzi</td><td>Tab <i>Pelajaran</i></td></tr>
<tr><td>5</td><td>Tirukan audio keras-keras (<i>shadowing</i>)</td><td>Tombol speaker dan <a href="#/bicara">Latihan berbicara</a></td></tr>
<tr><td>5</td><td>Tulis 3–5 hanzi baru</td><td>Di kertas, mengikuti aturan urutan goresan di <a href="#/l/0-6">pelajaran 0-6</a></td></tr>
<tr><td>5</td><td>Kuis</td><td>Tab <i>Latihan</i> (lulus ≥ 80%)</td></tr>
</tbody></table></div>
<h3>Tujuh kebiasaan pembelajar yang berhasil</h3>
<ol>
<li><b>Ucapkan dengan suara keras.</b> Membaca dalam hati tidak melatih mulut dan nada.</li>
<li><b>Hafal dalam kalimat</b>, bukan kata lepas. ${Z('我喜欢喝茶。', 'Wǒ xǐhuan hē chá.')} lebih berguna daripada 喜欢 saja.</li>
<li><b>Jangan terlalu lama hanya memakai pinyin.</b> Mulai kenali hanzi sejak Tahap 1. Di halaman pelajaran ada tombol untuk menyembunyikan pinyin.</li>
<li><b>Ulangi tepat waktu.</b> Kartu hafalan di situs ini otomatis menjadwalkan pengulangan (besok, 3 hari, seminggu, dst.).</li>
<li><b>Dengarkan setiap hari</b>: lagu, video anak, drama dengan subtitel. Telinga yang terbiasa membuat nada lebih mudah.</li>
<li><b>Jangan takut salah.</b> Orang Tionghoa umumnya sangat senang mendengar orang asing mencoba berbahasa Mandarin.</li>
<li><b>Punya target ujian.</b> Target YCT/HSK dengan tanggal yang jelas membuat belajar lebih teratur.</li>
</ol>
<h2>Mengetik hanzi dengan pinyin</h2>
<p>Hanzi diketik dengan mengetik pinyin (tanpa nada), lalu memilih hanzi yang muncul. Pasang keyboard ini sekarang:</p>
<ul>
<li><b>Android (Gboard):</b> Setelan → Bahasa → Tambahkan keyboard → <i>Mandarin (Sederhana)</i> → Pinyin.</li>
<li><b>iPhone/iPad:</b> Pengaturan → Umum → Papan Ketik → Tambah Papan Ketik Baru → <i>Mandarin (Sederhana)</i> → Pinyin – QWERTY.</li>
<li><b>Windows:</b> Settings → Time &amp; language → Language &amp; region → Add a language → <i>Chinese (Simplified, China)</i>. Ganti keyboard dengan Win + Spasi.</li>
<li><b>Mac:</b> System Settings → Keyboard → Input Sources → + → <i>Chinese, Simplified</i> → Pinyin – Simplified.</li>
</ul>
<p>Contoh: ketik <code>nihao</code> → pilih 你好.</p>
<h2>Peta ujian: YCT atau HSK?</h2>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tahap di situs ini</th><th>Kosakata</th><th>YCT (pelajar SD–SMP)</th><th>HSK 2.0</th><th>HSK 3.0 (baru)</th></tr></thead><tbody>
<tr><td>Tahap 1</td><td>±150</td><td>YCT 1 (80) → YCT 2 (150)</td><td>HSK 1</td><td rowspan="2">HSK 1 (300)</td></tr>
<tr><td>Tahap 2</td><td>±300</td><td>YCT 3</td><td>HSK 2</td></tr>
<tr><td>Tahap 3</td><td>±600</td><td>YCT 4 (+ YCT Speaking menengah)</td><td>HSK 3</td><td>HSK 2 (500) → menuju HSK 3 (1000)</td></tr>
<tr><td>Tahap 4</td><td>±1.200</td><td>–</td><td>HSK 4</td><td>HSK 3–4</td></tr>
<tr><td>Tahap 5</td><td>±2.500</td><td>–</td><td>HSK 5</td><td>HSK 4–5</td></tr>
<tr><td>Tahap 6</td><td>±5.000</td><td>–</td><td>HSK 6</td><td>HSK 6</td></tr>
<tr><td>Tahap 7</td><td>±11.000</td><td>–</td><td>–</td><td>HSK 7–9</td></tr>
</tbody></table></div>
<ul>
<li><b>Anak SD–SMP:</b> YCT 1 → 2 → 3 → 4, ditambah YCT Speaking Dasar (setelah YCT 2) dan Menengah (setelah YCT 4). Setelah YCT 4, lanjut ke HSK 3/4.</li>
<li><b>Remaja dan dewasa:</b> langsung HSK. Untuk kuliah di Tiongkok biasanya diminta HSK 4 atau 5. Mulai 13 Desember 2026, ujian HSK 1–6 reguler memakai format baru (HSK 3.0); lihat halaman <a href="#/ujian">Ujian</a>.</li>
<li>Jalurnya tetap sama: <b>Fondasi → Tahap 1 → Tahap 2 → Tahap 3 → …</b>. Ujian hanyalah "pos pemeriksaan" di sepanjang tangga.</li>
</ul>
${BOX('tip', 'Berapa lama?', '<p>Perkiraan untuk 30–45 menit per hari: Tahap 1 ≈ 1–2 bulan, Tahap 2 ≈ 2 bulan, Tahap 3 ≈ 3–4 bulan, HSK 4 ≈ 6–9 bulan berikutnya. Setiap orang berbeda; yang penting konsisten.</p>')}
`,
      quiz: [
        { q: 'Cara belajar yang paling efektif adalah…', o: ['Sedikit tetapi setiap hari', '3 jam sekali seminggu', 'Hanya membaca pinyin', 'Hanya menonton film'], a: 0, why: 'Pengulangan rutin membuat ingatan bertahan lama.' },
        { q: 'Untuk mengetik 你好 di keyboard pinyin, kamu mengetik…', o: ['nihao', 'ni3hao3', '你好', 'nǐhǎo dengan tanda nada'], a: 0, why: 'Keyboard pinyin cukup diketik tanpa nada, lalu pilih hanzi.' },
        { q: 'Ujian untuk pelajar SD–SMP adalah…', o: ['YCT', 'HSK 7–9', 'HSKK Tinggi', 'TOEFL'], a: 0, why: 'YCT (Youth Chinese Test) dirancang untuk pelajar sekolah.' },
        { q: 'Selesai Tahap 3, kosakatamu kira-kira setara…', o: ['HSK 3 / YCT 4', 'HSK 6', 'HSK 1', 'HSK 7–9'], a: 0, why: 'Tahap 3 mencakup 600 kata, setara HSK 3 (2.0) dan YCT 4.' }
      ]
    }
  ]
});
