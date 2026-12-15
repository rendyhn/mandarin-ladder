/* Tahap 2 — Pemula lanjut: HSK 2 (2.0) / YCT 3. About 150 new words (300 in all). */
stage({
  id: 's2', no: 2, name: 'Pemula lanjut', zh: '初级', lv: 'var(--lv2)',
  targets: ['YCT 3', 'HSK 2', 'HSK 3.0 · 1 (lengkap)', 'YCT Speaking Dasar'],
  blurb: 'Keluarga lengkap, rutinitas, arah, perjalanan, makanan, warna, olahraga, sekolah, perbandingan, pengalaman, dan kalimat sebab-akibat.',
  lessons: [
    {
      id: '2-1', title: 'Keluarga besar dan perkenalan sopan', zh: '您贵姓？',
      goals: ['Menyebut kakak, adik, suami, istri, anak', 'Menanyakan marga dengan sopan', 'Memperkenalkan orang lain'],
      words: `
您|nín|Anda (sopan)|2 y2
姓|xìng|bermarga; marga|2 y2
哥哥|gēge|kakak laki-laki|2 y2|👦
姐姐|jiějie|kakak perempuan|2 y2|👧
弟弟|dìdi|adik laki-laki|2 y2
妹妹|mèimei|adik perempuan|2 y2
丈夫|zhàngfu|suami|2
妻子|qīzi|istri|2
孩子|háizi|anak|2 y2|🧒
男|nán|laki-laki|2 y2|♂️
女|nǚ|perempuan|2 y2|♀️
大家|dàjiā|semua orang, kalian semua|2 y3
介绍|jièshào|memperkenalkan|2
它|tā|ia (benda/hewan)|2 y3`,
      grammar: [
        { t: 'Marga: 姓 dan 您贵姓？', zh: '姓', p: '<b>姓</b> hanya untuk marga; <b>叫</b> untuk nama lengkap atau nama panggilan. Cara paling sopan menanyakan marga: <b>您贵姓？</b> (harfiah: marga Anda yang mulia?). Jawabannya <u>tidak</u> memakai 贵: 我姓王.',
          ex: `您贵姓？|Nín guì xìng?|Siapa marga Anda?
我姓王，叫王小明。|Wǒ xìng Wáng, jiào Wáng Xiǎomíng.|Marga saya Wang, nama saya Wang Xiaoming.
你姓什么？|Nǐ xìng shénme?|Margamu apa?` },
        { t: 'Memperkenalkan: 我来介绍一下', zh: '介绍', p: '<b>我来介绍一下</b> = “Saya perkenalkan sebentar”. Lalu: <span class="pattern">这是 + orang</span>.',
          ex: `我来介绍一下，这是我姐姐。|Wǒ lái jièshào yíxià, zhè shì wǒ jiějie.|Saya perkenalkan, ini kakak perempuan saya.
大家好！|Dàjiā hǎo!|Halo semuanya!` },
        { t: '它: kata ganti untuk hewan dan benda', zh: '它', p: '<b>它</b> juga dibaca <i>tā</i>, dipakai untuk hewan dan benda. Jamaknya 它们.',
          ex: `这是我的狗，它两岁了。|Zhè shì wǒ de gǒu, tā liǎng suì le.|Ini anjing saya, umurnya dua tahun.` }
      ],
      dialogs: [
        { title: 'Bertemu keluarga teman', lines: `
A|阿姨，您好！|Āyí, nín hǎo!|Halo, Tante!
B|你好！你叫什么名字？|Nǐ hǎo! Nǐ jiào shénme míngzi?|Halo! Siapa namamu?
A|我叫安迪，是小明的同学。|Wǒ jiào Āndí, shì Xiǎomíng de tóngxué.|Nama saya Andi, teman sekelas Xiaoming.
C|我来介绍一下：这是我妈妈，这是我哥哥和妹妹。|Wǒ lái jièshào yíxià: zhè shì wǒ māma, zhè shì wǒ gēge hé mèimei.|Saya perkenalkan: ini ibu saya, ini kakak laki-laki dan adik perempuan saya.
A|大家好！你家有几个孩子？|Dàjiā hǎo! Nǐ jiā yǒu jǐ ge háizi?|Halo semua! Keluargamu ada berapa anak?
C|三个：两个男孩子，一个女孩子。|Sān ge: liǎng ge nán háizi, yí ge nǚ háizi.|Tiga: dua anak laki-laki, satu anak perempuan.` }
      ],
      note: `<p><b>阿姨</b> (āyí, tante) dan <b>叔叔</b> (shūshu, om) dipakai anak-anak untuk menyapa orang dewasa yang bukan keluarga, seperti “Tante” dan “Om” di Indonesia. Kedua kata ini diajarkan di Tahap 3.</p>
<p>Orang Tionghoa sering memanggil teman dengan <b>小 + marga</b> (小王, untuk yang lebih muda) atau <b>老 + marga</b> (老王, untuk yang lebih tua dan akrab).</p>`
    },
    {
      id: '2-2', title: 'Sehari-hariku', zh: '你每天几点起床？',
      goals: ['Menceritakan rutinitas harian', 'Menyebut lamanya kegiatan dengan 小时', 'Memakai 每, 已经, 就 dan 再'],
      words: `
起床|qǐ chuáng|bangun tidur|2 y3|⏰
早上|zǎoshang|pagi|2 y3|🌄
晚上|wǎnshang|malam|2 y3|🌙
上班|shàng bān|masuk kerja|2
时间|shíjiān|waktu|2 y3
小时|xiǎoshí|jam (lamanya)|2 y3
每|měi|setiap|2 y3
已经|yǐjīng|sudah|2 y3
就|jiù|langsung, segera; justru|2 y3
再|zài|lagi (nanti)|2 y3
休息|xiūxi|istirahat|2 y3
洗|xǐ|mencuci|2 y3|🧼`,
      grammar: [
        { t: 'Setiap: 每 + kata satuan + 都', zh: '每……都', p: '<span class="pattern">每 + (kata satuan) + benda/waktu + 都 + kata kerja</span>. 都 hampir selalu menyertai 每.',
          ex: `我每天都六点起床。|Wǒ měi tiān dōu liù diǎn qǐ chuáng.|Setiap hari saya bangun jam enam.
每个学生都有书。|Měi ge xuésheng dōu yǒu shū.|Setiap murid punya buku.` },
        { t: 'Lamanya kegiatan: setelah kata kerja', zh: '时段', p: 'Jam/titik waktu (<b>几点</b>) diletakkan <i>sebelum</i> kata kerja, tetapi <b>lamanya</b> (两个小时, 十分钟) diletakkan <i>setelah</i> kata kerja.',
          ex: `我每天工作八个小时。|Wǒ měi tiān gōngzuò bā ge xiǎoshí.|Saya bekerja delapan jam setiap hari.
我休息十分钟。|Wǒ xiūxi shí fēnzhōng.|Saya istirahat sepuluh menit.
他睡了九个小时。|Tā shuì le jiǔ ge xiǎoshí.|Dia tidur sembilan jam.` },
        { t: '已经 … 了: sudah', zh: '已经……了', p: '<b>已经</b> + kata kerja/keadaan + <b>了</b> = sudah.',
          ex: `已经八点了！|Yǐjīng bā diǎn le!|Sudah jam delapan!
他已经起床了。|Tā yǐjīng qǐ chuáng le.|Dia sudah bangun.` },
        { t: '就: lebih awal / langsung', zh: '就', p: '<b>就</b> menekankan sesuatu terjadi lebih awal atau lebih cepat dari perkiraan, atau “langsung” setelah hal lain.',
          ex: `他六点就起床了。|Tā liù diǎn jiù qǐ chuáng le.|Dia jam enam sudah bangun. (pagi sekali)
我洗了手就吃饭。|Wǒ xǐ le shǒu jiù chī fàn.|Saya cuci tangan lalu langsung makan.` },
        { t: '再: lagi (untuk masa depan)', zh: '再', p: '<b>再</b> = lagi / nanti, untuk hal yang <i>belum</i> terjadi. 再见 = “bertemu lagi”.',
          ex: `请再说一次。|Qǐng zài shuō yí cì.|Tolong ulangi sekali lagi.
我们明天再去吧。|Wǒmen míngtiān zài qù ba.|Kita pergi lagi besok saja.` }
      ],
      dialogs: [
        { title: 'Pagi yang sibuk', lines: `
A|你每天几点起床？|Nǐ měi tiān jǐ diǎn qǐ chuáng?|Setiap hari kamu bangun jam berapa?
B|早上五点半。我六点就去上班了。|Zǎoshang wǔ diǎn bàn. Wǒ liù diǎn jiù qù shàng bān le.|Jam setengah enam. Jam enam saya sudah berangkat kerja.
A|太早了！你每天工作几个小时？|Tài zǎo le! Nǐ měi tiān gōngzuò jǐ ge xiǎoshí?|Pagi sekali! Setiap hari kerja berapa jam?
B|九个小时。晚上七点回家，洗洗衣服，看看电视，就睡觉了。|Jiǔ ge xiǎoshí. Wǎnshang qī diǎn huí jiā, xǐxi yīfu, kànkan diànshì, jiù shuìjiào le.|Sembilan jam. Malam jam tujuh pulang, mencuci baju, menonton TV, lalu tidur.
A|你要多休息！|Nǐ yào duō xiūxi!|Kamu harus banyak istirahat!` }
      ],
      note: `<p><b>半</b> (bàn, setengah) dipakai untuk jam: 五点半 = 5.30. Kata ini resminya ada di HSK 3.</p>
<p><b>要多 + kata kerja</b> = harus lebih banyak …: 要多休息 (banyak-banyak istirahat), 要多喝水 (banyak minum air).</p>`
    },
    {
      id: '2-3', title: 'Arah dan jarak', zh: '医院离这儿远吗？',
      goals: ['Bertanya dan menunjukkan arah', 'Menyebut jarak dengan 离', 'Memakai 从…到… dan 往'],
      words: `
离|lí|berjarak dari|2 y3
远|yuǎn|jauh|2 y3
近|jìn|dekat|2 y3
路|lù|jalan|2 y3|🛣️
往|wǎng|ke arah|2 y3
走|zǒu|berjalan; pergi|2 y3|🚶
左边|zuǒbian|sebelah kiri|2 y3|⬅️
右边|yòubian|sebelah kanan|2 y3|➡️
旁边|pángbiān|di samping|2 y3
外|wài|luar|2 y3
进|jìn|masuk|2 y3
出|chū|keluar|2 y3
到|dào|sampai, tiba; ke|2 y3
从|cóng|dari|2 y3
门|mén|pintu|2 y3|🚪`,
      grammar: [
        { t: 'Jarak: A 离 B + 远/近', zh: '离', p: '<span class="pattern">A + 离 + B + (很) 远/近</span> = A jauh/dekat dari B.',
          ex: `医院离这儿远吗？|Yīyuàn lí zhèr yuǎn ma?|Rumah sakit jauh dari sini?
我家离学校很近。|Wǒ jiā lí xuéxiào hěn jìn.|Rumah saya dekat dari sekolah.` },
        { t: 'Dari … sampai …: 从 … 到 …', zh: '从……到……', p: 'Untuk tempat atau waktu.',
          ex: `从我家到公司要走二十分钟。|Cóng wǒ jiā dào gōngsī yào zǒu èrshí fēnzhōng.|Dari rumah saya ke kantor perlu jalan dua puluh menit.
我从九点到五点工作。|Wǒ cóng jiǔ diǎn dào wǔ diǎn gōngzuò.|Saya bekerja dari jam sembilan sampai jam lima.` },
        { t: 'Ke arah: 往 + arah + kata kerja', zh: '往', p: '<span class="pattern">往 + 前/左/右 + 走</span> = jalan ke depan/kiri/kanan.',
          ex: `往前走。|Wǎng qián zǒu.|Jalan lurus ke depan.
到路口往右走。|Dào lùkǒu wǎng yòu zǒu.|Di persimpangan belok kanan.
商店在银行旁边。|Shāngdiàn zài yínháng pángbiān.|Toko ada di samping bank.` },
        { t: 'Masuk dan keluar: 进/出 + 来/去', zh: '进来 · 出去', p: '<b>来</b> = mendekati pembicara, <b>去</b> = menjauhi pembicara. 进来 = masuk (ke sini), 出去 = keluar (ke sana).',
          ex: `请进！|Qǐng jìn!|Silakan masuk!
他出去了。|Tā chūqu le.|Dia keluar.
外面很热，进来吧！|Wàimiàn hěn rè, jìnlai ba!|Di luar panas, masuklah!` }
      ],
      dialogs: [
        { title: 'Bertanya jalan', lines: `
A|请问，医院在哪儿？|Qǐngwèn, yīyuàn zài nǎr?|Permisi, rumah sakit di mana?
B|医院？离这儿不太远。|Yīyuàn? Lí zhèr bú tài yuǎn.|Rumah sakit? Tidak terlalu jauh dari sini.
A|怎么走？|Zěnme zǒu?|Lewat mana?
B|从这儿往前走，到第二个路口往左走。医院在一个商店旁边。|Cóng zhèr wǎng qián zǒu, dào dì-èr ge lùkǒu wǎng zuǒ zǒu. Yīyuàn zài yí ge shāngdiàn pángbiān.|Dari sini jalan lurus, di persimpangan kedua belok kiri. Rumah sakitnya di samping sebuah toko.
A|走路要多长时间？|Zǒu lù yào duō cháng shíjiān?|Jalan kaki perlu berapa lama?
B|十分钟就到了。|Shí fēnzhōng jiù dào le.|Sepuluh menit sudah sampai.` }
      ],
      note: `<p><b>请问</b> (qǐngwèn) = “Permisi, numpang tanya”. Selalu dipakai sebelum bertanya kepada orang yang tidak dikenal.</p>
<p><b>路口</b> = persimpangan, <b>红绿灯</b> (hónglǜdēng) = lampu lalu lintas. Arah mata angin: 东 (timur), 南 (selatan), 西 (barat), 北 (utara) dipelajari di Tahap 3.</p>`
    },
    {
      id: '2-4', title: 'Perjalanan dan hotel', zh: '我们一起去旅游吧！',
      goals: ['Bicara tentang rencana perjalanan', 'Memakai kendaraan umum, bandara dan stasiun', 'Memakai 第, 次 dan 一起'],
      words: `
旅游|lǚyóu|berwisata|2 y3|🧳
公共汽车|gōnggòng qìchē|bus umum|2 y3|🚌
火车站|huǒchēzhàn|stasiun kereta|2|🚉
机场|jīchǎng|bandara|2 y3|🛫
宾馆|bīnguǎn|hotel|2|🏨
房间|fángjiān|kamar|2 y3|🛏️
票|piào|tiket, karcis|2 y3|🎫
一起|yìqǐ|bersama-sama|2 y3|👨‍👩‍👧
第一|dì-yī|pertama|2 y3|🥇
次|cì|kali|2 y3
送|sòng|mengantar; memberi (hadiah)|2 y3|🎁`,
      grammar: [
        { t: 'Bersama: 和 … 一起 + kata kerja', zh: '一起', p: '<span class="pattern">A + 和 + B + 一起 + kata kerja</span>.',
          ex: `我和朋友一起去旅游。|Wǒ hé péngyou yìqǐ qù lǚyóu.|Saya berwisata bersama teman.
我们一起吃饭吧！|Wǒmen yìqǐ chī fàn ba!|Ayo kita makan bersama!` },
        { t: 'Urutan: 第 + angka', zh: '第', p: '<span class="pattern">第 + angka + kata satuan</span> = ke-…: 第一次 (pertama kali), 第二天 (hari kedua).',
          ex: `这是我第一次来中国。|Zhè shì wǒ dì-yī cì lái Zhōngguó.|Ini pertama kali saya datang ke Tiongkok.
第三个房间是我的。|Dì-sān ge fángjiān shì wǒ de.|Kamar ketiga punya saya.` },
        { t: 'Berapa kali: kata kerja + angka + 次', zh: '次', p: '<b>次</b> (kali) diletakkan setelah kata kerja.',
          ex: `我去过两次北京。|Wǒ qù guo liǎng cì Běijīng.|Saya sudah dua kali ke Beijing.
一个星期上三次课。|Yí ge xīngqī shàng sān cì kè.|Seminggu tiga kali pelajaran.` },
        { t: 'Mengantar: 送 + orang + 去 + tempat', zh: '送', p: '<b>送</b> = mengantar seseorang, atau memberi hadiah: 送你一本书.',
          ex: `我送你去机场。|Wǒ sòng nǐ qù jīchǎng.|Saya antar kamu ke bandara.
妈妈送我一个手表。|Māma sòng wǒ yí ge shǒubiǎo.|Ibu memberi saya sebuah jam tangan.` }
      ],
      dialogs: [
        { title: 'Rencana liburan', lines: `
A|这个星期六我们一起去北京旅游吧！|Zhège xīngqīliù wǒmen yìqǐ qù Běijīng lǚyóu ba!|Sabtu ini ayo kita berwisata ke Beijing!
B|好啊！怎么去？坐飞机还是坐火车？|Hǎo a! Zěnme qù? Zuò fēijī háishi zuò huǒchē?|Ayo! Naik apa? Pesawat atau kereta?
A|坐火车吧，火车票不贵。|Zuò huǒchē ba, huǒchē piào bú guì.|Kereta saja, tiket kereta tidak mahal.
B|宾馆呢？|Bīnguǎn ne?|Hotelnya?
A|我已经找了一个宾馆，离火车站很近。房间也很大。|Wǒ yǐjīng zhǎo le yí ge bīnguǎn, lí huǒchēzhàn hěn jìn. Fángjiān yě hěn dà.|Saya sudah cari hotel, dekat stasiun. Kamarnya juga besar.
B|太好了！这是我第一次去北京。|Tài hǎo le! Zhè shì wǒ dì-yī cì qù Běijīng.|Bagus sekali! Ini pertama kalinya saya ke Beijing.` }
      ],
      note: `<p><b>还是</b> (háishi) = “atau” dalam <i>pertanyaan</i> pilihan: 你喝茶还是喝咖啡？ Diajarkan lengkap di Tahap 3.</p>
<p>Di Tiongkok, kereta cepat (高铁 gāotiě) menghubungkan hampir semua kota besar. Tiket dibeli dengan paspor.</p>`
    },
    {
      id: '2-5', title: 'Memesan makanan', zh: '服务员，我要一碗面条！',
      goals: ['Memesan di restoran dan kedai', 'Memakai 要, 可以 dan 吧', 'Menawar: 贵 dan 便宜'],
      words: `
服务员|fúwùyuán|pelayan|2 y3|🧑‍🍳
要|yào|mau, minta; perlu; harus|2 y3
可以|kěyǐ|boleh, bisa|2 y3|👌
吧|ba|(partikel ajakan / dugaan)|2 y3
鸡蛋|jīdàn|telur ayam|2 y3|🥚
面条|miàntiáo|mi|2 y3|🍜
羊肉|yángròu|daging kambing|2|🍖
牛奶|niúnǎi|susu sapi|2 y3|🥛
咖啡|kāfēi|kopi|2 y3|☕
西瓜|xīguā|semangka|2 y3|🍉
贵|guì|mahal|2 y3|💎
便宜|piányi|murah|2 y3|🏷️`,
      grammar: [
        { t: 'Memesan dengan 要', zh: '要', p: '<span class="pattern">我要 + jumlah + benda</span> = Saya mau/minta …. Lebih tegas daripada 想.',
          ex: `服务员，我要一碗面条。|Fúwùyuán, wǒ yào yì wǎn miàntiáo.|Mbak/Mas, saya pesan semangkuk mi.
你要什么？|Nǐ yào shénme?|Kamu mau apa?
我要一杯咖啡和两个鸡蛋。|Wǒ yào yì bēi kāfēi hé liǎng ge jīdàn.|Saya mau secangkir kopi dan dua telur.` },
        { t: 'Izin: 可以', zh: '可以', p: '<b>可以</b> = boleh/bisa (diizinkan). Untuk menjawab: 可以 / 不可以 (atau 不行 bù xíng).',
          ex: `我可以坐这儿吗？|Wǒ kěyǐ zuò zhèr ma?|Boleh saya duduk di sini?
可以，请坐。|Kěyǐ, qǐng zuò.|Boleh, silakan duduk.
可以便宜一点儿吗？|Kěyǐ piányi yìdiǎnr ma?|Bisa lebih murah sedikit?` },
        { t: '吧: ajakan, saran, dugaan', zh: '吧', p: '<b>吧</b> di akhir kalimat melunakkan kalimat: ajakan (“ayo …”), saran (“… saja”), atau dugaan (“…, kan?”).',
          ex: `我们走吧。|Wǒmen zǒu ba.|Ayo kita pergi.
你是安迪吧？|Nǐ shì Āndí ba?|Kamu Andi, kan?
喝牛奶吧。|Hē niúnǎi ba.|Minum susu saja.` }
      ],
      dialogs: [
        { title: 'Di kedai mi', lines: `
A|服务员！|Fúwùyuán!|Mas!
B|您好，您要什么？|Nín hǎo, nín yào shénme?|Halo, Anda mau pesan apa?
A|我要一碗羊肉面条。|Wǒ yào yì wǎn yángròu miàntiáo.|Saya pesan semangkuk mi daging kambing.
B|好的。喝什么？|Hǎo de. Hē shénme?|Baik. Minumnya apa?
A|有西瓜汁吗？|Yǒu xīguā zhī ma?|Ada jus semangka?
B|没有西瓜汁，有牛奶和咖啡。|Méiyǒu xīguā zhī, yǒu niúnǎi hé kāfēi.|Tidak ada jus semangka, ada susu dan kopi.
A|那我要一杯咖啡吧。|Nà wǒ yào yì bēi kāfēi ba.|Kalau begitu saya pesan kopi saja.` },
        { title: 'Di pasar', lines: `
A|这个西瓜多少钱？|Zhège xīguā duōshao qián?|Semangka ini berapa?
B|二十五块。|Èrshíwǔ kuài.|Dua puluh lima yuan.
A|太贵了！可以便宜一点儿吗？|Tài guì le! Kěyǐ piányi yìdiǎnr ma?|Mahal sekali! Bisa lebih murah?
B|二十块吧。|Èrshí kuài ba.|Dua puluh yuan saja deh.
A|好，我要一个。|Hǎo, wǒ yào yí ge.|Oke, saya ambil satu.` }
      ],
      note: `<p><b>碗</b> (wǎn, mangkuk) dan <b>汁</b> (zhī, jus) muncul di dialog. 碗 masuk HSK 3.</p>
<p>Di Tiongkok, pembayaran hampir selalu memakai ponsel (WeChat Pay atau Alipay). Uang tunai masih diterima tetapi jarang dipakai.</p>`
    },
    {
      id: '2-6', title: 'Warna dan barang', zh: '你喜欢什么颜色？',
      goals: ['Menyebut warna', 'Memakai kata satuan 件 dan bentuk “yang merah” (红的)', 'Membedakan 买 dan 卖'],
      words: `
颜色|yánsè|warna|2 y3|🎨
红|hóng|merah|2 y3|🔴
白|bái|putih|2 y3|⚪
黑|hēi|hitam|2 y3|⚫
黄|huáng|kuning|x y3|🟡
件|jiàn|(satuan baju, urusan)|2 y3
卖|mài|menjual|2 y3
穿|chuān|memakai (baju, sepatu)|2 y3|👗
手表|shǒubiǎo|jam tangan|2 y3|⌚
手机|shǒujī|ponsel, HP|2 y3|📱
新|xīn|baru|2 y3|✨
铅笔|qiānbǐ|pensil|2 y3|✏️
报纸|bàozhǐ|koran|2|📰`,
      grammar: [
        { t: 'Satuan baju: 件', zh: '件', p: '<b>件</b> untuk baju atas dan urusan: 一件衣服, 一件事情. Celana dan rok memakai 条 (Tahap 3).',
          ex: `这件衣服多少钱？|Zhè jiàn yīfu duōshao qián?|Baju ini berapa?
我买了两件新衣服。|Wǒ mǎi le liǎng jiàn xīn yīfu.|Saya membeli dua baju baru.
今天你穿红衣服，真漂亮！|Jīntiān nǐ chuān hóng yīfu, zhēn piàoliang!|Hari ini kamu pakai baju merah, cantik sekali!` },
        { t: '“Yang merah”: kata sifat + 的', zh: '……的', p: 'Jika bendanya sudah jelas, cukup <b>kata sifat + 的</b>: 红的 (yang merah), 新的 (yang baru), 我的 (punya saya).',
          ex: `你要红的还是白的？|Nǐ yào hóng de háishi bái de?|Kamu mau yang merah atau yang putih?
我要黑的。|Wǒ yào hēi de.|Saya mau yang hitam.
这个手机是新的。|Zhège shǒujī shì xīn de.|HP ini (yang) baru.` },
        { t: '买 mǎi dan 卖 mài', zh: '买 · 卖', p: 'Hanya beda nada dan satu bagian hanzi: <b>买</b> (nada 3) = membeli, <b>卖</b> (nada 4, ada 十 di atas) = menjual.',
          ex: `这个商店卖手机吗？|Zhège shāngdiàn mài shǒujī ma?|Toko ini menjual HP?
我想买一个手表。|Wǒ xiǎng mǎi yí ge shǒubiǎo.|Saya ingin membeli jam tangan.` }
      ],
      dialogs: [
        { title: 'Memilih HP', lines: `
A|你好，你们卖手机吗？|Nǐ hǎo, nǐmen mài shǒujī ma?|Halo, kalian jual HP?
B|卖。您喜欢什么颜色？有白的、黑的和红的。|Mài. Nín xǐhuan shénme yánsè? Yǒu bái de, hēi de hé hóng de.|Jual. Anda suka warna apa? Ada yang putih, hitam, dan merah.
A|我要白的。这是新的吗？|Wǒ yào bái de. Zhè shì xīn de ma?|Saya mau yang putih. Ini yang baru?
B|是新的。|Shì xīn de.|Ya, yang baru.` }
      ],
      note: `<p><b>Arti warna dalam budaya Tionghoa:</b> <span style="color:var(--bad)">merah (红)</span> = keberuntungan dan perayaan (angpao, Imlek, pernikahan). <b>Putih (白)</b> dan hitam sering berhubungan dengan duka. Warna lain: 绿 (hijau), 蓝 (biru) di Tahap 3.</p>`
    },
    {
      id: '2-7', title: 'Tubuh dan olahraga', zh: '他跑得很快',
      goals: ['Bicara tentang kesehatan dan olahraga', 'Memakai pelengkap keadaan 得 (跑得很快)', 'Menyebut bagian tubuh sederhana'],
      words: `
身体|shēntǐ|badan, kesehatan|2 y3|🧍
手|shǒu|tangan|x y1|✋
眼睛|yǎnjing|mata|2 y2|👁️
生病|shēng bìng|sakit, jatuh sakit|2 y3|🤒
药|yào|obat|2 y3|💊
累|lèi|lelah|2 y3|😩
运动|yùndòng|olahraga|2 y3|🏃
跑步|pǎo bù|lari|2 y3|🏃‍♂️
游泳|yóu yǒng|berenang|2 y3|🏊
打篮球|dǎ lánqiú|bermain basket|2 y3|🏀
踢足球|tī zúqiú|bermain sepak bola|2 y3|⚽
快|kuài|cepat|2 y3|🐇
慢|màn|lambat|2 y3|🐢
得|de|(partikel pelengkap: …-nya)|2 y3`,
      grammar: [
        { t: 'Bagaimana kegiatannya: V + 得 + kata sifat', zh: '得', p: '<span class="pattern">kata kerja + 得 + (很) + kata sifat</span> menilai cara/hasil kegiatan. Negatif: V 得 + 不 + adj.',
          ex: `他跑得很快。|Tā pǎo de hěn kuài.|Larinya cepat.
你说得太快了。|Nǐ shuō de tài kuài le.|Kamu bicara terlalu cepat.
我游得不好。|Wǒ yóu de bù hǎo.|Renang saya tidak bagus.` },
        { t: 'Jika ada objek: ulangi kata kerjanya', zh: 'V O V 得', p: '<span class="pattern">(kata kerja) + objek + kata kerja + 得 + adj</span>, atau objek dipindah ke depan.',
          ex: `他打篮球打得很好。|Tā dǎ lánqiú dǎ de hěn hǎo.|Main basketnya bagus.
她汉语说得很好。|Tā Hànyǔ shuō de hěn hǎo.|Bahasa Mandarinnya bagus.` },
        { t: 'Sakit dan minum obat', zh: '生病 · 吃药', p: 'Obat “dimakan”: <b>吃药</b>, bukan 喝药. 生病了 = jatuh sakit.',
          ex: `我生病了，今天不能去上班。|Wǒ shēng bìng le, jīntiān bù néng qù shàng bān.|Saya sakit, hari ini tidak bisa masuk kerja.
你吃药了吗？|Nǐ chī yào le ma?|Sudah minum obat?
眼睛累了，休息一下吧。|Yǎnjing lèi le, xiūxi yíxià ba.|Matamu lelah, istirahatlah sebentar.` }
      ],
      dialogs: [
        { title: 'Olahraga apa?', lines: `
A|你喜欢什么运动？|Nǐ xǐhuan shénme yùndòng?|Kamu suka olahraga apa?
B|我喜欢踢足球，也喜欢游泳。你呢？|Wǒ xǐhuan tī zúqiú, yě xǐhuan yóu yǒng. Nǐ ne?|Saya suka sepak bola, juga suka berenang. Kamu?
A|我每天早上跑步。|Wǒ měi tiān zǎoshang pǎo bù.|Saya lari setiap pagi.
B|你跑得快吗？|Nǐ pǎo de kuài ma?|Larimu cepat?
A|不快，跑得很慢！可是身体很好。|Bú kuài, pǎo de hěn màn! Kěshì shēntǐ hěn hǎo.|Tidak cepat, lambat sekali! Tapi badan jadi sehat.` }
      ],
      note: `<p>Ada <b>tiga “de”</b> dengan bunyi sama: <b>的</b> (milik/sifat: 我的书), <b>得</b> (setelah kata kerja: 跑得快), dan <b>地</b> (sebelum kata kerja: 慢慢地走, Tahap 3).</p>
<p>Basket “dipukul” (打篮球), sepak bola “ditendang” (踢足球). Main badminton: 打羽毛球 (dǎ yǔmáoqiú), olahraga favorit di Indonesia dan Tiongkok!</p>`
    },
    {
      id: '2-8', title: 'Ulang tahun dan pesta', zh: '祝你生日快乐！',
      goals: ['Mengucapkan selamat ulang tahun', 'Mengatakan kegiatan yang sedang berlangsung (正在 … 呢)', 'Bicara tentang harapan dan persiapan'],
      words: `
生日|shēngrì|ulang tahun|2 y3|🎂
快乐|kuàilè|gembira, bahagia|2 y3|🥳
唱歌|chàng gē|bernyanyi|2 y3|🎤
跳舞|tiào wǔ|menari|2 y3|💃
玩|wán|bermain|2 y3|🧸
笑|xiào|tertawa, tersenyum|2 y3|😄
希望|xīwàng|berharap; harapan|2 y3
准备|zhǔnbèi|menyiapkan, bersiap|2 y3
开始|kāishǐ|mulai|2 y3
正在|zhèngzài|sedang|2 y3`,
      grammar: [
        { t: 'Sedang: 正在 / 在 + kata kerja + 呢', zh: '正在……呢', p: '<span class="pattern">(正)在 + kata kerja + (呢)</span> = sedang melakukan.',
          ex: `你在做什么呢？|Nǐ zài zuò shénme ne?|Kamu sedang apa?
我正在准备生日蛋糕。|Wǒ zhèngzài zhǔnbèi shēngrì dàngāo.|Saya sedang menyiapkan kue ulang tahun.
他们正在唱歌呢。|Tāmen zhèngzài chàng gē ne.|Mereka sedang bernyanyi.` },
        { t: 'Harapan: 希望 + kalimat', zh: '希望', p: '<b>希望</b> diikuti langsung oleh kalimat lengkap.',
          ex: `我希望你每天都快乐。|Wǒ xīwàng nǐ měi tiān dōu kuàilè.|Saya berharap kamu bahagia setiap hari.
希望明天不下雨。|Xīwàng míngtiān bú xià yǔ.|Semoga besok tidak hujan.` },
        { t: 'Mulai: 开始 + kata kerja', zh: '开始', p: '',
          ex: `我们开始唱歌吧！|Wǒmen kāishǐ chàng gē ba!|Ayo mulai bernyanyi!
我去年开始学习汉语。|Wǒ qùnián kāishǐ xuéxí Hànyǔ.|Saya mulai belajar bahasa Mandarin tahun lalu.` }
      ],
      dialogs: [
        { title: 'Pesta ulang tahun', lines: `
A|喂，你在做什么呢？|Wéi, nǐ zài zuò shénme ne?|Halo, kamu sedang apa?
B|我正在准备晚上的生日会。今天是我妹妹的生日。|Wǒ zhèngzài zhǔnbèi wǎnshang de shēngrì huì. Jīntiān shì wǒ mèimei de shēngrì.|Saya sedang menyiapkan pesta ulang tahun nanti malam. Hari ini ulang tahun adik perempuan saya.
A|她几岁了？|Tā jǐ suì le?|Dia umur berapa sekarang?
B|十岁了。晚上我们唱歌、跳舞，一起玩。你也来吧！|Shí suì le. Wǎnshang wǒmen chàng gē, tiào wǔ, yìqǐ wán. Nǐ yě lái ba!|Sepuluh tahun. Malam ini kami bernyanyi, menari, main bersama. Kamu datang juga ya!
A|好！几点开始？|Hǎo! Jǐ diǎn kāishǐ?|Oke! Mulai jam berapa?
B|七点。|Qī diǎn.|Jam tujuh.
A|祝你妹妹生日快乐！|Zhù nǐ mèimei shēngrì kuàilè!|Selamat ulang tahun untuk adikmu!` }
      ],
      note: `<p>Lagu ulang tahun versi Mandarin: <b>祝你生日快乐</b> (Zhù nǐ shēngrì kuàilè), dinyanyikan dengan nada lagu “Happy Birthday”. 祝 (zhù, mengucapkan semoga) masuk HSK 3.</p>
<p>Di Tiongkok, orang yang berulang tahun sering makan <b>长寿面</b> (chángshòu miàn), “mi panjang umur”.</p>`
    },
    {
      id: '2-9', title: 'Di kelas dan ujian', zh: '你听懂了吗？',
      goals: ['Memakai bahasa kelas: bertanya, menjawab, minta tolong', 'Memakai pelengkap hasil: 完, 懂, 错, 对', 'Memakai 给, 告诉, 问 dengan dua objek'],
      words: `
教室|jiàoshì|ruang kelas|2 y3|🏫
课|kè|pelajaran, kelas|2 y3
考试|kǎoshì|ujian|2 y3|📝
题|tí|soal|2 y3
问题|wèntí|pertanyaan; masalah|2 y3|❓
问|wèn|bertanya|2 y3
懂|dǒng|mengerti|2 y3|💡
意思|yìsi|arti, makna|2 y3
错|cuò|salah|2 y3|❌
对|duì|benar; terhadap|2 y3|✅
完|wán|selesai|2 y3
告诉|gàosu|memberi tahu|2 y3
帮助|bāngzhù|membantu; bantuan|2 y3
说话|shuō huà|berbicara|2 y3|💬
给|gěi|memberi; untuk|2 y3|🤲`,
      grammar: [
        { t: 'Pelengkap hasil: V + 完/懂/错/对', zh: '结果补语', p: 'Kata kedua menunjukkan <b>hasil</b> dari kata kerja: 看完 (selesai membaca), 听懂 (mendengar dan paham), 写错 (salah menulis). Negatif: <b>没 + V + hasil</b>.',
          ex: `你听懂了吗？|Nǐ tīngdǒng le ma?|Kamu paham (yang didengar)?
我没听懂，请再说一次。|Wǒ méi tīngdǒng, qǐng zài shuō yí cì.|Saya tidak paham, tolong ulangi.
这个字你写错了。|Zhège zì nǐ xiěcuò le.|Huruf ini kamu tulis salah.
我做完作业了。|Wǒ zuòwán zuòyè le.|Saya sudah selesai mengerjakan PR.` },
        { t: 'Dua objek: 告诉/问/给 + orang + hal', zh: '双宾语', p: '<span class="pattern">告诉/问/给 + orang + sesuatu</span>.',
          ex: `老师告诉我们明天考试。|Lǎoshī gàosu wǒmen míngtiān kǎoshì.|Guru memberi tahu kami besok ujian.
我想问你一个问题。|Wǒ xiǎng wèn nǐ yí ge wèntí.|Saya ingin bertanya satu hal padamu.
他给我一支铅笔。|Tā gěi wǒ yì zhī qiānbǐ.|Dia memberi saya sebatang pensil.` },
        { t: 'Untuk seseorang: 给 + orang + kata kerja', zh: '给', p: '<b>给</b> sebelum kata kerja = untuk/kepada.',
          ex: `我给你介绍一下。|Wǒ gěi nǐ jièshào yíxià.|Saya kenalkan kepadamu.
晚上给我打电话。|Wǎnshang gěi wǒ dǎ diànhuà.|Telepon saya nanti malam.` },
        { t: 'Bahasa kelas yang wajib', zh: '课堂用语', p: '',
          ex: `这个字是什么意思？|Zhège zì shì shénme yìsi?|Huruf ini artinya apa?
“谢谢”用印尼语怎么说？|"Xièxie" yòng Yìnníyǔ zěnme shuō?|“Xièxie” dalam bahasa Indonesia bagaimana?
老师，我有一个问题。|Lǎoshī, wǒ yǒu yí ge wèntí.|Bu guru, saya ada pertanyaan.
对不对？|Duì bu duì?|Benar atau tidak?` }
      ],
      dialogs: [
        { title: 'Sebelum ujian', lines: `
A|老师，明天考试吗？|Lǎoshī, míngtiān kǎoshì ma?|Bu, besok ujian?
B|对。明天上午九点在三〇二教室考试。|Duì. Míngtiān shàngwǔ jiǔ diǎn zài sān líng èr jiàoshì kǎoshì.|Ya. Besok jam sembilan pagi ujian di kelas 302.
A|老师，这个题我不懂。“已经”是什么意思？|Lǎoshī, zhège tí wǒ bù dǒng. "Yǐjīng" shì shénme yìsi?|Bu, soal ini saya tidak mengerti. “Yijing” artinya apa?
B|“已经”就是“sudah”的意思。听懂了吗？|"Yǐjīng" jiù shì "sudah" de yìsi. Tīngdǒng le ma?|“Yijing” artinya “sudah”. Paham?
A|懂了，谢谢老师的帮助！|Dǒng le, xièxie lǎoshī de bāngzhù!|Paham, terima kasih atas bantuan Ibu!` }
      ],
      note: `<p><b>对</b> punya dua arti: “benar” (你说得对) dan “terhadap” (对我很好, baik kepada saya). <b>对不起</b> secara harfiah “tidak bisa menghadap”, yaitu meminta maaf.</p>`
    },
    {
      id: '2-10', title: 'Membandingkan', zh: '哥哥比我高',
      goals: ['Membandingkan dengan 比', 'Menyatakan “paling” dengan 最', 'Memakai 非常, 真 dan 还'],
      words: `
比|bǐ|dibanding|2 y3
高|gāo|tinggi|2 y3|🦒
长|cháng|panjang|2 y3|📏
最|zuì|paling|2 y3|🏆
非常|fēicháng|sangat, luar biasa|2 y3
真|zhēn|sungguh, benar-benar|2 y3
还|hái|masih; lagi; lebih|2 y3`,
      grammar: [
        { t: 'A 比 B + kata sifat', zh: '比', p: '<span class="pattern">A + 比 + B + kata sifat</span>. <u>Jangan</u> memakai 很 di sini (salah: 他比我很高). Untuk menambah selisih: 一点儿 (sedikit), 多了 (jauh), atau angka.',
          ex: `哥哥比我高。|Gēge bǐ wǒ gāo.|Kakak lebih tinggi daripada saya.
今天比昨天冷一点儿。|Jīntiān bǐ zuótiān lěng yìdiǎnr.|Hari ini sedikit lebih dingin daripada kemarin.
他比我大三岁。|Tā bǐ wǒ dà sān suì.|Dia tiga tahun lebih tua dari saya.` },
        { t: 'Lebih lagi: 比 … 还/更', zh: '还', p: 'Untuk “bahkan lebih …”: <span class="pattern">A 比 B 还 + adj</span>.',
          ex: `妹妹比姐姐还高！|Mèimei bǐ jiějie hái gāo!|Adiknya bahkan lebih tinggi daripada kakaknya!` },
        { t: 'Tidak lebih: 没有', zh: 'A 没有 B ……', p: 'Negatif perbandingan: <span class="pattern">A + 没有 + B + (那么) + adj</span> = A tidak se-… B.',
          ex: `我没有哥哥高。|Wǒ méiyǒu gēge gāo.|Saya tidak setinggi kakak.
北京没有雅加达热。|Běijīng méiyǒu Yǎjiādá rè.|Beijing tidak sepanas Jakarta.` },
        { t: 'Paling: 最; sangat: 非常, 真', zh: '最 · 非常 · 真', p: '<b>最</b> + adj = paling. <b>非常</b> lebih kuat dari 很. <b>真</b> + adj untuk seruan: 真好! (Sungguh bagus!).',
          ex: `我们班他最高。|Wǒmen bān tā zuì gāo.|Di kelas kami dia yang paling tinggi.
这个电影非常好。|Zhège diànyǐng fēicháng hǎo.|Film ini sangat bagus.
你的头发真长！|Nǐ de tóufa zhēn cháng!|Rambutmu panjang sekali!` }
      ],
      dialogs: [
        { title: 'Kakak beradik', lines: `
A|这是你哥哥吗？他真高！|Zhè shì nǐ gēge ma? Tā zhēn gāo!|Ini kakakmu? Tinggi sekali!
B|是。他比我高十公分，是我们家最高的。|Shì. Tā bǐ wǒ gāo shí gōngfēn, shì wǒmen jiā zuì gāo de.|Ya. Dia sepuluh senti lebih tinggi dari saya, yang paling tinggi di keluarga kami.
A|他比你大吗？|Tā bǐ nǐ dà ma?|Dia lebih tua darimu?
B|大两岁。可是他跑得没有我快！|Dà liǎng suì. Kěshì tā pǎo de méiyǒu wǒ kuài!|Lebih tua dua tahun. Tapi larinya tidak secepat saya!` }
      ],
      note: `<p><b>长</b> punya dua bacaan: <b>cháng</b> (panjang) dan <b>zhǎng</b> (tumbuh; kepala/pemimpin, misalnya 校长 kepala sekolah). Hanzi dengan lebih dari satu bacaan disebut 多音字.</p>`
    },
    {
      id: '2-11', title: 'Cuaca dan pengalaman', zh: '你去过中国吗？',
      goals: ['Menceritakan pengalaman dengan 过', 'Menyatakan pendapat dengan 觉得', 'Menyebut cuaca lebih lengkap'],
      words: `
晴|qíng|cerah|2 y3|☀️
阴|yīn|mendung|2 y3|☁️
雪|xuě|salju|2 y3|❄️
日|rì|matahari; hari; tanggal|2
去年|qùnián|tahun lalu|2 y3
过|guo|(partikel: pernah)|2 y3
着|zhe|(partikel: keadaan berlangsung)|2
觉得|juéde|merasa, berpendapat|2 y3
可能|kěnéng|mungkin|2 y3`,
      grammar: [
        { t: 'Pernah: kata kerja + 过', zh: '过', p: '<span class="pattern">kata kerja + 过</span> = pernah mengalami. Negatif: <b>没 + kata kerja + 过</b>.',
          ex: `你去过中国吗？|Nǐ qù guo Zhōngguó ma?|Kamu pernah ke Tiongkok?
我去过一次。|Wǒ qù guo yí cì.|Pernah sekali.
我没吃过羊肉。|Wǒ méi chī guo yángròu.|Saya belum pernah makan daging kambing.` },
        { t: 'Pendapat: 觉得', zh: '觉得', p: '<b>我觉得 …</b> = menurut saya / saya merasa ….',
          ex: `我觉得北京很漂亮。|Wǒ juéde Běijīng hěn piàoliang.|Menurut saya Beijing indah.
你觉得这个怎么样？|Nǐ juéde zhège zěnmeyàng?|Menurutmu ini bagaimana?` },
        { t: 'Keadaan yang tetap: kata kerja + 着', zh: '着', p: '<b>着</b> menunjukkan keadaan yang sedang berlangsung atau tetap: 门开着 (pintunya terbuka).',
          ex: `门开着。|Mén kāi zhe.|Pintunya (dalam keadaan) terbuka.
他笑着说：“没关系。”|Tā xiào zhe shuō: "Méi guānxi."|Dia berkata sambil tersenyum: “Tidak apa-apa.”` },
        { t: 'Mungkin: 可能', zh: '可能', p: '<b>可能</b> sebelum kata kerja, atau di awal kalimat.',
          ex: `明天可能下雪。|Míngtiān kěnéng xià xuě.|Besok mungkin turun salju.
他可能不来了。|Tā kěnéng bù lái le.|Dia mungkin tidak jadi datang.` }
      ],
      dialogs: [
        { title: 'Pernah melihat salju?', lines: `
A|你看过雪吗？|Nǐ kàn guo xuě ma?|Kamu pernah melihat salju?
B|看过。去年一月我去过北京，那儿下雪了。|Kàn guo. Qùnián yīyuè wǒ qù guo Běijīng, nàr xià xuě le.|Pernah. Januari tahun lalu saya ke Beijing, di sana turun salju.
A|你觉得北京的冬天怎么样？|Nǐ juéde Běijīng de dōngtiān zěnmeyàng?|Menurutmu musim dingin di Beijing bagaimana?
B|非常冷！可是天气很好，常常是晴天。|Fēicháng lěng! Kěshì tiānqì hěn hǎo, chángcháng shì qíngtiān.|Dingin sekali! Tapi cuacanya bagus, sering cerah.
A|今天阴天，可能会下雨。|Jīntiān yīntiān, kěnéng huì xià yǔ.|Hari ini mendung, mungkin akan hujan.` }
      ],
      note: `<p>Prakiraan cuaca: 晴天 (hari cerah), 阴天 (mendung), 下雨 (hujan), 下雪 (salju), 刮风 (berangin, Tahap 3). Indonesia hanya punya musim hujan (雨季 yǔjì) dan kemarau (旱季 hànjì).</p>`
    },
    {
      id: '2-12', title: 'Alasan dan permintaan', zh: '因为……所以……',
      goals: ['Menyatakan alasan dan akibat', 'Menyatakan pertentangan dengan 虽然…但是', 'Menyuruh, melarang dan meminta tolong'],
      words: `
因为|yīnwèi|karena|2 y3
所以|suǒyǐ|maka, jadi|2 y3
虽然|suīrán|walaupun|2 y3
但是|dànshì|tetapi|2 y3
为什么|wèi shénme|mengapa|2 y3|🤔
知道|zhīdào|tahu|2 y3
事情|shìqing|hal, urusan|2 y3
公司|gōngsī|perusahaan, kantor|2|🏢
忙|máng|sibuk|2 y3
找|zhǎo|mencari|2 y3|🔍
等|děng|menunggu|2 y3|⏳
让|ràng|menyuruh; membiarkan|2 y3
别|bié|jangan|2 y3|🚫
一下|yíxià|sebentar, sedikit|2 y3`,
      grammar: [
        { t: 'Sebab-akibat: 因为 … 所以 …', zh: '因为……所以……', p: 'Boleh dipakai keduanya, atau salah satu saja.',
          ex: `因为下雨，所以我没去。|Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.|Karena hujan, saya tidak pergi.
你为什么不来？|Nǐ wèi shénme bù lái?|Kenapa kamu tidak datang?
因为我很忙。|Yīnwèi wǒ hěn máng.|Karena saya sibuk.` },
        { t: 'Walaupun … tetapi …: 虽然 … 但是 …', zh: '虽然……但是……', p: 'Dalam bahasa Mandarin, keduanya biasanya dipakai bersamaan (dalam bahasa Indonesia cukup salah satu).',
          ex: `虽然汉语很难，但是很有意思。|Suīrán Hànyǔ hěn nán, dànshì hěn yǒu yìsi.|Walaupun bahasa Mandarin sulit, tetapi menarik.
虽然他很忙，但是每天都运动。|Suīrán tā hěn máng, dànshì měi tiān dōu yùndòng.|Walaupun sibuk, dia berolahraga setiap hari.` },
        { t: 'Menyuruh: A 让 B + kata kerja', zh: '让', p: '<b>让</b> = menyuruh atau membiarkan seseorang melakukan sesuatu.',
          ex: `妈妈让我早点儿睡觉。|Māma ràng wǒ zǎo diǎnr shuìjiào.|Ibu menyuruh saya tidur lebih awal.
让我想一下。|Ràng wǒ xiǎng yíxià.|Biar saya pikir sebentar.` },
        { t: 'Jangan: 别 + kata kerja; sebentar: V + 一下', zh: '别 · 一下', p: '<b>别</b> = jangan (= 不要). <b>V + 一下</b> membuat permintaan lebih ringan: “tolong … sebentar”.',
          ex: `别等我了。|Bié děng wǒ le.|Jangan tunggu saya lagi.
请等一下。|Qǐng děng yíxià.|Tunggu sebentar.
你知道他在哪儿吗？我找一下他。|Nǐ zhīdào tā zài nǎr ma? Wǒ zhǎo yíxià tā.|Kamu tahu dia di mana? Saya mau mencarinya sebentar.` }
      ],
      dialogs: [
        { title: 'Terlambat', lines: `
A|你为什么现在才来？我等了你半个小时！|Nǐ wèi shénme xiànzài cái lái? Wǒ děng le nǐ bàn ge xiǎoshí!|Kenapa baru datang sekarang? Saya menunggumu setengah jam!
B|对不起！因为公司有很多事情，所以我来晚了。|Duìbuqǐ! Yīnwèi gōngsī yǒu hěn duō shìqing, suǒyǐ wǒ lái wǎn le.|Maaf! Karena di kantor banyak urusan, jadi saya terlambat.
A|你最近很忙吗？|Nǐ zuìjìn hěn máng ma?|Akhir-akhir ini kamu sibuk?
B|虽然很忙，但是我很喜欢这个工作。|Suīrán hěn máng, dànshì wǒ hěn xǐhuan zhège gōngzuò.|Walaupun sibuk, tapi saya suka pekerjaan ini.
A|好吧。别站着了，我们去吃饭吧！|Hǎo ba. Bié zhàn zhe le, wǒmen qù chī fàn ba!|Ya sudah. Jangan berdiri saja, ayo kita makan!` }
      ],
      note: `<p><b>才</b> (cái, baru) adalah kebalikan dari 就: 他八点就来了 (jam delapan sudah datang, lebih awal) vs 他十点才来 (jam sepuluh baru datang, terlambat).</p>
<p><b>Selamat, Tahap 2 selesai!</b> Sekarang kamu mengenal sekitar 300 kata, setara HSK 2, YCT 3, dan HSK 3.0 level 1. Coba <a href="#/ujian/hsk2">simulasi HSK 2</a>, <a href="#/ujian/yct3">YCT 3</a>, atau <a href="#/ujian/yctk1">YCT Speaking Dasar</a>.</p>`
    }
  ]
});
