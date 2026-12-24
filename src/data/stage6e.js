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
请按次序上车。|Qǐng àn cìxù shàngchē.|Silakan naik sesuai urutan.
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
<p>Kata dari pelajaran berikutnya: <b>枚</b> (méi) kata bilangan, <b>算数</b> (suànshù) berlaku, dipegang.</p>`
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
  },
  {
    id: '6-46', title: 'Kesulitan hidup dan uluran tangan', zh: '大眼睛姑娘',
    goals: ['Menceritakan penderitaan dan bantuan dengan kata yang tepat', 'Membedakan 强迫, 压迫, 压制 dan 束缚', 'Membedakan 支援, 救济 dan 挽救'],
    words: `
恶心|ěxin|mual; menjijikkan|6|🤢
呻吟|shēnyín|mengerang|6
拐杖|guǎizhàng|tongkat|6|🦯
徘徊|páihuái|mondar-mandir|6
将就|jiāngjiù|menerima seadanya|6
节制|jiézhì|membatasi diri|6
物资|wùzī|barang bantuan, logistik|6|📦
雪上加霜|xuě shàng jiā shuāng|sudah jatuh tertimpa tangga|6
支援|zhīyuán|membantu, mendukung|6
救济|jiùjì|memberi santunan|6
挽救|wǎnjiù|menyelamatkan|6
生存|shēngcún|bertahan hidup|6
欺负|qīfu|menindas, merundung|6
强迫|qiǎngpò|memaksa|6
压迫|yāpò|menindas|6
奔波|bēnbō|sibuk ke sana kemari|6
挥霍|huīhuò|berfoya-foya|6|💸
贫困|pínkùn|miskin|6
扰乱|rǎoluàn|mengganggu|6
动荡|dòngdàng|bergejolak|6
暴力|bàolì|kekerasan|6
残酷|cánkù|kejam|6
爱戴|àidài|cinta dan hormat (rakyat)|6
安详|ānxiáng|tenang damai|6
乞丐|qǐgài|pengemis|6
饥饿|jī'è|kelaparan|6
流浪|liúlàng|menggelandang|6
抛弃|pāoqì|membuang, menelantarkan|6
虐待|nüèdài|menganiaya|6
践踏|jiàntà|menginjak-injak|6
迫害|pòhài|menganiaya (politik)|6
丑恶|chǒu'è|buruk, keji|6
怠慢|dàimàn|kurang melayani|6
麻痹|mábì|lumpuh, mati rasa; lengah|6
死亡|sǐwáng|kematian|6
无动于衷|wú dòng yú zhōng|acuh tak acuh|6
屈服|qūfú|tunduk, menyerah|6
束缚|shùfù|membelenggu|6
压制|yāzhì|menekan|6
糟蹋|zāotà|menyia-nyiakan|6
宰|zǎi|menyembelih|6
秃|tū|botak, gundul|6
窝|wō|sarang|6|🪹
磅|bàng|pon; timbangan|6
刺|cì|duri; menusuk|6|🌵
割|gē|memotong (dengan pisau)|6
剑|jiàn|pedang|6|🗡️
增添|zēngtiān|menambah|6
不止|bùzhǐ|tidak hanya, tak henti|6
天堂|tiāntáng|surga|6`,
    grammar: [
      { t: 'Menekan: 强迫, 压迫, 压制, 束缚, 欺负', zh: '强迫 + orang + kerja · 压迫人民 · 压制意见 · 束缚思想', p: '<b>强迫</b> dibaca <b>qiǎng</b>pò.',
        ex: `不要强迫孩子做他不喜欢的事。|Bú yào qiǎngpò háizi zuò tā bù xǐhuan de shì.|Jangan memaksa anak melakukan hal yang tak disukainya.
农民受到地主的压迫，但是没有屈服。|Nóngmín shòudào dìzhǔ de yāpò, dànshì méiyǒu qūfú.|Petani ditindas tuan tanah, tetapi tidak tunduk.
领导不应该压制不同的意见。|Lǐngdǎo bù yīnggāi yāzhì bù tóng de yìjiàn.|Pemimpin tidak seharusnya menekan pendapat yang berbeda.
旧思想束缚了很多女性。|Jiù sīxiǎng shùfù le hěn duō nǚxìng.|Pemikiran lama membelenggu banyak perempuan.
大孩子不能欺负小孩子。|Dà háizi bù néng qīfu xiǎoháizi.|Anak besar tak boleh merundung anak kecil.` },
      { t: 'Menolong: 支援, 救济, 挽救', zh: '支援灾区 · 救济穷人 · 挽救生命', p: '',
        ex: `全国人民支援灾区，送去了大量物资。|Quán guó Rénmín zhīyuán zāiqū, sòng qù le dàliàng wùzī.|Seluruh rakyat membantu daerah bencana dan mengirim banyak barang.
政府每个月救济贫困家庭。|Zhèngfǔ měi ge yuè jiùjì pínkùn jiātíng.|Pemerintah memberi santunan bulanan kepada keluarga miskin.
医生挽救了他的生命。|Yīshēng wǎnjiù le tā de shēngmìng.|Dokter menyelamatkan nyawanya.` },
      { t: 'Penderitaan: 饥饿, 流浪, 贫困, 虐待, 迫害', zh: '忍受饥饿 · 四处流浪 · 受到虐待', p: '',
        ex: `战争年代，社会动荡，很多人四处流浪，忍受饥饿。|Zhànzhēng niándài, shèhuì dòngdàng, hěn duō rén sì chù liúlàng, rěnshòu jī'è.|Pada masa perang masyarakat bergejolak, banyak orang menggelandang menahan lapar.
有个乞丐在门口徘徊，老板给了他一碗热汤。|Yǒu ge qǐgài zài ménkǒu páihuái, lǎobǎn gěi le tā yì wǎn rètāng.|Seorang pengemis mondar-mandir di pintu, pemilik kedai memberinya semangkuk sup panas.
虐待动物是残酷的行为。|Nüèdài dòngwù shì cánkù de xíngwéi.|Menganiaya hewan adalah perbuatan kejam.
那位作家曾经受到迫害，但是从不使用暴力。|Nà wèi zuòjiā céngjīng shòudào pòhài, dànshì cóng bù shǐyòng bàolì.|Penulis itu pernah dianiaya, tetapi tak pernah memakai kekerasan.
失业以后又生了病，真是雪上加霜。|Shīyè yǐhòu yòu shēng le bìng, zhēn shì xuě shàng jiā shuāng.|Setelah kehilangan pekerjaan malah jatuh sakit, sungguh sudah jatuh tertimpa tangga.` },
      { t: 'Menyia-nyiakan: 挥霍, 糟蹋, 抛弃, 践踏', zh: '挥霍金钱 · 糟蹋粮食 · 抛弃家庭 · 践踏草地', p: '',
        ex: `他把父母的钱都挥霍光了，花钱一点儿节制也没有。|Tā bǎ fùmǔ de qián dōu huīhuò guāng le, huā qián yìdiǎnr jiézhì yě méiyǒu.|Dia menghabiskan uang orang tuanya, belanja tanpa batas sedikit pun.
别糟蹋粮食，也不要践踏草地。|Bié zāotà liángshi, yě bú yào jiàntà cǎodì.|Jangan menyia-nyiakan makanan, jangan pula menginjak rumput.
朋友有困难的时候，不能抛弃他。|Péngyou yǒu kùnnan de shíhou, bù néng pāoqì tā.|Saat teman kesulitan, jangan tinggalkan dia.` },
      { t: 'Sikap: 无动于衷, 怠慢, 爱戴, 将就', zh: '对…无动于衷 · 受到爱戴 · 怠慢客人', p: '',
        ex: `看到老人摔倒，谁能无动于衷？|Kàndào lǎorén shuāidǎo, shéi néng wú dòng yú zhōng?|Melihat lansia jatuh, siapa yang bisa acuh saja?
这位医生受到全村人的爱戴。|Zhè wèi yīshēng shòudào quán cūn rén de àidài.|Dokter ini dicintai dan dihormati seluruh desa.
菜不多，你将就吃一点儿，怠慢了！|Cài bù duō, nǐ jiāngjiù chī yìdiǎnr, dàimàn le!|Lauknya sedikit, makanlah seadanya, maaf kurang jamuannya!` },
      { t: 'Lainnya', zh: '奔波 · 麻痹 · 安详 · 不止', p: '',
        ex: `为了生存，爸爸每天在外面奔波。|Wèile shēngcún, bàba měi tiān zài wàimiàn bēnbō.|Demi bertahan hidup, ayah setiap hari sibuk ke sana kemari.
奶奶安详地睡着了，拐杖放在床边。|Nǎinai ānxiáng de shuì zháo le, guǎizhàng fàng zài chuángbiān.|Nenek tertidur dengan tenang, tongkatnya di samping ranjang.
他的左腿麻痹了，夜里疼得呻吟。|Tā de zuǒtuǐ mábì le, yè li téng de shēnyín.|Kaki kirinya lumpuh, malam-malam dia mengerang kesakitan.
闻到这个味道，我恶心极了。|Wéndào zhège wèidào, wǒ ěxin jí le.|Mencium bau ini saya mual sekali.
这场大火造成十人死亡，受伤的不止一百人。|Zhè chǎng dàhuǒ zàochéng shí rén sǐwáng, shòu shāng de bùzhǐ yìbǎi rén.|Kebakaran itu menewaskan sepuluh orang, yang terluka lebih dari seratus.
这部电影揭露了社会丑恶的一面。|Zhè bù diànyǐng jiēlù le shèhuì chǒu'è de yí miàn.|Film ini membongkar sisi buruk masyarakat.
请不要大声说话，扰乱别人休息。|Qǐng bú yào dàshēng shuō huà, rǎoluàn biérén xiūxi.|Jangan bicara keras-keras mengganggu istirahat orang.
过年的时候，村里宰了一头猪，增添了不少热闹。|Guònián de shíhou, cūn li zǎi le yì tóu zhū, zēngtiān le bù shǎo rènao.|Saat Tahun Baru desa menyembelih seekor babi, menambah kemeriahan.
树上有一个鸟窝，窝里有三只小鸟。|Shùshàng yǒu yí ge niǎowō, wō li yǒu sān zhī xiǎoniǎo.|Di pohon ada sarang dengan tiga anak burung.
玫瑰有刺，小心别割破手。|Méigui yǒu cì, xiǎoxīn bié gēpò shǒu.|Mawar berduri, hati-hati jangan sampai tanganmu teriris.
他爷爷是个秃头，每天早上练剑。|Tā yéye shì ge tūtóu, měi tiān zǎoshang liàn jiàn.|Kakeknya botak, setiap pagi berlatih pedang.
一磅差不多是四百五十克。|Yí bàng chàbuduō shì sìbǎi wǔshí kè.|Satu pon kira-kira empat ratus lima puluh gram.
“上有天堂，下有苏杭”，说的是苏州和杭州很美。|"Shàng yǒu tiāntáng, xià yǒu SūHáng", shuō de shì Sūzhōu hé hángzhōu hěn měi.|“Di atas ada surga, di bawah ada Su-Hang”: Suzhou dan Hangzhou sangat indah.` }
    ],
    dialogs: [
      { title: 'Menjadi sukarelawan', lines: `
