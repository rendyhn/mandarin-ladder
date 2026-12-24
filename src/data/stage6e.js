/* Tahap 6, continued (stage6e.js). */
S6.push(
  {
    id: '6-41', title: 'Diplomasi dan dunia', zh: '张骞的十三年',
    goals: ['Membicarakan hubungan antarnegara dan konflik', 'Memakai 偏偏, 唯独 dan 例外 untuk menyatakan perkecualian', 'Membedakan 局势, 局面, 动态 dan 动静'],
    words: `
外界|wàijiè|dunia luar|6
外向|wàixiàng|terbuka, ekstrover|6
领事馆|lǐngshìguǎn|konsulat|6|🏛️
会晤|huìwù|pertemuan resmi|6
多元化|duōyuánhuà|beragam, diversifikasi|6
立场|lìchǎng|pendirian, posisi|6
中立|zhōnglì|netral|6
交涉|jiāoshè|berunding, mengurus|6
局势|júshì|situasi (politik)|6
局面|júmiàn|keadaan|6
动态|dòngtài|perkembangan|6
动静|dòngjìng|suara, gerak-gerik|6
动机|dòngjī|motif, alasan|6
僵硬|jiāngyìng|kaku|6
倾向|qīngxiàng|kecenderungan|6
人道|réndào|kemanusiaan; manusiawi|6
祖国|zǔguó|tanah air|6
区域|qūyù|wilayah|6
渔民|yúmín|nelayan|6|🎣
列举|lièjǔ|menyebutkan satu per satu|6
陈列|chénliè|memajang|6
行列|hángliè|barisan|6
并列|bìngliè|sejajar, berbagi (peringkat)|6
博览会|bólǎnhuì|pameran besar, expo|6
转移|zhuǎnyí|memindahkan, mengalihkan|6
转让|zhuǎnràng|mengalihkan (hak)|6
转达|zhuǎndá|menyampaikan pesan|6
转折|zhuǎnzhé|titik balik|6
开明|kāimíng|berpikiran terbuka|6
主流|zhǔliú|arus utama|6
歪曲|wāiqū|memutarbalikkan|6
偏见|piānjiàn|prasangka|6
偏僻|piānpì|terpencil|6
偏偏|piānpiān|justru, malah|6
隔离|gélí|mengisolasi|6
孤立|gūlì|terisolasi, terkucil|6
对照|duìzhào|membandingkan|6
对应|duìyìng|sesuai, berpadanan|6
例外|lìwài|perkecualian|6
达成|dáchéng|mencapai (kesepakatan)|6
分歧|fēnqí|perbedaan pendapat|6
解体|jiětǐ|bubar, terpecah|6
示威|shìwēi|berdemonstrasi|6|📢
和谐|héxié|harmonis|6
紧迫|jǐnpò|mendesak|6
进展|jìnzhǎn|kemajuan|6
瓦解|wǎjiě|runtuh berantakan|6
界限|jièxiàn|batas|6
声誉|shēngyù|reputasi|6
维持|wéichí|mempertahankan|6`,
    grammar: [
      { t: 'Situasi dan gerak: 局势, 局面, 动态, 动静', zh: '局势紧张 · 打开新局面 · 最新动态 · 没有动静', p: '',
        ex: `国际局势很紧张，双方的立场不同。|Guójì júshì hěn jǐnzhāng, shuāngfāng de lìchǎng bù tóng.|Situasi internasional tegang, posisi kedua pihak berbeda.
他的发言打破了尴尬的局面。|Tā de fāyán dǎpò le gāngà de júmiàn.|Ucapannya memecah keadaan yang canggung.
手机上可以看到最新的动态。|Shǒujī shang kěyǐ kàndào zuì xīn de dòngtài.|Di ponsel bisa dilihat perkembangan terbaru.
屋里一点儿动静也没有。|Wū li yìdiǎnr dòngjìng yě méiyǒu.|Di kamar tak ada suara sedikit pun.` },
      { t: 'Perundingan: 会晤, 交涉, 达成, 分歧, 进展', zh: '就……进行交涉 · 达成协议 · 存在分歧', p: '',
        ex: `两国领导人举行了会晤，达成了协议。|Liǎng guó lǐngdǎo rén jǔxíng le huìwù, dáchéng le xiéyì.|Pemimpin dua negara bertemu dan mencapai kesepakatan.
虽然还有分歧，但是谈判有了进展。|Suīrán hái yǒu fēnqí, dànshì tánpàn yǒu le jìnzhǎn.|Walau masih ada perbedaan, perundingan mengalami kemajuan.
护照丢了，要去领事馆交涉。|Hùzhào diū le, yào qù lǐngshìguǎn jiāoshè.|Paspor hilang, harus mengurusnya ke konsulat.
小国选择了中立，维持着区域的和平。|Xiǎoguó xuǎnzé le zhōnglì, wéichí zhe qūyù de hépíng.|Negara kecil itu memilih netral dan menjaga perdamaian kawasan.` },
      { t: 'Justru dan perkecualian: 偏偏, 例外', zh: '偏偏 + kejadian tak diinginkan · 没有例外', p: '<b>偏偏</b> = padahal tidak diharapkan, malah terjadi.',
        ex: `我有急事，车偏偏坏了。|Wǒ yǒu jíshì, chē piānpiān huài le.|Saya ada urusan mendesak, mobilnya malah rusak.
规定对谁都一样，没有例外。|Guīdìng duì shéi dōu yíyàng, méiyǒu lìwài.|Aturan berlaku sama bagi semua, tanpa perkecualian.` },
      { t: '转-: 转移, 转让, 转达, 转折', zh: '转移注意力 · 转让公司 · 转达问候 · 重大转折', p: 'Semua dibaca <b>zhuǎn</b>.',
        ex: `请向您父母转达我的问候。|Qǐng xiàng nín fùmǔ zhuǎndá wǒ de wènhòu.|Tolong sampaikan salam saya kepada orang tua Anda.
他把公司转让给了朋友。|Tā bǎ gōngsī zhuǎnràng gěi le péngyou.|Dia mengalihkan perusahaannya kepada teman.
那次考试是他人生的转折。|Nà cì kǎoshì shì tā rénshēng de zhuǎnzhé.|Ujian itu titik balik hidupnya.
孩子哭了，她用玩具转移他的注意力。|Háizi kū le, tā yòng wánjù zhuǎnyí tā de zhùyìlì.|Anak itu menangis, dia mengalihkan perhatiannya dengan mainan.` },
      { t: 'Prasangka dan keterbukaan: 偏见, 歪曲, 孤立, 开明', zh: '对…有偏见 · 歪曲事实', p: '',
        ex: `外界对他们有偏见，有人还歪曲事实。|Wàijiè duì tāmen yǒu piānjiàn, yǒu rén hái wāiqū shìshí.|Dunia luar berprasangka pada mereka, bahkan ada yang memutarbalikkan fakta.
这个地方偏僻，但是老人们思想很开明。|Zhège dìfang piānpì, dànshì lǎo rénmen sīxiǎng hěn kāimíng.|Tempat ini terpencil, tetapi para lansianya berpikiran terbuka.
不要孤立跟自己不同的人，要和谐相处。|Bú yào gūlì gēn zìjǐ bù tóng de rén, yào héxié xiāngchǔ.|Jangan mengucilkan orang yang berbeda, hiduplah harmonis.
文化多元化是世界的主流。|Wénhuà duōyuánhuà shì shìjiè de zhǔliú.|Keberagaman budaya adalah arus utama dunia.
病人要隔离两个星期。|Bìngrén yào gélí liǎng ge xīngqī.|Pasien harus diisolasi dua minggu.` },
      { t: 'Lainnya', zh: '并列第一 · 陈列 · 对照 · 解体', p: '',
        ex: `两个学生并列第一。|Liǎng ge xuésheng bìngliè dì-yī.|Dua siswa berbagi peringkat pertama.
博览会上陈列着各国的产品。|Bólǎnhuì shang chénliè zhe gè guó de chǎnpǐn.|Di pameran dipajang produk berbagai negara.
请对照答案，列举三个例子。|Qǐng duìzhào dá'àn, lièjǔ sān ge lìzi.|Cocokkan dengan jawabannya dan sebutkan tiga contoh.
这个词没有完全对应的翻译。|Zhège cí méiyǒu wánquán duìyìng de fānyì.|Kata ini tak punya terjemahan yang benar-benar sepadan.
几百年后，那个大国解体了，联盟也瓦解了。|Jǐbǎi nián hòu, nàge dàguó jiětǐ le, liánméng yě wǎjiě le.|Beberapa ratus tahun kemudian negara besar itu pecah, aliansinya pun runtuh.
工人加入了示威的行列。|Gōngrén jiārù le shìwēi de hángliè.|Para pekerja bergabung ke barisan demonstrasi.
时间很紧迫，要用人道的办法救出渔民。|Shíjiān hěn jǐnpò, yào yòng réndào de bànfǎ jiùchū yúmín.|Waktunya mendesak, nelayan harus diselamatkan dengan cara yang manusiawi.
工作和生活要有界限。|Gōngzuò hé shēnghuó yào yǒu jièxiàn.|Pekerjaan dan kehidupan harus ada batasnya.
年轻人有晚结婚的倾向。|Niánqīng rén yǒu wǎn jié hūn de qīngxiàng.|Anak muda cenderung menikah lebih lambat.
天冷得手指都僵硬了。|Tiān lěng de shǒuzhǐ dōu jiāngyìng le.|Saking dinginnya jari sampai kaku.
他帮助别人的动机很简单。|Tā bāngzhù biérén de dòngjī hěn jiǎndān.|Motifnya menolong orang sangat sederhana.
公司的声誉比利润更重要。|Gōngsī de shēngyù bǐ lìrùn gèng zhòngyào.|Reputasi perusahaan lebih penting dari laba.` }
    ],
    dialogs: [
      { title: 'Mahasiswa asing', lines: `
A|你是从哪个国家来的？|Nǐ shì cóng nǎge guójiā lái de?|Kamu dari negara mana?
B|印尼，我的家乡在棉兰。|Yìnní, wǒ de jiāxiāng zài Miánlán.|Indonesia, kampungku di Medan.
A|你真外向，才来一个星期就认识这么多人！|Nǐ zhēn wàixiàng, cái lái yí ge xīngqī jiù rènshi zhème duō rén!|Kamu terbuka sekali, baru seminggu sudah kenal begitu banyak orang!
B|哈哈，一个人在外国，总要多交朋友嘛。|Hāhā, yí ge rén zài wàiguó, zǒng yào duō jiāopéngyǒu ma.|Haha, sendirian di negeri orang memang harus banyak berteman.
A|想祖国吗？|Xiǎng zǔguó ma?|Rindu tanah air?
B|想！特别是想妈妈做的饭。|Xiǎng! Tèbié shì xiǎng māma zuò de fàn.|Rindu! Terutama masakan ibu.
A|周末来我家吃饭吧，我妈做的菜也不错！|Zhōumò lái wǒ jiā chī fàn ba, wǒ mā zuò de cài yě búcuò!|Akhir pekan makan di rumahku ya, masakan ibuku juga enak!` }
    ],
    reading: { title: '张骞的十三年', id: 'Tiga belas tahun Zhang Qian', lines: `
两千一百多年前，汉朝常常受到匈奴的攻击。汉武帝听说，西边有一个国家叫大月氏，也恨匈奴，就想跟他们合作。|Liǎngqiān yìbǎi duō nián qián, Hàncháo chángcháng shòudào Xiōngnú de gōngjī. Hàn Wǔdì tīngshuō, xībian yǒu yí ge guójiā jiào Dà Yuèzhī, yě hèn Xiōngnú, jiù xiǎng gēn tāmen hézuò.|Lebih dari dua ribu seratus tahun lalu Dinasti Han sering diserang Xiongnu. Kaisar Wu mendengar di barat ada negeri Yuezhi Besar yang juga membenci Xiongnu, dan ingin bekerja sama.
可是，去西边的路没有人走过，还要经过匈奴的地方。谁敢去呢？一个叫张骞的年轻人站了出来。|Kěshì, qù xībian de lù méiyǒu rén zǒu guo, hái yào jīngguò Xiōngnú de dìfang. Shéi gǎn qù ne? Yí ge jiào Zhāng Qiān de niánqīng rén zhàn le chūlai.|Namun jalan ke barat belum pernah ditempuh dan harus melewati wilayah Xiongnu. Siapa yang berani? Seorang pemuda bernama Zhang Qian maju.
他带着一百多人出发了，没走多远，就被匈奴抓住了。匈奴人让他在那里结婚、生孩子，想让他忘记自己的任务。|Tā dài zhe yìbǎi duō rén chūfā le, méizǒu duō yuǎn, jiù bèi Xiōngnú zhuāzhù le. Xiōngnú rén ràng tā zài nàlǐ jié hūn, shēng háizi, xiǎng ràng tā wàngjì zìjǐ de rènwu.|Dia berangkat dengan seratus orang lebih, belum jauh sudah ditangkap Xiongnu. Mereka menyuruhnya menikah dan punya anak agar melupakan tugasnya.
十多年过去了，张骞一直没有忘。有一天，他找到机会逃走，但没有回家，而是继续向西走。|Shí duō nián guòqù le, Zhāng Qiān yìzhí méiyǒu wàng. Yǒu yì tiān, tā zhǎodào jīhuì táozǒu, dàn méiyǒu huíjiā, ér shì jìxù xiàng xī zǒu.|Belasan tahun berlalu, Zhang tak pernah lupa. Suatu hari dia mendapat kesempatan lari, tetapi tidak pulang, malah terus ke barat.
他终于找到了大月氏。偏偏这时候，他们生活得很好，已经不想打仗了。|Tā zhōngyú zhǎodào le Dà Yuèzhī. Piānpiān zhè shíhou, tāmen shēnghuó de hěn hǎo, yǐjīng bù xiǎng dǎzhàng le.|Akhirnya dia menemukan Yuezhi. Justru saat itu hidup mereka sudah nyaman dan tak ingin berperang lagi.
张骞只好回国，路上又被抓住一次。等他回到长安，离开的时候已经十三年了，一百多人只剩下两个。|Zhāng Qiān zhǐhǎo huíguó, lùshang yòu bèi zhuāzhù yí cì. Děng tā huídào Cháng'ān, líkāi de shíhou yǐjīng shísān nián le, yìbǎi duō rén zhǐ shèngxià liǎng ge.|Zhang terpaksa pulang dan di jalan tertangkap sekali lagi. Ketika tiba di Chang'an sudah tiga belas tahun berlalu; dari seratus orang lebih hanya tersisa dua.
任务没有完成，可是他带回了关于西域的很多知识。后来，商人们沿着他走过的路来来往往，这就是有名的“丝绸之路”。|Rènwu méiyǒu wánchéng, kěshì tā dàihuí le guānyú Xīyù de hěn duō zhīshi. Hòulái, shāng rénmen yán zhe tā zǒu guo de lù láilai wǎngwǎng, zhè jiù shì yǒumíng de "Sīchóu zhī lù".|Tugasnya gagal, tetapi dia membawa pulang banyak pengetahuan tentang Wilayah Barat. Kelak para pedagang lalu-lalang di jalan yang pernah dilaluinya: itulah “Jalur Sutra” yang terkenal.`,
      qs: [
        ['汉武帝为什么要找大月氏？', '想一起对付匈奴', '想买马', '想学他们的语言', '想去旅行', 'Teks: 也恨匈奴，就想跟他们合作.'],
        ['张骞逃走以后，去了哪儿？', '继续向西走', '马上回家', '去了海边', '留在匈奴', 'Teks: 但没有回家，而是继续向西走.'],
        ['大月氏为什么不愿意合作？', '生活得很好，不想打仗', '害怕张骞', '没有听懂', '没有马', 'Teks: 他们生活得很好，已经不想打仗了.'],
        ['张骞回到长安的时候，还剩几个人？', '两个', '一百多个', '十三个', '一个也没有', 'Teks: 一百多人只剩下两个.']
      ] },
    note: `<p>Sumbernya <b>《史记·大宛列传》</b>. Tahun berangkatnya ditulis 139 atau 138 SM. Nama “Jalur Sutra” sendiri baru diberikan ahli geografi Jerman Ferdinand von Richthofen pada abad ke-19.</p>
<p>Kosakata bantu: <b>发言</b> (fāyán) berbicara di forum, <b>恨</b> (hèn) membenci, <b>沿着</b> (yán zhe) sepanjang.</p>`
  },
  {
    id: '6-42', title: 'Filsafat dan kepercayaan', zh: '鱼之乐',
    goals: ['Menyatakan penalaran: 倘若, 况且, 尚且, 终究, 无非', 'Membedakan 以便, 以免, 以致 dan 以至', 'Memakai 不由得, 不禁, 不免 dan 未免'],
    words: `
宗教|zōngjiào|agama|6|🛐
真理|zhēnlǐ|kebenaran|6
辩证|biànzhèng|dialektis|6
清真|qīngzhēn|halal|6|🕌
思维|sīwéi|cara berpikir|6|🧠
思索|sīsuǒ|merenungkan|6
思念|sīniàn|merindukan|6
理智|lǐzhì|akal sehat, rasional|6
理所当然|lǐ suǒ dāng rán|sudah sewajarnya|6
根源|gēnyuán|akar penyebab|6
虚假|xūjiǎ|palsu|6
妄想|wàngxiǎng|berkhayal; khayalan|6
欲望|yùwàng|hasrat, nafsu|6
愈|yù|makin|6
极端|jíduān|ekstrem|6
微不足道|wēi bù zú dào|tidak berarti, sepele|6
寻觅|xúnmì|mencari-cari|6
琢磨|zuómo|memikir-mikir|6
斟酌|zhēnzhuó|mempertimbangkan|6
酝酿|yùnniàng|mematangkan (gagasan)|6
终究|zhōngjiū|pada akhirnya juga|6
终身|zhōngshēn|seumur hidup|6
无非|wúfēi|tidak lain hanyalah|6
况且|kuàngqiě|lagi pula|6
尚且|shàngqiě|saja (…apalagi)|6
亦|yì|juga (sastra)|6
倘若|tǎngruò|seandainya|6
未免|wèimiǎn|agak terlalu|6
不免|bùmiǎn|tak terhindarkan|6
宁肯|nìngkěn|lebih baik, lebih suka|6
宁愿|nìngyuàn|lebih rela|6
不由得|bùyóude|tanpa sadar|6
不禁|bùjīn|tak tahan untuk tidak|6
不堪|bùkān|tak tertahankan|6
以至|yǐzhì|sampai-sampai, bahkan|6
以致|yǐzhì|sehingga (akibat buruk)|6
以便|yǐbiàn|agar bisa|6
以免|yǐmiǎn|agar tidak|6
以往|yǐwǎng|dulu, masa lalu|6
而已|éryǐ|hanya itu saja|6
进而|jìn'ér|lalu melangkah ke|6
连同|liántóng|beserta|6
唯独|wéidú|hanya, kecuali|6
良心|liángxīn|hati nurani|6|❤️
修养|xiūyǎng|pembinaan diri|6
疑惑|yíhuò|ragu, bingung|6
智商|zhìshāng|IQ|6
明智|míngzhì|bijak|6
执着|zhízhuó|gigih, teguh|6
克制|kèzhì|menahan diri|6`,
    grammar: [
      { t: '以-: 以便, 以免, 以致, 以至', zh: '以便 (supaya bisa) · 以免 (supaya tidak) · 以致 (akibat buruk) · 以至 (sampai)', p: 'Semuanya di awal anak kalimat kedua.',
        ex: `请留下电话，以便跟您联系。|Qǐng liúxià diànhuà, yǐbiàn gēn nín liánxì.|Tinggalkan nomor telepon agar kami bisa menghubungi Anda.
早点儿出发，以免迟到。|Zǎo diǎnr chūfā, yǐmiǎn chídào.|Berangkatlah lebih awal agar tidak terlambat.
他太骄傲，以致失去了朋友。|Tā tài jiāo'ào, yǐzhì shīqù le péngyou.|Dia terlalu sombong sampai kehilangan teman.
这本书影响了一代以至几代人。|Zhè běnshū yǐngxiǎng le yí dài yǐzhì jǐ dài rén.|Buku ini memengaruhi satu bahkan beberapa generasi.` },
      { t: 'Tak sadar: 不由得, 不禁, 不免, 未免', zh: '不由得笑了 · 不禁哭了 · 不免紧张 · 未免太…了', p: '<b>未免</b> menyatakan keberatan halus.',
        ex: `想起往事，她不由得哭了。|Xiǎngqǐ wǎngshì, tā bùyóude kū le.|Teringat masa lalu, tanpa sadar dia menangis.
看到这儿，我不禁笑出声来。|Kàndào zhèr, wǒ bùjīn xiào chūshēng lái.|Membaca sampai sini saya tak tahan untuk tertawa.
第一次上台，不免有些紧张。|Dì-yī cì shàngtái, bùmiǎn yǒuxiē jǐnzhāng.|Pertama kali naik panggung, wajar agak gugup.
你这样说，未免太过分了。|Nǐ zhèyàng shuō, wèimiǎn tài guòfèn le.|Bicara begitu, agak keterlaluan.` },
      { t: 'Penalaran: 况且, 尚且, 倘若, 无非, 终究', zh: 'A 尚且…，何况 B… · 倘若…，就…', p: '<b>况且</b> menambah alasan. <b>尚且…何况</b> = A saja…, apalagi B.',
        ex: `大人尚且害怕，何况孩子呢？|Dàren shàngqiě hàipà, hékuàng háizi ne?|Orang dewasa saja takut, apalagi anak-anak?
天晚了，况且还在下雨，别走了。|Tiān wǎn le, kuàngqiě hái zài xià yǔ, bié zǒu le.|Sudah malam, lagi pula masih hujan, jangan pergi.
倘若明天下雨，活动就取消。|Tǎngruò míngtiān xià yǔ, huódòng jiù qǔxiāo.|Seandainya besok hujan, acaranya batal.
他说这些，无非是想让你高兴。|Tā shuō zhèxiē, wúfēi shì xiǎng ràng nǐ gāoxìng.|Dia bicara begitu tak lain ingin membuatmu senang.
虚假的东西终究会被发现。|Xūjiǎ de dōngxi zhōngjiū huì bèi fāxiàn.|Yang palsu pada akhirnya akan ketahuan.` },
      { t: 'Pilihan: 宁愿, 宁肯, 唯独, 而已', zh: '宁愿 A，也不 B · 唯独… · 只是…而已', p: '',
        ex: `我宁愿走路，也不想坐他的车。|Wǒ nìngyuàn zǒulù, yě bù xiǎng zuò tā de chē.|Saya lebih rela jalan kaki daripada naik mobilnya.
他宁肯自己受苦，也不让孩子受苦。|Tā nìngkěn zìjǐ shòu kǔ, yě bú ràng háizi shòu kǔ.|Dia lebih suka menderita sendiri daripada anaknya menderita.
大家都到了，唯独他没来。|Dàjiā dōu dào le, wéidú tā méi lái.|Semua sudah tiba, hanya dia yang tidak datang.
别怕，只是一只小虫子而已。|Bié pà, zhǐshì yì zhī xiǎochóngzi éryǐ.|Jangan takut, itu cuma serangga kecil.` },
      { t: 'Berpikir: 思索, 琢磨, 斟酌, 酝酿, 思维', zh: '琢磨问题 · 斟酌字句 · 酝酿计划', p: '<b>琢磨</b> dibaca <b>zuómo</b> (memikirkan).',
        ex: `他思索了很久，还是很疑惑。|Tā sīsuǒ le hěn jiǔ, háishi hěn yíhuò.|Dia merenung lama, tetap saja bingung.
这件事你再琢磨琢磨。|Zhè jiàn shì nǐ zài zuómo zuómo.|Pikirkan lagi soal ini.
写信给客户，用词要斟酌。|Xiě xìn gěi kèhù, yòng cí yào zhēnzhuó.|Menulis surat kepada klien, pilihan kata harus dipertimbangkan.
这个计划酝酿了三年，进而变成了现实。|Zhège jìhuà yùnniàng le sān nián, jìn'ér biànchéng le xiànshí.|Rencana ini dimatangkan tiga tahun, lalu menjadi kenyataan.
要用辩证的思维看问题，不要走极端。|Yào yòng biànzhèng de sīwéi kàn wèntí, bú yào zǒu jíduān.|Lihatlah masalah dengan cara berpikir dialektis, jangan ekstrem.` },
      { t: 'Batin: 良心, 理智, 克制, 欲望, 修养', zh: '凭良心说 · 失去理智 · 克制欲望', p: '',
        ex: `做人要讲良心，有修养的人懂得克制自己。|Zuò rén yào jiǎng liángxīn, yǒu xiūyǎng de rén dǒngde kèzhì zìjǐ.|Hidup harus pakai nurani; orang yang berbudi tahu menahan diri.
欲望太多是痛苦的根源。|Yùwàng tài duō shì tòngkǔ de gēnyuán.|Terlalu banyak keinginan adalah akar penderitaan.
愈是困难，愈要保持理智。|Yù shì kùnnan, yù yào bǎochí lǐzhì.|Makin sulit, makin harus menjaga akal sehat.
他执着地寻觅真理，这个理想终身没有改变。|Tā zhízhuó de xúnmì zhēnlǐ, zhège lǐxiǎng zhōngshēn méiyǒu gǎibiàn.|Dia gigih mencari kebenaran, cita-cita itu tak berubah seumur hidup.
每种宗教都有自己的习俗。|Měi zhǒng zōngjiào dōu yǒu zìjǐ de xísú.|Setiap agama punya adatnya sendiri.
不要以为别人的帮助是理所当然的。|Bú yào yǐwéi biérén de bāngzhù shì lǐ suǒ dāng rán de.|Jangan menganggap bantuan orang lain sudah sewajarnya.
我们的努力也许微不足道，但亦有意义。|Wǒmen de nǔlì yěxǔ wēi bù zú dào, dàn yì yǒu yìyì.|Usaha kita mungkin tak berarti, tetapi tetap ada maknanya.
他智商很高，这次却做了不明智的选择。|Tā zhìshāng hěn gāo, zhè cì què zuò le bù míngzhì de xuǎnzé.|IQ-nya tinggi, tetapi kali ini pilihannya tidak bijak.
不努力就想成功，那是妄想。|Bù nǔlì jiù xiǎng chénggōng, nà shì wàngxiǎng.|Ingin berhasil tanpa usaha, itu khayalan.
跟以往一样，他把信连同照片一起寄给了家人，表达思念。|Gēn yǐwǎng yíyàng, tā bǎ xìn liántóng zhàopiàn yìqǐ jì gěi le jiārén, biǎodá sīniàn.|Seperti dulu, dia mengirim surat beserta foto kepada keluarga untuk menyatakan rindu.
那里的路泥泞不堪。|Nàlǐ de lù nínìng bùkān.|Jalan di sana becek tak karuan.` }
    ],
    dialogs: [
      { title: 'Rumah makan halal', lines: `
A|你吃不吃猪肉？|Nǐ chī bu chī zhūròu?|Kamu makan daging babi?
B|不吃，这是我们的宗教习惯。|Bù chī, zhè shì wǒmen de zōngjiào xíguàn.|Tidak, itu kebiasaan agama kami.
A|那咱们去清真饭馆吧，以免麻烦。|Nà zánmen qù qīngzhēn fànguǎn ba, yǐmiǎn máfan.|Kalau begitu ke rumah makan halal saja, supaya tidak repot.
B|太好了，谢谢你想得这么周到。|Tài hǎo le, xièxie nǐ xiǎng de zhème zhōudào.|Bagus, terima kasih sudah memikirkannya.
A|学校后面就有一家，羊肉面特别有名。|Xuéxiào hòumiàn jiù yǒu yì jiā, yángròu miàn tèbié yǒumíng.|Di belakang kampus ada satu, mi kambingnya terkenal.
B|真的？我来了半年，一直不知道！|Zhēn de? Wǒ lái le bàn nián, yìzhí bù zhīdào!|Sungguh? Sudah setengah tahun di sini aku tidak tahu!
A|况且价钱也便宜，快走！|Kuàngqiě jiàqián yě piányi, kuài zǒu!|Lagi pula harganya murah, ayo!` }
    ],
    reading: { title: '鱼之乐', id: 'Kebahagiaan ikan', lines: `
有一天，庄子和好朋友惠子在濠水的桥上散步。|Yǒu yì tiān, Zhuāngzǐ hé hǎo péngyou Huìzǐ zài Háo Shuǐ de qiáo shang sàn bù.|Suatu hari Zhuangzi dan sahabatnya Huizi berjalan-jalan di jembatan Sungai Hao.
河水清澈，一群小鱼在水里慢慢地游来游去。|Héshuǐ qīngchè, yì qún xiǎoyú zài shuǐ li mànmàn de yóu lái yóu qù.|Air sungainya jernih, sekawanan ikan kecil berenang perlahan ke sana kemari.
庄子说：“你看，这些鱼游得多自在，这就是鱼的快乐啊！”|Zhuāngzǐ shuō: "Nǐ kàn, zhèxiē yú yóu de duō zì zai, zhè jiù shì yú de kuàilè a!"|Zhuangzi berkata: “Lihat, ikan-ikan ini berenang begitu bebas, itulah kebahagiaan ikan!”
惠子最喜欢辩论，马上问：“你不是鱼，怎么知道鱼快乐呢？”|Huìzǐ zuì xǐhuan biànlùn, mǎshàng wèn: "Nǐ bú shì yú, zěnme zhīdào yú kuàilè ne?"|Huizi yang paling suka berdebat langsung bertanya: “Kamu bukan ikan, dari mana kamu tahu ikan bahagia?”
庄子笑着说：“你不是我，怎么知道我不知道鱼快乐呢？”|Zhuāngzǐ xiào zhe shuō: "Nǐ bú shì wǒ, zěnme zhīdào wǒ bù zhīdào yú kuàilè ne?"|Zhuangzi tersenyum: “Kamu bukan aku, dari mana kamu tahu aku tidak tahu ikan bahagia?”
惠子说：“我不是你，当然不知道你；可是你也不是鱼，所以你也不知道鱼快乐，这不就很清楚了吗？”|Huìzǐ shuō: "Wǒ bú shì nǐ, dāngrán bù zhīdào nǐ; kěshì nǐ yě bú shì yú, suǒyǐ nǐ yě bù zhīdào yú kuàilè, zhè bú jiù hěn qīngchu le ma?"|Huizi berkata: “Aku bukan kamu, tentu tak tahu dirimu; tetapi kamu juga bukan ikan, jadi kamu pun tak tahu ikan bahagia. Bukankah sudah jelas?”
庄子说：“咱们回到开头吧。你问我‘怎么知道鱼快乐’，说明你已经知道我知道，才来问我的。我就是在这座桥上知道的啊！”|Zhuāngzǐ shuō: "Zánmen huídào kāi tóu ba. Nǐ wèn wǒ 'zěnme zhīdào yú kuàilè', shuōmíng nǐ yǐjīng zhīdào wǒ zhīdào, cái lái wèn wǒ de. Wǒ jiù shì zài zhè zuò qiáo shang zhīdào de a!"|Zhuangzi berkata: “Mari kembali ke awal. Kamu bertanya ‘dari mana kamu tahu ikan bahagia’, berarti kamu sudah tahu bahwa aku tahu, baru bertanya. Aku tahu dari atas jembatan ini!”
两千多年来，人们一直在讨论，到底谁说得有道理。你觉得呢？|Liǎngqiān duō nián lái, rénmen yìzhí zài tǎolùn, dàodǐ shéi shuō de yǒu dàolǐ. Nǐ juéde ne?|Selama dua ribu tahun lebih orang terus berdebat siapa yang benar. Menurutmu?`,
      qs: [
        ['庄子为什么觉得鱼很快乐？', '鱼游得很自在', '鱼在吃东西', '鱼很多', '惠子告诉他的', 'Teks: 这些鱼游得多自在，这就是鱼的快乐啊！'],
        ['惠子的第一个问题是什么？', '你怎么知道鱼快乐', '鱼在哪儿', '桥是谁修的', '你会不会游泳', 'Teks: 你不是鱼，怎么知道鱼快乐呢？'],
        ['惠子是一个什么样的人？', '喜欢辩论', '喜欢钓鱼', '不爱说话', '没有朋友', 'Teks: 惠子最喜欢辩论.'],
        ['关于这次辩论，后来的人怎么样？', '一直在讨论谁有道理', '都觉得惠子对', '都忘记了', '都觉得庄子错了', 'Teks: 人们一直在讨论，到底谁说得有道理.']
      ] },
    note: `<p>Dialog ini dari <b>《庄子·秋水》</b>. Judul aslinya memakai tata bahasa klasik: 之 = 的, jadi 鱼之乐 = 鱼的快乐.</p>
<p><b>禁</b> dalam 不禁 dibaca <b>jīn</b> (menahan), sedangkan 禁止 dibaca jìn. <b>宁</b> dalam 宁愿, 宁肯 dibaca <b>nìng</b>. Kosakata bantu: <b>自在</b> (zìzai) bebas santai, <b>猪肉</b> (zhūròu) daging babi, <b>泥泞</b> (nínìng) becek, <b>虫子</b> (chóngzi) serangga.</p>
<p>Kata dari pelajaran berikutnya: <b>往事</b> (wǎngshì) kenangan masa lalu.</p>`
  },
  {
    id: '6-43', title: 'Menggambarkan keadaan', zh: '桃花源',
    goals: ['Melukiskan keadaan benda, tempat dan suasana', 'Membedakan 过度, 过于 dan 过渡', 'Memakai 一向, 一贯 dan 一度'],
    words: `
庞大|pángdà|sangat besar|6
细致|xìzhì|teliti, halus|6
漫长|màncháng|sangat panjang (waktu, jalan)|6
短促|duǎncù|singkat, pendek|6
狭窄|xiázhǎi|sempit|6
浓厚|nónghòu|kental, kuat (minat, suasana)|6
雄厚|xiónghòu|kuat (modal, tenaga)|6
深沉|shēnchén|dalam, tidak mudah terbaca|6
坚硬|jiānyìng|keras|6
坚实|jiānshí|kokoh|6
脆弱|cuìruò|rapuh|6
柔和|róuhé|lembut|6
锋利|fēnglì|tajam|6|🔪
尖锐|jiānruì|tajam, runcing; kritis|6
凹凸|āotū|tidak rata, cekung-cembung|6
混乱|hùnluàn|kacau|6
夹杂|jiāzá|bercampur|6
荒凉|huāngliáng|gersang dan sepi|6
荒谬|huāngmiù|tidak masuk akal, absurd|6
荒唐|huāngtáng|keterlaluan, konyol|6
古怪|gǔguài|aneh, ganjil|6
罕见|hǎnjiàn|jarang terlihat|6
平凡|píngfán|biasa, sederhana|6
平坦|píngtǎn|rata, datar|6
典型|diǎnxíng|khas, tipikal|6
显著|xiǎnzhù|nyata, mencolok|6
异常|yìcháng|tidak normal; luar biasa|6
迟缓|chíhuǎn|lamban|6
草率|cǎoshuài|sembrono|6
盲目|mángmù|membabi buta|6
慎重|shènzhòng|hati-hati, berpikir matang|6
郑重|zhèngzhòng|khidmat, sungguh-sungguh|6
重叠|chóngdié|bertumpuk|6
颠倒|diāndǎo|terbalik|6
零星|língxīng|sedikit-sedikit, sporadis|6
类似|lèisì|serupa|6
暧昧|àimèi|tidak jelas, ambigu|6
胡乱|húluàn|asal-asalan|6
一贯|yíguàn|selalu begitu, konsisten|6
一向|yíxiàng|selama ini|6
一度|yídù|pernah suatu waktu|6
一目了然|yí mù liǎo rán|jelas sekali dilihat|6
持久|chíjiǔ|tahan lama|6
过度|guòdù|berlebihan|6
过于|guòyú|terlalu|6
过渡|guòdù|peralihan|6
饱和|bǎohé|jenuh, penuh|6
闭塞|bìsè|terisolasi, tertutup|6
挺拔|tǐngbá|tegak menjulang|6
曲折|qūzhé|berliku-liku|6`,
    grammar: [
      { t: 'Tiga 过: 过度, 过于, 过渡', zh: '过度疲劳 · 过于 + kata sifat · 过渡时期', p: '<b>过度</b> kata sifat, <b>过于</b> kata keterangan, <b>过渡</b> = beralih dari satu tahap ke tahap lain.',
        ex: `过度用手机对眼睛不好。|Guòdù yòng shǒujī duì yǎnjing bù hǎo.|Memakai ponsel berlebihan tidak baik bagi mata.
你过于紧张了，放松一点儿。|Nǐ guòyú jǐnzhāng le, fàngsōng yìdiǎnr.|Kamu terlalu tegang, rileks sedikit.
从学生过渡到上班族，需要一段时间。|Cóng xuésheng guòdù dào shàngbānzú, xūyào yí duàn shíjiān.|Beralih dari pelajar menjadi pekerja perlu waktu.` },
      { t: 'Selama ini: 一向, 一贯, 一度', zh: '一向很准时 · 一贯的作风 · 一度中断', p: '<b>一度</b> hanya pernah pada suatu masa.',
        ex: `他一向准时，今天却迟到了。|Tā yíxiàng zhǔnshí, jīntiān què chídào le.|Selama ini dia tepat waktu, hari ini malah terlambat.
认真是她一贯的态度。|Rènzhēn shì tā yíguàn de tàidu.|Kesungguhan adalah sikapnya yang konsisten.
这个行业一度很热，现在已经饱和了。|Zhège hángyè yídù hěn rè, xiànzài yǐjīng bǎohé le.|Bidang ini pernah ramai, sekarang sudah jenuh.` },
      { t: 'Benda: 坚硬, 锋利, 凹凸, 重叠, 平坦', zh: '坚硬的石头 · 锋利的刀 · 凹凸不平 · 平坦的大路', p: '',
        ex: `这把刀很锋利，小心手。|Zhè bǎ dāo hěn fēnglì, xiǎoxīn shǒu.|Pisau ini sangat tajam, hati-hati tanganmu.
木头太坚硬，要用尖锐的工具。|Mùtou tài jiānyìng, yào yòng jiānruì de gōngjù.|Kayunya terlalu keras, harus pakai alat yang runcing.
山路凹凸不平，走到山下才平坦起来。|Shānlù āotū bù píng, zǒudào shān xià cái píngtǎn qǐlai.|Jalan gunungnya tidak rata, sesampai di bawah barulah datar.
远处的山重叠在一起，道路曲折。|Yuǎnchù de shān chóngdié zài yìqǐ, dàolù qūzhé.|Gunung-gunung di kejauhan bertumpuk, jalannya berliku.
路边的大树又高又挺拔。|Lùbiān de dàshù yòu gāo yòu tǐngbá.|Pohon besar di tepi jalan tinggi dan tegak menjulang.` },
      { t: 'Sikap dan keputusan: 慎重, 郑重, 草率, 盲目', zh: '慎重考虑 · 郑重宣布 · 草率决定 · 盲目相信', p: '',
        ex: `买房子是大事，要慎重考虑，不能草率。|Mǎi fángzi shì dàshì, yào shènzhòng kǎolǜ, bù néng cǎoshuài.|Membeli rumah urusan besar, harus dipikir matang, jangan sembrono.
校长郑重地宣布了比赛结果。|Xiàozhǎng zhèngzhòng de xuānbù le bǐsài jiéguǒ.|Kepala sekolah dengan khidmat mengumumkan hasil lomba.
不要盲目相信广告。|Bú yào mángmù xiāngxìn guǎnggào.|Jangan membabi buta percaya iklan.` },
      { t: 'Aneh dan kacau: 荒唐, 荒谬, 古怪, 混乱, 颠倒', zh: '荒唐的要求 · 荒谬的结论 · 黑白颠倒', p: '',
        ex: `这种荒谬的结论，谁会相信？|Zhè zhǒng huāngmiù de jiélùn, shéi huì xiāngxìn?|Kesimpulan absurd begini, siapa yang percaya?
他脾气古怪，常常提出荒唐的要求。|Tā píqi gǔguài, chángcháng tíchū huāngtáng de yāoqiú.|Tabiatnya aneh, sering mengajukan permintaan konyol.
停电以后，商场里一片混乱。|Tíngdiàn yǐhòu, shāngchǎng li yí piàn hùnluàn.|Setelah listrik padam, mal itu kacau.
你把两个字的顺序颠倒了。|Nǐ bǎ liǎng ge zì de shùnxù diāndǎo le.|Kamu membalik urutan dua huruf itu.` },
      { t: 'Lainnya', zh: '浓厚的兴趣 · 雄厚的资金 · 显著的进步', p: '',
        ex: `她对中国历史有浓厚的兴趣，进步很显著。|Tā duì Zhōngguó lìshǐ yǒu nónghòu de xìngqù, jìnbù hěn xiǎnzhù.|Dia berminat besar pada sejarah Tiongkok, kemajuannya nyata.
那家公司规模庞大，资金雄厚。|Nà jiā gōngsī guīmó pángdà, zījīn xiónghòu.|Perusahaan itu sangat besar dan modalnya kuat.
友情有时候很坚实，有时候也很脆弱。|Yǒuqíng yǒu shíhou hěn jiānshí, yǒu shíhou yě hěn cuìruò.|Persahabatan kadang kokoh, kadang juga rapuh.
漫长的冬天过去了，这里不再荒凉。|Màncháng de dōngtiān guòqù le, zhèlǐ bú zài huāngliáng.|Musim dingin yang panjang berlalu, tempat ini tak lagi gersang.
楼梯又陡又狭窄，老人动作迟缓，要慢慢走。|Lóutī yòu dǒu yòu xiázhǎi, lǎorén dòngzuò chíhuǎn, yào mànmàn zǒu.|Tangganya curam dan sempit; lansia itu geraknya lamban, harus pelan-pelan.
外面下着零星的小雪，夹杂着雨点。|Wàimiàn xià zhe língxīng de xiǎoxuě, jiāzá zhe yǔdiǎn.|Di luar turun salju tipis bercampur tetesan hujan.
灯光柔和，音乐深沉，她的呼吸却异常短促。|Dēngguāng róuhé, yīnyuè shēnchén, tā de hūxī què yìcháng duǎncù.|Cahayanya lembut, musiknya dalam, tetapi napasnya pendek tak wajar.
这种病很罕见，不过以前有过类似的情况。|Zhè zhǒng bìng hěn hǎnjiàn, búguò yǐqián yǒu guo lèisì de qíngkuàng.|Penyakit ini langka, tetapi dulu pernah ada kasus serupa.
他工作细致，图表一目了然。|Tā gōngzuò xìzhì, túbiǎo yí mù liǎo rán.|Kerjanya teliti, tabelnya langsung jelas dilihat.
他胡乱写了几句，态度很暧昧。|Tā húluàn xiě le jǐ jù, tàidu hěn àimèi.|Dia menulis beberapa kalimat asal-asalan, sikapnya tidak jelas.
山区一度很闭塞，现在通了火车。|Shānqū yídù hěn bìsè, xiànzài tōng le huǒchē.|Daerah pegunungan dulu terisolasi, sekarang sudah dilalui kereta.
这双鞋又便宜又持久。|Zhè shuāng xié yòu piányi yòu chíjiǔ.|Sepatu ini murah dan tahan lama.
他是一个典型的北方人。|Tā shì yí ge diǎnxíng de běifāng rén.|Dia orang utara yang khas.
平凡的人也能做出不平凡的事。|Píngfán de rén yě néng zuòchū bù píngfán de shì.|Orang biasa pun bisa melakukan hal luar biasa.` }
    ],
    dialogs: [
      { title: 'Kamar baru', lines: `
A|你的新房间怎么样？|Nǐ de xīn fángjiān zěnmeyàng?|Kamar barumu bagaimana?
B|有点儿狭窄，但是光线很柔和，我挺喜欢。|Yǒudiǎnr xiázhǎi, dànshì guāngxiàn hěn róuhé, wǒ tǐng xǐhuan.|Agak sempit, tapi cahayanya lembut, aku suka.
A|东西放得下吗？|Dōngxi fàng de xià ma?|Barangnya muat?
B|书太多了，只好重叠着放。现在一片混乱！|Shū tài duō le, zhǐhǎo chóngdié zhe fàng. Xiànzài yí piàn hùnluàn!|Bukunya kebanyakan, terpaksa ditumpuk. Sekarang kacau!
A|我周末去帮你收拾，做几个标签，一目了然。|Wǒ zhōumò qù bāng nǐ shōushi, zuò jǐ ge biāoqiān, yí mù liǎo rán.|Akhir pekan kubantu bereskan, kita buat label supaya langsung jelas.
B|你一向这么热心，太感谢了！|Nǐ yíxiàng zhème rèxīn, tài gǎnxiè le!|Kamu memang selalu baik hati, terima kasih banyak!
A|别客气，请我吃碗面就行。|Bié kèqi, qǐng wǒ chī wǎn miàn jiù xíng.|Sama-sama, traktir aku semangkuk mi saja.` }
    ],
    reading: { title: '桃花源', id: 'Negeri Bunga Persik', lines: `
一千六百多年前，诗人陶渊明写了一个故事。|Yìqiān liùbǎi duō nián qián, shīrén Táo Yuānmíng xiě le yí ge gùshi.|Lebih dari seribu enam ratus tahun lalu penyair Tao Yuanming menulis sebuah cerita.
武陵有一个渔民，有一天划着小船沿着小河走，忘了走了多远。忽然，他看见一片桃花林，两边没有别的树，花瓣落了一地，美丽异常。|Wǔlíng yǒu yí ge yúmín, yǒu yì tiān huá zhe xiǎochuán yán zhe xiǎohé zǒu, wàng le zǒu le duō yuǎn. Hūrán, tā kànjiàn yí piàn táohuā lín, liǎngbiān méiyǒu biéde shù, huābàn là le yí de, měilì yìcháng.|Di Wuling ada seorang nelayan. Suatu hari dia mendayung menyusuri sungai kecil sampai lupa sejauh mana. Tiba-tiba dia melihat hutan bunga persik; di kedua tepinya tak ada pohon lain, kelopak berguguran di tanah, luar biasa indah.
树林的尽头是一座山，山上有个小洞。他下了船，从洞口走进去。开始的时候很狭窄，只能走一个人；又走了几十步，前面忽然开阔起来。|Shùlín de jìntóu shì yí zuò shān, shān shang yǒu ge xiǎo dòng. Tā xià le chuán, cóng dòngkǒu zǒu jìnqu. Kāishǐ de shíhou hěn xiázhǎi, zhǐ néng zǒu yí ge rén; yòu zǒu le jǐshí bù, qiánmiàn hūrán kāikuò qǐlai.|Di ujung hutan ada gunung dengan lubang kecil. Dia turun dari perahu dan masuk. Mula-mula sempit, hanya cukup seorang; beberapa puluh langkah kemudian, di depannya tiba-tiba terbuka luas.
土地平坦，房子整齐，田里有人种地，老人和孩子都很快乐。|Tǔdì píngtǎn, fángzi zhěngqí, tián li yǒu rén zhòng dì, lǎorén hé háizi dōu hěn kuàilè.|Tanahnya datar, rumah-rumahnya rapi, orang bertani di ladang, orang tua dan anak-anak gembira.
村里人看见他，非常惊讶，马上请他到家里喝酒吃饭。他们说：“我们的祖先为了躲避战争，带着家人来到这里，再也没有出去过。现在外面是什么朝代？”|Cūn li rén kànjiàn tā, fēicháng jīngyà, mǎshàng qǐng tā dào jiā li hē jiǔ chī fàn. Tāmen shuō: "Wǒmen de zǔxiān wèile duǒ bì zhànzhēng, dài zhe jiārén láidào zhèlǐ, zài yě méiyǒu chūqu guo. Xiànzài wàimiàn shì shénme cháodài?"|Penduduk desa terkejut melihatnya dan segera mengundangnya makan minum. Kata mereka: “Leluhur kami membawa keluarga ke sini untuk menghindari perang dan tak pernah keluar lagi. Sekarang di luar dinasti apa?”
渔民住了几天才离开。村里人说：“这里的事，不值得对外面的人说。”|Yúmín zhù le jǐ tiāncái líkāi. Cūn li rén shuō: "Zhèlǐ de shì, bù zhídé duì wàimiàn de rén shuō."|Nelayan itu tinggal beberapa hari lalu pergi. Penduduk berkata: “Tentang tempat ini, tak perlu diceritakan kepada orang luar.”
可是他一路上做了记号，回去就告诉了别人。奇怪的是，后来谁也找不到那条路了。|Kěshì tā yí lùshang zuò le jìhao, huíqu jiù gàosu le biérén. Qíguài de shì, hòulái shéi yě zhǎobudào nà tiáo lù le.|Namun sepanjang jalan dia membuat tanda dan sepulangnya bercerita kepada orang lain. Anehnya, kemudian tak seorang pun bisa menemukan jalan itu.
直到今天，中国人还把美好、安静的地方叫作“世外桃源”。|Zhí dào jīntiān, Zhōngguó rén hái bǎ měihǎo, ānjìng de dìfang jiào zuò "shì wài táoyuán".|Sampai sekarang orang Tiongkok menyebut tempat yang indah dan tenang “negeri persik di luar dunia”.`,
      qs: [
        ['渔民在小河边看见了什么？', '一片桃花林', '一座城市', '一条大船', '一群军队', 'Teks: 忽然，他看见一片桃花林.'],
        ['山洞里面开始的时候怎么样？', '很狭窄', '很开阔', '很热', '很亮', 'Teks: 开始的时候很狭窄，只能走一个人.'],
        ['村里人的祖先为什么来这里？', '躲避战争', '做生意', '找桃花', '看亲戚', 'Teks: 我们的祖先为了躲避战争，带着家人来到这里.'],
        ['后来别人找到那个地方了吗？', '没有', '找到了', '只有皇帝找到了', '渔民又去了一次', 'Teks: 后来谁也找不到那条路了.']
      ] },
    note: `<p>Kisah ini diringkas dari <b>《桃花源记》</b> karya Tao Yuanming (Dinasti Jin Timur), karya sastra yang dihafal pelajar Tiongkok. Tempatnya khayalan.</p>
<p><b>重叠</b> dibaca <b>chóng</b>dié. <b>曲折</b> dibaca <b>qū</b>zhé. <b>闭塞</b> dibaca bì<b>sè</b>, tetapi 塞 (menyumbat) dibaca sāi. Kosakata bantu: <b>桃花林</b> (táohuālín) hutan bunga persik, <b>花瓣</b> (huābàn) kelopak, <b>尽头</b> (jìntóu) ujung, <b>记号</b> (jìhao) tanda, <b>划</b> (huá) mendayung, <b>标签</b> (biāoqiān) label.</p>`
  },
  {
    id: '6-44', title: 'Prosedur dan pekerjaan', zh: '小章的一天',
    goals: ['Mengikuti prosedur kantor: melapor, mengajukan, mengesahkan', 'Membedakan 请示, 请教 dan 提示', 'Membedakan 终止, 中断, 撤销 dan 延期'],
    words: `
给予|jǐyǔ|memberi (bantuan, dukungan)|6
赋予|fùyǔ|memberikan (makna, tugas)|6
施加|shījiā|memberikan (tekanan)|6
施展|shīzhǎn|mengerahkan (kemampuan)|6
提示|tíshì|petunjuk; mengingatkan|6|💡
请示|qǐngshì|meminta petunjuk atasan|6
请教|qǐngjiào|meminta nasihat|6
批判|pīpàn|mengkritik (ide)|6
评估|pínggū|menilai, mengevaluasi|6
评论|pínglùn|mengomentari; ulasan|6
撤销|chèxiāo|mencabut, membatalkan|6
终止|zhōngzhǐ|mengakhiri|6
中断|zhōngduàn|terputus|6
延伸|yánshēn|memanjang, meluas|6
延期|yánqī|menunda|6
附件|fùjiàn|lampiran|6|📎
附属|fùshǔ|bernaung di bawah, afiliasi|6
副|fù|wakil; pasang|6
兜|dōu|saku; membawa|6
充当|chōngdāng|berperan sebagai|6
负担|fùdān|beban; menanggung|6
着手|zhuóshǒu|mulai menggarap|6
动手|dòngshǒu|mulai mengerjakan; memukul|6
搁|gē|menaruh; menunda|6
遭遇|zāoyù|mengalami (hal buruk)|6
遮挡|zhēdǎng|menghalangi (pandangan, cahaya)|6
牵|qiān|menggandeng, menuntun|6
牵扯|qiānchě|menyangkut, menyeret|6
牵制|qiānzhì|mengikat gerak|6
涉及|shèjí|menyangkut|6
关照|guānzhào|menjaga, membantu|6
照样|zhàoyàng|tetap saja|6
拨|bō|memutar (nomor); mengalokasikan|6
招标|zhāobiāo|membuka tender|6
招收|zhāoshōu|menerima (murid, pegawai)|6
涌现|yǒngxiàn|bermunculan|6
泄气|xièqì|patah semangat|6
申报|shēnbào|melaporkan, mendaftarkan|6
盖章|gàizhāng|membubuhkan cap|6
年度|niándù|tahun (anggaran)|6
为期|wéiqī|berjangka waktu|6
就近|jiùjìn|di tempat terdekat|6
助理|zhùlǐ|asisten|6
做主|zuòzhǔ|mengambil keputusan|6
间隔|jiàngé|jarak, selang|6
解散|jiěsàn|membubarkan|6
初步|chūbù|tahap awal|6
档次|dàngcì|kelas, mutu|6
把关|bǎguān|menjaga mutu, mengawasi|6
次序|cìxù|urutan|6`,
    grammar: [
      { t: 'Bertanya: 请示, 请教, 提示', zh: '向领导请示 · 向老师请教 · 给个提示', p: '<b>请示</b> ke atasan untuk minta keputusan, <b>请教</b> untuk minta ilmu.',
        ex: `这件事我不能做主，要请示经理。|Zhè jiàn shì wǒ bù néng zuòzhǔ, yào qǐngshì jīnglǐ.|Soal ini saya tak bisa memutuskan, harus minta petunjuk manajer.
我想向您请教一个问题。|Wǒ xiǎng xiàng nín qǐngjiào yí ge wèntí.|Saya ingin minta nasihat Anda tentang satu hal.
猜不出来？我给你一个提示。|Cāi bu chūlai? Wǒ gěi nǐ yí ge tíshì.|Tidak bisa menebak? Kuberi satu petunjuk.` },
      { t: 'Berhenti: 终止, 中断, 撤销, 延期, 解散', zh: '终止合同 · 通话中断 · 撤销决定 · 会议延期 · 解散队伍', p: '',
        ex: `双方决定终止合同。|Shuāngfāng juédìng zhōngzhǐ hétong.|Kedua pihak memutuskan mengakhiri kontrak.
因为大雨，通话中断了，会议也延期了。|Yīnwèi dàyǔ, tōnghuà zhōngduàn le, huìyì yě yánqī le.|Karena hujan lebat, telepon terputus dan rapat pun ditunda.
学校撤销了对他的处分。|Xuéxiào chèxiāo le duì tā de chǔfèn.|Sekolah mencabut sanksinya.
比赛结束以后，球队就解散了。|Bǐsài jiéshù yǐhòu, qiúduì jiù jiěsàn le.|Setelah pertandingan selesai, tim itu dibubarkan.` },
      { t: 'Memberi: 给予, 赋予, 施加, 施展', zh: '给予帮助 · 赋予意义 · 施加压力 · 施展才能', p: '<b>给予</b> dibaca <b>jǐ</b>yǔ.',
        ex: `同事们给予了我很多帮助。|Tóngshìmen jǐyǔ le wǒ hěn duō bāngzhù.|Rekan-rekan memberi saya banyak bantuan.
家长不要给孩子施加太大的压力。|Jiāzhǎng bú yào gěi háizi shījiā tài dà de yālì.|Orang tua jangan memberi tekanan terlalu besar pada anak.
这份工作让她有机会施展才能。|Zhè fèn gōngzuò ràng tā yǒu jīhuì shīzhǎn cáinéng.|Pekerjaan ini memberinya kesempatan mengerahkan bakat.
时代赋予了这个词新的意义。|Shídài fùyǔ le zhège cí xīn de yìyì.|Zaman memberi kata ini makna baru.` },
      { t: 'Menyangkut: 涉及, 牵扯, 牵制', zh: '涉及很多人 · 牵扯进来 · 互相牵制', p: '',
        ex: `这个问题涉及很多部门，不要把别人牵扯进来。|Zhège wèntí shèjí hěn duō bùmén, bú yào bǎ biérén qiānchě jìnlai.|Masalah ini menyangkut banyak bagian, jangan menyeret orang lain.
两个队互相牵制，谁也赢不了。|Liǎng ge duì hùxiāng qiānzhì, shéi yě yíng bu liǎo.|Kedua tim saling mengunci, tak ada yang bisa menang.` },
      { t: 'Kantor: 附件, 盖章, 申报, 招标, 评估, 年度', zh: '发附件 · 签字盖章 · 申报项目 · 公开招标', p: '',
        ex: `请看附件里的年度报告。|Qǐng kàn fùjiàn li de niándù bàogào.|Silakan lihat laporan tahunan di lampiran.
申报表要签字，还要盖章。|Shēnbàobiǎo yào qiān zì, hái yào gàizhāng.|Formulir pengajuan harus ditandatangani dan dicap.
工程已经公开招标，专家做了初步评估。|Gōngchéng yǐjīng gōngkāi zhāobiāo, zhuānjiā zuò le chūbù pínggū.|Proyek itu sudah ditenderkan terbuka, para ahli membuat penilaian awal.
新产品由副经理把关，档次提高了。|Xīn chǎnpǐn yóu fù jīnglǐ bǎguān, dàngcì tígāo le.|Produk baru diawasi wakil manajer, mutunya naik.
培训为期两周，请就近报名。|Péixùn wéiqī liǎng zhōu, qǐng jiùjìn bào míng.|Pelatihannya berlangsung dua minggu, silakan mendaftar di tempat terdekat.` },
      { t: 'Bertindak: 着手, 动手, 充当, 照样', zh: '着手准备 · 自己动手 · 充当翻译 · 照样去', p: '<b>着手</b> dibaca <b>zhuó</b>shǒu.',
        ex: `公司已经着手准备明年的计划。|Gōngsī yǐjīng zhuóshǒu zhǔnbèi míngnián de jìhuà.|Perusahaan sudah mulai menyiapkan rencana tahun depan.
别等了，咱们自己动手吧。|Bié děng le, zánmen zìjǐ dòngshǒu ba.|Jangan menunggu, ayo kerjakan sendiri.
他在会议上充当翻译。|Tā zài huìyì shang chōngdāng fānyì.|Dia bertindak sebagai penerjemah di rapat.
下着大雨，他照样去跑步。|Xià zhe dàyǔ, tā zhàoyàng qù pǎo bù.|Hujan deras pun dia tetap pergi lari.` },
      { t: 'Lainnya', zh: '搁 · 兜 · 牵 · 拨 · 间隔', p: '',
        ex: `把包搁在椅子上，手机别放在兜里。|Bǎ bāo gē zài yǐzi shang, shǒujī bié fàng zài dōu li.|Taruh tas di kursi, jangan simpan ponsel di saku.
妈妈牵着孩子过马路。|Māma qiān zhe háizi guò mǎlù.|Ibu menggandeng anak menyeberang jalan.
两棵树间隔三米，不会遮挡阳光。|Liǎng kē shù jiàngé sān mǐ, bú huì zhēdǎng yángguāng.|Kedua pohon berjarak tiga meter, takkan menghalangi matahari.
有急事请拨这个号码。|Yǒu jíshì qǐng bō zhège hàomǎ.|Kalau ada hal mendesak, putar nomor ini.
这条地铁线要延伸到机场。|Zhè tiáo dìtiě xiàn yào yánshēn dào jīchǎng.|Jalur metro ini akan diperpanjang ke bandara.
大学的附属医院今年招收三十名护士。|Dàxué de fùshǔ yīyuàn jīnnián zhāoshōu sānshí míng hùshi.|Rumah sakit afiliasi universitas tahun ini menerima tiga puluh perawat.
请按次序上车。|Qǐng àn cìxù shàng chē.|Silakan naik sesuai urutan.
近几年涌现了很多年轻作家，有人赞美，也有人批判。|Jìn jǐ nián yǒngxiàn le hěn duō niánqīng zuòjiā, yǒu rén zànměi, yě yǒu rén pīpàn.|Beberapa tahun ini banyak penulis muda bermunculan; ada yang memuji, ada juga yang mengkritik.
他遭遇了很多失败，但是从不泄气。|Tā zāoyù le hěn duō shībài, dànshì cóng bú xièqì.|Dia banyak mengalami kegagalan, tetapi tak pernah patah semangat.
孩子上大学以后，家里的负担重了。|Háizi shang dàxué yǐhòu, jiā li de fùdān zhòng le.|Setelah anaknya kuliah, beban keluarga bertambah.
网上对这部电影的评论很多。|Wǎngshàng duì zhè bù diànyǐng de pínglùn hěn duō.|Di internet banyak ulasan tentang film ini.` }
    ],
    dialogs: [
      { title: 'Asisten baru', lines: `
A|您好，我是新来的助理，请多关照！|Nín hǎo, wǒ shì xīn lái de zhùlǐ, qǐng duō guānzhào!|Halo, saya asisten baru, mohon bantuannya!
B|欢迎！先熟悉一下情况，有问题随时问我。|Huānyíng! Xiān shúxī yíxià qíngkuàng, yǒu wèntí suíshí wèn wǒ.|Selamat datang! Kenali dulu keadaannya, kalau ada pertanyaan tanya saja kapan pun.
A|这份合同要给谁盖章？|Zhè fèn hétong yào gěi shéi gàizhāng?|Kontrak ini harus dicap siapa?
B|先请赵经理签字，再去三楼盖章，次序别弄错了。|Xiān qǐng Zhào jīnglǐ qiān zì, zài qù sān lóu gàizhāng, cìxù bié nòngcuò le.|Minta tanda tangan manajer Zhao dulu, baru dicap di lantai tiga; urutannya jangan salah.
A|如果经理不在呢？|Rúguǒ jīnglǐ bú zài ne?|Kalau manajer tidak ada?
B|那就搁在桌子上，给他发个短信提示一下。|Nà jiù gē zài zhuōzi shang, gěi tā fā ge duǎnxìn tíshì yíxià.|Taruh saja di mejanya dan kirim pesan untuk mengingatkan.
A|明白了，谢谢您！|Míngbai le, xièxie nín!|Paham, terima kasih!` }
    ],
    reading: { title: '小章的一天', id: 'Sehari bersama Stempel Kecil', lines: `
大家好，我是一枚小小的章，住在一家公司三楼的抽屉里。|Dàjiā hǎo, wǒ shì yì méi xiǎoxiǎo de zhāng, zhù zài yì jiā gōngsī sān lóu de chōuti li.|Halo semua, aku stempel kecil yang tinggal di dalam laci lantai tiga sebuah perusahaan.
别看我个子小，没有我，什么文件都不算数。所以每天从早到晚，都有人来找我。|Bié kàn wǒ gèzi xiǎo, méiyǒu wǒ, shénme wénjiàn dōu bú suànshù. Suǒyǐ měi tiān cóng zǎo dào wǎn, dōu yǒu rén lái zhǎo wǒ.|Jangan lihat tubuhku kecil; tanpa aku, dokumen apa pun tidak sah. Jadi dari pagi sampai malam selalu ada yang mencariku.
早上九点，新来的助理小田跑上来：“请给这份合同盖个章！”可是经理还没签字。她只好跑回一楼。|Zǎoshang jiǔ diǎn, xīn lái de zhùlǐ Xiǎo Tián pǎo shànglai: "Qǐng gěi zhè fèn hétong gài ge zhāng!" Kěshì jīnglǐ hái méi qiān zì. Tā zhǐhǎo pǎohuí yì lóu.|Pukul sembilan pagi, asisten baru Xiao Tian berlari naik: “Tolong cap kontrak ini!” Padahal manajer belum tanda tangan. Terpaksa dia lari kembali ke lantai satu.
十点，她又来了。这次签字有了，附件却忘在了桌子上。|Shí diǎn, tā yòu lái le. Zhè cì qiān zì yǒu le, fùjiàn què wàng zài le zhuōzi shang.|Pukul sepuluh dia datang lagi. Kali ini tanda tangannya ada, tetapi lampirannya tertinggal di meja.
十一点，附件拿来了，日期又写错了。小田一天跑了八次楼梯，累得坐在地上，差点儿泄气。|Shíyī diǎn, fùjiàn ná lái le, rìqī yòu xiěcuò le. Xiǎo Tián yì tiān pǎo le bā cì lóutī, lèi de zuò zài dìshang, chàdiǎnr xièqì.|Pukul sebelas lampirannya dibawa, tanggalnya salah tulis. Xiao Tian delapan kali naik turun tangga sehari, duduk di lantai kelelahan, nyaris patah semangat.
晚上，她没有回家，而是动手写了一张纸：第一步做什么，第二步找谁，需要哪些附件，画得一目了然。|Wǎnshang, tā méiyǒu huíjiā, ér shì dòngshǒu xiě le yì zhāng zhǐ: dì-yī bù zuò shénme, dì-èr bù zhǎo shéi, xūyào nǎxiē fùjiàn, huà de yí mù liǎo rán.|Malamnya dia tidak pulang, tetapi menulis selembar kertas: langkah pertama apa, langkah kedua menemui siapa, lampiran apa yang perlu, semuanya jelas sekali.
第二天，这张纸贴在了我的抽屉上面。从此以后，再也没有人白跑一次。|Dì-èr tiān, zhè zhāng zhǐ tiē zài le wǒ de chōuti shàngmiàn. Cóngcǐ yǐhòu, zài yě méiyǒu rén bái pǎo yí cì.|Keesokan harinya kertas itu ditempel di atas laciku. Sejak itu tak ada lagi yang naik sia-sia.
经理看了很高兴，说：“遭遇麻烦的人很多，动手解决麻烦的人很少。”|Jīnglǐ kàn le hěn gāoxìng, shuō: "Zāoyù máfan de rén hěn duō, dòngshǒu jiějué máfan de rén hěn shǎo."|Manajer senang melihatnya: “Orang yang mengalami kerepotan banyak, yang turun tangan menyelesaikannya sedikit.”
我也很高兴。不过，小田现在很少来看我了，我有点儿想她。|Wǒ yě hěn gāoxìng. Búguò, Xiǎo Tián xiànzài hěn shǎo lái kàn wǒ le, wǒ yǒudiǎnr xiǎng tā.|Aku juga senang. Hanya saja, Xiao Tian sekarang jarang menjengukku. Aku agak merindukannya.`,
      qs: [
        ['讲故事的是谁？', '一枚章', '小田', '经理', '一张纸', 'Teks: 我是一枚小小的章.'],
        ['小田第一次来的时候，缺什么？', '经理的签字', '附件', '日期', '合同', 'Teks: 可是经理还没签字.'],
        ['晚上小田做了什么？', '写了一张说明', '回家睡觉', '找新工作', '打扫办公室', 'Teks: 动手写了一张纸：第一步做什么，第二步找谁.'],
        ['为什么后来没有人白跑了？', '按照那张纸做就行了', '公司搬家了', '不用盖章了', '小田帮大家跑', 'Teks: 这张纸贴在了我的抽屉上面.']
      ] },
    note: `<p>Cerita ini rekaan. Di Tiongkok banyak dokumen perusahaan disahkan dengan cap resmi, selain atau pengganti tanda tangan.</p>
<p><b>间隔</b> dan <b>间接</b> memakai nada 4 (<b>jiàn</b>), sedangkan 时间, 中间 nada 1. Kosakata bantu: <b>章</b> (zhāng) stempel, <b>抽屉</b> (chōuti) laci, <b>白跑</b> (bái pǎo) pergi sia-sia, <b>通话</b> (tōnghuà) percakapan telepon.</p>
<p>Kata dari pelajaran berikutnya: <b>枚</b> (méi) kata bilangan (koin, medali, stempel), <b>算数</b> (suànshù) sah, berlaku.</p>`
  },
  {
    id: '6-45', title: 'Sebab, akibat, dan penilaian', zh: '弯烟囱的客人',
    goals: ['Menjelaskan sebab dan akibat', 'Membicarakan kelemahan dan manfaat: 弊病, 弊端', 'Memakai 势必, 足以, 并非, 姑且 dan 大不了'],
    words: `
缘故|yuángù|sebab|6
导向|dǎoxiàng|arah, orientasi|6
要素|yàosù|unsur|6
范畴|fànchóu|ranah|6
方圆|fāngyuán|sekeliling, luas daerah|6
系列|xìliè|serangkaian, seri|6
预言|yùyán|ramalan; meramalkan|6
断定|duàndìng|memastikan|6
断绝|duànjué|memutuskan (hubungan)|6
确立|quèlì|menetapkan|6
定期|dìngqī|berkala|6
并非|bìngfēi|bukanlah|6
尝试|chángshì|mencoba|6
参谋|cānmóu|penasihat; memberi saran|6
顾问|gùwèn|konsultan|6
谋求|móuqiú|mengupayakan|6
期望|qīwàng|harapan; mengharapkan|6
意志|yìzhì|tekad|6
勇于|yǒngyú|berani (melakukan)|6
情形|qíngxíng|keadaan|6
形态|xíngtài|bentuk, wujud|6
结局|jiéjú|akhir cerita|6
弊病|bìbìng|penyakit (sistem), kelemahan|6
弊端|bìduān|kelemahan, praktik buruk|6
地步|dìbù|taraf, sampai begitu|6
势必|shìbì|pasti akan|6
足以|zúyǐ|cukup untuk|6
计较|jìjiào|perhitungan, mempermasalahkan|6
间接|jiànjiē|tidak langsung|6
被动|bèidòng|pasif|6
划分|huàfēn|membagi|6
除|chú|kecuali; membagi (÷)|6|➗
个体|gètǐ|individu|6
人为|rénwéi|buatan manusia, disengaja|6
人工|réngōng|buatan, tenaga manusia|6
任意|rènyì|sesuka hati|6
看待|kàndài|memandang, memperlakukan|6
忽略|hūlüè|mengabaikan|6
正负|zhèngfù|positif dan negatif|6|➕
姑且|gūqiě|untuk sementara|6
颇|pō|cukup, agak|6
后顾之忧|hòu gù zhī yōu|kekhawatiran di belakang|6
无能为力|wú néng wéi lì|tak berdaya|6
大不了|dàbùliǎo|paling-paling|6
打击|dǎjī|pukulan; memukul|6
本钱|běnqián|modal|6
顾虑|gùlǜ|kekhawatiran|6
在意|zàiyì|memedulikan|6
发动|fādòng|menyalakan; menggerakkan|6
依赖|yīlài|bergantung|6`,
    grammar: [
      { t: 'Akibat pasti: 势必, 足以, 地步', zh: '势必 + akibat · 足以 + kata kerja · 到…的地步', p: '',
        ex: `这样下去，势必影响健康。|Zhèyàng xiàqu, shìbì yǐngxiǎng jiànkāng.|Kalau begini terus, pasti memengaruhi kesehatan.
这些证据足以证明他是无辜的。|Zhèxiē zhèngjù zúyǐ zhèngmíng tā shì wúgū de.|Bukti-bukti ini cukup untuk membuktikan dia tak bersalah.
他们吵到了要断绝关系的地步。|Tāmen chǎodào le yào duànjué guānxi de dìbù.|Mereka bertengkar sampai taraf mau putus hubungan.` },
      { t: 'Bukan, sementara, paling-paling: 并非, 姑且, 大不了', zh: '并非 = 并不是 · 姑且试试 · 大不了重来', p: '',
        ex: `事情并非你想的那样。|Shìqing bìngfēi nǐ xiǎng de nà yàng.|Masalahnya bukan seperti yang kamu pikir.
姑且试一试，大不了重新来过。|Gūqiě shì yi shì, dàbùliǎo chóngxīn lái guo.|Coba saja dulu, paling-paling diulang.` },
      { t: 'Sebab: 缘故, 人为, 间接, 被动', zh: '因为…的缘故 · 人为的错误 · 间接原因', p: '',
        ex: `因为天气的缘故，飞机晚点了。|Yīnwèi tiānqì de yuángù, fēijī wǎndiǎn le.|Karena cuaca, pesawat terlambat.
这次事故是人为的，天气只是间接原因。|Zhè cì shìgù shì rénwéi de, tiānqì zhǐshì jiànjiē yuányīn.|Kecelakaan ini akibat ulah manusia, cuaca hanya penyebab tak langsung.
别等老师催，学习不能太被动。|Bié děng lǎoshī cuī, xuéxí bù néng tài bèidòng.|Jangan menunggu disuruh guru, belajar tak boleh terlalu pasif.` },
      { t: 'Menilai: 看待, 忽略, 计较, 在意, 顾虑', zh: '怎么看待 · 忽略细节 · 不要计较', p: '',
        ex: `你怎么看待这种情形？|Nǐ zěnme kàndài zhè zhǒng qíngxíng?|Bagaimana kamu memandang keadaan seperti ini?
他从不计较小事，也不在意别人的看法。|Tā cóng bú jìjiào xiǎoshì, yě bú zàiyì biérén de kànfǎ.|Dia tak pernah mempermasalahkan hal kecil, juga tak peduli pendapat orang.
有什么顾虑就说出来，别忽略了自己的感受。|Yǒu shénme gùlǜ jiù shuō chūlai, bié hūlüè le zìjǐ de gǎnshòu.|Kalau ada kekhawatiran katakanlah, jangan abaikan perasaanmu.
有父母帮忙看孩子，他没有后顾之忧。|Yǒu fùmǔ bāng máng kàn háizi, tā méiyǒu hòu gù zhī yōu.|Orang tuanya membantu menjaga anak, jadi dia tak punya kekhawatiran.` },
      { t: 'Kelemahan: 弊病, 弊端, 打击, 无能为力', zh: '制度的弊端 · 受到打击 · 对…无能为力', p: '',
        ex: `这种制度有很多弊端，必须改革。|Zhè zhǒng zhìdù yǒu hěn duō bìduān, bìxū gǎigé.|Sistem ini banyak kelemahannya, harus direformasi.
考试的弊病是只看分数。|Kǎoshì de bìbìng shì zhǐ kàn fēnshù.|Penyakit ujian adalah hanya melihat nilai.
失败对他打击很大，朋友们也无能为力。|Shībài duì tā dǎjī hěn dà, péngyoumen yě wú néng wéi lì.|Kegagalan itu pukulan besar baginya, teman-teman pun tak berdaya.` },
      { t: 'Lainnya', zh: '勇于尝试 · 谋求发展 · 过分依赖', p: '',
        ex: `年轻人要勇于尝试，不要依赖父母。|Niánqīng rén yào yǒngyú chángshì, bú yào yīlài fùmǔ.|Anak muda harus berani mencoba, jangan bergantung pada orang tua.
公司请了一位顾问当参谋，谋求更大的发展。|Gōngsī qǐng le yí wèi gùwèn dāng cānmóu, móuqiú gèng dà de fāzhǎn.|Perusahaan mengundang konsultan sebagai penasihat untuk mengupayakan kemajuan lebih besar.
他意志坚定，没有辜负大家的期望。|Tā yìzhì jiāndìng, méiyǒu gūfù dàjiā de qīwàng.|Tekadnya teguh, dia tak mengecewakan harapan semua orang.
车发动不了，要定期检查。|Chē fādòng bù le, yào dìngqī jiǎnchá.|Mobilnya tak bisa dinyalakan, harus diperiksa berkala.
价格由市场导向，不能任意提高。|Jiàgé yóu shìchǎng dǎoxiàng, bù néng rènyì tígāo.|Harga mengikuti pasar, tidak boleh dinaikkan sesuka hati.
这个系列的小说颇受欢迎，结局谁也没想到。|Zhège xìliè de xiǎoshuō pō shòu huānyíng, jiéjú shéi yě méi xiǎngdào.|Seri novel ini cukup disukai, akhir ceritanya tak terduga.
水有三种形态。|Shuǐ yǒu sān zhǒng xíngtài.|Air punya tiga wujud.
艺术可以划分成不同的范畴。|Yìshù kěyǐ huàfēn chéng bù tóng de fànchóu.|Seni bisa dibagi ke dalam berbagai ranah.
时间、地点和人物是故事的三个要素。|Shíjiān, dìdiǎn hé rénwù shì gùshi de sān ge yàosù.|Waktu, tempat dan tokoh adalah tiga unsur cerita.
方圆十里没有一家医院。|Fāngyuán shí lǐ méiyǒu yì jiā yīyuàn.|Dalam radius sepuluh li tak ada satu rumah sakit pun.
这是一个人工湖，不是天然的。|Zhè shì yí ge réngōng hú, bú shì tiānrán de.|Ini danau buatan, bukan alami.
做生意需要本钱，也要确立目标。|Zuò shēngyi xūyào běnqián, yě yào quèlì mùbiāo.|Berdagang butuh modal, juga harus menetapkan tujuan.
二十除以五等于四。|Èrshí chúyǐ wǔ děngyú sì.|Dua puluh dibagi lima sama dengan empat.
数字有正负，个体有差别。|Shùzì yǒu zhèngfù, gètǐ yǒu chābié.|Bilangan ada positif negatif, individu ada perbedaannya.
科学家预言，天气会越来越热，但是没有人敢断定。|Kēxuéjiā yùyán, tiānqì huì yuè lái yuè rè, dànshì méiyǒu rén gǎn duàndìng.|Ilmuwan meramalkan cuaca makin panas, tetapi tak ada yang berani memastikan.` }
    ],
    dialogs: [
      { title: 'Mau buka usaha', lines: `
A|我想辞职开一家小店，你给我参谋参谋。|Wǒ xiǎng cízhí kāi yì jiā xiǎodiàn, nǐ gěi wǒ cānmóu cānmóu.|Aku mau berhenti kerja dan buka toko kecil, beri aku saran.
B|本钱够吗？|Běnqián gòu ma?|Modalnya cukup?
A|够开半年的。大不了再回来上班。|Gòu kāi bàn nián de. Dàbùliǎo zài huílai shàng bān.|Cukup untuk setengah tahun. Paling-paling kembali kerja lagi.
B|你家人支持吗？|Nǐ jiārén zhīchí ma?|Keluargamu mendukung?
A|我爱人没有顾虑，就是我妈颇不放心。|Wǒ ài ren méiyǒu gùlǜ, jiù shì wǒ mā pō bú fàng xīn.|Pasanganku tidak khawatir, hanya ibuku yang agak cemas.
B|那就姑且试试吧，不尝试怎么知道行不行？|Nà jiù gūqiě shìshi ba, bù chángshì zěnme zhīdào xíng bu xíng?|Kalau begitu coba saja dulu, tanpa mencoba mana tahu bisa atau tidak?
A|有你这句话，我就更有信心了！|Yǒu nǐ zhè jù huà, wǒ jiù gèng yǒu xìnxīn le!|Mendengar kata-katamu aku makin percaya diri!` }
    ],
    reading: { title: '弯烟囱的客人', id: 'Tamu yang menyarankan cerobong bengkok', lines: `
从前，有一位客人到朋友家做客。他看见厨房的烟囱是直的，旁边还堆着很多木柴。|Cóngqián, yǒu yí wèi kèrén dào péngyou jiā zuòkè. Tā kànjiàn chúfáng de yāncōng shì zhí de, pángbiān hái duī zhe hěn duō mùchái.|Dahulu ada tamu yang berkunjung ke rumah temannya. Dia melihat cerobong dapur lurus dan di sampingnya bertumpuk banyak kayu bakar.
客人对主人说：“你应该把烟囱改成弯的，再把木柴搬远一点儿，不然可能会着火。”|Kèrén duì zhǔrén shuō: "Nǐ yīnggāi bǎ yāncōng gǎichéng wān de, zài bǎ mùchái bān yuǎn yìdiǎnr, bùrán kěnéng huì zháohuǒ."|Dia berkata kepada tuan rumah: “Cerobongnya sebaiknya dibuat bengkok dan kayunya dipindahkan agak jauh, kalau tidak bisa kebakaran.”
主人听了，没有说话，也没有在意。|Zhǔrén tīng le, méiyǒu shuō huà, yě méiyǒu zàiyì.|Tuan rumah diam saja dan tidak memedulikannya.
过了不久，家里真的着火了。邻居们都跑来救火，有的人头发烧焦了，有的人受了伤，火终于灭了。|Guò le bùjiǔ, jiā li zhēn de zháo huǒ le. Línjūmen dōu pǎo lái jiù huǒ, yǒude rén tóufa shāojiāo le, yǒude rén shòu le shāng, huǒ zhōngyú miè le.|Tak lama kemudian rumah itu benar-benar kebakaran. Para tetangga berlarian memadamkan api; ada yang rambutnya hangus, ada yang terluka, akhirnya api padam.
主人非常感激，杀牛买酒，请邻居们吃饭。受伤的人坐在最好的位子上，别的人按功劳坐，可是没有人提到那位客人。|Zhǔrén fēicháng gǎnjī, shā niú mǎi jiǔ, qǐng línjūmen chī fàn. Shòu shāng de rén zuò zài zuìhǎo de wèi zi shang, biéde rén àn gōngláo zuò, kěshì méiyǒu rén tídào nà wèi kèrén.|Tuan rumah sangat berterima kasih, menyembelih sapi, membeli arak dan menjamu para tetangga. Yang terluka duduk di tempat terbaik, yang lain sesuai jasanya, tetapi tak seorang pun menyebut tamu itu.
这时，一位邻居说：“要是当初听了那位客人的话，今天就不用杀牛买酒，也根本不会着火。现在您感谢救火的人，却忘记了提醒您的人，这合适吗？”|Zhè shí, yí wèi línjū shuō: "Yàoshi dāngchū tīng le nà wèi kèrén dehuà, jīntiān jiù búyòng shā niú mǎi jiǔ, yě gēnběn bú huì zháo huǒ. Xiànzài nín gǎnxiè jiù huǒ de rén, què wàngjì le tíxǐng nín de rén, zhè héshì ma?"|Lalu seorang tetangga berkata: “Kalau dulu Anda mendengarkan tamu itu, hari ini tak perlu menyembelih sapi dan takkan ada kebakaran. Sekarang Anda berterima kasih kepada pemadam, tetapi lupa pada orang yang mengingatkan. Pantaskah?”
主人这才明白过来，马上去请那位客人。|Zhǔrén zhè cái míngbai guòlai, mǎshàng qù qǐng nà wèi kèrén.|Barulah tuan rumah sadar dan segera mengundang tamu itu.
解决问题的人，人人都看得见；提前防止问题的人，却常常被忽略。|Jiějué wèntí de rén, rénrén dōu kàn de jiàn; tíqián fángzhǐ wèntí de rén, què chángcháng bèi hūlüè.|Orang yang menyelesaikan masalah dilihat semua orang; orang yang mencegahnya sejak awal justru sering terabaikan.`,
      qs: [
        ['客人建议主人做什么？', '把烟囱改成弯的，搬走木柴', '买一头牛', '把厨房修大', '请邻居吃饭', 'Teks: 你应该把烟囱改成弯的，再把木柴搬远一点儿.'],
        ['主人听了以后怎么样？', '没有在意', '马上去改', '非常生气', '很感谢', 'Teks: 没有说话，也没有在意.'],
        ['着火以后，谁坐在最好的位子上？', '受伤的人', '那位客人', '主人自己', '孩子们', 'Teks: 受伤的人坐在最好的位子上.'],
        ['这个故事想说什么？', '不要忽略提前提醒你的人', '要多请客人吃饭', '救火很危险', '烟囱应该是直的', 'Teks: 提前防止问题的人，却常常被忽略.']
      ] },
    note: `<p>Kisah ini dari <b>《汉书》</b> dan menjadi idiom <b>曲突徙薪</b> (qū tū xǐ xīn): membengkokkan cerobong dan memindahkan kayu bakar, artinya mencegah sebelum terjadi.</p>
<p>Kosakata bantu: <b>烟囱</b> (yāncōng) cerobong asap, <b>木柴</b> (mùchái) kayu bakar, <b>堆</b> (duī) bertumpuk, <b>着火</b> (zháo huǒ) kebakaran, <b>烧焦</b> (shāojiāo) hangus, <b>功劳</b> (gōngláo) jasa, <b>辞职</b> (cí zhí) berhenti kerja, <b>晚点</b> (wǎn diǎn) terlambat (kendaraan).</p>
<p>Kata dari pelajaran berikutnya: <b>当初</b> (dāngchū) dulu, pada mulanya.</p>`
  }
);
