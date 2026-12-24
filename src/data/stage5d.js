/* Tahap 5, part 4: lessons 5-31 … 5-40. Same format as stage5.js. */
S5.push(
  {
    id: '5-31', title: 'Perjalanan jauh', zh: '郑和的船队',
    goals: ['Mengurus perjalanan: memesan, bertanya, melewati bea cukai', 'Memakai 趁 dan 一旦', 'Membedakan 打听, 询问 dan 咨询'],
    words: `
游览|yóulǎn|berwisata, mengunjungi|5|🗺️
预订|yùdìng|memesan (tiket, kamar)|5
证件|zhèngjiàn|dokumen identitas|5|🪪
海关|hǎiguān|bea cukai|5|🛃
冒险|màoxiǎn|mengambil risiko; berpetualang|5
时差|shíchā|selisih waktu|5
包裹|bāoguǒ|paket, bungkusan|5|📦
日用品|rìyòngpǐn|barang keperluan sehari-hari|5|🧴
好奇|hàoqí|penasaran, ingin tahu|5
体验|tǐyàn|mengalami langsung; pengalaman|5
当地|dāngdì|setempat, lokal|5
出示|chūshì|menunjukkan (dokumen)|5
合影|héyǐng|berfoto bersama; foto bersama|5|📸
欧洲|Ōuzhōu|Eropa|5|🌍
咨询|zīxún|berkonsultasi|5
询问|xúnwèn|menanyakan (resmi)|5
打听|dǎting|mencari tahu, bertanya-tanya|5
位于|wèiyú|terletak di|5
位置|wèizhi|letak, posisi; tempat duduk|5|📍
中心|zhōngxīn|pusat|5
地区|dìqū|wilayah, daerah|5
幸运|xìngyùn|beruntung|5|🍀
奇迹|qíjì|keajaiban|5
随身|suíshēn|(dibawa) di badan|5
趁|chèn|mumpung, selagi|5
一旦|yídàn|sekali, begitu (terjadi)|5`,
    grammar: [
      { t: 'Mumpung: 趁', zh: '趁……', p: '<span class="pattern">趁 + keadaan / waktu + kalimat</span>: memakai kesempatan selagi masih ada.',
        ex: `趁天气好，咱们去游览故宫吧。|Chèn tiānqì hǎo, zánmen qù yóulǎn Gùgōng ba.|Mumpung cuacanya bagus, ayo kita berwisata ke Kota Terlarang.
他想趁年轻去世界各地冒险。|Tā xiǎng chèn niánqīng qù shìjiè gè dì màoxiǎn.|Selagi muda dia ingin berpetualang ke seluruh dunia.` },
      { t: 'Sekali terjadi, langsung: 一旦 … 就 …', zh: '一旦……就……', p: 'Untuk hal yang belum terjadi, dengan akibat yang tidak bisa dihindari. Lebih tegas daripada 如果.',
        ex: `一旦丢了证件，就要马上报警。|Yídàn diū le zhèngjiàn, jiù yào mǎshàng bào jǐng.|Sekali dokumen hilang, harus segera lapor polisi.
机票一旦预订，就不能改了。|Jīpiào yídàn yùdìng, jiù bù néng gǎi le.|Begitu tiket pesawat dipesan, tidak bisa diubah lagi.` },
      { t: 'Letak: 位于, 位置, 中心, 地区', zh: '位于 · 位置', p: '<span class="pattern">tempat + 位于 + lokasi</span> (gaya tulis; lisan: 在). <b>位置</b> kata benda.',
        ex: `这家宾馆位于市中心，位置很好。|Zhè jiā bīnguǎn wèiyú shì zhōngxīn, wèizhi hěn hǎo.|Hotel ini terletak di pusat kota, letaknya bagus.
印尼位于亚洲的东南部。|Yìnní wèiyú Yàzhōu de dōngnánbù.|Indonesia terletak di Asia bagian tenggara.` },
      { t: 'Bertanya: 打听, 询问, 咨询', zh: '打听 · 询问 · 咨询', p: '<b>打听</b> = mencari tahu kabar atau jalan (lisan, 向/跟 + orang). <b>询问</b> = menanyakan dengan resmi. <b>咨询</b> = meminta saran ahli.',
        ex: `我向当地人打听车站在哪儿。|Wǒ xiàng dāngdì rén dǎting chēzhàn zài nǎr.|Saya bertanya kepada orang setempat di mana stasiunnya.
医生询问了他的身体情况。|Yīshēng xúnwèn le tā de shēntǐ qíngkuàng.|Dokter menanyakan keadaan tubuhnya.
签证的事，你可以咨询旅行社。|Qiānzhèng de shì, nǐ kěyǐ zīxún lǚxíngshè.|Soal visa, kamu bisa berkonsultasi dengan biro perjalanan.` },
      { t: 'Di perjalanan: 出示, 随身', zh: '出示 · 随身', p: '<b>出示</b> + 证件/护照/票. <b>随身</b> + 带/携带.',
        ex: `过海关的时候，请出示证件。|Guò hǎiguān de shíhou, qǐng chūshì zhèngjiàn.|Saat melewati bea cukai, tunjukkan dokumen Anda.
日用品放在箱子里，护照要随身带着。|Rìyòngpǐn fàng zài xiāngzi li, hùzhào yào suíshēn dài zhe.|Keperluan harian ditaruh di koper, paspor harus dibawa di badan.` }
    ],
    dialogs: [
      { title: 'Akan ke Eropa', lines: `
A|我下个月要去欧洲旅行！|Wǒ xià ge yuè yào qù Ōuzhōu lǚxíng!|Bulan depan aku mau jalan-jalan ke Eropa!
B|真幸运！机票和宾馆都预订了吗？|Zhēn xìngyùn! Jīpiào hé bīnguǎn dōu yùdìng le ma?|Beruntung sekali! Tiket dan hotelnya sudah dipesan?
A|都预订好了。宾馆在老城中心，离车站很近。|Dōu yùdìng hǎo le. Bīnguǎn zài lǎo chéng zhōngxīn, lí chēzhàn hěn jìn.|Sudah semua. Hotelnya di pusat kota tua, dekat stasiun.
B|那儿跟这儿有几个小时的时差？|Nàr gēn zhèr yǒu jǐ ge xiǎoshí de shíchā?|Selisih waktunya berapa jam dengan di sini?
A|六个小时。我还打算去当地人家里做客，体验一下他们的生活。|Liù ge xiǎoshí. Wǒ hái dǎsuàn qù dāngdì rén jiā li zuò kè, tǐyàn yíxià tāmen de shēnghuó.|Enam jam. Aku juga berencana bertamu ke rumah orang setempat, merasakan kehidupan mereka.
B|听起来真有意思！别忘了跟他们合影。|Tīng qǐlai zhēn yǒu yìsi! Bié wàng le gēn tāmen héyǐng.|Kedengarannya asyik! Jangan lupa berfoto bersama mereka.
A|一定！你有什么建议吗？|Yídìng! Nǐ yǒu shénme jiànyì ma?|Pasti! Kamu punya saran?
B|证件要随身带着，一旦丢了会很麻烦。|Zhèngjiàn yào suíshēn dài zhe, yídàn diū le huì hěn máfan.|Dokumen harus selalu dibawa, sekali hilang akan sangat merepotkan.
A|放心吧。我会给你寄一个包裹，里面有礼物！|Fàng xīn ba. Wǒ huì gěi nǐ jì yí ge bāoguǒ, lǐmiàn yǒu lǐwù!|Tenang. Nanti kukirim paket untukmu, isinya hadiah!` }
    ],
    reading: { title: '郑和的船队', id: 'Armada Zheng He', lines: `
六百多年前，中国有一位伟大的航海家，叫郑和。|Liùbǎi duō nián qián, Zhōngguó yǒu yí wèi wěidà de hánghǎijiā, jiào Zhèng Hé.|Enam ratus tahun lebih yang lalu, Tiongkok punya pelaut besar bernama Zheng He.
从一四〇五年到一四三三年，他带着船队出海，一共去了七次。|Cóng yī sì líng wǔ nián dào yī sì sān sān nián, tā dài zhe chuánduì chū hǎi, yígòng qù le qī cì.|Dari 1405 sampai 1433 dia memimpin armadanya melaut, semuanya tujuh kali.
船上有两万七千多人，这在当时简直是一个奇迹。|Chuán shang yǒu liǎngwàn qīqiān duō rén, zhè zài dāngshí jiǎnzhí shì yí ge qíjì.|Di kapal-kapalnya ada lebih dari dua puluh tujuh ribu orang, benar-benar keajaiban pada masa itu.
那时候出海非常冒险，一旦遇到大风，就可能回不了家。|Nà shíhou chū hǎi fēicháng màoxiǎn, yídàn yùdào dà fēng, jiù kěnéng huíbuliǎo jiā.|Waktu itu melaut sangat berisiko; sekali bertemu badai, mungkin tidak bisa pulang.
船队到过亚洲和非洲的三十多个国家和地区。|Chuánduì dào guo Yàzhōu hé Fēizhōu de sānshí duō ge guójiā hé dìqū.|Armada itu pernah singgah di tiga puluh lebih negara dan wilayah di Asia dan Afrika.
每到一个地方，他们都送给当地人礼物，也跟他们做生意。|Měi dào yí ge dìfang, tāmen dōu sònggěi dāngdì rén lǐwù, yě gēn tāmen zuò shēngyi.|Di setiap tempat mereka memberi hadiah kepada penduduk setempat dan juga berdagang.
他们也来过印尼的爪哇岛。|Tāmen yě lái guo Yìnní de Zhǎowā Dǎo.|Mereka juga pernah datang ke Pulau Jawa di Indonesia.
今天，在爪哇岛的三宝垄，有一座纪念郑和的庙。据当地传说，他在那儿停过船。|Jīntiān, zài Zhǎowā Dǎo de Sānbǎolǒng, yǒu yí zuò jìniàn Zhèng Hé de miào. Jù dāngdì chuánshuō, tā zài nàr tíng guo chuán.|Kini di Semarang, Pulau Jawa, ada kelenteng untuk mengenang Zheng He. Menurut legenda setempat, dia pernah berlabuh di sana.
很多游客好奇地打听他的故事，还在庙前合影。|Hěn duō yóukè hàoqí de dǎting tā de gùshi, hái zài miào qián héyǐng.|Banyak wisatawan yang penasaran menanyakan kisahnya dan berfoto bersama di depan kelenteng.`,
      qs: [
        ['郑和一共出海几次？', '七次', '三次', '三十多次', '一次', 'Teks: 一共去了七次.'],
        ['为什么说出海很冒险？', '遇到大风可能回不了家', '船太小了', '没有人愿意去', '当地人不欢迎他们', 'Teks: 一旦遇到大风，就可能回不了家.'],
        ['船队每到一个地方做什么？', '送礼物，做生意', '建庙', '找黄金', '教汉语', 'Teks: 他们都送给当地人礼物，也跟他们做生意.'],
        ['三宝垄的庙是为了什么？', '纪念郑和', '卖礼物', '停船', '给船队住', 'Teks: 有一座纪念郑和的庙.']
      ] },
    note: `<p>Kelenteng itu adalah <b>Sam Poo Kong</b> (三宝公) di Semarang. Kunjungan Zheng He ke Jawa tercatat, tetapi persinggahannya di Semarang berasal dari <b>cerita turun-temurun</b>; catatan Tiongkok sezaman tidak menyebut kota ini.</p>
<p>Kosakata bantu: <b>航海家</b> (hánghǎijiā) pelaut penjelajah, <b>船队</b> (chuánduì) armada, <b>庙</b> (miào) kelenteng, <b>据</b> (jù) menurut, <b>非洲</b> (Fēizhōu) Afrika. <b>好奇</b> dibaca <b>hào</b>qí, bukan hǎoqí.</p>`
  },
  {
    id: '5-32', title: 'Pertandingan dan latihan', zh: '第一块金牌',
    goals: ['Membicarakan pertandingan, lawan dan prestasi', 'Memakai 哪怕…也…', 'Menyatakan tekad dengan 决心 dan 坚决'],
    words: `
健身|jiànshēn|berolahraga, fitnes|5|🏋️
冠军|guànjūn|juara pertama|5|🏆
决赛|juésài|final|5
对手|duìshǒu|lawan|5
教练|jiàoliàn|pelatih|5
训练|xùnliàn|berlatih; latihan|5
球迷|qiúmí|penggemar (olahraga bola)|5
挑战|tiǎozhàn|tantangan; menantang|5
争取|zhēngqǔ|berusaha meraih|5
激烈|jīliè|sengit|5
疯狂|fēngkuáng|gila-gilaan|5
精神|jīngshén|semangat, jiwa|5
纪录|jìlù|rekor|5
成就|chéngjiù|prestasi, pencapaian|5
出色|chūsè|luar biasa, menonjol|5
表现|biǎoxiàn|menunjukkan; penampilan|5
坚决|jiānjué|tegas, teguh|5
决心|juéxīn|tekad; bertekad|5
勇气|yǒngqì|keberanian|5
克服|kèfú|mengatasi|5
了不起|liǎobuqǐ|hebat|5|👏
鼓舞|gǔwǔ|menyemangati|5
弱|ruò|lemah|5
退步|tuìbù|mundur, merosot|5|📉
进步|jìnbù|maju; kemajuan|5|📈
哪怕|nǎpà|sekalipun, walaupun|5`,
    grammar: [
      { t: 'Sekalipun: 哪怕 … 也 / 都 …', zh: '哪怕……也……', p: 'Sama artinya dengan 即使, tetapi lebih lisan dan lebih kuat. Isinya sering keadaan yang ekstrem.',
        ex: `哪怕下大雨，他也坚持训练。|Nǎpà xià dà yǔ, tā yě jiānchí xùnliàn.|Sekalipun hujan lebat, dia tetap berlatih.
哪怕只有一点儿希望，我们也要争取。|Nǎpà zhǐ yǒu yìdiǎnr xīwàng, wǒmen yě yào zhēngqǔ.|Walau harapannya cuma sedikit, kita tetap harus berusaha.` },
      { t: 'Maju dan mundur: 进步 ↔ 退步, 强 ↔ 弱', zh: '进步 · 退步', p: 'Bisa kata kerja (进步了) atau kata benda (很大的进步).',
        ex: `你的汉语进步真大！|Nǐ de Hànyǔ jìnbù zhēn dà!|Bahasa Mandarinmu maju pesat!
几天不练，就会退步。|Jǐ tiān bú liàn, jiù huì tuìbù.|Beberapa hari tidak berlatih, pasti merosot.
虽然对手比较弱，我们也不能骄傲。|Suīrán duìshǒu bǐjiào ruò, wǒmen yě bù néng jiāo'ào.|Walaupun lawannya agak lemah, kita tidak boleh sombong.` },
      { t: 'Tekad: 决心, 坚决, 勇气', zh: '下决心 · 坚决', p: '<b>下决心</b> + kata kerja = membulatkan tekad. <b>坚决</b> + 反对/不同意. <b>有勇气</b> + kata kerja.',
        ex: `他下决心减肥，每天都去健身。|Tā xià juéxīn jiǎn féi, měi tiān dōu qù jiànshēn.|Dia bertekad menurunkan berat badan, setiap hari pergi fitnes.
我坚决反对这个决定。|Wǒ jiānjué fǎnduì zhège juédìng.|Saya menolak tegas keputusan ini.
她终于有勇气说出自己的想法了。|Tā zhōngyú yǒu yǒngqì shuōchū zìjǐ de xiǎngfǎ le.|Akhirnya dia berani mengutarakan pikirannya.` },
      { t: 'Menghadapi tantangan: 克服, 挑战, 争取', zh: '克服 · 挑战 · 争取', p: '<b>克服</b> + 困难/缺点. <b>挑战</b> bisa kata benda atau kata kerja. <b>争取</b> + kata kerja / 机会.',
        ex: `只要努力，就能克服困难。|Zhǐyào nǔlì, jiù néng kèfú kùnnan.|Asal berusaha, kesulitan bisa diatasi.
这次比赛对我来说是一个挑战。|Zhè cì bǐsài duì wǒ lái shuō shì yí ge tiǎozhàn.|Pertandingan ini tantangan bagi saya.` },
      { t: 'Memuji penampilan: 表现, 出色, 了不起', zh: '表现得很出色', p: '<span class="pattern">表现得 + sifat</span>. <b>出色</b> untuk pekerjaan atau penampilan, <b>了不起</b> untuk orang dan prestasi.',
        ex: `你在决赛里表现得很出色！|Nǐ zài juésài li biǎoxiàn de hěn chūsè!|Penampilanmu di final luar biasa!
他打破了世界纪录，真了不起！|Tā dǎpò le shìjiè jìlù, zhēn liǎobuqǐ!|Dia memecahkan rekor dunia, hebat sekali!
球迷们疯狂地喊着冠军的名字。|Qiúmímen fēngkuáng de hǎn zhe guànjūn de míngzi.|Para penggemar meneriakkan nama sang juara dengan gila-gilaan.` }
    ],
    dialogs: [
      { title: 'Setelah menonton final', lines: `
A|昨天的决赛你看了吗？太激烈了！|Zuótiān de juésài nǐ kàn le ma? Tài jīliè le!|Kamu menonton final kemarin? Sengit sekali!
B|看了！我是老球迷了，怎么会不看？|Kàn le! Wǒ shì lǎo qiúmí le, zěnme huì bú kàn?|Nonton dong! Aku penggemar lama, mana mungkin tidak?
A|没想到小林能赢，对手比他高，也比他有经验。|Méi xiǎngdào Xiǎo Lín néng yíng, duìshǒu bǐ tā gāo, yě bǐ tā yǒu jīngyàn.|Tidak kusangka Xiao Lin menang, lawannya lebih tinggi dan lebih berpengalaman.
B|是啊，开始的时候他有点儿弱，后来越打越好。|Shì a, kāishǐ de shíhou tā yǒudiǎnr ruò, hòulái yuè dǎ yuè hǎo.|Iya, awalnya dia agak lemah, lalu makin lama makin bagus.
A|听说他每天训练八个小时，哪怕生病也不休息。|Tīngshuō tā měi tiān xùnliàn bā ge xiǎoshí, nǎpà shēng bìng yě bù xiūxi.|Katanya dia berlatih delapan jam sehari, sakit pun tidak istirahat.
B|生病还训练？教练应该坚决反对！|Shēng bìng hái xùnliàn? Jiàoliàn yīnggāi jiānjué fǎnduì!|Sakit masih berlatih? Pelatihnya harus melarang tegas!
A|也对。不过，这种精神真鼓舞人。|Yě duì. Búguò, zhè zhǒng jīngshén zhēn gǔwǔ rén.|Benar juga. Tapi semangat seperti ini sungguh membangkitkan.
B|我下决心了：从明天开始健身！|Wǒ xià juéxīn le: cóng míngtiān kāishǐ jiànshēn!|Aku sudah bertekad: mulai besok fitnes!
A|你上个月也是这么说的。|Nǐ shàng ge yuè yě shì zhème shuō de.|Bulan lalu kamu juga bilang begitu.` }
    ],
    reading: { title: '第一块金牌', id: 'Medali emas pertama', lines: `
在印尼，几乎人人都听说过王莲香的名字。|Zài Yìnní, jīhū rénrén dōu tīngshuō guo Wáng Liánxiāng de míngzi.|Di Indonesia, hampir semua orang pernah mendengar nama Susi Susanti.
她一九七一年出生在西爪哇，从小就喜欢打羽毛球。|Tā yī jiǔ qī yī nián chūshēng zài Xī Zhǎowā, cóngxiǎo jiù xǐhuan dǎ yǔmáoqiú.|Dia lahir di Jawa Barat pada 1971 dan sejak kecil suka bulu tangkis.
十几岁的时候，她离开父母，到雅加达参加训练。|Shíjǐ suì de shíhou, tā líkāi fùmǔ, dào Yǎjiādá cānjiā xùnliàn.|Saat belasan tahun dia meninggalkan orang tuanya untuk berlatih di Jakarta.
训练非常辛苦，哪怕再累，她也坚持到最后。|Xùnliàn fēicháng xīnkǔ, nǎpà zài lèi, tā yě jiānchí dào zuìhòu.|Latihannya sangat berat, tetapi selelah apa pun dia bertahan sampai akhir.
一九九二年，羽毛球第一次成为奥运会的正式比赛。|Yī jiǔ jiǔ èr nián, yǔmáoqiú dì yī cì chéngwéi Àoyùnhuì de zhèngshì bǐsài.|Pada 1992 bulu tangkis pertama kali menjadi cabang resmi Olimpiade.
在决赛中，她的对手是一位出色的韩国运动员，比赛非常激烈。|Zài juésài zhōng, tā de duìshǒu shì yí wèi chūsè de Hánguó yùndòngyuán, bǐsài fēicháng jīliè.|Di final, lawannya seorang pemain Korea yang hebat, pertandingannya sangat sengit.
第一局她输了，可是她克服了紧张，后来连续赢了两局，得了冠军。|Dì yī jú tā shū le, kěshì tā kèfú le jǐnzhāng, hòulái liánxù yíng le liǎng jú, dé le guànjūn.|Gim pertama dia kalah, tetapi dia mengatasi ketegangannya, lalu menang dua gim berturut-turut dan menjadi juara.
这是印尼历史上第一块奥运会金牌！|Zhè shì Yìnní lìshǐ shang dì yī kuài Àoyùnhuì jīnpái!|Inilah medali emas Olimpiade pertama dalam sejarah Indonesia!
她的成就和精神，一直鼓舞着后来的年轻人。|Tā de chéngjiù hé jīngshén, yìzhí gǔwǔ zhe hòulái de niánqīng rén.|Prestasi dan semangatnya terus menyemangati generasi muda sesudahnya.`,
      qs: [
        ['王莲香为什么去雅加达？', '参加训练', '上大学', '看比赛', '找父母', 'Teks: 她离开父母，到雅加达参加训练.'],
        ['决赛的第一局，结果怎么样？', '她输了', '她赢了', '对手没来', '比赛结束了', 'Teks: 第一局她输了.'],
        ['一九九二年的金牌为什么特别？', '是印尼的第一块奥运会金牌', '是她的最后一场比赛', '是她十岁的时候得的', '是世界上最大的金牌', 'Teks: 印尼历史上第一块奥运会金牌.'],
        ['这篇文章主要讲什么？', '一位冠军的故事', '羽毛球的规则', '雅加达的历史', '怎么减肥', 'Teks: 几乎人人都听说过王莲香的名字 … 得了冠军.']
      ] },
    note: `<p><b>王莲香</b> adalah nama Tionghoa <b>Susi Susanti</b>. Skor final Barcelona 1992: 5–11, 11–5, 11–3. Pada Olimpiade yang sama Alan Budikusuma merebut emas tunggal putra.</p>
<p>Kosakata bantu: <b>金牌</b> (jīnpái) medali emas, <b>奥运会</b> (Àoyùnhuì) Olimpiade, <b>局</b> (jú) gim/babak. <b>精神</b> dibaca <b>jīngshén</b> untuk “semangat, jiwa” dan <b>jīngshen</b> untuk “segar, bersemangat” (他今天很精神).</p>`
  },
  {
    id: '5-33', title: 'Perjuangan hidup', zh: '1977年的冬天',
    goals: ['Bicara tentang cita-cita, nasib dan perjuangan', 'Menghibur orang yang gagal', 'Membedakan 艰苦 dan 艰巨, serta dua arti 把握'],
    words: `
梦想|mèngxiǎng|impian; mengimpikan|5|💭
奋斗|fèndòu|berjuang|5
前途|qiántú|masa depan (seseorang)|5
命运|mìngyùn|nasib, takdir|5
目标|mùbiāo|sasaran, tujuan|5|🎯
实现|shíxiàn|mewujudkan|5
愿望|yuànwàng|keinginan, harapan|5
人生|rénshēng|kehidupan manusia|5
追求|zhuīqiú|mengejar (cita-cita, orang)|5
把握|bǎwò|keyakinan berhasil; memegang (kesempatan)|5
发挥|fāhuī|mengeluarkan (kemampuan)|5
成果|chéngguǒ|hasil kerja|5
收获|shōuhuò|memanen; hasil yang didapat|5
艰苦|jiānkǔ|berat, serba sulit|5
艰巨|jiānjù|berat (tugas)|5
青春|qīngchūn|masa muda|5
智慧|zhìhuì|kebijaksanaan|5|🦉
失去|shīqù|kehilangan|5
面对|miànduì|menghadapi|5
灰心|huīxīn|patah semangat|5
运气|yùnqi|keberuntungan|5
倒霉|dǎoméi|sial|5
投入|tóurù|mencurahkan; menanam (modal)|5
光明|guāngmíng|cerah, terang|5
成熟|chéngshú|matang, dewasa|5
专心|zhuānxīn|penuh perhatian, fokus|5`,
    grammar: [
      { t: 'Dua arti 把握', zh: '把握', p: 'Kata benda: <b>有把握</b> = yakin berhasil. Kata kerja: <b>把握</b> + 机会/时间 = memanfaatkan baik-baik.',
        ex: `这次考试我很有把握。|Zhè cì kǎoshì wǒ hěn yǒu bǎwò.|Untuk ujian kali ini saya cukup yakin.
年轻人应该把握机会。|Niánqīng rén yīnggāi bǎwò jīhuì.|Anak muda harus memanfaatkan kesempatan.` },
      { t: 'Mewujudkan dan berjuang: 实现, 为 … 奋斗', zh: '实现梦想 · 为……奋斗', p: '<b>实现</b> + 梦想/愿望/目标. <span class="pattern">为 + tujuan + 奋斗</span>.',
        ex: `她终于实现了小时候的愿望。|Tā zhōngyú shíxiàn le xiǎoshíhou de yuànwàng.|Dia akhirnya mewujudkan keinginan masa kecilnya.
他为自己的梦想奋斗了十年。|Tā wèi zìjǐ de mèngxiǎng fèndòu le shí nián.|Dia sepuluh tahun berjuang demi impiannya.
青春很短，要追求真正喜欢的事。|Qīngchūn hěn duǎn, yào zhuīqiú zhēnzhèng xǐhuan de shì.|Masa muda itu singkat, kejarlah hal yang sungguh kamu sukai.` },
      { t: 'Berat: 艰苦 vs 艰巨', zh: '艰苦 · 艰巨', p: '<b>艰苦</b> + 生活/条件/环境. <b>艰巨</b> + 任务/工作.',
        ex: `他们在艰苦的条件下工作。|Tāmen zài jiānkǔ de tiáojiàn xià gōngzuò.|Mereka bekerja dalam kondisi yang berat.
这是一个非常艰巨的任务。|Zhè shì yí ge fēicháng jiānjù de rènwu.|Ini tugas yang sangat berat.` },
      { t: 'Menghadapi kegagalan: 面对, 失去, 灰心', zh: '面对 · 失去 · 灰心', p: '<b>面对</b> + kesulitan. <b>别灰心</b> = jangan patah semangat. <b>失去</b> + hal abstrak atau orang; barang yang hilang: 丢.',
        ex: `面对困难，千万别灰心。|Miànduì kùnnan, qiānwàn bié huīxīn.|Menghadapi kesulitan, jangan patah semangat.
失去健康以后，才知道健康的宝贵。|Shīqù jiànkāng yǐhòu, cái zhīdào jiànkāng de bǎoguì.|Setelah kehilangan kesehatan, baru tahu betapa berharganya.` },
      { t: 'Usaha dan keberuntungan', zh: '发挥 · 投入 · 收获 · 运气', p: '<b>发挥</b> + 水平/作用. <b>投入</b> + 时间/工作. <b>收获</b> = hasil yang didapat.',
        ex: `他赢了不只是因为运气，也因为发挥得好。|Tā yíng le bù zhǐ shì yīnwèi yùnqi, yě yīnwèi fāhuī de hǎo.|Dia menang bukan hanya karena beruntung, tetapi juga karena tampil baik.
她专心投入研究，收获了很多成果。|Tā zhuānxīn tóurù yánjiū, shōuhuò le hěn duō chéngguǒ.|Dia mencurahkan diri pada penelitian dan memetik banyak hasil.
老人的话里有人生的智慧。|Lǎorén de huà li yǒu rénshēng de zhìhuì.|Dalam kata-kata orang tua itu ada kebijaksanaan hidup.` }
    ],
    dialogs: [
      { title: 'Jangan patah semangat', lines: `
A|王教授，我没考上研究生，真倒霉。|Wáng jiàoshòu, wǒ méi kǎoshàng yánjiūshēng, zhēn dǎoméi.|Profesor Wang, saya gagal masuk pascasarjana, sial sekali.
B|别灰心。一次考试决定不了你的命运。|Bié huīxīn. Yí cì kǎoshì juédìng bu liǎo nǐ de mìngyùn.|Jangan patah semangat. Satu ujian tidak menentukan nasibmu.
A|可是我觉得自己失去了目标。|Kěshì wǒ juéde zìjǐ shīqù le mùbiāo.|Tetapi saya merasa kehilangan tujuan.
B|你还年轻，前途是光明的。你最大的愿望是什么？|Nǐ hái niánqīng, qiántú shì guāngmíng de. Nǐ zuì dà de yuànwàng shì shénme?|Kamu masih muda, masa depanmu cerah. Apa keinginan terbesarmu?
A|当一名老师，这是我从小的梦想。|Dāng yì míng lǎoshī, zhè shì wǒ cóngxiǎo de mèngxiǎng.|Menjadi guru, itu impian saya sejak kecil.
B|那就为它奋斗吧！先去学校实习，明年再考。|Nà jiù wèi tā fèndòu ba! Xiān qù xuéxiào shíxí, míngnián zài kǎo.|Kalau begitu berjuanglah! Magang dulu di sekolah, tahun depan ikut ujian lagi.
A|您觉得我明年能考上吗？|Nín juéde wǒ míngnián néng kǎoshàng ma?|Menurut Bapak, tahun depan saya bisa lulus?
B|有了经验，再专心准备，就更有把握了。|Yǒu le jīngyàn, zài zhuānxīn zhǔnbèi, jiù gèng yǒu bǎwò le.|Dengan pengalaman dan persiapan yang fokus, kamu akan lebih yakin.
A|谢谢您！听了您的话，我觉得自己成熟了不少。|Xièxie nín! Tīng le nín de huà, wǒ juéde zìjǐ chéngshú le bù shǎo.|Terima kasih! Mendengar kata-kata Bapak, saya merasa jauh lebih dewasa.` }
    ],
    reading: { title: '1977年的冬天', id: 'Musim dingin 1977', lines: `
一九七七年十月，中国宣布了一个重要的消息：停了十一年的高考恢复了！|Yī jiǔ qī qī nián shíyuè, Zhōngguó xuānbù le yí ge zhòngyào de xiāoxi: tíng le shíyī nián de gāokǎo huīfù le!|Oktober 1977 Tiongkok mengumumkan kabar penting: ujian masuk universitas yang terhenti sebelas tahun diadakan lagi!
那时候，很多年轻人在农村或者工厂工作，以为自己再也没有机会上大学了。|Nà shíhou, hěn duō niánqīng rén zài nóngcūn huòzhě gōngchǎng gōngzuò, yǐwéi zìjǐ zài yě méiyǒu jīhuì shàng dàxué le.|Waktu itu banyak anak muda bekerja di desa atau pabrik, dan mengira tidak akan pernah lagi bisa kuliah.
听到这个消息，他们激动得睡不着觉。|Tīngdào zhège xiāoxi, tāmen jīdòng de shuì bu zháo jiào.|Mendengar kabar ini, mereka tidak bisa tidur saking gembiranya.
可是，面对他们的是一个艰巨的任务：考试就在冬天，时间很短，书也不够。|Kěshì, miànduì tāmen de shì yí ge jiānjù de rènwu: kǎoshì jiù zài dōngtiān, shíjiān hěn duǎn, shū yě bú gòu.|Tetapi tugas yang mereka hadapi berat: ujiannya musim dingin itu juga, waktunya singkat, bukunya pun kurang.
白天，他们还要工作；晚上，就在灯下专心复习。|Báitiān, tāmen hái yào gōngzuò; wǎnshang, jiù zài dēng xià zhuānxīn fùxí.|Siang mereka tetap bekerja; malamnya belajar dengan tekun di bawah lampu.
那年冬天，全国有五百七十万人参加了考试，有的人已经三十多岁了。|Nà nián dōngtiān, quán guó yǒu wǔbǎi qīshí wàn rén cānjiā le kǎoshì, yǒude rén yǐjīng sānshí duō suì le.|Musim dingin itu 5,7 juta orang di seluruh negeri mengikuti ujian, ada yang sudah berumur tiga puluhan.
最后，只有二十七万人考上了大学。|Zuìhòu, zhǐ yǒu èrshíqī wàn rén kǎoshàng le dàxué.|Akhirnya hanya 270 ribu orang yang diterima.
很多没考上的人没有灰心，第二年又参加了考试。|Hěn duō méi kǎoshàng de rén méiyǒu huīxīn, dì èr nián yòu cānjiā le kǎoshì.|Banyak yang gagal tidak patah semangat dan ikut ujian lagi tahun berikutnya.
后来，不少人说，那个冬天改变了他们的命运。|Hòulái, bù shǎo rén shuō, nàge dōngtiān gǎibiàn le tāmen de mìngyùn.|Di kemudian hari banyak orang berkata bahwa musim dingin itu mengubah nasib mereka.`,
      qs: [
        ['一九七七年十月宣布了什么消息？', '高考恢复了', '工厂关门了', '大学不要钱了', '冬天放假', 'Teks: 停了十一年的高考恢复了.'],
        ['准备考试的时候，他们有什么困难？', '时间短，书不够', '没有老师喜欢他们', '考试在国外', '年龄太小', 'Teks: 时间很短，书也不够.'],
        ['多少人考上了大学？', '二十七万', '五百七十万', '三十万', '十一万', 'Teks: 只有二十七万人考上了大学.'],
        ['很多没考上的人后来怎么做？', '第二年又去考试', '都灰心了', '都去了国外', '不再读书', 'Teks: 第二年又参加了考试.']
      ] },
    note: `<p>Ujian masuk universitas (<b>高考</b>, gāokǎo) berhenti sejak 1966 dan dibuka lagi pada akhir 1977. Kini 高考 diadakan setiap bulan Juni.</p>
<p>Ungkapan penyemangat: <b>加油！</b> (Jiā yóu!) dan peribahasa <b>失败是成功之母</b> (shībài shì chénggōng zhī mǔ), “kegagalan adalah ibu dari keberhasilan”.</p>`
  },
  {
    id: '5-34', title: 'Negara dan pemerintahan', zh: '从小县到“世界超市”',
    goals: ['Menyebut lembaga dan jabatan negara', 'Membedakan 权利 dan 权力', 'Menceritakan perkembangan sebuah daerah'],
    words: `
政府|zhèngfǔ|pemerintah|5|🏛️
政治|zhèngzhì|politik|5
总统|zǒngtǒng|presiden|5
总理|zǒnglǐ|perdana menteri|5
主席|zhǔxí|ketua; presiden (Tiongkok)|5
官|guān|pejabat|5
制度|zhìdù|sistem, aturan lembaga|5
制定|zhìdìng|menetapkan, menyusun|5
权利|quánlì|hak|5
权力|quánlì|kekuasaan|5
公布|gōngbù|mengumumkan (resmi)|5
批准|pīzhǔn|menyetujui, mengizinkan|5
改革|gǎigé|reformasi; mereformasi|5
开放|kāifàng|membuka; terbuka|5
建设|jiànshè|membangun; pembangunan|5|🏗️
人口|rénkǒu|jumlah penduduk|5
公平|gōngpíng|adil|5|⚖️
平等|píngděng|setara|5
自由|zìyóu|bebas; kebebasan|5|🕊️
移民|yímín|berimigrasi; imigran|5
外交|wàijiāo|diplomasi|5
义务|yìwù|kewajiban|5
发达|fādá|maju (negara, industri)|5
落后|luòhòu|tertinggal|5
繁荣|fánróng|makmur, ramai|5
县|xiàn|kabupaten|5`,
    grammar: [
      { t: 'Bunyi sama: 权利 vs 权力', zh: '权利 · 权力', p: 'Keduanya quánlì. <b>权利</b> = hak (lawannya 义务). <b>权力</b> = kekuasaan.',
        ex: `每个孩子都有上学的权利。|Měi ge háizi dōu yǒu shàng xué de quánlì.|Setiap anak punya hak untuk bersekolah.
保护环境是每个人的义务。|Bǎohù huánjìng shì měi ge rén de yìwù.|Menjaga lingkungan adalah kewajiban setiap orang.
他是总经理，权力很大。|Tā shì zǒngjīnglǐ, quánlì hěn dà.|Dia direktur utama, kekuasaannya besar.` },
      { t: 'Keputusan resmi: 制定, 批准, 公布', zh: '制定 → 批准 → 公布', p: '<b>制定</b> + 计划/规定/制度. <b>批准</b> = atasan menyetujui. <b>公布</b> = hasil atau aturan diumumkan.',
        ex: `政府制定了新的交通规则。|Zhèngfǔ zhìdìng le xīn de jiāotōng guīzé.|Pemerintah menetapkan aturan lalu lintas baru.
经理批准了我的计划。|Jīnglǐ pīzhǔn le wǒ de jìhuà.|Manajer menyetujui rencana saya.
考试成绩明天公布。|Kǎoshì chéngjì míngtiān gōngbù.|Nilai ujian diumumkan besok.` },
      { t: 'Jabatan: 总统, 总理, 主席, 官', zh: '总统 · 总理 · 主席', p: 'Kepala negara Tiongkok disebut <b>国家主席</b>; kepala pemerintahannya <b>总理</b>. <b>外交官</b> = diplomat.',
        ex: `印尼有总统，没有总理。|Yìnní yǒu zǒngtǒng, méiyǒu zǒnglǐ.|Indonesia punya presiden, tidak punya perdana menteri.
中国有国家主席，也有总理。|Zhōngguó yǒu guójiā zhǔxí, yě yǒu zǒnglǐ.|Tiongkok punya presiden dan juga perdana menteri.
她学习外交，以后想当外交官。|Tā xuéxí wàijiāo, yǐhòu xiǎng dāng wàijiāoguān.|Dia belajar diplomasi dan ingin menjadi diplomat.` },
      { t: 'Maju dan tertinggal: 发达 ↔ 落后', zh: '发达 · 落后 · 繁荣', p: '<b>发达</b> + 国家/工业/交通. <b>繁荣</b> untuk ekonomi dan kota.',
        ex: `这个地区以前很落后，现在工业很发达。|Zhège dìqū yǐqián hěn luòhòu, xiànzài gōngyè hěn fādá.|Daerah ini dulu tertinggal, sekarang industrinya maju.
一九七八年，中国开始了改革开放。|Yī jiǔ qī bā nián, Zhōngguó kāishǐ le gǎigé kāifàng.|Pada 1978 Tiongkok memulai reformasi dan keterbukaan.` },
      { t: 'Adil, setara, bebas: 公平, 平等, 自由', zh: '公平 · 平等 · 自由', p: '<b>公平</b> = perlakuan yang adil. <b>平等</b> = kedudukan yang sama. <b>自由</b> bisa sifat atau benda.',
        ex: `他做得最多，拿得最少，这不公平！|Tā zuò de zuì duō, ná de zuì shǎo, zhè bù gōngpíng!|Dia bekerja paling banyak, dapat paling sedikit, ini tidak adil!
在法律面前，人人平等。|Zài fǎlǜ miànqián, rénrén píngděng.|Di hadapan hukum semua orang setara.
他对政治不感兴趣，只想自由地生活。|Tā duì zhèngzhì bù gǎn xìngqù, zhǐ xiǎng zìyóu de shēnghuó.|Dia tidak tertarik pada politik, hanya ingin hidup bebas.
他们全家移民到了加拿大。|Tāmen quán jiā yímín dào le Jiānádà.|Mereka sekeluarga pindah ke Kanada.` }
    ],
    dialogs: [
      { title: 'Mengenalkan Indonesia', lines: `
A|安迪，给我介绍一下印尼吧。首都是哪儿？|Āndí, gěi wǒ jièshào yíxià Yìnní ba. Shǒudū shì nǎr?|Andi, kenalkan Indonesia dong. Ibu kotanya di mana?
B|雅加达，不过政府正在建设新的首都。|Yǎjiādá, búguò zhèngfǔ zhèngzài jiànshè xīn de shǒudū.|Jakarta, tetapi pemerintah sedang membangun ibu kota baru.
A|你们的总统是怎么选出来的？|Nǐmen de zǒngtǒng shì zěnme xuǎn chūlai de?|Presiden kalian dipilih bagaimana?
B|老百姓自己选，每五年一次。十七岁以上的人都有这个权利。|Lǎobǎixìng zìjǐ xuǎn, měi wǔ nián yí cì. Shíqī suì yǐshàng de rén dōu yǒu zhège quánlì.|Dipilih langsung oleh rakyat, lima tahun sekali. Semua yang berumur tujuh belas ke atas punya hak ini.
A|印尼的人口多吗？|Yìnní de rénkǒu duō ma?|Penduduk Indonesia banyak?
B|非常多，在世界上是第四。|Fēicháng duō, zài shìjiè shang shì dì sì.|Banyak sekali, keempat di dunia.
A|那么多民族，说什么语言呢？|Nàme duō mínzú, shuō shénme yǔyán ne?|Sukunya sebanyak itu, bicaranya pakai bahasa apa?
B|每个民族都有自己的语言，不过大家都会说印尼语。|Měi ge mínzú dōu yǒu zìjǐ de yǔyán, búguò dàjiā dōu huì shuō Yìnníyǔ.|Setiap suku punya bahasa sendiri, tetapi umumnya semua bisa bahasa Indonesia.
A|真有意思，我一定要去看看！|Zhēn yǒu yìsi, wǒ yídìng yào qù kànkan!|Menarik sekali, aku harus ke sana!` }
    ],
    reading: { title: '从小县到“世界超市”', id: 'Dari kabupaten kecil menjadi “supermarket dunia”', lines: `
义乌位于中国东部的浙江省，以前是一个落后的小县。|Yìwū wèiyú Zhōngguó dōngbù de Zhèjiāng Shěng, yǐqián shì yí ge luòhòu de xiǎo xiàn.|Yiwu terletak di Provinsi Zhejiang, Tiongkok timur; dulu kabupaten kecil yang tertinggal.
那里土地少，人口多，农民的生活很艰苦。|Nàlǐ tǔdì shǎo, rénkǒu duō, nóngmín de shēnghuó hěn jiānkǔ.|Lahannya sedikit, penduduknya banyak, hidup para petani berat.
冬天，很多人带着糖走很远的路，用糖换别人家的鸡毛，再把鸡毛卖掉赚钱。|Dōngtiān, hěn duō rén dài zhe táng zǒu hěn yuǎn de lù, yòng táng huàn biérén jiā de jīmáo, zài bǎ jīmáo màidiào zhuàn qián.|Pada musim dingin banyak orang berjalan jauh membawa gula-gula, menukarnya dengan bulu ayam, lalu menjual bulu itu.
后来，有人开始在街上卖小商品，可是当时的制度不允许。|Hòulái, yǒu rén kāishǐ zài jiē shang mài xiǎo shāngpǐn, kěshì dāngshí de zhìdù bù yǔnxǔ.|Kemudian ada yang mulai menjual barang kecil di jalan, tetapi aturan waktu itu melarang.
他们去找县里的领导，希望能自由地做生意。|Tāmen qù zhǎo xiàn li de lǐngdǎo, xīwàng néng zìyóu de zuò shēngyi.|Mereka mendatangi pemimpin kabupaten, berharap bisa berdagang dengan bebas.
经过讨论，县政府同意了。一九八二年九月五日，小商品市场开放了。|Jīngguò tǎolùn, xiàn zhèngfǔ tóngyì le. Yī jiǔ bā èr nián jiǔyuè wǔ rì, xiǎo shāngpǐn shìchǎng kāifàng le.|Setelah berunding, pemerintah kabupaten setuju. Pada 5 September 1982 pasar barang kecil dibuka.
最初，那里只有七百多个卖东西的地方；如今，已经有七万五千多个了。|Zuìchū, nàlǐ zhǐ yǒu qībǎi duō ge mài dōngxi de dìfang; rújīn, yǐjīng yǒu qīwàn wǔqiān duō ge le.|Mulanya hanya ada tujuh ratusan lapak; kini sudah lebih dari tujuh puluh lima ribu.
今天的义乌非常繁荣，世界各地的商人都来这儿买东西，人们叫它“世界超市”。|Jīntiān de Yìwū fēicháng fánróng, shìjiè gè dì de shāngrén dōu lái zhèr mǎi dōngxi, rénmen jiào tā "shìjiè chāoshì".|Yiwu kini sangat makmur, pedagang dari seluruh dunia berbelanja di sini, dan orang menyebutnya “supermarket dunia”.`,
      qs: [
        ['以前的义乌怎么样？', '人多地少，很落后', '非常繁荣', '没有人住', '工业很发达', 'Teks: 以前是一个落后的小县 … 土地少，人口多.'],
        ['冬天，很多农民做什么？', '用糖换鸡毛', '在家休息', '养鸡', '去国外工作', 'Teks: 用糖换别人家的鸡毛.'],
        ['小商品市场是什么时候开放的？', '一九八二年', '一九七八年', '二〇〇五年', '一九五〇年', 'Teks: 一九八二年九月五日，小商品市场开放了.'],
        ['为什么叫它“世界超市”？', '各地的商人都来买东西', '那里只卖吃的', '超市是外国人开的', '东西都从外国进口', 'Teks: 世界各地的商人都来这儿买东西.']
      ] },
    note: `<p>Menukar gula dengan bulu ayam disebut <b>鸡毛换糖</b> (jīmáo huàn táng), dan menjadi lambang semangat dagang orang Yiwu. <b>改革开放</b> adalah kebijakan ekonomi yang dimulai pada 1978.</p>
<p>Pembagian wilayah: <b>省</b> (shěng) provinsi → <b>市</b> (shì) kota → <b>县</b> (xiàn) kabupaten. Di alamat Mandarin urutannya selalu dari yang besar ke yang kecil. <b>印尼语</b> (Yìnníyǔ) = bahasa Indonesia.</p>`
  },
  {
    id: '5-35', title: 'Hukum dan kejujuran', zh: '一个奇怪的电话',
    goals: ['Melapor ke polisi dan menceritakan kejadian', 'Memperingatkan dengan 不然', 'Membedakan 承认, 否认 dan 否定'],
    words: `
法院|fǎyuàn|pengadilan|5
合法|héfǎ|sah menurut hukum|5
证据|zhèngjù|bukti|5|🔎
杀|shā|membunuh|5
逃|táo|melarikan diri|5|🏃
承认|chéngrèn|mengakui|5
否认|fǒurèn|menyangkal|5
否定|fǒudìng|menolak, menilai negatif|5
秘密|mìmì|rahasia|5|🤫
上当|shàng dàng|tertipu|5
吃亏|chī kuī|rugi, dirugikan|5
真实|zhēnshí|nyata, benar-benar terjadi|5
事实|shìshí|fakta, kenyataan|5
命令|mìnglìng|perintah; memerintah|5
纪律|jìlǜ|disiplin, tata tertib|5
严肃|yánsù|serius|5
公开|gōngkāi|terbuka; mengumumkan|5
限制|xiànzhì|membatasi; batas|5
取消|qǔxiāo|membatalkan|5
私人|sīrén|pribadi|5
身份|shēnfen|identitas, kedudukan|5
行为|xíngwéi|perbuatan, perilaku|5
道德|dàodé|moral|5
偷|tōu|mencuri|5
抢|qiǎng|merampas; berebut|5
不然|bùrán|kalau tidak|5`,
    grammar: [
      { t: 'Kalau tidak: 不然', zh: '……，不然……', p: 'Sama dengan 否则, tetapi lebih lisan. Diletakkan di awal bagian kedua.',
        ex: `快走吧，不然就迟到了。|Kuài zǒu ba, bùrán jiù chídào le.|Ayo cepat, kalau tidak kita terlambat.
你得说出事实，不然谁也帮不了你。|Nǐ děi shuōchū shìshí, bùrán shéi yě bāng bu liǎo nǐ.|Kamu harus mengatakan faktanya, kalau tidak siapa pun tak bisa menolong.` },
      { t: 'Mengakui dan menyangkal: 承认, 否认, 否定', zh: '承认 · 否认 · 否定', p: '<b>承认</b> ↔ <b>否认</b>: soal fakta. <b>否定</b> (lawan 肯定): menilai tidak benar atau tidak baik.',
        ex: `他承认自己错了。|Tā chéngrèn zìjǐ cuò le.|Dia mengakui kesalahannya.
那个人否认偷了东西。|Nàge rén fǒurèn tōu le dōngxi.|Orang itu menyangkal telah mencuri.
哪怕别人否定你，你也要相信自己。|Nǎpà biérén fǒudìng nǐ, nǐ yě yào xiāngxìn zìjǐ.|Sekalipun orang lain meremehkanmu, percayalah pada dirimu.` },
      { t: 'Kata yang bisa dipisah: 上当, 吃亏', zh: '上……的当 · 吃了亏', p: 'Kata kerja + objek: <b>上了他的当</b> (tertipu olehnya), <b>吃了大亏</b> (rugi besar).',
        ex: `我上了他的当，买了一块假手表。|Wǒ shàng le tā de dàng, mǎi le yí kuài jiǎ shǒubiǎo.|Saya tertipu olehnya, membeli jam tangan palsu.
不看清楚就签合同，很容易吃亏。|Bú kàn qīngchu jiù qiān hétong, hěn róngyì chī kuī.|Menandatangani kontrak tanpa membaca jelas mudah merugikan.` },
      { t: 'Benar dan terbukti: 真实, 事实, 证据', zh: '真实 · 事实 · 证据', p: '<b>真实</b> sifat; <b>事实</b> benda (事实上 = kenyataannya); <b>证据</b> bukti di pengadilan.',
        ex: `这部电影讲的是一个真实的故事。|Zhè bù diànyǐng jiǎng de shì yí ge zhēnshí de gùshi.|Film ini bercerita tentang kisah nyata.
没有证据，法院不能做决定。|Méiyǒu zhèngjù, fǎyuàn bù néng zuò juédìng.|Tanpa bukti, pengadilan tidak bisa memutuskan.
电影里，坏人杀了人，逃到了国外。|Diànyǐng li, huàirén shā le rén, táodào le guówài.|Di film itu penjahatnya membunuh orang dan lari ke luar negeri.` },
      { t: 'Aturan dan perilaku', zh: '限制 · 取消 · 公开', p: '<b>限制</b> + jumlah/waktu. <b>取消</b> + acara. <b>公开</b> ↔ <b>秘密</b>; <b>私人</b> ↔ 公共.',
        ex: `这是私人的事，请不要公开。|Zhè shì sīrén de shì, qǐng bú yào gōngkāi.|Ini urusan pribadi, mohon jangan disebarkan.
因为下雨，比赛取消了。|Yīnwèi xià yǔ, bǐsài qǔxiāo le.|Karena hujan, pertandingan dibatalkan.
考试限制时间，还要遵守纪律。|Kǎoshì xiànzhì shíjiān, hái yào zūnshǒu jìlǜ.|Ujian dibatasi waktunya dan tata tertib harus dipatuhi.
抢别人的东西是不道德的，也是不合法的行为。|Qiǎng biérén de dōngxi shì bú dàodé de, yě shì bù héfǎ de xíngwéi.|Merampas barang orang adalah perbuatan yang tidak bermoral dan melanggar hukum.` }
    ],
    dialogs: [
      { title: 'Dompet dicuri', lines: `
A|您好，我的钱包被偷了！|Nín hǎo, wǒ de qiánbāo bèi tōu le!|Selamat siang, dompet saya dicuri!
B|别着急，请先出示您的身份证。|Bié zháojí, qǐng xiān chūshì nín de shēnfènzhèng.|Tenang, tolong tunjukkan dulu KTP Anda.
A|身份证也在钱包里！怎么办？|Shēnfènzhèng yě zài qiánbāo li! Zěnme bàn?|KTP-nya juga di dalam dompet! Bagaimana ini?
B|没关系，告诉我姓名和号码就行。当时是什么情况？|Méi guānxi, gàosu wǒ xìngmíng hé hàomǎ jiù xíng. Dāngshí shì shénme qíngkuàng?|Tidak apa-apa, sebutkan nama dan nomornya saja. Bagaimana kejadiannya?
A|在车站，有个人向我问路，他的朋友趁我不注意，拿走了我的钱包。|Zài chēzhàn, yǒu ge rén xiàng wǒ wèn lù, tā de péngyou chèn wǒ bú zhùyì, názǒu le wǒ de qiánbāo.|Di stasiun ada orang menanyakan jalan, temannya mengambil dompet saya selagi saya lengah.
B|您看清楚他们的样子了吗？|Nín kàn qīngchu tāmen de yàngzi le ma?|Anda melihat jelas rupa mereka?
A|没有，他们马上就逃了。我真不应该上当！|Méiyǒu, tāmen mǎshàng jiù táo le. Wǒ zhēn bù yīnggāi shàng dàng!|Tidak, mereka langsung kabur. Seharusnya saya tidak tertipu!
B|车站有录像，那就是证据。我们会尽快处理。|Chēzhàn yǒu lùxiàng, nà jiù shì zhèngjù. Wǒmen huì jǐnkuài chǔlǐ.|Stasiun punya rekaman video, itu buktinya. Kami akan segera menanganinya.
A|太感谢了！以后我得小心，不然还会吃亏。|Tài gǎnxiè le! Yǐhòu wǒ děi xiǎoxīn, bùrán hái huì chī kuī.|Terima kasih banyak! Lain kali saya harus hati-hati, kalau tidak bisa rugi lagi.` }
    ],
    reading: { title: '一个奇怪的电话', id: 'Telepon yang aneh', lines: `
一天上午，刘奶奶接到一个电话。一个男人严肃地说：“我是警察，您的银行账户有问题！”|Yì tiān shàngwǔ, Liú nǎinai jiēdào yí ge diànhuà. Yí ge nánrén yánsù de shuō: "Wǒ shì jǐngchá, nín de yínháng zhànghù yǒu wèntí!"|Suatu pagi Nenek Liu menerima telepon. Seorang pria berkata serius: “Saya polisi, rekening bank Anda bermasalah!”
刘奶奶吓了一跳，赶紧否认：“我没做过坏事！”|Liú nǎinai xià le yí tiào, gǎnjǐn fǒurèn: "Wǒ méi zuò guo huàishì!"|Nenek Liu kaget dan buru-buru menyangkal: “Saya tidak pernah berbuat jahat!”
那个人说：“这是秘密，不能告诉任何人，不然您会有大麻烦。”|Nàge rén shuō: "Zhè shì mìmì, bù néng gàosu rènhé rén, bùrán nín huì yǒu dà máfan."|Orang itu berkata: “Ini rahasia, jangan beri tahu siapa pun, kalau tidak Anda dapat masalah besar.”
接着，他命令刘奶奶马上去银行，把所有的钱转到一个“安全账户”。|Jiēzhe, tā mìnglìng Liú nǎinai mǎshàng qù yínháng, bǎ suǒyǒu de qián zhuǎndào yí ge "ānquán zhànghù".|Lalu dia menyuruh Nenek Liu segera ke bank dan memindahkan semua uangnya ke sebuah “rekening aman”.
刘奶奶慌慌张张地来到银行。在银行工作的小王看她很紧张，就询问发生了什么事。|Liú nǎinai huānghuāngzhāngzhāng de láidào yínháng. Zài yínháng gōngzuò de Xiǎo Wáng kàn tā hěn jǐnzhāng, jiù xúnwèn fāshēng le shénme shì.|Nenek Liu datang ke bank dengan panik. Xiao Wang, pegawai bank, melihatnya sangat tegang lalu menanyakan apa yang terjadi.
听完以后，小王说：“奶奶，您差点儿上当了！警察不会在电话里让您转钱。”|Tīngwán yǐhòu, Xiǎo Wáng shuō: "Nǎinai, nín chàdiǎnr shàng dàng le! Jǐngchá bú huì zài diànhuà li ràng nín zhuǎn qián."|Setelah mendengarnya, Xiao Wang berkata: “Nek, Nenek hampir tertipu! Polisi tidak akan menyuruh memindahkan uang lewat telepon.”
事实上，世界上没有什么“安全账户”，那个人的身份也是假的。|Shìshí shang, shìjiè shang méiyǒu shénme "ānquán zhànghù", nàge rén de shēnfen yě shì jiǎ de.|Kenyataannya, tidak ada yang namanya “rekening aman”, dan identitas orang itu pun palsu.
从那以后，刘奶奶常常提醒邻居：不让您告诉家人，又让您马上转钱的电话，都是假的！|Cóng nà yǐhòu, Liú nǎinai chángcháng tíxǐng línjū: bú ràng nín gàosu jiārén, yòu ràng nín mǎshàng zhuǎn qián de diànhuà, dōu shì jiǎ de!|Sejak itu Nenek Liu sering mengingatkan tetangga: telepon yang melarang memberi tahu keluarga dan menyuruh segera memindahkan uang, semuanya palsu!`,
      qs: [
        ['打电话的人说自己是谁？', '警察', '银行经理', '刘奶奶的邻居', '小王', 'Teks: 我是警察.'],
        ['他让刘奶奶做什么？', '把钱转到“安全账户”', '去警察局', '换一张银行卡', '告诉家人', 'Teks: 把所有的钱转到一个“安全账户”.'],
        ['小王为什么询问刘奶奶？', '看她很紧张', '认识她的儿子', '想借钱', '接到了电话', 'Teks: 看她很紧张，就询问发生了什么事.'],
        ['刘奶奶后来提醒邻居什么？', '让人马上转钱的电话是假的', '银行不安全', '不要用电话', '警察都很严肃', 'Teks: 又让您马上转钱的电话，都是假的.']
      ] },
    note: `<p>Di Tiongkok nomor khusus pencegahan penipuan adalah <b>96110</b>; polisi tetap <b>110</b>. Polisi, jaksa dan pengadilan tidak meminta transfer lewat telepon, dan “rekening aman” (安全账户) tidak pernah ada.</p>
<p><b>身份</b> diucapkan shēnfen, tetapi dalam <b>身份证</b> (KTP) dibaca shēnfènzhèng. <b>转钱</b> (zhuǎn qián) = memindahkan uang, transfer.</p>`
  },
  {
    id: '5-36', title: 'Ilmu pengetahuan', zh: '一棵小草和诺贝尔奖',
    goals: ['Menjelaskan gejala alam dan percobaan sederhana', 'Menyatakan akibat dengan 因而 dan 从而', 'Memakai 由…组成'],
    words: `
物理|wùlǐ|fisika|5|⚛️
化学|huàxué|kimia|5|🧪
物质|wùzhì|zat, materi|5
发明|fāmíng|menemukan (alat baru); penemuan|5|💡
实践|shíjiàn|praktik; mempraktikkan|5
理论|lǐlùn|teori|5
现象|xiànxiàng|fenomena, gejala|5
规律|guīlǜ|pola, keteraturan|5
性质|xìngzhì|sifat (zat, masalah)|5
特征|tèzhēng|ciri|5
成分|chéngfèn|kandungan, unsur|5
构成|gòuchéng|membentuk, menyusun|5
组成|zǔchéng|terdiri dari|5
结构|jiégòu|struktur|5
分析|fēnxī|menganalisis; analisis|5
观察|guānchá|mengamati|5|🔭
利用|lìyòng|memanfaatkan|5
吸收|xīshōu|menyerap|5
因素|yīnsù|faktor|5
振动|zhèndòng|bergetar|5
概念|gàiniàn|konsep|5
逻辑|luójí|logika|5
计算|jìsuàn|menghitung|5|🧮
显示|xiǎnshì|menunjukkan, menampilkan|5
因而|yīn'ér|karena itu|5
从而|cóng'ér|sehingga (hasil)|5`,
    grammar: [
      { t: 'Akibat dalam gaya tulis: 因而 vs 从而', zh: '因而 · 从而', p: '<b>因而</b> = 因此. <b>从而</b> = tindakan di depan membuka jalan untuk hasil di belakang; subjeknya sama dan tidak diulang.',
        ex: `他坚持锻炼，因而很少生病。|Tā jiānchí duànliàn, yīn'ér hěn shǎo shēng bìng.|Dia rajin berolahraga, karena itu jarang sakit.
他们换了一种方法，从而解决了问题。|Tāmen huàn le yì zhǒng fāngfǎ, cóng'ér jiějué le wèntí.|Mereka mengganti cara sehingga masalahnya teratasi.` },
      { t: 'Terdiri dari: 由 … 组成 / 构成', zh: '由……组成', p: '<span class="pattern">keseluruhan + 由 + bagian + 组成</span>. <b>构成</b> juga bisa langsung: bagian + 构成 + keseluruhan.',
        ex: `我们班由二十个学生组成。|Wǒmen bān yóu èrshí ge xuésheng zǔchéng.|Kelas kami terdiri dari dua puluh siswa.
一万多个岛屿构成了这个国家。|Yíwàn duō ge dǎoyǔ gòuchéng le zhège guójiā.|Lebih dari sepuluh ribu pulau membentuk negara ini.` },
      { t: 'Memanfaatkan dan menyerap: 利用, 吸收', zh: '利用 · 吸收', p: '<b>利用</b> + 时间/机会/阳光 (kepada orang berarti “memperalat”). <b>吸收</b> + 水/知识/经验.',
        ex: `植物利用阳光生长，用根吸收水。|Zhíwù lìyòng yángguāng shēngzhǎng, yòng gēn xīshōu shuǐ.|Tumbuhan memanfaatkan sinar matahari untuk tumbuh dan menyerap air dengan akarnya.
他利用假期学会了开车。|Tā lìyòng jiàqī xuéhuì le kāi chē.|Dia memanfaatkan liburan untuk belajar menyetir.` },
      { t: 'Cara kerja ilmuwan: 观察, 分析, 计算, 显示', zh: '观察 → 分析 → 计算', p: '<b>研究显示</b> + kalimat = penelitian menunjukkan bahwa….',
        ex: `请先观察这个现象，再分析原因。|Qǐng xiān guānchá zhège xiànxiàng, zài fēnxī yuányīn.|Amati dulu gejala ini, lalu analisis penyebabnya.
研究显示，运动对心脏有好处。|Yánjiū xiǎnshì, yùndòng duì xīnzàng yǒu hǎochù.|Penelitian menunjukkan bahwa olahraga baik untuk jantung.
电脑计算得又快又准确。|Diànnǎo jìsuàn de yòu kuài yòu zhǔnquè.|Komputer menghitung cepat dan tepat.` },
      { t: 'Istilah ilmu', zh: '理论 · 实践 · 规律 · 性质', p: '<b>理论</b> ↔ <b>实践</b>. <b>有规律</b> = teratur. <b>性质</b> untuk zat dan masalah; sifat orang: 性格.',
        ex: `光有理论不够，还要多实践。|Guāng yǒu lǐlùn bú gòu, hái yào duō shíjiàn.|Teori saja tidak cukup, harus banyak praktik.
化学研究物质的成分和性质。|Huàxué yánjiū wùzhì de chéngfèn hé xìngzhì.|Kimia meneliti kandungan dan sifat zat.
早睡早起，生活很有规律。|Zǎo shuì zǎo qǐ, shēnghuó hěn yǒu guīlǜ.|Tidur dan bangun awal, hidupnya teratur.
竹子的结构很特别，又轻又结实。|Zhúzi de jiégòu hěn tèbié, yòu qīng yòu jiēshi.|Struktur bambu istimewa, ringan dan kuat.
长鼻子是大象的主要特征。|Cháng bízi shì dàxiàng de zhǔyào tèzhēng.|Belalai adalah ciri utama gajah.
他的话没有逻辑，我听不懂。|Tā de huà méiyǒu luójí, wǒ tīng bu dǒng.|Kata-katanya tidak logis, saya tidak paham.` }
    ],
    dialogs: [
      { title: 'Mengapa langit biru?', lines: `
A|爸爸，天空为什么是蓝色的？|Bàba, tiānkōng wèishénme shì lánsè de?|Ayah, kenapa langit berwarna biru?
B|这是一个物理现象。太阳光由很多种颜色组成。|Zhè shì yí ge wùlǐ xiànxiàng. Tàiyáng guāng yóu hěn duō zhǒng yánsè zǔchéng.|Itu gejala fisika. Cahaya matahari terdiri dari banyak warna.
A|那为什么我们只看见蓝色？|Nà wèishénme wǒmen zhǐ kànjiàn lánsè?|Lalu kenapa kita cuma melihat biru?
B|光经过空气的时候，蓝光更容易向各个方向散开。|Guāng jīngguò kōngqì de shíhou, lán guāng gèng róngyì xiàng gè ge fāngxiàng sànkāi.|Saat cahaya melewati udara, cahaya biru lebih mudah menyebar ke segala arah.
A|声音呢？声音也是光吗？|Shēngyīn ne? Shēngyīn yě shì guāng ma?|Kalau suara? Suara juga cahaya?
B|不是，声音是振动。你摸一摸喉咙，再说话。|Bú shì, shēngyīn shì zhèndòng. Nǐ mō yi mō hóulong, zài shuō huà.|Bukan, suara itu getaran. Coba raba tenggorokanmu lalu bicara.
A|真的在动！物理比书上的概念好玩儿多了。|Zhēn de zài dòng! Wùlǐ bǐ shū shang de gàiniàn hǎowánr duō le.|Betul bergetar! Fisika jauh lebih asyik daripada konsep di buku.
B|多观察，多实践，你也能当科学家。|Duō guānchá, duō shíjiàn, nǐ yě néng dāng kēxuéjiā.|Banyak mengamati, banyak praktik, kamu juga bisa jadi ilmuwan.
A|我要发明一种会飞的鞋！|Wǒ yào fāmíng yì zhǒng huì fēi de xié!|Aku mau menciptakan sepatu yang bisa terbang!` }
    ],
    reading: { title: '一棵小草和诺贝尔奖', id: 'Sebatang rumput dan Hadiah Nobel', lines: `
疟疾是一种可怕的病，曾经让很多人失去生命。|Nüèji shì yì zhǒng kěpà de bìng, céngjīng ràng hěn duō rén shīqù shēngmìng.|Malaria adalah penyakit mengerikan yang pernah merenggut banyak nyawa.
一九六九年，科学家屠呦呦接受了一个艰巨的任务：研究治疗疟疾的新药。|Yī jiǔ liù jiǔ nián, kēxuéjiā Tú Yōuyōu jiēshòu le yí ge jiānjù de rènwu: yánjiū zhìliáo nüèji de xīn yào.|Pada 1969 ilmuwan Tu Youyou menerima tugas berat: meneliti obat baru untuk malaria.
她和同事们读了很多古代的书，发现一种叫青蒿的小草可能有用。|Tā hé tóngshìmen dú le hěn duō gǔdài de shū, fāxiàn yì zhǒng jiào qīnghāo de xiǎo cǎo kěnéng yǒuyòng.|Dia dan rekan-rekannya membaca banyak buku kuno dan menemukan bahwa rumput bernama qinghao mungkin berguna.
可是，实验的结果有时候好，有时候坏。是什么因素影响了结果呢？|Kěshì, shíyàn de jiéguǒ yǒu shíhou hǎo, yǒu shíhou huài. Shì shénme yīnsù yǐngxiǎng le jiéguǒ ne?|Tetapi hasil percobaannya kadang baik, kadang buruk. Faktor apa yang memengaruhinya?
屠呦呦又读到一本一千六百多年前的书，上面没有说要煮青蒿。|Tú Yōuyōu yòu dúdào yì běn yìqiān liùbǎi duō nián qián de shū, shàngmiàn méiyǒu shuō yào zhǔ qīnghāo.|Tu Youyou membaca lagi sebuah buku berumur 1.600 tahun lebih, dan di situ tidak disebutkan qinghao harus direbus.
她分析：也许温度太高，会破坏药的成分。|Tā fēnxī: yěxǔ wēndù tài gāo, huì pòhuài yào de chéngfèn.|Dia menganalisis: mungkin suhu yang terlalu tinggi merusak kandungan obatnya.
于是，他们利用温度比较低的方法，终于在一九七一年十月取得了成功。|Yúshì, tāmen lìyòng wēndù bǐjiào dī de fāngfǎ, zhōngyú zài yī jiǔ qī yī nián shíyuè qǔdé le chénggōng.|Maka mereka memakai cara bersuhu lebih rendah, dan akhirnya berhasil pada Oktober 1971.
为了证明药是安全的，她和同事先自己吃了药。|Wèile zhèngmíng yào shì ānquán de, tā hé tóngshì xiān zìjǐ chī le yào.|Untuk membuktikan obatnya aman, dia dan rekannya lebih dulu meminumnya sendiri.
这种药后来救了很多很多人。二〇一五年，屠呦呦得到了诺贝尔奖。|Zhè zhǒng yào hòulái jiù le hěn duō hěn duō rén. Èr líng yī wǔ nián, Tú Yōuyōu dédào le Nuòbèi'ěr Jiǎng.|Obat ini kemudian menyelamatkan sangat banyak orang. Pada 2015 Tu Youyou menerima Hadiah Nobel.`,
      qs: [
        ['屠呦呦的任务是什么？', '研究治疗疟疾的新药', '写一本古代的书', '种青蒿', '当大学老师', 'Teks: 研究治疗疟疾的新药.'],
        ['她认为什么会破坏药的成分？', '温度太高', '时间太短', '水太少', '空气太干', 'Teks: 也许温度太高，会破坏药的成分.'],
        ['她和同事为什么自己先吃药？', '证明药是安全的', '他们生病了', '药很好吃', '没有别的药', 'Teks: 为了证明药是安全的.'],
        ['二〇一五年发生了什么？', '她得到了诺贝尔奖', '她发现了青蒿', '她开始做实验', '她读到一本古书', 'Teks: 二〇一五年，屠呦呦得到了诺贝尔奖.']
      ] },
    note: `<p>Obatnya bernama <b>青蒿素</b> (qīnghāosù, artemisinin). Tu Youyou berbagi Nobel Kedokteran 2015 dengan William Campbell dan Satoshi Ōmura. Buku kunonya karya Ge Hong (葛洪), yang menyuruh merendam lalu memeras qinghao.</p>
<p><b>发现</b> = menemukan yang sudah ada; <b>发明</b> = menciptakan yang belum ada. Kosakata bantu: <b>喉咙</b> (hóulong) tenggorokan, <b>散开</b> (sànkāi) menyebar, <b>诺贝尔奖</b> (Nuòbèi'ěr Jiǎng) Hadiah Nobel.</p>`
  },
  {
    id: '5-37', title: 'Angka dan ukuran', zh: '大象有多重？',
    goals: ['Menyebut ukuran, berat, luas dan persentase', 'Menghitung rata-rata dan jumlah', 'Memakai satuan 幅, 堆, 片, 圈, 项, 册'],
    words: `
厘米|límǐ|sentimeter|5|📏
克|kè|gram|5
吨|dūn|ton|5
平方|píngfāng|persegi (kuadrat)|5
亿|yì|seratus juta|5
甲|jiǎ|A, pertama (dalam urutan)|5
乙|yǐ|B, kedua (dalam urutan)|5
册|cè|(satuan jilid buku)|5
项|xiàng|(satuan tugas, kegiatan)|5
幅|fú|(satuan lukisan)|5|🖼️
堆|duī|tumpukan; menumpuk|5
片|piàn|(satuan lembar tipis, irisan)|5
圈|quān|lingkaran; (satuan putaran)|5|⭕
比例|bǐlì|perbandingan, proporsi|5
等于|děngyú|sama dengan|5|🟰
平均|píngjūn|rata-rata|5
整个|zhěnggè|seluruh|5
总共|zǒnggòng|semuanya, total|5
数|shǔ|menghitung (satu per satu)|5
均匀|jūnyún|merata|5
规模|guīmó|skala, besarnya|5
重量|zhòngliàng|berat|5|⚖️
占|zhàn|menempati, sebesar (persen)|5
不足|bùzú|kurang, tidak cukup|5
缺乏|quēfá|kekurangan (hal abstrak)|5
涨|zhǎng|naik (harga, air)|5|📈`,
    grammar: [
      { t: 'Menyamakan ukuran: 等于', zh: 'A 等于 B', p: 'Dipakai untuk hitungan dan konversi. Luas: <b>平方米</b> (m²), <b>平方公里</b> (km²).',
        ex: `一百厘米等于一米。|Yìbǎi límǐ děngyú yì mǐ.|Seratus sentimeter sama dengan satu meter.
一吨等于一千公斤。|Yì dūn děngyú yìqiān gōngjīn.|Satu ton sama dengan seribu kilogram.
这个房间有二十平方米。|Zhège fángjiān yǒu èrshí píngfāng mǐ.|Kamar ini dua puluh meter persegi.` },
      { t: 'Persentase: 占 + jumlah', zh: 'A 占 B 的百分之……', p: '<span class="pattern">bagian + 占 + keseluruhan + 的 + 百分之 + angka</span>. <b>比例</b> = perbandingan.',
        ex: `海洋大约占地球面积的百分之七十一。|Hǎiyáng dàyuē zhàn dìqiú miànjī de bǎi fēnzhī qīshíyī.|Lautan menempati sekitar 71 persen luas bumi.
这个班男女的比例是一比二。|Zhège bān nánnǚ de bǐlì shì yī bǐ èr.|Perbandingan laki-laki dan perempuan di kelas ini satu banding dua.
全世界有八十多亿人。|Quán shìjiè yǒu bāshí duō yì rén.|Di seluruh dunia ada delapan miliar orang lebih.` },
      { t: 'Rata-rata dan total: 平均, 总共', zh: '平均每…… · 总共', p: '<span class="pattern">平均每 + satuan + jumlah</span>. <b>总共</b> = 一共.',
        ex: `他平均每天走一万步。|Tā píngjūn měi tiān zǒu yíwàn bù.|Rata-rata dia berjalan sepuluh ribu langkah sehari.
我们总共花了三百块，平均每人五十。|Wǒmen zǒnggòng huā le sānbǎi kuài, píngjūn měi rén wǔshí.|Kami menghabiskan total tiga ratus yuan, rata-rata lima puluh per orang.` },
      { t: 'Kurang: 不足 vs 缺乏', zh: '不足 · 缺乏', p: '<b>不足</b> di belakang kata benda (时间不足) atau di depan angka (不足十人). <b>缺乏</b> + 经验/信心/营养.',
        ex: `睡觉的时间不足，对身体不好。|Shuìjiào de shíjiān bùzú, duì shēntǐ bù hǎo.|Kurang tidur tidak baik untuk badan.
他很努力，但是缺乏经验。|Tā hěn nǔlì, dànshì quēfá jīngyàn.|Dia rajin, tetapi kurang pengalaman.` },
      { t: 'Satuan: 幅, 堆, 片, 圈, 项, 册', zh: '一幅画 · 一堆书 · 一片面包', p: 'Juga: 一<b>片</b>药/云, 一<b>项</b>任务/运动, 走一<b>圈</b>.',
        ex: `墙上挂着一幅画儿，桌子上有一堆书。|Qiáng shang guà zhe yì fú huàr, zhuōzi shang yǒu yì duī shū.|Di dinding tergantung sebuah lukisan, di meja ada setumpuk buku.
她早上只吃了两片面包。|Tā zǎoshang zhǐ chī le liǎng piàn miànbāo.|Pagi ini dia hanya makan dua iris roti.
爷爷每天在公园里走三圈。|Yéye měi tiān zài gōngyuán li zǒu sān quān.|Kakek setiap hari berjalan tiga putaran di taman.
经理给了我一项新任务。|Jīnglǐ gěi le wǒ yí xiàng xīn rènwu.|Manajer memberi saya satu tugas baru.
这本词典分上下两册。|Zhè běn cídiǎn fēn shàng xià liǎng cè.|Kamus ini terbagi dua jilid.
甲队比乙队多得了十分。|Jiǎ duì bǐ yǐ duì duō dé le shí fēn.|Tim A unggul sepuluh poin dari tim B.` }
    ],
    dialogs: [
      { title: 'Membeli apel untuk kantor', lines: `
A|老板，苹果怎么卖？|Lǎobǎn, píngguǒ zěnme mài?|Pak, apelnya berapa?
B|五百克六块钱。最近涨价了。|Wǔbǎi kè liù kuài qián. Zuìjìn zhǎng jià le.|Enam yuan per lima ratus gram. Belakangan harganya naik.
A|能便宜点儿吗？我要买一大堆，整个公司的人都要吃。|Néng piányi diǎnr ma? Wǒ yào mǎi yí dà duī, zhěnggè gōngsī de rén dōu yào chī.|Bisa kurang? Saya mau beli banyak, untuk seluruh kantor.
B|你们公司规模多大？|Nǐmen gōngsī guīmó duō dà?|Kantor kalian sebesar apa?
A|总共八十个人，平均每人两个。|Zǒnggòng bāshí ge rén, píngjūn měi rén liǎng ge.|Totalnya delapan puluh orang, rata-rata dua butir per orang.
B|那得买三十多公斤。我给你算便宜一点儿。|Nà děi mǎi sānshí duō gōngjīn. Wǒ gěi nǐ suàn piányi yìdiǎnr.|Berarti perlu tiga puluh kilo lebih. Saya hitungkan lebih murah.
A|请您数一数，够不够一百六十个？|Qǐng nín shǔ yi shǔ, gòu bu gòu yìbǎi liùshí ge?|Tolong dihitung, cukup seratus enam puluh butir?
B|放心，大小很均匀，重量也不会不足。|Fàng xīn, dàxiǎo hěn jūnyún, zhòngliàng yě bú huì bùzú.|Tenang, ukurannya merata, timbangannya juga tidak akan kurang.` }
    ],
    reading: { title: '大象有多重？', id: 'Seberapa berat gajah itu?', lines: `
一千八百多年前，孙权送给曹操一头大象。|Yìqiān bābǎi duō nián qián, Sūn Quán sònggěi Cáo Cāo yì tóu dàxiàng.|Delapan belas abad lebih yang lalu, Sun Quan menghadiahkan seekor gajah kepada Cao Cao.
曹操很高兴，带着儿子曹冲和很多人一起去看。|Cáo Cāo hěn gāoxìng, dài zhe érzi Cáo Chōng hé hěn duō rén yìqǐ qù kàn.|Cao Cao gembira dan mengajak putranya, Cao Chong, serta banyak orang untuk melihatnya.
大象又高又大，曹操问：“谁有办法知道它的重量？”|Dàxiàng yòu gāo yòu dà, Cáo Cāo wèn: "Shéi yǒu bànfǎ zhīdào tā de zhòngliàng?"|Gajah itu tinggi besar. Cao Cao bertanya: “Siapa yang bisa mengetahui beratnya?”
有人说：“做一个很大的秤吧。”有人说：“把大象杀了，一块一块地算。”曹操听了直摇头。|Yǒu rén shuō: "Zuò yí ge hěn dà de chèng ba." Yǒu rén shuō: "Bǎ dàxiàng shā le, yí kuài yí kuài de suàn." Cáo Cāo tīng le zhí yáo tóu.|Ada yang berkata: “Buat timbangan raksasa.” Ada yang berkata: “Sembelih saja, lalu ditimbang sepotong-sepotong.” Cao Cao terus menggeleng.
这时，才五六岁的曹冲说：“我有办法！”|Zhè shí, cái wǔ liù suì de Cáo Chōng shuō: "Wǒ yǒu bànfǎ!"|Saat itu Cao Chong yang baru berumur lima atau enam tahun berkata: “Saya punya cara!”
“先让大象站到一条大船上，看看水到了船的什么位置，在那儿画一条线。”|"Xiān ràng dàxiàng zhàndào yì tiáo dà chuán shang, kànkan shuǐ dào le chuán de shénme wèizhi, zài nàr huà yì tiáo xiàn."|“Mula-mula naikkan gajah ke kapal besar, lihat air sampai di bagian mana kapal, dan buat garis di situ.”
“再让大象上岸，把石头放到船上，一直放到水到达那条线。”|"Zài ràng dàxiàng shàng àn, bǎ shítou fàngdào chuán shang, yìzhí fàngdào shuǐ dàodá nà tiáo xiàn."|“Lalu turunkan gajah, isi kapal dengan batu sampai air mencapai garis itu.”
“最后算一算，这些石头总共有多重，就等于大象的重量。”|"Zuìhòu suàn yi suàn, zhèxiē shítou zǒnggòng yǒu duō zhòng, jiù děngyú dàxiàng de zhòngliàng."|“Terakhir hitung berat semua batu itu, sama dengan berat gajah.”
大家听了，都称赞这个聪明的孩子。|Dàjiā tīng le, dōu chēngzàn zhège cōngming de háizi.|Mendengar itu, semua memuji anak yang cerdas ini.`,
      qs: [
        ['曹操想知道什么？', '大象的重量', '大象的年龄', '船的大小', '石头的价格', 'Teks: 谁有办法知道它的重量？'],
        ['曹冲为什么要在船上画线？', '记住水的位置', '让船更漂亮', '让大象站好', '数人数', 'Teks: 看看水到了船的什么位置，在那儿画一条线.'],
        ['大象上岸以后，把什么放到船上？', '石头', '木头', '另一头大象', '人', 'Teks: 把石头放到船上.'],
        ['大象的重量等于什么？', '石头的重量', '船的重量', '水的重量', '孩子的重量', 'Teks: 这些石头总共有多重，就等于大象的重量.']
      ] },
    note: `<p>Kisah <b>曹冲称象</b> (Cáo Chōng chēng xiàng, “Cao Chong menimbang gajah”) tercatat dalam <b>《三国志》</b>. Sebagian ahli menduga ceritanya dipengaruhi kisah serupa dari India. Caranya memakai prinsip gaya apung: beban yang sama membuat kapal terbenam sama dalam.</p>
<p>Belanja sehari-hari memakai <b>斤</b> (jīn) = 500 gram, jadi 一公斤 = 两斤. Angka besar dihitung per <b>万</b> (10.000) dan <b>亿</b> (100.000.000). <b>秤</b> (chèng) = timbangan. <b>数</b> dibaca shǔ (menghitung) atau shù (angka).</p>`
  },
  {
    id: '5-38', title: 'Membandingkan', zh: '三双筷子',
    goals: ['Membandingkan dua hal secara rinci', 'Memakai 跟…相似, 相当 dan 相对来说', 'Membedakan 完整 dan 完美, 单调 dan 单纯'],
    words: `
相似|xiāngsì|mirip|5
相当|xiāngdāng|cukup, lumayan; setara|5
相对|xiāngduì|relatif|5
相关|xiāngguān|terkait|5
对比|duìbǐ|membandingkan; kontras|5
一致|yízhì|sama, sepakat|5
类型|lèixíng|tipe|5
种类|zhǒnglèi|jenis|5
形状|xíngzhuàng|bentuk|5|🔷
单调|dāndiào|monoton|5
单纯|dānchún|polos, sederhana|5
完整|wánzhěng|lengkap, utuh|5
完美|wánměi|sempurna|5
豪华|háohuá|mewah|5
巨大|jùdà|sangat besar|5
高级|gāojí|tingkat tinggi, canggih|5
高档|gāodàng|kelas atas (barang)|5
良好|liánghǎo|baik|5
特殊|tèshū|khusus, istimewa|5
次要|cìyào|sekunder, kurang penting|5
差距|chājù|kesenjangan, selisih|5
方式|fāngshì|cara|5
形式|xíngshì|bentuk, format|5
个别|gèbié|satu-dua, segelintir|5
轻视|qīngshì|meremehkan|5
明显|míngxiǎn|jelas terlihat|5`,
    grammar: [
      { t: 'Mirip dan sama: 跟 … 相似 / 一致', zh: '跟……相似 · 一致', p: '<span class="pattern">A 跟 B + 相似</span>. <b>一致</b> untuk pendapat: 意见一致, 一致同意.',
        ex: `她的性格跟妈妈很相似。|Tā de xìnggé gēn māma hěn xiāngsì.|Sifatnya mirip sekali dengan ibunya.
大家的意见很一致。|Dàjiā de yìjiàn hěn yízhì.|Pendapat semua orang sama.` },
      { t: 'Cukup dan setara: 相当, 相当于', zh: '相当 + sifat · 相当于', p: '<b>相当</b> + sifat = “cukup, lumayan” (lebih kuat dari 比较). <b>相当于</b> = kira-kira sama dengan.',
        ex: `这家宾馆相当豪华。|Zhè jiā bīnguǎn xiāngdāng háohuá.|Hotel ini cukup mewah.
他一个月的工资相当于我两个月的。|Tā yí ge yuè de gōngzī xiāngdāng yú wǒ liǎng ge yuè de.|Gajinya sebulan setara dengan gaji saya dua bulan.` },
      { t: 'Secara relatif: 相对来说', zh: '相对来说', p: '<b>相对</b> + sifat atau <b>相对来说，…</b>. <b>相关</b> + kata benda = terkait. <b>对比</b> = membandingkan dua hal.',
        ex: `相对来说，坐地铁更快。|Xiāngduì lái shuō, zuò dìtiě gèng kuài.|Secara relatif, naik metro lebih cepat.
请准备好相关的材料。|Qǐng zhǔnbèi hǎo xiāngguān de cáiliào.|Siapkan bahan-bahan yang terkait.
对比一下，就能看出明显的差距。|Duìbǐ yíxià, jiù néng kànchū míngxiǎn de chājù.|Kalau dibandingkan, kelihatan selisihnya jelas.` },
      { t: 'Cara, bentuk, jenis: 方式, 形式, 种类, 类型', zh: '方式 · 形式 · 种类 · 类型', p: '<b>方式</b> = cara melakukan. <b>形式</b> = bentuk luar kegiatan. <b>种类</b> dihitung, <b>类型</b> dikelompokkan. <b>形状</b> = bentuk benda.',
        ex: `每个人的学习方式都不同。|Měi ge rén de xuéxí fāngshì dōu bù tóng.|Cara belajar setiap orang berbeda.
考试有两种形式：说和写。|Kǎoshì yǒu liǎng zhǒng xíngshì: shuō hé xiě.|Ujiannya ada dua bentuk: lisan dan tulisan.
超市里水果的种类很多。|Chāoshì li shuǐguǒ de zhǒnglèi hěn duō.|Jenis buah di supermarket banyak.
你喜欢什么类型的电影？|Nǐ xǐhuan shénme lèixíng de diànyǐng?|Kamu suka film tipe apa?` },
      { t: 'Sifat yang mirip: 完整/完美, 单调/单纯', zh: '完整 · 完美 · 单调 · 单纯', p: '<b>完整</b> = utuh, <b>完美</b> = tanpa cela. <b>单调</b> = membosankan, <b>单纯</b> = polos (orang). <b>高级</b> untuk tingkat, <b>高档</b> untuk barang mahal.',
        ex: `没有人是完美的。|Méiyǒu rén shì wánměi de.|Tidak ada orang yang sempurna.
请用完整的句子回答。|Qǐng yòng wánzhěng de jùzi huídá.|Jawablah dengan kalimat lengkap.
天天吃一样的菜，太单调了。|Tiāntiān chī yíyàng de cài, tài dāndiào le.|Setiap hari makan yang sama, monoton sekali.
她很单纯，容易相信别人。|Tā hěn dānchún, róngyì xiāngxìn biérén.|Dia polos, mudah percaya orang.
早睡是良好的习惯，别轻视它的作用。|Zǎo shuì shì liánghǎo de xíguàn, bié qīngshì tā de zuòyòng.|Tidur awal kebiasaan baik, jangan meremehkan manfaatnya.
他在高级班学习，进步巨大。|Tā zài gāojí bān xuéxí, jìnbù jùdà.|Dia belajar di kelas tingkat lanjut, kemajuannya besar.` }
    ],
    dialogs: [
      { title: 'Memilih hotel', lines: `
A|你看这两家宾馆，哪家好？|Nǐ kàn zhè liǎng jiā bīnguǎn, nǎ jiā hǎo?|Lihat dua hotel ini, bagusan mana?
B|第一家相当豪华，不过贵得多。|Dì yī jiā xiāngdāng háohuá, búguò guì de duō.|Yang pertama cukup mewah, tetapi jauh lebih mahal.
A|第二家的房间跟它很相似，价格只有一半。|Dì èr jiā de fángjiān gēn tā hěn xiāngsì, jiàgé zhǐ yǒu yí bàn.|Kamar hotel kedua mirip, harganya cuma separuh.
B|差距这么大？我们再对比一下。|Chājù zhème dà? Wǒmen zài duìbǐ yíxià.|Selisihnya sebesar itu? Kita bandingkan lagi.
A|第一家有高档餐厅，第二家只有早饭。|Dì yī jiā yǒu gāodàng cāntīng, dì èr jiā zhǐ yǒu zǎofàn.|Yang pertama punya restoran kelas atas, yang kedua hanya sarapan.
B|吃饭是次要的，我们整天都在外面玩儿。|Chī fàn shì cìyào de, wǒmen zhěng tiān dōu zài wàimiàn wánr.|Makan itu urusan kedua, kita seharian di luar.
A|客人的评价怎么样？|Kèrén de píngjià zěnmeyàng?|Penilaian tamunya bagaimana?
B|除了个别人觉得声音有点儿大，大部分人都很满意。|Chúle gèbié rén juéde shēngyīn yǒudiǎnr dà, dà bùfen rén dōu hěn mǎnyì.|Selain satu-dua orang yang merasa agak bising, sebagian besar puas.
A|那就选第二家！相对来说更合适。|Nà jiù xuǎn dì èr jiā! Xiāngduì lái shuō gèng héshì.|Kalau begitu pilih yang kedua! Relatif lebih cocok.` }
    ],
    reading: { title: '三双筷子', id: 'Tiga pasang sumpit', lines: `
中国人、日本人和韩国人都用筷子。这些筷子看起来很相似，其实有明显的区别。|Zhōngguó rén, Rìběn rén hé Hánguó rén dōu yòng kuàizi. Zhèxiē kuàizi kàn qǐlai hěn xiāngsì, qíshí yǒu míngxiǎn de qūbié.|Orang Tiongkok, Jepang dan Korea sama-sama memakai sumpit. Sumpitnya tampak mirip, padahal bedanya jelas.
中国的筷子最长，一般在二十五厘米左右，头比较圆。|Zhōngguó de kuàizi zuì cháng, yìbān zài èrshíwǔ límǐ zuǒyòu, tóu bǐjiào yuán.|Sumpit Tiongkok paling panjang, umumnya sekitar 25 cm, ujungnya agak tumpul.
中国人喜欢把菜放在桌子中间，大家一起吃，筷子长一点儿才方便。|Zhōngguó rén xǐhuan bǎ cài fàng zài zhuōzi zhōngjiān, dàjiā yìqǐ chī, kuàizi cháng yìdiǎnr cái fāngbiàn.|Orang Tiongkok suka menaruh lauk di tengah meja untuk dimakan bersama, jadi sumpit panjang lebih praktis.
日本的筷子相对短一些，头很尖。有人认为，这种形状更适合吃鱼。|Rìběn de kuàizi xiāngduì duǎn yìxiē, tóu hěn jiān. Yǒu rén rènwéi, zhè zhǒng xíngzhuàng gèng shìhé chī yú.|Sumpit Jepang relatif lebih pendek dan ujungnya runcing. Ada yang berpendapat bentuk ini lebih cocok untuk makan ikan.
韩国的筷子最特殊，常常是用金属做的，而且是扁的。|Hánguó de kuàizi zuì tèshū, chángcháng shì yòng jīnshǔ zuò de, érqiě shì biǎn de.|Sumpit Korea paling khas, sering terbuat dari logam dan bentuknya pipih.
金属筷子很结实，也容易洗干净，不过刚开始用的时候相当难。|Jīnshǔ kuàizi hěn jiēshi, yě róngyì xǐ gānjìng, búguò gāng kāishǐ yòng de shíhou xiāngdāng nán.|Sumpit logam kuat dan mudah dibersihkan, tetapi cukup sulit bagi yang baru memakainya.
还有，韩国人吃米饭的时候，常常用勺子。|Hái yǒu, Hánguó rén chī mǐfàn de shíhou, chángcháng yòng sháozi.|Selain itu, orang Korea sering memakai sendok untuk makan nasi.
三种筷子，没有哪一种是最完美的，只是人们吃饭的方式不一样。|Sān zhǒng kuàizi, méiyǒu nǎ yì zhǒng shì zuì wánměi de, zhǐshì rénmen chī fàn de fāngshì bù yíyàng.|Dari ketiganya tidak ada yang paling sempurna, hanya cara makan orangnya yang berbeda.`,
      qs: [
        ['中国的筷子为什么比较长？', '菜放在桌子中间，大家一起吃', '中国人比较高', '长的更便宜', '为了吃鱼', 'Teks: 大家一起吃，筷子长一点儿才方便.'],
        ['日本的筷子有什么特点？', '比较短，头很尖', '是扁的', '用金属做的', '最长', 'Teks: 相对短一些，头很尖.'],
        ['韩国的筷子常常用什么做？', '金属', '竹子', '木头', '石头', 'Teks: 常常是用金属做的.'],
        ['作者认为哪种筷子最好？', '没有最完美的', '中国的', '日本的', '韩国的', 'Teks: 没有哪一种是最完美的.']
      ] },
    note: `<p>Ini gambaran umum; panjang dan bahan sumpit berbeda-beda di tiap rumah. Sopan santun yang sama di ketiga negara: jangan menancapkan sumpit tegak lurus di nasi, karena mirip dupa untuk orang meninggal.</p>
<p>Kosakata bantu: <b>尖</b> (jiān) runcing, <b>扁</b> (biǎn) pipih. <b>个别</b> = hanya satu-dua, jangan dikira “individual”.</p>`
  },
  {
    id: '5-39', title: 'Debat dan pidato', zh: '两个孩子的问题',
    goals: ['Menyampaikan dan membantah pendapat dengan sopan', 'Menyimpulkan dengan 总之 dan 可见', 'Melihat masalah 从…角度'],
    words: `
观点|guāndiǎn|pandangan, sudut pendapat|5
观念|guānniàn|gagasan, cara pandang|5
主张|zhǔzhāng|menganjurkan; pendirian|5
赞成|zànchéng|setuju|5|👍
争论|zhēnglùn|berdebat, bertengkar pendapat|5
辩论|biànlùn|berdebat (formal)|5|🗣️
议论|yìlùn|membicarakan, bergunjing|5
强调|qiángdiào|menekankan|5
理由|lǐyóu|alasan|5
提倡|tíchàng|menggalakkan|5
主观|zhǔguān|subjektif|5
客观|kèguān|objektif|5
片面|piànmiàn|sepihak|5
全面|quánmiàn|menyeluruh|5
角度|jiǎodù|sudut (pandang)|5
本质|běnzhì|hakikat|5
绝对|juéduì|mutlak, pasti|5
围绕|wéirào|berkisar pada, mengitari|5
发言|fāyán|berbicara (di rapat)|5
演讲|yǎnjiǎng|berpidato; pidato|5|🎤
征求|zhēngqiú|meminta (pendapat)|5
结论|jiélùn|kesimpulan|5
思考|sīkǎo|berpikir mendalam|5|🤔
疑问|yíwèn|keraguan, pertanyaan|5|❓
可见|kějiàn|terlihat bahwa, jadi|5
总之|zǒngzhī|pendeknya, singkatnya|5`,
    grammar: [
      { t: 'Menyimpulkan: 总之 vs 可见', zh: '总之 · 可见', p: '<b>总之</b> = merangkum yang sudah disebut. <b>可见</b> = menarik kesimpulan dari bukti di depannya.',
        ex: `苹果、香蕉、西瓜，总之，水果我都喜欢。|Píngguǒ, xiāngjiāo, xīguā, zǒngzhī, shuǐguǒ wǒ dōu xǐhuan.|Apel, pisang, semangka, pendeknya semua buah saya suka.
他连饭都忘了吃，可见有多忙。|Tā lián fàn dōu wàng le chī, kějiàn yǒu duō máng.|Dia sampai lupa makan, terlihat betapa sibuknya.` },
      { t: 'Dari sudut pandang: 从 … 角度', zh: '从……的角度', p: '<span class="pattern">从 + orang/bidang + 的角度 + 看/想/说</span>.',
        ex: `从孩子的角度想一想，你就明白了。|Cóng háizi de jiǎodù xiǎng yi xiǎng, nǐ jiù míngbai le.|Coba pikirkan dari sudut pandang anak, kamu akan paham.
从本质上说，这两个问题是一样的。|Cóng běnzhì shang shuō, zhè liǎng ge wèntí shì yíyàng de.|Pada hakikatnya kedua masalah ini sama.` },
      { t: 'Lawan kata: 主观 ↔ 客观, 片面 ↔ 全面', zh: '主观 · 客观 · 片面 · 全面', p: 'Keempatnya bisa sifat atau keterangan (客观地说, 全面地看).',
        ex: `你的看法太主观了，应该客观一点儿。|Nǐ de kànfǎ tài zhǔguān le, yīnggāi kèguān yìdiǎnr.|Pendapatmu terlalu subjektif, seharusnya lebih objektif.
只听一个人的话，结论容易片面。|Zhǐ tīng yí ge rén de huà, jiélùn róngyì piànmiàn.|Kalau hanya mendengar satu orang, kesimpulannya mudah sepihak.
我们要全面地思考这个问题。|Wǒmen yào quánmiàn de sīkǎo zhège wèntí.|Kita harus memikirkan masalah ini secara menyeluruh.` },
      { t: 'Sikap: 赞成, 主张, 提倡, 强调', zh: '赞成 · 主张 · 提倡 · 强调', p: '<b>赞成</b> ↔ 反对. <b>主张</b> + tindakan. <b>提倡</b> = mengajak masyarakat. <b>强调</b> + poin penting.',
        ex: `他主张先调查，再下结论。|Tā zhǔzhāng xiān diàochá, zài xià jiélùn.|Dia berpendirian menyelidiki dulu, baru menyimpulkan.
学校提倡大家骑自行车上学。|Xuéxiào tíchàng dàjiā qí zìxíngchē shàng xué.|Sekolah menggalakkan bersepeda ke sekolah.
医生再三强调，要按时吃药。|Yīshēng zàisān qiángdiào, yào ànshí chī yào.|Dokter berkali-kali menekankan agar minum obat tepat waktu.` },
      { t: 'Berbicara di depan umum: 辩论, 争论, 议论, 发言', zh: '辩论 · 争论 · 议论 · 发言', p: '<span class="pattern">围绕 + topik + 辩论/讨论</span>. <b>征求</b> + 意见. <b>议论</b> sering bernada bergunjing.',
        ex: `别随便议论别人。|Bié suíbiàn yìlùn biérén.|Jangan sembarangan membicarakan orang.
开会以前，经理征求了大家的意见。|Kāi huì yǐqián, jīnglǐ zhēngqiú le dàjiā de yìjiàn.|Sebelum rapat, manajer meminta pendapat semua orang.
他在会上第一个发言。|Tā zài huì shang dì yī ge fāyán.|Dia orang pertama yang berbicara di rapat.
她的演讲改变了很多人的观念。|Tā de yǎnjiǎng gǎibiàn le hěn duō rén de guānniàn.|Pidatonya mengubah cara pandang banyak orang.` }
    ],
    dialogs: [
      { title: 'Ponsel untuk anak SD?', lines: `
A|今天的辩论围绕一个问题：该不该给小学生买手机？|Jīntiān de biànlùn wéirào yí ge wèntí: gāi bu gāi gěi xiǎoxuéshēng mǎi shǒujī?|Debat hari ini berkisar pada satu pertanyaan: perlukah anak SD dibelikan ponsel?
B|我赞成。有了手机，父母随时能联系到孩子，这就是最好的理由。|Wǒ zànchéng. Yǒu le shǒujī, fùmǔ suíshí néng liánxì dào háizi, zhè jiù shì zuì hǎo de lǐyóu.|Saya setuju. Dengan ponsel, orang tua bisa menghubungi anak kapan saja, itulah alasan terbaiknya.
A|我反对。很多孩子一玩儿手机，就忘了写作业。|Wǒ fǎnduì. Hěn duō háizi yì wánr shǒujī, jiù wàng le xiě zuòyè.|Saya menolak. Banyak anak lupa mengerjakan PR begitu main ponsel.
B|这个观点太片面了。手机也可以用来学习。|Zhège guāndiǎn tài piànmiàn le. Shǒujī yě kěyǐ yònglái xuéxí.|Pandangan itu terlalu sepihak. Ponsel juga bisa untuk belajar.
A|客观地说，孩子用手机，学习的时间多还是玩儿的时间多？|Kèguān de shuō, háizi yòng shǒujī, xuéxí de shíjiān duō háishi wánr de shíjiān duō?|Bicara objektif, anak memakai ponsel lebih banyak untuk belajar atau bermain?
B|嗯，玩儿的时间多。不过，父母可以限制时间。|Ǹg, wánr de shíjiān duō. Búguò, fùmǔ kěyǐ xiànzhì shíjiān.|Hmm, bermain. Tetapi orang tua bisa membatasi waktunya.
A|从老师的角度看，上课的时候手机绝对是个麻烦。|Cóng lǎoshī de jiǎodù kàn, shàng kè de shíhou shǒujī juéduì shì ge máfan.|Dari sudut pandang guru, ponsel saat pelajaran jelas merepotkan.
B|那就规定上课不能用。总之，手机没有错，要看人怎么用。|Nà jiù guīdìng shàng kè bù néng yòng. Zǒngzhī, shǒujī méiyǒu cuò, yào kàn rén zěnme yòng.|Kalau begitu larang saat pelajaran. Pendeknya, ponsel tidak salah, tergantung cara orang memakainya.
A|好，这个结论我同意！|Hǎo, zhège jiélùn wǒ tóngyì!|Baik, kesimpulan ini saya setujui!` }
    ],
    reading: { title: '两个孩子的问题', id: 'Pertanyaan dua anak', lines: `
有一天，孔子在路上看见两个孩子在争论，就问他们在争什么。|Yǒu yì tiān, Kǒngzǐ zài lù shang kànjiàn liǎng ge háizi zài zhēnglùn, jiù wèn tāmen zài zhēng shénme.|Suatu hari Konfusius melihat dua anak berdebat di jalan dan bertanya apa yang mereka perdebatkan.
一个孩子说：“我认为，太阳早上离我们近，中午离我们远。”|Yí ge háizi shuō: "Wǒ rènwéi, tàiyáng zǎoshang lí wǒmen jìn, zhōngwǔ lí wǒmen yuǎn."|Seorang anak berkata: “Menurut saya matahari dekat dengan kita di pagi hari dan jauh di siang hari.”
另一个孩子的观点正好相反：“不对，早上远，中午近！”|Lìng yí ge háizi de guāndiǎn zhènghǎo xiāngfǎn: "Bú duì, zǎoshang yuǎn, zhōngwǔ jìn!"|Pandangan anak yang lain justru sebaliknya: “Salah, pagi jauh, siang dekat!”
第一个孩子说出了理由：“早上的太阳很大，到了中午，就只有盘子那么大。近的东西看起来大，远的看起来小，不是吗？”|Dì yī ge háizi shuōchū le lǐyóu: "Zǎoshang de tàiyáng hěn dà, dào le zhōngwǔ, jiù zhǐ yǒu pánzi nàme dà. Jìn de dōngxi kàn qǐlai dà, yuǎn de kàn qǐlai xiǎo, bú shì ma?"|Anak pertama memberi alasan: “Matahari pagi besar, siangnya hanya sebesar piring. Benda dekat tampak besar, yang jauh tampak kecil, bukan?”
第二个孩子马上说：“早上很凉快，中午却热得要命。近的热，远的凉，不是吗？”|Dì èr ge háizi mǎshàng shuō: "Zǎoshang hěn liángkuai, zhōngwǔ què rè de yàomìng. Jìn de rè, yuǎn de liáng, bú shì ma?"|Anak kedua langsung menyahut: “Pagi sejuk, siang panas sekali. Yang dekat panas, yang jauh sejuk, bukan?”
孔子思考了很久，也没有得出结论。|Kǒngzǐ sīkǎo le hěn jiǔ, yě méiyǒu déchū jiélùn.|Konfusius berpikir lama, tetapi tidak mendapat kesimpulan.
两个孩子笑着说：“谁说您什么都知道呢？”|Liǎng ge háizi xiào zhe shuō: "Shéi shuō nín shénme dōu zhīdào ne?"|Kedua anak itu tertawa: “Siapa bilang Bapak tahu segalanya?”
可见，再有学问的人，也有不知道的事。有了疑问，就应该继续学习。|Kějiàn, zài yǒu xuéwen de rén, yě yǒu bù zhīdào de shì. Yǒu le yíwèn, jiù yīnggāi jìxù xuéxí.|Jadi, orang seberilmu apa pun punya hal yang tidak diketahui. Kalau ada pertanyaan, teruslah belajar.`,
      qs: [
        ['两个孩子在争论什么？', '太阳什么时候离我们近', '谁更聪明', '早上吃什么', '孔子是谁', 'Teks: 太阳早上离我们近，中午离我们远 … 早上远，中午近.'],
        ['第二个孩子的理由是什么？', '中午比早上热', '早上的太阳大', '中午的太阳小', '老师告诉他的', 'Teks: 早上很凉快，中午却热得要命.'],
        ['孔子最后怎么样？', '没有得出结论', '赞成第一个孩子', '赞成第二个孩子', '生气地走了', 'Teks: 也没有得出结论.'],
        ['这个故事说明什么？', '有学问的人也有不知道的事', '孩子不应该争论', '太阳很大', '中午不要出门', 'Teks: 再有学问的人，也有不知道的事.']
      ] },
    note: `<p>Kisah ini dari <b>《列子》</b>, bab 汤问. Jawaban ilmu sekarang: jarak matahari pagi dan siang praktis sama. Matahari di ufuk tampak besar karena <b>ilusi mata</b>, dan siang lebih panas karena sinarnya jatuh lebih tegak. <b>要命</b> (yào mìng) = setengah mati, sangat: 热得要命.</p>
<p>Membantah dengan sopan: <b>我不太同意你的看法</b>, <b>我理解你的意思，不过……</b>, <b>换个角度想……</b>. Bedakan <b>观点</b> (pendapat tentang satu hal) dan <b>观念</b> (cara pandang yang mengakar).</p>`
  },
  {
    id: '5-40', title: 'Perkembangan ekonomi', zh: '云南的咖啡',
    goals: ['Membicarakan perusahaan, tren dan perubahan ekonomi', 'Membedakan 促进 dan 促使, 改善 dan 改进', 'Menambah informasi dengan 此外'],
    words: `
促进|cùjìn|mendorong (kemajuan)|5
促使|cùshǐ|mendorong (orang) untuk|5
形成|xíngchéng|terbentuk, membentuk|5
形势|xíngshì|situasi (ekonomi, politik)|5
趋势|qūshì|tren, kecenderungan|5|📈
改善|gǎishàn|memperbaiki (kondisi)|5
改进|gǎijìn|menyempurnakan (cara)|5
扩大|kuòdà|memperluas|5
成立|chénglì|didirikan|5
组织|zǔzhī|organisasi; mengatur|5
产生|chǎnshēng|menimbulkan, muncul|5
达到|dádào|mencapai|5
稳定|wěndìng|stabil|5
平衡|pínghéng|seimbang|5|⚖️
具备|jùbèi|memiliki (syarat, kemampuan)|5
价值|jiàzhí|nilai|5|💎
利益|lìyì|kepentingan, keuntungan|5
有利|yǒulì|menguntungkan|5
承受|chéngshòu|menanggung|5
分布|fēnbù|tersebar|5
综合|zōnghé|menggabungkan; menyeluruh|5
开发|kāifā|mengembangkan, menggarap|5
领域|lǐngyù|bidang|5
状况|zhuàngkuàng|kondisi|5
重大|zhòngdà|besar, penting|5
此外|cǐwài|selain itu|5`,
    grammar: [
      { t: 'Mendorong: 促进 vs 促使', zh: '促进 · 促使', p: '<b>促进</b> + kata benda (健康, 发展). <span class="pattern">促使 + orang + kata kerja</span>.',
        ex: `运动能促进健康。|Yùndòng néng cùjìn jiànkāng.|Olahraga meningkatkan kesehatan.
这次失败促使他更加努力。|Zhè cì shībài cùshǐ tā gèngjiā nǔlì.|Kegagalan ini mendorongnya makin giat.` },
      { t: 'Memperbaiki: 改善 vs 改进', zh: '改善 · 改进', p: '<b>改善</b> + 生活/条件/关系. <b>改进</b> + 方法/技术/工作.',
        ex: `人们的生活条件改善了。|Rénmen de shēnghuó tiáojiàn gǎishàn le.|Kondisi hidup masyarakat membaik.
我们要改进工作方法。|Wǒmen yào gǎijìn gōngzuò fāngfǎ.|Kita harus menyempurnakan cara kerja.` },
      { t: 'Hasil perubahan: 达到, 产生, 形成', zh: '达到 · 产生 · 形成', p: '<b>达到</b> + 水平/目标/angka. <b>产生</b> + 兴趣/影响. <b>形成</b> = terbentuk perlahan.',
        ex: `他的汉语达到了五级水平。|Tā de Hànyǔ dádào le wǔ jí shuǐpíng.|Bahasa Mandarinnya mencapai level lima.
我对中国历史产生了兴趣。|Wǒ duì Zhōngguó lìshǐ chǎnshēng le xìngqù.|Saya jadi tertarik pada sejarah Tiongkok.
习惯是慢慢形成的。|Xíguàn shì mànmàn xíngchéng de.|Kebiasaan terbentuk perlahan.` },
      { t: 'Menguntungkan bagi: 对 … 有利', zh: '对……有利', p: '<span class="pattern">对 + pihak + 有利 / 不利</span>. <b>具备</b> + 能力/条件/资格.',
        ex: `现在的形势对我们很有利。|Xiànzài de xíngshì duì wǒmen hěn yǒulì.|Situasi sekarang menguntungkan kita.
她具备当经理的能力。|Tā jùbèi dāng jīnglǐ de nénglì.|Dia punya kemampuan untuk menjadi manajer.` },
      { t: 'Selain itu: 此外', zh: '……。此外，……', p: 'Menambahkan informasi di awal kalimat; gaya tulis dari 另外, 还有.',
        ex: `他会说英语和汉语。此外，还会一点儿日语。|Tā huì shuō Yīngyǔ hé Hànyǔ. Cǐwài, hái huì yìdiǎnr Rìyǔ.|Dia bisa bahasa Inggris dan Mandarin. Selain itu, sedikit bahasa Jepang.
学校常常组织学生参观工厂。|Xuéxiào chángcháng zǔzhī xuésheng cānguān gōngchǎng.|Sekolah sering mengatur kunjungan siswa ke pabrik.
综合大家的意见，我们做了一个重大的决定。|Zōnghé dàjiā de yìjiàn, wǒmen zuò le yí ge zhòngdà de juédìng.|Setelah menggabungkan pendapat semua orang, kami mengambil keputusan besar.
医生说，爷爷的身体状况很稳定。|Yīshēng shuō, yéye de shēntǐ zhuàngkuàng hěn wěndìng.|Kata dokter, kondisi badan kakek stabil.` }
    ],
    dialogs: [
      { title: 'Wawancara dengan pengusaha', lines: `
A|李经理，您的公司是什么时候成立的？|Lǐ jīnglǐ, nín de gōngsī shì shénme shíhou chénglì de?|Manajer Li, kapan perusahaan Anda didirikan?
B|五年前。当时只有三个人，现在规模扩大了很多。|Wǔ nián qián. Dāngshí zhǐ yǒu sān ge rén, xiànzài guīmó kuòdà le hěn duō.|Lima tahun lalu. Waktu itu hanya tiga orang, sekarang skalanya jauh lebih besar.
A|您为什么选择新能源这个领域？|Nín wèishénme xuǎnzé xīn néngyuán zhège lǐngyù?|Mengapa memilih bidang energi baru?
B|因为这是未来的趋势，对环境也有利。|Yīnwèi zhè shì wèilái de qūshì, duì huánjìng yě yǒulì.|Karena ini tren masa depan dan baik juga untuk lingkungan.
A|压力大不大？|Yālì dà bu dà?|Tekanannya besar?
B|当然大。不过，我慢慢学会了承受压力，也学会了平衡工作和生活。|Dāngrán dà. Búguò, wǒ mànmàn xuéhuì le chéngshòu yālì, yě xuéhuì le pínghéng gōngzuò hé shēnghuó.|Tentu. Tetapi perlahan saya belajar menanggung tekanan dan menyeimbangkan kerja dengan kehidupan.
A|您觉得一个好领导应该具备什么？|Nín juéde yí ge hǎo lǐngdǎo yīnggāi jùbèi shénme?|Menurut Anda, pemimpin yang baik harus punya apa?
B|不能只看自己的利益。此外，还要不断改进自己。|Bù néng zhǐ kàn zìjǐ de lìyì. Cǐwài, hái yào búduàn gǎijìn zìjǐ.|Tidak boleh hanya melihat kepentingan sendiri. Selain itu, harus terus memperbaiki diri.
A|谢谢您！您的话很有价值。|Xièxie nín! Nín de huà hěn yǒu jiàzhí.|Terima kasih! Kata-kata Anda sangat berharga.` }
    ],
    reading: { title: '云南的咖啡', id: 'Kopi dari Yunnan', lines: `
说到云南，人们常常先想到茶。其实，中国百分之九十以上的咖啡也来自云南。|Shuōdào Yúnnán, rénmen chángcháng xiān xiǎngdào chá. Qíshí, Zhōngguó bǎi fēnzhī jiǔshí yǐshàng de kāfēi yě láizì Yúnnán.|Mendengar Yunnan, orang biasanya teringat teh. Padahal lebih dari sembilan puluh persen kopi Tiongkok juga berasal dari Yunnan.
一百多年前，那儿就有人种咖啡了，可是很长时间里，很少有人知道它的价值。|Yìbǎi duō nián qián, nàr jiù yǒu rén zhòng kāfēi le, kěshì hěn cháng shíjiān li, hěn shǎo yǒu rén zhīdào tā de jiàzhí.|Lebih dari seratus tahun lalu sudah ada yang menanam kopi di sana, tetapi lama sekali jarang ada yang tahu nilainya.
云南的咖啡主要分布在南部和西部的山里，那儿的气候对咖啡生长很有利。|Yúnnán de kāfēi zhǔyào fēnbù zài nánbù hé xībù de shān li, nàr de qìhòu duì kāfēi shēngzhǎng hěn yǒulì.|Kopi Yunnan terutama tersebar di pegunungan selatan dan barat, iklimnya cocok untuk kopi.
以前，农民只卖原料，价格很低，收入也不稳定。|Yǐqián, nóngmín zhǐ mài yuánliào, jiàgé hěn dī, shōurù yě bù wěndìng.|Dulu petani hanya menjual bahan mentah, harganya rendah dan penghasilannya tidak stabil.
后来，专家帮助他们改进技术，咖啡的质量越来越好。|Hòulái, zhuānjiā bāngzhù tāmen gǎijìn jìshù, kāfēi de zhìliàng yuè lái yuè hǎo.|Kemudian para ahli membantu menyempurnakan teknik mereka, dan mutu kopinya makin baik.
年轻人喜欢喝咖啡，这种趋势也促进了市场的扩大。|Niánqīng rén xǐhuan hē kāfēi, zhè zhǒng qūshì yě cùjìn le shìchǎng de kuòdà.|Anak muda suka minum kopi, dan tren ini ikut memperluas pasar.
现在，有些地方还开发了咖啡旅游：游客可以自己摘咖啡果，喝新鲜的咖啡。|Xiànzài, yǒuxiē dìfang hái kāifā le kāfēi lǚyóu: yóukè kěyǐ zìjǐ zhāi kāfēi guǒ, hē xīnxiān de kāfēi.|Kini beberapa tempat juga mengembangkan wisata kopi: wisatawan bisa memetik buah kopi sendiri dan minum kopi segar.
这样，不但改善了农民的生活，也让更多的人认识了云南咖啡。|Zhèyàng, búdàn gǎishàn le nóngmín de shēnghuó, yě ràng gèng duō de rén rènshi le Yúnnán kāfēi.|Dengan begitu, hidup petani membaik dan makin banyak orang mengenal kopi Yunnan.`,
      qs: [
        ['中国的咖啡大部分来自哪儿？', '云南', '北京', '外国', '海南', 'Teks: 百分之九十以上的咖啡也来自云南.'],
        ['以前农民的收入为什么不稳定？', '只卖原料，价格低', '不会种咖啡', '天气太冷', '没有市场', 'Teks: 农民只卖原料，价格很低，收入也不稳定.'],
        ['是谁帮助农民改进技术的？', '专家', '游客', '年轻人', '外国老板', 'Teks: 专家帮助他们改进技术.'],
        ['游客在那儿可以做什么？', '自己摘咖啡果', '买土地', '学做茶', '住在工厂里', 'Teks: 游客可以自己摘咖啡果.']
      ] },
    note: `<p>Yunnan menghasilkan sekitar 97–98 persen kopi Tiongkok (data 2025, berbeda sedikit menurut sumber). Daerah utamanya antara lain Pu'er (普洱), yang juga terkenal dengan tehnya.</p>
<p>Jangan tertukar: <b>形势</b> (xíngshì) situasi dan <b>形式</b> (xíngshì) bentuk berbunyi sama; <b>促进</b> diikuti hal, <b>促使</b> diikuti orang.</p>`
  }
);