A|周末你怎么没来打球？|Zhōumò nǐ zěnme méi lái dǎ qiú?|Akhir pekan kenapa kamu tidak datang main bola?
B|我去做志愿者了，给山区的孩子送书和衣服。|Wǒ qù zuò zhìyuànzhě le, gěi shānqū de háizi sòng shū hé yīfu.|Aku jadi sukarelawan, mengantar buku dan baju untuk anak-anak pegunungan.
A|真了不起！累不累？|Zhēn liǎobuqǐ! Lèi bu lèi?|Hebat! Capek tidak?
B|路很远，吃的住的都将就，可是孩子们一笑，什么都值得了。|Lù hěn yuǎn, chī de zhù de dōu jiāngjiù, kěshì háizimen yí xiào, shénme dōu zhídé le.|Jauh, makan dan tidur seadanya, tapi begitu anak-anak tersenyum, semuanya terbayar.
A|他们最需要什么？|Tāmen zuì xūyào shénme?|Apa yang paling mereka butuhkan?
B|不止是物资，更需要有人陪他们说话。|Bùzhǐ shì wùzī, gèng xūyào yǒu rén péi tāmen shuō huà.|Bukan hanya barang, tetapi juga orang yang mau menemani mereka bicara.
A|下次叫上我吧！|Xiàcì jiào shàng wǒ ba!|Lain kali ajak aku!` }
    ],
    reading: { title: '大眼睛姑娘', id: 'Gadis bermata besar', lines: `
一九九一年春天，摄影师解海龙来到安徽的一所山村小学。|Yī jiǔ jiǔ yī nián chūntiān, shèyǐngshī Xiè Hǎilóng láidào Ānhuī de yì suǒ shāncūn xiǎoxué.|Musim semi 1991 fotografer Xie Hailong datang ke sebuah SD di desa pegunungan Anhui.
教室里很暗，桌子又旧又破。一个八岁的女孩儿手里握着铅笔，忽然抬起头来。她的大眼睛里，有一种让人忘不了的神情。|Jiàoshì li hěn àn, zhuōzi yòu jiù yòu pò. Yí ge bā suì de nǚháir shǒu li wò zhe qiānbǐ, hūrán táiqǐ tóu lái. Tā de dà yǎnjing li, yǒu yì zhǒng ràng rén wàngbuliǎo de shénqíng.|Ruang kelasnya gelap, mejanya tua dan rusak. Seorang anak perempuan delapan tahun menggenggam pensil dan tiba-tiba mengangkat kepala. Di mata besarnya ada tatapan yang tak terlupakan.
解海龙马上按下了快门。照片上好像写着三个字：“我要上学。”|Xiè Hǎilóng mǎshàng àn xià le kuàimén. Zhàopiàn shang hǎoxiàng xiě zhe sān ge zì: "Wǒ yào shàngxué."|Xie segera menekan tombol kameranya. Di foto itu seolah tertulis: “Aku mau sekolah.”
这个女孩儿叫苏明娟。照片发表以后，成了“希望工程”的标志。这个工程专门帮助贫困家庭的孩子上学。|Zhège nǚháir jiào Sū Míngjuān. Zhàopiàn fābiǎo yǐhòu, chéng le "Xīwàng Gōngchéng" de biāozhì. Zhège gōngchéng zhuānmén bāngzhù pínkùn jiātíng de háizi shàngxué.|Anak itu bernama Su Mingjuan. Setelah terbit, fotonya menjadi lambang “Proyek Harapan”, program yang membantu anak keluarga miskin bersekolah.
看到照片的人都不能无动于衷，很多人从自己的工资里拿出钱来，寄给不认识的孩子。|Kàndào zhàopiàn de rén dōu bù néng wú dòng yú zhōng, hěn duō rén cóng zìjǐ de gōngzī li náchū qián lái, jì gěi bú rènshi de háizi.|Orang yang melihat foto itu tak bisa berdiam diri; banyak yang menyisihkan gaji dan mengirimkannya kepada anak yang tak mereka kenal.
后来，全国建起了一万多所希望小学，几百万学生得到了帮助。|Hòulái, quán guó jiànqǐ le yíwàn duō suǒ xīwàng xiǎoxué, jǐbǎi wàn xuésheng dédào le bāngzhù.|Kemudian di seluruh negeri berdiri lebih dari sepuluh ribu SD Harapan dan jutaan siswa terbantu.
二〇〇二年，苏明娟考上了安徽大学。有人还想继续支援她，她却说：“请把钱给更需要的孩子吧。”|Èr líng líng èr nián, Sū Míngjuān kǎoshàng le Ānhuī Dàxué. Yǒu rén hái xiǎng jìxù zhīyuán tā, tā quèshuō: "Qǐng bǎ qián gěi gèng xūyào de háizi ba."|Pada 2002 Su Mingjuan diterima di Universitas Anhui. Ada yang ingin terus membantunya, tetapi dia berkata: “Berikan uangnya kepada anak yang lebih membutuhkan.”
毕业以后，她也开始帮助别人上学。一张照片改变了一个女孩儿，也改变了很多人的命运。|Bì yè yǐhòu, tā yě kāishǐ bāngzhù biérén shàngxué. Yì zhāng zhàopiàn gǎibiàn le yí ge nǚháir, yě gǎibiàn le hěn duō rén de mìngyùn.|Setelah lulus, dia pun mulai membantu orang lain bersekolah. Satu foto mengubah seorang anak, juga nasib banyak orang.`,
      qs: [
        ['拍照片的时候，女孩儿在哪儿？', '教室里', '家里', '大学里', '火车站', 'Teks: 来到安徽的一所山村小学…教室里很暗.'],
        ['“希望工程”是做什么的？', '帮助贫困家庭的孩子上学', '帮助老人看病', '给农民修路', '教人照相', 'Teks: 这个工程专门帮助贫困家庭的孩子上学.'],
        ['很多人看了照片以后做了什么？', '寄钱帮助孩子', '去安徽旅游', '买了照相机', '没有感觉', 'Teks: 从自己的工资里拿出钱来，寄给不认识的孩子.'],
        ['上大学以后，苏明娟怎么说？', '请把钱给更需要的孩子', '钱还不够', '不想上学了', '想当摄影师', 'Teks: 请把钱给更需要的孩子吧.']
      ] },
    note: `<p>Proyek Harapan dimulai pada akhir 1980-an. Menurut laporan media Tiongkok, sampai sekitar 2014 dibangun lebih dari 18.000 SD Harapan dan sekitar 4,95 juta siswa terbantu.</p>
<p><b>恶心</b> dibaca <b>ě</b>xin, 恶劣 dibaca <b>è</b>liè. <b>将就</b> = seadanya. Marga <b>解</b> dibaca <b>Xiè</b>. Kosakata bantu: <b>摄影师</b> (shèyǐngshī) fotografer, <b>快门</b> (kuàimén) tombol rana, <b>神情</b> (shénqíng) raut wajah, <b>志愿者</b> (zhìyuànzhě) sukarelawan, <b>失业</b> (shī yè) kehilangan pekerjaan.</p>`
  },
  {
    id: '6-47', title: 'Bentuk, benda, dan kerajinan', zh: '桃核上的小船',
    goals: ['Melukiskan bentuk, bahan dan gerakan tangan', 'Menghitung dengan 串, 束, 卷, 摊, 艘, 枚, 丸', 'Membaca teks tentang seni ukir'],
    words: `
点缀|diǎnzhuì|menghiasi|6
弹性|tánxìng|elastis; kelenturan|6
丸|wán|butir (pil, bola kecil)|6
玉|yù|giok|6|💚
绣|xiù|menyulam|6|🪡
磁带|cídài|kaset|6|📼
斑|bān|bercak|6
模型|móxíng|model, maket|6
便条|biàntiáo|memo, catatan kecil|6|📝
备忘录|bèiwànglù|memorandum, catatan|6
齐全|qíquán|lengkap|6
侧面|cèmiàn|sisi samping|6
收缩|shōusuō|menyusut|6
隐约|yǐnyuē|samar-samar|6
备份|bèifèn|cadangan; mencadangkan|6|💾
橙|chéng|jeruk oranye|6|🍊
串|chuàn|rangkai, tusuk|6|🍡
丁|dīng|“D”; kubus kecil|6
丙|bǐng|“C”, yang ketiga|6
横|héng|melintang, mendatar|6
竖|shù|tegak lurus|6
束|shù|ikat (bunga); mengikat|6|💐
卷|juǎn|menggulung; gulungan|6
溅|jiàn|memercik|6
铺|pū|menghamparkan|6
泼|pō|menyiramkan|6
漂浮|piāofú|mengapung|6
翘|qiào|menyembul ke atas|6
染|rǎn|mewarnai; ketularan|6
耍|shuǎ|bermain, memainkan|6
耸|sǒng|menjulang; mengangkat (bahu)|6
掀起|xiānqǐ|menyingkap; membangkitkan|6
镶嵌|xiāngqiàn|menatah, tertanam|6
削|xiāo|mengupas, meraut|6
扣|kòu|mengancingkan; memotong (uang)|6
膜|mó|selaput|6
渣|zhā|ampas, remah|6
摊|tān|lapak; genangan (kata bilangan)|6
艘|sōu|kata bilangan kapal|6|🚢
容器|róngqì|wadah|6
容纳|róngnà|menampung|6
滋润|zīrùn|lembap; melembapkan|6
攒|zǎn|menabung, mengumpulkan|6
响亮|xiǎngliàng|nyaring|6|🔔
玩意儿|wányìr|barang, mainan|6
造型|zàoxíng|bentuk, rancangan|6
吊|diào|menggantung|6
俯视|fǔshì|memandang dari atas|6
玩弄|wánnòng|mempermainkan|6
枚|méi|kata bilangan (koin, medali)|6|🏅`,
    grammar: [
      { t: 'Kata bilangan: 串, 束, 卷, 摊, 艘, 枚, 丸', zh: '一串葡萄 · 一束花 · 一卷纸 · 一摊水 · 一艘船 · 一枚金牌 · 一丸药', p: '',
        ex: `他买了一束花和一串葡萄。|Tā mǎi le yí shù huā hé yí chuàn pútao.|Dia membeli seikat bunga dan setangkai anggur.
