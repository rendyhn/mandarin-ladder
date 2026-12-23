/* Tahap 4, part 3: lessons 4-17 … 4-24. Same format as stage4.js. */
S4.push(
  {
    id: '4-17', title: 'Menjaga bumi', zh: '保护地球，从小事开始',
    goals: ['Bicara tentang polusi dan lingkungan', 'Menjelaskan sebab dan akibat: 由于…因此…', 'Membedakan 所有, 一切, 全部 dan 任何'],
    words: `
地球|dìqiú|bumi|4|🌍
污染|wūrǎn|polusi; mencemari|4|🏭
保护|bǎohù|melindungi|4|🛡️
减少|jiǎnshǎo|mengurangi, berkurang|4|📉
增加|zēngjiā|menambah, bertambah|4|📈
塑料袋|sùliàodài|kantong plastik|4|🛍️
扔|rēng|membuang, melempar|4|🚮
节约|jiéyuē|menghemat|4
原因|yuányīn|alasan, sebab|4
数量|shùliàng|jumlah|4
效果|xiàoguǒ|efek, hasil|4
降低|jiàngdī|menurunkan, menurun|4
超过|chāoguò|melebihi|4
全部|quánbù|seluruhnya|4
部分|bùfen|bagian|4
所有|suǒyǒu|semua (yang ada)|4
一切|yíqiè|segalanya|4
任何|rènhé|apa pun, siapa pun|4
由于|yóuyú|karena, disebabkan|4
因此|yīncǐ|oleh karena itu|4
随着|suízhe|seiring dengan|4
对于|duìyú|bagi, terhadap|4
按照|ànzhào|menurut, sesuai|4`,
    grammar: [
      { t: 'Karena …, oleh karena itu …: 由于 … 因此 …', zh: '由于……因此……', p: 'Versi resmi dari 因为…所以…. Boleh dipakai salah satunya saja. 因此 selalu di awal anak kalimat kedua.',
        ex: `由于污染严重，河里的鱼越来越少。|Yóuyú wūrǎn yánzhòng, hé li de yú yuè lái yuè shǎo.|Karena polusi parah, ikan di sungai makin sedikit.
超市不提供塑料袋，因此大家都自己带包。|Chāoshì bù tígōng sùliàodài, yīncǐ dàjiā dōu zìjǐ dài bāo.|Supermarket tidak menyediakan kantong plastik, oleh karena itu semua membawa tas sendiri.` },
      { t: 'Seiring dengan …: 随着', zh: '随着', p: '<span class="pattern">随着 + perubahan, akibatnya …</span>. Setelah 随着 harus ada hal yang <i>berubah</i>.',
        ex: `随着城市越来越大，车的数量也增加了。|Suízhe chéngshì yuè lái yuè dà, chē de shùliàng yě zēngjiā le.|Seiring kota makin besar, jumlah mobil pun bertambah.
随着温度的降低，叶子慢慢变黄了。|Suízhe wēndù de jiàngdī, yèzi mànmàn biànhuáng le.|Seiring turunnya suhu, daun-daun perlahan menguning.` },
      { t: 'Semua: 所有, 一切, 全部, 任何', zh: '所有 · 一切 · 全部 · 任何', p: '<b>所有(的)</b> + benda. <b>一切</b> = segalanya, sering berdiri sendiri. <b>全部</b> bisa di depan kata kerja. <b>任何</b> = yang mana pun, tanpa kecuali. Keempatnya sering bersama 都.',
        ex: `所有的学生都来了。|Suǒyǒu de xuésheng dōu lái le.|Semua siswa sudah datang.
一切都很顺利。|Yíqiè dōu hěn shùnlì.|Segalanya lancar.
他把蛋糕全部吃完了。|Tā bǎ dàngāo quánbù chīwán le.|Dia menghabiskan seluruh kuenya.
任何人都不能在这儿扔垃圾。|Rènhé rén dōu bù néng zài zhèr rēng lājī.|Siapa pun tidak boleh membuang sampah di sini.` },
      { t: 'Naik dan turun: 增加, 减少, 降低, 超过', zh: '增加 · 减少 · 降低 · 超过', p: 'Perhatikan bedanya: 减少<b>了</b>十个 = berkurang <i>sebanyak</i> sepuluh; 减少<b>到</b>十个 = berkurang <i>menjadi</i> sepuluh. <b>降低</b> untuk tingkat: suhu, harga, tekanan.',
        ex: `塑料袋的数量从三十个减少到十个。|Sùliàodài de shùliàng cóng sānshí ge jiǎnshǎo dào shí ge.|Jumlah kantong plastik berkurang dari tiga puluh menjadi sepuluh.
今年的顾客增加了一倍。|Jīnnián de gùkè zēngjiā le yí bèi.|Pelanggan tahun ini naik menjadi dua kali lipat.
来参观的人超过了一千。|Lái cānguān de rén chāoguò le yìqiān.|Orang yang datang berkunjung lebih dari seribu.` },
      { t: 'Menurut … / bagi …: 按照 · 对于', zh: '按照 · 对于', p: '<b>按照</b> + aturan, rencana, urutan = “sesuai dengan”. <b>对于</b> + topik = “bagi, terhadap”; lebih resmi daripada 对.',
        ex: `请按照顺序回答问题。|Qǐng ànzhào shùnxù huídá wèntí.|Jawablah pertanyaan sesuai urutan.
对于保护地球，每个人都有责任。|Duìyú bǎohù dìqiú, měi ge rén dōu yǒu zérèn.|Dalam melindungi bumi, setiap orang punya tanggung jawab.` }
    ],
    dialogs: [
      { title: 'Membawa tas sendiri', lines: `
A|你怎么自己带包来超市？|Nǐ zěnme zìjǐ dài bāo lái chāoshì?|Kenapa kamu membawa tas sendiri ke supermarket?
B|为了少用塑料袋，保护地球呀！|Wèile shǎo yòng sùliàodài, bǎohù dìqiú ya!|Supaya mengurangi kantong plastik, melindungi bumi!
A|一个塑料袋那么小，能有多大的污染？|Yí ge sùliàodài nàme xiǎo, néng yǒu duō dà de wūrǎn?|Satu kantong plastik sekecil itu, seberapa besar polusinya?
B|你想，如果每个人每天扔一个，数量就太大了！|Nǐ xiǎng, rúguǒ měi ge rén měi tiān rēng yí ge, shùliàng jiù tài dà le!|Coba pikir, kalau setiap orang membuang satu setiap hari, jumlahnya luar biasa besar!
A|你说得对。那我们还能做什么？|Nǐ shuō de duì. Nà wǒmen hái néng zuò shénme?|Kamu benar. Lalu apa lagi yang bisa kita lakukan?
B|节约用水，少开车，多坐地铁。|Jiéyuē yòng shuǐ, shǎo kāi chē, duō zuò dìtiě.|Hemat air, kurangi menyetir, lebih sering naik kereta bawah tanah.
A|好，从今天开始，任何东西我都不随便扔了。|Hǎo, cóng jīntiān kāishǐ, rènhé dōngxi wǒ dōu bù suíbiàn rēng le.|Baik, mulai hari ini saya tidak akan membuang apa pun sembarangan.
B|太好了！一切都要从小事开始。|Tài hǎo le! Yíqiè dōu yào cóng xiǎo shì kāishǐ.|Bagus! Segalanya dimulai dari hal kecil.` }
    ],
    reading: { title: '蓝天回来了', id: 'Langit biru kembali', lines: `
十年以前，我们城市的空气污染很严重，冬天常常看不见太阳。|Shí nián yǐqián, wǒmen chéngshì de kōngqì wūrǎn hěn yánzhòng, dōngtiān chángcháng kànbujiàn tàiyáng.|Sepuluh tahun lalu polusi udara di kota kami parah, matahari sering tidak terlihat di musim dingin.
原因主要有两个：一是车的数量太多，二是树太少。|Yuányīn zhǔyào yǒu liǎng ge: yī shì chē de shùliàng tài duō, èr shì shù tài shǎo.|Penyebab utamanya ada dua: jumlah mobil terlalu banyak, dan pohon terlalu sedikit.
由于空气影响健康，城市开始想办法。|Yóuyú kōngqì yǐngxiǎng jiànkāng, chéngshì kāishǐ xiǎng bànfǎ.|Karena udara memengaruhi kesehatan, kota mulai mencari jalan keluar.
首先，地铁增加了三条；其次，郊区多了很多公园。|Shǒuxiān, dìtiě zēngjiā le sān tiáo; qícì, jiāoqū duō le hěn duō gōngyuán.|Pertama, ditambah tiga jalur kereta bawah tanah; kedua, di pinggiran kota ada banyak taman baru.
按照新的要求，超市也不能免费提供塑料袋。|Ànzhào xīn de yāoqiú, chāoshì yě bù néng miǎnfèi tígōng sùliàodài.|Menurut aturan baru, supermarket juga tidak boleh menyediakan kantong plastik gratis.
几年以后，效果非常好：污染减少了一半，一年里有超过三百天能看见蓝天。|Jǐ nián yǐhòu, xiàoguǒ fēicháng hǎo: wūrǎn jiǎnshǎo le yíbàn, yì nián li yǒu chāoguò sānbǎi tiān néng kànjiàn lántiān.|Beberapa tahun kemudian hasilnya sangat baik: polusi berkurang separuh, dan langit biru terlihat lebih dari tiga ratus hari dalam setahun.
大部分人都说，住在这儿比以前舒服多了。|Dà bùfen rén dōu shuō, zhù zài zhèr bǐ yǐqián shūfu duō le.|Sebagian besar orang bilang tinggal di sini jauh lebih nyaman daripada dulu.`,
      qs: [
        ['十年以前空气为什么不好？', '车太多，树太少', '塑料袋太多', '冬天没有太阳', '地铁太多', 'Teks: 一是车的数量太多，二是树太少.'],
        ['城市首先做了什么？', '增加了地铁', '减少了公园', '禁止开车', '提供免费塑料袋', 'Teks: 首先，地铁增加了三条.'],
        ['几年以后，污染怎么样了？', '减少了一半', '增加了一倍', '没有变化', '完了', 'Teks: 污染减少了一半.']
      ] },
    note: `<p>Di Tiongkok, toko dan supermarket dilarang memberi kantong plastik gratis sejak <b>1 Juni 2008</b>. Shanghai mewajibkan pemilahan sampah (<b>垃圾分类</b>, lājī fēnlèi) sejak <b>1 Juli 2019</b>.</p>
<p><b>由于 vs 因为:</b> 因为 boleh di anak kalimat kedua (他没来，因为他病了), sedangkan 由于 umumnya di anak kalimat pertama. 由于 berpasangan dengan 因此 atau 所以. <b>垃圾</b> (lājī) = sampah.</p>`
  },
  {
    id: '4-18', title: 'Olahraga dan kegiatan', zh: '这场比赛太棒了！',
    goals: ['Bicara tentang pertandingan, menang dan kalah', 'Menyebut gerakan tubuh dengan pelengkap arah', 'Memakai 场, 剩 dan 赶'],
    words: `
乒乓球|pīngpāngqiú|tenis meja|4|🏓
羽毛球|yǔmáoqiú|bulu tangkis|4|🏸
网球|wǎngqiú|tenis|4|🎾
赢|yíng|menang|4|🥇
输|shū|kalah|4
棒|bàng|hebat (percakapan)|4|👍
动作|dòngzuò|gerakan|4
活动|huódòng|kegiatan, acara|4
功夫|gōngfu|kungfu; waktu dan usaha|4|🥋
激动|jīdòng|terharu, berdebar|4
兴奋|xīngfèn|bersemangat, girang|4|🤩
场|chǎng|(satuan pertandingan, pertunjukan)|4
举办|jǔbàn|menyelenggarakan|4
举|jǔ|mengangkat (ke atas)|4|🙋
弹钢琴|tán gāngqín|bermain piano|4|🎹
抬|tái|mengangkat (benda berat, kepala)|4
推|tuī|mendorong|4|🫷
拉|lā|menarik|4
擦|cā|mengelap, menghapus|4|🧽
脱|tuō|melepas (baju, sepatu)|4
倒|dào|menuang; terbalik|4|🫗
戴|dài|memakai (topi, kacamata, jam)|4|🧢
赶|gǎn|bergegas, mengejar waktu|4|🏃
剩|shèng|tersisa|4
存|cún|menyimpan, menitipkan, menabung|4|🏦
取|qǔ|mengambil (uang, barang)|4|🏧`,
    grammar: [
      { t: 'Bermain: 打, 踢, 弹', zh: '打 · 踢 · 弹', p: '<b>打</b> untuk olahraga dengan tangan atau raket, <b>踢</b> untuk sepak bola, <b>弹</b> untuk alat musik yang dipetik atau ditekan. Penilaian memakai 得: 打得很棒.',
        ex: `他乒乓球打得很棒，网球打得一般。|Tā pīngpāngqiú dǎ de hěn bàng, wǎngqiú dǎ de yìbān.|Tenis mejanya hebat, tenisnya biasa saja.
妹妹每天弹一个小时钢琴。|Mèimei měi tiān tán yí ge xiǎoshí gāngqín.|Adik bermain piano satu jam setiap hari.` },
      { t: 'Satuan acara: 场', zh: '场', p: '<b>场</b> (chǎng) untuk pertandingan, film, dan pertunjukan. Untuk hujan atau sakit dibaca <b>cháng</b>: 一场大雨.',
        ex: `这场羽毛球比赛我们赢了。|Zhè chǎng yǔmáoqiú bǐsài wǒmen yíng le.|Pertandingan bulu tangkis ini kami menangkan.
上一场他们输了两个球。|Shàng yì chǎng tāmen shū le liǎng ge qiú.|Pertandingan lalu mereka kalah dua bola.
学校要举办一场篮球比赛。|Xuéxiào yào jǔbàn yì chǎng lánqiú bǐsài.|Sekolah akan menyelenggarakan pertandingan basket.` },
      { t: 'Gerakan + arah: 举起来, 推开, 脱下来', zh: '起来 · 开 · 下来', p: '<b>起来</b> = ke atas, <b>下来</b> = turun atau lepas, <b>开</b> = terbuka atau menjauh. Benda biasanya diletakkan dengan 把.',
        ex: `请把手举起来。|Qǐng bǎ shǒu jǔ qǐlai.|Tolong angkat tangan.
两个人才能把桌子抬起来。|Liǎng ge rén cái néng bǎ zhuōzi tái qǐlai.|Perlu dua orang untuk mengangkat meja itu.
这个门要推开，不是拉开。|Zhège mén yào tuīkāi, bú shì lākāi.|Pintu ini harus didorong, bukan ditarik.
太热了，把厚衣服脱下来吧。|Tài rè le, bǎ hòu yīfu tuō xiàlai ba.|Panas sekali, lepas saja baju tebalmu.` },
      { t: 'Tersisa: 剩', zh: '剩', p: '<span class="pattern">(tempat/waktu) + (还/只) + 剩 + jumlah</span>.',
        ex: `离比赛开始只剩十分钟了。|Lí bǐsài kāishǐ zhǐ shèng shí fēnzhōng le.|Tinggal sepuluh menit lagi sebelum pertandingan mulai.
瓶子里还剩一点儿水。|Píngzi li hái shèng yìdiǎnr shuǐ.|Di botol masih tersisa sedikit air.` },
      { t: 'Mengejar waktu: 赶', zh: '赶', p: '<b>赶到</b> = bergegas tiba, <b>赶上</b> = sempat (mengejar), <b>赶不上</b> = tidak terkejar.',
        ex: `他赶到机场的时候，飞机已经起飞了。|Tā gǎndào jīchǎng de shíhou, fēijī yǐjīng qǐfēi le.|Ketika dia bergegas tiba di bandara, pesawat sudah lepas landas.
快点儿，要赶不上火车了！|Kuài diǎnr, yào gǎnbushàng huǒchē le!|Cepat, nanti kita ketinggalan kereta!` }
    ],
    dialogs: [
      { title: 'Menonton tenis meja', lines: `
A|快点儿！离比赛开始只剩二十分钟了。|Kuài diǎnr! Lí bǐsài kāishǐ zhǐ shèng èrshí fēnzhōng le.|Cepat! Tinggal dua puluh menit sebelum pertandingan mulai.
B|等一下，我先去存包，再取票。|Děng yíxià, wǒ xiān qù cún bāo, zài qǔ piào.|Sebentar, saya titip tas dulu, lalu ambil tiket.
A|你看，戴蓝帽子的那个人打得最好。|Nǐ kàn, dài lán màozi de nàge rén dǎ de zuì hǎo.|Lihat, orang bertopi biru itu mainnya paling bagus.
B|他的动作真快！太棒了！|Tā de dòngzuò zhēn kuài! Tài bàng le!|Gerakannya cepat sekali! Hebat!
A|上一场他输了，这一场一定能赢。|Shàng yì chǎng tā shū le, zhè yì chǎng yídìng néng yíng.|Pertandingan lalu dia kalah, yang ini pasti menang.
B|赢了！赢了！大家都兴奋得站起来了。|Yíng le! Yíng le! Dàjiā dōu xīngfèn de zhàn qǐlai le.|Menang! Menang! Semua sampai berdiri kegirangan.
A|我也很激动，手都举累了！|Wǒ yě hěn jīdòng, shǒu dōu jǔlèi le!|Saya juga berdebar, tangan saya sampai pegal diangkat terus!
B|下个月这儿还要举办羽毛球比赛，咱们再来吧。|Xià ge yuè zhèr hái yào jǔbàn yǔmáoqiú bǐsài, zánmen zài lái ba.|Bulan depan di sini akan ada pertandingan bulu tangkis, ayo datang lagi.` }
    ],
    reading: { title: '爷爷的功夫', id: 'Kungfu kakek', lines: `
我爷爷今年七十岁，每天早上都在公园里练习功夫。|Wǒ yéye jīnnián qīshí suì, měi tiān zǎoshang dōu zài gōngyuán li liànxí gōngfu.|Kakek saya tahun ini tujuh puluh tahun, setiap pagi berlatih kungfu di taman.
他的动作很慢，但是很有力气。|Tā de dòngzuò hěn màn, dànshì hěn yǒu lìqi.|Gerakannya lambat, tetapi bertenaga.
练习完，他擦擦汗，坐下来给朋友们倒茶。|Liànxí wán, tā cāca hàn, zuò xiàlai gěi péngyoumen dào chá.|Selesai berlatih, dia mengelap keringat, duduk, dan menuangkan teh untuk teman-temannya.
上个月，公园举办了一场活动，邀请爷爷教大家功夫。|Shàng ge yuè, gōngyuán jǔbàn le yì chǎng huódòng, yāoqǐng yéye jiāo dàjiā gōngfu.|Bulan lalu taman mengadakan sebuah acara dan mengundang kakek mengajarkan kungfu.
开始只有十个人，后来人越来越多，连孩子们也来了。|Kāishǐ zhǐyǒu shí ge rén, hòulái rén yuè lái yuè duō, lián háizimen yě lái le.|Awalnya hanya sepuluh orang, kemudian makin banyak, bahkan anak-anak pun datang.
爷爷把手慢慢地举起来，又轻轻地推出去，大家都跟着他做。|Yéye bǎ shǒu mànmàn de jǔ qǐlai, yòu qīngqīng de tuī chūqu, dàjiā dōu gēn zhe tā zuò.|Kakek mengangkat tangan perlahan, lalu mendorongnya pelan, dan semua mengikuti gerakannya.
奶奶也不输给爷爷：她会弹钢琴，网球也打得很好！|Nǎinai yě bù shūgěi yéye: tā huì tán gāngqín, wǎngqiú yě dǎ de hěn hǎo!|Nenek pun tidak kalah: dia bisa bermain piano, dan tenisnya juga bagus!`,
      qs: [
        ['爷爷每天早上做什么？', '练习功夫', '打网球', '弹钢琴', '举办活动', 'Teks: 每天早上都在公园里练习功夫. Tenis dan piano adalah keahlian nenek.'],
        ['爷爷的动作怎么样？', '慢，但是有力气', '又快又轻', '很危险', '不太准确', 'Teks: 他的动作很慢，但是很有力气.'],
        ['公园的活动来了多少人？', '人越来越多', '只有十个人', '只有孩子们', '没有人来', 'Teks: 开始只有十个人，后来人越来越多.']
      ] },
    note: `<p><b>推 dan 拉</b> tertulis di pintu toko dan kantor: 推 = dorong, 拉 = tarik. Sorakan penonton: <b>加油！</b></p>
<p><b>穿 vs 戴:</b> 穿 untuk baju, celana, sepatu; 戴 untuk topi, kacamata, jam tangan, cincin. <b>举 vs 抬:</b> 举 = mengangkat ke atas kepala; 抬 = mengangkat dari bawah, sering berdua. <b>倒</b> juga punya bacaan dǎo = jatuh, roboh.</p>`
  },
  {
    id: '4-19', title: 'Seni dan cerita', zh: '京剧的内容很丰富',
    goals: ['Bicara tentang pertunjukan, novel dan majalah', 'Memberi contoh: 比如, 例如 … 等', 'Mengenal kata tulisan: 与, 以, 之, 而, 内'],
    words: `
艺术|yìshù|seni|4|🎨
京剧|jīngjù|opera Beijing|4|🎭
演出|yǎnchū|pertunjukan; mementaskan|4
表演|biǎoyǎn|tampil; pertunjukan|4
演员|yǎnyuán|aktor, pemain|4
观众|guānzhòng|penonton|4|👥
作家|zuòjiā|pengarang (profesi)|4|✍️
作者|zuòzhě|penulis (karya tertentu)|4
小说|xiǎoshuō|novel|4|📚
杂志|zázhì|majalah|4
精彩|jīngcǎi|menarik, seru|4
流行|liúxíng|populer, sedang tren|4
有趣|yǒuqù|menarik, lucu|4
丰富|fēngfù|kaya, berlimpah|4
特点|tèdiǎn|ciri khas|4
比如|bǐrú|misalnya (percakapan)|4
例如|lìrú|misalnya, contohnya (tulisan)|4
内容|nèiróng|isi|4
内|nèi|dalam, di dalam (tulisan)|4
其中|qízhōng|di antaranya|4
各|gè|masing-masing, setiap|4
以|yǐ|dengan, memakai (tulisan)|4
与|yǔ|dan, dengan (tulisan)|4
之|zhī|(seperti 的, dalam tulisan): … 之一|4
而|ér|sedangkan; dan (tulisan)|4`,
    grammar: [
      { t: 'Memberi contoh: 比如 / 例如 … 等', zh: '比如 · 例如 · 等', p: '<b>比如</b> lisan, <b>例如</b> lebih tertulis. Di akhir daftar boleh ada <b>等</b> (děng) = “dan lain-lain”.',
        ex: `他会很多运动，比如网球、乒乓球。|Tā huì hěn duō yùndòng, bǐrú wǎngqiú, pīngpāngqiú.|Dia bisa banyak olahraga, misalnya tenis dan tenis meja.
亚洲有很多国家，例如中国、印尼等。|Yàzhōu yǒu hěn duō guójiā, lìrú Zhōngguó, Yìnní děng.|Di Asia ada banyak negara, contohnya Tiongkok, Indonesia, dan lain-lain.` },
      { t: 'Di antaranya; salah satu: 其中 · … 之一', zh: '其中 · 之一', p: '<b>其中</b> merujuk pada kelompok yang baru disebut. <span class="pattern">最 … 的 + benda + 之一</span> = salah satu yang paling ….',
        ex: `他写了五本小说，其中两本非常流行。|Tā xiě le wǔ běn xiǎoshuō, qízhōng liǎng běn fēicháng liúxíng.|Dia menulis lima novel, dua di antaranya sangat populer.
长城是世界上最著名的地方之一。|Chángchéng shì shìjiè shang zuì zhùmíng de dìfang zhī yī.|Tembok Besar adalah salah satu tempat paling terkenal di dunia.` },
      { t: 'Sedangkan: 而', zh: '而', p: 'Menghubungkan dua hal yang dikontraskan. Beda dengan 却: 而 di <i>awal</i> anak kalimat, 却 <i>setelah</i> subjek.',
        ex: `哥哥喜欢京剧，而我喜欢流行音乐。|Gēge xǐhuan jīngjù, ér wǒ xǐhuan liúxíng yīnyuè.|Kakak suka opera Beijing, sedangkan saya suka musik pop.
北方冬天很冷，而南方很暖和。|Běifāng dōngtiān hěn lěng, ér nánfāng hěn nuǎnhuo.|Utara dingin di musim dingin, sedangkan selatan hangat.` },
      { t: 'Bahasa tulisan: 与, 以, 内', zh: '与 · 以 · 内', p: '<b>与</b> = 和 / 跟. <b>以</b> = 用, “dengan”; <span class="pattern">以 … 著名</span> = terkenal karena …. <b>内</b> = 里, juga untuk batas waktu: 三天内.',
        ex: `艺术与生活有很大的关系。|Yìshù yǔ shēnghuó yǒu hěn dà de guānxi.|Seni dan kehidupan sangat berkaitan.
这个城市以小吃著名。|Zhège chéngshì yǐ xiǎochī zhùmíng.|Kota ini terkenal karena jajanannya.
请在三天内完成这篇总结。|Qǐng zài sān tiān nèi wánchéng zhè piān zǒngjié.|Selesaikan rangkuman ini dalam tiga hari.` },
      { t: 'Masing-masing: 各', zh: '各', p: '<b>各</b> + benda (sering tanpa satuan): 各国, 各地, 各种. Bandingkan 每 yang butuh satuan: 每<b>个</b>国家.',
        ex: `各国的艺术都有自己的特点。|Gè guó de yìshù dōu yǒu zìjǐ de tèdiǎn.|Seni setiap negara punya ciri khas masing-masing.
图书馆里有各种杂志和小说。|Túshūguǎn li yǒu gè zhǒng zázhì hé xiǎoshuō.|Di perpustakaan ada berbagai majalah dan novel.` }
    ],
    dialogs: [
      { title: 'Setelah menonton opera', lines: `
A|昨天的京剧演出怎么样？|Zuótiān de jīngjù yǎnchū zěnmeyàng?|Bagaimana pertunjukan opera Beijing kemarin?
B|太精彩了！演员的表演非常棒，声音也很美。|Tài jīngcǎi le! Yǎnyuán de biǎoyǎn fēicháng bàng, shēngyīn yě hěn měi.|Seru sekali! Penampilan para pemainnya hebat, suaranya juga indah.
A|你能听懂吗？|Nǐ néng tīngdǒng ma?|Kamu bisa mengerti?
B|有的地方听不懂，但是我看过一本介绍京剧的杂志，了解故事的内容。|Yǒude dìfang tīngbudǒng, dànshì wǒ kàn guo yì běn jièshào jīngjù de zázhì, liǎojiě gùshi de nèiróng.|Ada bagian yang tidak, tetapi saya pernah membaca majalah tentang opera Beijing dan paham isi ceritanya.
A|观众多吗？|Guānzhòng duō ma?|Penontonnya banyak?
B|很多，其中还有不少年轻人。|Hěn duō, qízhōng hái yǒu bù shǎo niánqīng rén.|Banyak, di antaranya tidak sedikit anak muda.
A|我平时只看流行的电影，对京剧不太了解。|Wǒ píngshí zhǐ kàn liúxíng de diànyǐng, duì jīngjù bú tài liǎojiě.|Saya biasanya hanya menonton film populer, kurang paham opera Beijing.
B|京剧是中国最有特点的艺术之一，内容也很有趣。下次一起去吧！|Jīngjù shì Zhōngguó zuì yǒu tèdiǎn de yìshù zhī yī, nèiróng yě hěn yǒuqù. Xià cì yìqǐ qù ba!|Opera Beijing adalah salah satu seni Tiongkok yang paling khas, isinya juga menarik. Lain kali pergi bersama ya!` }
    ],
    reading: { title: '《西游记》', id: 'Perjalanan ke Barat', lines: `
《西游记》是中国最著名的小说之一，内容十分丰富。|"Xīyóujì" shì Zhōngguó zuì zhùmíng de xiǎoshuō zhī yī, nèiróng shífēn fēngfù.|“Perjalanan ke Barat” adalah salah satu novel Tiongkok paling terkenal, isinya sangat kaya.
很多人认为，作者是四百多年以前的作家吴承恩。|Hěn duō rén rènwéi, zuòzhě shì sìbǎi duō nián yǐqián de zuòjiā Wú Chéng'ēn.|Banyak orang berpendapat penulisnya adalah Wu Cheng'en, pengarang yang hidup empat ratus tahun lebih yang lalu.
小说写的是一位老师和三个学生去西方取书的故事。|Xiǎoshuō xiě de shì yí wèi lǎoshī hé sān ge xuésheng qù xīfāng qǔ shū de gùshi.|Novel ini bercerita tentang seorang guru dan tiga murid yang pergi ke barat untuk mengambil kitab.
其中最有名的学生是一只猴子，叫孙悟空。|Qízhōng zuì yǒumíng de xuésheng shì yì zhī hóuzi, jiào Sūn Wùkōng.|Di antaranya, murid yang paling terkenal adalah seekor kera bernama Sun Wukong.
他又聪明又幽默，还会各种功夫。|Tā yòu cōngming yòu yōumò, hái huì gè zhǒng gōngfu.|Dia cerdas dan humoris, dan menguasai berbagai kungfu.
现在，很多电影、京剧和电视节目都在讲这个故事。|Xiànzài, hěn duō diànyǐng, jīngjù hé diànshì jiémù dōu zài jiǎng zhège gùshi.|Sekarang banyak film, opera Beijing dan acara televisi menceritakan kisah ini.
孩子喜欢有趣的动作，而大人往往能从故事里学到很多东西。|Háizi xǐhuan yǒuqù de dòngzuò, ér dàren wǎngwǎng néng cóng gùshi li xuédào hěn duō dōngxi.|Anak-anak suka aksinya yang lucu, sedangkan orang dewasa sering belajar banyak dari ceritanya.`,
      qs: [
        ['《西游记》是什么？', '一本小说', '一本杂志', '一位作家', '一只猴子', 'Teks: 《西游记》是中国最著名的小说之一.'],
        ['孙悟空是一个什么样的学生？', '聪明、幽默', '害羞、安静', '又懒又笨', '粗心、骄傲', 'Teks: 他又聪明又幽默，还会各种功夫.'],
        ['孩子们喜欢这个故事的什么？', '有趣的动作', '流行的音乐', '作者的生活', '漂亮的景色', 'Teks: 孩子喜欢有趣的动作.']
      ] },
    note: `<p><b>京剧</b> masuk daftar Warisan Budaya Takbenda UNESCO pada 2010. Warna riasan wajah umumnya punya makna: <b>merah</b> = setia, <b>hitam</b> = jujur dan tegas, <b>putih</b> = licik.</p>
<p><b>作家 vs 作者:</b> 作家 adalah profesi; 作者 adalah orang yang menulis karya tertentu, walaupun bukan pengarang profesional. <b>演出 vs 表演:</b> 演出 = pementasan resmi di panggung; 表演 = tampil, menunjukkan kebolehan. <b>猴子</b> (hóuzi) = kera. Judul buku ditulis dengan tanda 《》.</p>`
  },
  {
    id: '4-20', title: 'Suka dan duka', zh: '难道它一直在家吗？',
    goals: ['Mengungkapkan berbagai perasaan', 'Menyatakan keheranan: 竟然, 难道…吗', 'Bertanya dengan tegas: 到底, 究竟'],
    words: `
开心|kāixīn|senang, gembira|4|😀
伤心|shāngxīn|sedih, patah hati|4|💔
失望|shīwàng|kecewa|4|😞
烦恼|fánnǎo|risau; kerisauan|4
紧张|jǐnzhāng|gugup, tegang|4|😬
无聊|wúliáo|bosan, membosankan|4|🥱
心情|xīnqíng|suasana hati|4
感觉|gǎnjué|merasa; perasaan|4
得意|déyì|bangga diri, puas diri|4|😏
怀疑|huáiyí|curiga, meragukan|4|🤨
吃惊|chī jīng|terkejut|4|😲
可怜|kělián|kasihan|4|🥺
可惜|kěxī|sayang sekali|4
讨厌|tǎoyàn|membenci; menyebalkan|4|😒
受不了|shòubuliǎo|tidak tahan|4|😫
难道|nándào|masa … ? (retoris)|4
竟然|jìngrán|ternyata (di luar dugaan)|4
到底|dàodǐ|sebenarnya (bertanya tegas); sampai akhir|4
究竟|jiūjìng|sebenarnya (lebih resmi)|4
不过|búguò|tetapi, hanya saja|4
可是|kěshì|tetapi (percakapan)|4
然而|rán'ér|namun (tulisan)|4`,
    grammar: [
      { t: 'Masa …?: 难道 … 吗', zh: '难道……吗', p: 'Pertanyaan retoris: pembicara merasa jawabannya sudah jelas atau tidak percaya. 难道 boleh sebelum atau sesudah subjek.',
        ex: `难道你不知道今天有考试吗？|Nándào nǐ bù zhīdào jīntiān yǒu kǎoshì ma?|Masa kamu tidak tahu hari ini ada ujian?
他还没来，难道他迷路了吗？|Tā hái méi lái, nándào tā mí lù le ma?|Dia belum datang, jangan-jangan dia tersesat?` },
      { t: 'Sebenarnya …?: 到底 / 究竟', zh: '到底 · 究竟', p: 'Mendesak jawaban yang jelas. Dipakai dengan kata tanya atau V不V, <b>tidak</b> dengan 吗. 究竟 lebih resmi.',
        ex: `你到底去不去？|Nǐ dàodǐ qù bu qù?|Kamu sebenarnya jadi pergi atau tidak?
究竟是谁打的电话？|Jiūjìng shì shéi dǎ de diànhuà?|Sebenarnya siapa yang menelepon?` },
      { t: 'Di luar dugaan: 竟然', zh: '竟然', p: 'Diletakkan setelah subjek, sebelum kata kerja.',
        ex: `他竟然忘记了自己的生日！|Tā jìngrán wàngjì le zìjǐ de shēngrì!|Dia ternyata lupa ulang tahunnya sendiri!
这么难的题，她竟然都做对了，大家都很吃惊。|Zhème nán de tí, tā jìngrán dōu zuòduì le, dàjiā dōu hěn chī jīng.|Soal sesulit itu ternyata dia jawab benar semua, semua orang terkejut.` },
      { t: 'Tetapi: 不过, 可是, 然而', zh: '不过 · 可是 · 然而', p: '<b>可是</b> = 但是 yang lebih lisan. <b>不过</b> paling lembut: “hanya saja”. <b>然而</b> hanya dalam tulisan.',
        ex: `这件衣服很漂亮，不过有点儿贵。|Zhè jiàn yīfu hěn piàoliang, búguò yǒudiǎnr guì.|Baju ini cantik, hanya saja agak mahal.
我很想去，可是没有时间。|Wǒ hěn xiǎng qù, kěshì méiyǒu shíjiān.|Saya ingin sekali pergi, tetapi tidak ada waktu.
他非常努力，然而还是失败了。|Tā fēicháng nǔlì, rán'ér háishi shībài le.|Dia sangat berusaha, namun tetap gagal.` },
      { t: 'Perasaan: 可惜, 讨厌, 无聊, 受不了', zh: '可惜 · 讨厌 · 受不了', p: '<b>可惜</b> untuk keadaan yang disayangkan; <b>可怜</b> untuk orang atau hewan. <b>讨厌</b> dan <b>受不了</b> boleh langsung diikuti objek.',
        ex: `真可惜，我们没赶上最后一趟车。|Zhēn kěxī, wǒmen méi gǎnshàng zuìhòu yí tàng chē.|Sayang sekali, kami ketinggalan kendaraan terakhir.
我最讨厌无聊的广告。|Wǒ zuì tǎoyàn wúliáo de guǎnggào.|Saya paling benci iklan yang membosankan.
我受不了他的脾气。|Wǒ shòubuliǎo tā de píqi.|Saya tidak tahan dengan perangainya.
每个人都有自己的烦恼。|Měi ge rén dōu yǒu zìjǐ de fánnǎo.|Setiap orang punya kerisauannya sendiri.` }
    ],
    dialogs: [
      { title: 'Kucing yang hilang', lines: `
A|你今天心情不好吗？|Nǐ jīntiān xīnqíng bù hǎo ma?|Suasana hatimu kurang baik hari ini?
B|我伤心死了，我的猫不见了。|Wǒ shāngxīn sǐ le, wǒ de māo bú jiàn le.|Saya sedih sekali, kucing saya hilang.
A|别紧张。你到底找过哪些地方？|Bié jǐnzhāng. Nǐ dàodǐ zhǎo guo nǎxiē dìfang?|Jangan panik. Sebenarnya kamu sudah mencari di mana saja?
B|楼下、公园都找过了，可是没找到。它真可怜，外面那么冷。|Lóuxià, gōngyuán dōu zhǎo guo le, kěshì méi zhǎodào. Tā zhēn kělián, wàimiàn nàme lěng.|Di bawah, di taman, semua sudah, tetapi tidak ketemu. Kasihan, di luar begitu dingin.
A|等一下，你看，沙发下面那是什么？|Děng yíxià, nǐ kàn, shāfā xiàmiàn nà shì shénme?|Tunggu, lihat, apa itu di bawah sofa?
B|呀！它竟然在沙发下面睡觉！|Yā! Tā jìngrán zài shāfā xiàmiàn shuìjiào!|Ya ampun! Ternyata dia tidur di bawah sofa!
A|难道它一直在家吗？你看它多得意！|Nándào tā yìzhí zài jiā ma? Nǐ kàn tā duō déyì!|Jangan-jangan dia di rumah terus? Lihat betapa puasnya dia!
B|我太开心了！不过，下次我一定先看看沙发下面。|Wǒ tài kāixīn le! Búguò, xià cì wǒ yídìng xiān kànkan shāfā xiàmiàn.|Saya senang sekali! Tapi lain kali saya pasti lihat bawah sofa dulu.` }
    ],
    reading: { title: '第一次上台', id: 'Pertama kali naik panggung', lines: `
上个星期，李月第一次在很多观众前面弹钢琴。|Shàng ge xīngqī, Lǐ Yuè dì yī cì zài hěn duō guānzhòng qiánmiàn tán gāngqín.|Minggu lalu Li Yue pertama kali bermain piano di depan banyak penonton.
演出以前，她非常紧张，感觉手都不是自己的了。|Yǎnchū yǐqián, tā fēicháng jǐnzhāng, gǎnjué shǒu dōu bú shì zìjǐ de le.|Sebelum tampil dia sangat gugup, tangannya terasa bukan miliknya lagi.
她怀疑自己能不能弹好，心情越来越不好。|Tā huáiyí zìjǐ néng bu néng tánhǎo, xīnqíng yuè lái yuè bù hǎo.|Dia ragu apakah bisa bermain dengan baik, suasana hatinya makin buruk.
开始的时候她弹得很好，不过中间弹错了一个地方。|Kāishǐ de shíhou tā tán de hěn hǎo, búguò zhōngjiān táncuò le yí ge dìfang.|Awalnya dia bermain bagus, tetapi di tengah dia salah di satu bagian.
她想，观众一定很失望。|Tā xiǎng, guānzhòng yídìng hěn shīwàng.|Dia berpikir penonton pasti kecewa.
然而，让她吃惊的是，演出结束以后，大家都站起来祝贺她。|Rán'ér, ràng tā chī jīng de shì, yǎnchū jiéshù yǐhòu, dàjiā dōu zhàn qǐlai zhùhè tā.|Namun yang membuatnya terkejut, setelah selesai semua orang berdiri memberinya selamat.
弟弟得意地说：“我听出来了，不过我没告诉别人！”|Dìdi déyì de shuō: "Wǒ tīng chūlai le, búguò wǒ méi gàosu biérén!"|Adiknya berkata dengan bangga: “Aku dengar kok salahnya, tapi aku tidak bilang siapa-siapa!”`,
      qs: [
        ['演出以前李月感觉怎么样？', '很紧张', '很得意', '很无聊', '很开心', 'Teks: 她非常紧张，感觉手都不是自己的了.'],
        ['什么让李月吃惊？', '大家都祝贺她', '观众都走了', '钢琴坏了', '弟弟也会弹钢琴', 'Teks: 让她吃惊的是…大家都站起来祝贺她.'],
        ['谁听出来她弹错了？', '弟弟', '所有的观众', '她的老师', '没有人', 'Teks: 弟弟得意地说：“我听出来了…”']
      ] },
    note: `<p><b>高兴, 开心, 愉快:</b> 开心 paling santai; 高兴 umum; 愉快 lebih resmi, misalnya dalam ucapan 周末愉快！ <b>难过 vs 伤心:</b> 伤心 lebih dalam, biasanya karena dilukai atau kehilangan.</p>
<p><b>到底 punya dua arti:</b> dalam pertanyaan = “sebenarnya”; setelah kata kerja = “sampai akhir” (坚持到底). Jawaban soal menyimak sering bergantung pada nada bicara, jadi latih juga mendengar perasaan pembicara.</p>`
  },
  {
    id: '4-21', title: 'Berita dan masyarakat', zh: '昨天发生了什么？',
    goals: ['Membaca berita singkat tentang masyarakat', 'Bicara tentang aturan, hukum dan penyelidikan', 'Memakai 在…方面, 受到 dan 结果'],
    words: `
社会|shèhuì|masyarakat|4
经济|jīngjì|ekonomi|4|💹
法律|fǎlǜ|hukum|4|⚖️
律师|lǜshī|pengacara|4|🧑‍⚖️
记者|jìzhě|wartawan|4|🎤
规定|guīdìng|peraturan; menetapkan|4
发展|fāzhǎn|berkembang; perkembangan|4
发生|fāshēng|terjadi|4
情况|qíngkuàng|keadaan, situasi|4
方面|fāngmiàn|aspek, segi|4
重视|zhòngshì|mementingkan|4
重点|zhòngdiǎn|pokok, titik berat|4
技术|jìshù|teknologi, teknik|4|⚙️
穷|qióng|miskin|4
富|fù|kaya|4|🤑
区别|qūbié|perbedaan|4
关键|guānjiàn|kunci, faktor penentu|4
实际|shíjì|nyata; kenyataan|4
直接|zhíjiē|langsung|4
受到|shòudào|menerima, mendapat (pengaruh, pujian)|4
吸引|xīyǐn|menarik (perhatian)|4|🧲
许多|xǔduō|banyak sekali|4
结果|jiéguǒ|hasil; akhirnya|4
证明|zhèngmíng|membuktikan; surat keterangan|4
调查|diàochá|menyelidiki; survei|4|🔎`,
    grammar: [
      { t: 'Dalam hal …: 在 … 方面', zh: '在……方面', p: '<span class="pattern">在 + bidang + 方面</span>, di awal kalimat atau sebelum kata kerja.',
        ex: `他在技术方面很有经验。|Tā zài jìshù fāngmiàn hěn yǒu jīngyàn.|Dalam hal teknologi dia sangat berpengalaman.
在教育方面，这个城市做得很好。|Zài jiàoyù fāngmiàn, zhège chéngshì zuò de hěn hǎo.|Di bidang pendidikan, kota ini sudah baik.` },
      { t: 'Mendapat …: 受到 + kata benda abstrak', zh: '受到', p: 'Diikuti 影响, 欢迎, 表扬, 批评, 重视, 保护. Untuk benda nyata (surat, uang) pakai 收到.',
        ex: `她受到了经理的表扬。|Tā shòudào le jīnglǐ de biǎoyáng.|Dia mendapat pujian dari manajer.
这儿的经济受到了很大的影响。|Zhèr de jīngjì shòudào le hěn dà de yǐngxiǎng.|Ekonomi di sini mendapat pengaruh besar.` },
      { t: 'Pokok dan kunci: 重视, 重点, 关键', zh: '重视 · 重点 · 关键', p: '<b>重视</b> kata kerja: mementingkan. <b>重点</b> = bagian terpenting dari isi. <b>关键</b> = faktor yang menentukan berhasil atau tidaknya.',
        ex: `社会越来越重视儿童的安全。|Shèhuì yuè lái yuè zhòngshì értóng de ānquán.|Masyarakat makin mementingkan keselamatan anak.
今天会议的重点是什么？|Jīntiān huìyì de zhòngdiǎn shì shénme?|Apa pokok rapat hari ini?
成功的关键是坚持。|Chénggōng de guānjiàn shì jiānchí.|Kunci keberhasilan adalah ketekunan.` },
      { t: 'Perbedaan: A 和 B 有什么区别', zh: '区别', p: '<span class="pattern">A 和 B (没)有区别</span>; <span class="pattern">A 和 B 的区别是 …</span>.',
        ex: `这两个词有什么区别？|Zhè liǎng ge cí yǒu shénme qūbié?|Apa perbedaan kedua kata ini?
穷和富的区别不只是钱。|Qióng hé fù de qūbié bù zhǐ shì qián.|Perbedaan miskin dan kaya bukan hanya uang.` },
      { t: 'Akibatnya, kenyataannya: 结果 · 实际上', zh: '结果 · 实际上', p: '<b>结果</b> sebagai kata benda = hasil; di awal anak kalimat = “akhirnya, akibatnya”. <b>实际上</b> = kenyataannya, berlawanan dengan dugaan.',
        ex: `他没带伞，结果感冒了。|Tā méi dài sǎn, jiéguǒ gǎnmào le.|Dia tidak membawa payung, akibatnya masuk angin.
调查结果证明，运动能降低压力。|Diàochá jiéguǒ zhèngmíng, yùndòng néng jiàngdī yālì.|Hasil survei membuktikan olahraga dapat menurunkan stres.
他看起来很穷，实际上很富。|Tā kàn qǐlai hěn qióng, shíjì shang hěn fù.|Dia kelihatan miskin, kenyataannya kaya.
有问题可以直接问我。|Yǒu wèntí kěyǐ zhíjiē wèn wǒ.|Kalau ada pertanyaan, langsung tanya saya saja.` }
    ],
    dialogs: [
      { title: 'Wartawan dan pengacara', lines: `
A|您好！我是记者，想了解一下这儿的情况。昨天究竟发生了什么？|Nín hǎo! Wǒ shì jìzhě, xiǎng liǎojiě yíxià zhèr de qíngkuàng. Zuótiān jiūjìng fāshēng le shénme?|Halo! Saya wartawan, ingin mengetahui keadaan di sini. Sebenarnya apa yang terjadi kemarin?
B|有一家公司没有按照规定发工资。|Yǒu yì jiā gōngsī méiyǒu ànzhào guīdìng fā gōngzī.|Ada perusahaan yang tidak membayar gaji sesuai peraturan.
A|受到影响的人多吗？|Shòudào yǐngxiǎng de rén duō ma?|Banyak yang terkena dampaknya?
B|许多，大约五十个。我是他们的律师。|Xǔduō, dàyuē wǔshí ge. Wǒ shì tāmen de lǜshī.|Banyak, kurang lebih lima puluh orang. Saya pengacara mereka.
A|法律在这方面是怎么规定的？|Fǎlǜ zài zhè fāngmiàn shì zěnme guīdìng de?|Bagaimana ketentuan hukum dalam hal ini?
B|法律规定，公司必须按时发工资。现在的关键是调查清楚。|Fǎlǜ guīdìng, gōngsī bìxū ànshí fā gōngzī. Xiànzài de guānjiàn shì diàochá qīngchu.|Hukum menetapkan perusahaan harus membayar gaji sesuai jadwal. Kuncinya sekarang adalah penyelidikan yang jelas.
A|什么时候会有结果？|Shénme shíhou huì yǒu jiéguǒ?|Kapan ada hasilnya?
B|大概下个月。有新情况，我会直接联系您。|Dàgài xià ge yuè. Yǒu xīn qíngkuàng, wǒ huì zhíjiē liánxì nín.|Kira-kira bulan depan. Kalau ada perkembangan baru, saya langsung menghubungi Anda.` }
    ],
    reading: { title: '深圳速度', id: 'Kecepatan Shenzhen', lines: `
四十多年以前，深圳还是一个又小又穷的地方。|Sìshí duō nián yǐqián, Shēnzhèn hái shì yí ge yòu xiǎo yòu qióng de dìfang.|Empat puluh tahun lebih yang lalu, Shenzhen masih tempat yang kecil dan miskin.
从一九八〇年开始，那儿的经济发展得非常快。|Cóng yī jiǔ bā líng nián kāishǐ, nàr de jīngjì fāzhǎn de fēicháng kuài.|Mulai tahun 1980, ekonomi di sana berkembang sangat cepat.
新的工作机会吸引了许多年轻人，他们从各地来到深圳。|Xīn de gōngzuò jīhuì xīyǐn le xǔduō niánqīng rén, tāmen cóng gè dì láidào Shēnzhèn.|Kesempatan kerja baru menarik banyak anak muda, mereka datang ke Shenzhen dari berbagai daerah.
这个城市特别重视技术，许多著名的技术公司都在那儿。|Zhège chéngshì tèbié zhòngshì jìshù, xǔduō zhùmíng de jìshù gōngsī dōu zài nàr.|Kota ini sangat mementingkan teknologi, banyak perusahaan teknologi ternama berada di sana.
现在，住在深圳的人超过一千七百万。|Xiànzài, zhù zài Shēnzhèn de rén chāoguò yìqiān qībǎi wàn.|Sekarang penduduk Shenzhen lebih dari tujuh belas juta orang.
人们常常说“深圳速度”，意思就是发展得特别快。|Rénmen chángcháng shuō "Shēnzhèn sùdù", yìsi jiù shì fāzhǎn de tèbié kuài.|Orang sering menyebut “kecepatan Shenzhen”, artinya berkembang luar biasa cepat.
不过，城市富了，房子的价格也高了，这是一个很实际的问题。|Búguò, chéngshì fù le, fángzi de jiàgé yě gāo le, zhè shì yí ge hěn shíjì de wèntí.|Namun ketika kota menjadi kaya, harga rumah pun naik, dan itu masalah yang nyata.`,
      qs: [
        ['四十多年以前的深圳是什么样子？', '又小又穷', '很富', '人很多', '房子很贵', 'Teks: 深圳还是一个又小又穷的地方.'],
        ['什么吸引了许多年轻人来深圳？', '新的工作机会', '便宜的房子', '美丽的景色', '著名的小吃', 'Teks: 新的工作机会吸引了许多年轻人.'],
        ['“深圳速度”是什么意思？', '发展得特别快', '车开得很快', '人们走路很快', '地铁很快', 'Teks: 意思就是发展得特别快.']
      ] },
    note: `<p>Shenzhen menjadi zona ekonomi khusus pada <b>1980</b>. Istilah 深圳速度 berasal dari pembangunan gedung 国贸大厦 pada awal 1980-an, ketika satu lantai selesai dalam tiga hari.</p>
<p><b>证明</b> juga berarti surat keterangan: 收入证明 (keterangan penghasilan) sering diminta saat mengurus visa. <b>收到 vs 受到</b> terdengar mirip (shōudào / shòudào): 收到礼物 (menerima hadiah), 受到表扬 (mendapat pujian).</p>`
  },
  {
    id: '4-22', title: 'Berpendapat dan memutuskan', zh: '既然来了，就商量一下吧',
    goals: ['Memberi saran, menyetujui dan menentang', 'Berunding sampai mengambil keputusan', 'Memakai 既然…就, 不管/无论…都 dan 只好'],
    words: `
主意|zhǔyi|ide|4|💡
建议|jiànyì|saran; menyarankan|4
考虑|kǎolǜ|mempertimbangkan|4|🤔
商量|shāngliang|berunding|4
判断|pànduàn|menilai, menyimpulkan|4
看法|kànfǎ|pandangan|4
表示|biǎoshì|menyatakan, menunjukkan|4
支持|zhīchí|mendukung|4
反对|fǎnduì|menentang|4|🙅
接受|jiēshòu|menerima (saran, undangan)|4
肯定|kěndìng|pasti; menegaskan|4
确实|quèshí|memang benar|4
相反|xiāngfǎn|sebaliknya|4
既然|jìrán|karena sudah …|4
不管|bùguǎn|tidak peduli, apa pun|4
无论|wúlùn|apa pun (lebih resmi)|4
只好|zhǐhǎo|terpaksa (tidak ada cara lain)|4
放弃|fàngqì|menyerah, melepaskan|4
改变|gǎibiàn|mengubah|4
保证|bǎozhèng|menjamin|4
答案|dá'àn|jawaban, kunci jawaban|4|✅
故意|gùyì|sengaja|4
指|zhǐ|menunjuk; mengacu pada|4|👉
提|tí|mengajukan, menyebut; menjinjing|4`,
    grammar: [
      { t: 'Karena sudah …, maka …: 既然 … 就 …', zh: '既然……就……', p: 'Alasannya sudah <i>diketahui bersama</i>. Berbeda dengan 因为 yang memberi tahu alasan baru. Anak kalimat kedua sering berupa saran.',
        ex: `既然你已经决定了，我就支持你。|Jìrán nǐ yǐjīng juédìng le, wǒ jiù zhīchí nǐ.|Karena kamu sudah memutuskan, saya mendukungmu.
既然不舒服，就早点儿休息吧。|Jìrán bù shūfu, jiù zǎo diǎnr xiūxi ba.|Karena kurang enak badan, istirahatlah lebih awal.` },
      { t: 'Apa pun yang terjadi: 不管 / 无论 … 都 …', zh: '不管……都…… · 无论……都……', p: 'Setelah 不管 atau 无论 harus ada <b>kata tanya</b> atau <b>pilihan</b> (谁, 怎么, 多, V不V, A还是B).',
        ex: `不管天气怎么样，我都去跑步。|Bùguǎn tiānqì zěnmeyàng, wǒ dōu qù pǎo bù.|Bagaimana pun cuacanya, saya tetap pergi lari.
无论谁反对，他都不改变主意。|Wúlùn shéi fǎnduì, tā dōu bù gǎibiàn zhǔyi.|Siapa pun yang menentang, dia tidak mengubah idenya.` },
      { t: 'Terpaksa: 只好 (bandingkan 不得不)', zh: '只好', p: '<b>只好</b> = memilih jalan yang tersisa. <b>不得不</b> lebih kuat dan lebih resmi. 只好 tidak dipakai dalam bentuk negatif 不只好.',
        ex: `没有车了，我们只好走回家。|Méiyǒu chē le, wǒmen zhǐhǎo zǒu huí jiā.|Kendaraan sudah tidak ada, terpaksa kami jalan kaki pulang.
商店关门了，我只好放弃。|Shāngdiàn guān mén le, wǒ zhǐhǎo fàngqì.|Tokonya sudah tutup, terpaksa saya menyerah.` },
      { t: 'Menyatakan pendapat: 对 … 的看法, 表示, 提', zh: '看法 · 表示 · 提', p: '<span class="pattern">对 + hal + 的看法</span>. <b>表示</b> + 同意/反对/感谢. <b>提</b> + 建议/意见/问题 = mengajukan.',
        ex: `大家对这个问题的看法不一样。|Dàjiā duì zhège wèntí de kànfǎ bù yíyàng.|Pandangan semua orang tentang masalah ini berbeda.
经理表示同意，不过提了两个建议。|Jīnglǐ biǎoshì tóngyì, búguò tí le liǎng ge jiànyì.|Manajer menyatakan setuju, tetapi mengajukan dua saran.
别只看样子就判断一个人。|Bié zhǐ kàn yàngzi jiù pànduàn yí ge rén.|Jangan menilai orang hanya dari penampilannya.` },
      { t: 'Kata penegas: 肯定, 确实, 故意, 相反', zh: '肯定 · 确实 · 故意 · 相反', p: '<b>肯定</b> = pasti (dugaan yakin). <b>确实</b> = memang benar (mengakui fakta). <b>相反</b> = sebaliknya.',
        ex: `这个答案肯定不对。|Zhège dá'àn kěndìng bú duì.|Jawaban ini pasti salah.
对不起，我不是故意的。|Duìbuqǐ, wǒ bú shì gùyì de.|Maaf, saya tidak sengaja.
我以为他会生气，相反，他笑了。|Wǒ yǐwéi tā huì shēng qì, xiāngfǎn, tā xiào le.|Saya kira dia akan marah; sebaliknya, dia tertawa.
“春城”指的是昆明。|"Chūnchéng" zhǐ de shì Kūnmíng.|“Kota musim semi” mengacu pada Kunming.` }
    ],
    dialogs: [
      { title: 'Liburan ke mana?', lines: `
A|既然大家都有时间，咱们就商量一下寒假去哪儿吧。|Jìrán dàjiā dōu yǒu shíjiān, zánmen jiù shāngliang yíxià hánjià qù nǎr ba.|Karena semua punya waktu, ayo berunding mau ke mana saat libur musim dingin.
B|我建议去北方看雪。|Wǒ jiànyì qù běifāng kàn xuě.|Saya sarankan ke utara melihat salju.
A|我不反对，不过母亲受不了冷天气。|Wǒ bù fǎnduì, búguò mǔqīn shòubuliǎo lěng tiānqì.|Saya tidak menentang, hanya saja ibu tidak tahan cuaca dingin.
B|那你有什么好主意？|Nà nǐ yǒu shénme hǎo zhǔyi?|Lalu kamu punya ide apa?
A|去昆明怎么样？无论什么时候去，那儿都不太冷。|Qù Kūnmíng zěnmeyàng? Wúlùn shénme shíhou qù, nàr dōu bú tài lěng.|Bagaimana kalau ke Kunming? Kapan pun ke sana, tidak terlalu dingin.
B|这个主意确实不错！但是飞机票肯定很贵。|Zhège zhǔyi quèshí búcuò! Dànshì fēijī piào kěndìng hěn guì.|Ide itu memang bagus! Tapi tiket pesawatnya pasti mahal.
A|我考虑过了，提前一个月买，可以打五折。|Wǒ kǎolǜ guo le, tíqián yí ge yuè mǎi, kěyǐ dǎ wǔ zhé.|Sudah saya pertimbangkan: kalau beli sebulan sebelumnya, bisa diskon 50 persen.
B|好，我支持你！你保证能买到吗？|Hǎo, wǒ zhīchí nǐ! Nǐ bǎozhèng néng mǎidào ma?|Baik, saya mendukungmu! Kamu jamin bisa dapat?
A|要是买不到，我们就只好坐火车了。|Yàoshi mǎibudào, wǒmen jiù zhǐhǎo zuò huǒchē le.|Kalau tidak dapat, terpaksa kita naik kereta.` }
    ],
    reading: { title: '父亲、儿子和马', id: 'Ayah, anak dan kuda', lines: `
有一天，父亲和儿子带着他们的马去城里。|Yǒu yì tiān, fùqīn hé érzi dài zhe tāmen de mǎ qù chéng li.|Suatu hari, seorang ayah dan anaknya membawa kuda mereka ke kota.
路上有人说：“有马不骑，真笨！”父亲接受了这个看法，让儿子骑马。|Lùshang yǒu rén shuō: "Yǒu mǎ bù qí, zhēn bèn!" Fùqīn jiēshòu le zhège kànfǎ, ràng érzi qí mǎ.|Di jalan ada yang berkata: “Punya kuda tidak ditunggangi, bodoh sekali!” Sang ayah menerima pandangan itu dan menyuruh anaknya naik.
过了一会儿，又有人批评儿子不尊重父亲，儿子只好下来，让父亲骑。|Guò le yíhuìr, yòu yǒu rén pīpíng érzi bù zūnzhòng fùqīn, érzi zhǐhǎo xiàlai, ràng fùqīn qí.|Tak lama kemudian ada yang mengkritik si anak tidak menghormati ayahnya, terpaksa si anak turun dan ayahnya naik.
后来有人说父亲不关心孩子，于是两个人一起骑。|Hòulái yǒu rén shuō fùqīn bù guānxīn háizi, yúshì liǎng ge rén yìqǐ qí.|Kemudian ada yang bilang ayahnya tidak peduli pada anak, maka keduanya naik bersama.
接着，又有人表示反对：“两个人骑，马太可怜了！”|Jiēzhe, yòu yǒu rén biǎoshì fǎnduì: "Liǎng ge rén qí, mǎ tài kělián le!"|Lalu ada lagi yang menentang: “Ditunggangi dua orang, kasihan kudanya!”
父亲笑了：“不管我们怎么做，都有人反对。”|Fùqīn xiào le: "Bùguǎn wǒmen zěnme zuò, dōu yǒu rén fǎnduì."|Sang ayah tertawa: “Apa pun yang kita lakukan, selalu ada yang menentang.”
所以，可以听别人的建议，但是最后要自己判断。|Suǒyǐ, kěyǐ tīng biérén de jiànyì, dànshì zuìhòu yào zìjǐ pànduàn.|Jadi, boleh mendengarkan saran orang lain, tetapi pada akhirnya harus menilai sendiri.`,
      qs: [
        ['开始的时候，谁先骑马？', '儿子', '父亲', '两个人一起', '没有人骑过', 'Teks: 父亲接受了这个看法，让儿子骑马.'],
        ['两个人一起骑的时候，别人说什么？', '马太可怜了', '他们很聪明', '父亲不关心孩子', '儿子不尊重父亲', 'Teks: 两个人骑，马太可怜了！'],
        ['这个故事想告诉我们什么？', '最后要自己判断', '不要骑马', '别人的话都对', '不能听建议', 'Teks: 可以听别人的建议，但是最后要自己判断.']
      ] },
    note: `<p><b>提</b> dipakai untuk mengajukan: 提问题, 提意见, 提建议. Ungkapan <b>别提了！</b> (Bié tí le!) = “jangan ditanya!”, dipakai saat ada pengalaman buruk.</p>
<p><b>不管 vs 尽管</b> sering tertukar di ujian: 尽管 + <i>fakta</i> (尽管下雨，我还是去), 不管 + <i>pertanyaan</i> (不管下不下雨，我都去). Perhatikan pasangannya: 尽管…还是/但是, 不管…都.</p>`
  },
  {
    id: '4-23', title: 'Mengejar cita-cita', zh: '小伙子，你真厉害！',
    goals: ['Bercerita tentang pengalaman dan kesulitan', 'Memberi semangat dan berterima kasih', 'Memakai 甚至, 够, 敢 dan membedakan 适合/合适'],
    words: `
理想|lǐxiǎng|cita-cita; ideal|4|🌟
积极|jījí|aktif, positif|4
继续|jìxù|melanjutkan|4|⏩
困难|kùnnan|kesulitan; sulit|4
勇敢|yǒnggǎn|berani (sifat)|4|🦁
敢|gǎn|berani (melakukan)|4
适应|shìyìng|beradaptasi|4
适合|shìhé|cocok untuk (diikuti objek)|4
过程|guòchéng|proses|4
经历|jīnglì|pengalaman (hidup); mengalami|4
好处|hǎochu|manfaat, keuntungan|4
实在|shízài|sungguh, benar-benar|4
完全|wánquán|sepenuhnya|4
甚至|shènzhì|bahkan|4
排列|páiliè|menyusun berurutan|4
交流|jiāoliú|bertukar pikiran, berkomunikasi|4|🗨️
小伙子|xiǎohuǒzi|anak muda (laki-laki)|4|👦
够|gòu|cukup|4
感谢|gǎnxiè|berterima kasih|4|🙏
文章|wénzhāng|artikel, tulisan|4|📰
厉害|lìhai|hebat; parah|4|💥
节|jié|(satuan jam pelajaran); hari raya|4
行|xíng|boleh, oke; mampu|4|🆗
无|wú|tidak ada, tanpa (tulisan)|4`,
    grammar: [
      { t: 'Bahkan: 甚至', zh: '甚至', p: 'Menambahkan hal yang lebih jauh lagi. Sering bersama 都 atau 也.',
        ex: `他忙得甚至没有时间吃饭。|Tā máng de shènzhì méiyǒu shíjiān chī fàn.|Dia begitu sibuk, bahkan tidak punya waktu makan.
这个字很难，甚至老师也会写错。|Zhège zì hěn nán, shènzhì lǎoshī yě huì xiěcuò.|Huruf ini sulit, bahkan guru pun bisa salah tulis.` },
      { t: 'Berani: 敢 vs 勇敢', zh: '敢 · 勇敢', p: '<b>敢</b> + kata kerja. <b>勇敢</b> adalah kata sifat.',
        ex: `你敢一个人去吗？|Nǐ gǎn yí ge rén qù ma?|Kamu berani pergi sendirian?
我不敢在很多人前面说话。|Wǒ bù gǎn zài hěn duō rén qiánmiàn shuō huà.|Saya tidak berani berbicara di depan banyak orang.
她是一个勇敢的孩子。|Tā shì yí ge yǒnggǎn de háizi.|Dia anak yang pemberani.` },
      { t: 'Cocok: 适合 vs 合适; beradaptasi: 适应', zh: '适合 · 合适 · 适应', p: '<b>适合</b> kata kerja, punya objek: 适合<b>你</b>. <b>合适</b> kata sifat, tanpa objek: 很合适. <b>适应</b> = menyesuaikan diri dengan lingkungan.',
        ex: `这份工作很适合你。|Zhè fèn gōngzuò hěn shìhé nǐ.|Pekerjaan ini cocok untukmu.
这双鞋大小正合适。|Zhè shuāng xié dàxiǎo zhèng héshì.|Ukuran sepatu ini pas.
他已经适应了这儿的气候。|Tā yǐjīng shìyìng le zhèr de qìhòu.|Dia sudah beradaptasi dengan iklim di sini.` },
      { t: 'Cukup: 够; boleh: 行; tanpa: 无', zh: '够 · 行 · 无', p: '<b>够</b> setelah kata kerja atau sebelum sifat: 吃够了, 够大了. <b>行</b> = oke, boleh; negatifnya 不行. <b>无</b> = 没有 dalam bahasa tulisan dan papan pengumuman.',
        ex: `时间不够，我们明天继续吧。|Shíjiān bú gòu, wǒmen míngtiān jìxù ba.|Waktunya tidak cukup, kita lanjutkan besok.
你的房间已经够大了。|Nǐ de fángjiān yǐjīng gòu dà le.|Kamarmu sudah cukup besar.
行，没问题！|Xíng, méi wèntí!|Oke, tidak masalah!
这是无烟餐厅，不能抽烟。|Zhè shì wúyān cāntīng, bù néng chōu yān.|Ini restoran bebas rokok, tidak boleh merokok.` },
      { t: 'Bermanfaat; sungguh; sepenuhnya: 对…有好处, 实在, 完全', zh: '有好处 · 实在 · 完全', p: '<span class="pattern">A 对 B 有好处</span>. <b>实在</b> menekankan kesungguhan (实在对不起). <b>完全</b> = seratus persen.',
        ex: `多交流对学习语言有好处。|Duō jiāoliú duì xuéxí yǔyán yǒu hǎochu.|Banyak berkomunikasi bermanfaat untuk belajar bahasa.
实在对不起，我来晚了。|Shízài duìbuqǐ, wǒ láiwǎn le.|Sungguh maaf, saya terlambat.
我完全同意你的看法。|Wǒ wánquán tóngyì nǐ de kànfǎ.|Saya sepenuhnya setuju dengan pandanganmu.
请按照顺序排列这些句子。|Qǐng ànzhào shùnxù páiliè zhèxiē jùzi.|Susunlah kalimat-kalimat ini sesuai urutan.` }
    ],
    dialogs: [
      { title: 'Wawancara dengan pelajar asing', lines: `
A|小伙子，你的汉语真厉害！|Xiǎohuǒzi, nǐ de Hànyǔ zhēn lìhai!|Anak muda, bahasa Mandarinmu hebat!
B|谢谢，还不够好，我得继续努力。|Xièxie, hái bú gòu hǎo, wǒ děi jìxù nǔlì.|Terima kasih, belum cukup baik, saya harus terus berusaha.
A|刚来的时候，你适应这儿的生活吗？|Gāng lái de shíhou, nǐ shìyìng zhèr de shēnghuó ma?|Waktu baru datang, kamu bisa beradaptasi dengan kehidupan di sini?
B|困难很多，我甚至不敢跟别人说话。|Kùnnan hěn duō, wǒ shènzhì bù gǎn gēn biérén shuō huà.|Banyak kesulitan, saya bahkan tidak berani berbicara dengan orang.
A|后来呢？|Hòulái ne?|Lalu?
B|后来我积极地跟邻居交流，每天聊半个小时。|Hòulái wǒ jījí de gēn línjū jiāoliú, měi tiān liáo bàn ge xiǎoshí.|Kemudian saya aktif berkomunikasi dengan tetangga, mengobrol setengah jam setiap hari.
A|这样的经历对你肯定很有好处。你的理想是什么？|Zhèyàng de jīnglì duì nǐ kěndìng hěn yǒu hǎochu. Nǐ de lǐxiǎng shì shénme?|Pengalaman seperti itu pasti sangat bermanfaat. Apa cita-citamu?
B|当汉语老师。我觉得这个职业很适合我。|Dāng Hànyǔ lǎoshī. Wǒ juéde zhège zhíyè hěn shìhé wǒ.|Menjadi guru bahasa Mandarin. Saya merasa profesi itu cocok untuk saya.
A|行，我要写一篇文章介绍你！|Xíng, wǒ yào xiě yì piān wénzhāng jièshào nǐ!|Oke, saya mau menulis artikel tentangmu!` }
    ],
    reading: { title: '安迪的文章', id: 'Tulisan Andi', lines: `
三年以前，安迪一个人来北京留学。|Sān nián yǐqián, Āndí yí ge rén lái Běijīng liú xué.|Tiga tahun lalu Andi datang sendirian ke Beijing untuk kuliah.
第一节课，老师说的话他完全听不懂，心里实在难受。|Dì yī jié kè, lǎoshī shuō de huà tā wánquán tīngbudǒng, xīnli shízài nánshòu.|Pada jam pelajaran pertama dia sama sekali tidak mengerti ucapan guru, hatinya sungguh sedih.
有一天他迷路了，一个小伙子带他走到了学校。|Yǒu yì tiān tā mí lù le, yí ge xiǎohuǒzi dài tā zǒudào le xuéxiào.|Suatu hari dia tersesat, dan seorang pemuda mengantarnya sampai ke kampus.
安迪想感谢他，却紧张得一句话也说不出来。|Āndí xiǎng gǎnxiè tā, què jǐnzhāng de yí jù huà yě shuōbuchūlái.|Andi ingin berterima kasih, tetapi saking gugupnya tidak bisa mengucapkan satu kalimat pun.
从那天开始，他每天去公园跟人聊天，遇到困难也不放弃。|Cóng nà tiān kāishǐ, tā měi tiān qù gōngyuán gēn rén liáo tiān, yùdào kùnnan yě bú fàngqì.|Sejak hari itu dia setiap hari ke taman mengobrol dengan orang, dan tidak menyerah walau ada kesulitan.
半年以后，他不仅适应了北京的生活，甚至敢在几百人前面讲笑话了。|Bàn nián yǐhòu, tā bùjǐn shìyìng le Běijīng de shēnghuó, shènzhì gǎn zài jǐ bǎi rén qiánmiàn jiǎng xiàohua le.|Setengah tahun kemudian dia tidak hanya sudah beradaptasi dengan kehidupan Beijing, bahkan berani menceritakan lelucon di depan ratusan orang.
他在文章里写：“学习的过程很长，但是每一步都有好处。”|Tā zài wénzhāng li xiě: "Xuéxí de guòchéng hěn cháng, dànshì měi yí bù dōu yǒu hǎochu."|Dalam tulisannya dia menulis: “Proses belajar itu panjang, tetapi setiap langkah ada manfaatnya.”`,
      qs: [
        ['第一节课安迪觉得怎么样？', '完全听不懂', '很有趣', '太简单了', '有点儿无聊', 'Teks: 老师说的话他完全听不懂.'],
        ['谁帮安迪找到了学校？', '一个小伙子', '他的老师', '一位警察', '他的邻居', 'Teks: 一个小伙子带他走到了学校.'],
        ['半年以后，安迪有什么变化？', '敢在很多人前面说话', '不想继续学习了', '还是不敢说话', '离开了北京', 'Teks: 甚至敢在几百人前面讲笑话了.']
      ] },
    note: `<p><b>经历 vs 经验:</b> 经历 = kejadian yang pernah dialami; <b>经验</b> = keahlian yang didapat dari pengalaman (工作经验). <b>厉害</b> bisa berarti “hebat” (你真厉害) atau “parah” (他病得很厉害).</p>
<p><b>节</b> dipakai untuk jam pelajaran (一节课) dan hari raya: 春节 (Imlek), 中秋节 (Festival Pertengahan Musim Gugur). <b>无</b> banyak muncul di papan: <b>无烟</b> (tanpa rokok), 无人 (tanpa penjaga).</p>`
  },
  {
    id: '4-24', title: 'Menyambut tahun baru', zh: '春节快到了，真热闹！',
    goals: ['Bicara tentang suasana hari raya', 'Meminta tolong dengan sopan: 麻烦您, 打扰一下', 'Membedakan dua bacaan 干, 空 dan 假'],
    words: `
热闹|rènao|ramai, meriah|4|🎊
排队|pái duì|antre|4|🧍
理发|lǐ fà|potong rambut|4|💈
打扮|dǎban|berdandan|4|💄
正式|zhèngshì|resmi, formal|4|👔
正常|zhèngcháng|normal, wajar|4
麻烦|máfan|merepotkan; repot|4
打扰|dǎrǎo|mengganggu|4
放松|fàngsōng|santai, rileks|4|🧘
谈|tán|membicarakan|4
干|gàn|mengerjakan (percakapan)|4
交|jiāo|menyerahkan; berteman|4
留|liú|meninggalkan (untuk seseorang); tinggal|4
省|shěng|menghemat; provinsi|4
缺少|quēshǎo|kekurangan|4
空|kōng|kosong|4
假|jiǎ|palsu, tidak asli|4
破|pò|rusak, robek|4
丢|diū|hilang; membuang|4
盒子|hézi|kotak|4|📦
眼镜|yǎnjìng|kacamata|4|👓`,
    grammar: [
      { t: 'Meminta dengan sopan: 麻烦您 … · 打扰一下', zh: '麻烦您 · 打扰一下', p: '<span class="pattern">麻烦您 + kata kerja</span> = tolong (maaf merepotkan). <b>打扰一下</b> dipakai sebelum bertanya kepada orang yang sedang sibuk.',
        ex: `麻烦您帮我拿一下眼镜。|Máfan nín bāng wǒ ná yíxià yǎnjìng.|Maaf merepotkan, tolong ambilkan kacamata saya.
打扰一下，请问在哪儿排队？|Dǎrǎo yíxià, qǐngwèn zài nǎr pái duì?|Maaf mengganggu, di mana antrenya?` },
      { t: 'Satu hanzi, dua bacaan: 干, 空, 假', zh: '干 · 空 · 假', p: '<b>干</b> gàn = mengerjakan; gān = kering. <b>空</b> kōng = kosong; kòng = waktu luang (有空). <b>假</b> jiǎ = palsu; jià = libur (寒假, 请假).',
        ex: `你在干什么呢？|Nǐ zài gàn shénme ne?|Kamu sedang apa?
盒子是空的，里面什么也没有。|Hézi shì kōng de, lǐmiàn shénme yě méiyǒu.|Kotaknya kosong, tidak ada apa-apa di dalamnya.
这张一百块是假的。|Zhè zhāng yìbǎi kuài shì jiǎ de.|Uang seratus yuan ini palsu.` },
      { t: 'Meninggalkan, menyerahkan, menghemat: 留, 交, 省', zh: '留 · 交 · 省', p: '<b>留给</b> + orang = ditinggalkan untuk; <b>交给</b> + orang = diserahkan kepada. <b>省</b> + 钱/时间 = menghemat.',
        ex: `请留下您的电话号码。|Qǐng liúxià nín de diànhuà hàomǎ.|Tolong tinggalkan nomor telepon Anda.
请把表格交给我。|Qǐng bǎ biǎogé jiāogěi wǒ.|Tolong serahkan formulirnya kepada saya.
坐地铁能省很多时间。|Zuò dìtiě néng shěng hěn duō shíjiān.|Naik kereta bawah tanah bisa menghemat banyak waktu.` },
      { t: 'Hilang dan rusak: 丢了, 破了', zh: '丢 · 破', p: 'Hal yang sudah terjadi memakai 了. <b>丢</b> = hilang karena kelalaian; <b>破</b> = robek, pecah, atau usang; <b>坏</b> = rusak, tidak berfungsi.',
        ex: `我的眼镜丢了，看不清楚。|Wǒ de yǎnjìng diū le, kàn bu qīngchu.|Kacamata saya hilang, saya tidak bisa melihat dengan jelas.
袜子破了，买一双新的吧。|Wàzi pò le, mǎi yì shuāng xīn de ba.|Kaus kakinya robek, beli yang baru saja.` },
      { t: 'Wajar, resmi, kurang: 正常, 正式, 缺少', zh: '正常 · 正式 · 缺少', p: '<b>正常</b> = normal; <b>正式</b> = resmi. <b>缺少</b> + kata benda; biasanya untuk hal yang diperlukan.',
        ex: `第一天上班，紧张是很正常的。|Dì yī tiān shàng bān, jǐnzhāng shì hěn zhèngcháng de.|Hari pertama bekerja, gugup itu wajar.
参加正式的聚会，要打扮一下。|Cānjiā zhèngshì de jùhuì, yào dǎban yíxià.|Menghadiri acara resmi harus berdandan.
生活里不能缺少朋友。|Shēnghuó li bù néng quēshǎo péngyou.|Hidup tidak boleh kekurangan teman.` }
    ],
    dialogs: [
      { title: 'Menjelang Imlek', lines: `
A|春节快到了，街上真热闹！你在干什么呢？|Chūnjié kuài dào le, jiē shang zhēn rènao! Nǐ zài gàn shénme ne?|Imlek sebentar lagi, jalanan ramai sekali! Kamu sedang apa?
B|我在排队理发，前面还有十个人。|Wǒ zài pái duì lǐ fà, qiánmiàn hái yǒu shí ge rén.|Saya sedang antre potong rambut, di depan masih ada sepuluh orang.
A|为什么大家都现在理发？|Wèi shénme dàjiā dōu xiànzài lǐ fà?|Kenapa semua potong rambut sekarang?
B|按照老习惯，春节以后一个月内不理发。|Ànzhào lǎo xíguàn, Chūnjié yǐhòu yí ge yuè nèi bù lǐ fà.|Menurut kebiasaan lama, dalam sebulan setelah Imlek orang tidak potong rambut.
A|原来是这样！晚上来我家吃饺子吧。|Yuánlái shì zhèyàng! Wǎnshang lái wǒ jiā chī jiǎozi ba.|Oh begitu! Nanti malam datang ke rumahku makan pangsit ya.
B|会不会太麻烦你们？|Huì bu huì tài máfan nǐmen?|Apa tidak terlalu merepotkan kalian?
A|一点儿也不麻烦！大家放松一下，谈谈这一年的事。|Yìdiǎnr yě bù máfan! Dàjiā fàngsōng yíxià, tántan zhè yì nián de shì.|Tidak repot sama sekali! Kita bersantai dan membicarakan kejadian tahun ini.
B|好，那我打扮一下，再带一盒巧克力。|Hǎo, nà wǒ dǎban yíxià, zài dài yì hé qiǎokèlì.|Baik, saya berdandan dulu dan membawa sekotak cokelat.` }
    ],
    reading: { title: '奶奶的盒子', id: 'Kotak milik nenek', lines: `
奶奶有一个旧盒子，已经破了，可是她从来不让别人扔。|Nǎinai yǒu yí ge jiù hézi, yǐjīng pò le, kěshì tā cónglái bú ràng biérén rēng.|Nenek punya kotak tua yang sudah rusak, tetapi dia tidak pernah membiarkan orang membuangnya.
搬家的时候，我以为盒子是空的，就把它放在了垃圾桶旁边。|Bān jiā de shíhou, wǒ yǐwéi hézi shì kōng de, jiù bǎ tā fàng zài le lājītǒng pángbiān.|Waktu pindah rumah, saya kira kotak itu kosong, lalu saya taruh di samping tempat sampah.
奶奶找不到盒子，着急得哭了。我马上跑下楼，还好，盒子没丢。|Nǎinai zhǎobudào hézi, zháojí de kū le. Wǒ mǎshàng pǎoxià lóu, hái hǎo, hézi méi diū.|Nenek tidak menemukan kotaknya dan menangis cemas. Saya segera lari ke bawah; syukurlah, kotaknya tidak hilang.
盒子里有爷爷的旧眼镜和一张照片。|Hézi li yǒu yéye de jiù yǎnjìng hé yì zhāng zhàopiàn.|Di dalam kotak ada kacamata lama kakek dan selembar foto.
奶奶说：“那时候我们很穷，什么都缺少。你爷爷省了三个月的钱，才照了这张照片。”|Nǎinai shuō: "Nà shíhou wǒmen hěn qióng, shénme dōu quēshǎo. Nǐ yéye shěng le sān ge yuè de qián, cái zhào le zhè zhāng zhàopiàn."|Kata nenek: “Waktu itu kami miskin, serba kekurangan. Kakekmu menabung tiga bulan baru bisa berfoto ini.”
我明白了：有的东西又旧又破，却比什么都重要。|Wǒ míngbai le: yǒude dōngxi yòu jiù yòu pò, què bǐ shénme dōu zhòngyào.|Saya mengerti: ada barang yang tua dan rusak, tetapi lebih berharga daripada apa pun.`,
      qs: [
        ['“我”为什么把盒子放在垃圾桶旁边？', '以为盒子是空的', '奶奶让我扔', '想买新的', '不喜欢奶奶的东西', 'Teks: 我以为盒子是空的.'],
        ['盒子里有什么？', '眼镜和照片', '钱和钥匙', '巧克力', '什么也没有', 'Teks: 盒子里有爷爷的旧眼镜和一张照片.'],
        ['爷爷为什么要省三个月的钱？', '为了照照片', '为了买眼镜', '为了搬家', '为了买盒子', 'Teks: 你爷爷省了三个月的钱，才照了这张照片.']
      ] },
    note: `<p><b>春节</b> (Imlek) adalah hari raya terbesar di Tiongkok. Ucapannya: <b>新年快乐！</b> dan <b>恭喜发财！</b> (Gōngxǐ fācái!, semoga makmur). Kebiasaan <b>正月不理发</b> (tidak potong rambut di bulan pertama kalender lunar) masih diikuti sebagian orang.</p>
<p><b>Selamat, Tahap 4 selesai!</b> Seluruh 600 kata HSK 4 sudah kamu pelajari, dan bersama Tahap 1–3 kosakatamu sekitar 1.200 kata. Coba <a href="#/ujian/hsk4">simulasi HSK 4</a>, ulangi kosakata dengan <a href="#/kartu">kartu hafalan</a>, lalu lanjut ke <a href="#/tahap/s5">Tahap 5 · HSK 5</a>.</p>`
  }
);
