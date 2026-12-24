/* Tahap 5 — Menengah atas: the 1,300 new words of HSK 5 (2.0), 26 words per lesson. Lessons 5-1 … 5-10.
   Same format as stage4.js; the readings are longer and have four questions, as in the exam. The word plan for all 50 lessons is in tools/hsk5-plan.txt. */
const S5 = [
  {
    id: '5-1', title: 'Sifat dan kepribadian', zh: '每个人都有自己的个性',
    goals: ['Menggambarkan kepribadian orang secara rinci', 'Memakai 毕竟, 反而, 简直 dan 显得', 'Membedakan 谦虚 dan 虚心'],
    words: `
个性|gèxìng|kepribadian|5
乐观|lèguān|optimis|5|😄
悲观|bēiguān|pesimis|5
坚强|jiānqiáng|tegar, tangguh|5|💪
谦虚|qiānxū|rendah hati|5
虚心|xūxīn|mau belajar, terbuka terhadap kritik|5
善良|shànliáng|baik hati|5|😇
诚恳|chéngkěn|tulus|5
老实|lǎoshi|jujur, polos|5
大方|dàfang|murah hati; luwes|5
小气|xiǎoqi|pelit|5
自私|zìsī|egois|5
狡猾|jiǎohuá|licik|5|🦊
调皮|tiáopí|usil, jahil|5|😜
淘气|táoqì|nakal (anak-anak)|5
傻|shǎ|bodoh, konyol|5
胆小鬼|dǎnxiǎoguǐ|penakut|5|🙈
温柔|wēnróu|lembut|5
坦率|tǎnshuài|terus terang|5
勤奋|qínfèn|rajin, tekun|5
天真|tiānzhēn|polos, naif|5
冷淡|lěngdàn|dingin, acuh tak acuh|5
毕竟|bìjìng|bagaimanapun juga|5
简直|jiǎnzhí|benar-benar, seolah-olah|5
反而|fǎn'ér|malah, justru|5
显得|xiǎnde|kelihatan, tampak|5`,
    grammar: [
      { t: 'Bagaimanapun juga: 毕竟', zh: '毕竟', p: 'Menyebut <b>fakta dasar</b> yang harus dipertimbangkan, biasanya untuk membujuk atau memaklumi.',
        ex: `他毕竟还是个孩子，别对他太严格。|Tā bìjìng háishi ge háizi, bié duì tā tài yángé.|Bagaimanapun dia masih anak-anak, jangan terlalu keras kepadanya.
我们毕竟是朋友，我应该坦率地告诉你。|Wǒmen bìjìng shì péngyou, wǒ yīnggāi tǎnshuài de gàosu nǐ.|Bagaimanapun kita berteman, saya harus terus terang kepadamu.` },
      { t: 'Malah, justru: 反而', zh: '反而', p: 'Hasilnya <b>berlawanan</b> dengan yang diharapkan. Sering dalam pola <span class="pattern">不但没/不 …，反而 …</span>.',
        ex: `听了批评，他不但没生气，反而笑了。|Tīng le pīpíng, tā búdàn méi shēng qì, fǎn'ér xiào le.|Mendengar kritik itu dia bukannya marah, malah tertawa.
我帮了他，他对我反而更冷淡了。|Wǒ bāng le tā, tā duì wǒ fǎn'ér gèng lěngdàn le.|Saya membantunya, dia malah makin dingin kepada saya.` },
      { t: 'Benar-benar: 简直', zh: '简直', p: 'Penekanan yang sengaja dilebih-lebihkan: “hampir bisa dibilang …”.',
        ex: `他太小气了，我简直受不了！|Tā tài xiǎoqi le, wǒ jiǎnzhí shòubuliǎo!|Dia terlalu pelit, saya benar-benar tidak tahan!
她的汉语简直跟中国人一样好。|Tā de Hànyǔ jiǎnzhí gēn Zhōngguó rén yíyàng hǎo.|Bahasa Mandarinnya benar-benar sebagus orang Tiongkok.` },
      { t: 'Kelihatan: 显得', zh: '显得', p: '<span class="pattern">A 显得 + kata sifat</span>. Kesan itu muncul karena suatu keadaan. Berbeda dengan 看起来, 显得 selalu di antara subjek dan sifat.',
        ex: `他今天显得特别紧张。|Tā jīntiān xiǎnde tèbié jǐnzhāng.|Hari ini dia kelihatan gugup sekali.
穿上这件衣服，你显得更年轻了。|Chuānshang zhè jiàn yīfu, nǐ xiǎnde gèng niánqīng le.|Dengan baju ini kamu kelihatan lebih muda.` },
      { t: 'Kata yang mirip: 谦虚 vs 虚心, 大方 vs 小气', zh: '近义词', p: '<b>谦虚</b> = tidak menyombongkan diri. <b>虚心</b> = mau menerima pendapat orang, biasanya sebelum kata kerja (虚心学习).',
        ex: `他得了第一名，却非常谦虚。|Tā dé le dì yī míng, què fēicháng qiānxū.|Dia juara pertama, tetapi sangat rendah hati.
我们应该虚心地接受别人的意见。|Wǒmen yīnggāi xūxīn de jiēshòu biérén de yìjiàn.|Kita harus menerima pendapat orang dengan terbuka.
他对朋友很大方，对自己却很小气。|Tā duì péngyou hěn dàfang, duì zìjǐ què hěn xiǎoqi.|Kepada teman dia murah hati, kepada diri sendiri malah pelit.` }
    ],
    dialogs: [
      { title: 'Rekan kerja baru', lines: `
A|你觉得新来的小王怎么样？|Nǐ juéde xīn lái de Xiǎo Wáng zěnmeyàng?|Menurutmu Xiao Wang yang baru datang itu bagaimana?
B|他很诚恳，也很勤奋，就是太老实了。|Tā hěn chéngkěn, yě hěn qínfèn, jiù shì tài lǎoshi le.|Dia tulus dan rajin, hanya saja terlalu polos.
A|老实不好吗？|Lǎoshi bù hǎo ma?|Memangnya polos itu tidak baik?
B|他从来不拒绝别人，什么工作都接受，有点儿傻。|Tā cónglái bú jùjué biérén, shénme gōngzuò dōu jiēshòu, yǒudiǎnr shǎ.|Dia tidak pernah menolak orang, pekerjaan apa pun diterima, agak konyol.
A|那不是傻，是善良。总比又自私又狡猾的人好。|Nà bú shì shǎ, shì shànliáng. Zǒng bǐ yòu zìsī yòu jiǎohuá de rén hǎo.|Itu bukan bodoh, itu baik hati. Lebih baik daripada orang yang egois dan licik.
B|你说得对。你呢？你觉得自己是什么个性？|Nǐ shuō de duì. Nǐ ne? Nǐ juéde zìjǐ shì shénme gèxìng?|Kamu benar. Kalau kamu? Menurutmu kepribadianmu seperti apa?
A|我比较乐观，不过朋友们都叫我胆小鬼，因为我连小狗都怕！|Wǒ bǐjiào lèguān, búguò péngyoumen dōu jiào wǒ dǎnxiǎoguǐ, yīnwèi wǒ lián xiǎo gǒu dōu pà!|Saya cukup optimis, tetapi teman-teman menyebut saya penakut, karena anjing kecil saja saya takut!
B|真的吗？你看起来挺坚强的！|Zhēn de ma? Nǐ kàn qǐlai tǐng jiānqiáng de!|Benarkah? Kamu kelihatannya cukup tangguh!` }
    ],
    reading: { title: '两个女儿', id: 'Dua anak perempuan', lines: `
张阿姨有两个女儿，个性完全相反。|Zhāng āyí yǒu liǎng ge nǚ'ér, gèxìng wánquán xiāngfǎn.|Bibi Zhang punya dua anak perempuan, kepribadiannya bertolak belakang.
姐姐从小就安静、温柔，很少让父母担心；妹妹却又调皮又淘气，每天都有新“问题”。|Jiějie cóng xiǎo jiù ānjìng, wēnróu, hěn shǎo ràng fùmǔ dān xīn; mèimei què yòu tiáopí yòu táoqì, měi tiān dōu yǒu xīn "wèntí".|Kakaknya sejak kecil tenang dan lembut, jarang membuat orang tua khawatir; adiknya usil dan nakal, setiap hari ada “masalah” baru.
姐姐比较悲观，考试以前总是觉得自己会失败；妹妹非常乐观，考得不好也笑得出来。|Jiějie bǐjiào bēiguān, kǎoshì yǐqián zǒngshì juéde zìjǐ huì shībài; mèimei fēicháng lèguān, kǎo de bù hǎo yě xiàodechūlái.|Kakaknya agak pesimis, sebelum ujian selalu merasa akan gagal; adiknya sangat optimis, nilainya jelek pun masih bisa tertawa.
邻居们都说，妹妹太天真，将来一定会遇到很多麻烦。|Línjūmen dōu shuō, mèimei tài tiānzhēn, jiānglái yídìng huì yùdào hěn duō máfan.|Para tetangga bilang adiknya terlalu naif, kelak pasti menemui banyak masalah.
去年冬天，张阿姨突然病得很严重，姐姐急得一直哭，妹妹反而显得特别坚强。|Qùnián dōngtiān, Zhāng āyí tūrán bìng de hěn yánzhòng, jiějie jí de yìzhí kū, mèimei fǎn'ér xiǎnde tèbié jiānqiáng.|Musim dingin lalu Bibi Zhang tiba-tiba sakit parah; kakaknya cemas dan terus menangis, adiknya malah kelihatan sangat tegar.
她每天早上做好饭送到医院，晚上陪妈妈聊天，还讲笑话让妈妈放松。|Tā měi tiān zǎoshang zuòhǎo fàn sòngdào yīyuàn, wǎnshang péi māma liáo tiān, hái jiǎng xiàohua ràng māma fàngsōng.|Setiap pagi dia memasak dan mengantarnya ke rumah sakit, malamnya menemani ibu mengobrol, dan bercerita lucu supaya ibu rileks.
张阿姨笑着对邻居说：“以前我总是担心小女儿，现在才发现，她毕竟长大了。”|Zhāng āyí xiào zhe duì línjū shuō: "Yǐqián wǒ zǒngshì dān xīn xiǎo nǚ'ér, xiànzài cái fāxiàn, tā bìjìng zhǎngdà le."|Sambil tersenyum Bibi Zhang berkata kepada tetangga: “Dulu saya selalu khawatir tentang si bungsu, baru sekarang saya sadar, bagaimanapun dia sudah dewasa.”
每个人都有自己的个性，我们不能只看到缺点。|Měi ge rén dōu yǒu zìjǐ de gèxìng, wǒmen bù néng zhǐ kàndào quēdiǎn.|Setiap orang punya kepribadiannya sendiri, kita tidak boleh hanya melihat kekurangannya.`,
      qs: [
        ['姐姐是什么样的人？', '安静、温柔', '调皮、乐观', '自私、小气', '骄傲、冷淡', 'Teks: 姐姐从小就安静、温柔.'],
        ['邻居们以前怎么看妹妹？', '太天真', '很坚强', '太悲观', '很狡猾', 'Teks: 妹妹太天真，将来一定会遇到很多麻烦.'],
        ['张阿姨生病以后，妹妹怎么样？', '显得很坚强', '一直哭', '不去医院', '跟姐姐吵起来了', 'Teks: 妹妹反而显得特别坚强.'],
        ['这篇文章主要想告诉我们什么？', '不要只看别人的缺点', '乐观的人学习不好', '生病要去医院', '姐姐比妹妹好', 'Teks: 我们不能只看到缺点.']
      ] },
    note: `<p>Peribahasa tentang watak: <b>江山易改，本性难移</b> (jiāngshān yì gǎi, běnxìng nán yí), “gunung dan sungai mudah diubah, watak sulit diganti”. <b>傻</b> tidak selalu menghina: antara pasangan atau orang tua dan anak, 傻瓜 (shǎguā) bisa bernada sayang.</p>
<p><b>Belajar di Tahap 5:</b> HSK 5 sering menguji kata yang maknanya berdekatan. Karena itu, hafalkan kata bersama pasangannya: 虚心<b>学习</b>, 性格<b>坚强</b>, 态度<b>冷淡</b>.</p>`
  },
  {
    id: '5-2', title: 'Keluarga dan masa kecil', zh: '亲爱的姥姥',
    goals: ['Menyebut anggota keluarga besar dari pihak ayah dan ibu', 'Bercerita tentang masa kecil', 'Memakai 自从, 难怪 dan 怪不得'],
    words: `
兄弟|xiōngdì|saudara laki-laki|5|👬
姥姥|lǎolao|nenek (dari ibu)|5|👵
外公|wàigōng|kakek (dari ibu)|5|👴
舅舅|jiùjiu|paman (saudara ibu)|5
姑姑|gūgu|bibi (saudara ayah)|5
太太|tàitai|istri; nyonya|5
老婆|lǎopo|istri (santai)|5
宝贝|bǎobèi|kesayangan; sayang|5|👶
长辈|zhǎngbèi|orang yang lebih tua, angkatan tua|5
家庭|jiātíng|keluarga, rumah tangga|5|👨‍👩‍👧
孝顺|xiàoshùn|berbakti (kepada orang tua)|5
疼爱|téng'ài|menyayangi (yang lebih muda)|5|🤱
成长|chéngzhǎng|tumbuh dewasa|5|🌱
幼儿园|yòu'éryuán|taman kanak-kanak|5|🧸
独立|dúlì|mandiri; merdeka|5
亲爱|qīn'ài|tersayang (亲爱的)|5|💌
怀念|huáiniàn|mengenang, merindukan|5
骂|mà|memarahi, memaki|5
教训|jiàoxùn|pelajaran (dari kesalahan); menasihati keras|5
道理|dàolǐ|kebenaran, alasan yang masuk akal|5
尊敬|zūnjìng|menghormati|5
乖|guāi|penurut, manis (anak)|5
从前|cóngqián|dahulu|5
难怪|nánguài|pantas saja|5
怪不得|guàibude|pantas saja|5
自从|zìcóng|sejak|5`,
    grammar: [
      { t: 'Sejak: 自从 … 以后', zh: '自从……以后', p: 'Titik awal suatu keadaan <b>di masa lalu</b>. Berbeda dengan 从, 自从 tidak dipakai untuk masa depan.',
        ex: `自从上了幼儿园以后，他就独立多了。|Zìcóng shàng le yòu'éryuán yǐhòu, tā jiù dúlì duō le.|Sejak masuk TK dia jauh lebih mandiri.
自从搬到北京以后，我很少见到姥姥。|Zìcóng bāndào Běijīng yǐhòu, wǒ hěn shǎo jiàndào lǎolao.|Sejak pindah ke Beijing, saya jarang bertemu nenek.` },
      { t: 'Pantas saja: 难怪 / 怪不得', zh: '难怪 · 怪不得', p: 'Alasannya baru diketahui, jadi sekarang tidak heran lagi. Sering bersama 原来.',
        ex: `原来今天是你的生日，难怪这么高兴！|Yuánlái jīntiān shì nǐ de shēngrì, nánguài zhème gāoxìng!|Ternyata hari ini ulang tahunmu, pantas saja gembira sekali!
他太太是上海人，怪不得他会说上海话。|Tā tàitai shì Shànghǎi rén, guàibude tā huì shuō Shànghǎi huà.|Istrinya orang Shanghai, pantas saja dia bisa bahasa Shanghai.` },
      { t: 'Sebutan keluarga', zh: '亲戚', p: 'Pihak ibu: <b>姥姥/外婆</b>, <b>外公/姥爷</b>, <b>舅舅</b>, 阿姨. Pihak ayah: 奶奶, 爷爷, <b>姑姑</b>, 叔叔. <b>太太</b> sopan, <b>老婆</b> santai.',
        ex: `舅舅是妈妈的哥哥或者弟弟，姑姑是爸爸的姐姐或者妹妹。|Jiùjiu shì māma de gēge huòzhě dìdi, gūgu shì bàba de jiějie huòzhě mèimei.|舅舅 adalah kakak atau adik laki-laki ibu, 姑姑 adalah kakak atau adik perempuan ayah.
他们兄弟两个长得很像。|Tāmen xiōngdì liǎng ge zhǎng de hěn xiàng.|Kedua bersaudara itu mirip sekali.
老婆，我回来了！|Lǎopo, wǒ huílai le!|Sayang, aku pulang!` },
      { t: 'Menyayangi dan menghormati: 疼爱, 孝顺, 尊敬', zh: '疼爱 · 孝顺 · 尊敬', p: 'Arahnya berbeda: orang tua <b>疼爱</b> anak; anak <b>孝顺</b> orang tua; siapa pun bisa <b>尊敬</b> orang yang patut dihormati.',
        ex: `长辈疼爱孩子，孩子孝顺长辈。|Zhǎngbèi téng'ài háizi, háizi xiàoshùn zhǎngbèi.|Yang tua menyayangi anak, anak berbakti kepada yang tua.
他从来不骂学生，学生们都很尊敬他。|Tā cónglái bú mà xuésheng, xuéshengmen dōu hěn zūnjìng tā.|Dia tidak pernah memarahi murid, murid-murid sangat menghormatinya.` },
      { t: 'Pelajaran dan kebenaran: 教训 vs 道理', zh: '教训 · 道理', p: '<b>教训</b> = pelajaran dari kegagalan. <b>道理</b> = alasan yang benar; <b>有道理</b> = masuk akal.',
        ex: `这次失败给了我一个很大的教训。|Zhè cì shībài gěi le wǒ yí ge hěn dà de jiàoxùn.|Kegagalan ini memberi saya pelajaran besar.
你说得很有道理。|Nǐ shuō de hěn yǒu dàolǐ.|Ucapanmu masuk akal.` }
    ],
    dialogs: [
      { title: 'Foto lama', lines: `
A|这张照片上的人都是谁呀？|Zhè zhāng zhàopiàn shang de rén dōu shì shéi ya?|Siapa saja orang di foto ini?
B|中间是我外公和姥姥，旁边是舅舅和他太太。|Zhōngjiān shì wǒ wàigōng hé lǎolao, pángbiān shì jiùjiu hé tā tàitai.|Di tengah kakek dan nenek saya, di sampingnya paman dan istrinya.
A|这个小孩儿真可爱！是你吗？|Zhège xiǎoháir zhēn kě'ài! Shì nǐ ma?|Anak kecil ini lucu sekali! Ini kamu?
B|是我。从前我特别调皮，外公常常骂我，姥姥却总是说我乖。|Shì wǒ. Cóngqián wǒ tèbié tiáopí, wàigōng chángcháng mà wǒ, lǎolao què zǒngshì shuō wǒ guāi.|Iya. Dahulu saya usil sekali, kakek sering memarahi saya, tetapi nenek selalu bilang saya anak manis.
A|难怪你跟姥姥的关系这么好！你有兄弟吗？|Nánguài nǐ gēn lǎolao de guānxi zhème hǎo! Nǐ yǒu xiōngdì ma?|Pantas saja kamu dekat sekali dengan nenek! Kamu punya saudara laki-laki?
B|没有。姑姑也没有孩子，所以把我当成她的宝贝。|Méiyǒu. Gūgu yě méiyǒu háizi, suǒyǐ bǎ wǒ dàngchéng tā de bǎobèi.|Tidak ada. Bibi juga tidak punya anak, jadi saya dianggap kesayangannya.
A|现在你们还经常见面吗？|Xiànzài nǐmen hái jīngcháng jiàn miàn ma?|Sekarang kalian masih sering bertemu?
B|自从我工作以后，一年只能见一次。我真怀念小时候！|Zìcóng wǒ gōngzuò yǐhòu, yì nián zhǐ néng jiàn yí cì. Wǒ zhēn huáiniàn xiǎoshíhou!|Sejak saya bekerja, setahun hanya bisa bertemu sekali. Saya rindu masa kecil!` }
    ],
    reading: { title: '给姥姥的一封信', id: 'Surat untuk nenek', lines: `
亲爱的姥姥：您身体好吗？|Qīn'ài de lǎolao: nín shēntǐ hǎo ma?|Nenek tersayang: apakah nenek sehat?
自从我来上海工作以后，已经半年没见到您了。|Zìcóng wǒ lái Shànghǎi gōngzuò yǐhòu, yǐjīng bàn nián méi jiàndào nín le.|Sejak saya bekerja di Shanghai, sudah setengah tahun saya tidak bertemu nenek.
小时候，爸爸妈妈工作很忙，我是在您家长大的。|Xiǎoshíhou, bàba māma gōngzuò hěn máng, wǒ shì zài nín jiā zhǎngdà de.|Waktu kecil ayah dan ibu sibuk bekerja, saya besar di rumah nenek.
每天早上，您送我去幼儿园，路上总是给我讲故事，每个故事里都有一个道理。|Měi tiān zǎoshang, nín sòng wǒ qù yòu'éryuán, lùshang zǒngshì gěi wǒ jiǎng gùshi, měi ge gùshi li dōu yǒu yí ge dàolǐ.|Setiap pagi nenek mengantar saya ke TK, di jalan selalu bercerita, dan setiap cerita ada hikmahnya.
有一次，我拿了邻居的苹果，您没有骂我，只是带我去给邻居道歉。|Yǒu yí cì, wǒ ná le línjū de píngguǒ, nín méiyǒu mà wǒ, zhǐshì dài wǒ qù gěi línjū dào qiàn.|Suatu kali saya mengambil apel tetangga; nenek tidak memarahi saya, hanya membawa saya meminta maaf kepada tetangga.
那次教训我到现在也没忘记：一个人最重要的是诚实。|Nà cì jiàoxùn wǒ dào xiànzài yě méi wàngjì: yí ge rén zuì zhòngyào de shì chéngshí.|Pelajaran itu sampai sekarang tidak saya lupakan: yang terpenting pada seseorang adalah kejujuran.
现在我独立了，才明白您的疼爱对我的成长有多么重要。|Xiànzài wǒ dúlì le, cái míngbai nín de téng'ài duì wǒ de chéngzhǎng yǒu duōme zhòngyào.|Sekarang setelah mandiri, baru saya mengerti betapa pentingnya kasih sayang nenek bagi pertumbuhan saya.
家庭是我的第一个学校，您是我的第一位老师。下个月放假，我一定回去看您！|Jiātíng shì wǒ de dì yī ge xuéxiào, nín shì wǒ de dì yī wèi lǎoshī. Xià ge yuè fàng jià, wǒ yídìng huíqu kàn nín!|Keluarga adalah sekolah pertama saya, dan nenek guru pertama saya. Bulan depan libur, saya pasti pulang menengok nenek!`,
      qs: [
        ['“我”现在在哪儿工作？', '上海', '北京', '姥姥家', '幼儿园', 'Teks: 自从我来上海工作以后…'],
        ['“我”小时候为什么住在姥姥家？', '父母工作忙', '父母在国外', '离学校近', '姥姥病了', 'Teks: 爸爸妈妈工作很忙，我是在您家长大的.'],
        ['“我”拿了邻居的苹果以后，姥姥做了什么？', '带“我”去道歉', '骂了“我”', '给了邻居钱', '没有发现', 'Teks: 您没有骂我，只是带我去给邻居道歉.'],
        ['那次教训让“我”明白了什么？', '要诚实', '要独立', '要努力工作', '要多吃水果', 'Teks: 一个人最重要的是诚实.']
      ] },
    note: `<p><b>姥姥</b> dan <b>姥爷</b> lebih umum di utara; di selatan orang memakai <b>外婆</b> (wàipó) dan <b>外公</b>. Semuanya benar, tergantung daerah.</p>
<p><b>孝</b> (bakti kepada orang tua) adalah nilai penting dalam budaya Tionghoa. Hari raya <b>重阳节</b> (Chóngyáng Jié, tanggal 9 bulan 9 kalender lunar) kini juga menjadi hari untuk menghormati lansia di Tiongkok.</p>`
  },
  {
    id: '5-3', title: 'Cinta dan pernikahan', zh: '他们结婚五十年了',
    goals: ['Bercerita tentang hubungan dan pernikahan', 'Mengucapkan selamat dan doa', 'Memakai 居然, 始终, 反正 dan 总算'],
    words: `
恋爱|liàn'ài|percintaan; berpacaran|5|💑
婚姻|hūnyīn|perkawinan|5
婚礼|hūnlǐ|upacara pernikahan|5|💒
娶|qǔ|memperistri|5|🤵
嫁|jià|menikah (dari pihak perempuan)|5|👰
离婚|lí hūn|bercerai|5
分手|fēn shǒu|putus (hubungan)|5|💔
吻|wěn|mencium; ciuman|5|💋
拥抱|yōngbào|memeluk; pelukan|5|🤗
怀孕|huái yùn|hamil|5|🤰
对象|duìxiàng|pasangan, pacar; sasaran|5
戒指|jièzhi|cincin|5|💍
祝福|zhùfú|mendoakan; doa restu|5
恭喜|gōngxǐ|selamat!|5|🎉
吵架|chǎo jià|bertengkar|5
珍惜|zhēnxī|menghargai, menjaga baik-baik|5
体贴|tǐtiē|penuh perhatian|5
彼此|bǐcǐ|satu sama lain|5
相处|xiāngchǔ|bergaul, hidup bersama|5
一辈子|yíbèizi|seumur hidup|5
姑娘|gūniang|gadis|5|👧
居然|jūrán|ternyata, tak disangka|5
始终|shǐzhōng|dari awal sampai akhir, selalu|5
反正|fǎnzhèng|toh, bagaimanapun|5
在乎|zàihu|peduli, menganggap penting|5
总算|zǒngsuàn|akhirnya (lega)|5`,
    grammar: [
      { t: 'Tak disangka: 居然', zh: '居然', p: 'Hampir sama dengan 竟然; nadanya sedikit lebih lisan.',
        ex: `他们认识才一个月，居然就要结婚了！|Tāmen rènshi cái yí ge yuè, jūrán jiù yào jié hūn le!|Mereka baru kenal sebulan, tak disangka sudah mau menikah!
婚礼就要开始了，他居然忘了带戒指！|Hūnlǐ jiù yào kāishǐ le, tā jūrán wàng le dài jièzhi!|Upacara hampir mulai, ternyata dia lupa membawa cincin!` },
      { t: 'Selalu: 始终 vs 一直', zh: '始终', p: '<b>始终</b> = dari awal sampai akhir tanpa berubah. Tidak boleh diikuti lama waktu (✗ 始终等了三天 → 一直等了三天), dan tidak untuk masa depan.',
        ex: `结婚三十年，他对妻子始终那么体贴。|Jié hūn sānshí nián, tā duì qīzi shǐzhōng nàme tǐtiē.|Tiga puluh tahun menikah, dia selalu penuh perhatian kepada istrinya.
我始终不明白他们为什么分手。|Wǒ shǐzhōng bù míngbai tāmen wèi shénme fēn shǒu.|Saya tetap tidak mengerti kenapa mereka putus.` },
      { t: 'Toh, bagaimanapun: 反正', zh: '反正', p: 'Kesimpulannya tidak berubah, apa pun keadaannya. Biasanya di awal anak kalimat.',
        ex: `反正明天不上班，咱们再坐一会儿吧。|Fǎnzhèng míngtiān bú shàng bān, zánmen zài zuò yíhuìr ba.|Toh besok tidak kerja, ayo duduk sebentar lagi.
不管别人怎么说，反正我不在乎。|Bùguǎn biérén zěnme shuō, fǎnzhèng wǒ bú zàihu.|Apa pun kata orang, toh saya tidak peduli.` },
      { t: 'Akhirnya: 总算 vs 终于', zh: '总算', p: '<b>总算</b> menyatakan rasa lega setelah menunggu lama atau bersusah payah. Hasilnya selalu diharapkan.',
        ex: `找了一个上午，总算找到了。|Zhǎo le yí ge shàngwǔ, zǒngsuàn zhǎodào le.|Dicari sepanjang pagi, akhirnya ketemu.
他们恋爱八年，总算结婚了！|Tāmen liàn'ài bā nián, zǒngsuàn jié hūn le!|Delapan tahun berpacaran, akhirnya mereka menikah!` },
      { t: 'Menikah: 娶, 嫁给, 跟…结婚', zh: '娶 · 嫁 · 离婚', p: 'Laki-laki <b>娶</b> + perempuan; perempuan <b>嫁给</b> + laki-laki; netral: <b>跟/和 … 结婚</b>. 结婚, 离婚, 分手, 吵架 tidak bisa langsung diikuti objek.',
        ex: `他娶了一位上海姑娘。|Tā qǔ le yí wèi Shànghǎi gūniang.|Dia memperistri gadis Shanghai.
她嫁给了一个医生。|Tā jiàgěi le yí ge yīshēng.|Dia menikah dengan seorang dokter.
两个人相处，要彼此尊重。|Liǎng ge rén xiāngchǔ, yào bǐcǐ zūnzhòng.|Dua orang yang hidup bersama harus saling menghormati.` }
    ],
    dialogs: [
      { title: 'Kabar bahagia', lines: `
A|听说你哥哥找到对象了？|Tīngshuō nǐ gēge zhǎodào duìxiàng le?|Katanya kakakmu sudah punya pasangan?
B|对，是一个又温柔又体贴的姑娘。他们下个月就举行婚礼。|Duì, shì yí ge yòu wēnróu yòu tǐtiē de gūniang. Tāmen xià ge yuè jiù jǔxíng hūnlǐ.|Iya, gadis yang lembut dan penuh perhatian. Bulan depan mereka mengadakan pernikahan.
A|恭喜恭喜！他们谈了多久恋爱？|Gōngxǐ gōngxǐ! Tāmen tán le duō jiǔ liàn'ài?|Selamat! Berapa lama mereka berpacaran?
B|五年，中间还差点儿分手，总算走到了今天。|Wǔ nián, zhōngjiān hái chàdiǎnr fēn shǒu, zǒngsuàn zǒudào le jīntiān.|Lima tahun, di tengahnya hampir putus, akhirnya sampai juga ke hari ini.
A|为什么差点儿分手呢？|Wèi shénme chàdiǎnr fēn shǒu ne?|Kenapa hampir putus?
B|我哥太忙，常常忘记打电话，两个人经常吵架。|Wǒ gē tài máng, chángcháng wàngjì dǎ diànhuà, liǎng ge rén jīngcháng chǎo jià.|Kakak saya terlalu sibuk, sering lupa menelepon, jadi mereka sering bertengkar.
A|后来呢？|Hòulái ne?|Lalu?
B|后来他明白了，应该珍惜真正在乎自己的人。|Hòulái tā míngbai le, yīnggāi zhēnxī zhēnzhèng zàihu zìjǐ de rén.|Kemudian dia sadar, harus menghargai orang yang benar-benar peduli kepadanya.
A|说得真好！请把我的祝福带给他们！|Shuō de zhēn hǎo! Qǐng bǎ wǒ de zhùfú dàigěi tāmen!|Bagus sekali! Tolong sampaikan doa restu saya kepada mereka!` }
    ],
    reading: { title: '五十年的戒指', id: 'Cincin lima puluh tahun', lines: `
李爷爷和李奶奶结婚已经五十年了。|Lǐ yéye hé Lǐ nǎinai jié hūn yǐjīng wǔshí nián le.|Kakek Li dan Nenek Li sudah menikah lima puluh tahun.
年轻的时候，李爷爷家里很穷，但是李奶奶不在乎，还是嫁给了他。|Niánqīng de shíhou, Lǐ yéye jiā li hěn qióng, dànshì Lǐ nǎinai bú zàihu, háishi jiàgěi le tā.|Waktu muda keluarga Kakek Li sangat miskin, tetapi Nenek Li tidak peduli dan tetap menikah dengannya.
婚礼非常简单，没有戒指，也没有照片，只有几个朋友的祝福。|Hūnlǐ fēicháng jiǎndān, méiyǒu jièzhi, yě méiyǒu zhàopiàn, zhǐyǒu jǐ ge péngyou de zhùfú.|Pernikahannya sangat sederhana, tanpa cincin dan tanpa foto, hanya ada doa restu beberapa teman.
李奶奶怀孕的时候，李爷爷每天下班以后都给她做饭、洗衣服。|Lǐ nǎinai huái yùn de shíhou, Lǐ yéye měi tiān xià bān yǐhòu dōu gěi tā zuò fàn, xǐ yīfu.|Ketika Nenek Li hamil, setiap pulang kerja Kakek Li memasak dan mencuci baju untuknya.
五十年里，他们有时候也吵架，可是从来没说过“离婚”两个字。|Wǔshí nián li, tāmen yǒu shíhou yě chǎo jià, kěshì cónglái méi shuō guo "lí hūn" liǎng ge zì.|Selama lima puluh tahun mereka kadang juga bertengkar, tetapi tidak pernah mengucapkan kata “cerai”.
今年结婚五十年的时候，李爷爷居然拿出了一个小盒子，里面是一个漂亮的戒指。|Jīnnián jié hūn wǔshí nián de shíhou, Lǐ yéye jūrán náchū le yí ge xiǎo hézi, lǐmiàn shì yí ge piàoliang de jièzhi.|Tahun ini, pada ulang tahun pernikahan ke-50, tak disangka Kakek Li mengeluarkan kotak kecil berisi cincin yang cantik.
李奶奶感动得哭了。孩子们让爷爷吻奶奶一下，他却害羞地给了她一个拥抱。|Lǐ nǎinai gǎndòng de kū le. Háizimen ràng yéye wěn nǎinai yíxià, tā què hàixiū de gěi le tā yí ge yōngbào.|Nenek Li menangis terharu. Anak-anak menyuruh kakek mencium nenek, tetapi dengan malu-malu dia memberinya pelukan.
有人问他们婚姻幸福的关键是什么，李爷爷说：“一辈子很长，要始终珍惜彼此。”|Yǒu rén wèn tāmen hūnyīn xìngfú de guānjiàn shì shénme, Lǐ yéye shuō: "Yíbèizi hěn cháng, yào shǐzhōng zhēnxī bǐcǐ."|Ada yang bertanya apa kunci pernikahan bahagia; Kakek Li menjawab: “Seumur hidup itu panjang, harus selalu saling menghargai.”`,
      qs: [
        ['他们的婚礼怎么样？', '很简单', '很热闹', '在饭店举行', '有很多照片', 'Teks: 婚礼非常简单，没有戒指，也没有照片.'],
        ['李奶奶怀孕的时候，李爷爷做了什么？', '做饭、洗衣服', '买了戒指', '去外地工作', '请人帮忙', 'Teks: 李爷爷每天下班以后都给她做饭、洗衣服.'],
        ['今年李爷爷送给李奶奶什么？', '一个戒指', '一张照片', '一封信', '一盒巧克力', 'Teks: 里面是一个漂亮的戒指.'],
        ['李爷爷觉得婚姻幸福的关键是什么？', '珍惜彼此', '有很多钱', '从来不吵架', '有很多孩子', 'Teks: 一辈子很长，要始终珍惜彼此.']
      ] },
    note: `<p>Dalam pesta pernikahan Tionghoa tamu dibagi <b>喜糖</b> (xǐtáng, permen bahagia). Karena itu pertanyaan <b>什么时候请我们吃喜糖？</b> berarti “kapan kamu menikah?”. Hiasan khasnya adalah hanzi kembar <b>囍</b> (dibaca xǐ atau shuāngxǐ).</p>
<p><b>对象</b> punya dua arti: “pacar, pasangan” (找对象) dan “sasaran, objek” (研究对象 = objek penelitian). Ujian menguji keduanya.</p>`
  },
  {
    id: '5-4', title: 'Penampilan dan mode', zh: '时髦的不见得适合你',
    goals: ['Bicara tentang pakaian, perhiasan dan gaya', 'Memberi pendapat dengan halus: 似乎, 不见得', 'Memakai 何必 dan 格外'],
    words: `
服装|fúzhuāng|busana, pakaian|5
牛仔裤|niúzǎikù|celana jin|5|👖
手套|shǒutào|sarung tangan|5|🧤
围巾|wéijīn|syal|5|🧣
耳环|ěrhuán|anting-anting|5
项链|xiàngliàn|kalung|5|📿
系领带|jì lǐngdài|memakai dasi|5|👔
时髦|shímáo|modis, sedang tren|5
时尚|shíshàng|mode, gaya|5
身材|shēncái|bentuk badan|5
苗条|miáotiao|langsing|5
英俊|yīngjùn|tampan|5|🤴
丑|chǒu|jelek|5|👹
鲜艳|xiānyàn|cerah, mencolok (warna)|5
色彩|sècǎi|warna, corak|5|🎨
紫|zǐ|ungu|5|🟣
丝绸|sīchóu|sutra|5
样式|yàngshì|model, corak|5
窄|zhǎi|sempit|5
薄|báo|tipis|5
魅力|mèilì|pesona|5
形象|xíngxiàng|citra, penampilan; hidup (gambaran)|5
格外|géwài|luar biasa, ekstra|5
似乎|sìhū|sepertinya|5
不见得|bújiàndé|belum tentu|5
何必|hébì|buat apa, tidak perlu|5`,
    grammar: [
      { t: 'Ekstra, lebih dari biasanya: 格外', zh: '格外', p: 'Lebih kuat daripada 非常 dan mengandung perbandingan dengan keadaan biasa.',
        ex: `下雪以后，空气格外新鲜。|Xià xuě yǐhòu, kōngqì géwài xīnxiān.|Setelah turun salju, udara luar biasa segar.
她今天打扮得格外漂亮。|Tā jīntiān dǎban de géwài piàoliang.|Hari ini dia berdandan ekstra cantik.` },
      { t: 'Sepertinya: 似乎', zh: '似乎', p: 'Dugaan yang halus, lebih tertulis daripada 好像.',
        ex: `这条裤子似乎有点儿窄。|Zhè tiáo kùzi sìhū yǒudiǎnr zhǎi.|Celana ini sepertinya agak sempit.
他似乎不太喜欢紫色。|Tā sìhū bú tài xǐhuan zǐsè.|Dia sepertinya kurang suka warna ungu.` },
      { t: 'Belum tentu: 不见得', zh: '不见得', p: 'Membantah anggapan umum dengan sopan. Boleh berdiri sendiri sebagai jawaban: 不见得吧。',
        ex: `贵的衣服不见得好看。|Guì de yīfu bújiàndé hǎokàn.|Baju mahal belum tentu bagus.
瘦的人不见得健康。|Shòu de rén bújiàndé jiànkāng.|Orang kurus belum tentu sehat.` },
      { t: 'Buat apa …: 何必 … 呢', zh: '何必……呢', p: 'Pertanyaan retoris: “tidak perlu begitu”.',
        ex: `去超市买东西，何必系领带呢？|Qù chāoshì mǎi dōngxi, hébì jì lǐngdài ne?|Cuma belanja ke supermarket, buat apa pakai dasi?
都是朋友，何必这么客气？|Dōu shì péngyou, hébì zhème kèqi?|Sama-sama teman, buat apa sungkan begini?` },
      { t: 'Satuan dan kata kerja untuk pakaian', zh: '一条 · 一双 · 戴 · 系', p: '<b>条</b>: 围巾, 项链, 牛仔裤. <b>双</b>: 手套. <b>戴</b>: 手套, 围巾, 耳环, 项链. <b>系</b> (jì): 领带.',
        ex: `外面很冷，戴上手套和围巾吧。|Wàimiàn hěn lěng, dàishang shǒutào hé wéijīn ba.|Di luar dingin, pakailah sarung tangan dan syal.
她戴着一条项链，耳环也是新的。|Tā dài zhe yì tiáo xiàngliàn, ěrhuán yě shì xīn de.|Dia memakai kalung, antingnya pun baru.
丝绸做的衣服又轻又薄。|Sīchóu zuò de yīfu yòu qīng yòu báo.|Baju dari sutra ringan dan tipis.` }
    ],
    dialogs: [
      { title: 'Memilih syal', lines: `
A|你看，这条紫色的围巾怎么样？|Nǐ kàn, zhè tiáo zǐsè de wéijīn zěnmeyàng?|Lihat, bagaimana syal ungu ini?
B|颜色太鲜艳了，我觉得有点儿丑。|Yánsè tài xiānyàn le, wǒ juéde yǒudiǎnr chǒu.|Warnanya terlalu mencolok, menurut saya agak jelek.
A|丑？今年最流行紫色，多时髦啊！|Chǒu? Jīnnián zuì liúxíng zǐsè, duō shímáo a!|Jelek? Tahun ini ungu paling tren, modis sekali!
B|流行的不见得适合你。你试试这条丝绸的，又薄又舒服。|Liúxíng de bújiàndé shìhé nǐ. Nǐ shìshi zhè tiáo sīchóu de, yòu báo yòu shūfu.|Yang tren belum tentu cocok untukmu. Coba yang sutra ini, tipis dan nyaman.
A|确实不错，样式也很特别。多少钱？|Quèshí búcuò, yàngshì yě hěn tèbié. Duōshao qián?|Memang bagus, modelnya juga unik. Berapa harganya?
B|八百块。|Bābǎi kuài.|Delapan ratus yuan.
A|何必花那么多钱呢？我还是买条牛仔裤吧。|Hébì huā nàme duō qián ne? Wǒ háishi mǎi tiáo niúzǎikù ba.|Buat apa mengeluarkan uang sebanyak itu? Saya beli celana jin saja.
B|也好，你身材这么苗条，穿什么都好看！|Yě hǎo, nǐ shēncái zhème miáotiao, chuān shénme dōu hǎokàn!|Boleh juga, badanmu langsing begini, pakai apa pun bagus!` }
    ],
    reading: { title: '真正的魅力', id: 'Pesona yang sebenarnya', lines: `
大学毕业以后，安迪要去一家服装公司应聘。|Dàxué bì yè yǐhòu, Āndí yào qù yì jiā fúzhuāng gōngsī yìngpìn.|Setelah lulus kuliah, Andi akan melamar ke sebuah perusahaan busana.
他平时只穿牛仔裤，觉得形象不重要。|Tā píngshí zhǐ chuān niúzǎikù, juéde xíngxiàng bú zhòngyào.|Biasanya dia hanya memakai celana jin dan merasa penampilan tidak penting.
姐姐说：“服装公司最重视色彩和样式，你穿得这么随便，别人会怎么想？”|Jiějie shuō: "Fúzhuāng gōngsī zuì zhòngshì sècǎi hé yàngshì, nǐ chuān de zhème suíbiàn, biérén huì zěnme xiǎng?"|Kakaknya berkata: “Perusahaan busana paling mementingkan warna dan model, kamu berpakaian sesantai ini, apa kata orang?”
于是，安迪借了一件白衬衫，还第一次系领带。|Yúshì, Āndí jiè le yí jiàn bái chènshān, hái dì yī cì jì lǐngdài.|Maka Andi meminjam kemeja putih, dan untuk pertama kali memakai dasi.
镜子里的他格外英俊，姐姐说他像一位电影演员。|Jìngzi li de tā géwài yīngjùn, jiějie shuō tā xiàng yí wèi diànyǐng yǎnyuán.|Di cermin dia tampak ekstra tampan; kakaknya bilang dia seperti aktor film.
可是衬衫太窄了，他坐在经理前面，难受得连话都说不好。|Kěshì chènshān tài zhǎi le, tā zuò zài jīnglǐ qiánmiàn, nánshòu de lián huà dōu shuōbuhǎo.|Tetapi kemejanya terlalu sempit; duduk di depan manajer, dia begitu tidak nyaman sampai bicara pun kacau.
经理笑着说：“时尚不见得就是穿得很正式。干净、自然、有自信，才是真正的魅力。”|Jīnglǐ xiào zhe shuō: "Shíshàng bújiàndé jiù shì chuān de hěn zhèngshì. Gānjìng, zìrán, yǒu zìxìn, cái shì zhēnzhèng de mèilì."|Sambil tersenyum manajer berkata: “Mode belum tentu berarti berpakaian resmi. Bersih, alami, percaya diri, itulah pesona yang sebenarnya.”
听了这句话，安迪放松下来，把自己的想法都讲了出来，最后得到了这份工作。|Tīng le zhè jù huà, Āndí fàngsōng xiàlai, bǎ zìjǐ de xiǎngfǎ dōu jiǎng le chūlai, zuìhòu dédào le zhè fèn gōngzuò.|Mendengar itu Andi menjadi rileks, menyampaikan semua idenya, dan akhirnya mendapat pekerjaan itu.`,
      qs: [
        ['安迪平时喜欢穿什么？', '牛仔裤', '白衬衫', '丝绸衣服', '正式的服装', 'Teks: 他平时只穿牛仔裤.'],
        ['姐姐为什么批评安迪？', '他穿得太随便', '他不认真学习', '他买了很贵的衣服', '他长得不英俊', 'Teks: 你穿得这么随便，别人会怎么想？'],
        ['安迪为什么话都说不好？', '衬衫太窄，很难受', '经理很冷淡', '他忘了要说什么', '他感冒了', 'Teks: 衬衫太窄了…难受得连话都说不好.'],
        ['经理认为什么才是真正的魅力？', '自然、有自信', '穿得很贵', '身材苗条', '系领带', 'Teks: 干净、自然、有自信，才是真正的魅力.']
      ] },
    note: `<p><b>Jalan Sutra</b> dalam bahasa Mandarin adalah <b>丝绸之路</b> (Sīchóu zhī Lù). Istilah ini sering dikaitkan dengan geograf Jerman Ferdinand von Richthofen (1877), walaupun penelitian baru menemukan bahwa kata itu sudah dipakai sebelumnya.</p>
<p><b>时髦 vs 时尚:</b> 时髦 adalah kata sifat (穿得很时髦); 时尚 bisa sifat dan juga benda, “dunia mode” (时尚杂志). <b>薄</b> dibaca <b>báo</b> untuk benda tipis; dalam kata majemuk tulisan dibaca bó.</p>`
  },
  {
    id: '5-5', title: 'Rumah baru', zh: '隔壁搬来了新邻居',
    goals: ['Mendeskripsikan rumah, perabot dan dekorasi', 'Menyatakan apa yang ada di suatu tempat: 墙上挂着…', 'Mengusulkan dengan 要不 dan 干脆'],
    words: `
屋子|wūzi|ruangan, kamar|5
卧室|wòshì|kamar tidur|5|🛏️
阳台|yángtái|balkon|5
台阶|táijiē|anak tangga, undakan|5
窗帘|chuānglián|tirai, gorden|5
地毯|dìtǎn|karpet|5
玻璃|bōli|kaca|5|🪟
墙|qiáng|dinding, tembok|5|🧱
抽屉|chōuti|laci|5|🗄️
被子|bèizi|selimut|5
锁|suǒ|kunci (gembok); mengunci|5|🔒
书架|shūjià|rak buku|5
装修|zhuāngxiū|merenovasi|5|🔨
装饰|zhuāngshì|menghias; hiasan|5
隔壁|gébì|sebelah rumah|5
公寓|gōngyù|apartemen|5|🏢
空间|kōngjiān|ruang|5
整齐|zhěngqí|rapi|5
家务|jiāwù|pekerjaan rumah tangga|5|🧹
亮|liàng|terang|5|💡
暗|àn|gelap, redup|5
宽|kuān|lebar|5
尽量|jǐnliàng|sebisa mungkin|5
干脆|gāncuì|sekalian saja; tegas|5
随手|suíshǒu|sekalian (tangan), sembarangan|5
要不|yàobù|atau, bagaimana kalau; kalau tidak|5`,
    grammar: [
      { t: 'Sebisa mungkin: 尽量', zh: '尽量', p: '<span class="pattern">尽量 + kata kerja/sifat</span>. Bentuk negatifnya 尽量不/别 ….',
        ex: `请尽量早点儿到。|Qǐng jǐnliàng zǎo diǎnr dào.|Tolong datang seawal mungkin.
装修的时候，请尽量不要影响邻居。|Zhuāngxiū de shíhou, qǐng jǐnliàng bú yào yǐngxiǎng línjū.|Saat merenovasi, sebisa mungkin jangan mengganggu tetangga.` },
      { t: 'Sekalian saja: 干脆', zh: '干脆', p: 'Mengambil keputusan yang tegas dan sederhana. Sebagai sifat: 他说话很干脆 (bicaranya tegas).',
        ex: `这个书架太旧了，干脆扔了吧。|Zhège shūjià tài jiù le, gāncuì rēng le ba.|Rak buku ini terlalu tua, sekalian saja dibuang.
雨太大了，我们干脆不出去了。|Yǔ tài dà le, wǒmen gāncuì bù chūqu le.|Hujannya terlalu deras, sekalian saja kita tidak keluar.` },
      { t: 'Sekalian / sembarangan: 随手', zh: '随手', p: 'Dilakukan sambil lalu, tanpa usaha khusus. Bisa baik (随手关灯) atau buruk (随手扔垃圾).',
        ex: `出门的时候请随手关灯。|Chū mén de shíhou qǐng suíshǒu guān dēng.|Saat keluar, sekalian matikan lampu.
他把钥匙随手放在抽屉里，后来就找不到了。|Tā bǎ yàoshi suíshǒu fàng zài chōuti li, hòulái jiù zhǎobudào le.|Dia menaruh kunci sembarangan di laci, lalu tidak ketemu.` },
      { t: 'Bagaimana kalau …: 要不', zh: '要不', p: '(1) Memberi usul dengan santai. (2) = 否则, “kalau tidak”.',
        ex: `客厅太暗了，要不换一个亮一点儿的灯？|Kètīng tài àn le, yàobù huàn yí ge liàng yìdiǎnr de dēng?|Ruang tamunya terlalu gelap, bagaimana kalau ganti lampu yang lebih terang?
快锁门吧，要不来不及了。|Kuài suǒ mén ba, yàobù láibují le.|Cepat kunci pintunya, kalau tidak nanti terlambat.` },
      { t: 'Kalimat keberadaan: tempat + V着 / V了 + benda', zh: '存现句', p: 'Tempat di depan, tanpa 在. Benda yang muncul masih “tak tentu”: 一张…, 很多….',
        ex: `墙上挂着一张照片，地上放着一块地毯。|Qiáng shang guà zhe yì zhāng zhàopiàn, dìshang fàng zhe yí kuài dìtǎn.|Di dinding tergantung sebuah foto, di lantai terbentang karpet.
隔壁搬来了一个新邻居。|Gébì bānlai le yí ge xīn línjū.|Di sebelah datang tetangga baru.
书架上整整齐齐地放着很多书。|Shūjià shang zhěngzhěngqíqí de fàng zhe hěn duō shū.|Di rak tersusun rapi banyak buku.` }
    ],
    dialogs: [
      { title: 'Melihat apartemen teman', lines: `
A|你的新公寓真漂亮！空间也很大。|Nǐ de xīn gōngyù zhēn piàoliang! Kōngjiān yě hěn dà.|Apartemen barumu bagus sekali! Ruangnya juga luas.
B|谢谢！我自己装修的，花了两个月呢。|Xièxie! Wǒ zìjǐ zhuāngxiū de, huā le liǎng ge yuè ne.|Terima kasih! Saya renovasi sendiri, habis dua bulan lho.
A|这个卧室真亮！阳台也很宽，可以放几把椅子。|Zhège wòshì zhēn liàng! Yángtái yě hěn kuān, kěyǐ fàng jǐ bǎ yǐzi.|Kamar tidurnya terang! Balkonnya juga lebar, bisa ditaruh beberapa kursi.
B|对，不过冬天有点儿冷，我得换厚一点儿的窗帘。|Duì, búguò dōngtiān yǒudiǎnr lěng, wǒ děi huàn hòu yìdiǎnr de chuānglián.|Iya, tetapi musim dingin agak dingin, saya harus ganti gorden yang lebih tebal.
A|墙上有点儿空，要不挂几张照片？|Qiáng shang yǒudiǎnr kōng, yàobù guà jǐ zhāng zhàopiàn?|Dindingnya agak kosong, bagaimana kalau digantungi beberapa foto?
B|好主意！我正在想怎么装饰呢。|Hǎo zhǔyi! Wǒ zhèngzài xiǎng zěnme zhuāngshì ne.|Ide bagus! Saya memang sedang memikirkan cara menghiasnya.
A|隔壁住的是谁？|Gébì zhù de shì shéi?|Siapa yang tinggal di sebelah?
B|一位老奶奶，特别热情，常常给我送吃的。|Yí wèi lǎo nǎinai, tèbié rèqíng, chángcháng gěi wǒ sòng chī de.|Seorang nenek, ramah sekali, sering mengantar makanan untuk saya.` }
    ],
    reading: { title: '钥匙在哪儿？', id: 'Di mana kuncinya?', lines: `
小明一个人住在一个小公寓里，他最不喜欢做家务。|Xiǎomíng yí ge rén zhù zài yí ge xiǎo gōngyù li, tā zuì bù xǐhuan zuò jiāwù.|Xiaoming tinggal sendiri di apartemen kecil, dia paling tidak suka mengerjakan pekerjaan rumah.
衣服随手扔在地毯上，书也不放回书架，被子从来不整理。|Yīfu suíshǒu rēng zài dìtǎn shang, shū yě bú fànghuí shūjià, bèizi cónglái bù zhěnglǐ.|Baju dilempar sembarangan ke karpet, buku tidak dikembalikan ke rak, selimut tidak pernah dirapikan.
朋友来了，连坐的地方都没有，大家只好坐在楼下的台阶上聊天。|Péngyou lái le, lián zuò de dìfang dōu méiyǒu, dàjiā zhǐhǎo zuò zài lóuxià de táijiē shang liáo tiān.|Ketika teman datang, tempat duduk pun tidak ada, terpaksa semua duduk mengobrol di anak tangga lantai bawah.
有一天，他的钥匙不见了，他打开所有的抽屉，找了两个小时也没找到。|Yǒu yì tiān, tā de yàoshi bú jiàn le, tā dǎkāi suǒyǒu de chōuti, zhǎo le liǎng ge xiǎoshí yě méi zhǎodào.|Suatu hari kuncinya hilang; dia membuka semua laci dan mencari dua jam, tetapi tidak ketemu.
小明干脆花了一个周末，把屋子从里到外收拾了一遍。|Xiǎomíng gāncuì huā le yí ge zhōumò, bǎ wūzi cóng lǐ dào wài shōushi le yí biàn.|Xiaoming sekalian saja menghabiskan satu akhir pekan untuk membereskan ruangan dari dalam sampai luar.
擦了玻璃、洗了窗帘以后，原来很暗的屋子变得又亮又整齐。|Cā le bōli, xǐ le chuānglián yǐhòu, yuánlái hěn àn de wūzi biàn de yòu liàng yòu zhěngqí.|Setelah kaca dilap dan gorden dicuci, ruangan yang tadinya gelap menjadi terang dan rapi.
最让他吃惊的是，钥匙居然就在被子下面！|Zuì ràng tā chī jīng de shì, yàoshi jūrán jiù zài bèizi xiàmiàn!|Yang paling mengejutkan, kuncinya ternyata ada di bawah selimut!
现在，他用完东西就放回去，出门以前也不会忘记锁门了。|Xiànzài, tā yòngwán dōngxi jiù fàng huíqu, chū mén yǐqián yě bú huì wàngjì suǒ mén le.|Sekarang, selesai memakai barang dia langsung mengembalikannya, dan tidak lupa lagi mengunci pintu sebelum keluar.`,
      qs: [
        ['小明最不喜欢做什么？', '做家务', '看书', '跟朋友聊天', '出门', 'Teks: 他最不喜欢做家务.'],
        ['朋友们为什么坐在台阶上聊天？', '屋子里没有地方坐', '外面很凉快', '小明没带钥匙', '屋子太暗了', 'Teks: 连坐的地方都没有，大家只好坐在楼下的台阶上.'],
        ['小明花了一个周末做什么？', '收拾屋子', '装修公寓', '买新家具', '找新房子', 'Teks: 把屋子从里到外收拾了一遍.'],
        ['钥匙在哪儿？', '被子下面', '抽屉里', '书架上', '地毯上', 'Teks: 钥匙居然就在被子下面！']
      ] },
    note: `<p>Hanzi <b>福</b> (fú, keberuntungan) sering ditempel <b>terbalik</b> di pintu saat Imlek. “Terbalik” adalah 倒 (dào), bunyinya sama dengan 到 (dào, tiba): 福倒了 = 福到了, “keberuntungan sudah tiba”.</p>
<p><b>Lantai:</b> 一楼 (yī lóu) di Tiongkok adalah lantai dasar, jadi 二楼 berarti satu lantai di atasnya. <b>装修</b> = merenovasi interior; <b>装饰</b> = menghias.</p>`
  },
  {
    id: '5-6', title: 'Di dapur', zh: '今天我来做饭',
    goals: ['Menyebut bahan makanan dan cara memasak', 'Menjelaskan resep langkah demi langkah', 'Bicara tentang makanan daerah di Tiongkok'],
    words: `
食物|shíwù|makanan|5|🍲
蔬菜|shūcài|sayuran|5|🥬
粮食|liángshi|bahan pangan pokok|5
小麦|xiǎomài|gandum|5|🌾
玉米|yùmǐ|jagung|5|🌽
土豆|tǔdòu|kentang|5|🥔
豆腐|dòufu|tahu|5
花生|huāshēng|kacang tanah|5|🥜
辣椒|làjiāo|cabai|5|🌶️
酱油|jiàngyóu|kecap asin|5
醋|cù|cuka|5
海鲜|hǎixiān|makanan laut|5|🦐
香肠|xiāngcháng|sosis|5|🌭
馒头|mántou|roti kukus|5
点心|diǎnxin|kudapan, dimsum|5|🥮
冰激凌|bīngjīlíng|es krim|5|🍦
零食|língshí|camilan|5|🍿
桃|táo|persik|5|🍑
梨|lí|pir|5|🍐
桔子|júzi|jeruk (kecil)|5|🍊
锅|guō|wajan, panci|5|🍳
壶|hú|teko; (satuan) poci|5|🫖
煮|zhǔ|merebus|5
炒|chǎo|menumis|5
油炸|yóuzhá|menggoreng (minyak banyak)|5|🍟
切|qiē|memotong|5|🔪`,
    grammar: [
      { t: 'Langkah resep: 先 … 再 … 然后 … 最后 …', zh: '先……再……然后……', p: 'Bahan diletakkan dengan <b>把</b>, lalu kata kerja + hasil: 切<b>成</b>, 煮<b>好</b>, 放<b>进</b>.',
        ex: `先把土豆切成小块，再放进锅里煮十分钟。|Xiān bǎ tǔdòu qiēchéng xiǎo kuài, zài fàngjìn guō li zhǔ shí fēnzhōng.|Potong kentang kecil-kecil dulu, lalu masukkan ke panci dan rebus sepuluh menit.
把豆腐切好，然后加一点儿酱油。|Bǎ dòufu qiēhǎo, ránhòu jiā yìdiǎnr jiàngyóu.|Potong tahunya, kemudian tambahkan sedikit kecap asin.` },
      { t: 'Dibuat dari …: 是用 … 做的', zh: '是用……做的', p: 'Menjelaskan bahan. Pertanyaannya: 是用什么做的？',
        ex: `馒头是用小麦做的。|Mántou shì yòng xiǎomài zuò de.|Roti kukus dibuat dari gandum.
这种点心是用花生和糖做的。|Zhè zhǒng diǎnxin shì yòng huāshēng hé táng zuò de.|Kudapan ini dibuat dari kacang tanah dan gula.` },
      { t: 'Tidak bisa lepas dari: 离不开', zh: '离不开', p: '<span class="pattern">A 离不开 B</span> = A sangat bergantung pada B.',
        ex: `中国菜离不开酱油和醋。|Zhōngguó cài líbukāi jiàngyóu hé cù.|Masakan Tiongkok tidak bisa lepas dari kecap asin dan cuka.
健康离不开蔬菜和运动。|Jiànkāng líbukāi shūcài hé yùndòng.|Kesehatan tidak bisa lepas dari sayuran dan olahraga.` },
      { t: 'Sama sekali tidak: 什么都没…, 一点儿 … 也不', zh: '什么都 · 一点儿也不', p: 'Objek atau 一点儿 + benda pindah ke depan, lalu 都/也 + bentuk negatif.',
        ex: `冰箱里什么都没有，只剩一个梨。|Bīngxiāng li shénme dōu méiyǒu, zhǐ shèng yí ge lí.|Di kulkas tidak ada apa-apa, hanya tersisa satu pir.
她一点儿零食也不吃。|Tā yìdiǎnr língshí yě bù chī.|Dia sama sekali tidak makan camilan.` },
      { t: 'Memesan dan membeli: satuan', zh: '一壶 · 一块 · 一根', p: '<b>壶</b> untuk teh atau arak dalam teko, <b>块</b> untuk tahu dan roti, <b>根</b> (gēn) untuk benda panjang seperti sosis dan tali, <b>公斤</b> untuk buah.',
        ex: `请先来一壶茶。|Qǐng xiān lái yì hú chá.|Tolong satu poci teh dulu.
我要两公斤桔子、一公斤桃。|Wǒ yào liǎng gōngjīn júzi, yì gōngjīn táo.|Saya mau dua kilo jeruk dan satu kilo persik.
早饭我吃了两块香肠和一个鸡蛋。|Zǎofàn wǒ chī le liǎng kuài xiāngcháng hé yí ge jīdàn.|Sarapan saya makan dua potong sosis dan sebutir telur.` }
    ],
    dialogs: [
      { title: 'Memasak bersama', lines: `
A|你在做什么菜？真香啊！|Nǐ zài zuò shénme cài? Zhēn xiāng a!|Kamu masak apa? Harum sekali!
B|我在炒土豆。你帮我把辣椒切一下，好吗？|Wǒ zài chǎo tǔdòu. Nǐ bāng wǒ bǎ làjiāo qiē yíxià, hǎo ma?|Saya sedang menumis kentang. Tolong potongkan cabainya, ya?
A|好。要放酱油吗？|Hǎo. Yào fàng jiàngyóu ma?|Baik. Perlu pakai kecap asin?
B|不用，放一点儿醋就行了。|Búyòng, fàng yìdiǎnr cù jiù xíng le.|Tidak perlu, sedikit cuka saja cukup.
A|锅里煮的是什么？|Guō li zhǔ de shì shénme?|Yang direbus di panci itu apa?
B|是玉米，还有一个海鲜汤。|Shì yùmǐ, hái yǒu yí ge hǎixiān tāng.|Jagung, dan ada sup makanan laut.
A|太好了！我去买点儿冰激凌和油炸的零食吧。|Tài hǎo le! Wǒ qù mǎi diǎnr bīngjīlíng hé yóuzhá de língshí ba.|Asyik! Saya beli es krim dan camilan goreng ya.
B|油炸的对身体不好，还是买几个桃吧。|Yóuzhá de duì shēntǐ bù hǎo, háishi mǎi jǐ ge táo ba.|Gorengan tidak baik untuk badan, lebih baik beli beberapa persik.` }
    ],
    reading: { title: '南方人和北方人吃什么？', id: 'Apa makanan orang selatan dan utara?', lines: `
中国很大，各地的食物也很不一样。|Zhōngguó hěn dà, gè dì de shíwù yě hěn bù yíyàng.|Tiongkok sangat luas, makanan tiap daerah pun berbeda.
北方小麦多，所以北方人爱吃馒头、面条和饺子。|Běifāng xiǎomài duō, suǒyǐ běifāng rén ài chī mántou, miàntiáo hé jiǎozi.|Di utara banyak gandum, jadi orang utara suka roti kukus, mi, dan pangsit.
南方雨水多，米饭是人们每天都离不开的粮食。|Nánfāng yǔshuǐ duō, mǐfàn shì rénmen měi tiān dōu líbukāi de liángshi.|Di selatan banyak hujan, nasi adalah makanan pokok yang tidak bisa ditinggalkan setiap hari.
海边的人喜欢海鲜，而四川人做什么菜都爱放辣椒。|Hǎibiān de rén xǐhuan hǎixiān, ér Sìchuān rén zuò shénme cài dōu ài fàng làjiāo.|Orang pesisir suka makanan laut, sedangkan orang Sichuan suka memakai cabai di masakan apa pun.
做菜的方法也很多：可以炒，可以煮，也可以油炸。|Zuò cài de fāngfǎ yě hěn duō: kěyǐ chǎo, kěyǐ zhǔ, yě kěyǐ yóuzhá.|Cara memasaknya juga banyak: bisa ditumis, direbus, atau digoreng.
有意思的是，土豆、玉米、花生和辣椒，中国从前都没有。|Yǒu yìsi de shì, tǔdòu, yùmǐ, huāshēng hé làjiāo, Zhōngguó cóngqián dōu méiyǒu.|Menariknya, kentang, jagung, kacang tanah dan cabai dahulu tidak ada di Tiongkok.
几百年以前，它们才从美洲来到中国，后来慢慢成为人们喜爱的食物。|Jǐ bǎi nián yǐqián, tāmen cái cóng Měizhōu láidào Zhōngguó, hòulái mànmàn chéngwéi rénmen xǐ'ài de shíwù.|Baru beberapa ratus tahun lalu semuanya tiba dari benua Amerika, lalu perlahan menjadi makanan kesukaan orang.
现在，要是没有辣椒，很多人恐怕连饭都吃不下！|Xiànzài, yàoshi méiyǒu làjiāo, hěn duō rén kǒngpà lián fàn dōu chībuxià!|Sekarang, tanpa cabai, banyak orang mungkin tidak berselera makan!`,
      qs: [
        ['北方人为什么爱吃馒头和面条？', '北方小麦多', '北方雨水多', '北方人不会做米饭', '馒头比米饭便宜', 'Teks: 北方小麦多，所以北方人爱吃馒头、面条和饺子.'],
        ['南方人每天离不开什么？', '米饭', '饺子', '土豆', '花生', 'Teks: 米饭是人们每天都离不开的粮食.'],
        ['关于辣椒，下面哪句话是对的？', '是从美洲来的', '中国从前就有', '只有四川有', '北方人不吃', 'Teks: 它们才从美洲来到中国.'],
        ['这篇文章主要介绍什么？', '中国各地的食物', '怎么做海鲜', '美洲的历史', '怎么减肥', 'Teks: 中国很大，各地的食物也很不一样.']
      ] },
    note: `<p><b>吃醋</b> (chī cù, harfiah “minum cuka”) berarti <b>cemburu</b> dalam percintaan: 他吃醋了 = dia cemburu.</p>
<p>Jeruk ditulis <b>桔子</b> dalam daftar HSK 5 lama, tetapi ejaan bakunya <b>橘子</b>; bunyinya sama. Tahu bisa sangat beragam: 豆腐干 (tahu kering), 臭豆腐 (tahu busuk goreng, jajanan pasar malam).</p>`
  },
  {
    id: '5-7', title: 'Menjamu tamu', zh: '别客气，多吃点儿！',
    goals: ['Menjamu dan dijamu dengan sopan', 'Menggambarkan rasa dan tekstur makanan', 'Memakai 果然, 亲自, 舍不得 dan 何况'],
    words: `
口味|kǒuwèi|selera, cita rasa|5
清淡|qīngdàn|ringan (tidak berminyak/asin)|5
淡|dàn|hambar; muda (warna)|5
浓|nóng|kental, pekat|5
嫩|nèn|empuk, lembut|5
烂|làn|lembek; busuk; rusak|5
臭|chòu|bau busuk|5|🦨
烫|tàng|panas (menyengat)|5|♨️
胃口|wèikǒu|nafsu makan|5
营养|yíngyǎng|gizi|5|🥗
醉|zuì|mabuk|5|🥴
酒吧|jiǔbā|bar|5|🍸
宴会|yànhuì|jamuan, perjamuan|5|🍽️
招待|zhāodài|menjamu, melayani tamu|5
好客|hàokè|suka menerima tamu|5
嘉宾|jiābīn|tamu kehormatan|5
叉子|chāzi|garpu|5|🍴
开水|kāishuǐ|air mendidih, air matang|5
过期|guò qī|kedaluwarsa|5
消化|xiāohuà|mencerna|5
地道|dìdao|asli, autentik|5
催|cuī|mendesak, menyuruh cepat|5
舍不得|shěbude|sayang (untuk melepas/memakai)|5
果然|guǒrán|benar saja, sesuai dugaan|5
亲自|qīnzì|sendiri, secara pribadi|5
何况|hékuàng|apalagi|5`,
    grammar: [
      { t: 'Apalagi: 何况', zh: '何况', p: '(1) <span class="pattern">A 都 …，何况 B 呢？</span> = A saja …, apalagi B. (2) Menambah alasan: “lagi pula”.',
        ex: `这么多菜，三个人都吃不完，何况我一个人呢？|Zhème duō cài, sān ge rén dōu chībuwán, hékuàng wǒ yí ge rén ne?|Masakan sebanyak ini, tiga orang saja tidak habis, apalagi saya sendirian?
别出去了，外面在下雨，何况你还感冒了。|Bié chūqu le, wàimiàn zài xià yǔ, hékuàng nǐ hái gǎnmào le.|Jangan keluar, di luar hujan, lagi pula kamu sedang flu.` },
      { t: 'Benar saja: 果然', zh: '果然', p: 'Kenyataan <b>sesuai</b> dengan dugaan atau kabar. Lawannya: 竟然, 居然.',
        ex: `大家都说这儿的羊肉很嫩，我尝了一口，果然不错。|Dàjiā dōu shuō zhèr de yángròu hěn nèn, wǒ cháng le yì kǒu, guǒrán búcuò.|Kata orang daging kambing di sini empuk; saya cicipi, benar saja enak.
他说今天会下雪，果然下了。|Tā shuō jīntiān huì xià xuě, guǒrán xià le.|Dia bilang hari ini akan turun salju, dan benar saja.` },
      { t: 'Sendiri, secara langsung: 亲自', zh: '亲自', p: 'Menekankan bahwa orang itu (sering yang lebih tinggi) melakukannya sendiri. Lebih hormat daripada 自己.',
        ex: `经理亲自到门口欢迎嘉宾。|Jīnglǐ qīnzì dào ménkǒu huānyíng jiābīn.|Manajer sendiri menyambut tamu kehormatan di pintu.
宴会上的菜都是他亲自准备的。|Yànhuì shang de cài dōu shì tā qīnzì zhǔnbèi de.|Semua hidangan di perjamuan dia siapkan sendiri.` },
      { t: 'Sayang untuk …: 舍不得', zh: '舍不得', p: '<span class="pattern">舍不得 + V</span> = sayang memakai atau membelanjakan; <span class="pattern">舍不得 + orang/tempat</span> = berat berpisah. Lawannya <b>舍得</b>.',
        ex: `这瓶酒太贵了，爸爸舍不得喝。|Zhè píng jiǔ tài guì le, bàba shěbude hē.|Arak ini terlalu mahal, ayah sayang meminumnya.
要离开北京了，我真舍不得你们。|Yào líkāi Běijīng le, wǒ zhēn shěbude nǐmen.|Saya akan meninggalkan Beijing, berat rasanya berpisah dengan kalian.` },
      { t: 'Rasa dan tekstur: 淡, 浓, 嫩, 烂, 烫, 臭', zh: '味道', p: '<b>淡</b> ↔ 咸 / 浓. <b>嫩</b> = empuk; <b>烂</b> = terlalu lembek atau busuk. <b>烫</b> lebih panas daripada 热, sampai bisa melukai.',
        ex: `汤太淡了，再放一点儿盐吧。|Tāng tài dàn le, zài fàng yìdiǎnr yán ba.|Supnya terlalu hambar, tambah sedikit garam.
小心，开水很烫！|Xiǎoxīn, kāishuǐ hěn tàng!|Hati-hati, air mendidih itu panas!
蔬菜煮得太烂，就没有营养了。|Shūcài zhǔ de tài làn, jiù méiyǒu yíngyǎng le.|Sayuran yang direbus terlalu lembek kehilangan gizinya.
牛奶过期了，有点儿臭，别喝！|Niúnǎi guò qī le, yǒudiǎnr chòu, bié hē!|Susunya sudah kedaluwarsa, agak bau, jangan diminum!` }
    ],
    dialogs: [
      { title: 'Tamu datang', lines: `
A|欢迎欢迎！快请坐，先喝杯茶。小心烫！|Huānyíng huānyíng! Kuài qǐng zuò, xiān hē bēi chá. Xiǎoxīn tàng!|Selamat datang! Silakan duduk, minum teh dulu. Hati-hati panas!
B|谢谢！这么多菜，都是您亲自做的吗？|Xièxie! Zhème duō cài, dōu shì nín qīnzì zuò de ma?|Terima kasih! Masakan sebanyak ini Anda masak sendiri?
A|是啊。不知道你喜欢什么口味，我做得比较清淡。|Shì a. Bù zhīdào nǐ xǐhuan shénme kǒuwèi, wǒ zuò de bǐjiào qīngdàn.|Iya. Saya tidak tahu seleramu seperti apa, jadi saya masak agak ringan.
B|太地道了！这个鱼真嫩！|Tài dìdao le! Zhège yú zhēn nèn!|Rasanya asli sekali! Ikannya empuk!
A|喜欢就多吃点儿。用筷子习惯吗？我给你拿叉子。|Xǐhuan jiù duō chī diǎnr. Yòng kuàizi xíguàn ma? Wǒ gěi nǐ ná chāzi.|Kalau suka makan yang banyak. Terbiasa pakai sumpit? Saya ambilkan garpu.
B|不用，筷子我用得很好。来，干杯！|Búyòng, kuàizi wǒ yòng de hěn hǎo. Lái, gān bēi!|Tidak usah, saya pandai memakai sumpit. Ayo, bersulang!
A|这个酒很厉害，别喝醉了！|Zhège jiǔ hěn lìhai, bié hēzuì le!|Arak ini keras, jangan sampai mabuk!
B|没关系，今天我胃口好，心情更好！|Méi guānxi, jīntiān wǒ wèikǒu hǎo, xīnqíng gèng hǎo!|Tidak apa-apa, hari ini nafsu makan saya bagus, suasana hati lebih bagus lagi!
A|慢慢吃，没有人催你。酒吧里可喝不到这么好的酒！|Mànmàn chī, méiyǒu rén cuī nǐ. Jiǔbā li kě hēbudào zhème hǎo de jiǔ!|Makan pelan-pelan, tidak ada yang mendesakmu. Di bar tidak ada arak sebagus ini!` }
    ],
    reading: { title: '好客的爷爷', id: 'Kakek yang ramah pada tamu', lines: `
我爷爷特别好客，家里来了客人，他总是亲自做菜招待。|Wǒ yéye tèbié hàokè, jiā li lái le kèrén, tā zǒngshì qīnzì zuò cài zhāodài.|Kakek saya sangat ramah pada tamu; kalau ada tamu, dia selalu memasak sendiri untuk menjamu.
有一次，我的外国同学安迪来我家吃饭。|Yǒu yí cì, wǒ de wàiguó tóngxué Āndí lái wǒ jiā chī fàn.|Suatu kali teman sekelas saya dari luar negeri, Andi, makan di rumah saya.
爷爷做了十个菜，还拿出了一瓶平时舍不得喝的好酒。|Yéye zuò le shí ge cài, hái náchū le yì píng píngshí shěbude hē de hǎo jiǔ.|Kakek memasak sepuluh hidangan dan mengeluarkan sebotol arak bagus yang biasanya sayang diminum.
安迪胃口很好，把每个盘子都吃得干干净净。|Āndí wèikǒu hěn hǎo, bǎ měi ge pánzi dōu chī de gāngānjìngjìng.|Nafsu makan Andi besar, semua piring dia habiskan sampai bersih.
爷爷一看，马上又去厨房做了两个菜。|Yéye yí kàn, mǎshàng yòu qù chúfáng zuò le liǎng ge cài.|Melihat itu, kakek langsung ke dapur dan memasak dua hidangan lagi.
安迪小声问我：“在我们国家，把菜吃完表示好吃。爷爷怎么还在做？”|Āndí xiǎoshēng wèn wǒ: "Zài wǒmen guójiā, bǎ cài chīwán biǎoshì hǎochī. Yéye zěnme hái zài zuò?"|Andi berbisik kepada saya: “Di negara kami, menghabiskan makanan artinya enak. Kenapa kakek masih memasak?”
我笑着说：“可是爷爷看到盘子空了，会觉得菜不够！”|Wǒ xiào zhe shuō: "Kěshì yéye kàndào pánzi kōng le, huì juéde cài bú gòu!"|Saya tertawa: “Tetapi kalau kakek melihat piring kosong, dia merasa makanannya kurang!”
爷爷听了，果然不好意思地笑了：“原来是这样！那来杯浓茶，帮助消化吧。”|Yéye tīng le, guǒrán bù hǎoyìsi de xiào le: "Yuánlái shì zhèyàng! Nà lái bēi nóng chá, bāngzhù xiāohuà ba."|Mendengar itu, benar saja kakek tertawa malu: “Oh begitu! Kalau begitu minum teh kental, membantu pencernaan.”`,
      qs: [
        ['爷爷怎么招待客人？', '亲自做菜', '去饭店', '请人做菜', '买点心', 'Teks: 他总是亲自做菜招待.'],
        ['安迪把菜吃完，表示什么？', '菜很好吃', '他没吃饱', '他想喝酒', '他要走了', 'Teks: 在我们国家，把菜吃完表示好吃.'],
        ['爷爷为什么又做了两个菜？', '他觉得菜不够', '安迪不喜欢前面的菜', '又来了客人', '他想学新菜', 'Teks: 爷爷看到盘子空了，会觉得菜不够.'],
        ['最后爷爷请安迪喝什么？', '浓茶', '好酒', '开水', '果汁', 'Teks: 那来杯浓茶，帮助消化吧.']
      ] },
    note: `<p>Dahulu menyisakan sedikit makanan menunjukkan bahwa tuan rumah menjamu dengan cukup. Kini ada gerakan <b>光盘行动</b> (guāngpán xíngdòng, “aksi piring bersih”) yang dimulai pada 2013 untuk mengurangi pemborosan makanan.</p>
<p><b>好客</b> dibaca <b>hàokè</b>, bukan hǎokè: 好 nada 4 berarti “suka, gemar”, seperti dalam 爱好 (àihào). <b>开水</b> = air yang sudah dimasak; di Tiongkok tamu sering disuguhi air hangat.</p>`
  },
  {
    id: '5-8', title: 'Di rumah sakit', zh: '幸亏送得及时',
    goals: ['Mendaftar, menjelaskan gejala dan memahami diagnosis', 'Menyebut keadaan darurat', 'Memakai 幸亏, 万一, 立即 dan 赶紧'],
    words: `
诊断|zhěnduàn|diagnosis; mendiagnosis|5|🩺
治疗|zhìliáo|mengobati; pengobatan|5
手术|shǒushù|operasi|5
急诊|jízhěn|gawat darurat|5|🚨
挂号|guà hào|mendaftar (di rumah sakit)|5
内科|nèikē|bagian penyakit dalam|5
着凉|zháo liáng|masuk angin|5
打喷嚏|dǎ pēntì|bersin|5|🤧
过敏|guòmǐn|alergi|5
传染|chuánrǎn|menular|5
心脏|xīnzàng|jantung|5|🫀
血|xiě|darah|5|🩸
胃|wèi|lambung|5
受伤|shòu shāng|terluka, cedera|5|🤕
疲劳|píláo|lelah, letih|5
失眠|shīmián|insomnia, sulit tidur|5
恢复|huīfù|pulih|5
救护车|jiùhùchē|ambulans|5|🚑
救|jiù|menolong, menyelamatkan|5|🛟
痒|yǎng|gatal|5
晕|yūn|pusing; pingsan|5|😵
吐|tù|muntah|5|🤮
幸亏|xìngkuī|untung|5
万一|wànyī|kalau-kalau|5
立即|lìjí|segera (resmi)|5
赶紧|gǎnjǐn|cepat-cepat, segera|5`,
    grammar: [
      { t: 'Untung …: 幸亏 …，要不 …', zh: '幸亏……要不……', p: 'Sesuatu yang baik mencegah akibat buruk. Biasanya di awal kalimat; akibatnya disebut dengan 要不 / 否则.',
        ex: `幸亏你提醒我，要不我就忘了吃药了。|Xìngkuī nǐ tíxǐng wǒ, yàobù wǒ jiù wàng le chī yào le.|Untung kamu mengingatkan, kalau tidak saya lupa minum obat.
幸亏救护车来得快，医生救了他。|Xìngkuī jiùhùchē lái de kuài, yīshēng jiù le tā.|Untung ambulans datang cepat, dokter menyelamatkannya.` },
      { t: 'Kalau-kalau: 万一', zh: '万一', p: 'Kemungkinannya kecil tetapi akibatnya tidak diinginkan. Sering berbentuk pertanyaan: 万一 … 怎么办？',
        ex: `多带点儿药吧，万一病了怎么办？|Duō dài diǎnr yào ba, wànyī bìng le zěnme bàn?|Bawa obat lebih banyak, kalau-kalau sakit bagaimana?
万一他又发烧，要立即送他去医院。|Wànyī tā yòu fā shāo, yào lìjí sòng tā qù yīyuàn.|Kalau-kalau dia demam lagi, segera bawa dia ke rumah sakit.` },
      { t: 'Segera: 立即 vs 赶紧', zh: '立即 · 赶紧', p: '<b>立即</b> resmi (aturan, berita). <b>赶紧</b> lisan, sering untuk menyuruh orang.',
        ex: `病人需要立即做手术。|Bìngrén xūyào lìjí zuò shǒushù.|Pasien perlu segera dioperasi.
你发烧了，赶紧去医院吧！|Nǐ fā shāo le, gǎnjǐn qù yīyuàn ba!|Kamu demam, cepat ke rumah sakit!` },
      { t: 'Alergi, menular: 对 … 过敏 · 传染给 …', zh: '对……过敏', p: '<span class="pattern">对 + sebab + 过敏</span>; <span class="pattern">(把…) 传染给 + orang</span>.',
        ex: `他对海鲜过敏，一吃身上就痒。|Tā duì hǎixiān guòmǐn, yì chī shēnshang jiù yǎng.|Dia alergi makanan laut, begitu makan badannya langsung gatal.
我一着凉就打喷嚏，别传染给你。|Wǒ yì zháo liáng jiù dǎ pēntì, bié chuánrǎn gěi nǐ.|Begitu masuk angin saya langsung bersin, jangan sampai menular kepadamu.` },
      { t: 'Di rumah sakit: 挂号 → 检查 → 诊断 → 治疗', zh: '看病', p: 'Urutan umum berobat. <b>看病</b> dipakai untuk pasien maupun dokter.',
        ex: `看病以前要先挂号。|Kàn bìng yǐqián yào xiān guà hào.|Sebelum berobat harus mendaftar dulu.
踢足球的时候他受伤了，腿上都是血。|Tī zúqiú de shíhou tā shòu shāng le, tuǐ shang dōu shì xiě.|Waktu main bola dia cedera, kakinya penuh darah.
经过一个月的治疗，奶奶恢复得很好。|Jīngguò yí ge yuè de zhìliáo, nǎinai huīfù de hěn hǎo.|Setelah sebulan pengobatan, nenek pulih dengan baik.` }
    ],
    dialogs: [
      { title: 'Berobat', lines: `
A|医生，您好！我挂的是内科。|Yīshēng, nín hǎo! Wǒ guà de shì nèikē.|Halo, Dokter! Saya mendaftar di bagian penyakit dalam.
B|请坐。你哪儿不舒服？|Qǐng zuò. Nǐ nǎr bù shūfu?|Silakan duduk. Apa keluhannya?
A|我从昨天晚上开始肚子疼，头也晕，还吐了两次。|Wǒ cóng zuótiān wǎnshang kāishǐ dùzi téng, tóu yě yūn, hái tù le liǎng cì.|Sejak semalam perut saya sakit, kepala pusing, dan muntah dua kali.
B|昨天吃什么了？对什么过敏吗？|Zuótiān chī shénme le? Duì shénme guòmǐn ma?|Kemarin makan apa? Ada alergi?
A|不过敏。晚上吃了很多海鲜，后来又吃了冰激凌。|Bú guòmǐn. Wǎnshang chī le hěn duō hǎixiān, hòulái yòu chī le bīngjīlíng.|Tidak ada. Malamnya makan banyak makanan laut, lalu makan es krim.
B|你的胃本来就不太好，又着凉了。先去检查一下血吧。|Nǐ de wèi běnlái jiù bú tài hǎo, yòu zháo liáng le. Xiān qù jiǎnchá yíxià xiě ba.|Lambungmu memang kurang baik, ditambah masuk angin. Periksa darah dulu ya.
A|万一很严重，需要做手术吗？|Wànyī hěn yánzhòng, xūyào zuò shǒushù ma?|Kalau-kalau parah, apa perlu operasi?
B|别紧张，不用。吃点儿药，赶紧休息，两三天就恢复了。|Bié jǐnzhāng, búyòng. Chī diǎnr yào, gǎnjǐn xiūxi, liǎng-sān tiān jiù huīfù le.|Jangan panik, tidak perlu. Minum obat, segera istirahat, dua atau tiga hari pulih.` }
    ],
    reading: { title: '王教授病了', id: 'Profesor Wang sakit', lines: `
王教授工作非常努力，常常加班到很晚。|Wáng jiàoshòu gōngzuò fēicháng nǔlì, chángcháng jiā bān dào hěn wǎn.|Profesor Wang bekerja sangat keras, sering lembur sampai larut.
最近他总是失眠，白天也觉得很疲劳，可是他说：“没事，休息一下就好了。”|Zuìjìn tā zǒngshì shīmián, báitiān yě juéde hěn píláo, kěshì tā shuō: "Méi shì, xiūxi yíxià jiù hǎo le."|Belakangan dia selalu sulit tidur dan siang hari merasa lelah, tetapi katanya: “Tidak apa-apa, istirahat sebentar juga baik.”
一天上课的时候，他突然觉得头晕，心脏也很不舒服，接着就倒下了。|Yì tiān shàng kè de shíhou, tā tūrán juéde tóu yūn, xīnzàng yě hěn bù shūfu, jiēzhe jiù dǎoxià le.|Suatu hari saat mengajar, dia tiba-tiba pusing, jantungnya tidak enak, lalu jatuh.
学生们非常着急，立即打电话叫来了救护车。|Xuéshengmen fēicháng zháojí, lìjí dǎ diànhuà jiàolai le jiùhùchē.|Para mahasiswa sangat cemas dan segera menelepon ambulans.
在急诊室，医生很快做出了诊断，并且马上给他做了手术。|Zài jízhěnshì, yīshēng hěn kuài zuòchū le zhěnduàn, bìngqiě mǎshàng gěi tā zuò le shǒushù.|Di ruang gawat darurat, dokter cepat membuat diagnosis dan langsung mengoperasinya.
医生说：“幸亏送得及时，要不就危险了。”|Yīshēng shuō: "Xìngkuī sòng de jíshí, yàobù jiù wēixiǎn le."|Kata dokter: “Untung dibawa tepat waktu, kalau tidak berbahaya.”
恢复以后，王教授对学生们说：“谢谢你们救了我！”|Huīfù yǐhòu, Wáng jiàoshòu duì xuéshengmen shuō: "Xièxie nǐmen jiù le wǒ!"|Setelah pulih, Profesor Wang berkata kepada mahasiswanya: “Terima kasih kalian sudah menyelamatkan saya!”
现在他每天按时下班，还常常提醒大家：工作重要，身体更重要。|Xiànzài tā měi tiān ànshí xià bān, hái chángcháng tíxǐng dàjiā: gōngzuò zhòngyào, shēntǐ gèng zhòngyào.|Sekarang dia pulang kerja tepat waktu setiap hari, dan sering mengingatkan semua orang: pekerjaan penting, kesehatan lebih penting.`,
      qs: [
        ['王教授生病以前怎么样？', '失眠、疲劳', '经常感冒', '每天锻炼', '按时下班', 'Teks: 最近他总是失眠，白天也觉得很疲劳.'],
        ['王教授是在哪儿倒下的？', '教室里', '家里', '医院里', '路上', 'Teks: 一天上课的时候…接着就倒下了.'],
        ['谁叫来了救护车？', '学生们', '医生', '他的妻子', '他自己', 'Teks: 学生们…立即打电话叫来了救护车.'],
        ['王教授现在有什么变化？', '按时下班了', '不上课了', '换工作了', '更努力加班了', 'Teks: 现在他每天按时下班.']
      ] },
    note: `<p><b>血</b> punya dua bacaan: <b>xiě</b> sendirian dalam percakapan (流血 liú xiě), dan <b>xuè</b> dalam kata majemuk (血液 xuèyè, 高血压 gāoxuèyā). <b>吐</b> juga: <b>tù</b> = muntah, <b>tǔ</b> = meludah.</p>
<p>Nasihat paling terkenal di Tiongkok untuk segala keluhan: <b>多喝热水！</b> (Duō hē rè shuǐ!, “banyak minum air hangat!”). Nomor ambulans adalah <b>120</b>.</p>`
  },
  {
    id: '5-9', title: 'Tubuh dan ekspresi', zh: '身体也会说话',
    goals: ['Menyebut bagian tubuh dan gerakannya', 'Menggambarkan ekspresi dan gestur', 'Memakai 仿佛 dan 像…似的'],
    words: `
脑袋|nǎodai|kepala (percakapan)|5
脖子|bózi|leher|5|🦒
肩膀|jiānbǎng|bahu, pundak|5
胸|xiōng|dada|5
腰|yāo|pinggang|5
后背|hòubèi|punggung|5
手指|shǒuzhǐ|jari tangan|5|☝️
骨头|gǔtou|tulang|5|🦴
肌肉|jīròu|otot|5|💪
牙齿|yáchǐ|gigi|5|🦷
嗓子|sǎngzi|tenggorokan; suara|5
眉毛|méimao|alis|5
握手|wò shǒu|berjabat tangan|5|🤝
伸|shēn|menjulurkan, mengulurkan|5
蹲|dūn|jongkok|5
摸|mō|meraba, mengelus|5
拍|pāi|menepuk; memotret|5
摇|yáo|menggoyang, menggeleng|5
鼓掌|gǔ zhǎng|bertepuk tangan|5|👏
呼吸|hūxī|bernapas|5|😮‍💨
姿势|zīshì|postur, posisi|5|🧘
歪|wāi|miring|5
微笑|wēixiào|tersenyum; senyuman|5|🙂
表情|biǎoqíng|ekspresi wajah|5|🎭
仿佛|fǎngfú|seakan-akan|5
似的|shìde|seperti, bagaikan (di akhir)|5`,
    grammar: [
      { t: 'Seakan-akan: 仿佛 · 像 … 似的', zh: '仿佛 · 像……似的', p: '<b>仿佛</b> bergaya tulis. <b>似的</b> di akhir frasa, sering bersama 像 atau 仿佛; dibaca <b>shìde</b>.',
        ex: `听着这段音乐，我仿佛回到了小时候。|Tīng zhe zhè duàn yīnyuè, wǒ fǎngfú huídào le xiǎoshíhou.|Mendengar musik ini, saya seakan kembali ke masa kecil.
他高兴得像个孩子似的。|Tā gāoxìng de xiàng ge háizi shìde.|Dia gembira seperti anak kecil.` },
      { t: 'Sebentar, sedikit: V了V', zh: '拍了拍 · 摇了摇', p: 'Gerakan singkat yang sudah terjadi: 拍<b>了</b>拍, 摸了摸, 摇了摇.',
        ex: `爷爷拍了拍我的肩膀，什么也没说。|Yéye pāi le pāi wǒ de jiānbǎng, shénme yě méi shuō.|Kakek menepuk-nepuk bahu saya, tidak berkata apa-apa.
他摇了摇脑袋，表示不同意。|Tā yáo le yáo nǎodai, biǎoshì bù tóngyì.|Dia menggelengkan kepala, tanda tidak setuju.
妈妈摸了摸孩子的头。|Māma mō le mō háizi de tóu.|Ibu mengelus kepala anaknya.` },
      { t: 'Sambil: V着 + kata kerja utama', zh: '微笑着 · 歪着', p: 'V着 menggambarkan keadaan yang menyertai tindakan utama.',
        ex: `她微笑着跟每个人握手。|Tā wēixiào zhe gēn měi ge rén wò shǒu.|Sambil tersenyum dia menjabat tangan setiap orang.
孩子歪着脑袋想了半天。|Háizi wāi zhe nǎodai xiǎng le bàntiān.|Anak itu berpikir lama sambil memiringkan kepala.` },
      { t: 'Gerakan + arah: 伸出, 蹲下, 抬起', zh: '伸出 · 蹲下 · 抬起', p: 'Arah melekat pada kata kerja; objek boleh di tengah: 抬起头来.',
        ex: `医生让我伸出手指。|Yīshēng ràng wǒ shēnchū shǒuzhǐ.|Dokter menyuruh saya mengulurkan jari.
他蹲下来跟孩子说话。|Tā dūn xiàlai gēn háizi shuō huà.|Dia berjongkok untuk berbicara dengan anak itu.` },
      { t: 'Keluhan badan', zh: '腰疼 · 嗓子疼', p: '<span class="pattern">bagian tubuh + 疼 / 酸 / 不舒服</span>; penyebabnya sering dengan 得: 疼得 ….',
        ex: `坐得太久，脖子、腰和后背都疼。|Zuò de tài jiǔ, bózi, yāo hé hòubèi dōu téng.|Terlalu lama duduk, leher, pinggang dan punggung sakit semua.
她嗓子疼得说不出话来。|Tā sǎngzi téng de shuōbuchū huà lái.|Tenggorokannya begitu sakit sampai tidak bisa bicara.
多喝牛奶对骨头和牙齿有好处。|Duō hē niúnǎi duì gǔtou hé yáchǐ yǒu hǎochu.|Banyak minum susu baik untuk tulang dan gigi.` }
    ],
    dialogs: [
      { title: 'Kelas olahraga', lines: `
A|老师，我的姿势对吗？|Lǎoshī, wǒ de zīshì duì ma?|Pelatih, postur saya benar?
B|肩膀放松，脖子不要歪。|Jiānbǎng fàngsōng, bózi bú yào wāi.|Rilekskan bahu, leher jangan miring.
A|这样呢？|Zhèyàng ne?|Kalau begini?
B|很好。现在蹲下去，慢慢呼吸，感觉一下腿上的肌肉。|Hěn hǎo. Xiànzài dūn xiàqu, mànmàn hūxī, gǎnjué yíxià tuǐ shang de jīròu.|Bagus. Sekarang jongkok, bernapas pelan, rasakan otot kakimu.
A|我受不了了，腿疼死了！|Wǒ shòubuliǎo le, tuǐ téngsǐ le!|Saya tidak tahan, kakinya sakit sekali!
B|坚持一下，再做五个！把胸抬起来，手伸出去！|Jiānchí yíxià, zài zuò wǔ ge! Bǎ xiōng tái qǐlai, shǒu shēn chūqu!|Tahan, lima kali lagi! Angkat dada, julurkan tangan!
A|做完了！我的腰仿佛不是自己的了。|Zuòwán le! Wǒ de yāo fǎngfú bú shì zìjǐ de le.|Selesai! Pinggang saya seakan bukan milik saya lagi.
B|真棒！来，大家为他鼓掌！|Zhēn bàng! Lái, dàjiā wèi tā gǔ zhǎng!|Hebat! Ayo, semua tepuk tangan untuknya!` }
    ],
    reading: { title: '身体语言', id: 'Bahasa tubuh', lines: `
人们交流的时候，不只是用嘴说话，身体也会“说话”。|Rénmen jiāoliú de shíhou, bù zhǐshì yòng zuǐ shuō huà, shēntǐ yě huì "shuō huà".|Saat berkomunikasi, orang tidak hanya berbicara dengan mulut; tubuh pun “berbicara”.
见面时握手、微笑，表示友好；演出结束后鼓掌，表示喜欢和感谢。|Jiàn miàn shí wò shǒu, wēixiào, biǎoshì yǒuhǎo; yǎnchū jiéshù hòu gǔ zhǎng, biǎoshì xǐhuan hé gǎnxiè.|Berjabat tangan dan tersenyum saat bertemu menunjukkan keramahan; bertepuk tangan setelah pertunjukan menunjukkan rasa suka dan terima kasih.
一个人的眉毛抬得很高，可能是吃惊；一直摸自己的手指，可能是紧张。|Yí ge rén de méimao tái de hěn gāo, kěnéng shì chī jīng; yìzhí mō zìjǐ de shǒuzhǐ, kěnéng shì jǐnzhāng.|Orang yang alisnya terangkat tinggi mungkin terkejut; yang terus meraba jarinya mungkin gugup.
不过，同样的动作，在不同的国家可能有不同的意思。|Búguò, tóngyàng de dòngzuò, zài bù tóng de guójiā kěnéng yǒu bù tóng de yìsi.|Namun gerakan yang sama bisa punya arti berbeda di negara yang berbeda.
例如，在大部分国家，点头表示“是”，摇头表示“不”，而在保加利亚却往往正好相反。|Lìrú, zài dà bùfen guójiā, diǎn tóu biǎoshì "shì", yáo tóu biǎoshì "bù", ér zài Bǎojiālìyà què wǎngwǎng zhènghǎo xiāngfǎn.|Contohnya, di sebagian besar negara mengangguk berarti “ya” dan menggeleng berarti “tidak”, sedangkan di Bulgaria sering justru sebaliknya.
在中国，人们用一只手就能表示从一到十的数字。|Zài Zhōngguó, rénmen yòng yì zhī shǒu jiù néng biǎoshì cóng yī dào shí de shùzì.|Di Tiongkok, orang bisa menunjukkan angka satu sampai sepuluh dengan satu tangan.
外国人第一次看到的时候，表情往往很有意思，仿佛看到了一种新的语言似的。|Wàiguó rén dì yī cì kàndào de shíhou, biǎoqíng wǎngwǎng hěn yǒu yìsi, fǎngfú kàndào le yì zhǒng xīn de yǔyán shìde.|Orang asing yang pertama kali melihatnya sering berekspresi lucu, seakan melihat bahasa baru.
所以，学习一种语言，不但要学会听和说，也要学会“看”。|Suǒyǐ, xuéxí yì zhǒng yǔyán, búdàn yào xuéhuì tīng hé shuō, yě yào xuéhuì "kàn".|Jadi, belajar sebuah bahasa bukan hanya belajar mendengar dan berbicara, tetapi juga belajar “melihat”.`,
      qs: [
        ['一个人一直摸手指，可能是什么意思？', '紧张', '吃惊', '高兴', '感谢', 'Teks: 一直摸自己的手指，可能是紧张.'],
        ['在保加利亚，点头往往表示什么？', '不', '是', '谢谢', '你好', 'Teks: 在保加利亚却往往正好相反. Jadi mengangguk = “tidak”.'],
        ['中国人用一只手可以做什么？', '表示一到十', '写十个字', '跟十个人握手', '表示十种心情', 'Teks: 人们用一只手就能表示从一到十的数字.'],
        ['这篇文章主要讲什么？', '身体也会“说话”', '怎么学习数字', '保加利亚的语言', '怎么锻炼身体', 'Teks: 身体也会“说话”.']
      ] },
    note: `<p><b>Angka dengan satu tangan:</b> 六 = jempol dan kelingking terbuka, 八 = jempol dan telunjuk terbuka seperti pistol, 十 = kepalan (atau dua telunjuk disilangkan). Bentuknya bisa berbeda di tiap daerah.</p>
<p><b>似的</b> dibaca <b>shìde</b>, tetapi 似乎 dibaca <b>sìhū</b>: hanzinya sama, bacaannya berbeda. <b>拍</b> juga berarti memotret atau merekam: 拍照片, 拍电影.</p>`
  },
  {
    id: '5-10', title: 'Gerakan dan kecelakaan kecil', zh: '小心，别摔倒！',
    goals: ['Menceritakan kejadian yang berlangsung cepat', 'Memakai pelengkap hasil 住, 倒, 碎', 'Membedakan 忽然/突然 dan 连忙/急忙'],
    words: `
撕|sī|merobek|5
摘|zhāi|memetik; melepas (topi, kacamata)|5
捡|jiǎn|memungut|5
插|chā|menancapkan, menyelipkan|5
挥|huī|melambaikan, mengayunkan|5|👋
撞|zhuàng|menabrak|5|💥
碰|pèng|menyentuh, menyenggol; bertemu|5
摔倒|shuāidǎo|jatuh, terpeleset|5
滑|huá|licin; meluncur|5|⛸️
滚|gǔn|menggelinding; pergi! (kasar)|5
甩|shuǎi|mengibaskan, melempar|5
挡|dǎng|menghalangi|5
拦|lán|mencegat, menahan|5
扶|fú|memapah, memegangi|5
递|dì|menyerahkan, mengoper|5
洒|sǎ|menumpahkan, memercikkan|5
踩|cǎi|menginjak|5|👣
抓|zhuā|menangkap, mencengkeram|5
翻|fān|membalik; membuka-buka|5
绕|rào|memutar, mengelilingi|5
喊|hǎn|berteriak|5|📢
碎|suì|pecah, hancur|5
忽然|hūrán|tiba-tiba|5
连忙|liánmáng|buru-buru, segera|5
急忙|jímáng|tergesa-gesa|5
悄悄|qiāoqiāo|diam-diam|5|🤫`,
    grammar: [
      { t: 'Tiba-tiba: 忽然 vs 突然', zh: '忽然', p: '<b>忽然</b> hanya kata keterangan. <b>突然</b> juga bisa menjadi sifat: 这件事很<b>突然</b> (✗ 很忽然).',
        ex: `灯忽然亮了，大家都喊“生日快乐”！|Dēng hūrán liàng le, dàjiā dōu hǎn "shēngrì kuàilè"!|Lampu tiba-tiba menyala, semua berteriak “selamat ulang tahun”!
他忽然站起来，走了出去。|Tā hūrán zhàn qǐlai, zǒu le chūqu.|Dia tiba-tiba berdiri dan keluar.` },
      { t: 'Buru-buru: 连忙 / 急忙', zh: '连忙 · 急忙', p: 'Untuk kejadian yang <b>sudah</b> terjadi, bukan perintah (untuk perintah: 赶紧/快). 连忙 = langsung bereaksi; 急忙 = tergesa-gesa.',
        ex: `他不小心踩了我一脚，连忙说对不起。|Tā bù xiǎoxīn cǎi le wǒ yì jiǎo, liánmáng shuō duìbuqǐ.|Dia tidak sengaja menginjak kaki saya dan buru-buru minta maaf.
听见有人喊他，他急忙跑了出去。|Tīngjiàn yǒu rén hǎn tā, tā jímáng pǎo le chūqu.|Mendengar ada yang memanggil, dia tergesa-gesa lari keluar.` },
      { t: 'Hasil gerakan: 住, 倒, 碎, 下来', zh: '抓住 · 摔倒 · 摔碎', p: '<b>住</b> = berhenti/tertahan (抓住, 拦住, 挡住). <b>倒</b> (dǎo) = roboh. <b>碎</b> = hancur berkeping.',
        ex: `前面的人挡住了我，我什么都看不见。|Qiánmiàn de rén dǎngzhù le wǒ, wǒ shénme dōu kànbujiàn.|Orang di depan menghalangi saya, saya tidak bisa melihat apa-apa.
警察拦住了那辆车。|Jǐngchá lánzhù le nà liàng chē.|Polisi mencegat mobil itu.
他的手一滑，盘子摔碎了。|Tā de shǒu yì huá, pánzi shuāisuì le.|Tangannya licin, piringnya jatuh dan pecah.` },
      { t: 'Terkena: 被 + pelaku + V + hasil', zh: '被', p: 'Kejadian yang tidak diinginkan. Pelaku boleh dihilangkan: 被撞坏了.',
        ex: `我的自行车被一辆出租车撞坏了。|Wǒ de zìxíngchē bèi yí liàng chūzūchē zhuànghuài le.|Sepeda saya ditabrak taksi sampai rusak.
那封信被她撕了。|Nà fēng xìn bèi tā sī le.|Surat itu dirobeknya.` },
      { t: 'Gerakan tangan sehari-hari', zh: '递 · 插 · 摘 · 翻 · 甩 · 挥', p: '<b>递给</b> + orang; <b>插在</b> + tempat; <b>摘下来</b> ↔ 戴上; <b>翻到</b> + halaman.',
        ex: `请把盐递给我。|Qǐng bǎ yán dìgěi wǒ.|Tolong oper garamnya.
她把花插在瓶子里。|Tā bǎ huā chā zài píngzi li.|Dia menancapkan bunga di botol.
请把帽子摘下来，把书翻到第十页。|Qǐng bǎ màozi zhāi xiàlai, bǎ shū fāndào dì shí yè.|Tolong lepas topinya dan buka buku halaman sepuluh.
洗完手别甩，水会洒到地上。|Xǐwán shǒu bié shuǎi, shuǐ huì sǎdào dìshang.|Selesai cuci tangan jangan dikibaskan, airnya nanti tumpah ke lantai.
他挥了挥手，跟我们说再见。|Tā huī le huī shǒu, gēn wǒmen shuō zàijiàn.|Dia melambaikan tangan dan berpamitan dengan kami.` }
    ],
    dialogs: [
      { title: 'Jalan yang licin', lines: `
A|你的腿怎么了？|Nǐ de tuǐ zěnme le?|Kakimu kenapa?
B|昨天下雪，路太滑，我一不小心摔倒了。|Zuótiān xià xuě, lù tài huá, wǒ yí bù xiǎoxīn shuāidǎo le.|Kemarin turun salju, jalannya licin, saya tidak hati-hati lalu jatuh.
A|疼不疼？有人扶你吗？|Téng bu téng? Yǒu rén fú nǐ ma?|Sakit tidak? Ada yang membantumu berdiri?
B|有个小伙子连忙跑过来扶我，还帮我捡了手机。|Yǒu ge xiǎohuǒzi liánmáng pǎo guòlai fú wǒ, hái bāng wǒ jiǎn le shǒujī.|Ada pemuda yang buru-buru datang memapah saya dan memungutkan ponsel saya.
A|手机没坏吧？|Shǒujī méi huài ba?|Ponselnya tidak rusak, kan?
B|摔碎了！眼镜也被人踩坏了。|Shuāisuì le! Yǎnjìng yě bèi rén cǎihuài le.|Pecah! Kacamatanya juga terinjak orang.
A|你真可怜！下次走慢一点儿，尽量绕开那条路。|Nǐ zhēn kělián! Xià cì zǒu màn yìdiǎnr, jǐnliàng ràokāi nà tiáo lù.|Kasihan! Lain kali jalan pelan-pelan, sebisa mungkin hindari jalan itu.
B|是啊，这几天我干脆坐地铁上班。|Shì a, zhè jǐ tiān wǒ gāncuì zuò dìtiě shàng bān.|Iya, beberapa hari ini saya sekalian naik kereta bawah tanah ke kantor.` }
    ],
    reading: { title: '公园里的一分钟', id: 'Satu menit di taman', lines: `
星期天下午，公园里很热闹，有的人散步，有的人放松地聊天。|Xīngqītiān xiàwǔ, gōngyuán li hěn rènao, yǒude rén sàn bù, yǒude rén fàngsōng de liáo tiān.|Minggu sore taman ramai, ada yang berjalan-jalan, ada yang mengobrol santai.
忽然，一个小男孩儿大声喊：“我的球！”|Hūrán, yí ge xiǎo nánháir dàshēng hǎn: "Wǒ de qiú!"|Tiba-tiba seorang anak laki-laki berteriak keras: “Bolaku!”
球从草地上滚下来，一直滚到了路中间。|Qiú cóng cǎodì shang gǔn xiàlai, yìzhí gǔndào le lù zhōngjiān.|Bolanya menggelinding dari rumput sampai ke tengah jalan.
男孩儿急忙跑过去捡，没看见后面来了一辆自行车。|Nánháir jímáng pǎo guòqu jiǎn, méi kànjiàn hòumiàn lái le yí liàng zìxíngchē.|Anak itu tergesa-gesa lari memungutnya, tidak melihat ada sepeda datang dari belakang.
骑车的姑娘来不及停，马上就要撞到他了。|Qí chē de gūniang láibují tíng, mǎshàng jiù yào zhuàngdào tā le.|Gadis yang bersepeda tidak sempat berhenti, hampir saja menabraknya.
这时，一位老人抓住男孩儿的手，把他拉了回来。|Zhè shí, yí wèi lǎorén zhuāzhù nánháir de shǒu, bǎ tā lā le huílai.|Saat itu seorang kakek menangkap tangan anak itu dan menariknya kembali.
姑娘为了不碰到他们，从旁边绕了过去，结果自己摔倒了。|Gūniang wèile bú pèngdào tāmen, cóng pángbiān rào le guòqu, jiéguǒ zìjǐ shuāidǎo le.|Supaya tidak menyenggol mereka, gadis itu memutar dari samping, akibatnya dia sendiri jatuh.
男孩儿的妈妈连忙扶起姑娘，递给她一瓶水，说：“太感谢你了！”|Nánháir de māma liánmáng fúqǐ gūniang, dìgěi tā yì píng shuǐ, shuō: "Tài gǎnxiè nǐ le!"|Ibu anak itu buru-buru membantu gadis itu berdiri, memberinya sebotol air, dan berkata: “Terima kasih banyak!”
男孩儿悄悄地走到姑娘旁边，把自己最爱吃的巧克力送给了她。|Nánháir qiāoqiāo de zǒudào gūniang pángbiān, bǎ zìjǐ zuì ài chī de qiǎokèlì sònggěi le tā.|Anak itu diam-diam mendekati gadis itu dan memberikan cokelat kesukaannya.`,
      qs: [
        ['男孩儿为什么跑到路中间？', '去捡球', '去骑车', '去找妈妈', '去买巧克力', 'Teks: 球…滚到了路中间。男孩儿急忙跑过去捡.'],
        ['谁把男孩儿拉了回来？', '一位老人', '他的妈妈', '骑车的姑娘', '警察', 'Teks: 一位老人抓住男孩儿的手，把他拉了回来.'],
        ['姑娘为什么摔倒了？', '为了不碰到他们', '路太滑', '男孩儿踩了她', '自行车坏了', 'Teks: 姑娘为了不碰到他们，从旁边绕了过去，结果自己摔倒了.'],
        ['最后男孩儿做了什么？', '送给姑娘巧克力', '哭了', '拿着球走了', '递给姑娘一瓶水', 'Teks: 把自己最爱吃的巧克力送给了她. Air diberikan oleh ibunya.']
      ] },
    note: `<p>Untuk melindungi penolong, Kitab Undang-Undang Hukum Perdata Tiongkok (berlaku sejak <b>1 Januari 2021</b>) menetapkan bahwa orang yang menolong secara sukarela dalam keadaan darurat tidak menanggung ganti rugi perdata. Pasal ini sering disebut <b>好人条款</b> (hǎorén tiáokuǎn, “pasal orang baik”).</p>
<p><b>碰 vs 撞:</b> 碰 = tersentuh pelan, 撞 = menabrak keras. <b>碰到</b> juga berarti “kebetulan bertemu”: 我在路上碰到了老同学. Hati-hati dengan <b>滚！</b>: sebagai perintah artinya “enyah!”, sangat kasar.</p>`
  }
];