港口停着三艘大船。|Gǎngkǒu tíng zhe sān sōu dàchuán.|Di pelabuhan berlabuh tiga kapal besar.
中国队得了一枚金牌。|Zhōngguó duì dé le yì méi jīnpái.|Tim Tiongkok meraih satu medali emas.
地上有一摊水，一卷纸掉在里面。|Dìshang yǒu yì tān shuǐ, yí juǎn zhǐ diào zài lǐmiàn.|Di lantai ada genangan air, segulung kertas jatuh di dalamnya.
这种中药，每次吃一丸。|Zhè zhǒng zhōngyào, měi cì chī yì wán.|Obat Tiongkok ini diminum satu butir setiap kali.` },
      { t: 'Gerakan tangan: 削, 扣, 泼, 铺, 掀起, 吊, 染', zh: '削苹果 · 扣扣子 · 泼水 · 铺床 · 染头发', p: '<b>削</b> dibaca <b>xiāo</b> untuk mengupas, <b>xuē</b> dalam 削弱.',
        ex: `他一边削橙子，一边看电视。|Tā yìbiān xiāo chéngzi, yìbiān kàn diànshì.|Dia mengupas jeruk sambil menonton TV.
天冷，把扣子扣好。|Tiān lěng, bǎ kòuzi kòuhǎo.|Dingin, kancingkan bajumu baik-baik.
小狗跑过，水溅了我一身。|Xiǎogǒu pǎo guo, shuǐ jiàn le wǒ yì shēn.|Anak anjing berlari lewat, airnya memercikiku.
过泼水节的时候，大家互相泼水。|Guò Pōshuǐjié de shíhou, dàjiā hùxiāng pō shuǐ.|Saat Festival Air semua orang saling menyiramkan air.
桌子上铺着绣花的桌布。|Zhuōzi shang pū zhe xiùhuā de zhuōbù.|Di meja terhampar taplak bersulam.
她把头发染成了红色。|Tā bǎ tóufa rǎnchéng le hóngsè.|Dia mengecat rambutnya merah.
风掀起了窗帘，吊着的灯摇来摇去。|Fēng xiānqǐ le chuānglián, diào zhe de dēng yáo lái yáo qù.|Angin menyingkap tirai, lampu gantung bergoyang-goyang.` },
      { t: 'Bentuk: 横, 竖, 翘, 耸, 造型, 侧面', zh: '横着写 · 竖着放 · 鼻子翘翘的 · 高耸', p: '',
        ex: `古代的书是竖着写的，现在横着写。|Gǔdài de shū shì shù zhe xiě de, xiànzài héng zhe xiě.|Buku kuno ditulis tegak, sekarang ditulis mendatar.
从侧面看，这座楼的造型像一艘船。|Cóng cèmiàn kàn, zhè zuò lóu de zàoxíng xiàng yì sōu chuán.|Dilihat dari samping, bentuk gedung ini seperti kapal.
高楼耸立，从上面可以俯视全城。|Gāolóu sǒnglì, cóng shàngmiàn kěyǐ fǔshì quán chéng.|Gedung tinggi menjulang, dari atas bisa memandang seluruh kota.
那只小狗的尾巴总是翘着。|Nà zhī xiǎogǒu de wěiba zǒngshì qiào zhe.|Ekor anak anjing itu selalu menyembul ke atas.` },
      { t: 'Benda kecil: 模型, 备忘录, 便条, 磁带, 备份, 玩意儿', zh: '留个便条 · 做备份 · 小玩意儿', p: '',
        ex: `重要的文件要做备份。|Zhòngyào de wénjiàn yào zuò bèifèn.|Dokumen penting harus dibuat cadangannya.
他攒钱买了一个飞机模型。|Tā zǎn qián mǎi le yí ge fēijī móxíng.|Dia menabung untuk membeli model pesawat.
桌子上有一张便条，旁边是一本备忘录。|Zhuōzi shang yǒu yì zhāng biàntiáo, pángbiān shì yì běn bèiwànglù.|Di meja ada memo, di sampingnya buku catatan.
爷爷的抽屉里都是老玩意儿：磁带、玉、旧硬币。|Yéye de chōuti li dōu shì lǎo wányìr: cídài, yù, jiù yìngbì.|Laci kakek penuh barang lama: kaset, giok, koin tua.` },
      { t: 'Bahan dan sifat: 弹性, 收缩, 齐全, 滋润, 隐约', zh: '弹性很好 · 遇冷收缩 · 种类齐全', p: '',
        ex: `这种布有弹性，遇冷也不会收缩。|Zhè zhǒng bù yǒu tánxìng, yùlěng yě bú huì shōusuō.|Kain ini elastis, kena dingin pun tidak menyusut.
那家店东西齐全，声音响亮的老板最会做生意。|Nà jiā diàn dōngxi qíquán, shēngyīn xiǎngliàng de lǎobǎn zuì huì zuò shēngyi.|Toko itu barangnya lengkap, pemiliknya yang bersuara nyaring pandai berdagang.
雨水滋润着大地，花朵点缀着草地。|Yǔshuǐ zīrùn zhe dàdì, huāduǒ diǎnzhuì zhe cǎodì.|Air hujan melembapkan bumi, bunga menghiasi padang rumput.
远处隐约可以看见一座塔。|Yuǎnchù yǐnyuē kěyǐ kànjiàn yí zuò tǎ.|Di kejauhan samar-samar terlihat sebuah menara.
戒指上镶嵌着一块玉。|Jièzhi shang xiāngqiàn zhe yí kuài yù.|Pada cincin itu tertanam sebutir giok.
冰漂浮在水面上。|Bīng piāofú zài shuǐmiàn shang.|Es mengapung di permukaan air.
这个容器能容纳五十升水。|Zhège róngqì néng róngnà wǔshí shēng shuǐ.|Wadah ini bisa menampung lima puluh liter air.
豆浆上面有一层膜，下面有一点儿渣。|Dòujiāng shàngmiàn yǒu yì céng mó, xiàmiàn yǒu yìdiǎnr zhā.|Di atas susu kedelai ada selapis selaput, di bawahnya sedikit ampas.
皮肤上有一块斑，医生说没关系。|Pífū shang yǒu yí kuài bān, yīshēng shuō méi guānxi.|Di kulit ada bercak, kata dokter tidak apa-apa.
甲、乙、丙、丁四个人在公园里耍剑。|Jiǎ, yǐ, bǐng, dīng sì ge rén zài gōngyuán li shuǎ jiàn.|A, B, C dan D bermain pedang di taman.
别玩弄别人的感情。|Bié wánnòng biérén de gǎnqíng.|Jangan mempermainkan perasaan orang.` }
    ],
    dialogs: [
      { title: 'Di pasar kerajinan', lines: `
A|这个小玩意儿真可爱！是什么做的？|Zhège xiǎo wányìr zhēn kě'ài! Shì shénme zuò de?|Barang kecil ini lucu sekali! Dari apa?
B|是木头的，全手工，造型都不一样。|Shì mùtou de, quán shǒugōng, zàoxíng dōu bù yíyàng.|Dari kayu, semua buatan tangan, bentuknya beda-beda.
A|这条裙子上的花是绣的吗？|Zhè tiáo qúnzi shang de huā shì xiù de ma?|Bunga di rok ini disulam?
B|对，绣一条要三个月。|Duì, xiù yì tiáo yào sān ge yuè.|Ya, satu helai butuh tiga bulan.
A|怪不得这么贵！我得回去攒钱了。|Guàibude zhème guì! Wǒ děi huíqu zǎn qián le.|Pantas mahal! Aku harus pulang menabung dulu.
B|哈哈，那先买一串小铃铛吧，声音特别响亮，才二十块。|Hāhā, nà xiān mǎi yí chuàn xiǎo língdang ba, shēngyīn tèbié xiǎngliàng, cái èrshí kuài.|Haha, beli dulu serangkai lonceng kecil, bunyinya nyaring sekali, cuma dua puluh yuan.
A|好，再给我拿一张名片，以后我再来。|Hǎo, zài gěi wǒ ná yì zhāng míngpiàn, yǐhòu wǒ zài lái.|Baik, minta kartu namanya juga, lain kali aku datang lagi.` }
    ],
    reading: { title: '桃核上的小船', id: 'Perahu kecil di biji persik', lines: `
你见过桃核吗？就是桃子里面那块又小又硬的东西。明朝有一个人，用它雕刻了一艘船。|Nǐ jiàn guo táohé ma? Jiù shì táozi lǐmiàn nà kuài yòu xiǎo yòu yìng de dōngxi. Míngcháo yǒu yí ge rén, yòng tā diāokè le yì sōu chuán.|Pernah melihat biji persik? Benda kecil dan keras di dalam buah persik. Pada zaman Ming ada orang yang mengukir sebuah perahu darinya.
这个人叫王叔远。船长不到三厘米，高只有两粒米那么高。|Zhège rén jiào Wáng Shūyuǎn. Chuáncháng bú dào sān límǐ, gāo zhǐyǒu liǎng lì mǐ nàme gāo.|Namanya Wang Shuyuan. Panjang perahunya tak sampai tiga sentimeter, tingginya hanya setinggi dua butir biji-bijian.
别看它小，船上什么都有：中间是船舱，两边一共有八扇小窗户。最神奇的是，窗户可以打开，也可以关上！|Bié kàn tā xiǎo, chuán shang shénme dōu yǒu: zhōngjiān shì chuáncāng, liǎngbiān yígòng yǒu bā shàn xiǎo chuānghu. Zuì shénqí de shì, chuānghu kěyǐ dǎkāi, yě kěyǐ guānshàng!|Jangan lihat kecilnya, di perahu itu semuanya ada: di tengah kabin, di kedua sisi delapan jendela kecil. Yang paling ajaib, jendelanya bisa dibuka dan ditutup!
船头坐着三个人，中间的是大诗人苏东坡。他和一位朋友正在看一幅画，另一位朋友抬着头，好像在看天。|Chuántóu zuò zhe sān ge rén, zhōngjiān de shì dà shīrén Sū Dōngpō. Tā hé yí wèi péngyou zhèngzài kàn yì fú huà, lìng yí wèi péngyou tái zhe tóu, hǎoxiàng zài kàn tiān.|Di haluan duduk tiga orang; yang di tengah penyair besar Su Dongpo. Dia dan seorang teman sedang melihat lukisan, teman yang lain mendongak seolah memandang langit.
船尾有两个划船的人，一个好像在大声叫，另一个在烧水，非常安静。|Chuánwěi yǒu liǎng ge huáchuán de rén, yí ge hǎoxiàng zài dàshēng jiào, lìng yí ge zài shāo shuǐ, fēicháng ānjìng.|Di buritan ada dua pendayung: satu seperti berseru, satunya merebus air dengan tenang.
船的底部还刻着作者的名字，字小得像蚊子的脚，但是一笔一画都很清楚。|Chuán de dǐbù hái kè zhe zuòzhě de míngzi, zì xiǎo de xiàng wénzi de jiǎo, dànshì yì bǐ yí huà dōu hěn qīngchu.|Di dasar perahu terukir nama pembuatnya, hurufnya sekecil kaki nyamuk, tetapi setiap goresannya jelas.
一共五个人、八扇窗，还有三十多个字，都在一块小小的桃核上。|Yígòng wǔ ge rén, bā shàn chuāng, hái yǒu sānshí duō ge zì, dōu zài yí kuài xiǎoxiǎo de táohé shang.|Seluruhnya lima orang, delapan jendela, dan tiga puluh lebih huruf, semuanya di sebutir biji persik.
有位作家看了以后，写了一篇文章，最后说：“技术真是太神奇了！”|Yǒu wèi zuòjiā kàn le yǐhòu, xiě le yì piān wénzhāng, zuìhòu shuō: "Jìshù zhēn shì tài shénqí le!"|Seorang penulis yang melihatnya menulis esai yang ditutup dengan: “Sungguh ajaib keterampilannya!”`,
      qs: [
        ['王叔远用什么雕刻了船？', '桃核', '玉', '木头', '石头', 'Teks: 就是桃子里面那块又小又硬的东西…用它雕刻了一艘船.'],
        ['船上的窗户有什么特别？', '可以打开和关上', '是玻璃的', '一共有三扇', '画着花', 'Teks: 窗户可以打开，也可以关上！'],
        ['坐在船头中间的是谁？', '苏东坡', '王叔远', '一位作家', '划船的人', 'Teks: 中间的是大诗人苏东坡.'],
        ['船上一共有几个人？', '五个', '三个', '两个', '八个', 'Teks: 一共五个人、八扇窗.']
      ] },
    note: `<p>Dari esai <b>《核舟记》</b> karya Wei Xueyi (Dinasti Ming). Panjangnya “八分有奇”, kira-kira 2,7 cm; huruf di lunasnya dan cap berjumlah tiga puluhan.</p>
