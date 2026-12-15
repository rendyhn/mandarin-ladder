/* Latihan Bicara: practice items shaped like YCT Speaking (Dasar / Menengah), HSKK and the HSK 3.0 speaking part.
   repeat: one sentence per line (中文|pinyin|arti); qa: Q and A lines; pictures: an emoji scene with a model answer;
   ask: an open question with an answer frame and a model answer. */
const SPEAK = {
  dasar: {
    title: 'Dasar', zh: '初级', exam: 'yctk1',
    intro: 'Setara YCT Speaking Dasar dan HSKK 初级. Kalimat pendek, jawaban sederhana, gambar dengan satu-dua kalimat.',
    repeat: `
你好，我叫小明。|Nǐ hǎo, wǒ jiào Xiǎomíng.|Halo, nama saya Xiaoming.
我今年八岁。|Wǒ jīnnián bā suì.|Saya tahun ini delapan tahun.
这是我的妈妈。|Zhè shì wǒ de māma.|Ini ibu saya.
我喜欢吃苹果。|Wǒ xǐhuan chī píngguǒ.|Saya suka makan apel.
今天很热。|Jīntiān hěn rè.|Hari ini panas.
我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Keluarga saya ada empat orang.
他是我的好朋友。|Tā shì wǒ de hǎo péngyou.|Dia teman baik saya.
我们去学校吧。|Wǒmen qù xuéxiào ba.|Ayo kita ke sekolah.
小猫在椅子下面。|Xiǎo māo zài yǐzi xiàmiàn.|Kucing kecil di bawah kursi.
现在三点。|Xiànzài sān diǎn.|Sekarang jam tiga.
我会说一点儿汉语。|Wǒ huì shuō yìdiǎnr Hànyǔ.|Saya bisa sedikit bahasa Mandarin.
明天星期六。|Míngtiān xīngqīliù.|Besok hari Sabtu.
妈妈在做饭。|Māma zài zuò fàn.|Ibu sedang memasak.
这个多少钱？|Zhège duōshao qián?|Ini berapa harganya?
谢谢你，再见！|Xièxie nǐ, zàijiàn!|Terima kasih, sampai jumpa!`,
    qa: `
Q|你叫什么名字？|Nǐ jiào shénme míngzi?|Siapa namamu?
A|我叫安迪。|Wǒ jiào Āndí.|Nama saya Andi.
Q|你几岁了？|Nǐ jǐ suì le?|Kamu umur berapa?
A|我十岁了。|Wǒ shí suì le.|Saya sepuluh tahun.
Q|你是哪国人？|Nǐ shì nǎ guó rén?|Kamu orang mana?
A|我是印度尼西亚人。|Wǒ shì Yìndùníxīyà rén.|Saya orang Indonesia.
Q|你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Keluargamu ada berapa orang?
A|我家有五口人：爸爸、妈妈、两个姐姐和我。|Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, liǎng ge jiějie hé wǒ.|Keluarga saya lima orang: ayah, ibu, dua kakak perempuan dan saya.
Q|你喜欢什么颜色？|Nǐ xǐhuan shénme yánsè?|Kamu suka warna apa?
A|我喜欢红色。|Wǒ xǐhuan hóngsè.|Saya suka warna merah.
Q|你每天几点起床？|Nǐ měi tiān jǐ diǎn qǐ chuáng?|Setiap hari kamu bangun jam berapa?
A|我每天六点起床。|Wǒ měi tiān liù diǎn qǐ chuáng.|Setiap hari saya bangun jam enam.
Q|你喜欢喝什么？|Nǐ xǐhuan hē shénme?|Kamu suka minum apa?
A|我喜欢喝牛奶。|Wǒ xǐhuan hē niúnǎi.|Saya suka minum susu.
Q|今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Cuaca hari ini bagaimana?
A|今天天气很好，不冷也不热。|Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè.|Cuaca hari ini bagus, tidak dingin juga tidak panas.
Q|你的老师是谁？|Nǐ de lǎoshī shì shéi?|Gurumu siapa?
A|我的老师是王老师。|Wǒ de lǎoshī shì Wáng lǎoshī.|Guru saya Guru Wang.
Q|你周末做什么？|Nǐ zhōumò zuò shénme?|Akhir pekan kamu melakukan apa?
A|我周末跟朋友踢足球。|Wǒ zhōumò gēn péngyou tī zúqiú.|Akhir pekan saya main sepak bola dengan teman.`,
    pictures: [
      { e: '👦📖', hint: 'Siapa dan sedang apa?', model: `他在看书。|Tā zài kàn shū.|Dia sedang membaca buku.` },
      { e: '🐱🛏️', hint: 'Di mana kucingnya?', model: `小猫在床上。|Xiǎo māo zài chuáng shang.|Kucing kecil di atas tempat tidur.` },
      { e: '🍎🍎🍎', hint: 'Berapa banyak?', model: `这儿有三个苹果。|Zhèr yǒu sān ge píngguǒ.|Di sini ada tiga apel.` },
      { e: '👩‍🍳🍜', hint: 'Sedang apa?', model: `妈妈在做面条。|Māma zài zuò miàntiáo.|Ibu sedang membuat mi.` },
      { e: '🌧️☂️', hint: 'Cuaca?', model: `今天下雨了，我要带伞。|Jīntiān xià yǔ le, wǒ yào dài sǎn.|Hari ini hujan, saya harus membawa payung.` },
      { e: '🚌🏫', hint: 'Bagaimana pergi ke sekolah?', model: `我坐公共汽车去学校。|Wǒ zuò gōnggòng qìchē qù xuéxiào.|Saya naik bus ke sekolah.` },
      { e: '👧🎂🎁', hint: 'Ada acara apa?', model: `今天是她的生日，她很高兴。|Jīntiān shì tā de shēngrì, tā hěn gāoxìng.|Hari ini ulang tahunnya, dia sangat senang.` },
      { e: '🐶⚽', hint: 'Sedang apa?', model: `小狗在玩儿足球。|Xiǎo gǒu zài wánr zúqiú.|Anak anjing sedang bermain bola.` }
    ]
  },
  menengah: {
    title: 'Menengah', zh: '中级', exam: 'yctk2',
    intro: 'Setara YCT Speaking Menengah, HSKK 中级 dan bagian berbicara HSK 3.0 level 3–4. Kalimat lebih panjang, bercerita dari gambar, menjawab dengan alasan.',
    repeat: `
我每天早上七点起床，然后去学校。|Wǒ měi tiān zǎoshang qī diǎn qǐ chuáng, ránhòu qù xuéxiào.|Setiap pagi saya bangun jam tujuh, lalu ke sekolah.
虽然汉语很难，但是我很喜欢学。|Suīrán Hànyǔ hěn nán, dànshì wǒ hěn xǐhuan xué.|Meskipun bahasa Mandarin sulit, saya suka mempelajarinya.
如果明天不下雨，我们就去公园。|Rúguǒ míngtiān bú xià yǔ, wǒmen jiù qù gōngyuán.|Kalau besok tidak hujan, kita ke taman.
他比我高，可是没有我跑得快。|Tā bǐ wǒ gāo, kěshì méiyǒu wǒ pǎo de kuài.|Dia lebih tinggi dari saya, tapi larinya tidak secepat saya.
我把作业做完了才看电视。|Wǒ bǎ zuòyè zuòwán le cái kàn diànshì.|Saya baru menonton TV setelah PR selesai.
你去过中国吗？我去过一次。|Nǐ qùguo Zhōngguó ma? Wǒ qùguo yí cì.|Kamu pernah ke Tiongkok? Saya pernah sekali.
我的汉语越来越好了。|Wǒ de Hànyǔ yuè lái yuè hǎo le.|Bahasa Mandarin saya makin bagus.
因为感冒了，所以他今天没来上课。|Yīnwèi gǎnmào le, suǒyǐ tā jīntiān méi lái shàng kè.|Karena flu, hari ini dia tidak masuk kelas.
妈妈让我多喝水，早点儿睡觉。|Māma ràng wǒ duō hē shuǐ, zǎo diǎnr shuìjiào.|Ibu menyuruh saya banyak minum dan tidur lebih awal.
除了数学以外，我还喜欢体育。|Chúle shùxué yǐwài, wǒ hái xǐhuan tǐyù.|Selain matematika, saya juga suka olahraga.
我的自行车被弟弟骑走了。|Wǒ de zìxíngchē bèi dìdi qízǒu le.|Sepeda saya dinaiki pergi oleh adik.
这家饭店的菜不但好吃，而且很便宜。|Zhè jiā fàndiàn de cài búdàn hǎochī, érqiě hěn piányi.|Masakan restoran ini tidak hanya enak, tetapi juga murah.`,
    pictures: [
      { e: '👨‍👩‍👧🏞️🧺', hint: 'Ceritakan: siapa, di mana, sedang apa, bagaimana perasaannya.', model: `星期天，天气很好。|Xīngqītiān, tiānqì hěn hǎo.|Hari Minggu, cuacanya bagus.
爸爸、妈妈和女儿一起去公园玩儿。|Bàba, māma hé nǚ'ér yìqǐ qù gōngyuán wánr.|Ayah, ibu dan anak perempuan pergi bersama ke taman.
他们坐在草地上，一边吃东西一边聊天。|Tāmen zuò zài cǎodì shang, yìbiān chī dōngxi yìbiān liáo tiān.|Mereka duduk di rumput, makan sambil mengobrol.
大家都很高兴。|Dàjiā dōu hěn gāoxìng.|Semua senang.` },
      { e: '🧒🤒🏥👩‍⚕️', hint: 'Ceritakan apa yang terjadi.', model: `小明昨天晚上发烧了，头也很疼。|Xiǎomíng zuótiān wǎnshang fā shāo le, tóu yě hěn téng.|Tadi malam Xiaoming demam, kepalanya juga sakit.
今天早上，妈妈带他去医院。|Jīntiān zǎoshang, māma dài tā qù yīyuàn.|Pagi ini ibu membawanya ke rumah sakit.
医生说他感冒了，让他多休息，多喝水。|Yīshēng shuō tā gǎnmào le, ràng tā duō xiūxi, duō hē shuǐ.|Dokter bilang dia flu, menyuruhnya banyak istirahat dan minum.` },
      { e: '👧📚✏️🌙', hint: 'Ceritakan dengan urutan 先…然后…最后.', model: `晚上，她先做数学作业，然后复习汉语。|Wǎnshang, tā xiān zuò shùxué zuòyè, ránhòu fùxí Hànyǔ.|Malam hari dia mengerjakan PR matematika dulu, lalu mengulang bahasa Mandarin.
作业很多，她做了两个小时。|Zuòyè hěn duō, tā zuò le liǎng ge xiǎoshí.|PR-nya banyak, dia mengerjakannya dua jam.
最后，她十点才睡觉。|Zuìhòu, tā shí diǎn cái shuìjiào.|Akhirnya dia baru tidur jam sepuluh.` },
      { e: '🏃‍♂️🏅🏆', hint: 'Ceritakan lombanya.', model: `今天学校举行了跑步比赛。|Jīntiān xuéxiào jǔxíng le pǎobù bǐsài.|Hari ini sekolah mengadakan lomba lari.
我的同学跑得最快，得了第一名。|Wǒ de tóngxué pǎo de zuì kuài, dé le dì-yī míng.|Teman sekelas saya larinya paling cepat, juara satu.
老师和同学们都为他高兴。|Lǎoshī hé tóngxuémen dōu wèi tā gāoxìng.|Guru dan teman-teman senang untuknya.` },
      { e: '🛍️👗💰', hint: 'Ceritakan pengalaman berbelanja.', model: `周末我和姐姐去商店买衣服。|Zhōumò wǒ hé jiějie qù shāngdiàn mǎi yīfu.|Akhir pekan saya dan kakak ke toko membeli baju.
姐姐试了一条蓝裙子，又便宜又漂亮。|Jiějie shì le yì tiáo lán qúnzi, yòu piányi yòu piàoliang.|Kakak mencoba rok biru, murah dan cantik.
她很满意，就买了。|Tā hěn mǎnyì, jiù mǎi le.|Dia puas, lalu membelinya.` },
      { e: '✈️🧳🗺️', hint: 'Ceritakan rencana perjalanan.', model: `放假的时候，我打算跟家人去北京旅游。|Fàng jià de shíhou, wǒ dǎsuàn gēn jiārén qù Běijīng lǚyóu.|Saat liburan, saya berencana berwisata ke Beijing dengan keluarga.
我们要坐飞机去，大概要六个小时。|Wǒmen yào zuò fēijī qù, dàgài yào liù ge xiǎoshí.|Kami akan naik pesawat, kira-kira enam jam.
我最想去看长城和熊猫。|Wǒ zuì xiǎng qù kàn Chángchéng hé xióngmāo.|Saya paling ingin melihat Tembok Besar dan panda.` }
    ],
    ask: [
      { q: '你最喜欢的季节是什么？为什么？|Nǐ zuì xǐhuan de jìjié shì shénme? Wèi shénme?|Musim apa yang paling kamu sukai? Mengapa?', frame: '我最喜欢… 因为… 比如… 所以…', model: `我最喜欢秋天。|Wǒ zuì xǐhuan qiūtiān.|Saya paling suka musim gugur.
因为秋天不冷也不热，天气很舒服。|Yīnwèi qiūtiān bù lěng yě bú rè, tiānqì hěn shūfu.|Karena musim gugur tidak dingin juga tidak panas, cuacanya nyaman.
比如周末我可以跟朋友去爬山、照相。|Bǐrú zhōumò wǒ kěyǐ gēn péngyou qù pá shān, zhào xiàng.|Misalnya akhir pekan saya bisa mendaki dan memotret dengan teman.
所以秋天是我最喜欢的季节。|Suǒyǐ qiūtiān shì wǒ zuì xǐhuan de jìjié.|Jadi musim gugur adalah musim favorit saya.` },
      { q: '你是怎么学习汉语的？|Nǐ shì zěnme xuéxí Hànyǔ de?|Bagaimana caramu belajar bahasa Mandarin?', frame: '我是… 先… 然后… 我觉得…', model: `我是在网上学习汉语的。|Wǒ shì zài wǎng shang xuéxí Hànyǔ de.|Saya belajar bahasa Mandarin lewat internet.
我每天先复习生词，然后听课文，最后练习说话。|Wǒ měi tiān xiān fùxí shēngcí, ránhòu tīng kèwén, zuìhòu liànxí shuō huà.|Setiap hari saya mengulang kosakata dulu, lalu mendengarkan teks, terakhir berlatih bicara.
我觉得每天练习最重要。|Wǒ juéde měi tiān liànxí zuì zhòngyào.|Saya rasa berlatih setiap hari paling penting.` },
      { q: '你的好朋友是谁？请介绍一下。|Nǐ de hǎo péngyou shì shéi? Qǐng jièshào yíxià.|Siapa teman baikmu? Tolong perkenalkan.', frame: '我的好朋友叫… 他/她长得… 他/她很… 我们常常一起…', model: `我的好朋友叫丽丽，我们是同学。|Wǒ de hǎo péngyou jiào Lìli, wǒmen shì tóngxué.|Teman baik saya bernama Lili, kami teman sekelas.
她个子不高，长得很可爱。|Tā gèzi bù gāo, zhǎng de hěn kě'ài.|Dia tidak tinggi, wajahnya lucu.
她很聪明，也很热情，经常帮助别人。|Tā hěn cōngming, yě hěn rèqíng, jīngcháng bāngzhù biérén.|Dia pintar dan ramah, sering membantu orang lain.
我们常常一起做作业、打篮球。|Wǒmen chángcháng yìqǐ zuò zuòyè, dǎ lánqiú.|Kami sering mengerjakan PR dan bermain basket bersama.` },
      { q: '你觉得看电视对孩子好不好？|Nǐ juéde kàn diànshì duì háizi hǎo bu hǎo?|Menurutmu menonton TV baik untuk anak atau tidak?', frame: '我觉得… 一方面… 另一方面… 所以…', model: `我觉得看电视有好处，也有坏处。|Wǒ juéde kàn diànshì yǒu hǎochu, yě yǒu huàichu.|Saya rasa menonton TV ada manfaat dan ada kerugiannya.
一方面，孩子可以学到很多新知识。|Yì fāngmiàn, háizi kěyǐ xuédào hěn duō xīn zhīshi.|Di satu sisi, anak bisa mempelajari banyak pengetahuan baru.
另一方面，看得太多对眼睛不好。|Lìng yì fāngmiàn, kàn de tài duō duì yǎnjing bù hǎo.|Di sisi lain, menonton terlalu banyak tidak baik untuk mata.
所以每天看一个小时就够了。|Suǒyǐ měi tiān kàn yí ge xiǎoshí jiù gòu le.|Jadi sehari satu jam sudah cukup.` },
      { q: '说说你最难忘的一次旅行。|Shuōshuo nǐ zuì nánwàng de yí cì lǚxíng.|Ceritakan perjalananmu yang paling berkesan.', frame: '…的时候，我和…去了… 在那儿… 最难忘的是… 这次旅行让我…', model: `去年放假的时候，我和家人去了巴厘岛。|Qùnián fàng jià de shíhou, wǒ hé jiārén qù le Bālí Dǎo.|Liburan tahun lalu saya dan keluarga pergi ke Bali.
在那儿，我们每天去海边游泳、看日落。|Zài nàr, wǒmen měi tiān qù hǎibiān yóuyǒng, kàn rìluò.|Di sana kami setiap hari berenang di pantai dan melihat matahari terbenam.
最难忘的是我第一次学会了冲浪。|Zuì nánwàng de shì wǒ dì-yī cì xuéhuì le chōnglàng.|Yang paling berkesan adalah pertama kali saya bisa berselancar.
这次旅行让我非常开心。|Zhè cì lǚxíng ràng wǒ fēicháng kāixīn.|Perjalanan ini membuat saya sangat gembira.` },
      { q: '你长大以后想做什么工作？为什么？|Nǐ zhǎngdà yǐhòu xiǎng zuò shénme gōngzuò? Wèi shénme?|Setelah dewasa kamu ingin bekerja sebagai apa? Mengapa?', frame: '我想当… 因为… 为了…，我现在…', model: `我长大以后想当医生。|Wǒ zhǎngdà yǐhòu xiǎng dāng yīshēng.|Setelah dewasa saya ingin menjadi dokter.
因为医生可以帮助很多生病的人。|Yīnwèi yīshēng kěyǐ bāngzhù hěn duō shēng bìng de rén.|Karena dokter bisa membantu banyak orang sakit.
为了这个理想，我现在要努力学习。|Wèile zhège lǐxiǎng, wǒ xiànzài yào nǔlì xuéxí.|Demi cita-cita ini, sekarang saya harus belajar dengan rajin.` }
    ]
  }
};
SPEAK.dasar.repeatList = parseLines(SPEAK.dasar.repeat);
SPEAK.menengah.repeatList = parseLines(SPEAK.menengah.repeat);
SPEAK.dasar.qaList = [];
SPEAK.dasar.qa.trim().split('\n').map(l => l.trim().split('|')).reduce((acc, [who, h, p, m]) => {
  if (who === 'Q') acc.push({ q: { h, p, m } }); else if (acc.length) acc[acc.length - 1].a = { h, p, m };
  return acc;
}, SPEAK.dasar.qaList);
[SPEAK.dasar, SPEAK.menengah].forEach(lv => (lv.pictures || []).forEach(x => { x.modelList = parseLines(x.model); }));
(SPEAK.menengah.ask || []).forEach(x => { const [h, p, m] = x.q.split('|'); x.qObj = { h, p, m }; x.modelList = parseLines(x.model); });
