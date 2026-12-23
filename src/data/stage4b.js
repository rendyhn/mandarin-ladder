/* Tahap 4, part 2: lessons 4-9 … 4-16. Same format as stage4.js. */
S4.push(
  {
    id: '4-9', title: 'Di jalan', zh: '还来得及吗？',
    goals: ['Bicara tentang lalu lintas, jarak dan arah', 'Memahami larangan dan izin: 禁止, 允许', 'Memakai 来得及 / 来不及, 掉 dan 趟'],
    words: `
交通|jiāotōng|lalu lintas, transportasi|4|🚦
堵车|dǔ chē|macet|4|🚗
加油站|jiāyóuzhàn|pom bensin|4|⛽
高速公路|gāosù gōnglù|jalan tol|4|🛣️
公里|gōnglǐ|kilometer|4
速度|sùdù|kecepatan|4
座位|zuòwèi|tempat duduk|4|💺
乘坐|chéngzuò|naik, menumpang (kendaraan)|4
警察|jǐngchá|polisi|4|👮
师傅|shīfu|sapaan untuk sopir atau tukang|4
趟|tàng|(satuan perjalanan bolak-balik)|4
停|tíng|berhenti; memarkir|4|🛑
出发|chūfā|berangkat|4
距离|jùlí|jarak|4|📏
方向|fāngxiàng|arah|4|🧭
危险|wēixiǎn|berbahaya|4|⚠️
安全|ānquán|aman; keselamatan|4|🦺
禁止|jìnzhǐ|dilarang|4|⛔
允许|yǔnxǔ|mengizinkan|4
桥|qiáo|jembatan|4|🌉
转|zhuǎn|berbelok|4|↪️
掉|diào|jatuh; (setelah kata kerja) hilang, habis|4
及时|jíshí|tepat pada saat diperlukan|4
来得及|láidejí|masih sempat|4
来不及|láibují|tidak sempat lagi|4`,
    grammar: [
      { t: 'Masih sempat / tidak sempat: 来得及 · 来不及', zh: '来得及 · 来不及', p: '<span class="pattern">来得及 / 来不及 + kata kerja</span>. Sering memakai 还 (还来得及) dan 了 (来不及了).',
        ex: `别着急，还来得及。|Bié zháojí, hái láidejí.|Jangan buru-buru, masih sempat.
路上堵车，来不及了。|Lùshang dǔ chē, láibují le.|Jalanan macet, sudah tidak sempat.
我起晚了，来不及吃早饭。|Wǒ qǐwǎn le, láibují chī zǎofàn.|Saya kesiangan, tidak sempat sarapan.` },
      { t: 'Sampai hilang atau habis: kata kerja + 掉', zh: '关掉 · 吃掉 · 忘掉', p: '<b>掉</b> sendiri berarti “jatuh”. Setelah kata kerja lain, artinya “sampai hilang, habis, atau lepas”.',
        ex: `你的帽子掉了。|Nǐ de màozi diào le.|Topimu jatuh.
开车的时候，请把手机关掉。|Kāi chē de shíhou, qǐng bǎ shǒujī guāndiào.|Saat menyetir, matikan ponselmu.
弟弟把蛋糕都吃掉了。|Dìdi bǎ dàngāo dōu chīdiào le.|Adik menghabiskan semua kue.` },
      { t: 'Larangan dan izin: 禁止 · 允许', zh: '禁止 · 允许', p: '<b>禁止</b> + kata kerja: umum di papan pengumuman. <span class="pattern">(不)允许 + (orang) + kata kerja</span> = (tidak) mengizinkan.',
        ex: `这儿禁止停车。|Zhèr jìnzhǐ tíng chē.|Dilarang parkir di sini.
飞机上不允许抽烟。|Fēijī shang bù yǔnxǔ chōu yān.|Di pesawat tidak boleh merokok.
父亲允许我骑自行车去学校。|Fùqīn yǔnxǔ wǒ qí zìxíngchē qù xuéxiào.|Ayah mengizinkan saya naik sepeda ke sekolah.` },
      { t: 'Satuan perjalanan: 趟 (bandingkan 次)', zh: '趟', p: '<b>趟</b> menghitung perjalanan pergi-pulang, juga jadwal kereta atau bus. <b>次</b> menghitung kejadian apa pun.',
        ex: `我想去一趟银行。|Wǒ xiǎng qù yí tàng yínháng.|Saya mau pergi ke bank sebentar.
他上个月去了三趟上海。|Tā shàng ge yuè qù le sān tàng Shànghǎi.|Bulan lalu dia tiga kali pergi ke Shanghai.
这趟火车还有座位吗？|Zhè tàng huǒchē hái yǒu zuòwèi ma?|Kereta ini masih ada tempat duduk?` },
      { t: 'Jarak dan arah: 从 A 到 B 的距离, 往 … 转', zh: '距离 · 往……转', p: '<span class="pattern">从 A 到 B 的距离是 …</span>. Arah: <span class="pattern">往 + 左/右 + 转</span>.',
        ex: `从我家到公司的距离是十公里。|Cóng wǒ jiā dào gōngsī de jùlí shì shí gōnglǐ.|Jarak dari rumah saya ke kantor sepuluh kilometer.
过了桥往右转，就能看见加油站。|Guò le qiáo wǎng yòu zhuǎn, jiù néng kànjiàn jiāyóuzhàn.|Setelah jembatan belok kanan, pom bensinnya langsung kelihatan.
乘坐地铁又快又安全。|Chéngzuò dìtiě yòu kuài yòu ānquán.|Naik kereta bawah tanah cepat dan aman.` }
    ],
    dialogs: [
      { title: 'Naik taksi ke bandara', lines: `
A|师傅，去机场。我的飞机十点起飞，还来得及吗？|Shīfu, qù jīchǎng. Wǒ de fēijī shí diǎn qǐfēi, hái láidejí ma?|Pak, ke bandara. Pesawat saya berangkat jam sepuluh, masih sempat?
B|现在才八点。如果不堵车，四十分钟就能到。|Xiànzài cái bā diǎn. Rúguǒ bù dǔ chē, sìshí fēnzhōng jiù néng dào.|Sekarang baru jam delapan. Kalau tidak macet, empat puluh menit sampai.
A|前面怎么停了这么多车？|Qiánmiàn zěnme tíng le zhème duō chē?|Kenapa di depan banyak mobil berhenti?
B|那儿有交通警察。没关系，我们走高速公路。|Nàr yǒu jiāotōng jǐngchá. Méi guānxi, wǒmen zǒu gāosù gōnglù.|Di sana ada polisi lalu lintas. Tidak apa-apa, kita lewat tol.
A|您能开快一点儿吗？|Nín néng kāi kuài yìdiǎnr ma?|Bisa lebih cepat sedikit?
B|不可以，速度太快很危险。安全最重要！|Bù kěyǐ, sùdù tài kuài hěn wēixiǎn. Ānquán zuì zhòngyào!|Tidak bisa, terlalu cepat itu berbahaya. Keselamatan paling penting!
A|您说得对。还有多远？|Nín shuō de duì. Hái yǒu duō yuǎn?|Anda benar. Masih berapa jauh?
B|过了桥，再往右转，就是机场了。|Guò le qiáo, zài wǎng yòu zhuǎn, jiù shì jīchǎng le.|Lewat jembatan, lalu belok kanan, sudah bandara.` }
    ],
    reading: { title: '去爷爷家', id: 'Ke rumah kakek', lines: `
上个周末，我们一家人开车去爷爷家。|Shàng ge zhōumò, wǒmen yì jiā rén kāi chē qù yéye jiā.|Akhir pekan lalu kami sekeluarga naik mobil ke rumah kakek.
爷爷家离我们很远，距离差不多两百公里。|Yéye jiā lí wǒmen hěn yuǎn, jùlí chàbuduō liǎngbǎi gōnglǐ.|Rumah kakek jauh dari kami, jaraknya kurang lebih dua ratus kilometer.
早上七点我们就出发了，高速公路上车不多，速度很快。|Zǎoshang qī diǎn wǒmen jiù chūfā le, gāosù gōnglù shang chē bù duō, sùdù hěn kuài.|Jam tujuh pagi kami sudah berangkat; di tol mobil tidak banyak, kami melaju cepat.
走了一半，父亲发现车快没油了，我们不得不去找加油站。|Zǒu le yíbàn, fùqīn fāxiàn chē kuài méi yóu le, wǒmen bùdébù qù zhǎo jiāyóuzhàn.|Di tengah jalan ayah menyadari bensin hampir habis, dan kami terpaksa mencari pom bensin.
后来我们走错了方向，一位警察及时告诉我们应该往左转。|Hòulái wǒmen zǒucuò le fāngxiàng, yí wèi jǐngchá jíshí gàosu wǒmen yīnggāi wǎng zuǒ zhuǎn.|Kemudian kami salah arah, dan untunglah seorang polisi memberi tahu bahwa kami harus belok kiri.
中午十二点我们终于到了，正好来得及吃午饭。|Zhōngwǔ shí'èr diǎn wǒmen zhōngyú dào le, zhènghǎo láidejí chī wǔfàn.|Jam dua belas siang kami akhirnya tiba, pas masih sempat makan siang.
爷爷说：“慢一点儿没关系，安全到家最重要。”|Yéye shuō: "Màn yìdiǎnr méi guānxi, ānquán dào jiā zuì zhòngyào."|Kata kakek: “Lambat sedikit tidak apa-apa, yang penting tiba dengan selamat.”`,
      qs: [
        ['爷爷家离他们多远？', '差不多两百公里', '差不多二十公里', '十二公里', '七公里', 'Teks: 距离差不多两百公里. Angka 七 dan 十二 adalah jam.'],
        ['他们为什么去找加油站？', '车快没油了', '车坏了', '想买午饭', '走错了方向', 'Teks: 父亲发现车快没油了.'],
        ['谁告诉他们应该往左转？', '警察', '爷爷', '父亲', '加油站的师傅', 'Teks: 一位警察及时告诉我们应该往左转.']
      ] },
    note: `<p><b>师傅</b> adalah sapaan sopan untuk sopir, tukang, atau teknisi. Nomor darurat di Tiongkok: polisi <b>110</b>, kecelakaan lalu lintas <b>122</b>, ambulans <b>120</b>. Kendaraan di Tiongkok daratan berjalan di sisi <b>kanan</b>, kebalikan dari Indonesia, jadi hati-hati saat menyeberang.</p>
<p><b>Tiga “tepat waktu”:</b> 准时 = tidak terlambat, 按时 = sesuai jadwal, <b>及时</b> = datang tepat ketika dibutuhkan (警察来得很及时). Kata 油 (yóu) = minyak, bensin.</p>`
  },
  {
    id: '4-10', title: 'Bepergian ke luar negeri', zh: '当飞机降落的时候……',
    goals: ['Mengurus visa, tiket dan penerbangan', 'Bicara tentang tempat terkenal dan pemandangan', 'Memakai 当…的时候, 顺便 dan 提前'],
    words: `
旅行|lǚxíng|bepergian, berwisata|4|🧳
导游|dǎoyóu|pemandu wisata|4|🚩
航班|hángbān|penerbangan|4|🛫
登机牌|dēngjīpái|kartu naik pesawat|4|🎫
降落|jiàngluò|mendarat|4|🛬
签证|qiānzhèng|visa|4
大使馆|dàshǐguǎn|kedutaan besar|4|🏛️
长城|Chángchéng|Tembok Besar|4|🧱
长江|Cháng Jiāng|Sungai Yangtze|4
参观|cānguān|mengunjungi, melihat-lihat (tempat)|4
景色|jǐngsè|pemandangan|4|🏞️
美丽|měilì|indah|4
海洋|hǎiyáng|lautan|4|🌊
民族|mínzú|suku bangsa|4
亚洲|Yàzhōu|Asia|4|🌏
国际|guójì|internasional|4
国籍|guójí|kewarganegaraan|4
首都|shǒudū|ibu kota|4
著名|zhùmíng|terkenal, ternama|4
到处|dàochù|di mana-mana|4
顺便|shùnbiàn|sekalian|4
提前|tíqián|lebih awal, sebelum waktunya|4
放暑假|fàng shǔjià|libur musim panas|4|🏖️
寒假|hánjià|libur musim dingin|4|⛄
当|dāng|ketika; menjadi (profesi)|4`,
    grammar: [
      { t: 'Ketika …: 当 … 的时候', zh: '当……的时候', p: '<span class="pattern">当 + kejadian + 的时候, …</span>. Lebih resmi daripada …的时候 saja. <b>当</b> juga berarti “menjadi (profesi)”: 当老师.',
        ex: `当飞机降落的时候，请不要站起来。|Dāng fēijī jiàngluò de shíhou, qǐng bú yào zhàn qǐlai.|Ketika pesawat mendarat, mohon jangan berdiri.
当我第一次看到长城的时候，我非常感动。|Dāng wǒ dì yī cì kàndào Chángchéng de shíhou, wǒ fēicháng gǎndòng.|Ketika pertama kali melihat Tembok Besar, saya sangat terharu.
她想当导游。|Tā xiǎng dāng dǎoyóu.|Dia ingin menjadi pemandu wisata.` },
      { t: 'Sekalian: 顺便', zh: '顺便', p: 'Melakukan hal kedua karena kebetulan searah atau sambil lalu. Letaknya sebelum kata kerja kedua.',
        ex: `我去北京出差，顺便参观了长城。|Wǒ qù Běijīng chū chāi, shùnbiàn cānguān le Chángchéng.|Saya dinas ke Beijing dan sekalian mengunjungi Tembok Besar.
你去超市的时候，顺便帮我买点儿水果吧。|Nǐ qù chāoshì de shíhou, shùnbiàn bāng wǒ mǎi diǎnr shuǐguǒ ba.|Waktu kamu ke supermarket, sekalian belikan saya buah ya.` },
      { t: 'Lebih awal: 提前 + lama waktu', zh: '提前', p: '<span class="pattern">提前 + lama waktu + kata kerja</span>. Lawannya 推迟 (menunda).',
        ex: `坐国际航班，最好提前三个小时到机场。|Zuò guójì hángbān, zuìhǎo tíqián sān ge xiǎoshí dào jīchǎng.|Untuk penerbangan internasional, sebaiknya tiba di bandara tiga jam lebih awal.
我们提前完成了任务。|Wǒmen tíqián wánchéng le rènwu.|Kami menyelesaikan tugas lebih awal.` },
      { t: 'Di mana-mana: 到处都 …', zh: '到处', p: '到处 hampir selalu diikuti 都: <span class="pattern">(tempat) + 到处都是 + benda</span>.',
        ex: `放暑假的时候，长城上到处都是人。|Fàng shǔjià de shíhou, Chángchéng shang dàochù dōu shì rén.|Saat libur musim panas, di Tembok Besar orang ada di mana-mana.
春天，公园里到处都是花。|Chūntiān, gōngyuán li dàochù dōu shì huā.|Di musim semi, bunga ada di mana-mana di taman.` },
      { t: '旅行 / 参观: mana yang punya objek?', zh: '旅行 · 参观', p: '<b>旅行</b> tidak punya objek tempat: 去中国旅行, bukan 旅行中国. <b>参观</b> langsung diikuti tempat (museum, sekolah, pabrik), bukan orang.',
        ex: `我寒假想去亚洲别的国家旅行。|Wǒ hánjià xiǎng qù Yàzhōu biéde guójiā lǚxíng.|Libur musim dingin saya ingin bepergian ke negara lain di Asia.
我们参观了首都一家著名的公司。|Wǒmen cānguān le shǒudū yì jiā zhùmíng de gōngsī.|Kami mengunjungi sebuah perusahaan ternama di ibu kota.` }
    ],
    dialogs: [
      { title: 'Di kedutaan besar', lines: `
A|您好，这儿是中国大使馆吗？我想办签证。|Nín hǎo, zhèr shì Zhōngguó dàshǐguǎn ma? Wǒ xiǎng bàn qiānzhèng.|Halo, apakah ini Kedutaan Besar Tiongkok? Saya mau mengurus visa.
B|是的。请先填一下这张表格。您的国籍是？|Shì de. Qǐng xiān tián yíxià zhè zhāng biǎogé. Nín de guójí shì?|Betul. Silakan isi formulir ini dulu. Kewarganegaraan Anda?
A|印尼。我寒假想去中国旅行。|Yìnní. Wǒ hánjià xiǎng qù Zhōngguó lǚxíng.|Indonesia. Saya ingin berwisata ke Tiongkok saat libur musim dingin.
B|您打算去哪些地方？|Nín dǎsuàn qù nǎxiē dìfang?|Anda berencana ke mana saja?
A|先去首都北京参观长城，然后坐船看看长江的景色。|Xiān qù shǒudū Běijīng cānguān Chángchéng, ránhòu zuò chuán kànkan Cháng Jiāng de jǐngsè.|Pertama ke ibu kota Beijing mengunjungi Tembok Besar, lalu naik kapal melihat pemandangan Sungai Yangtze.
B|有导游吗？|Yǒu dǎoyóu ma?|Ada pemandu wisata?
A|有，是朋友介绍的。签证什么时候能拿到？|Yǒu, shì péngyou jièshào de. Qiānzhèng shénme shíhou néng nádào?|Ada, dikenalkan oleh teman. Kapan visanya bisa diambil?
B|四天以后。最好提前看看国际航班的价格。|Sì tiān yǐhòu. Zuìhǎo tíqián kànkan guójì hángbān de jiàgé.|Empat hari lagi. Sebaiknya lihat harga penerbangan internasional lebih awal.` }
    ],
    reading: { title: '李月去云南', id: 'Li Yue ke Yunnan', lines: `
李月最喜欢旅行，每次放暑假都要去一个新地方。|Lǐ Yuè zuì xǐhuan lǚxíng, měi cì fàng shǔjià dōu yào qù yí ge xīn dìfang.|Li Yue paling suka bepergian, setiap libur musim panas dia pergi ke tempat baru.
今年她去了中国的云南。|Jīnnián tā qù le Zhōngguó de Yúnnán.|Tahun ini dia pergi ke Yunnan di Tiongkok.
当飞机降落的时候，她看到到处都是山和树，景色十分美丽。|Dāng fēijī jiàngluò de shíhou, tā kàndào dàochù dōu shì shān hé shù, jǐngsè shífēn měilì.|Ketika pesawat mendarat, dia melihat gunung dan pohon di mana-mana, pemandangannya sangat indah.
导游告诉她，云南有二十多个民族，每个民族都有自己的文化和节日。|Dǎoyóu gàosu tā, Yúnnán yǒu èrshí duō ge mínzú, měi ge mínzú dōu yǒu zìjǐ de wénhuà hé jiérì.|Pemandu wisata memberitahunya bahwa Yunnan punya dua puluh lebih suku bangsa, masing-masing dengan budaya dan hari raya sendiri.
云南离海洋很远，但是长江从这儿经过。|Yúnnán lí hǎiyáng hěn yuǎn, dànshì Cháng Jiāng cóng zhèr jīngguò.|Yunnan jauh dari laut, tetapi Sungai Yangtze melewatinya.
回家那天，她提前两个小时到了机场，很快就拿到了登机牌。|Huí jiā nà tiān, tā tíqián liǎng ge xiǎoshí dào le jīchǎng, hěn kuài jiù nádào le dēngjīpái.|Pada hari pulang, dia tiba di bandara dua jam lebih awal dan cepat mendapat kartu naik pesawat.
她还顺便在机场给朋友们买了礼物。|Tā hái shùnbiàn zài jīchǎng gěi péngyoumen mǎi le lǐwù.|Dia juga sekalian membeli oleh-oleh untuk teman-temannya di bandara.`,
      qs: [
        ['李月什么时候去旅行？', '放暑假的时候', '放寒假的时候', '周末', '出差的时候', 'Teks: 每次放暑假都要去一个新地方.'],
        ['导游说云南有什么？', '二十多个民族', '美丽的海洋', '著名的大使馆', '国际公司', 'Teks: 云南有二十多个民族.'],
        ['她为什么很快就拿到了登机牌？', '她提前到了机场', '导游帮了她', '机场里没有人', '她没有带礼物', 'Teks: 她提前两个小时到了机场.']
      ] },
    note: `<p><b>长城</b> bukan satu tembok, melainkan banyak tembok dari berbagai dinasti; menurut survei resmi 2012, panjang seluruhnya sekitar 21.196 km. <b>长江</b> (±6.300 km) adalah sungai terpanjang di Asia dan ketiga di dunia. Tiongkok mengakui <b>56 民族</b>.</p>
<p><b>办</b> (bàn) = mengurus: 办签证, 办护照. <b>有名 vs 著名:</b> artinya sama; 著名 lebih resmi dan biasanya dipakai untuk pujian.</p>`
  },
  {
    id: '4-11', title: 'Menyewa rumah', zh: '我是来看房子的',
    goals: ['Mencari dan menyewa tempat tinggal', 'Menyebut bagian rumah dan lokasinya', 'Memakai 弄 + hasil, 把, dan kalimat keberadaan …着…'],
    words: `
租|zū|menyewa|4|🔑
房东|fángdōng|pemilik rumah sewa|4
家具|jiājù|perabot|4|🪑
沙发|shāfā|sofa|4|🛋️
客厅|kètīng|ruang tamu|4
厨房|chúfáng|dapur|4|🍳
卫生间|wèishēngjiān|kamar mandi|4|🚿
厕所|cèsuǒ|WC, toilet|4|🚽
窗户|chuānghu|jendela|4|🪟
地址|dìzhǐ|alamat|4|📍
地点|dìdiǎn|lokasi, tempat acara|4
入口|rùkǒu|pintu masuk|4
对面|duìmiàn|seberang, di depan|4
周围|zhōuwéi|sekitar, sekeliling|4
郊区|jiāoqū|pinggiran kota|4|🏘️
底|dǐ|dasar; akhir (bulan, tahun)|4
座|zuò|(satuan: gedung, gunung, jembatan)|4
迷路|mí lù|tersesat|4
收拾|shōushi|membereskan|4|🧹
整理|zhěnglǐ|menata, merapikan|4|🗂️
脏|zāng|kotor|4
乱|luàn|berantakan|4
弄|nòng|membuat (jadi …), mengerjakan|4
修理|xiūlǐ|memperbaiki, mereparasi|4|🔧
挂|guà|menggantung|4|🖼️
敲|qiāo|mengetuk|4|🚪
响|xiǎng|berbunyi|4|🔔`,
    grammar: [
      { t: 'Membuat jadi …: 弄 + hasil', zh: '弄脏 · 弄乱 · 弄坏', p: '<b>弄</b> adalah kata kerja serbaguna. Hampir selalu diikuti hasil dan sering bersama 把: <span class="pattern">把 + benda + 弄 + 脏/乱/坏 + 了</span>.',
        ex: `孩子把沙发弄脏了。|Háizi bǎ shāfā nòngzāng le.|Anak itu membuat sofa jadi kotor.
别把我的东西弄乱。|Bié bǎ wǒ de dōngxi nòngluàn.|Jangan buat barang-barang saya berantakan.
谁把窗户弄坏了？|Shéi bǎ chuānghu nònghuài le?|Siapa yang merusak jendela?` },
      { t: 'Membereskan: 收拾 vs 整理', zh: '收拾 · 整理', p: '<b>收拾</b> = membereskan yang kotor atau berantakan (收拾房间). <b>整理</b> = menata supaya teratur (整理书, 整理材料).',
        ex: `请把厨房收拾干净。|Qǐng bǎ chúfáng shōushi gānjìng.|Tolong bereskan dapur sampai bersih.
她把家具和书都整理好了。|Tā bǎ jiājù hé shū dōu zhěnglǐ hǎo le.|Dia sudah menata semua perabot dan buku.
我去打扫厕所，你收拾客厅吧。|Wǒ qù dǎsǎo cèsuǒ, nǐ shōushi kètīng ba.|Saya membersihkan toilet, kamu bereskan ruang tamu ya.` },
      { t: 'Ada apa di mana: tempat + kata kerja + 着 + benda', zh: '……着……', p: 'Menggambarkan keadaan suatu tempat: <span class="pattern">tempat + 挂/放/站/坐 + 着 + jumlah + benda</span>.',
        ex: `客厅里挂着一张照片。|Kètīng li guà zhe yì zhāng zhàopiàn.|Di ruang tamu tergantung sebuah foto.
窗户下面放着一个沙发。|Chuānghu xiàmiàn fàng zhe yí ge shāfā.|Di bawah jendela ada sebuah sofa.
入口那儿站着一个警察。|Rùkǒu nàr zhàn zhe yí ge jǐngchá.|Di pintu masuk berdiri seorang polisi.` },
      { t: 'Lokasi: 对面, 周围; akhir waktu: 底', zh: '对面 · 周围 · 底', p: '<span class="pattern">A 在 B (的) 对面 / 周围</span>. <b>座</b> adalah satuan untuk benda besar yang tidak berpindah. <b>底</b>: 月底 akhir bulan, 年底 akhir tahun.',
        ex: `聚会的地点在那座楼的对面。|Jùhuì de dìdiǎn zài nà zuò lóu de duìmiàn.|Lokasi acaranya di seberang gedung itu.
学校周围很安静。|Xuéxiào zhōuwéi hěn ānjìng.|Sekitar sekolah sangat tenang.
房东让我月底付款。|Fángdōng ràng wǒ yuèdǐ fù kuǎn.|Pemilik rumah menyuruh saya membayar di akhir bulan.` },
      { t: 'Ada yang …: 有人 + kata kerja', zh: '有人', p: '<b>有人</b> = seseorang yang tidak diketahui. Kebalikannya <b>没有人</b>.',
        ex: `有人在敲门。|Yǒu rén zài qiāo mén.|Ada yang mengetuk pintu.
手机响了三次，没有人接。|Shǒujī xiǎng le sān cì, méiyǒu rén jiē.|Ponselnya berbunyi tiga kali, tidak ada yang mengangkat.` }
    ],
    dialogs: [
      { title: 'Melihat rumah sewa', lines: `
A|您好，我是来看房子的。您是房东吗？|Nín hǎo, wǒ shì lái kàn fángzi de. Nín shì fángdōng ma?|Halo, saya datang untuk melihat rumah. Anda pemiliknya?
B|是的，请进。这是客厅，沙发和别的家具都是新的。|Shì de, qǐng jìn. Zhè shì kètīng, shāfā hé biéde jiājù dōu shì xīn de.|Ya, silakan masuk. Ini ruang tamu, sofa dan perabot lainnya semua baru.
A|厨房和卫生间在哪儿？|Chúfáng hé wèishēngjiān zài nǎr?|Dapur dan kamar mandinya di mana?
B|厨房在左边，卫生间在厨房对面。|Chúfáng zài zuǒbian, wèishēngjiān zài chúfáng duìmiàn.|Dapur di kiri, kamar mandi di seberang dapur.
A|周围安静吗？|Zhōuwéi ānjìng ma?|Sekitarnya tenang?
B|很安静，窗户外面就是公园。地铁站的入口也很近。|Hěn ānjìng, chuānghu wàimiàn jiù shì gōngyuán. Dìtiě zhàn de rùkǒu yě hěn jìn.|Tenang sekali, di luar jendela langsung taman. Pintu masuk stasiun kereta bawah tanah juga dekat.
A|东西坏了，谁修理？|Dōngxi huài le, shéi xiūlǐ?|Kalau ada yang rusak, siapa yang memperbaiki?
B|给我打电话，我来修理。一个月三千块。|Gěi wǒ dǎ diànhuà, wǒ lái xiūlǐ. Yí ge yuè sānqiān kuài.|Telepon saya, saya yang memperbaiki. Sebulan tiga ribu yuan.
A|好，我租了！我月底就搬过来。|Hǎo, wǒ zū le! Wǒ yuèdǐ jiù bān guòlai.|Baik, saya sewa! Akhir bulan saya pindah ke sini.` }
    ],
    reading: { title: '搬家那天', id: 'Hari pindahan', lines: `
上个月，安迪在郊区租了一个房子。|Shàng ge yuè, Āndí zài jiāoqū zū le yí ge fángzi.|Bulan lalu Andi menyewa rumah di pinggiran kota.
那儿的房子便宜，周围的环境也很好，但是离公司有点儿远。|Nàr de fángzi piányi, zhōuwéi de huánjìng yě hěn hǎo, dànshì lí gōngsī yǒudiǎnr yuǎn.|Rumah di sana murah dan lingkungannya bagus, tetapi agak jauh dari kantor.
搬家那天，客厅里到处都是东西，又脏又乱。|Bān jiā nà tiān, kètīng li dàochù dōu shì dōngxi, yòu zāng yòu luàn.|Pada hari pindahan, barang ada di mana-mana di ruang tamu, kotor dan berantakan.
他先收拾厨房，再整理书和衣服，忙了一天。|Tā xiān shōushi chúfáng, zài zhěnglǐ shū hé yīfu, máng le yì tiān.|Dia membereskan dapur dulu, lalu menata buku dan baju, sibuk seharian.
晚上九点，有人敲门，是李月来了。|Wǎnshang jiǔ diǎn, yǒu rén qiāo mén, shì Lǐ Yuè lái le.|Jam sembilan malam ada yang mengetuk pintu; Li Yue yang datang.
她笑着说：“你给我的地址不对，我迷路了，敲了三个邻居的门！”|Tā xiào zhe shuō: "Nǐ gěi wǒ de dìzhǐ bú duì, wǒ mí lù le, qiāo le sān ge línjū de mén!"|Dia berkata sambil tertawa: “Alamat yang kamu berikan salah, saya tersesat dan mengetuk pintu tiga tetangga!”
李月送给他一张画，现在那张画就挂在沙发上面。|Lǐ Yuè sònggěi tā yì zhāng huà, xiànzài nà zhāng huà jiù guà zài shāfā shàngmiàn.|Li Yue memberinya sebuah lukisan, dan sekarang lukisan itu tergantung di atas sofa.`,
      qs: [
        ['安迪租的房子怎么样？', '便宜，环境好', '离公司很近', '很贵，但是很大', '周围很乱', 'Teks: 那儿的房子便宜，周围的环境也很好. Yang berantakan hanya ruang tamunya.'],
        ['李月为什么敲了邻居的门？', '安迪给的地址不对', '她认识那些邻居', '安迪不在家', '她想租房子', 'Teks: 你给我的地址不对，我迷路了.'],
        ['李月送给安迪什么？', '一张画', '一个沙发', '一本书', '一件衣服', 'Teks: 李月送给他一张画.']
      ] },
    note: `<p><b>Tiga kata untuk toilet:</b> 洗手间 paling sopan, 卫生间 = kamar mandi (di rumah atau hotel), 厕所 paling langsung dan lazim di papan 公共厕所 (toilet umum).</p>
<p><b>Alamat ditulis dari besar ke kecil:</b> kota → distrik → jalan → nomor gedung → nomor unit. Saat menyewa di Tiongkok kamu mungkin mendengar <b>押一付三</b> (yā yī fù sān): deposit satu bulan, bayar di muka tiga bulan. <b>房子</b> (fángzi) = rumah sebagai bangunan; 家 = rumah sebagai tempat tinggal keluarga.</p>`
  },
  {
    id: '4-12', title: 'Internet dan kabar', zh: '别随便告诉别人密码',
    goals: ['Bicara tentang internet, pesan dan surat', 'Waspada terhadap penipuan', 'Memakai 连…也/都, 要是…就, 是否 dan 使'],
    words: `
互联网|hùliánwǎng|internet|4|🌐
网站|wǎngzhàn|situs web|4
信息|xìnxī|informasi, data|4|ℹ️
短信|duǎnxìn|SMS, pesan singkat|4|💬
号码|hàomǎ|nomor|4|🔢
密码|mìmǎ|kata sandi|4|🔐
占线|zhànxiàn|sedang sibuk (telepon)|4
邮局|yóujú|kantor pos|4|🏤
信封|xìnfēng|amplop|4|✉️
寄|jì|mengirim (lewat pos)|4|📮
广告|guǎnggào|iklan|4
广播|guǎngbō|siaran radio|4|📻
消息|xiāoxi|kabar, pesan|4
台|tái|(satuan mesin); stasiun siaran|4
使用|shǐyòng|menggunakan|4
使|shǐ|membuat, menyebabkan (tulisan)|4
随便|suíbiàn|terserah, sembarangan|4
骗|piàn|menipu|4
猜|cāi|menebak|4|🤔
连|lián|bahkan (连 … 也/都)|4
是否|shìfǒu|apakah (tulisan)|4
要是|yàoshi|kalau (percakapan)|4
呀|ya|(partikel seru, seperti 啊)|4
垃圾桶|lājītǒng|tempat sampah|4|🗑️
钥匙|yàoshi|kunci|4|🔑`,
    grammar: [
      { t: 'Bahkan …: 连 … 也/都 …', zh: '连……也/都……', p: 'Menonjolkan contoh yang paling ekstrem: <span class="pattern">(subjek) + 连 + contoh + 也/都 + kata kerja</span>.',
        ex: `他连自己的手机号码都忘记了。|Tā lián zìjǐ de shǒujī hàomǎ dōu wàngjì le.|Bahkan nomor ponselnya sendiri dia lupa.
爷爷连短信也不会发。|Yéye lián duǎnxìn yě bú huì fā.|Mengirim SMS pun kakek tidak bisa.` },
      { t: 'Kalau … maka …: 要是 … 就 …', zh: '要是……就……', p: 'Sama dengan 如果…就…, tetapi lebih lisan.',
        ex: `要是电话占线，就给我发短信吧。|Yàoshi diànhuà zhànxiàn, jiù gěi wǒ fā duǎnxìn ba.|Kalau teleponnya sibuk, kirimi saya SMS saja.
要是找不到钥匙，就看看垃圾桶里有没有。|Yàoshi zhǎobudào yàoshi, jiù kànkan lājītǒng li yǒu méiyǒu.|Kalau kuncinya tidak ketemu, coba lihat di tempat sampah ada atau tidak.` },
      { t: 'Apakah (resmi): 是否', zh: '是否', p: 'Sama dengan pola 是不是 atau V不V, dipakai dalam tulisan. Tidak bersama 吗.',
        ex: `请检查一下信封上是否有地址。|Qǐng jiǎnchá yíxià xìnfēng shang shìfǒu yǒu dìzhǐ.|Tolong periksa apakah ada alamat di amplop.
他是否同意，我还不知道。|Tā shìfǒu tóngyì, wǒ hái bù zhīdào.|Apakah dia setuju, saya belum tahu.` },
      { t: 'Membuat, menyebabkan: 使 vs 让', zh: '使', p: '<b>使</b> hanya untuk “menyebabkan suatu keadaan” dan terasa tertulis. <b>让</b> bisa juga berarti “menyuruh”: 老师<b>让</b>我写, bukan 使.',
        ex: `互联网使我们的生活更方便。|Hùliánwǎng shǐ wǒmen de shēnghuó gèng fāngbiàn.|Internet membuat hidup kita lebih praktis.
这个消息使大家很高兴。|Zhège xiāoxi shǐ dàjiā hěn gāoxìng.|Kabar ini membuat semua orang senang.` },
      { t: 'Terserah, sembarangan: 随便', zh: '随便', p: 'Sebelum kata kerja: “bebas” (undangan) atau “sembarangan” (larangan). Sebagai jawaban: “terserah”.',
        ex: `别客气，随便坐。|Bié kèqi, suíbiàn zuò.|Jangan sungkan, duduk di mana saja.
别随便使用别人的电脑。|Bié suíbiàn shǐyòng biérén de diànnǎo.|Jangan sembarangan memakai komputer orang lain.` }
    ],
    dialogs: [
      { title: 'SMS yang mencurigakan', lines: `
A|你猜，谁给我发短信了？|Nǐ cāi, shéi gěi wǒ fā duǎnxìn le?|Tebak, siapa yang mengirimi saya SMS?
B|猜不到，快说呀！|Cāibudào, kuài shuō ya!|Tidak bisa menebak, cepat bilang!
A|一个网站！他们说要送给我一万块奖金。|Yí ge wǎngzhàn! Tāmen shuō yào sònggěi wǒ yí wàn kuài jiǎngjīn.|Sebuah situs web! Katanya mau memberi saya hadiah sepuluh ribu yuan.
B|你相信呀？这一定是骗人的。|Nǐ xiāngxìn ya? Zhè yídìng shì piàn rén de.|Kamu percaya? Itu pasti penipuan.
A|但是他们连我的名字都知道。|Dànshì tāmen lián wǒ de míngzi dōu zhīdào.|Tetapi mereka bahkan tahu nama saya.
B|你是不是在广告上随便写过自己的信息？|Nǐ shì bu shì zài guǎnggào shang suíbiàn xiě guo zìjǐ de xìnxī?|Kamu pernah sembarangan mengisi datamu di iklan?
A|写过。他们还想知道我的银行卡密码。|Xiě guo. Tāmen hái xiǎng zhīdào wǒ de yínhángkǎ mìmǎ.|Pernah. Mereka juga ingin tahu PIN kartu bank saya.
B|千万别说！要是说了，你的钱就没了。|Qiānwàn bié shuō! Yàoshi shuō le, nǐ de qián jiù méi le.|Jangan sampai bilang! Kalau kamu bilang, uangmu hilang.
A|谢谢你及时提醒我！|Xièxie nǐ jíshí tíxǐng wǒ!|Terima kasih sudah mengingatkan saya tepat waktu!` }
    ],
    reading: { title: '奶奶上网', id: 'Nenek berinternet', lines: `
以前，奶奶总是去邮局给我们寄信。|Yǐqián, nǎinai zǒngshì qù yóujú gěi wǒmen jì xìn.|Dulu nenek selalu pergi ke kantor pos untuk mengirimi kami surat.
她把信放进信封，写上地址，一个星期以后我们才能收到。|Tā bǎ xìn fàngjìn xìnfēng, xiěshàng dìzhǐ, yí ge xīngqī yǐhòu wǒmen cái néng shōudào.|Dia memasukkan surat ke amplop, menulis alamat, dan seminggu kemudian baru kami terima.
去年，父亲给她买了一台电脑，教她使用互联网。|Qùnián, fùqīn gěi tā mǎi le yì tái diànnǎo, jiāo tā shǐyòng hùliánwǎng.|Tahun lalu ayah membelikannya sebuah komputer dan mengajarinya memakai internet.
开始的时候，她连怎么开电脑都不知道，密码也常常忘记。|Kāishǐ de shíhou, tā lián zěnme kāi diànnǎo dōu bù zhīdào, mìmǎ yě chángcháng wàngjì.|Awalnya dia bahkan tidak tahu cara menyalakan komputer, dan sering lupa kata sandi.
现在她每天上网看新闻、听广播，还会给我发消息。|Xiànzài tā měi tiān shàng wǎng kàn xīnwén, tīng guǎngbō, hái huì gěi wǒ fā xiāoxi.|Sekarang setiap hari dia membaca berita dan mendengarkan radio di internet, dan bisa mengirimi saya pesan.
昨天她问我：“你猜我在哪儿？”还发来一张照片。|Zuótiān tā wèn wǒ: "Nǐ cāi wǒ zài nǎr?" Hái fālai yì zhāng zhàopiàn.|Kemarin dia bertanya: “Tebak nenek di mana?” dan mengirim sebuah foto.
她正在公园里跟朋友们跳舞呢！|Tā zhèngzài gōngyuán li gēn péngyoumen tiào wǔ ne!|Dia sedang menari bersama teman-temannya di taman!`,
      qs: [
        ['以前奶奶怎么跟家人联系？', '去邮局寄信', '发短信', '打电话', '上网发消息', 'Teks: 以前，奶奶总是去邮局给我们寄信.'],
        ['谁教奶奶使用互联网？', '父亲', '“我”', '她的朋友们', '邮局的人', 'Teks: 父亲给她买了一台电脑，教她使用互联网.'],
        ['昨天奶奶在做什么？', '在公园跳舞', '在家听广播', '在邮局寄信', '在商店买电脑', 'Teks: 她正在公园里跟朋友们跳舞呢！']
      ] },
    note: `<p><b>Bunyinya sama:</b> 要是 (kalau) dan 钥匙 (kunci) sama-sama dibaca <b>yàoshi</b>. Dalam soal menyimak, artinya hanya bisa ditebak dari konteks.</p>
<p>Sehari-hari orang Tiongkok mengobrol lewat <b>微信</b> (Wēixìn, WeChat); 短信 kini lebih banyak untuk kode verifikasi dan pemberitahuan. Kata <b>占线</b> dan <b>邮局</b> tetap sering muncul di soal HSK 4. <b>台</b> dipakai untuk mesin: 一台电脑, 一台空调; juga untuk stasiun: 电视台.</p>`
  },
  {
    id: '4-13', title: 'Belajar bahasa', zh: '请再读一遍',
    goals: ['Bicara tentang cara belajar bahasa', 'Membedakan 正确, 准确 dan 标准', 'Memakai 遍, 重新 dan 把 A 翻译成 B'],
    words: `
语言|yǔyán|bahasa|4|🗣️
语法|yǔfǎ|tata bahasa|4
词语|cíyǔ|kata, ungkapan|4
阅读|yuèdú|membaca (dengan pemahaman)|4|📖
流利|liúlì|lancar, fasih|4
翻译|fānyì|menerjemahkan; penerjemah|4
预习|yùxí|mempelajari sebelum kelas|4
填空|tiánkòng|mengisi bagian kosong|4|✏️
基础|jīchǔ|dasar, fondasi|4
积累|jīlěi|mengumpulkan sedikit demi sedikit|4
复杂|fùzá|rumit|4
正确|zhèngquè|benar, betul|4|✅
错误|cuòwù|kesalahan; salah|4|❌
准确|zhǔnquè|akurat, tepat|4
标准|biāozhǔn|standar, baku|4
篇|piān|(satuan tulisan)|4
页|yè|halaman|4|📄
遍|biàn|kali (dari awal sampai akhir)|4
橡皮|xiàngpí|penghapus|4
数字|shùzì|angka|4|🔢
顺序|shùnxù|urutan|4
知识|zhīshi|pengetahuan|4|🧠
对话|duìhuà|percakapan, dialog|4|💬
学期|xuéqī|semester|4
重新|chóngxīn|mengulang dari awal, lagi|4`,
    grammar: [
      { t: 'Kali: 遍 vs 次', zh: '遍 · 次', p: '<b>遍</b> menekankan proses utuh dari awal sampai akhir (membaca, mendengar, menulis). <b>次</b> hanya menghitung kejadian.',
        ex: `请再读一遍。|Qǐng zài dú yí biàn.|Tolong baca sekali lagi dari awal.
这段对话我听了三遍。|Zhè duàn duìhuà wǒ tīng le sān biàn.|Percakapan ini saya dengarkan tiga kali.
这篇故事我读了两遍才明白。|Zhè piān gùshi wǒ dú le liǎng biàn cái míngbai.|Cerita ini saya baca dua kali baru paham.` },
      { t: 'Dari awal lagi: 重新 + kata kerja', zh: '重新', p: 'Mengulang karena yang pertama kurang baik atau sudah lama. Ingat: di sini 重 dibaca <b>chóng</b>, bukan zhòng.',
        ex: `这个句子错了，请重新写。|Zhège jùzi cuò le, qǐng chóngxīn xiě.|Kalimat ini salah, tolong tulis ulang.
我想重新开始学汉语。|Wǒ xiǎng chóngxīn kāishǐ xué Hànyǔ.|Saya ingin mulai belajar bahasa Mandarin lagi dari awal.` },
      { t: 'Menjadi: 把 A + kata kerja + 成 + B', zh: '翻译成 · 写成', p: '<b>成</b> setelah kata kerja = “menjadi”: 翻译成, 写成, 看成, 换成.',
        ex: `请把这个句子翻译成汉语。|Qǐng bǎ zhège jùzi fānyì chéng Hànyǔ.|Tolong terjemahkan kalimat ini ke bahasa Mandarin.
他把“大”写成了“太”。|Tā bǎ "dà" xiěchéng le "tài".|Dia menulis “大” menjadi “太”.` },
      { t: 'Benar, tepat, baku: 正确 · 准确 · 标准', zh: '正确 · 准确 · 标准', p: '<b>正确</b> = benar (lawannya 错误). <b>准确</b> = tepat, tidak meleset. <b>标准</b> = sesuai standar, misalnya lafal.',
        ex: `哪个顺序是正确的？|Nǎge shùnxù shì zhèngquè de?|Urutan mana yang benar?
他翻译得很准确。|Tā fānyì de hěn zhǔnquè.|Terjemahannya akurat.
你的普通话很标准。|Nǐ de pǔtōnghuà hěn biāozhǔn.|Bahasa Mandarinmu baku sekali.` },
      { t: 'Bermanfaat bagi …: 对 … 有帮助', zh: '对……有帮助', p: '<span class="pattern">A 对 B (很) 有帮助</span> = A membantu B.',
        ex: `每天阅读对学习语言很有帮助。|Měi tiān yuèdú duì xuéxí yǔyán hěn yǒu bāngzhù.|Membaca setiap hari sangat membantu belajar bahasa.
预习对听课很有帮助。|Yùxí duì tīng kè hěn yǒu bāngzhù.|Belajar sebelum kelas sangat membantu saat mengikuti pelajaran.` }
    ],
    dialogs: [
      { title: 'Rahasia lancar berbahasa', lines: `
A|你的汉语说得真流利！学了几年了？|Nǐ de Hànyǔ shuō de zhēn liúlì! Xué le jǐ nián le?|Bahasa Mandarinmu lancar sekali! Sudah belajar berapa tahun?
B|两年。其实我的语法还有很多错误。|Liǎng nián. Qíshí wǒ de yǔfǎ hái yǒu hěn duō cuòwù.|Dua tahun. Sebenarnya tata bahasa saya masih banyak kesalahan.
A|你是怎么学的？|Nǐ shì zěnme xué de?|Bagaimana cara belajarmu?
B|我每天预习新词语，再听一段对话，至少听三遍。|Wǒ měi tiān yùxí xīn cíyǔ, zài tīng yí duàn duìhuà, zhìshǎo tīng sān biàn.|Setiap hari saya mempelajari kata baru dulu, lalu mendengarkan satu percakapan, setidaknya tiga kali.
A|我觉得填空最难，词语的顺序也常常弄错。|Wǒ juéde tiánkòng zuì nán, cíyǔ de shùnxù yě chángcháng nòngcuò.|Menurut saya soal isian paling sulit, urutan kata juga sering salah.
B|别着急，语言要慢慢积累。先打好基础，再看复杂的句子。|Bié zháojí, yǔyán yào mànmàn jīlěi. Xiān dǎhǎo jīchǔ, zài kàn fùzá de jùzi.|Jangan buru-buru, bahasa dikumpulkan pelan-pelan. Bangun dasarnya dulu, baru baca kalimat yang rumit.
A|你说得对。这个学期我要重新开始！|Nǐ shuō de duì. Zhège xuéqī wǒ yào chóngxīn kāishǐ!|Kamu benar. Semester ini saya mau mulai dari awal lagi!` }
    ],
    reading: { title: '我的汉语老师', id: 'Guru bahasa Mandarin saya', lines: `
我的汉语老师姓王，他会说四种语言，普通话非常标准。|Wǒ de Hànyǔ lǎoshī xìng Wáng, tā huì shuō sì zhǒng yǔyán, pǔtōnghuà fēicháng biāozhǔn.|Guru bahasa Mandarin saya bermarga Wang; dia bisa empat bahasa dan bahasa Mandarinnya sangat baku.
上课的时候，他的桌子上总是放着一本词典和一块橡皮。|Shàng kè de shíhou, tā de zhuōzi shang zǒngshì fàng zhe yì běn cídiǎn hé yí kuài xiàngpí.|Saat mengajar, di mejanya selalu ada sebuah kamus dan sebuah penghapus.
他说：“写错了没关系，重新写一遍就好了。”|Tā shuō: "Xiěcuò le méi guānxi, chóngxīn xiě yí biàn jiù hǎo le."|Katanya: “Salah tulis tidak apa-apa, tinggal ditulis ulang.”
每天上课以前，我们要预习两页书；下课以后，要阅读一篇小故事。|Měi tiān shàng kè yǐqián, wǒmen yào yùxí liǎng yè shū; xià kè yǐhòu, yào yuèdú yì piān xiǎo gùshi.|Setiap hari sebelum kelas kami harus mempelajari dua halaman buku; sesudah kelas, membaca satu cerita pendek.
我们也练习数字：他说一个电话号码，我们要准确地写下来。|Wǒmen yě liànxí shùzì: tā shuō yí ge diànhuà hàomǎ, wǒmen yào zhǔnquè de xiě xiàlai.|Kami juga berlatih angka: dia menyebut sebuah nomor telepon, kami harus menuliskannya dengan tepat.
一个学期以后，我积累了五百多个词语，能看懂很多复杂的句子了。|Yí ge xuéqī yǐhòu, wǒ jīlěi le wǔbǎi duō ge cíyǔ, néng kàndǒng hěn duō fùzá de jùzi le.|Setelah satu semester saya mengumpulkan lima ratus lebih kata dan bisa memahami banyak kalimat rumit.
王老师说，学习知识就像爬山，要一步一步地走。|Wáng lǎoshī shuō, xuéxí zhīshi jiù xiàng pá shān, yào yí bù yí bù de zǒu.|Kata Pak Wang, mempelajari pengetahuan itu seperti mendaki gunung, harus selangkah demi selangkah.`,
      qs: [
        ['学生写错了，王老师觉得怎么样？', '没关系，重新写', '很生气', '应该先翻译', '应该用词典', 'Teks: 写错了没关系，重新写一遍就好了.'],
        ['上课以前学生要做什么？', '预习两页书', '阅读一篇故事', '写电话号码', '积累五百个词语', 'Teks: 上课以前，我们要预习两页书. Membaca cerita dilakukan sesudah kelas.'],
        ['王老师觉得学习像什么？', '爬山', '打电话', '写故事', '跑步', 'Teks: 学习知识就像爬山.']
      ] },
    note: `<p><b>Peribahasa untuk pelajar:</b> 好记性不如烂笔头 (hǎo jìxing bùrú làn bǐtóu) = ingatan yang bagus kalah dari ujung pena yang usang. Artinya: catatlah!</p>
<p><b>Urutan kata</b> yang diuji di HSK 4 bagian menulis: <b>siapa + kapan + di mana + bagaimana + kata kerja + objek</b>. Contoh: 他 | 昨天 | 在学校 | 认真地 | 写 | 作业.</p>`
  },
  {
    id: '4-14', title: 'Kuliah dan keberhasilan', zh: '只要坚持，就会成功',
    goals: ['Bicara tentang kuliah, gelar dan penelitian', 'Memberi semangat setelah kegagalan', 'Memakai 只要…就, 通过 dan 得 (děi)'],
    words: `
教授|jiàoshòu|profesor|4|🧑‍🏫
教育|jiàoyù|pendidikan|4
硕士|shuòshì|magister (S2)|4|🎓
博士|bóshì|doktor (S3)|4
毕业|bì yè|lulus, tamat|4|🎓
申请|shēnqǐng|mengajukan permohonan|4
研究|yánjiū|meneliti; penelitian|4|🔬
科学|kēxué|ilmu pengetahuan; ilmiah|4|🧪
报名|bào míng|mendaftar|4|📝
成功|chénggōng|berhasil; sukses|4|🏆
失败|shībài|gagal; kegagalan|4
获得|huòdé|memperoleh|4
目的|mùdì|tujuan|4|🎯
方法|fāngfǎ|metode, cara|4
解释|jiěshì|menjelaskan (arti, alasan)|4
说明|shuōmíng|menerangkan; menunjukkan bahwa|4
详细|xiángxì|terperinci|4
批评|pīpíng|mengkritik, menegur|4
表扬|biǎoyáng|memuji (secara terbuka)|4|👏
鼓励|gǔlì|menyemangati|4|💪
笑话|xiàohua|lelucon|4|😂
严格|yángé|ketat, tegas|4
通过|tōngguò|lulus; melalui|4
只要|zhǐyào|asalkan|4
得|děi|harus (percakapan)|4`,
    grammar: [
      { t: 'Asalkan … pasti …: 只要 … 就 …', zh: '只要……就……', p: 'Syarat yang <i>cukup</i>: jika itu terpenuhi, hasilnya terjadi. Bandingkan <b>只有…才…</b>: syarat <i>mutlak</i>, tanpa itu tidak mungkin.',
        ex: `只要坚持，就会成功。|Zhǐyào jiānchí, jiù huì chénggōng.|Asalkan bertahan, pasti berhasil.
只要通过考试，你就能毕业。|Zhǐyào tōngguò kǎoshì, nǐ jiù néng bì yè.|Asalkan lulus ujian, kamu bisa tamat.` },
      { t: 'Melalui / lulus: 通过', zh: '通过', p: 'Sebagai preposisi: “melalui (cara)”. Sebagai kata kerja: “lulus (ujian)” atau “melewati”.',
        ex: `通过阅读，我学到了很多科学知识。|Tōngguò yuèdú, wǒ xuédào le hěn duō kēxué zhīshi.|Melalui membaca, saya mendapat banyak pengetahuan ilmiah.
他通过了硕士考试。|Tā tōngguò le shuòshì kǎoshì.|Dia lulus ujian magister.` },
      { t: 'Harus: 得 (děi) + kata kerja', zh: '得', p: 'Lebih lisan daripada 应该 atau 必须. “Tidak perlu” = <b>不用</b>, bukan 不得. Hanzi 得 punya tiga bacaan: <b>de</b> (说得好), <b>dé</b> (获得), <b>děi</b> (harus).',
        ex: `时间不早了，我得走了。|Shíjiān bù zǎo le, wǒ děi zǒu le.|Hari sudah larut, saya harus pergi.
报名得提前两个星期。|Bào míng děi tíqián liǎng ge xīngqī.|Pendaftaran harus dua minggu sebelumnya.` },
      { t: 'Menjelaskan: 解释 vs 说明', zh: '解释 · 说明', p: '<b>解释</b> = menjelaskan arti atau alasan. <b>说明</b> = menerangkan cara atau isi; juga “menunjukkan bahwa …”.',
        ex: `教授详细地解释了这个词语。|Jiàoshòu xiángxì de jiěshì le zhège cíyǔ.|Profesor menjelaskan kata ini secara terperinci.
请说明一下你的研究方法。|Qǐng shuōmíng yíxià nǐ de yánjiū fāngfǎ.|Tolong terangkan metode penelitianmu.
成绩提高了，说明你的方法是对的。|Chéngjì tígāo le, shuōmíng nǐ de fāngfǎ shì duì de.|Nilaimu naik, itu menunjukkan caramu benar.` },
      { t: 'Tujuannya adalah …: … 的目的是 …', zh: '……的目的是……', p: '<span class="pattern">A 的目的是 + kata kerja</span>. Jangan tertukar dengan 目标 (sasaran) yang baru muncul di HSK 5.',
        ex: `他来这儿的目的是申请读博士。|Tā lái zhèr de mùdì shì shēnqǐng dú bóshì.|Tujuannya datang ke sini adalah mendaftar program doktor.
批评的目的是帮助，不是让人难过。|Pīpíng de mùdì shì bāngzhù, bú shì ràng rén nánguò.|Tujuan kritik adalah membantu, bukan membuat orang sedih.` }
    ],
    dialogs: [
      { title: 'Bertanya kepada profesor', lines: `
A|教授，我想申请读硕士，但是有点儿担心。|Jiàoshòu, wǒ xiǎng shēnqǐng dú shuòshì, dànshì yǒudiǎnr dān xīn.|Prof, saya ingin mendaftar S2, tetapi agak khawatir.
B|你担心什么？|Nǐ dān xīn shénme?|Apa yang kamu khawatirkan?
A|去年我报名参加了考试，但是失败了。|Qùnián wǒ bào míng cānjiā le kǎoshì, dànshì shībài le.|Tahun lalu saya mendaftar ujian, tetapi gagal.
B|失败一次没关系。只要方法对，就一定能成功。|Shībài yí cì méi guānxi. Zhǐyào fāngfǎ duì, jiù yídìng néng chénggōng.|Gagal sekali tidak apa-apa. Asalkan caranya benar, pasti bisa berhasil.
A|那我得怎么准备？|Nà wǒ děi zěnme zhǔnbèi?|Lalu saya harus bersiap bagaimana?
B|首先，你得详细地说明你想研究什么；其次，每天都要阅读。|Shǒuxiān, nǐ děi xiángxì de shuōmíng nǐ xiǎng yánjiū shénme; qícì, měi tiān dōu yào yuèdú.|Pertama, kamu harus menerangkan secara terperinci apa yang ingin kamu teliti; kedua, harus membaca setiap hari.
A|谢谢您的鼓励！毕业以后，我还想读博士呢！|Xièxie nín de gǔlì! Bì yè yǐhòu, wǒ hái xiǎng dú bóshì ne!|Terima kasih atas semangatnya! Setelah lulus, saya bahkan ingin lanjut S3!` }
    ],
    reading: { title: '严格的王教授', id: 'Profesor Wang yang tegas', lines: `
王教授研究海洋科学，他对学生非常严格。|Wáng jiàoshòu yánjiū hǎiyáng kēxué, tā duì xuésheng fēicháng yángé.|Profesor Wang meneliti ilmu kelautan, dan dia sangat tegas kepada mahasiswa.
学生做得好，他马上表扬；做得不好，他也不随便批评。|Xuésheng zuò de hǎo, tā mǎshàng biǎoyáng; zuò de bù hǎo, tā yě bù suíbiàn pīpíng.|Kalau mahasiswa bekerja baik, dia langsung memuji; kalau kurang baik, dia pun tidak sembarangan mengkritik.
他常常先讲一个笑话，然后详细地解释应该怎么做。|Tā chángcháng xiān jiǎng yí ge xiàohua, ránhòu xiángxì de jiěshì yīnggāi zěnme zuò.|Dia sering menceritakan lelucon dulu, lalu menjelaskan secara terperinci apa yang harus dilakukan.
有一次，一个学生的研究失败了，她难过得哭了。|Yǒu yí cì, yí ge xuésheng de yánjiū shībài le, tā nánguò de kū le.|Suatu kali penelitian seorang mahasiswi gagal, dan dia sedih sampai menangis.
王教授说：“我年轻的时候失败过一百多次，这样才找到了正确的方法。”|Wáng jiàoshòu shuō: "Wǒ niánqīng de shíhou shībài guo yìbǎi duō cì, zhèyàng cái zhǎodào le zhèngquè de fāngfǎ."|Kata Profesor Wang: “Waktu muda saya gagal seratus kali lebih, dan dengan begitu baru menemukan cara yang benar.”
两年以后，这个学生顺利毕业，还获得了学校的奖金。|Liǎng nián yǐhòu, zhège xuésheng shùnlì bì yè, hái huòdé le xuéxiào de jiǎngjīn.|Dua tahun kemudian mahasiswi itu lulus dengan lancar dan bahkan memperoleh hadiah uang dari kampus.
她说：“教育的目的是鼓励人，这是王教授教会我的。”|Tā shuō: "Jiàoyù de mùdì shì gǔlì rén, zhè shì Wáng jiàoshòu jiāohuì wǒ de."|Katanya: “Tujuan pendidikan adalah menyemangati orang; itu yang diajarkan Profesor Wang kepada saya.”`,
      qs: [
        ['学生做得不好的时候，王教授会怎么做？', '讲笑话，再详细解释', '马上批评', '让学生重新报名', '不跟学生说话', 'Teks: 他常常先讲一个笑话，然后详细地解释.'],
        ['那个学生为什么哭了？', '研究失败了', '被教授批评了', '没有毕业', '没有获得奖金', 'Teks: 一个学生的研究失败了，她难过得哭了.'],
        ['学生觉得教育的目的是什么？', '鼓励人', '批评人', '获得奖金', '通过考试', 'Teks: 教育的目的是鼓励人.']
      ] },
    note: `<p><b>Jenjang kuliah:</b> 本科 (běnkē, S1) → <b>硕士</b> (S2) → <b>博士</b> (S3). Kata kerjanya 读: 读硕士, 读博士.</p>
<p><b>高考</b> (gāokǎo) adalah ujian masuk universitas nasional di Tiongkok, diadakan setiap bulan Juni dan diikuti lebih dari sepuluh juta siswa. Ucapan untuk teman yang akan ujian: <b>加油！</b> (Jiāyóu! Semangat!).</p>`
  },
  {
    id: '4-15', title: 'Waktu dan kenangan', zh: '原来是你呀！',
    goals: ['Bercerita tentang masa lalu dan masa depan', 'Menyatakan perkiraan dan dugaan', 'Membedakan 本来 dan 原来, serta memakai 于是 dan 接着'],
    words: `
世纪|shìjì|abad|4
秒|miǎo|detik|4|⏱️
礼拜天|lǐbàitiān|hari Minggu|4
平时|píngshí|sehari-hari, biasanya|4
当时|dāngshí|saat itu|4
将来|jiānglái|masa depan, kelak|4|🔮
永远|yǒngyuǎn|selamanya|4|♾️
偶尔|ǒu'ěr|sesekali|4
往往|wǎngwǎng|sering kali (cenderung)|4
日记|rìjì|buku harian|4|📔
回忆|huíyì|mengenang; kenangan|4
梦|mèng|mimpi|4|💭
后悔|hòuhuǐ|menyesal|4
本来|běnlái|tadinya, mestinya|4
原来|yuánlái|ternyata; dulunya|4
好像|hǎoxiàng|sepertinya|4
大概|dàgài|kira-kira, mungkin|4
大约|dàyuē|kurang lebih (angka)|4
左右|zuǒyòu|sekitar (setelah angka)|4
估计|gūjì|memperkirakan|4
也许|yěxǔ|mungkin, barangkali|4
恐怕|kǒngpà|jangan-jangan, dikhawatirkan|4
仍然|réngrán|tetap, masih|4
于是|yúshì|maka, lalu|4
接着|jiēzhe|setelah itu; melanjutkan|4`,
    grammar: [
      { t: 'Tadinya / ternyata: 本来 vs 原来', zh: '本来 · 原来', p: '<b>本来</b> = tadinya (rencana yang kemudian berubah). <b>原来</b> = “ternyata!” saat baru menyadari sesuatu, atau “dulunya”.',
        ex: `我本来想去爬山，但是下雨了。|Wǒ běnlái xiǎng qù pá shān, dànshì xià yǔ le.|Tadinya saya mau mendaki gunung, tetapi hujan turun.
原来是你呀！我没认出来。|Yuánlái shì nǐ ya! Wǒ méi rèn chūlai.|Ternyata kamu! Saya tidak mengenali.
他原来住在上海。|Tā yuánlái zhù zài Shànghǎi.|Dulunya dia tinggal di Shanghai.` },
      { t: 'Perkiraan angka: 大约 / 大概 + angka; angka + 左右', zh: '大约 · 大概 · 左右', p: '<b>大约, 大概</b> di <i>depan</i> angka; <b>左右</b> di <i>belakang</i> satuan. Pilih salah satu saja. 大概 juga berarti “mungkin”.',
        ex: `大约有两百人参加了比赛。|Dàyuē yǒu liǎngbǎi rén cānjiā le bǐsài.|Kurang lebih dua ratus orang ikut lomba.
她今年四十岁左右。|Tā jīnnián sìshí suì zuǒyòu.|Dia tahun ini berusia sekitar empat puluh.
他跑一百米大概要十五秒。|Tā pǎo yìbǎi mǐ dàgài yào shíwǔ miǎo.|Dia berlari seratus meter kira-kira lima belas detik.` },
      { t: 'Dugaan: 也许, 恐怕, 估计, 好像', zh: '也许 · 恐怕 · 估计 · 好像', p: '<b>也许</b> netral. <b>恐怕</b> untuk hal yang <i>tidak diinginkan</i>. <b>估计</b> berdasarkan perhitungan. <b>好像</b> berdasarkan kesan.',
        ex: `他也许在睡觉。|Tā yěxǔ zài shuì jiào.|Mungkin dia sedang tidur.
都九点了，恐怕商店已经关门了。|Dōu jiǔ diǎn le, kǒngpà shāngdiàn yǐjīng guān mén le.|Sudah jam sembilan, jangan-jangan tokonya sudah tutup.
我估计他礼拜天能回来。|Wǒ gūjì tā lǐbàitiān néng huílai.|Saya perkirakan dia bisa pulang hari Minggu.` },
      { t: 'Lalu: 于是 vs 接着', zh: '于是 · 接着', p: '<b>于是</b> = maka (kejadian kedua adalah akibat yang pertama). <b>接着</b> = berikutnya, atau “melanjutkan” sebelum kata kerja.',
        ex: `雨停了，于是我们出发了。|Yǔ tíng le, yúshì wǒmen chūfā le.|Hujan berhenti, maka kami berangkat.
他先唱了一首歌，接着又跳了舞。|Tā xiān chàng le yì shǒu gē, jiēzhe yòu tiào le wǔ.|Dia menyanyikan sebuah lagu dulu, setelah itu menari.
休息十分钟，我们接着讨论。|Xiūxi shí fēnzhōng, wǒmen jiēzhe tǎolùn.|Istirahat sepuluh menit, lalu kita lanjut berdiskusi.` },
      { t: 'Kebiasaan: 平时, 往往, 偶尔; tetap: 仍然', zh: '平时 · 往往 · 偶尔 · 仍然', p: '<b>往往</b> = cenderung begitu dalam keadaan tertentu; tidak dipakai untuk rencana masa depan. <b>仍然</b> = tetap, tidak berubah (lebih resmi daripada 还).',
        ex: `我平时喝茶，偶尔喝咖啡。|Wǒ píngshí hē chá, ǒu'ěr hē kāfēi.|Sehari-hari saya minum teh, sesekali kopi.
天气冷的时候，人们往往不想起床。|Tiānqì lěng de shíhou, rénmen wǎngwǎng bù xiǎng qǐ chuáng.|Saat cuaca dingin, orang cenderung malas bangun.
二十年过去了，他仍然记得当时的事。|Èrshí nián guòqu le, tā réngrán jìde dāngshí de shì.|Dua puluh tahun berlalu, dia tetap ingat kejadian waktu itu.` }
    ],
    dialogs: [
      { title: 'Buku harian lama', lines: `
A|你在看什么呢？|Nǐ zài kàn shénme ne?|Kamu sedang membaca apa?
B|我小时候的日记，大约是三十年以前写的。|Wǒ xiǎoshíhou de rìjì, dàyuē shì sānshí nián yǐqián xiě de.|Buku harian masa kecil saya, ditulis kurang lebih tiga puluh tahun lalu.
A|那是上个世纪的日记了！写了什么？|Nà shì shàng ge shìjì de rìjì le! Xiě le shénme?|Itu buku harian abad lalu! Apa isinya?
B|你听：“礼拜天，我做了一个梦，在梦里我会飞。”|Nǐ tīng: "Lǐbàitiān, wǒ zuò le yí ge mèng, zài mèng li wǒ huì fēi."|Dengar: “Hari Minggu saya bermimpi, dalam mimpi saya bisa terbang.”
A|真有意思！你当时几岁？|Zhēn yǒu yìsi! Nǐ dāngshí jǐ suì?|Lucu sekali! Saat itu umurmu berapa?
B|七岁左右吧。我当时想，将来一定要开飞机。|Qī suì zuǒyòu ba. Wǒ dāngshí xiǎng, jiānglái yídìng yào kāi fēijī.|Sekitar tujuh tahun. Waktu itu saya berpikir, kelak harus menjadi pilot.
A|原来你想开飞机！那你后悔当老师吗？|Yuánlái nǐ xiǎng kāi fēijī! Nà nǐ hòuhuǐ dāng lǎoshī ma?|Ternyata kamu ingin menerbangkan pesawat! Lalu kamu menyesal menjadi guru?
B|不后悔。这些回忆永远是美丽的，但是我喜欢现在的生活。|Bú hòuhuǐ. Zhèxiē huíyì yǒngyuǎn shì měilì de, dànshì wǒ xǐhuan xiànzài de shēnghuó.|Tidak. Kenangan ini selamanya indah, tetapi saya suka hidup saya sekarang.` }
    ],
    reading: { title: '停了的手表', id: 'Jam tangan yang mati', lines: `
上个礼拜天，我本来打算早点儿起床，跟朋友们去爬山。|Shàng ge lǐbàitiān, wǒ běnlái dǎsuàn zǎo diǎnr qǐ chuáng, gēn péngyoumen qù pá shān.|Hari Minggu lalu tadinya saya berencana bangun lebih awal untuk mendaki gunung bersama teman-teman.
我醒了，看了一下手表，好像才六点，于是接着睡。|Wǒ xǐng le, kàn le yíxià shǒubiǎo, hǎoxiàng cái liù diǎn, yúshì jiēzhe shuì.|Saya terbangun dan melihat jam tangan, sepertinya baru jam enam, maka saya lanjut tidur.
我做了一个梦，在梦里大家都在山上等我。|Wǒ zuò le yí ge mèng, zài mèng li dàjiā dōu zài shān shang děng wǒ.|Saya bermimpi, dalam mimpi semua orang menunggu saya di gunung.
后来手机响了，朋友问：“你在哪儿？我们等了你一个小时左右了！”|Hòulái shǒujī xiǎng le, péngyou wèn: "Nǐ zài nǎr? Wǒmen děng le nǐ yí ge xiǎoshí zuǒyòu le!"|Kemudian ponsel berbunyi, teman saya bertanya: “Kamu di mana? Kami sudah menunggumu sekitar satu jam!”
原来我的手表停了，当时已经九点了！|Yuánlái wǒ de shǒubiǎo tíng le, dāngshí yǐjīng jiǔ diǎn le!|Ternyata jam tangan saya mati, saat itu sudah jam sembilan!
我想，朋友们恐怕要生气了，但是他们只是笑着说：“你平时从来不迟到，也许是太累了。”|Wǒ xiǎng, péngyoumen kǒngpà yào shēng qì le, dànshì tāmen zhǐshì xiào zhe shuō: "Nǐ píngshí cónglái bù chídào, yěxǔ shì tài lèi le."|Saya pikir teman-teman jangan-jangan marah, tetapi mereka hanya tertawa dan berkata: “Kamu biasanya tidak pernah terlambat, mungkin terlalu lelah.”
从那天开始，我的手表永远比别人的快五分钟。|Cóng nà tiān kāishǐ, wǒ de shǒubiǎo yǒngyuǎn bǐ biérén de kuài wǔ fēnzhōng.|Sejak hari itu, jam tangan saya selalu lebih cepat lima menit daripada milik orang lain.`,
      qs: [
        ['上个礼拜天“我”本来打算做什么？', '跟朋友去爬山', '在家睡觉', '去买手表', '给朋友打电话', 'Teks: 我本来打算早点儿起床，跟朋友们去爬山.'],
        ['“我”为什么迟到了？', '手表停了', '路上堵车', '手机坏了', '不想去爬山', 'Teks: 原来我的手表停了，当时已经九点了！'],
        ['朋友们怎么样？', '没有生气', '非常生气', '都先走了', '也迟到了', 'Teks: 他们只是笑着说…, jadi mereka tidak marah.']
      ] },
    note: `<p><b>Hari Minggu</b> punya tiga nama: 星期天, 礼拜天 (lisan), 周日 (tulisan). Sama halnya 星期一 = 礼拜一 = 周一.</p>
<p><b>Kata kunci menyimak HSK 4:</b> setelah <b>本来</b> biasanya ada 但是, dan jawaban yang benar ada <i>sesudahnya</i>. Setelah <b>原来</b> muncul fakta yang sebenarnya. Setelah <b>恐怕</b> datang kabar yang kurang baik.</p>`
  },
  {
    id: '4-16', title: 'Alam dan iklim', zh: '森林里的空气真新鲜',
    goals: ['Menggambarkan alam, cuaca dan iklim', 'Menyebut ukuran: 三米深, 两百公斤重', 'Memakai 来自, 引起, 出现 dan pengulangan kata sifat'],
    words: `
自然|zìrán|alam; alami|4|🌿
气候|qìhòu|iklim|4
温度|wēndù|suhu|4|🌡️
空气|kōngqì|udara|4
凉快|liángkuai|sejuk|4|🍃
暖和|nuǎnhuo|hangat|4
阳光|yángguāng|sinar matahari|4|☀️
森林|sēnlín|hutan|4|🌳
植物|zhíwù|tumbuhan|4|🌱
叶子|yèzi|daun|4|🍁
棵|kē|(satuan pohon, tanaman)|4
深|shēn|dalam; (warna) tua|4
低|dī|rendah|4
厚|hòu|tebal|4
重|zhòng|berat|4|🏋️
轻|qīng|ringan; pelan|4|🪶
火|huǒ|api|4|🔥
老虎|lǎohǔ|harimau|4|🐅
毛|máo|bulu; 0,1 yuan (lisan)|4
照|zhào|menyinari; memotret; becermin|4
引起|yǐnqǐ|menimbulkan, menyebabkan|4
出现|chūxiàn|muncul|4
来自|láizì|berasal dari|4
普遍|pǔbiàn|umum, merata|4`,
    grammar: [
      { t: 'Berasal dari: 来自', zh: '来自', p: '<span class="pattern">A 来自 + tempat</span>. Lebih resmi daripada 从…来. Bisa menerangkan kata benda: 来自中国的茶.',
        ex: `我来自印尼。|Wǒ láizì Yìnní.|Saya berasal dari Indonesia.
这些植物来自不同的国家。|Zhèxiē zhíwù láizì bù tóng de guójiā.|Tumbuhan-tumbuhan ini berasal dari negara yang berbeda-beda.` },
      { t: 'Ukuran: 有 + angka + satuan + kata sifat', zh: '有……深/高/重', p: '<span class="pattern">A 有 + angka + satuan + 深/高/厚/重</span>. Untuk perbandingan: <span class="pattern">A 比 B + sifat + selisih</span>.',
        ex: `这条河有三米深。|Zhè tiáo hé yǒu sān mǐ shēn.|Sungai ini dalamnya tiga meter.
这棵树有二十米高。|Zhè kē shù yǒu èrshí mǐ gāo.|Pohon ini tingginya dua puluh meter.
今天的温度比昨天低五度。|Jīntiān de wēndù bǐ zuótiān dī wǔ dù.|Suhu hari ini lima derajat lebih rendah daripada kemarin.` },
      { t: 'Menimbulkan dan muncul: 引起 · 出现', zh: '引起 · 出现', p: '<b>引起</b> + akibat (masalah, minat, perhatian). <b>出现</b>: <span class="pattern">tempat + 出现了 + sesuatu</span>.',
        ex: `在森林里抽烟很容易引起大火。|Zài sēnlín li chōu yān hěn róngyì yǐnqǐ dà huǒ.|Merokok di hutan mudah menimbulkan kebakaran besar.
这件事引起了大家的注意。|Zhè jiàn shì yǐnqǐ le dàjiā de zhùyì.|Hal ini menarik perhatian semua orang.
前面突然出现了一只老虎。|Qiánmiàn tūrán chūxiàn le yì zhī lǎohǔ.|Di depan tiba-tiba muncul seekor harimau.` },
      { t: 'Kata sifat diulang: 厚厚的, 轻轻地', zh: '厚厚的 · 轻轻地', p: 'Satu suku kata: <b>AA的</b> + kata benda, atau <b>AA地</b> + kata kerja. Dua suku kata: <b>AABB</b> (干干净净). Karena maknanya sudah kuat, jangan tambah 很.',
        ex: `她穿着厚厚的衣服。|Tā chuān zhe hòuhòu de yīfu.|Dia memakai baju yang tebal.
请轻轻地关门。|Qǐng qīngqīng de guān mén.|Tolong tutup pintu pelan-pelan.
雨后，叶子干干净净的。|Yǔ hòu, yèzi gāngānjìngjìng de.|Setelah hujan, daun-daun bersih sekali.` },
      { t: 'Tiga arti 照', zh: '照', p: '<b>照</b> = menyinari (阳光照在…), memotret (照照片 atau 照相), dan becermin (照镜子).',
        ex: `阳光照在身上，很暖和。|Yángguāng zhào zài shēnshang, hěn nuǎnhuo.|Sinar matahari menyinari badan, hangat sekali.
我们在森林里照了很多照片。|Wǒmen zài sēnlín li zhào le hěn duō zhàopiàn.|Kami mengambil banyak foto di hutan.` }
    ],
    dialogs: [
      { title: 'Lari dari udara panas', lines: `
A|最近太热了，温度差不多每天都是三十五度。|Zuìjìn tài rè le, wēndù chàbuduō měi tiān dōu shì sānshíwǔ dù.|Akhir-akhir ini terlalu panas, suhunya hampir setiap hari tiga puluh lima derajat.
B|那咱们去山上玩儿两天吧。那儿的温度低十度，很凉快。|Nà zánmen qù shān shang wánr liǎng tiān ba. Nàr de wēndù dī shí dù, hěn liángkuai.|Kalau begitu ayo ke gunung dua hari. Suhu di sana sepuluh derajat lebih rendah, sejuk.
A|太好了！那儿有森林吗？|Tài hǎo le! Nàr yǒu sēnlín ma?|Bagus sekali! Di sana ada hutan?
B|有，到处都是又高又大的树，空气特别新鲜。|Yǒu, dàochù dōu shì yòu gāo yòu dà de shù, kōngqì tèbié xīnxiān.|Ada, pohon tinggi besar di mana-mana, udaranya segar sekali.
A|会不会出现老虎？我害怕！|Huì bu huì chūxiàn lǎohǔ? Wǒ hàipà!|Apa akan muncul harimau? Saya takut!
B|放心吧，那儿没有老虎。但是森林里禁止用火。|Fàng xīn ba, nàr méiyǒu lǎohǔ. Dànshì sēnlín li jìnzhǐ yòng huǒ.|Tenang, di sana tidak ada harimau. Tetapi di hutan dilarang memakai api.
A|要带厚衣服吗？|Yào dài hòu yīfu ma?|Perlu membawa baju tebal?
B|带一件吧，晚上有点儿冷。行李箱别太重，轻一点儿好。|Dài yí jiàn ba, wǎnshang yǒudiǎnr lěng. Xínglixiāng bié tài zhòng, qīng yìdiǎnr hǎo.|Bawa satu saja, malam agak dingin. Kopernya jangan terlalu berat, lebih ringan lebih baik.` }
    ],
    reading: { title: '春城昆明', id: 'Kunming, kota musim semi', lines: `
昆明是云南最大的城市，人们叫它“春城”。|Kūnmíng shì Yúnnán zuì dà de chéngshì, rénmen jiào tā "Chūnchéng".|Kunming adalah kota terbesar di Yunnan; orang menyebutnya “kota musim semi”.
那儿的气候非常好，冬天暖和，夏天凉快。|Nàr de qìhòu fēicháng hǎo, dōngtiān nuǎnhuo, xiàtiān liángkuai.|Iklim di sana sangat baik, musim dinginnya hangat dan musim panasnya sejuk.
昆明的阳光很好，植物长得很快，一年四季都能看到花。|Kūnmíng de yángguāng hěn hǎo, zhíwù zhǎng de hěn kuài, yì nián sìjì dōu néng kàndào huā.|Sinar matahari di Kunming bagus, tumbuhan tumbuh cepat, dan bunga terlihat sepanjang tahun.
在昆明，买花送朋友十分普遍，因为花的价格很低。|Zài Kūnmíng, mǎi huā sòng péngyou shífēn pǔbiàn, yīnwèi huā de jiàgé hěn dī.|Di Kunming, membeli bunga untuk teman sangat umum karena harganya murah.
每年冬天，很多来自北方的鸟会飞到这儿。|Měi nián dōngtiān, hěn duō láizì běifāng de niǎo huì fēidào zhèr.|Setiap musim dingin banyak burung dari utara terbang ke sini.
它们的毛很白，嘴是红色的，引起了很多孩子的兴趣。|Tāmen de máo hěn bái, zuǐ shì hóngsè de, yǐnqǐ le hěn duō háizi de xìngqù.|Bulu mereka putih dan paruhnya merah, menarik minat banyak anak.
要是你喜欢自然，就去昆明看看吧！|Yàoshi nǐ xǐhuan zìrán, jiù qù Kūnmíng kànkan ba!|Kalau kamu suka alam, pergilah melihat Kunming!`,
      qs: [
        ['昆明的气候怎么样？', '冬天暖和，夏天凉快', '冬天很冷，夏天很热', '一年四季都很热', '常常刮风下雨', 'Teks: 冬天暖和，夏天凉快.'],
        ['在昆明，买花为什么很普遍？', '花的价格很低', '花都来自北方', '只有春天有花', '孩子们喜欢花', 'Teks: 因为花的价格很低.'],
        ['冬天从北方飞来的鸟是什么样子的？', '白毛红嘴', '红毛白嘴', '黑毛红嘴', '白毛黑嘴', 'Teks: 它们的毛很白，嘴是红色的.']
      ] },
    note: `<p>Burung dalam bacaan itu nyata: sejak 1985, <b>红嘴鸥</b> (hóngzuǐ'ōu, camar kepala hitam) datang ke Kunming setiap musim dingin, kini puluhan ribu ekor. Bulu badannya putih dengan sayap abu-abu.</p>
<p><b>Harimau:</b> harimau Sumatra (苏门答腊虎) adalah satu-satunya harimau yang masih hidup liar di Indonesia; harimau Bali dan Jawa sudah dinyatakan punah. Di Tiongkok, harimau liar terutama berada di timur laut (<b>东北虎</b>). Dalam uang, <b>一毛</b> = 一角 = 0,1 yuan.</p>`
  }
);