<p><b>甲乙丙丁</b> dipakai seperti A, B, C, D. Kosakata bantu: <b>桃核</b> (táohé) biji persik, <b>船尾</b> (chuánwěi) buritan, <b>底部</b> (dǐbù) dasar, <b>厘米</b> (límǐ) sentimeter, <b>铃铛</b> (língdang) lonceng kecil, <b>硬币</b> (yìngbì) koin, <b>戒指</b> (jièzhi) cincin.</p>`
  },
  {
    id: '6-48', title: 'Perubahan dan perkembangan', zh: '一张床和一间房',
    goals: ['Menceritakan perubahan kota dan zaman', 'Membedakan 局部, 全局, 局限, 布局 dan 格局', 'Memakai 鉴于, 大致, 起码 dan 与日俱增'],
    words: `
溪|xī|sungai kecil, anak sungai|6|🏞️
堆积|duījī|menumpuk|6
布局|bùjú|tata letak|6
薄弱|bóruò|lemah (bagian)|6
潮流|cháoliú|arus zaman, tren|6
岩石|yánshí|batuan|6|🪨
凝聚|níngjù|menghimpun, memadatkan|6
冻结|dòngjié|membeku; membekukan|6
演变|yǎnbiàn|berevolusi, berubah|6
功效|gōngxiào|khasiat|6
特定|tèdìng|tertentu|6
先进|xiānjìn|canggih, maju|6
与日俱增|yǔ rì jù zēng|bertambah dari hari ke hari|6
往常|wǎngcháng|biasanya (dulu)|6
起码|qǐmǎ|paling tidak|6
后勤|hòuqín|logistik, urusan belakang|6
须知|xūzhī|hal yang wajib diketahui|6
布告|bùgào|pengumuman|6|📋
局部|júbù|sebagian, lokal|6
全局|quánjú|keseluruhan|6
局限|júxiàn|terbatas pada; keterbatasan|6
完毕|wánbì|selesai|6
配备|pèibèi|melengkapi|6
更新|gēngxīn|memperbarui|6|🔄
模式|móshì|pola, model|6
格局|géjú|tatanan, susunan|6
停滞|tíngzhì|mandek|6
急剧|jíjù|tajam, drastis|6
扭转|niǔzhuǎn|membalikkan (keadaan)|6
大致|dàzhì|kira-kira, garis besar|6
举足轻重|jǔ zú qīng zhòng|sangat menentukan|6
适宜|shìyí|cocok, sesuai|6
鉴于|jiànyú|mengingat (bahwa)|6
固有|gùyǒu|melekat, bawaan|6
敞开|chǎngkāi|membuka lebar|6
大肆|dàsì|besar-besaran (negatif)|6
得天独厚|dé tiān dú hòu|diberkahi alam|6
等候|děnghòu|menunggu|6
地势|dìshì|kontur tanah|6
地质|dìzhì|geologi|6
发行|fāxíng|menerbitkan, merilis|6
巩固|gǒnggù|memperkuat; kokoh|6
呼啸|hūxiào|menderu|6
激发|jīfā|membangkitkan|6
健全|jiànquán|sehat, lengkap (sistem)|6
近来|jìnlái|belakangan ini|6
原始|yuánshǐ|primitif, asli|6
孕育|yùnyù|mengandung, melahirkan|6
生机|shēngjī|daya hidup|6
畔|pàn|tepi (sungai, danau)|6`,
    grammar: [
      { t: '局: 局部, 全局, 局限, 布局, 格局', zh: '局部地区 · 影响全局 · 局限于 · 城市布局', p: '',
        ex: `明天局部地区有雨。|Míngtiān júbù dìqū yǒu yǔ.|Besok sebagian daerah hujan.
这一步棋影响全局，举足轻重。|Zhè yí bù qí yǐngxiǎng quánjú, jǔ zú qīng zhòng.|Langkah catur ini memengaruhi keseluruhan, sangat menentukan.
学习不要局限于课本。|Xuéxí bú yào júxiàn yú kèběn.|Belajar jangan terbatas pada buku pelajaran.
新机场改变了城市的布局，也改变了交通的格局。|Xīn jīchǎng gǎibiàn le chéngshì de bùjú, yě gǎibiàn le jiāotōng de géjú.|Bandara baru mengubah tata kota dan tatanan transportasi.` },
      { t: 'Perubahan: 演变, 更新, 扭转, 急剧, 停滞, 与日俱增', zh: '急剧下降 · 停滞不前 · 扭转局面', p: '',
        ex: `汉字是从图画演变来的。|Hànzì shì cóng túhuà yǎnbiàn lái de.|Hanzi berkembang dari gambar.
手机软件已经更新完毕。|Shǒujī ruǎnjiàn yǐjīng gēngxīn wánbì.|Aplikasi ponsel sudah selesai diperbarui.
最后十分钟，他们扭转了局面。|Zuìhòu shí fēnzhōng, tāmen niǔzhuǎn le júmiàn.|Pada sepuluh menit terakhir mereka membalikkan keadaan.
人口急剧增加，压力与日俱增。|Rénkǒu jíjù zēngjiā, yālì yǔ rì jù zēng.|Penduduk bertambah drastis, tekanannya makin hari makin besar.
经济停滞的时候，更要激发年轻人的创造力。|Jīngjì tíngzhì de shíhou, gèng yào jīfā niánqīng rén de chuàngzàolì.|Saat ekonomi mandek, daya cipta anak muda makin perlu dibangkitkan.` },
      { t: 'Perkiraan dan alasan: 大致, 起码, 鉴于, 往常, 近来', zh: '大致相同 · 起码要… · 鉴于 + alasan', p: '',
        ex: `鉴于天气不好，比赛改到明天。|Jiànyú tiānqì bù hǎo, bǐsài gǎidào míngtiān.|Mengingat cuaca buruk, pertandingan dipindah ke besok.
从这儿到机场，起码要一个小时。|Cóng zhèr dào jīchǎng, qǐmǎ yào yí ge xiǎoshí.|Dari sini ke bandara paling tidak satu jam.
两个人的看法大致相同。|Liǎng ge rén de kànfǎ dàzhì xiāngtóng.|Pendapat keduanya kira-kira sama.
近来他很忙，不像往常那样天天运动。|Jìnlái tā hěn máng, bú xiàng wǎngcháng nà yàng tiāntiān yùndòng.|Belakangan dia sibuk, tidak berolahraga tiap hari seperti biasanya.` },
      { t: 'Alam: 地势, 地质, 岩石, 溪, 畔, 生机', zh: '地势平坦 · 湖畔 · 充满生机', p: '',
        ex: `这里地势高，岩石多，不适宜种水稻。|Zhèlǐ dìshì gāo, yánshí duō, bú shìyí zhǒng shuǐdào.|Di sini tanahnya tinggi dan berbatu, tak cocok untuk padi.
春天的湖畔充满了生机。|Chūntiān de húpàn chōngmǎn le shēngjī.|Tepi danau di musim semi penuh daya hidup.
小溪冻结了，北风呼啸着吹过。|Xiǎoxī dòngjié le, běifēng hūxiào zhe chuī guo.|Anak sungai membeku, angin utara menderu lewat.
地质学家在山里发现了原始人的工具。|Dìzhìxué jiā zài shān li fāxiàn le yuánshǐ rén de gōngjù.|Ahli geologi menemukan alat manusia purba di gunung.
这里气候得天独厚，孕育了独特的文化。|Zhèlǐ qìhòu dé tiān dú hòu, yùnyù le dútè de wénhuà.|Iklim di sini istimewa dan melahirkan budaya yang khas.` },
      { t: 'Organisasi: 配备, 后勤, 健全, 巩固, 薄弱', zh: '健全制度 · 巩固基础 · 薄弱环节', p: '<b>薄弱</b> dibaca <b>bó</b>ruò.',
        ex: `医院配备了先进的设备，后勤工作也做得很好。|Yīyuàn pèibèi le xiānjìn de shèbèi, hòuqín gōngzuò yě zuò de hěn hǎo.|Rumah sakit dilengkapi peralatan canggih, urusan logistiknya juga baik.
公司的制度还不健全，这是最薄弱的地方。|Gōngsī de zhìdù hái bú jiànquán, zhè shì zuì bóruò de dìfang.|Sistem perusahaan belum lengkap, inilah titik terlemahnya.
复习是为了巩固学过的知识。|Fùxí shì wèile gǒnggù xué guò de zhīshi.|Mengulang bertujuan memperkuat pengetahuan yang sudah dipelajari.
共同的目标把大家凝聚在一起。|Gòngtóng de mùbiāo bǎ dàjiā níngjù zài yìqǐ.|Tujuan bersama menyatukan semua orang.` },
      { t: 'Lainnya', zh: '敞开大门 · 大肆宣传 · 发行邮票', p: '',
        ex: `门口贴着布告：“参观须知。”|Ménkǒu tiē zhe bùgào: "Cānguān xūzhī."|Di pintu tertempel pengumuman: “Hal yang wajib diketahui pengunjung.”
