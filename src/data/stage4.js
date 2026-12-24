/* Tahap 4 — Menengah: the new words of HSK 4 (2.0), in lessons of about 25 words. Lessons 4-1 … 4-8.
   Besides grammar and a dialogue, every lesson has a short text (reading) with questions in Chinese, as in the real exam:
   reading: { title, lines: `中文|pinyin|arti`, qs: [[question, right answer, three wrong answers, why (Indonesian)], …] } */
const S4 = [
  {
    id: '4-1', title: 'Kesan pertama dan sifat orang', zh: '你对他的印象怎么样？',
    goals: ['Menggambarkan sifat, kelebihan dan kekurangan', 'Menyampaikan kesan tentang seseorang', 'Memakai 从来不/没, 不仅 dan 挺…的'],
    words: `
性格|xìnggé|sifat, karakter|4
印象|yìnxiàng|kesan|4
样子|yàngzi|rupa, penampilan|4
帅|shuài|ganteng|4|😎
活泼|huópo|lincah, ceria|4
幽默|yōumò|humoris|4|😄
诚实|chéngshí|jujur|4
礼貌|lǐmào|sopan; kesopanan|4
态度|tàidu|sikap|4
耐心|nàixīn|sabar; kesabaran|4
脾气|píqi|temperamen, perangai|4|😤
害羞|hàixiū|malu, pemalu|4|😳
冷静|lěngjìng|tenang, berkepala dingin|4
自信|zìxìn|percaya diri|4
优点|yōudiǎn|kelebihan|4
缺点|quēdiǎn|kelemahan, kekurangan|4
优秀|yōuxiù|unggul, sangat baik|4|🏅
骄傲|jiāo'ào|sombong; bangga|4
粗心|cūxīn|ceroboh|4
马虎|mǎhu|asal-asalan, tidak teliti|4
仔细|zǐxì|teliti|4|🔍
懒|lǎn|malas|4|🦥
笨|bèn|bodoh, kikuk|4
挺|tǐng|lumayan, cukup (percakapan)|4
不仅|bùjǐn|tidak hanya|4
从来|cónglái|dari dulu, sama sekali (biasanya + 不/没)|4`,
    grammar: [
      { t: 'Tidak pernah: 从来不 / 从来没', zh: '从来不 · 从来没', p: '<span class="pattern">从来不 + kata kerja</span> = tidak pernah (kebiasaan). <span class="pattern">从来没 + kata kerja + 过</span> = belum pernah (pengalaman).',
        ex: `他工作很仔细，从来不马虎。|Tā gōngzuò hěn zǐxì, cónglái bù mǎhu.|Dia bekerja dengan teliti, tidak pernah asal-asalan.
她脾气很好，从来不生气。|Tā píqi hěn hǎo, cónglái bù shēng qì.|Perangainya baik, dia tidak pernah marah.
我从来没见过这么诚实的人。|Wǒ cónglái méi jiàn guo zhème chéngshí de rén.|Saya belum pernah bertemu orang sejujur ini.` },
      { t: 'Tidak hanya …, tetapi juga …: 不仅 … 而且/也 …', zh: '不仅……而且/也……', p: 'Artinya sama dengan 不但…而且…. Jika subjek kedua kalimat sama, 不仅 diletakkan <i>setelah</i> subjek.',
        ex: `他不仅很帅，而且很幽默。|Tā bùjǐn hěn shuài, érqiě hěn yōumò.|Dia tidak hanya ganteng, tetapi juga humoris.
李月不仅性格活泼，对人也很有礼貌。|Lǐ Yuè bùjǐn xìnggé huópo, duì rén yě hěn yǒu lǐmào.|Li Yue tidak hanya ceria, dia juga sopan kepada orang.` },
      { t: 'Lumayan …: 挺 … 的', zh: '挺……的', p: '<span class="pattern">挺 + kata sifat + 的</span>. Gaya lisan yang sangat umum; lebih lembut daripada 很 atau 非常.',
        ex: `你弟弟挺害羞的。|Nǐ dìdi tǐng hàixiū de.|Adikmu lumayan pemalu.
新老师挺有耐心的。|Xīn lǎoshī tǐng yǒu nàixīn de.|Guru baru itu cukup sabar.
你今天的样子挺好看的。|Nǐ jīntiān de yàngzi tǐng hǎokàn de.|Penampilanmu hari ini bagus juga.` },
      { t: 'Kesan: A 给 B 的印象 / B 对 A 的印象', zh: '给……的印象', p: 'Bandingkan arahnya: <b>他给我的印象</b> = kesan yang dia berikan kepada saya; <b>我对他的印象</b> = kesan saya terhadap dia. Kata <b>态度</b> juga memakai 对: 对人的态度.',
        ex: `他给我的印象非常好。|Tā gěi wǒ de yìnxiàng fēicháng hǎo.|Kesan yang dia berikan kepada saya sangat baik.
你对新同事的印象怎么样？|Nǐ duì xīn tóngshì de yìnxiàng zěnmeyàng?|Bagaimana kesanmu tentang rekan kerja baru itu?
他对学习的态度很认真。|Tā duì xuéxí de tàidu hěn rènzhēn.|Sikapnya terhadap pelajaran sangat serius.` }
    ],
    dialogs: [
      { title: 'Rekan kerja baru', lines: `
A|你见过新来的同事了吗？|Nǐ jiàn guo xīn lái de tóngshì le ma?|Kamu sudah bertemu rekan kerja yang baru?
B|见过了。他不仅很帅，说话也挺幽默的。|Jiàn guo le. Tā bùjǐn hěn shuài, shuō huà yě tǐng yōumò de.|Sudah. Dia tidak hanya ganteng, bicaranya juga lucu.
A|我觉得他有点儿骄傲，从来不跟我们一起吃饭。|Wǒ juéde tā yǒudiǎnr jiāo'ào, cónglái bù gēn wǒmen yìqǐ chī fàn.|Menurutku dia agak sombong, tidak pernah makan bersama kita.
B|他不是骄傲，是害羞。其实他对人很有礼貌。|Tā bú shì jiāo'ào, shì hàixiū. Qíshí tā duì rén hěn yǒu lǐmào.|Dia bukan sombong, tapi pemalu. Sebenarnya dia sopan kepada orang.
A|是吗？那他工作怎么样？|Shì ma? Nà tā gōngzuò zěnmeyàng?|Oh ya? Lalu pekerjaannya bagaimana?
B|很优秀！遇到问题很冷静，做事也很仔细。|Hěn yōuxiù! Yùdào wèntí hěn lěngjìng, zuò shì yě hěn zǐxì.|Sangat baik! Dia tenang saat ada masalah, dan teliti bekerja.
A|看来第一印象不一定对。|Kànlái dì yī yìnxiàng bù yídìng duì.|Rupanya kesan pertama belum tentu benar.` }
    ],
    reading: { title: '我和姐姐', id: 'Saya dan kakak', lines: `
我和姐姐的性格很不一样。|Wǒ hé jiějie de xìnggé hěn bù yíyàng.|Sifat saya dan kakak sangat berbeda.
姐姐很活泼，也很自信，跟谁都能聊天。|Jiějie hěn huópo, yě hěn zìxìn, gēn shéi dōu néng liáo tiān.|Kakak ceria dan percaya diri, bisa mengobrol dengan siapa saja.
我呢，有点儿害羞，见到新朋友常常不知道说什么。|Wǒ ne, yǒudiǎnr hàixiū, jiàndào xīn péngyou chángcháng bù zhīdào shuō shénme.|Kalau saya agak pemalu; bertemu teman baru sering tidak tahu mau bicara apa.
我们都有缺点：姐姐做事很粗心，我有点儿懒。|Wǒmen dōu yǒu quēdiǎn: jiějie zuò shì hěn cūxīn, wǒ yǒudiǎnr lǎn.|Kami berdua punya kelemahan: kakak ceroboh, saya agak malas.
小时候，我学得慢，觉得自己很笨。|Xiǎoshíhou, wǒ xué de màn, juéde zìjǐ hěn bèn.|Waktu kecil saya belajar dengan lambat dan merasa diri saya bodoh.
姐姐告诉我：“你不笨，你的优点是认真。”|Jiějie gàosu wǒ: "Nǐ bú bèn, nǐ de yōudiǎn shì rènzhēn."|Kakak berkata: “Kamu tidak bodoh, kelebihanmu adalah kesungguhanmu.”
从那以后，我也慢慢自信了。|Cóng nà yǐhòu, wǒ yě mànmàn zìxìn le.|Sejak itu saya pun perlahan-lahan menjadi percaya diri.`,
      qs: [
        ['姐姐的性格怎么样？', '活泼、自信', '害羞、冷静', '骄傲、马虎', '安静、耐心', 'Teks: 姐姐很活泼，也很自信.'],
        ['姐姐的缺点是什么？', '粗心', '懒', '害羞', '脾气不好', 'Teks: 姐姐做事很粗心. Yang malas (懒) adalah “saya”.'],
        ['“我”为什么慢慢自信了？', '因为姐姐说了我的优点', '因为我学得很快', '因为我不懒了', '因为我有很多新朋友', 'Kakak menyebut kelebihannya: 你的优点是认真.']
      ] },
    note: `<p><b>骄傲</b> punya dua sisi: sombong (他很骄傲) atau bangga (我为你骄傲 = saya bangga padamu). Lihat konteksnya.</p>
<p><b>粗心 vs 马虎:</b> keduanya “tidak teliti”; 粗心 lebih ke sifat ceroboh, 马虎 ke cara kerja yang asal-asalan. Lawannya <b>仔细</b>. Sebutan 笨 cukup kasar, jadi jangan dipakai untuk orang lain. <b>看来</b> (kànlái) = “rupanya, kelihatannya”.</p>`
  },
  {
    id: '4-2', title: 'Teman sejati', zh: '你应该向他道歉',
    goals: ['Bicara tentang persahabatan dan salah paham', 'Meminta maaf, mengundang dan menolak', 'Memakai 差不多, 正好, 尽管 dan 却'],
    words: `
友好|yǒuhǎo|ramah, bersahabat|4
友谊|yǒuyì|persahabatan|4|🤝
咱们|zánmen|kita (termasuk lawan bicara)|4
俩|liǎ|berdua; dua orang (percakapan)|4|👫
联系|liánxì|menghubungi; hubungan|4|📲
熟悉|shúxī|akrab, kenal baik|4
互相|hùxiāng|saling|4
理解|lǐjiě|memahami|4
真正|zhēnzhèng|sejati, sungguhan|4
聚会|jùhuì|acara kumpul, pesta|4|🥳
陪|péi|menemani|4
开玩笑|kāi wánxiào|bercanda|4|😜
误会|wùhuì|salah paham|4
原谅|yuánliàng|memaafkan|4
道歉|dào qiàn|minta maaf|4|🙇
抱歉|bàoqiàn|merasa bersalah, menyesal|4
打招呼|dǎ zhāohu|menyapa|4
邀请|yāoqǐng|mengundang|4|💌
拒绝|jùjué|menolak|4
尊重|zūnzhòng|menghormati|4
同情|tóngqíng|bersimpati, kasihan|4
正好|zhènghǎo|pas; kebetulan|4
差不多|chàbuduō|hampir sama; kurang lebih|4
尽管|jǐnguǎn|meskipun|4
却|què|namun (setelah subjek)|4`,
    grammar: [
      { t: 'Hampir (sama): 差不多', zh: '差不多', p: 'Sebagai kata sifat: “hampir sama”. Sebelum angka atau kata kerja: “hampir, kurang lebih”.',
        ex: `我们俩的性格差不多。|Wǒmen liǎ de xìnggé chàbuduō.|Sifat kami berdua hampir sama.
我们认识差不多十年了。|Wǒmen rènshi chàbuduō shí nián le.|Kami sudah saling kenal kurang lebih sepuluh tahun.
她差不多每天都跟我联系。|Tā chàbuduō měi tiān dōu gēn wǒ liánxì.|Dia hampir setiap hari menghubungi saya.` },
      { t: 'Pas, kebetulan: 正好', zh: '正好', p: 'Waktu, ukuran atau keadaan yang pas. Bisa menjadi kata sifat (来得正好) atau kata keterangan (我正好也想去).',
        ex: `你来得正好，咱们一起去聚会吧。|Nǐ lái de zhènghǎo, zánmen yìqǐ qù jùhuì ba.|Kamu datang di saat yang pas, ayo kita ke acara kumpul bersama.
我正好也想去，我陪你吧。|Wǒ zhènghǎo yě xiǎng qù, wǒ péi nǐ ba.|Kebetulan saya juga mau ke sana, saya temani ya.` },
      { t: 'Meskipun …, tetap …: 尽管 … 但是/还是/却 …', zh: '尽管……但是……', p: 'Mirip 虽然, tetapi lebih tegas. Anak kalimat kedua hampir selalu punya 但是, 还是 atau 却.',
        ex: `尽管他已经道歉了，但是她还是很生气。|Jǐnguǎn tā yǐjīng dào qiàn le, dànshì tā háishi hěn shēng qì.|Meskipun dia sudah minta maaf, dia (perempuan) tetap marah.
尽管我们很少见面，友谊却没有变。|Jǐnguǎn wǒmen hěn shǎo jiàn miàn, yǒuyì què méiyǒu biàn.|Meskipun jarang bertemu, persahabatan kami tidak berubah.` },
      { t: 'Namun: 却', zh: '却', p: 'Arti “tetapi”, dengan nada di luar dugaan. Posisinya <b>setelah subjek</b>, sebelum kata kerja: 他<b>却</b>拒绝了, bukan 却他拒绝了. Boleh digabung dengan 但是.',
        ex: `我跟他打招呼，他却没看见我。|Wǒ gēn tā dǎ zhāohu, tā què méi kànjiàn wǒ.|Saya menyapanya, tetapi dia tidak melihat saya.
我邀请了他，他却拒绝了。|Wǒ yāoqǐng le tā, tā què jùjué le.|Saya mengundangnya, tetapi dia menolak.` }
    ],
    dialogs: [
      { title: 'Salah paham', lines: `
A|小明怎么没来聚会？你没邀请他吗？|Xiǎomíng zěnme méi lái jùhuì? Nǐ méi yāoqǐng tā ma?|Kenapa Xiaoming tidak datang ke acara? Kamu tidak mengundangnya?
B|邀请了，他却拒绝了。我们俩昨天有点儿误会。|Yāoqǐng le, tā què jùjué le. Wǒmen liǎ zuótiān yǒudiǎnr wùhuì.|Sudah, tetapi dia menolak. Kami berdua kemarin agak salah paham.
A|怎么了？|Zěnme le?|Ada apa?
B|我跟他开玩笑，说他太胖了，他真的生气了。|Wǒ gēn tā kāi wánxiào, shuō tā tài pàng le, tā zhēn de shēng qì le.|Saya bercanda bilang dia terlalu gemuk, dan dia benar-benar marah.
A|那你应该向他道歉。|Nà nǐ yīnggāi xiàng tā dào qiàn.|Kalau begitu kamu harus minta maaf kepadanya.
B|我觉得很抱歉，但是他不接我的电话。|Wǒ juéde hěn bàoqiàn, dànshì tā bù jiē wǒ de diànhuà.|Saya merasa bersalah, tetapi dia tidak mengangkat telepon saya.
A|我正好要去找他，咱们一起去吧。他一定会原谅你的。|Wǒ zhènghǎo yào qù zhǎo tā, zánmen yìqǐ qù ba. Tā yídìng huì yuánliàng nǐ de.|Kebetulan saya mau menemuinya, ayo kita pergi bersama. Dia pasti memaafkanmu.` }
    ],
    reading: { title: '真正的朋友', id: 'Teman sejati', lines: `
我和安迪是在大学认识的，到现在差不多十年了。|Wǒ hé Āndí shì zài dàxué rènshi de, dào xiànzài chàbuduō shí nián le.|Saya dan Andi berkenalan di universitas, sampai sekarang kurang lebih sepuluh tahun.
开始的时候我们不太熟悉，见面只打个招呼。|Kāishǐ de shíhou wǒmen bú tài shúxī, jiàn miàn zhǐ dǎ ge zhāohu.|Awalnya kami tidak begitu akrab, bertemu hanya saling menyapa.
有一次我病了，他每天来医院陪我，对我非常友好。|Yǒu yí cì wǒ bìng le, tā měi tiān lái yīyuàn péi wǒ, duì wǒ fēicháng yǒuhǎo.|Suatu kali saya sakit, dia setiap hari datang ke rumah sakit menemani saya, sangat baik kepada saya.
他说他不是同情我，是真的关心我。|Tā shuō tā bú shì tóngqíng wǒ, shì zhēn de guānxīn wǒ.|Katanya dia bukan kasihan kepada saya, tetapi sungguh peduli.
我觉得真正的友谊需要互相理解、互相尊重。|Wǒ juéde zhēnzhèng de yǒuyì xūyào hùxiāng lǐjiě, hùxiāng zūnzhòng.|Menurut saya persahabatan sejati memerlukan saling memahami dan saling menghormati.
尽管现在我们不在一个城市，却经常联系。|Jǐnguǎn xiànzài wǒmen bú zài yí ge chéngshì, què jīngcháng liánxì.|Meskipun sekarang kami tidak di kota yang sama, kami sering saling menghubungi.`,
      qs: [
        ['他们是什么时候认识的？', '上大学的时候', '工作以后', '生病的时候', '上小学的时候', 'Teks: 我和安迪是在大学认识的.'],
        ['安迪为什么每天去医院？', '去陪生病的朋友', '因为他病了', '因为他在医院工作', '因为他住在医院旁边', 'Teks: 我病了，他每天来医院陪我.'],
        ['“我”觉得真正的友谊需要什么？', '互相理解和尊重', '每天见面', '住在一个城市', '经常开玩笑', 'Teks: 真正的友谊需要互相理解、互相尊重.']
      ] },
    note: `<p><b>咱们 vs 我们:</b> 咱们 selalu mengajak lawan bicara ikut serta (咱们走吧 = ayo kita pergi). 我们 bisa “kita” atau “kami”.</p>
<p><b>对不起, 抱歉, 道歉:</b> 对不起 diucapkan langsung; 抱歉 lebih sopan (很抱歉，我来晚了); <b>道歉</b> adalah kata kerja “meminta maaf” dan memakai 向: 向他道歉. <b>俩</b> sudah berarti 两个, jadi tidak diikuti 个: 我们俩.</p>`
  },
  {
    id: '4-3', title: 'Cinta dan keluarga', zh: '祝你们生活幸福！',
    goals: ['Bicara tentang cinta, pernikahan dan keluarga', 'Membedakan 刚 dan 刚才', 'Memakai 即使…也, kata kerja + 上, dan 成为'],
    words: `
爱情|àiqíng|cinta (asmara)|4|💕
感情|gǎnqíng|perasaan, ikatan batin|4
约会|yuēhuì|kencan; janji temu|4|🌹
浪漫|làngmàn|romantis|4
幸福|xìngfú|bahagia; kebahagiaan|4|🥰
羡慕|xiànmù|kagum bercampur iri|4
感动|gǎndòng|terharu; mengharukan|4|🥹
祝贺|zhùhè|memberi selamat|4|🎊
父亲|fùqīn|ayah (resmi)|4
母亲|mǔqīn|ibu (resmi)|4
孙子|sūnzi|cucu laki-laki|4
亲戚|qīnqi|kerabat, saudara|4
儿童|értóng|anak-anak|4|🧒
年龄|niánlíng|usia|4
性别|xìngbié|jenis kelamin|4|🚻
出生|chūshēng|lahir|4|👶
抱|bào|memeluk, menggendong|4|🤱
生活|shēnghuó|kehidupan; hidup|4
生命|shēngmìng|nyawa, hayat|4
共同|gòngtóng|bersama-sama; yang sama|4
成为|chéngwéi|menjadi|4
刚|gāng|baru saja|4
即使|jíshǐ|sekalipun|4
愉快|yúkuài|senang, menyenangkan|4`,
    grammar: [
      { t: 'Baru saja: 刚 dan tadi: 刚才', zh: '刚 · 刚才', p: '<b>刚</b> adalah kata keterangan, tepat sebelum kata kerja, dan “baru saja” bisa berarti beberapa hari atau bulan. <b>刚才</b> adalah kata waktu “tadi”, bisa di awal kalimat.',
        ex: `我刚到家。|Wǒ gāng dào jiā.|Saya baru saja sampai di rumah.
他们的孩子刚出生三天。|Tāmen de háizi gāng chūshēng sān tiān.|Anak mereka baru lahir tiga hari.
刚才谁给你打电话了？|Gāngcái shéi gěi nǐ dǎ diànhuà le?|Tadi siapa yang meneleponmu?` },
      { t: 'Sekalipun …, tetap …: 即使 … 也 …', zh: '即使……也……', p: 'Pengandaian yang belum tentu terjadi. Bandingkan: 虽然/尽管 dipakai untuk hal yang memang nyata.',
        ex: `即使工作很忙，他也会陪母亲吃晚饭。|Jíshǐ gōngzuò hěn máng, tā yě huì péi mǔqīn chī wǎnfàn.|Sekalipun pekerjaannya sibuk, dia tetap menemani ibunya makan malam.
即使年龄不同，我们也能成为好朋友。|Jíshǐ niánlíng bù tóng, wǒmen yě néng chéngwéi hǎo péngyou.|Sekalipun beda usia, kita tetap bisa menjadi teman baik.` },
      { t: 'Mulai (suka, cinta): kata kerja + 上', zh: '爱上 · 喜欢上', p: '<b>上</b> setelah 爱 atau 喜欢 berarti perasaan itu mulai muncul dan berlanjut. Pada <b>写上</b>, 上 berarti “membubuhkan, mencantumkan”.',
        ex: `他们第一次见面，他就爱上了她。|Tāmen dì yī cì jiàn miàn, tā jiù àishàng le tā.|Pada pertemuan pertama mereka, dia langsung jatuh cinta kepadanya.
来北京以后，我喜欢上了中国菜。|Lái Běijīng yǐhòu, wǒ xǐhuan shàng le Zhōngguó cài.|Setelah datang ke Beijing, saya jadi suka masakan Tiongkok.
请在这儿写上你的年龄和性别。|Qǐng zài zhèr xiěshàng nǐ de niánlíng hé xìngbié.|Tolong tuliskan usia dan jenis kelaminmu di sini.` },
      { t: 'Menjadi: 成为', zh: '成为', p: '<span class="pattern">成为 + kata benda</span>. Untuk kata sifat jangan pakai 成为, pakai 变 (天气变冷了).',
        ex: `她想成为一个儿童医生。|Tā xiǎng chéngwéi yí ge értóng yīshēng.|Dia ingin menjadi dokter anak.
孩子成为了他们生命中最重要的人。|Háizi chéngwéi le tāmen shēngmìng zhōng zuì zhòngyào de rén.|Anak itu menjadi orang terpenting dalam hidup mereka.` }
    ],
    dialogs: [
      { title: 'Kencan pertama', lines: `
A|祝贺你们！听说你们要结婚了。|Zhùhè nǐmen! Tīngshuō nǐmen yào jié hūn le.|Selamat! Kudengar kalian akan menikah.
B|谢谢！我们是在朋友的聚会上认识的。|Xièxie! Wǒmen shì zài péngyou de jùhuì shang rènshi de.|Terima kasih! Kami berkenalan di acara kumpul teman.
A|第一次约会浪漫吗？|Dì yī cì yuēhuì làngmàn ma?|Kencan pertamanya romantis?
B|不浪漫，那天下大雨，公园里一个人也没有。|Bú làngmàn, nà tiān xià dàyǔ, gōngyuán li yí ge rén yě méiyǒu.|Tidak, hari itu hujan deras, di taman tidak ada seorang pun.
A|那你们怎么办？|Nà nǐmen zěnme bàn?|Lalu bagaimana?
B|他带我去他父亲的饭店，给我做了一碗面条。我很感动。|Tā dài wǒ qù tā fùqīn de fàndiàn, gěi wǒ zuò le yì wǎn miàntiáo. Wǒ hěn gǎndòng.|Dia mengajak saya ke restoran ayahnya dan memasakkan semangkuk mi. Saya terharu.
A|真让人羡慕！祝你们生活幸福！|Zhēn ràng rén xiànmù! Zhù nǐmen shēnghuó xìngfú!|Bikin iri! Semoga hidup kalian bahagia!` }
    ],
    reading: { title: '爷爷和奶奶', id: 'Kakek dan nenek', lines: `
我爷爷和奶奶结婚已经五十年了，感情一直很好。|Wǒ yéye hé nǎinai jié hūn yǐjīng wǔshí nián le, gǎnqíng yìzhí hěn hǎo.|Kakek dan nenek saya sudah menikah lima puluh tahun, hubungan mereka selalu baik.
年轻的时候，他们的生活很简单，爷爷也不会说浪漫的话。|Niánqīng de shíhou, tāmen de shēnghuó hěn jiǎndān, yéye yě bú huì shuō làngmàn de huà.|Waktu muda hidup mereka sederhana, dan kakek tidak pandai berkata romantis.
但是即使很忙，他也每天早上给奶奶做早饭。|Dànshì jíshǐ hěn máng, tā yě měi tiān zǎoshang gěi nǎinai zuò zǎofàn.|Tetapi sekalipun sibuk, setiap pagi dia membuatkan sarapan untuk nenek.
奶奶说，爱情就是两个人共同生活，互相照顾。|Nǎinai shuō, àiqíng jiù shì liǎng ge rén gòngtóng shēnghuó, hùxiāng zhàogù.|Kata nenek, cinta adalah dua orang yang hidup bersama dan saling merawat.
去年，他们的孙子出生了，爷爷每天都要抱抱他。|Qùnián, tāmen de sūnzi chūshēng le, yéye měi tiān dōu yào bàobao tā.|Tahun lalu cucu mereka lahir, dan setiap hari kakek ingin menggendongnya.
周末亲戚们来吃饭，大家一起聊天，非常愉快。|Zhōumò qīnqimen lái chī fàn, dàjiā yìqǐ liáo tiān, fēicháng yúkuài.|Akhir pekan para kerabat datang makan, semua mengobrol bersama dengan gembira.`,
      qs: [
        ['爷爷每天早上做什么？', '给奶奶做早饭', '跟亲戚聊天', '去公园约会', '说浪漫的话', 'Teks: 他也每天早上给奶奶做早饭.'],
        ['奶奶觉得爱情是什么？', '共同生活、互相照顾', '每个周末约会', '说很多浪漫的话', '生活很简单', 'Teks: 爱情就是两个人共同生活，互相照顾.'],
        ['周末谁来吃饭？', '亲戚们', '同事们', '邻居们', '老师们', 'Teks: 周末亲戚们来吃饭.']
      ] },
    note: `<p><b>父亲 / 母亲</b> dipakai dalam tulisan dan pembicaraan resmi; memanggil langsung tetap 爸爸 / 妈妈. Di formulir kamu akan melihat <b>姓名, 性别, 年龄</b> (nama, jenis kelamin, usia).</p>
<p><b>羡慕</b> bernada positif: “saya kagum dan ingin seperti itu”. Iri yang negatif memakai kata lain (嫉妒 jídù). <b>生活 vs 生命:</b> 生活 = kehidupan sehari-hari, 生命 = nyawa.</p>`
  },
  {
    id: '4-4', title: 'Melamar pekerjaan', zh: '我来应聘',
    goals: ['Memahami lowongan dan wawancara kerja', 'Menyebut pengalaman, kemampuan dan syarat', 'Memakai 首先…其次, 负责, dan membedakan 符合/合格'],
    words: `
招聘|zhāopìn|merekrut; lowongan kerja|4
应聘|yìngpìn|melamar kerja|4
专业|zhuānyè|jurusan; profesional|4|🎓
专门|zhuānmén|khusus|4
能力|nénglì|kemampuan|4
经验|jīngyàn|pengalaman (keahlian)|4
条件|tiáojiàn|syarat, kondisi|4
符合|fúhé|sesuai dengan, memenuhi|4
合格|hégé|memenuhi standar, lulus uji|4
材料|cáiliào|bahan; berkas|4|📄
表格|biǎogé|formulir, tabel|4|📋
复印|fùyìn|memfotokopi|4
打印|dǎyìn|mencetak (dokumen)|4|🖨️
传真|chuánzhēn|faks|4|📠
职业|zhíyè|profesi|4|💼
工资|gōngzī|gaji|4|💵
收入|shōurù|pendapatan|4
奖金|jiǎngjīn|bonus, hadiah uang|4|💰
竞争|jìngzhēng|bersaing; persaingan|4
信心|xìnxīn|keyakinan, kepercayaan diri|4
负责|fùzé|bertanggung jawab atas|4
提供|tígōng|menyediakan|4
通知|tōngzhī|memberi tahu; pemberitahuan|4|🔔
首先|shǒuxiān|pertama-tama|4
其次|qícì|kedua, berikutnya|4`,
    grammar: [
      { t: 'Pertama …, kedua …: 首先 … 其次 …', zh: '首先……其次……', p: 'Mengurutkan alasan atau hal menurut pentingnya. Lebih resmi daripada 先…然后…, yang mengurutkan waktu.',
        ex: `首先，你要有经验；其次，你要会说汉语。|Shǒuxiān, nǐ yào yǒu jīngyàn; qícì, nǐ yào huì shuō Hànyǔ.|Pertama, kamu harus berpengalaman; kedua, kamu harus bisa bahasa Mandarin.
我们首先看能力，其次看专业。|Wǒmen shǒuxiān kàn nénglì, qícì kàn zhuānyè.|Kami pertama-tama melihat kemampuan, lalu jurusan.` },
      { t: 'Bertanggung jawab: 负责 + kata kerja; 对 … 负责', zh: '负责', p: '<span class="pattern">负责 + kata kerja</span> = bertugas melakukan …. <span class="pattern">对 + orang/hal + 负责</span> = bertanggung jawab terhadap ….',
        ex: `她专门负责招聘。|Tā zhuānmén fùzé zhāopìn.|Dia khusus menangani perekrutan.
他负责打印和复印材料。|Tā fùzé dǎyìn hé fùyìn cáiliào.|Dia bertugas mencetak dan memfotokopi berkas.
你要对自己的工作负责。|Nǐ yào duì zìjǐ de gōngzuò fùzé.|Kamu harus bertanggung jawab atas pekerjaanmu sendiri.` },
      { t: 'Memenuhi syarat: 符合 vs 合格', zh: '符合 · 合格', p: '<b>符合</b> selalu diikuti objek (条件, 要求). <b>合格</b> adalah kata sifat dan tidak punya objek.',
        ex: `你的条件符合公司的要求。|Nǐ de tiáojiàn fúhé gōngsī de yāoqiú.|Kualifikasimu sesuai dengan persyaratan perusahaan.
他的普通话考试合格了。|Tā de pǔtōnghuà kǎoshì hégé le.|Ujian bahasa Mandarin standarnya lulus.` },
      { t: 'Punya keyakinan: 对 … 有信心', zh: '对……有信心', p: 'Pola 对 … 有 … juga dipakai untuk 有经验, 有兴趣, 有要求.',
        ex: `我对自己很有信心。|Wǒ duì zìjǐ hěn yǒu xìnxīn.|Saya sangat percaya pada diri sendiri.
你对收入有什么要求？|Nǐ duì shōurù yǒu shénme yāoqiú?|Apa permintaanmu soal pendapatan?` }
    ],
    dialogs: [
      { title: 'Wawancara kerja', lines: `
A|你好，请介绍一下自己。|Nǐ hǎo, qǐng jièshào yíxià zìjǐ.|Halo, silakan perkenalkan diri.
B|您好！我叫安迪，我来应聘这个工作。|Nín hǎo! Wǒ jiào Āndí, wǒ lái yìngpìn zhège gōngzuò.|Halo! Nama saya Andi, saya datang melamar pekerjaan ini.
A|你的专业是什么？有工作经验吗？|Nǐ de zhuānyè shì shénme? Yǒu gōngzuò jīngyàn ma?|Apa jurusanmu? Ada pengalaman kerja?
B|我的专业是汉语。我在一家公司工作过两年，专门负责跟客人联系。|Wǒ de zhuānyè shì Hànyǔ. Wǒ zài yì jiā gōngsī gōngzuò guo liǎng nián, zhuānmén fùzé gēn kèrén liánxì.|Jurusan saya bahasa Mandarin. Saya pernah bekerja dua tahun di sebuah perusahaan, khusus menangani hubungan dengan tamu.
A|很好，你的条件符合我们的要求。你为什么想来这儿？|Hěn hǎo, nǐ de tiáojiàn fúhé wǒmen de yāoqiú. Nǐ wèi shénme xiǎng lái zhèr?|Bagus, kualifikasimu sesuai dengan persyaratan kami. Mengapa kamu ingin ke sini?
B|首先我想提高自己的能力，其次才是收入。|Shǒuxiān wǒ xiǎng tígāo zìjǐ de nénglì, qícì cái shì shōurù.|Pertama saya ingin meningkatkan kemampuan, baru setelah itu pendapatan.
A|好，请填一下这张表格。我们下个星期通知你。|Hǎo, qǐng tián yíxià zhè zhāng biǎogé. Wǒmen xià ge xīngqī tōngzhī nǐ.|Baik, tolong isi formulir ini. Kami akan memberi tahu minggu depan.` }
    ],
    reading: { title: '招聘通知', id: 'Pengumuman lowongan', lines: `
我们公司现在招聘两位新同事。|Wǒmen gōngsī xiànzài zhāopìn liǎng wèi xīn tóngshì.|Perusahaan kami sedang merekrut dua rekan kerja baru.
应聘的人首先要会说汉语和英语，其次要会用电脑。|Yìngpìn de rén shǒuxiān yào huì shuō Hànyǔ hé Yīngyǔ, qícì yào huì yòng diànnǎo.|Pelamar pertama-tama harus bisa bahasa Mandarin dan Inggris, lalu bisa memakai komputer.
我们提供午饭，工资每个月六千块，年底还有奖金。|Wǒmen tígōng wǔfàn, gōngzī měi ge yuè liùqiān kuài, niándǐ hái yǒu jiǎngjīn.|Kami menyediakan makan siang, gaji enam ribu yuan sebulan, dan ada bonus akhir tahun.
请在星期五以前把材料发传真或者送到公司。|Qǐng zài xīngqīwǔ yǐqián bǎ cáiliào fā chuánzhēn huòzhě sòngdào gōngsī.|Mohon berkas dikirim lewat faks atau diantar ke perusahaan sebelum hari Jumat.
条件合格的人，我们会打电话通知。|Tiáojiàn hégé de rén, wǒmen huì dǎ diànhuà tōngzhī.|Yang memenuhi syarat akan kami beri tahu lewat telepon.
这个职业竞争很大，请对自己有信心！|Zhège zhíyè jìngzhēng hěn dà, qǐng duì zìjǐ yǒu xìnxīn!|Persaingan di profesi ini besar, jadi percayalah pada diri sendiri!`,
      qs: [
        ['应聘的人首先要会什么？', '说汉语和英语', '用电脑', '开车', '做午饭', 'Teks: 首先要会说汉语和英语，其次要会用电脑.'],
        ['公司给大家提供什么？', '午饭', '早饭', '房子', '电脑', 'Teks: 我们提供午饭.'],
        ['公司怎么通知条件合格的人？', '打电话', '发传真', '发电子邮件', '在公司见面', 'Teks: 我们会打电话通知.']
      ] },
    note: `<p><b>工资, 奖金, 收入:</b> 工资 = gaji tetap, 奖金 = bonus, <b>收入</b> = seluruh pendapatan. Mengisi formulir memakai kata kerja <b>填</b> (tián): 填表格.</p>
<p><b>Tips HSK 4:</b> soal menyimak sering bertanya 他们可能在做什么？ Kata seperti 应聘, 专业, 经验 langsung menunjukkan wawancara kerja. <b>传真</b> kini jarang dipakai sehari-hari, tetapi masih muncul di soal ujian.</p>`
  },
  {
    id: '4-5', title: 'Kesibukan di kantor', zh: '我不得不加班',
    goals: ['Bicara tentang tugas, rapat dan lembur', 'Menyatakan siapa yang bertugas dengan 由', 'Memakai 不得不, 并且, serta membedakan 按时/准时'],
    words: `
加班|jiā bān|lembur|4
出差|chū chāi|dinas ke luar kota|4|🧳
压力|yālì|tekanan, stres|4
责任|zérèn|tanggung jawab|4
任务|rènwu|tugas|4
计划|jìhuà|rencana; merencanakan|4|🗓️
安排|ānpái|mengatur, menjadwalkan|4
总结|zǒngjié|merangkum; rangkuman|4
讨论|tǎolùn|berdiskusi|4|💬
意见|yìjiàn|pendapat; keberatan|4
推迟|tuīchí|menunda|4
按时|ànshí|sesuai jadwal|4
准时|zhǔnshí|tepat waktu|4|⏰
顺利|shùnlì|lancar|4
管理|guǎnlǐ|mengelola|4
生意|shēngyi|bisnis, usaha dagang|4
同时|tóngshí|pada saat yang sama|4
并且|bìngqiě|dan juga, serta|4
由|yóu|oleh (pelaku yang bertugas)|4
暂时|zànshí|untuk sementara|4
进行|jìnxíng|berlangsung; melakukan (resmi)|4
份|fèn|(satuan: berkas, pekerjaan, porsi)|4
辛苦|xīnkǔ|melelahkan; bersusah payah|4|😓
轻松|qīngsōng|ringan, santai|4
不得不|bùdébù|terpaksa, mau tidak mau|4`,
    grammar: [
      { t: 'Oleh (yang bertugas): 由 + orang + kata kerja', zh: '由', p: '由 menunjukkan siapa yang melakukan atau bertanggung jawab: <span class="pattern">hal + 由 + orang + kata kerja</span>. Beda dengan 被, tidak ada kesan “terkena”.',
        ex: `这次会议由王经理安排。|Zhè cì huìyì yóu Wáng jīnglǐ ānpái.|Rapat kali ini diatur oleh Manajer Wang.
这个任务由我负责。|Zhège rènwu yóu wǒ fùzé.|Tugas ini menjadi tanggung jawab saya.` },
      { t: 'Terpaksa: 不得不 + kata kerja', zh: '不得不', p: 'Dua kali “tidak” menjadi “mau tidak mau harus”: tidak ada pilihan lain.',
        ex: `工作没做完，他不得不加班。|Gōngzuò méi zuòwán, tā bùdébù jiā bān.|Pekerjaannya belum selesai, dia terpaksa lembur.
天气不好，我们不得不推迟出差。|Tiānqì bù hǎo, wǒmen bùdébù tuīchí chū chāi.|Cuaca buruk, kami terpaksa menunda perjalanan dinas.` },
      { t: 'Dan juga: 并且', zh: '并且', p: 'Menghubungkan dua kata kerja atau dua kalimat, menambah hal yang lebih jauh. Jangan dipakai untuk menggabungkan dua kata benda (pakai 和).',
        ex: `她按时完成了任务，并且写了一份总结。|Tā ànshí wánchéng le rènwu, bìngqiě xiě le yí fèn zǒngjié.|Dia menyelesaikan tugas sesuai jadwal dan juga menulis sebuah rangkuman.
这份工作很轻松，并且收入很好。|Zhè fèn gōngzuò hěn qīngsōng, bìngqiě shōurù hěn hǎo.|Pekerjaan ini ringan dan pendapatannya juga bagus.` },
      { t: 'Tepat waktu: 按时 vs 准时; sedang berlangsung: 进行', zh: '按时 · 准时 · 进行', p: '<b>按时</b> = sesuai jadwal atau batas waktu (按时吃药). <b>准时</b> = tidak terlambat semenit pun (准时开始). <b>进行</b> diikuti kata kerja dua suku kata: 进行讨论.',
        ex: `请按时吃药。|Qǐng ànshí chī yào.|Minumlah obat sesuai jadwal.
会议九点准时开始。|Huìyì jiǔ diǎn zhǔnshí kāishǐ.|Rapat dimulai tepat pukul sembilan.
他们正在进行讨论。|Tāmen zhèngzài jìnxíng tǎolùn.|Mereka sedang berdiskusi.` }
    ],
    dialogs: [
      { title: 'Masih di kantor', lines: `
A|都八点了，你怎么还没走？|Dōu bā diǎn le, nǐ zěnme hái méi zǒu?|Sudah jam delapan, kenapa kamu belum pulang?
B|我不得不加班，经理让我今天写完这份总结。|Wǒ bùdébù jiā bān, jīnglǐ ràng wǒ jīntiān xiěwán zhè fèn zǒngjié.|Saya terpaksa lembur, manajer menyuruh saya menyelesaikan rangkuman ini hari ini.
A|真辛苦！最近压力很大吧？|Zhēn xīnkǔ! Zuìjìn yālì hěn dà ba?|Berat ya! Akhir-akhir ini tekanannya besar, kan?
B|是啊，下个星期我还要去上海出差。|Shì a, xià ge xīngqī wǒ hái yào qù Shànghǎi chū chāi.|Iya, minggu depan saya juga harus dinas ke Shanghai.
A|那北京的会议谁负责？|Nà Běijīng de huìyì shéi fùzé?|Lalu rapat di Beijing siapa yang menangani?
B|暂时由李月负责。她很会管理，大家都没有意见。|Zànshí yóu Lǐ Yuè fùzé. Tā hěn huì guǎnlǐ, dàjiā dōu méiyǒu yìjiàn.|Untuk sementara oleh Li Yue. Dia pandai mengelola, tidak ada yang keberatan.
A|好，祝你工作顺利！|Hǎo, zhù nǐ gōngzuò shùnlì!|Baik, semoga pekerjaanmu lancar!` }
    ],
    reading: { title: '李月的一天', id: 'Sehari bersama Li Yue', lines: `
李月在一家公司做管理工作，每天都很忙。|Lǐ Yuè zài yì jiā gōngsī zuò guǎnlǐ gōngzuò, měi tiān dōu hěn máng.|Li Yue bekerja di bagian manajemen sebuah perusahaan, setiap hari sibuk.
早上九点，她准时到办公室，先看今天的计划，再安排大家的任务。|Zǎoshang jiǔ diǎn, tā zhǔnshí dào bàngōngshì, xiān kàn jīntiān de jìhuà, zài ānpái dàjiā de rènwu.|Pukul sembilan pagi dia tiba tepat waktu di kantor, melihat rencana hari itu dulu, lalu mengatur tugas semua orang.
上午，她跟同事们讨论怎么把生意做得更好。|Shàngwǔ, tā gēn tóngshìmen tǎolùn zěnme bǎ shēngyi zuò de gèng hǎo.|Pagi harinya dia berdiskusi dengan rekan-rekan tentang cara memajukan bisnis.
她总是认真听别人的意见，同时也告诉大家她是怎么想的。|Tā zǒngshì rènzhēn tīng biérén de yìjiàn, tóngshí yě gàosu dàjiā tā shì zěnme xiǎng de.|Dia selalu mendengarkan pendapat orang lain dengan serius, sekaligus menyampaikan pemikirannya.
虽然责任大，压力也大，但是她很喜欢这份工作。|Suīrán zérèn dà, yālì yě dà, dànshì tā hěn xǐhuan zhè fèn gōngzuò.|Walaupun tanggung jawab dan tekanannya besar, dia sangat menyukai pekerjaan ini.
她说：“辛苦没关系，工作顺利就好。”|Tā shuō: "Xīnkǔ méi guānxi, gōngzuò shùnlì jiù hǎo."|Katanya: “Lelah tidak apa-apa, yang penting pekerjaan lancar.”`,
      qs: [
        ['李月做什么工作？', '管理工作', '招聘工作', '大学老师', '医生', 'Teks: 李月在一家公司做管理工作.'],
        ['她到办公室以后先做什么？', '看今天的计划', '安排大家的任务', '跟同事讨论', '写总结', 'Teks: 先看今天的计划，再安排大家的任务.'],
        ['李月觉得这份工作怎么样？', '压力大，但是很喜欢', '很轻松，没有压力', '太辛苦，不想做了', '收入太少', 'Teks: 虽然责任大，压力也大，但是她很喜欢这份工作.']
      ] },
    note: `<p><b>辛苦了！</b> (Xīnkǔ le!) adalah ungkapan terima kasih kepada orang yang sudah bekerja keras: rekan, kurir, sopir. Jawabannya cukup 没事 atau 不辛苦.</p>
<p><b>意见</b> bisa netral (pendapat) atau negatif: 我对他有意见 = saya punya keberatan terhadap dia. Budaya lembur di Tiongkok sering disebut <b>996</b>: kerja jam 9 pagi sampai 9 malam, 6 hari seminggu.</p>`
  },
  {
    id: '4-6', title: 'Belanja cerdas', zh: '打完折多少钱？',
    goals: ['Bicara tentang harga, diskon dan pembayaran', 'Menyebut persen dan kelipatan', 'Memakai 值得 dan 另外'],
    words: `
购物|gòuwù|berbelanja|4|🛍️
逛|guàng|berkeliling melihat-lihat|4
价格|jiàgé|harga|4|🏷️
打折|dǎ zhé|diskon|4
免费|miǎnfèi|gratis|4|🆓
顾客|gùkè|pelanggan, pembeli|4
售货员|shòuhuòyuán|pramuniaga|4|🧑‍💼
现金|xiànjīn|uang tunai|4|💴
零钱|língqián|uang receh|4|🪙
付款|fù kuǎn|membayar|4|💳
质量|zhìliàng|kualitas|4
袜子|wàzi|kaus kaki|4|🧦
毛巾|máojīn|handuk|4
镜子|jìngzi|cermin|4|🪞
牙膏|yágāo|pasta gigi|4
值得|zhídé|layak, pantas|4
浪费|làngfèi|memboroskan|4
满|mǎn|penuh; genap mencapai|4
收|shōu|menerima (uang, barang)|4
合适|héshì|cocok, pas|4
赚|zhuàn|mendapat untung, menghasilkan uang|4
另外|lìngwài|selain itu; yang lain|4
十分|shífēn|sangat, amat|4
倍|bèi|kali lipat|4|✖️
百分之|bǎi fēn zhī|… persen|4`,
    grammar: [
      { t: 'Diskon: 打 … 折 dan 满', zh: '打……折', p: '<b>折</b> (zhé) = potongan harga. Angkanya adalah yang <b>dibayar</b>, bukan potongannya: 打<b>八</b>折 = bayar 80% (diskon 20%), 打七五折 = bayar 75%. <b>满</b> + jumlah = belanja minimal.',
        ex: `这件衬衫打八折。|Zhè jiàn chènshān dǎ bā zhé.|Kemeja ini diskon 20 persen.
买满两百块，送一条毛巾。|Mǎi mǎn liǎngbǎi kuài, sòng yì tiáo máojīn.|Belanja genap dua ratus yuan, dapat satu handuk.` },
      { t: 'Persen dan kelipatan: 百分之 … , … 倍', zh: '百分之 · 倍', p: 'Persen dibaca terbalik dari bahasa Indonesia: <span class="pattern">百分之 + angka</span> (80% = 百分之八十). Kelipatan: <span class="pattern">A 是 B 的 + angka + 倍</span>.',
        ex: `百分之八十的顾客是学生。|Bǎi fēn zhī bāshí de gùkè shì xuésheng.|Delapan puluh persen pelanggannya adalah pelajar.
这儿的价格是那儿的两倍。|Zhèr de jiàgé shì nàr de liǎng bèi.|Harga di sini dua kali lipat harga di sana.` },
      { t: 'Layak di-…: 值得 + kata kerja', zh: '值得', p: 'Kata kerja langsung mengikuti 值得. Negatifnya 不值得.',
        ex: `这条裤子质量很好，值得买。|Zhè tiáo kùzi zhìliàng hěn hǎo, zhídé mǎi.|Celana ini kualitasnya bagus, layak dibeli.
这个地方值得去看看。|Zhège dìfang zhídé qù kànkan.|Tempat ini layak dikunjungi.` },
      { t: 'Selain itu; yang satu lagi: 另外', zh: '另外', p: 'Di awal kalimat: “selain itu”. Sebelum kata benda: “yang lain”: <span class="pattern">另外 + angka + satuan + benda</span>.',
        ex: `我想买牙膏，另外还要买一双袜子。|Wǒ xiǎng mǎi yágāo, lìngwài hái yào mǎi yì shuāng wàzi.|Saya mau beli pasta gigi, selain itu juga sepasang kaus kaki.
这个镜子太大，我想看看另外一个。|Zhège jìngzi tài dà, wǒ xiǎng kànkan lìngwài yí ge.|Cermin ini terlalu besar, saya mau lihat yang satu lagi.` }
    ],
    dialogs: [
      { title: 'Membeli cermin', lines: `
A|您好，这个镜子多少钱？|Nín hǎo, zhège jìngzi duōshao qián?|Halo, berapa harga cermin ini?
B|三百块，今天打七折。|Sānbǎi kuài, jīntiān dǎ qī zhé.|Tiga ratus yuan, hari ini diskon 30 persen.
A|质量怎么样？|Zhìliàng zěnmeyàng?|Kualitasnya bagaimana?
B|质量十分好，很多顾客都说值得买。|Zhìliàng shífēn hǎo, hěn duō gùkè dōu shuō zhídé mǎi.|Kualitasnya sangat bagus, banyak pelanggan bilang layak dibeli.
A|好，我买一个。你们收现金吗？|Hǎo, wǒ mǎi yí ge. Nǐmen shōu xiànjīn ma?|Baik, saya beli satu. Menerima uang tunai?
B|收，您也可以用手机付款。|Shōu, nín yě kěyǐ yòng shǒujī fù kuǎn.|Terima, Anda juga bisa membayar dengan ponsel.
A|给你现金吧，我正好有零钱。|Gěi nǐ xiànjīn ba, wǒ zhènghǎo yǒu língqián.|Tunai saja, kebetulan saya ada uang receh.
B|谢谢！另外，我们免费送您一条毛巾。|Xièxie! Lìngwài, wǒmen miǎnfèi sòng nín yì tiáo máojīn.|Terima kasih! Selain itu, kami beri Anda satu handuk gratis.` }
    ],
    reading: { title: '妻子的购物习惯', id: 'Kebiasaan belanja istri', lines: `
我妻子很喜欢逛商店，她购物有三个习惯。|Wǒ qīzi hěn xǐhuan guàng shāngdiàn, tā gòuwù yǒu sān ge xíguàn.|Istri saya suka berkeliling toko, dan dia punya tiga kebiasaan belanja.
第一，她先比较价格，再看质量。|Dì yī, tā xiān bǐjiào jiàgé, zài kàn zhìliàng.|Pertama, dia membandingkan harga dulu, baru melihat kualitas.
第二，不需要的东西，打折她也不买。|Dì èr, bù xūyào de dōngxi, dǎ zhé tā yě bù mǎi.|Kedua, barang yang tidak dibutuhkan tidak dia beli walaupun diskon.
她说：“不需要的东西，免费也是浪费。”|Tā shuō: "Bù xūyào de dōngxi, miǎnfèi yě shì làngfèi."|Katanya: “Barang yang tidak dibutuhkan, gratis pun tetap pemborosan.”
第三，衣服一定要试一下，合适才买。|Dì sān, yīfu yídìng yào shì yíxià, héshì cái mǎi.|Ketiga, baju harus dicoba dulu, baru dibeli kalau cocok.
上个月，售货员告诉我皮鞋打五折，我高兴地买了三双。|Shàng ge yuè, shòuhuòyuán gàosu wǒ píxié dǎ wǔ zhé, wǒ gāoxìng de mǎi le sān shuāng.|Bulan lalu pramuniaga memberi tahu sepatu kulit diskon 50 persen, dan dengan senang saya membeli tiga pasang.
回家一看，两双都不合适。妻子说，我让商店赚了很多钱。|Huí jiā yí kàn, liǎng shuāng dōu bù héshì. Qīzi shuō, wǒ ràng shāngdiàn zhuàn le hěn duō qián.|Sampai di rumah ternyata dua pasang tidak pas. Kata istri saya, saya membuat toko untung besar.`,
      qs: [
        ['妻子买东西先看什么？', '价格', '质量', '颜色', '大小', 'Teks: 她先比较价格，再看质量.'],
        ['不需要的东西打折，妻子会怎么做？', '不买', '买一个', '让丈夫买', '先试一下', 'Teks: 不需要的东西，打折她也不买.'],
        ['“我”买的皮鞋怎么样？', '有两双不合适', '三双都合适', '质量不好', '是免费的', 'Teks: 回家一看，两双都不合适.']
      ] },
    note: `<p><b>Awas jebakan 打折:</b> 打三折 lebih murah daripada 打七折, karena angka itu adalah bagian yang dibayar. Soal menyimak HSK 4 suka menguji hitungan ini: 三百块打七折 = 210 yuan.</p>
<p>Di Tiongkok hampir semua orang membayar dengan ponsel (微信 atau 支付宝). Toko tetap wajib menerima uang tunai, tetapi kembalian receh kadang tidak ada.</p>`
  },
  {
    id: '4-7', title: 'Rasa dan restoran', zh: '味道怎么样？',
    goals: ['Memesan makanan dan menggambarkan rasa', 'Meminta “agak” atau “sedikit” dengan 稍微', 'Memakai 尤其, 光, dan 吃起来'],
    words: `
餐厅|cāntīng|restoran, ruang makan|4|🍽️
饺子|jiǎozi|pangsit rebus|4|🥟
包子|bāozi|bakpao|4
烤鸭|kǎoyā|bebek panggang|4|🦆
汤|tāng|sup, kuah|4|🍲
饼干|bǐnggān|biskuit|4|🍪
西红柿|xīhóngshì|tomat|4|🍅
盐|yán|garam|4|🧂
糖|táng|gula; permen|4|🍬
巧克力|qiǎokèlì|cokelat|4|🍫
小吃|xiǎochī|camilan, jajanan|4|🍢
味道|wèidào|rasa; aroma|4
香|xiāng|harum, sedap|4
酸|suān|asam|4|🍋
辣|là|pedas|4|🌶️
咸|xián|asin|4
苦|kǔ|pahit|4
尝|cháng|mencicipi|4|😋
勺子|sháozi|sendok|4|🥄
刀|dāo|pisau|4|🔪
矿泉水|kuàngquánshuǐ|air mineral|4
干杯|gān bēi|bersulang|4|🥂
尤其|yóuqí|terutama|4
稍微|shāowēi|agak, sedikit|4
光|guāng|hanya; habis; cahaya|4`,
    grammar: [
      { t: 'Terutama: 尤其(是)', zh: '尤其', p: 'Menonjolkan satu hal dari kelompoknya. Sebelum kata benda pakai <b>尤其是</b>; sebelum kata kerja atau sifat cukup 尤其.',
        ex: `我喜欢吃中国菜，尤其是北京烤鸭。|Wǒ xǐhuan chī Zhōngguó cài, yóuqí shì Běijīng kǎoyā.|Saya suka masakan Tiongkok, terutama bebek panggang Beijing.
这家餐厅的小吃很有名，尤其是包子。|Zhè jiā cāntīng de xiǎochī hěn yǒumíng, yóuqí shì bāozi.|Jajanan restoran ini terkenal, terutama bakpaonya.` },
      { t: 'Agak, sedikit: 稍微 … 一点儿 / 一下', zh: '稍微', p: '稍微 tidak berdiri sendiri: harus ada 有点儿, 一点儿 atau 一下 di belakangnya.',
        ex: `汤稍微有点儿咸。|Tāng shāowēi yǒudiǎnr xián.|Supnya agak sedikit asin.
菜可以稍微辣一点儿吗？|Cài kěyǐ shāowēi là yìdiǎnr ma?|Boleh masakannya dibuat sedikit lebih pedas?
请稍微等一下，我去拿刀和勺子。|Qǐng shāowēi děng yíxià, wǒ qù ná dāo hé sháozi.|Tunggu sebentar, saya ambil pisau dan sendok.` },
      { t: 'Hanya / habis: 光', zh: '光', p: '<b>光</b> + kata kerja = hanya, melulu. Kata kerja + <b>光</b> = sampai habis (吃光, 喝光, 用光).',
        ex: `别光吃巧克力，也喝点儿汤。|Bié guāng chī qiǎokèlì, yě hē diǎnr tāng.|Jangan makan cokelat saja, minum sup juga.
饺子都吃光了。|Jiǎozi dōu chīguāng le.|Pangsitnya sudah habis dimakan.` },
      { t: 'Kalau dimakan rasanya …: 吃起来', zh: '吃起来', p: '<span class="pattern">kata kerja + 起来 + kata sifat</span> menyatakan kesan saat melakukannya: 吃起来 (rasanya), 看起来 (kelihatannya), 听起来 (kedengarannya).',
        ex: `这个西红柿吃起来很酸。|Zhège xīhóngshì chī qǐlai hěn suān.|Tomat ini rasanya asam.
这种药吃起来很苦。|Zhè zhǒng yào chī qǐlai hěn kǔ.|Obat ini rasanya pahit.
你做的菜看起来很香。|Nǐ zuò de cài kàn qǐlai hěn xiāng.|Masakanmu kelihatannya sedap.` }
    ],
    dialogs: [
      { title: 'Memesan di restoran', lines: `
A|欢迎来我们餐厅！您想吃点儿什么？|Huānyíng lái wǒmen cāntīng! Nín xiǎng chī diǎnr shénme?|Selamat datang di restoran kami! Mau makan apa?
B|你们这儿什么菜最好吃？|Nǐmen zhèr shénme cài zuì hǎochī?|Di sini masakan apa yang paling enak?
A|我们的烤鸭很香，饺子也很有名。|Wǒmen de kǎoyā hěn xiāng, jiǎozi yě hěn yǒumíng.|Bebek panggang kami sedap, pangsitnya juga terkenal.
B|那来一只烤鸭，一份饺子，再来一个西红柿鸡蛋汤。|Nà lái yì zhī kǎoyā, yí fèn jiǎozi, zài lái yí ge xīhóngshì jīdàn tāng.|Kalau begitu satu bebek panggang, satu porsi pangsit, dan satu sup tomat telur.
A|好的。您能吃辣吗？|Hǎo de. Nín néng chī là ma?|Baik. Bisa makan pedas?
B|可以稍微放一点儿。另外，汤里少放盐。|Kěyǐ shāowēi fàng yìdiǎnr. Lìngwài, tāng li shǎo fàng yán.|Boleh sedikit saja. Selain itu, garam di supnya sedikit saja.
A|没问题。您喝什么？|Méi wèntí. Nín hē shénme?|Tidak masalah. Minumnya apa?
B|一瓶矿泉水。请再给我一个勺子，谢谢。|Yì píng kuàngquánshuǐ. Qǐng zài gěi wǒ yí ge sháozi, xièxie.|Sebotol air mineral. Tolong beri saya satu sendok lagi, terima kasih.` }
    ],
    reading: { title: '甜甜的汤', id: 'Sup yang manis', lines: `
昨天是安迪的生日，他请朋友们来吃饭。|Zuótiān shì Āndí de shēngrì, tā qǐng péngyoumen lái chī fàn.|Kemarin ulang tahun Andi, dia mengundang teman-teman makan.
他第一次做西红柿鸡蛋汤，却把糖看成了盐。|Tā dì yī cì zuò xīhóngshì jīdàn tāng, què bǎ táng kànchéng le yán.|Pertama kali dia membuat sup tomat telur, tetapi dia mengira gula itu garam.
李月尝了一口，笑着说：“这个汤稍微有点儿甜。”|Lǐ Yuè cháng le yì kǒu, xiào zhe shuō: "Zhège tāng shāowēi yǒudiǎnr tián."|Li Yue mencicipi seteguk dan berkata sambil tertawa: “Sup ini agak sedikit manis.”
大家都笑了，安迪也笑了。|Dàjiā dōu xiào le, Āndí yě xiào le.|Semua tertawa, Andi juga tertawa.
他还买了包子、饼干和很多小吃，大家很快就吃光了。|Tā hái mǎi le bāozi, bǐnggān hé hěn duō xiǎochī, dàjiā hěn kuài jiù chīguāng le.|Dia juga membeli bakpao, biskuit dan banyak jajanan, dan semuanya cepat habis.
最后，大家一起吃巧克力蛋糕，还为安迪干杯。|Zuìhòu, dàjiā yìqǐ chī qiǎokèlì dàngāo, hái wèi Āndí gān bēi.|Terakhir, semua makan kue cokelat bersama dan bersulang untuk Andi.
安迪说：“下次我一定先尝尝味道！”|Āndí shuō: "Xià cì wǒ yídìng xiān chángchang wèidào!"|Kata Andi: “Lain kali saya pasti mencicipi rasanya dulu!”`,
      qs: [
        ['汤为什么是甜的？', '安迪放错了东西', '西红柿很甜', '李月喜欢吃甜的', '汤里有巧克力', 'Teks: 他把糖看成了盐, jadi yang masuk ke sup adalah gula.'],
        ['大家吃光了什么？', '包子、饼干和小吃', '西红柿鸡蛋汤', '烤鸭和饺子', '糖和盐', 'Teks: 他还买了包子、饼干和很多小吃，大家很快就吃光了.'],
        ['安迪下次会先做什么？', '尝尝味道', '买蛋糕', '请李月做饭', '少放盐', 'Teks: 下次我一定先尝尝味道！']
      ] },
    note: `<p><b>Halal:</b> cari tulisan <b>清真</b> (qīngzhēn) di papan restoran; restoran mi tarik Lanzhou (兰州拉面) umumnya halal. Kalimat penting: <b>我不吃猪肉</b> (Wǒ bù chī zhūròu, saya tidak makan babi).</p>
<p>Tomat punya dua nama: <b>西红柿</b> (utara) dan 番茄 fānqié (selatan). Sup dalam bahasa Mandarin “diminum”: <b>喝汤</b>, bukan 吃汤.</p>`
  },
  {
    id: '4-8', title: 'Di dokter dan hidup sehat', zh: '大夫，我肚子疼',
    goals: ['Menjelaskan keluhan kepada dokter', 'Memberi saran dan peringatan: 最好, 千万, 否则', 'Bicara tentang kebiasaan sehat'],
    words: `
大夫|dàifu|dokter (percakapan)|4|🧑‍⚕️
护士|hùshi|perawat|4|👩‍⚕️
打针|dǎ zhēn|suntik|4|💉
咳嗽|késou|batuk|4
肚子|dùzi|perut|4
皮肤|pífū|kulit|4
胳膊|gēbo|lengan|4|💪
力气|lìqi|tenaga|4
抽烟|chōu yān|merokok|4|🚬
减肥|jiǎn féi|menurunkan berat badan, diet|4|⚖️
汗|hàn|keringat|4|💦
困|kùn|mengantuk|4|🥱
醒|xǐng|terjaga, bangun|4
躺|tǎng|berbaring|4|🛌
严重|yánzhòng|serius, parah|4
难受|nánshòu|tidak enak badan; sedih|4
死|sǐ|mati; (setelah kata sifat) setengah mati|4
养成|yǎngchéng|membentuk (kebiasaan)|4
坚持|jiānchí|bertahan, tekun|4
散步|sàn bù|jalan santai|4|🚶
至少|zhìshǎo|setidaknya|4
最好|zuìhǎo|sebaiknya|4
千万|qiānwàn|(peringatan) benar-benar harus|4
否则|fǒuzé|kalau tidak|4
提醒|tíxǐng|mengingatkan|4`,
    grammar: [
      { t: 'Sebaiknya: 最好', zh: '最好', p: 'Memberi saran: <span class="pattern">最好 + (别) + kata kerja</span>. Lebih halus daripada 应该.',
        ex: `你最好躺下休息。|Nǐ zuìhǎo tǎngxià xiūxi.|Sebaiknya kamu berbaring dan istirahat.
咳嗽的时候，最好别抽烟。|Késou de shíhou, zuìhǎo bié chōu yān.|Saat batuk, sebaiknya jangan merokok.` },
      { t: 'Peringatan keras: 千万', zh: '千万', p: 'Hanya untuk menasihati orang lain, sering bersama 别, 不要 atau 要.',
        ex: `千万别忘记吃药。|Qiānwàn bié wàngjì chī yào.|Jangan sampai lupa minum obat.
你千万要注意身体。|Nǐ qiānwàn yào zhùyì shēntǐ.|Kamu benar-benar harus menjaga kesehatan.` },
      { t: 'Kalau tidak, …: 否则', zh: '否则', p: 'Di awal anak kalimat kedua: “jika tidak begitu, akibatnya …”.',
        ex: `快去看大夫，否则会更严重。|Kuài qù kàn dàifu, fǒuzé huì gèng yánzhòng.|Cepat ke dokter, kalau tidak akan makin parah.
你要多运动，否则会越来越胖。|Nǐ yào duō yùndòng, fǒuzé huì yuè lái yuè pàng.|Kamu harus banyak berolahraga, kalau tidak akan makin gemuk.` },
      { t: 'Setengah mati: kata sifat + 死了; setidaknya: 至少', zh: '死了 · 至少', p: '<b>困死了, 累死了, 难受死了</b>: melebih-lebihkan dalam percakapan santai. <b>至少</b> diletakkan sebelum angka atau kata kerja.',
        ex: `昨天没睡好，我困死了。|Zuótiān méi shuìhǎo, wǒ kùnsǐ le.|Kemarin kurang tidur, saya mengantuk setengah mati.
每天至少散步三十分钟。|Měi tiān zhìshǎo sàn bù sānshí fēnzhōng.|Setiap hari jalan santai setidaknya tiga puluh menit.
减肥要坚持运动。|Jiǎn féi yào jiānchí yùndòng.|Menurunkan berat badan harus tekun berolahraga.` }
    ],
    dialogs: [
      { title: 'Sakit perut', lines: `
A|大夫，我肚子疼，难受死了。|Dàifu, wǒ dùzi téng, nánshòu sǐ le.|Dokter, perut saya sakit, rasanya tidak enak sekali.
B|什么时候开始的？|Shénme shíhou kāishǐ de?|Mulai kapan?
A|昨天晚上。我睡醒以后出了很多汗，一点儿力气也没有。|Zuótiān wǎnshang. Wǒ shuìxǐng yǐhòu chū le hěn duō hàn, yìdiǎnr lìqi yě méiyǒu.|Tadi malam. Setelah terbangun saya banyak berkeringat, dan tidak punya tenaga sama sekali.
B|别担心，不严重。护士先给你打一针。|Bié dān xīn, bù yánzhòng. Hùshi xiān gěi nǐ dǎ yì zhēn.|Jangan khawatir, tidak parah. Perawat akan menyuntik dulu.
A|要打针？我最害怕打针了！|Yào dǎ zhēn? Wǒ zuì hàipà dǎ zhēn le!|Harus disuntik? Saya paling takut disuntik!
B|不打针也可以，但是要按时吃药。最近最好别喝咖啡。|Bù dǎ zhēn yě kěyǐ, dànshì yào ànshí chī yào. Zuìjìn zuìhǎo bié hē kāfēi.|Tidak disuntik juga boleh, tetapi harus minum obat sesuai jadwal. Belakangan ini sebaiknya jangan minum kopi.
A|好，谢谢大夫！|Hǎo, xièxie dàifu!|Baik, terima kasih, Dokter!` }
    ],
    reading: { title: '父亲的好习惯', id: 'Kebiasaan baik ayah', lines: `
我父亲以前身体不太好，常常咳嗽。|Wǒ fùqīn yǐqián shēntǐ bú tài hǎo, chángcháng késou.|Dulu kesehatan ayah saya kurang baik, dia sering batuk.
大夫提醒他：“你千万别再抽烟了，否则会更严重。”|Dàifu tíxǐng tā: "Nǐ qiānwàn bié zài chōu yān le, fǒuzé huì gèng yánzhòng."|Dokter mengingatkannya: “Jangan sampai merokok lagi, kalau tidak akan makin parah.”
从那天开始，他不抽烟了，每天晚饭后都去散步。|Cóng nà tiān kāishǐ, tā bù chōu yān le, měi tiān wǎnfàn hòu dōu qù sàn bù.|Sejak hari itu dia tidak merokok lagi, dan setiap hari sesudah makan malam dia jalan santai.
刚开始他觉得很累，胳膊和腿都没有力气。|Gāng kāishǐ tā juéde hěn lèi, gēbo hé tuǐ dōu méiyǒu lìqi.|Awalnya dia merasa lelah, lengan dan kakinya tidak bertenaga.
但是他坚持了半年，慢慢养成了习惯。|Dànshì tā jiānchí le bàn nián, mànmàn yǎngchéng le xíguàn.|Tetapi dia bertahan setengah tahun, dan perlahan menjadi kebiasaan.
现在他至少瘦了五公斤，皮肤也比以前好了。|Xiànzài tā zhìshǎo shòu le wǔ gōngjīn, pífū yě bǐ yǐqián hǎo le.|Sekarang dia turun setidaknya lima kilogram, kulitnya juga lebih baik daripada dulu.`,
      qs: [
        ['大夫提醒父亲什么？', '别再抽烟', '多睡觉', '按时打针', '少吃饭', 'Teks: 你千万别再抽烟了.'],
        ['父亲晚饭后做什么？', '去散步', '躺着休息', '看电视', '喝咖啡', 'Teks: 每天晚饭后都去散步.'],
        ['现在父亲怎么样了？', '瘦了，皮肤也好了', '更胖了', '还常常咳嗽', '没有力气', 'Teks: 他至少瘦了五公斤，皮肤也比以前好了.']
      ] },
    note: `<p><b>大夫</b> dibaca <b>dàifu</b>, bukan dàfu. Artinya sama dengan 医生; 大夫 lebih lisan, terutama di Tiongkok utara. Nomor darurat ambulans di Tiongkok: <b>120</b>.</p>
<p><b>最好</b> punya dua arti: “sebaiknya” (你最好休息) dan “paling baik” (最好的办法). Banyak orang Tiongkok percaya minum <b>air hangat</b> baik untuk hampir semua keluhan: 多喝热水！</p>`
  }
];
