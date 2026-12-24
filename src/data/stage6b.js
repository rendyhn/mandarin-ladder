/* Tahap 6, continued (stage6b.js). */
S6.push(
  {
    id: '6-11', title: 'Pakaian dan penampilan', zh: '旗袍的故事',
    goals: ['Menggambarkan pakaian, warna dan gaya', 'Memberi saran padu padan', 'Membedakan 外表, 气质, 风度 dan 气概'],
    words: `
衣裳|yīshang|pakaian|6|👗
旗袍|qípáo|cheongsam, qipao|6|👘
羽绒服|yǔróngfú|jaket bulu angsa|6|🧥
制服|zhìfú|seragam|6
首饰|shǒushì|perhiasan|6|💍
珍珠|zhēnzhū|mutiara|6|🦪
钻石|zuànshí|berlian|6|💎
纽扣儿|niǔkòur|kancing|6
裁缝|cáifeng|penjahit|6|🧵
皮革|pígé|kulit (bahan)|6
纤维|xiānwéi|serat|6
纺织|fǎngzhī|tekstil, memintal dan menenun|6
编织|biānzhī|merajut, menganyam|6|🧶
款式|kuǎnshì|model, gaya (busana)|6
别致|biézhì|unik dan menarik|6
新颖|xīnyǐng|baru dan orisinal|6
华丽|huálì|mewah, gemerlap|6
精致|jīngzhì|halus, indah rinci|6
鲜明|xiānmíng|mencolok, jelas|6
粉色|fěnsè|merah muda|6|🌸
棕色|zōngsè|cokelat|6|🟤
乌黑|wūhēi|hitam pekat|6
苍白|cāngbái|pucat|6
耀眼|yàoyǎn|menyilaukan|6|✨
光彩|guāngcǎi|kilau; kebanggaan|6
花瓣|huābàn|kelopak bunga|6|🌸
化妆|huàzhuāng|berdandan|6|💄
性感|xìnggǎn|seksi|6
风度|fēngdù|pembawaan|6
气质|qìzhì|aura, kepribadian|6
气概|qìgài|jiwa besar, kegagahan|6
外表|wàibiǎo|penampilan luar|6
美观|měiguān|indah dipandang|6
衬托|chèntuō|menonjolkan, melatari|6
搭配|dāpèi|memadupadankan|6
奢侈|shēchǐ|mewah berlebihan|6
昂贵|ángguì|sangat mahal|6|💰
扁|biǎn|pipih, gepeng|6
锦上添花|jǐn shàng tiān huā|menambah indah yang sudah indah|6
绅士|shēnshì|pria terhormat, sopan|6|🎩
斯文|sīwen|santun, halus|6
文雅|wényǎ|anggun, berbudaya|6
庄重|zhuāngzhòng|serius dan berwibawa|6
端正|duānzhèng|tegak, rapi; benar|6
一流|yìliú|kelas satu|6
审美|shěnměi|selera keindahan, estetika|6
模样|múyàng|rupa, tampang|6
样品|yàngpǐn|contoh barang|6
展示|zhǎnshì|memamerkan|6
展现|zhǎnxiàn|memperlihatkan|6`,
    grammar: [
      { t: 'Kesan orang: 外表, 气质, 风度, 气概', zh: '外表 (luar) · 气质 (dalam) · 风度 (sikap) · 气概 (gagah)', p: '<b>气质</b> untuk siapa saja, <b>风度</b> cara bersikap, <b>气概</b> keberanian: 英雄气概.',
        ex: `她的外表普通，但是很有气质。|Tā de wàibiǎo pǔtōng, dànshì hěn yǒu qìzhì.|Penampilannya biasa, tetapi auranya kuat.
他说话文雅，举止像一位绅士，很有风度。|Tā shuō huà wényǎ, jǔzhǐ xiàng yí wèi shēnshì, hěn yǒu fēngdù.|Tutur katanya santun, tingkahnya seperti pria terhormat, berwibawa.
那位英雄的气概让人敬佩。|Nà wèi yīngxióng de qìgài ràng rén jìngpèi.|Kegagahan pahlawan itu mengundang kagum.
不要只看外表，要看一个人的内心。|Bú yào zhǐ kàn wàibiǎo, yào kàn yí ge rén de nèixīn.|Jangan hanya melihat luarnya, lihatlah hati seseorang.` },
      { t: 'Memuji benda: 精致, 别致, 新颖, 华丽, 美观', zh: '做工精致 · 款式新颖', p: '<b>精致</b> = rinci dan halus. <b>别致</b> = lain dari yang lain. <b>华丽</b> = gemerlap.',
        ex: `这件首饰做得很精致，款式也别致。|Zhè jiàn shǒushì zuò de hěn jīngzhì, kuǎnshì yě biézhì.|Perhiasan ini dibuat halus, modelnya pun unik.
这种包又美观又耐用，皮革是一流的。|Zhè zhǒng bāo yòu měiguān yòu nàiyòng, pígé shì yìliú de.|Tas ini indah dan awet, kulitnya kelas satu.
设计师把新颖的样品展示给大家看。|Shèjìshī bǎ xīnyǐng de yàngpǐn zhǎnshì gěi dàjiā kàn.|Perancang memperlihatkan contoh yang orisinal kepada semua.` },
      { t: 'Memadukan: 搭配, 衬托, 锦上添花', zh: 'A 和 B 搭配 · 衬托出', p: '<b>衬托出</b> = membuat sesuatu tampak menonjol. <b>锦上添花</b> = pelengkap yang menambah keindahan.',
        ex: `棕色的鞋和这条裤子很搭配。|Zōngsè de xié hé zhè tiáo kùzi hěn dāpèi.|Sepatu cokelat cocok dengan celana ini.
白墙衬托出花瓣鲜明的颜色。|Bái qiáng chèntuō chū huābàn xiānmíng de yánsè.|Dinding putih menonjolkan warna kelopak yang cerah.
她本来就漂亮，戴上珍珠真是锦上添花。|Tā běnlái jiù piàoliang, dàishang zhēnzhū zhēn shì jǐn shàng tiān huā.|Dia memang sudah cantik, dengan mutiara makin sempurna.
乌黑的头发衬托着她苍白的脸。|Wūhēi de tóufa chèntuō zhe tā cāngbái de liǎn.|Rambut hitam pekat membingkai wajahnya yang pucat.` },
      { t: 'Mahal: 昂贵, 奢侈', zh: '价格昂贵 · 太奢侈了', p: '<b>昂贵</b> = harganya tinggi. <b>奢侈</b> = gaya hidup boros. <b>奢侈品</b> = barang mewah.',
        ex: `钻石价格昂贵，不是每个人都买得起。|Zuànshí jiàgé ángguì, bú shì měi ge rén dōu mǎi de qǐ.|Harga berlian mahal, tidak semua orang sanggup membeli.
花一个月的工资买一双鞋，太奢侈了。|Huā yí ge yuè de gōngzī mǎi yì shuāng xié, tài shēchǐ le.|Menghabiskan gaji sebulan untuk sepasang sepatu, terlalu mewah.` },
      { t: 'Pakaian kerja dan bahan: 制服, 纺织, 纤维, 编织', zh: '穿制服 · 纺织厂', p: '<b>制服</b> = seragam.',
        ex: `警察穿着制服，看起来端正庄重。|Jǐngchá chuān zhe zhìfú, kàn qǐlai duānzhèng zhuāngzhòng.|Polisi berseragam, tampak rapi dan berwibawa.
这家纺织厂生产各种天然纤维。|Zhè jiā fǎngzhīchǎng shēngchǎn gè zhǒng tiānrán xiānwéi.|Pabrik tekstil ini memproduksi berbagai serat alami.
奶奶给我编织了一条粉色的围巾。|Nǎinai gěi wǒ biānzhī le yì tiáo fěnsè de wéijīn.|Nenek merajutkan saya syal merah muda.
舞台上的灯光耀眼，演员们的衣裳华丽极了。|Wǔtái shang de dēngguāng yàoyǎn, yǎnyuán men de yīshang huálì jí le.|Lampu panggung menyilaukan, kostum para pemain gemerlap.
小时候的他斯斯文文的，现在完全变了模样。|Xiǎoshíhou de tā sīsīwén Wén de, xiànzài wánquán biàn le múyàng.|Waktu kecil dia kalem, sekarang sudah berubah sama sekali.
盒子被压扁了，里面的蛋糕也坏了。|Hézi bèi yābiǎn le, lǐmiàn de dàngāo yě huài le.|Kotaknya tergencet gepeng, kuenya pun rusak.
能代表学校参加比赛，他觉得脸上很有光彩。|Néng dàibiǎo xuéxiào cānjiā bǐsài, tā juéde liǎn shang hěn yǒu guāngcǎi.|Dia bangga bisa mewakili sekolah dalam lomba.` }
    ],
    dialogs: [
      { title: 'Memilih baju pesta', lines: `
A|明天的晚会，你说我穿什么好？|Míngtiān de wǎnhuì, nǐ shuō wǒ chuān shénme hǎo?|Untuk acara besok malam, menurutmu aku pakai apa?
B|这条裙子款式不错，既大方又有点儿性感。|Zhè tiáo qúnzi kuǎnshì búcuò, jì dàfang yòu yǒudiǎnr xìnggǎn.|Gaun ini modelnya bagus, anggun dan agak seksi.
A|外面零下五度呢，我得穿羽绒服去。|Wàimiàn líng xià wǔ dù ne, wǒ děi chuān yǔróngfú qù.|Di luar minus lima derajat, aku harus pakai jaket tebal.
B|到了那儿再脱嘛。首饰戴哪个？|Dào le nàr zài tuō ma. Shǒushì dài nǎge?|Sampai sana baru dilepas. Perhiasannya yang mana?
A|戴妈妈给我的珍珠吧，不太华丽，正好。|Dài māma gěi wǒ de zhēnzhū ba, bú tài huálì, zhènghǎo.|Mutiara pemberian ibu saja, tidak terlalu gemerlap, pas.
B|你的审美真好！哎呀，这儿掉了一个纽扣儿。|Nǐ de shěnměi zhēn hǎo! Āiyā, zhèr diào le yí ge niǔkòur.|Seleramu bagus! Aduh, di sini ada kancing yang lepas.
A|糟了，得赶快找个裁缝。|Zāo le, děi gǎnkuài zhǎo ge cáifeng.|Gawat, harus cepat cari penjahit.
B|别急，我会！你先去化妆，十分钟就好。|Bié jí, wǒ huì! Nǐ xiān qù huàzhuāng, shí fēnzhōng jiù hǎo.|Tenang, aku bisa! Kamu dandan dulu, sepuluh menit beres.` }
    ],
    reading: { title: '旗袍的故事', id: 'Kisah qipao', lines: `
说到中国女性的衣裳，很多人首先想到的是旗袍。|Shuōdào Zhōngguó nǚxìng de yīshang, hěn duō rén shǒuxiān xiǎngdào de shì qípáo.|Bicara busana perempuan Tiongkok, banyak orang pertama-tama teringat qipao.
旗袍跟清代满族人的长袍有一定的关系，但是样子已经很不一样了。|Qípáo gēn Qīngdài Mǎnzú rén de chángpáo yǒu yídìng de guānxi, dànshì yàngzi yǐjīng hěn bù yíyàng le.|Qipao ada kaitannya dengan jubah panjang orang Manchu pada zaman Qing, tetapi bentuknya sudah jauh berbeda.
从前的长袍又宽又大，从外面看不出身材。|Cóngqián de chángpáo yòu kuān yòu dà, cóng wàimiàn kàn bu chū shēncái.|Jubah dulu lebar dan besar, bentuk tubuh tidak terlihat dari luar.
二十世纪二十年代，上海的女学生和女演员开始穿一种新的旗袍。|Èrshí shìjì èrshí niándài, Shànghǎi de nǚ xuésheng hé nǚyǎnyuán kāishǐ chuān yì zhǒng xīn de qípáo.|Pada 1920-an, para siswi dan aktris Shanghai mulai mengenakan qipao jenis baru.
裁缝们学习了西方的办法，把衣服做得越来越合身。|Cáifeng men xuéxí le xīfāng de bànfǎ, bǎ yīfu zuò de yuè lái yuè héshēn.|Para penjahit belajar teknik Barat dan membuatnya makin pas di badan.
到了三十年代，旗袍的款式几乎年年都在变：一会儿长，一会儿短；领子一会儿高，一会儿低。|Dào le sānshí niándài, qípáo de kuǎnshì jīhū niánnián dōu zài biàn: yíhuìr cháng, yíhuìr duǎn; lǐngzi yíhuìr gāo, yíhuìr dī.|Pada 1930-an modelnya hampir berubah tiap tahun: kadang panjang, kadang pendek; kerahnya kadang tinggi, kadang rendah.
做一件好旗袍很不容易。裁缝要量很多尺寸，连一个小小的纽扣儿也要用手慢慢地做。|Zuò yí jiàn hǎo qípáo hěn bù róngyì. Cáifeng yào liàng hěn duō chǐcùn, lián yí ge xiǎoxiǎo de niǔkòur yě yào yòng shǒu mànmàn de zuò.|Membuat qipao yang bagus tidak mudah. Penjahit mengukur banyak bagian, bahkan kancing kecil pun dibuat perlahan dengan tangan.
今天，人们平时很少穿旗袍，但是在婚礼、晚会和重要的场合，它仍然展现着一种特别的美。|Jīntiān, rénmen píngshí hěn shǎo chuān qípáo, dànshì zài hūnlǐ, wǎnhuì hé zhòngyào de chǎnghé, tā réngrán zhǎnxiàn zhe yì zhǒng tèbié de měi.|Kini qipao jarang dipakai sehari-hari, tetapi di pernikahan, pesta dan acara penting ia tetap memancarkan keindahan yang khas.
有人说，旗袍最美的地方不是华丽，而是它衬托出来的气质。|Yǒu rén shuō, qípáo zuì měi de dìfang bú shì huálì, ér shì tā chèntuō chūlai de qìzhì.|Ada yang bilang, keindahan qipao bukan kemewahannya, melainkan aura yang ditonjolkannya.`,
      qs: [
        ['清代的长袍是什么样子的？', '又宽又大', '又短又小', '很合身', '没有领子', 'Teks: 从前的长袍又宽又大.'],
        ['新的旗袍是什么时候开始流行的？', '二十世纪二十年代', '清代', '二十一世纪', '三百年前', 'Teks: 二十世纪二十年代，上海的女学生和女演员开始穿一种新的旗袍.'],
        ['三十年代的旗袍有什么特点？', '款式几乎年年都在变', '只有一种颜色', '没有纽扣儿', '只给演员穿', 'Teks: 旗袍的款式几乎年年都在变.'],
        ['现在人们常常在什么时候穿旗袍？', '婚礼、晚会和重要的场合', '每天上班', '运动的时候', '睡觉的时候', 'Teks: 在婚礼、晚会和重要的场合，它仍然展现着一种特别的美.']
      ] },
    note: `<p>Asal-usul qipao masih dibahas para ahli: sebagian menekankan jubah Manchu, sebagian menekankan busana baru Shanghai tahun 1920-an.</p>
<p>Kosakata bantu: <b>满族</b> (Mǎnzú) suku Manchu, <b>长袍</b> (chángpáo) jubah panjang, <b>领子</b> (lǐngzi) kerah, <b>合身</b> (héshēn) pas di badan, <b>尺寸</b> (chǐcùn) ukuran.</p>
<p>Kata dari pelajaran berikutnya: <b>嘛</b> (ma) dong, kan, <b>场合</b> (chǎnghé) kesempatan, acara.</p>`
  },
  {
    id: '6-12', title: 'Kota dan lalu lintas', zh: '赵州桥',
    goals: ['Membicarakan lalu lintas kota dan perjalanan', 'Melaporkan kerusakan kendaraan', 'Memakai 途径, 抵达, 启程 dalam ragam tulis'],
    words: `
繁华|fánhuá|ramai dan makmur|6|🌆
川流不息|chuān liú bù xī|mengalir tiada henti|6
络绎不绝|luò yì bù jué|datang silih berganti|6
巷|xiàng|gang|6
岔|chà|persimpangan, bercabang|6
立交桥|lìjiāoqiáo|jembatan layang bersusun|6
桥梁|qiáoliáng|jembatan|6|🌉
隧道|suìdào|terowongan|6|🚇
轨道|guǐdào|rel; orbit|6|🛤️
堵塞|dǔsè|macet, tersumbat|6
畅通|chàngtōng|lancar tanpa hambatan|6
交叉|jiāochā|bersilang|6
刹车|shāchē|mengerem; rem|6|🛑
轮胎|lúntāi|ban|6|🛞
引擎|yǐnqíng|mesin|6
磨合|móhé|penyesuaian (mesin, tim)|6
故障|gùzhàng|kerusakan (mesin)|6|⚠️
逆行|nìxíng|melawan arah|6
超越|chāoyuè|melampaui|6
奔驰|bēnchí|melaju kencang|6
码头|mǎtóu|dermaga|6|⚓
港口|gǎngkǒu|pelabuhan|6|🚢
港湾|gǎngwān|teluk pelabuhan|6
轮船|lúnchuán|kapal|6|🛳️
船舶|chuánbó|perkapalan, kapal-kapal|6
舟|zhōu|perahu (sastra)|6|🛶
桨|jiǎng|dayung|6
舱|cāng|kabin|6
停泊|tíngbó|berlabuh|6
航行|hángxíng|berlayar|6
启程|qǐchéng|berangkat (tulisan)|6
动身|dòngshēn|berangkat|6
抵达|dǐdá|tiba (tulisan)|6
途径|tújìng|jalan, cara|6
颠簸|diānbǒ|terguncang-guncang|6
导航|dǎoháng|navigasi|6|🧭
指南针|zhǐnánzhēn|kompas|6|🧭
指示|zhǐshì|petunjuk; menginstruksikan|6
标记|biāojì|tanda|6
盘旋|pánxuán|berputar-putar|6
乘|chéng|naik (kendaraan); kali|6
托运|tuōyùn|mengirim lewat bagasi|6|🧳
登陆|dēnglù|mendarat, masuk|6
登录|dēnglù|masuk (akun)|6|🔑
省会|shěnghuì|ibu kota provinsi|6
场所|chǎngsuǒ|tempat|6
场面|chǎngmiàn|adegan, suasana|6
人间|rénjiān|dunia manusia|6
人家|rénjia|rumah tangga, keluarga|6
穿越|chuānyuè|melintasi, menembus|6`,
    grammar: [
      { t: 'Ramai: 繁华, 川流不息, 络绎不绝', zh: '车辆川流不息 · 游客络绎不绝', p: '<b>川流不息</b> untuk arus kendaraan atau orang, <b>络绎不绝</b> untuk orang yang datang silih berganti.',
        ex: `这条街很繁华，车辆川流不息。|Zhè tiáo jiē hěn fánhuá, chēliàng chuān liú bù xī.|Jalan ini ramai, kendaraan mengalir tiada henti.
来参观的游客络绎不绝。|Lái cānguān de yóukè luò yì bù jué.|Wisatawan yang berkunjung datang silih berganti.
这座桥梁连接着两座城市。|Zhè zuò qiáoliáng lián jiēzhe liǎng zuò chéngshì.|Jembatan ini menghubungkan dua kota.
都说杭州的风景像人间天堂。|Dōu shuō Hángzhōu de fēngjǐng xiàng rénjiān tiāntáng.|Kata orang pemandangan Hangzhou bagaikan surga dunia.
灯会的场面真热闹！|Dēng huì de chǎngmiàn zhēn rènao!|Suasana festival lampion ramai sekali!` },
      { t: 'Berangkat dan tiba: 动身, 启程, 抵达', zh: '动身 (lisan) · 启程 / 抵达 (tulisan)', p: '<b>抵达</b> langsung diikuti tempat. <b>途径</b> (cara, jalan) sering kiasan: 通过各种途径.',
        ex: `明天一早就动身，下午抵达省会。|Míngtiān yì zǎojiù dòngshēn, xiàwǔ dǐdá shěnghuì.|Besok pagi-pagi berangkat, sorenya tiba di ibu kota provinsi.
代表团今天启程回国。|Dàibiǎotuán jīntiān qǐchéng huíguó.|Delegasi hari ini bertolak pulang.
他们通过各种途径寻找那个孩子。|Tāmen tōngguò gè zhǒng tújìng xúnzhǎo nàge háizi.|Mereka mencari anak itu lewat berbagai cara.
大件行李需要托运。|Dàjiàn xínglǐ xūyào tuōyùn.|Bagasi besar harus dikirim lewat bagasi.` },
      { t: '登陆 dan 登录', zh: '台风登陆 · 登录网站', p: 'Bunyinya sama (<b>dēnglù</b>). <b>登陆</b> = mendarat (kapal, topan). <b>登录</b> = masuk akun.',
        ex: `台风今天晚上在福建登陆。|Táifēng jīntiān wǎnshang zài Fújiàn dēnglù.|Topan mendarat di Fujian malam ini.
忘了密码就不能登录。|Wàng le mìmǎ jiù bù néng dēnglù.|Kalau lupa kata sandi, tidak bisa masuk.` },
      { t: 'Lalu lintas: 堵塞, 畅通, 逆行, 刹车', zh: '道路畅通 · 踩刹车', p: '<b>踩</b>刹车 = menginjak rem.',
        ex: `修好立交桥以后，道路畅通多了，很少堵塞。|Xiūhǎo lìjiāoqiáo yǐhòu, dàolù chàngtōng duō le, hěn shǎo dǔsè.|Setelah jembatan layang jadi, jalan jauh lebih lancar, jarang macet.
骑车不能逆行，太危险了！|Qíchē bù néng nìxíng, tài wēixiǎn le!|Naik sepeda tidak boleh melawan arah, bahaya!
他赶紧踩刹车，轮胎发出很大的声音。|Tā gǎnjǐn cǎi shāchē, lúntāi fāchū hěn dà de shēngyīn.|Dia buru-buru menginjak rem, bannya berdecit keras.
两条铁路在这里交叉，火车穿越隧道向南奔驰。|Liǎng tiáo tiělù zài zhèlǐ jiāochā, huǒchē chuānyuè suìdào xiàng nán bēnchí.|Dua jalur kereta bersilangan di sini, kereta menembus terowongan dan melaju ke selatan.
地铁也叫轨道交通。|Dìtiě yě jiào guǐdào jiāotōng.|Kereta bawah tanah disebut juga angkutan rel.` },
      { t: 'Laut dan sungai: 港口, 轮船, 停泊, 航行', zh: '停泊在港口', p: '<b>舟</b>, <b>桨</b> banyak muncul dalam puisi dan idiom.',
        ex: `港口里停泊着很多轮船。|Gǎngkǒu li tíngbó zhe hěn duō lúnchuán.|Banyak kapal berlabuh di pelabuhan.
小舟在风浪中颠簸，他用力划着桨。|Xiǎozhōu zài fēnglàng zhōng diānbǒ, tā yòng lì huá zhe jiǎng.|Perahu kecil terguncang ombak, dia mendayung sekuat tenaga.
船舶进入港湾，慢慢靠近码头。|Chuánbó jìnrù gǎngwān, mànmàn kàojìn mǎtóu.|Kapal memasuki teluk dan perlahan merapat ke dermaga.
指南针是航行的好帮手。|Zhǐnánzhēn shì hángxíng de hǎo bāng shǒu.|Kompas adalah penolong yang baik dalam pelayaran.
老鹰在天空中盘旋。|Lǎoyīng zài tiānkōng zhōng pánxuán.|Elang berputar-putar di langit.
飞机舱里很安静。|Fēijī cāng li hěn ānjìng.|Kabin pesawat sunyi.
新的团队需要一段时间磨合。|Xīn de tuánduì xūyào yí duàn shíjiān móhé.|Tim baru butuh waktu untuk saling menyesuaikan.
他的成绩超越了所有对手。|Tā de chéngjì chāoyuè le suǒyǒu duìshǒu.|Hasilnya melampaui semua lawan.
公共场所不能抽烟。|Gōnggòng chǎngsuǒ bù néng chōu yān.|Dilarang merokok di tempat umum.` }
    ],
    dialogs: [
      { title: 'Mobil mogok', lines: `
A|怎么停下来了？车坏了吗？|Zěnme tíng xiàlai le? Chē huài le ma?|Kok berhenti? Mobilnya rusak?
B|引擎好像出了故障，刹车也不太灵。|Yǐnqíng hǎoxiàng chū le gùzhàng, shāchē yě bú tài líng.|Mesinnya sepertinya bermasalah, remnya juga kurang pakem.
A|这儿没有几户人家，去哪儿找人修呢？|Zhèr méiyǒu jǐ hù rénjia, qù nǎr zhǎo rén xiū ne?|Di sini jarang ada rumah, cari orang ke mana?
B|导航说，前面的岔路口往左，有一条小巷，里面有修车的。|Dǎoháng shuō, qiánmiàn de chà lùkǒu wǎng zuǒ, yǒu yì tiáo xiǎoxiàng, lǐmiàn yǒu xiū chē de.|Kata navigasi, di persimpangan depan ke kiri ada gang kecil, di dalamnya ada bengkel.
A|你看，路边还有个标记，指示的也是那个方向。|Nǐ kàn, lùbiān hái yǒu ge biāojì, zhǐshì de yě shì nàge fāngxiàng.|Lihat, di pinggir jalan juga ada tanda yang menunjuk ke sana.
B|那我走过去问问，你在车里等我。|Nà wǒ zǒu guòqu wènwèn, nǐ zài chē li děng wǒ.|Kalau begitu aku jalan ke sana dulu, kamu tunggu di mobil.
A|不如咱们先乘公共汽车进城吧。|Bùrú zánmen xiān chéng gōnggòng qìchē jìnchéng ba.|Lebih baik kita naik bus dulu ke kota.
B|也行，明天再来取车。|Yě xíng, míngtiān zài lái qǔ chē.|Boleh juga, besok baru ambil mobilnya.` }
    ],
    reading: { title: '赵州桥', id: 'Jembatan Zhaozhou', lines: `
河北省有一座非常古老的石桥，叫赵州桥，也叫安济桥。|Héběishěng yǒu yí zuò fēicháng gǔlǎo de shíqiáo, jiào Zhàozhōu Qiáo, yě jiào Ānjì Qiáo.|Di Provinsi Hebei ada jembatan batu yang sangat tua bernama Zhaozhou, disebut juga Jembatan Anji.
它是隋代一位叫李春的工匠设计的，到现在已经有一千四百年左右了。|Tā shì Suídài yí wèi jiào Lǐ Chūn de gōngjiàng shèjì de, dào xiànzài yǐjīng yǒu yìqiān sìbǎi nián zuǒyòu le.|Jembatan ini dirancang Li Chun, seorang ahli bangunan zaman Sui, sekitar 1.400 tahun lalu.
那时候没有水泥，也没有机器，人们只用石头，就造出了一座六十多米长的大桥。|Nà shíhou méiyǒu shuǐní, yě méiyǒu jīqì, rénmen zhǐ yòng shítou, jiù zàochū le yí zuò liùshí duō mǐ cháng de dàqiáo.|Waktu itu belum ada semen maupun mesin; hanya dengan batu orang membangun jembatan sepanjang enam puluh meter lebih.
最特别的是，桥下面没有柱子，只有一个大拱，像天上的彩虹。|Zuì tèbié de shì, qiáo xiàmiàn méiyǒu zhùzi, zhǐyǒu yí ge dà gǒng, xiàng tiānshàng de cǎihóng.|Yang paling istimewa, di bawahnya tidak ada tiang, hanya satu lengkung besar seperti pelangi.
大拱的两边，还各有两个小拱。|Dà gǒng de liǎngbiān, hái gè yǒu liǎng ge xiǎo gǒng.|Di kiri dan kanan lengkung besar itu masing-masing ada dua lengkung kecil.
这个设计非常聪明：平时可以节省石头，让桥轻一些；发大水的时候，水可以从小拱流过去，桥就不容易被冲坏。|Zhège shèjì fēicháng cōngming: píngshí kěyǐ jiéshěng shítou, ràng qiáo qīng yìxiē; fā dà shuǐ de shíhou, shuǐ kěyǐ cóngxiǎo gǒng liú guòqù, qiáo jiù bù róngyì bèi chōnghuài.|Rancangan ini cerdik: menghemat batu dan meringankan jembatan; saat banjir, air lewat lengkung kecil sehingga jembatan tidak mudah rusak.
一千多年来，它经历了很多次洪水和地震，一直站在那里。|Yìqiān duō nián lái, tā jīnglì le hěn duō cì hóngshuǐ hé dìzhèn, yìzhí zhàn zài nàlǐ.|Selama seribu tahun lebih ia melewati banyak banjir dan gempa, tetapi tetap berdiri.
从前，桥上车马川流不息；今天，它成了一个公园的主角，来看它的人络绎不绝。|Cóngqián, qiáo shàng chēmǎ chuān liú bù xī; jīntiān, tā chéng le yí ge gōngyuán de zhǔjué, lái kàn tā de rén luò yì bù jué.|Dulu kereta kuda mengalir tiada henti di atasnya; kini ia menjadi bintang sebuah taman dan pengunjungnya silih berganti.`,
      qs: [
        ['赵州桥是谁设计的？', '李春', '张英', '华佗', '鲁班', 'Teks: 它是隋代一位叫李春的工匠设计的.'],
        ['赵州桥最特别的地方是什么？', '下面没有柱子，只有一个大拱', '是用木头造的', '有很多柱子', '桥上有房子', 'Teks: 桥下面没有柱子，只有一个大拱.'],
        ['小拱有什么好处？', '发大水时水可以流过去', '让人休息', '放东西', '停泊小船', 'Teks: 发大水的时候，水可以从小拱流过去.'],
        ['今天的赵州桥怎么样了？', '在公园里，很多人来看', '被洪水冲坏了', '还有很多汽车通过', '搬到了北京', 'Teks: 它成了一个公园的主角，来看它的人络绎不绝.']
      ] },
    note: `<p>Tahun pembangunannya disebut berbeda-beda, umumnya sekitar 595–606 M. Lengkung utamanya membentang 37 meter lebih, dan jembatan ini termasuk jembatan lengkung batu berpundak terbuka tertua yang masih berdiri.</p>
<p>Kosakata bantu: <b>工匠</b> (gōngjiàng) perajin, <b>拱</b> (gǒng) lengkung, <b>柱子</b> (zhùzi) tiang, <b>彩虹</b> (cǎihóng) pelangi, <b>主角</b> (zhǔjué) tokoh utama. Perhatikan 角 dibaca <b>jué</b> di sini.</p>
<p>Kata dari pelajaran berikutnya: <b>天堂</b> (tiāntáng) surga, <b>台风</b> (táifēng) topan, <b>洪水</b> (hóngshuǐ) banjir.</p>`
  },
  {
    id: '6-13', title: 'Wisata dan pemandangan', zh: '徐霞客',
    goals: ['Menggambarkan gunung, air dan cahaya', 'Merencanakan dan menceritakan perjalanan', 'Membedakan 雄伟, 宏伟, 壮观 dan 壮丽'],
    words: `
观光|guānguāng|bertamasya|6|📸
风光|fēngguāng|pemandangan (alam)|6
壮观|zhuàngguān|spektakuler|6
壮丽|zhuànglì|megah dan indah|6
宏伟|hóngwěi|megah (bangunan, rencana)|6
雄伟|xióngwěi|gagah, megah (gunung, gedung)|6
辽阔|liáokuò|luas membentang|6
广阔|guǎngkuò|luas|6
开阔|kāikuò|lapang, terbuka|6
山脉|shānmài|pegunungan|6|⛰️
丘陵|qiūlíng|perbukitan|6
平原|píngyuán|dataran rendah|6
盆地|péndì|cekungan, lembah besar|6
峡谷|xiágǔ|ngarai|6|🏞️
沼泽|zhǎozé|rawa|6
瀑布|pùbù|air terjun|6|💦
湖泊|húpō|danau (umum)|6
海滨|hǎibīn|tepi pantai|6|🏖️
沿海|yánhǎi|pesisir|6
悬崖峭壁|xuán yá qiào bì|tebing curam|6
陡峭|dǒuqiào|terjal|6
坡|pō|lereng|6
波浪|bōlàng|ombak|6|🌊
波涛|bōtāo|gelombang besar|6
汹涌|xiōngyǒng|bergolak|6
清澈|qīngchè|jernih|6
蔚蓝|wèilán|biru langit|6
田野|tiányě|ladang luas|6|🌾
夕阳|xīyáng|matahari terbenam|6|🌇
霞|xiá|cahaya merah di langit|6
黄昏|huánghūn|senja|6
黎明|límíng|fajar|6
清晨|qīngchén|pagi-pagi sekali|6
凌晨|língchén|dini hari|6
晴朗|qínglǎng|cerah|6|☀️
寂静|jìjìng|sunyi senyap|6
安宁|ānníng|tenteram|6
宫殿|gōngdiàn|istana|6|🏯
城堡|chéngbǎo|kastel|6|🏰
塔|tǎ|menara, pagoda|6|🗼
亭子|tíngzi|gazebo, paviliun|6
寺庙|sìmiào|kuil, vihara|6|🛕
留念|liúniàn|sebagai kenang-kenangan|6
向导|xiàngdǎo|pemandu|6
迷人|mírén|memikat|6
神奇|shénqí|ajaib|6
奇妙|qímiào|menakjubkan|6
风土人情|fēng tǔ rén qíng|adat dan kebiasaan setempat|6
名副其实|míng fù qí shí|sesuai dengan namanya|6
遥远|yáoyuǎn|jauh sekali|6`,
    grammar: [
      { t: 'Megah: 雄伟, 宏伟, 壮观, 壮丽', zh: '雄伟的高山 · 宏伟的宫殿 · 壮观的瀑布 · 壮丽的山河', p: '<b>雄伟</b> untuk gunung dan bangunan, <b>宏伟</b> juga untuk rencana, <b>壮观</b> untuk pemandangan yang mengesankan, <b>壮丽</b> indah sekaligus agung.',
        ex: `这座宫殿非常宏伟，每天有几万人来观光。|Zhè zuò gōngdiàn fēicháng hóngwěi, měi tiān yǒu jǐwàn rén lái guānguāng.|Istana ini sangat megah, tiap hari puluhan ribu orang datang bertamasya.
雄伟的山脉从东向西，看不到头。|Xióngwěi de shānmài cóng dōng xiàng xī, kàn bu dào tóu.|Pegunungan yang gagah membentang dari timur ke barat tanpa ujung.
瀑布从悬崖峭壁上落下来，十分壮观。|Pùbù cóng xuán yá qiào bì shang là xiàlai, shífēn zhuàngguān.|Air terjun jatuh dari tebing curam, sangat spektakuler.
祖国的山河多么壮丽！|Zǔguó de shānhé duōme zhuànglì!|Alam tanah air sungguh megah dan indah!` },
      { t: 'Luas: 辽阔, 广阔, 开阔', zh: '辽阔的草原 · 广阔的田野 · 视野开阔', p: '<b>开阔</b> juga untuk pandangan dan pikiran: 开阔眼界.',
        ex: `飞机飞过辽阔的平原和一片片湖泊。|Fēijī fēi guò liáokuò de píngyuán hé yí piànpiàn húpō.|Pesawat terbang di atas dataran luas dan danau-danau.
田野广阔，空气清新。|Tiányě guǎngkuò, kōngqì qīngxīn.|Ladangnya luas, udaranya segar.
站在山坡上，视野非常开阔。|Zhàn zài shānpō shang, shìyě fēicháng kāikuò.|Berdiri di lereng, pandangan terasa sangat lapang.` },
      { t: 'Waktu dalam sehari: 凌晨, 黎明, 清晨, 黄昏', zh: '凌晨 → 黎明 → 清晨 → 黄昏', p: '<b>凌晨</b> = lewat tengah malam. <b>黎明</b> = saat langit mulai terang. <b>黄昏</b> = saat matahari terbenam.',
        ex: `我们凌晨三点出发，黎明时到了山顶。|Wǒmen língchén sān diǎn chūfā, límíng shí dào le shāndǐng.|Kami berangkat pukul tiga dini hari dan sampai di puncak saat fajar.
清晨的海滨一片寂静。|Qīngchén de hǎibīn yí piàn jìjìng.|Pantai di pagi buta sunyi senyap.
黄昏时，夕阳把云变成了红色的霞。|Huánghūn shí, xīyáng bǎ yún biànchéng le hóngsè de xiá.|Saat senja, matahari terbenam mengubah awan menjadi cahaya merah.` },
      { t: 'Air: 清澈, 蔚蓝, 汹涌, 波浪, 波涛', zh: '湖水清澈 · 波涛汹涌', p: '<b>波浪</b> ombak biasa, <b>波涛</b> gelombang besar.',
        ex: `湖水清澈见底，像一面镜子。|Húshuǐ qīngchè jiàn dǐ, xiàng yí miàn jìngzi.|Air danau jernih sampai dasarnya, bagaikan cermin.
蔚蓝的大海上波涛汹涌。|Wèilán de dàhǎi shang bōtāo xiōngyǒng.|Di laut yang biru, gelombang besar bergolak.
小船随着波浪轻轻摇摆。|Xiǎochuán suízhe bōlàng qīngqīng yáobǎi.|Perahu kecil bergoyang lembut mengikuti ombak.` },
      { t: 'Nama dan kenyataan: 名副其实', zh: '名副其实的 + N', p: 'Dipakai untuk memuji. Lawannya 名不副实.',
        ex: `成都平原土地肥，是名副其实的好地方。|Chéngdū píngyuán tǔdì féi, shì míng fù qí shí de hǎo dìfang.|Dataran Chengdu tanahnya subur, sungguh tempat yang baik.
四川盆地周围都是高山，南边多丘陵。|Sìchuān péndì zhōuwéi dōu shì gāoshān, nánbiān duō qiūlíng.|Cekungan Sichuan dikelilingi gunung tinggi, bagian selatannya banyak bukit.
这片沼泽很危险，没有向导不能进去。|Zhè piàn zhǎozé hěn wēixiǎn, méiyǒu xiàngdǎo bù néng jìnqu.|Rawa ini berbahaya, tanpa pemandu tidak boleh masuk.
沿海的小镇有一座古老的城堡，像童话里一样迷人。|Yánhǎi de xiǎozhèn yǒu yí zuò gǔlǎo de chéngbǎo, xiàng tónghuà li yíyàng mírén.|Kota kecil di pesisir itu punya kastel tua yang memikat seperti dalam dongeng.
山路陡峭，走起来要小心。|Shānlù dǒuqiào, zǒu qǐlai yào xiǎoxīn.|Jalan gunungnya terjal, harus hati-hati.
大自然的声音真奇妙。|Dà zìrán de shēngyīn zhēn qímiào.|Suara alam sungguh menakjubkan.
极光是一种神奇的自然现象。|Jíguāng shì yì zhǒng shénqí de zìrán xiànxiàng.|Aurora adalah gejala alam yang ajaib.` }
    ],
    dialogs: [
      { title: 'Rencana libur', lines: `
A|假期你打算去哪儿旅行？|Jiàqī nǐ dǎsuàn qù nǎr lǚxíng?|Liburan ini kamu mau ke mana?
B|我想去长江三峡，听说那儿的峡谷风光特别迷人。|Wǒ xiǎng qù Cháng Jiāng Sānxiá, tīngshuō nàr de xiágǔ fēngguāng tèbié mírén.|Aku mau ke Tiga Ngarai Sungai Yangtze, katanya pemandangan ngarainya memikat.
A|不错！我去年去的是一个遥远的小村子，人不多，生活很安宁。|Búcuò! Wǒ qùnián qù de shì yí ge yáoyuǎn de xiǎocūnzi, rén bù duō, shēnghuó hěn ānníng.|Bagus! Tahun lalu aku ke desa kecil yang jauh, orangnya sedikit, hidupnya tenteram.
B|那儿有什么好玩儿的？|Nàr yǒu shénme hǎowánr de?|Di sana ada apa yang menarik?
A|有一座寺庙，一座古塔，山上还有个亭子。天气晴朗的时候，能看到很远的地方。|Yǒu yí zuò sìmiào, yí zuò gǔtǎ, shān shang hái yǒu ge tíngzi. Tiānqì qínglǎng de shíhou, néng kàndào hěn yuǎn de dìfang.|Ada kuil, pagoda kuno, dan gazebo di gunung. Saat cerah, bisa melihat jauh sekali.
B|你有没有拍照留念？|Nǐ yǒu méiyǒu pāizhào liúniàn?|Kamu memotret untuk kenang-kenangan?
A|当然有！不过我最喜欢的还是当地的风土人情。|Dāngrán yǒu! Búguò wǒ zuì xǐhuan de háishi dāngdì de fēng tǔ rén qíng.|Tentu! Tetapi yang paling kusukai adat setempatnya.
B|你说得我也想去了。|Nǐ shuō de wǒ yě xiǎng qù le.|Mendengar ceritamu aku jadi ingin ke sana.` }
    ],
    reading: { title: '徐霞客', id: 'Xu Xiake', lines: `
徐霞客是四百年前的人，也是中国最有名的旅行家。|Xú Xiákè shì sìbǎi nián qián de rén, yě shì Zhōngguó zuì yǒumíng de lǚxíng jiā.|Xu Xiake hidup empat ratus tahun lalu dan merupakan pengelana paling terkenal di Tiongkok.
他从小就爱读地理书，梦想走遍全国。可是父亲去世以后，他舍不得离开母亲。|Tā cóngxiǎo jiù ài dú dìlǐ shū, mèngxiǎng zǒubiàn quán guó. Kěshì fùqīn qùshì yǐhòu, tā shěbude líkāi mǔqīn.|Sejak kecil dia gemar membaca buku geografi dan bermimpi menjelajahi seluruh negeri. Namun setelah ayahnya wafat, dia tak tega meninggalkan ibunya.
母亲对他说：“好男儿应该到外面去看看，怎么能为了我留在家里呢？”|Mǔqīn duì tā shuō: "Hǎo nán'ér yīnggāi dào wàimiàn qù kànkan, zěnme néng wèile wǒ liú zài jiā li ne?"|Ibunya berkata: “Laki-laki sejati seharusnya melihat dunia luar, masa tinggal di rumah demi ibu?”
二十二岁那年，他告别母亲，开始了旅行。这一走，就是三十多年。|Èrshí'èr suì nà nián, tā gàobié mǔqīn, kāishǐ le lǚxíng. Zhè yì zǒu, jiù shì sānshí duō nián.|Pada usia dua puluh dua dia berpamitan dan mulai mengembara. Sekali berangkat, tiga puluh tahun lebih.
那时候交通不方便，他常常靠两只脚走路。为了看清楚一个山洞、一条河，他爬过悬崖，也几次遇到强盗。|Nà shíhou jiāotōng bù fāngbiàn, tā chángcháng kào liǎng zhī jiǎo zǒulù. Wèile kàn qīngchu yí ge shāndòng, yì tiáo hé, tā pá guo xuányá, yě jǐ cì yùdào qiángdào.|Waktu itu transportasi sulit, dia sering mengandalkan kedua kakinya. Demi melihat jelas sebuah gua atau sungai, dia memanjat tebing dan beberapa kali bertemu perampok.
不管多累，他晚上都要把当天看到的写下来。|Bùguǎn duō lèi, tā wǎnshang dōu yào bǎ dàngtiān kàndào de xiě xiàlai.|Selelah apa pun, malamnya dia menuliskan yang dilihat hari itu.
五十多岁时，他还去了遥远的云南，后来双脚生病，不能走路了，才被人送回家乡。|Wǔshí duō suì shí, tā hái qù le yáoyuǎn de Yúnnán, hòulái shuāngjiǎo shēng bìng, bù néng zǒulù le, cái bèi rén sònghuí jiāxiāng.|Pada usia lima puluhan dia masih pergi ke Yunnan yang jauh; kemudian kedua kakinya sakit dan tak bisa berjalan, barulah dia diantar pulang.
他写的日记后来成了一本书，叫《徐霞客游记》。书里不但有美丽的风光，还有很多对山水的科学观察。|Tā xiě de rìjì hòulái chéng le yì běnshū, jiào Xú Xiákè yóujì. Shū li búdàn yǒu měilì de fēngguāng, hái yǒu hěn duō duì shānshuǐ de kēxué guānchá.|Catatan hariannya kelak menjadi buku “Catatan Perjalanan Xu Xiake”. Isinya bukan hanya pemandangan indah, tetapi juga banyak pengamatan ilmiah tentang gunung dan air.
这本书的第一篇写于五月十九日，所以今天这一天是“中国旅游日”。|Zhè běnshū de dì-yī piān xiě yú wǔyuè shíjiǔ rì, suǒyǐ jīntiān zhè yì tiān shì "Zhōngguó lǚyóu rì".|Tulisan pertama buku itu bertanggal 19 Mei, maka kini tanggal itu menjadi “Hari Wisata Tiongkok”.`,
      qs: [
        ['徐霞客开始时为什么没有去旅行？', '舍不得离开母亲', '没有钱', '身体不好', '父亲不同意', 'Teks: 他舍不得离开母亲.'],
        ['母亲的态度怎么样？', '支持他出去看看', '让他留在家里', '要跟他一起去', '很生气', 'Teks: 好男儿应该到外面去看看.'],
        ['徐霞客每天晚上做什么？', '写下当天看到的', '给母亲写信', '喝酒', '画地图', 'Teks: 他晚上都要把当天看到的写下来.'],
        ['“中国旅游日”为什么是五月十九日？', '游记第一篇写于这一天', '他在这一天出生', '他在这一天去世', '这一天天气最好', 'Teks: 这本书的第一篇写于五月十九日.']
      ] },
    note: `<p>Xu Xiake hidup 1587–1641. Usia “dua puluh dua” memakai hitungan Tionghoa lama. Tulisan pertama 《徐霞客游记》 bertanggal 19 Mei 1613.</p>
<p>Kosakata bantu: <b>山洞</b> (shāndòng) gua, <b>强盗</b> (qiángdào) perampok, <b>童话</b> (tónghuà) dongeng, <b>视野</b> (shìyě) jangkauan pandang, <b>山河</b> (shānhé) alam, tanah air.</p>
<p>Kata dari pelajaran berikutnya: <b>祖国</b> (zǔguó) tanah air.</p>`
  },
  {
    id: '6-14', title: 'Cuaca dan bencana', zh: '张衡和地动仪',
    goals: ['Memahami berita cuaca dan peringatan bencana', 'Melaporkan bencana dan tindakan', 'Membedakan 防止, 防御, 预先 dan 警惕'],
    words: `
气象|qìxiàng|meteorologi|6|🌦️
台风|táifēng|topan|6|🌀
风暴|fēngbào|badai|6|⛈️
冰雹|bīngbáo|hujan es|6
洪水|hóngshuǐ|banjir|6|🌊
干旱|gānhàn|kekeringan|6|🏜️
炎热|yánrè|panas terik|6|🥵
严寒|yánhán|dingin menusuk|6|🥶
灾难|zāinàn|bencana|6
遭受|zāoshòu|menderita, mengalami|6
遭殃|zāoyāng|kena musibah|6
塌|tā|runtuh, ambruk|6
淹没|yānmò|menenggelamkan|6
冲击|chōngjī|menghantam; benturan|6
毁灭|huǐmiè|memusnahkan|6
摧残|cuīcán|merusak hebat|6
废墟|fèixū|reruntuhan|6
预兆|yùzhào|pertanda|6
警告|jǐnggào|memperingatkan|6|⚠️
警惕|jǐngtì|waspada|6
预先|yùxiān|sebelumnya|6
防止|fángzhǐ|mencegah|6
防御|fángyù|bertahan, menangkal|6
挽回|wǎnhuí|memulihkan, menyelamatkan|6
补救|bǔjiù|memperbaiki keadaan|6
失踪|shīzōng|hilang (orang)|6
迸发|bèngfā|menyembur, meledak keluar|6
猛烈|měngliè|dahsyat|6
剧烈|jùliè|hebat, tajam|6
弥漫|mímàn|menyebar memenuhi (asap, kabut)|6|🌫️
笼罩|lǒngzhào|menyelimuti|6
覆盖|fùgài|menutupi|6
降临|jiànglín|datang, tiba|6
袭击|xíjī|menyerang|6
凝固|nínggù|membeku, mengeras|6
融化|rónghuà|mencair (salju, es)|6|🫠
摄氏度|shèshìdù|derajat Celsius|6|🌡️
温带|wēndài|daerah beriklim sedang|6
气压|qìyā|tekanan udara|6
幅度|fúdù|besaran perubahan|6
即将|jíjiāng|segera, akan|6
濒临|bīnlín|di ambang|6
脱离|tuōlí|lepas dari|6
坚定|jiāndìng|teguh|6
岗位|gǎngwèi|pos tugas|6
消防|xiāofáng|pemadam kebakaran|6|🚒
隐患|yǐnhuàn|bahaya tersembunyi|6
熄灭|xīmiè|padam|6
爆炸|bàozhà|meledak|6|💥
汇报|huìbào|melapor|6`,
    grammar: [
      { t: 'Mengalami bencana: 遭受, 遭殃, 袭击', zh: '遭受 + N · 受到台风的袭击', p: '<b>遭受</b> + bencana/kerugian. <b>遭殃</b> tanpa objek.',
        ex: `这个地区遭受了严重的干旱。|Zhège dìqū zāoshòu le yánzhòng de gānhàn.|Daerah ini mengalami kekeringan parah.
洪水淹没了田野，农民们都遭殃了。|Hóngshuǐ yānmò le tiányě, nóngmín men dōu zāoyāng le.|Banjir menenggelamkan ladang, para petani kena musibah.
沿海城市受到了台风的猛烈袭击。|Yánhǎi chéngshì shòudào le táifēng de měngliè xíjī.|Kota-kota pesisir dihantam topan dengan dahsyat.` },
      { t: 'Mencegah: 防止, 防御, 预先, 警惕', zh: '防止 + hal buruk · 预先 + V · 提高警惕', p: '<b>防止</b> untuk kejadian buruk, <b>防御</b> untuk serangan. <b>补救</b> dan <b>挽回</b> dilakukan sesudahnya.',
        ex: `为了防止火灾，要及时清理隐患。|Wèile fángzhǐ huǒzāi, yào jíshí qīnglǐ yǐnhuàn.|Untuk mencegah kebakaran, bahaya tersembunyi harus segera dibereskan.
气象台预先发出了警告，大家要提高警惕。|Qìxiàngtái yùxiān fāchū le jǐnggào, dàjiā yào tígāo jǐngtì.|Badan meteorologi lebih dulu mengeluarkan peringatan, semua harus waspada.
人们建了大坝，用来防御洪水。|Rénmen jiàn le dàbà, yònglái fángyù hóngshuǐ.|Orang membangun bendungan untuk menangkal banjir.
现在补救还来得及，可以挽回一些损失。|Xiànzài bǔjiù hái láidejí, kěyǐ wǎnhuí yìxiē sǔnshī.|Sekarang masih sempat diperbaiki, sebagian kerugian bisa diselamatkan.` },
      { t: 'Akan dan di ambang: 即将, 濒临, 降临', zh: '即将 + V · 濒临 + 灭绝 / 毁灭', p: '<b>即将</b> = 就要 (tulisan). <b>濒临</b> untuk keadaan gawat.',
        ex: `一场风暴即将到来。|Yì cháng fēngbào jíjiāng dào lái.|Sebuah badai segera tiba.
这种动物濒临灭绝。|Zhè zhǒng dòngwù bīnlín mièjué.|Hewan ini di ambang kepunahan.
夜幕降临，浓雾笼罩着城市。|Yèmù jiànglín, nóngwù lǒngzhào zhe chéngshì.|Malam tiba, kabut tebal menyelimuti kota.` },
      { t: 'Cuaca: 炎热, 严寒, 摄氏度, 幅度', zh: '零下二十摄氏度 · 变化幅度大', p: '<b>零下</b> = di bawah nol.',
        ex: `温带地区四季分明，夏天炎热，冬天严寒。|Wēndài dìqū sìjì fēnmíng, xiàtiān yánrè, dōngtiān yánhán.|Daerah beriklim sedang punya empat musim yang jelas: panas terik di musim panas, dingin menusuk di musim dingin.
明天气温下降幅度很大，最低零下十摄氏度。|Míngtiān qìwēn xià jiàng fúdù hěn dà, zuì dī líng xià shí shèshìdù.|Besok suhu turun tajam, terendah minus sepuluh derajat Celsius.
山越高，气压越低。|Shān yuè gāo, qìyā yuè dī.|Makin tinggi gunung, makin rendah tekanan udaranya.
大雪覆盖了村庄，到了春天才慢慢融化。|Dàxuě fùgài le cūnzhuāng, dào le chūntiān cái mànmàn rónghuà.|Salju tebal menutupi desa dan baru mencair saat musim semi.
昨天下了一场冰雹，很多庄稼被摧残了。|Zuótiān xià le yì cháng bīngbáo, hěn duō zhuāngjia bèi cuīcán le.|Kemarin turun hujan es, banyak tanaman rusak parah.` },
      { t: 'Kebakaran dan ledakan: 消防, 爆炸, 熄灭, 弥漫', zh: '消防员 · 大火被扑灭', p: '<b>消防员</b> = petugas pemadam.',
        ex: `工厂突然爆炸，空气中弥漫着黑烟。|Gōngchǎng tūrán bàozhà, kōngqì zhōng mímàn zhe hēiyān.|Pabrik tiba-tiba meledak, asap hitam memenuhi udara.
经过一夜的努力，大火终于熄灭了。|Jīngguò yí yè de nǔlì, dàhuǒ zhōngyú xīmiè le.|Setelah berjuang semalaman, api akhirnya padam.
消防员态度坚定，一直没有离开岗位。|Xiāofángyuán tàidu jiāndìng, yìzhí méiyǒu líkāi gǎngwèi.|Petugas pemadam teguh dan tidak pernah meninggalkan posnya.
火山剧烈地喷发，迸发出巨大的能量，毁灭了一座古城。|Huǒshān jùliè de pēnfā, bèngfā chū jùdà de néngliàng, huǐmiè le yí zuò gǔchéng.|Gunung api meletus hebat, menyemburkan energi besar dan memusnahkan sebuah kota kuno.
岩浆冷了以后，就会凝固成石头。|Yánjiāng lěng le yǐhòu, jiù huì nínggù chéng shítou.|Setelah dingin, lava akan membeku menjadi batu.
古人把彗星看成灾难的预兆。|Gǔrén bǎ huìxīng kànchéng zāinàn de yùzhào.|Orang zaman dulu menganggap komet pertanda bencana.
海浪不停地冲击着岸边的石头。|Hǎilàng bù tíng de chōngjī zhe ànbiān de shítou.|Ombak terus-menerus menghantam batu di tepi pantai.` }
    ],
    dialogs: [
      { title: 'Setelah banjir', lines: `
A|情况怎么样？快向我汇报。|Qíngkuàng zěnmeyàng? Kuài xiàng wǒ huìbào.|Bagaimana keadaannya? Cepat laporkan.
B|昨天夜里洪水冲进了村子，塌了二十多栋房子，有的地方成了废墟。|Zuótiān yè li hóngshuǐ chōngjìn le cūnzi, tā le èrshí duō dòng fángzi, yǒude dìfang chéng le fèixū.|Semalam banjir menerjang desa, dua puluh lebih rumah runtuh, sebagian tempat tinggal puing.
A|有没有人受伤？|Yǒu méiyǒu rén shòu shāng?|Ada yang terluka?
B|有三个人失踪，后来都在山坡上找到了，已经脱离了危险。|Yǒu sān ge rén shīzōng, hòulái dōu zài shānpō shang zhǎodào le, yǐjīng tuōlí le wēixiǎn.|Tiga orang hilang, tetapi semua sudah ditemukan di lereng bukit dan lepas dari bahaya.
A|太好了！老百姓都安排好了吗？|Tài hǎo le! Lǎobǎixìng dōu ānpái hǎo le ma?|Syukurlah! Warganya sudah diurus?
B|都住进学校了，水和食物也送到了。|Dōu zhùjìn xuéxiào le, shuǐ hé shíwù yě sòngdào le.|Semua sudah ditampung di sekolah, air dan makanan juga sudah dikirim.
A|辛苦了，要继续注意天气变化。|Xīnkǔ le, yào jìxù zhùyì tiānqì biànhuà.|Terima kasih atas kerja keras kalian, terus pantau cuaca.` }
    ],
    reading: { title: '张衡和地动仪', id: 'Zhang Heng dan alat pendeteksi gempa', lines: `
一千九百年前的东汉，常常发生地震，老百姓遭受了很多灾难。|Yìqiān jiǔbǎi nián qián de Dōng Hàn, chángcháng fāshēng dìzhèn, lǎobǎixìng zāoshòu le hěn duō zāinàn.|Seribu sembilan ratus tahun lalu, pada masa Han Timur, sering terjadi gempa dan rakyat banyak menderita.
科学家张衡想：要是能马上知道哪里发生了地震，就可以早一点儿去救人。|Kēxuéjiā Zhāng Héng xiǎng: yàoshi néng mǎshàng zhīdào nǎ lǐ fāshēng le dìzhèn, jiù kěyǐ zǎo yìdiǎnr qù jiùrén.|Ilmuwan Zhang Heng berpikir: andai bisa segera tahu di mana gempa terjadi, orang bisa lebih cepat ditolong.
经过长期研究，他在公元一三二年做成了地动仪。|Jīngguò chángqī yánjiū, tā zài gōngyuán yī sān èr nián zuò chéng le dìdòngyí.|Setelah lama meneliti, pada tahun 132 dia berhasil membuat alat pendeteksi gempa.
史书上说，这个仪器像一个大酒桶，外面有八条龙，对着八个方向，每条龙的嘴里都有一个铜球。|Shǐshū shang shuō, zhège yíqì xiàng yí ge dà jiǔtǒng, wàimiàn yǒu bā tiáo lóng, duì zhe bā ge fāngxiàng, měi tiáo lóng de zuǐ li dōu yǒu yí ge tóngqiú.|Menurut catatan sejarah, alat itu seperti tong arak besar; di luarnya ada delapan naga menghadap delapan arah, masing-masing menggigit bola perunggu.
龙的下面蹲着八只蟾蜍，张着大嘴。哪个方向发生地震，那边的龙就会张开嘴，球就掉到蟾蜍的嘴里。|Lóng de xiàmiàn dūn zhe bā zhī chánchú, zhāng zhe dà zuǐ. Nǎge fāngxiàng fāshēng dìzhèn, nàbiān de lóng jiù huì zhāngkāi zuǐ, qiú jiù diào dào chánchú de zuǐ li.|Di bawahnya delapan katak menganga. Di arah mana gempa terjadi, naga di sisi itu membuka mulut dan bolanya jatuh ke mulut katak.
有一天，西边的龙突然张开了嘴，可是洛阳城里谁也没有感觉到地震，有人就说地动仪不准。|Yǒu yì tiān, xībian de lóng tūrán zhāngkāi le zuǐ, kěshì Luòyáng chéng li shéi yě méiyǒu gǎnjué dào dìzhèn, yǒu rén jiù shuō dìdòngyí bù zhǔn.|Suatu hari naga sebelah barat tiba-tiba membuka mulut, padahal di Luoyang tak seorang pun merasakan gempa; ada yang bilang alatnya tidak tepat.
几天以后，有人骑马赶来报告：陇西发生了地震！大家这才相信了张衡。|Jǐ tiān yǐhòu, yǒu rén qímǎ gǎnlái bàogào: Lǒngxī fāshēng le dìzhèn! Dàjiā zhè cái xiāngxìn le Zhāng Héng.|Beberapa hari kemudian seorang penunggang kuda datang melapor: di Longxi terjadi gempa! Barulah semua percaya pada Zhang Heng.
可惜，真正的地动仪没有留下来。它里面是什么样子，科学家们到今天还在讨论。|Kěxī, zhēnzhèng de dìdòngyí méiyǒu liúxià lái. Tā lǐmiàn shì shénme yàngzi, kēxuéjiā men dào jīntiān hái zài tǎolùn.|Sayangnya, alat aslinya tidak tersisa. Seperti apa bagian dalamnya masih diperdebatkan ilmuwan sampai kini.`,
      qs: [
        ['张衡为什么要做地动仪？', '想早一点儿知道哪里有地震', '想得到奖金', '国王让他做', '觉得龙很好看', 'Teks: 要是能马上知道哪里发生了地震，就可以早一点儿去救人.'],
        ['地动仪外面有几条龙？', '八条', '四条', '六条', '十条', 'Teks: 外面有八条龙，对着八个方向.'],
        ['西边的龙张开嘴以后，为什么有人不相信？', '洛阳的人没感觉到地震', '球没有掉下来', '龙的嘴坏了', '张衡不在家', 'Teks: 洛阳城里谁也没有感觉到地震.'],
        ['关于真正的地动仪，哪个是对的？', '没有留下来', '在博物馆里', '现在还能用', '是用木头做的', 'Teks: 真正的地动仪没有留下来.']
      ] },
    note: `<p>Kisah ini berasal dari <b>《后汉书·张衡传》</b>. Karena uraian di buku itu singkat dan alat aslinya hilang, cara kerja dan ketepatannya masih diperdebatkan.</p>
<p>Kosakata bantu: <b>蟾蜍</b> (chánchú) katak buduk, <b>岩浆</b> (yánjiāng) lava, <b>彗星</b> (huìxīng) komet, <b>灭绝</b> (mièjué) punah, <b>大坝</b> (dàbà) bendungan, <b>喷发</b> (pēnfā) meletus, <b>浓雾</b> (nóngwù) kabut tebal, <b>铜球</b> (tóngqiú) bola perunggu.</p>
<p>Kata dari pelajaran berikutnya: <b>分明</b> (fēnmíng) jelas, tegas, <b>庄稼</b> (zhuāngjià) tanaman pangan, <b>能量</b> (néngliàng) energi, <b>仪器</b> (yíqì) alat, instrumen.</p>`
  },
  {
    id: '6-15', title: 'Hewan dan tumbuhan', zh: '拔苗助长',
    goals: ['Berbicara tentang hewan, tanaman dan pertanian', 'Menjelaskan proses tumbuh dari biji sampai panen', 'Memakai ungkapan 拔苗助长 dan 优胜劣汰'],
    words: `
飞禽走兽|fēi qín zǒu shòu|burung dan binatang|6
犬|quǎn|anjing (tulisan)|6|🐕
牲畜|shēngchù|ternak|6|🐄
畜牧|xùmù|peternakan|6
鸽子|gēzi|merpati|6|🕊️
蚂蚁|mǎyǐ|semut|6|🐜
雌雄|cíxióng|betina dan jantan|6
巢穴|cháoxué|sarang|6
贝壳|bèiké|kerang, cangkang|6|🐚
翼|yì|sayap|6
飞翔|fēixiáng|terbang melayang|6|🦅
捕捉|bǔzhuō|menangkap|6
打猎|dǎliè|berburu|6|🏹
饲养|sìyǎng|memelihara (ternak)|6
繁殖|fánzhí|berkembang biak|6
珍稀|zhēnxī|langka dan berharga|6
品种|pǐnzhǒng|jenis, varietas|6
标本|biāoběn|spesimen|6
识别|shíbié|mengenali|6
种子|zhǒngzi|benih|6|🌱
萌芽|méngyá|bertunas; awal mula|6
茎|jīng|batang|6
梢|shāo|pucuk, ujung|6
枝|zhī|ranting; (satuan bunga)|6
株|zhū|(satuan pohon)|6
丛|cóng|semak, rumpun|6
花蕾|huālěi|kuncup bunga|6
盛开|shèngkāi|mekar penuh|6|🌸
茂盛|màoshèng|rimbun|6
枯萎|kūwěi|layu|6|🥀
栽培|zāipéi|membudidayakan; membina|6
培育|péiyù|membiakkan; mendidik|6
耕地|gēngdì|lahan garap; membajak|6
庄稼|zhuāngjia|tanaman pangan|6
稻谷|dàogǔ|padi|6|🌾
播种|bōzhǒng|menabur benih|6
灌溉|guàngài|mengairi|6
肥沃|féiwò|subur|6
化肥|huàféi|pupuk kimia|6
土壤|tǔrǎng|tanah|6
丰收|fēngshōu|panen raya|6
种植|zhòngzhí|menanam|6
番|fān|kali (usaha)|6
迁徙|qiānxǐ|bermigrasi|6
奥秘|àomì|misteri|6
优胜劣汰|yōu shèng liè tài|yang unggul bertahan|6
进化|jìnhuà|berevolusi|6
拔苗助长|bá miáo zhù zhǎng|terburu-buru sampai merusak|6
杂交|zájiāo|persilangan|6
灵敏|língmǐn|peka|6`,
    grammar: [
      { t: 'Dari biji sampai panen: 播种, 萌芽, 盛开, 丰收', zh: '播种 → 萌芽 → 花蕾 → 盛开 → 丰收', p: 'Urutan pertumbuhan tanaman. Banyak kata ini juga dipakai kiasan.',
        ex: `春天播种，秋天丰收。|Chūntiān bōzhǒng, qiūtiān fēngshōu.|Menabur benih di musim semi, panen di musim gugur.
种子已经萌芽了，过几天就能长出小小的茎。|Zhǒngzi yǐjīng méngyá le, guò jǐ tiān jiù néng zhǎngchū xiǎoxiǎo de jīng.|Benihnya sudah bertunas, beberapa hari lagi tumbuh batang kecil.
桃花的花蕾一夜之间都盛开了。|Táohuā de huālěi yí yè zhījiān dōu shèngkāi le.|Kuncup bunga persik mekar semua dalam semalam.
天气太干，花都枯萎了。|Tiānqì tài gān, huā dōu kūwěi le.|Cuacanya terlalu kering, bunganya layu semua.` },
      { t: 'Satuan tanaman: 株, 丛, 枝', zh: '一株树 · 一丛草 · 一枝花', p: '<b>株</b> untuk pohon/tanaman utuh, <b>丛</b> untuk rumpun, <b>枝</b> untuk setangkai.',
        ex: `院子里有两株苹果树和一丛竹子。|Yuànzi li yǒu liǎng zhū píngguǒshù hé yì cóng zhúzi.|Di halaman ada dua pohon apel dan serumpun bambu.
她手里拿着一枝花，树梢上有两只鸟。|Tā shǒu li ná zhe yì zhī huā, shùshāo shang yǒu liǎng zhī niǎo.|Dia memegang setangkai bunga; di pucuk pohon ada dua burung.` },
      { t: 'Memelihara dan menanam: 饲养, 种植, 栽培, 培育', zh: '饲养牲畜 · 种植稻谷 · 培育新品种', p: '<b>饲养</b> untuk hewan, <b>种植</b> dan <b>栽培</b> untuk tanaman, <b>培育</b> untuk varietas baru atau orang.',
        ex: `他们家饲养牲畜，也种植庄稼。|Tāmen jiā sìyǎng shēngchù, yě zhòngzhí zhuāngjia.|Keluarga mereka memelihara ternak dan juga bertani.
科学家用杂交的办法培育出了新品种。|Kēxuéjiā yòng zájiāo de bànfǎ péiyù chū le xīnpǐnzhǒng.|Ilmuwan membiakkan varietas baru lewat persilangan.
这里土壤肥沃，灌溉方便，稻谷长得很茂盛。|Zhèlǐ tǔrǎng féiwò, guàngài fāngbiàn, dàogǔ zhǎng de hěn màoshèng.|Tanahnya subur, irigasinya mudah, padinya tumbuh rimbun.
化肥用得太多，会破坏耕地。|Huàféi yòng de tài duō, huì pòhuài gēngdì.|Terlalu banyak pupuk kimia merusak lahan.
爷爷退休以后爱栽培花草。|Yéye tuì xiū yǐhòu ài zāipéi huācǎo.|Setelah pensiun kakek gemar membudidayakan bunga.
三岁就让孩子学五门外语，这不是拔苗助长吗？|Sān suì jiù ràng háizi xué wǔ mén wàiyǔ, zhè bú shì bá miáo zhù zhǎng ma?|Umur tiga tahun sudah disuruh belajar lima bahasa asing, bukankah itu memaksa tumbuh terlalu cepat?
草原上的人以畜牧为主。|Cǎoyuán shang de rén yǐ xùmù wéi zhǔ.|Penduduk padang rumput terutama hidup dari peternakan.` },
      { t: 'Hewan di alam: 迁徙, 繁殖, 捕捉, 进化', zh: '向南迁徙 · 繁殖后代', p: '<b>优胜劣汰</b> = seleksi alam.',
        ex: `每年秋天，很多鸟向南方迁徙。|Měi nián qiūtiān, hěn duō niǎo xiàng nánfāng qiānxǐ.|Setiap musim gugur banyak burung bermigrasi ke selatan.
这种珍稀动物很难繁殖，禁止打猎和捕捉。|Zhè zhǒng zhēnxī dòngwù hěn nán fánzhí, jìnzhǐ dǎliè hé bǔzhuō.|Hewan langka ini sulit berkembang biak, dilarang diburu dan ditangkap.
在自然界，优胜劣汰，动物慢慢进化。|Zài zìránjiè, yōu shèng liè tài, dòngwù mànmàn jìnhuà.|Di alam, yang unggul bertahan dan hewan perlahan berevolusi.
犬的鼻子很灵敏，能识别几万种气味。|Quǎn de bízi hěn língmǐn, néng shíbié jǐwàn zhǒng qìwèi.|Hidung anjing sangat peka, bisa mengenali puluhan ribu bau.
蚂蚁的巢穴里有很多奥秘。|Mǎyǐ de cháoxué li yǒu hěn duō àomì.|Sarang semut menyimpan banyak misteri.
老鹰张开双翼，在天空中飞翔。|Lǎoyīng zhāngkāi shuāngyì, zài tiānkōng zhōng fēixiáng.|Elang membentangkan kedua sayapnya dan melayang di langit.
他试了一番，还是分不清这种鸟的雌雄。|Tā shì le yì fān, háishi fēn bu qīng zhè zhǒng niǎo de cíxióng.|Dia sudah mencoba, tetap tidak bisa membedakan jantan betinanya burung ini.` }
    ],
    dialogs: [
      { title: 'Di museum alam', lines: `
A|哇，这儿有这么多动物标本！|Wā, zhèr yǒu zhème duō dòngwù biāoběn!|Wah, spesimen hewannya banyak sekali!
B|是啊，飞禽走兽什么都有。你看那只鸽子，跟真的一样。|Shì a, fēi qín zǒu shòu shénme dōu yǒu. Nǐ kàn nà zhī gēzi, gēn zhēn de yíyàng.|Iya, segala burung dan binatang ada. Lihat merpati itu, seperti hidup.
A|这些贝壳真漂亮，是从哪儿来的？|Zhèxiē bèiké zhēn piàoliang, shì cóng nǎr lái de?|Kerang-kerang ini cantik sekali, dari mana?
B|是从南海收集来的，有几百个品种呢。|Shì cóng Nán Hǎi shōují lái de, yǒu jǐbǎi ge pǐnzhǒng ne.|Dikumpulkan dari Laut Cina Selatan, ada ratusan jenis.
A|老师，为什么有的动物没有了？|Lǎoshī, wèishénme yǒude dòngwù méiyǒu le?|Pak/Bu, kenapa ada hewan yang punah?
B|有的是因为环境变了，有的是因为人类打猎太多。|Yǒude shì yīnwèi huánjìng biàn le, yǒude shì yīnwèi rénlèi dǎliè tài duō.|Ada yang karena lingkungan berubah, ada yang karena manusia terlalu banyak berburu.
A|那我们要好好儿保护它们。|Nà wǒmen yào hǎohāor bǎohù tāmen.|Kalau begitu kita harus menjaga mereka baik-baik.` }
    ],
    reading: { title: '拔苗助长', id: 'Menarik bibit agar cepat tumbuh', lines: `
从前，宋国有一个农民，在自己的地里种了庄稼。|Cóngqián, Sòngguó yǒu yí ge nóngmín, zài zìjǐ de dìli zhǒng le zhuāngjia.|Dahulu di negeri Song ada petani yang menanam di ladangnya sendiri.
他每天都去地里看，可是觉得禾苗长得太慢了，好像一点儿也没长高。|Tā měi tiān dōu qù dìli kàn, kěshì juéde hémiáo zhǎng de tài màn le, hǎoxiàng yìdiǎnr yě méi zhǎnggāo.|Setiap hari dia ke ladang, tetapi merasa bibitnya tumbuh terlalu lambat, seolah tidak bertambah tinggi.
他很着急，心想：我得想个办法，帮它们长快一点儿。|Tā hěn zháojí, xīnxiǎng: wǒ děi xiǎng ge bànfǎ, bāng tāmen zhǎng kuài yìdiǎnr.|Dia tidak sabar dan berpikir: aku harus cari cara supaya tumbuh lebih cepat.
有一天，他终于想出了一个“好办法”。他来到地里，把禾苗一株一株地往上拔高。|Yǒu yì tiān, tā zhōngyú xiǎngchū le yí ge "hǎo bànfǎ". Tā láidào dìli, bǎ hémiáo yì zhū yi zhū de wǎng shàng bágāo.|Suatu hari dia menemukan “cara bagus”. Dia ke ladang dan menarik bibit itu ke atas satu per satu.
从早上一直忙到黄昏，他累得腰都直不起来，但是心里非常高兴。|Cóng zǎoshang yìzhí mángdào huánghūn, tā lèi de yāo dōu zhí bù qǐlai, dànshì xīnli fēicháng gāoxìng.|Dari pagi sampai senja dia bekerja sampai pinggangnya tak bisa tegak, tetapi hatinya senang.
回到家里，他对家人说：“今天累坏了！不过，我帮禾苗长高了一大截！”|Huídào jiā li, tā duì jiārén shuō: "Jīntiān lèi huài le! Búguò, wǒ bāng hémiáo zhǎnggāo le yí dà jié!"|Di rumah dia berkata: “Capek sekali hari ini! Tapi aku sudah membantu bibit bertambah tinggi banyak!”
儿子听了觉得很奇怪，赶快跑到地里去看，发现所有的禾苗都枯萎了。|Érzi tīng le juéde hěn qíguài, gǎnkuài pǎodào dìli qù kàn, fāxiàn suǒyǒu de hémiáo dōu kūwěi le.|Anaknya heran dan cepat berlari ke ladang; ternyata semua bibit sudah layu.
做事情应该按照规律来。只想快，不管规律，结果往往更糟。|Zuò shìqing yīnggāi ànzhào guīlǜ lái. Zhǐ xiǎng kuài, bùguǎn guīlǜ, jiéguǒ wǎngwǎng gèng zāo.|Segala sesuatu harus mengikuti hukumnya. Hanya ingin cepat tanpa peduli aturannya, hasilnya sering lebih buruk.`,
      qs: [
        ['农民为什么着急？', '觉得禾苗长得太慢', '没有水灌溉', '种子坏了', '鸟吃了庄稼', 'Teks: 觉得禾苗长得太慢了.'],
        ['他想出了什么办法？', '把禾苗往上拔', '多用化肥', '换一块地', '让儿子帮忙', 'Teks: 把禾苗一株一株地往上拔高.'],
        ['儿子跑到地里，看到了什么？', '禾苗都枯萎了', '禾苗长得很高', '稻谷丰收了', '地里都是水', 'Teks: 发现所有的禾苗都枯萎了.'],
        ['这个故事告诉我们什么？', '做事要按照规律来', '种地很容易', '起得越早越好', '不要听儿子的话', 'Teks: 做事情应该按照规律来.']
      ] },
    note: `<p>Cerita ini dari kitab <b>《孟子》</b>. Dipakai untuk mengkritik orang tua atau guru yang memaksa anak maju terlalu cepat.</p>
<p><b>种</b> dibaca <b>zhǒng</b> (benih, jenis) atau <b>zhòng</b> (menanam): 种子 zhǒngzi, 种植 zhòngzhí. <b>畜</b> dibaca <b>chù</b> dalam 牲畜 dan <b>xù</b> dalam 畜牧.</p>
<p>Kosakata bantu: <b>禾苗</b> (hémiáo) bibit padi, <b>竹子</b> (zhúzi) bambu, <b>截</b> (jié) ruas, potong.</p>
<p>Kata dari pelajaran berikutnya: <b>哇</b> (wa) wah.</p>`
  },
  {
    id: '6-16', title: 'Lingkungan dan sumber daya', zh: '荒原变成了森林',
    goals: ['Membahas energi, polusi dan perlindungan alam', 'Memakai kata kerja resmi: 严禁, 杜绝, 号召, 倡导', 'Memahami slogan dan berita lingkungan'],
    words: `
生态|shēngtài|ekologi|6|🌿
天然气|tiānránqì|gas alam|6
石油|shíyóu|minyak bumi|6|🛢️
矿产|kuàngchǎn|hasil tambang|6
开采|kāicǎi|menambang|6|⛏️
勘探|kāntàn|eksplorasi (tambang)|6
能量|néngliàng|energi|6|⚡
混浊|hùnzhuó|keruh|6
废除|fèichú|menghapuskan (aturan)|6
排放|páifàng|membuang (gas, limbah)|6|🏭
二氧化碳|èr yǎng huà tàn|karbon dioksida|6
过滤|guòlǜ|menyaring|6
消耗|xiāohào|menghabiskan|6
耗费|hàofèi|menghabiskan (waktu, tenaga)|6
枯燥|kūzào|membosankan, kering|6
贫乏|pínfá|miskin, kurang|6
回收|huíshōu|mendaur ulang|6|♻️
砍伐|kǎnfá|menebang|6|🪓
淡水|dànshuǐ|air tawar|6
水利|shuǐlì|pengairan|6
堤坝|dībà|tanggul|6
渗透|shèntòu|merembes|6
沉淀|chéndiàn|mengendap|6
保守|bǎoshǒu|konservatif|6
维护|wéihù|menjaga, memelihara|6
保卫|bǎowèi|membela, mempertahankan|6
守护|shǒuhù|menjaga, melindungi|6
遏制|èzhì|membendung, mengekang|6
泛滥|fànlàn|meluap; merajalela|6
蔓延|mànyán|menjalar|6
扩散|kuòsàn|menyebar|6
辐射|fúshè|radiasi|6|☢️
腐蚀|fǔshí|mengikis, korosi|6
源泉|yuánquán|sumber|6
上游|shàngyóu|hulu|6
支流|zhīliú|anak sungai|6
干扰|gānrǎo|mengganggu|6
无穷无尽|wú qióng wú jìn|tiada habisnya|6
杜绝|dùjué|memberantas sampai habis|6
急功近利|jí gōng jìn lì|mengejar hasil cepat|6
得不偿失|dé bù cháng shī|rugi lebih besar daripada untung|6
取缔|qǔdì|melarang, menutup|6
严禁|yánjìn|melarang keras|6|🚫
倡导|chàngdǎo|menganjurkan|6
倡议|chàngyì|mengusulkan; prakarsa|6
号召|hàozhào|menyerukan|6|📣
响应|xiǎngyìng|menyambut (seruan)|6
着想|zhuóxiǎng|memikirkan demi|6
务必|wùbì|wajib, harus|6
迄今为止|qì jīn wéi zhǐ|sampai saat ini|6`,
    grammar: [
      { t: 'Larangan resmi: 严禁, 杜绝, 取缔, 遏制', zh: '严禁 + V · 杜绝 + N', p: '<b>严禁</b> paling sering di papan peringatan. <b>杜绝</b> = sampai habis sama sekali. <b>遏制</b> = menahan laju.',
        ex: `保护区内严禁砍伐树木。|Bǎohùqū nèi yánjìn kǎnfá shùmù.|Dilarang keras menebang pohon di kawasan lindung.
要从源头上杜绝浪费。|Yào cóng yuántóu shang dùjué làngfèi.|Pemborosan harus diberantas dari sumbernya.
那些污染严重的小工厂被取缔了。|Nàxiē wūrǎn yánzhòng de xiǎo gōngchǎng bèi qǔdì le.|Pabrik kecil yang mencemari berat ditutup.
种树可以遏制沙漠的扩大。|Zhǒng shù kěyǐ èzhì shāmò de kuòdà.|Menanam pohon bisa membendung meluasnya gurun.
这条不合理的规定已经废除了。|Zhè tiáo bù hélǐ de guīdìng yǐjīng fèichú le.|Aturan yang tidak masuk akal itu sudah dihapus.` },
      { t: 'Menyeru dan menyambut: 号召, 倡导, 倡议, 响应', zh: '号召大家 + V · 响应号召', p: '<b>倡导</b> = menganjurkan sikap. <b>倡议</b> = mengajukan usulan bersama. <b>响应</b> = menyambut.',
        ex: `学校倡导节约用水，学生们积极响应。|Xuéxiào chàngdǎo jiéyuē yòng shuǐ, xuéshengmen jījí xiǎngyìng.|Sekolah menganjurkan hemat air, para siswa menyambut antusias.
市长号召市民少开车，多骑车。|Shìzhǎng hàozhào shìmín shǎo kāi chē, duō qíchē.|Wali kota menyerukan warga mengurangi mobil dan lebih banyak bersepeda.
迄今为止，已经有两万人参加了这个活动。|Qì jīn wéi zhǐ, yǐjīng yǒu liǎngwàn rén cānjiā le zhège huódòng.|Sampai saat ini sudah dua puluh ribu orang ikut kegiatan ini.
他们提出了保护海洋的倡议。|Tāmen tíchū le bǎohù hǎiyáng de chàngyì.|Mereka mengajukan prakarsa melindungi laut.` },
      { t: 'Menyebar: 蔓延, 扩散, 泛滥, 渗透', zh: '火势蔓延 · 污染扩散 · 河水泛滥', p: '<b>蔓延</b> untuk api, penyakit. <b>扩散</b> untuk zat, kabar. <b>泛滥</b> untuk banjir atau hal buruk.',
        ex: `大火很快蔓延到了山上。|Dàhuǒ hěn kuài mànyán dào le shān shang.|Api cepat menjalar ke gunung.
上游的水污染了，会扩散到各条支流。|Shàngyóu de shuǐ wūrǎn le, huì kuòsàn dào gè tiáo zhīliú.|Kalau hulu tercemar, akan menyebar ke anak-anak sungai.
雨水慢慢渗透到地下。|Yǔshuǐ mànmàn shèntòu dào dìxià.|Air hujan perlahan merembes ke dalam tanah.
河水泛滥，堤坝差点儿被冲坏。|Héshuǐ fànlàn, dībà chàdiǎnr bèi chōnghuài.|Sungai meluap, tanggul nyaris jebol.` },
      { t: 'Demi: 为…着想', zh: '为 + orang + 着想', p: '= memikirkan kepentingan seseorang.',
        ex: `我们应该为后代着想，合理开采矿产。|Wǒmen yīnggāi wèi hòudài zhuóxiǎng, hélǐ kāicǎi kuàngchǎn.|Kita harus memikirkan anak cucu dan menambang secara wajar.
只顾眼前、急功近利，最后往往得不偿失。|Zhǐ gù yǎnqián, jí gōng jìn lì, zuìhòu wǎngwǎng dé bù cháng shī.|Hanya memikirkan sekarang dan mengejar hasil cepat, akhirnya sering rugi besar.
出门前务必关好天然气。|Chū ménqián wùbì guānhǎo tiānránqì.|Sebelum pergi, gas wajib dimatikan.` },
      { t: 'Air dan energi', zh: '淡水 · 能量 · 过滤 · 沉淀', p: '<b>消耗</b> energi, bahan; <b>耗费</b> waktu, tenaga, uang.',
        ex: `地球上的淡水不是无穷无尽的。|Dìqiú shang de dànshuǐ bú shì wú qióng wú jìn de.|Air tawar di bumi bukan tiada habisnya.
混浊的水要先沉淀，再过滤。|Hùnzhuó de shuǐ yào xiān chéndiàn, zài guòlǜ.|Air keruh harus diendapkan dulu, lalu disaring.
太阳能是干净的能量，不排放二氧化碳。|Tàiyáng néng shì gānjìng de néngliàng, bù páifàng èr yǎng huà tàn.|Energi surya bersih dan tidak mengeluarkan karbon dioksida.
工程师们在沙漠里勘探石油，耗费了三年时间。|Gōngchéngshī men zài shāmò li kāntàn shíyóu, hàofèi le sān nián shíjiān.|Para insinyur mengeksplorasi minyak di gurun selama tiga tahun.
空调消耗的电太多了。|Kōngtiáo xiāohào de diàn tài duō le.|AC menghabiskan terlalu banyak listrik.
海水会腐蚀金属。|Hǎishuǐ huì fǔshí jīnshǔ.|Air laut mengikis logam.
手机的辐射很小，不会干扰人的健康。|Shǒujī de fúshè hěn xiǎo, bú huì gānrǎo rén de jiànkāng.|Radiasi ponsel kecil, tidak mengganggu kesehatan.
这项水利工程保卫着下游的城市。|Zhè xiàng shuǐlì gōngchéng bǎowèi zhe xiàyóu de chéngshì.|Proyek pengairan ini melindungi kota-kota di hilir.
他的想法比较保守，不喜欢改变。|Tā de xiǎngfǎ bǐjiào bǎoshǒu, bù xǐhuan gǎibiàn.|Pikirannya agak konservatif, tidak suka perubahan.` }
    ],
    dialogs: [
      { title: 'Memilah sampah', lines: `
A|妈，这些瓶子别扔，可以回收。|Mā, zhèxiē píngzi bié rēng, kěyǐ huíshōu.|Bu, botol-botol ini jangan dibuang, bisa didaur ulang.
B|对对，现在小区也分类了。|Duìduì, xiànzài xiǎoqū yě fēnlèi le.|Betul, sekarang kompleks kita juga memilah sampah.
A|我们老师说，维护生态环境要从小事做起。|Wǒmen lǎoshī shuō, wéihù shēngtài huánjìng yào cóngxiǎo shì zuò qǐ.|Kata guru, menjaga lingkungan mulai dari hal kecil.
B|说得好。你们环保课有意思吗？|Shuō de hǎo. Nǐmen huánbǎo kè yǒu yìsi ma?|Betul. Pelajaran lingkungannya menarik?
A|开始我觉得有点儿枯燥，后来去看了一条河，才明白多重要。|Kāishǐ wǒ juéde yǒudiǎnr kūzào, hòulái qù kàn le yì tiáo hé, cái míngbai duō zhòngyào.|Awalnya agak membosankan, tetapi setelah melihat sungai aku baru paham pentingnya.
B|怎么了？|Zěnme le?|Kenapa?
A|水又黑又臭，那里的动植物也很贫乏。大自然是生命的源泉啊！|Shuǐ yòu hēi yòu chòu, nàlǐ de dòngzhíwù yě hěn pínfá. Dà zìrán shì shēngmìng de yuánquán a!|Airnya hitam dan bau, hewan dan tumbuhannya pun sedikit. Alam itu sumber kehidupan!
B|我女儿长大了！|Wǒ nǚ'ér zhǎngdà le!|Anak Ibu sudah besar!` }
    ],
    reading: { title: '荒原变成了森林', id: 'Padang tandus menjadi hutan', lines: `
塞罕坝在河北省北部。几百年前，那里有茂密的森林。后来树木被大量砍伐，再加上大火，这里慢慢变成了荒原。|Sàihǎnbà zài héběishěng běibù. Jǐbǎi nián qián, nàlǐ yǒu màomì de sēnlín. Hòulái shùmù bèi dàliàng kǎnfá, zài jiāshàng dàhuǒ, zhèlǐ mànmàn biànchéng le huāngyuán.|Saihanba terletak di utara Provinsi Hebei. Ratusan tahun lalu di sana ada hutan lebat. Kemudian pohonnya ditebang besar-besaran, ditambah kebakaran, sehingga perlahan menjadi padang tandus.
到了二十世纪五十年代，这里只有风沙，北京也受到影响。|Dào le èrshí shìjì wǔshí niándài, zhèlǐ zhǐyǒu fēngshā, Běijīng yě shòudào yǐngxiǎng.|Pada 1950-an di sana hanya ada angin dan pasir, Beijing pun ikut terdampak.
一九六二年，三百六十九个人来到塞罕坝种树。他们的平均年龄不到二十四岁。|Yī jiǔ liù èr nián, sānbǎi liùshíjiǔ gèrén láidào Sàihǎnbà zhǒng shù. Tāmen de píngjūn niánlíng bú dào èrshísì suì.|Pada 1962, tiga ratus enam puluh sembilan orang datang ke Saihanba menanam pohon. Usia rata-rata mereka belum dua puluh empat tahun.
那里冬天非常冷，人们住在简陋的房子里，早上醒来，被子上常常有一层雪。|Nàlǐ dōngtiān fēicháng lěng, rénmen zhù zài jiǎnlòu de fángzi li, zǎoshang xǐnglái, bèizi shang chángcháng yǒu yì céng xuě.|Musim dinginnya sangat dingin; mereka tinggal di gubuk sederhana dan sering bangun dengan salju di atas selimut.
更难过的是，头两年种的树，活下来的不到十分之一。有人想放弃了。|Gèng nánguò de shì, tóu liǎng nián zhǒng de shù, huó xiàlai de bú dào shífēn zhīyī. Yǒu rén xiǎng fàngqì le.|Yang lebih menyedihkan, pohon yang ditanam dua tahun pertama hidup kurang dari sepersepuluh. Ada yang ingin menyerah.
但是他们没有走，而是认真地研究失败的原因，自己培育树苗。一九六四年春天种下的树，绝大部分都活了！|Dànshì tāmen méiyǒu zǒu, ér shì rènzhēn de yánjiū shībài de yuányīn, zìjǐ péiyù shùmiáo. Yī jiǔ liù sì nián chūntiān zhǒng xià de shù, juédà bùfen dōu huó le!|Namun mereka tidak pergi, malah meneliti penyebab kegagalan dan membibitkan sendiri. Pohon yang ditanam musim semi 1964 sebagian besar hidup!
经过三代人的努力，今天的塞罕坝有一百多万亩森林，守护着北京和天津的生态。|Jīngguò sān dài rén de nǔlì, jīntiān de Sàihǎnbà yǒu yìbǎi duō wàn mǔ sēnlín, shǒuhù zhe Běijīng hé Tiānjīn de shēngtài.|Berkat kerja keras tiga generasi, kini Saihanba memiliki hutan lebih dari satu juta mu yang menjaga ekologi Beijing dan Tianjin.
二〇一七年，联合国把“地球卫士奖”发给了塞罕坝的建设者。|Èr líng yī qī nián, Liánhéguó bǎ "dìqiú wèishì Jiǎng" fā gěi le Sàihǎnbà de jiànshèzhě.|Pada 2017, PBB memberikan penghargaan “Champions of the Earth” kepada para pembangun Saihanba.`,
      qs: [
        ['塞罕坝为什么变成了荒原？', '树木被大量砍伐，又有大火', '发生了地震', '河水泛滥', '人口太多', 'Teks: 后来树木被大量砍伐，再加上大火，这里慢慢变成了荒原.'],
        ['头两年种树的结果怎么样？', '大部分没有活', '全都活了', '长得很快', '被动物吃了', 'Teks: 活下来的不到十分之一.'],
        ['失败以后，他们怎么做？', '研究原因，自己培育树苗', '都回家了', '换一个地方', '请外国人帮忙', 'Teks: 认真地研究失败的原因，自己培育树苗.'],
        ['二〇一七年发生了什么？', '建设者得到了联合国的奖', '森林发生了大火', '第一批人来种树', '这里变成了城市', 'Teks: 联合国把“地球卫士奖”发给了塞罕坝的建设者.']
      ] },
    note: `<p>Satu <b>亩</b> (mǔ) kira-kira 667 m², jadi satu juta mu kira-kira 67.000 hektare. Data dari Xinhua dan Kementerian Ekologi dan Lingkungan Tiongkok.</p>
<p>Kosakata bantu: <b>荒原</b> (huāngyuán) padang tandus, <b>茂密</b> (màomì) lebat, <b>树苗</b> (shùmiáo) bibit pohon, <b>源头</b> (yuántóu) sumber, <b>地球卫士</b> (dìqiú wèishì) penjaga bumi.</p>`
  },
  {
    id: '6-17', title: 'Sains dan materi', zh: '阿基米德与王冠',
    goals: ['Menyebut bentuk, ukuran dan sifat benda', 'Menjelaskan percobaan sederhana', 'Memakai istilah sains dalam kalimat biasa'],
    words: `
固体|gùtǐ|benda padat|6
液体|yètǐ|cairan|6|💧
氧气|yǎngqì|oksigen|6
铜|tóng|tembaga|6
钙|gài|kalsium|6|🦴
元素|yuánsù|unsur|6
结晶|jiéjīng|mengkristal; hasil jerih payah|6|❄️
溶解|róngjiě|larut|6
密度|mìdù|kepadatan, massa jenis|6
体积|tǐjī|volume|6
立方|lìfāng|kubik, pangkat tiga|6
平面|píngmiàn|bidang datar|6
立体|lìtǐ|tiga dimensi|6|🧊
直径|zhíjìng|diameter|6
椭圆|tuǒyuán|elips, lonjong|6|🥚
倾斜|qīngxié|miring|6
对称|duìchèn|simetris|6
垂直|chuízhí|tegak lurus|6
平行|píngxíng|sejajar|6
毫米|háomǐ|milimeter|6
测量|cèliáng|mengukur|6|📏
精确|jīngquè|akurat|6
精密|jīngmì|presisi|6
仪器|yíqì|alat, instrumen|6|🔬
器材|qìcái|peralatan|6
原理|yuánlǐ|prinsip kerja|6
公式|gōngshì|rumus|6|➗
运算|yùnsuàn|operasi hitung|6
试验|shìyàn|menguji; uji coba|6|🧪
反射|fǎnshè|memantulkan|6
放射|fàngshè|memancarkan (sinar)|6
放大|fàngdà|memperbesar|6|🔍
压缩|yāsuō|memampatkan|6
混合|hùnhé|mencampur|6
合成|héchéng|menyintesis, menggabungkan|6
提炼|tíliàn|menyuling, memurnikan|6
纯粹|chúncuì|murni; semata-mata|6
频率|pínlǜ|frekuensi|6|📶
旋转|xuánzhuǎn|berputar|6
摩擦|mócā|bergesekan; perselisihan kecil|6
杠杆|gànggǎn|tuas, pengungkit|6
重心|zhòngxīn|titik berat; pusat perhatian|6
误差|wùchā|galat, selisih|6
数额|shù'é|jumlah (uang)|6
比重|bǐzhòng|proporsi; berat jenis|6
光芒|guāngmáng|cahaya, sinar|6
定义|dìngyì|definisi|6
验证|yànzhèng|memverifikasi|6
论证|lùnzhèng|membuktikan dengan alasan|6
性能|xìngnéng|kinerja (mesin)|6`,
    grammar: [
      { t: 'Bentuk dan posisi: 平行, 垂直, 对称, 倾斜', zh: 'A 跟 B 平行 / 垂直 · 左右对称', p: 'Dipakai dengan <b>跟</b> atau <b>与</b>.',
        ex: `这两条线互相平行，跟第三条线垂直。|Zhè liǎng tiáo xiàn hùxiāng píngxíng, gēn dì-sān tiáo xiàn chuízhí.|Dua garis ini saling sejajar dan tegak lurus dengan garis ketiga.
故宫的建筑左右对称。|Gùgōng de jiànzhù zuǒyòu duìchèn.|Bangunan Kota Terlarang simetris kiri dan kanan.
这座塔有点儿倾斜，但是重心很稳。|Zhè zuò tǎ yǒudiǎnr qīngxié, dànshì zhòngxīn hěn wěn.|Menara ini agak miring, tetapi titik beratnya stabil.
地球围绕太阳旋转，轨道是椭圆的。|Dìqiú wéirào tàiyáng xuánzhuǎn, guǐdào shì tuǒyuán de.|Bumi berputar mengelilingi matahari, orbitnya elips.
画在纸上的是平面图形，积木是立体的。|Huà zài zhǐ shang de shì píngmiàn túxíng, jīmù shì lìtǐ de.|Yang digambar di kertas bangun datar, balok mainan berbentuk tiga dimensi.` },
      { t: 'Ukuran: 直径, 体积, 密度, 毫米, 误差', zh: '直径五毫米 · 误差不超过…', p: '<b>立方</b>米 = meter kubik. <b>误差</b> = selisih ukuran dari nilai sebenarnya.',
        ex: `这颗钻石的直径只有五毫米。|Zhè kē zuànshí de zhíjìng zhǐyǒu wǔ háomǐ.|Diameter berlian ini hanya lima milimeter.
木头的密度比水小，所以能浮在水上。|Mùtou de mìdù bǐ shuǐ xiǎo, suǒyǐ néng fú zài shuǐ shang.|Massa jenis kayu lebih kecil daripada air, maka bisa terapung.
这个箱子的体积是一立方米。|Zhège xiāngzi de tǐjī shì yí lìfāng mǐ.|Volume kotak ini satu meter kubik.
这种仪器非常精密，误差不超过一毫米。|Zhè zhǒng yíqì fēicháng jīngmì, wùchā bù chāoguò yì háomǐ.|Alat ini sangat presisi, galatnya tidak lebih dari satu milimeter.` },
      { t: 'Zat: 固体, 液体, 溶解, 结晶, 混合', zh: 'A 溶解在 B 里 · 把 A 和 B 混合', p: '<b>结晶</b> juga kiasan: 智慧的结晶 (buah kebijaksanaan).',
        ex: `水是液体，冷到零度以下就变成固体。|Shuǐ shì yètǐ, lěng dào língdù yǐ xià jiù biànchéng gùtǐ.|Air adalah cairan, di bawah nol derajat menjadi benda padat.
盐溶解在水里，水蒸发以后又会结晶。|Yán róngjiě zài shuǐ li, shuǐ zhēngfā yǐhòu yòu huì jiéjīng.|Garam larut dalam air dan mengkristal lagi setelah airnya menguap.
牛奶里含有很多钙。|Niúnǎi li hányǒu hěn duō gài.|Susu mengandung banyak kalsium.
人离不开氧气，它是一种重要的元素。|Rén líbukāi yǎngqì, tā shì yì zhǒng zhòngyào de yuánsù.|Manusia tak bisa lepas dari oksigen; ia unsur yang penting.
从石油里可以提炼出汽油，还能合成很多新材料。|Cóng shíyóu li kěyǐ tíliàn chū qìyóu, hái néng héchéng hěn duō xīn cáiliào.|Dari minyak bumi bisa disuling bensin dan disintesis banyak bahan baru.
铜的性能很好，常用来做电线。|Tóng de xìngnéng hěn hǎo, chángyòng lái zuò diànxiàn.|Sifat tembaga bagus, sering dipakai untuk kabel listrik.` },
      { t: 'Cara kerja ilmiah: 定义, 公式, 试验, 验证, 论证', zh: '经过试验验证 · 根据公式计算', p: '<b>试验</b> = uji coba (barang baru); <b>实验</b> = eksperimen laboratorium. Bunyinya berbeda: shìyàn dan shíyàn.',
        ex: `科学家用试验验证了这个原理。|Kēxuéjiā yòng shìyàn yànzhèng le zhège yuánlǐ.|Ilmuwan memverifikasi prinsip ini dengan uji coba.
先写出定义，再用公式进行运算。|Xiān xiěchū dìngyì, zài yòng gōngshì jìnxíng yùnsuàn.|Tuliskan dulu definisinya, lalu hitung dengan rumus.
他的论文论证得非常严密。|Tā de lùnwén lùnzhèng de fēicháng yánmì.|Pembuktian dalam makalahnya sangat ketat.
测量越精确，结果越可靠。|Cèliáng yuè jīngquè, jiéguǒ yuè kěkào.|Makin akurat pengukurannya, makin andal hasilnya.` },
      { t: 'Cahaya, gelombang, gaya', zh: '反射 · 放射 · 频率 · 摩擦', p: '',
        ex: `镜子可以反射光。|Jìngzi kěyǐ fǎnshèguāng.|Cermin bisa memantulkan cahaya.
太阳放射出耀眼的光芒。|Tàiyáng fàngshè chū yàoyǎn de guāngmáng.|Matahari memancarkan cahaya yang menyilaukan.
声音的频率越高，听起来越尖。|Shēngyīn de pínlǜ yuè gāo, tīng qǐlai yuè jiān.|Makin tinggi frekuensi suara, makin melengking terdengarnya.
两只手互相摩擦，就会变热。|Liǎng zhī shǒu hùxiāng mócā, jiù huì biàn rè.|Kalau dua tangan digesekkan, akan menjadi hangat.
空气可以被压缩，水很难被压缩。|Kōngqì kěyǐ bèi yāsuō, shuǐ hěn nán bèi yāsuō.|Udara bisa dimampatkan, air sulit dimampatkan.
用杠杆，一个人也能抬起大石头。|Yòng gànggǎn, yí ge rén yě néng táiqǐ dàshítou.|Dengan tuas, satu orang pun bisa mengangkat batu besar.
教育经费占很大的比重，数额每年都在增加。|Jiàoyù jīngfèi zhàn hěn dà de bǐzhòng, shù'é měi nián dōu zài zēngjiā.|Dana pendidikan mengambil porsi besar, jumlahnya naik setiap tahun.
这纯粹是运气，不是我的本领。|Zhè chúncuì shì yùnqi, bú shì wǒ de běnlǐng.|Ini semata-mata keberuntungan, bukan kemampuan saya.` }
    ],
    dialogs: [
      { title: 'Di laboratorium sekolah', lines: `
A|老师，今天做什么试验？|Lǎoshī, jīntiān zuò shénme shìyàn?|Pak/Bu, hari ini uji coba apa?
B|我们把油和水混合在一起，看看会怎么样。|Wǒmen bǎ yóu hé shuǐ hùnhé zài yìqǐ, kànkan huì zěnmeyàng.|Kita campur minyak dengan air, lihat apa yang terjadi.
A|器材在哪儿？|Qìcái zài nǎr?|Peralatannya di mana?
B|在那边的柜子里。用完仪器要放回原来的地方。|Zài nàbiān de guìzi li. Yòngwán yíqì yào fànghuí yuánlái de dìfang.|Di lemari sebelah sana. Setelah dipakai, alatnya dikembalikan ke tempat semula.
A|咦，油怎么在上面？|Yí, yóu zěnme zài shàngmiàn?|Lo, kok minyaknya di atas?
B|因为油的密度比较小。你再用放大镜看看这些盐。|Yīnwèi yóu de mìdù bǐjiào xiǎo. Nǐ zài yòng fàngdà jìng kànkan zhèxiē yán.|Karena massa jenis minyak lebih kecil. Sekarang lihat garam ini dengan kaca pembesar.
A|哇，放大以后，一粒一粒的都是小方块！|Wā, fàngdà yǐhòu, yí lì yi lì de dōu shì xiǎo fāngkuài!|Wah, setelah diperbesar, tiap butirnya kotak-kotak kecil!
B|对，这就是结晶。|Duì, zhè jiù shì jiéjīng.|Betul, itulah kristal.` }
    ],
    reading: { title: '阿基米德与王冠', id: 'Archimedes dan mahkota', lines: `
两千两百多年前，有一位国王让人做了一顶金王冠。|Liǎngqiān liǎngbǎi duō nián qián, yǒu yí wèi guówáng ràng rén zuò le yì dǐng jīn wángguān.|Lebih dari dua ribu dua ratus tahun lalu, seorang raja menyuruh orang membuat mahkota emas.
王冠做得很漂亮，重量也跟国王给的金子一样。可是有人说，里面混合了银。|Wángguān zuò de hěn piàoliang, zhòngliàng yě gēn guówáng gěi de jīnzi yíyàng. Kěshì yǒu rén shuō, lǐmiàn hùnhé le yín.|Mahkotanya indah dan beratnya sama dengan emas yang diberikan raja. Namun ada yang bilang di dalamnya dicampur perak.
国王不想弄坏王冠，就请阿基米德想办法。|Guówáng bù xiǎng nònghuài wángguān, jiù qǐng Ājīmǐdé xiǎng bànfǎ.|Raja tak ingin merusak mahkota itu, maka meminta Archimedes mencari cara.
阿基米德想了很久，也没有答案。一天，他去洗澡。他坐进浴盆的时候，水从旁边流了出来。|Ājīmǐdé xiǎng le hěn jiǔ, yě méiyǒu dá'àn. Yì tiān, tā qù xǐ zǎo. Tā zuòjìn yùpén de shíhou, shuǐ cóng pángbiān liú le chūlai.|Archimedes lama berpikir tanpa jawaban. Suatu hari dia mandi. Saat masuk ke bak, airnya meluap keluar.
他突然明白了：流出来的水的体积，跟他身体在水里的体积一样！|Tā tūrán míngbai le: liú chūlai de shuǐ de tǐjī, gēn tā shēntǐ zài shuǐ li de tǐjī yíyàng!|Tiba-tiba dia paham: volume air yang tumpah sama dengan volume tubuhnya di dalam air!
据说，他高兴得连衣服都忘了穿，跑到街上大喊：“我找到了！我找到了！”|Jùshuō, tā gāoxìng de lián yīfu dōu wàng le chuān, pǎodào jiē shang dàhǎn: "Wǒ zhǎodào le! Wǒ zhǎodào le!"|Konon saking gembiranya dia lupa berpakaian dan berlari ke jalan sambil berteriak: “Aku menemukannya! Aku menemukannya!”
后来，他把王冠和同样重的金子分别放进水里，发现王冠让更多的水流了出来。|Hòulái, tā bǎ wángguān hé tóngyàng zhòng de jīnzi fēnbié fàngjìn shuǐ li, fāxiàn wángguān ràng gèng duō de shuǐ liú le chūlai.|Kemudian dia memasukkan mahkota dan emas seberat itu ke air secara terpisah; ternyata mahkota menumpahkan lebih banyak air.
这说明王冠的体积更大，密度更小，不是纯金的。做王冠的人果然骗了国王。|Zhè shuōmíng wángguān de tǐjī gèng dà, mìdù gèng xiǎo, bú shì chúnjīn de. Zuò wángguān de rén guǒrán piàn le guówáng.|Itu berarti volume mahkota lebih besar dan massa jenisnya lebih kecil, bukan emas murni. Pembuatnya memang menipu raja.`,
      qs: [
        ['国王担心什么？', '王冠里混合了银', '王冠太重', '王冠不好看', '王冠丢了', 'Teks: 可是有人说，里面混合了银.'],
        ['阿基米德在哪儿想到了办法？', '洗澡的时候', '睡觉的时候', '吃饭的时候', '在国王家里', 'Teks: 他坐进浴盆的时候，水从旁边流了出来.'],
        ['王冠和同样重的金子放进水里，有什么不同？', '王冠让更多的水流出来', '金子让更多的水流出来', '两个完全一样', '王冠浮在水上', 'Teks: 发现王冠让更多的水流了出来.'],
        ['最后知道了什么？', '王冠不是纯金的', '王冠是纯金的', '国王骗了人', '金子的密度很小', 'Teks: 密度更小，不是纯金的.']
      ] },
    note: `<p>Kisah ini ditulis arsitek Romawi Vitruvius kira-kira dua abad sesudah Archimedes, jadi banyak ahli menganggapnya <b>legenda</b>. Prinsipnya sendiri benar.</p>
<p>Kosakata bantu: <b>王冠</b> (wángguān) mahkota, <b>银</b> (yín) perak, <b>浮</b> (fú) terapung, <b>浴盆</b> (yùpén) bak mandi, <b>积木</b> (jīmù) balok mainan, <b>电线</b> (diànxiàn) kabel, <b>咦</b> (yí) lo.</p>
<p>Kata dari pelajaran berikutnya: <b>严密</b> (yánmì) ketat, rapat, <b>经费</b> (jīngfèi) dana, <b>哇</b> (wa) wah.</p>`
  },
  {
    id: '6-18', title: 'Antariksa, laut dan teknologi', zh: '嫦娥六号',
    goals: ['Membicarakan antariksa dan penelitian teknologi', 'Memuji ketekunan dengan ungkapan empat hanzi', 'Memakai 开辟, 开拓, 突破 dan 攻克'],
    words: `
宇宙|yǔzhòu|alam semesta|6|🌌
太空|tàikōng|antariksa|6|🪐
航天|hángtiān|penerbangan antariksa|6|🚀
航空|hángkōng|penerbangan|6|✈️
卫星|wèixīng|satelit|6|🛰️
发射|fāshè|meluncurkan|6|🚀
火箭|huǒjiàn|roket|6|🚀
飞跃|fēiyuè|lompatan besar|6
遥控|yáokòng|kendali jauh|6|🎮
雷达|léidá|radar|6|📡
天文|tiānwén|astronomi|6|🔭
经纬|jīngwěi|bujur dan lintang|6
赤道|chìdào|khatulistiwa|6|🌍
北极|běijí|Kutub Utara|6|🧊
海拔|hǎibá|ketinggian dari permukaan laut|6
方位|fāngwèi|arah dan posisi|6
考察|kǎochá|meninjau, ekspedisi ilmiah|6
探测|tàncè|mendeteksi, menjelajahi dengan alat|6
探索|tànsuǒ|menjelajahi, menggali|6
奠定|diàndìng|meletakkan dasar|6
里程碑|lǐchéngbēi|tonggak sejarah|6
突破|tūpò|menembus; terobosan|6
成效|chéngxiào|hasil nyata|6
尖端|jiānduān|mutakhir|6
创新|chuàngxīn|berinovasi|6|💡
智能|zhìnéng|cerdas (teknologi)|6|🤖
智力|zhìlì|kecerdasan|6
专利|zhuānlì|hak paten|6
自主|zìzhǔ|mandiri|6
攻克|gōngkè|menaklukkan (masalah)|6
钻研|zuānyán|mendalami|6
专题|zhuāntí|topik khusus|6
构思|gòusī|merancang gagasan|6
空想|kōngxiǎng|berangan-angan|6
图案|tú'àn|motif, pola|6
运行|yùnxíng|beroperasi, bergerak pada jalurnya|6
启示|qǐshì|inspirasi, pelajaran|6
潜水|qiánshuǐ|menyelam|6|🤿
潜力|qiánlì|potensi|6
深奥|shēn'ào|mendalam dan sulit|6
领先|lǐngxiān|memimpin, unggul|6
一举两得|yì jǔ liǎng dé|sekali dayung dua pulau|6
日新月异|rì xīn yuè yì|berubah pesat tiap hari|6
任重道远|rèn zhòng dào yuǎn|tugas berat, jalan masih panjang|6
再接再厉|zài jiē zài lì|terus berusaha lebih giat|6
振兴|Zhènxīng|membangkitkan kembali|6
开辟|kāipì|membuka (jalan, jalur)|6
开拓|kāituò|merintis, memperluas|6
锲而不舍|qiè ér bù shě|tekun tanpa henti|6
半途而废|bàn tú ér fèi|berhenti di tengah jalan|6`,
    grammar: [
      { t: 'Menaklukkan dan membuka: 突破, 攻克, 开辟, 开拓', zh: '取得突破 · 攻克难题 · 开辟道路 · 开拓市场', p: '<b>开辟</b> membuka yang belum ada, <b>开拓</b> memperluas.',
        ex: `他们攻克了一个又一个难题，取得了重大突破。|Tāmen gōngkè le yí ge yòu yí ge nántí, qǔdé le zhòngdà tūpò.|Mereka menaklukkan satu demi satu kesulitan dan meraih terobosan besar.
这条新航线开辟了南北交通。|Zhè tiáo xīn hángxiàn kāipì le nánběi jiāotōng.|Jalur penerbangan baru ini membuka hubungan utara dan selatan.
公司正在开拓海外市场。|Gōngsī zhèngzài kāituò hǎi wài shìchǎng.|Perusahaan sedang merintis pasar luar negeri.` },
      { t: 'Tekun: 锲而不舍, 半途而废, 再接再厉, 任重道远', zh: '锲而不舍地 + V · 不能半途而废', p: '<b>锲而不舍</b> dan <b>半途而废</b> adalah lawan kata.',
        ex: `他锲而不舍地钻研了十年，终于成功了。|Tā qiè ér bù shě de zuānyán le shí nián, zhōngyú chénggōng le.|Dia mendalaminya tanpa henti selama sepuluh tahun dan akhirnya berhasil.
学外语最怕半途而废。|Xué wàiyǔ zuì pà bàn tú ér fèi.|Yang paling ditakutkan dalam belajar bahasa asing adalah berhenti di tengah jalan.
这次成绩不错，希望大家再接再厉。|Zhè cì chéngjì búcuò, xīwàng dàjiā zài jiē zài lì.|Hasil kali ini bagus, semoga semua terus lebih giat.
保护环境任重道远。|Bǎohù huánjìng rèn zhòng dào yuǎn.|Menjaga lingkungan adalah tugas berat yang masih panjang.` },
      { t: 'Kemajuan: 日新月异, 领先, 飞跃, 里程碑', zh: '日新月异 · 世界领先 · 新的飞跃', p: 'Sering muncul dalam berita teknologi.',
        ex: `智能手机的发展日新月异。|Zhìnéng shǒujī de fāzhǎn rì xīn yuè yì.|Perkembangan ponsel cerdas berubah tiap hari.
这种尖端技术在世界上处于领先地位。|Zhè zhǒng jiānduān jìshù zài shìjiè shang chǔyú lǐngxiān dìwèi.|Teknologi mutakhir ini unggul di dunia.
这次飞行是航空史上的里程碑，也是一次飞跃。|Zhè cì fēixíng shì hángkōngshǐ shang de lǐchéngbēi, yě shì yí cì fēiyuè.|Penerbangan ini tonggak sejarah aviasi dan sebuah lompatan besar.
他的研究为航天事业奠定了基础。|Tā de yánjiū wèi hángtiān shìyè diàndìng le jīchǔ.|Penelitiannya meletakkan dasar bagi dunia antariksa.
这是我们自主创新的成果，已经申请了专利。|Zhè shì wǒmen zìzhǔ chuàngxīn de chéngguǒ, yǐjīng shēnqǐng le zhuānlì.|Ini hasil inovasi mandiri kami dan sudah diajukan patennya.` },
      { t: 'Dua keuntungan: 一举两得', zh: '真是一举两得', p: '= satu tindakan, dua hasil.',
        ex: `骑车上班又省钱又健身，真是一举两得。|Qíchē shàng bān yòu shěngqián yòu jiànshēn, zhēn shì yì jǔ liǎng dé.|Bersepeda ke kantor hemat dan menyehatkan, sekali dayung dua pulau.` },
      { t: 'Bumi dan langit: 海拔, 赤道, 北极, 经纬', zh: '海拔五千米 · 赤道附近', p: '',
        ex: `珠穆朗玛峰海拔八千八百多米。|Zhūmùlǎngmǎ Fēng hǎibá bāqiān bābǎi duō mǐ.|Gunung Everest tingginya 8.800 meter lebih dari permukaan laut.
赤道附近全年都很热，北极全年都很冷。|Chìdào fùjìn quán nián dōu hěn rè, běijí quán nián dōu hěn lěng.|Sekitar khatulistiwa panas sepanjang tahun, Kutub Utara dingin sepanjang tahun.
雷达能测出飞机的方位。|Léidá néng cèchū fēijī de fāngwèi.|Radar bisa menentukan posisi pesawat.
地球上每个地方都有自己的经纬度。|Dìqiú shang měi ge dìfang dōu yǒu zìjǐ de jīngwěidù.|Setiap tempat di bumi punya bujur dan lintangnya sendiri.
科学家们到北极考察，有的还要潜水。|Kēxuéjiā men dào běijí kǎochá, yǒude hái yào qiánshuǐ.|Para ilmuwan berekspedisi ke Kutub Utara, sebagian harus menyelam.
几百颗卫星在太空中运行。|Jǐbǎi kē wèixīng zài tàikōng zhōng yùnxíng.|Ratusan satelit bergerak di antariksa.
光有空想没有用，要行动才有成效。|Guāng yǒu kōngxiǎng méiyǒu yòng, yào xíngdòng cái yǒu chéngxiào.|Berangan-angan saja tak berguna, harus bertindak baru ada hasilnya.
这幅图案的构思很巧妙。|Zhè fú tú'àn de gòusī hěn qiǎomiào.|Gagasan motif ini cerdik.
自然常常给科学家启示。|Zìrán chángcháng gěi kēxuéjiā qǐshì.|Alam sering memberi inspirasi kepada ilmuwan.
发展教育才能振兴国家。|Fāzhǎn jiàoyù cái néng Zhènxīng guójiā.|Hanya dengan memajukan pendidikan negara bisa bangkit.` }
    ],
    dialogs: [
      { title: 'Di museum antariksa', lines: `
A|妈妈，宇宙有多大？|Māma, yǔzhòu yǒu duō dà?|Bu, alam semesta seberapa besar?
B|这个问题太深奥了，科学家们还在探索呢。|Zhège wèntí tài shēn'ào le, kēxuéjiā men hái zài tànsuǒ ne.|Pertanyaannya terlalu dalam, para ilmuwan masih menyelidikinya.
A|这个火箭模型可以遥控吗？|Zhège huǒjiàn móxíng kěyǐ yáokòng ma?|Model roket ini bisa dikendalikan dari jauh?
B|可以，你按这个，它就“发射”了。|Kěyǐ, nǐ àn zhège, tā jiù "fāshè" le.|Bisa, tekan ini, lalu dia “meluncur”.
A|太棒了！长大以后，我要当航天员！|Tài bàng le! Zhǎngdà yǐhòu, wǒ yào dāng hángtiānyuán!|Keren! Kalau besar aku mau jadi astronaut!
B|那得有智力，也得有体力。你很有潜力！|Nà de yǒu zhìlì, yě děi yǒu tǐlì. Nǐ hěn yǒu qiánlì!|Untuk itu perlu kecerdasan dan juga stamina. Kamu punya potensi!
A|下午还有天文专题讲座，咱们去听吧。|Xiàwǔ hái yǒu tiānwén zhuāntí jiǎngzuò, zánmen qù tīng ba.|Sore ini masih ada kuliah khusus astronomi, ayo kita dengar.
B|好，听完再回家。|Hǎo, tīngwán zài huíjiā.|Oke, selesai itu baru pulang.` }
    ],
    reading: { title: '嫦娥六号', id: 'Chang\'e 6', lines: `
中国有一个古老的传说：一位叫嫦娥的女子吃了神药，飞到了月亮上。|Zhōngguó yǒu yí ge gǔlǎo de chuánshuō: yí wèi jiào Cháng'é de nǚzǐ chī le shén yào, fēidào le yuèliang shang.|Di Tiongkok ada legenda kuno: seorang perempuan bernama Chang'e meminum obat dewa lalu terbang ke bulan.
今天，中国的月球探测器就用了她的名字。|Jīntiān, Zhōngguó de yuèqiú tàncèqì jiù yòng le tā de míngzi.|Kini wahana penjelajah bulan Tiongkok memakai namanya.
月球总是用同一面对着地球，它的另一面，我们在地球上永远看不到。|Yuèqiú zǒngshì yòng tóngyī miàn duì zhe dìqiú, tā de lìng yí miàn, wǒmen zài dìqiú shang yǒngyuǎn kàn bu dào.|Bulan selalu menghadapkan sisi yang sama ke bumi; sisi lainnya tak pernah terlihat dari bumi.
二〇二四年五月三日，嫦娥六号从海南发射。它的任务是：去月球背面取土，再带回来。|Èr líng èr sì nián wǔyuè sān rì, Cháng'é liù hào cóng Hǎinán fāshè. Tā de rènwu shì: qù yuèqiú bèimiàn qǔtǔ, zài dài huílai.|Pada 3 Mei 2024 Chang'e 6 diluncurkan dari Hainan. Tugasnya: mengambil tanah di sisi jauh bulan lalu membawanya pulang.
这件事非常难，因为在月球背面，地球上的信号直接到不了，要靠一颗卫星来传。|Zhè jiàn shì fēicháng nán, yīnwèi zài yuèqiú bèimiàn, dìqiú shang de xìnhào zhíjiē dào bu le, yào kào yì kē wèixīng lái chuán.|Ini sangat sulit karena sinyal dari bumi tidak bisa langsung sampai ke sisi jauh bulan; harus dibantu satu satelit.
六月初，它成功落在月球背面，用了两天左右的时间，取到了土和小石头。|Liù yuè chū, tā chénggōng là zài yuèqiú bèimiàn, yòng le liǎng tiān zuǒyòu de shíjiān, qǔdào le tǔ hé xiǎo shítou.|Awal Juni ia berhasil mendarat di sisi jauh bulan dan dalam sekitar dua hari mengambil tanah dan batu kecil.
六月二十五日，返回器落在内蒙古的草原上，带回了一千九百三十五点三克样品。整个任务用了五十三天。|Liù yuè èrshíwǔ rì, fǎnhuí qì là zài Nèi Měnggǔ de cǎoyuán shang, dàihuí le yìqiān jiǔbǎi sānshíwǔ diǎn sān kè yàngpǐn. Zhěnggè rènwu yòng le wǔshísān tiān.|Pada 25 Juni kapsulnya mendarat di padang rumput Mongolia Dalam membawa 1.935,3 gram sampel. Seluruh misi berlangsung lima puluh tiga hari.
这是人类第一次从月球背面取回样品。科学家们说，探索宇宙的路还很长，这只是新的开始。|Zhè shì rénlèi dì-yī cì cóng yuèqiú bèimiàn qǔhuí yàngpǐn. Kēxuéjiā men shuō, tànsuǒ yǔzhòu de lù hái hěn cháng, zhè zhǐshì xīn de kāishǐ.|Inilah pertama kalinya manusia membawa pulang sampel dari sisi jauh bulan. Kata para ilmuwan, jalan menjelajahi alam semesta masih panjang; ini baru awal.`,
      qs: [
        ['“嫦娥”本来是谁？', '传说中飞到月亮上的女子', '一位科学家', '一位航天员', '一个城市', 'Teks: 一位叫嫦娥的女子吃了神药，飞到了月亮上.'],
        ['嫦娥六号的任务是什么？', '去月球背面取土', '给月球拍照片', '送人去月球', '修理卫星', 'Teks: 去月球背面取土，再带回来.'],
        ['为什么这个任务很难？', '地球上的信号直接到不了月球背面', '月球太热', '火箭太小', '没有人报名', 'Teks: 地球上的信号直接到不了，要靠一颗卫星来传.'],
        ['嫦娥六号的任务一共用了多长时间？', '五十三天', '两天', '二十五天', '一年', 'Teks: 整个任务用了五十三天.']
      ] },
    note: `<p>Data misi dari Xinhua dan Badan Antariksa Nasional Tiongkok (2024). Sisi bulan yang tak terlihat disebut <b>月球背面</b> (sisi jauh), bukan “sisi gelap”: ia juga disinari matahari.</p>
<p>Kosakata bantu: <b>月球</b> (yuèqiú) bulan (astronomi), <b>探测器</b> (tàncèqì) wahana penjelajah, <b>信号</b> (xìnhào) sinyal, <b>返回器</b> (fǎnhuíqì) kapsul pulang, <b>航天员</b> (hángtiānyuán) astronaut, <b>讲座</b> (jiǎngzuò) kuliah umum.</p>
<p>Kata dari pelajaran berikutnya: <b>事业</b> (shìyè) karier, usaha besar, <b>模型</b> (móxíng) model, maket.</p>`
  },
  {
    id: '6-19', title: 'Biologi dan riset', zh: '袁隆平的梦',
    goals: ['Membicarakan penelitian dan hasilnya', 'Menyatakan tingkat kepastian', 'Memakai 归根到底, 实事求是 dan 循序渐进'],
    words: `
细胞|xìbāo|sel|6|🦠
基因|jīyīn|gen|6|🧬
生物|shēngwù|makhluk hidup, biologi|6|🌱
器官|qìguān|organ|6
化石|huàshí|fosil|6|🦴
分裂|fēnliè|membelah, terpecah|6
分解|fēnjiě|menguraikan|6
微观|wēiguān|mikroskopis, mikro|6
宏观|hóngguān|makro|6
课题|kètí|topik penelitian|6
采集|cǎijí|mengumpulkan (sampel)|6
统计|tǒngjì|statistik; mendata|6|📊
筛选|shāixuǎn|menyaring, menyeleksi|6
辨认|biànrèn|mengenali|6
鉴别|jiànbié|membedakan (asli/palsu)|6
鉴定|jiàndìng|menilai keaslian, mengidentifikasi|6
确切|quèqiè|pasti, tepat|6
确信|quèxìn|yakin betul|6
推测|tuīcè|menduga|6
推理|tuīlǐ|bernalar|6|🧩
推论|tuīlùn|kesimpulan|6
推翻|tuīfān|menggulingkan, membatalkan|6
学说|xuéshuō|teori, ajaran|6
权威|quánwēi|otoritas, pakar|6
学位|xuéwèi|gelar akademis|6|🎓
泰斗|tàidǒu|tokoh terkemuka|6
探讨|tàntǎo|membahas mendalam|6
著作|zhùzuò|karya tulis|6|📚
摘要|zhāiyào|ringkasan|6
刊登|kāndēng|memuat (tulisan)|6
刊物|kānwù|terbitan berkala|6|📰
发布|fābù|merilis|6
文献|wénxiàn|literatur, dokumen|6
检验|jiǎnyàn|menguji, memeriksa|6
严密|yánmì|ketat, rapat|6
循序渐进|xún xù jiàn jìn|maju bertahap|6
实事求是|shí shì qiú shì|berdasarkan kenyataan|6
归根到底|guī gēn dào dǐ|pada akhirnya, pada dasarnya|6
总和|zǒnghé|jumlah keseluruhan|6
统统|tǒngtǒng|semuanya|6
偏差|piānchā|penyimpangan|6
失误|shīwù|kekeliruan|6
惊动|jīngdòng|mengusik, mengejutkan|6
若干|ruògān|beberapa|6
皆|jiē|semua (sastra)|6
特长|tècháng|keahlian khusus|6
天才|tiāncái|jenius|6
天赋|tiānfù|bakat alami|6
前景|qiánjǐng|prospek|6
展望|zhǎnwàng|memandang ke depan|6`,
    grammar: [
      { t: 'Tingkat kepastian: 推测, 推理, 确信, 确切', zh: '推测 (belum pasti) → 推论 → 确信 (yakin)', p: '<b>确切</b> kata sifat: 确切的数字. <b>确信</b> kata kerja: 我确信……',
        ex: `专家推测，这块化石有一亿年的历史。|Zhuānjiā tuīcè, zhè kuài huàshí yǒu yíyì nián de lìshǐ.|Para ahli menduga fosil ini berumur seratus juta tahun.
通过严密的推理，警察得出了推论。|Tōngguò yánmì de tuīlǐ, jǐngchá déchū le tuīlùn.|Lewat penalaran ketat, polisi memperoleh kesimpulan.
目前还没有确切的数字，但是我确信会成功。|Mùqián hái méiyǒu quèqiè de shùzì, dànshì wǒ quèxìn huì chénggōng.|Saat ini belum ada angka pasti, tetapi saya yakin akan berhasil.
新的发现推翻了旧的学说。|Xīn de fāxiàn tuīfān le jiù de xuéshuō.|Penemuan baru membatalkan teori lama.` },
      { t: 'Membedakan: 辨认, 鉴别, 鉴定, 检验', zh: '辨认笔迹 · 鉴别真假 · 鉴定文物 · 检验质量', p: '<b>鉴定</b> menghasilkan keputusan resmi ahli.',
        ex: `这幅画是真是假，要请权威专家来鉴定。|Zhè fú huà shì zhēn shì jiǎ, yào qǐng quánwēi zhuānjiā lái jiàndìng.|Lukisan ini asli atau palsu harus dinilai pakar.
字写得太乱，很难辨认。|Zì xiě de tài luàn, hěn nán biànrèn.|Tulisannya terlalu berantakan, sulit dikenali.
他能很快鉴别茶叶的好坏。|Tā néng hěn kuài jiànbié cháyè de hǎo huài.|Dia cepat membedakan teh yang bagus dan yang jelek.
产品都要经过检验才能卖。|Chǎnpǐn dōu yào jīngguò jiǎnyàn cáinéng mài.|Semua produk harus diuji sebelum dijual.` },
      { t: 'Menulis ilmiah: 著作, 文献, 摘要, 刊登, 发布', zh: '在刊物上刊登 · 发布结果', p: '<b>刊登</b> untuk media cetak, <b>发布</b> untuk pengumuman resmi.',
        ex: `他的文章刊登在一家有名的刊物上。|Tā de wénzhāng kāndēng zài yì jiā yǒumíng de kānwù shang.|Tulisannya dimuat di jurnal ternama.
写论文要先看文献，最后写摘要。|Xiě lùnwén yào xiān kàn wénxiàn, zuìhòu xiě zhāiyào.|Menulis makalah harus membaca literatur dulu, terakhir menulis ringkasan.
研究所昨天发布了统计结果。|Yánjiūsuǒ zuótiān fābù le tǒngjì jiéguǒ.|Lembaga penelitian kemarin merilis hasil statistik.
他是医学界的泰斗，著作很多。|Tā shì yīxuéjiè de tàidǒu, zhùzuò hěn duō.|Dia tokoh terkemuka kedokteran dengan banyak karya tulis.` },
      { t: 'Sikap ilmiah: 实事求是, 循序渐进, 归根到底', zh: '归根到底，…… · 循序渐进地 + V', p: '',
        ex: `做研究要实事求是，不能编数字。|Zuò yánjiū yào shí shì qiú shì, bù néng biān shùzì.|Penelitian harus berdasarkan kenyataan, tidak boleh mengarang angka.
学习要循序渐进，不能着急。|Xuéxí yào xún xù jiàn jìn, bù néng zháojí.|Belajar harus bertahap, tidak bisa terburu-buru.
归根到底，成功靠的是努力。|Guī gēn dào dǐ, chénggōng kào de shì nǔlì.|Pada akhirnya, keberhasilan bergantung pada usaha.
他有音乐天赋，但是天才也要练习。|Tā yǒu yīnyuè tiānfù, dànshì tiāncái yě yào liànxí.|Dia berbakat musik, tetapi jenius pun harus berlatih.` },
      { t: 'Makhluk hidup: 细胞, 基因, 器官, 分裂, 分解', zh: '细胞分裂 · 基因 · 器官', p: '',
        ex: `一个细胞可以分裂成两个。|Yí ge xìbāo kěyǐ fēnliè chéng liǎng ge.|Satu sel bisa membelah menjadi dua.
人的长相跟基因有关。|Rén de zhǎngxiàng gēn jīyīn yǒuguān.|Rupa manusia berhubungan dengan gen.
心脏是人体最重要的器官之一。|Xīnzàng shì réntǐ zuì zhòngyào de qìguān zhīyī.|Jantung salah satu organ terpenting manusia.
有些细菌能分解垃圾。|Yǒuxiē xìjūn néng fēnjiě lājī.|Beberapa bakteri bisa menguraikan sampah.
经济学可以分为宏观和微观两部分。|Jīngjìxué kěyǐ fēnwéi hóngguān hé wēiguān liǎng bùfen.|Ilmu ekonomi bisa dibagi menjadi makro dan mikro.
这三个数的总和是一百。|Zhè sān ge shǔ de zǒnghé shì yìbǎi.|Jumlah ketiga bilangan itu seratus.
若干年后，他把旧书统统送给了图书馆。|Ruògān nián hòu, tā bǎ jiù shū tǒngtǒng sònggěi le túshūguǎn.|Beberapa tahun kemudian dia memberikan semua buku lamanya ke perpustakaan.
由于操作失误，结果出现了偏差。|Yóuyú cāozuò shīwù, jiéguǒ chūxiàn le piānchā.|Karena salah operasi, hasilnya menyimpang.
俗话说：“四海之内皆兄弟。”|Súhuà shuō: "Sì hǎi zhī nèi jiē xiōngdì."|Kata pepatah: “Di empat penjuru dunia semua bersaudara.”` }
    ],
    dialogs: [
      { title: 'Memilih topik skripsi', lines: `
A|老师，我想请您看看我的研究课题。|Lǎoshī, wǒ xiǎng qǐng nín kànkan wǒ de yánjiū kètí.|Pak/Bu, saya ingin minta pendapat tentang topik penelitian saya.
B|“海洋生物的保护”，不错，很有前景。样品采集了吗？|"Hǎiyáng shēngwù de bǎohù", búcuò, hěn yǒu qiánjǐng. Yàngpǐn cǎijí le ma?|“Perlindungan biota laut”, bagus, prospeknya baik. Sampelnya sudah dikumpulkan?
A|采集了两百多个，正在筛选。|Cǎijí le liǎngbǎi duō ge, zhèngzài shāixuǎn.|Sudah dua ratus lebih, sedang saya seleksi.
B|好，注意别惊动那些动物。|Hǎo, zhùyì bié jīngdòng nàxiē dòngwù.|Bagus, hati-hati jangan mengusik hewannya.
A|是。我还想跟您探讨一下最后一章。|Shì. Wǒ hái xiǎng gēn nín tàntǎo yíxià zuìhòu yì zhāng.|Baik. Saya juga ingin membahas bab terakhir dengan Bapak/Ibu.
B|最后一章可以展望一下未来的研究。|Zuìhòu yì zhāng kěyǐ zhǎnwàng yíxià wèilái de yánjiū.|Di bab terakhir kamu bisa memandang ke penelitian mendatang.
A|好的。我希望明年能拿到硕士学位。|Hǎo de. Wǒ xīwàng míngnián néng nádào shuòshì xuéwèi.|Baik. Saya harap tahun depan bisa meraih gelar magister.
B|写作是你的特长，没问题！|Xiězuò shì nǐ de tècháng, méi wèntí!|Menulis itu keahlianmu, tidak masalah!` }
    ],
    reading: { title: '袁隆平的梦', id: 'Mimpi Yuan Longping', lines: `
袁隆平是中国有名的农业科学家，人们叫他“杂交水稻之父”。|Yuán Lóngpíng shì Zhōngguó yǒumíng de nóngyè kēxuéjiā, rénmen jiào tā "zájiāo shuǐdào zhīfù".|Yuan Longping adalah ilmuwan pertanian ternama Tiongkok yang dijuluki “Bapak Padi Hibrida”.
年轻的时候，他见过人们挨饿，心里很难受。他想：要是稻谷的产量更高，大家就都能吃饱了。|Niánqīng de shíhou, tā jiàn guo rénmen ái'è, xīnli hěn nánshòu. Tā xiǎng: yàoshi dàogǔ de chǎnliàng gèng gāo, dàjiā jiù dōu néng chī bǎo le.|Waktu muda dia melihat orang kelaparan dan hatinya sedih. Pikirnya: kalau hasil padi lebih tinggi, semua orang bisa kenyang.
二十世纪六十年代初，他在田里发现了一株长得特别好的水稻。第二年，他把它的种子种下去，长出来的却高的高、矮的矮。|Èrshí shìjì liùshí niándài chū, tā zài tián li fāxiàn le yì zhū zhǎng de tèbié hǎo de shuǐdào. Dì-èr nián, tā bǎ tā de zhǒngzi zhòng xiàqu, zhǎngchū lái de què gāo de gāo, ǎi de ǎi.|Awal 1960-an, di sawah dia menemukan setangkai padi yang tumbuh sangat bagus. Tahun berikutnya benihnya ditanam, tetapi hasilnya ada yang tinggi, ada yang pendek.
别人都觉得失败了，他却从中得到了启示：那株水稻很可能是天然杂交的！|Biérén dōu juéde shībài le, tā què cóng zhōng dédào le qǐshì: nà zhū shuǐdào hěn kěnéng shì tiānrán zájiāo de!|Orang lain menganggap itu gagal, tetapi dia justru mendapat ilham: padi itu sangat mungkin hasil persilangan alami!
那时候，很多权威都认为水稻杂交没有前景。袁隆平不相信，他和学生们在稻田里一株一株地找，找了很多年。|Nà shíhou, hěn duō quánwēi dōu rènwéi shuǐdào zájiāo méiyǒu qiánjǐng. Yuán Lóngpíng bù xiāngxìn, tā hé xuéshengmen zài dàotián li yì zhū yi zhū de zhǎo, zhǎo le hěn duō nián.|Waktu itu banyak pakar menganggap persilangan padi tak punya masa depan. Yuan tidak percaya; bersama murid-muridnya dia mencari di sawah satu per satu selama bertahun-tahun.
一九七〇年，他的助手在海南找到了一株特别的野生水稻，研究这才有了大的突破。几年以后，杂交水稻开始在全国种植。|Yī jiǔ qī líng nián, tā de zhùshǒu zài Hǎinán zhǎodào le yì zhū tèbié de yěshēng shuǐdào, yánjiū zhè cái yǒu le dà de tūpò. Jǐ nián yǐhòu, zájiāo shuǐdào kāishǐ zài quán guó zhòngzhí.|Pada 1970 asistennya menemukan setangkai padi liar istimewa di Hainan, barulah penelitian mendapat terobosan besar. Beberapa tahun kemudian padi hibrida mulai ditanam di seluruh negeri.
他说自己做过一个梦：水稻长得比人还高，他和朋友们就坐在稻穗下面乘凉。|Tā shuō zìjǐ zuò guo yí ge mèng: shuǐdào zhǎng de bǐ rén hái gāo, tā hé péngyoumen jiù zuò zài dàosuì xiàmiàn chéngliáng.|Dia bercerita pernah bermimpi: padi tumbuh lebih tinggi daripada orang, dan dia bersama teman-temannya duduk berteduh di bawah bulir padi.
二〇二一年，袁隆平去世了，可是他的梦还在田野里继续长大。|Èr líng èr yī nián, Yuán Lóngpíng qùshì le, kěshì tā de mèng hái zài tiányě li jìxù zhǎngdà.|Yuan Longping wafat pada 2021, tetapi mimpinya terus tumbuh di ladang.`,
      qs: [
        ['袁隆平为什么想提高稻谷的产量？', '想让大家都吃饱', '想得到奖金', '喜欢乡下生活', '老师让他做', 'Teks: 要是稻谷的产量更高，大家就都能吃饱了.'],
        ['从那株特别的水稻，他得到了什么启示？', '它可能是天然杂交的', '水稻不能杂交', '种子已经坏了', '要用更多的水', 'Teks: 那株水稻很可能是天然杂交的！'],
        ['当时的权威们怎么看？', '觉得水稻杂交没有前景', '非常支持他', '给了他很多钱', '自己也在研究', 'Teks: 很多权威都认为水稻杂交没有前景.'],
        ['一九七〇年发生了什么？', '在海南找到了特别的野生水稻', '袁隆平去世了', '他拿到了学位', '他第一次见到水稻', 'Teks: 他的助手在海南找到了一株特别的野生水稻.']
      ] },
    note: `<p>Tahun penemuan rumpun padi alami itu ditulis berbeda (1960 atau 1961) dalam sumber-sumber Tiongkok, maka teks menulis “awal 1960-an”.</p>
<p>Kosakata bantu: <b>水稻</b> (shuǐdào) padi sawah, <b>稻穗</b> (dàosuì) bulir padi, <b>乘凉</b> (chéngliáng) berteduh mencari sejuk, <b>野生</b> (yěshēng) liar, <b>产量</b> (chǎnliàng) hasil produksi.</p>
<p>Kata dari pelajaran berikutnya: <b>操作</b> (cāozuò) mengoperasikan, <b>助手</b> (zhùshǒu) asisten.</p>`
  },
  {
    id: '6-20', title: 'Hari raya dan adat', zh: '端午节的来历',
    goals: ['Menceritakan hari raya dan adat Tiongkok', 'Mengundang, menerima undangan dan mengucapkan selamat', 'Menghindari pantangan umum'],
    words: `
元宵节|Yuánxiāojié|Festival Lampion (Cap Go Meh)|6|🏮
端午节|duānwǔjié|Festival Perahu Naga (Peh Cun)|6|🐉
拜年|bàinián|mengucapkan selamat Tahun Baru|6|🙏
压岁钱|yāsuìqián|uang angpau|6|🧧
对联|duìlián|sepasang kaligrafi pintu|6
烟花爆竹|yān huā bào zhú|kembang api dan petasan|6|🎆
农历|nónglì|kalender lunar|6|📅
正月|zhēngyuè|bulan pertama lunar|6
生肖|shēngxiào|shio|6|🐲
吉祥|jíxiáng|membawa keberuntungan|6
习俗|xísú|adat kebiasaan|6
风气|fēngqì|kebiasaan masyarakat, suasana|6
礼节|lǐjié|tata cara sopan santun|6
礼尚往来|lǐ shàng wǎng lái|saling membalas kebaikan|6
典礼|diǎnlǐ|upacara (resmi)|6|🎓
仪式|yíshì|ritual, upacara|6
盛情|shèngqíng|keramahan yang hangat|6
请柬|qǐngjiǎn|kartu undangan (resmi)|6|💌
请帖|qǐngtiě|surat undangan|6
剪彩|jiǎncǎi|menggunting pita|6|✂️
联欢|liánhuān|malam ramah tamah|6
舞蹈|wǔdǎo|tarian|6|💃
盛行|shèngxíng|populer, lazim|6
民间|mínjiān|di kalangan rakyat|6
家喻户晓|jiā yù hù xiǎo|dikenal semua orang|6
喜闻乐见|xǐ wén lè jiàn|disukai khalayak|6
谜语|míyǔ|teka-teki|6|❓
忌讳|jìhuì|pantangan, tabu|6
迷信|míxìn|takhayul|6
神仙|shénxiān|dewa|6
神圣|shénshèng|suci, sakral|6
魔鬼|móguǐ|iblis, setan|6|👹
朝代|cháodài|dinasti|6
故乡|gùxiāng|kampung halaman|6
籍贯|jíguàn|asal daerah leluhur|6
同胞|tóngbāo|sesama bangsa, saudara|6
华侨|huáqiáo|warga Tionghoa perantauan|6
种族|zhǒngzú|ras, etnis|6
乡镇|xiāngzhèn|kota kecil dan desa|6
方言|fāngyán|dialek|6
口音|kǒuyīn|logat|6
隆重|lóngzhòng|khidmat dan meriah|6
气势|qìshì|kewibawaan, daya|6
声势|shēngshì|gegap gempita, dukungan besar|6
沐浴|mùyù|mandi; bermandikan (cahaya)|6
熏陶|xūntáo|pengaruh baik (dari lingkungan)|6
流露|liúlù|memancar (perasaan)|6
周年|zhōunián|genap … tahun|6
兴隆|Xīnglóng|berkembang pesat (usaha)|6
继承|jìchéng|mewarisi, meneruskan|6`,
    grammar: [
      { t: 'Upacara: 典礼, 仪式, 剪彩, 隆重', zh: '举行隆重的典礼', p: '<b>典礼</b> acara resmi (wisuda, pembukaan). <b>仪式</b> rangkaian tata cara, termasuk keagamaan.',
        ex: `婚礼的仪式很简单，但是很感人。|Hūnlǐ de yíshì hěn jiǎndān, dànshì hěn gǎnrén.|Prosesi pernikahannya sederhana, tetapi menyentuh.
唐代是中国历史上有名的朝代。|Tángdài shì Zhōngguó lìshǐ shang yǒumíng de cháodài.|Tang adalah dinasti ternama dalam sejarah Tiongkok.
学校举行了隆重的毕业典礼。|Xuéxiào jǔxíng le lóngzhòng de bì yè diǎnlǐ.|Sekolah mengadakan upacara kelulusan yang khidmat.
商店开业那天，请市长来剪彩。|Shāngdiàn kāiyè nà tiān, qǐng shìzhǎng lái jiǎncǎi.|Pada hari pembukaan toko, wali kota diundang menggunting pita.
祝您生意兴隆！|Zhù nín shēngyi Xīnglóng!|Semoga usaha Anda maju pesat!
今天是公司成立十周年。|Jīntiān shì gōngsī chénglì shí zhōunián.|Hari ini genap sepuluh tahun perusahaan berdiri.` },
      { t: 'Undangan dan tata krama: 请柬, 请帖, 盛情, 礼尚往来', zh: '收到请柬 · 盛情款待', p: '<b>请柬</b> dan <b>请帖</b> sama artinya; 请帖 lebih lisan, sering untuk pernikahan.',
        ex: `我收到了一张结婚请帖。|Wǒ shōudào le yì zhāng jié hūn qǐngtiě.|Saya menerima undangan pernikahan.
谢谢你们的盛情款待。|Xièxie nǐmen de shèngqíng kuǎndài.|Terima kasih atas jamuan hangat kalian.
礼尚往来，下次该我请你们了。|Lǐ shàng wǎng lái, xiàcì gāi wǒ qǐng nǐmen le.|Kebaikan dibalas kebaikan, lain kali giliran saya mengundang kalian.
请柬上写着晚会的时间和地点。|Qǐngjiǎn shang xiě zhe wǎnhuì de shíjiān hé dìdiǎn.|Di kartu undangan tertulis waktu dan tempat pesta.
见面时先问好，这是基本的礼节。|Jiàn miàn shí xiān wèn hǎo, zhè shì jīběn de lǐjié.|Menyapa lebih dulu saat bertemu adalah sopan santun dasar.` },
      { t: 'Populer di masyarakat: 民间, 盛行, 家喻户晓, 喜闻乐见', zh: '在民间很盛行 · 家喻户晓的故事', p: '',
        ex: `这个民间故事家喻户晓。|Zhège mínjiān gùshi jiā yù hù xiǎo.|Cerita rakyat ini dikenal semua orang.
舞蹈是大家喜闻乐见的艺术形式。|Wǔdǎo shì dàjiā xǐ wén lè jiàn de yìshù xíngshì.|Tari adalah bentuk seni yang disukai semua orang.
这种习俗在南方的乡镇很盛行。|Zhè zhǒng xísú zài nánfāng de xiāngzhèn hěn shèngxíng.|Adat ini populer di desa dan kota kecil di selatan.` },
      { t: 'Pantangan dan kepercayaan: 忌讳, 迷信, 吉祥', zh: '忌讳 + V · 图个吉祥', p: '<b>图个吉祥</b> = demi keberuntungan.',
        ex: `过年忌讳说“死”字。|Guònián jìhuì shuō "sǐ" zì.|Saat Tahun Baru pantang mengucapkan kata “mati”.
“八”听起来像“发”，很多人觉得吉祥。|"Bā" tīng qǐlai xiàng "fā", hěn duō rén juéde jíxiáng.|“Delapan” terdengar seperti “makmur”, banyak orang menganggapnya membawa untung.
有人相信神仙和魔鬼，有人觉得那是迷信。|Yǒu rén xiāngxìn shénxiān hé móguǐ, yǒu rén juéde nà shì míxìn.|Ada yang percaya dewa dan iblis, ada yang menganggapnya takhayul.
对他们来说，那座山是神圣的。|Duì tāmen lái shuō, nà zuò shān shì shénshèng de.|Bagi mereka, gunung itu suci.` },
      { t: 'Asal-usul: 籍贯, 故乡, 方言, 口音', zh: '他的籍贯是福建', p: '<b>籍贯</b> = daerah asal keluarga, sering ada di formulir.',
        ex: `他虽然是华侨，但是会说故乡的方言。|Tā suīrán shì huáqiáo, dànshì huì shuō gùxiāng de fāngyán.|Walaupun perantau, dia bisa berbicara dialek kampung halamannya.
从口音可以听出一个人是哪里人。|Cóng kǒuyīn kěyǐ tīngchū yí ge rén shì nǎ lǐ rén.|Dari logatnya bisa diketahui asal seseorang.
海外同胞一直惦记着祖国。|Hǎi wài tóngbāo yìzhí diànjì zhe zǔguó.|Saudara sebangsa di luar negeri selalu mengingat tanah air.
不管什么种族、什么籍贯，人人平等。|Bùguǎn shénme zhǒngzú, shénme jíguàn, rénrén píngděng.|Apa pun ras dan asal daerahnya, semua orang setara.
受父亲的熏陶，他从小就爱书法，并继承了父亲的手艺。|Shòu fùqīn de xūntáo, tā cóngxiǎo jiù ài shūfǎ, bìng jìchéng le fùqīn de shǒuyì.|Berkat pengaruh ayahnya, sejak kecil dia mencintai kaligrafi dan mewarisi keahlian ayahnya.
她的歌声里流露出对故乡的爱。|Tā de gēshēng li liúlù chū duì gùxiāng de ài.|Dalam nyanyiannya terpancar cinta pada kampung halaman.
村庄沐浴在阳光里。|Cūnzhuāng mùyù zài yángguāng li.|Desa itu bermandikan sinar matahari.
支持他的人很多，声势很大。|Zhīchí tā de rén hěn duō, shēngshì hěn dà.|Pendukungnya banyak, gaungnya besar.
现在的社会风气越来越好了。|Xiànzài de shèhuì fēngqì yuè lái yuè hǎo le.|Kebiasaan masyarakat sekarang makin baik.` }
    ],
    dialogs: [
      { title: 'Tahun Baru Imlek', lines: `
A|新年好！我来给您拜年了！|Xīnnián hǎo! Wǒ lái gěi nín bàinián le!|Selamat Tahun Baru! Saya datang mengucapkan selamat!
B|好好好！来，这是压岁钱。你属什么生肖？|Hǎo hǎohǎo! Lái, zhè shì yāsuìqián. Nǐ shǔ shénme shēngxiào?|Bagus, bagus! Ini angpaunya. Shio kamu apa?
A|我属龙。奶奶，门上的对联是谁写的？真有气势！|Wǒ shǔ lóng. Nǎinai, mén shang de duìlián shì shéi xiě de? Zhēn yǒu qìshì!|Saya shio Naga. Nek, kaligrafi di pintu siapa yang menulis? Gagah sekali!
B|你爷爷写的。|Nǐ yéye xiě de.|Kakekmu yang menulis.
A|晚上能放烟花爆竹吗？|Wǎnshang néng fàng yān huā bào zhú ma?|Malam nanti boleh main kembang api dan petasan?
B|城里不让放。不过正月十五元宵节，咱们去看灯、猜谜语。|Chéng li bú ràng fàng. Búguò zhēngyuè shíwǔ Yuánxiāo Jié, zánmen qù kàn dēng, cāi míyǔ.|Di kota tidak boleh. Tapi tanggal lima belas bulan pertama, saat Festival Lampion, kita lihat lampion dan menebak teka-teki.
A|太好了！学校还有联欢晚会，我要表演节目呢。|Tài hǎo le! Xuéxiào hái yǒu liánhuān wǎnhuì, wǒ yào biǎoyǎn jiémù ne.|Asyik! Sekolah juga ada malam ramah tamah, aku mau tampil.
B|真的？奶奶一定去看！|Zhēn de? Nǎinai yídìng qù kàn!|Sungguh? Nenek pasti datang menonton!` }
    ],
    reading: { title: '端午节的来历', id: 'Asal-usul Festival Perahu Naga', lines: `
农历五月初五是端午节。这一天，人们吃粽子、赛龙舟，非常热闹。|Nónglì wǔyuè chūwǔ shì Duānwǔ Jié. Zhè yì tiān, rénmen chī zòngzi, sàilóngzhōu, fēicháng rènao.|Tanggal lima bulan lima kalender lunar adalah Festival Perahu Naga. Hari itu orang makan bakcang dan lomba perahu naga, ramai sekali.
关于端午节的来历，民间有不同的说法，最有名的是纪念诗人屈原。|Guānyú Duānwǔ Jié de láilì, mínjiān yǒu bù tóng de shuōfǎ, zuì yǒumíng de shì jìniàn shīrén Qū Yuán.|Tentang asal-usulnya ada beberapa versi di kalangan rakyat; yang paling terkenal adalah mengenang penyair Qu Yuan.
屈原是两千三百年前楚国的大臣。他爱国家，也爱老百姓，可是国王听了坏人的话，把他赶出了首都。|Qū Yuán shì liǎngqiān sānbǎi nián qián Chǔguó de dàchén. Tā àiguó jiā, yě ài lǎobǎixìng, kěshì guówáng tīng le huàirén dehuà, bǎ tā gǎnchū le shǒudū.|Qu Yuan adalah menteri negeri Chu dua ribu tiga ratus tahun lalu. Dia mencintai negara dan rakyat, tetapi raja mendengarkan orang jahat dan mengusirnya dari ibu kota.
后来，楚国的首都被敌人占领了。屈原非常悲痛，跳进了汨罗江。|Hòulái, Chǔguó de shǒudū bèi dírén zhànlǐng le. Qū Yuán fēicháng bēitòng, tiàojìn le Mìluó Jiāng.|Kemudian ibu kota Chu diduduki musuh. Qu Yuan sangat berduka dan menerjunkan diri ke Sungai Miluo.
传说老百姓马上划着船去救他，可是没有找到。人们怕鱼吃他的身体，就把米饭扔进江里。|Chuánshuō lǎobǎixìng mǎshàng huá zhe chuán qù jiù tā, kěshì méiyǒu zhǎodào. Rénmen pà yú chī tā de shēntǐ, jiù bǎ mǐfàn rēngjìn Jiāng li.|Konon rakyat segera mendayung perahu untuk menolongnya, tetapi tidak menemukannya. Karena takut ikan memakan tubuhnya, mereka melemparkan nasi ke sungai.
据说，这就是赛龙舟和吃粽子的来历。|Jùshuō, zhè jiù shì sài lóngzhōu hé chī zòngzi de láilì.|Konon inilah asal mula lomba perahu naga dan makan bakcang.
不过，也有学者认为，这些习俗在屈原以前就有了，跟古人对龙的崇拜和夏天防病有关。|Búguò, yě yǒu xuézhě rènwéi, zhèxiē xísú zài Qū Yuán yǐqián jiù yǒu le, gēn gǔrén duì lóng de chóngbài hé xiàtiān fáng bìng yǒuguān.|Namun ada juga ahli yang berpendapat adat ini sudah ada sebelum Qu Yuan, terkait pemujaan naga dan pencegahan penyakit musim panas.
二〇〇九年，端午节成了世界非物质文化遗产。不管来历是什么，这个节日都让人们记住了屈原和他的诗。|Èr líng líng jiǔ nián, Duānwǔ Jié chéng le shìjiè fēi wùzhì wénhuà yíchǎn. Bùguǎn láilì shì shénme, zhège jiérì dōu ràng rénmen jìzhù le Qū Yuán hé tā de shī.|Pada 2009 Festival Perahu Naga menjadi warisan budaya takbenda dunia. Apa pun asalnya, hari raya ini membuat orang mengingat Qu Yuan dan puisinya.`,
      qs: [
        ['端午节是哪一天？', '农历五月初五', '农历正月十五', '五月十九日', '农历八月十五', 'Teks: 农历五月初五是端午节.'],
        ['关于端午节，最有名的说法是什么？', '纪念屈原', '庆祝丰收', '欢迎春天', '国王的生日', 'Teks: 最有名的是纪念诗人屈原.'],
        ['传说人们为什么把米饭扔进江里？', '怕鱼吃屈原的身体', '想喂鸟', '米饭坏了', '为了过河', 'Teks: 人们怕鱼吃他的身体，就把米饭扔进江里.'],
        ['有的学者怎么认为？', '这些习俗在屈原以前就有了', '屈原没有写过诗', '端午节是外国的节日', '赛龙舟是现在才有的', 'Teks: 这些习俗在屈原以前就有了.']
      ] },
    note: `<p><b>正月</b> dibaca <b>zhēng</b>yuè (nada 1). <b>请帖</b> dibaca qǐng<b>tiě</b>. Pantangan lain: jangan memberi jam (送钟 mirip 送终, mengantar orang mati).</p>
<p>Kosakata bantu: <b>粽子</b> (zòngzi) bakcang, <b>龙舟</b> (lóngzhōu) perahu naga, <b>占领</b> (zhànlǐng) menduduki, <b>崇拜</b> (chóngbài) memuja, <b>手艺</b> (shǒuyì) keterampilan tangan.</p>
<p>Kata dari pelajaran berikutnya: <b>祖国</b> (zǔguó) tanah air, <b>书法</b> (shūfǎ) kaligrafi, <b>来历</b> (láilì) asal-usul, <b>大臣</b> (dàchén) menteri kerajaan, <b>遗产</b> (yíchǎn) warisan.</p>`
  }
);