请在这里等候，大门九点敞开。|Qǐng zài zhèlǐ děnghòu, dàmén jiǔ diǎn chǎngkāi.|Silakan menunggu di sini, gerbang dibuka pukul sembilan.
邮局发行了一套新邮票。|Yóujú fāxíng le yí tào xīn yóupiào.|Kantor pos menerbitkan satu set prangko baru.
商家大肆宣传这种药的功效，其实没有用。|Shāngjiā dàsì xuānchuán zhè zhǒng yào de gōngxiào, qíshí méiyǒu yòng.|Pedagang gencar mengiklankan khasiat obat ini, padahal tak berguna.
仓库里堆积着很多旧货。|Cāngkù li duījī zhe hěn duō jiùhuò.|Di gudang menumpuk banyak barang lama.
这是她固有的习惯。|Zhè shì tā gùyǒu de xíguàn.|Itu kebiasaan bawaannya.
这种模式只适合特定的地区。|Zhè zhǒng móshì zhǐ shìhé tèdìng de dìqū.|Model ini hanya cocok untuk daerah tertentu.
网上学习已经成了一种潮流。|Wǎngshàng xuéxí yǐjīng chéng le yì zhǒng cháoliú.|Belajar daring sudah menjadi tren.` }
    ],
    dialogs: [
      { title: 'Kota lama, kota baru', lines: `
A|爷爷，您小时候这儿是什么样子？|Yéye, nín xiǎoshíhou zhèr shì shénme yàngzi?|Kek, waktu kakek kecil di sini seperti apa?
B|这儿都是田，还有一条小溪，我天天在里面抓鱼。|Zhèr dōu shì tián, hái yǒu yì tiáo xiǎoxī, wǒ tiāntiān zài lǐmiàn zhuā yú.|Di sini sawah semua, ada anak sungai, tiap hari kakek menangkap ikan di sana.
A|现在都是高楼了，您习惯吗？|Xiànzài dōu shì gāolóu le, nín xíguàn ma?|Sekarang gedung tinggi semua, kakek terbiasa?
B|刚开始不习惯，出门常常迷路。|Gāng kāishǐ bù xíguàn, chū mén chángcháng mílù.|Mulanya tidak, keluar rumah sering tersesat.
A|那您喜欢以前，还是喜欢现在？|Nà nín xǐhuan yǐqián, háishi xǐhuan xiànzài?|Kalau begitu, kakek suka dulu atau sekarang?
B|都喜欢！以前空气好，现在看病方便，起码不用走两个小时。|Dōu xǐhuan! Yǐqián kōngqì hǎo, xiànzài kàn bìng fāngbiàn, qǐmǎ búyòng zǒu liǎng ge xiǎoshí.|Suka dua-duanya! Dulu udaranya bagus, sekarang berobat mudah, paling tidak tak perlu jalan dua jam.
A|近来湖畔建了个公园，咱们去走走吧！|Jìnlái húpàn jiàn le ge gōngyuán, zánmen qù zǒuzou ba!|Belakangan ini di tepi danau dibangun taman, ayo jalan-jalan!` }
    ],
    reading: { title: '一张床和一间房', id: 'Sebuah ranjang dan sebuah rumah', lines: `
一条黄浦江把上海分成了两半：西边叫浦西，东边叫浦东。|Yì tiáo Huángpǔ Jiāng bǎ Shànghǎi fēnchéng le liǎng bàn: xībian jiào Pǔxī, dōngbian jiào Pǔdōng.|Sungai Huangpu membelah Shanghai menjadi dua: sisi barat Puxi, sisi timur Pudong.
从前，浦西又热闹又方便，浦东却大多是农田和旧房子。过江要坐船，遇到大雾，船就停了，人们只好一直等候。|Cóngqián, Pǔxī yòu rènao yòu fāngbiàn, Pǔdōng què dàduō shì nóngtián hé jiù fángzi. Guò Jiāng yào zuò chuán, yùdào dàwù, chuán jiù tíng le, rénmen zhǐhǎo yìzhí děnghòu.|Dulu Puxi ramai dan serba mudah, sedangkan Pudong kebanyakan sawah dan rumah tua. Menyeberang harus naik kapal; kalau berkabut tebal kapalnya berhenti dan orang terpaksa menunggu terus.
所以上海人常说：“宁要浦西一张床，不要浦东一间房。”|Suǒyǐ Shànghǎi rén cháng shuō: "Níng yào Pǔxī yì zhāng chuáng, bú yào Pǔdōng yì jiān fáng."|Karena itu orang Shanghai sering berkata: “Lebih baik satu ranjang di Puxi daripada satu rumah di Pudong.”
一九九〇年四月，国家宣布开发浦东。从那以后，工人们修建了大桥、隧道、港口和机场。|Yī jiǔ jiǔ líng nián sì yuè, guójiā xuānbù kāifā Pǔdōng. Cóng nà yǐhòu, gōngrénmen xiūjiàn le dàqiáo, suìdào, gǎngkǒu hé jīchǎng.|April 1990 negara mengumumkan pengembangan Pudong. Sejak itu para pekerja membangun jembatan, terowongan, pelabuhan dan bandara.
江畔的陆家嘴，高楼一座接着一座：先有像珍珠一样的电视塔，后来有了六百三十二米高的上海中心。|Jiāngpàn de Lùjiāzuǐ, gāolóu yí zuò jiēzhe yí zuò: xiān yǒu xiàng zhēnzhū yíyàng de diànshìtǎ, hòulái yǒu le liùbǎi sānshí'èr mǐ gāo de Shànghǎi Zhōngxīn.|Di Lujiazui di tepi sungai, gedung tinggi berdiri susul-menyusul: mula-mula menara televisi yang seperti mutiara, kemudian Shanghai Tower setinggi 632 meter.
一位老人站在浦西，看着对面的灯光说：“我年轻的时候，那里晚上一片黑，连路都看不见。”|Yí wèi lǎorén zhàn zài Pǔxī, kàn zhe duìmiàn de dēngguāng shuō: "Wǒ niánqīng de shíhou, nàlǐ wǎnshang yí piàn hēi, lián lù dōu kànbujiàn."|Seorang lansia berdiri di Puxi memandang cahaya di seberang: “Waktu saya muda, malam-malam di sana gelap gulita, jalan pun tak kelihatan.”
他的孙子就在对面的高楼里上班。现在，已经没有人说“不要浦东一间房”了，因为浦东的房子，太贵了！|Tā de sūnzi jiù zài duìmiàn de gāolóu li shàng bān. Xiànzài, yǐjīng méiyǒu rén shuō "bú yào Pǔdōng yì jiān fáng" le, yīnwèi Pǔdōng de fángzi, tài guì le!|Cucunya bekerja di gedung tinggi di seberang itu. Sekarang tak ada lagi yang berkata “tak mau rumah di Pudong”, sebab rumah di Pudong mahal sekali!`,
      qs: [
        ['从前浦东是什么样子？', '大多是农田和旧房子', '到处是高楼', '没有人住', '比浦西热闹', 'Teks: 浦东却大多是农田和旧房子.'],
        ['从前过江遇到大雾会怎么样？', '船停了，只好等', '可以走大桥', '可以坐地铁', '船开得更快', 'Teks: 遇到大雾，船就停了，人们只好一直等候.'],
        ['上海中心有多高？', '六百三十二米', '四百米', '一百五十米', '一千米', 'Teks: 后来有了六百三十二米高的上海中心.'],
        ['为什么现在没有人说“不要浦东一间房”了？', '浦东的房子很贵，大家都想要', '浦东没有房子了', '浦西没有床了', '老人都搬走了', 'Teks: 因为浦东的房子，太贵了！']
      ] },
    note: `<p>Pengembangan Pudong diumumkan 18 April 1990. Menara TV “Mutiara Timur” (东方明珠) dan Shanghai Tower (上海中心大厦) berada di Lujiazui.</p>
<p><b>宁</b> dalam ungkapan ini dibaca <b>nìng</b> (lebih baik). Kosakata bantu: <b>雾</b> (wù) kabut, <b>农田</b> (nóngtián) sawah ladang, <b>水稻</b> (shuǐdào) padi, <b>课本</b> (kèběn) buku pelajaran, <b>商家</b> (shāngjiā) pedagang, <b>迷路</b> (mí lù) tersesat.</p>`
  },
  {
    id: '6-49', title: 'Sikap dan pertimbangan', zh: '曾子杀猪',
    goals: ['Menyatakan sikap, niat dan alasan', 'Membedakan 试图, 企图 dan 意向', 'Memakai 固然, 即便, 索性, 不得已 dan 明明'],
    words: `
顽固|wángù|keras kepala, kolot|6
情理|qínglǐ|kepatutan, akal sehat|6
服气|fúqì|menerima, mengakui kalah|6
勉强|miǎnqiǎng|memaksakan diri; nyaris|6
主义|zhǔyì|-isme, paham|6
意向|yìxiàng|niat, minat|6
见解|jiànjiě|pandangan, pendapat|6
恳切|kěnqiè|tulus dan sungguh-sungguh|6
坦白|tǎnbái|jujur terbuka; mengaku|6
示范|shìfàn|memberi contoh|6
索性|suǒxìng|sekalian saja|6
暂且|zànqiě|untuk sementara|6
过失|guòshī|kesalahan, kelalaian|6
本人|běnrén|diri sendiri, saya pribadi|6
大意|dàyi|ceroboh|6
急切|jíqiè|mendesak, tak sabar|6
反思|fǎnsī|merenungkan kembali|6
反之|fǎnzhī|sebaliknya|6
明明|míngmíng|jelas-jelas|6
即便|jíbiàn|sekalipun|6
反常|fǎncháng|tidak seperti biasa|6
试图|shìtú|berusaha, mencoba|6
企图|qǐtú|berniat (buruk); upaya|6
不料|búliào|tak disangka|6
不惜|bùxī|tidak segan-segan|6
不得已|bùdéyǐ|terpaksa|6
恰当|qiàdàng|tepat, pas|6
特意|tèyì|khusus, sengaja (demi seseorang)|6
固然|gùrán|memang benar (…tetapi)|6
不顾|búgù|tanpa memedulikan|6
成心|chéngxīn|sengaja (buruk)|6
乐意|lèyì|senang hati, bersedia|6
愣|lèng|tertegun; bengong|6|😳
伤脑筋|shāngnǎojīn|memusingkan|6
挑剔|tiāoti|pemilih, cerewet|6
外行|wàiháng|orang awam, bukan ahlinya|6
为难|wéinán|serba salah; mempersulit|6
闲话|xiánhuà|gosip, obrolan|6
心眼儿|xīnyǎnr|hati; akal|6
难得|nándé|jarang ada, langka|6
抹杀|mǒshā|menghapus, meniadakan|6
唾弃|tuòqì|mencela dan menolak|6
斩钉截铁|zhǎn dīng jié tiě|tegas tanpa ragu|6
野心|yěxīn|ambisi (berlebihan)|6
踏实|tāshi|mantap, tekun|6
迎面|yíngmiàn|dari arah depan|6
向来|xiànglái|sejak dulu selalu|6
屑|xiè|serpihan; (不屑) meremehkan|6
繁忙|fánmáng|sangat sibuk|6`,
    grammar: [
      { t: 'Niat: 试图, 企图, 意向, 野心', zh: '试图解释 · 企图逃跑 · 合作意向', p: '<b>试图</b> netral. <b>企图</b> biasanya untuk niat buruk.',
        ex: `他试图说服爸爸，可是没有成功。|Tā shìtú shuōfú bàba, kěshì méiyǒu chénggōng.|Dia berusaha meyakinkan ayahnya, tetapi gagal.
