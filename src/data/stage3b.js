/* Tahap 3, part 2 of 2: lessons 3-9 … 3-15, then the stage itself. */
S3.push(
  {
    id: '3-9', title: 'Perjalanan ke luar negeri', zh: '你是怎么来的？',
    goals: ['Bicara tentang perjalanan, paspor dan bagasi', 'Menekankan detail dengan 是 … 的', 'Bicara tentang budaya dan kebiasaan'],
    words: `
护照|hùzhào|paspor|3|🛂
行李箱|xínglixiāng|koper|3|🧳
船|chuán|kapal|3|🚢
自行车|zìxíngchē|sepeda|3|🚲
骑|qí|menunggangi, naik (sepeda, kuda)|3
司机|sījī|sopir|3
起飞|qǐfēi|lepas landas|3|🛫
离开|líkāi|meninggalkan, berangkat dari|3
机会|jīhuì|kesempatan|3
留学|liú xué|belajar di luar negeri|3|🎓
国家|guójiā|negara|3
世界|shìjiè|dunia|3|🌏
文化|wénhuà|budaya|3
习惯|xíguàn|kebiasaan; terbiasa|3
照片|zhàopiàn|foto|3|🖼️
照相机|zhàoxiàngjī|kamera|3|📷
有名|yǒumíng|terkenal|3
爬山|pá shān|mendaki gunung|3|⛰️
黄河|Huáng Hé|Sungai Kuning|3`,
    grammar: [
      { t: 'Menekankan detail: 是 … 的', zh: '是……的', p: 'Untuk kejadian yang <b>sudah terjadi</b>, jika yang ditanyakan adalah <i>kapan, di mana, bagaimana, dengan siapa</i>: <span class="pattern">是 + detail + kata kerja + 的</span>. 是 boleh dihilangkan dalam kalimat positif.',
        ex: `你是怎么来的？|Nǐ shì zěnme lái de?|Kamu datang naik apa?
我是坐飞机来的。|Wǒ shì zuò fēijī lái de.|Saya datang naik pesawat.
你是什么时候到北京的？|Nǐ shì shénme shíhou dào Běijīng de?|Kapan kamu tiba di Beijing?
我是跟朋友一起来的。|Wǒ shì gēn péngyou yìqǐ lái de.|Saya datang bersama teman.` },
      { t: 'Kebiasaan: 习惯 (kata kerja dan benda)', zh: '习惯', p: '<b>习惯 + sesuatu</b> = terbiasa dengan; <b>不习惯</b> = belum terbiasa.',
        ex: `你习惯这儿的生活了吗？|Nǐ xíguàn zhèr de shēnghuó le ma?|Kamu sudah terbiasa dengan kehidupan di sini?
我还不习惯吃很辣的菜。|Wǒ hái bù xíguàn chī hěn là de cài.|Saya belum terbiasa makan masakan yang sangat pedas.` }
    ],
    dialogs: [
      { title: 'Mahasiswa baru', lines: `
A|你是什么时候来中国留学的？|Nǐ shì shénme shíhou lái Zhōngguó liú xué de?|Kapan kamu datang ke Tiongkok untuk kuliah?
B|上个月。我是从雅加达坐飞机来的，飞了六个小时。|Shàng ge yuè. Wǒ shì cóng Yǎjiādá zuò fēijī lái de, fēi le liù ge xiǎoshí.|Bulan lalu. Saya datang dari Jakarta naik pesawat, terbang enam jam.
A|习惯这儿的生活了吗？|Xíguàn zhèr de shēnghuó le ma?|Sudah terbiasa dengan kehidupan di sini?
B|差不多了。我很喜欢中国文化，周末常常骑自行车去有名的地方照照片。|Chàbuduō le. Wǒ hěn xǐhuan Zhōngguó wénhuà, zhōumò chángcháng qí zìxíngchē qù yǒumíng de dìfang zhào zhàopiàn.|Hampir. Saya suka budaya Tiongkok, akhir pekan sering naik sepeda ke tempat terkenal untuk memotret.
A|下次我们一起去爬山吧，也可以去看看黄河。|Xià cì wǒmen yìqǐ qù pá shān ba, yě kěyǐ qù kànkan Huáng Hé.|Lain kali kita mendaki gunung bersama, bisa juga melihat Sungai Kuning.
B|太好了！这是一个很好的机会。|Tài hǎo le! Zhè shì yí ge hěn hǎo de jīhuì.|Bagus sekali! Ini kesempatan bagus.` }
    ],
    note: `<p><b>黄河</b> (Sungai Kuning) dan <b>长江</b> (Cháng Jiāng, Sungai Yangtze) adalah dua sungai terbesar di Tiongkok. Lembah Sungai Kuning disebut sebagai tempat lahirnya peradaban Tiongkok.</p>
<p>Beasiswa pemerintah Tiongkok untuk mahasiswa Indonesia biasanya mensyaratkan sertifikat HSK; untuk program berbahasa Mandarin umumnya HSK 4 atau lebih.</p>`
  },
  {
    id: '3-10', title: 'Perasaan dan pendapat', zh: '别担心，我相信你',
    goals: ['Mengungkapkan perasaan', 'Menyatakan pendapat: 认为, 以为', 'Menyatakan minat dengan 对 … 感兴趣'],
    words: `
担心|dān xīn|khawatir|3|😟
害怕|hàipà|takut|3|😨
生气|shēng qì|marah|3|😠
难过|nánguò|sedih|3|😢
着急|zháojí|cemas, buru-buru|3|😰
放心|fàng xīn|tenang, tidak khawatir|3|😌
关心|guānxīn|peduli, memperhatikan|3|🤗
哭|kū|menangis|3|😭
奇怪|qíguài|aneh|3|🤨
热情|rèqíng|ramah, hangat|3
愿意|yuànyì|bersedia, mau|3
同意|tóngyì|setuju|3|👍
相信|xiāngxìn|percaya|3
以为|yǐwéi|mengira (ternyata salah)|4
认为|rènwéi|berpendapat|3
感兴趣|gǎn xìngqù|tertarik|3
兴趣|xìngqù|minat|3
爱好|àihào|hobi|3|🎯
画|huà|menggambar; lukisan|3|🎨`,
    grammar: [
      { t: 'Tertarik pada: 对 … 感兴趣', zh: '对……感兴趣', p: '<span class="pattern">A + 对 + B + 感兴趣</span>. Negatif: 对 B 不感兴趣.',
        ex: `我对中国历史很感兴趣。|Wǒ duì Zhōngguó lìshǐ hěn gǎn xìngqù.|Saya sangat tertarik pada sejarah Tiongkok.
他对体育不感兴趣。|Tā duì tǐyù bù gǎn xìngqù.|Dia tidak tertarik pada olahraga.
你的爱好是什么？我的爱好是画画儿。|Nǐ de àihào shì shénme? Wǒ de àihào shì huà huàr.|Apa hobimu? Hobi saya menggambar.` },
      { t: '认为 vs 以为', zh: '认为 · 以为', p: '<b>认为</b> = berpendapat (netral). <b>以为</b> = mengira, dan biasanya <i>ternyata salah</i>.',
        ex: `我认为这个办法很好。|Wǒ rènwéi zhège bànfǎ hěn hǎo.|Saya berpendapat cara ini bagus.
我以为你是中国人，原来你是印尼人！|Wǒ yǐwéi nǐ shì Zhōngguó rén, yuánlái nǐ shì Yìnní rén!|Saya kira kamu orang Tiongkok, ternyata orang Indonesia!` },
      { t: 'Membuat seseorang merasa: 让 + orang + perasaan', zh: '让', p: '<span class="pattern">A + 让 + B + perasaan</span> = A membuat B (merasa) ….',
        ex: `这件事让我很生气。|Zhè jiàn shì ràng wǒ hěn shēng qì.|Hal ini membuat saya marah.
你的话让我很放心。|Nǐ de huà ràng wǒ hěn fàng xīn.|Kata-katamu membuat saya tenang.` },
      { t: 'Menenangkan: 别担心 / 别着急', zh: '别', p: '',
        ex: `别担心，我相信你一定没问题！|Bié dān xīn, wǒ xiāngxìn nǐ yídìng méi wèntí!|Jangan khawatir, saya percaya kamu pasti bisa!
别着急，慢慢来。|Bié zháojí, mànmàn lái.|Jangan buru-buru, pelan-pelan saja.` }
    ],
    dialogs: [
      { title: 'Takut ujian', lines: `
A|你怎么了？好像不太高兴。|Nǐ zěnme le? Hǎoxiàng bú tài gāoxìng.|Kenapa? Sepertinya kurang senang.
B|下个星期考试，我很担心，也有点儿害怕。|Xià ge xīngqī kǎoshì, wǒ hěn dān xīn, yě yǒudiǎnr hàipà.|Minggu depan ujian, saya khawatir dan agak takut.
A|别着急！你学习那么努力，我相信你没问题。|Bié zháojí! Nǐ xuéxí nàme nǔlì, wǒ xiāngxìn nǐ méi wèntí.|Jangan cemas! Kamu belajar begitu rajin, saya percaya kamu bisa.
B|谢谢你这么关心我。你愿意跟我一起复习吗？|Xièxie nǐ zhème guānxīn wǒ. Nǐ yuànyì gēn wǒ yìqǐ fùxí ma?|Terima kasih sudah peduli. Kamu mau mengulang pelajaran bersama saya?
A|当然愿意！|Dāngrán yuànyì!|Tentu mau!` }
    ],
    note: `<p><b>好像</b> (hǎoxiàng) = sepertinya. <b>那么 / 这么</b> = begitu / begini (那么努力 = begitu rajin).</p>`
  },
  {
    id: '3-11', title: 'Bercerita: urutan kejadian', zh: '后来，他终于找到了',
    goals: ['Menceritakan kejadian secara berurutan', 'Memakai kata urutan waktu: 先, 然后, 后来, 最后', 'Memakai 一 … 就 … dan frekuensi'],
    words: `
故事|gùshi|cerita|3|📖
突然|tūrán|tiba-tiba|3|⚡
后来|hòulái|kemudian, setelah itu (masa lalu)|3
然后|ránhòu|lalu, kemudian|3
刚才|gāngcái|tadi|3
过去|guòqù|masa lalu; lewat ke sana|3
以前|yǐqián|dulu, sebelum|3
以后|yǐhòu|nanti, setelah|3
马上|mǎshàng|segera|3
一会儿|yíhuìr|sebentar|3
终于|zhōngyú|akhirnya|3
最后|zuìhòu|terakhir, akhirnya|3
最近|zuìjìn|akhir-akhir ini|3
一直|yìzhí|terus-menerus; lurus|3
总是|zǒngshì|selalu|3
经常|jīngcháng|sering|3
一般|yìbān|biasanya, umumnya|3
久|jiǔ|lama|3
遇到|yùdào|bertemu (tidak sengaja), mengalami|3
发现|fāxiàn|menemukan, menyadari|3
记得|jìde|ingat|3
忘记|wàngjì|lupa|3`,
    grammar: [
      { t: 'Urutan: 先 … 然后 … 最后 …', zh: '先……然后……', p: 'Untuk langkah-langkah: <b>先</b> (pertama), <b>然后</b>/<b>再</b> (lalu), <b>最后</b> (terakhir). <b>后来</b> hanya untuk cerita masa lalu.',
        ex: `我先洗手，然后吃饭。|Wǒ xiān xǐ shǒu, ránhòu chī fàn.|Saya cuci tangan dulu, lalu makan.
他以前在北京工作，后来去了上海。|Tā yǐqián zài Běijīng gōngzuò, hòulái qù le Shànghǎi.|Dulu dia bekerja di Beijing, kemudian pindah ke Shanghai.` },
      { t: 'Begitu … langsung …: 一 … 就 …', zh: '一……就……', p: '<span class="pattern">一 + A, 就 + B</span> = begitu A terjadi, B langsung terjadi.',
        ex: `我一到家就给你打电话。|Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.|Begitu sampai rumah, saya langsung meneleponmu.
他一听这个故事就哭了。|Tā yì tīng zhège gùshi jiù kū le.|Begitu mendengar cerita ini dia langsung menangis.` },
      { t: 'Frekuensi: 总是, 经常, 一般, 一直', zh: '频率', p: '<b>总是</b> selalu, <b>经常</b> sering, <b>一般</b> biasanya, <b>一直</b> terus-menerus sejak dulu sampai sekarang.',
        ex: `他总是迟到。|Tā zǒngshì chídào.|Dia selalu terlambat.
我一般七点起床。|Wǒ yìbān qī diǎn qǐ chuáng.|Saya biasanya bangun jam tujuh.
雨一直下了三天。|Yǔ yìzhí xià le sān tiān.|Hujan turun terus selama tiga hari.` },
      { t: 'Lupa dan ingat: 忘记, 记得', zh: '忘记 · 记得', p: '',
        ex: `我忘记带护照了！|Wǒ wàngjì dài hùzhào le!|Saya lupa membawa paspor!
你还记得我吗？|Nǐ hái jìde wǒ ma?|Kamu masih ingat saya?` }
    ],
    dialogs: [
      { title: 'Paspor yang hilang', lines: `
A|你刚才去哪儿了？我找了你很久。|Nǐ gāngcái qù nǎr le? Wǒ zhǎo le nǐ hěn jiǔ.|Tadi kamu ke mana? Saya mencarimu lama sekali.
B|别说了！今天早上我一到机场，突然发现护照不见了。|Bié shuō le! Jīntiān zǎoshang wǒ yí dào jīchǎng, tūrán fāxiàn hùzhào bú jiàn le.|Jangan tanya! Pagi ini begitu sampai bandara, tiba-tiba saya sadar paspor saya hilang.
A|啊？后来呢？|Á? Hòulái ne?|Hah? Lalu?
B|我先打电话问宾馆，然后又回去找。最后在出租车上找到了！是司机发现的。|Wǒ xiān dǎ diànhuà wèn bīnguǎn, ránhòu yòu huíqu zhǎo. Zuìhòu zài chūzūchē shang zhǎodào le! Shì sījī fāxiàn de.|Saya telepon hotel dulu, lalu kembali mencari. Akhirnya ketemu di taksi! Sopirnya yang menemukan.
A|你运气真好！以后别忘记了。|Nǐ yùnqi zhēn hǎo! Yǐhòu bié wàngjì le.|Kamu beruntung sekali! Lain kali jangan lupa lagi.` }
    ],
    note: `<p><b>找</b> = mencari, <b>找到</b> = berhasil menemukan (pelengkap hasil 到). <b>不见了</b> = hilang (tidak kelihatan lagi).</p>`
  },
  {
    id: '3-12', title: 'Acara, hadiah dan hubungan', zh: '欢迎参加我们的婚礼',
    goals: ['Bicara tentang pesta, pernikahan dan hari raya', 'Mengucapkan selamat dengan 祝', 'Memakai 关于 dan 为了'],
    words: `
结婚|jié hūn|menikah|3|💒
礼物|lǐwù|hadiah|3|🎁
节日|jiérì|hari raya, festival|3|🏮
节目|jiémù|acara (TV, pertunjukan)|3
客人|kèrén|tamu|3
参加|cānjiā|ikut serta, menghadiri|3
比赛|bǐsài|pertandingan, lomba|3|🏅
见面|jiàn miàn|bertemu|3
聊天|liáo tiān|mengobrol|3|💬
关系|guānxi|hubungan|3
关于|guānyú|tentang, mengenai|3
祝|zhù|mengucapkan semoga|3
音乐|yīnyuè|musik|3|🎵
游戏|yóuxì|permainan, game|3|🎮
新闻|xīnwén|berita|3|📰
影响|yǐngxiǎng|pengaruh; memengaruhi|3
作用|zuòyòng|fungsi, peran|4
举行|jǔxíng|menyelenggarakan|4
欢迎|huānyíng|selamat datang; menyambut|3|🙌`,
    grammar: [
      { t: 'Mengucapkan selamat: 祝 + orang + harapan', zh: '祝', p: '<span class="pattern">祝 + (kamu) + harapan</span>.',
        ex: `祝你生日快乐！|Zhù nǐ shēngrì kuàilè!|Selamat ulang tahun!
祝你们新婚快乐！|Zhù nǐmen xīnhūn kuàilè!|Selamat menempuh hidup baru!
祝你考试成功！|Zhù nǐ kǎoshì chénggōng!|Semoga sukses ujiannya!` },
      { t: 'Tentang: 关于 + topik', zh: '关于', p: '<b>关于</b> biasanya di awal kalimat atau sebelum 的: 关于中国的书 (buku tentang Tiongkok).',
        ex: `我看了一个关于熊猫的节目。|Wǒ kàn le yí ge guānyú xióngmāo de jiémù.|Saya menonton acara tentang panda.
关于这件事，我们明天再聊。|Guānyú zhè jiàn shì, wǒmen míngtiān zài liáo.|Tentang hal ini, kita bahas lagi besok.` },
      { t: 'Untuk tujuan: 为了 + tujuan', zh: '为了', p: '<span class="pattern">为了 + tujuan, + tindakan</span>. Bedakan dengan <b>为</b> (untuk/demi seseorang).',
        ex: `为了参加比赛，他每天练习。|Wèile cānjiā bǐsài, tā měi tiān liànxí.|Untuk ikut lomba, dia berlatih setiap hari.
妈妈为我做了一个蛋糕。|Māma wèi wǒ zuò le yí ge dàngāo.|Ibu membuatkan kue untuk saya.` }
    ],
    dialogs: [
      { title: 'Undangan pernikahan', lines: `
A|下个月我要结婚了！欢迎你来参加我们的婚礼。|Xià ge yuè wǒ yào jié hūn le! Huānyíng nǐ lái cānjiā wǒmen de hūnlǐ.|Bulan depan saya menikah! Kamu diundang ke pernikahan kami.
B|真的吗？祝贺你！婚礼在哪儿举行？|Zhēn de ma? Zhùhè nǐ! Hūnlǐ zài nǎr jǔxíng?|Sungguh? Selamat! Pernikahannya diadakan di mana?
A|在一个大饭店。会有很多客人，还有音乐节目和游戏。|Zài yí ge dà fàndiàn. Huì yǒu hěn duō kèrén, hái yǒu yīnyuè jiémù hé yóuxì.|Di sebuah hotel besar. Akan ada banyak tamu, juga acara musik dan permainan.
B|我应该送什么礼物？|Wǒ yīnggāi sòng shénme lǐwù?|Saya sebaiknya memberi hadiah apa?
A|不用送礼物，你来我就很高兴了！|Bú yòng sòng lǐwù, nǐ lái wǒ jiù hěn gāoxìng le!|Tidak perlu hadiah, kamu datang saja saya sudah senang!` }
    ],
    note: `<p><b>Hadiah pernikahan di Tiongkok</b> biasanya berupa angpao merah (红包 hóngbāo) berisi uang dengan jumlah genap, misalnya 600 atau 888. Hindari memberi jam dinding (送钟 sòng zhōng terdengar seperti 送终, “mengantar kematian”).</p>
<p>Hari raya utama: 春节 (Imlek), 中秋节 (Festival Pertengahan Musim Gugur), 端午节 (Festival Perahu Naga).</p>`
  },
  {
    id: '3-13', title: 'Logika dan kata penghubung', zh: '如果……就……',
    goals: ['Membuat kalimat syarat dan pengandaian', 'Menambahkan informasi: 不但 … 而且 …, 除了 … 以外', 'Memilih: 还是 vs 或者'],
    words: `
如果|rúguǒ|jika, kalau|3
或者|huòzhě|atau (pernyataan)|3
还是|háishi|atau (pertanyaan); tetap, sebaiknya|3
除了|chúle|selain, kecuali|3
不但|búdàn|tidak hanya|3
而且|érqiě|tetapi juga, lagi pula|3
根据|gēnjù|berdasarkan|3
只|zhǐ|hanya|3
只有|zhǐyǒu|hanya; hanya jika (只有 … 才 …)|3
才|cái|baru (lebih lambat dari harapan)|3
几乎|jīhū|hampir|3
其实|qíshí|sebenarnya|3
其他|qítā|lainnya|3
别人|biérén|orang lain|3
自己|zìjǐ|diri sendiri|3
主要|zhǔyào|utama, terutama|3
特别|tèbié|khusus; sangat, terutama|3
重要|zhòngyào|penting|3
一定|yídìng|pasti, harus|3
当然|dāngrán|tentu saja|3
多么|duōme|betapa|3
极|jí|sangat, sekali (…极了)|3
更|gèng|lebih|3
越|yuè|makin (越 … 越 …)|3
为|wèi|untuk, demi|3
为了|wèile|untuk (tujuan)|3
比较|bǐjiào|cukup, relatif; membandingkan|3`,
    grammar: [
      { t: 'Syarat: 如果 … 就 …', zh: '如果……就……', p: '<span class="pattern">如果 + syarat, (subjek) + 就 + akibat</span>.',
        ex: `如果明天下雨，我们就不去了。|Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.|Kalau besok hujan, kita tidak jadi pergi.
如果你有时间，就来我家吧。|Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā ba.|Kalau ada waktu, datanglah ke rumahku.` },
      { t: 'Tidak hanya … tetapi juga …', zh: '不但……而且……', p: '',
        ex: `她不但会说汉语，而且会写汉字。|Tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì.|Dia tidak hanya bisa berbahasa Mandarin, tetapi juga bisa menulis hanzi.
这家饭店的菜不但好吃，而且很便宜。|Zhè jiā fàndiàn de cài búdàn hǎochī, érqiě hěn piányi.|Masakan restoran ini tidak hanya enak, tetapi juga murah.` },
      { t: 'Selain …: 除了 … 以外, 还/也/都', zh: '除了……以外', p: '<b>除了 A 以外, 还/也 …</b> = selain A, juga … (menambah). <b>除了 A 以外, 都 …</b> = kecuali A, semuanya … (mengecualikan).',
        ex: `除了汉语以外，我还学习英语。|Chúle Hànyǔ yǐwài, wǒ hái xuéxí Yīngyǔ.|Selain bahasa Mandarin, saya juga belajar bahasa Inggris.
除了他以外，大家都来了。|Chúle tā yǐwài, dàjiā dōu lái le.|Kecuali dia, semua sudah datang.` },
      { t: 'Hanya jika …, baru …: 只有 … 才 …', zh: '只有……才……', p: 'Syarat mutlak: tanpa itu tidak mungkin. <b>才</b> diletakkan setelah subjek, sebelum kata kerja.',
        ex: `只有多练习，才能说好中文。|Zhǐyǒu duō liànxí, cái néng shuōhǎo Zhōngwén.|Hanya dengan banyak berlatih, baru bisa berbahasa Mandarin dengan baik.
只有周末我才有时间运动。|Zhǐyǒu zhōumò wǒ cái yǒu shíjiān yùndòng.|Hanya di akhir pekan saya baru punya waktu berolahraga.` },
      { t: '还是 (pertanyaan) vs 或者 (pernyataan)', zh: '还是 · 或者', p: 'Keduanya “atau”. <b>还是</b> untuk <i>pertanyaan pilihan</i>; <b>或者</b> untuk <i>pernyataan</i>.',
        ex: `你喝茶还是喝咖啡？|Nǐ hē chá háishi hē kāfēi?|Kamu minum teh atau kopi?
我周末一般看书或者听音乐。|Wǒ zhōumò yìbān kàn shū huòzhě tīng yīnyuè.|Akhir pekan saya biasanya membaca atau mendengarkan musik.` },
      { t: 'Makin … makin …: 越 A 越 B', zh: '越……越……', p: '<span class="pattern">越 + A + 越 + B</span> = semakin A, semakin B. Juga: …极了 = … sekali (好极了!).',
        ex: `汉语越学越有意思。|Hànyǔ yuè xué yuè yǒu yìsi.|Bahasa Mandarin makin dipelajari makin menarik.
雨越下越大。|Yǔ yuè xià yuè dà.|Hujan makin lama makin deras.
这个主意好极了！|Zhège zhǔyi hǎo jí le!|Ide ini bagus sekali!` }
    ],
    dialogs: [
      { title: 'Memilih jurusan', lines: `
A|你打算学什么专业？数学还是历史？|Nǐ dǎsuàn xué shénme zhuānyè? Shùxué háishi lìshǐ?|Kamu berencana kuliah jurusan apa? Matematika atau sejarah?
B|其实我对汉语特别感兴趣。如果有机会，我想去中国留学。|Qíshí wǒ duì Hànyǔ tèbié gǎn xìngqù. Rúguǒ yǒu jīhuì, wǒ xiǎng qù Zhōngguó liú xué.|Sebenarnya saya sangat tertarik pada bahasa Mandarin. Kalau ada kesempatan, saya ingin kuliah di Tiongkok.
A|这个选择很好！学汉语不但能了解中国文化，而且工作机会也多。|Zhège xuǎnzé hěn hǎo! Xué Hànyǔ búdàn néng liǎojiě Zhōngguó wénhuà, érqiě gōngzuò jīhuì yě duō.|Pilihan yang bagus! Belajar bahasa Mandarin tidak hanya bisa memahami budaya Tiongkok, tetapi peluang kerjanya juga banyak.
B|对。除了汉语以外，我还想学经济。最重要的是自己喜欢。|Duì. Chúle Hànyǔ yǐwài, wǒ hái xiǎng xué jīngjì. Zuì zhòngyào de shì zìjǐ xǐhuan.|Benar. Selain bahasa Mandarin, saya juga ingin belajar ekonomi. Yang paling penting kita sendiri suka.` }
    ],
    note: `<p>Kata penghubung berpasangan (关联词) sangat sering muncul di ujian HSK 3 ke atas: 因为…所以, 虽然…但是, 如果…就, 不但…而且, 除了…以外, 一…就, 越…越. Hafalkan sebagai pasangan.</p>`
  },
  {
    id: '3-14', title: 'Kata kerja sehari-hari: 把, 被 dan 地', zh: '我的自行车被借走了',
    goals: ['Memakai kalimat pasif dengan 被', 'Memakai 地 untuk cara melakukan sesuatu', 'Memakai 一边 … 一边 … dan kata kerja serbaguna'],
    words: `
讲|jiǎng|menjelaskan; bercerita|3
教|jiāo|mengajar|3|🧑‍🏫
借|jiè|meminjam; meminjamkan|3
还|huán|mengembalikan|3
拿|ná|mengambil, membawa (di tangan)|3
放|fàng|menaruh, meletakkan|3
带|dài|membawa (serta)|3
接|jiē|menjemput; menerima|3
发|fā|mengirim; mengeluarkan|3
被|bèi|(penanda pasif: di-, oleh)|3
地|de|(partikel: secara …)|3
跟|gēn|dengan; mengikuti|3
先|xiān|lebih dulu|3
一边|yìbiān|sambil|3
小心|xiǎoxīn|hati-hati|3|⚠️
注意|zhùyì|memperhatikan, berhati-hati|3
照顾|zhàogù|merawat, menjaga|3
回答|huídá|menjawab; jawaban|3
起来|qǐlai|bangun; (pelengkap: mulai, terlihat)|3`,
    grammar: [
      { t: 'Kalimat pasif: A 被 (B) + kata kerja + hasil', zh: '被字句', p: '<span class="pattern">penderita + 被 + (pelaku) + kata kerja + hasil/了</span>. Sering untuk kejadian yang tidak menyenangkan.',
        ex: `我的自行车被借走了。|Wǒ de zìxíngchē bèi jièzǒu le.|Sepeda saya dipinjam (dibawa pergi).
蛋糕被弟弟吃完了。|Dàngāo bèi dìdi chīwán le.|Kuenya dihabiskan oleh adik.
杯子被他放在桌子上了。|Bēizi bèi tā fàng zài zhuōzi shang le.|Gelasnya ditaruh dia di atas meja.` },
      { t: 'Cara melakukan: adj/adv + 地 + kata kerja', zh: '地', p: '<b>地</b> (de) menghubungkan kata keterangan cara dengan kata kerja: 认真地学习 (belajar dengan serius), 慢慢地走 (berjalan pelan-pelan).',
        ex: `他认真地回答了老师的问题。|Tā rènzhēn de huídá le lǎoshī de wèntí.|Dia menjawab pertanyaan guru dengan serius.
孩子们高兴地唱起来了。|Háizimen gāoxìng de chàng qilai le.|Anak-anak mulai bernyanyi dengan gembira.` },
      { t: 'Sambil: 一边 A 一边 B', zh: '一边……一边……', p: 'Dua kegiatan bersamaan.',
        ex: `他一边吃饭一边看手机。|Tā yìbiān chī fàn yìbiān kàn shǒujī.|Dia makan sambil melihat HP.
我们一边走一边聊天吧。|Wǒmen yìbiān zǒu yìbiān liáo tiān ba.|Kita jalan sambil mengobrol saja.` },
      { t: 'Meminjam dan mengembalikan: 借 / 还', zh: '借 · 还', p: '<b>借</b> berarti meminjam <i>dan</i> meminjamkan, dibedakan oleh 给: 我借给他 (saya meminjamkan kepadanya), 我跟他借 (saya meminjam darinya). <b>还</b> di sini dibaca <b>huán</b> (mengembalikan).',
        ex: `你能借给我一本词典吗？|Nǐ néng jiè gěi wǒ yì běn cídiǎn ma?|Bisa pinjamkan saya sebuah kamus?
我明天还你。|Wǒ míngtiān huán nǐ.|Besok saya kembalikan.` }
    ],
    dialogs: [
      { title: 'Sepeda yang dipinjam', lines: `
A|你的自行车呢？|Nǐ de zìxíngchē ne?|Sepedamu mana?
B|被我弟弟借走了。他说先带去学校，晚上再还我。|Bèi wǒ dìdi jièzǒu le. Tā shuō xiān dài qù xuéxiào, wǎnshang zài huán wǒ.|Dipinjam adik saya. Katanya dibawa ke sekolah dulu, malam dikembalikan.
A|那你怎么去接你妈妈？|Nà nǐ zěnme qù jiē nǐ māma?|Terus bagaimana kamu menjemput ibumu?
B|我坐地铁去。妈妈年纪大了，我要好好地照顾她。|Wǒ zuò dìtiě qù. Māma niánjì dà le, wǒ yào hǎohǎo de zhàogù tā.|Saya naik MRT. Ibu sudah tua, saya harus merawatnya baik-baik.
A|路上小心！|Lùshang xiǎoxīn!|Hati-hati di jalan!` }
    ],
    note: `<p>Ringkasan <b>把</b> dan <b>被</b>: 弟弟把蛋糕吃了 (Adik memakan kuenya) ↔ 蛋糕被弟弟吃了 (Kuenya dimakan adik). Keduanya butuh hasil atau 了 setelah kata kerja.</p>`
  },
  {
    id: '3-15', title: 'Kata satuan, ukuran dan pemahaman', zh: '我明白了！',
    goals: ['Memakai kata satuan 种, 段, 位, 辆', 'Menyebut ukuran: 米, 公斤, 分', 'Menyatakan paham: 明白, 清楚, 了解'],
    words: `
声音|shēngyīn|suara|3|🔊
种|zhǒng|jenis, macam|3
段|duàn|bagian, potongan; periode|3
位|wèi|(satuan sopan untuk orang)|3
辆|liàng|(satuan kendaraan)|3|🚗
分|fēn|menit; poin, nilai; sen|3
米|mǐ|meter; beras|3|📏
公斤|gōngjīn|kilogram|3|⚖️
变化|biànhuà|perubahan; berubah|3
坏|huài|rusak; jahat, buruk|3
旧|jiù|lama, bekas|3
短|duǎn|pendek|3
清楚|qīngchu|jelas|3
明白|míngbai|mengerti; jelas|3|💡
了解|liǎojiě|memahami, mengenal betul|3
完成|wánchéng|menyelesaikan|3|✅
啊|a|(partikel seru)|3`,
    grammar: [
      { t: 'Kata satuan lanjutan', zh: '量词', p: '<b>位</b> orang (sopan): 三位老师. <b>辆</b> kendaraan: 一辆车. <b>种</b> jenis: 两种水果. <b>段</b> bagian teks/waktu: 一段话, 一段时间. <b>张</b> benda pipih, <b>条</b> benda panjang, <b>只</b> hewan, <b>本</b> buku.',
        ex: `这位是我们的新老师。|Zhè wèi shì wǒmen de xīn lǎoshī.|Beliau ini guru baru kami.
门口有一辆红色的车。|Ménkǒu yǒu yí liàng hóngsè de chē.|Di depan pintu ada sebuah mobil merah.
这种水果很甜。|Zhè zhǒng shuǐguǒ hěn tián.|Buah jenis ini manis.` },
      { t: 'Ukuran: 多 + adj?', zh: '多高 · 多重', p: '<span class="pattern">多 + 高/长/重/大/远？</span> = seberapa …? Jawab dengan angka + satuan.',
        ex: `你多高？|Nǐ duō gāo?|Tinggimu berapa?
我一米七。|Wǒ yì mǐ qī.|Saya 1,7 meter.
这个行李箱多重？二十公斤。|Zhège xínglixiāng duō zhòng? Èrshí gōngjīn.|Koper ini berapa berat? Dua puluh kilo.` },
      { t: 'Paham: 明白, 清楚, 了解, 懂', zh: '明白 · 清楚 · 了解', p: '<b>明白/懂</b> = mengerti. <b>清楚</b> = jelas (说清楚 menjelaskan dengan jelas). <b>了解</b> = memahami/mengenal secara mendalam (orang, situasi).',
        ex: `你明白我的意思吗？|Nǐ míngbai wǒ de yìsi ma?|Kamu mengerti maksud saya?
老师讲得很清楚。|Lǎoshī jiǎng de hěn qīngchu.|Guru menjelaskan dengan jelas.
我想多了解中国文化。|Wǒ xiǎng duō liǎojiě Zhōngguó wénhuà.|Saya ingin lebih memahami budaya Tiongkok.` }
    ],
    dialogs: [
      { title: 'Kota yang berubah', lines: `
A|这个城市变化真大啊！|Zhège chéngshì biànhuà zhēn dà a!|Kota ini banyak sekali berubah!
B|是啊。十年以前这儿只有一条短短的旧街道，现在有地铁、超市和公园。|Shì a. Shí nián yǐqián zhèr zhǐ yǒu yì tiáo duǎnduǎn de jiù jiēdào, xiànzài yǒu dìtiě, chāoshì hé gōngyuán.|Benar. Sepuluh tahun lalu di sini hanya ada satu jalan lama yang pendek, sekarang ada MRT, supermarket dan taman.
A|你对这儿很了解！|Nǐ duì zhèr hěn liǎojiě!|Kamu kenal betul tempat ini!
B|当然，我在这儿住了二十年了。|Dāngrán, wǒ zài zhèr zhù le èrshí nián le.|Tentu, saya sudah tinggal di sini dua puluh tahun.` }
    ],
    note: `<p><b>住了二十年了</b>: dua 了 berarti kegiatan itu <i>sudah berlangsung</i> 20 tahun dan <i>masih berlanjut</i>. Bandingkan 住了二十年 (pernah tinggal 20 tahun, mungkin sudah tidak lagi).</p>
<p><b>Selamat, Tahap 3 selesai!</b> Kamu sudah mengenal sekitar 600 kata, setara HSK 3 dan YCT 4. Coba <a href="#/ujian/hsk3">simulasi HSK 3</a>, <a href="#/ujian/yct4">YCT 4</a> dan <a href="#/ujian/yctk2">YCT Speaking Menengah</a>. Untuk melanjutkan, lihat <a href="#/tahap/s4">Tahap 4 · HSK 4</a>.</p>`
  }
);

stage({
  id: 's3', no: 3, name: 'Dasar mandiri', zh: '中级入门', lv: 'var(--lv3)',
  targets: ['YCT 4', 'HSK 3', 'HSK 3.0 · 2', 'YCT Speaking Menengah'],
  blurb: 'Penampilan, rumah, kota, belanja, kesehatan, sekolah, kantor, alam, perjalanan, perasaan, bercerita, acara, kata penghubung, 把 dan 被.',
  lessons: S3
});
