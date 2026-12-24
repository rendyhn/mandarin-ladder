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
二十世纪二十年代，上海的女学生和女演员开始穿一种新的旗袍。|Èrshí shìjì èrshí niándài, Shànghǎi de nǚ xuésheng hé nǚ yǎnyuán kāishǐ chuān yì zhǒng xīn de qípáo.|Pada 1920-an, para siswi dan aktris Shanghai mulai mengenakan qipao jenis baru.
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
<p>Kata dari pelajaran berikutnya: <b>嘛</b> (ma) dong, kan (partikel), <b>场合</b> (chǎnghé) kesempatan, acara.</p>`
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
河北省有一座非常古老的石桥，叫赵州桥，也叫安济桥。|Héběishěng yǒu yí zuò fēicháng gǔlǎo de shíqiáo, jiào Zhàozhōu Qiáo, yě jiào ānjìqiáo.|Di Provinsi Hebei ada jembatan batu yang sangat tua bernama Zhaozhou, disebut juga Jembatan Anji.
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
  }
);