小偷企图逃跑，被抓住了。|Xiǎotōu qǐtú táopǎo, bèi zhuāzhù le.|Pencuri berupaya kabur dan tertangkap.
两家公司都有合作的意向。|Liǎng jiā gōngsī dōu yǒu hézuò de yìxiàng.|Kedua perusahaan berminat bekerja sama.
他野心太大，不惜伤害朋友。|Tā yěxīn tài dà, bùxī shānghài péngyou.|Ambisinya terlalu besar, dia tak segan menyakiti teman.` },
      { t: 'Mengakui tetapi membantah: 固然, 即便, 明明, 反之', zh: '固然…，但是… · 即便…，也… · 明明…，却…', p: '',
        ex: `钱固然重要，但是健康更重要。|Qián gùrán zhòngyào, dànshì jiànkāng gèng zhòngyào.|Uang memang penting, tetapi kesehatan lebih penting.
即便下雨，我们也要去。|Jíbiàn xià yǔ, wǒmen yě yào qù.|Sekalipun hujan, kami tetap pergi.
你明明知道，为什么不说？|Nǐ míngmíng zhīdào, wèishénme bù shuō?|Kamu jelas-jelas tahu, mengapa tidak bilang?
多练习就会进步；反之，就会退步。|Duō liànxí jiù huì jìnbù; fǎnzhī, jiù huì tuìbù.|Banyak berlatih akan maju; sebaliknya, akan mundur.` },
      { t: 'Keputusan: 索性, 暂且, 不得已, 不顾', zh: '索性不去了 · 暂且这样 · 迫不得已 · 不顾危险', p: '',
        ex: `雨越下越大，我们索性不走了。|Yǔ yuè xià yuè dà, wǒmen suǒxìng bù zǒu le.|Hujan makin deras, kami sekalian tidak jadi pergi.
这个问题暂且不谈。|Zhège wèntí zànqiě bù tán.|Masalah ini untuk sementara tidak dibahas.
他不得已，才卖了房子。|Tā bùdéyǐ, cái mài le fángzi.|Dia menjual rumahnya karena terpaksa.
消防员不顾危险，冲进了大火。|Xiāofángyuán búgù wēixiǎn, chōngjìn le dàhuǒ.|Petugas pemadam menerobos kobaran api tanpa memedulikan bahaya.` },
      { t: 'Sengaja: 特意, 成心', zh: '特意 (niat baik) ↔ 成心 (niat buruk)', p: '',
        ex: `这是我特意为你做的。|Zhè shì wǒ tèyì wèi nǐ zuò de.|Ini khusus kubuat untukmu.
对不起，我不是成心的。|Duìbuqǐ, wǒ bú shì chéngxīn de.|Maaf, saya tidak sengaja.` },
      { t: 'Sikap: 顽固, 踏实, 挑剔, 坦白, 大意', zh: '工作踏实 · 态度恳切 · 对…很挑剔', p: '<b>大意</b> dibaca dà<b>yi</b> untuk “ceroboh”, dà<b>yì</b> untuk “isi pokok”.',
        ex: `他工作踏实，向来不说别人的闲话。|Tā gōngzuò tāshi, xiànglái bù shuō biérén de xiánhuà.|Kerjanya tekun, sejak dulu tak pernah bergosip tentang orang.
顾客很挑剔，真让人伤脑筋。|Gùkè hěn tiāoti, zhēn ràng rén shāngnǎojīn.|Pelanggannya pemilih sekali, sungguh memusingkan.
坦白地说，我是外行，没有什么见解。|Tǎnbái de shuō, wǒ shì wàiháng, méiyǒu shénme jiànjiě.|Terus terang, saya awam, tak punya pandangan apa-apa.
他太大意了，把护照忘在了车上。|Tā tài dàyi le, bǎ hùzhào wàng zài le chē shang.|Dia terlalu ceroboh, paspornya tertinggal di mobil.
爷爷有点儿顽固，但是心眼儿很好。|Yéye yǒudiǎnr wángù, dànshì xīnyǎnr hěn hǎo.|Kakek agak kolot, tetapi hatinya baik.` },
      { t: 'Menilai: 恰当, 情理, 难得, 抹杀, 唾弃', zh: '用词恰当 · 合情合理 · 难得的机会', p: '',
        ex: `这个词用在这儿不恰当。|Zhège cí yòng zài zhèr bú qiàdàng.|Kata ini tidak tepat dipakai di sini.
他的要求合乎情理。|Tā de yāoqiú héhū qínglǐ.|Permintaannya masuk akal.
这么难得的机会，别错过。|Zhème nándé de jīhuì, bié cuò guo.|Kesempatan selangka ini jangan dilewatkan.
有了过失要反思，但是不能抹杀他的成绩。|Yǒu le guòshī yào fǎnsī, dànshì bù néng mǒshā tā de chéngjì.|Kalau salah harus merenung, tetapi prestasinya tidak bisa dihapus.
骗老人钱的人，会被大家唾弃。|Piàn lǎorén qián de rén, huì bèi dàjiā tuòqì.|Orang yang menipu uang lansia akan dicela semua orang.` },
      { t: 'Lainnya', zh: '愣住 · 迎面走来 · 不屑 · 主义', p: '',
        ex: `听到这个消息，他愣住了。|Tīngdào zhège xiāoxi, tā lèngzhù le.|Mendengar kabar itu dia tertegun.
迎面走来一个人，不料是我的小学同学。|Yíngmiàn zǒu lái yí ge rén, búliào shì wǒ de xiǎoxué tóngxué.|Seseorang datang dari arah depan, tak disangka teman SD saya.
他输了，心里还是不服气。|Tā shū le, xīnli háishi bù fúqì.|Dia kalah, tetapi dalam hati tetap tidak terima.
老师给我们示范怎么写毛笔字。|Lǎoshī gěi wǒmen shìfàn zěnme xiě máobǐzì.|Guru memberi contoh cara menulis kaligrafi.
今天的天气很反常，十二月了还这么热。|Jīntiān de tiānqì hěn fǎncháng, shí'èr yuè le hái zhème rè.|Cuaca hari ini tidak biasa, sudah Desember masih sepanas ini.
他恳切地请我帮忙，我很乐意。|Tā kěnqiè de qǐng wǒ bāng máng, wǒ hěn lèyì.|Dia meminta bantuanku dengan tulus, aku senang hati membantu.
地上都是纸屑，请打扫一下。|Dìshang dōu shì zhǐxiè, qǐng dǎsǎo yíxià.|Di lantai banyak serpihan kertas, tolong disapu.
请本人带护照来办理。|Qǐng běnrén dài hùzhào lái bànlǐ.|Harap yang bersangkutan datang sendiri membawa paspor.
他是一个理想主义者。|Tā shì yí ge lǐxiǎng zhǔyìzhě.|Dia seorang idealis.
经理斩钉截铁地说：“不行！”|Jīnglǐ zhǎn dīng jié tiě de shuō: "Bù xíng!"|Manajer berkata tegas: “Tidak bisa!”
大家急切地等着考试结果。|Dàjiā jíqiè de děng zhe kǎoshì jiéguǒ.|Semua menunggu hasil ujian dengan tak sabar.
年底是最繁忙的时候。|Niándǐ shì zuì fánmáng de shíhou.|Akhir tahun adalah saat tersibuk.` }
    ],
    dialogs: [
      { title: 'Janji makan malam', lines: `
A|周六晚上一起吃饭吧？|Zhōuliù wǎnshang yìqǐ chī fàn ba?|Sabtu malam makan bersama yuk?
B|嗯……有点儿为难，我答应陪女儿看电影了。|Ǹg… yǒudiǎnr wéinán, wǒ dāying péi nǚ'ér kàn diànyǐng le.|Hmm… agak serba salah, aku sudah janji menemani anakku menonton.
A|电影哪天都能看嘛！|Diànyǐng nǎ tiān dōu néng kàn ma!|Filmnya kan bisa ditonton kapan saja!
B|不行，答应孩子的事，不能勉强改。上次我说话不算数，她哭了一晚上。|Bù xíng, dāying háizi de shì, bù néng miǎnqiǎng gǎi. Shàngcì wǒ shuō huà bú suànshù, tā kū le yì wǎnshang.|Tidak bisa, janji pada anak tak boleh dipaksakan berubah. Waktu itu aku ingkar, dia menangis semalaman.
A|哈哈，你真是个好爸爸。那索性改到周日吧！|Hāhā, nǐ zhēn shì ge hǎo bàba. Nà suǒxìng gǎidào zhōurì ba!|Haha, kamu memang ayah yang baik. Kalau begitu sekalian pindah ke Minggu saja!
B|周日没问题，我请客！|Zhōurì méi wèntí, wǒ qǐngkè!|Minggu bisa, aku yang traktir!` }
    ],
    reading: { title: '曾子杀猪', id: 'Zengzi menyembelih babi', lines: `
