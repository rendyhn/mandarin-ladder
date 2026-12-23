/* Tahap 3 — Dasar mandiri: HSK 3 (2.0) / YCT 4. About 300 new words (600 in all). Part 1 of 2: lessons 3-1 … 3-8. */
const S3 = [
  {
    id: '3-1', title: 'Penampilan dan keluarga besar', zh: '他长得像他爸爸',
    goals: ['Mendeskripsikan wajah, tubuh dan sifat', 'Membandingkan dengan 跟 … 一样 dan 像', 'Menyebut kakek-nenek, om dan tante'],
    words: `
个子|gèzi|postur, tinggi badan|3|📐
矮|ǎi|pendek (badan)|3
胖|pàng|gemuk|3
瘦|shòu|kurus|3
头发|tóufa|rambut|3|💇
脸|liǎn|wajah|3|🙂
鼻子|bízi|hidung|3|👃
嘴|zuǐ|mulut|3|👄
耳朵|ěrduo|telinga|3 y2|👂
腿|tuǐ|kaki (tungkai)|3|🦵
脚|jiǎo|kaki (telapak)|3|🦶
年轻|niánqīng|muda|3
老|lǎo|tua; lama|3|👴
可爱|kě'ài|lucu, menggemaskan|3|🥰
聪明|cōngming|pintar, cerdas|3|🧠
像|xiàng|mirip, seperti|3
一样|yíyàng|sama|3
相同|xiāngtóng|sama, identik|4
叔叔|shūshu|paman; om|3
阿姨|āyí|bibi; tante|3
奶奶|nǎinai|nenek (dari ayah)|3|👵
爷爷|yéye|kakek (dari ayah)|3|👴🏻`,
    grammar: [
      { t: 'Sama seperti: A 跟 B 一样 (+ adj)', zh: '跟……一样', p: '<span class="pattern">A + 跟/和 + B + 一样 (+ kata sifat)</span>. Negatif: 不一样.',
        ex: `我跟哥哥一样高。|Wǒ gēn gēge yíyàng gāo.|Saya sama tinggi dengan kakak.
你的手机跟我的一样。|Nǐ de shǒujī gēn wǒ de yíyàng.|HP-mu sama dengan punyaku.
中国菜跟印尼菜不一样。|Zhōngguó cài gēn Yìnní cài bù yíyàng.|Masakan Tiongkok berbeda dengan masakan Indonesia.` },
      { t: 'Mirip: A 像 B', zh: '像', p: '<b>长得像</b> = wajahnya mirip. Juga dipakai untuk perumpamaan: 像 … 一样.',
        ex: `他长得很像他爸爸。|Tā zhǎng de hěn xiàng tā bàba.|Wajahnya sangat mirip ayahnya.
她的脸像苹果一样红。|Tā de liǎn xiàng píngguǒ yíyàng hóng.|Wajahnya merah seperti apel.` },
      { t: 'Mendeskripsikan orang: 长得 + adj; 个子 + adj', zh: '长得', p: '<b>长得</b> (zhǎng de) = rupanya …. <b>个子高/矮</b> = posturnya tinggi/pendek.',
        ex: `她长得很漂亮，个子不高。|Tā zhǎng de hěn piàoliang, gèzi bù gāo.|Dia cantik, posturnya tidak tinggi.
我爷爷七十岁了，可是看起来很年轻。|Wǒ yéye qīshí suì le, kěshì kàn qilai hěn niánqīng.|Kakek saya 70 tahun, tapi kelihatan muda.` }
    ],
    dialogs: [
      { title: 'Foto keluarga', lines: `
A|这是你家的照片吗？这个可爱的孩子是谁？|Zhè shì nǐ jiā de zhàopiàn ma? Zhège kě'ài de háizi shì shéi?|Ini foto keluargamu? Anak lucu ini siapa?
B|是我！那时候我五岁。|Shì wǒ! Nà shíhou wǒ wǔ suì.|Itu saya! Waktu itu saya lima tahun.
A|你长得很像你妈妈，眼睛一样大。|Nǐ zhǎng de hěn xiàng nǐ māma, yǎnjing yíyàng dà.|Kamu mirip ibumu, matanya sama besar.
B|大家都这么说。我哥哥像我爸爸，个子高高的，有点儿瘦。|Dàjiā dōu zhème shuō. Wǒ gēge xiàng wǒ bàba, gèzi gāogāo de, yǒudiǎnr shòu.|Semua orang bilang begitu. Kakak saya mirip ayah, tinggi, agak kurus.
A|这两位老人是你的爷爷奶奶吧？|Zhè liǎng wèi lǎorén shì nǐ de yéye nǎinai ba?|Dua orang tua ini kakek dan nenekmu ya?
B|对，他们很聪明，也很热情。|Duì, tāmen hěn cōngming, yě hěn rèqíng.|Ya, mereka pintar dan juga ramah.` }
    ],
    note: `<p><b>Kakek-nenek</b> dari pihak ayah: 爷爷 (yéye), 奶奶 (nǎinai). Dari pihak ibu: 外公 (wàigōng) / 姥爷 (lǎoye) dan 外婆 (wàipó) / 姥姥 (lǎolao).</p>
<p>Kata sifat yang diulang (高高的, 大大的) membuat deskripsi lebih hidup dan sering dipakai dalam bahasa lisan.</p>`
  },
  {
    id: '3-2', title: 'Rumah dan pekerjaan rumah', zh: '把房间打扫干净',
    goals: ['Bicara tentang rumah, pindahan dan tetangga', 'Memakai kalimat 把', 'Menyebut perabot dan alat makan'],
    words: `
搬|bān|memindahkan; pindah (rumah)|3|📦
楼|lóu|gedung bertingkat; lantai|3|🏢
层|céng|lantai, tingkat|3
邻居|línjū|tetangga|3|🏘️
冰箱|bīngxiāng|kulkas|3|🧊
空调|kōngtiáo|AC, pendingin ruangan|3
灯|dēng|lampu|3|💡
打扫|dǎsǎo|membersihkan, menyapu|3|🧹
干净|gānjìng|bersih|3|✨
安静|ānjìng|tenang, sepi|3|🤫
环境|huánjìng|lingkungan|3|🌳
碗|wǎn|mangkuk|3|🥣
盘子|pánzi|piring|3|🍽️
筷子|kuàizi|sumpit|3|🥢
瓶子|píngzi|botol|3|🍾
洗手间|xǐshǒujiān|toilet, kamar kecil|3|🚻
洗澡|xǐ zǎo|mandi|3|🛁
刷牙|shuā yá|menggosok gigi|3|🪥
关|guān|menutup; mematikan|3
把|bǎ|(kata depan 把: membawa objek ke depan); satuan benda bergagang|3`,
    grammar: [
      { t: 'Kalimat 把: melakukan sesuatu terhadap benda', zh: '把字句', p: '<span class="pattern">subjek + 把 + objek + kata kerja + hasil/tempat</span>. Dipakai ketika benda tertentu <b>diperlakukan</b> dan berubah: dibersihkan, dipindah, ditaruh. Kata kerjanya tidak boleh sendirian; harus ada hasil (干净, 完), tempat (在桌子上), atau 了.',
        ex: `请把门关上。|Qǐng bǎ mén guānshang.|Tolong tutup pintunya.
我把房间打扫干净了。|Wǒ bǎ fángjiān dǎsǎo gānjìng le.|Saya sudah membersihkan kamar sampai bersih.
你把碗放在哪儿了？|Nǐ bǎ wǎn fàng zài nǎr le?|Mangkuknya kamu taruh di mana?
别把空调开得太冷。|Bié bǎ kōngtiáo kāi de tài lěng.|Jangan setel AC terlalu dingin.` },
      { t: 'Lantai berapa: 几层 / 几楼', zh: '层 · 楼', p: '<b>楼</b> = gedung dan juga lantai (我住三楼). <b>层</b> = jumlah lantai/tingkat (这个楼有二十层).',
        ex: `你住几楼？|Nǐ zhù jǐ lóu?|Kamu tinggal di lantai berapa?
我家在八层，有电梯。|Wǒ jiā zài bā céng, yǒu diàntī.|Rumah saya di lantai delapan, ada lift.` }
    ],
    dialogs: [
      { title: 'Pindah rumah', lines: `
A|听说你搬家了？新家怎么样？|Tīngshuō nǐ bān jiā le? Xīn jiā zěnmeyàng?|Katanya kamu pindah rumah? Rumah barunya bagaimana?
B|很好！环境很安静，邻居也很热情。|Hěn hǎo! Huánjìng hěn ānjìng, línjū yě hěn rèqíng.|Bagus! Lingkungannya tenang, tetangganya juga ramah.
A|你住几楼？|Nǐ zhù jǐ lóu?|Kamu di lantai berapa?
B|十二楼。今天我要把房间打扫干净，再把冰箱和空调搬进去。|Shí'èr lóu. Jīntiān wǒ yào bǎ fángjiān dǎsǎo gānjìng, zài bǎ bīngxiāng hé kōngtiáo bān jinqu.|Lantai dua belas. Hari ini saya mau membersihkan kamar, lalu memasukkan kulkas dan AC.
A|我来帮你吧！|Wǒ lái bāng nǐ ba!|Saya bantu ya!` }
    ],
    note: `<p><b>Etika makan dengan sumpit:</b> jangan menancapkan sumpit tegak di nasi (seperti dupa untuk orang meninggal), dan jangan mengetuk mangkuk dengan sumpit.</p>
<p>Toilet: <b>洗手间</b> (sopan, “ruang cuci tangan”) atau 厕所 (cèsuǒ, lebih langsung). Bertanya: 请问，洗手间在哪儿？</p>`
  },
  {
    id: '3-3', title: 'Kota dan arah mata angin', zh: '银行在超市东边',
    goals: ['Menyebut tempat-tempat di kota', 'Memakai arah 东南西北', 'Memakai pelengkap arah: 上来, 下去, 回来, 过去'],
    words: `
城市|chéngshì|kota|3|🏙️
街道|jiēdào|jalan, jalan raya|3
地铁|dìtiě|kereta bawah tanah, MRT|3|🚇
地图|dìtú|peta|3|🗺️
附近|fùjìn|sekitar, dekat|3
东|dōng|timur|3
西|xī|barat|3
南|nán|selatan|3
北方|běifāng|utara; wilayah utara|3|🧭
中间|zhōngjiān|tengah|3
银行|yínháng|bank|3|🏦
超市|chāoshì|supermarket|3|🛒
公园|gōngyuán|taman|3|🏞️
图书馆|túshūguǎn|perpustakaan|3|📚
电梯|diàntī|lift|3|🛗
经过|jīngguò|melewati; melalui|3
向|xiàng|ke arah, menuju|3
站|zhàn|berdiri; halte, stasiun|3|🧍
地方|dìfang|tempat|3|📍
方便|fāngbiàn|praktis, mudah|3`,
    grammar: [
      { t: 'Arah mata angin', zh: '东南西北', p: 'Bentuknya: <b>东边</b> (sebelah timur), <b>南边</b>, <b>西边</b>, <b>北边</b>. Gabungan: 东南 (tenggara), 西北 (barat laut); urutannya timur/barat dulu.',
        ex: `银行在超市东边。|Yínháng zài chāoshì dōngbian.|Bank ada di sebelah timur supermarket.
公园在学校和医院中间。|Gōngyuán zài xuéxiào hé yīyuàn zhōngjiān.|Taman ada di antara sekolah dan rumah sakit.
北京在中国北方。|Běijīng zài Zhōngguó běifāng.|Beijing di bagian utara Tiongkok.` },
      { t: 'Pelengkap arah: V + 上/下/进/出/回/过 + 来/去', zh: '复合趋向补语', p: '<b>来</b> = mendekat ke pembicara, <b>去</b> = menjauh. 走上来 (naik ke sini), 跑下去 (lari turun ke sana), 拿回来 (bawa kembali ke sini), 走过去 (berjalan menyeberang ke sana).',
        ex: `你快下来吧！|Nǐ kuài xiàlai ba!|Cepat turun ke sini!
他从楼上走下来了。|Tā cóng lóu shang zǒu xialai le.|Dia berjalan turun dari lantai atas.
经过银行，再向前走一百米。|Jīngguò yínháng, zài xiàng qián zǒu yìbǎi mǐ.|Lewati bank, lalu jalan lurus seratus meter.
我把书拿回来了。|Wǒ bǎ shū ná huilai le.|Saya sudah membawa kembali bukunya.` }
    ],
    dialogs: [
      { title: 'Di dekat sini ada apa?', lines: `
A|请问，这附近有超市吗？|Qǐngwèn, zhè fùjìn yǒu chāoshì ma?|Permisi, di sekitar sini ada supermarket?
B|有。你看地图：我们在这儿，超市在公园西边。|Yǒu. Nǐ kàn dìtú: wǒmen zài zhèr, chāoshì zài gōngyuán xībian.|Ada. Lihat peta: kita di sini, supermarket di sebelah barat taman.
A|远吗？要坐地铁吗？|Yuǎn ma? Yào zuò dìtiě ma?|Jauh? Perlu naik MRT?
B|不用，走过去十分钟。经过图书馆，向南走，就到了。|Bú yòng, zǒu guoqu shí fēnzhōng. Jīngguò túshūguǎn, xiàng nán zǒu, jiù dào le.|Tidak perlu, jalan kaki ke sana sepuluh menit. Lewati perpustakaan, ke arah selatan, sampai.
A|这个城市真方便！谢谢！|Zhège chéngshì zhēn fāngbiàn! Xièxie!|Kota ini praktis sekali! Terima kasih!` }
    ],
    note: `<p>Orang di Tiongkok utara (seperti Beijing) sering memberi arah dengan mata angin: 往东走 (jalan ke timur). Orang selatan lebih sering memakai kiri/kanan. Peta Beijing tersusun seperti papan catur sehingga mata angin sangat berguna.</p>`
  },
  {
    id: '3-4', title: 'Pakaian dan berbelanja', zh: '我能试试这条裙子吗？',
    goals: ['Menyebut pakaian dan kata satuannya', 'Memakai 又 … 又 … dan 一共', 'Mencoba, menukar dan memilih barang'],
    words: `
衬衫|chènshān|kemeja|3|👔
裤子|kùzi|celana|3|👖
裙子|qúnzi|rok|3|👗
帽子|màozi|topi|3|🧢
皮鞋|píxié|sepatu kulit|3|👞
伞|sǎn|payung|3|☂️
包|bāo|tas; bungkus|3|👜
双|shuāng|pasang (satuan)|3|🧦
条|tiáo|(satuan benda panjang: celana, rok, ikan, jalan)|3
张|zhāng|(satuan benda pipih: kertas, meja, foto)|3
元|yuán|yuan (tertulis)|3|💴
信用卡|xìnyòngkǎ|kartu kredit|3|💳
角|jiǎo|1/10 yuan; sudut|3
一共|yígòng|seluruhnya, total|3
选择|xuǎnzé|memilih; pilihan|3
换|huàn|menukar, mengganti|3|🔄
试|shì|mencoba|3
花|huā|bunga; menghabiskan (uang, waktu)|3|🌸
满意|mǎnyì|puas|3|😌
蓝|lán|biru|3|🔵
绿|lǜ|hijau|3|🟢
又|yòu|lagi (sudah terjadi); juga|3`,
    grammar: [
      { t: 'Kata satuan pakaian', zh: '件 · 条 · 双 · 顶', p: '<b>件</b> baju atas (衬衫), <b>条</b> celana/rok, <b>双</b> sepasang (sepatu, sumpit, kaus kaki), <b>顶</b> (dǐng) topi, <b>张</b> kertas/foto/meja.',
        ex: `一件衬衫，一条裤子，一双皮鞋|yí jiàn chènshān, yì tiáo kùzi, yì shuāng píxié|sebuah kemeja, sebuah celana, sepasang sepatu kulit
我想买两张票。|Wǒ xiǎng mǎi liǎng zhāng piào.|Saya mau beli dua lembar tiket.` },
      { t: 'Sekaligus: 又 + adj + 又 + adj', zh: '又……又……', p: 'Dua sifat sekaligus: “sudah … juga …”.',
        ex: `这条裙子又便宜又漂亮。|Zhè tiáo qúnzi yòu piányi yòu piàoliang.|Rok ini murah dan cantik.
他又高又瘦。|Tā yòu gāo yòu shòu.|Dia tinggi dan kurus.` },
      { t: 'Mencoba: 试试 / V + 一下', zh: '试试', p: 'Kata kerja yang diulang = “coba …”. Juga: 尝尝 (cobain rasanya), 看看.',
        ex: `我能试试这条裙子吗？|Wǒ néng shìshi zhè tiáo qúnzi ma?|Boleh saya coba rok ini?
可以换一个大一点儿的吗？|Kěyǐ huàn yí ge dà yìdiǎnr de ma?|Boleh ditukar yang lebih besar?
一共多少钱？|Yígòng duōshao qián?|Totalnya berapa?` },
      { t: '又 vs 再', zh: '又 · 再', p: '<b>又</b> = lagi untuk hal yang <i>sudah</i> terjadi; <b>再</b> = lagi untuk hal yang <i>akan</i> terjadi.',
        ex: `他昨天来了，今天又来了。|Tā zuótiān lái le, jīntiān yòu lái le.|Kemarin dia datang, hari ini datang lagi.
欢迎明天再来！|Huānyíng míngtiān zài lái!|Silakan datang lagi besok!` }
    ],
    dialogs: [
      { title: 'Di toko pakaian', lines: `
A|你好，我能试试这条蓝裙子吗？|Nǐ hǎo, wǒ néng shìshi zhè tiáo lán qúnzi ma?|Halo, boleh saya coba rok biru ini?
B|当然可以。|Dāngrán kěyǐ.|Tentu boleh.
A|有点儿小，可以换一条大一点儿的吗？|Yǒudiǎnr xiǎo, kěyǐ huàn yì tiáo dà yìdiǎnr de ma?|Agak kecil, boleh tukar yang lebih besar?
B|这条怎么样？还有绿的，您可以选择。|Zhè tiáo zěnmeyàng? Hái yǒu lǜ de, nín kěyǐ xuǎnzé.|Yang ini bagaimana? Ada juga yang hijau, Anda bisa pilih.
A|这条又便宜又好看，我很满意。再要一顶帽子和一把伞，一共多少钱？|Zhè tiáo yòu piányi yòu hǎokàn, wǒ hěn mǎnyì. Zài yào yì dǐng màozi hé yì bǎ sǎn, yígòng duōshao qián?|Yang ini murah dan bagus, saya puas. Tambah satu topi dan satu payung, totalnya berapa?
B|一共三百五十元。|Yígòng sānbǎi wǔshí yuán.|Total tiga ratus lima puluh yuan.` }
    ],
    note: `<p><b>有点儿 + adj</b> (yǒudiǎnr) = agak … (biasanya hal yang tidak diinginkan): 有点儿小 (agak kecil). Bandingkan <b>adj + 一点儿</b> = sedikit lebih …: 大一点儿 (sedikit lebih besar).</p>
<p><b>花</b> punya dua arti: bunga (一朵花) dan menghabiskan (花钱 menghabiskan uang, 花时间 menghabiskan waktu).</p>`
  },
  {
    id: '3-5', title: 'Makanan dan kesehatan', zh: '我有点儿发烧',
    goals: ['Menyatakan lapar, haus, kenyang', 'Menjelaskan gejala sakit kepada dokter', 'Membedakan 有点儿 dan 一点儿'],
    words: `
饿|è|lapar|3|😋
饱|bǎo|kenyang|3
渴|kě|haus|3|🥵
甜|tián|manis|3|🍬
蛋糕|dàngāo|kue|3|🍰
面包|miànbāo|roti|3|🍞
葡萄|pútao|anggur|4|🍇
香蕉|xiāngjiāo|pisang|3|🍌
啤酒|píjiǔ|bir|3|🍺
饮料|yǐnliào|minuman|3|🧃
果汁|guǒzhī|jus buah|4|🧃
新鲜|xīnxiān|segar|3
菜单|càidān|menu|3|📋
发烧|fā shāo|demam|3|🤒
感冒|gǎnmào|flu, pilek|3|🤧
疼|téng|sakit, nyeri|3
检查|jiǎnchá|memeriksa|3|🩺
舒服|shūfu|nyaman, enak (badan)|3
健康|jiànkāng|sehat; kesehatan|3|💪
锻炼|duànliàn|berlatih (fisik), berolahraga|3|🏋️`,
    grammar: [
      { t: '有点儿 + adj (agak …, kurang enak)', zh: '有点儿', p: '<b>有点儿</b> sebelum kata sifat menunjukkan sesuatu yang <i>kurang diinginkan</i>: 有点儿累, 有点儿贵. <u>Jangan</u> dipakai untuk hal positif (salah: 有点儿漂亮).',
        ex: `我有点儿饿。|Wǒ yǒudiǎnr è.|Saya agak lapar.
这个蛋糕有点儿甜。|Zhège dàngāo yǒudiǎnr tián.|Kue ini agak (terlalu) manis.
我有点儿不舒服。|Wǒ yǒudiǎnr bù shūfu.|Saya merasa kurang enak badan.` },
      { t: 'Menjelaskan sakit: … 疼', zh: '疼', p: '<span class="pattern">bagian tubuh + 疼</span>: 头疼 (sakit kepala), 肚子疼 (sakit perut), 嗓子疼 (sakit tenggorokan).',
        ex: `医生，我头疼，还有点儿发烧。|Yīshēng, wǒ tóu téng, hái yǒudiǎnr fā shāo.|Dok, kepala saya sakit, juga agak demam.
你感冒了，要多喝水，多休息。|Nǐ gǎnmào le, yào duō hē shuǐ, duō xiūxi.|Kamu flu, harus banyak minum dan istirahat.` },
      { t: 'Keadaan baru dengan 了: 饿了, 饱了', zh: '了', p: '<b>了</b> menunjukkan keadaan sudah berubah: 我饱了 (saya sudah kenyang).',
        ex: `我吃饱了，谢谢！|Wǒ chī bǎo le, xièxie!|Saya sudah kenyang, terima kasih!
你渴了吧？喝点儿果汁。|Nǐ kě le ba? Hē diǎnr guǒzhī.|Kamu haus kan? Minum jus sedikit.` }
    ],
    dialogs: [
      { title: 'Ke dokter', lines: `
A|你怎么了？哪儿不舒服？|Nǐ zěnme le? Nǎr bù shūfu?|Kenapa? Bagian mana yang tidak enak?
B|医生，我头疼，有点儿发烧，也不想吃东西。|Yīshēng, wǒ tóu téng, yǒudiǎnr fā shāo, yě bù xiǎng chī dōngxi.|Dok, kepala saya sakit, agak demam, juga tidak nafsu makan.
A|我给你检查一下。……你感冒了，不要紧。|Wǒ gěi nǐ jiǎnchá yíxià. ... Nǐ gǎnmào le, bú yàojǐn.|Saya periksa sebentar. ... Kamu flu, tidak apa-apa.
B|要吃药吗？|Yào chī yào ma?|Perlu minum obat?
A|吃这个药，一天三次。多喝水，多吃新鲜水果，以后要多锻炼身体。|Chī zhège yào, yì tiān sān cì. Duō hē shuǐ, duō chī xīnxiān shuǐguǒ, yǐhòu yào duō duànliàn shēntǐ.|Minum obat ini, sehari tiga kali. Banyak minum, banyak makan buah segar, ke depan harus lebih sering olahraga.` }
    ],
    note: `<p><b>你怎么了？</b> = “Kamu kenapa?”, dipakai saat melihat seseorang sakit atau sedih.</p>
<p>Dalam budaya Tionghoa, minum air hangat (喝热水) dianggap obat untuk hampir semua penyakit, mirip “minum air hangat” dalam kebiasaan kita.</p>`
  },
  {
    id: '3-6', title: 'Sekolah dan cara belajar', zh: '我的汉语越来越好了',
    goals: ['Bicara tentang mata pelajaran dan nilai', 'Memakai 越来越', 'Memakai pelengkap kemampuan: 听得懂 / 听不懂'],
    words: `
年级|niánjí|kelas (tingkat)|3
班|bān|kelas (kelompok)|3
校长|xiàozhǎng|kepala sekolah|3
数学|shùxué|matematika|3|➗
历史|lìshǐ|sejarah|3|📜
体育|tǐyù|olahraga (pelajaran)|3|🤸
黑板|hēibǎn|papan tulis|3
笔记本|bǐjìběn|buku catatan; laptop|3|📓
词典|cídiǎn|kamus|3|📖
作业|zuòyè|PR, tugas|3
复习|fùxí|mengulang pelajaran|3
练习|liànxí|berlatih; latihan|3
成绩|chéngjì|nilai, prestasi|3|📊
水平|shuǐpíng|tingkat, level kemampuan|3
提高|tígāo|meningkatkan|3|📈
努力|nǔlì|rajin, berusaha keras|3
认真|rènzhēn|serius, sungguh-sungguh|3
简单|jiǎndān|sederhana, mudah|3
容易|róngyì|mudah|3
难|nán|sulit|3
句子|jùzi|kalimat|3
普通话|pǔtōnghuà|bahasa Mandarin standar|4
中文|Zhōngwén|bahasa Tionghoa (lisan dan tulisan)|3`,
    grammar: [
      { t: 'Makin lama makin …: 越来越 + adj', zh: '越来越', p: '<span class="pattern">越来越 + kata sifat / kata kerja perasaan</span>. Tidak boleh ditambah 很.',
        ex: `我的汉语越来越好了。|Wǒ de Hànyǔ yuè lái yuè hǎo le.|Bahasa Mandarin saya makin lama makin bagus.
天气越来越冷。|Tiānqì yuè lái yuè lěng.|Cuaca makin dingin.
我越来越喜欢中国文化了。|Wǒ yuè lái yuè xǐhuan Zhōngguó wénhuà le.|Saya makin suka budaya Tiongkok.` },
      { t: 'Bisa/tidak bisa (hasilnya): V 得/不 + hasil', zh: '可能补语', p: 'Sisipkan <b>得</b> (bisa) atau <b>不</b> (tidak bisa) di antara kata kerja dan hasilnya: 听懂 → 听得懂 / 听不懂; 看见 → 看得见 / 看不见; 做完 → 做得完 / 做不完.',
        ex: `你听得懂老师说的话吗？|Nǐ tīng de dǒng lǎoshī shuō de huà ma?|Kamu bisa paham perkataan guru?
黑板上的字太小，我看不见。|Hēibǎn shang de zì tài xiǎo, wǒ kàn bu jiàn.|Tulisan di papan terlalu kecil, saya tidak bisa melihatnya.
作业太多了，今天做不完。|Zuòyè tài duō le, jīntiān zuò bu wán.|PR terlalu banyak, hari ini tidak akan selesai.` },
      { t: 'Kelas berapa: 几年级', zh: '年级', p: '<b>年级</b> = tingkat kelas: 三年级 (kelas 3). <b>班</b> = kelompok kelas: 三年级二班 (kelas 3-2).',
        ex: `你上几年级？|Nǐ shàng jǐ niánjí?|Kamu kelas berapa?
我上初中二年级。|Wǒ shàng chūzhōng èr niánjí.|Saya kelas 2 SMP.` }
    ],
    dialogs: [
      { title: 'Nilai ujian', lines: `
A|这次考试成绩怎么样？|Zhè cì kǎoshì chéngjì zěnmeyàng?|Nilai ujian kali ini bagaimana?
B|数学很好，历史不太好。历史题太难了，很多句子我看不懂。|Shùxué hěn hǎo, lìshǐ bú tài hǎo. Lìshǐ tí tài nán le, hěn duō jùzi wǒ kàn bu dǒng.|Matematika bagus, sejarah kurang bagus. Soal sejarah terlalu sulit, banyak kalimat yang tidak saya pahami.
A|你可以用词典，多复习，多练习。|Nǐ kěyǐ yòng cídiǎn, duō fùxí, duō liànxí.|Kamu bisa pakai kamus, banyak mengulang, banyak berlatih.
B|对，我要更努力。你的汉语越来越好了，你是怎么学习的？|Duì, wǒ yào gèng nǔlì. Nǐ de Hànyǔ yuè lái yuè hǎo le, nǐ shì zěnme xuéxí de?|Benar, saya harus lebih rajin. Bahasa Mandarinmu makin bagus, bagaimana caramu belajar?
A|每天听半个小时普通话，认真写作业。其实不难，只要每天练习。|Měi tiān tīng bàn ge xiǎoshí pǔtōnghuà, rènzhēn xiě zuòyè. Qíshí bù nán, zhǐyào měi tiān liànxí.|Setiap hari mendengarkan bahasa Mandarin setengah jam, mengerjakan PR dengan serius. Sebenarnya tidak sulit, asal berlatih setiap hari.` }
    ],
    note: `<p>Jenjang sekolah di Tiongkok: 小学 (SD, 6 tahun), 初中 (SMP, 3 tahun), 高中 (SMA, 3 tahun), 大学 (universitas). Ujian masuk universitas yang terkenal sulit bernama <b>高考</b> (gāokǎo).</p>`
  },
  {
    id: '3-7', title: 'Kantor dan rencana kerja', zh: '我打算明天请假',
    goals: ['Bicara tentang kegiatan kantor', 'Memakai 应该, 必须, 需要 dan 打算', 'Menyelesaikan masalah dan meminta bantuan'],
    words: `
办公室|bàngōngshì|kantor, ruang kerja|3|🗄️
经理|jīnglǐ|manajer|3|👔
同事|tóngshì|rekan kerja|3
会议|huìyì|rapat|3|📅
结束|jiéshù|berakhir, selesai|3
迟到|chídào|terlambat|3|⏰
请假|qǐng jià|minta izin, cuti|3
电子邮件|diànzǐ yóujiàn|email|3|📧
上网|shàng wǎng|mengakses internet|3|🌐
解决|jiějué|menyelesaikan (masalah)|3
办法|bànfǎ|cara, jalan keluar|3
帮忙|bāng máng|membantu|3|🤝
需要|xūyào|perlu, membutuhkan|3
要求|yāoqiú|menuntut, meminta; tuntutan|3
决定|juédìng|memutuskan; keputusan|3
打算|dǎsuàn|berencana; rencana|3
必须|bìxū|harus|3
应该|yīnggāi|seharusnya, sebaiknya|3
用|yòng|memakai, menggunakan|3`,
    grammar: [
      { t: 'Keharusan: 必须, 应该, 需要', zh: '必须 · 应该 · 需要', p: '<b>必须</b> = wajib (paling kuat; negatifnya 不用/不必). <b>应该</b> = seharusnya (saran/kewajiban moral). <b>需要</b> = perlu (kebutuhan).',
        ex: `明天的会议你必须参加。|Míngtiān de huìyì nǐ bìxū cānjiā.|Rapat besok kamu wajib ikut.
你应该早点儿睡觉。|Nǐ yīnggāi zǎo diǎnr shuìjiào.|Kamu seharusnya tidur lebih awal.
你需要帮忙吗？|Nǐ xūyào bāng máng ma?|Kamu perlu bantuan?` },
      { t: 'Rencana: 打算 + kata kerja', zh: '打算', p: '<b>打算</b> = berencana. Juga kata benda: 你有什么打算？',
        ex: `我打算明天请假。|Wǒ dǎsuàn míngtiān qǐng jià.|Saya berencana minta izin besok.
周末你有什么打算？|Zhōumò nǐ yǒu shénme dǎsuàn?|Akhir pekan ada rencana apa?` },
      { t: 'Memakai alat: 用 + alat + kata kerja', zh: '用', p: '<span class="pattern">用 + alat + kata kerja</span> = melakukan dengan memakai ….',
        ex: `我们用电子邮件联系吧。|Wǒmen yòng diànzǐ yóujiàn liánxì ba.|Kita berhubungan lewat email saja.
你会用筷子吗？|Nǐ huì yòng kuàizi ma?|Kamu bisa pakai sumpit?` },
      { t: '帮忙 vs 帮助', zh: '帮忙 · 帮助', p: '<b>帮助</b> bisa diikuti orang: 帮助我. <b>帮忙</b> tidak bisa langsung diikuti objek; pakai <b>帮 + orang + 个忙</b> atau <b>帮 + orang + kata kerja</b>.',
        ex: `你能帮我一个忙吗？|Nǐ néng bāng wǒ yí ge máng ma?|Bisa bantu saya?
我帮你拿。|Wǒ bāng nǐ ná.|Saya bantu bawakan.` }
    ],
    dialogs: [
      { title: 'Minta izin', lines: `
A|经理，我明天能请一天假吗？|Jīnglǐ, wǒ míngtiān néng qǐng yì tiān jià ma?|Pak manajer, besok saya boleh izin sehari?
B|明天上午有一个重要的会议，你必须参加。有什么事情吗？|Míngtiān shàngwǔ yǒu yí ge zhòngyào de huìyì, nǐ bìxū cānjiā. Yǒu shénme shìqing ma?|Besok pagi ada rapat penting, kamu wajib ikut. Ada urusan apa?
A|我妈妈生病了，我需要带她去医院检查。|Wǒ māma shēng bìng le, wǒ xūyào dài tā qù yīyuàn jiǎnchá.|Ibu saya sakit, saya perlu membawanya ke rumah sakit untuk diperiksa.
B|这样吧，会议十点结束，你开完会再去。|Zhèyàng ba, huìyì shí diǎn jiéshù, nǐ kāi wán huì zài qù.|Begini saja, rapat selesai jam sepuluh, setelah rapat kamu pergi.
A|好的，这个办法很好。谢谢经理！|Hǎo de, zhège bànfǎ hěn hǎo. Xièxie jīnglǐ!|Baik, cara ini bagus. Terima kasih, Pak!` }
    ],
    note: `<p><b>开会</b> = mengadakan/ikut rapat, <b>请假</b> = minta izin tidak masuk. Keduanya kata kerja yang bisa “dipisah”: 开完会, 请一天假. Kata kerja seperti ini disebut 离合词.</p>`
  },
  {
    id: '3-8', title: 'Alam, musim dan jam', zh: '春天来了',
    goals: ['Menyebut empat musim dan alam sekitar', 'Membaca jam dengan 半, 刻 dan 差', 'Bicara tentang hewan'],
    words: `
春|chūn|musim semi|3|🌱
夏|xià|musim panas|3|🏖️
秋|qiū|musim gugur|3|🍂
冬|dōng|musim dingin|3|⛄
季节|jìjié|musim|3
刮风|guā fēng|berangin|3|🌬️
太阳|tàiyáng|matahari|3|☀️
月亮|yuèliang|bulan (di langit)|3|🌕
云|yún|awan|4|☁️
草|cǎo|rumput|3|🌿
树|shù|pohon|3|🌳
鸟|niǎo|burung|3 y2|🐦
动物|dòngwù|hewan|3 y3|🦁
熊猫|xióngmāo|panda|3 y2|🐼
马|mǎ|kuda|3 y2|🐴
河|hé|sungai|3|🏞️
半|bàn|setengah|3 y3
刻|kè|seperempat jam|3
差|chà|kurang; buruk|3
周末|zhōumò|akhir pekan|3|🎉`,
    grammar: [
      { t: 'Jam lengkap: 半, 刻, 差', zh: '半 · 刻 · 差', p: '<b>半</b> = setengah (8.30 = 八点半). <b>刻</b> = seperempat (8.15 = 八点一刻, 8.45 = 八点三刻). <b>差</b> = kurang (7.55 = 差五分八点).',
        ex: `现在八点半。|Xiànzài bā diǎn bàn.|Sekarang jam setengah sembilan (8.30).
我们九点一刻见面。|Wǒmen jiǔ diǎn yí kè jiàn miàn.|Kita ketemu jam 9.15.
差五分十二点。|Chà wǔ fēn shí'èr diǎn.|Jam 11.55 (kurang lima menit jam dua belas).` },
      { t: 'Musim: 春天, 夏天, 秋天, 冬天', zh: '季节', p: 'Dalam percakapan, musim memakai <b>天</b>: 春天 (musim semi). Untuk menyebut cuaca baru: <b>… 了</b>.',
        ex: `春天来了，草绿了。|Chūntiān lái le, cǎo lǜ le.|Musim semi datang, rumput menghijau.
你最喜欢哪个季节？|Nǐ zuì xǐhuan nǎge jìjié?|Kamu paling suka musim apa?
北京的冬天经常刮风。|Běijīng de dōngtiān jīngcháng guā fēng.|Musim dingin di Beijing sering berangin.` }
    ],
    dialogs: [
      { title: 'Ke kebun binatang', lines: `
A|这个周末我们去动物园看熊猫，怎么样？|Zhège zhōumò wǒmen qù dòngwùyuán kàn xióngmāo, zěnmeyàng?|Akhir pekan ini kita ke kebun binatang lihat panda, bagaimana?
B|好啊！现在是秋天，天气不冷不热。几点去？|Hǎo a! Xiànzài shì qiūtiān, tiānqì bù lěng bú rè. Jǐ diǎn qù?|Ayo! Sekarang musim gugur, cuacanya tidak dingin tidak panas. Jam berapa?
A|八点半在地铁站见面吧。|Bā diǎn bàn zài dìtiě zhàn jiàn miàn ba.|Jam setengah sembilan ketemu di stasiun MRT.
B|好。我还想看马和鸟。|Hǎo. Wǒ hái xiǎng kàn mǎ hé niǎo.|Oke. Saya juga mau lihat kuda dan burung.
A|动物园旁边有一条河，河边有很多树，我们可以在那儿吃饭。|Dòngwùyuán pángbiān yǒu yì tiáo hé, hé biān yǒu hěn duō shù, wǒmen kěyǐ zài nàr chī fàn.|Di samping kebun binatang ada sungai, di tepinya banyak pohon, kita bisa makan di sana.` }
    ],
    note: `<p><b>Panda raksasa (大熊猫)</b> hanya hidup liar di Tiongkok, terutama di provinsi Sichuan. Indonesia juga punya sepasang panda di Taman Safari Bogor, bernama Cai Tao (彩陶) dan Hu Chun (湖春).</p>`
  }
];
