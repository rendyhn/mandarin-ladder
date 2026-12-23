/* Tahap 5, part 3: lessons 5-21 … 5-30. Same format as stage5.js. */
S5.push(
  {
    id: '5-21', title: 'Pabrik dan bahan', zh: '从木头到桌子',
    goals: ['Menjelaskan bahan dan cara sebuah barang dibuat', 'Menilai benda dengan 摸起来 dan 看起来', 'Membedakan 生产, 制造 dan 制作'],
    words: `
工厂|gōngchǎng|pabrik|5|🏭
工业|gōngyè|industri|5
工人|gōngrén|buruh, pekerja pabrik|5|👷
机器|jīqì|mesin|5
设备|shèbèi|peralatan, perlengkapan|5
零件|língjiàn|suku cadang, komponen|5|🔩
工具|gōngjù|alat, perkakas|5|🔧
制造|zhìzào|membuat (mesin, produk pabrik)|5
制作|zhìzuò|membuat (karya, makanan, film)|5
生产|shēngchǎn|memproduksi|5
原料|yuánliào|bahan baku|5
金属|jīnshǔ|logam|5
钢铁|gāngtiě|baja dan besi|5
煤炭|méitàn|batu bara|5
汽油|qìyóu|bensin|5|⛽
能源|néngyuán|sumber energi|5|⚡
木头|mùtou|kayu|5|🪵
石头|shítou|batu|5|🪨
维修|wéixiū|merawat dan memperbaiki|5
粗糙|cūcāo|kasar|5
光滑|guānghuá|licin, halus|5
结实|jiēshi|kuat, kokoh|5
硬|yìng|keras|5
软|ruǎn|lunak, empuk|5
绳子|shéngzi|tali|5|🪢
管子|guǎnzi|pipa|5`,
    grammar: [
      { t: 'Membuat: 生产, 制造, 制作', zh: '生产 · 制造 · 制作', p: '<b>生产</b> = berproduksi (jumlah besar, juga hasil bumi). <b>制造</b> = membuat mesin atau barang industri. <b>制作</b> = membuat dengan keterampilan: kue, film, perabot.',
        ex: `这家工厂每天生产一千辆自行车。|Zhè jiā gōngchǎng měi tiān shēngchǎn yìqiān liàng zìxíngchē.|Pabrik ini memproduksi seribu sepeda setiap hari.
这台机器是中国制造的。|Zhè tái jīqì shì Zhōngguó zhìzào de.|Mesin ini buatan Tiongkok.
她亲自制作了一个生日蛋糕。|Tā qīnzì zhìzuò le yí ge shēngrì dàngāo.|Dia membuat sendiri sebuah kue ulang tahun.` },
      { t: 'Menjadikan A sebagai B: 以 A 为 B', zh: '以……为……', p: 'Bergaya tulis, = 把 A 当作 B. Ungkapan tetap: <b>以…为主</b> (terutama), <b>以…为原料</b> (berbahan baku).',
        ex: `这种纸以木头为原料。|Zhè zhǒng zhǐ yǐ mùtou wéi yuánliào.|Kertas ini berbahan baku kayu.
这个城市以工业为主，生产钢铁和汽车。|Zhège chéngshì yǐ gōngyè wéi zhǔ, shēngchǎn gāngtiě hé qìchē.|Kota ini terutama kota industri, memproduksi baja dan mobil.` },
      { t: 'Kesan indera: 摸起来, 看起来, 听起来', zh: '摸起来 · 看起来', p: '<span class="pattern">kata kerja indera + 起来 + sifat</span>. Pasangan lawan kata: <b>粗糙 ↔ 光滑</b>, <b>硬 ↔ 软</b>.',
        ex: `这块石头摸起来很光滑。|Zhè kuài shítou mō qǐlai hěn guānghuá.|Batu ini terasa licin kalau diraba.
这根绳子看起来很结实。|Zhè gēn shéngzi kàn qǐlai hěn jiēshi.|Tali ini kelihatannya kuat.
面包太硬了，我喜欢软一点儿的。|Miànbāo tài yìng le, wǒ xǐhuan ruǎn yìdiǎnr de.|Rotinya terlalu keras, saya suka yang lebih empuk.
他当了三十年工人，手很粗糙。|Tā dāng le sānshí nián gōngrén, shǒu hěn cūcāo.|Dia tiga puluh tahun menjadi buruh, tangannya kasar.` },
      { t: 'Makin hari makin: 一天比一天', zh: '一天比一天……', p: '<span class="pattern">一 + satuan + 比 + 一 + satuan + sifat</span>: perubahan yang terus bertambah. Tidak memakai 很.',
        ex: `汽油一天比一天贵。|Qìyóu yì tiān bǐ yì tiān guì.|Bensin makin hari makin mahal.
他的汉语一年比一年流利。|Tā de Hànyǔ yì nián bǐ yì nián liúlì.|Bahasa Mandarinnya makin tahun makin lancar.` },
      { t: 'Memperbaiki: 维修 vs 修理', zh: '维修 · 修理', p: '<b>修理</b> = memperbaiki yang rusak. <b>维修</b> = merawat dan memperbaiki secara berkala, untuk gedung, lift, mesin.',
        ex: `电梯正在维修，我们只好走上去。|Diàntī zhèngzài wéixiū, wǒmen zhǐhǎo zǒu shàngqu.|Liftnya sedang diperbaiki, kita terpaksa naik tangga.
厨房的管子破了，快拿工具来！|Chúfáng de guǎnzi pò le, kuài ná gōngjù lái!|Pipa dapur bocor, cepat ambil perkakas!` }
    ],
    dialogs: [
      { title: 'Mengunjungi pabrik perabot', lines: `
A|欢迎参观我们的工厂！我们主要生产家具。|Huānyíng cānguān wǒmen de gōngchǎng! Wǒmen zhǔyào shēngchǎn jiājù.|Selamat datang di pabrik kami! Kami terutama memproduksi perabot.
B|这些家具是用什么做的？|Zhèxiē jiājù shì yòng shénme zuò de?|Perabot ini dibuat dari apa?
A|大部分用木头，也有一些用金属。所有的原料都要经过检查。|Dà bùfen yòng mùtou, yě yǒu yìxiē yòng jīnshǔ. Suǒyǒu de yuánliào dōu yào jīngguò jiǎnchá.|Sebagian besar dari kayu, ada juga dari logam. Semua bahan baku harus diperiksa.
B|这张桌子摸起来真光滑！|Zhè zhāng zhuōzi mō qǐlai zhēn guānghuá!|Meja ini halus sekali kalau diraba!
A|对，工人们先把粗糙的木头弄光滑，再制作成桌子。|Duì, gōngrénmen xiān bǎ cūcāo de mùtou nòng guānghuá, zài zhìzuò chéng zhuōzi.|Ya, para pekerja menghaluskan dulu kayu yang kasar, lalu membuatnya menjadi meja.
B|那台机器怎么停了？|Nà tái jīqì zěnme tíng le?|Kenapa mesin itu berhenti?
A|师傅正在维修，要换一个零件。那是我们的新设备。|Shīfu zhèngzài wéixiū, yào huàn yí ge língjiàn. Nà shì wǒmen de xīn shèbèi.|Teknisi sedang memperbaikinya, ada suku cadang yang harus diganti. Itu peralatan baru kami.
B|你们还用煤炭吗？|Nǐmen hái yòng méitàn ma?|Apakah kalian masih memakai batu bara?
A|以前用，现在都用电了，这种能源比较干净。|Yǐqián yòng, xiànzài dōu yòng diàn le, zhè zhǒng néngyuán bǐjiào gānjìng.|Dulu iya, sekarang semuanya memakai listrik, energi ini lebih bersih.` }
    ],
    reading: { title: '老奶奶和铁棒', id: 'Nenek dan batang besi', lines: `
有一个关于李白小时候的故事。|Yǒu yí ge guānyú Lǐ Bái xiǎoshíhou de gùshi.|Ada sebuah cerita tentang masa kecil Li Bai.
那时候他很聪明，却不用功，常常不想读书，跑出去玩儿。|Nà shíhou tā hěn cōngming, què bú yònggōng, chángcháng bù xiǎng dú shū, pǎo chūqu wánr.|Waktu itu dia pintar tetapi tidak rajin, sering malas belajar dan pergi bermain.
一天，他在河边看见一位老奶奶，手里拿着一根又粗又硬的铁棒，在石头上磨。|Yì tiān, tā zài hé biān kànjiàn yí wèi lǎo nǎinai, shǒu li ná zhe yì gēn yòu cū yòu yìng de tiěbàng, zài shítou shang mó.|Suatu hari, di tepi sungai dia melihat seorang nenek memegang batang besi yang tebal dan keras, dan mengasahnya di atas batu.
李白觉得很奇怪，就问：“奶奶，您在做什么呢？”|Lǐ Bái juéde hěn qíguài, jiù wèn: "Nǎinai, nín zài zuò shénme ne?"|Li Bai merasa heran dan bertanya: “Nek, sedang apa?”
老奶奶回答：“我要把它磨成一根针。”|Lǎo nǎinai huídá: "Wǒ yào bǎ tā mó chéng yì gēn zhēn."|Nenek itu menjawab: “Saya mau mengasahnya menjadi sebatang jarum.”
李白吃了一惊：“这么粗的铁棒，什么时候才能磨成针呢？”|Lǐ Bái chī le yì jīng: "Zhème cū de tiěbàng, shénme shíhou cái néng mó chéng zhēn ne?"|Li Bai terkejut: “Batang besi setebal ini, kapan bisa menjadi jarum?”
老奶奶笑着说：“今天磨不完，明天继续磨。它一天比一天细，总有一天会变成针。”|Lǎo nǎinai xiào zhe shuō: "Jīntiān mó bù wán, míngtiān jìxù mó. Tā yì tiān bǐ yì tiān xì, zǒng yǒu yì tiān huì biànchéng zhēn."|Sambil tersenyum nenek itu berkata: “Kalau hari ini belum selesai, besok dilanjutkan. Makin hari makin tipis, suatu hari pasti menjadi jarum.”
李白听了很惭愧，从此开始刻苦学习。|Lǐ Bái tīng le hěn cánkuì, cóngcǐ kāishǐ kèkǔ xuéxí.|Mendengar itu Li Bai merasa malu, dan sejak saat itu mulai belajar dengan gigih.
后来，人们常用这个故事告诉孩子：做什么事都要坚持。|Hòulái, rénmen cháng yòng zhège gùshi gàosu háizi: zuò shénme shì dōu yào jiānchí.|Kemudian orang sering memakai cerita ini untuk memberi tahu anak-anak: apa pun yang dikerjakan harus tekun.`,
      qs: [
        ['李白小时候怎么样？', '聪明但是不用功', '非常刻苦', '身体不好', '喜欢帮助别人', 'Teks: 那时候他很聪明，却不用功.'],
        ['老奶奶想用铁棒做什么？', '一根针', '一把刀', '一个锅', '一根管子', 'Teks: 我要把它磨成一根针.'],
        ['老奶奶为什么觉得能成功？', '铁棒一天比一天细', '她有新机器', '李白会帮她', '铁棒很软', 'Teks: 它一天比一天细，总有一天会变成针.'],
        ['这个故事告诉我们什么？', '做事要坚持', '要尊敬老人', '铁棒很有用', '读书没有意思', 'Teks: 做什么事都要坚持.']
      ] },
    note: `<p>Kisah ini adalah <b>legenda</b>: sudah tercatat dalam buku-buku Dinasti Song, tetapi tidak ada bukti bahwa kejadiannya nyata. Peribahasanya: <b>只要功夫深，铁杵磨成针</b> (zhǐyào gōngfu shēn, tiěchǔ mó chéng zhēn), “asal tekun, alu besi pun menjadi jarum”. 李白 (701–762) adalah penyair besar Dinasti Tang.</p>
<p>Kosakata bantu: <b>铁棒</b> (tiěbàng) batang besi, <b>磨</b> (mó) mengasah, <b>针</b> (zhēn) jarum, <b>粗 ↔ 细</b> (cū ↔ xì) tebal ↔ tipis. Label <b>中国制造</b> (Zhōngguó zhìzào) = Made in China.</p>`
  },
  {
    id: '5-22', title: 'Komputer dan internet', zh: '没有网络的周末',
    goals: ['Memberi petunjuk memakai komputer dan aplikasi', 'Menjelaskan masalah perangkat', 'Memakai 自动 dan 说…就…'],
    words: `
网络|wǎngluò|jaringan, internet|5|🌐
软件|ruǎnjiàn|perangkat lunak, aplikasi|5
硬件|yìngjiàn|perangkat keras|5
键盘|jiànpán|papan ketik|5|⌨️
鼠标|shǔbiāo|tetikus (mouse)|5|🖱️
数码|shùmǎ|digital|5
数据|shùjù|data|5
系统|xìtǒng|sistem|5
下载|xiàzài|mengunduh|5|⬇️
安装|ānzhuāng|memasang, menginstal|5
搜索|sōusuǒ|mencari (di internet)|5|🔍
浏览|liúlǎn|melihat-lihat, menjelajah|5
输入|shūrù|memasukkan (data)|5
删除|shānchú|menghapus|5|🗑️
复制|fùzhì|menyalin|5
信号|xìnhào|sinyal|5|📶
充电器|chōngdiànqì|pengisi daya|5|🔌
光盘|guāngpán|cakram, CD/DVD|5|💿
麦克风|màikèfēng|mikrofon|5|🎤
电池|diànchí|baterai|5|🔋
注册|zhùcè|mendaftar (akun)|5
自动|zìdòng|otomatis|5
功能|gōngnéng|fungsi, fitur|5
应用|yìngyòng|menerapkan; aplikasi|5
粘贴|zhāntiē|menempelkan (paste)|5
病毒|bìngdú|virus|5|🦠`,
    grammar: [
      { t: 'Langkah-langkah di komputer', zh: '下载 · 安装 · 注册 · 输入', p: 'Urutan yang lazim: <b>下载</b> (unduh) → <b>安装</b> (pasang) → <b>注册</b> (daftar) → <b>输入</b> 密码 (masukkan kata sandi).',
        ex: `先下载软件，再安装，最后注册一个账户。|Xiān xiàzài ruǎnjiàn, zài ānzhuāng, zuìhòu zhùcè yí ge zhànghù.|Unduh dulu aplikasinya, lalu pasang, terakhir daftarkan akun.
请用键盘输入您的密码。|Qǐng yòng jiànpán shūrù nín de mìmǎ.|Masukkan kata sandi Anda dengan papan ketik.` },
      { t: 'Memindahkan teks dengan 把: 复制, 粘贴, 删除', zh: '把……复制下来', p: '<span class="pattern">把 + objek + kata kerja + hasil</span>: 复制下来, 粘贴到 + tempat, 删除了.',
        ex: `把这段话复制下来，粘贴到文件里。|Bǎ zhè duàn huà fùzhì xiàlai, zhāntiē dào wénjiàn li.|Salin bagian ini, lalu tempelkan ke dokumen.
我不小心把照片都删除了。|Wǒ bù xiǎoxīn bǎ zhàopiàn dōu shānchú le.|Tanpa sengaja saya menghapus semua fotonya.` },
      { t: 'Otomatis: 自动 + kata kerja', zh: '自动', p: 'Diletakkan langsung sebelum kata kerja, tanpa 地.',
        ex: `天一黑，灯就自动亮了。|Tiān yì hēi, dēng jiù zìdòng liàng le.|Begitu gelap, lampunya menyala otomatis.
这个系统会自动检查病毒。|Zhège xìtǒng huì zìdòng jiǎnchá bìngdú.|Sistem ini memeriksa virus secara otomatis.` },
      { t: 'Tiba-tiba, tanpa tanda: 说 … 就 …', zh: '说……就……', p: 'Kata yang sama diulang: “begitu dibilang, langsung terjadi”.',
        ex: `我的手机说没电就没电了。|Wǒ de shǒujī shuō méi diàn jiù méi diàn le.|Baterai ponsel saya tiba-tiba habis begitu saja.
他说走就走，连充电器都没拿。|Tā shuō zǒu jiù zǒu, lián chōngdiànqì dōu méi ná.|Dia langsung pergi begitu saja, pengisi dayanya pun tidak dibawa.` },
      { t: 'Fitur dan perangkat', zh: '功能 · 应用 · 硬件 · 软件', p: '<b>功能</b> = yang bisa dilakukan sebuah alat. <b>应用</b> = menerapkan teknologi; sebagai benda = aplikasi ponsel. <b>硬件</b> bisa diraba, <b>软件</b> tidak.',
        ex: `这台数码照相机有录像的功能。|Zhè tái shùmǎ zhàoxiàngjī yǒu lùxiàng de gōngnéng.|Kamera digital ini punya fitur merekam video.
这种技术已经应用到医院里了。|Zhè zhǒng jìshù yǐjīng yìngyòng dào yīyuàn li le.|Teknologi ini sudah diterapkan di rumah sakit.
键盘、鼠标和麦克风都是硬件。|Jiànpán, shǔbiāo hé màikèfēng dōu shì yìngjiàn.|Papan ketik, tetikus dan mikrofon semuanya perangkat keras.
现在很少有人用光盘听音乐了。|Xiànzài hěn shǎo yǒu rén yòng guāngpán tīng yīnyuè le.|Sekarang jarang ada orang mendengarkan musik dengan CD.` }
    ],
    dialogs: [
      { title: 'Komputer yang lambat', lines: `
A|我的电脑越来越慢，是不是有病毒？|Wǒ de diànnǎo yuè lái yuè màn, shì bu shì yǒu bìngdú?|Komputerku makin lambat, jangan-jangan ada virus?
B|我看看。你最近下载了什么软件？|Wǒ kànkan. Nǐ zuìjìn xiàzài le shénme ruǎnjiàn?|Coba kulihat. Belakangan kamu mengunduh aplikasi apa?
A|只安装了一个游戏，还浏览了几个网站。|Zhǐ ānzhuāng le yí ge yóuxì, hái liúlǎn le jǐ ge wǎngzhàn.|Cuma memasang satu gim, dan membuka beberapa situs.
B|怪不得！这个游戏有问题，赶快删除吧。|Guàibude! Zhège yóuxì yǒu wèntí, gǎnkuài shānchú ba.|Pantas! Gim ini bermasalah, cepat hapus.
A|那我的数据会不会丢？|Nà wǒ de shùjù huì bu huì diū?|Apakah dataku akan hilang?
B|别担心，先把重要的文件复制到别的地方。|Bié dān xīn, xiān bǎ zhòngyào de wénjiàn fùzhì dào biéde dìfang.|Jangan khawatir, salin dulu dokumen penting ke tempat lain.
A|对了，鼠标也不动了。|Duì le, shǔbiāo yě bú dòng le.|Oh ya, tetikusnya juga tidak bergerak.
B|那个简单，换一个电池就行了。|Nàge jiǎndān, huàn yí ge diànchí jiù xíng le.|Itu mudah, tinggal ganti baterainya.
A|太好了，我还以为要买新电脑呢！|Tài hǎo le, wǒ hái yǐwéi yào mǎi xīn diànnǎo ne!|Syukurlah, kukira harus beli komputer baru!` }
    ],
    reading: { title: '没有网络的周末', id: 'Akhir pekan tanpa internet', lines: `
上个周末，我们全家去山里看姥姥。|Shàng ge zhōumò, wǒmen quán jiā qù shān li kàn lǎolao.|Akhir pekan lalu kami sekeluarga mengunjungi nenek di pegunungan.
到了那儿，我拿出手机一看，没有信号，也没有网络。|Dào le nàr, wǒ náchū shǒujī yí kàn, méiyǒu xìnhào, yě méiyǒu wǎngluò.|Sampai di sana, saya mengeluarkan ponsel: tidak ada sinyal, tidak ada internet.
我慌张极了：不能搜索信息，不能浏览网站，也不能玩儿游戏，怎么办呢？|Wǒ huāngzhāng jí le: bù néng sōusuǒ xìnxī, bù néng liúlǎn wǎngzhàn, yě bù néng wánr yóuxì, zěnme bàn ne?|Saya panik sekali: tidak bisa mencari informasi, membuka situs, atau main gim, bagaimana ini?
更麻烦的是，我忘了带充电器，手机的电池只剩下百分之十了。|Gèng máfan de shì, wǒ wàng le dài chōngdiànqì, shǒujī de diànchí zhǐ shèngxià bǎi fēnzhī shí le.|Lebih repot lagi, saya lupa membawa pengisi daya, baterai ponsel tinggal sepuluh persen.
姥姥笑着说：“没有网络，还有山，有水，有我呢！”|Lǎolao xiào zhe shuō: "Méiyǒu wǎngluò, hái yǒu shān, yǒu shuǐ, yǒu wǒ ne!"|Nenek tertawa: “Tidak ada internet, masih ada gunung, ada air, ada nenek!”
于是，我陪姥姥散步、做饭，晚上坐在门口，一边看月亮一边聊天。|Yúshì, wǒ péi lǎolao sàn bù, zuò fàn, wǎnshang zuò zài ménkǒu, yìbiān kàn yuèliang yìbiān liáo tiān.|Jadi saya menemani nenek berjalan-jalan dan memasak, dan malamnya duduk di depan pintu sambil melihat bulan dan mengobrol.
她给我讲了很多从前的事，那些故事在网上是搜索不到的。|Tā gěi wǒ jiǎng le hěn duō cóngqián de shì, nàxiē gùshi zài wǎngshàng shì sōusuǒ bú dào de.|Dia bercerita banyak tentang masa lalu; cerita-cerita itu tidak bisa dicari di internet.
第二天回到城里，手机自动收到了五十多条短信。|Dì èr tiān huídào chéng li, shǒujī zìdòng shōudào le wǔshí duō tiáo duǎnxìn.|Keesokan harinya, begitu kembali ke kota, ponsel otomatis menerima lebih dari lima puluh pesan.
我一条一条地看完，发现没有一件事是真正着急的。|Wǒ yì tiáo yì tiáo de kànwán, fāxiàn méiyǒu yí jiàn shì shì zhēnzhèng zháojí de.|Saya membacanya satu per satu, dan ternyata tidak ada satu pun yang benar-benar mendesak.`,
      qs: [
        ['“我”刚到姥姥家的时候为什么慌张？', '没有信号和网络', '姥姥生病了', '手机丢了', '找不到姥姥家', 'Teks: 没有信号，也没有网络.'],
        ['“我”忘了带什么？', '充电器', '手机', '电脑', '礼物', 'Teks: 我忘了带充电器.'],
        ['姥姥讲的故事有什么特别的？', '网上搜索不到', '都是假的', '非常可怕', '“我”以前都听过', 'Teks: 那些故事在网上是搜索不到的.'],
        ['看完短信以后，“我”发现什么？', '没有真正着急的事', '有很多重要的工作', '手机坏了', '朋友生气了', 'Teks: 没有一件事是真正着急的.']
      ] },
    note: `<p>Kebanyakan orang mengetik Mandarin dengan <b>拼音输入法</b> (pīnyīn shūrùfǎ): ketik pinyin tanpa nada, lalu pilih hanzinya. Jadi pinyin yang benar juga berguna untuk mengobrol daring.</p>
<p>Bahasa gaul internet memakai angka: <b>88</b> (bābā) ≈ 拜拜 (dadah), <b>520</b> (wǔ èr líng) ≈ 我爱你, <b>666</b> (liù liù liù) = hebat. <b>录像</b> (lùxiàng) = merekam video.</p>`
  },
  {
    id: '5-23', title: 'Media dan hiburan', zh: '中国的第一部电影',
    goals: ['Bicara tentang berita, film dan acara', 'Menyampaikan kabar yang didengar dengan 据说', 'Membedakan 发表, 出版 dan 报道'],
    words: `
媒体|méitǐ|media|5|📰
报社|bàoshè|kantor surat kabar|5
报道|bàodào|memberitakan; berita|5
采访|cǎifǎng|mewawancarai (wartawan)|5|🎙️
出版|chūbǎn|menerbitkan|5|📚
发表|fābiǎo|memuat, menyampaikan (tulisan, pendapat)|5
字幕|zìmù|teks film, subtitel|5
动画片|dònghuàpiàn|film kartun|5
导演|dǎoyǎn|sutradara; menyutradarai|5|🎬
角色|juésè|peran, tokoh|5|🎭
明星|míngxīng|bintang (selebritas)|5|🌟
娱乐|yúlè|hiburan|5
频道|píndào|saluran, kanal|5|📺
电台|diàntái|stasiun radio|5|📻
播放|bōfàng|memutar, menyiarkan|5|▶️
录音|lù yīn|merekam suara; rekaman|5
摄影|shèyǐng|fotografi; memotret|5|📷
开幕式|kāimùshì|upacara pembukaan|5
宣布|xuānbù|mengumumkan|5|📢
俱乐部|jùlèbù|klub|5
模特|mótè|model, peragawan|5
连续|liánxù|berturut-turut|5
主题|zhǔtí|tema|5
话题|huàtí|topik pembicaraan|5
评价|píngjià|menilai; penilaian|5
据说|jùshuō|konon, kabarnya|5`,
    grammar: [
      { t: 'Konon: 据说 vs 听说', zh: '据说', p: '<b>据说</b> tidak bisa diawali subjek (<s>我据说</s>); sumbernya tidak disebut. Dengan subjek pakailah <b>听说</b>: 我听说….',
        ex: `据说这部电影是他导演的。|Jùshuō zhè bù diànyǐng shì tā dǎoyǎn de.|Konon film ini dia yang menyutradarai.
我听说那位明星结婚了。|Wǒ tīngshuō nà wèi míngxīng jié hūn le.|Saya dengar bintang itu sudah menikah.` },
      { t: 'Berturut-turut: 连续 + V + jumlah', zh: '连续', p: '<b>连续</b> = satu demi satu tanpa putus; <b>持续</b> = satu keadaan yang berlangsung terus.',
        ex: `这个频道连续播放了三部动画片。|Zhège píndào liánxù bōfàng le sān bù dònghuàpiàn.|Saluran ini memutar tiga film kartun berturut-turut.
他连续工作了十二个小时。|Tā liánxù gōngzuò le shí'èr ge xiǎoshí.|Dia bekerja dua belas jam tanpa henti.` },
      { t: 'Menyampaikan ke publik: 发表, 出版, 报道, 宣布', zh: '发表 · 出版 · 报道 · 宣布', p: '<b>发表</b> + 文章/看法. <b>出版</b> + buku. <b>报道</b> = berita di media. <b>宣布</b> = pengumuman resmi.',
        ex: `她在杂志上发表了一篇文章。|Tā zài zázhì shang fābiǎo le yì piān wénzhāng.|Dia memuat sebuah artikel di majalah.
他的第一本小说出版了。|Tā de dì yī běn xiǎoshuō chūbǎn le.|Novel pertamanya sudah terbit.
很多媒体报道了这件事。|Hěn duō méitǐ bàodào le zhè jiàn shì.|Banyak media memberitakan hal ini.
校长宣布：“比赛开始！”|Xiàozhǎng xuānbù: "Bǐsài kāishǐ!"|Kepala sekolah mengumumkan: “Pertandingan dimulai!”` },
      { t: 'Penilaian: 对 … 的评价', zh: '对……的评价', p: '<span class="pattern">对 + hal + 的评价 + 很高 / 不错 / 不好</span>.',
        ex: `观众对这个角色的评价很高。|Guānzhòng duì zhège juésè de píngjià hěn gāo.|Penonton menilai tinggi peran ini.
请你评价一下这次活动。|Qǐng nǐ píngjià yíxià zhè cì huódòng.|Tolong nilai kegiatan kali ini.` },
      { t: 'Bekerja di media', zh: '采访 · 录音 · 摄影', p: '<b>录音</b> dapat dipisah: 录一段音. <b>摄影</b> lebih resmi daripada 照相.',
        ex: `我在报社工作，每天都要采访和录音。|Wǒ zài bàoshè gōngzuò, měi tiān dōu yào cǎifǎng hé lù yīn.|Saya bekerja di surat kabar, setiap hari harus mewawancarai dan merekam.
她爱好摄影，参加了一个摄影俱乐部。|Tā àihào shèyǐng, cānjiā le yí ge shèyǐng jùlèbù.|Dia gemar fotografi dan ikut klub fotografi.
电台每天早上七点播放新闻。|Diàntái měi tiān zǎoshang qī diǎn bōfàng xīnwén.|Radio menyiarkan berita setiap pukul tujuh pagi.
天气是最容易聊的话题。|Tiānqì shì zuì róngyì liáo de huàtí.|Cuaca adalah topik yang paling mudah dibicarakan.` }
    ],
    dialogs: [
      { title: 'Mau menonton apa?', lines: `
A|今天晚上有什么好看的节目？|Jīntiān wǎnshang yǒu shénme hǎokàn de jiémù?|Malam ini ada acara bagus apa?
B|体育频道播放比赛的开幕式，据说有很多明星参加。|Tǐyù píndào bōfàng bǐsài de kāimùshì, jùshuō yǒu hěn duō míngxīng cānjiā.|Saluran olahraga menyiarkan upacara pembukaan pertandingan, konon banyak bintang yang ikut.
A|我对开幕式没兴趣。有没有动画片？|Wǒ duì kāimùshì méi xìngqù. Yǒu méiyǒu dònghuàpiàn?|Aku tidak tertarik upacara pembukaan. Ada film kartun?
B|你都多大了！看这部电影吧，导演很有名。|Nǐ dōu duō dà le! Kàn zhè bù diànyǐng ba, dǎoyǎn hěn yǒumíng.|Sudah sebesar ini! Tonton film ini saja, sutradaranya terkenal.
A|主要的角色是谁演的？|Zhǔyào de juésè shì shéi yǎn de?|Peran utamanya dimainkan siapa?
B|一位模特。这是他第一次演电影，可是大家的评价很不错。|Yí wèi mótè. Zhè shì tā dì yī cì yǎn diànyǐng, kěshì dàjiā de píngjià hěn búcuò.|Seorang model. Ini film pertamanya, tetapi penilaian orang bagus.
A|有字幕吗？我怕听不懂。|Yǒu zìmù ma? Wǒ pà tīng bu dǒng.|Ada subtitelnya? Aku takut tidak paham.
B|当然有。看完咱们还可以聊聊电影的主题，练习汉语。|Dāngrán yǒu. Kànwán zánmen hái kěyǐ liáoliao diànyǐng de zhǔtí, liànxí Hànyǔ.|Tentu ada. Selesai menonton kita bisa membahas tema filmnya, sekalian latihan bahasa Mandarin.
A|好啊，比看娱乐新闻有意思多了！|Hǎo a, bǐ kàn yúlè xīnwén yǒu yìsi duō le!|Ayo, jauh lebih menarik daripada berita hiburan!` }
    ],
    reading: { title: '中国的第一部电影', id: 'Film pertama Tiongkok', lines: `
一百多年以前，人们在北京看到的电影都是从外国来的。|Yìbǎi duō nián yǐqián, rénmen zài Běijīng kàndào de diànyǐng dōu shì cóng wàiguó lái de.|Lebih dari seratus tahun lalu, film yang ditonton orang di Beijing semuanya dari luar negeri.
有一位老板叫任庆泰，他对摄影特别感兴趣，还开了一家照相馆。|Yǒu yí wèi lǎobǎn jiào Rén Qìngtài, tā duì shèyǐng tèbié gǎn xìngqù, hái kāi le yì jiā zhàoxiàngguǎn.|Ada pengusaha bernama Ren Qingtai yang sangat tertarik pada fotografi dan membuka sebuah studio foto.
一九〇五年，他决定自己拍一部电影。|Yī jiǔ líng wǔ nián, tā juédìng zìjǐ pāi yí bù diànyǐng.|Pada tahun 1905 dia memutuskan membuat film sendiri.
他请来了著名的京剧演员谭鑫培，拍下了京剧《定军山》中的几段表演。|Tā qǐnglái le zhùmíng de jīngjù yǎnyuán Tán Xīnpéi, pāixià le jīngjù "Dìngjūn Shān" zhōng de jǐ duàn biǎoyǎn.|Dia mengundang aktor opera Beijing terkenal, Tan Xinpei, dan merekam beberapa adegan opera “Gunung Dingjun”.
当时的电影还不能录音，所以观众看得见动作，却听不见声音。|Dāngshí de diànyǐng hái bù néng lù yīn, suǒyǐ guānzhòng kàn de jiàn dòngzuò, què tīng bu jiàn shēngyīn.|Film pada masa itu belum bisa merekam suara, jadi penonton melihat gerakannya tetapi tidak mendengar suaranya.
后来，人们把任庆泰叫做中国第一位电影导演，把谭鑫培叫做第一位电影演员。|Hòulái, rénmen bǎ Rén Qìngtài jiàozuò Zhōngguó dì yī wèi diànyǐng dǎoyǎn, bǎ Tán Xīnpéi jiàozuò dì yī wèi diànyǐng yǎnyuán.|Kemudian orang menyebut Ren Qingtai sutradara film pertama Tiongkok, dan Tan Xinpei aktor film pertamanya.
可惜的是，这部电影后来丢了，我们今天只能看到照片。|Kěxī de shì, zhè bù diànyǐng hòulái diū le, wǒmen jīntiān zhǐ néng kàndào zhàopiàn.|Sayangnya film ini kemudian hilang; sekarang kita hanya bisa melihat fotonya.
不过，专家对它的评价很高：一般认为，中国电影的历史就是从这里开始的。|Búguò, zhuānjiā duì tā de píngjià hěn gāo: yìbān rènwéi, Zhōngguó diànyǐng de lìshǐ jiù shì cóng zhèlǐ kāishǐ de.|Namun para pakar menilainya tinggi: umumnya dianggap sejarah film Tiongkok dimulai dari sini.`,
      qs: [
        ['任庆泰对什么感兴趣？', '摄影', '京剧', '出版', '体育', 'Teks: 他对摄影特别感兴趣.'],
        ['这部电影拍的是什么？', '京剧表演', '动画片', '开幕式', '外国故事', 'Teks: 拍下了京剧《定军山》中的几段表演.'],
        ['看这部电影的时候，观众会发现什么？', '没有声音', '没有动作', '字幕太小', '演员不认识', 'Teks: 观众看得见动作，却听不见声音.'],
        ['为什么我们今天看不到这部电影？', '电影丢了', '票太贵了', '导演不同意', '没有翻译', 'Teks: 可惜的是，这部电影后来丢了.']
      ] },
    note: `<p>Film <b>《定军山》</b> (1905) dibuat oleh studio foto Fengtai di Beijing dan umumnya dianggap film pertama Tiongkok; filmnya sendiri sudah hilang. Judul buku dan film ditulis di antara <b>《 》</b>.</p>
<p>Satuan yang perlu diingat: 一<b>部</b>电影/小说, 一<b>篇</b>文章, 一<b>本</b>书, 一<b>个</b>频道, 一<b>位</b>导演. <b>角色</b> dibaca <b>juésè</b>, bukan jiǎosè.</p>`
  },
  {
    id: '5-24', title: 'Sastra dan legenda', zh: '叶公好龙',
    goals: ['Bicara tentang karya sastra, seni dan musik', 'Menjelaskan lambang dan ciri khas', 'Membedakan 想象 dan 幻想, 特色 dan 独特'],
    words: `
文学|wénxué|sastra|5|📖
美术|měishù|seni rupa|5|🎨
经典|jīngdiǎn|klasik, karya besar|5
古典|gǔdiǎn|klasik (gaya kuno)|5
作品|zuòpǐn|karya|5
乐器|yuèqì|alat musik|5|🎻
诗|shī|puisi|5
人物|rénwù|tokoh|5
情景|qíngjǐng|suasana, adegan|5
传说|chuánshuō|legenda|5
神话|shénhuà|mitos, dongeng dewa|5
神秘|shénmì|misterius|5
欣赏|xīnshǎng|menikmati, mengapresiasi|5
风格|fēnggé|gaya|5
创造|chuàngzào|menciptakan|5
想象|xiǎngxiàng|membayangkan; imajinasi|5
幻想|huànxiǎng|berkhayal; khayalan|5
公主|gōngzhǔ|putri raja|5|👸
王子|wángzǐ|pangeran|5|🤴
国王|guówáng|raja|5|👑
龙|lóng|naga|5|🐉
特色|tèsè|ciri khas|5
独特|dútè|unik|5
象征|xiàngzhēng|melambangkan; lambang|5
模仿|mófǎng|meniru|5
优美|yōuměi|indah, anggun|5`,
    grammar: [
      { t: 'Membayangkan: 想象 vs 幻想', zh: '想象 · 幻想', p: '<b>想象</b> netral. <b>幻想</b> = mengkhayalkan sesuatu yang (hampir) tidak mungkin.',
        ex: `你能想象没有音乐的生活吗？|Nǐ néng xiǎngxiàng méiyǒu yīnyuè de shēnghuó ma?|Bisakah kamu membayangkan hidup tanpa musik?
小时候，我常常幻想自己是一位王子。|Xiǎoshíhou, wǒ chángcháng huànxiǎng zìjǐ shì yí wèi wángzǐ.|Waktu kecil saya sering mengkhayal menjadi pangeran.` },
      { t: 'Melambangkan: A 象征 B', zh: '象征', p: 'Kata kerja: <span class="pattern">A 象征(着) B</span>; kata benda: <span class="pattern">A 是 B 的象征</span>.',
        ex: `红色象征着幸福和热闹。|Hóngsè xiàngzhēng zhe xìngfú hé rènao.|Merah melambangkan kebahagiaan dan kemeriahan.
在中国文化里，龙是皇帝的象征。|Zài Zhōngguó wénhuà li, lóng shì huángdì de xiàngzhēng.|Dalam budaya Tiongkok, naga adalah lambang kaisar.` },
      { t: 'Ciri: 特色, 独特, 风格, 特点', zh: '特色 · 独特 · 风格', p: '<b>特点</b> = ciri (baik atau buruk). <b>特色</b> = ciri khas yang membanggakan. <b>独特</b> = sifat: tidak ada duanya. <b>风格</b> = gaya karya.',
        ex: `这家饭店的菜很有特色。|Zhè jiā fàndiàn de cài hěn yǒu tèsè.|Masakan restoran ini punya ciri khas.
她的美术作品风格独特。|Tā de měishù zuòpǐn fēnggé dútè.|Karya seni rupanya bergaya unik.` },
      { t: 'Meniru dan mencipta: 模仿, 创造', zh: '模仿 · 创造', p: '<b>创造</b> + 机会/历史/文字: membuat yang belum ada. Untuk membuat barang pakailah 制造/制作.',
        ex: `学画画儿先要模仿，然后才能创造。|Xué huà huàr xiān yào mófǎng, ránhòu cái néng chuàngzào.|Belajar menggambar harus meniru dulu, baru bisa mencipta.
弟弟喜欢模仿爸爸说话。|Dìdi xǐhuan mófǎng bàba shuō huà.|Adik suka menirukan ayah berbicara.` },
      { t: 'Indah: 优美, 美丽; menikmati: 欣赏', zh: '优美 · 欣赏', p: '<b>优美</b> untuk bahasa, musik, gerak dan pemandangan; orang disebut 美丽. <b>欣赏</b> + karya/pemandangan, juga “mengagumi” orang.',
        ex: `这些诗的语言非常优美。|Zhèxiē shī de yǔyán fēicháng yōuměi.|Bahasa puisi-puisi ini sangat indah.
周末我常去欣赏古典音乐。|Zhōumò wǒ cháng qù xīnshǎng gǔdiǎn yīnyuè.|Akhir pekan saya sering menikmati musik klasik.
钢琴是她最喜欢的乐器。|Gāngqín shì tā zuì xǐhuan de yuèqì.|Piano adalah alat musik kesukaannya.` }
    ],
    dialogs: [
      { title: 'Kuliah sastra', lines: `
A|你这个学期选了什么课？|Nǐ zhège xuéqī xuǎn le shénme kè?|Semester ini kamu ambil mata kuliah apa?
B|中国文学。我们正在读神话和传说。|Zhōngguó wénxué. Wǒmen zhèngzài dú shénhuà hé chuánshuō.|Sastra Tiongkok. Kami sedang membaca mitos dan legenda.
A|有意思吗？|Yǒu yìsi ma?|Menarik tidak?
B|特别有意思！里面的人物有神秘的国王，也有会飞的公主。|Tèbié yǒu yìsi! Lǐmiàn de rénwù yǒu shénmì de guówáng, yě yǒu huì fēi de gōngzhǔ.|Sangat menarik! Tokohnya ada raja yang misterius, ada juga putri yang bisa terbang.
A|你最喜欢哪部作品？|Nǐ zuì xǐhuan nǎ bù zuòpǐn?|Karya mana yang paling kamu suka?
B|《西游记》。那是经典，作者的想象太丰富了！|"Xīyóujì". Nà shì jīngdiǎn, zuòzhě de xiǎngxiàng tài fēngfù le!|“Perjalanan ke Barat”. Itu karya klasik, imajinasi pengarangnya kaya sekali!
A|我更喜欢诗。读的时候，仿佛能看见里面的情景。|Wǒ gèng xǐhuan shī. Dú de shíhou, fǎngfú néng kànjiàn lǐmiàn de qíngjǐng.|Aku lebih suka puisi. Saat membacanya, seolah bisa melihat suasana di dalamnya.
B|那周末一起去听音乐会吧，有很多古典乐器。|Nà zhōumò yìqǐ qù tīng yīnyuèhuì ba, yǒu hěn duō gǔdiǎn yuèqì.|Kalau begitu akhir pekan kita ke konser yuk, ada banyak alat musik klasik.
A|好啊！我可以好好儿欣赏一下。|Hǎo a! Wǒ kěyǐ hǎohāor xīnshǎng yíxià.|Ayo! Aku bisa menikmatinya baik-baik.` }
    ],
    reading: { title: '叶公好龙', id: 'Tuan Ye mencintai naga', lines: `
从前，有一个姓叶的人，大家都叫他叶公，他非常喜欢龙。|Cóngqián, yǒu yí ge xìng Yè de rén, dàjiā dōu jiào tā Yè Gōng, tā fēicháng xǐhuan lóng.|Dahulu ada orang bermarga Ye, semua memanggilnya Tuan Ye; dia sangat menyukai naga.
他家的墙上、门上画的都是龙，连衣服和杯子上也有龙。|Tā jiā de qiáng shang, mén shang huà de dōu shì lóng, lián yīfu hé bēizi shang yě yǒu lóng.|Dinding dan pintu rumahnya penuh gambar naga, bahkan di baju dan cangkir pun ada naga.
他每天欣赏这些画，还常常对客人说：“龙是最神秘、最美丽的！我真想见一见真的龙！”|Tā měi tiān xīnshǎng zhèxiē huà, hái chángcháng duì kèrén shuō: "Lóng shì zuì shénmì, zuì měilì de! Wǒ zhēn xiǎng jiàn yi jiàn zhēn de lóng!"|Setiap hari dia menikmati gambar-gambar itu dan sering berkata kepada tamu: “Naga itu paling misterius, paling indah! Saya ingin sekali melihat naga sungguhan!”
朋友们都以为，世界上没有人比叶公更爱龙。|Péngyoumen dōu yǐwéi, shìjiè shang méiyǒu rén bǐ Yè Gōng gèng ài lóng.|Teman-temannya mengira tidak ada orang di dunia yang lebih mencintai naga daripada Tuan Ye.
天上的龙听说了这件事，非常感动，决定去看看他。|Tiānshàng de lóng tīngshuō le zhè jiàn shì, fēicháng gǎndòng, juédìng qù kànkan tā.|Naga di langit mendengar hal ini, sangat terharu, dan memutuskan menemuinya.
那天夜里，龙来到叶公家，把头伸进窗户，身体一直伸到客厅里。|Nà tiān yè li, lóng láidào Yè Gōng jiā, bǎ tóu shēnjìn chuānghu, shēntǐ yìzhí shēndào kètīng li.|Malam itu naga datang ke rumah Tuan Ye, menjulurkan kepalanya lewat jendela, badannya sampai ke ruang tamu.
叶公看见了真的龙，吓得脸都白了，一边喊“救命”，一边往外跑。|Yè Gōng kànjiàn le zhēn de lóng, xià de liǎn dōu bái le, yìbiān hǎn "jiù mìng", yìbiān wǎng wài pǎo.|Melihat naga sungguhan, muka Tuan Ye pucat ketakutan; dia lari keluar sambil berteriak “tolong”.
原来，他喜欢的只是自己想象中的龙。|Yuánlái, tā xǐhuan de zhǐshì zìjǐ xiǎngxiàng zhōng de lóng.|Ternyata yang dia sukai hanyalah naga dalam bayangannya sendiri.
后来，人们用“叶公好龙”来形容那些嘴上说喜欢、心里却不是真喜欢的人。|Hòulái, rénmen yòng "Yè Gōng hào lóng" lái xíngróng nàxiē zuǐ shang shuō xǐhuan, xīnli què bú shì zhēn xǐhuan de rén.|Kemudian orang memakai “Tuan Ye mencintai naga” untuk menggambarkan orang yang di mulut berkata suka, tetapi dalam hati tidak sungguh-sungguh suka.`,
      qs: [
        ['叶公家里有什么？', '很多画着龙的东西', '一条真的龙', '很多乐器', '很多诗', 'Teks: 他家的墙上、门上画的都是龙.'],
        ['龙为什么来看叶公？', '听说他喜欢龙，很感动', '叶公给它写了信', '它迷路了', '它想吃东西', 'Teks: 天上的龙听说了这件事，非常感动.'],
        ['叶公看见真的龙以后怎么样？', '吓得往外跑', '高兴得唱歌', '请它喝茶', '给它画画儿', 'Teks: 吓得脸都白了…一边往外跑.'],
        ['“叶公好龙”形容什么样的人？', '不是真喜欢的人', '很勇敢的人', '喜欢画画儿的人', '热情好客的人', 'Teks: 嘴上说喜欢、心里却不是真喜欢的人.']
      ] },
    note: `<p>Dalam ungkapan ini <b>好</b> dibaca <b>hào</b> (gemar), sama seperti di 爱好 dan 好客. Ceritanya tercatat dalam <b>《新序》</b> yang disusun Liu Xiang pada masa Dinasti Han.</p>
<p>Empat novel klasik terbesar (<b>四大名著</b>, sì dà míngzhù): 《西游记》, 《三国演义》, 《水浒传》 dan 《红楼梦》. <b>乐器</b> dibaca <b>yuè</b>qì, sedangkan 快乐 dibaca kuài<b>lè</b>.</p>`
  },
  {
    id: '5-25', title: 'Sejarah', zh: '两千年前的士兵',
    goals: ['Menceritakan peristiwa dan peninggalan sejarah', 'Memakai 于 untuk waktu dalam gaya tulis', 'Memakai 下来 untuk hal yang bertahan sampai kini'],
    words: `
古代|gǔdài|zaman kuno|5|🏺
近代|jìndài|zaman modern awal|5
现代|xiàndài|modern, masa kini|5
名胜古迹|míngshèng gǔjì|tempat wisata dan situs bersejarah|5|🏯
博物馆|bówùguǎn|museum|5|🏛️
文明|wénmíng|peradaban; beradab|5
传统|chuántǒng|tradisi; tradisional|5
保存|bǎocún|menyimpan, melestarikan|5
建筑|jiànzhù|bangunan; arsitektur|5
建立|jiànlì|mendirikan, membentuk|5
流传|liúchuán|tersebar turun-temurun|5
战争|zhànzhēng|perang|5
士兵|shìbīng|prajurit|5|🪖
英雄|yīngxióng|pahlawan|5|🦸
和平|hépíng|perdamaian; damai|5|🕊️
胜利|shènglì|kemenangan; menang|5|✌️
敌人|dírén|musuh|5
枪|qiāng|senapan, senjata api|5
射击|shèjī|menembak|5
去世|qùshì|meninggal dunia|5
伟大|wěidà|agung, besar|5
纪念|jìniàn|memperingati; kenang-kenangan|5
统一|tǒngyī|mempersatukan; seragam|5
宝贵|bǎoguì|berharga|5|💎
胡同|hútòng|gang kecil (Beijing)|5
展览|zhǎnlǎn|pameran; memamerkan|5|🖼️`,
    grammar: [
      { t: 'Pada, di (gaya tulis): V + 于', zh: '于', p: '<span class="pattern">kata kerja + 于 + tahun/tempat</span>: 生于, 建立于, 去世于. Dalam percakapan: 是在…V的.',
        ex: `这个博物馆建立于一九二五年。|Zhège bówùguǎn jiànlì yú yī jiǔ èr wǔ nián.|Museum ini didirikan pada tahun 1925.
那位作家生于上海，去世于北京。|Nà wèi zuòjiā shēng yú Shànghǎi, qùshì yú Běijīng.|Penulis itu lahir di Shanghai dan meninggal di Beijing.` },
      { t: 'Bertahan sampai kini: V + 下来', zh: '流传下来 · 保存下来', p: '<b>下来</b> menyatakan gerak dari masa lalu ke masa kini: 流传, 保存, 留, 坚持 + 下来.',
        ex: `这个传说一直流传下来。|Zhège chuánshuō yìzhí liúchuán xiàlai.|Legenda ini diwariskan turun-temurun.
这些古代的信都保存下来了。|Zhèxiē gǔdài de xìn dōu bǎocún xiàlai le.|Surat-surat kuno ini semuanya masih tersimpan.` },
      { t: 'Pembagian zaman: 古代, 近代, 现代', zh: '古代 · 近代 · 现代', p: 'Dalam sejarah Tiongkok <b>近代</b> umumnya dihitung sejak 1840 (Perang Candu). <b>现代</b> juga berarti “modern”.',
        ex: `古代没有电，人们很早就睡觉。|Gǔdài méiyǒu diàn, rénmen hěn zǎo jiù shuìjiào.|Zaman kuno tidak ada listrik, orang tidur sangat awal.
上海有很多近代建筑。|Shànghǎi yǒu hěn duō jìndài jiànzhù.|Shanghai punya banyak bangunan dari zaman modern awal.
现代人的生活越来越方便。|Xiàndài rén de shēnghuó yuè lái yuè fāngbiàn.|Hidup orang modern makin praktis.` },
      { t: 'Perang dan damai', zh: '战争 · 胜利 · 和平', p: '<b>向 + sasaran + 射击</b>; <b>取得胜利</b> = meraih kemenangan; <b>统一</b> bisa kata kerja atau sifat (统一的意见).',
        ex: `经过多年的战争，国家终于统一了。|Jīngguò duō nián de zhànzhēng, guójiā zhōngyú tǒngyī le.|Setelah perang bertahun-tahun, negara itu akhirnya bersatu.
士兵们向敌人射击。|Shìbīngmen xiàng dírén shèjī.|Para prajurit menembak ke arah musuh.
战争胜利以后，他放下了枪，回到了家。|Zhànzhēng shènglì yǐhòu, tā fàngxià le qiāng, huídào le jiā.|Setelah perang dimenangkan, dia meletakkan senapannya dan pulang.
人人都希望世界和平。|Rénrén dōu xīwàng shìjiè hépíng.|Semua orang berharap dunia damai.` },
      { t: 'Mengenang: 去世, 纪念, 伟大', zh: '去世 · 纪念', p: '<b>去世</b> lebih halus daripada 死, untuk orang. <b>纪念</b> + orang/peristiwa; 留个纪念 = sebagai kenang-kenangan.',
        ex: `为了纪念这位英雄，人们写了很多歌。|Wèile jìniàn zhè wèi yīngxióng, rénmen xiě le hěn duō gē.|Untuk mengenang pahlawan ini, orang menulis banyak lagu.
他是一位伟大的科学家，去年去世了。|Tā shì yí wèi wěidà de kēxuéjiā, qùnián qùshì le.|Dia ilmuwan besar, tahun lalu meninggal dunia.` }
    ],
    dialogs: [
      { title: 'Jalan-jalan di Beijing', lines: `
A|来北京旅游，除了故宫，还应该去哪些名胜古迹？|Lái Běijīng lǚyóu, chúle Gùgōng, hái yīnggāi qù nǎxiē míngshèng gǔjì?|Kalau berwisata ke Beijing, selain Kota Terlarang, situs mana lagi yang harus dikunjungi?
B|我建议你去逛逛胡同，那里保存了很多传统建筑。|Wǒ jiànyì nǐ qù guàngguang hútòng, nàlǐ bǎocún le hěn duō chuántǒng jiànzhù.|Saya sarankan jalan-jalan di hutong, di sana banyak bangunan tradisional yang dilestarikan.
A|胡同是什么？|Hútòng shì shénme?|Hutong itu apa?
B|就是老北京的小街道，两边都是老房子。|Jiù shì lǎo Běijīng de xiǎo jiēdào, liǎngbiān dōu shì lǎo fángzi.|Jalan-jalan kecil Beijing lama, di kedua sisinya rumah-rumah tua.
A|听起来很有意思！那博物馆呢？|Tīng qǐlai hěn yǒu yìsi! Nà bówùguǎn ne?|Kedengarannya menarik! Bagaimana dengan museum?
B|国家博物馆正好有一个展览，介绍中国古代文明。|Guójiā Bówùguǎn zhènghǎo yǒu yí ge zhǎnlǎn, jièshào Zhōngguó gǔdài wénmíng.|Museum Nasional kebetulan ada pameran tentang peradaban Tiongkok kuno.
A|票贵不贵？|Piào guì bu guì?|Tiketnya mahal?
B|不要钱，不过最好提前几天上网取票。|Bú yào qián, búguò zuìhǎo tíqián jǐ tiān shàng wǎng qǔ piào.|Gratis, tetapi sebaiknya ambil tiket daring beberapa hari sebelumnya.
A|这么宝贵的机会，我一定要去！|Zhème bǎoguì de jīhuì, wǒ yídìng yào qù!|Kesempatan yang begitu berharga, saya pasti datang!` }
    ],
    reading: { title: '两千年前的士兵', id: 'Prajurit dari dua ribu tahun lalu', lines: `
一九七四年三月，西安附近很久没下雨，有几个人一起打井找水。|Yī jiǔ qī sì nián sānyuè, Xī'ān fùjìn hěn jiǔ méi xià yǔ, yǒu jǐ ge rén yìqǐ dǎ jǐng zhǎo shuǐ.|Pada Maret 1974, daerah dekat Xi'an lama tidak hujan, dan beberapa orang menggali sumur mencari air.
打到几米深的时候，他们没找到水，却发现了一些破碎的“泥人”。|Dǎdào jǐ mǐ shēn de shíhou, tāmen méi zhǎodào shuǐ, què fāxiàn le yìxiē pòsuì de "nírén".|Setelah beberapa meter, mereka tidak menemukan air, melainkan pecahan “manusia tanah liat”.
专家来了以后，大家才知道，这是两千多年以前的“士兵”。|Zhuānjiā lái le yǐhòu, dàjiā cái zhīdào, zhè shì liǎngqiān duō nián yǐqián de "shìbīng".|Setelah para ahli datang, barulah diketahui bahwa ini “prajurit” dari dua ribu tahun lebih yang lalu.
他们是为秦始皇做的。秦始皇统一了中国，是中国历史上第一位皇帝。|Tāmen shì wèi Qín Shǐhuáng zuò de. Qín Shǐhuáng tǒngyī le Zhōngguó, shì Zhōngguó lìshǐ shang dì yī wèi huángdì.|Mereka dibuat untuk Qin Shi Huang, yang mempersatukan Tiongkok dan menjadi kaisar pertama dalam sejarahnya.
这些士兵跟真人差不多高，有的站着，有的蹲着，仿佛在等待战争开始。|Zhèxiē shìbīng gēn zhēn rén chàbuduō gāo, yǒude zhàn zhe, yǒude dūn zhe, fǎngfú zài děngdài zhànzhēng kāishǐ.|Tinggi prajurit ini hampir sama dengan manusia; ada yang berdiri, ada yang berjongkok, seolah menunggu perang dimulai.
最让人吃惊的是，他们的表情和样子几乎都不一样。|Zuì ràng rén chī jīng de shì, tāmen de biǎoqíng hé yàngzi jīhū dōu bù yíyàng.|Yang paling mengejutkan, ekspresi dan rupa mereka hampir semuanya berbeda.
一九七九年，这里建立了博物馆，全世界的人都可以来参观。|Yī jiǔ qī jiǔ nián, zhèlǐ jiànlì le bówùguǎn, quán shìjiè de rén dōu kěyǐ lái cānguān.|Pada tahun 1979 museum didirikan di sini, orang dari seluruh dunia bisa berkunjung.
这就是有名的“兵马俑”，是中国古代文明留给我们的宝贵礼物。|Zhè jiù shì yǒumíng de "bīngmǎyǒng", shì Zhōngguó gǔdài wénmíng liúgěi wǒmen de bǎoguì lǐwù.|Itulah “prajurit terakota” yang terkenal, hadiah berharga dari peradaban Tiongkok kuno untuk kita.`,
      qs: [
        ['那几个人为什么打井？', '找水', '找皇帝', '建房子', '找黄金', 'Teks: 有几个人一起打井找水.'],
        ['这些“士兵”是为谁做的？', '秦始皇', '西安人', '专家', '博物馆', 'Teks: 他们是为秦始皇做的.'],
        ['最让人吃惊的是什么？', '他们的样子几乎都不一样', '他们非常小', '他们都是站着的', '他们会动', 'Teks: 他们的表情和样子几乎都不一样.'],
        ['一九七九年发生了什么？', '博物馆建立了', '发现了兵马俑', '中国统一了', '展览结束了', 'Teks: 一九七九年，这里建立了博物馆.']
      ] },
    note: `<p>Makam Qin Shi Huang dan <b>兵马俑</b> (bīngmǎyǒng) ditemukan pada 1974 dan menjadi Warisan Dunia UNESCO pada <b>1987</b>. Kosakata bantu: <b>井</b> (jǐng) sumur, <b>泥</b> (ní) tanah liat, <b>破碎</b> (pòsuì) pecah berkeping.</p>
<p><b>去世</b> adalah kata yang sopan untuk “meninggal”; pakailah untuk manusia, bukan hewan. <b>胡同</b> kadang diucapkan dengan nada ringan (hútong), dan dalam percakapan orang Beijing ditambah 儿.</p>`
  },
  {
    id: '5-26', title: 'Hari raya dan adat', zh: '“年”的传说',
    goals: ['Menceritakan perayaan dan adat di kampung halaman', 'Menyapa dan memberi salam dengan sopan', 'Membedakan 纷纷 dan 陆续, 各自 dan 互相'],
    words: `
除夕|chúxī|malam tahun baru Imlek|5|🧨
元旦|yuándàn|1 Januari, tahun baru|5|🎆
国庆节|Guóqìngjié|Hari Nasional|5
庆祝|qìngzhù|merayakan|5|🎉
鞭炮|biānpào|petasan|5|🧨
风俗|fēngsú|adat kebiasaan|5
太极拳|tàijíquán|taijiquan (tai chi)|5
武术|wǔshù|seni bela diri|5|🥋
象棋|xiàngqí|catur Tionghoa|5
热烈|rèliè|hangat, bersemangat|5
气氛|qìfēn|suasana|5
迎接|yíngjiē|menyambut|5
华裔|huáyì|keturunan Tionghoa|5
问候|wènhòu|memberi salam, menanyakan kabar|5
看望|kànwàng|menjenguk, mengunjungi|5
家乡|jiāxiāng|kampung halaman|5|🏡
圆|yuán|bulat|5|⭕
老百姓|lǎobǎixìng|rakyat biasa|5
期待|qīdài|menanti-nantikan|5
盼望|pànwàng|sangat mengharapkan|5
称呼|chēnghu|menyapa; sebutan|5
团|tuán|rombongan|5
集体|jítǐ|kelompok, kolektif|5
戏剧|xìjù|drama, sandiwara|5|🎭
各自|gèzì|masing-masing|5
纷纷|fēnfēn|beramai-ramai, berbondong-bondong|5`,
    grammar: [
      { t: 'Beramai-ramai: 纷纷 vs 陆续', zh: '纷纷', p: '<b>纷纷</b> = banyak orang melakukan hal yang sama pada waktu berdekatan. <b>陆续</b> = satu demi satu, ada jeda.',
        ex: `听到这个好消息，大家纷纷鼓掌。|Tīngdào zhège hǎo xiāoxi, dàjiā fēnfēn gǔ zhǎng.|Mendengar kabar baik itu, semua beramai-ramai bertepuk tangan.
过年以前，人们纷纷回到家乡。|Guò nián yǐqián, rénmen fēnfēn huídào jiāxiāng.|Menjelang tahun baru, orang berbondong-bondong pulang kampung.` },
      { t: 'Masing-masing: 各自 vs 互相', zh: '各自', p: '<b>各自</b> = setiap pihak untuk dirinya sendiri; <b>互相</b> = saling. <b>各自的</b> + benda.',
        ex: `吃完饭，大家各自回家了。|Chīwán fàn, dàjiā gèzì huí jiā le.|Selesai makan, semua pulang ke rumah masing-masing.
每个民族都有各自的风俗。|Měi ge mínzú dōu yǒu gèzì de fēngsú.|Setiap suku punya adat masing-masing.` },
      { t: 'Menantikan: 期待, 盼望, 等待', zh: '期待 · 盼望', p: '<b>等待</b> netral. <b>期待</b> penuh harapan. <b>盼望</b> paling kuat, sering sudah lama. Ketiganya sering diikuti 着.',
        ex: `我期待着跟你见面。|Wǒ qīdài zhe gēn nǐ jiàn miàn.|Saya menantikan pertemuan denganmu.
孩子们盼望着除夕快点儿来。|Háizimen pànwàng zhe chúxī kuài diǎnr lái.|Anak-anak sangat berharap malam tahun baru cepat tiba.` },
      { t: 'Hangat: 热烈, 热闹, 热情', zh: '热烈 · 热闹 · 热情', p: '<b>热烈</b> untuk suasana, tepuk tangan, diskusi. <b>热闹</b> untuk tempat yang ramai. <b>热情</b> untuk orang.',
        ex: `会上的气氛非常热烈。|Huì shang de qìfēn fēicháng rèliè.|Suasana di rapat itu sangat hangat.
这是我们集体的决定。|Zhè shì wǒmen jítǐ de juédìng.|Ini keputusan kelompok kami.
我们旅行团有二十个人，有几位是华裔。|Wǒmen lǚxíng tuán yǒu èrshí ge rén, yǒu jǐ wèi shì huáyì.|Rombongan wisata kami dua puluh orang, beberapa keturunan Tionghoa.` },
      { t: 'Merayakan dan memberi salam', zh: '庆祝 · 迎接 · 看望 · 问候', p: '<b>庆祝</b> + hari/peristiwa; <b>迎接</b> + tamu/tahun baru; <b>看望</b> + orang (datang); <b>问候</b> + orang (salam).',
        ex: `十月一日，大家庆祝国庆节。|Shíyuè yī rì, dàjiā qìngzhù Guóqìngjié.|Tanggal 1 Oktober semua merayakan Hari Nasional.
元旦那天，我给老师打电话问候他。|Yuándàn nà tiān, wǒ gěi lǎoshī dǎ diànhuà wènhòu tā.|Pada tahun baru saya menelepon guru untuk memberi salam.
周末我们去看望爷爷奶奶。|Zhōumò wǒmen qù kànwàng yéye nǎinai.|Akhir pekan kami mengunjungi kakek dan nenek.
中秋节的月亮又大又圆。|Zhōngqiūjié de yuèliang yòu dà yòu yuán.|Bulan pada Festival Pertengahan Musim Gugur besar dan bulat.` }
    ],
    dialogs: [
      { title: 'Rencana malam tahun baru', lines: `
A|安迪，除夕你打算怎么过？|Āndí, chúxī nǐ dǎsuàn zěnme guò?|Andi, malam Imlek kamu mau bagaimana?
B|我要去李月的家乡，跟她一家人一起过。|Wǒ yào qù Lǐ Yuè de jiāxiāng, gēn tā yì jiā rén yìqǐ guò.|Saya mau ke kampung halaman Li Yue, merayakannya bersama keluarganya.
A|太好了！那儿过年的气氛怎么样？|Tài hǎo le! Nàr guò nián de qìfēn zěnmeyàng?|Asyik! Bagaimana suasana tahun baru di sana?
B|据说特别热闹，晚上还有传统戏剧表演。|Jùshuō tèbié rènao, wǎnshang hái yǒu chuántǒng xìjù biǎoyǎn.|Konon ramai sekali, malamnya ada pertunjukan drama tradisional.
A|白天做什么呢？|Báitiān zuò shénme ne?|Siangnya melakukan apa?
B|她爷爷学过武术，要教我打太极拳，还要跟我下象棋。|Tā yéye xué guo wǔshù, yào jiāo wǒ dǎ tàijíquán, hái yào gēn wǒ xià xiàngqí.|Kakeknya pernah belajar bela diri, beliau mau mengajari saya tai chi dan bermain catur Tionghoa.
A|真让人羡慕！别忘了问清楚怎么称呼长辈。|Zhēn ràng rén xiànmù! Bié wàng le wèn qīngchu zěnme chēnghu zhǎngbèi.|Bikin iri! Jangan lupa tanyakan cara menyapa para tetua.
B|放心吧，李月已经教我了。我从元旦就开始盼望这一天了！|Fàng xīn ba, Lǐ Yuè yǐjīng jiāo wǒ le. Wǒ cóng yuándàn jiù kāishǐ pànwàng zhè yì tiān le!|Tenang, Li Yue sudah mengajari. Sejak 1 Januari saya sudah menantikan hari ini!` }
    ],
    reading: { title: '“年”的传说', id: 'Legenda “Nian”', lines: `
传说很久以前，有一只可怕的动物，名字叫“年”。|Chuánshuō hěn jiǔ yǐqián, yǒu yì zhī kěpà de dòngwù, míngzi jiào "Nián".|Menurut legenda, dahulu kala ada binatang mengerikan bernama “Nian”.
它平时住在海里，一到除夕的晚上，就出来吃人。|Tā píngshí zhù zài hǎi li, yí dào chúxī de wǎnshang, jiù chūlai chī rén.|Sehari-hari ia tinggal di laut; begitu malam pergantian tahun tiba, ia keluar memangsa manusia.
老百姓非常害怕，每年除夕都纷纷往山上跑。|Lǎobǎixìng fēicháng hàipà, měi nián chúxī dōu fēnfēn wǎng shān shang pǎo.|Rakyat sangat takut, setiap malam tahun baru mereka berbondong-bondong lari ke gunung.
有一年除夕，来了一位白头发的老人，他说：“别怕，我有办法。”|Yǒu yì nián chúxī, lái le yí wèi bái tóufa de lǎorén, tā shuō: "Bié pà, wǒ yǒu bànfǎ."|Suatu malam tahun baru datang seorang kakek berambut putih; katanya: “Jangan takut, saya punya cara.”
晚上，“年”来了，看见门上贴着红纸，屋子里的灯很亮，它开始发抖。|Wǎnshang, "Nián" lái le, kànjiàn mén shang tiē zhe hóng zhǐ, wūzi li de dēng hěn liàng, tā kāishǐ fādǒu.|Malamnya Nian datang; melihat kertas merah tertempel di pintu dan lampu rumah yang terang, ia mulai gemetar.
这时，老人放起了鞭炮，“年”吓得赶快跑了。|Zhè shí, lǎorén fàngqǐ le biānpào, "Nián" xià de gǎnkuài pǎo le.|Saat itu si kakek menyalakan petasan, dan Nian lari ketakutan.
大家这才知道，“年”最怕红色、亮光和很大的声音。|Dàjiā zhè cái zhīdào, "Nián" zuì pà hóngsè, liàngguāng hé hěn dà de shēngyīn.|Barulah semua tahu bahwa Nian paling takut pada warna merah, cahaya terang dan suara keras.
从此，每到除夕，人们就贴红纸、放鞭炮，热热闹闹地迎接新年。|Cóngcǐ, měi dào chúxī, rénmen jiù tiē hóng zhǐ, fàng biānpào, rèrenàonào de yíngjiē xīnnián.|Sejak itu, setiap malam tahun baru orang menempel kertas merah dan menyalakan petasan, menyambut tahun baru dengan meriah.`,
      qs: [
        ['“年”什么时候出来？', '除夕的晚上', '元旦的早上', '每天晚上', '国庆节', 'Teks: 一到除夕的晚上，就出来吃人.'],
        ['以前老百姓怎么做？', '往山上跑', '放鞭炮', '跟“年”打架', '请“年”吃饭', 'Teks: 每年除夕都纷纷往山上跑.'],
        ['“年”不怕什么？', '白头发', '红色', '亮光', '很大的声音', 'Teks: “年”最怕红色、亮光和很大的声音.'],
        ['从此以后，人们除夕做什么？', '贴红纸、放鞭炮', '去海边', '早早睡觉', '不开灯', 'Teks: 人们就贴红纸、放鞭炮.']
      ] },
    note: `<p>Perayaan Imlek (<b>春节</b>) masuk daftar Warisan Budaya Takbenda UNESCO pada <b>Desember 2024</b>, dan <b>太极拳</b> pada <b>Desember 2020</b>. Kini banyak kota di Tiongkok membatasi petasan karena alasan keselamatan dan polusi.</p>
<p><b>圆</b> melambangkan keutuhan: <b>团圆</b> (tuányuán) = keluarga berkumpul lengkap, inti malam 除夕. <b>贴</b> (tiē) = menempelkan. <b>华裔</b> lahir dan berkewarganegaraan negara lain; <b>华侨</b> (huáqiáo) warga negara Tiongkok yang tinggal di luar negeri.</p>`
  },
  {
    id: '5-27', title: 'Cuaca dan bentang alam', zh: '同一天，两个季节',
    goals: ['Membaca prakiraan cuaca dan menggambarkan alam', 'Memakai kalimat cuaca tanpa pelaku', 'Memakai 不是…就是… dan hasil 晒/冻'],
    words: `
彩虹|cǎihóng|pelangi|5|🌈
闪电|shǎndiàn|kilat; berkilat|5|⚡
雷|léi|guntur, petir|5
雾|wù|kabut|5|🌫️
天空|tiānkōng|langit|5
沙漠|shāmò|gurun|5|🏜️
沙滩|shātān|pantai pasir|5|🏖️
岛屿|dǎoyǔ|pulau-pulau|5|🏝️
陆地|lùdì|daratan|5
池塘|chítáng|kolam|5
岸|àn|tepi (air), pantai|5
潮湿|cháoshī|lembap (tidak nyaman)|5
湿润|shīrùn|lembap (menyegarkan)|5
干燥|gānzào|kering|5
冻|dòng|membeku; kedinginan|5|🧊
晒|shài|menjemur; terpanggang matahari|5|☀️
温暖|wēnnuǎn|hangat|5
洞|dòng|lubang, gua|5
风景|fēngjǐng|pemandangan|5|🏞️
地理|dìlǐ|geografi|5
面积|miànjī|luas (wilayah)|5
广大|guǎngdà|luas; (orang) banyak|5
浅|qiǎn|dangkal; muda (warna)|5
预报|yùbào|prakiraan; meramalkan|5
飘|piāo|melayang (tertiup angin)|5
土地|tǔdì|tanah, lahan|5`,
    grammar: [
      { t: 'Kalimat cuaca tanpa pelaku', zh: '打雷 · 闪电 · 有雾', p: 'Fenomena alam diletakkan <b>setelah</b> kata kerja: 下雨, 刮风, 打雷, 出彩虹.',
        ex: `又打雷又闪电，快关窗户！|Yòu dǎ léi yòu shǎndiàn, kuài guān chuānghu!|Ada guntur dan kilat, cepat tutup jendela!
雨停了，天空出现了彩虹。|Yǔ tíng le, tiānkōng chūxiàn le cǎihóng.|Hujan berhenti, di langit muncul pelangi.
雪花在风中飘着。|Xuěhuā zài fēng zhōng piāo zhe.|Butiran salju melayang ditiup angin.` },
      { t: 'Kalau bukan … pasti …: 不是 … 就是 …', zh: '不是……就是……', p: 'Hanya ada dua kemungkinan atau dua hal yang bergantian. Beda dengan 不是…而是… (bukan … melainkan …).',
        ex: `这个月不是下雨，就是有雾。|Zhège yuè bú shì xià yǔ, jiù shì yǒu wù.|Bulan ini kalau tidak hujan ya berkabut.
周末他不是睡觉，就是看电视。|Zhōumò tā bú shì shuìjiào, jiù shì kàn diànshì.|Akhir pekan kerjanya kalau tidak tidur ya menonton televisi.` },
      { t: 'Hasil dari dingin dan matahari: 冻 / 晒 + hasil', zh: '冻红 · 晒黑 · 晒干', p: '<b>冻</b> dan <b>晒</b> + sifat = akibatnya. <b>晒太阳</b> = berjemur.',
        ex: `外面太冷了，手都冻红了。|Wàimiàn tài lěng le, shǒu dōu dòng hóng le.|Di luar terlalu dingin, tangan sampai merah kedinginan.
她在沙滩上晒黑了。|Tā zài shātān shang shài hēi le.|Kulitnya menghitam karena berjemur di pantai.
把衣服拿到外面晒一晒吧。|Bǎ yīfu nádào wàimiàn shài yi shài ba.|Jemurlah bajunya di luar.` },
      { t: 'Lembap dan kering: 潮湿, 湿润, 干燥', zh: '潮湿 · 湿润 · 干燥', p: '<b>潮湿</b> bernada tidak nyaman (apek), <b>湿润</b> bernada positif. Lawannya 干燥.',
        ex: `这个洞里又暗又潮湿。|Zhège dòng li yòu àn yòu cháoshī.|Di dalam gua ini gelap dan lembap.
海边的空气很湿润，对皮肤好。|Hǎibiān de kōngqì hěn shīrùn, duì pífū hǎo.|Udara tepi laut lembap segar, baik untuk kulit.
北方的冬天很干燥，要多喝水。|Běifāng de dōngtiān hěn gānzào, yào duō hē shuǐ.|Musim dingin di utara kering, harus banyak minum.` },
      { t: 'Ukuran alam: 面积, 深, 浅', zh: '面积 · 广大 · 浅', p: '<b>面积</b> 很大/很小 (bukan 很多). <b>广大</b> hanya di depan kata benda: 广大的土地, 广大观众 (khalayak penonton).',
        ex: `池塘的水很浅，只有半米深。|Chítáng de shuǐ hěn qiǎn, zhǐ yǒu bàn mǐ shēn.|Air kolamnya dangkal, dalamnya hanya setengah meter.
印尼有一万七千多个岛屿。|Yìnní yǒu yíwàn qīqiān duō ge dǎoyǔ.|Indonesia punya lebih dari tujuh belas ribu pulau.
地球上海洋的面积比陆地大得多。|Dìqiú shang hǎiyáng de miànjī bǐ lùdì dà de duō.|Di bumi, luas lautan jauh lebih besar daripada daratan.
西北有广大的土地，可是人很少。|Xīběi yǒu guǎngdà de tǔdì, kěshì rén hěn shǎo.|Di barat laut tanahnya luas, tetapi penduduknya sedikit.` }
    ],
    dialogs: [
      { title: 'Jadi ke pulau?', lines: `
A|天气预报说明天有雷雨，咱们还去岛上玩儿吗？|Tiānqì yùbào shuō míngtiān yǒu léiyǔ, zánmen hái qù dǎo shang wánr ma?|Prakiraan cuaca bilang besok hujan petir, kita tetap ke pulau?
B|没关系，雨下午才下，上午可以在沙滩上晒太阳。|Méi guānxi, yǔ xiàwǔ cái xià, shàngwǔ kěyǐ zài shātān shang shài tàiyáng.|Tidak apa-apa, hujannya baru sore, paginya bisa berjemur di pantai.
A|坐船到那儿要多长时间？|Zuò chuán dào nàr yào duō cháng shíjiān?|Naik kapal ke sana berapa lama?
B|半个小时左右。那儿的风景特别美，还有一个很大的山洞。|Bàn ge xiǎoshí zuǒyòu. Nàr de fēngjǐng tèbié měi, hái yǒu yí ge hěn dà de shāndòng.|Sekitar setengah jam. Pemandangannya indah sekali, ada juga gua besar.
A|水深吗？我不太会游泳。|Shuǐ shēn ma? Wǒ bú tài huì yóu yǒng.|Airnya dalam? Saya kurang bisa berenang.
B|岸边的水很浅，没问题。|Àn biān de shuǐ hěn qiǎn, méi wèntí.|Air di tepinya dangkal, tidak masalah.
A|要带什么呢？|Yào dài shénme ne?|Perlu membawa apa?
B|帽子和雨伞。那儿又热又潮湿，跟你们北方干燥的天气完全不一样。|Màozi hé yǔsǎn. Nàr yòu rè yòu cháoshī, gēn nǐmen běifāng gānzào de tiānqì wánquán bù yíyàng.|Topi dan payung. Di sana panas dan lembap, beda sekali dengan cuaca kering di utara tempat kalian.
A|好！希望下完雨能看见彩虹。|Hǎo! Xīwàng xiàwán yǔ néng kànjiàn cǎihóng.|Baik! Semoga setelah hujan bisa melihat pelangi.` }
    ],
    reading: { title: '同一天，两个季节', id: 'Hari yang sama, dua musim', lines: `
中国的面积很大，各地的地理情况也不一样，所以同一天的天气可能完全不同。|Zhōngguó de miànjī hěn dà, gè dì de dìlǐ qíngkuàng yě bù yíyàng, suǒyǐ tóng yì tiān de tiānqì kěnéng wánquán bù tóng.|Wilayah Tiongkok sangat luas dan keadaan geografinya berbeda-beda, jadi cuaca pada hari yang sama bisa sama sekali berlainan.
一月，在最北边的漠河，天空飘着雪，河水冻得像石头一样硬。|Yīyuè, zài zuì běibiān de Mòhé, tiānkōng piāo zhe xuě, hé shuǐ dòng de xiàng shítou yíyàng yìng.|Pada bulan Januari di Mohe, ujung utara, salju melayang di langit dan air sungai membeku sekeras batu.
二〇二三年一月二十二日，那儿的气温低到了零下五十三度。|Èr líng èr sān nián yīyuè èrshí'èr rì, nàr de qìwēn dīdào le líng xià wǔshísān dù.|Pada 22 Januari 2023, suhu di sana turun sampai minus lima puluh tiga derajat.
在这样的日子出门，眉毛和头发很快就会变白。|Zài zhèyàng de rìzi chū mén, méimao hé tóufa hěn kuài jiù huì biànbái.|Kalau keluar rumah pada hari seperti itu, alis dan rambut segera memutih.
可是，在南方的海南岛，天气仍然很温暖，人们在沙滩上晒太阳、游泳。|Kěshì, zài nánfāng de Hǎinán Dǎo, tiānqì réngrán hěn wēnnuǎn, rénmen zài shātān shang shài tàiyáng, yóu yǒng.|Tetapi di Pulau Hainan di selatan cuaca tetap hangat, orang berjemur dan berenang di pantai.
西北有广大的沙漠，非常干燥，一年也下不了几次雨。|Xīběi yǒu guǎngdà de shāmò, fēicháng gānzào, yì nián yě xiàbuliǎo jǐ cì yǔ.|Di barat laut ada gurun yang luas dan sangat kering, setahun hanya beberapa kali hujan.
所以，冬天去中国旅行以前，一定要先看天气预报。|Suǒyǐ, dōngtiān qù Zhōngguó lǚxíng yǐqián, yídìng yào xiān kàn tiānqì yùbào.|Karena itu, sebelum bepergian ke Tiongkok pada musim dingin, lihat dulu prakiraan cuacanya.
说不定，你早上还穿着厚厚的大衣，傍晚就在海边散步了！|Shuōbudìng, nǐ zǎoshang hái chuān zhe hòuhòu de dàyī, bàngwǎn jiù zài hǎibiān sàn bù le!|Siapa tahu paginya kamu masih memakai mantel tebal, petangnya sudah berjalan-jalan di tepi laut!`,
      qs: [
        ['为什么同一天的天气会完全不同？', '中国的面积很大', '天气预报不准', '人们穿得不一样', '季节变化太快', 'Teks: 中国的面积很大…同一天的天气可能完全不同.'],
        ['漠河在中国的哪儿？', '最北边', '最南边', '西北的沙漠里', '海边', 'Teks: 在最北边的漠河.'],
        ['一月的海南岛怎么样？', '很温暖', '飘着雪', '非常干燥', '天天有雾', 'Teks: 天气仍然很温暖.'],
        ['作者建议去旅行以前做什么？', '看天气预报', '学游泳', '买大衣', '学地理', 'Teks: 一定要先看天气预报.']
      ] },
    note: `<p>Hanzi cuaca berbagi komponen <b>雨</b> (hujan) di atas: 雪 salju, 雷 guntur, 雾 kabut, 零 nol. Suhu −53 °C di Mohe pada 22 Januari 2023 adalah yang terendah yang pernah tercatat di Tiongkok.</p>
<p>Suhu dibaca <b>零下</b> + angka + <b>度</b> untuk minus: 零下五度. <b>洞</b> (dòng, gua) dan <b>冻</b> (dòng, beku) bunyinya sama. Warna muda disebut <b>浅</b>: 浅蓝色 = biru muda.</p>`
  },
  {
    id: '5-28', title: 'Hewan dan pedesaan', zh: '守株待兔',
    goals: ['Bercerita tentang hewan dan kehidupan desa', 'Memakai satuan 朵, 颗, 群 dan 匹', 'Memakai 一朵朵 dan 飞来飞去'],
    words: `
兔子|tùzi|kelinci|5|🐰
猴子|hóuzi|monyet|5|🐵
狮子|shīzi|singa|5|🦁
大象|dàxiàng|gajah|5|🐘
猪|zhū|babi|5|🐷
老鼠|lǎoshǔ|tikus|5|🐭
蛇|shé|ular|5|🐍
昆虫|kūnchóng|serangga|5|🐞
蜜蜂|mìfēng|lebah|5|🐝
蝴蝶|húdié|kupu-kupu|5|🦋
宠物|chǒngwù|hewan peliharaan|5|🐾
尾巴|wěiba|ekor|5
翅膀|chìbǎng|sayap|5|🪽
竹子|zhúzi|bambu|5|🎋
根|gēn|akar; (satuan benda panjang)|5
果实|guǒshí|buah (hasil tanaman)|5
朵|duǒ|(satuan bunga, awan)|5|🌸
颗|kē|(satuan benda kecil bulat)|5
群|qún|kawanan, rombongan|5
匹|pǐ|(satuan kuda)|5|🐎
生长|shēngzhǎng|tumbuh|5|🌱
农业|nóngyè|pertanian|5|🌾
农民|nóngmín|petani|5|🧑‍🌾
农村|nóngcūn|pedesaan|5
钓|diào|memancing|5|🎣
躲藏|duǒcáng|bersembunyi|5`,
    grammar: [
      { t: 'Satuan: 朵, 颗, 群, 匹, 根', zh: '朵 · 颗 · 群 · 匹 · 根', p: '一<b>朵</b>花/云, 一<b>颗</b>牙/星星/糖, 一<b>群</b>人/羊, 一<b>匹</b>马, 一<b>根</b>竹子/香肠.',
        ex: `她手里拿着一朵红花。|Tā shǒu li ná zhe yì duǒ hóng huā.|Di tangannya ada setangkai bunga merah.
他骑着一匹白马。|Tā qí zhe yì pǐ bái mǎ.|Dia menunggang seekor kuda putih.
草地上有一群羊。|Cǎodì shang yǒu yì qún yáng.|Di padang rumput ada sekawanan domba.
孩子掉了一颗牙。|Háizi diào le yì kē yá.|Gigi anak itu tanggal satu.` },
      { t: 'Banyak dan satu per satu: 一 + satuan ganda', zh: '一朵朵 · 一群群', p: '<span class="pattern">一 + satuan + satuan (+ 的)</span>: menggambarkan jumlah yang banyak, terlihat satu per satu.',
        ex: `树上开着一朵朵白花。|Shù shang kāi zhe yì duǒduǒ bái huā.|Di pohon mekar bunga-bunga putih.
秋天，一群群鸟飞向南方。|Qiūtiān, yì qúnqún niǎo fēi xiàng nánfāng.|Pada musim gugur, kawanan demi kawanan burung terbang ke selatan.` },
      { t: 'Ke sana kemari: V来V去', zh: '飞来飞去', p: '<span class="pattern">V + 来 + V + 去</span>: gerak berulang tanpa arah tetap; juga 想来想去 (menimbang-nimbang).',
        ex: `蝴蝶在花园里飞来飞去。|Húdié zài huāyuán li fēi lái fēi qù.|Kupu-kupu terbang ke sana kemari di taman.
猴子在树上跳来跳去。|Hóuzi zài shù shang tiào lái tiào qù.|Monyet melompat-lompat di pohon.
我想来想去，还是决定不去了。|Wǒ xiǎng lái xiǎng qù, háishi juédìng bú qù le.|Setelah menimbang-nimbang, saya memutuskan tidak pergi.` },
      { t: 'Tumbuh: 生长, 成长, 长', zh: '生长 · 成长', p: '<b>生长</b> untuk tanaman dan badan; <b>成长</b> untuk orang (kedewasaan). Lisan: <b>长</b> (zhǎng).',
        ex: `竹子生长得非常快。|Zhúzi shēngzhǎng de fēicháng kuài.|Bambu tumbuh sangat cepat.
这棵树的根很深，秋天有很多果实。|Zhè kē shù de gēn hěn shēn, qiūtiān yǒu hěn duō guǒshí.|Akar pohon ini dalam, pada musim gugur buahnya banyak.` },
      { t: 'Dunia hewan', zh: '动物', p: 'Hewan umumnya bersatuan <b>只</b>; <b>头</b> untuk 猪, 牛, 大象, 狮子; <b>条</b> untuk 蛇, 鱼, 狗.',
        ex: `动物园里有狮子、大象和蛇。|Dòngwùyuán li yǒu shīzi, dàxiàng hé shé.|Di kebun binatang ada singa, gajah dan ular.
蜜蜂是有翅膀的昆虫。|Mìfēng shì yǒu chìbǎng de kūnchóng.|Lebah adalah serangga bersayap.
老鼠躲藏在床下面。|Lǎoshǔ duǒcáng zài chuáng xiàmiàn.|Tikus bersembunyi di bawah tempat tidur.
这只宠物狗的尾巴真短！|Zhè zhī chǒngwù gǒu de wěiba zhēn duǎn!|Ekor anjing peliharaan ini pendek sekali!` }
    ],
    dialogs: [
      { title: 'Akhir pekan di desa', lines: `
A|周末你去哪儿了？|Zhōumò nǐ qù nǎr le?|Akhir pekan kamu ke mana?
B|去了农村，住在一位农民朋友家里。|Qù le nóngcūn, zhù zài yí wèi nóngmín péngyou jiā li.|Ke pedesaan, menginap di rumah teman petani.
A|那儿有什么好玩儿的？|Nàr yǒu shénme hǎowánr de?|Ada apa yang asyik di sana?
B|早上听他介绍农业知识，下午在池塘边钓鱼。|Zǎoshang tīng tā jièshào nóngyè zhīshi, xiàwǔ zài chítáng biān diào yú.|Pagi mendengarkan dia menjelaskan pertanian, sorenya memancing di kolam.
A|钓到了吗？|Diàodào le ma?|Dapat ikan?
B|钓到了三条！他家还有很多兔子和猪。|Diàodào le sān tiáo! Tā jiā hái yǒu hěn duō tùzi hé zhū.|Dapat tiga ekor! Di rumahnya juga banyak kelinci dan babi.
A|你不是最怕昆虫吗？|Nǐ bú shì zuì pà kūnchóng ma?|Bukankah kamu paling takut serangga?
B|是啊，晚上飞进来一只大蝴蝶，吓了我一跳！|Shì a, wǎnshang fēi jìnlai yì zhī dà húdié, xià le wǒ yí tiào!|Iya, malamnya ada kupu-kupu besar terbang masuk, bikin kaget!
A|哈哈！下次带我一起去吧。|Hāhā! Xià cì dài wǒ yìqǐ qù ba.|Haha! Lain kali ajak aku ya.` }
    ],
    reading: { title: '守株待兔', id: 'Menunggu kelinci di bawah pohon', lines: `
从前，有一位农民，每天在地里辛苦地工作。|Cóngqián, yǒu yí wèi nóngmín, měi tiān zài dì li xīnkǔ de gōngzuò.|Dahulu ada seorang petani yang setiap hari bekerja keras di ladang.
一天，一只兔子跑得太快，撞到树上，死了。|Yì tiān, yì zhī tùzi pǎo de tài kuài, zhuàngdào shù shang, sǐ le.|Suatu hari seekor kelinci berlari terlalu cepat, menabrak pohon, dan mati.
农民高兴极了：“我什么都没做，就有兔子吃了！”|Nóngmín gāoxìng jí le: "Wǒ shénme dōu méi zuò, jiù yǒu tùzi chī le!"|Petani itu gembira sekali: “Saya tidak berbuat apa-apa, sudah dapat kelinci untuk dimakan!”
那天夜里，他躺在床上想：“要是每天都有兔子撞到树上，我何必那么辛苦呢？”|Nà tiān yè li, tā tǎng zài chuáng shang xiǎng: "Yàoshi měi tiān dōu yǒu tùzi zhuàngdào shù shang, wǒ hébì nàme xīnkǔ ne?"|Malam itu, di tempat tidur dia berpikir: “Kalau setiap hari ada kelinci menabrak pohon, untuk apa saya bersusah payah?”
从第二天开始，他不再工作，天天坐在那棵树下等兔子。|Cóng dì èr tiān kāishǐ, tā bú zài gōngzuò, tiāntiān zuò zài nà kē shù xià děng tùzi.|Mulai keesokan harinya dia tidak lagi bekerja, setiap hari duduk di bawah pohon itu menunggu kelinci.
一天过去了，一个月过去了，他连兔子的尾巴都没看到。|Yì tiān guòqu le, yí ge yuè guòqu le, tā lián tùzi de wěiba dōu méi kàndào.|Sehari berlalu, sebulan berlalu, ekor kelinci pun tidak terlihat.
结果，兔子没等到，地里的粮食也没有了，他成了大家的笑话。|Jiéguǒ, tùzi méi děngdào, dì li de liángshi yě méiyǒu le, tā chéng le dàjiā de xiàohua.|Akhirnya kelinci tidak didapat, hasil ladang pun habis, dan dia menjadi bahan tertawaan.
后来，人们用“守株待兔”来形容自己不努力、只等好事发生的人。|Hòulái, rénmen yòng "shǒu zhū dài tù" lái xíngróng zìjǐ bù nǔlì, zhǐ děng hǎoshì fāshēng de rén.|Kemudian orang memakai “menunggu kelinci di bawah pohon” untuk menggambarkan orang yang tidak berusaha dan hanya menunggu hal baik terjadi.`,
      qs: [
        ['兔子是怎么死的？', '撞到了树上', '被农民打死的', '病死的', '被狗咬死的', 'Teks: 跑得太快，撞到树上，死了.'],
        ['从第二天开始，农民做什么？', '坐在树下等兔子', '更努力地工作', '去钓鱼', '搬到城里', 'Teks: 天天坐在那棵树下等兔子.'],
        ['最后农民得到了什么？', '什么都没得到', '一群兔子', '很多粮食', '一匹马', 'Teks: 兔子没等到，地里的粮食也没有了.'],
        ['“守株待兔”形容什么样的人？', '不努力、只等好事的人', '喜欢动物的人', '跑得很快的人', '非常勤奋的人', 'Teks: 自己不努力、只等好事发生的人.']
      ] },
    note: `<p>Cerita ini juga dari <b>《韩非子》</b> (bab 五蠹). <b>守</b> menjaga, <b>株</b> tunggul pohon, <b>待</b> menunggu, <b>兔</b> kelinci. <b>地里</b> (dì li) = di ladang, <b>星星</b> (xīngxing) = bintang.</p>
<p>Dua belas shio (<b>十二生肖</b>, shí'èr shēngxiào): 鼠 牛 虎 兔 龙 蛇 马 羊 猴 鸡 狗 猪. Menanyakan shio adalah cara halus untuk mengetahui usia: <b>你属什么？</b> (Nǐ shǔ shénme?)</p>`
  },
  {
    id: '5-29', title: 'Bencana dan perlindungan', zh: '一节地理课',
    goals: ['Melaporkan keadaan darurat dan menyebut akibatnya', 'Membedakan 造成, 导致 dan 引起', 'Membedakan 爱护 dan 爱惜, 多亏 dan 幸亏'],
    words: `
灾害|zāihài|bencana|5
地震|dìzhèn|gempa bumi|5
着火|zháo huǒ|kebakaran, terbakar|5|🔥
燃烧|ránshāo|membakar, menyala|5
破坏|pòhuài|merusak|5
危害|wēihài|membahayakan; bahaya|5
资源|zīyuán|sumber daya|5
爱护|àihù|merawat, menjaga|5
爱惜|àixī|menghargai, tidak menyia-nyiakan|5
灰|huī|abu, debu; abu-abu|5
灰尘|huīchén|debu|5
措施|cuòshī|langkah, tindakan|5
采取|cǎiqǔ|mengambil (tindakan, cara)|5
预防|yùfáng|mencegah|5
威胁|wēixié|mengancam; ancaman|5
控制|kòngzhì|mengendalikan|5
恶劣|èliè|sangat buruk|5
造成|zàochéng|mengakibatkan|5
导致|dǎozhì|menyebabkan (hasil buruk)|5
阻止|zǔzhǐ|mencegah, menghentikan|5
后果|hòuguǒ|akibat (buruk)|5
消失|xiāoshī|menghilang|5
紧急|jǐnjí|darurat, mendesak|5|🚨
平安|píng'ān|selamat, aman|5
漏|lòu|bocor; terlewat|5|💧
多亏|duōkuī|untung ada, berkat|5`,
    grammar: [
      { t: 'Mengakibatkan: 造成, 导致, 引起', zh: '造成 · 导致 · 引起', p: '<b>造成</b> + 损失/影响 (hasilnya benda). <b>导致</b> + peristiwa buruk (boleh kalimat). <b>引起</b> netral: 引起注意.',
        ex: `那次地震造成了很大的损失。|Nà cì dìzhèn zàochéng le hěn dà de sǔnshī.|Gempa itu mengakibatkan kerugian besar.
不注意安全，会导致严重的后果。|Bú zhùyì ānquán, huì dǎozhì yánzhòng de hòuguǒ.|Tidak memperhatikan keselamatan bisa berakibat parah.
恶劣的天气导致航班推迟。|Èliè de tiānqì dǎozhì hángbān tuīchí.|Cuaca buruk menyebabkan penerbangan ditunda.` },
      { t: 'Berkat seseorang: 多亏 vs 幸亏', zh: '多亏', p: '<b>多亏</b> = berkat bantuan orang (ada rasa terima kasih), boleh 多亏了你. <b>幸亏</b> = untung karena kebetulan.',
        ex: `多亏了你，我才没迟到。|Duōkuī le nǐ, wǒ cái méi chídào.|Berkat kamu, saya tidak terlambat.
多亏医生及时治疗，他很快就恢复了。|Duōkuī yīshēng jíshí zhìliáo, tā hěn kuài jiù huīfù le.|Berkat dokter yang segera merawat, dia cepat pulih.` },
      { t: 'Bertindak: 采取措施, 预防, 阻止, 控制', zh: '采取措施', p: '<b>采取</b> + 措施/办法/态度. <b>预防</b> = sebelum terjadi; <b>阻止</b> = menghentikan yang akan atau sedang terjadi; <b>控制住</b> = berhasil dikendalikan.',
        ex: `我们应该采取措施预防火灾。|Wǒmen yīnggāi cǎiqǔ cuòshī yùfáng huǒzāi.|Kita harus mengambil langkah untuk mencegah kebakaran.
他要走，谁也阻止不了他。|Tā yào zǒu, shéi yě zǔzhǐ bu liǎo tā.|Dia mau pergi, siapa pun tidak bisa menghentikannya.
别激动，控制一下自己的情绪。|Bié jīdòng, kòngzhì yíxià zìjǐ de qíngxù.|Jangan emosi, kendalikan dirimu.` },
      { t: 'Menjaga: 爱护, 爱惜, 保护', zh: '爱护 · 爱惜 · 保护', p: '<b>保护</b> = melindungi dari bahaya. <b>爱护</b> = merawat dengan sayang (tanaman, barang umum). <b>爱惜</b> = tidak menyia-nyiakan (makanan, waktu).',
        ex: `请爱护花草。|Qǐng àihù huācǎo.|Mohon jaga tanaman.
爷爷常说，要爱惜粮食。|Yéye cháng shuō, yào àixī liángshi.|Kakek sering berkata, hargailah makanan.
水是非常宝贵的资源。|Shuǐ shì fēicháng bǎoguì de zīyuán.|Air adalah sumber daya yang sangat berharga.` },
      { t: 'Merusak dan mengancam', zh: '破坏 · 危害 · 威胁', p: '<b>破坏</b> + lingkungan/hubungan; <b>危害</b> + kesehatan/masyarakat; <b>威胁</b> + nyawa/keamanan atau orang.',
        ex: `抽烟危害健康。|Chōu yān wēihài jiànkāng.|Merokok membahayakan kesehatan.
森林被破坏，很多动物慢慢消失了。|Sēnlín bèi pòhuài, hěn duō dòngwù mànmàn xiāoshī le.|Hutan dirusak, banyak hewan perlahan menghilang.
污染威胁着我们的健康。|Wūrǎn wēixié zhe wǒmen de jiànkāng.|Polusi mengancam kesehatan kita.
房子漏水了，桌子上都是灰尘和水。|Fángzi lòu shuǐ le, zhuōzi shang dōu shì huīchén hé shuǐ.|Rumahnya bocor, di atas meja penuh debu dan air.
木头燃烧以后变成了灰。|Mùtou ránshāo yǐhòu biànchéng le huī.|Setelah terbakar, kayu menjadi abu.` }
    ],
    dialogs: [
      { title: 'Menelepon pemadam', lines: `
A|喂，您好！我们楼着火了！|Wéi, nín hǎo! Wǒmen lóu zháo huǒ le!|Halo! Gedung kami kebakaran!
B|别慌张！请告诉我地址。|Bié huāngzhāng! Qǐng gàosu wǒ dìzhǐ.|Jangan panik! Tolong sebutkan alamatnya.
A|北京路二十号，三层的厨房正在燃烧！|Běijīng Lù èrshí hào, sān céng de chúfáng zhèngzài ránshāo!|Jalan Beijing nomor 20, dapur di lantai tiga sedang terbakar!
B|有没有人受伤？|Yǒu méiyǒu rén shòu shāng?|Ada yang terluka?
A|没有，大家都下楼了，很平安。|Méiyǒu, dàjiā dōu xià lóu le, hěn píng'ān.|Tidak, semua sudah turun dan selamat.
B|情况紧急，请离开大楼，千万别坐电梯！我们五分钟就到。|Qíngkuàng jǐnjí, qǐng líkāi dà lóu, qiānwàn bié zuò diàntī! Wǒmen wǔ fēnzhōng jiù dào.|Keadaannya darurat, tinggalkan gedung, jangan naik lift! Kami tiba lima menit lagi.
A|谢谢你们！火终于被控制住了。|Xièxie nǐmen! Huǒ zhōngyú bèi kòngzhì zhù le.|Terima kasih! Apinya akhirnya terkendali.
B|多亏你及时打电话，没造成严重的后果。以后要注意预防。|Duōkuī nǐ jíshí dǎ diànhuà, méi zàochéng yánzhòng de hòuguǒ. Yǐhòu yào zhùyì yùfáng.|Berkat Anda segera menelepon, akibatnya tidak parah. Lain kali perhatikan pencegahannya.` }
    ],
    reading: { title: '一节地理课', id: 'Sebuah pelajaran geografi', lines: `
二〇〇四年十二月二十六日，一个十岁的英国女孩儿跟家人在泰国的沙滩上散步。|Èr líng líng sì nián shí'èryuè èrshíliù rì, yí ge shí suì de Yīngguó nǚháir gēn jiārén zài Tàiguó de shātān shang sàn bù.|Pada 26 Desember 2004, seorang anak perempuan Inggris berumur sepuluh tahun berjalan-jalan dengan keluarganya di pantai Thailand.
她忽然发现，海水很奇怪，水面上都是白色的泡泡。|Tā hūrán fāxiàn, hǎishuǐ hěn qíguài, shuǐmiàn shang dōu shì báisè de pàopao.|Tiba-tiba dia melihat air laut aneh, permukaannya penuh buih putih.
她想起了两个星期以前的地理课：老师说过，这是海啸要来的信号。|Tā xiǎngqǐ le liǎng ge xīngqī yǐqián de dìlǐ kè: lǎoshī shuō guo, zhè shì hǎixiào yào lái de xìnhào.|Dia teringat pelajaran geografi dua minggu sebelumnya: kata guru, ini tanda tsunami akan datang.
她着急地告诉爸爸妈妈，可是妈妈最初没看出有什么危险。|Tā zháojí de gàosu bàba māma, kěshì māma zuìchū méi kànchū yǒu shénme wēixiǎn.|Dengan cemas dia memberi tahu ayah dan ibunya, tetapi mula-mula ibunya tidak melihat bahaya apa pun.
女孩儿没有放弃，一直大声地喊。爸爸相信了她，马上告诉了宾馆的服务员。|Nǚháir méiyǒu fàngqì, yìzhí dàshēng de hǎn. Bàba xiāngxìn le tā, mǎshàng gàosu le bīnguǎn de fúwùyuán.|Anak itu tidak menyerah dan terus berteriak. Ayahnya percaya dan segera memberi tahu petugas hotel.
情况紧急，大家立刻离开了沙滩。不久，海啸真的来了。|Qíngkuàng jǐnjí, dàjiā lìkè líkāi le shātān. Bùjiǔ, hǎixiào zhēn de lái le.|Keadaannya darurat, semua segera meninggalkan pantai. Tak lama kemudian tsunami benar-benar datang.
那次地震和海啸是非常严重的灾害，在很多国家一共造成二十多万人死亡。|Nà cì dìzhèn hé hǎixiào shì fēicháng yánzhòng de zāihài, zài hěn duō guójiā yígòng zàochéng èrshí duō wàn rén sǐwáng.|Gempa dan tsunami itu bencana yang sangat dahsyat, menewaskan total lebih dari dua ratus ribu orang di banyak negara.
可是，这个沙滩上的一百来人都平安，多亏了这个女孩儿。|Kěshì, zhège shātān shang de yìbǎi lái rén dōu píng'ān, duōkuī le zhège nǚháir.|Tetapi sekitar seratus orang di pantai ini selamat, berkat anak perempuan ini.
一节地理课，救了很多人的生命。|Yì jié dìlǐ kè, jiù le hěn duō rén de shēngmìng.|Sebuah pelajaran geografi menyelamatkan nyawa banyak orang.`,
      qs: [
        ['女孩儿发现了什么？', '海水很奇怪', '有人受伤了', '宾馆着火了', '天空出现了彩虹', 'Teks: 她忽然发现，海水很奇怪.'],
        ['她是怎么知道海啸要来的？', '地理课上学过', '看了天气预报', '妈妈告诉她的', '服务员告诉她的', 'Teks: 她想起了两个星期以前的地理课.'],
        ['谁相信了她，告诉了服务员？', '爸爸', '妈妈', '老师', '警察', 'Teks: 爸爸相信了她，马上告诉了宾馆的服务员.'],
        ['这个沙滩上的人后来怎么样？', '都很平安', '都受伤了', '都不相信她', '都留在了沙滩上', 'Teks: 这个沙滩上的一百来人都平安.']
      ] },
    note: `<p>Kisah nyata: nama anak itu <b>Tilly Smith</b>, pantainya Mai Khao di Phuket. Pusat gempa 26 Desember 2004 ada di lepas pantai barat Sumatra, dan Aceh adalah daerah yang paling parah terkena. Ingat tandanya: gempa kuat, air laut surut tiba-tiba atau berbuih → segera lari ke tempat tinggi.</p>
<p>Kosakata bantu: <b>海啸</b> (hǎixiào) tsunami, <b>泡泡</b> (pàopao) buih, <b>死亡</b> (sǐwáng) tewas. Nomor pemadam di Tiongkok <b>119</b> (yāo yāo jiǔ); karena itu 9 November (11/9) dijadikan Hari Pemadam Kebakaran nasional sejak 1992.</p>`
  },
  {
    id: '5-30', title: 'Aturan lalu lintas', zh: '王师傅的三句话',
    goals: ['Bertanya dan memberi petunjuk jalan dengan rinci', 'Memahami pengumuman resmi dengan 将 dan 于', 'Memakai 靠 dalam tiga arti'],
    words: `
列车|lièchē|kereta (resmi)|5|🚆
卡车|kǎchē|truk|5|🚚
摩托车|mótuōchē|sepeda motor|5|🏍️
车厢|chēxiāng|gerbong|5
车库|chēkù|garasi, parkiran|5
驾驶|jiàshǐ|mengemudikan|5
执照|zhízhào|surat izin, lisensi|5|🪪
拐弯|guǎi wān|berbelok|5|↩️
拥挤|yōngjǐ|penuh sesak|5
运输|yùnshū|mengangkut; transportasi|5
到达|dàodá|tiba di|5
长途|chángtú|jarak jauh|5
直|zhí|lurus|5
斜|xié|miring, serong|5
行人|xíngrén|pejalan kaki|5|🚶
断|duàn|putus, patah|5
铃|líng|bel, lonceng|5|🔔
违反|wéifǎn|melanggar|5
遵守|zūnshǒu|mematuhi|5
秩序|zhìxù|ketertiban|5
规则|guīzé|aturan|5
广场|guǎngchǎng|alun-alun, lapangan|5
靠|kào|bersandar; dekat; mengandalkan|5
当心|dāngxīn|awas, hati-hati|5|⚠️
冲|chōng|menerjang, menyerbu|5
劳驾|láojià|permisi, maaf merepotkan|5`,
    grammar: [
      { t: 'Tiga arti 靠', zh: '靠', p: '(1) mepet ke arah: <b>靠右走</b>; (2) dekat: <b>靠海</b>; (3) mengandalkan: <b>靠自己</b>.',
        ex: `请大家靠右走。|Qǐng dàjiā kào yòu zǒu.|Silakan berjalan di sebelah kanan.
我的家乡靠海。|Wǒ de jiāxiāng kào hǎi.|Kampung halaman saya dekat laut.
他靠打工交学费。|Tā kào dǎ gōng jiāo xuéfèi.|Dia membayar uang kuliah dengan bekerja sambilan.` },
      { t: 'Pengumuman resmi: 将 … 于 …', zh: '将 · 于', p: '<b>将</b> = 会/要, <b>于</b> + waktu = 在. Terdengar di stasiun dan bandara.',
        ex: `本次列车将于八点到达上海。|Běn cì lièchē jiāng yú bā diǎn dàodá Shànghǎi.|Kereta ini akan tiba di Shanghai pukul delapan.
会议将于下周一召开。|Huìyì jiāng yú xià zhōuyī zhàokāi.|Rapat akan diadakan Senin depan.` },
      { t: 'Permisi dan awas: 劳驾, 当心', zh: '劳驾 · 当心', p: '<b>劳驾</b> membuka permintaan kepada orang asing (terutama di utara). <b>当心</b> = 小心, boleh diikuti bahayanya.',
        ex: `劳驾，请让一下。|Láojià, qǐng ràng yíxià.|Permisi, tolong beri jalan.
当心，前面有摩托车！|Dāngxīn, qiánmiàn yǒu mótuōchē!|Awas, di depan ada sepeda motor!` },
      { t: 'Aturan: 遵守 ↔ 违反', zh: '遵守 · 违反', p: 'Keduanya + <b>规则/规定/法律/秩序</b>.',
        ex: `请遵守秩序，排队上车。|Qǐng zūnshǒu zhìxù, pái duì shàng chē.|Harap tertib, antre naik kendaraan.
违反交通规则要被罚款。|Wéifǎn jiāotōng guīzé yào bèi fá kuǎn.|Melanggar aturan lalu lintas akan didenda.
没有驾驶执照不能开车。|Méiyǒu jiàshǐ zhízhào bù néng kāi chē.|Tanpa surat izin mengemudi tidak boleh menyetir.` },
      { t: 'Arah dan gerak: 直, 斜, 拐弯, 冲, 断', zh: '直 · 斜 · 拐弯 · 冲', p: '<span class="pattern">往左/右 + 拐弯</span>; <b>斜着</b> + V = secara serong; <b>冲进/冲出</b> = menerjang masuk/keluar.',
        ex: `到了广场往左拐弯，那条路很直。|Dào le guǎngchǎng wǎng zuǒ guǎi wān, nà tiáo lù hěn zhí.|Sampai di alun-alun belok kiri, jalannya lurus.
上课铃响了，他冲进了教室。|Shàng kè líng xiǎng le, tā chōngjìn le jiàoshì.|Bel masuk berbunyi, dia menerobos masuk ke kelas.
绳子断了，东西都掉了下来。|Shéngzi duàn le, dōngxi dōu diào le xiàlai.|Talinya putus, barang-barangnya jatuh semua.` }
    ],
    dialogs: [
      { title: 'Menanyakan jalan', lines: `
A|劳驾，去人民广场怎么走？|Láojià, qù Rénmín Guǎngchǎng zěnme zǒu?|Permisi, ke Alun-alun Rakyat lewat mana?
B|一直往前走，看见一个大车库，再往右拐弯。|Yìzhí wǎng qián zǒu, kànjiàn yí ge dà chēkù, zài wǎng yòu guǎi wān.|Jalan lurus terus, setelah melihat garasi besar, belok kanan.
A|要走多长时间？|Yào zǒu duō cháng shíjiān?|Berapa lama jalan kakinya?
B|二十分钟左右。也可以坐地铁，不过现在车厢里很拥挤。|Èrshí fēnzhōng zuǒyòu. Yě kěyǐ zuò dìtiě, búguò xiànzài chēxiāng li hěn yōngjǐ.|Sekitar dua puluh menit. Bisa juga naik metro, tetapi sekarang gerbongnya penuh sesak.
A|那我还是走路吧。能从这儿斜着过马路吗？|Nà wǒ háishi zǒu lù ba. Néng cóng zhèr xié zhe guò mǎlù ma?|Kalau begitu saya jalan kaki saja. Boleh menyeberang serong dari sini?
B|千万别！这儿卡车和摩托车很多，行人要走那边。|Qiānwàn bié! Zhèr kǎchē hé mótuōchē hěn duō, xíngrén yào zǒu nàbiān.|Jangan! Di sini banyak truk dan sepeda motor, pejalan kaki lewat sebelah sana.
A|好的，我会遵守交通规则的。|Hǎo de, wǒ huì zūnshǒu jiāotōng guīzé de.|Baik, saya akan mematuhi aturan lalu lintas.
B|当心，有辆车冲过来了！|Dāngxīn, yǒu liàng chē chōng guòlai le!|Awas, ada mobil melaju ke sini!
A|吓死我了！谢谢您！|Xià sǐ wǒ le! Xièxie nín!|Kaget setengah mati! Terima kasih!` }
    ],
    reading: { title: '王师傅的三句话', id: 'Tiga kalimat Pak Wang', lines: `
王师傅是一位长途卡车司机，已经开了二十五年车。|Wáng shīfu shì yí wèi chángtú kǎchē sījī, yǐjīng kāi le èrshíwǔ nián chē.|Pak Wang adalah sopir truk jarak jauh, sudah menyetir dua puluh lima tahun.
他每个月要跑一万多公里，把水果和蔬菜运输到全国各地。|Tā měi ge yuè yào pǎo yíwàn duō gōnglǐ, bǎ shuǐguǒ hé shūcài yùnshū dào quán guó gè dì.|Setiap bulan dia menempuh lebih dari sepuluh ribu kilometer, mengangkut buah dan sayur ke seluruh negeri.
这么多年，他从来没有违反过交通规则，也没有撞过一次车。|Zhème duō nián, tā cónglái méiyǒu wéifǎn guo jiāotōng guīzé, yě méiyǒu zhuàng guo yí cì chē.|Selama ini dia tidak pernah melanggar aturan lalu lintas dan tidak pernah tabrakan.
有人问他有什么好办法，他说只有三句话。|Yǒu rén wèn tā yǒu shénme hǎo bànfǎ, tā shuō zhǐ yǒu sān jù huà.|Ada yang bertanya apa caranya; katanya hanya ada tiga kalimat.
第一句是“累了就停”：每开四个小时，他至少休息二十分钟。|Dì yī jù shì "lèi le jiù tíng": měi kāi sì ge xiǎoshí, tā zhìshǎo xiūxi èrshí fēnzhōng.|Pertama, “kalau lelah, berhenti”: setiap menyetir empat jam, dia istirahat paling sedikit dua puluh menit.
第二句是“让一让”：看见行人过马路，他一定停下来等。|Dì èr jù shì "ràng yi ràng": kànjiàn xíngrén guò mǎlù, tā yídìng tíng xiàlai děng.|Kedua, “beri jalan”: kalau ada pejalan kaki menyeberang, dia pasti berhenti menunggu.
第三句是“别着急”：晚到十分钟没关系，平安到达才最重要。|Dì sān jù shì "bié zháojí": wǎn dào shí fēnzhōng méi guānxi, píng'ān dàodá cái zuì zhòngyào.|Ketiga, “jangan terburu-buru”: terlambat sepuluh menit tidak apa-apa, tiba dengan selamat yang terpenting.
一个年轻司机问他：“您不怕耽误时间吗？”|Yí ge niánqīng sījī wèn tā: "Nín bú pà dānwu shíjiān ma?"|Seorang sopir muda bertanya: “Tidak takut membuang waktu?”
王师傅笑着说：“慢一点儿，还能到家；冲得太快，可能永远回不了家。”|Wáng shīfu xiào zhe shuō: "Màn yìdiǎnr, hái néng dào jiā; chōng de tài kuài, kěnéng yǒngyuǎn huíbuliǎo jiā."|Sambil tersenyum Pak Wang berkata: “Pelan sedikit masih bisa sampai rumah; ngebut, mungkin selamanya tidak pulang.”`,
      qs: [
        ['王师傅运输什么？', '水果和蔬菜', '摩托车', '家具', '汽油', 'Teks: 把水果和蔬菜运输到全国各地.'],
        ['每开四个小时，他做什么？', '至少休息二十分钟', '给家里打电话', '换一个司机', '检查卡车', 'Teks: 每开四个小时，他至少休息二十分钟.'],
        ['看见行人过马路，他怎么做？', '停下来等', '开得更快', '大声喊', '往右拐弯', 'Teks: 他一定停下来等.'],
        ['王师傅觉得什么最重要？', '平安到达', '节省时间', '多赚钱', '开得快', 'Teks: 平安到达才最重要.']
      ] },
    note: `<p>Kebiasaan Pak Wang sesuai aturan: di Tiongkok pengemudi dilarang menyetir lebih dari <b>4 jam</b> tanpa berhenti sedikitnya <b>20 menit</b>. SIM asing maupun SIM internasional tidak berlaku di Tiongkok daratan; turis harus mengurus izin sementara.</p>
<p><b>驾驶执照</b> dalam percakapan disingkat <b>驾照</b> (jiàzhào). <b>让</b> di sini berarti “memberi jalan”. Bedakan <b>靠</b> dan <b>凭</b>: keduanya “mengandalkan”, tetapi hanya 凭 yang berarti “dengan menunjukkan (kartu, tiket)”.</p>`
  }
);