曾子是孔子的学生。有一天，他的妻子要去市场，孩子哭着要一起去。|Zēngzǐ shì Kǒngzǐ de xuésheng. Yǒu yì tiān, tā de qīzi yào qù shìchǎng, háizi kū zhe yào yìqǐ qù.|Zengzi adalah murid Konfusius. Suatu hari istrinya mau ke pasar, anaknya menangis minta ikut.
妻子没有办法，就随便说了一句：“你在家好好儿等着，妈妈回来就杀猪给你吃肉！”孩子听了，高兴地回家了。|Qīzi méiyǒu bànfǎ, jiù suíbiàn shuō le yí jù: "Nǐ zài jiā hǎohāor děng zhe, māma huílai jiù shā zhū gěi nǐ chī ròu!" Háizi tīng le, gāoxìng de huíjiā le.|Karena kewalahan, sang istri berkata sekenanya: “Tunggu baik-baik di rumah, pulang nanti ibu sembelih babi supaya kamu makan daging!” Anak itu pulang dengan gembira.
妻子从市场回来，不料看见曾子拿着刀，正准备杀猪。她急忙拦住他：“我只是跟孩子开玩笑，你怎么当真了？”|Qīzi cóng shìchǎng huílai, búliào kànjiàn Zēngzǐ ná zhe dāo, zhèng zhǔnbèi shā zhū. Tā jímáng lánzhù tā: "Wǒ zhǐshì gēn háizi kāi wánxiào, nǐ zěnme dàng zhēn le?"|Sepulang dari pasar, tak disangka dia melihat Zengzi memegang pisau, siap menyembelih babi. Dia buru-buru mencegah: “Aku cuma bercanda dengan anak, kok kamu anggap sungguhan?”
曾子斩钉截铁地说：“跟孩子不能开这种玩笑！孩子还小，什么都是向父母学的。今天你骗他，就是教他骗人。母亲骗了孩子，孩子以后就不相信母亲了，这样怎么能教育好他呢？”|Zēngzǐ zhǎn dīng jié tiě de shuō: "Gēn háizi bù néng kāi zhè zhǒng wánxiào! Háizi hái xiǎo, shénme dōu shì xiàng fùmǔ xué de. Jīntiān nǐ piàn tā, jiù shì jiāo tā piàn rén. Mǔqīn piàn le háizi, háizi yǐhòu jiù bù xiāngxìn mǔqīn le, zhèyàng zěnme néng jiàoyù hǎo tā ne?"|Zengzi berkata tegas: “Dengan anak tak boleh bercanda begini! Anak masih kecil, semua dipelajarinya dari orang tua. Hari ini kamu menipunya, berarti mengajarinya menipu. Kalau ibu menipu anak, kelak anak tak percaya lagi pada ibunya. Mana bisa mendidiknya dengan baik?”
妻子愣住了，想了想，觉得他说得有道理。|Qīzi lèngzhù le, xiǎng le xiǎng, juéde tā shuō de yǒu dàolǐ.|Istrinya tertegun, berpikir sejenak, dan merasa dia benar.
那天晚上，孩子真的吃到了猪肉。更重要的是，他知道了：爸爸妈妈说的话，是算数的。|Nà tiān wǎnshang, háizi zhēn de chīdào le zhūròu. Gèng zhòngyào de shì, tā zhīdào le: bàba māma shuō dehuà, shì suànshù de.|Malam itu anak mereka sungguh makan daging babi. Yang lebih penting, dia tahu: kata-kata ayah ibunya bisa dipegang.`,
      qs: [
        ['孩子为什么哭？', '想跟妈妈去市场', '想吃猪肉', '身体不舒服', '爸爸骂他了', 'Teks: 他的妻子要去市场，孩子哭着要一起去.'],
        ['妻子答应了孩子什么？', '回来杀猪给他吃肉', '买新衣服', '带他去市场', '教他写字', 'Teks: 妈妈回来就杀猪给你吃肉！'],
        ['妻子为什么拦住曾子？', '她只是开玩笑', '猪太小了', '她不喜欢吃肉', '孩子睡着了', 'Teks: 我只是跟孩子开玩笑，你怎么当真了？'],
        ['曾子认为父母应该怎么做？', '说到做到，不骗孩子', '常常跟孩子开玩笑', '每天给孩子吃肉', '不带孩子去市场', 'Teks: 今天你骗他，就是教他骗人.']
      ] },
    note: `<p>Kisah ini dari <b>《韩非子》</b>, bab 外储说左上.</p>
<p><b>勉强</b> dibaca miǎn<b>qiǎng</b>. <b>当真</b> dalam 你怎么当真了 dibaca <b>dàng</b>zhēn (menganggap sungguhan). <b>外行</b> dibaca wài<b>háng</b>. Kosakata bantu: <b>纸屑</b> (zhǐxiè) serpihan kertas, <b>消防员</b> (xiāofángyuán) petugas pemadam, <b>急忙</b> (jímáng) buru-buru, <b>猪肉</b> (zhūròu) daging babi.</p>
<p>Kata dari pelajaran berikutnya: <b>算数</b> (suànshù) berlaku, dipegang.</p>`
  },
  {
    id: '6-50', title: 'Menuju mahir', zh: '不停地雕刻',
    goals: ['Membicarakan belajar, bakat dan ketekunan', 'Memakai 譬如, 凡是, 及早 dan 恰巧', 'Membaca teks klasik sederhana tentang belajar'],
    words: `
示意|shìyì|memberi isyarat|6
摸索|mōsuo|meraba-raba, mencari cara|6
吃苦|chīkǔ|tahan susah|6
举世瞩目|jǔ shì zhǔ mù|menjadi perhatian dunia|6
见多识广|jiàn duō shí guǎng|luas pengalaman dan pengetahuannya|6
不可思议|bù kě sī yì|tak masuk akal, menakjubkan|6
本能|běnnéng|naluri|6
天生|tiānshēng|bawaan lahir|6
敏锐|mǐnruì|tajam (indra, pikiran)|6
启蒙|qǐméng|memberi dasar pengetahuan, mencerahkan|6
设想|shèxiǎng|membayangkan; gagasan|6
灵感|línggǎn|inspirasi|6|💡
往事|wǎngshì|kenangan masa lalu|6
片断|piànduàn|penggalan|6
比喻|bǐyù|perumpamaan|6
譬如|pìrú|misalnya|6
沉思|chénsī|merenung dalam|6
通俗|tōngsú|mudah dipahami umum|6
众所周知|zhòng suǒ zhōu zhī|sebagaimana diketahui umum|6
要点|yàodiǎn|poin penting|6|📌
及早|jízǎo|sedini mungkin|6
恰巧|qiàqiǎo|kebetulan sekali|6
岁月|suìyuè|tahun-tahun, masa|6
时光|shíguāng|waktu|6|⏳
步伐|bùfá|langkah|6
渺小|miǎoxiǎo|sangat kecil|6
当初|dāngchū|dulu, pada mulanya|6
停顿|tíngdùn|berhenti sejenak|6
凡是|fánshì|semua yang|6
称号|chēnghào|gelar, sebutan|6
崇拜|chóngbài|memuja, mengidolakan|6
崇敬|chóngjìng|menghormati|6
纯洁|chúnjié|murni, suci|6
技巧|jìqiǎo|teknik, kiat|6
命名|mìngmíng|memberi nama|6
使命|shǐmìng|misi, tugas mulia|6
视线|shìxiàn|garis pandang|6
视野|shìyě|cakrawala pandang|6
手势|shǒushì|gerakan tangan|6|🤙
树立|shùlì|menegakkan, membangun (contoh)|6
算数|suànshù|berlaku, dipegang; menghitung|6
依靠|yīkào|mengandalkan|6
终点|zhōngdiǎn|garis akhir|6|🏁
昼夜|zhòuyè|siang malam|6
用户|yònghù|pengguna|6
迈|mài|melangkah|6
失事|shīshì|mengalami kecelakaan (pesawat, kapal)|6
破例|pòlì|membuat pengecualian|6
鞭策|biāncè|memacu|6
心得|xīndé|pelajaran yang dipetik|6`,
    grammar: [
      { t: 'Bakat dan usaha: 天生, 本能, 敏锐, 技巧, 吃苦', zh: '天生的 · 敏锐的观察力 · 肯吃苦', p: '',
        ex: `没有人天生就会说外语，都要慢慢摸索。|Méiyǒu rén tiānshēng jiù huì shuō wàiyǔ, dōu yào mànmàn mōsuo.|Tak ada orang yang sejak lahir bisa bahasa asing, semua harus mencari cara perlahan-lahan.
喝奶是孩子的本能。|Hē nǎi shì háizi de běnnéng.|Minum susu adalah naluri anak.
他观察敏锐，又肯吃苦，掌握技巧很快。|Tā guānchá mǐnruì, yòu kěn chīkǔ, zhǎngwò jìqiǎo hěn kuài.|Pengamatannya tajam dan dia tahan susah, jadi cepat menguasai teknik.
灵感来自生活。|Línggǎn láizì shēnghuó.|Inspirasi datang dari kehidupan.` },
      { t: 'Menghubungkan: 譬如, 凡是, 及早, 恰巧, 众所周知', zh: '譬如说 · 凡是…都… · 及早准备', p: '<b>凡是</b> selalu diikuti <b>都</b>.',
        ex: `凡是学过的词，都要常常复习。|Fánshì xué guò de cí, dōu yào chángcháng fùxí.|Semua kata yang sudah dipelajari harus sering diulang.
学语言的方法很多，譬如听歌、看电影、写日记。|Xué yǔyán de fāngfǎ hěn duō, pìrú tīng gē, kàn diànyǐng, xiě rìjì.|Cara belajar bahasa banyak, misalnya mendengar lagu, menonton film, menulis buku harian.
众所周知，学习没有终点。|Zhòng suǒ zhōu zhī, xuéxí méiyǒu zhōngdiǎn.|Seperti diketahui umum, belajar tak ada garis akhirnya.
考试要及早准备。|Kǎoshì yào jízǎo zhǔnbèi.|Ujian harus disiapkan sedini mungkin.
我去找他，恰巧他也来找我。|Wǒ qù zhǎo tā, qiàqiǎo tā yě lái zhǎo wǒ.|Aku pergi mencarinya, kebetulan sekali dia juga datang mencariku.` },
      { t: 'Waktu: 岁月, 时光, 往事, 当初, 昼夜', zh: '美好的时光 · 漫长的岁月 · 不分昼夜', p: '',
        ex: `当初你连“你好”都不会说，现在能看小说了！|Dāngchū nǐ lián "nǐ hǎo" dōu bú huì shuō, xiànzài néng kàn xiǎoshuō le!|Dulu “halo” pun kamu tak bisa, sekarang sudah bisa membaca novel!
医生们不分昼夜地工作。|Yīshēng men bù fēn zhòuyè de gōngzuò.|Para dokter bekerja siang malam.
老照片让她想起往事的片断。|Lǎo zhàopiàn ràng tā xiǎngqǐ wǎngshì de piànduàn.|Foto lama mengingatkannya pada penggalan masa lalu.
岁月不等人，要珍惜时光。|Suìyuè bù děng rén, yào zhēnxī shíguāng.|Waktu tidak menunggu, hargailah.` },
      { t: 'Isyarat dan gerak: 示意, 手势, 停顿, 视线, 迈', zh: '用手势示意 · 停顿一下 · 迈开步伐', p: '',
        ex: `他用手势示意我坐下。|Tā yòng shǒushì shìyì wǒ zuòxià.|Dia memberi isyarat tangan agar aku duduk.
