/* Tahap 1 — Pemula: HSK 1 (2.0) / YCT 1–2. About 150 words. */
stage({
  id: 's1', no: 1, name: 'Pemula', zh: '入门', lv: 'var(--lv1)',
  targets: ['YCT 1', 'YCT 2', 'HSK 1', 'HSK 3.0 · 1 (bagian 1)'],
  blurb: 'Salam, nama, keluarga, makanan, waktu, belanja, tempat, sekolah dan cuaca. Kalimat pendek yang langsung bisa dipakai.',
  lessons: [
    {
      id: '1-1', title: 'Halo! Salam pertama', zh: '你好！',
      goals: ['Menyapa, berterima kasih dan minta maaf', 'Membuat kalimat “A adalah B” dengan 是', 'Bertanya ya/tidak dengan 吗 dan menyangkal dengan 不'],
      words: `
你|nǐ|kamu|1 y1|👉
好|hǎo|baik, bagus|1 y1|👍
我|wǒ|saya, aku|1 y1|🙋
他|tā|dia (laki-laki)|1 y1|👨
她|tā|dia (perempuan)|1 y1|👩
是|shì|adalah; ya|1 y1
不|bù|tidak|1 y1|🙅
吗|ma|(partikel tanya ya/tidak)|1 y1
老师|lǎoshī|guru|1 y1|👩‍🏫
学生|xuésheng|pelajar, murid|1 y1|🧑‍🎓
谢谢|xièxie|terima kasih|1 y1|🙏
不客气|bú kèqi|sama-sama|1 y1
再见|zàijiàn|sampai jumpa|1 y1|👋
对不起|duìbuqǐ|maaf|1 y1
没关系|méi guānxi|tidak apa-apa|1 y1
请|qǐng|silakan; tolong (sopan); mentraktir|1`,
      grammar: [
        { t: 'Kalimat “adalah”: A 是 B', zh: '是', p: 'Pola <span class="pattern">A + 是 + B</span> menghubungkan dua kata benda: “A adalah B”. Kata kerja tidak berubah untuk “saya/kamu/dia”.',
          ex: `我是学生。|Wǒ shì xuésheng.|Saya pelajar.
她是老师。|Tā shì lǎoshī.|Dia (perempuan) guru.
他是我老师。|Tā shì wǒ lǎoshī.|Dia guru saya.` },
        { t: 'Pertanyaan ya/tidak dengan 吗', zh: '吗', p: 'Tambahkan <b>吗</b> di akhir kalimat pernyataan, maka jadilah pertanyaan. Jawab dengan mengulang kata kerjanya: <b>是</b> (ya) / <b>不是</b> (bukan).',
          ex: `你是学生吗？|Nǐ shì xuésheng ma?|Kamu pelajar?
是，我是学生。|Shì, wǒ shì xuésheng.|Ya, saya pelajar.
她是老师吗？|Tā shì lǎoshī ma?|Apakah dia guru?` },
        { t: 'Menyangkal dengan 不', zh: '不', p: '<b>不</b> diletakkan <i>sebelum</i> kata kerja atau kata sifat. Ingat: 不 sebelum nada 4 diucapkan <b>bú</b> (不是 bú shì).',
          ex: `我不是老师。|Wǒ bú shì lǎoshī.|Saya bukan guru.
他不是学生。|Tā bú shì xuésheng.|Dia bukan pelajar.` }
      ],
      dialogs: [
        { title: 'Di kelas', lines: `
A|你好！|Nǐ hǎo!|Halo!
B|你好！|Nǐ hǎo!|Halo!
A|你是学生吗？|Nǐ shì xuésheng ma?|Kamu pelajar?
B|是，我是学生。你是老师吗？|Shì, wǒ shì xuésheng. Nǐ shì lǎoshī ma?|Ya, saya pelajar. Kamu guru?
A|不是，我不是老师，我是学生。|Bú shì, wǒ bú shì lǎoshī, wǒ shì xuésheng.|Bukan, saya bukan guru, saya pelajar.` },
        { title: 'Terima kasih dan maaf', lines: `
A|谢谢！|Xièxie!|Terima kasih!
B|不客气。|Bú kèqi.|Sama-sama.
A|对不起！|Duìbuqǐ!|Maaf!
B|没关系。|Méi guānxi.|Tidak apa-apa.
A|老师，再见！|Lǎoshī, zàijiàn!|Sampai jumpa, Pak/Bu Guru!
B|再见！|Zàijiàn!|Sampai jumpa!` }
      ],
      note: `<p><b>他 dan 她</b> sama-sama dibaca <i>tā</i>. Bedanya hanya tulisan: 他 untuk laki-laki (radikal 亻 orang), 她 untuk perempuan (radikal 女).</p>
<p><b>Menyapa guru:</b> murid di Tiongkok menyapa guru dengan <b>老师好！</b> (Lǎoshī hǎo!), bukan 你好. Nama guru diletakkan di depan: 王老师 = Guru Wang.</p>
<p><b>你好吗？</b> memang benar secara tata bahasa, tetapi jarang dipakai sebagai salam sehari-hari. Cukup 你好！</p>`
    },
    {
      id: '1-2', title: 'Nama dan asal negara', zh: '你叫什么名字？',
      goals: ['Menanyakan dan menyebut nama', 'Menyebut asal negara', 'Memakai 呢, 也 dan 很'],
      words: `
叫|jiào|bernama; memanggil|1 y1|📢
什么|shénme|apa|1 y1|❓
名字|míngzi|nama|1 y1|🏷️
人|rén|orang|1 y1|🧑
中国|Zhōngguó|Tiongkok, Cina|1 y1|🇨🇳
印度尼西亚|Yìndùníxīyà|Indonesia|x|🇮🇩
哪|nǎ|yang mana|1 y1
呢|ne|(partikel: “kalau …?”)|1
认识|rènshi|kenal, mengenal|1 y1|🤝
高兴|gāoxìng|senang|1 y1|😊
很|hěn|sangat|1 y1
也|yě|juga|2 y1
我们|wǒmen|kami, kita|1 y1|👫
同学|tóngxué|teman sekelas|1 y1
朋友|péngyou|teman|1 y1|🧑‍🤝‍🧑`,
      grammar: [
        { t: 'Menyebut nama dengan 叫', zh: '叫', p: '<span class="pattern">我叫 + nama</span> = Nama saya …. Untuk bertanya: <b>你叫什么名字？</b> Perhatikan: kata tanya 什么 berada di <i>posisi jawabannya</i>, tidak dipindah ke depan.',
          ex: `你叫什么名字？|Nǐ jiào shénme míngzi?|Siapa namamu?
我叫安迪。|Wǒ jiào Āndí.|Nama saya Andi.
他叫什么名字？|Tā jiào shénme míngzi?|Siapa nama dia?` },
        { t: 'Orang mana? 哪国人', zh: '哪', p: 'Nama negara + <b>人</b> = orang negara itu. Pertanyaannya <b>你是哪国人？</b> (harfiah: kamu orang negara yang mana?).',
          ex: `你是哪国人？|Nǐ shì nǎ guó rén?|Kamu orang mana?
我是印度尼西亚人。|Wǒ shì Yìndùníxīyà rén.|Saya orang Indonesia.
她是中国人。|Tā shì Zhōngguó rén.|Dia orang Tiongkok.` },
        { t: 'Bertanya balik dengan 呢', zh: '呢', p: 'Setelah menjawab, tanyakan balik dengan <span class="pattern">kata ganti + 呢？</span> = “Kalau kamu?”',
          ex: `我是学生，你呢？|Wǒ shì xuésheng, nǐ ne?|Saya pelajar, kalau kamu?
我叫李月，你呢？|Wǒ jiào Lǐ Yuè, nǐ ne?|Nama saya Li Yue, kalau kamu?` },
        { t: '很 + kata sifat, dan 也 (juga)', zh: '很 · 也', p: 'Kata sifat bisa langsung menjadi predikat <b>tanpa 是</b>, biasanya diberi <b>很</b>: 我很高兴 (bukan 我是高兴). <b>也</b> selalu diletakkan <i>sebelum</i> kata kerja/kata sifat, tidak di akhir kalimat seperti “juga”.',
          ex: `我很高兴。|Wǒ hěn gāoxìng.|Saya senang.
认识你很高兴。|Rènshi nǐ hěn gāoxìng.|Senang berkenalan denganmu.
我也是学生。|Wǒ yě shì xuésheng.|Saya juga pelajar.` },
        { t: 'Bentuk jamak dengan 们', zh: '们', p: 'Tambahkan 们 (men, nada netral) pada kata ganti orang: 我们 (kami/kita), 你们 (kalian), 他们 (mereka), 她们 (mereka, semua perempuan).',
          ex: `我们是同学。|Wǒmen shì tóngxué.|Kami teman sekelas.
他们是我的朋友。|Tāmen shì wǒ de péngyou.|Mereka teman saya.` }
      ],
      dialogs: [
        { title: 'Berkenalan', lines: `
A|你好！我叫李月。你叫什么名字？|Nǐ hǎo! Wǒ jiào Lǐ Yuè. Nǐ jiào shénme míngzi?|Halo! Nama saya Li Yue. Siapa namamu?
B|我叫安迪。|Wǒ jiào Āndí.|Nama saya Andi.
A|你是哪国人？|Nǐ shì nǎ guó rén?|Kamu orang mana?
B|我是印度尼西亚人。你呢？|Wǒ shì Yìndùníxīyà rén. Nǐ ne?|Saya orang Indonesia. Kalau kamu?
A|我是中国人。认识你很高兴！|Wǒ shì Zhōngguó rén. Rènshi nǐ hěn gāoxìng!|Saya orang Tiongkok. Senang berkenalan denganmu!
B|认识你，我也很高兴！|Rènshi nǐ, wǒ yě hěn gāoxìng!|Saya juga senang berkenalan denganmu!` },
        { title: 'Teman sekelas', lines: `
A|他是你的朋友吗？|Tā shì nǐ de péngyou ma?|Dia temanmu?
B|是，他是我的同学，也是我的朋友。|Shì, tā shì wǒ de tóngxué, yě shì wǒ de péngyou.|Ya, dia teman sekelas saya, juga teman saya.
A|他是中国人吗？|Tā shì Zhōngguó rén ma?|Dia orang Tiongkok?
B|不是，他也是印度尼西亚人。|Bú shì, tā yě shì Yìndùníxīyà rén.|Bukan, dia juga orang Indonesia.` }
      ],
      note: `<p><b>Nama Tionghoa</b> ditulis marga dulu, baru nama: 李月 = marga 李 (Lǐ) + nama 月 (Yuè). Marga paling umum: 王 Wáng, 李 Lǐ, 张 Zhāng, 刘 Liú, 陈 Chén.</p>
<p><b>Nama dan tempat Indonesia</b> biasanya ditulis dengan hanzi yang bunyinya mirip: Andi = 安迪 Āndí, Budi = 布迪 Bùdí, Jakarta = 雅加达 Yǎjiādá, Bali = 巴厘岛 Bālí Dǎo. Bentuk singkat Indonesia: <b>印尼</b> Yìnní.</p>`
    },
    {
      id: '1-3', title: 'Keluargaku', zh: '我家有几口人？',
      goals: ['Menyebut anggota keluarga dan umur', 'Memakai 有/没有 dan kata satuan 个', 'Membedakan 几 dan 多少'],
      words: `
家|jiā|rumah; keluarga|1 y1|🏠
有|yǒu|punya; ada|1 y1
没有|méiyǒu|tidak punya; tidak ada|1 y1
爸爸|bàba|ayah|1 y1|👨‍🦱
妈妈|māma|ibu|1 y1|👩‍🦰
儿子|érzi|anak laki-laki|1|👦
女儿|nǚ'ér|anak perempuan|1|👧
几|jǐ|berapa (jumlah kecil)|1 y1
岁|suì|tahun (umur)|1 y1|🎂
多少|duōshao|berapa (jumlah besar)|1 y2
个|gè|(kata satuan umum)|1 y1
口|kǒu|mulut; (satuan anggota keluarga)|3 y1|👄
和|hé|dan|1 y1|➕
都|dōu|semua, sama-sama|1 y2`,
      grammar: [
        { t: '有 dan 没有', zh: '有', p: '<b>有</b> = punya/ada. Bentuk negatifnya selalu <b>没有</b>, <u>bukan</u> 不有.',
          ex: `我有一个儿子。|Wǒ yǒu yí ge érzi.|Saya punya satu anak laki-laki.
我没有女儿。|Wǒ méiyǒu nǚ'ér.|Saya tidak punya anak perempuan.
你有中国朋友吗？|Nǐ yǒu Zhōngguó péngyou ma?|Kamu punya teman orang Tiongkok?` },
        { t: 'Kata satuan: angka + 个 + benda', zh: '个', p: 'Dalam Mandarin, angka tidak boleh langsung di depan benda. Harus ada <b>kata satuan</b> (seperti “seekor”, “sebuah”). <b>个</b> adalah yang paling umum. Untuk anggota keluarga dipakai <b>口</b>.',
          ex: `一个人|yí ge rén|satu orang
两个朋友|liǎng ge péngyou|dua teman
我家有三口人。|Wǒ jiā yǒu sān kǒu rén.|Keluarga saya ada tiga orang.` },
        { t: '几 atau 多少?', zh: '几 · 多少', p: '<b>几</b> untuk jumlah kecil (biasanya di bawah 10) dan <i>harus</i> diikuti kata satuan. <b>多少</b> untuk jumlah berapa saja, kata satuan boleh dihilangkan.',
          ex: `你有几个儿子？|Nǐ yǒu jǐ ge érzi?|Kamu punya berapa anak laki-laki?
你们学校有多少学生？|Nǐmen xuéxiào yǒu duōshao xuésheng?|Sekolah kalian punya berapa murid?` },
        { t: 'Menyebut umur', zh: '岁', p: 'Umur langsung: <span class="pattern">我 + angka + 岁</span>, tanpa 是. Bertanya pada anak: <b>你几岁？</b> Pada orang dewasa: <b>你多大？</b>',
          ex: `你几岁？|Nǐ jǐ suì?|Kamu umur berapa? (kepada anak)
我八岁。|Wǒ bā suì.|Saya delapan tahun.
我妈妈四十岁。|Wǒ māma sìshí suì.|Ibu saya empat puluh tahun.` },
        { t: '和 dan 都', zh: '和 · 都', p: '<b>和</b> hanya menghubungkan kata benda (A 和 B), tidak menghubungkan dua kalimat. <b>都</b> (semua) diletakkan sebelum kata kerja, setelah semua subjeknya disebut.',
          ex: `爸爸和妈妈都是老师。|Bàba hé māma dōu shì lǎoshī.|Ayah dan ibu dua-duanya guru.
我们都是学生。|Wǒmen dōu shì xuésheng.|Kami semua pelajar.` }
      ],
      dialogs: [
        { title: 'Berapa orang di keluargamu?', lines: `
A|你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Keluargamu ada berapa orang?
B|我家有四口人：爸爸、妈妈、我和一个弟弟。|Wǒ jiā yǒu sì kǒu rén: bàba, māma, wǒ hé yí ge dìdi.|Ada empat orang: ayah, ibu, saya dan seorang adik laki-laki.
A|你爸爸妈妈都是老师吗？|Nǐ bàba māma dōu shì lǎoshī ma?|Ayah ibumu dua-duanya guru?
B|不是。我爸爸是老师，我妈妈不是。|Bú shì. Wǒ bàba shì lǎoshī, wǒ māma bú shì.|Bukan. Ayah saya guru, ibu saya bukan.` },
        { title: 'Anak-anak', lines: `
A|你有儿子吗？|Nǐ yǒu érzi ma?|Anda punya anak laki-laki?
B|有，我有两个儿子。|Yǒu, wǒ yǒu liǎng ge érzi.|Punya, saya punya dua anak laki-laki.
A|他们几岁？|Tāmen jǐ suì?|Mereka umur berapa?
B|一个八岁，一个五岁。|Yí ge bā suì, yí ge wǔ suì.|Yang satu delapan tahun, yang satu lima tahun.
A|你有女儿吗？|Nǐ yǒu nǚ'ér ma?|Punya anak perempuan?
B|没有。|Méiyǒu.|Tidak punya.` }
      ],
      note: `<p>Kata <b>弟弟</b> (dìdi, adik laki-laki) di dialog akan dipelajari lengkap di Tahap 2 bersama 哥哥 (kakak laki-laki), 姐姐 (kakak perempuan) dan 妹妹 (adik perempuan). Bahasa Mandarin membedakan kakak/adik dan laki-laki/perempuan.</p>
<p>Saat menyebut keluarga sendiri, 的 biasanya dihilangkan: <b>我妈妈</b> (ibu saya), bukan 我的妈妈. Keduanya benar, tetapi yang pertama lebih alami.</p>`
    },
    {
      id: '1-4', title: 'Makan dan minum', zh: '你想吃什么？',
      goals: ['Mengatakan apa yang ingin dimakan/diminum', 'Memesan dengan sopan', 'Memakai 想, 一点儿 dan 些'],
      words: `
吃|chī|makan|1 y1|🍽️
喝|hē|minum|1 y1|🥤
茶|chá|teh|1 y2|🍵
水|shuǐ|air|1 y1|💧
米饭|mǐfàn|nasi|1 y1|🍚
菜|cài|sayur; lauk; masakan|1 y2|🥬
苹果|píngguǒ|apel|1 y1|🍎
水果|shuǐguǒ|buah-buahan|1 y2|🍇
杯子|bēizi|gelas, cangkir|1 y2|🥃
想|xiǎng|ingin; memikirkan; rindu|1 y1|💭
一点儿|yìdiǎnr|sedikit|1
些|xiē|beberapa|1
饭店|fàndiàn|restoran; hotel|1|🍜
好吃|hǎochī|enak (makanan)|2 y2|😋`,
      grammar: [
        { t: '想 + kata kerja: ingin', zh: '想', p: '<span class="pattern">想 + kata kerja</span> = ingin melakukan sesuatu. Negatifnya <b>不想</b>.',
          ex: `我想喝水。|Wǒ xiǎng hē shuǐ.|Saya ingin minum air.
你想吃什么？|Nǐ xiǎng chī shénme?|Kamu ingin makan apa?
我不想吃米饭。|Wǒ bù xiǎng chī mǐfàn.|Saya tidak ingin makan nasi.` },
        { t: 'Satuan untuk minuman: 杯', zh: '杯', p: 'Minuman dihitung dengan <b>杯</b> (gelas/cangkir): <span class="pattern">angka + 杯 + minuman</span>.',
          ex: `一杯茶|yì bēi chá|secangkir teh
两杯水|liǎng bēi shuǐ|dua gelas air
我想喝一杯茶。|Wǒ xiǎng hē yì bēi chá.|Saya ingin minum secangkir teh.` },
        { t: '一点儿 (sedikit) dan 些 (beberapa)', zh: '一点儿 · 些', p: '<b>一点儿</b> diletakkan setelah kata kerja: 吃一点儿. <b>这些/那些</b> = ini-ini/itu-itu (jamak).',
          ex: `你喝一点儿水吧。|Nǐ hē yìdiǎnr shuǐ ba.|Minumlah sedikit air.
这些苹果很好吃。|Zhèxiē píngguǒ hěn hǎochī.|Apel-apel ini enak.` }
      ],
      dialogs: [
        { title: 'Di restoran', lines: `
A|你想吃什么？|Nǐ xiǎng chī shénme?|Kamu mau makan apa?
B|我想吃米饭和菜。你呢？|Wǒ xiǎng chī mǐfàn hé cài. Nǐ ne?|Saya mau makan nasi dan lauk. Kamu?
A|我不想吃米饭，我想吃一点儿水果。|Wǒ bù xiǎng chī mǐfàn, wǒ xiǎng chī yìdiǎnr shuǐguǒ.|Saya tidak mau nasi, saya mau makan sedikit buah.
B|你想喝什么？喝茶吗？|Nǐ xiǎng hē shénme? Hē chá ma?|Mau minum apa? Teh?
A|我想喝一杯水。|Wǒ xiǎng hē yì bēi shuǐ.|Saya mau segelas air.
B|这个饭店的菜很好吃！|Zhège fàndiàn de cài hěn hǎochī!|Masakan restoran ini enak!` }
      ],
      note: `<p><b>吃饭</b> harfiahnya “makan nasi”, tetapi artinya “makan” secara umum, seperti “makan” dalam bahasa Indonesia. Orang Tiongkok sering menyapa dengan <b>你吃饭了吗？</b> (“Sudah makan?”) seperti kita bertanya “Sudah makan?”.</p>
<p><b>饭店</b> bisa berarti restoran atau hotel besar. Restoran kecil sering disebut 饭馆 (fànguǎn).</p>`
    },
    {
      id: '1-5', title: 'Hari, tanggal dan jam', zh: '今天几号？',
      goals: ['Menyebut hari, tanggal dan tahun', 'Menanyakan dan menyebut jam', 'Meletakkan keterangan waktu di posisi yang benar'],
      words: `
今天|jīntiān|hari ini|1 y1|📅
明天|míngtiān|besok|1 y1
昨天|zuótiān|kemarin|1 y2
年|nián|tahun|1 y2
月|yuè|bulan|1 y1|🌙
号|hào|tanggal; nomor|1 y2
星期|xīngqī|minggu (pekan); hari dalam pekan|1 y1
现在|xiànzài|sekarang|1 y2|⏰
点|diǎn|jam, pukul; titik|1 y2
分钟|fēnzhōng|menit|1
上午|shàngwǔ|pagi (sebelum jam 12)|1 y2|🌅
中午|zhōngwǔ|tengah hari|1 y2|🌞
下午|xiàwǔ|siang–sore (setelah jam 12)|1 y2
时候|shíhou|waktu, saat|1 y2`,
      grammar: [
        { t: 'Tanggal: dari besar ke kecil', zh: '年 · 月 · 号', p: 'Urutan tanggal kebalikan bahasa Indonesia: <span class="pattern">tahun + bulan + tanggal + hari</span>. Bulan cukup angka + 月: 一月 (Januari) … 十二月 (Desember).',
          ex: `二〇二六年十二月十五号|èr líng èr liù nián shí'èr yuè shíwǔ hào|15 Desember 2026
今天几号？|Jīntiān jǐ hào?|Hari ini tanggal berapa?
今天十二月十五号，星期二。|Jīntiān shí'èr yuè shíwǔ hào, xīngqī'èr.|Hari ini 15 Desember, hari Selasa.` },
        { t: 'Nama hari: 星期 + angka', zh: '星期几', p: 'Senin = 星期一, Selasa = 星期二, … Sabtu = 星期六, Minggu = <b>星期天</b> atau 星期日. Pertanyaannya: <b>今天星期几？</b>',
          ex: `今天星期几？|Jīntiān xīngqī jǐ?|Hari ini hari apa?
明天星期六。|Míngtiān xīngqīliù.|Besok hari Sabtu.
昨天是星期天。|Zuótiān shì xīngqītiān.|Kemarin hari Minggu.` },
        { t: 'Jam: 点 dan 分', zh: '几点', p: '<b>点</b> = jam, <b>分</b> = menit. Jam 2 memakai 两: 两点. Pagi/sore diletakkan di depan: 下午三点.',
          ex: `现在几点？|Xiànzài jǐ diǎn?|Sekarang jam berapa?
现在八点十分。|Xiànzài bā diǎn shí fēn.|Sekarang jam 8 lewat 10.
下午两点|xiàwǔ liǎng diǎn|jam 2 siang` },
        { t: 'Posisi keterangan waktu', zh: '时间词', p: 'Keterangan waktu diletakkan <b>sebelum kata kerja</b>, boleh di awal kalimat atau setelah subjek, tetapi <u>tidak</u> di akhir kalimat seperti bahasa Indonesia.',
          ex: `我明天吃中国菜。|Wǒ míngtiān chī Zhōngguó cài.|Saya makan masakan Tiongkok besok.
中午十二点我们吃饭。|Zhōngwǔ shí'èr diǎn wǒmen chī fàn.|Jam 12 siang kami makan.
你什么时候吃饭？|Nǐ shénme shíhou chī fàn?|Kapan kamu makan?` }
      ],
      dialogs: [
        { title: 'Hari apa sekarang?', lines: `
A|今天几号？|Jīntiān jǐ hào?|Hari ini tanggal berapa?
B|今天十二月十五号。|Jīntiān shí'èr yuè shíwǔ hào.|Hari ini 15 Desember.
A|今天星期几？|Jīntiān xīngqī jǐ?|Hari apa?
B|星期二。|Xīngqī'èr.|Selasa.
A|现在几点？|Xiànzài jǐ diǎn?|Sekarang jam berapa?
B|现在上午十点二十分。|Xiànzài shàngwǔ shí diǎn èrshí fēn.|Sekarang jam 10.20 pagi.
A|你什么时候吃饭？|Nǐ shénme shíhou chī fàn?|Kapan kamu makan?
B|我中午十二点吃饭。|Wǒ zhōngwǔ shí'èr diǎn chī fàn.|Saya makan jam 12 siang.` }
      ],
      note: `<p><b>Ulang tahun dan tanggal penting:</b> 17 Agustus = 八月十七号. Tahun dibaca angka per angka: 1945年 = yī jiǔ sì wǔ nián.</p>
<p>Di tulisan resmi, tanggal memakai 日 (rì) sebagai ganti 号: 12月15日.</p>`
    },
    {
      id: '1-6', title: 'Belanja', zh: '多少钱？',
      goals: ['Menanyakan harga', 'Memakai 太…了 dan kata sifat sebagai predikat', 'Memakai kata satuan 本 dan 块'],
      words: `
买|mǎi|membeli|1 y2|🛒
东西|dōngxi|barang|1 y2|📦
钱|qián|uang|1 y2|💰
块|kuài|(satuan uang: yuan, lisan); potong|1 y2
商店|shāngdiàn|toko|1 y2|🏪
本|běn|(satuan buku)|1 y2
书|shū|buku|1 y1|📕
衣服|yīfu|baju, pakaian|1 y1|👕
漂亮|piàoliang|cantik, indah|1 y2|💐
太|tài|terlalu|1 y2
多|duō|banyak|1 y1
少|shǎo|sedikit|1 y1
大|dà|besar|1 y1|🐘
小|xiǎo|kecil|1 y1|🐜`,
      grammar: [
        { t: 'Menanyakan harga: 多少钱？', zh: '多少钱', p: '<span class="pattern">(benda) + 多少钱？</span> Jawaban: angka + <b>块</b> (yuan). Dalam tulisan, yuan ditulis 元.',
          ex: `这本书多少钱？|Zhè běn shū duōshao qián?|Buku ini berapa harganya?
三十块。|Sānshí kuài.|Tiga puluh yuan.
苹果多少钱？|Píngguǒ duōshao qián?|Apelnya berapa?` },
        { t: 'Ini dan itu: 这/那 + kata satuan', zh: '这本 · 那个', p: 'Sebelum benda, 这/那 biasanya memerlukan kata satuan: <b>这本书</b> (buku ini), <b>那个商店</b> (toko itu).',
          ex: `这本书很好。|Zhè běn shū hěn hǎo.|Buku ini bagus.
那个商店很大。|Nàge shāngdiàn hěn dà.|Toko itu besar.` },
        { t: 'Terlalu …: 太 + kata sifat + 了', zh: '太……了', p: '<span class="pattern">太 + kata sifat + 了</span> = terlalu …, atau “… sekali!” saat memuji.',
          ex: `太贵了！|Tài guì le!|Terlalu mahal!
太漂亮了！|Tài piàoliang le!|Cantik sekali!
这个太小了。|Zhège tài xiǎo le.|Yang ini terlalu kecil.` },
        { t: 'Kata sifat tanpa 是', zh: '很 + adj', p: 'Ingat: <b>衣服很漂亮</b>, bukan 衣服是漂亮. Jika tanpa 很, kalimatnya terdengar seperti membandingkan: 这个大，那个小 (yang ini besar, yang itu kecil).',
          ex: `你的衣服很漂亮。|Nǐ de yīfu hěn piàoliang.|Bajumu cantik.
这个商店的东西很多。|Zhège shāngdiàn de dōngxi hěn duō.|Barang di toko ini banyak.` }
      ],
      dialogs: [
        { title: 'Di toko buku', lines: `
A|你好！这本书多少钱？|Nǐ hǎo! Zhè běn shū duōshao qián?|Halo! Buku ini berapa?
B|五十块。|Wǔshí kuài.|Lima puluh yuan.
A|太多了！那本呢？|Tài duō le! Nà běn ne?|Kebanyakan! Kalau yang itu?
B|那本二十块。|Nà běn èrshí kuài.|Yang itu dua puluh yuan.
A|好，我买那本。|Hǎo, wǒ mǎi nà běn.|Baik, saya beli yang itu.` },
        { title: 'Membeli baju', lines: `
A|你想买什么东西？|Nǐ xiǎng mǎi shénme dōngxi?|Kamu mau beli apa?
B|我想买衣服。|Wǒ xiǎng mǎi yīfu.|Saya mau beli baju.
A|这个商店的衣服很漂亮。|Zhège shāngdiàn de yīfu hěn piàoliang.|Baju di toko ini bagus-bagus.
B|可是太大了！|Kěshì tài dà le!|Tapi terlalu besar!` }
      ],
      note: `<p><b>Uang Tiongkok</b> bernama 人民币 (rénmínbì). Satuannya: 元/块 (yuan), 角/毛 (1/10 yuan). Dalam percakapan orang berkata 块 dan 毛; dalam tulisan 元 dan 角.</p>
<p>Di dialog ada 可是 (kěshì, tetapi) dan 贵 (guì, mahal). 贵 dipelajari di Tahap 2.</p>`
    },
    {
      id: '1-7', title: 'Di mana?', zh: '猫在哪儿？',
      goals: ['Menyebut letak benda dan orang', 'Memakai kata posisi 上/下/里/前面/后面', 'Membedakan 在 dan 有'],
      words: `
在|zài|di; berada|1 y1|📍
这|zhè|ini|1 y1|👇
那|nà|itu|1 y1|👉
这儿|zhèr|sini|1 y2
那儿|nàr|sana|1 y2
哪儿|nǎr|mana (tempat)|1 y2
里|lǐ|dalam|1 y2
上|shàng|atas; naik|1 y1|⬆️
下|xià|bawah; turun|1 y1|⬇️
前面|qiánmiàn|depan|1 y2
后面|hòumiàn|belakang|1 y2
桌子|zhuōzi|meja|1 y2
椅子|yǐzi|kursi|1 y2|🪑
猫|māo|kucing|1 y1|🐱
狗|gǒu|anjing|1 y1|🐶
鱼|yú|ikan|2 y1|🐟`,
      grammar: [
        { t: 'Letak: A 在 + tempat', zh: '在', p: '<span class="pattern">orang/benda + 在 + tempat</span>. Pertanyaannya: <b>… 在哪儿？</b>',
          ex: `猫在哪儿？|Māo zài nǎr?|Kucingnya di mana?
猫在椅子下。|Māo zài yǐzi xià.|Kucingnya di bawah kursi.
老师在学校。|Lǎoshī zài xuéxiào.|Guru di sekolah.` },
        { t: 'Kata posisi setelah benda', zh: '上 · 下 · 里', p: 'Kata posisi diletakkan <b>setelah</b> kata benda (kebalikan bahasa Indonesia): <b>桌子上</b> = di atas meja (harfiah: meja-atas). Bentuk panjangnya: 上面, 下面, 里面.',
          ex: `书在桌子上。|Shū zài zhuōzi shang.|Buku di atas meja.
鱼在水里。|Yú zài shuǐ li.|Ikan di dalam air.
商店在学校前面。|Shāngdiàn zài xuéxiào qiánmiàn.|Toko di depan sekolah.` },
        { t: '在 atau 有?', zh: '在 · 有', p: '<b>在</b>: benda tertentu berada di tempat (猫在家里). <b>有</b>: di suatu tempat ada sesuatu, <span class="pattern">tempat + 有 + benda</span>.',
          ex: `桌子上有一本书。|Zhuōzi shang yǒu yì běn shū.|Di atas meja ada sebuah buku.
家里有一只猫。|Jiā li yǒu yì zhī māo.|Di rumah ada seekor kucing.
我的书在桌子上。|Wǒ de shū zài zhuōzi shang.|Buku saya ada di atas meja.` }
      ],
      dialogs: [
        { title: 'Mencari kucing', lines: `
A|妈妈，我的猫在哪儿？|Māma, wǒ de māo zài nǎr?|Bu, kucingku di mana?
B|在桌子下。|Zài zhuōzi xià.|Di bawah meja.
A|桌子下没有猫。|Zhuōzi xià méiyǒu māo.|Di bawah meja tidak ada kucing.
B|那，在椅子上吗？|Nà, zài yǐzi shang ma?|Kalau begitu, di atas kursi?
A|啊，在那儿！它在椅子上睡觉。|À, zài nàr! Tā zài yǐzi shang shuìjiào.|Ah, di sana! Dia tidur di atas kursi.` }
      ],
      note: `<p>Hewan dihitung dengan kata satuan <b>只</b> (zhī): 一只猫, 两只狗. Ikan memakai <b>条</b> (tiáo): 一条鱼.</p>
<p><b>这儿/那儿/哪儿</b> = gaya utara. Bentuk 这里/那里/哪里 lebih umum di selatan, Taiwan dan Asia Tenggara. Artinya sama.</p>`
    },
    {
      id: '1-8', title: 'Sekolah dan bahasa', zh: '你会说汉语吗？',
      goals: ['Bicara tentang kemampuan bahasa', 'Memakai 会 dan 能', 'Memakai 的 untuk kepemilikan'],
      words: `
学校|xuéxiào|sekolah|1 y1|🏫
学习|xuéxí|belajar|1 y2|📚
汉语|Hànyǔ|bahasa Mandarin|1 y1|🀄
字|zì|huruf, karakter|1 y2|🔤
读|dú|membaca (bersuara)|1 y2
写|xiě|menulis|1 y2|✍️
听|tīng|mendengar|1 y1|👂
说|shuō|berbicara, berkata|1 y1|🗣️
看|kàn|melihat; membaca; menonton|1 y1|👀
会|huì|bisa (karena belajar); akan|1 y2
能|néng|bisa, dapat; boleh|1 y2
的|de|(partikel kepemilikan: …-nya, milik)|1 y1`,
      grammar: [
        { t: 'Kepemilikan dengan 的', zh: '的', p: '<span class="pattern">pemilik + 的 + benda</span>: 我的书 = buku saya. Urutannya kebalikan bahasa Indonesia. 的 juga menghubungkan sifat dengan benda: 漂亮的衣服 = baju yang cantik.',
          ex: `这是我的书。|Zhè shì wǒ de shū.|Ini buku saya.
老师的名字|lǎoshī de míngzi|nama guru
她是我们学校的老师。|Tā shì wǒmen xuéxiào de lǎoshī.|Dia guru di sekolah kami.` },
        { t: '会: bisa karena belajar', zh: '会', p: '<span class="pattern">会 + kata kerja</span> untuk kemampuan yang dipelajari: bahasa, berenang, menyetir.',
          ex: `你会说汉语吗？|Nǐ huì shuō Hànyǔ ma?|Kamu bisa berbahasa Mandarin?
我会说一点儿。|Wǒ huì shuō yìdiǎnr.|Saya bisa sedikit.
我不会写这个字。|Wǒ bú huì xiě zhège zì.|Saya tidak bisa menulis huruf ini.` },
        { t: '能: bisa karena kondisi/izin', zh: '能', p: '<b>能</b> = mampu atau diizinkan karena keadaan: waktu, kesehatan, aturan.',
          ex: `你能看见吗？|Nǐ néng kànjiàn ma?|Kamu bisa melihat (nya)?
我能看看吗？|Wǒ néng kànkan ma?|Boleh saya lihat?
今天我不能去学校。|Jīntiān wǒ bù néng qù xuéxiào.|Hari ini saya tidak bisa ke sekolah.` },
        { t: 'Mengulang kata kerja: 看看, 听听', zh: 'V+V', p: 'Kata kerja yang diulang membuatnya lebih santai: “coba lihat”, “sebentar”.',
          ex: `你看看这本书。|Nǐ kànkan zhè běn shū.|Coba kamu lihat buku ini.
我们听听。|Wǒmen tīngting.|Ayo kita dengarkan.` }
      ],
      dialogs: [
        { title: 'Bisa bahasa Mandarin?', lines: `
A|你会说汉语吗？|Nǐ huì shuō Hànyǔ ma?|Kamu bisa bahasa Mandarin?
B|我会说一点儿。我在学校学习汉语。|Wǒ huì shuō yìdiǎnr. Wǒ zài xuéxiào xuéxí Hànyǔ.|Bisa sedikit. Saya belajar bahasa Mandarin di sekolah.
A|你会写汉字吗？|Nǐ huì xiě Hànzì ma?|Bisa menulis hanzi?
B|会写一些。你看，这是我的名字。|Huì xiě yìxiē. Nǐ kàn, zhè shì wǒ de míngzi.|Bisa sebagian. Lihat, ini nama saya.
A|太漂亮了！我能读吗？|Tài piàoliang le! Wǒ néng dú ma?|Bagus sekali! Boleh saya baca?` }
      ],
      note: `<p><b>汉语, 中文, 普通话</b>: ketiganya sering berarti “bahasa Mandarin”. 汉语 (bahasa orang Han) dipakai di buku pelajaran dan ujian; 中文 (bahasa Tionghoa) sering dipakai untuk bahasa tertulis; 普通话 (bahasa umum) menekankan pengucapan standar.</p>
<p><b>汉字</b> (Hànzì) = hanzi, huruf Tionghoa.</p>`
    },
    {
      id: '1-9', title: 'Pekerjaan dan tempat tinggal', zh: '你在哪儿工作？',
      goals: ['Bertanya pekerjaan dan tempat tinggal', 'Memakai 在 + tempat + kata kerja', 'Memakai 去/来/回 dan 谁'],
      words: `
工作|gōngzuò|bekerja; pekerjaan|1 y2|💼
医生|yīshēng|dokter|1 y2|🧑‍⚕️
医院|yīyuàn|rumah sakit|1 y2|🏥
住|zhù|tinggal|1 y2
做|zuò|membuat; melakukan|1 y1
去|qù|pergi|1 y1|🚶
来|lái|datang|1 y1
回|huí|kembali, pulang|1 y2|↩️
北京|Běijīng|Beijing|1 y2
先生|xiānsheng|Tuan, Bapak; suami|1
小姐|xiǎojiě|Nona|1
谁|shéi|siapa|1 y1`,
      grammar: [
        { t: 'Melakukan sesuatu di suatu tempat', zh: '在 + tempat + V', p: '<span class="pattern">subjek + 在 + tempat + kata kerja</span>. Tempat diletakkan <b>sebelum</b> kata kerja: 我在医院工作 (bukan 我工作在医院).',
          ex: `我在医院工作。|Wǒ zài yīyuàn gōngzuò.|Saya bekerja di rumah sakit.
你在哪儿工作？|Nǐ zài nǎr gōngzuò?|Kamu bekerja di mana?
他在家看书。|Tā zài jiā kàn shū.|Dia membaca buku di rumah.` },
        { t: 'Pergi, datang, pulang: 去/来/回 + tempat', zh: '去 · 来 · 回', p: 'Tempat tujuan langsung setelah kata kerja, tanpa kata “ke”: <b>去学校</b> = pergi ke sekolah. 住 bisa dua cara: 住在北京 / 在北京住.',
          ex: `我明天去北京。|Wǒ míngtiān qù Běijīng.|Saya besok ke Beijing.
你什么时候回家？|Nǐ shénme shíhou huí jiā?|Kapan kamu pulang?
你来我家吃饭吧。|Nǐ lái wǒ jiā chī fàn ba.|Datanglah makan di rumahku.
她住在北京。|Tā zhù zài Běijīng.|Dia tinggal di Beijing.` },
        { t: 'Siapa: 谁', zh: '谁', p: '<b>谁</b> (shéi, juga dibaca shuí) diletakkan di posisi jawabannya.',
          ex: `他是谁？|Tā shì shéi?|Dia siapa?
谁是你的老师？|Shéi shì nǐ de lǎoshī?|Siapa gurumu?
这是谁的书？|Zhè shì shéi de shū?|Ini buku siapa?` },
        { t: 'Menanyakan pekerjaan', zh: '做什么工作', p: '<b>你做什么工作？</b> = Apa pekerjaanmu? Jawab dengan 是 + profesi.',
          ex: `你做什么工作？|Nǐ zuò shénme gōngzuò?|Apa pekerjaanmu?
我是医生。|Wǒ shì yīshēng.|Saya dokter.` }
      ],
      dialogs: [
        { title: 'Kerja di mana?', lines: `
A|王先生，你做什么工作？|Wáng xiānsheng, nǐ zuò shénme gōngzuò?|Pak Wang, apa pekerjaan Anda?
B|我是医生。|Wǒ shì yīshēng.|Saya dokter.
A|你在哪儿工作？|Nǐ zài nǎr gōngzuò?|Anda bekerja di mana?
B|我在北京的一个医院工作。你呢？|Wǒ zài Běijīng de yí ge yīyuàn gōngzuò. Nǐ ne?|Saya bekerja di sebuah rumah sakit di Beijing. Kalau Anda?
A|我是老师。我住在雅加达。|Wǒ shì lǎoshī. Wǒ zhù zài Yǎjiādá.|Saya guru. Saya tinggal di Jakarta.
B|你什么时候回雅加达？|Nǐ shénme shíhou huí Yǎjiādá?|Kapan Anda pulang ke Jakarta?
A|星期五。|Xīngqīwǔ.|Hari Jumat.` }
      ],
      note: `<p><b>先生</b> dipakai seperti “Bapak/Tuan” setelah marga: 王先生. <b>小姐</b> = “Nona”, tetapi di beberapa tempat terdengar kurang sopan untuk pelayan; lebih aman memanggil pelayan dengan 服务员 (Tahap 2). Untuk perempuan dewasa yang sudah menikah dipakai 女士 (nǚshì).</p>`
    },
    {
      id: '1-10', title: 'Kendaraan dan telepon', zh: '你怎么去？',
      goals: ['Menyebut cara pergi ke suatu tempat', 'Bertanya “bagaimana caranya” dengan 怎么', 'Bertelepon dengan 喂'],
      words: `
坐|zuò|duduk; naik (kendaraan)|1 y2|🪑
出租车|chūzūchē|taksi|1|🚕
飞机|fēijī|pesawat terbang|1 y2|✈️
打电话|dǎ diànhuà|menelepon|1 y2|📞
喂|wéi|halo (di telepon)|1
怎么|zěnme|bagaimana (caranya)|1 y2
开|kāi|membuka; menyetir; menyalakan|1 y2
电脑|diànnǎo|komputer|1 y2|💻`,
      grammar: [
        { t: 'Naik kendaraan: 坐 + kendaraan + 去 + tempat', zh: '坐……去', p: 'Urutannya: cara dulu, baru tujuan. <span class="pattern">坐 + kendaraan + 去 + tempat</span>.',
          ex: `我坐飞机去北京。|Wǒ zuò fēijī qù Běijīng.|Saya ke Beijing naik pesawat.
我们坐出租车去医院吧。|Wǒmen zuò chūzūchē qù yīyuàn ba.|Ayo kita ke rumah sakit naik taksi.` },
        { t: 'Bagaimana caranya: 怎么 + kata kerja', zh: '怎么', p: '<b>怎么</b> sebelum kata kerja menanyakan caranya.',
          ex: `你怎么去学校？|Nǐ zěnme qù xuéxiào?|Bagaimana kamu pergi ke sekolah?
这个字怎么读？|Zhège zì zěnme dú?|Huruf ini dibaca bagaimana?
这个电脑怎么开？|Zhège diànnǎo zěnme kāi?|Komputer ini dinyalakan bagaimana?` },
        { t: 'Bertelepon', zh: '喂', p: 'Mengangkat telepon: <b>喂？</b> (biasa diucapkan wéi). Menanyakan siapa: <b>你是谁？</b> atau sopan: <b>请问，您是哪位？</b>',
          ex: `喂，你好！|Wéi, nǐ hǎo!|Halo!
我给妈妈打电话。|Wǒ gěi māma dǎ diànhuà.|Saya menelepon ibu.` }
      ],
      dialogs: [
        { title: 'Telepon dari teman', lines: `
A|喂，你好！我是李月。|Wéi, nǐ hǎo! Wǒ shì Lǐ Yuè.|Halo! Ini Li Yue.
B|李月，你好！你在哪儿？|Lǐ Yuè, nǐ hǎo! Nǐ zài nǎr?|Halo Li Yue! Kamu di mana?
A|我在北京。我明天回家。|Wǒ zài Běijīng. Wǒ míngtiān huí jiā.|Saya di Beijing. Besok saya pulang.
B|你怎么回来？坐飞机吗？|Nǐ zěnme huílai? Zuò fēijī ma?|Pulang naik apa? Pesawat?
A|是。下午三点我坐出租车去机场。|Shì. Xiàwǔ sān diǎn wǒ zuò chūzūchē qù jīchǎng.|Ya. Jam 3 sore saya naik taksi ke bandara.` }
      ],
      note: `<p><b>给 … 打电话</b> = menelepon seseorang. 给 (gěi) dipelajari di Tahap 2, tetapi pola ini sangat sering dipakai.</p>
<p>Naik sepeda/motor memakai 骑 (qí): 骑自行车. Menyetir mobil: 开车 (kāi chē).</p>`
    },
    {
      id: '1-11', title: 'Hobi dan waktu luang', zh: '你喜欢做什么？',
      goals: ['Menyebut hal yang disukai', 'Membedakan 看 dan 看见', 'Memakai … 的时候 (ketika …)'],
      words: `
喜欢|xǐhuan|suka|1 y1|❤️
爱|ài|cinta; sangat suka|1 y1|💕
看见|kànjiàn|melihat (tampak oleh mata)|1 y2
电影|diànyǐng|film|1 y2|🎬
电视|diànshì|televisi|1 y2|📺
睡觉|shuìjiào|tidur|1 y2|😴`,
      grammar: [
        { t: '喜欢 + benda / kata kerja', zh: '喜欢', p: '<b>喜欢</b> bisa diikuti kata benda atau kegiatan. <b>爱</b> lebih kuat (cinta, sangat suka).',
          ex: `我喜欢猫。|Wǒ xǐhuan māo.|Saya suka kucing.
你喜欢做什么？|Nǐ xǐhuan zuò shénme?|Kamu suka melakukan apa?
我喜欢看电影。|Wǒ xǐhuan kàn diànyǐng.|Saya suka menonton film.
我爱我的家。|Wǒ ài wǒ de jiā.|Saya cinta keluarga saya.` },
        { t: '看 atau 看见?', zh: '看 · 看见', p: '<b>看</b> = melihat/menonton (kegiatan). <b>看见</b> = berhasil melihat, tampak oleh mata (hasil). Begitu juga 听 (mendengarkan) dan 听见 (terdengar).',
          ex: `你看见我的猫了吗？|Nǐ kànjiàn wǒ de māo le ma?|Kamu lihat kucingku?
我没看见。|Wǒ méi kànjiàn.|Saya tidak lihat.` },
        { t: 'Ketika …: … 的时候', zh: '……的时候', p: '<span class="pattern">kegiatan + 的时候</span> = ketika/saat melakukan kegiatan itu. Diletakkan di depan.',
          ex: `看电视的时候，我喜欢吃水果。|Kàn diànshì de shíhou, wǒ xǐhuan chī shuǐguǒ.|Saat menonton TV, saya suka makan buah.
睡觉的时候，不要看手机。|Shuìjiào de shíhou, bú yào kàn shǒujī.|Saat tidur, jangan melihat HP.` }
      ],
      dialogs: [
        { title: 'Akhir pekan', lines: `
A|星期六你喜欢做什么？|Xīngqīliù nǐ xǐhuan zuò shénme?|Hari Sabtu kamu suka ngapain?
B|我喜欢在家看电影。你呢？|Wǒ xǐhuan zài jiā kàn diànyǐng. Nǐ ne?|Saya suka menonton film di rumah. Kamu?
A|我喜欢睡觉！|Wǒ xǐhuan shuìjiào!|Saya suka tidur!
B|哈哈。你喜欢看中国电影吗？|Hāhā. Nǐ xǐhuan kàn Zhōngguó diànyǐng ma?|Haha. Kamu suka nonton film Tiongkok?
A|很喜欢！看电影的时候，我能学习汉语。|Hěn xǐhuan! Kàn diànyǐng de shíhou, wǒ néng xuéxí Hànyǔ.|Suka sekali! Saat nonton film, saya bisa belajar bahasa Mandarin.` }
      ],
      note: `<p>Tips belajar: tonton film atau video pendek berbahasa Mandarin dengan subtitel Mandarin (bukan Indonesia). Mulai dari film anak atau kartun karena bahasanya sederhana.</p>`
    },
    {
      id: '1-12', title: 'Cuaca dan perubahan', zh: '下雨了！',
      goals: ['Bicara tentang cuaca', 'Bertanya keadaan dengan 怎么样', 'Memakai 了 untuk perubahan dan hal yang sudah terjadi'],
      words: `
天气|tiānqì|cuaca|1 y2|🌤️
冷|lěng|dingin|1 y2|🥶
热|rè|panas|1 y2|🥵
下雨|xià yǔ|turun hujan|1 y2|🌧️
怎么样|zěnmeyàng|bagaimana (keadaannya)|1 y2
了|le|(partikel: sudah; perubahan keadaan)|1 y2`,
      grammar: [
        { t: 'Bagaimana? 怎么样', zh: '怎么样', p: '<b>怎么样</b> di akhir kalimat menanyakan keadaan atau pendapat. Juga dipakai untuk mengajak: “… bagaimana?”',
          ex: `今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Bagaimana cuaca hari ini?
这个电影怎么样？|Zhège diànyǐng zěnmeyàng?|Film ini bagaimana?
我们明天去，怎么样？|Wǒmen míngtiān qù, zěnmeyàng?|Kita pergi besok, bagaimana?` },
        { t: '了 di akhir kalimat: keadaan berubah', zh: '了 ①', p: '<b>了</b> di akhir kalimat menunjukkan <i>situasi baru</i>: sebelumnya tidak, sekarang ya.',
          ex: `下雨了！|Xià yǔ le!|Hujan turun! (tadi tidak hujan)
天气冷了。|Tiānqì lěng le.|Cuaca sudah jadi dingin.
我二十岁了。|Wǒ èrshí suì le.|Saya sudah 20 tahun.` },
        { t: '了 setelah kata kerja: sudah terjadi', zh: '了 ②', p: '<span class="pattern">kata kerja + 了</span> = tindakan sudah selesai. Negatifnya <b>没 + kata kerja</b>, <u>tanpa</u> 了.',
          ex: `我买了一本书。|Wǒ mǎi le yì běn shū.|Saya (sudah) membeli sebuah buku.
你吃饭了吗？|Nǐ chī fàn le ma?|Kamu sudah makan?
我没吃。|Wǒ méi chī.|Saya belum makan.` }
      ],
      dialogs: [
        { title: 'Hujan!', lines: `
A|今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Cuaca hari ini bagaimana?
B|不太好。下雨了！|Bú tài hǎo. Xià yǔ le!|Kurang bagus. Hujan turun!
A|冷吗？|Lěng ma?|Dingin?
B|有一点儿冷。北京十二月很冷。|Yǒu yìdiǎnr lěng. Běijīng shí'èryuè hěn lěng.|Agak dingin. Beijing bulan Desember dingin sekali.
A|雅加达不冷，很热！|Yǎjiādá bù lěng, hěn rè!|Jakarta tidak dingin, panas sekali!
B|我想去雅加达了！|Wǒ xiǎng qù Yǎjiādá le!|Saya jadi ingin ke Jakarta!` }
      ],
      note: `<p><b>不太 + kata sifat</b> = kurang …, tidak terlalu …: 不太好 (kurang bagus), 不太冷 (tidak terlalu dingin).</p>
<p><b>Selamat, Tahap 1 selesai!</b> Kamu sudah mengenal sekitar 150 kata, setara HSK 1 dan YCT 2. Coba simulasi ujian <a href="#/ujian/hsk1">HSK 1</a> atau <a href="#/ujian/yct2">YCT 2</a> untuk mengecek kemampuanmu.</p>`
    }
  ]
});
