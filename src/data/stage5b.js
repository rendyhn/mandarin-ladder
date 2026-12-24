/* Tahap 5, part 2: lessons 5-11 … 5-20. Same format as stage5.js. */
S5.push(
  {
    id: '5-11', title: 'Isi hati', zh: '她忍不住流泪了',
    goals: ['Mengungkapkan perasaan yang halus dan rumit', 'Memakai kata seru 哈, 哎, 唉 dan 嗯', 'Memakai 忍不住 dan …得不得了'],
    words: `
情绪|qíngxù|emosi, suasana hati|5
感受|gǎnshòu|perasaan; merasakan|5
感激|gǎnjī|sangat berterima kasih|5|🙏
寂寞|jìmò|kesepian|5
惭愧|cánkuì|malu (merasa bersalah)|5
委屈|wěiqu|merasa diperlakukan tidak adil|5|🥺
遗憾|yíhàn|menyesal, sangat disayangkan|5
慌张|huāngzhāng|panik|5
不安|bù'ān|gelisah|5
恨|hèn|membenci|5
哈|hā|(suara tawa) ha|5|😆
哎|āi|hei, eh (kata seru)|5
唉|ài|hah (menghela napas)|5|😮‍💨
嗯|ǹg|hm, ya (mengiyakan)|5
发愁|fā chóu|risau, cemas|5|😟
不耐烦|bú nàifán|tidak sabar, kesal|5|🙄
自豪|zìháo|bangga|5
吓|xià|menakuti; terkejut takut|5|😱
可怕|kěpà|menakutkan|5|👻
痛快|tòngkuai|lega, puas|5
沉默|chénmò|diam, membisu|5|🤐
流泪|liú lèi|meneteskan air mata|5|😢
发抖|fādǒu|gemetar|5|🥶
忍不住|rěnbuzhù|tidak tahan untuk tidak …|5
平静|píngjìng|tenang|5|😌
不得了|bùdéliǎo|luar biasa; gawat|5`,
    grammar: [
      { t: 'Tidak tahan untuk tidak …: 忍不住', zh: '忍不住', p: '<span class="pattern">忍不住 + kata kerja</span>. Berbeda dengan 受不了 (tidak tahan terhadap sesuatu), 忍不住 berarti sesuatu itu akhirnya <b>dilakukan</b>.',
        ex: `听到这个消息，她忍不住流泪了。|Tīngdào zhège xiāoxi, tā rěnbuzhù liú lèi le.|Mendengar kabar itu, dia tidak tahan dan meneteskan air mata.
这个笑话太有趣了，我忍不住笑了出来。|Zhège xiàohua tài yǒuqù le, wǒ rěnbuzhù xiào le chūlai.|Leluconnya terlalu lucu, saya tidak tahan untuk tidak tertawa.` },
      { t: 'Luar biasa …: …得不得了', zh: '……得不得了', p: 'Derajat yang sangat tinggi, bergaya lisan. Berdiri sendiri, <b>不得了</b> = “gawat!”.',
        ex: `听说要去旅行，孩子们高兴得不得了。|Tīngshuō yào qù lǚxíng, háizimen gāoxìng de bùdéliǎo.|Mendengar akan bepergian, anak-anak senang luar biasa.
今天热得不得了。|Jīntiān rè de bùdéliǎo.|Hari ini panasnya bukan main.` },
      { t: 'Kata seru: 哈, 哎, 唉, 嗯', zh: '叹词', p: '<b>哈(哈)</b> tawa; <b>哎</b> memanggil atau heran; <b>唉</b> keluhan; <b>嗯</b> mengiyakan (nadanya turun; kalau naik = “hm?”).',
        ex: `哈哈，我赢了！|Hāhā, wǒ yíng le!|Haha, aku menang!
哎，你怎么在这儿？|Āi, nǐ zěnme zài zhèr?|Eh, kok kamu di sini?
唉，又没考好。|Ài, yòu méi kǎohǎo.|Hah, ujiannya jelek lagi.
嗯，我知道了。|Ǹg, wǒ zhīdào le.|Hm, saya mengerti.` },
      { t: 'Risau karena, bangga atas: 为 … 发愁 / 自豪', zh: '为……发愁', p: '<span class="pattern">为 + sebab + 发愁 / 自豪 / 难过</span>.',
        ex: `他正在为找工作发愁。|Tā zhèngzài wèi zhǎo gōngzuò fā chóu.|Dia sedang risau soal mencari pekerjaan.
父母为你自豪。|Fùmǔ wèi nǐ zìháo.|Orang tuamu bangga padamu.` },
      { t: 'Kata yang mirip: 感激 / 感谢, 感受 / 感觉, 遗憾 / 可惜', zh: '近义词', p: '<b>感激</b> lebih dalam daripada 感谢 dan ada di hati. <b>感受</b> = perasaan dari pengalaman. <b>遗憾</b> = penyesalan yang lebih resmi dan pribadi.',
        ex: `我非常感激老师对我的帮助。|Wǒ fēicháng gǎnjī lǎoshī duì wǒ de bāngzhù.|Saya sangat berterima kasih atas bantuan guru.
别把坏情绪带回家。|Bié bǎ huài qíngxù dàihuí jiā.|Jangan membawa emosi buruk ke rumah.
我不恨他，只是觉得很遗憾。|Wǒ bú hèn tā, zhǐshì juéde hěn yíhàn.|Saya tidak membencinya, hanya merasa sangat menyesalkan.
那个电影太可怕了，我一个晚上没睡好。|Nàge diànyǐng tài kěpà le, wǒ yí ge wǎnshang méi shuìhǎo.|Film itu menakutkan sekali, semalaman saya tidak bisa tidur nyenyak.` }
    ],
    dialogs: [
      { title: 'Curhat', lines: `
A|哎，你怎么一直沉默？心情不好吗？|Āi, nǐ zěnme yìzhí chénmò? Xīnqíng bù hǎo ma?|Eh, kenapa kamu diam terus? Suasana hatimu kurang baik?
B|唉，我觉得很委屈。经理批评我，可是那不是我的错误。|Ài, wǒ juéde hěn wěiqu. Jīnglǐ pīpíng wǒ, kěshì nà bú shì wǒ de cuòwù.|Hah, saya merasa diperlakukan tidak adil. Manajer mengkritik saya, padahal itu bukan kesalahan saya.
A|你跟他解释了吗？|Nǐ gēn tā jiěshì le ma?|Sudah kamu jelaskan kepadanya?
B|解释了，可是他很不耐烦，听都不听。|Jiěshì le, kěshì tā hěn bú nàifán, tīng dōu bù tīng.|Sudah, tetapi dia tidak sabar, sama sekali tidak mau mendengar.
A|难过就哭出来吧，哭完会痛快一点儿。|Nánguò jiù kū chūlai ba, kūwán huì tòngkuai yìdiǎnr.|Kalau sedih menangislah, setelah itu akan terasa lebih lega.
B|嗯，谢谢你。一个人在外面工作，有时候真寂寞。|Ǹg, xièxie nǐ. Yí ge rén zài wàimiàn gōngzuò, yǒu shíhou zhēn jìmò.|Hm, terima kasih. Bekerja sendirian jauh dari rumah kadang kesepian sekali.
A|别发愁！今天晚上我请你吃海鲜，怎么样？|Bié fā chóu! Jīntiān wǎnshang wǒ qǐng nǐ chī hǎixiān, zěnmeyàng?|Jangan risau! Malam ini saya traktir makanan laut, bagaimana?
B|哈哈，我现在平静多了！|Hāhā, wǒ xiànzài píngjìng duō le!|Haha, sekarang saya jauh lebih tenang!` }
    ],
    reading: { title: '门外的声音', id: 'Suara di luar pintu', lines: `
我刚到国外留学的时候，常常觉得寂寞和不安。|Wǒ gāng dào guówài liú xué de shíhou, chángcháng juéde jìmò hé bù'ān.|Waktu baru tiba untuk kuliah di luar negeri, saya sering merasa kesepian dan gelisah.
白天上课还好，可是一到晚上，我就特别想家。|Báitiān shàng kè hái hǎo, kěshì yí dào wǎnshang, wǒ jiù tèbié xiǎng jiā.|Siang hari saat kuliah masih lumayan, tetapi begitu malam saya sangat rindu rumah.
有一天，已经很晚了，忽然有人大声敲门，我吓得手都发抖了。|Yǒu yì tiān, yǐjīng hěn wǎn le, hūrán yǒu rén dàshēng qiāo mén, wǒ xià de shǒu dōu fādǒu le.|Suatu hari, sudah larut, tiba-tiba ada yang mengetuk pintu keras-keras; saya ketakutan sampai tangan gemetar.
我慌张地拿起手机，不知道该不该打电话给警察。|Wǒ huāngzhāng de náqǐ shǒujī, bù zhīdào gāi bu gāi dǎ diànhuà gěi jǐngchá.|Dengan panik saya mengambil ponsel, tidak tahu apakah harus menelepon polisi.
这时，门外的人说：“别怕，我住在隔壁！你的钥匙忘在门上了。”|Zhè shí, mén wài de rén shuō: "Bié pà, wǒ zhù zài gébì! Nǐ de yàoshi wàng zài mén shang le."|Saat itu orang di luar berkata: “Jangan takut, saya tinggal di sebelah! Kuncimu tertinggal di pintu.”
打开门一看，是一位老奶奶，她拿着我的钥匙，微笑着看着我。|Dǎkāi mén yí kàn, shì yí wèi lǎo nǎinai, tā ná zhe wǒ de yàoshi, wēixiào zhe kàn zhe wǒ.|Ketika pintu saya buka, ternyata seorang nenek memegang kunci saya dan menatap saya sambil tersenyum.
我又惭愧又感激，忍不住流泪了。|Wǒ yòu cánkuì yòu gǎnjī, rěnbuzhù liú lèi le.|Saya merasa malu sekaligus sangat berterima kasih, dan tidak tahan meneteskan air mata.
她没有多问，只是给了我一个拥抱，说：“孩子，以后有事就来找我。”|Tā méiyǒu duō wèn, zhǐshì gěi le wǒ yí ge yōngbào, shuō: "Háizi, yǐhòu yǒu shì jiù lái zhǎo wǒ."|Dia tidak banyak bertanya, hanya memeluk saya dan berkata: “Nak, lain kali kalau ada apa-apa, carilah saya.”
那种感受，我一辈子也忘不了。|Nà zhǒng gǎnshòu, wǒ yíbèizi yě wàngbuliǎo.|Perasaan itu tidak akan saya lupakan seumur hidup.`,
      qs: [
        ['“我”刚到国外的时候怎么样？', '寂寞、不安', '高兴、激动', '自豪、满意', '平静、放松', 'Teks: 常常觉得寂寞和不安.'],
        ['为什么有人敲门？', '“我”忘了拿钥匙', '“我”的声音太大', '警察来了', '她要借东西', 'Teks: 你的钥匙忘在门上了.'],
        ['敲门的人是谁？', '住在隔壁的老奶奶', '“我”的同学', '一位警察', '“我”的老师', 'Teks: 我住在隔壁！… 是一位老奶奶.'],
        ['“我”为什么流泪了？', '又惭愧又感激', '非常害怕', '钥匙丢了', '被人批评了', 'Teks: 我又惭愧又感激，忍不住流泪了.']
      ] },
    note: `<p><b>吓了一跳</b> (xià le yí tiào) = kaget sampai terlonjak, sangat sering dipakai: 你吓了我一跳！ <b>想家</b> = rindu rumah.</p>
<p>Dalam soal menyimak, kata seru memberi petunjuk sikap pembicara: <b>唉</b> menandakan kecewa atau pasrah, <b>哎呀</b> (āiyā) kaget atau menyesal, <b>嗯</b> setuju. Pertanyaannya sering berbunyi: 说话人是什么语气？</p>`
  },
  {
    id: '5-12', title: 'Pergaulan', zh: '与其生气，不如好好儿沟通',
    goals: ['Bicara tentang hubungan antarmanusia dan konflik', 'Memilih antara dua hal: 宁可…也不…, 与其…不如…', 'Membedakan 夸, 称赞 dan 赞美'],
    words: `
伙伴|huǒbàn|rekan, teman seperjalanan|5|👫
交往|jiāowǎng|bergaul, berhubungan|5
打交道|dǎ jiāodao|berurusan (dengan orang)|5
沟通|gōutōng|berkomunikasi, saling memahami|5|💬
信任|xìnrèn|memercayai; kepercayaan|5
佩服|pèifú|mengagumi, salut|5
夸|kuā|memuji (percakapan)|5
称赞|chēngzàn|memuji|5
赞美|zànměi|memuji, memuliakan|5
抱怨|bàoyuàn|mengeluh|5
责备|zébèi|menyalahkan, menegur|5
讽刺|fěngcì|menyindir|5
不如|bùrú|lebih baik …; tidak sebaik|5
看不起|kànbuqǐ|meremehkan, memandang rendah|5
无所谓|wúsuǒwèi|tidak masalah, tidak peduli|5|🤷
安慰|ānwèi|menghibur|5
伤害|shānghài|menyakiti, melukai|5
对待|duìdài|memperlakukan|5
胡说|húshuō|omong kosong; mengada-ada|5
矛盾|máodùn|konflik; bertentangan|5
借口|jièkǒu|alasan, dalih|5
假装|jiǎzhuāng|berpura-pura|5
陌生|mòshēng|asing, tidak dikenal|5
说服|shuōfú|meyakinkan, membujuk|5
宁可|nìngkě|lebih rela|5
与其|yǔqí|daripada|5`,
    grammar: [
      { t: 'Lebih rela … daripada …: 宁可 … 也不/也要 …', zh: '宁可……也……', p: 'Memilih yang kurang enak supaya terhindar dari yang lebih buruk (<b>也不</b>), atau demi mencapai sesuatu (<b>也要</b>).',
        ex: `我宁可一个人，也不跟看不起我的人交往。|Wǒ nìngkě yí ge rén, yě bù gēn kànbuqǐ wǒ de rén jiāowǎng.|Saya lebih rela sendirian daripada bergaul dengan orang yang meremehkan saya.
他宁可自己累一点儿，也要帮助伙伴。|Tā nìngkě zìjǐ lèi yìdiǎnr, yě yào bāngzhù huǒbàn.|Dia rela sedikit lebih capek demi membantu rekannya.` },
      { t: 'Daripada … lebih baik …: 与其 … 不如 …', zh: '与其……不如……', p: 'Yang dipilih ada <b>setelah 不如</b>. Tanpa 与其, <span class="pattern">A 不如 B</span> = A tidak sebaik B.',
        ex: `与其抱怨，不如自己想办法。|Yǔqí bàoyuàn, bùrú zìjǐ xiǎng bànfǎ.|Daripada mengeluh, lebih baik mencari jalan sendiri.
我的汉语不如他流利。|Wǒ de Hànyǔ bùrú tā liúlì.|Bahasa Mandarin saya tidak selancar dia.` },
      { t: 'Memuji: 夸, 称赞, 赞美', zh: '夸 · 称赞 · 赞美', p: '<b>夸</b> lisan (sering kepada anak). <b>称赞</b> netral. <b>赞美</b> puitis: untuk keindahan, cinta, alam.',
        ex: `老师夸他字写得漂亮。|Lǎoshī kuā tā zì xiě de piàoliang.|Guru memuji tulisannya bagus.
大家都称赞她很勇敢。|Dàjiā dōu chēngzàn tā hěn yǒnggǎn.|Semua orang memuji keberaniannya.
很多小说赞美爱情。|Hěn duō xiǎoshuō zànměi àiqíng.|Banyak novel memuliakan cinta.` },
      { t: 'Kata-kata yang menyakiti: 责备, 讽刺, 伤害', zh: '责备 · 讽刺 · 伤害', p: '<b>责备</b> = menegur karena kesalahan; <b>讽刺</b> = menyindir; <b>伤害</b> = melukai perasaan atau badan.',
        ex: `别责备他了，他已经很难过了。|Bié zébèi tā le, tā yǐjīng hěn nánguò le.|Jangan menyalahkannya lagi, dia sudah sangat sedih.
你的话伤害了她。|Nǐ de huà shānghài le tā.|Ucapanmu menyakitinya.` },
      { t: 'Berhubungan dengan orang: 跟 … 打交道, 对待 …, 说服 …', zh: '打交道 · 对待 · 说服', p: '<b>跟</b> + orang + 打交道/交往/沟通; <b>对待</b> dan <b>说服</b> langsung diikuti orang.',
        ex: `我的工作是每天跟顾客打交道。|Wǒ de gōngzuò shì měi tiān gēn gùkè dǎ jiāodao.|Pekerjaan saya setiap hari berurusan dengan pelanggan.
他对待朋友非常诚恳。|Tā duìdài péngyou fēicháng chéngkěn.|Dia memperlakukan teman dengan sangat tulus.
我用了一个星期才说服爸爸。|Wǒ yòng le yí ge xīngqī cái shuōfú bàba.|Saya butuh seminggu untuk meyakinkan ayah.` }
    ],
    dialogs: [
      { title: 'Ada masalah dengan teman', lines: `
A|你跟小李有什么矛盾吗？|Nǐ gēn Xiǎo Lǐ yǒu shénme máodùn ma?|Kamu ada masalah dengan Xiao Li?
B|唉，他在别人面前讽刺我，说我什么都不会。|Ài, tā zài biérén miànqián fěngcì wǒ, shuō wǒ shénme dōu bú huì.|Hah, dia menyindir saya di depan orang, katanya saya tidak bisa apa-apa.
A|别听他胡说！大家都很佩服你。|Bié tīng tā húshuō! Dàjiā dōu hěn pèifú nǐ.|Jangan dengarkan omong kosongnya! Semua orang salut padamu.
B|谢谢你安慰我。别人怎么说我无所谓，可是他是我最信任的伙伴。|Xièxie nǐ ānwèi wǒ. Biérén zěnme shuō wǒ wúsuǒwèi, kěshì tā shì wǒ zuì xìnrèn de huǒbàn.|Terima kasih sudah menghibur. Kata orang lain saya tidak peduli, tetapi dia rekan yang paling saya percaya.
A|那你们更应该好好儿沟通。与其一个人生气，不如直接问他。|Nà nǐmen gèng yīnggāi hǎohāor gōutōng. Yǔqí yí ge rén shēng qì, bùrú zhíjiē wèn tā.|Kalau begitu kalian justru harus bicara baik-baik. Daripada marah sendirian, lebih baik langsung tanya dia.
B|我给他打过电话，他总是找借口，说太忙。|Wǒ gěi tā dǎ guo diànhuà, tā zǒngshì zhǎo jièkǒu, shuō tài máng.|Saya pernah meneleponnya, dia selalu cari alasan, katanya sibuk.
A|见面的时候别假装没事，把你的感受告诉他。|Jiàn miàn de shíhou bié jiǎzhuāng méi shì, bǎ nǐ de gǎnshòu gàosu tā.|Waktu bertemu jangan pura-pura tidak ada apa-apa, sampaikan perasaanmu.
B|好，你说服我了。我明天就去找他。|Hǎo, nǐ shuōfú wǒ le. Wǒ míngtiān jiù qù zhǎo tā.|Baik, kamu berhasil meyakinkan saya. Besok saya temui dia.` }
    ],
    reading: { title: '两个伙伴和一只熊', id: 'Dua sahabat dan seekor beruang', lines: `
两个伙伴一起去爬山，他们说好了：“不管遇到什么危险，都要互相帮助。”|Liǎng ge huǒbàn yìqǐ qù pá shān, tāmen shuōhǎo le: "Bùguǎn yùdào shénme wēixiǎn, dōu yào hùxiāng bāngzhù."|Dua sahabat mendaki gunung bersama, mereka sepakat: “Bahaya apa pun yang datang, kita harus saling membantu.”
走着走着，忽然，一只大熊从树后面走了出来。|Zǒu zhe zǒu zhe, hūrán, yì zhī dà xióng cóng shù hòumiàn zǒu le chūlai.|Sedang berjalan, tiba-tiba seekor beruang besar muncul dari balik pohon.
其中一个人立即爬到了树上，把朋友忘得干干净净。|Qízhōng yí ge rén lìjí pádào le shù shang, bǎ péngyou wàng de gāngānjìngjìng.|Salah satu dari mereka segera memanjat pohon dan sama sekali melupakan temannya.
另一个人来不及跑，只好躺在地上，假装死了。|Lìng yí ge rén láibují pǎo, zhǐhǎo tǎng zài dìshang, jiǎzhuāng sǐ le.|Yang satu lagi tidak sempat lari, terpaksa berbaring di tanah dan pura-pura mati.
熊走过来，在他的耳朵旁边停了一会儿，就离开了。|Xióng zǒu guòlai, zài tā de ěrduo pángbiān tíng le yíhuìr, jiù líkāi le.|Beruang itu mendekat, berhenti sebentar di dekat telinganya, lalu pergi.
树上的人下来以后，笑着问：“刚才熊跟你说了什么？”|Shù shang de rén xiàlai yǐhòu, xiào zhe wèn: "Gāngcái xióng gēn nǐ shuō le shénme?"|Setelah turun, yang di pohon bertanya sambil tertawa: “Tadi beruang itu bilang apa kepadamu?”
那个人平静地回答：“它说，宁可跟陌生人交往，也不要信任遇到危险就扔下你的朋友。”|Nàge rén píngjìng de huídá: "Tā shuō, nìngkě gēn mòshēng rén jiāowǎng, yě bú yào xìnrèn yùdào wēixiǎn jiù rēngxià nǐ de péngyou."|Dengan tenang dia menjawab: “Katanya, lebih baik bergaul dengan orang asing daripada memercayai teman yang meninggalkanmu saat ada bahaya.”
树上下来的那个人听了，惭愧得说不出话来。|Shù shang xiàlai de nàge rén tīng le, cánkuì de shuōbuchū huà lái.|Mendengar itu, orang yang turun dari pohon begitu malu sampai tidak bisa berkata-kata.`,
      qs: [
        ['熊出现以后，第一个人做了什么？', '爬到了树上', '帮助朋友', '假装死了', '大声喊人', 'Teks: 其中一个人立即爬到了树上.'],
        ['第二个人为什么躺在地上？', '来不及跑，假装死了', '太累了', '受伤了', '不知道有熊', 'Teks: 另一个人来不及跑，只好躺在地上，假装死了.'],
        ['第二个人觉得第一个人怎么样？', '不能信任', '很勇敢', '很老实', '值得佩服', 'Teks: 也不要信任遇到危险就扔下你的朋友.'],
        ['第一个人最后觉得怎么样？', '很惭愧', '很自豪', '很委屈', '无所谓', 'Teks: 惭愧得说不出话来.']
      ] },
    note: `<p>Bacaan ini berasal dari <b>fabel Aesop</b>. Peribahasa Tionghoa yang senada: <b>路遥知马力，日久见人心</b> (lù yáo zhī mǎlì, rì jiǔ jiàn rénxīn), “jarak jauh menguji tenaga kuda, waktu yang lama memperlihatkan hati orang”.</p>
<p><b>不如 punya dua pemakaian:</b> membandingkan (我不如他 = saya kalah dari dia) dan memberi usul (不如明天去吧 = lebih baik besok saja). <b>熊</b> (xióng) = beruang, sama dengan hanzi di 熊猫.</p>`
  },
  {
    id: '5-13', title: 'Kalender dan zaman', zh: '六百年的故宫',
    goals: ['Menyebut tanggal, periode dan zaman dengan tepat', 'Bercerita tentang sejarah sebuah tempat', 'Memakai 曾经, 以来, 至今 dan 从此'],
    words: `
目前|mùqián|saat ini|5
如今|rújīn|kini, sekarang ini|5
曾经|céngjīng|pernah, dahulu|5
最初|zuìchū|mula-mula|5
以来|yǐlái|sejak … sampai sekarang|5
至今|zhìjīn|sampai sekarang|5
日期|rìqī|tanggal|5|📅
日历|rìlì|kalender|5|🗓️
日子|rìzi|hari; kehidupan|5
中旬|zhōngxún|pertengahan bulan (tgl 11–20)|5
傍晚|bàngwǎn|senja, petang|5|🌆
夜|yè|malam|5|🌙
时刻|shíkè|saat, momen|5
时期|shíqī|periode|5
年代|niándài|dekade, era|5
年纪|niánjì|usia (orang)|5
时代|shídài|zaman|5
阶段|jiēduàn|tahap, fase|5
公元|gōngyuán|Masehi|5
期间|qījiān|selama (jangka waktu)|5
平常|píngcháng|biasanya; biasa|5
度过|dùguò|melewatkan, melalui (waktu)|5
未来|wèilái|masa depan|5|🔮
悠久|yōujiǔ|(sejarah) panjang, lama|5
从此|cóngcǐ|sejak saat itu|5
转变|zhuǎnbiàn|berubah; peralihan|5`,
    grammar: [
      { t: 'Pernah, dahulu: 曾经 vs 已经', zh: '曾经', p: '<b>曾经</b> + V <b>过</b>: hal yang sudah berakhir. <b>已经</b> + … 了: hal yang masih berlaku atau baru selesai.',
        ex: `我曾经在上海住过三年。|Wǒ céngjīng zài Shànghǎi zhù guo sān nián.|Saya pernah tinggal di Shanghai tiga tahun (sekarang tidak lagi).
这儿曾经是一个小学校。|Zhèr céngjīng shì yí ge xiǎo xuéxiào.|Dahulu di sini ada sebuah sekolah kecil.` },
      { t: 'Sejak, sampai sekarang: … 以来 · 至今', zh: '以来 · 至今', p: '<span class="pattern">(自从) + titik waktu/lama + 以来</span>. <b>至今</b> diletakkan sebelum kata kerja atau setelah titik awal.',
        ex: `今年以来，我们的顾客增加了一倍。|Jīnnián yǐlái, wǒmen de gùkè zēngjiā le yí bèi.|Sejak awal tahun ini, pelanggan kami menjadi dua kali lipat.
他离开以后，至今没有消息。|Tā líkāi yǐhòu, zhìjīn méiyǒu xiāoxi.|Sejak dia pergi, sampai sekarang tidak ada kabar.` },
      { t: 'Sejak saat itu: 从此', zh: '从此', p: 'Di awal anak kalimat kedua, setelah suatu peristiwa yang mengubah keadaan.',
        ex: `那次见面以后，他们从此成了好朋友。|Nà cì jiàn miàn yǐhòu, tāmen cóngcǐ chéng le hǎo péngyou.|Setelah pertemuan itu, sejak saat itu mereka menjadi sahabat.
他病了一场，从此不再抽烟了。|Tā bìng le yì cháng, cóngcǐ bú zài chōu yān le.|Dia sempat sakit, dan sejak saat itu tidak merokok lagi.` },
      { t: 'Kata untuk jangka waktu', zh: '时代 · 时期 · 年代 · 阶段 · 期间 · 时刻', p: '<b>时代</b> zaman besar; <b>时期</b> periode tertentu; <b>年代</b> dekade; <b>阶段</b> tahap suatu proses; <b>期间</b> selama; <b>时刻</b> momen.',
        ex: `上个世纪八十年代，手机还非常少。|Shàng ge shìjì bāshí niándài, shǒujī hái fēicháng shǎo.|Pada tahun 1980-an ponsel masih sangat jarang.
现在是网上购物的时代。|Xiànzài shì wǎngshàng gòuwù de shídài.|Sekarang zaman belanja daring.
学习语言的第一个阶段是多听。|Xuéxí yǔyán de dì yī ge jiēduàn shì duō tīng.|Tahap pertama belajar bahasa adalah banyak mendengar.
最激动的时刻到了！|Zuì jīdòng de shíkè dào le!|Saat yang paling mendebarkan tiba!` },
      { t: 'Dulu, kini, nanti: 最初, 目前, 如今, 未来', zh: '最初 · 目前 · 如今 · 未来', p: '<b>目前</b> = pada saat ini (sementara). <b>如今</b> = kini, dibandingkan dengan dulu.',
        ex: `最初他不同意，后来改变了主意。|Zuìchū tā bù tóngyì, hòulái gǎibiàn le zhǔyi.|Mula-mula dia tidak setuju, kemudian berubah pikiran.
目前我们还没有决定。|Mùqián wǒmen hái méiyǒu juédìng.|Saat ini kami belum memutuskan.
没有人知道未来会发生什么。|Méiyǒu rén zhīdào wèilái huì fāshēng shénme.|Tidak ada yang tahu apa yang akan terjadi di masa depan.` }
    ],
    dialogs: [
      { title: 'Menentukan tanggal', lines: `
A|你看看日历，咱们哪天去北京？|Nǐ kànkan rìlì, zánmen nǎ tiān qù Běijīng?|Coba lihat kalender, hari apa kita ke Beijing?
B|这个月中旬怎么样？放假期间人太多了。|Zhège yuè zhōngxún zěnmeyàng? Fàng jià qījiān rén tài duō le.|Bagaimana kalau pertengahan bulan ini? Selama liburan terlalu ramai.
A|行，那就十五号吧。|Xíng, nà jiù shíwǔ hào ba.|Oke, tanggal lima belas saja.
B|平常那儿冷不冷？|Píngcháng nàr lěng bu lěng?|Biasanya di sana dingin tidak?
A|白天还好，傍晚很凉快，夜里有点儿冷。|Báitiān hái hǎo, bàngwǎn hěn liángkuai, yè li yǒudiǎnr lěng.|Siang lumayan, petang sejuk, malam agak dingin.
B|你曾经在北京上过学，是吧？|Nǐ céngjīng zài Běijīng shàng guo xué, shì ba?|Kamu pernah kuliah di Beijing, kan?
A|对，我在那儿度过了四年，那段日子真让人怀念！|Duì, wǒ zài nàr dùguò le sì nián, nà duàn rìzi zhēn ràng rén huáiniàn!|Iya, saya melewatkan empat tahun di sana, masa-masa itu sungguh membuat rindu!
B|那你给我们当导游吧！|Nà nǐ gěi wǒmen dāng dǎoyóu ba!|Kalau begitu kamu jadi pemandu kami ya!
A|没问题！我今天就把机票的日期告诉你。|Méi wèntí! Wǒ jīntiān jiù bǎ jīpiào de rìqī gàosu nǐ.|Tidak masalah! Hari ini juga saya beri tahu tanggal tiket pesawatnya.` }
    ],
    reading: { title: '故宫', id: 'Kota Terlarang', lines: `
在北京城的中间，有一个世界著名的地方，叫故宫。|Zài Běijīng chéng de zhōngjiān, yǒu yí ge shìjiè zhùmíng de dìfang, jiào Gùgōng.|Di tengah kota Beijing ada tempat yang terkenal di dunia, namanya Kota Terlarang.
它是公元一四二〇年完成的，至今已经有六百多年的历史了。|Tā shì gōngyuán yī sì èr líng nián wánchéng de, zhìjīn yǐjīng yǒu liùbǎi duō nián de lìshǐ le.|Tempat ini selesai pada tahun 1420 Masehi, sampai sekarang sudah bersejarah lebih dari enam ratus tahun.
明朝和清朝时期，一共有二十四位皇帝曾经在这里生活。|Míngcháo hé Qīngcháo shíqī, yígòng yǒu èrshísì wèi huángdì céngjīng zài zhèlǐ shēnghuó.|Pada masa Dinasti Ming dan Qing, total dua puluh empat kaisar pernah hidup di sini.
在那个时代，一般人是不能走进去的。|Zài nàge shídài, yìbān rén shì bù néng zǒu jìnqu de.|Pada zaman itu orang biasa tidak boleh masuk.
一九二五年，这里发生了一个很大的转变：故宫第一次打开了大门，人人都可以买票参观。|Yī jiǔ èr wǔ nián, zhèlǐ fāshēng le yí ge hěn dà de zhuǎnbiàn: Gùgōng dì yī cì dǎkāi le dàmén, rénrén dōu kěyǐ mǎi piào cānguān.|Pada 1925 terjadi perubahan besar: Kota Terlarang membuka gerbangnya untuk pertama kali, semua orang boleh membeli tiket dan berkunjung.
从此，皇帝的家成了大家学习历史的地方。|Cóngcǐ, huángdì de jiā chéng le dàjiā xuéxí lìshǐ de dìfang.|Sejak saat itu, rumah kaisar menjadi tempat semua orang belajar sejarah.
如今，来参观的人非常多，放假期间要提前很多天买票。|Rújīn, lái cānguān de rén fēicháng duō, fàng jià qījiān yào tíqián hěn duō tiān mǎi piào.|Kini pengunjungnya sangat banyak; selama liburan tiket harus dibeli jauh-jauh hari.
傍晚，站在旁边的小山上往下看，故宫格外美丽。|Bàngwǎn, zhàn zài pángbiān de xiǎo shān shang wǎng xià kàn, Gùgōng géwài měilì.|Pada waktu senja, dilihat dari bukit kecil di sebelahnya, Kota Terlarang tampak luar biasa indah.
不管年纪大小，来到这里的人都能感受到历史的悠久。|Bùguǎn niánjì dàxiǎo, láidào zhèlǐ de rén dōu néng gǎnshòu dào lìshǐ de yōujiǔ.|Tua maupun muda, siapa pun yang datang bisa merasakan panjangnya sejarah.`,
      qs: [
        ['故宫有多少年的历史了？', '六百多年', '一百多年', '二十四年', '一千四百多年', 'Teks: 至今已经有六百多年的历史了.'],
        ['一九二五年以前，谁可以住在故宫？', '皇帝', '一般人', '学生', '外国人', 'Teks: 二十四位皇帝曾经在这里生活…一般人是不能走进去的.'],
        ['一九二五年发生了什么？', '故宫打开了大门', '故宫完成了', '来了新的皇帝', '票不要钱了', 'Teks: 故宫第一次打开了大门，人人都可以买票参观.'],
        ['放假期间去故宫要注意什么？', '提前买票', '傍晚再去', '带日历', '爬旁边的山', 'Teks: 放假期间要提前很多天买票.']
      ] },
    note: `<p>Sebulan dibagi menjadi <b>上旬</b> (tgl 1–10), <b>中旬</b> (11–20) dan <b>下旬</b> (21–akhir). Sebelum Masehi disebut <b>公元前</b>: 公元前二二一年 (221 SM), tahun Qin Shi Huang mempersatukan Tiongkok.</p>
<p><b>年代</b> hanya untuk dekade atau era (九十年代), <b>年纪</b> untuk usia orang. Menanyakan usia orang tua dengan sopan: <b>您多大年纪了？</b> <b>皇帝</b> (huángdì) = kaisar.</p>`
  },
  {
    id: '5-14', title: 'Mengejar waktu', zh: '抓紧时间，别耽误了！',
    goals: ['Mengatur jadwal dan menyatakan kemendesakan', 'Membedakan 逐渐, 逐步, 陆续 dan 不断', 'Memakai 随时, 迟早, 再三 dan 一再'],
    words: `
立刻|lìkè|segera, langsung|5
赶快|gǎnkuài|cepat-cepat|5|🏃
匆忙|cōngmáng|terburu-buru|5
迅速|xùnsù|cepat, pesat|5|⚡
逐步|zhúbù|langkah demi langkah|5
逐渐|zhújiàn|berangsur-angsur|5
陆续|lùxù|satu demi satu, berturut-turut|5
不断|búduàn|terus-menerus|5
随时|suíshí|kapan saja|5
迟早|chízǎo|cepat atau lambat|5
持续|chíxù|berlangsung terus|5
抓紧|zhuājǐn|memanfaatkan (waktu) sebaik-baiknya|5
尽快|jǐnkuài|secepat mungkin|5
耽误|dānwu|menghambat, membuang waktu|5
延长|yáncháng|memperpanjang|5
缩短|suōduǎn|mempersingkat|5
轮流|lúnliú|bergiliran|5|🔄
再三|zàisān|berulang kali (menekankan)|5
一再|yízài|berkali-kali|5
依然|yīrán|masih, tetap|5
日程|rìchéng|jadwal, agenda|5|📆
空闲|kòngxián|waktu luang; senggang|5
通常|tōngcháng|biasanya|5
等待|děngdài|menunggu|5|⏳
往返|wǎngfǎn|pulang pergi|5|🔁
日常|rìcháng|sehari-hari|5`,
    grammar: [
      { t: 'Segera: 立刻, 赶快, 尽快, 迅速', zh: '立刻 · 赶快 · 尽快 · 迅速', p: '<b>立刻</b> = seketika. <b>赶快</b> menyuruh orang. <b>尽快</b> = secepat mungkin, tanpa waktu pasti. <b>迅速</b> kata sifat bergaya tulis.',
        ex: `听到消息，他立刻回了家。|Tīngdào xiāoxi, tā lìkè huí le jiā.|Mendengar kabar itu, dia langsung pulang.
赶快起床，要迟到了！|Gǎnkuài qǐ chuáng, yào chídào le!|Cepat bangun, nanti terlambat!
请尽快给我们回信。|Qǐng jǐnkuài gěi wǒmen huí xìn.|Mohon balas surat kami secepatnya.
这几年，那个城市发展得非常迅速。|Zhè jǐ nián, nàge chéngshì fāzhǎn de fēicháng xùnsù.|Beberapa tahun ini kota itu berkembang sangat pesat.` },
      { t: 'Perubahan bertahap: 逐渐, 逐步, 陆续, 不断', zh: '逐渐 · 逐步 · 陆续 · 不断', p: '<b>逐渐</b> = alami. <b>逐步</b> = direncanakan, selangkah demi selangkah. <b>陆续</b> = satu per satu, ada jeda. <b>不断</b> = tanpa henti.',
        ex: `天气逐渐暖和了。|Tiānqì zhújiàn nuǎnhuo le.|Cuaca berangsur-angsur hangat.
这些问题要逐步解决。|Zhèxiē wèntí yào zhúbù jiějué.|Masalah-masalah ini harus diselesaikan bertahap.
客人陆续到了。|Kèrén lùxù dào le.|Para tamu tiba satu demi satu.
技术在不断发展。|Jìshù zài búduàn fāzhǎn.|Teknologi terus berkembang.` },
      { t: 'Berulang kali: 再三 vs 一再', zh: '再三 · 一再', p: '<b>再三</b> = dengan sungguh-sungguh (提醒, 考虑, 感谢); boleh setelah kata kerja: 考虑再三. <b>一再</b> = berkali-kali terjadi, sering hal yang tidak baik.',
        ex: `妈妈再三提醒我别忘了带护照。|Māma zàisān tíxǐng wǒ bié wàng le dài hùzhào.|Ibu berulang kali mengingatkan saya jangan lupa membawa paspor.
他一再迟到，老师很生气。|Tā yízài chídào, lǎoshī hěn shēng qì.|Dia berkali-kali terlambat, guru marah.` },
      { t: 'Kapan saja; cepat atau lambat: 随时 · 迟早', zh: '随时 · 迟早', p: '<b>迟早</b> biasanya bersama 会 dan sering bernada peringatan.',
        ex: `有问题可以随时给我打电话。|Yǒu wèntí kěyǐ suíshí gěi wǒ dǎ diànhuà.|Kalau ada masalah, boleh telepon saya kapan saja.
你这么不注意身体，迟早会生病的。|Nǐ zhème bú zhùyì shēntǐ, chízǎo huì shēng bìng de.|Kalau tidak menjaga kesehatan begini, cepat atau lambat kamu akan sakit.` },
      { t: 'Memanjang dan memendek: 延长, 缩短, 持续, 耽误', zh: '延长 · 缩短 · 持续 · 耽误', p: '<span class="pattern">延长/缩短 + 了 + lama</span> = sebanyak; <span class="pattern">+ 到</span> = menjadi.',
        ex: `会议延长了半个小时。|Huìyì yáncháng le bàn ge xiǎoshí.|Rapat diperpanjang setengah jam.
大雨持续了三天。|Dà yǔ chíxù le sān tiān.|Hujan lebat berlangsung tiga hari.
别玩儿手机了，会耽误学习的。|Bié wánr shǒujī le, huì dānwu xuéxí de.|Jangan main ponsel terus, nanti belajarnya terganggu.` }
    ],
    dialogs: [
      { title: 'Jadwal yang padat', lines: `
A|你这个星期的日程怎么这么满？|Nǐ zhège xīngqī de rìchéng zěnme zhème mǎn?|Kenapa jadwalmu minggu ini penuh sekali?
B|是啊，明天要往返上海，后天还有两个会议。|Shì a, míngtiān yào wǎngfǎn Shànghǎi, hòutiān hái yǒu liǎng ge huìyì.|Iya, besok harus pulang pergi ke Shanghai, lusa ada dua rapat lagi.
A|你通常几点下班？|Nǐ tōngcháng jǐ diǎn xià bān?|Biasanya kamu pulang jam berapa?
B|以前六点，最近时间一再延长，连日常的锻炼都没时间了。|Yǐqián liù diǎn, zuìjìn shíjiān yízài yáncháng, lián rìcháng de duànliàn dōu méi shíjiān le.|Dulu jam enam, belakangan terus diperpanjang, sampai olahraga harian pun tidak sempat.
A|工作要抓紧，可是也别耽误了休息。|Gōngzuò yào zhuājǐn, kěshì yě bié dānwu le xiūxi.|Pekerjaan memang harus dikejar, tetapi jangan sampai mengganggu istirahat.
B|你说得对。我和同事已经开始轮流加班了。|Nǐ shuō de duì. Wǒ hé tóngshì yǐjīng kāishǐ lúnliú jiā bān le.|Kamu benar. Saya dan rekan sudah mulai lembur bergiliran.
A|有事随时找我。等你有空闲了，咱们去爬山吧。|Yǒu shì suíshí zhǎo wǒ. Děng nǐ yǒu kòngxián le, zánmen qù pá shān ba.|Kalau ada apa-apa hubungi saya kapan saja. Kalau kamu sudah senggang, ayo naik gunung.
B|好！出租车来了，我得赶快走了！|Hǎo! Chūzūchē lái le, wǒ děi gǎnkuài zǒu le!|Baik! Taksinya datang, saya harus cepat berangkat!` }
    ],
    reading: { title: '越来越快的火车', id: 'Kereta yang makin cepat', lines: `
三十年以前，从北京坐火车去上海，通常要十几个小时。|Sānshí nián yǐqián, cóng Běijīng zuò huǒchē qù Shànghǎi, tōngcháng yào shí jǐ ge xiǎoshí.|Tiga puluh tahun lalu, naik kereta dari Beijing ke Shanghai biasanya perlu belasan jam.
那时候，人们在车上吃饭、睡觉、聊天，等待是旅行的一部分。|Nà shíhou, rénmen zài chē shang chī fàn, shuìjiào, liáo tiān, děngdài shì lǚxíng de yí bùfen.|Waktu itu orang makan, tidur dan mengobrol di kereta; menunggu adalah bagian dari perjalanan.
后来，技术不断发展，火车的速度也逐步提高了。|Hòulái, jìshù búduàn fāzhǎn, huǒchē de sùdù yě zhúbù tígāo le.|Kemudian teknologi terus berkembang, kecepatan kereta pun naik bertahap.
二〇一一年，两个城市之间有了高铁，时间缩短到五个小时左右。|Èr líng yī yī nián, liǎng ge chéngshì zhījiān yǒu le gāotiě, shíjiān suōduǎn dào wǔ ge xiǎoshí zuǒyòu.|Pada 2011 ada kereta cepat di antara kedua kota itu, waktunya menjadi sekitar lima jam.
如今，最快的车只要四个多小时。|Rújīn, zuì kuài de chē zhǐ yào sì ge duō xiǎoshí.|Kini kereta tercepat hanya perlu empat jam lebih.
有的人早上去上海开会，晚上就回到北京，一天就能往返。|Yǒude rén zǎoshang qù Shànghǎi kāi huì, wǎnshang jiù huídào Běijīng, yì tiān jiù néng wǎngfǎn.|Ada yang paginya rapat di Shanghai dan malamnya sudah kembali ke Beijing, pulang pergi dalam sehari.
生活变快了，可是很多人依然觉得时间不够。|Shēnghuó biànkuài le, kěshì hěn duō rén yīrán juéde shíjiān bú gòu.|Hidup menjadi lebih cepat, tetapi banyak orang tetap merasa kekurangan waktu.
大家匆忙地上车，匆忙地下车，很少有空闲看看外面的景色。|Dàjiā cōngmáng de shàng chē, cōngmáng de xià chē, hěn shǎo yǒu kòngxián kànkan wàimiàn de jǐngsè.|Semua naik terburu-buru dan turun terburu-buru, jarang sempat melihat pemandangan di luar.
也许，我们需要的不只是更快的火车，还有慢下来的时间。|Yěxǔ, wǒmen xūyào de bù zhǐshì gèng kuài de huǒchē, hái yǒu màn xiàlai de shíjiān.|Mungkin yang kita perlukan bukan hanya kereta yang lebih cepat, tetapi juga waktu untuk melambat.`,
      qs: [
        ['三十年以前，从北京坐火车到上海要多长时间？', '十几个小时', '五个小时', '四个多小时', '两天', 'Teks: 通常要十几个小时.'],
        ['有了高铁以后，有什么变化？', '一天就能往返', '人们不坐飞机了', '票更便宜了', '人们更喜欢聊天', 'Teks: 一天就能往返.'],
        ['很多人现在依然觉得怎么样？', '时间不够', '火车太慢', '景色不美', '生活无聊', 'Teks: 很多人依然觉得时间不够.'],
        ['作者想告诉我们什么？', '有时候要慢下来', '火车应该更快', '不要坐高铁', '旅行很麻烦', 'Teks: 还有慢下来的时间.']
      ] },
    note: `<p><b>高铁</b> (gāotiě) adalah singkatan 高速铁路, kereta cepat. Jalur Beijing–Shanghai dibuka pada <b>30 Juni 2011</b>. Nomor keretanya diawali huruf G.</p>
<p><b>空闲</b> dibaca <b>kòngxián</b>, sama seperti 有空 (yǒu kòng). <b>通常 vs 平常 vs 往往:</b> 通常 dan 平常 = kebiasaan; 往往 = kecenderungan yang disimpulkan dari pengalaman, tidak untuk masa depan.</p>`
  },
  {
    id: '5-15', title: 'Kehidupan kampus', zh: '真正的学问',
    goals: ['Bicara tentang kuliah, ujian dan penelitian', 'Membedakan 学历, 学问 dan 学术', 'Memakai 凭 dan 未必'],
    words: `
题目|tímù|judul; soal|5
试卷|shìjuàn|lembar ujian|5|📝
及格|jí gé|lulus (nilai cukup)|5|✅
测验|cèyàn|tes, kuis|5
本科|běnkē|program sarjana (S1)|5
学历|xuélì|latar belakang pendidikan, ijazah|5
学术|xuéshù|akademik|5
学问|xuéwen|ilmu, pengetahuan|5
论文|lùnwén|skripsi, makalah ilmiah|5
系|xì|jurusan, departemen|5
课程|kèchéng|mata kuliah, kurikulum|5
讲座|jiǎngzuò|kuliah umum, ceramah|5|🎙️
提问|tíwèn|mengajukan pertanyaan|5|🙋
辅导|fǔdǎo|membimbing belajar|5
教材|jiàocái|bahan ajar, buku pelajaran|5|📘
用功|yònggōng|rajin belajar|5
刻苦|kèkǔ|bekerja keras, gigih|5
实验|shíyàn|eksperimen|5|🧪
操场|cāochǎng|lapangan sekolah|5
文具|wénjù|alat tulis|5|🖊️
胶水|jiāoshuǐ|lem cair|5
尺子|chǐzi|penggaris|5|📏
记忆|jìyì|ingatan; mengingat|5|🧠
录取|lùqǔ|menerima (siswa/karyawan)|5
凭|píng|berdasarkan, dengan mengandalkan|5
未必|wèibì|belum tentu|5`,
    grammar: [
      { t: 'Dengan mengandalkan: 凭', zh: '凭', p: '(1) <span class="pattern">凭 + kemampuan/perasaan</span>; (2) <span class="pattern">凭 + kartu/tiket</span> = dengan menunjukkan.',
        ex: `他凭自己的努力考上了大学。|Tā píng zìjǐ de nǔlì kǎoshàng le dàxué.|Dia masuk universitas berkat usahanya sendiri.
凭学生证买票可以打五折。|Píng xuéshēngzhèng mǎi piào kěyǐ dǎ wǔ zhé.|Dengan kartu mahasiswa, tiketnya diskon 50 persen.` },
      { t: 'Belum tentu: 未必', zh: '未必', p: '= 不一定, bergaya tulis. Langsung diikuti kata kerja atau sifat.',
        ex: `成绩好的人未必会工作。|Chéngjì hǎo de rén wèibì huì gōngzuò.|Orang yang nilainya bagus belum tentu pandai bekerja.
他说的未必是真的。|Tā shuō de wèibì shì zhēn de.|Yang dia katakan belum tentu benar.` },
      { t: 'Ijazah, ilmu, akademik: 学历, 学问, 学术', zh: '学历 · 学问 · 学术', p: '<b>学历高</b>, <b>学问大</b>, <b>学术</b> + 会议/讲座/论文.',
        ex: `学历高的人，学问未必大。|Xuélì gāo de rén, xuéwen wèibì dà.|Orang yang ijazahnya tinggi belum tentu ilmunya luas.
明天有一场学术讲座。|Míngtiān yǒu yì chǎng xuéshù jiǎngzuò.|Besok ada kuliah umum akademik.
他是中文系的本科生。|Tā shì Zhōngwén xì de běnkē shēng.|Dia mahasiswa S1 jurusan bahasa Mandarin.` },
      { t: 'Ujian: 及格, 考上, 录取', zh: '及格 · 录取', p: '<b>及格</b> tidak punya objek. <b>被 … 录取</b> = diterima oleh.',
        ex: `只要用功，就一定能及格。|Zhǐyào yònggōng, jiù yídìng néng jí gé.|Asal rajin belajar, pasti lulus.
她被北京大学录取了！|Tā bèi Běijīng Dàxué lùqǔ le!|Dia diterima di Universitas Peking!` },
      { t: 'Kegiatan belajar: 给…辅导, 向…提问, 做实验', zh: '辅导 · 提问 · 实验', p: '<b>给</b> + orang + 辅导 + pelajaran; <b>向</b> + orang + 提问.',
        ex: `姐姐每天给弟弟辅导数学。|Jiějie měi tiān gěi dìdi fǔdǎo shùxué.|Kakak setiap hari membimbing adiknya belajar matematika.
下课以后，学生们向教授提问。|Xià kè yǐhòu, xuéshengmen xiàng jiàoshòu tíwèn.|Setelah kuliah, mahasiswa bertanya kepada profesor.
他们正在做一个有趣的实验。|Tāmen zhèngzài zuò yí ge yǒuqù de shíyàn.|Mereka sedang melakukan eksperimen yang menarik.
开学以前，妈妈给我买了胶水、尺子等文具。|Kāi xué yǐqián, māma gěi wǒ mǎi le jiāoshuǐ, chǐzi děng wénjù.|Sebelum masuk sekolah, ibu membelikan saya lem, penggaris dan alat tulis lain.` }
    ],
    dialogs: [
      { title: 'Mahasiswa tingkat akhir', lines: `
A|你是哪个系的？|Nǐ shì nǎge xì de?|Kamu jurusan apa?
B|历史系，本科四年级，正在准备写论文。|Lìshǐ xì, běnkē sì niánjí, zhèngzài zhǔnbèi xiě lùnwén.|Jurusan sejarah, S1 tahun keempat, sedang bersiap menulis skripsi.
A|题目决定了吗？|Tímù juédìng le ma?|Judulnya sudah diputuskan?
B|还没有，我想先去听几个学术讲座。|Hái méiyǒu, wǒ xiǎng xiān qù tīng jǐ ge xuéshù jiǎngzuò.|Belum, saya ingin mengikuti beberapa kuliah umum dulu.
A|这个学期的课程多吗？|Zhège xuéqī de kèchéng duō ma?|Mata kuliah semester ini banyak?
B|不多，不过下个星期有测验，我怕不及格。|Bù duō, búguò xià ge xīngqī yǒu cèyàn, wǒ pà bù jí gé.|Tidak, tetapi minggu depan ada kuis, saya takut tidak lulus.
A|你那么刻苦，怎么会不及格呢？|Nǐ nàme kèkǔ, zěnme huì bù jí gé ne?|Kamu gigih begitu, mana mungkin tidak lulus?
B|唉，教材里的年代太多了，我总是记不住。|Ài, jiàocái li de niándài tài duō le, wǒ zǒngshì jìbuzhù.|Hah, terlalu banyak angka tahun di buku, saya selalu lupa.
A|走，先去操场跑跑步，回来我给你辅导！|Zǒu, xiān qù cāochǎng pǎopao bù, huílai wǒ gěi nǐ fǔdǎo!|Ayo, lari dulu di lapangan, nanti saya bantu belajar!` }
    ],
    reading: { title: '一次特别的测验', id: 'Kuis yang istimewa', lines: `
开学的第一个星期，王教授说要做一个小测验。|Kāi xué de dì yī ge xīngqī, Wáng jiàoshòu shuō yào zuò yí ge xiǎo cèyàn.|Pada minggu pertama kuliah, Profesor Wang berkata akan ada kuis kecil.
同学们很紧张，赶快把笔和尺子都拿了出来。|Tóngxuémen hěn jǐnzhāng, gǎnkuài bǎ bǐ hé chǐzi dōu ná le chūlai.|Para mahasiswa tegang dan cepat-cepat mengeluarkan pena dan penggaris.
试卷上一共有五十个题目，可是时间只有五分钟。|Shìjuàn shang yígòng yǒu wǔshí ge tímù, kěshì shíjiān zhǐyǒu wǔ fēnzhōng.|Di lembar ujian ada lima puluh soal, tetapi waktunya hanya lima menit.
试卷的第一句话是：“请先看完所有的题目，再开始回答。”|Shìjuàn de dì yī jù huà shì: "Qǐng xiān kànwán suǒyǒu de tímù, zài kāishǐ huídá."|Kalimat pertama di lembar itu: “Baca dulu semua soal, baru mulai menjawab.”
可是大家太着急了，没有人注意这句话，立刻就开始写。|Kěshì dàjiā tài zháojí le, méiyǒu rén zhùyì zhè jù huà, lìkè jiù kāishǐ xiě.|Tetapi semua terlalu terburu-buru; tidak ada yang memperhatikan kalimat itu dan langsung menulis.
五分钟以后，没有一个人做完，大家都担心自己不及格。|Wǔ fēnzhōng yǐhòu, méiyǒu yí ge rén zuòwán, dàjiā dōu dān xīn zìjǐ bù jí gé.|Lima menit kemudian tidak seorang pun selesai, semua khawatir tidak lulus.
王教授笑着说：“请看最后一个题目。”上面写着：“如果你看到了这里，写上名字就可以，别的题目都不用做。”|Wáng jiàoshòu xiào zhe shuō: "Qǐng kàn zuìhòu yí ge tímù." Shàngmiàn xiě zhe: "Rúguǒ nǐ kàndào le zhèlǐ, xiěshang míngzi jiù kěyǐ, biéde tímù dōu búyòng zuò."|Sambil tersenyum Profesor Wang berkata: “Lihat soal terakhir.” Tertulis: “Kalau kamu membaca sampai di sini, cukup tulis namamu, soal lain tidak perlu dikerjakan.”
教室里先是沉默，接着大家都忍不住笑了。|Jiàoshì li xiān shì chénmò, jiēzhe dàjiā dōu rěnbuzhù xiào le.|Kelas hening sejenak, lalu semua tidak tahan tertawa.
教授说：“光凭记忆和速度，未必能学到真正的学问，你们还需要耐心。”|Jiàoshòu shuō: "Guāng píng jìyì hé sùdù, wèibì néng xuédào zhēnzhèng de xuéwen, nǐmen hái xūyào nàixīn."|Profesor berkata: “Hanya mengandalkan ingatan dan kecepatan belum tentu bisa mendapat ilmu yang sebenarnya; kalian juga perlu kesabaran.”`,
      qs: [
        ['测验的时间有多长？', '五分钟', '五十分钟', '一个小时', '一个星期', 'Teks: 可是时间只有五分钟.'],
        ['试卷的第一句话要求什么？', '先看完所有题目', '先写名字', '快一点儿写', '不能提问', 'Teks: 请先看完所有的题目，再开始回答.'],
        ['为什么没有人做完？', '大家没注意第一句话', '题目太难了', '大家没带笔', '教授没给时间', 'Teks: 没有人注意这句话，立刻就开始写.'],
        ['教授想让学生明白什么？', '学习需要耐心', '记忆最重要', '速度最重要', '要准备文具', 'Teks: 你们还需要耐心.']
      ] },
    note: `<p>Ujian masuk universitas di Tiongkok disebut <b>高考</b> (gāokǎo), sejak 2003 dimulai setiap tanggal <b>7 Juni</b> (kecuali 2020, yang mundur sebulan karena pandemi). Jenjangnya: <b>本科</b> (S1, umumnya 4 tahun), 硕士 (S2), 博士 (S3).</p>
<p><b>系</b> dibaca <b>xì</b> untuk jurusan, tetapi <b>jì</b> dalam 系领带 (memakai dasi). <b>用功</b> untuk belajar; <b>刻苦</b> menekankan tahan menderita; <b>勤奋</b> untuk belajar dan bekerja.</p>`
  },
  {
    id: '5-16', title: 'Menulis dan bercerita', zh: '“矛盾”的故事',
    goals: ['Bicara tentang karangan, gaya dan ejaan', 'Memberi umpan balik pada tulisan orang', 'Mengenal asal-usul sebuah chengyu'],
    words: `
文字|wénzì|tulisan, aksara|5
字母|zìmǔ|huruf, abjad|5|🔤
拼音|pīnyīn|pinyin, ejaan Latin|5
声调|shēngdiào|nada (bahasa)|5
标点|biāodiǎn|tanda baca|5|❓
词汇|cíhuì|kosakata|5
语气|yǔqì|nada bicara|5
成语|chéngyǔ|ungkapan empat hanzi|5
朗读|lǎngdú|membaca nyaring|5
抄|chāo|menyalin|5
念|niàn|membaca (bersuara)|5
作文|zuòwén|karangan|5
写作|xiězuò|menulis (karya)|5|✍️
叙述|xùshù|menceritakan, menuturkan|5
描写|miáoxiě|melukiskan (dengan kata)|5
表达|biǎodá|mengungkapkan|5
概括|gàikuò|merangkum; ringkas|5
归纳|guīnà|menyimpulkan, merumuskan|5
省略|shěnglüè|menghilangkan, melewatkan|5
修改|xiūgǎi|merevisi|5|📝
初级|chūjí|tingkat dasar|5
生动|shēngdòng|hidup, menarik (gambaran)|5
形容|xíngróng|menggambarkan|5
抽象|chōuxiàng|abstrak|5
具体|jùtǐ|konkret, rinci|5
提纲|tígāng|kerangka, garis besar|5`,
    grammar: [
      { t: 'Mengungkapkan dan menggambarkan', zh: '表达 · 形容 · 描写 · 叙述', p: '<b>表达</b> + 感受/意思. <b>形容</b> = memilih kata yang pas. <b>描写</b> = melukiskan orang atau pemandangan. <b>叙述</b> = menuturkan kejadian.',
        ex: `我不知道怎么表达我的感受。|Wǒ bù zhīdào zěnme biǎodá wǒ de gǎnshòu.|Saya tidak tahu cara mengungkapkan perasaan saya.
请用一个词形容你的妈妈。|Qǐng yòng yí ge cí xíngróng nǐ de māma.|Gambarkan ibumu dengan satu kata.
这篇小说描写了大学生的生活。|Zhè piān xiǎoshuō miáoxiě le dàxuéshēng de shēnghuó.|Cerita ini melukiskan kehidupan mahasiswa.
他平静地叙述了那天发生的事。|Tā píngjìng de xùshù le nà tiān fāshēng de shì.|Dengan tenang dia menuturkan kejadian hari itu.` },
      { t: 'Merangkum dan merevisi', zh: '概括 · 归纳 · 省略 · 修改', p: '<b>用一句话概括</b>; <b>把 … 归纳成 … 点</b>; hasil dengan <b>成</b>.',
        ex: `请用一句话概括这篇文章的内容。|Qǐng yòng yí jù huà gàikuò zhè piān wénzhāng de nèiróng.|Rangkumlah isi artikel ini dalam satu kalimat.
老师把大家的意见归纳成三点。|Lǎoshī bǎ dàjiā de yìjiàn guīnà chéng sān diǎn.|Guru merumuskan pendapat semua orang menjadi tiga poin.
这个句子省略了一个词。|Zhège jùzi shěnglüè le yí ge cí.|Kalimat ini menghilangkan satu kata.` },
      { t: 'Abstrak dan konkret: 抽象 ↔ 具体', zh: '抽象 · 具体', p: 'Keduanya kata sifat; 具体 juga menjadi keterangan: 具体介绍 (menjelaskan secara rinci).',
        ex: `你说得太抽象了，能具体一点儿吗？|Nǐ shuō de tài chōuxiàng le, néng jùtǐ yìdiǎnr ma?|Ucapanmu terlalu abstrak, bisa lebih konkret?
请具体介绍一下你的计划。|Qǐng jùtǐ jièshào yíxià nǐ de jìhuà.|Tolong jelaskan rencanamu secara rinci.` },
      { t: 'Membaca dan menyalin: 朗读, 念, 抄', zh: '朗读 · 念 · 抄', p: '<b>朗读</b> dengan suara lantang dan penghayatan; <b>念</b> lisan, juga berarti “bersekolah” (念大学).',
        ex: `请大声朗读这一段。|Qǐng dàshēng lǎngdú zhè yí duàn.|Bacalah bagian ini dengan nyaring.
老师念一句，我们跟着念一句。|Lǎoshī niàn yí jù, wǒmen gēn zhe niàn yí jù.|Guru membaca satu kalimat, kami mengikutinya.
孩子把新词抄了三遍。|Háizi bǎ xīn cí chāo le sān biàn.|Anak itu menyalin kata baru tiga kali.` },
      { t: 'Bunyi dan nada: 拼音, 声调, 语气', zh: '拼音 · 声调 · 语气', p: '<b>声调</b> = nada suku kata; <b>语气</b> = nada bicara, sikap pembicara.',
        ex: `拼音是用字母写的，声调也很重要。|Pīnyīn shì yòng zìmǔ xiě de, shēngdiào yě hěn zhòngyào.|Pinyin ditulis dengan huruf Latin, nadanya juga penting.
同一句话，语气不同，意思也不同。|Tóng yí jù huà, yǔqì bù tóng, yìsi yě bù tóng.|Kalimat yang sama, dengan nada bicara berbeda, artinya pun berbeda.` }
    ],
    dialogs: [
      { title: 'Umpan balik karangan', lines: `
A|老师，我的作文怎么样？|Lǎoshī, wǒ de zuòwén zěnmeyàng?|Guru, bagaimana karangan saya?
B|内容很丰富，描写也很生动，不过词汇有点儿简单。|Nèiróng hěn fēngfù, miáoxiě yě hěn shēngdòng, búguò cíhuì yǒudiǎnr jiǎndān.|Isinya kaya, gambarannya juga hidup, hanya kosakatanya agak sederhana.
A|我现在还是初级水平，很多感受表达不出来。|Wǒ xiànzài háishi chūjí shuǐpíng, hěn duō gǎnshòu biǎodá bù chūlái.|Saya masih tingkat dasar, banyak perasaan yang belum bisa saya ungkapkan.
B|别着急。写作以前，先写一个提纲，把想法归纳成几点。|Bié zháojí. Xiězuò yǐqián, xiān xiě yí ge tígāng, bǎ xiǎngfǎ guīnà chéng jǐ diǎn.|Jangan khawatir. Sebelum menulis, buat kerangka dulu, rumuskan idemu menjadi beberapa poin.
A|还有什么要修改的吗？|Hái yǒu shénme yào xiūgǎi de ma?|Ada lagi yang perlu direvisi?
B|这一段太抽象了，最好举一个具体的例子。|Zhè yí duàn tài chōuxiàng le, zuìhǎo jǔ yí ge jùtǐ de lìzi.|Bagian ini terlalu abstrak, sebaiknya beri contoh konkret.
A|好。可以用成语吗？|Hǎo. Kěyǐ yòng chéngyǔ ma?|Baik. Boleh memakai chengyu?
B|当然可以，但是意思要准确。标点也别忘了！|Dāngrán kěyǐ, dànshì yìsi yào zhǔnquè. Biāodiǎn yě bié wàng le!|Tentu boleh, tetapi maknanya harus tepat. Tanda bacanya juga jangan lupa!` }
    ],
    reading: { title: '“矛盾”的故事', id: 'Kisah “tombak dan perisai”', lines: `
汉语里有很多有趣的成语，几乎每个成语后面都有一个故事。|Hànyǔ li yǒu hěn duō yǒuqù de chéngyǔ, jīhū měi ge chéngyǔ hòumiàn dōu yǒu yí ge gùshi.|Dalam bahasa Mandarin banyak chengyu yang menarik, hampir setiap chengyu punya cerita.
“自相矛盾”就是其中之一，这个故事两千多年以前就写成文字了。|"Zìxiāng máodùn" jiù shì qízhōng zhī yī, zhège gùshi liǎngqiān duō nián yǐqián jiù xiěchéng wénzì le.|“Zìxiāng máodùn” (bertentangan dengan diri sendiri) salah satunya; cerita ini sudah dituliskan lebih dari dua ribu tahun lalu.
从前，有一个人在街上卖矛和盾。矛是用来打人的，盾是用来保护自己的。|Cóngqián, yǒu yí ge rén zài jiē shang mài máo hé dùn. Máo shì yòng lái dǎ rén de, dùn shì yòng lái bǎohù zìjǐ de.|Dahulu ada orang yang menjual tombak dan perisai di jalan. Tombak untuk menyerang, perisai untuk melindungi diri.
他先拿起矛，大声喊：“我的矛最厉害，什么盾都挡不住它！”|Tā xiān náqǐ máo, dàshēng hǎn: "Wǒ de máo zuì lìhai, shénme dùn dōu dǎngbuzhù tā!"|Mula-mula dia mengangkat tombak dan berteriak: “Tombakku paling hebat, perisai apa pun tidak bisa menahannya!”
接着，他又拿起盾，得意地说：“我的盾最好，什么矛都能挡住！”|Jiēzhe, tā yòu náqǐ dùn, déyì de shuō: "Wǒ de dùn zuì hǎo, shénme máo dōu néng dǎngzhù!"|Lalu dia mengangkat perisai dan berkata bangga: “Perisaiku paling bagus, tombak apa pun bisa ditahannya!”
旁边一个人笑着问：“用你的矛打你的盾，会怎么样呢？”|Pángbiān yí ge rén xiào zhe wèn: "Yòng nǐ de máo dǎ nǐ de dùn, huì zěnmeyàng ne?"|Seseorang di sampingnya bertanya sambil tertawa: “Kalau tombakmu dipakai menyerang perisaimu, apa yang terjadi?”
卖东西的人脸红了，一句话也说不出来。|Mài dōngxi de rén liǎn hóng le, yí jù huà yě shuō bù chūlái.|Muka si penjual memerah, satu kata pun tidak keluar.
后来，人们就用“矛盾”来形容两种完全相反的说法或者情况。|Hòulái, rénmen jiù yòng "máodùn" lái xíngróng liǎng zhǒng wánquán xiāngfǎn de shuōfǎ huòzhě qíngkuàng.|Kemudian orang memakai “máodùn” untuk menggambarkan dua pernyataan atau keadaan yang bertolak belakang.
一个抽象的词，因为有了生动的故事，就变得容易懂了。|Yí ge chōuxiàng de cí, yīnwèi yǒu le shēngdòng de gùshi, jiù biàn de róngyì dǒng le.|Kata yang abstrak menjadi mudah dimengerti berkat cerita yang hidup.`,
      qs: [
        ['盾是用来做什么的？', '保护自己', '打人', '写字', '做饭', 'Teks: 盾是用来保护自己的.'],
        ['卖东西的人为什么脸红了？', '他说的话自相矛盾', '他的东西太贵', '他生气了', '没有人买他的东西', 'Teks: 用你的矛打你的盾，会怎么样呢？… 一句话也说不出来.'],
        ['“矛盾”现在用来形容什么？', '两种相反的说法', '很厉害的人', '两个好朋友', '卖东西的方法', 'Teks: 形容两种完全相反的说法或者情况.'],
        ['作者觉得成语故事有什么好处？', '让抽象的词容易懂', '让人学会卖东西', '让人不说错话', '让作文更长', 'Teks: 因为有了生动的故事，就变得容易懂了.']
      ] },
    note: `<p>Cerita ini berasal dari buku <b>《韩非子》</b> (Hán Fēizǐ, abad ke-3 SM). <b>矛</b> (máo) = tombak, <b>盾</b> (dùn) = perisai; gabungannya, 矛盾, kini berarti “kontradiksi, konflik”.</p>
<p>Skema <b>汉语拼音</b> yang kita pakai sekarang disahkan di Tiongkok pada <b>11 Februari 1958</b>. Tanda baca Mandarin sedikit berbeda: titik <b>。</b>, koma daftar <b>、</b>, dan judul buku <b>《》</b>.</p>`
  },
  {
    id: '5-17', title: 'Mencari pekerjaan', zh: '说不定这份工作很适合你',
    goals: ['Menulis riwayat hidup dan menjawab wawancara', 'Bicara tentang karier: magang, berhenti, pensiun', 'Memakai 除非 dan 说不定'],
    words: `
简历|jiǎnlì|riwayat hidup, CV|5|📄
人才|réncái|orang berbakat, tenaga ahli|5
人事|rénshì|kepegawaian, personalia|5
主任|zhǔrèn|kepala bagian|5
总裁|zǒngcái|presiden direktur, CEO|5
秘书|mìshū|sekretaris|5
资格|zīgé|kualifikasi, hak|5
能干|nénggàn|cakap, terampil|5
本领|běnlǐng|keahlian|5
兼职|jiānzhí|kerja paruh waktu|5
实习|shíxí|magang|5
待遇|dàiyù|gaji dan fasilitas; perlakuan|5
打工|dǎ gōng|bekerja (sambilan/kasar)|5
辞职|cí zhí|mengundurkan diri|5
退休|tuì xiū|pensiun|5|🧓
失业|shī yè|menganggur, kehilangan pekerjaan|5
员工|yuángōng|karyawan|5
单位|dānwèi|instansi, tempat kerja; satuan|5
推荐|tuījiàn|merekomendasikan|5|👍
工程师|gōngchéngshī|insinyur|5|👷
会计|kuàijì|akuntan; akuntansi|5|🧮
专家|zhuānjiā|pakar, ahli|5
优势|yōushì|keunggulan|5
熟练|shúliàn|mahir, terampil|5
除非|chúfēi|kecuali kalau, hanya jika|5
说不定|shuōbudìng|bisa jadi, mungkin|5`,
    grammar: [
      { t: 'Kecuali kalau: 除非', zh: '除非……才…… · 除非……否则……', p: '<b>除非 A 才 B</b> = hanya jika A, B terjadi. <b>除非 A，否则 C</b> = kecuali kalau A, akibatnya C.',
        ex: `除非你亲自去，他才会同意。|Chúfēi nǐ qīnzì qù, tā cái huì tóngyì.|Hanya jika kamu sendiri yang pergi, dia akan setuju.
除非有经验，否则很难找到好工作。|Chúfēi yǒu jīngyàn, fǒuzé hěn nán zhǎodào hǎo gōngzuò.|Kecuali punya pengalaman, sulit mendapat pekerjaan bagus.` },
      { t: 'Bisa jadi: 说不定', zh: '说不定', p: 'Lisan; di awal kalimat atau sebelum kata kerja. Kemungkinannya cukup besar.',
        ex: `你去试试吧，说不定能成功。|Nǐ qù shìshi ba, shuōbudìng néng chénggōng.|Cobalah, siapa tahu berhasil.
他今天没来，说不定已经辞职了。|Tā jīntiān méi lái, shuōbudìng yǐjīng cí zhí le.|Hari ini dia tidak datang, bisa jadi sudah mengundurkan diri.` },
      { t: 'Jenis pekerjaan: 打工, 兼职, 实习', zh: '打工 · 兼职 · 实习', p: '<b>在</b> + tempat + 打工/实习. <b>兼职</b> bisa benda (一份兼职) atau kerja.',
        ex: `他周末在饭店打工。|Tā zhōumò zài fàndiàn dǎ gōng.|Akhir pekan dia bekerja sambilan di restoran.
暑假我在一家银行实习。|Shǔjià wǒ zài yì jiā yínháng shíxí.|Libur musim panas saya magang di sebuah bank.
为了赚钱，她做了两份兼职。|Wèile zhuàn qián, tā zuò le liǎng fèn jiānzhí.|Untuk mencari uang, dia punya dua pekerjaan paruh waktu.` },
      { t: 'Berhenti bekerja: 辞职, 退休, 失业', zh: '辞职 · 退休 · 失业', p: 'Ketiganya tidak diikuti objek. <b>辞职</b> karena kemauan sendiri, <b>退休</b> karena usia, <b>失业</b> karena kehilangan pekerjaan.',
        ex: `爸爸明年就要退休了。|Bàba míngnián jiù yào tuì xiū le.|Tahun depan ayah akan pensiun.
那家公司关门以后，很多人失业了。|Nà jiā gōngsī guān mén yǐhòu, hěn duō rén shī yè le.|Setelah perusahaan itu tutup, banyak orang kehilangan pekerjaan.` },
      { t: 'Kelebihan seseorang: 有资格, 有优势, 有本领', zh: '资格 · 优势 · 本领', p: '<b>有资格 + V</b> = berhak, memenuhi syarat. <b>在 … 方面有优势</b> = unggul dalam hal ….',
        ex: `会说三种语言是你的优势。|Huì shuō sān zhǒng yǔyán shì nǐ de yōushì.|Bisa tiga bahasa adalah keunggulanmu.
你没有资格批评我。|Nǐ méiyǒu zīgé pīpíng wǒ.|Kamu tidak berhak mengkritik saya.
老师推荐我去那家公司，说那儿有很多专家。|Lǎoshī tuījiàn wǒ qù nà jiā gōngsī, shuō nàr yǒu hěn duō zhuānjiā.|Guru merekomendasikan saya ke perusahaan itu, katanya banyak pakar di sana.
每个人都有自己的本领。|Měi ge rén dōu yǒu zìjǐ de běnlǐng.|Setiap orang punya keahliannya sendiri.` }
    ],
    dialogs: [
      { title: 'Wawancara kerja', lines: `
A|您好，我是人事部的张主任。请介绍一下自己。|Nín hǎo, wǒ shì rénshìbù de Zhāng zhǔrèn. Qǐng jièshào yíxià zìjǐ.|Halo, saya Zhang, kepala bagian personalia. Silakan perkenalkan diri.
B|您好！这是我的简历。我学的是会计，在银行实习过半年。|Nín hǎo! Zhè shì wǒ de jiǎnlì. Wǒ xué de shì kuàijì, zài yínháng shíxí guo bàn nián.|Halo! Ini CV saya. Saya belajar akuntansi dan pernah magang setengah tahun di bank.
A|你为什么想来我们单位？|Nǐ wèi shénme xiǎng lái wǒmen dānwèi?|Kenapa ingin bekerja di tempat kami?
B|我听说这儿重视人才，员工的待遇也很好。|Wǒ tīngshuō zhèr zhòngshì réncái, yuángōng de dàiyù yě hěn hǎo.|Saya dengar di sini tenaga berbakat dihargai, gaji dan fasilitas karyawannya juga bagus.
A|你有什么优势？|Nǐ yǒu shénme yōushì?|Apa keunggulanmu?
B|我能熟练地使用电脑，也会说英语和印尼语。|Wǒ néng shúliàn de shǐyòng diànnǎo, yě huì shuō Yīngyǔ hé Yìnníyǔ.|Saya mahir memakai komputer, juga bisa bahasa Inggris dan Indonesia.
A|很好。总裁正好需要一位能干的秘书，你愿意试试吗？|Hěn hǎo. Zǒngcái zhènghǎo xūyào yí wèi nénggàn de mìshū, nǐ yuànyì shìshi ma?|Bagus. Kebetulan Presdir butuh sekretaris yang cakap, mau mencoba?
B|当然愿意！说不定这份工作更适合我。|Dāngrán yuànyì! Shuōbudìng zhè fèn gōngzuò gèng shìhé wǒ.|Tentu mau! Siapa tahu pekerjaan ini lebih cocok untuk saya.` }
    ],
    reading: { title: '掉在地上的书', id: 'Buku yang jatuh', lines: `
小林大学毕业三个月了，一直没找到工作。|Xiǎo Lín dàxué bì yè sān ge yuè le, yìzhí méi zhǎodào gōngzuò.|Sudah tiga bulan Xiao Lin lulus kuliah dan belum juga mendapat pekerjaan.
他给很多单位发了简历，可是都没有消息。|Tā gěi hěn duō dānwèi fā le jiǎnlì, kěshì dōu méiyǒu xiāoxi.|Dia mengirim CV ke banyak tempat, tetapi tidak ada kabar.
一天，他去一家大公司应聘工程师，发现来应聘的有五十多个人。|Yì tiān, tā qù yì jiā dà gōngsī yìngpìn gōngchéngshī, fāxiàn lái yìngpìn de yǒu wǔshí duō ge rén.|Suatu hari dia melamar sebagai insinyur di perusahaan besar, dan ternyata pelamarnya lebih dari lima puluh orang.
有的人学历很高，有的人经验丰富，小林觉得自己没有优势。|Yǒude rén xuélì hěn gāo, yǒude rén jīngyàn fēngfù, Xiǎo Lín juéde zìjǐ méiyǒu yōushì.|Ada yang berpendidikan tinggi, ada yang kaya pengalaman; Xiao Lin merasa tidak punya keunggulan.
大家正在等待的时候，一位老人抱着很多书走进来，一不小心，书都掉在了地上。|Dàjiā zhèngzài děngdài de shíhou, yí wèi lǎorén bào zhe hěn duō shū zǒu jìnlai, yí bù xiǎoxīn, shū dōu diào zài le dìshang.|Saat semua menunggu, seorang kakek masuk membawa banyak buku; tanpa sengaja semua bukunya jatuh.
别人都假装没看见，只有小林连忙站起来，帮老人把书捡了起来。|Biérén dōu jiǎzhuāng méi kànjiàn, zhǐyǒu Xiǎo Lín liánmáng zhàn qǐlai, bāng lǎorén bǎ shū jiǎn le qǐlai.|Yang lain pura-pura tidak melihat, hanya Xiao Lin yang buru-buru berdiri dan membantu memungut bukunya.
走进办公室的时候，小林吃了一惊：那位老人就是公司的总裁！|Zǒujìn bàngōngshì de shíhou, Xiǎo Lín chī le yì jīng: nà wèi lǎorén jiù shì gōngsī de zǒngcái!|Ketika masuk ke kantor, Xiao Lin terkejut: kakek itu ternyata presiden direktur!
总裁说：“技术可以慢慢学，但是善良是学不来的。明天就来上班吧！”|Zǒngcái shuō: "Jìshù kěyǐ mànmàn xué, dànshì shànliáng shì xué bù lái de. Míngtiān jiù lái shàng bān ba!"|Presdir berkata: “Keterampilan bisa dipelajari pelan-pelan, tetapi kebaikan hati tidak. Besok mulailah bekerja!”`,
      qs: [
        ['小林应聘什么工作？', '工程师', '会计', '秘书', '老师', 'Teks: 他去一家大公司应聘工程师.'],
        ['书掉了以后，别人怎么做？', '假装没看见', '帮老人捡书', '批评老人', '叫人来帮忙', 'Teks: 别人都假装没看见.'],
        ['那位老人是谁？', '公司的总裁', '来应聘的人', '人事部主任', '小林的老师', 'Teks: 那位老人就是公司的总裁！'],
        ['小林为什么得到了工作？', '他很善良', '他学历最高', '他经验最丰富', '他认识总裁', 'Teks: 善良是学不来的.']
      ] },
    note: `<p>Paket jaminan karyawan di Tiongkok disebut <b>五险一金</b> (wǔ xiǎn yì jīn): lima asuransi (pensiun, kesehatan, pengangguran, kecelakaan kerja, melahirkan) dan satu dana perumahan. Sejak <b>1 Januari 2025</b> usia pensiun dinaikkan bertahap selama 15 tahun: laki-laki dari 60 ke 63 tahun, perempuan dari 50/55 ke 55/58 tahun.</p>
<p><b>会计</b> dibaca <b>kuàijì</b>, bukan huìjì. <b>单位</b> punya dua arti: “tempat kerja” (你在哪个单位工作？) dan “satuan ukuran”.</p>`
  },
  {
    id: '5-18', title: 'Rapat dan proyek', zh: '这个项目由谁负责？',
    goals: ['Menyiapkan rapat dan membagi tugas', 'Beralih topik dengan 至于 dan merinci dengan 以及', 'Membedakan 处理 dan 办理, 担任 dan 承担'],
    words: `
业务|yèwù|urusan bisnis, bidang kerja|5
部门|bùmén|departemen, bagian|5
文件|wénjiàn|dokumen, berkas|5|📁
资料|zīliào|bahan, data|5
报告|bàogào|laporan; melaporkan|5|📊
项目|xiàngmù|proyek|5
分配|fēnpèi|membagi, menugaskan|5
担任|dānrèn|menjabat sebagai|5
承担|chéngdān|menanggung, memikul|5
配合|pèihé|bekerja sama, menyelaraskan|5
合作|hézuò|bekerja sama; kerja sama|5|🤝
效率|xiàolǜ|efisiensi|5
程序|chéngxù|prosedur; program komputer|5
步骤|bùzhòu|langkah|5|🪜
处理|chǔlǐ|menangani|5
办理|bànlǐ|mengurus (surat, prosedur)|5
手续|shǒuxù|prosedur, formalitas|5
领导|lǐngdǎo|pimpinan; memimpin|5
精力|jīnglì|tenaga, energi|5|🔋
召开|zhàokāi|mengadakan (rapat)|5
主持|zhǔchí|memimpin (acara, rapat)|5
推辞|tuīcí|menolak dengan halus|5
出席|chūxí|hadir (resmi)|5
接待|jiēdài|menerima (tamu)|5
以及|yǐjí|serta|5
至于|zhìyú|adapun, mengenai|5`,
    grammar: [
      { t: 'Adapun: 至于', zh: '至于', p: 'Beralih ke <b>topik lain</b> yang masih terkait. Berbeda dengan 关于, yang membuka topik pertama.',
        ex: `时间决定了，至于地点，以后再说。|Shíjiān juédìng le, zhìyú dìdiǎn, yǐhòu zài shuō.|Waktunya sudah diputuskan, adapun tempatnya nanti saja.
我只负责业务，至于钱的问题，请问经理。|Wǒ zhǐ fùzé yèwù, zhìyú qián de wèntí, qǐng wèn jīnglǐ.|Saya hanya mengurus bisnisnya; mengenai uang, silakan tanya manajer.` },
      { t: 'Serta: 以及', zh: '以及', p: 'Bergaya tulis; diletakkan sebelum unsur terakhir. Yang paling penting disebut lebih dulu.',
        ex: `请准备好文件、资料以及电脑。|Qǐng zhǔnbèi hǎo wénjiàn, zīliào yǐjí diànnǎo.|Tolong siapkan dokumen, bahan serta komputer.
会上讨论了时间、地点以及参加的人。|Huì shang tǎolùn le shíjiān, dìdiǎn yǐjí cānjiā de rén.|Dalam rapat dibahas waktu, tempat serta pesertanya.` },
      { t: 'Memegang tanggung jawab: 担任, 承担, 主持', zh: '担任 · 承担 · 主持', p: '<b>担任</b> + jabatan; <b>承担</b> + 责任/工作; <b>主持</b> + 会议/节目.',
        ex: `她担任部门主任已经五年了。|Tā dānrèn bùmén zhǔrèn yǐjīng wǔ nián le.|Dia sudah lima tahun menjabat kepala departemen.
出了问题，谁来承担责任？|Chū le wèntí, shéi lái chéngdān zérèn?|Kalau ada masalah, siapa yang menanggung?
会议由王经理主持。|Huìyì yóu Wáng jīnglǐ zhǔchí.|Rapat dipimpin Manajer Wang.` },
      { t: 'Mengurus: 处理 vs 办理', zh: '处理 · 办理', p: '<b>处理</b> + 问题/事情/文件 = menangani sampai beres. <b>办理</b> + 手续/护照/签证 = mengurus secara resmi.',
        ex: `请到二楼办理手续。|Qǐng dào èr lóu bànlǐ shǒuxù.|Silakan urus prosedurnya di lantai dua.
这件事我来处理。|Zhè jiàn shì wǒ lái chǔlǐ.|Urusan ini biar saya yang menangani.` },
      { t: 'Bekerja bersama: 配合, 合作, 分配', zh: '配合 · 合作 · 分配', p: '<b>合作</b> = mengerjakan bersama sebagai mitra. <b>配合</b> = menyesuaikan diri supaya pekerjaan orang lain lancar.',
        ex: `我们两家公司合作了十年。|Wǒmen liǎng jiā gōngsī hézuò le shí nián.|Kedua perusahaan kami sudah bekerja sama sepuluh tahun.
经理把任务分配给了大家。|Jīnglǐ bǎ rènwu fēnpèi gěi le dàjiā.|Manajer membagi tugas kepada semua orang.
大家请他说几句话，他推辞了半天。|Dàjiā qǐng tā shuō jǐ jù huà, tā tuīcí le bàntiān.|Semua memintanya bicara sebentar, dia lama menolak dengan halus.` }
    ],
    dialogs: [
      { title: 'Menyiapkan rapat', lines: `
A|明天下午两点召开会议，各部门的领导都要出席。|Míngtiān xiàwǔ liǎng diǎn zhàokāi huìyì, gè bùmén de lǐngdǎo dōu yào chūxí.|Besok jam dua siang diadakan rapat, semua pimpinan departemen harus hadir.
B|好的。会议由谁主持？|Hǎo de. Huìyì yóu shéi zhǔchí?|Baik. Siapa yang memimpin rapat?
A|王经理。他最初推辞，后来还是同意了。|Wáng jīnglǐ. Tā zuìchū tuīcí, hòulái háishi tóngyì le.|Manajer Wang. Mula-mula dia menolak halus, akhirnya setuju juga.
B|需要我准备哪些资料？|Xūyào wǒ zhǔnbèi nǎxiē zīliào?|Bahan apa saja yang perlu saya siapkan?
A|新项目的计划、上个月的报告以及顾客的意见。|Xīn xiàngmù de jìhuà, shàng ge yuè de bàogào yǐjí gùkè de yìjiàn.|Rencana proyek baru, laporan bulan lalu, serta pendapat pelanggan.
B|没问题，这些文件我今天就能处理好。至于接待工作呢？|Méi wèntí, zhèxiē wénjiàn wǒ jīntiān jiù néng chǔlǐ hǎo. Zhìyú jiēdài gōngzuò ne?|Tidak masalah, dokumen ini bisa saya bereskan hari ini. Adapun penerimaan tamunya?
A|已经分配给小李了，你们互相配合一下。|Yǐjīng fēnpèi gěi Xiǎo Lǐ le, nǐmen hùxiāng pèihé yíxià.|Sudah ditugaskan kepada Xiao Li, kalian saling bantu ya.
B|太好了，这样效率就高多了！|Tài hǎo le, zhèyàng xiàolǜ jiù gāo duō le!|Bagus, dengan begitu jauh lebih efisien!` }
    ],
    reading: { title: '站着开会', id: 'Rapat sambil berdiri', lines: `
我们公司以前特别喜欢开会。|Wǒmen gōngsī yǐqián tèbié xǐhuan kāi huì.|Dulu perusahaan kami suka sekali rapat.
一个小项目，也要召开四五次会议，大家的精力都花在开会上了。|Yí ge xiǎo xiàngmù, yě yào zhàokāi sì wǔ cì huìyì, dàjiā de jīnglì dōu huā zài kāi huì shang le.|Proyek kecil pun perlu empat atau lima kali rapat, energi semua orang habis untuk rapat.
去年，公司来了一位新领导，他决定改变这种情况。|Qùnián, gōngsī lái le yí wèi xīn lǐngdǎo, tā juédìng gǎibiàn zhè zhǒng qíngkuàng.|Tahun lalu datang pimpinan baru, dan dia memutuskan mengubah keadaan ini.
他规定：第一，没准备好资料，不开会；第二，每次不能超过三十分钟；第三，大家都站着开。|Tā guīdìng: dì yī, méi zhǔnbèi hǎo zīliào, bù kāi huì; dì èr, měi cì bù néng chāoguò sānshí fēnzhōng; dì sān, dàjiā dōu zhàn zhe kāi.|Dia menetapkan: pertama, tanpa bahan yang siap tidak ada rapat; kedua, tidak boleh lebih dari tiga puluh menit; ketiga, semua rapat sambil berdiri.
最初，很多员工抱怨：“站着开会太累了！”|Zuìchū, hěn duō yuángōng bàoyuàn: "Zhàn zhe kāi huì tài lèi le!"|Mula-mula banyak karyawan mengeluh: “Rapat sambil berdiri capek sekali!”
可是几个星期以后，大家发现，没有人再说跟工作没关系的话，问题处理得很快。|Kěshì jǐ ge xīngqī yǐhòu, dàjiā fāxiàn, méiyǒu rén zài shuō gēn gōngzuò méi guānxi de huà, wèntí chǔlǐ de hěn kuài.|Tetapi beberapa minggu kemudian semua sadar, tidak ada lagi obrolan di luar pekerjaan, masalah cepat ditangani.
步骤少了，程序简单了，各部门的合作反而更好了。|Bùzhòu shǎo le, chéngxù jiǎndān le, gè bùmén de hézuò fǎn'ér gèng hǎo le.|Langkahnya berkurang, prosedurnya sederhana, kerja sama antardepartemen malah lebih baik.
如今，员工们都能按时下班，工作效率也提高了。|Rújīn, yuángōngmen dōu néng ànshí xià bān, gōngzuò xiàolǜ yě tígāo le.|Kini karyawan bisa pulang tepat waktu dan efisiensi kerja naik.
领导笑着说：“开会是为了解决问题，不是为了开会！”|Lǐngdǎo xiào zhe shuō: "Kāi huì shì wèile jiějué wèntí, bú shì wèile kāi huì!"|Sambil tertawa pimpinan berkata: “Rapat itu untuk menyelesaikan masalah, bukan untuk rapat!”`,
      qs: [
        ['以前公司的会议怎么样？', '太多了', '太短了', '没有人参加', '由员工主持', 'Teks: 一个小项目，也要召开四五次会议.'],
        ['新领导规定每次会议多长时间？', '不超过三十分钟', '至少三十分钟', '四五个小时', '没有规定', 'Teks: 每次不能超过三十分钟.'],
        ['员工们最初觉得站着开会怎么样？', '太累', '很有趣', '效率高', '无所谓', 'Teks: 站着开会太累了！'],
        ['改变以后，结果怎么样？', '效率提高了', '会议更多了', '员工辞职了', '加班更多了', 'Teks: 员工们都能按时下班，工作效率也提高了.']
      ] },
    note: `<p>Di kantor Tiongkok, atasan sering disapa dengan marga + jabatan: <b>王经理</b>, <b>张主任</b>, <b>李总</b> (Lǐ zǒng, untuk direktur). Kata <b>领导</b> bisa berarti orangnya maupun tindakan memimpin.</p>
<p>Jadwal kerja <b>996</b> (jiǔ jiǔ liù) berarti kerja dari jam 9 pagi sampai 9 malam, 6 hari seminggu. Pada Agustus 2021, Mahkamah Agung dan kementerian ketenagakerjaan Tiongkok menegaskan bahwa jadwal seperti ini melanggar hukum ketenagakerjaan.</p>`
  },
  {
    id: '5-19', title: 'Dunia bisnis', zh: '两个卖鞋的人',
    goals: ['Bernegosiasi harga dan kontrak', 'Bicara tentang pasar, ekspor dan impor', 'Membedakan 经商, 经营 dan 营业'],
    words: `
商业|shāngyè|perdagangan, bisnis|5
商务|shāngwù|urusan bisnis|5|💼
商品|shāngpǐn|barang dagangan|5|🏷️
产品|chǎnpǐn|produk|5
企业|qǐyè|perusahaan, badan usaha|5
经商|jīng shāng|berdagang|5
经营|jīngyíng|mengelola (usaha)|5
营业|yíngyè|buka, beroperasi (toko)|5
销售|xiāoshòu|menjual; penjualan|5
推广|tuīguǎng|mempromosikan, menyebarluaskan|5
市场|shìchǎng|pasar|5|🛒
利润|lìrùn|laba|5
名牌|míngpái|merek terkenal|5
进口|jìn kǒu|impor|5
出口|chū kǒu|ekspor; pintu keluar|5
贸易|màoyì|perdagangan (antarnegara)|5
谈判|tánpàn|negosiasi; berunding|5
合同|hétong|kontrak|5|📜
签|qiān|menandatangani|5
双方|shuāngfāng|kedua pihak|5
讨价还价|tǎo jià huán jià|tawar-menawar|5
优惠|yōuhuì|potongan, harga khusus|5
柜台|guìtái|konter, etalase|5
老板|lǎobǎn|bos, pemilik usaha|5
投资|tóu zī|berinvestasi; investasi|5|💹
名片|míngpiàn|kartu nama|5|🪪`,
    grammar: [
      { t: 'Berusaha: 经商, 经营, 营业', zh: '经商 · 经营 · 营业', p: '<b>经商</b> = berdagang sebagai profesi (tanpa objek). <b>经营</b> + usaha. <b>营业</b> = toko sedang buka.',
        ex: `他从二十岁就开始经商。|Tā cóng èrshí suì jiù kāishǐ jīng shāng.|Dia mulai berdagang sejak umur dua puluh.
他们经营着一家小饭店。|Tāmen jīngyíng zhe yì jiā xiǎo fàndiàn.|Mereka mengelola sebuah restoran kecil.
这个柜台的营业时间是九点到五点。|Zhège guìtái de yíngyè shíjiān shì jiǔ diǎn dào wǔ diǎn.|Konter ini buka dari jam sembilan sampai jam lima.` },
      { t: 'Barang: 商品 vs 产品', zh: '商品 · 产品', p: '<b>产品</b> = hasil produksi sebuah perusahaan. <b>商品</b> = barang yang dijual di toko.',
        ex: `我们的产品出口到很多国家。|Wǒmen de chǎnpǐn chū kǒu dào hěn duō guójiā.|Produk kami diekspor ke banyak negara.
名牌商品不见得都值得买。|Míngpái shāngpǐn bújiàndé dōu zhídé mǎi.|Barang bermerek belum tentu semuanya layak dibeli.` },
      { t: 'Dari dan ke: 从 … 进口, 向 … 推广', zh: '从……进口 · 向……推广', p: '<b>从</b> + negara asal + 进口; <b>向</b> + sasaran + 推广/销售.',
        ex: `这家商店的水果是从国外进口的。|Zhè jiā shāngdiàn de shuǐguǒ shì cóng guówài jìn kǒu de.|Buah di toko ini diimpor dari luar negeri.
公司正在向年轻人推广新产品。|Gōngsī zhèngzài xiàng niánqīng rén tuīguǎng xīn chǎnpǐn.|Perusahaan sedang mempromosikan produk baru kepada anak muda.` },
      { t: 'Negosiasi: 谈判, 签合同, 双方', zh: '谈判 · 签合同', p: '<b>跟 … 谈判</b>; <b>跟 … 签合同</b>; <b>双方</b> = kedua belah pihak.',
        ex: `双方谈判了三天，终于签了合同。|Shuāngfāng tánpàn le sān tiān, zhōngyú qiān le hétong.|Kedua pihak berunding tiga hari, akhirnya menandatangani kontrak.
他向那家企业投资了一百万。|Tā xiàng nà jiā qǐyè tóu zī le yìbǎi wàn.|Dia berinvestasi satu juta di perusahaan itu.` },
      { t: 'Harga: 讨价还价, 优惠, 打折', zh: '讨价还价 · 优惠', p: '<b>讨价还价</b> adalah kata kerja tanpa objek. <b>优惠</b> lebih luas daripada 打折: potongan, bonus, syarat ringan.',
        ex: `在这个市场买东西可以讨价还价。|Zài zhège shìchǎng mǎi dōngxi kěyǐ tǎo jià huán jià.|Di pasar ini orang boleh tawar-menawar.
现在买，价格非常优惠。|Xiànzài mǎi, jiàgé fēicháng yōuhuì.|Beli sekarang harganya sangat istimewa.
去国外参加商务活动，别忘了带名片。|Qù guówài cānjiā shāngwù huódòng, bié wàng le dài míngpiàn.|Ke luar negeri untuk urusan bisnis, jangan lupa membawa kartu nama.` }
    ],
    dialogs: [
      { title: 'Menawar pesanan', lines: `
A|您好，这是我的名片。我是做国际贸易的。|Nín hǎo, zhè shì wǒ de míngpiàn. Wǒ shì zuò guójì màoyì de.|Halo, ini kartu nama saya. Saya bergerak di perdagangan internasional.
B|您好！我们是一家小企业，主要经营服装。|Nín hǎo! Wǒmen shì yì jiā xiǎo qǐyè, zhǔyào jīngyíng fúzhuāng.|Halo! Kami perusahaan kecil, terutama mengelola busana.
A|您的产品样式很特别，我想在印尼销售。|Nín de chǎnpǐn yàngshì hěn tèbié, wǒ xiǎng zài Yìnní xiāoshòu.|Model produk Anda unik, saya ingin menjualnya di Indonesia.
B|太好了！我们也想打开国外的市场。|Tài hǎo le! Wǒmen yě xiǎng dǎkāi guówài de shìchǎng.|Bagus! Kami juga ingin membuka pasar luar negeri.
A|一件一百块有点儿高，能不能优惠一点儿？|Yí jiàn yìbǎi kuài yǒudiǎnr gāo, néng bu néng yōuhuì yìdiǎnr?|Seratus yuan per potong agak tinggi, bisa kurang sedikit?
B|您真会讨价还价！如果买一千件，可以打八折。|Nín zhēn huì tǎo jià huán jià! Rúguǒ mǎi yìqiān jiàn, kěyǐ dǎ bā zhé.|Anda pandai menawar! Kalau beli seribu potong, bisa diskon 20 persen.
A|好，那我们明天就签合同吧。|Hǎo, nà wǒmen míngtiān jiù qiān hétong ba.|Baik, besok kita tanda tangani kontraknya.
B|没问题，双方都满意，才能一直合作下去。|Méi wèntí, shuāngfāng dōu mǎnyì, cái néng yìzhí hézuò xiàqu.|Tidak masalah, kerja sama bisa langgeng kalau kedua pihak puas.` }
    ],
    reading: { title: '两个卖鞋的人', id: 'Dua penjual sepatu', lines: `
有一家企业，想把自己的鞋卖到更多的国家。|Yǒu yì jiā qǐyè, xiǎng bǎ zìjǐ de xié màidào gèng duō de guójiā.|Ada perusahaan yang ingin menjual sepatunya ke lebih banyak negara.
老板让两个员工去一个很远的地方调查市场。|Lǎobǎn ràng liǎng ge yuángōng qù yí ge hěn yuǎn de dìfang diàochá shìchǎng.|Bosnya menyuruh dua karyawan menyelidiki pasar di tempat yang sangat jauh.
他们到了以后发现，那儿的人都不穿鞋。|Tāmen dào le yǐhòu fāxiàn, nàr de rén dōu bù chuān xié.|Setelah tiba, mereka mendapati orang di sana tidak memakai sepatu.
第一个人非常失望，立刻给老板打电话：“这儿没有人穿鞋，没有市场，我明天就回去。”|Dì yī ge rén fēicháng shīwàng, lìkè gěi lǎobǎn dǎ diànhuà: "Zhèr méiyǒu rén chuān xié, méiyǒu shìchǎng, wǒ míngtiān jiù huíqu."|Orang pertama sangat kecewa dan langsung menelepon bos: “Di sini tidak ada yang memakai sepatu, tidak ada pasar, besok saya pulang.”
第二个人却激动得不得了：“太好了！这儿的人都没有鞋，市场非常大！”|Dì èr ge rén què jīdòng de bùdéliǎo: "Tài hǎo le! Zhèr de rén dōu méiyǒu xié, shìchǎng fēicháng dà!"|Orang kedua malah bersemangat luar biasa: “Bagus sekali! Orang di sini belum punya sepatu, pasarnya sangat besar!”
老板听了，决定把推广产品的任务交给第二个人。|Lǎobǎn tīng le, juédìng bǎ tuīguǎng chǎnpǐn de rènwu jiāogěi dì èr ge rén.|Mendengar itu, bos memutuskan menyerahkan tugas promosi kepada orang kedua.
他先免费送给大家一些鞋，让他们试试，然后再慢慢地销售。|Tā xiān miǎnfèi sònggěi dàjiā yìxiē xié, ràng tāmen shìshi, ránhòu zài mànmàn de xiāoshòu.|Mula-mula dia memberikan beberapa sepatu gratis supaya orang mencobanya, lalu perlahan mulai menjual.
一年以后，那儿到处都能看到他们的鞋，公司的利润也增加了一倍。|Yì nián yǐhòu, nàr dàochù dōu néng kàndào tāmen de xié, gōngsī de lìrùn yě zēngjiā le yí bèi.|Setahun kemudian sepatu mereka terlihat di mana-mana, dan laba perusahaan menjadi dua kali lipat.
在商业上，悲观的人看到的是困难，乐观的人看到的是机会。|Zài shāngyè shang, bēiguān de rén kàndào de shì kùnnan, lèguān de rén kàndào de shì jīhuì.|Dalam bisnis, orang pesimis melihat kesulitan, orang optimis melihat kesempatan.`,
      qs: [
        ['老板让两个员工去做什么？', '调查市场', '买鞋', '签合同', '接待客人', 'Teks: 去一个很远的地方调查市场.'],
        ['第一个人为什么觉得没有市场？', '那儿的人不穿鞋', '鞋太贵了', '那儿的人太少', '已经有很多鞋店', 'Teks: 这儿没有人穿鞋，没有市场.'],
        ['第二个人先怎么推广产品？', '免费送鞋', '降低价格', '做广告', '请名人帮忙', 'Teks: 他先免费送给大家一些鞋，让他们试试.'],
        ['这个故事告诉我们什么？', '乐观的人能看到机会', '不要去很远的地方', '鞋一定要免费', '老板的话都对', 'Teks: 乐观的人看到的是机会.']
      ] },
    note: `<p>Kartu nama diberikan dan diterima dengan <b>dua tangan</b>, lalu dibaca sebentar sebelum disimpan. Festival belanja daring terbesar adalah <b>双十一</b> (Shuāng Shíyī, 11 November), yang dimulai Taobao Mall (kini Tmall) pada <b>2009</b>.</p>
<p><b>出口</b> bisa berarti “ekspor” atau “pintu keluar”; <b>进口</b> = impor, sedangkan pintu masuk adalah <b>入口</b>. Cara lisan untuk menawar: <b>砍价</b> (kǎn jià) dan <b>便宜点儿吧！</b></p>`
  },
  {
    id: '5-20', title: 'Uang dan bank', zh: '世界上最早的纸币',
    goals: ['Mengurus rekening, kurs dan pinjaman di bank', 'Bicara tentang belanja, denda dan ganti rugi', 'Membaca sejarah uang kertas pertama'],
    words: `
人民币|rénmínbì|yuan, mata uang Tiongkok|5|💴
汇率|huìlǜ|kurs|5|💱
兑换|duìhuàn|menukar (uang)|5
账户|zhànghù|rekening|5|🏦
贷款|dài kuǎn|pinjaman; meminjam (bank)|5
利息|lìxī|bunga (bank)|5
支票|zhīpiào|cek|5
支|zhī|(satuan pena, lagu, pasukan)|5
发票|fāpiào|faktur, nota resmi|5|🧾
收据|shōujù|kuitansi|5
结账|jié zhàng|membayar tagihan|5
押金|yājīn|uang jaminan, deposit|5
股票|gǔpiào|saham|5|📈
保险|bǎoxiǎn|asuransi; aman|5|☂️
税|shuì|pajak|5
欠|qiàn|berutang|5
财产|cáichǎn|harta|5
资金|zījīn|dana, modal|5
消费|xiāofèi|konsumsi; berbelanja|5
损失|sǔnshī|kerugian; rugi|5
赔偿|péicháng|mengganti rugi|5
罚款|fá kuǎn|denda; mendenda|5
破产|pò chǎn|bangkrut|5
节省|jiéshěng|menghemat|5
黄金|huángjīn|emas|5|🪙
银|yín|perak|5|🥈`,
    grammar: [
      { t: 'Menukar uang: 把 … 兑换成 …', zh: '兑换成', p: '<span class="pattern">把 + mata uang A + 兑换/换成 + mata uang B</span>.',
        ex: `我想把印尼盾兑换成人民币。|Wǒ xiǎng bǎ Yìnnídùn duìhuàn chéng rénmínbì.|Saya mau menukar rupiah menjadi yuan.
今天的汇率是多少？|Jīntiān de huìlǜ shì duōshao?|Berapa kurs hari ini?` },
      { t: 'Bank: 贷款, 利息, 账户', zh: '贷款 · 利息', p: '<b>向银行贷款</b> = meminjam dari bank. <b>支</b> juga satuan untuk pena: 一支笔.',
        ex: `他向银行贷款买了房子。|Tā xiàng yínháng dài kuǎn mǎi le fángzi.|Dia meminjam dari bank untuk membeli rumah.
把钱存在账户里，每年都有利息。|Bǎ qián cún zài zhànghù li, měi nián dōu yǒu lìxī.|Uang yang disimpan di rekening berbunga setiap tahun.
请借我一支笔，我要写支票。|Qǐng jiè wǒ yì zhī bǐ, wǒ yào xiě zhīpiào.|Tolong pinjami saya pena, saya mau menulis cek.` },
      { t: 'Membayar: 交押金, 交税, 罚款, 赔偿', zh: '交 · 罚 · 赔偿', p: '<b>交</b> + 押金/税/罚款. <b>罚款</b> dapat dipisah: 罚了他一百块钱. <b>赔偿</b> + 损失 atau orang.',
        ex: `租自行车要先交押金。|Zū zìxíngchē yào xiān jiāo yājīn.|Menyewa sepeda harus membayar deposit dulu.
你弄坏了别人的东西，就应该赔偿。|Nǐ nònghuài le biérén de dōngxi, jiù yīnggāi péicháng.|Kalau merusak barang orang, kamu harus mengganti rugi.
开车的时候打电话会被罚款。|Kāi chē de shíhou dǎ diànhuà huì bèi fá kuǎn.|Menelepon saat menyetir akan didenda.
收入高的人要多交税。|Shōurù gāo de rén yào duō jiāo shuì.|Orang berpenghasilan tinggi harus membayar pajak lebih banyak.` },
      { t: 'Di restoran dan toko: 结账, 发票, 收据', zh: '结账 · 发票', p: '<b>开发票</b> = membuatkan faktur resmi, dipakai untuk mengganti biaya kantor. Lebih santai: 买单 (mǎi dān).',
        ex: `服务员，结账！请给我开一张发票。|Fúwùyuán, jié zhàng! Qǐng gěi wǒ kāi yì zhāng fāpiào.|Pelayan, minta bonnya! Tolong buatkan faktur.
这是押金的收据，请放好。|Zhè shì yājīn de shōujù, qǐng fànghǎo.|Ini kuitansi depositnya, tolong disimpan baik-baik.` },
      { t: 'Kaya dan rugi: 欠, 损失, 破产, 节省', zh: '欠 · 损失 · 破产', p: '<b>欠</b> + orang + jumlah. <b>节省</b> = 节约, untuk uang, waktu dan tenaga.',
        ex: `他欠我五百块钱，至今没还。|Tā qiàn wǒ wǔbǎi kuài qián, zhìjīn méi huán.|Dia berutang lima ratus yuan kepada saya, sampai sekarang belum dibayar.
那家公司没有资金了，差点儿破产。|Nà jiā gōngsī méiyǒu zījīn le, chàdiǎnr pò chǎn.|Perusahaan itu kehabisan dana, hampir bangkrut.
他用全部财产买了股票，结果损失了一半。|Tā yòng quánbù cáichǎn mǎi le gǔpiào, jiéguǒ sǔnshī le yíbàn.|Dia memakai seluruh hartanya untuk membeli saham, akhirnya rugi separuh.
黄金比银贵得多。|Huángjīn bǐ yín guì de duō.|Emas jauh lebih mahal daripada perak.` }
    ],
    dialogs: [
      { title: 'Di bank', lines: `
A|您好，我想开一个账户。|Nín hǎo, wǒ xiǎng kāi yí ge zhànghù.|Halo, saya ingin membuka rekening.
B|请填一下这张表格，再给我您的护照。|Qǐng tián yíxià zhè zhāng biǎogé, zài gěi wǒ nín de hùzhào.|Tolong isi formulir ini, lalu berikan paspor Anda.
A|另外，我想兑换一些人民币。今天的汇率怎么样？|Lìngwài, wǒ xiǎng duìhuàn yìxiē rénmínbì. Jīntiān de huìlǜ zěnmeyàng?|Selain itu, saya mau menukar yuan. Bagaimana kurs hari ini?
B|比昨天好一点儿。您要存钱吗？存的时间越长，利息越高。|Bǐ zuótiān hǎo yìdiǎnr. Nín yào cún qián ma? Cún de shíjiān yuè cháng, lìxī yuè gāo.|Sedikit lebih baik daripada kemarin. Mau menabung? Makin lama disimpan, makin tinggi bunganya.
A|好，那先存一年吧。我还想买旅行保险。|Hǎo, nà xiān cún yì nián ba. Wǒ hái xiǎng mǎi lǚxíng bǎoxiǎn.|Baik, simpan setahun dulu. Saya juga ingin membeli asuransi perjalanan.
B|买保险请去那边的柜台。这是您的收据，请拿好。|Mǎi bǎoxiǎn qǐng qù nàbiān de guìtái. Zhè shì nín de shōujù, qǐng náhǎo.|Untuk asuransi silakan ke konter sebelah sana. Ini kuitansi Anda, tolong disimpan.
A|谢谢！现在年轻人消费都用手机，我还是喜欢来银行。|Xièxie! Xiànzài niánqīng rén xiāofèi dōu yòng shǒujī, wǒ háishi xǐhuan lái yínháng.|Terima kasih! Sekarang anak muda berbelanja dengan ponsel, saya tetap suka datang ke bank.
B|用手机可以节省时间，不过密码一定要保护好！|Yòng shǒujī kěyǐ jiéshěng shíjiān, búguò mìmǎ yídìng yào bǎohù hǎo!|Memakai ponsel menghemat waktu, tetapi kata sandinya harus dijaga baik-baik!` }
    ],
    reading: { title: '世界上最早的纸币', id: 'Uang kertas pertama di dunia', lines: `
今天，我们买东西用手机就能付款，非常方便。|Jīntiān, wǒmen mǎi dōngxi yòng shǒujī jiù néng fù kuǎn, fēicháng fāngbiàn.|Sekarang kita bisa membayar dengan ponsel, sangat praktis.
可是一千多年以前，在中国的四川，人们用的是铁钱。|Kěshì yìqiān duō nián yǐqián, zài Zhōngguó de Sìchuān, rénmen yòng de shì tiě qián.|Tetapi lebih dari seribu tahun lalu, di Sichuan, Tiongkok, orang memakai uang besi.
铁钱很重，又不值钱，买一点儿东西就要带很多，非常麻烦。|Tiě qián hěn zhòng, yòu bù zhí qián, mǎi yìdiǎnr dōngxi jiù yào dài hěn duō, fēicháng máfan.|Uang besi itu berat dan nilainya rendah; membeli sedikit barang pun harus membawa banyak, sangat merepotkan.
于是，有人想出了一个办法：把铁钱存在商人那里，商人给他写一张收据。|Yúshì, yǒu rén xiǎngchū le yí ge bànfǎ: bǎ tiě qián cún zài shāngrén nàlǐ, shāngrén gěi tā xiě yì zhāng shōujù.|Maka ada yang menemukan cara: uang besi dititipkan pada pedagang, dan pedagang menuliskan kuitansi.
需要钱的时候，拿着这张纸就可以兑换。|Xūyào qián de shíhou, ná zhe zhè zhāng zhǐ jiù kěyǐ duìhuàn.|Ketika perlu uang, kertas itu bisa ditukarkan.
后来，人们干脆直接用这种纸买东西，它的名字叫“交子”。|Hòulái, rénmen gāncuì zhíjiē yòng zhè zhǒng zhǐ mǎi dōngxi, tā de míngzi jiào "jiāozǐ".|Kemudian orang sekalian saja memakai kertas itu untuk berbelanja; namanya “jiaozi”.
可是，有的商人把别人的钱花光了，不能兑换，很多人受到了损失。|Kěshì, yǒude shāngrén bǎ biérén de qián huāguāng le, bù néng duìhuàn, hěn duō rén shòudào le sǔnshī.|Namun ada pedagang yang menghabiskan uang titipan sehingga tidak bisa menukarnya, dan banyak orang merugi.
后来，国家开始管理交子，并且规定了使用的办法。|Hòulái, guójiā kāishǐ guǎnlǐ jiāozǐ, bìngqiě guīdìng le shǐyòng de bànfǎ.|Kemudian negara mulai mengelola jiaozi dan menetapkan aturan pemakaiannya.
很多专家认为，交子是世界上最早的纸币。|Hěn duō zhuānjiā rènwéi, jiāozǐ shì shìjiè shang zuì zǎo de zhǐbì.|Banyak pakar berpendapat jiaozi adalah uang kertas pertama di dunia.`,
      qs: [
        ['一千多年以前，四川人用什么钱？', '铁钱', '黄金', '银', '支票', 'Teks: 在中国的四川，人们用的是铁钱.'],
        ['铁钱有什么问题？', '太重', '太少', '太贵', '容易破', 'Teks: 铁钱很重，又不值钱.'],
        ['“交子”最初是什么？', '商人写的收据', '国家发的工资', '一种保险', '银行的贷款', 'Teks: 商人给他写一张收据.'],
        ['为什么很多人受到了损失？', '有的商人花光了钱', '国家不让用交子', '铁钱丢了', '东西太贵了', 'Teks: 有的商人把别人的钱花光了，不能兑换.']
      ] },
    note: `<p>Satuan yuan: <b>元</b> (yuán, lisan <b>块</b>), <b>角</b> (jiǎo, lisan <b>毛</b>) = 0,1 yuan, dan <b>分</b> (fēn) = 0,01 yuan. <b>交子</b> muncul di Chengdu pada masa Dinasti Song Utara; pemerintah mengambil alih penerbitannya sekitar tahun 1023–1024.</p>
<p><b>保险</b> juga dipakai sebagai kata sifat, “aman”: 这样做比较保险. <b>纸币</b> (zhǐbì) = uang kertas, <b>硬币</b> (yìngbì) = uang logam, <b>铁</b> (tiě) = besi, hanzi yang sama dengan di 地铁.</p>`
  }
);