她停顿了一下，陷入了沉思。|Tā tíngdùn le yíxià, xiànrù le chénsī.|Dia berhenti sejenak dan tenggelam dalam renungan.
孩子勇敢地迈出了第一步。|Háizi yǒnggǎn de màichū le dì-yī bù.|Anak itu dengan berani melangkahkan langkah pertama.
大树挡住了我的视线。|Dàshù dǎngzhù le wǒ de shìxiàn.|Pohon besar menghalangi pandanganku.
运动员加快了步伐。|Yùndòngyuán jiākuài le bùfá.|Atlet mempercepat langkahnya.` },
      { t: 'Hormat dan misi: 崇拜, 崇敬, 使命, 称号, 树立, 鞭策', zh: '崇拜明星 · 树立榜样 · 获得称号', p: '',
        ex: `年轻人崇拜明星，我更崇敬老师。|Niánqīng rén chóngbài míngxīng, wǒ gèng chóngjìng lǎoshī.|Anak muda mengidolakan bintang, aku lebih menghormati guru.
她获得了“优秀教师”的称号，为大家树立了榜样。|Tā huòdé le "yōuxiù jiàoshī" de chēnghào, wèi dàjiā shùlì le bǎngyàng.|Dia mendapat gelar “guru teladan” dan menjadi contoh bagi semua.
教育孩子是老师的使命。|Jiàoyù háizi shì lǎoshī de shǐmìng.|Mendidik anak adalah misi guru.
老师的话一直鞭策着我。|Lǎoshī dehuà yìzhí biāncè zhe wǒ.|Kata-kata guru selalu memacuku.` },
      { t: 'Lainnya', zh: '破例 · 命名 · 失事 · 渺小', p: '',
        ex: `图书馆破例让我多借了两本书。|Túshūguǎn pòlì ràng wǒ duō jiè le liǎng běnshū.|Perpustakaan membuat pengecualian, aku boleh meminjam dua buku lebih.
这座大楼用他的名字命名。|Zhè zuò dàlóu yòng tā de míngzi mìngmíng.|Gedung ini dinamai dengan namanya.
那架飞机去年在海上失事了。|Nà jià fēijī qùnián zài hǎi shang shīshì le.|Pesawat itu tahun lalu mengalami kecelakaan di laut.
在大海面前，人显得很渺小。|Zài dàhǎi miànqián, rén xiǎnde hěn miǎoxiǎo.|Di hadapan laut, manusia tampak sangat kecil.
这个网站的用户已经超过一亿。|Zhège wǎngzhàn de yònghù yǐjīng chāoguò yíyì.|Pengguna situs ini sudah melebihi seratus juta.
爷爷见多识广，用通俗的比喻讲科学。|Yéye jiàn duō shí guǎng, yòng tōngsú de bǐyù jiǎng kēxué.|Kakek luas pengalamannya, menjelaskan sains dengan perumpamaan yang mudah.
我的第一位启蒙老师是妈妈。|Wǒ de dì-yī wèi qǐméng lǎoshī shì māma.|Guru pertamaku adalah ibu.
不要总是依靠别人，自己说的话要算数。|Bú yào zǒngshì yīkào biérén, zìjǐ shuō dehuà yào suànshù.|Jangan selalu mengandalkan orang lain, kata-kata sendiri harus dipegang.
中国的变化举世瞩目，让人觉得不可思议。|Zhōngguó de biànhuà jǔ shì zhǔ mù, ràng rén juéde bù kě sīyì.|Perubahan Tiongkok menjadi perhatian dunia, terasa menakjubkan.
旅行能开阔视野。|Lǚxíng néng kāikuò shìyě.|Bepergian memperluas cakrawala.
孩子纯洁的眼睛像天上的星星。|Háizi chúnjié de yǎnjing xiàng tiānshàng de xīngxīng.|Mata anak yang murni seperti bintang di langit.
你能设想没有手机的生活吗？|Nǐ néng shèxiǎng méiyǒu shǒujī de shēnghuó ma?|Bisakah kamu membayangkan hidup tanpa ponsel?
请写下这篇文章的要点和你的心得。|Qǐng xiěxià zhè piān wénzhāng de yàodiǎn hé nǐ de xīndé.|Tuliskan poin penting tulisan ini dan pelajaran yang kamu petik.` }
    ],
    dialogs: [
      { title: 'Pelajaran terakhir', lines: `
A|这是我们的最后一课了，真快！|Zhè shì wǒmen de zuìhòu yí kè le, zhēn kuài!|Ini pelajaran terakhir kita, cepat sekali!
B|是啊，两千五百个词，当初觉得不可能。|Shì a, liǎngqiān wǔbǎi ge cí, dāngchū juéde bù kěnéng.|Ya, dua ribu lima ratus kata, dulu rasanya mustahil.
A|你有什么心得？|Nǐ yǒu shénme xīndé?|Apa pelajaran yang kamu petik?
B|每天学一点儿，不停下来，比天生聪明更重要。|Měi tiān xué yìdiǎnr, bù tíng xiàlai, bǐ tiānshēng cōngming gèng zhòngyào.|Belajar sedikit setiap hari dan tidak berhenti, lebih penting daripada cerdas sejak lahir.
A|说得好！那接下来呢？|Shuō de hǎo! Nà jiē xiàlai ne?|Bagus! Lalu selanjutnya?
B|休息一天，然后继续！学习哪有终点？|Xiūxi yì tiān, ránhòu jìxù! Xuéxí nǎ yǒu zhōngdiǎn?|Istirahat sehari, lalu lanjut! Mana ada garis akhir dalam belajar?
A|那明天见！|Nà míngtiān jiàn!|Kalau begitu sampai besok!` }
    ],
    reading: { title: '不停地雕刻', id: 'Mengukir tanpa henti', lines: `
两千两百多年前，荀子写了一篇关于学习的文章，叫《劝学》。他特别会用比喻，把道理讲得通俗易懂。|Liǎngqiān liǎngbǎi duō nián qián, Xúnzǐ xiě le yì piān guānyú xuéxí de wénzhāng, jiào Quàn xué. Tā tèbié huì yòng bǐyù, bǎ dàolǐ jiǎng de tōngsú yìdǒng.|Lebih dari dua ribu dua ratus tahun lalu Xunzi menulis esai tentang belajar berjudul “Anjuran Belajar”. Dia pandai memakai perumpamaan sehingga gagasannya mudah dipahami.
他说，不一步一步地走，就到不了千里以外的地方；没有一条条小河，就没有大海。|Tā shuō, bù yí bù yi bù de zǒu, jiù dào bu le qiān li yǐwài de dìfang; méiyǒu yì tiáotiáo xiǎohé, jiù méiyǒu dàhǎi.|Katanya, tanpa melangkah selangkah demi selangkah tak akan sampai ke tempat seribu li jauhnya; tanpa sungai-sungai kecil tak akan ada laut.
再好的马，跳一次也跳不了十步；普通的马走十天，也能走得很远，因为它没有停下来。|Zài hǎo de mǎ, tiào yí cì yě tiào bu le shí bù; pǔtōng de mǎ zǒu shí tiān, yě néng zǒu de hěn yuǎn, yīnwèi tā méiyǒu tíng xiàlai.|Kuda terbaik pun sekali lompat tak sampai sepuluh langkah; kuda biasa yang berjalan sepuluh hari bisa pergi jauh, karena ia tidak berhenti.
雕刻的时候，刻几下就放弃，连烂木头也刻不断；要是一直不停，金属和石头也能刻出美丽的花。|Diāokè de shíhou, kè jǐ xià jiù fàngqì, lián làn mùtou yě kè búduàn; yàoshi yìzhí bù tíng, jīnshǔ hé shítou yě néng kèchū měilì de huā.|Saat mengukir, kalau berhenti setelah beberapa goresan, kayu lapuk pun tak putus; kalau terus tanpa henti, logam dan batu pun bisa diukir menjadi bunga yang indah.
地里的蚯蚓没有锋利的爪子，也没有坚硬的骨头，但是它能吃到土、喝到水，因为它专心。|Dìli de qiūyǐn méiyǒu fēnglì de zhuǎzi, yě méiyǒu jiānyìng de gǔtou, dànshì tā néng chīdào tǔ, hēdào shuǐ, yīnwèi tā zhuānxīn.|Cacing di tanah tak punya cakar tajam maupun tulang keras, tetapi ia bisa makan tanah dan minum air, karena ia memusatkan diri.
学汉语也一样。今天记五个词，明天读一篇小文章，看起来进步很小。可是，过了一年再回头看，你会吓一跳：原来我已经走了这么远！|Xué Hànyǔ yě yíyàng. Jīntiān jì wǔ ge cí, míngtiān dú yì piān xiǎo wénzhāng, kàn qǐlai jìnbù hěn xiǎo. Kěshì, guò le yì nián zài huí tóu kàn, nǐ huì xià yí tiào: yuánlái wǒ yǐjīng zǒu le zhème yuǎn!|Belajar bahasa Mandarin juga begitu. Hari ini mengingat lima kata, besok membaca satu tulisan pendek, kemajuannya tampak kecil. Tetapi setahun kemudian, saat menoleh ke belakang, kamu akan terkejut: ternyata aku sudah berjalan sejauh ini!
别着急，也别停。下一步，就在你的脚下。|Bié zháojí, yě bié tíng. Xià yí bù, jiù zài nǐ de jiǎo xià.|Jangan tergesa, jangan pula berhenti. Langkah berikutnya ada di kakimu.`,
      qs: [
        ['《劝学》是关于什么的？', '学习', '养马', '雕刻', '旅行', 'Teks: 荀子写了一篇关于学习的文章.'],
        ['普通的马为什么能走得很远？', '没有停下来', '跳得很高', '吃得很多', '有人帮助', 'Teks: 因为它没有停下来.'],
        ['蚯蚓为什么能吃到土、喝到水？', '因为专心', '因为爪子锋利', '因为骨头坚硬', '因为跑得快', 'Teks: 但是它能吃到土、喝到水，因为它专心.'],
        ['这篇文章想告诉我们什么？', '每天坚持，就能走得很远', '要买一匹好马', '学习要快', '雕刻比学习重要', 'Teks: 别着急，也别停.']
      ] },
    note: `<p>Dari <b>《荀子·劝学》</b>. Aslinya berbunyi: 锲而不舍，金石可镂 (qiè ér bù shě, jīn shí kě lòu). Idiom <b>锲而不舍</b> berarti tekun tanpa henti.</p>
<p>Selamat, seluruh kosakata HSK 6 (2.500 kata) sudah selesai! Kosakata bantu: <b>金属</b> (jīnshǔ) logam, <b>蚯蚓</b> (qiūyǐn) cacing tanah, <b>爪子</b> (zhuǎzi) cakar, <b>专心</b> (zhuānxīn) memusatkan perhatian.</p>`
  }
);
