/* Tahap 5, part 5: lessons 5-41 … 5-50. Same format as stage5.js. */
S5.push(
  {
    id: '5-41', title: 'Pikiran dan jiwa', zh: '庄子的梦',
    goals: ['Bicara tentang keadaan batin dan tekanan', 'Menunjuk inti masalah dengan 在于', 'Menduga dengan 或许'],
    words: `
心理|xīnlǐ|psikologi, kejiwaan|5|🧠
状态|zhuàngtài|keadaan|5
刺激|cìjī|merangsang; mengguncang|5
敏感|mǐngǎn|peka, sensitif|5
反应|fǎnyìng|reaksi; bereaksi|5
意义|yìyì|makna, arti penting|5
思想|sīxiǎng|pemikiran|5
个人|gèrén|pribadi, individu|5
糊涂|hútu|bingung, pikun|5|😵
模糊|móhu|kabur, tidak jelas|5
忽视|hūshì|mengabaikan|5
在于|zàiyú|terletak pada|5
深刻|shēnkè|mendalam|5
舒适|shūshì|nyaman|5|🛋️
休闲|xiūxián|bersantai|5
歇|xiē|beristirahat sebentar|5
瞎|xiā|buta; (berbuat) sembarangan|5
瞧|qiáo|melihat (lisan)|5|👀
闻|wén|mencium (bau)|5|👃
呆|dāi|bengong; tinggal|5
哲学|zhéxué|filsafat|5
彻底|chèdǐ|tuntas, sepenuhnya|5
痛苦|tòngkǔ|menderita; penderitaan|5
缓解|huǎnjiě|meredakan|5
感想|gǎnxiǎng|kesan, renungan|5
或许|huòxǔ|barangkali|5`,
    grammar: [
      { t: 'Terletak pada: 在于', zh: '……在于……', p: '<span class="pattern">意义 / 问题 / 关键 + 在于 + isi</span>: menunjuk inti persoalan.',
        ex: `问题在于我们没有时间。|Wèntí zàiyú wǒmen méiyǒu shíjiān.|Masalahnya adalah kita tidak punya waktu.
人生的意义在于什么？|Rénshēng de yìyì zàiyú shénme?|Di manakah letak makna hidup?` },
      { t: 'Barangkali: 或许', zh: '或许', p: 'Sama dengan 也许, sedikit lebih tertulis. Boleh di awal kalimat atau sesudah subjek.',
        ex: `或许他太累了，让他歇一会儿吧。|Huòxǔ tā tài lèi le, ràng tā xiē yíhuìr ba.|Barangkali dia terlalu lelah, biarkan dia istirahat sebentar.
你或许是对的。|Nǐ huòxǔ shì duì de.|Barangkali kamu benar.` },
      { t: 'Kata kerja lisan: 瞧, 闻, 瞎 + V, 呆', zh: '瞧 · 闻 · 瞎说 · 呆住', p: '<b>瞎 + kata kerja</b> = asal-asalan: 瞎说, 瞎想. <b>闻起来</b> = baunya. <b>呆住</b> = tertegun.',
        ex: `你别瞎说，我从来没去过。|Nǐ bié xiā shuō, wǒ cónglái méi qù guo.|Jangan asal bicara, saya tidak pernah ke sana.
瞧，这朵花闻起来多香！|Qiáo, zhè duǒ huā wén qǐlai duō xiāng!|Lihat, bunga ini harum sekali!
听到这个消息，他呆住了。|Tīngdào zhège xiāoxi, tā dāizhù le.|Mendengar kabar itu, dia tertegun.` },
      { t: 'Menjaga batin: 缓解, 忽视, 彻底', zh: '缓解压力 · 忽视 · 彻底', p: '<b>缓解</b> + 压力/疼痛/关系. <b>忽视</b> ↔ 重视. <b>彻底</b> + kata kerja = sampai tuntas.',
        ex: `听音乐可以缓解压力。|Tīng yīnyuè kěyǐ huǎnjiě yālì.|Mendengarkan musik bisa meredakan tekanan.
千万不要忽视心理健康。|Qiānwàn bú yào hūshì xīnlǐ jiànkāng.|Jangan sekali-kali mengabaikan kesehatan jiwa.
他的病彻底好了。|Tā de bìng chèdǐ hǎo le.|Penyakitnya sembuh total.` },
      { t: 'Jelas dan kabur: 深刻, 模糊, 糊涂, 敏感', zh: '深刻 · 模糊 · 糊涂 · 敏感', p: '<b>深刻</b> + 印象/思想. <b>模糊</b> untuk gambar dan ingatan, <b>糊涂</b> untuk orang.',
        ex: `这部电影给我留下了深刻的印象。|Zhè bù diànyǐng gěi wǒ liúxià le shēnkè de yìnxiàng.|Film ini meninggalkan kesan mendalam bagi saya.
时间太久，我的记忆已经模糊了。|Shíjiān tài jiǔ, wǒ de jìyì yǐjīng móhu le.|Sudah terlalu lama, ingatan saya kabur.
我真糊涂，把钥匙忘在家里了。|Wǒ zhēn hútu, bǎ yàoshi wàng zài jiā li le.|Saya ini pelupa, kuncinya tertinggal di rumah.
这只是我个人的看法。|Zhè zhǐshì wǒ gèrén de kànfǎ.|Ini hanya pendapat pribadi saya.
离婚以后，他痛苦了很长时间。|Lí hūn yǐhòu, tā tòngkǔ le hěn cháng shíjiān.|Setelah bercerai dia lama menderita.` }
    ],
    dialogs: [
      { title: 'Terlalu banyak tekanan', lines: `
A|你怎么呆呆地坐着？我叫你，你都没有反应。|Nǐ zěnme dāidāi de zuò zhe? Wǒ jiào nǐ, nǐ dōu méiyǒu fǎnyìng.|Kenapa kamu duduk bengong? Kupanggil pun tidak bereaksi.
B|对不起，我最近睡不好，心理状态很差。|Duìbuqǐ, wǒ zuìjìn shuì bu hǎo, xīnlǐ zhuàngtài hěn chà.|Maaf, belakangan aku susah tidur, keadaan batinku buruk.
A|是工作压力太大了吧？|Shì gōngzuò yālì tài dà le ba?|Tekanan kerjanya terlalu besar, ya?
B|或许是。一点儿小事就能刺激我，我变得特别敏感。|Huòxǔ shì. Yìdiǎnr xiǎoshì jiù néng cìjī wǒ, wǒ biàn de tèbié mǐngǎn.|Barangkali. Hal kecil saja bisa mengusikku, aku jadi sangat sensitif.
A|这个问题不能忽视。你应该歇几天。|Zhège wèntí bù néng hūshì. Nǐ yīnggāi xiē jǐ tiān.|Masalah ini tidak boleh diabaikan. Kamu harus istirahat beberapa hari.
B|可是项目还没做完呢。|Kěshì xiàngmù hái méi zuòwán ne.|Tapi proyeknya belum selesai.
A|瞧你，又在想工作！周末咱们去山里休闲一下，那儿的宾馆很舒适。|Qiáo nǐ, yòu zài xiǎng gōngzuò! Zhōumò zánmen qù shān li xiūxián yíxià, nàr de bīnguǎn hěn shūshì.|Tuh kan, mikir kerja lagi! Akhir pekan kita bersantai ke gunung, hotelnya nyaman.
B|闻闻花香，也许真能缓解压力。|Wénwen huā xiāng, yěxǔ zhēn néng huǎnjiě yālì.|Mencium wangi bunga mungkin memang bisa meredakan tekanan.
A|那就这么决定了，别瞎想了！|Nà jiù zhème juédìng le, bié xiā xiǎng le!|Sudah diputuskan, jangan berpikir macam-macam!` }
    ],
    reading: { title: '庄子的梦', id: 'Mimpi Zhuangzi', lines: `
庄子是中国古代有名的哲学家。他的思想很深刻，却常常用有趣的小故事来表达。|Zhuāngzǐ shì Zhōngguó gǔdài yǒumíng de zhéxuéjiā. Tā de sīxiǎng hěn shēnkè, què chángcháng yòng yǒuqù de xiǎo gùshi lái biǎodá.|Zhuangzi adalah filsuf terkenal Tiongkok kuno. Pemikirannya mendalam, tetapi sering disampaikan lewat cerita kecil yang menarik.
有一天，他做了一个梦。|Yǒu yì tiān, tā zuò le yí ge mèng.|Suatu hari dia bermimpi.
在梦里，他变成了一只蝴蝶，在花中间飞来飞去，又自由又快乐。|Zài mèng li, tā biànchéng le yì zhī húdié, zài huā zhōngjiān fēi lái fēi qù, yòu zìyóu yòu kuàilè.|Dalam mimpi dia menjadi kupu-kupu yang terbang ke sana kemari di antara bunga, bebas dan bahagia.
那时候，他彻底忘了自己是庄子。|Nà shíhou, tā chèdǐ wàng le zìjǐ shì Zhuāngzǐ.|Saat itu dia benar-benar lupa bahwa dirinya Zhuangzi.
忽然，他醒了，发现自己还躺在床上，还是原来的庄子。|Hūrán, tā xǐng le, fāxiàn zìjǐ hái tǎng zài chuáng shang, háishi yuánlái de Zhuāngzǐ.|Tiba-tiba dia terbangun, ternyata masih berbaring di tempat tidur, tetap Zhuangzi yang dulu.
他呆呆地想了很久，越想越糊涂：|Tā dāidāi de xiǎng le hěn jiǔ, yuè xiǎng yuè hútu:|Dia termenung lama, makin dipikir makin bingung:
“是庄子在梦里变成了蝴蝶，还是蝴蝶在梦里变成了庄子呢？”|"Shì Zhuāngzǐ zài mèng li biànchéng le húdié, háishi húdié zài mèng li biànchéng le Zhuāngzǐ ne?"|“Zhuangzi-kah yang bermimpi menjadi kupu-kupu, atau kupu-kupu yang bermimpi menjadi Zhuangzi?”
这个故事的意义在于：真和假的区别，有时候很模糊。|Zhège gùshi de yìyì zàiyú: zhēn hé jiǎ de qūbié, yǒu shíhou hěn móhu.|Makna cerita ini: batas antara nyata dan tidak nyata kadang kabur.
两千多年来，无论谁读了它，都会有自己的感想。|Liǎngqiān duō nián lái, wúlùn shéi dú le tā, dōu huì yǒu zìjǐ de gǎnxiǎng.|Selama dua ribu tahun lebih, siapa pun yang membacanya punya renungan sendiri.`,
      qs: [
        ['庄子是什么人？', '哲学家', '医生', '国王', '画家', 'Teks: 庄子是中国古代有名的哲学家.'],
        ['在梦里，庄子变成了什么？', '一只蝴蝶', '一朵花', '一只鸟', '另一个人', 'Teks: 他变成了一只蝴蝶.'],
        ['醒了以后，庄子为什么糊涂？', '不知道谁在做梦', '找不到自己的床', '忘了回家的路', '身体不舒服', 'Teks: 是庄子在梦里变成了蝴蝶，还是蝴蝶在梦里变成了庄子呢？'],
        ['作者认为这个故事说明什么？', '真和假的区别有时候很模糊', '睡觉很重要', '蝴蝶很漂亮', '哲学没有意思', 'Teks: 真和假的区别，有时候很模糊.']
      ] },
    note: `<p>Kisah <b>庄周梦蝶</b> (Zhuāng Zhōu mèng dié) menutup bab 《齐物论》 dalam kitab <b>《庄子》</b>. Yang dibahas pada kalimat terakhir hanyalah salah satu tafsiran; para ahli masih mendiskusikannya.</p>
<p>Bedakan <b>状态</b> (keadaan orang atau mesin saat ini), <b>状况</b> (kondisi kesehatan, ekonomi) dan <b>情况</b> (keadaan pada umumnya). <b>呆</b> juga berarti “tinggal, berdiam”: 在家呆着.</p>`
  },
  {
    id: '5-42', title: 'Menyampaikan pesan', zh: '晏子的回答',
    goals: ['Menitipkan dan menyampaikan pesan resmi', 'Berandai-andai dengan 假如', 'Membedakan 代表 dan 代替, 表明 dan 反映'],
    words: `
告别|gàobié|berpamitan, berpisah|5|👋
转告|zhuǎngào|menyampaikan (pesan)|5
答应|dāying|menyanggupi, mengiakan|5
请求|qǐngqiú|memohon; permohonan|5
劝|quàn|membujuk, menasihati|5
称|chēng|menyebut, menamai|5
反复|fǎnfù|berulang-ulang|5
表明|biǎomíng|menunjukkan dengan jelas|5
明确|míngquè|jelas, tegas|5
寻找|xúnzhǎo|mencari|5|🔍
反映|fǎnyìng|mencerminkan; melaporkan|5
逗|dòu|menggoda; lucu|5
废话|fèihuà|omong kosong|5
夸张|kuāzhāng|berlebihan|5
巧妙|qiǎomiào|cerdik|5
启发|qǐfā|memberi inspirasi|5
指导|zhǐdǎo|membimbing|5
代表|dàibiǎo|mewakili; wakil|5
代替|dàitì|menggantikan|5
合理|hélǐ|masuk akal, wajar|5
实话|shíhuà|perkataan jujur|5
周到|zhōudào|penuh perhatian, teliti|5
密切|mìqiè|erat|5
妨碍|fáng'ài|mengganggu, menghalangi|5
犹豫|yóuyù|ragu-ragu|5
假如|jiǎrú|seandainya|5`,
    grammar: [
      { t: 'Seandainya: 假如 … (就) …', zh: '假如……就……', p: 'Lebih tertulis daripada 如果; cocok untuk pengandaian yang belum tentu terjadi.',
        ex: `假如你是我，你会怎么办？|Jiǎrú nǐ shì wǒ, nǐ huì zěnme bàn?|Seandainya kamu jadi saya, apa yang akan kamu lakukan?
假如明天下雨，活动就取消。|Jiǎrú míngtiān xià yǔ, huódòng jiù qǔxiāo.|Seandainya besok hujan, acaranya dibatalkan.` },
      { t: 'Mewakili dan menggantikan: 代表 vs 代替', zh: '代表 · 代替', p: '<b>代表</b> = berbicara atas nama; <b>代替</b> = mengisi tempat sesuatu.',
        ex: `我代表公司欢迎你们。|Wǒ dàibiǎo gōngsī huānyíng nǐmen.|Atas nama perusahaan saya menyambut kalian.
机器不能完全代替人。|Jīqì bù néng wánquán dàitì rén.|Mesin tidak bisa sepenuhnya menggantikan manusia.` },
      { t: 'Pesan dan permintaan: 转告, 答应, 请求, 劝', zh: '转告 · 答应 · 请求 · 劝', p: '<b>劝</b> + orang + (别) + kata kerja. <b>向</b> + orang + <b>告别</b>.',
        ex: `请转告他，会议推迟了。|Qǐng zhuǎngào tā, huìyì tuīchí le.|Tolong sampaikan kepadanya, rapatnya ditunda.
妈妈犹豫了半天，才答应我的请求。|Māma yóuyù le bàntiān, cái dāying wǒ de qǐngqiú.|Ibu lama ragu-ragu, baru menyanggupi permintaan saya.
我劝他别抽烟了。|Wǒ quàn tā bié chōu yān le.|Saya menasihatinya agar berhenti merokok.
他向朋友们告别，上了火车。|Tā xiàng péngyoumen gàobié, shàng le huǒchē.|Dia berpamitan kepada teman-temannya dan naik kereta.` },
      { t: 'Cara berbicara: 说实话, 废话, 夸张, 逗, 称', zh: '说实话 · 别说废话', p: '<b>说实话，…</b> = jujur saja. <b>逗</b> + orang + 笑 = membuat tertawa. <span class="pattern">称 A 为 B</span>.',
        ex: `说实话，我不太喜欢这个颜色。|Shuō shíhuà, wǒ bú tài xǐhuan zhège yánsè.|Jujur saja, saya kurang suka warna ini.
他说话很夸张，常常逗大家笑。|Tā shuō huà hěn kuāzhāng, chángcháng dòu dàjiā xiào.|Bicaranya berlebihan, sering membuat semua tertawa.
北京人称小街道为胡同。|Běijīng rén chēng xiǎo jiēdào wéi hútòng.|Orang Beijing menyebut jalan kecil “hutong”.` },
      { t: 'Menunjukkan: 表明 vs 反映', zh: '表明 · 反映', p: '<b>表明</b> + kesimpulan atau sikap. <b>反映</b> = mencerminkan keadaan; 向…反映 = melapor.',
        ex: `研究表明，睡觉能帮助记忆。|Yánjiū biǎomíng, shuìjiào néng bāngzhù jìyì.|Penelitian menunjukkan bahwa tidur membantu ingatan.
这本小说反映了农村的生活。|Zhè běn xiǎoshuō fǎnyìng le nóngcūn de shēnghuó.|Novel ini mencerminkan kehidupan desa.
在教授的指导下，他反复修改论文。|Zài jiàoshòu de zhǐdǎo xià, tā fǎnfù xiūgǎi lùnwén.|Di bawah bimbingan profesor, dia berulang kali merevisi skripsinya.
这两家公司关系密切，价格也很合理。|Zhè liǎng jiā gōngsī guānxì mìqiè, jiàgé yě hěn hélǐ.|Kedua perusahaan ini berhubungan erat, harganya pun wajar.` }
    ],
    dialogs: [
      { title: 'Menitip pesan', lines: `
A|您好，请问王经理在吗？|Nín hǎo, qǐngwèn Wáng jīnglǐ zài ma?|Selamat siang, Manajer Wang ada?
B|他出差了。假如有急事，我可以转告他。|Tā chū chāi le. Jiǎrú yǒu jíshì, wǒ kěyǐ zhuǎngào tā.|Beliau sedang dinas. Kalau ada hal mendesak, bisa saya sampaikan.
A|我代表上海的一家公司，想跟他谈合作的事。|Wǒ dàibiǎo Shànghǎi de yì jiā gōngsī, xiǎng gēn tā tán hézuò de shì.|Saya mewakili sebuah perusahaan di Shanghai, ingin membicarakan kerja sama.
B|好的，您能说得明确一点儿吗？|Hǎo de, nín néng shuō de míngquè yìdiǎnr ma?|Baik, bisa lebih jelas?
A|我们在寻找新的合作伙伴，希望下周能见面。|Wǒmen zài xúnzhǎo xīn de hézuò huǒbàn, xīwàng xià zhōu néng jiàn miàn.|Kami sedang mencari mitra baru dan berharap bisa bertemu minggu depan.
B|说实话，他下周很忙，不过我会劝他安排时间。|Shuō shíhuà, tā xià zhōu hěn máng, búguò wǒ huì quàn tā ānpái shíjiān.|Jujur saja, minggu depan beliau sibuk, tetapi akan saya bujuk agar menyediakan waktu.
A|太感谢了！您想得真周到。|Tài gǎnxiè le! Nín xiǎng de zhēn zhōudào.|Terima kasih banyak! Anda sangat perhatian.
B|不客气。他一答应，我就马上联系您。|Bú kèqi. Tā yì dāying, wǒ jiù mǎshàng liánxì nín.|Sama-sama. Begitu beliau setuju, saya langsung hubungi Anda.
A|那我不妨碍您工作了，再见！|Nà wǒ bù fáng'ài nín gōngzuò le, zàijiàn!|Kalau begitu saya tidak mengganggu pekerjaan Anda lagi, sampai jumpa!` }
    ],
    reading: { title: '晏子的回答', id: 'Jawaban Yanzi', lines: `
两千五百多年前，齐国有一个人叫晏子。他个子很矮，却非常会说话。|Liǎngqiān wǔbǎi duō nián qián, Qíguó yǒu yí ge rén jiào Yànzǐ. Tā gèzi hěn ǎi, què fēicháng huì shuō huà.|Dua ribu lima ratus tahun lebih yang lalu, di negara Qi ada orang bernama Yanzi. Badannya pendek, tetapi pandai berbicara.
有一次，他代表齐国去楚国。|Yǒu yí cì, tā dàibiǎo Qíguó qù Chǔguó.|Suatu kali dia pergi ke negara Chu mewakili Qi.
楚国人想逗他，就在大门旁边开了一个小门，请他从那儿进去。|Chǔguó rén xiǎng dòu tā, jiù zài dàmén pángbiān kāi le yí ge xiǎo mén, qǐng tā cóng nàr jìnqu.|Orang Chu ingin mengolok-oloknya: mereka membuat pintu kecil di samping gerbang dan memintanya masuk dari situ.
晏子没有犹豫，马上说：“这是狗洞。假如我来的是‘狗国’，我就从这儿进。请问，楚国是什么国家？”|Yànzǐ méiyǒu yóuyù, mǎshàng shuō: "Zhè shì gǒu dòng. Jiǎrú wǒ lái de shì 'gǒu guó', wǒ jiù cóng zhèr jìn. Qǐngwèn, Chǔguó shì shénme guójiā?"|Tanpa ragu Yanzi berkata: “Ini lubang anjing. Seandainya saya datang ke ‘negara anjing’, saya masuk dari sini. Numpang tanya, Chu ini negara apa?”
楚国人没有办法，只好请他从大门进去。|Chǔguó rén méiyǒu bànfǎ, zhǐhǎo qǐng tā cóng dàmén jìnqu.|Orang Chu tidak bisa berkutik dan terpaksa mempersilakannya lewat gerbang.
国王见到晏子，故意问：“齐国没有人了吗？怎么让你来？”|Guówáng jiàndào Yànzǐ, gùyì wèn: "Qíguó méiyǒu rén le ma? Zěnme ràng nǐ lái?"|Raja sengaja bertanya kepada Yanzi: “Apakah di Qi sudah tidak ada orang? Kenapa kamu yang datang?”
晏子说：“我们有个规定：有本领的人去见有本领的国王，没有本领的人去见没有本领的国王。我最没有本领，所以来了这儿。”|Yànzǐ shuō: "Wǒmen yǒu ge guīdìng: yǒu běnlǐng de rén qù jiàn yǒu běnlǐng de guówáng, méiyǒu běnlǐng de rén qù jiàn méiyǒu běnlǐng de guówáng. Wǒ zuì méiyǒu běnlǐng, suǒyǐ lái le zhèr."|Yanzi menjawab: “Kami punya aturan: orang cakap menemui raja yang cakap, orang tak cakap menemui raja yang tak cakap. Saya yang paling tidak cakap, maka saya ke sini.”
晏子的回答没有一句废话，又巧妙又有力，今天读起来还能给我们启发。|Yànzǐ de huídá méiyǒu yí jù fèihuà, yòu qiǎomiào yòu yǒulì, jīntiān dú qǐlai hái néng gěi wǒmen qǐfā.|Jawaban Yanzi tanpa sepatah kata pun yang sia-sia, cerdik dan kuat, dan sampai sekarang masih memberi inspirasi.`,
      qs: [
        ['晏子为什么去楚国？', '代表齐国', '找工作', '看朋友', '买东西', 'Teks: 他代表齐国去楚国.'],
        ['楚国人为什么开了一个小门？', '想逗晏子', '大门坏了', '为了安全', '客人太多', 'Teks: 楚国人想逗他，就在大门旁边开了一个小门.'],
        ['晏子最后从哪儿进去？', '大门', '小门', '窗户', '狗洞', 'Teks: 只好请他从大门进去.'],
        ['晏子对国王说的话是什么意思？', '国王没有本领', '齐国没有人', '楚国很漂亮', '他想留在楚国', 'Teks: 没有本领的人去见没有本领的国王 … 所以来了这儿.']
      ] },
    note: `<p>Kisah <b>晏子使楚</b> (Yànzǐ shǐ Chǔ) berasal dari kitab <b>《晏子春秋》</b>. Yanzi adalah perdana menteri negara Qi; dialognya kemungkinan sudah dipoles oleh penulisnya.</p>
<p><b>反映</b> (mencerminkan) dan <b>反应</b> (reaksi) sama-sama fǎnyìng. <b>答应</b> dibaca <b>dā</b>ying, sedangkan 回答 dibaca huí<b>dá</b>.</p>`
  },
  {
    id: '5-43', title: 'Melatih kemampuan', zh: '卖油的老人',
    goals: ['Menjelaskan cara belajar dan berlatih', 'Memakai 善于 dan 把…结合起来', 'Membedakan 培养 dan 培训, 改正 dan 调整'],
    words: `
培养|péiyǎng|membina, memupuk|5|🌱
培训|péixùn|melatih; pelatihan|5
掌握|zhǎngwò|menguasai|5
基本|jīběn|dasar; pada dasarnya|5
补充|bǔchōng|menambahkan, melengkapi|5
吸取|xīqǔ|memetik (pelajaran)|5
参考|cānkǎo|merujuk; referensi|5
改正|gǎizhèng|membetulkan|5|✅
调整|tiáozhěng|menyesuaikan|5
运用|yùnyòng|menerapkan, memakai|5
实用|shíyòng|praktis|5
常识|chángshí|pengetahuan umum|5
程度|chéngdù|tingkat, derajat|5
完善|wánshàn|menyempurnakan; sempurna|5
结合|jiéhé|menggabungkan|5
记录|jìlù|mencatat; catatan|5|📝
确认|quèrèn|memastikan, konfirmasi|5
目录|mùlù|daftar isi|5
单元|dānyuán|unit|5
重复|chóngfù|mengulang|5|🔁
集中|jízhōng|memusatkan|5
参与|cānyù|ikut serta|5
细节|xìjié|rincian|5
指挥|zhǐhuī|memimpin, mengarahkan|5
善于|shànyú|pandai (melakukan)|5
灵活|línghuó|luwes, fleksibel|5`,
    grammar: [
      { t: 'Pandai dalam: 善于', zh: '善于 + V', p: 'Kemampuan karena bakat dan latihan. Bentuk negatif: 不善于. Lebih tertulis daripada 很会.',
        ex: `她善于跟别人交流。|Tā shànyú gēn biérén jiāoliú.|Dia pandai berkomunikasi dengan orang.
善于发现问题的人进步更快。|Shànyú fāxiàn wèntí de rén jìnbù gèng kuài.|Orang yang pandai menemukan masalah lebih cepat maju.` },
      { t: 'Menggabungkan: 把 A 和 B 结合起来', zh: '把……和……结合起来', p: '<span class="pattern">把 + A + 和 + B + 结合起来</span>.',
        ex: `我们应该把理论和实践结合起来。|Wǒmen yīnggāi bǎ lǐlùn hé shíjiàn jiéhé qǐlai.|Kita harus menggabungkan teori dan praktik.
把听和说结合起来练习，效果更好。|Bǎ tīng hé shuō jiéhé qǐlai liànxí, xiàoguǒ gèng hǎo.|Latihan yang menggabungkan mendengar dan berbicara lebih efektif.` },
      { t: 'Menguasai dan memakai: 掌握, 运用', zh: '掌握 · 运用', p: '<b>掌握</b> + 技术/语言/知识. <b>运用</b> = memakai pengetahuan secara nyata. Beda dengan <b>把握</b> 机会.',
        ex: `他已经掌握了基本的语法。|Tā yǐjīng zhǎngwò le jīběn de yǔfǎ.|Dia sudah menguasai tata bahasa dasar.
要学会灵活运用这些知识。|Yào xuéhuì línghuó yùnyòng zhèxiē zhīshi.|Belajarlah memakai pengetahuan ini secara luwes.` },
      { t: 'Memperbaiki: 改正, 调整, 补充, 完善, 吸取', zh: '改正 · 调整 · 补充 · 完善', p: '<b>改正</b> + 错误. <b>调整</b> + 时间/计划. <b>补充</b> + yang kurang. <b>完善</b> + 制度. <b>吸取</b> + 教训.',
        ex: `请改正错误的句子。|Qǐng gǎizhèng cuòwù de jùzi.|Betulkan kalimat yang salah.
天气变了，我们调整一下计划吧。|Tiānqì biàn le, wǒmen tiáozhěng yíxià jìhuà ba.|Cuacanya berubah, mari sesuaikan rencana.
吸取这次的教训，把制度完善起来。|Xīqǔ zhè cì de jiàoxùn, bǎ zhìdù wánshàn qǐlai.|Petik pelajaran kali ini dan sempurnakan aturannya.
我再补充一个细节。|Wǒ zài bǔchōng yí ge xìjié.|Saya tambahkan satu rincian lagi.` },
      { t: 'Membina: 培养 vs 培训', zh: '培养 · 培训', p: '<b>培养</b> = jangka panjang (kebiasaan, minat, orang). <b>培训</b> = kursus singkat untuk pekerjaan.',
        ex: `父母应该培养孩子的好习惯。|Fùmǔ yīnggāi péiyǎng háizi de hǎo xíguàn.|Orang tua hendaknya memupuk kebiasaan baik anak.
新员工要参加三天的培训。|Xīn yuángōng yào cānjiā sān tiān de péixùn.|Karyawan baru harus mengikuti pelatihan tiga hari.
请确认一下时间和地点。|Qǐng quèrèn yíxià shíjiān hé dìdiǎn.|Mohon pastikan waktu dan tempatnya.
警察在路上指挥交通。|Jǐngchá zài lù shang zhǐhuī jiāotōng.|Polisi mengatur lalu lintas di jalan.
这些安全常识可以给你做参考。|Zhèxiē ānquán chángshí kěyǐ gěi nǐ zuò cānkǎo.|Pengetahuan keselamatan ini bisa menjadi rujukanmu.` }
    ],
    dialogs: [
      { title: 'Rahasia belajar bahasa', lines: `
A|你的汉语已经达到这个程度了！是怎么学的？|Nǐ de Hànyǔ yǐjīng dádào zhège chéngdù le! Shì zěnme xué de?|Mandarinmu sudah sampai tingkat ini! Bagaimana belajarnya?
B|方法很简单：每天集中学习一个小时，重复练习。|Fāngfǎ hěn jiǎndān: měi tiān jízhōng xuéxí yí ge xiǎoshí, chóngfù liànxí.|Caranya sederhana: belajar fokus satu jam sehari dan mengulang latihan.
A|你用什么书？|Nǐ yòng shénme shū?|Kamu pakai buku apa?
B|这本。你看目录，一共十个单元，内容很实用。|Zhè běn. Nǐ kàn mùlù, yígòng shí ge dānyuán, nèiróng hěn shíyòng.|Yang ini. Lihat daftar isinya, ada sepuluh unit, isinya praktis.
A|生词那么多，怎么掌握呢？|Shēngcí nàme duō, zěnme zhǎngwò ne?|Kata barunya sebanyak itu, bagaimana menguasainya?
B|我把新词记录下来，再用它们写句子。|Wǒ bǎ xīn cí jìlù xiàlai, zài yòng tāmen xiě jùzi.|Kucatat kata barunya, lalu kupakai untuk membuat kalimat.
A|写错了怎么办？|Xiěcuò le zěnme bàn?|Kalau salah tulis?
B|请老师帮我改正。最重要的是参与，多跟中国人聊天。|Qǐng lǎoshī bāng wǒ gǎizhèng. Zuì zhòngyào de shì cānyù, duō gēn Zhōngguó rén liáo tiān.|Minta guru membetulkan. Yang terpenting ikut serta, banyak mengobrol dengan orang Tiongkok.
A|有道理！我也要调整一下学习方法。|Yǒu dàolǐ! Wǒ yě yào tiáozhěng yíxià xuéxí fāngfǎ.|Masuk akal! Aku juga mau menyesuaikan cara belajarku.` }
    ],
    reading: { title: '卖油的老人', id: 'Kakek penjual minyak', lines: `
差不多一千年前，有一个人叫陈尧咨。他善于射箭，因此非常骄傲。|Chàbuduō yìqiān nián qián, yǒu yí ge rén jiào Chén Yáozī. Tā shànyú shè jiàn, yīncǐ fēicháng jiāo'ào.|Hampir seribu tahun lalu ada orang bernama Chen Yaozi. Dia mahir memanah dan karena itu sangat sombong.
一天，他在花园里练习，一位卖油的老人停下来看。|Yì tiān, tā zài huāyuán li liànxí, yí wèi mài yóu de lǎorén tíng xiàlai kàn.|Suatu hari dia berlatih di kebun, dan seorang kakek penjual minyak berhenti menonton.
他射了十次，中了八九次，老人只是点了点头。|Tā shè le shí cì, zhòng le bā jiǔ cì, lǎorén zhǐshì diǎn le diǎn tóu.|Dari sepuluh panah, delapan atau sembilan kena, tetapi si kakek hanya mengangguk.
陈尧咨问：“你也会射箭吗？我射得不好吗？”|Chén Yáozī wèn: "Nǐ yě huì shè jiàn ma? Wǒ shè de bù hǎo ma?"|Chen Yaozi bertanya: “Kamu bisa memanah juga? Apa panahanku kurang bagus?”
老人说：“没什么特别的，只是手熟。”陈尧咨生气了：“你怎么敢轻视我！”|Lǎorén shuō: "Méi shénme tèbié de, zhǐshì shǒu shú." Chén Yáozī shēng qì le: "Nǐ zěnme gǎn qīngshì wǒ!"|Kakek itu berkata: “Tidak ada yang istimewa, cuma tangan yang sudah terbiasa.” Chen Yaozi marah: “Berani sekali kamu meremehkanku!”
老人没有生气。他把一个瓶子放在地上，又把一枚中间有洞的钱放在瓶子口上。|Lǎorén méiyǒu shēng qì. Tā bǎ yí ge píngzi fàng zài dìshang, yòu bǎ yì méi zhōngjiān yǒu dòng de qián fàng zài píngzi kǒu shang.|Kakek itu tidak marah. Dia menaruh botol di tanah dan meletakkan uang logam berlubang di mulutnya.
然后，他慢慢地倒油。油从小洞里流进瓶子，钱上居然一点儿油也没有！|Ránhòu, tā mànmàn de dào yóu. Yóu cóng xiǎo dòng li liújìn píngzi, qián shang jūrán yìdiǎnr yóu yě méiyǒu!|Lalu dia perlahan menuang minyak. Minyaknya mengalir lewat lubang kecil itu, dan uangnya sama sekali tidak terkena minyak!
老人说：“我也没有什么了不起的，只是重复的次数多，手熟了。”|Lǎorén shuō: "Wǒ yě méiyǒu shénme liǎobuqǐ de, zhǐshì chóngfù de cìshù duō, shǒu shú le."|Kakek itu berkata: “Saya juga tidak hebat, hanya sering mengulang sampai tangan terbiasa.”
陈尧咨听了，笑着送老人走了。|Chén Yáozī tīng le, xiào zhe sòng lǎorén zǒu le.|Mendengar itu Chen Yaozi tertawa dan mengantar kakek itu pergi.`,
      qs: [
        ['陈尧咨为什么很骄傲？', '他善于射箭', '他很有钱', '他会卖油', '他有一个大花园', 'Teks: 他善于射箭，因此非常骄傲.'],
        ['看了射箭，老人怎么样？', '只是点了点头', '高兴得鼓掌', '害怕得跑了', '请他当老师', 'Teks: 老人只是点了点头.'],
        ['老人倒油的时候，什么让人吃惊？', '钱上没有油', '瓶子破了', '油很便宜', '他倒得很快', 'Teks: 钱上居然一点儿油也没有.'],
        ['老人认为自己为什么能做到？', '重复的次数多', '瓶子很大', '运气好', '有好老师', 'Teks: 只是重复的次数多，手熟了.']
      ] },
    note: `<p>Cerita 《卖油翁》 ditulis <b>Ouyang Xiu</b> (欧阳修) dalam 《归田录》 dan dipelajari di buku pelajaran SMP Tiongkok. Peribahasa yang cocok: <b>熟能生巧</b> (shú néng shēng qiǎo), “terbiasa melahirkan kemahiran”. <b>枚</b> (méi) = kata bilangan untuk koin dan medali.</p>
<p>Kosakata bantu: <b>射箭</b> (shè jiàn) memanah, <b>中</b> (zhòng, nada 4) mengenai sasaran, <b>瓶子</b> (píngzi) botol (aslinya labu 葫芦). <b>记录</b> = catatan, <b>纪录</b> = rekor; keduanya jìlù.</p>`
  },
  {
    id: '5-44', title: 'Relawan dan kerja sama', zh: '三轮车上的爱心',
    goals: ['Mendaftar menjadi relawan dan mengatur kegiatan', 'Memakai 从事, 事先 dan 为…做贡献', 'Membedakan 热心 dan 热爱'],
    words: `
志愿者|zhìyuànzhě|relawan|5|🤝
捐|juān|menyumbang|5
爱心|àixīn|kasih, kepedulian|5|💗
自愿|zìyuàn|sukarela|5
活跃|huóyuè|aktif, hidup (suasana)|5
热心|rèxīn|ringan tangan, antusias membantu|5
热爱|rè'ài|sangat mencintai|5
组合|zǔhé|menggabungkan; grup|5
劳动|láodòng|bekerja; kerja|5
从事|cóngshì|menekuni, bekerja di bidang|5
行业|hángyè|bidang usaha|5
行动|xíngdòng|bertindak; tindakan|5
光临|guānglín|berkunjung (sopan)|5
主人|zhǔrén|tuan rumah, pemilik|5
成人|chéngrén|orang dewasa|5
贡献|gòngxiàn|sumbangsih; menyumbangkan|5
传播|chuánbō|menyebarkan|5
广泛|guǎngfàn|luas|5
集合|jíhé|berkumpul|5
事先|shìxiān|sebelumnya, terlebih dulu|5
事物|shìwù|hal, benda|5
人类|rénlèi|umat manusia|5
妇女|fùnǚ|perempuan|5
女士|nǚshì|nyonya, ibu (sapaan)|5
干活儿|gàn huór|bekerja (fisik)|5
无数|wúshù|tak terhitung|5`,
    grammar: [
      { t: 'Bekerja di bidang: 从事', zh: '从事 + bidang', p: '<span class="pattern">从事 + 教育 / 研究 / … + 工作</span>. Tidak dipakai dengan nama jabatan (bukan 从事老师).',
        ex: `他从事教育工作三十年了。|Tā cóngshì jiàoyù gōngzuò sānshí nián le.|Dia sudah tiga puluh tahun bekerja di bidang pendidikan.
这个行业的竞争非常激烈。|Zhège hángyè de jìngzhēng fēicháng jīliè.|Persaingan di bidang usaha ini sangat sengit.` },
      { t: 'Menyumbang bagi: 为 … 做贡献', zh: '为……做出贡献', p: '<span class="pattern">为 + penerima + 做(出) + (sifat) + 贡献</span>.',
        ex: `科学家为人类做出了巨大的贡献。|Kēxuéjiā wèi rénlèi zuòchū le jùdà de gòngxiàn.|Para ilmuwan memberi sumbangsih besar bagi umat manusia.
她给学校捐了一千本书。|Tā gěi xuéxiào juān le yìqiān běn shū.|Dia menyumbangkan seribu buku kepada sekolah.` },
      { t: 'Terlebih dulu: 事先', zh: '事先', p: 'Kata waktu sebelum kata kerja: 事先准备/通知/说好. Lawannya 事后.',
        ex: `你来以前，请事先打个电话。|Nǐ lái yǐqián, qǐng shìxiān dǎ ge diànhuà.|Sebelum datang, tolong telepon dulu.
事先没准备好，就容易出错。|Shìxiān méi zhǔnbèi hǎo, jiù róngyì chū cuò.|Kalau tidak disiapkan dulu, mudah salah.` },
      { t: 'Hati yang hangat: 热心 vs 热爱', zh: '热心 · 热爱 · 活跃', p: '<b>热心</b> = suka menolong. <b>热爱</b> + 工作/生活/祖国. <b>活跃</b> = aktif, hidup suasananya.',
        ex: `我们的邻居是一个热心人。|Wǒmen de línjū shì yí ge rèxīn rén.|Tetangga kami orang yang suka menolong.
她热爱自己的工作。|Tā rè'ài zìjǐ de gōngzuò.|Dia sangat mencintai pekerjaannya.
今天课上的气氛很活跃。|Jīntiān kè shang de qìfēn hěn huóyuè.|Suasana kelas hari ini hidup.
参加活动是自愿的。|Cānjiā huódòng shì zìyuàn de.|Ikut kegiatan ini sukarela.` },
      { t: 'Di acara: 光临, 集合, 传播', zh: '欢迎光临 · 集合', p: '<b>欢迎光临</b> diucapkan toko dan tuan rumah. <b>集合</b> + di tempat. <b>传播</b> + 知识/消息/病毒.',
        ex: `女士们，先生们，欢迎光临！|Nǚshìmen, xiānshengmen, huānyíng guānglín!|Hadirin sekalian, selamat datang!
这个消息传播得很快。|Zhège xiāoxi chuánbō de hěn kuài.|Kabar ini menyebar cepat.
孩子对新事物总是很好奇。|Háizi duì xīn shìwù zǒngshì hěn hàoqí.|Anak-anak selalu penasaran pada hal baru.
成人票五十块，儿童票二十五块。|Chéngrén piào wǔshí kuài, értóng piào èrshíwǔ kuài.|Tiket dewasa 50 yuan, tiket anak 25 yuan.
五月一日是劳动节，三月八日是妇女节。|Wǔyuè yī rì shì Láodòng Jié, sānyuè bā rì shì Fùnǚ Jié.|1 Mei Hari Buruh, 8 Maret Hari Perempuan.
那个组合有四个人，他们的歌流传广泛。|Nàge zǔhé yǒu sì ge rén, tāmen de gē liúchuán guǎngfàn.|Grup itu beranggota empat orang, lagunya tersebar luas.
小狗在门口等主人回家。|Xiǎo gǒu zài ménkǒu děng zhǔrén huí jiā.|Anjing kecil itu menunggu tuannya pulang di depan pintu.` }
    ],
    dialogs: [
      { title: 'Mendaftar jadi relawan', lines: `
A|您好！我想当志愿者，可以吗？|Nín hǎo! Wǒ xiǎng dāng zhìyuànzhě, kěyǐ ma?|Halo! Saya ingin jadi relawan, bisa?
B|当然欢迎！您从事什么行业？|Dāngrán huānyíng! Nín cóngshì shénme hángyè?|Tentu! Anda bekerja di bidang apa?
A|我是护士，周末有时间。|Wǒ shì hùshi, zhōumò yǒu shíjiān.|Saya perawat, akhir pekan ada waktu.
B|太好了！星期天我们去看望老人，特别需要像您这样热心的人。|Tài hǎo le! Xīngqītiān wǒmen qù kànwàng lǎorén, tèbié xūyào xiàng nín zhèyàng rèxīn de rén.|Bagus! Minggu kami mengunjungi lansia, sangat butuh orang yang suka menolong seperti Anda.
A|我要事先准备什么吗？|Wǒ yào shìxiān zhǔnbèi shénme ma?|Apa yang harus saya siapkan dulu?
B|不用，带着爱心来就行。早上八点在门口集合。|Búyòng, dài zhe àixīn lái jiù xíng. Zǎoshang bā diǎn zài ménkǒu jíhé.|Tidak perlu, cukup bawa kepedulian. Kumpul pukul delapan pagi di depan pintu.
A|需要干活儿吗？|Xūyào gàn huór ma?|Perlu kerja fisik?
B|需要，比如打扫房间。大家都是自愿参加的。|Xūyào, bǐrú dǎsǎo fángjiān. Dàjiā dōu shì zìyuàn cānjiā de.|Perlu, misalnya membersihkan kamar. Semua ikut secara sukarela.
A|好，我还想捐一些衣服。|Hǎo, wǒ hái xiǎng juān yìxiē yīfu.|Baik, saya juga ingin menyumbangkan beberapa baju.
B|谢谢您，张女士！有行动，才有改变。|Xièxie nín, Zhāng nǚshì! Yǒu xíngdòng, cái yǒu gǎibiàn.|Terima kasih, Bu Zhang! Ada tindakan, baru ada perubahan.` }
    ],
    reading: { title: '三轮车上的爱心', id: 'Kasih di atas becak', lines: `
白方礼是天津的一位普通老人，一辈子靠蹬三轮车生活。|Bái Fānglǐ shì Tiānjīn de yí wèi pǔtōng lǎorén, yíbèizi kào dēng sānlúnchē shēnghuó.|Bai Fangli adalah kakek biasa di Tianjin yang seumur hidup mencari nafkah dengan mengayuh becak.
七十多岁的时候，他本来应该在家休息了。|Qīshí duō suì de shíhou, tā běnlái yīnggāi zài jiā xiūxi le.|Pada usia tujuh puluhan seharusnya dia sudah beristirahat di rumah.
可是他听说，有些孩子因为家里穷，不能上学，心里很难过。|Kěshì tā tīngshuō, yǒuxiē háizi yīnwèi jiā li qióng, bù néng shàng xué, xīnli hěn nánguò.|Tetapi dia mendengar ada anak-anak yang tidak bisa sekolah karena miskin, dan hatinya sedih.
他先捐出了自己存的五千块钱，又重新开始蹬三轮车。|Tā xiān juānchū le zìjǐ cún de wǔqiān kuài qián, yòu chóngxīn kāishǐ dēng sānlúnchē.|Mula-mula dia menyumbangkan tabungannya, lima ribu yuan, lalu kembali mengayuh becak.
他吃得很简单，穿得也很旧，把辛苦劳动赚来的钱都捐给了学生。|Tā chī de hěn jiǎndān, chuān de yě hěn jiù, bǎ xīnkǔ láodòng zhuànlái de qián dōu juāngěi le xuésheng.|Makannya sederhana, bajunya usang, dan uang hasil jerih payahnya disumbangkan untuk para pelajar.
八十多岁了，他还在路上蹬车。|Bāshí duō suì le, tā hái zài lù shang dēng chē.|Di usia delapan puluhan dia masih mengayuh di jalan.
就这样，十几年里，他一共捐了差不多三十五万元，帮助了大约三百个学生。|Jiù zhèyàng, shíjǐ nián li, tā yígòng juān le chàbuduō sānshíwǔ wàn yuán, bāngzhù le dàyuē sānbǎi ge xuésheng.|Begitulah, selama belasan tahun dia menyumbangkan hampir 350 ribu yuan dan membantu sekitar tiga ratus pelajar.
二〇〇五年九月，老人去世了。他的故事广泛传播，感动了无数人。|Èr líng líng wǔ nián jiǔyuè, lǎorén qùshì le. Tā de gùshi guǎngfàn chuánbō, gǎndòng le wúshù rén.|Pada September 2005 dia meninggal. Kisahnya tersebar luas dan mengharukan tak terhitung banyaknya orang.
他没有给自己留下什么，却为别人贡献了一切。|Tā méiyǒu gěi zìjǐ liúxià shénme, què wèi biérén gòngxiàn le yíqiè.|Dia tidak menyisakan apa-apa untuk dirinya, tetapi memberikan segalanya untuk orang lain.`,
      qs: [
        ['白方礼靠什么生活？', '蹬三轮车', '开出租车', '教书', '种地', 'Teks: 一辈子靠蹬三轮车生活.'],
        ['他为什么心里很难过？', '有些孩子不能上学', '他的车坏了', '他生病了', '他没有朋友', 'Teks: 有些孩子因为家里穷，不能上学.'],
        ['他把钱捐给了谁？', '学生', '医院', '老人', '朋友', 'Teks: 把辛苦劳动赚来的钱都捐给了学生.'],
        ['他一共捐了多少钱？', '差不多三十五万元', '五千元', '三百元', '一百万元', 'Teks: 一共捐了差不多三十五万元.']
      ] },
    note: `<p>Kisah nyata: <b>白方礼</b> (1913–2005). Angka di berbagai berita sedikit berbeda, umumnya “hampir 350.000 yuan” untuk “300 (lebih) pelajar”.</p>
<p>Kosakata bantu: <b>蹬</b> (dēng) mengayuh, <b>三轮车</b> (sānlúnchē) becak, kendaraan roda tiga. <b>行业</b> dibaca <b>háng</b>yè, <b>行动</b> dibaca <b>xíng</b>dòng.</p>`
  },
  {
    id: '5-45', title: 'Desain dan produk', zh: '会移动的字',
    goals: ['Menilai rancangan dan memberi saran', 'Menyatakan hal yang nyata dengan 显然', 'Memakai 其余, 多余, 体现 dan 包含'],
    words: `
设计|shèjì|merancang; desain|5|📐
设施|shèshī|fasilitas|5
核心|héxīn|inti|5
标志|biāozhì|tanda, logo; menandai|5
印刷|yìnshuā|mencetak|5|🖨️
交换|jiāohuàn|bertukar|5
移动|yídòng|memindahkan, bergerak|5
用途|yòngtú|kegunaan|5
超级|chāojí|super|5|🦸
方案|fāng'àn|rancangan, usulan|5
固定|gùdìng|tetap; memasang kuat|5
内部|nèibù|bagian dalam, internal|5
其余|qíyú|sisanya, yang lain|5
表面|biǎomiàn|permukaan|5
多余|duōyú|berlebih, tidak perlu|5
关闭|guānbì|menutup, mematikan|5
展开|zhǎnkāi|membentangkan; berlangsung|5
包含|bāohán|mengandung, mencakup|5
体现|tǐxiàn|mencerminkan, mewujudkan|5
影子|yǐngzi|bayangan|5
显然|xiǎnrán|jelas sekali|5
摆|bǎi|menata, meletakkan|5
首|shǒu|(satuan lagu, puisi)|5|🎵
组|zǔ|kelompok|5
方|fāng|persegi|5|🟦
布|bù|kain|5`,
    grammar: [
      { t: 'Jelas sekali: 显然', zh: '显然', p: 'Keterangan untuk seluruh kalimat: di awal atau sebelum kata kerja. Bedakan dengan sifat <b>明显</b> (很明显).',
        ex: `他显然不知道这件事。|Tā xiǎnrán bù zhīdào zhè jiàn shì.|Jelas dia tidak tahu soal ini.
显然，第二个方案更好。|Xiǎnrán, dì èr ge fāng'àn gèng hǎo.|Jelas, usulan kedua lebih baik.` },
      { t: 'Sisanya dan berlebih: 其余, 多余', zh: '其余 · 多余', p: '<b>其余的</b> + benda = yang lainnya. <b>多余</b> = tidak diperlukan.',
        ex: `只有两个人请假，其余的都来了。|Zhǐ yǒu liǎng ge rén qǐng jià, qíyú de dōu lái le.|Hanya dua orang izin, yang lain datang semua.
把多余的字都删除吧。|Bǎ duōyú de zì dōu shānchú ba.|Hapus saja semua kata yang tidak perlu.` },
      { t: 'Mencerminkan dan mencakup: 体现, 包含', zh: '体现 · 包含', p: '<b>体现</b> + nilai abstrak (文化, 精神). <b>包含</b> + isi di dalamnya.',
        ex: `这个设计体现了中国文化。|Zhège shèjì tǐxiàn le Zhōngguó wénhuà.|Desain ini mencerminkan budaya Tiongkok.
一句话里有时候包含很多意思。|Yí jù huà li yǒu shíhou bāohán hěn duō yìsi.|Satu kalimat kadang mengandung banyak arti.` },
      { t: 'Gerak dan keadaan: 固定, 移动, 关闭, 展开, 交换', zh: '固定 ↔ 移动 · 关闭 · 展开', p: '<b>关闭</b> lebih resmi daripada 关. <b>展开</b> + 地图 atau + 讨论/调查.',
        ex: `他没有固定的工作。|Tā méiyǒu gùdìng de gōngzuò.|Dia tidak punya pekerjaan tetap.
请不要移动这张桌子。|Qǐng bú yào yídòng zhè zhāng zhuōzi.|Mohon jangan memindahkan meja ini.
电影开始以前，请关闭手机。|Diànyǐng kāishǐ yǐqián, qǐng guānbì shǒujī.|Sebelum film dimulai, matikan ponsel.
他们展开地图，寻找那条小路。|Tāmen zhǎnkāi dìtú, xúnzhǎo nà tiáo xiǎo lù.|Mereka membentangkan peta, mencari jalan kecil itu.
我们交换了电话号码。|Wǒmen jiāohuàn le diànhuà hàomǎ.|Kami bertukar nomor telepon.` },
      { t: 'Satuan dan benda: 首, 组, 方, 布', zh: '一首歌 · 三组 · 方桌', p: '一<b>首</b>歌/诗, 分成三<b>组</b>. <b>方</b> ↔ 圆. <b>摆</b> + 着 untuk keadaan.',
        ex: `她给我们唱了一首老歌。|Tā gěi wǒmen chàng le yì shǒu lǎo gē.|Dia menyanyikan sebuah lagu lama untuk kami.
方桌子上摆着一瓶花。|Fāng zhuōzi shang bǎi zhe yì píng huā.|Di meja persegi itu tertata sebotol bunga.
全班分成了三组。|Quán bān fēnchéng le sān zǔ.|Seluruh kelas dibagi menjadi tiga kelompok.
这种布用途很多，表面也很光滑。|Zhè zhǒng bù yòngtú hěn duō, biǎomiàn yě hěn guānghuá.|Kain ini banyak kegunaannya, permukaannya pun halus.
大楼内部有很多新设施。|Dà lóu nèibù yǒu hěn duō xīn shèshī.|Di dalam gedung ada banyak fasilitas baru.
太阳慢慢下山，影子越来越长。|Tàiyáng mànmàn xià shān, yǐngzi yuè lái yuè cháng.|Matahari perlahan terbenam, bayangan makin panjang.` }
    ],
    dialogs: [
      { title: 'Merancang logo', lines: `
A|这是我给咖啡馆设计的标志，你看怎么样？|Zhè shì wǒ gěi kāfēiguǎn shèjì de biāozhì, nǐ kàn zěnmeyàng?|Ini logo yang kurancang untuk kafe kita, bagaimana menurutmu?
B|颜色不错，不过显然太复杂了。|Yánsè búcuò, búguò xiǎnrán tài fùzá le.|Warnanya bagus, tetapi jelas terlalu rumit.
A|哪些部分是多余的？|Nǎxiē bùfen shì duōyú de?|Bagian mana yang tidak perlu?
B|这个影子可以去掉。我还觉得，圆的比方的好看。|Zhège yǐngzi kěyǐ qùdiào. Wǒ hái juéde, yuán de bǐ fāng de hǎokàn.|Bayangan ini bisa dihilangkan. Menurutku yang bulat juga lebih bagus daripada yang persegi.
A|你觉得咱们店的核心是什么？|Nǐ juéde zánmen diàn de héxīn shì shénme?|Menurutmu apa inti kafe kita?
B|是书！店里摆着那么多书，标志应该体现出来。|Shì shū! Diàn li bǎi zhe nàme duō shū, biāozhì yīnggāi tǐxiàn chūlai.|Buku! Di kafe tertata begitu banyak buku, logonya harus mencerminkan itu.
A|有道理。我再准备一个方案。|Yǒu dàolǐ. Wǒ zài zhǔnbèi yí ge fāng'àn.|Masuk akal. Kusiapkan satu usulan lagi.
B|决定以后就去印刷，下个月开门。|Juédìng yǐhòu jiù qù yìnshuā, xià ge yuè kāi mén.|Setelah diputuskan langsung dicetak, bulan depan buka.
A|没问题，超级设计师马上开始工作！|Méi wèntí, chāojí shèjìshī mǎshàng kāishǐ gōngzuò!|Beres, si desainer super langsung bekerja!` }
    ],
    reading: { title: '会移动的字', id: 'Huruf yang bisa berpindah', lines: `
一千多年前，人们要印刷一页书，得先把所有的字刻在一块木头上。|Yìqiān duō nián qián, rénmen yào yìnshuā yí yè shū, děi xiān bǎ suǒyǒu de zì kè zài yí kuài mùtou shang.|Lebih dari seribu tahun lalu, untuk mencetak satu halaman buku orang harus mengukir semua hurufnya di sebongkah kayu.
这种方法很慢，每块木头也只有一个用途：换一页，就要重新刻。|Zhè zhǒng fāngfǎ hěn màn, měi kuài mùtou yě zhǐ yǒu yí ge yòngtú: huàn yí yè, jiù yào chóngxīn kè.|Cara ini lambat, dan setiap kayu hanya punya satu kegunaan: ganti halaman, ukir lagi.
十一世纪四十年代，一个叫毕昇的普通人想出了新的方案。|Shíyī shìjì sìshí niándài, yí ge jiào Bì Shēng de pǔtōng rén xiǎngchū le xīn de fāng'àn.|Pada 1040-an seorang rakyat biasa bernama Bi Sheng menemukan cara baru.
他用泥做了很多小方块，每一块上刻一个字，再用火烧硬。|Tā yòng ní zuò le hěn duō xiǎo fāngkuài, měi yí kuài shang kè yí ge zì, zài yòng huǒ shāo yìng.|Dia membuat banyak balok kecil dari tanah liat, mengukir satu huruf di tiap balok, lalu membakarnya sampai keras.
印刷的时候，他把需要的字一个一个地摆好，固定在铁板上。|Yìnshuā de shíhou, tā bǎ xūyào de zì yí ge yí ge de bǎihǎo, gùdìng zài tiěbǎn shang.|Saat mencetak, dia menata huruf yang diperlukan satu per satu dan memasangnya di pelat besi.
印完以后，再把字取下来，下次还可以用。|Yìnwán yǐhòu, zài bǎ zì qǔ xiàlai, xià cì hái kěyǐ yòng.|Setelah selesai, hurufnya dilepas dan bisa dipakai lagi.
有些字常常重复，他就准备二十多个。|Yǒuxiē zì chángcháng chóngfù, tā jiù zhǔnbèi èrshí duō ge.|Untuk huruf yang sering berulang, dia menyiapkan dua puluhan buah.
显然，这个设计的核心就是：字可以移动。|Xiǎnrán, zhège shèjì de héxīn jiù shì: zì kěyǐ yídòng.|Jelas inti rancangan ini: hurufnya bisa berpindah.
我们对毕昇的生活了解得很少。多亏一位叫沈括的作家把他的发明记录下来，我们今天才知道这个故事。|Wǒmen duì Bì Shēng de shēnghuó liǎojiě de hěn shǎo. Duōkuī yí wèi jiào Shěn Kuò de zuòjiā bǎ tā de fāmíng jìlù xiàlai, wǒmen jīntiān cái zhīdào zhège gùshi.|Kita tahu sedikit tentang hidup Bi Sheng. Berkat penulis bernama Shen Kuo yang mencatat penemuannya, kini kita tahu kisah ini.`,
      qs: [
        ['以前的印刷方法有什么问题？', '很慢，换一页就要重新刻', '没有人会写字', '木头太硬', '字太小', 'Teks: 这种方法很慢，每块木头也只有一个用途.'],
        ['毕昇用什么做小方块？', '泥', '金属', '木头', '纸', 'Teks: 他用泥做了很多小方块.'],
        ['为什么有些字要准备二十多个？', '常常重复', '容易丢', '太漂亮了', '很难刻', 'Teks: 有些字常常重复，他就准备二十多个.'],
        ['我们今天为什么知道毕昇的发明？', '沈括把它记录下来了', '毕昇自己写了书', '有照片', '毕昇的家人说的', 'Teks: 多亏一位叫沈括的作家把他的发明记录下来.']
      ] },
    note: `<p>Teknik ini disebut <b>活字印刷</b> (huózì yìnshuā), dicatat Shen Kuo dalam <b>《梦溪笔谈》</b>. Percetakan Gutenberg dengan huruf logam di Eropa muncul sekitar empat abad kemudian, pada pertengahan abad ke-15.</p>
<p>Kosakata bantu: <b>刻</b> (kè) mengukir, <b>泥</b> (ní) tanah liat, <b>铁板</b> (tiěbǎn) pelat besi, <b>页</b> (yè) halaman. <b>设计师</b> (shèjìshī) = desainer.</p>`
  },
  {
    id: '5-46', title: 'Risiko dan kebiasaan', zh: '不想看病的国王',
    goals: ['Menasihati orang yang punya kebiasaan buruk', 'Menyatakan keharusan dengan 非…不可', 'Memahami kata tulis 勿, 某 dan 所'],
    words: `
糟糕|zāogāo|gawat, buruk sekali|5|😱
毛病|máobìng|penyakit, kebiasaan buruk, kerusakan|5
熬夜|áoyè|begadang|5|🌙
戒|jiè|berhenti (dari kebiasaan)|5|🚭
风险|fēngxiǎn|risiko|5
挣|zhèng|mencari (uang)|5
无奈|wúnài|tak berdaya, terpaksa|5
消极|xiāojí|negatif, pasif|5
迫切|pòqiè|mendesak|5
面临|miànlín|dihadapkan pada|5
接近|jiējìn|mendekati|5
逃避|táobì|menghindari (tanggung jawab)|5
搞|gǎo|mengerjakan, membuat (lisan)|5
假设|jiǎshè|mengandaikan; hipotesis|5
谨慎|jǐnshèn|hati-hati, waspada|5
针对|zhēnduì|ditujukan pada, menyangkut|5
保持|bǎochí|menjaga (keadaan)|5
保留|bǎoliú|menyimpan, mempertahankan|5
正|zhèng|tepat sedang; lurus|5
派|pài|mengutus|5
某|mǒu|seorang, suatu (tertentu)|5
所|suǒ|(partikel: yang di-)|5
勿|wù|jangan (tulisan)|5|⛔
非|fēi|bukan; harus (非…不可)|5
丝毫|sīháo|sedikit pun|5
轻易|qīngyì|dengan mudah, gegabah|5`,
    grammar: [
      { t: 'Harus, tidak bisa tidak: 非 … 不可', zh: '非……不可', p: '<span class="pattern">非 + kata kerja / orang + 不可</span>: keharusan yang kuat, atau tekad yang tidak bisa dicegah.',
        ex: `医生说，你非戒烟不可。|Yīshēng shuō, nǐ fēi jiè yān bùkě.|Kata dokter, kamu harus berhenti merokok.
外面那么冷，他非出去不可。|Wàimiàn nàme lěng, tā fēi chūqu bùkě.|Di luar sedingin itu, dia tetap ngotot keluar.` },
      { t: 'Sedikit pun tidak: 丝毫 + 不 / 没', zh: '丝毫不……', p: 'Selalu bersama bentuk negatif; lebih tertulis daripada 一点儿也不.',
        ex: `对这个决定，我丝毫不后悔。|Duì zhège juédìng, wǒ sīháo bú hòuhuǐ.|Saya sedikit pun tidak menyesali keputusan ini.
十年了，他丝毫没有变。|Shí nián le, tā sīháo méiyǒu biàn.|Sepuluh tahun berlalu, dia tidak berubah sedikit pun.` },
      { t: 'Menghadapi masalah: 针对, 面临, 逃避', zh: '针对 · 面临 · 逃避', p: '<span class="pattern">针对 + masalah, + tindakan</span>. <b>面临</b> + 风险/困难/选择 (hal yang datang).',
        ex: `针对这个问题，我们开了一个会。|Zhēnduì zhège wèntí, wǒmen kāi le yí ge huì.|Untuk membahas masalah ini, kami mengadakan rapat.
公司面临很大的风险，要谨慎。|Gōngsī miànlín hěn dà de fēngxiǎn, yào jǐnshèn.|Perusahaan menghadapi risiko besar, harus hati-hati.
别用消极的态度逃避问题。|Bié yòng xiāojí de tàidu táobì wèntí.|Jangan menghindari masalah dengan sikap negatif.` },
      { t: 'Menjaga dan menyimpan: 保持 vs 保留', zh: '保持 · 保留', p: '<b>保持</b> + keadaan (安静, 联系, 健康). <b>保留</b> + benda atau adat agar tidak hilang.',
        ex: `我们以后保持联系吧。|Wǒmen yǐhòu bǎochí liánxì ba.|Mari kita tetap saling berhubungan.
请保留好您的发票。|Qǐng bǎoliú hǎo nín de fāpiào.|Mohon simpan baik-baik kuitansi Anda.
遇到困难，别轻易放弃。|Yùdào kùnnan, bié qīngyì fàngqì.|Kalau menemui kesulitan, jangan gampang menyerah.` },
      { t: 'Kata tulis: 勿, 某, 所, 正', zh: '请勿 · 某 · 所 · 正', p: '<b>请勿</b> + kata kerja di papan larangan. <b>某</b> + orang/waktu yang tidak disebut. <span class="pattern">subjek + 所 + V + 的</span>.',
        ex: `请勿打扰。|Qǐng wù dǎrǎo.|Mohon jangan diganggu.
某个星期天，他忽然来看我。|Mǒu ge xīngqītiān, tā hūrán lái kàn wǒ.|Pada suatu hari Minggu, tiba-tiba dia datang menjenguk saya.
这就是我所知道的情况。|Zhè jiù shì wǒ suǒ zhīdào de qíngkuàng.|Inilah keadaan yang saya ketahui.
我正想给你打电话，你就来了。|Wǒ zhèng xiǎng gěi nǐ dǎ diànhuà, nǐ jiù lái le.|Saya baru saja mau meneleponmu, kamu sudah datang.
昨天的气温接近四十度。|Zuótiān de qìwēn jiējìn sìshí dù.|Suhu kemarin mendekati empat puluh derajat.
他们迫切需要帮助。|Tāmen pòqiè xūyào bāngzhù.|Mereka sangat membutuhkan bantuan.` }
    ],
    dialogs: [
      { title: 'Begadang lagi', lines: `
A|你的样子太糟糕了！又熬夜了？|Nǐ de yàngzi tài zāogāo le! Yòu áoyè le?|Kamu kelihatan kacau! Begadang lagi?
B|没办法，工作太多，昨天非做完不可。|Méi bànfǎ, gōngzuò tài duō, zuótiān fēi zuòwán bùkě.|Mau bagaimana, kerjaan menumpuk, kemarin harus selesai.
A|这样下去，身体会出毛病的。|Zhèyàng xiàqu, shēntǐ huì chū máobìng de.|Kalau begini terus, badanmu bisa sakit.
B|我也很无奈。孩子要上学，我得多挣点儿钱。|Wǒ yě hěn wúnài. Háizi yào shàng xué, wǒ děi duō zhèng diǎnr qián.|Aku juga terpaksa. Anak mau sekolah, harus cari uang lebih banyak.
A|钱可以慢慢挣，身体搞坏了怎么办？|Qián kěyǐ mànmàn zhèng, shēntǐ gǎohuài le zěnme bàn?|Uang bisa dicari pelan-pelan, kalau badan rusak bagaimana?
B|你说得对。假设我病了，家里就更困难了。|Nǐ shuō de duì. Jiǎshè wǒ bìng le, jiā li jiù gèng kùnnan le.|Kamu benar. Seandainya aku sakit, keluarga makin susah.
A|那就从今天开始，十一点以前睡觉，保持好习惯。|Nà jiù cóng jīntiān kāishǐ, shíyī diǎn yǐqián shuìjiào, bǎochí hǎo xíguàn.|Kalau begitu mulai hari ini tidur sebelum pukul sebelas, jaga kebiasaan baik.
B|好，我还要把烟戒了！|Hǎo, wǒ hái yào bǎ yān jiè le!|Oke, aku juga mau berhenti merokok!
A|这才对！别轻易放弃。|Zhè cái duì! Bié qīngyì fàngqì.|Nah, begitu! Jangan gampang menyerah.` }
    ],
    reading: { title: '不想看病的国王', id: 'Raja yang tidak mau berobat', lines: `
扁鹊是古代最有名的医生之一。有一天，他去见蔡桓公，说：“您有病，不过还在皮肤上。不治的话，会越来越重。”|Biǎn Què shì gǔdài zuì yǒumíng de yīshēng zhī yī. Yǒu yì tiān, tā qù jiàn Cài Huán Gōng, shuō: "Nín yǒu bìng, búguò hái zài pífū shang. Bú zhì dehuà, huì yuè lái yuè zhòng."|Bian Que adalah salah satu tabib paling terkenal pada zaman kuno. Suatu hari dia menemui Adipati Huan dari Cai dan berkata: “Anda sakit, tetapi masih di kulit. Kalau tidak diobati akan makin parah.”
蔡桓公说：“我没有毛病！”他觉得，医生总是喜欢给没病的人治病。|Cài Huán Gōng shuō: "Wǒ méiyǒu máobìng!" Tā juéde, yīshēng zǒngshì xǐhuan gěi méi bìng de rén zhì bìng.|Sang adipati berkata: “Saya tidak sakit!” Menurutnya tabib selalu suka mengobati orang sehat.
过了十天，扁鹊又来了：“您的病已经到了肌肉里，非治不可了。”蔡桓公很不高兴。|Guò le shí tiān, Biǎn Què yòu lái le: "Nín de bìng yǐjīng dào le jīròu li, fēi zhì bùkě le." Cài Huán Gōng hěn bù gāoxìng.|Sepuluh hari kemudian Bian Que datang lagi: “Penyakit Anda sudah sampai ke otot, harus diobati.” Adipati tidak senang.
又过了十天，扁鹊说：“病已经到了胃里。”蔡桓公还是丝毫不相信。|Yòu guò le shí tiān, Biǎn Què shuō: "Bìng yǐjīng dào le wèi li." Cài Huán Gōng háishi sīháo bù xiāngxìn.|Sepuluh hari lagi Bian Que berkata: “Penyakitnya sudah sampai ke lambung.” Adipati tetap sedikit pun tidak percaya.
再过十天，扁鹊远远地看见他，马上就走了。|Zài guò shí tiān, Biǎn Què yuǎnyuǎn de kànjiàn tā, mǎshàng jiù zǒu le.|Sepuluh hari berikutnya, begitu melihatnya dari jauh, Bian Que langsung pergi.
蔡桓公觉得奇怪，就派人去问。|Cài Huán Gōng juéde qíguài, jiù pài rén qù wèn.|Adipati heran dan mengutus orang untuk bertanya.
扁鹊说：“病在皮肤、肌肉和胃里，都有办法治；现在到了骨头里，我也很无奈。”|Biǎn Què shuō: "Bìng zài pífū, jīròu hé wèi li, dōu yǒu bànfǎ zhì; xiànzài dào le gǔtou li, wǒ yě hěn wúnài."|Bian Que berkata: “Penyakit di kulit, otot dan lambung masih bisa diobati; kini sudah sampai ke tulang, saya pun tak berdaya.”
五天以后，蔡桓公全身都疼，派人去找扁鹊，可是扁鹊已经离开了。不久，蔡桓公就死了。|Wǔ tiān yǐhòu, Cài Huán Gōng quán shēn dōu téng, pài rén qù zhǎo Biǎn Què, kěshì Biǎn Què yǐjīng líkāi le. Bùjiǔ, Cài Huán Gōng jiù sǐ le.|Lima hari kemudian seluruh badan adipati sakit. Dia mengutus orang mencari Bian Que, tetapi tabib itu sudah pergi. Tak lama kemudian adipati meninggal.
有了小毛病就要早点儿治，逃避只会让问题越来越大。|Yǒu le xiǎo máobìng jiù yào zǎo diǎnr zhì, táobì zhǐ huì ràng wèntí yuè lái yuè dà.|Penyakit kecil harus segera diobati; menghindar hanya membuat masalah makin besar.`,
      qs: [
        ['扁鹊第一次来的时候，病在哪儿？', '皮肤上', '肌肉里', '胃里', '骨头里', 'Teks: 您有病，不过还在皮肤上.'],
        ['蔡桓公为什么不治病？', '他觉得自己没有病', '他没有钱', '他找不到医生', '药太苦了', 'Teks: 我没有毛病！'],
        ['扁鹊最后为什么马上就走了？', '病到了骨头里，没有办法了', '他很忙', '他害怕下雨', '他没看见蔡桓公', 'Teks: 现在到了骨头里，我也很无奈.'],
        ['这个故事告诉我们什么？', '有问题要早点儿解决', '医生的话不能听', '骨头很重要', '国王都很聪明', 'Teks: 逃避只会让问题越来越大.']
      ] },
    note: `<p>Kisah ini dari <b>《韩非子》</b>, bab 喻老, dan melahirkan ungkapan <b>讳疾忌医</b> (huì jí jì yī): menyembunyikan penyakit dan takut berobat, yaitu menutupi kekurangan sendiri. Sebutan 公 adalah gelar penguasa negara bagian, kira-kira “adipati”.</p>
<p><b>毛病</b> juga untuk benda: 电脑出毛病了 (komputernya bermasalah). <b>挣钱</b> (zhèng qián) = 赚钱, mencari uang.</p>`
  },
  {
    id: '5-47', title: 'Barang di sekitar kita', zh: '三个和尚',
    goals: ['Menyebut barang rumah dan cara memakainya', 'Memakai satuan 顿, 套, 滴, 盆, 顶', 'Menyatakan tenaga dengan 使劲儿'],
    words: `
夹子|jiāzi|penjepit|5
剪刀|jiǎndāo|gunting|5|✂️
扇子|shànzi|kipas|5|🪭
手工|shǒugōng|kerajinan tangan|5
梳子|shūzi|sisir|5
火柴|huǒchái|korek api|5
玩具|wánjù|mainan|5|🧸
肥皂|féizào|sabun|5|🧼
盆|pén|baskom, pot; (satuan)|5|🪴
盖|gài|menutupi; tutup|5
拆|chāi|membongkar, membuka|5
砍|kǎn|menebang, membacok|5|🪓
披|pī|menyampirkan di bahu|5
浇|jiāo|menyiram|5
滴|dī|menetes; (satuan tetes)|5|💧
套|tào|(satuan set); sarung|5
吹|chuī|meniup|5|🌬️
咬|yǎo|menggigit|5
睁|zhēng|membuka (mata)|5
使劲儿|shǐ jìnr|mengerahkan tenaga|5|💪
顶|dǐng|puncak; (satuan topi)|5
背|bēi|menggendong di punggung|5|🎒
吵|chǎo|berisik; bertengkar|5
装|zhuāng|memuat, memasang; berpura-pura|5
讲究|jiǎngjiu|memperhatikan mutu; apik|5
顿|dùn|(satuan makan, omelan)|5`,
    grammar: [
      { t: 'Sekuat tenaga: 使劲儿 + V', zh: '使劲儿', p: 'Keterangan di depan kata kerja, atau berdiri sendiri: 再使点儿劲儿!',
        ex: `他使劲儿推，门才开了。|Tā shǐ jìnr tuī, mén cái kāi le.|Dia mendorong sekuat tenaga, baru pintunya terbuka.
别使劲儿拉，绳子会断的。|Bié shǐ jìnr lā, shéngzi huì duàn de.|Jangan ditarik kuat-kuat, talinya bisa putus.` },
      { t: 'Satuan: 顿, 套, 滴, 盆, 顶', zh: '一顿饭 · 一套家具 · 一滴水', p: '一<b>顿</b>饭, 一<b>套</b>房子/家具, 一<b>滴</b>水, 一<b>盆</b>花, 一<b>顶</b>帽子.',
        ex: `我想请你吃一顿饭。|Wǒ xiǎng qǐng nǐ chī yí dùn fàn.|Saya ingin mentraktirmu makan.
他们买了一套新家具。|Tāmen mǎi le yí tào xīn jiājù.|Mereka membeli satu set perabot baru.
我给那盆花浇了水。|Wǒ gěi nà pén huā jiāo le shuǐ.|Saya sudah menyiram pot bunga itu.
他戴着一顶蓝帽子。|Tā dài zhe yì dǐng lán màozi.|Dia memakai topi biru.` },
      { t: 'Hasil perbuatan: V + 开 / 住 / 上 / 走', zh: '睁开 · 盖上 · 咬住 · 吹走', p: '<b>开</b> = terbuka, <b>上</b> = tertutup atau menempel, <b>住</b> = tertahan, <b>走</b> = hilang terbawa.',
        ex: `他慢慢睁开了眼睛。|Tā mànmàn zhēngkāi le yǎnjing.|Perlahan dia membuka mata.
外面冷，披上大衣吧。|Wàimiàn lěng, pīshàng dàyī ba.|Di luar dingin, sampirkan mantelnya.
小狗咬住了我的鞋。|Xiǎo gǒu yǎozhù le wǒ de xié.|Anjing kecil itu menggigit sepatu saya.
风把我的帽子吹走了。|Fēng bǎ wǒ de màozi chuīzǒu le.|Angin menerbangkan topi saya.
水开了，把锅盖上。|Shuǐ kāi le, bǎ guō gàishàng.|Airnya mendidih, tutup pancinya.` },
      { t: 'Apik: 讲究', zh: '讲究', p: 'Kata kerja (讲究卫生 = menjaga kebersihan) atau sifat (穿得很讲究).',
        ex: `奶奶做菜很讲究。|Nǎinai zuò cài hěn jiǎngjiu.|Nenek sangat apik dalam memasak.
吃饭以前用肥皂洗手，要讲究卫生。|Chī fàn yǐqián yòng féizào xǐ shǒu, yào jiǎngjiu wèishēng.|Cuci tangan dengan sabun sebelum makan, jagalah kebersihan.` },
      { t: 'Alat dan kegunaannya: 用 … + V', zh: '用剪刀剪 · 用梳子梳', p: '<b>剪刀</b> untuk 剪, <b>梳子</b> untuk 梳, <b>夹子</b> untuk 夹.',
        ex: `用剪刀把绳子剪断。|Yòng jiǎndāo bǎ shéngzi jiǎnduàn.|Potong talinya dengan gunting.
盒子里装着火柴和几个夹子。|Hézi li zhuāng zhe huǒchái hé jǐ ge jiāzi.|Di dalam kotak ada korek api dan beberapa penjepit.
爷爷背着我上山，他砍柴，我玩儿。|Yéye bēi zhe wǒ shàng shān, tā kǎn chái, wǒ wánr.|Kakek menggendong saya naik gunung; dia menebang kayu bakar, saya bermain.` }
    ],
    dialogs: [
      { title: 'Membongkar kotak lama', lines: `
A|这个箱子里装着什么？|Zhège xiāngzi li zhuāng zhe shénme?|Kotak ini isinya apa?
B|都是我小时候的玩具。你拆开看看。|Dōu shì wǒ xiǎoshíhou de wánjù. Nǐ chāikāi kànkan.|Semuanya mainanku waktu kecil. Buka saja.
A|这把扇子真漂亮！还有一把木头梳子！|Zhè bǎ shànzi zhēn piàoliang! Hái yǒu yì bǎ mùtou shūzi!|Kipas ini cantik sekali! Ada sisir kayu juga!
B|都是奶奶用手工做的。她做东西特别讲究。|Dōu shì nǎinai yòng shǒugōng zuò de. Tā zuò dōngxi tèbié jiǎngjiu.|Semua buatan tangan nenek. Beliau sangat apik kalau membuat sesuatu.
A|这顶帽子也是她做的吗？|Zhè dǐng màozi yě shì tā zuò de ma?|Topi ini juga buatan beliau?
B|对，她做了三天呢。|Duì, tā zuò le sān tiān ne.|Ya, dikerjakan tiga hari lho.
A|楼上怎么这么吵？|Lóu shàng zěnme zhème chǎo?|Kenapa di atas berisik sekali?
B|邻居在装修。咱们使劲儿把窗户关上吧，它不太好关。|Línjū zài zhuāngxiū. Zánmen shǐ jìnr bǎ chuānghu guānshàng ba, tā bú tài hǎo guān.|Tetangga sedang renovasi. Ayo tutup jendelanya kuat-kuat, agak susah ditutup.
A|好。收拾完了，我请你吃一顿饭！|Hǎo. Shōushi wán le, wǒ qǐng nǐ chī yí dùn fàn!|Oke. Selesai beres-beres kutraktir makan!` }
    ],
    reading: { title: '三个和尚', id: 'Tiga biksu', lines: `
山顶上有一座小庙，庙里住着一个和尚。他每天自己下山挑水，还给花浇水，过得很快乐。|Shāndǐng shang yǒu yí zuò xiǎo miào, miào li zhù zhe yí ge héshang. Tā měi tiān zìjǐ xià shān tiāo shuǐ, hái gěi huā jiāo shuǐ, guò de hěn kuàilè.|Di puncak gunung ada kuil kecil yang dihuni seorang biksu. Setiap hari dia turun memikul air, menyiram bunga, dan hidup senang.
后来，来了第二个和尚。两个人谁也不想多干活儿，就一起抬水。|Hòulái, lái le dì èr ge héshang. Liǎng ge rén shéi yě bù xiǎng duō gàn huór, jiù yìqǐ tái shuǐ.|Kemudian datang biksu kedua. Keduanya tidak mau bekerja lebih banyak, jadi mereka menggotong air bersama.
不久，又来了第三个和尚。三个人天天吵，你让我去，我让你去，结果谁也不去。|Bùjiǔ, yòu lái le dì sān ge héshang. Sān ge rén tiāntiān chǎo, nǐ ràng wǒ qù, wǒ ràng nǐ qù, jiéguǒ shéi yě bú qù.|Tak lama datang biksu ketiga. Setiap hari mereka bertengkar, saling menyuruh, dan akhirnya tidak ada yang pergi.
庙里连一滴水也没有了，花也死了。|Miào li lián yì dī shuǐ yě méiyǒu le, huā yě sǐ le.|Di kuil tidak ada setetes air pun, bunganya pun mati.
一天晚上，一只老鼠出来咬蜡烛。蜡烛倒了，庙里着火了！|Yì tiān wǎnshang, yì zhī lǎoshǔ chūlai yǎo làzhú. Làzhú dǎo le, miào li zháo huǒ le!|Suatu malam seekor tikus menggigit lilin. Lilinnya roboh dan kuil terbakar!
三个和尚睁开眼睛一看，吓坏了。他们不再吵了，有的下山挑水，有的用盆浇水，都使劲儿干活儿。|Sān ge héshang zhēngkāi yǎnjing yí kàn, xiàhuài le. Tāmen bú zài chǎo le, yǒude xià shān tiāo shuǐ, yǒude yòng pén jiāo shuǐ, dōu shǐ jìnr gàn huór.|Ketiga biksu membuka mata dan ketakutan. Mereka tidak bertengkar lagi: ada yang turun memikul air, ada yang menyiram dengan baskom, semua bekerja sekuat tenaga.
火终于被控制住了。三个人坐在地上，你看看我，我看看你，都不好意思地笑了。|Huǒ zhōngyú bèi kòngzhì zhù le. Sān ge rén zuò zài dìshang, nǐ kànkan wǒ, wǒ kànkan nǐ, dōu bù hǎoyìsi de xiào le.|Apinya akhirnya terkendali. Mereka duduk di lantai, saling pandang, lalu tersenyum malu.
从此，他们一起干活儿，庙里再也没有缺过水。|Cóngcǐ, tāmen yìqǐ gàn huór, miào li zài yě méiyǒu quē guo shuǐ.|Sejak itu mereka bekerja bersama dan kuil tidak pernah lagi kekurangan air.`,
      qs: [
        ['一个和尚的时候，谁挑水？', '他自己', '老鼠', '邻居', '没有人', 'Teks: 他每天自己下山挑水.'],
        ['来了第三个和尚以后，发生了什么？', '谁也不去挑水', '水更多了', '他们搬家了', '花开得更好', 'Teks: 你让我去，我让你去，结果谁也不去.'],
        ['庙里为什么着火了？', '老鼠咬蜡烛，蜡烛倒了', '有人玩儿火柴', '太阳太热', '和尚忘了关灯', 'Teks: 一只老鼠出来咬蜡烛。蜡烛倒了，庙里着火了.'],
        ['这个故事告诉我们什么？', '合作才能把事情做好', '人越少越好', '山上没有水', '老鼠很可怕', 'Teks: 从此，他们一起干活儿，庙里再也没有缺过水.']
      ] },
    note: `<p>Peribahasanya: <b>一个和尚挑水喝，两个和尚抬水喝，三个和尚没水喝</b>. Film animasinya, 《三个和尚》 karya Studio Film Animasi Shanghai, tanpa dialog sama sekali dan meraih Beruang Perak film pendek di Festival Berlin 1982.</p>
<p>Kosakata bantu: <b>和尚</b> (héshang) biksu, <b>庙</b> (miào) kuil, <b>挑</b> (tiāo) memikul, <b>抬</b> (tái) menggotong, <b>蜡烛</b> (làzhú) lilin. <b>背</b>: bēi menggendong, bèi punggung atau menghafal (背课文).</p>`
  },
  {
    id: '5-48', title: 'Masa muda', zh: '夏令营来的信',
    goals: ['Bercerita tentang pengalaman jauh dari rumah', 'Memakai 难免 dan 避免', 'Membedakan 偶然 dan 意外, 主动 dan 自觉'],
    words: `
青少年|qīngshàonián|remaja|5
夏令营|xiàlìngyíng|perkemahan musim panas|5|🏕️
规矩|guīju|tata krama, aturan|5
操心|cāoxīn|khawatir, repot memikirkan|5
过分|guòfèn|keterlaluan|5
自觉|zìjué|dengan kesadaran sendiri|5
单独|dāndú|sendirian|5
享受|xiǎngshòu|menikmati|5
满足|mǎnzú|puas; memenuhi|5
想念|xiǎngniàn|merindukan|5
交际|jiāojì|bergaul|5
主动|zhǔdòng|proaktif, berinisiatif|5
亲切|qīnqiè|ramah, akrab|5
体会|tǐhuì|memahami dari pengalaman|5
业余|yèyú|di luar jam kerja; amatir|5
力量|lìliàng|kekuatan|5|💪
现实|xiànshí|kenyataan; realistis|5
尽力|jìnlì|berusaha sekuat tenaga|5
避免|bìmiǎn|menghindari|5
难免|nánmiǎn|tak terhindarkan, wajar kalau|5
偶然|ǒurán|kebetulan|5
意外|yìwài|tak terduga; kecelakaan|5
强烈|qiángliè|kuat, hebat|5
充满|chōngmǎn|penuh dengan|5
宿舍|sùshè|asrama|5
青|qīng|hijau, muda|5`,
    grammar: [
      { t: 'Wajar kalau: 难免', zh: '难免', p: 'Untuk hal kurang baik yang sulit dihindari: <span class="pattern">难免 + (会) + V</span>.',
        ex: `第一次离开家，难免会想念父母。|Dì yī cì líkāi jiā, nánmiǎn huì xiǎngniàn fùmǔ.|Pertama kali jauh dari rumah, wajar kalau rindu orang tua.
刚开始学，难免会出错。|Gāng kāishǐ xué, nánmiǎn huì chū cuò.|Baru mulai belajar, wajar kalau salah.` },
      { t: 'Menghindari: 避免', zh: '避免', p: '<span class="pattern">(为了) 避免 + hal buruk</span>. Bedakan dengan 逃避 (lari dari tanggung jawab).',
        ex: `为了避免迟到，他提前半个小时出门。|Wèile bìmiǎn chídào, tā tíqián bàn ge xiǎoshí chū mén.|Agar tidak terlambat, dia berangkat setengah jam lebih awal.
多检查几次，可以避免错误。|Duō jiǎnchá jǐ cì, kěyǐ bìmiǎn cuòwù.|Memeriksa beberapa kali bisa menghindari kesalahan.` },
      { t: 'Atas kemauan sendiri: 主动, 自觉, 尽力', zh: '主动 · 自觉 · 尽力', p: '<b>主动</b> = tanpa diminta. <b>自觉</b> = sadar aturan tanpa diawasi. <b>尽力</b> = sekuat tenaga.',
        ex: `她主动帮助新同学。|Tā zhǔdòng bāngzhù xīn tóngxué.|Dia berinisiatif membantu murid baru.
孩子应该自觉地写作业。|Háizi yīnggāi zìjué de xiě zuòyè.|Anak seharusnya mengerjakan PR dengan kesadaran sendiri.
只要尽力了，就不用后悔。|Zhǐyào jìnlì le, jiù búyòng hòuhuǐ.|Asal sudah berusaha maksimal, tidak perlu menyesal.` },
      { t: 'Kebetulan dan tak terduga: 偶然 vs 意外', zh: '偶然 · 意外', p: '<b>偶然</b> = tanpa direncanakan. <b>意外</b> = di luar dugaan; sebagai kata benda = kecelakaan.',
        ex: `我偶然在书店遇到了老同学。|Wǒ ǒurán zài shūdiàn yùdào le lǎo tóngxué.|Secara kebetulan saya bertemu teman lama di toko buku.
这个结果让大家很意外。|Zhège jiéguǒ ràng dàjiā hěn yìwài.|Hasil ini di luar dugaan semua orang.` },
      { t: 'Perasaan: 充满, 满足, 强烈, 享受', zh: '充满 · 满足 · 强烈 · 享受', p: '<b>充满</b> + 笑声/信心/希望 (tanpa 很). <b>对…很满足</b>. <b>强烈</b> + 愿望/反对.',
        ex: `宿舍里充满了笑声。|Sùshè li chōngmǎn le xiàoshēng.|Asrama penuh gelak tawa.
他对现在的生活很满足。|Tā duì xiànzài de shēnghuó hěn mǎnzú.|Dia puas dengan hidupnya sekarang.
业余时间，她喜欢在公园里享受阳光。|Yèyú shíjiān, tā xǐhuan zài gōngyuán li xiǎngshòu yángguāng.|Di waktu luang dia suka menikmati sinar matahari di taman.
她有一个强烈的愿望：当医生。|Tā yǒu yí ge qiángliè de yuànwàng: dāng yīshēng.|Dia punya keinginan kuat: menjadi dokter.
梦想和现实常常有差距。|Mèngxiǎng hé xiànshí chángcháng yǒu chājù.|Impian dan kenyataan sering berjarak.` }
    ],
    dialogs: [
      { title: 'Mengantar anak ke perkemahan', lines: `
A|老师，您好！我女儿第一次单独离开家，我有点儿担心。|Lǎoshī, nín hǎo! Wǒ nǚ'ér dì yī cì dāndú líkāi jiā, wǒ yǒudiǎnr dān xīn.|Halo, Bu Guru! Putri saya baru pertama kali pergi sendirian, saya agak khawatir.
B|别操心，夏令营的老师都很亲切。|Bié cāoxīn, xiàlìngyíng de lǎoshī dōu hěn qīnqiè.|Jangan khawatir, guru-guru di perkemahan ramah semua.
A|孩子们住在哪儿？|Háizimen zhù zài nǎr?|Anak-anak tinggal di mana?
B|四个人住一间宿舍，每天有固定的时间睡觉。|Sì ge rén zhù yì jiān sùshè, měi tiān yǒu gùdìng de shíjiān shuìjiào.|Satu kamar asrama berempat, jam tidurnya tetap setiap hari.
A|有什么规矩吗？|Yǒu shénme guīju ma?|Ada aturan apa?
B|要自觉打扫宿舍，不能单独出去，避免发生意外。|Yào zìjué dǎsǎo sùshè, bù néng dāndú chūqu, bìmiǎn fāshēng yìwài.|Membersihkan kamar atas kesadaran sendiri, tidak boleh keluar sendirian, untuk menghindari kecelakaan.
A|她不太会交际，怎么办？|Tā bú tài huì jiāojì, zěnme bàn?|Dia kurang pandai bergaul, bagaimana?
B|青少年很容易交朋友。开始难免紧张，过两天就好了。|Qīngshàonián hěn róngyì jiāo péngyou. Kāishǐ nánmiǎn jǐnzhāng, guò liǎng tiān jiù hǎo le.|Remaja mudah berteman. Awalnya wajar kalau tegang, dua hari lagi juga biasa.
A|那我就放心了，谢谢您！|Nà wǒ jiù fàng xīn le, xièxie nín!|Kalau begitu saya tenang, terima kasih!` }
    ],
    reading: { title: '夏令营来的信', id: 'Surat dari perkemahan', lines: `
爸爸、妈妈，你们好！我来夏令营已经五天了。|Bàba, māma, nǐmen hǎo! Wǒ lái xiàlìngyíng yǐjīng wǔ tiān le.|Ayah, Ibu, apa kabar! Sudah lima hari aku di perkemahan.
第一天晚上，我躺在宿舍的床上，非常想念你们，差点儿哭了。|Dì yī tiān wǎnshang, wǒ tǎng zài sùshè de chuáng shang, fēicháng xiǎngniàn nǐmen, chàdiǎnr kū le.|Malam pertama aku berbaring di ranjang asrama, rindu sekali, hampir menangis.
同屋的小雨主动跟我聊天。她说，她第一次来的时候也是这样。|Tóngwū de Xiǎo Yǔ zhǔdòng gēn wǒ liáo tiān. Tā shuō, tā dì yī cì lái de shíhou yě shì zhèyàng.|Teman sekamarku, Xiao Yu, mengajakku mengobrol. Katanya, dia juga begitu waktu pertama datang.
第三天，我们去爬山。走到一半，我太累了，想放弃。|Dì sān tiān, wǒmen qù pá shān. Zǒudào yí bàn, wǒ tài lèi le, xiǎng fàngqì.|Hari ketiga kami mendaki gunung. Di tengah jalan aku terlalu lelah dan ingin menyerah.
大家的鼓励给了我力量，我尽力往上爬，终于到了山顶。|Dàjiā de gǔlì gěi le wǒ lìliàng, wǒ jìnlì wǎng shàng pá, zhōngyú dào le shāndǐng.|Dorongan teman-teman memberiku kekuatan; aku terus mendaki sekuat tenaga dan akhirnya sampai di puncak.
青青的山，白白的云，美得让我意外！|Qīngqīng de shān, báibái de yún, měi de ràng wǒ yìwài!|Gunung yang hijau, awan yang putih, indahnya di luar dugaanku!
在这里，我们要自己洗衣服、做饭。我这才体会到，你们每天有多辛苦。|Zài zhèlǐ, wǒmen yào zìjǐ xǐ yīfu, zuò fàn. Wǒ zhè cái tǐhuì dào, nǐmen měi tiān yǒu duō xīnkǔ.|Di sini kami harus mencuci dan memasak sendiri. Baru sekarang aku paham betapa repotnya Ayah dan Ibu setiap hari.
以前，我觉得家里的规矩太多，还说过一些过分的话。对不起！|Yǐqián, wǒ juéde jiā li de guīju tài duō, hái shuō guo yìxiē guòfèn de huà. Duìbuqǐ!|Dulu aku merasa aturan di rumah terlalu banyak, dan pernah bicara keterlaluan. Maaf ya!
别为我操心，我的每一天都充满了快乐。女儿：小文|Bié wèi wǒ cāoxīn, wǒ de měi yì tiān dōu chōngmǎn le kuàilè. Nǚ'ér: Xiǎo Wén|Jangan khawatirkan aku, setiap hariku penuh kegembiraan. Putri kalian, Xiao Wen`,
      qs: [
        ['第一天晚上，小文为什么差点儿哭了？', '想念父母', '床不舒服', '跟同学吵架了', '身体不舒服', 'Teks: 非常想念你们，差点儿哭了.'],
        ['爬山的时候，什么给了她力量？', '大家的鼓励', '好吃的东西', '老师的命令', '漂亮的风景', 'Teks: 大家的鼓励给了我力量.'],
        ['小文在夏令营体会到了什么？', '父母很辛苦', '做饭很简单', '一个人住最好', '规矩没有用', 'Teks: 我这才体会到，你们每天有多辛苦.'],
        ['小文为什么说对不起？', '说过过分的话', '没有写信', '花了很多钱', '忘了带衣服', 'Teks: 还说过一些过分的话.']
      ] },
    note: `<p>Format surat Mandarin: sapaan rata kiri diakhiri titik dua atau tanda seru, isi menjorok dua hanzi, penutup <b>祝好！</b> atau <b>此致敬礼</b> (resmi), lalu nama dan tanggal di kanan bawah.</p>
<p><b>青</b> bisa berarti hijau (青山), biru (青天) atau muda (青年). <b>同屋</b> (tóngwū) = teman sekamar. <b>体会</b> = memahami lewat perasaan, <b>体验</b> = mengalaminya langsung.</p>`
  },
  {
    id: '5-49', title: 'Lembaga dan berita', zh: '海上的大桥',
    goals: ['Memahami berita dan pengumuman kantor', 'Menunjukkan arah dengan 朝', 'Memakai satuan 届, 阵, 批 dan kata 属于'],
    words: `
军事|jūnshì|militer, kemiliteran|5
地位|dìwèi|kedudukan, status|5
大厦|dàshà|gedung tinggi|5|🏢
大型|dàxíng|berskala besar|5
宣传|xuānchuán|mempromosikan, sosialisasi|5
人员|rényuán|personel, petugas|5
中介|zhōngjiè|perantara, agen|5
临时|línshí|sementara; mendadak|5
对方|duìfāng|pihak lain, lawan bicara|5
登记|dēngjì|mendaftar, mencatatkan diri|5
联合|liánhé|bergabung, bersama-sama|5
编辑|biānjí|menyunting; redaktur|5
升|shēng|naik|5|⬆️
届|jiè|(satuan angkatan, penyelenggaraan)|5
属于|shǔyú|milik, termasuk|5
报到|bàodào|melapor datang|5
接触|jiēchù|bersentuhan, berhubungan|5
划|huá|mendayung|5|🚣
寿命|shòumìng|umur, masa pakai|5
闯|chuǎng|menerobos|5
阵|zhèn|(satuan kejadian sebentar)|5
追|zhuī|mengejar|5
朝|cháo|ke arah|5
平|píng|datar, rata|5
突出|tūchū|menonjol|5
批|pī|(satuan kelompok, gelombang)|5`,
    grammar: [
      { t: 'Ke arah: 朝', zh: '朝 + arah / orang', p: '<span class="pattern">朝 + arah + V</span>. Mirip 往 dan 向, tetapi 朝 juga berarti “menghadap”: 窗户朝南.',
        ex: `他朝我笑了笑。|Tā cháo wǒ xiào le xiào.|Dia tersenyum ke arah saya.
一直朝前走，就能看到那座大厦。|Yìzhí cháo qián zǒu, jiù néng kàndào nà zuò dàshà.|Jalan lurus ke depan, gedung tinggi itu akan terlihat.` },
      { t: 'Milik dan termasuk: 属于', zh: '属于', p: '<span class="pattern">A 属于 B</span>: milik B atau termasuk golongan B.',
        ex: `这些书属于图书馆。|Zhèxiē shū shǔyú túshūguǎn.|Buku-buku ini milik perpustakaan.
成功属于努力的人。|Chénggōng shǔyú nǔlì de rén.|Keberhasilan milik orang yang berusaha.` },
      { t: 'Satuan: 届, 阵, 批', zh: '一届 · 一阵 · 一批', p: '一<b>届</b>运动会/学生, 一<b>阵</b>风/雨/掌声, 一<b>批</b>人/货.',
        ex: `这届运动会有两千人参加。|Zhè jiè yùndònghuì yǒu liǎngqiān rén cānjiā.|Pekan olahraga kali ini diikuti dua ribu orang.
刚才下了一阵大雨。|Gāngcái xià le yí zhèn dà yǔ.|Barusan hujan lebat sebentar.
第一批新员工已经到了。|Dì yī pī xīn yuángōng yǐjīng dào le.|Gelombang pertama karyawan baru sudah tiba.` },
      { t: 'Urusan kantor: 临时, 登记, 报到, 联合', zh: '临时 · 登记 · 报到 · 联合', p: '<b>临时</b> = mendadak atau sementara (临时工). <b>报到</b> = melapor pada hari pertama.',
        ex: `他临时有事，不能来了。|Tā línshí yǒu shì, bù néng lái le.|Dia mendadak ada urusan, tidak bisa datang.
新同学九月一日报到。|Xīn tóngxué jiǔyuè yī rì bàodào.|Murid baru melapor pada 1 September.
两家报社联合采访了这位专家。|Liǎng jiā bàoshè liánhé cǎifǎng le zhè wèi zhuānjiā.|Dua surat kabar bersama-sama mewawancarai ahli ini.
通过中介租房子，要先登记。|Tōngguò zhōngjiè zū fángzi, yào xiān dēngjì.|Menyewa rumah lewat agen harus mendaftar dulu.` },
      { t: 'Gerak: 追, 闯, 升, 划', zh: '追上 · 闯红灯 · 升起来 · 划船', p: '<b>追上</b> = terkejar. <b>闯红灯</b> = menerobos lampu merah. <b>升</b> untuk matahari, harga, jabatan.',
        ex: `警察追上了闯红灯的车。|Jǐngchá zhuīshàng le chuǎng hóngdēng de chē.|Polisi berhasil mengejar mobil yang menerobos lampu merah.
太阳慢慢升起来了。|Tàiyáng mànmàn shēng qǐlai le.|Matahari perlahan terbit.
水面很平，我们划着小船过河。|Shuǐmiàn hěn píng, wǒmen huá zhe xiǎo chuán guò hé.|Permukaan air tenang, kami mendayung perahu kecil menyeberangi sungai.
他对军事很感兴趣，成绩也很突出。|Tā duì jūnshì hěn gǎn xìngqù, chéngjì yě hěn tūchū.|Dia tertarik pada kemiliteran dan nilainya pun menonjol.
如今，妇女的地位提高了。|Rújīn, fùnǚ de dìwèi tígāo le.|Kini kedudukan perempuan meningkat.` }
    ],
    dialogs: [
      { title: 'Hari pertama di surat kabar', lines: `
A|您好，我是来报到的，新来的编辑。|Nín hǎo, wǒ shì lái bàodào de, xīn lái de biānjí.|Selamat pagi, saya datang melapor, redaktur baru.
B|欢迎！请先在这儿登记，再坐电梯到十八层。|Huānyíng! Qǐng xiān zài zhèr dēngjì, zài zuò diàntī dào shíbā céng.|Selamat datang! Silakan daftar dulu di sini, lalu naik lift ke lantai delapan belas.
A|整座大厦都属于报社吗？|Zhěng zuò dàshà dōu shǔyú bàoshè ma?|Seluruh gedung ini milik surat kabar?
B|不，我们只有三层。今天正好来了一批新同事，你们一起参加培训吧。|Bù, wǒmen zhǐ yǒu sān céng. Jīntiān zhènghǎo lái le yì pī xīn tóngshì, nǐmen yìqǐ cānjiā péixùn ba.|Tidak, kami hanya punya tiga lantai. Hari ini kebetulan ada serombongan rekan baru, ikutlah pelatihan bersama.
A|我主要负责什么？|Wǒ zhǔyào fùzé shénme?|Tugas utama saya apa?
B|体育新闻。下个月有一届大型运动会，需要宣传。|Tǐyù xīnwén. Xià ge yuè yǒu yí jiè dàxíng yùndònghuì, xūyào xuānchuán.|Berita olahraga. Bulan depan ada pekan olahraga besar yang perlu dipromosikan.
A|我以前很少接触体育，有点儿担心。|Wǒ yǐqián hěn shǎo jiēchù tǐyù, yǒudiǎnr dān xīn.|Dulu saya jarang bersentuhan dengan olahraga, agak khawatir.
B|没关系。采访以前先了解对方，问题就容易问了。|Méi guānxi. Cǎifǎng yǐqián xiān liǎojiě duìfāng, wèntí jiù róngyì wèn le.|Tidak apa-apa. Kenali dulu narasumbernya sebelum wawancara, pertanyaannya jadi mudah.
A|明白了，我一定努力！|Míngbai le, wǒ yídìng nǔlì!|Mengerti, saya pasti berusaha!` }
    ],
    reading: { title: '海上的大桥', id: 'Jembatan di atas laut', lines: `
二〇一八年十月二十四日，港珠澳大桥通车了。|Èr líng yī bā nián shíyuè èrshísì rì, Gǎng Zhū Ào Dàqiáo tōngchē le.|Pada 24 Oktober 2018 Jembatan Hong Kong–Zhuhai–Makau dibuka untuk lalu lintas.
它从香港开始，到珠海和澳门结束，一共有五十五公里长。|Tā cóng Xiānggǎng kāishǐ, dào Zhūhǎi hé Àomén jiéshù, yígòng yǒu wǔshíwǔ gōnglǐ cháng.|Jembatan ini menghubungkan Hong Kong dengan Zhuhai dan Makau, panjang totalnya 55 km.
奇怪的是，到了海中间，大桥忽然“消失”了！|Qíguài de shì, dào le hǎi zhōngjiān, dàqiáo hūrán "xiāoshī" le!|Anehnya, di tengah laut jembatan itu tiba-tiba “menghilang”!
原来，那一段是海底隧道，差不多有七公里长。|Yuánlái, nà yí duàn shì hǎidǐ suìdào, chàbuduō yǒu qī gōnglǐ cháng.|Ternyata bagian itu berupa terowongan bawah laut, panjangnya hampir tujuh kilometer.
为什么不全都建成桥呢？因为大型的船要从那儿经过，附近还有机场，桥不能太高。|Wèishénme bù quán dōu jiànchéng qiáo ne? Yīnwèi dàxíng de chuán yào cóng nàr jīngguò, fùjìn hái yǒu jīchǎng, qiáo bù néng tài gāo.|Mengapa tidak semuanya dibuat jembatan? Karena kapal besar harus lewat di situ, dan ada bandara di dekatnya, jadi jembatan tidak boleh terlalu tinggi.
这座桥的设计寿命是一百二十年，还能承受很大的风和八级地震。|Zhè zuò qiáo de shèjì shòumìng shì yìbǎi èrshí nián, hái néng chéngshòu hěn dà de fēng hé bā jí dìzhèn.|Masa pakai rancangannya 120 tahun, dan mampu menahan angin sangat kencang serta gempa berkekuatan 8.
这样的成果，属于每一位参加建设的人员。|Zhèyàng de chéngguǒ, shǔyú měi yí wèi cānjiā jiànshè de rényuán.|Hasil seperti ini milik setiap orang yang ikut membangunnya.
天气好的时候，从远处看，大桥像一条龙，朝大海飞去。|Tiānqì hǎo de shíhou, cóng yuǎnchù kàn, dàqiáo xiàng yì tiáo lóng, cháo dàhǎi fēiqù.|Saat cuaca cerah, dari jauh jembatan itu tampak seperti naga yang terbang ke laut.`,
      qs: [
        ['大桥有多长？', '五十五公里', '七公里', '一百二十公里', '二十四公里', 'Teks: 一共有五十五公里长.'],
        ['大桥为什么在海中间“消失”了？', '那一段是海底隧道', '桥断了', '有大雾', '桥还没建完', 'Teks: 那一段是海底隧道.'],
        ['为什么那一段不建成桥？', '大船要经过，附近有机场', '钱不够', '水太浅', '没有人同意', 'Teks: 大型的船要从那儿经过，附近还有机场.'],
        ['大桥的设计寿命是多少年？', '一百二十年', '五十五年', '八年', '二十年', 'Teks: 设计寿命是一百二十年.']
      ] },
    note: `<p>Nama <b>港珠澳</b> menggabungkan <b>香港</b> (Hong Kong), <b>珠海</b> (Zhuhai) dan <b>澳门</b> (Makau). Panjang 55 km mencakup jembatan utama, terowongan dan jalan penghubung. <b>隧道</b> (suìdào) = terowongan, <b>通车</b> (tōngchē) = dibuka untuk kendaraan.</p>
<p>Di Hong Kong dan Makau kendaraan berjalan di kiri, di Tiongkok daratan di kanan. <b>划</b> dibaca huá (mendayung) atau huà (计划).</p>`
  },
  {
    id: '5-50', title: 'Menuju HSK 6', zh: '给你的一封信',
    goals: ['Memahami kata penghubung gaya tulis 则, 便, 作为', 'Menegaskan dengan 的确, 根本 dan 极其', 'Merencanakan langkah belajar berikutnya'],
    words: `
一律|yílǜ|tanpa kecuali, semuanya|5
不要紧|búyàojǐn|tidak apa-apa|5
作为|zuòwéi|sebagai|5
便|biàn|lalu, langsung (tulisan)|5
充分|chōngfèn|cukup, penuh|5
分别|fēnbié|masing-masing; berpisah|5
则|zé|sedangkan, maka (tulisan)|5
包括|bāokuò|termasuk, mencakup|5
原则|yuánzé|prinsip|5
可靠|kěkào|bisa dipercaya|5
唯一|wéiyī|satu-satunya|5
如何|rúhé|bagaimana|5
存在|cúnzài|ada, eksis|5
必然|bìrán|pasti, niscaya|5
必要|bìyào|perlu; keperluan|5
整体|zhěngtǐ|keseluruhan|5
极其|jíqí|teramat sangat|5
根本|gēnběn|sama sekali; mendasar|5
照常|zhàocháng|seperti biasa|5
的确|díquè|memang, sungguh|5
确定|quèdìng|memastikan; pasti|5
背景|bèijǐng|latar belakang|5
范围|fànwéi|lingkup, cakupan|5
透明|tòumíng|transparan, bening|5
退|tuì|mundur; mengembalikan (barang)|5
应付|yìngfu|menghadapi, sekadar memenuhi|5`,
    grammar: [
      { t: 'Sebagai: 作为', zh: '作为……，……', p: '<span class="pattern">作为 + kedudukan, + subjek + …</span>. Subjeknya sama dengan orang yang disebut.',
        ex: `作为老师，我为你们高兴。|Zuòwéi lǎoshī, wǒ wèi nǐmen gāoxìng.|Sebagai guru, saya ikut senang untuk kalian.
作为朋友，他应该告诉你实话。|Zuòwéi péngyou, tā yīnggāi gàosu nǐ shíhuà.|Sebagai teman, dia seharusnya berkata jujur kepadamu.` },
      { t: 'Sedangkan: 则; lalu: 便', zh: '则 · 便', p: '<b>则</b> membandingkan dua pihak (letaknya sesudah subjek kedua). <b>便</b> = 就 dalam gaya tulis.',
        ex: `北方人爱吃面，南方人则爱吃米饭。|Běifāng rén ài chī miàn, nánfāng rén zé ài chī mǐfàn.|Orang utara suka mi, sedangkan orang selatan suka nasi.
他一到家，便开始做饭。|Tā yí dào jiā, biàn kāishǐ zuò fàn.|Begitu sampai di rumah, dia langsung memasak.` },
      { t: 'Menegaskan: 的确, 根本, 极其', zh: '的确 · 根本不 · 极其', p: '<b>根本</b> + 不/没 = sama sekali tidak. <b>极其</b> + sifat dua suku kata (tulisan).',
        ex: `这个问题的确很难。|Zhège wèntí díquè hěn nán.|Soal ini memang sulit.
我根本不认识他。|Wǒ gēnběn bú rènshi tā.|Saya sama sekali tidak mengenalnya.
水对生命极其重要。|Shuǐ duì shēngmìng jíqí zhòngyào.|Air teramat penting bagi kehidupan.` },
      { t: 'Cakupan: 一律, 分别, 包括, 唯一, 照常', zh: '一律 · 分别 · 包括 · 唯一', p: '<b>一律</b> = semua diperlakukan sama. <b>分别</b> + V = masing-masing. <b>照常</b> = tidak berubah.',
        ex: `所有的商品一律八折。|Suǒyǒu de shāngpǐn yílǜ bā zhé.|Semua barang tanpa kecuali diskon dua puluh persen.
他们分别来自印尼和日本。|Tāmen fēnbié láizì Yìnní hé Rìběn.|Mereka masing-masing berasal dari Indonesia dan Jepang.
春节期间，超市照常营业。|Chūnjié qījiān, chāoshì zhàocháng yíngyè.|Selama Imlek supermarket buka seperti biasa.
她是我唯一的妹妹。|Tā shì wǒ wéiyī de mèimei.|Dia satu-satunya adik perempuan saya.` },
      { t: 'Pasti dan perlu: 必然, 必要, 确定, 存在', zh: '必然 · 必要 · 确定 · 存在', p: '<b>有必要</b> / <b>没有必要</b> + V. <b>必然</b> = hasil yang niscaya. <b>存在</b> + 问题/差距.',
        ex: `你没有必要担心。|Nǐ méiyǒu bìyào dān xīn.|Kamu tidak perlu khawatir.
考试的范围还没确定。|Kǎoshì de fànwéi hái méi quèdìng.|Cakupan ujiannya belum dipastikan.
这个计划整体不错，但还存在一些问题。|Zhège jìhuà zhěngtǐ búcuò, dàn hái cúnzài yìxiē wèntí.|Rencana ini secara keseluruhan bagus, tetapi masih ada beberapa masalah.
这件衣服不合适，可以退吗？|Zhè jiàn yīfu bù héshì, kěyǐ tuì ma?|Baju ini tidak pas, bisa dikembalikan?
照片的背景是一座透明的大楼。|Zhàopiàn de bèijǐng shì yí zuò tòumíng de dà lóu.|Latar foto itu sebuah gedung yang transparan.` }
    ],
    dialogs: [
      { title: 'Selesai Tahap 5', lines: `
A|安迪，听说你学完五级了！感觉如何？|Āndí, tīngshuō nǐ xuéwán wǔ jí le! Gǎnjué rúhé?|Andi, katanya kamu sudah menyelesaikan level 5! Bagaimana rasanya?
B|的确很高兴，不过有点儿担心考试。|Díquè hěn gāoxìng, búguò yǒudiǎnr dān xīn kǎoshì.|Memang senang, tetapi agak cemas soal ujian.
A|考试的范围包括什么？|Kǎoshì de fànwéi bāokuò shénme?|Ujiannya mencakup apa saja?
B|包括听力、阅读和写作，一共要掌握两千五百个词。|Bāokuò tīnglì, yuèdú hé xiězuò, yígòng yào zhǎngwò liǎngqiān wǔbǎi ge cí.|Mendengar, membaca dan menulis; semuanya harus menguasai 2.500 kata.
A|你准备得充分吗？|Nǐ zhǔnbèi de chōngfèn ma?|Persiapanmu cukup?
B|阅读不要紧，写作则比较难。|Yuèdú búyàojǐn, xiězuò zé bǐjiào nán.|Membaca tidak masalah, sedangkan menulis agak sulit.
A|有没有可靠的办法？|Yǒu méiyǒu kěkào de bànfǎ?|Ada cara yang bisa diandalkan?
B|唯一的办法就是每天写一点儿。|Wéiyī de bànfǎ jiù shì měi tiān xiě yìdiǎnr.|Satu-satunya cara ya menulis sedikit setiap hari.
A|作为你的朋友，我根本不担心，你一定行！|Zuòwéi nǐ de péngyou, wǒ gēnběn bù dān xīn, nǐ yídìng xíng!|Sebagai temanmu, aku sama sekali tidak khawatir, kamu pasti bisa!
B|谢谢你，李月！考完试，咱们照常去爬山。|Xièxie nǐ, Lǐ Yuè! Kǎowán shì, zánmen zhàocháng qù pá shān.|Terima kasih, Li Yue! Selesai ujian kita mendaki gunung seperti biasa.` }
    ],
    reading: { title: '给你的一封信', id: 'Sepucuk surat untukmu', lines: `
亲爱的朋友，祝贺你读到了这里！|Qīn'ài de péngyou, zhùhè nǐ dúdào le zhèlǐ!|Sahabat, selamat, kamu sudah membaca sampai di sini!
还记得第一课吗？那时候，你只会说“你好”和“谢谢”。|Hái jìde dì yī kè ma? Nà shíhou, nǐ zhǐ huì shuō "nǐ hǎo" hé "xièxie".|Masih ingat pelajaran pertama? Waktu itu kamu cuma bisa bilang “halo” dan “terima kasih”.
现在，你已经能读懂故事、新闻和信了。这的确是一件了不起的事。|Xiànzài, nǐ yǐjīng néng dúdǒng gùshi, xīnwén hé xìn le. Zhè díquè shì yí jiàn liǎobuqǐ de shì.|Sekarang kamu sudah bisa memahami cerita, berita dan surat. Ini sungguh hebat.
也许你会问：以后应该如何继续呢？|Yěxǔ nǐ huì wèn: yǐhòu yīnggāi rúhé jìxù ne?|Mungkin kamu bertanya: selanjutnya bagaimana?
中国有一句老话：“学如逆水行舟，不进则退。”|Zhōngguó yǒu yí jù lǎo huà: "Xué rú nì shuǐ xíng zhōu, bú jìn zé tuì."|Ada pepatah Tiongkok: “Belajar itu seperti mendayung melawan arus: tidak maju berarti mundur.”
学习就像划船，水朝你流过来。如果你不往前划，船便会往后退。|Xuéxí jiù xiàng huá chuán, shuǐ cháo nǐ liú guòlai. Rúguǒ nǐ bù wǎng qián huá, chuán biàn huì wǎng hòu tuì.|Belajar itu seperti mendayung, airnya mengalir ke arahmu. Kalau tidak mendayung maju, perahunya akan mundur.
所以，最重要的原则是：不要停，哪怕每天只学十分钟。|Suǒyǐ, zuì zhòngyào de yuánzé shì: bú yào tíng, nǎpà měi tiān zhǐ xué shí fēnzhōng.|Jadi prinsip terpenting: jangan berhenti, walau hanya sepuluh menit sehari.
学汉语不只是为了应付考试。选你真正喜欢的：有的人看电影，有的人则听歌、做中国菜。|Xué Hànyǔ bù zhǐ shì wèile yìngfu kǎoshì. Xuǎn nǐ zhēnzhèng xǐhuan de: yǒude rén kàn diànyǐng, yǒude rén zé tīng gē, zuò Zhōngguó cài.|Belajar Mandarin bukan sekadar demi ujian. Pilih yang sungguh kamu suka: ada yang menonton film, ada pula yang mendengarkan lagu atau memasak masakan Tiongkok.
说错了不要紧，忘了也不要紧，这是进步必然要经过的路。|Shuōcuò le búyàojǐn, wàng le yě búyàojǐn, zhè shì jìnbù bìrán yào jīngguò de lù.|Salah bicara tidak apa-apa, lupa pun tidak apa-apa; itulah jalan yang pasti dilalui untuk maju.
每学会一个新词，你的世界便大了一点儿。加油！|Měi xuéhuì yí ge xīn cí, nǐ de shìjiè biàn dà le yìdiǎnr. Jiā yóu!|Setiap kali menguasai satu kata baru, duniamu bertambah luas sedikit. Semangat!`,
      qs: [
        ['“不进则退”是什么意思？', '不前进就会后退', '进去以后别出来', '划船很危险', '买的东西可以退', 'Teks: 如果你不往前划，船便会往后退.'],
        ['作者认为最重要的原则是什么？', '不要停', '多考试', '不能说错', '每天学十个小时', 'Teks: 最重要的原则是：不要停.'],
        ['作者建议选什么来学汉语？', '自己真正喜欢的', '最难的书', '只跟考试有关的', '别人选的', 'Teks: 选你真正喜欢的.'],
        ['说错了怎么办？', '不要紧，继续学', '马上放弃', '以后别说话', '重新学第一课', 'Teks: 说错了不要紧，忘了也不要紧.']
      ] },
    note: `<p>Pepatah <b>学如逆水行舟，不进则退</b> umumnya dikaitkan dengan 《增广贤文》, kumpulan petuah zaman Ming dan Qing. <b>逆水</b> = melawan arus, <b>舟</b> (zhōu) = perahu.</p>
<p>Selamat, 1.300 kata baru HSK 5 sudah lengkap! Sebelum ujian: ulangi kartu hafalan, kerjakan <b>simulasi HSK 5</b> sampai nilainya stabil, dan tulis paragraf 80 hanzi setiap hari, karena bagian menulis memintanya.</p>`
  }
);
