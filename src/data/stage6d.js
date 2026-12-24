/* Tahap 6, continued (stage6d.js). */
S6.push(
  {
    id: '6-31', title: 'Perusahaan dan manajemen', zh: '张瑞敏砸冰箱',
    goals: ['Membicarakan struktur, rencana dan keuangan perusahaan', 'Membedakan 协商, 洽谈 dan 磋商', 'Membedakan 调剂, 调动 dan 调节'],
    words: `
董事长|dǒngshìzhǎng|presiden komisaris, ketua dewan direksi|6|👔
股东|gǔdōng|pemegang saham|6
股份|gǔfèn|saham|6|📊
集团|jítuán|grup usaha|6
法人|fǎrén|badan hukum|6
机构|jīgòu|lembaga|6
部署|bùshǔ|mengatur, menempatkan|6
策划|cèhuà|merancang (acara, proyek)|6
决策|juécè|keputusan; mengambil keputusan|6
方针|fāngzhēn|haluan kebijakan|6
战略|zhànlüè|strategi besar|6
宗旨|zōngzhǐ|tujuan pokok|6
规划|guīhuà|perencanaan jangka panjang|6
规格|guīgé|spesifikasi|6
规章|guīzhāng|peraturan|6
章程|zhāngchéng|anggaran dasar|6
条理|tiáolǐ|keteraturan (berpikir, kerja)|6
协商|xiéshāng|bermusyawarah|6
洽谈|qiàtán|berunding bisnis|6
磋商|cuōshāng|bertukar pendapat resmi|6
合并|hébìng|bergabung (merger)|6
扩充|kuòchōng|menambah (jumlah, isi)|6
扩张|kuòzhāng|berekspansi|6
垄断|lǒngduàn|memonopoli|6
调剂|tiáojì|menyeimbangkan, menyelingi|6
调动|diàodòng|memindahkan; menggerakkan|6
调节|tiáojié|mengatur (suhu, suasana)|6
统筹兼顾|tǒng chóu jiān gù|mengatur menyeluruh|6
筹备|chóubèi|mempersiapkan (acara)|6
主管|zhǔguǎn|penanggung jawab; membawahi|6
主导|zhǔdǎo|memimpin, dominan|6
管辖|guǎnxiá|membawahi (wilayah hukum)|6
分红|fēnhóng|membagi dividen|6
盈利|yínglì|untung, laba|6|📈
亏损|kuīsǔn|merugi|6|📉
倒闭|dǎobì|bangkrut|6
承包|chéngbāo|memborong pekerjaan|6
担保|dānbǎo|menjamin|6
代理|dàilǐ|mewakili, keagenan|6
代价|dàijià|harga yang harus dibayar|6
权衡|quánhéng|menimbang-nimbang|6
利害|lìhài|untung rugi|6
完备|wánbèi|lengkap|6
验收|yànshōu|memeriksa dan menerima|6
审查|shěnchá|memeriksa, meninjau|6
审理|shěnlǐ|mengadili, memeriksa perkara|6
框架|kuàngjià|kerangka|6
环节|huánjié|mata rantai, tahap|6
衔接|xiánjiē|menyambung|6
协调|xiétiáo|mengoordinasikan; selaras|6`,
    grammar: [
      { t: 'Berunding: 协商, 洽谈, 磋商', zh: '协商解决 · 洽谈业务 · 进行磋商', p: '<b>洽谈</b> khusus bisnis. <b>磋商</b> sangat resmi (antarnegara, antarlembaga).',
        ex: `双方通过协商解决了问题。|Shuāngfāng tōngguò xiéshāng jiějué le wèntí.|Kedua pihak menyelesaikan masalah lewat musyawarah.
他去上海洽谈业务。|Tā qù Shànghǎi qiàtán yèwù.|Dia ke Shanghai untuk merundingkan bisnis.
两国就贸易问题进行了磋商。|Liǎng guó jiù màoyì wèntí jìnxíng le cuōshāng.|Dua negara berkonsultasi soal perdagangan.` },
      { t: '调 tiáo dan diào: 调剂, 调节, 调动', zh: 'tiáo: 调节温度 · diào: 调动工作', p: '<b>tiáo</b> = mengatur supaya pas. <b>diào</b> = memindahkan.',
        ex: `空调可以调节温度。|Kōngtiáo kěyǐ tiáojié wēndù.|AC bisa mengatur suhu.
下班后听听音乐，调剂一下生活。|Xià bān hòu tīngting yīnyuè, tiáojì yíxià shēnghuó.|Sepulang kerja dengarkan musik, untuk menyelingi hidup.
新的制度调动了大家的积极性。|Xīn de zhìdù diàodòng le dàjiā de jījíxìng.|Sistem baru membangkitkan semangat semua orang.` },
      { t: 'Untung dan rugi: 盈利, 亏损, 倒闭, 分红', zh: '年底分红 · 连年亏损', p: '',
        ex: `公司去年盈利，股东们都得到了分红。|Gōngsī qùnián yínglì, gǔdōngmen dōu dédào le fēnhóng.|Tahun lalu perusahaan untung, para pemegang saham mendapat dividen.
那家工厂长期亏损，最后倒闭了。|Nà jiā gōngchǎng chángqī kuīsǔn, zuìhòu dǎobì le.|Pabrik itu lama merugi dan akhirnya bangkrut.
做决策以前，要权衡利害。|Zuò juécè yǐqián, yào quánhéng lìhài.|Sebelum mengambil keputusan, timbanglah untung ruginya.
成功往往要付出代价。|Chénggōng wǎngwǎng yào fùchū dàijià.|Keberhasilan sering menuntut pengorbanan.` },
      { t: 'Besar dan kecil perusahaan: 集团, 合并, 扩张, 垄断', zh: '两家公司合并 · 盲目扩张 · 垄断市场', p: '',
        ex: `两家公司合并以后，成了一个大集团。|Liǎng jiā gōngsī hébìng yǐhòu, chéng le yí ge dà jítuán.|Setelah bergabung, dua perusahaan itu menjadi satu grup besar.
法律不允许企业垄断市场。|Fǎlǜ bù yǔnxǔ qǐyè lǒngduàn shìchǎng.|Hukum tidak mengizinkan perusahaan memonopoli pasar.
扩张太快，管理就会出问题。|Kuòzhāng tài kuài, guǎnlǐ jiù huì chū wèntí.|Ekspansi terlalu cepat, pengelolaannya akan bermasalah.
图书馆又扩充了三万册书。|Túshūguǎn yòu kuòchōng le sānwàn cè shū.|Perpustakaan menambah lagi tiga puluh ribu buku.` },
      { t: 'Rencana dan aturan: 规划, 方针, 宗旨, 规章, 章程', zh: '制定规划 · 按照规章', p: '',
        ex: `我们的宗旨是“顾客第一”，这也是公司的方针。|Wǒmen de zōngzhǐ shì "gùkè dì-yī", zhè yě shì gōngsī de fāngzhēn.|Prinsip pokok kami “pelanggan nomor satu”, itu juga haluan perusahaan.
董事长说，规划发展战略要统筹兼顾，不能只看眼前。|Dǒngshìzhǎng shuō, guīhuà fāzhǎn zhànlüè yào tǒng chóu jiān gù, bù néng zhǐ kàn yǎnqián.|Ketua dewan berkata, merencanakan strategi pengembangan harus menyeluruh, tidak hanya melihat saat ini.
公司的规章和章程都很完备。|Gōngsī de guīzhāng hé zhāngchéng dōu hěn wánbèi.|Peraturan dan anggaran dasar perusahaan sudah lengkap.
报告先搭好框架，写得要有条理。|Bàogào xiān dāhǎo kuàngjià, xiě de yào yǒu tiáolǐ.|Laporan dibuat kerangkanya dulu dan harus ditulis runtut.
每个环节都要衔接好。|Měi ge huánjié dōu yào xiánjiē hǎo.|Setiap tahap harus tersambung baik.
法院正在审理这个案件，有关机构也在审查合同。|Fǎyuàn zhèngzài shěnlǐ zhège ànjiàn, yǒuguān jīgòu yě zài shěnchá hétong.|Pengadilan sedang memeriksa perkara ini, lembaga terkait juga meninjau kontraknya.
这件事由市政府管辖。|Zhè jiàn shì yóu shìzhèngfǔ guǎnxiá.|Urusan ini di bawah wewenang pemerintah kota.
工程由一家建筑公司承包，银行担保，完成以后要验收。|Gōngchéng yóu yì jiā jiànzhù gōngsī chéngbāo, yínháng dānbǎo, wánchéng yǐhòu yào yànshōu.|Proyek diborong perusahaan bangunan, dijamin bank, dan setelah selesai harus diperiksa.
他是这种产品在印尼的代理，也是公司的法人代表。|Tā shì zhè zhǒng chǎnpǐn zài Yìnní de dàilǐ, yě shì gōngsī de fǎrén dàibiǎo.|Dia agen produk ini di Indonesia sekaligus wakil hukum perusahaan.` }
    ],
    dialogs: [
      { title: 'Menyiapkan pameran', lines: `
A|展览会筹备得怎么样了？|Zhǎnlǎnhuì chóubèi de zěnmeyàng le?|Persiapan pamerannya bagaimana?
B|策划已经写好了，正在跟各部门协调。|Cèhuà yǐjīng xiěhǎo le, zhèngzài gēn gè bùmén xiétiáo.|Rancangannya sudah ditulis, sedang dikoordinasikan dengan tiap bagian.
A|谁主管这件事？|Shéi zhǔguǎn zhè jiàn shì?|Siapa penanggung jawabnya?
B|小刘。她做事有条理，部署得很清楚。|Xiǎo Liú. Tā zuò shì yǒu tiáolǐ, bùshǔ de hěn qīngchu.|Xiao Liu. Kerjanya runtut, pembagian tugasnya jelas.
A|产品的规格都核对过了吗？|Chǎnpǐn de guīgé dōu héduì guò le ma?|Spesifikasi produknya sudah dicocokkan?
B|核对了两遍。这次以新产品为主导。|Héduì le liǎng biàn. Zhè cì yǐ xīn chǎnpǐn wéi zhǔdǎo.|Sudah dua kali. Kali ini produk baru yang diutamakan.
A|好，股份公司的客人几点到？|Hǎo, gǔfèn gōngsī de kèrén jǐ diǎn dào?|Bagus. Tamu dari perusahaan itu tiba jam berapa?
B|上午九点。我去门口接他们。|Shàngwǔ jiǔ diǎn. Wǒ qù ménkǒu jiē tāmen.|Jam sembilan pagi. Saya jemput di pintu.` }
    ],
    reading: { title: '张瑞敏砸冰箱', id: 'Zhang Ruimin memukul hancur kulkas', lines: `
一九八五年，青岛有一家不大的冰箱厂。厂长叫张瑞敏，他上任还不到一年。|Yī jiǔ bā wǔ nián, Qīngdǎo yǒu yì jiā bú dà de bīngxiāng chǎng. Chǎngzhǎng jiào Zhāng Ruìmǐn, tā shàngrèn hái bú dào yì nián.|Pada 1985 di Qingdao ada pabrik kulkas yang tidak besar. Kepala pabriknya Zhang Ruimin, belum setahun menjabat.
有一天，工厂收到一封信，一位顾客说买的冰箱有质量问题。|Yǒu yì tiān, gōngchǎng shōudào yì fēng xìn, yí wèi gùkè shuō mǎi de bīngxiāng yǒu zhìliàng wèntí.|Suatu hari pabrik menerima surat: seorang pelanggan mengeluhkan mutu kulkasnya.
张瑞敏带人去仓库检查，四百多台冰箱里，竟然有七十六台不合格。|Zhāng Ruìmǐn dài rén qù cāngkù jiǎnchá, sìbǎi duō tái bīngxiāng li, jìngrán yǒu qīshíliù tái bù hégé.|Zhang membawa orang memeriksa gudang; dari empat ratus lebih kulkas, ternyata tujuh puluh enam tidak memenuhi syarat.
那时候冰箱非常贵，一台的价格差不多是工人两年的收入。有人建议：“便宜一点儿，卖给自己的员工吧。”|Nà shíhou bīngxiāng fēicháng guì, yì tái de jiàgé chàbuduō shì gōngrén liǎng nián de shōurù. Yǒu rén jiànyì: "Piányi yìdiǎnr, mài gěi zìjǐ de yuángōng ba."|Waktu itu kulkas sangat mahal, harganya kira-kira dua tahun penghasilan buruh. Ada yang mengusulkan: “Jual murah saja kepada karyawan sendiri.”
张瑞敏却说：“我要是同意卖这七十六台，明天就会有七百六十台！”|Zhāng Ruìmǐn quèshuō: "Wǒ yàoshi tóngyì mài zhè qīshíliù tái, míngtiān jiù huì yǒu qībǎi liùshí tái!"|Namun Zhang berkata: “Kalau saya setuju menjual tujuh puluh enam ini, besok akan ada tujuh ratus enam puluh!”
他把工人们叫到一起，宣布：把这些冰箱全部砸掉，谁做的，谁来砸。他自己先拿起大锤，砸了第一下。很多工人一边砸，一边流眼泪。|Tā bǎ gōngrénmen jiào dào yìqǐ, xuānbù: bǎ zhèxiē bīngxiāng quánbù zádiào, shéi zuò de, shéi lái zá. Tā zìjǐ xiān náqǐ dà chuí, zá le dì yíxià. Hěn duō gōngrén yìbiān zá, yìbiān liúyǎnlèi.|Dia mengumpulkan para pekerja dan mengumumkan: semua kulkas itu dihancurkan, oleh yang membuatnya sendiri. Dia mengambil palu besar dan memukul pertama kali. Banyak pekerja memukul sambil menangis.
从那以后，大家都明白了：质量不好的产品，就是废品。|Cóng nà yǐhòu, dàjiā dōu míngbai le: zhìliàng bù hǎo de chǎnpǐn, jiù shì fèipǐn.|Sejak itu semua paham: produk bermutu buruk adalah barang rongsokan.
三年以后，这家工厂得到了全国质量金奖。后来，它发展成了世界有名的海尔集团。|Sān nián yǐhòu, zhè jiā gōngchǎng dédào le quán guó zhìliàng jīnjiǎng. Hòulái, tā fāzhǎn chéng le shìjiè yǒumíng de Hǎi'ěr jítuán.|Tiga tahun kemudian pabrik itu meraih medali emas mutu nasional, lalu berkembang menjadi Haier Group yang terkenal di dunia.`,
      qs: [
        ['工厂为什么去检查冰箱？', '顾客写信说有质量问题', '政府要求检查', '想搬仓库', '冰箱卖完了', 'Teks: 一位顾客说买的冰箱有质量问题.'],
        ['有多少台冰箱不合格？', '七十六台', '四百多台', '七百六十台', '两台', 'Teks: 竟然有七十六台不合格.'],
        ['有人建议怎么处理这些冰箱？', '便宜卖给员工', '送给顾客', '送回商店', '全部修好', 'Teks: 便宜一点儿，卖给自己的员工吧.'],
        ['张瑞敏让谁来砸冰箱？', '做冰箱的工人', '写信的顾客', '他的朋友', '警察', 'Teks: 谁做的，谁来砸.']
      ] },
    note: `<p>Kisah ini terutama diceritakan oleh Haier sendiri dan media bisnis; angkanya (76 dari 400 lebih) konsisten di sumber-sumber itu. Haier mendapat medali emas mutu nasional pada 1988.</p>
<p>Kosakata bantu: <b>仓库</b> (cāngkù) gudang, <b>废品</b> (fèipǐn) barang rongsokan, <b>案件</b> (ànjiàn) perkara, <b>核对</b> (héduì) mencocokkan, <b>积极性</b> (jījíxìng) semangat berinisiatif.</p>`
  },
  {
    id: '6-32', title: 'Jual beli dan pasar', zh: '买椟还珠',
    goals: ['Membicarakan harga, stok, pesanan dan keluhan', 'Mengenali penipuan dan barang palsu', 'Membedakan 截止 dan 截至, 充足 dan 充沛'],
    words: `
推销|tuīxiāo|memasarkan, menawarkan|6
畅销|chàngxiāo|laris|6|🔥
采购|cǎigòu|membeli (pengadaan)|6|🛒
批发|pīfā|grosir|6|📦
供给|gōngjǐ|menyediakan; pasokan|6
需求|xūqiú|permintaan, kebutuhan|6
供不应求|gōng bú yìng qiú|permintaan melebihi pasokan|6
商标|shāngbiāo|merek dagang|6|®️
投诉|tóusù|mengajukan keluhan|6
补偿|bǔcháng|ganti rugi; mengganti|6
偿还|chánghuán|melunasi|6
合算|hésuàn|sepadan, menguntungkan|6
精打细算|jīng dǎ xì suàn|perhitungan cermat|6
钞票|chāopiào|uang kertas|6|💵
现成|xiànchéng|sudah tersedia, siap pakai|6
交易|jiāoyì|transaksi|6
成交|chéngjiāo|deal, sepakat|6
成本|chéngběn|biaya produksi|6
淡季|dànjì|musim sepi|6
盛产|shèngchǎn|kaya akan (hasil)|6
产业|chǎnyè|industri|6
装卸|zhuāngxiè|bongkar muat|6
包装|bāozhuāng|kemasan|6|🎁
密封|mìfēng|menyegel rapat|6
仓库|cāngkù|gudang|6|🏭
储存|chǔcún|menyimpan|6
储备|chǔbèi|cadangan|6
贩卖|fànmài|memperdagangkan (ilegal)|6
走私|zǒusī|menyelundupkan|6
次品|cìpǐn|barang cacat|6
伪造|wěizào|memalsukan|6
诈骗|zhàpiàn|menipu (kejahatan)|6
圈套|quāntào|jebakan|6|🪤
便利|biànlì|praktis, mudah|6
便于|biànyú|memudahkan untuk|6
丢三落四|diū sān là sì|pelupa, sering ketinggalan|6
丰满|fēngmǎn|berisi, montok|6
充足|chōngzú|cukup, memadai|6
充沛|chōngpèi|melimpah (tenaga, hujan)|6
充实|chōngshí|berisi, penuh makna|6
索取|suǒqǔ|meminta, menuntut|6
携带|xiédài|membawa serta|6
收藏|shōucáng|mengoleksi|6|🏺
古董|gǔdǒng|barang antik|6
珍贵|zhēnguì|berharga|6
遗失|yíshī|kehilangan, tertinggal|6
仓促|cāngcù|tergesa-gesa|6
截止|jiézhǐ|berakhir pada (batas)|6
截至|jiézhì|sampai dengan (waktu)|6
预算|yùsuàn|anggaran|6|🧮`,
    grammar: [
      { t: 'Batas waktu: 截止 dan 截至', zh: '报名五月一日截止 · 截至五月一日，……', p: '<b>截止</b> di akhir (sudah tutup). <b>截至</b> di depan waktu (data sampai saat itu).',
        ex: `报名在五月一日截止。|Bào míng zài wǔyuè yí rì jiézhǐ.|Pendaftaran ditutup 1 Mei.
截至昨天，已经卖出了两千件。|Jiézhì zuótiān, yǐjīng màichū le liǎngqiān jiàn.|Sampai kemarin sudah terjual dua ribu buah.` },
      { t: 'Cukup: 充足, 充沛, 充实', zh: '资金充足 · 精力充沛 · 生活充实', p: '<b>充沛</b> untuk tenaga dan curah hujan, <b>充实</b> untuk isi dan hidup.',
        ex: `仓库里的储备很充足。|Cāngkù li de chǔbèi hěn chōngzú.|Cadangan di gudang memadai.
孩子们精力充沛。|Háizimen jīnglì chōngpèi.|Anak-anak penuh tenaga.
退休以后，他的生活很充实。|Tuì xiū yǐhòu, tā de shēnghuó hěn chōngshí.|Setelah pensiun hidupnya penuh makna.` },
      { t: 'Pasar: 供不应求, 畅销, 淡季, 成本', zh: '产品供不应求 · 旅游淡季', p: '',
        ex: `新手机很畅销，供不应求。|Xīn shǒujī hěn chàngxiāo, gōng bú yìng qiú.|Ponsel barunya laris, permintaannya melebihi pasokan.
供给和需求会影响价格。|Gōngjǐ hé xūqiú huì yǐngxiǎng jiàgé.|Pasokan dan permintaan memengaruhi harga.
淡季去旅行更合算。|Dànjì qù lǚxíng gèng hésuàn.|Berwisata di musim sepi lebih menguntungkan.
这种包装成本低，也便于携带。|Zhè zhǒng bāozhuāng chéngběn dī, yě biànyú xiédài.|Kemasan ini murah biayanya dan mudah dibawa.
海南盛产水果，水果产业发展得很快。|Hǎinán shèngchǎn shuǐguǒ, shuǐguǒ chǎnyè fāzhǎn de hěn kuài.|Hainan kaya buah, industri buahnya tumbuh cepat.` },
      { t: 'Penipuan: 诈骗, 圈套, 伪造, 走私, 次品', zh: '落入圈套 · 伪造钞票', p: '',
        ex: `别相信这种电话，是诈骗的圈套。|Bié xiāngxìn zhè zhǒng diànhuà, shì zhàpiàn de quāntào.|Jangan percaya telepon semacam ini, itu jebakan penipuan.
警察发现了一批伪造的钞票。|Jǐngchá fāxiàn le yì pī wěizào de chāopiào.|Polisi menemukan setumpuk uang palsu.
贩卖走私的香烟是犯法的。|Fànmài zǒusī de xiāngyān shì fànfǎ de.|Menjual rokok selundupan melanggar hukum.
买到次品，可以投诉，要求补偿。|Mǎidào cìpǐn, kěyǐ tóusù, yāoqiú bǔcháng.|Kalau membeli barang cacat, bisa mengadu dan meminta ganti rugi.` },
      { t: 'Lainnya', zh: '索取 · 收藏 · 遗失 · 仓促', p: '',
        ex: `不要只向别人索取，也要给别人。|Bú yào zhǐ xiàng biérén suǒqǔ, yě yào gěi biérén.|Jangan hanya meminta, berilah juga.
他爱收藏古董，家里有很多珍贵的东西。|Tā ài shōucáng gǔdǒng, jiā li yǒu hěn duō zhēnguì de dōngxi.|Dia gemar mengoleksi barang antik, di rumahnya banyak benda berharga.
他丢三落四的，昨天又遗失了钱包。|Tā diū sān là sì de, zuótiān yòu yíshī le qiánbāo.|Dia pelupa, kemarin kehilangan dompet lagi.
时间太仓促，做得不够好。|Shíjiān tài cāngcù, zuò de bú gòu hǎo.|Waktunya terlalu mepet, hasilnya kurang baik.
借银行的钱要按时偿还。|Jiè yínháng de qián yào ànshí chánghuán.|Uang pinjaman bank harus dilunasi tepat waktu.
茶叶要密封起来，才能储存很久。|Cháyè yào mìfēng qǐlai, cáinéng chǔcún hěn jiǔ.|Teh harus disegel rapat agar tahan lama disimpan.
工人们在码头装卸货物。|Gōngrénmen zài mǎtóu zhuāngxiè huòwù.|Para pekerja membongkar muat barang di dermaga.
唐代的女人喜欢丰满的身材。|Tángdài de nǚrén xǐhuan fēngmǎn de shēncái.|Perempuan zaman Tang menyukai tubuh berisi.
手机支付非常便利。|Shǒujī zhīfù fēicháng biànlì.|Pembayaran lewat ponsel sangat praktis.` }
    ],
    dialogs: [
      { title: 'Pasar grosir', lines: `
A|老板，这种杯子批发多少钱一个？|Lǎobǎn, zhè zhǒng bēizi pīfā duōshao qián yí ge?|Pak/Bu, gelas ini harga grosirnya berapa?
B|买一百个以上，五块一个。这是名牌商标。|Mǎi yìbǎi ge yǐshàng, wǔ kuài yí ge. Zhè shì míngpái shāngbiāo.|Di atas seratus buah, lima yuan satu. Ini merek terkenal.
A|我是来给公司采购的，预算不多。四块行不行？|Wǒ shì lái gěi gōngsī cǎigòu de, yùsuàn bù duō. Sì kuài xíng bu xíng?|Saya belanja untuk kantor, anggarannya tidak banyak. Empat yuan boleh?
B|您真会精打细算！四块五，不能再低了。|Nín zhēn huì jīng dǎ xì suàn! Sì kuài wǔ, bù néng zài dī le.|Pintar sekali berhitung! Empat setengah, tidak bisa turun lagi.
A|好，成交！有现成的吗？|Hǎo, chéngjiāo! Yǒu xiànchéng de ma?|Oke, deal! Barangnya ready?
B|仓库里有，今天就能送。|Cāngkù li yǒu, jīntiān jiù néng sòng.|Ada di gudang, hari ini bisa dikirim.
A|第一次交易，希望合作愉快。|Dì-yī cì jiāoyì, xīwàng hézuò yúkuài.|Transaksi pertama, semoga kerja samanya menyenangkan.
B|您放心，我从来不推销质量差的东西。|Nín fàng xīn, wǒ cónglái bù tuīxiāo zhìliàng chà de dōngxi.|Tenang, saya tidak pernah menawarkan barang jelek.` }
    ],
    reading: { title: '买椟还珠', id: 'Membeli kotaknya, mengembalikan mutiaranya', lines: `
从前，有一个楚国的商人，他有一颗很珍贵的珍珠，想到郑国去卖。|Cóngqián, yǒu yí ge Chǔguó de shāngrén, tā yǒu yì kē hěn zhēnguì de zhēnzhū, xiǎngdào Zhèngguó qù mài.|Dahulu ada pedagang dari negeri Chu yang punya mutiara sangat berharga dan ingin menjualnya di negeri Zheng.
为了卖个好价钱，他决定把珍珠好好儿包装一下。|Wèile mài ge hǎo jiàqian, tā juédìng bǎ zhēnzhū hǎohāor bāozhuāng yíxià.|Supaya laku mahal, dia memutuskan mengemasnya baik-baik.
他用上等的木头做了一个盒子，用香料把它熏得香香的，外面还雕刻了花，装上了漂亮的石头。|Tā yòng shang děng de mùtou zuò le yí ge hézi, yòng xiāngliào bǎ tā xūn de xiāngxiāng de, wàimiàn hái diāokè le huā, zhuāngshàng le piàoliang de shítou.|Dia membuat kotak dari kayu terbaik, mengharumkannya dengan rempah, mengukir bunga di luarnya dan menghiasinya dengan batu indah.
到了市场，很多人围过来看。一个郑国人拿着盒子看了又看，爱不释手，最后出高价买了下来。|Dào le shìchǎng, hěn duō rén wéi guòlai kàn. Yí ge Zhèngguó rén ná zhe hézi kàn le yòu kàn, ài bú shì shǒu, zuìhòu chū gāojià mǎi le xiàlai.|Di pasar banyak orang mengerumuninya. Seorang dari Zheng memandangi kotak itu berulang-ulang, sangat menyukainya, dan akhirnya membelinya dengan harga tinggi.
可是，他没走几步又回来了，对商人说：“先生，您把一颗珍珠忘在盒子里了，我特地来还给您。”|Kěshì, tā méizǒu jǐ bù yòu huílai le, duì shāngrén shuō: "Xiānsheng, nín bǎ yì kē zhēnzhū wàng zài hézi li le, wǒ tèdì lái huán gěi nín."|Namun baru beberapa langkah dia kembali dan berkata: “Tuan, ada mutiara tertinggal di dalam kotak, saya sengaja datang mengembalikannya.”
说完，他把珍珠交给商人，拿着空盒子高高兴兴地走了。商人拿着珍珠，哭笑不得。|Shuō wán, tā bǎ zhēnzhū jiāogěi shāngrén, ná zhe kōng hézi gāo gāoxìng xìng de zǒu le. Shāngrén ná zhe zhēnzhū, kūxiàobùdé.|Lalu dia menyerahkan mutiara itu dan pergi gembira membawa kotak kosong. Si pedagang memegang mutiaranya, tak tahu harus menangis atau tertawa.
后来，人们用“买椟还珠”来形容只看外表、不懂得什么是真正重要的人。|Hòulái, rénmen yòng "mǎi dú huán Zhū" lái xíngróng zhǐ kàn wàibiǎo, bù dǒngde shénme shì zhēnzhèng zhòngyào de rén.|Kemudian “membeli kotak, mengembalikan mutiara” dipakai untuk orang yang hanya melihat luarnya dan tak tahu mana yang sungguh penting.`,
      qs: [
        ['商人为什么做了一个漂亮的盒子？', '想卖个好价钱', '想送给朋友', '珍珠太大了', '盒子可以储存食物', 'Teks: 为了卖个好价钱，他决定把珍珠好好儿包装一下.'],
        ['郑国人真正喜欢什么？', '盒子', '珍珠', '香料', '石头', 'Teks: 一个郑国人拿着盒子看了又看，爱不释手.'],
        ['郑国人为什么又回来了？', '把珍珠还给商人', '想再买一个', '觉得太贵', '盒子坏了', 'Teks: 您把一颗珍珠忘在盒子里了，我特地来还{huán}给您.'],
        ['“买椟还珠”形容什么样的人？', '只看外表、不懂得什么重要', '很有礼貌', '很会做生意', '喜欢收藏', 'Teks: 只看外表、不懂得什么是真正重要的人.']
      ] },
    note: `<p>Cerita ini dari kitab <b>《韩非子》</b>. <b>椟</b> (dú) = kotak kayu, <b>珠</b> (zhū) = mutiara.</p>
<p><b>落</b> dalam 丢三落四 dibaca <b>là</b> (tertinggal). Kosakata bantu: <b>香料</b> (xiāngliào) rempah, <b>熏</b> (xūn) mengasapi, mengharumkan, <b>哭笑不得</b> (kū xiào bù dé) serbasalah, <b>犯法</b> (fàn fǎ) melanggar hukum, <b>货物</b> (huòwù) barang muatan.</p>`
  },
  {
    id: '6-33', title: 'Uang dan ekonomi', zh: '日升昌的故事',
    goals: ['Membicarakan keuangan rumah tangga dan negara', 'Membaca berita ekonomi: 递增, 高涨, 加剧, 缓和', 'Memakai 将近, 大体, 共计, 相差'],
    words: `
财富|cáifù|kekayaan|6
财务|cáiwù|keuangan (perusahaan)|6
财政|cáizhèng|keuangan negara|6
金融|jīnróng|keuangan, finansial|6|🏦
货币|huòbì|mata uang|6|💱
通货膨胀|tōng huò péng zhàng|inflasi|6|📈
债券|zhàiquàn|obligasi|6
基金|jījīn|dana, reksa dana|6
储蓄|chǔxù|menabung; tabungan|6|🐖
资本|zīběn|modal|6
资产|zīchǎn|aset|6
投机|tóujī|berspekulasi|6
收益|shōuyì|hasil, keuntungan|6
兑现|duìxiàn|mencairkan; menepati (janji)|6
结算|jiésuàn|menyelesaikan pembayaran|6
支出|zhīchū|pengeluaran|6
开支|kāizhī|pengeluaran, biaya|6
支撑|zhīchēng|menopang|6
支配|zhīpèi|mengatur penggunaan|6
支柱|zhīzhù|pilar, penopang|6
赤字|chìzì|defisit|6
缴纳|jiǎonà|membayar (pajak, iuran)|6
征收|zhēngshōu|memungut (pajak)|6
补贴|bǔtiē|subsidi|6
富裕|fùyù|makmur|6
发财|fācái|jadi kaya|6|🤑
共计|gòngjì|total|6
递增|dìzēng|meningkat bertahap|6
高涨|gāozhǎng|melonjak|6
高峰|gāofēng|puncak|6
缓和|huǎnhé|mereda; meredakan|6
危机|wēijī|krisis|6
加剧|jiājù|memperparah|6
削弱|xuēruò|melemahkan|6
复兴|fùxīng|bangkit kembali|6
兴旺|xīngwàng|berkembang makmur|6
欣欣向荣|xīn xīn xiàng róng|tumbuh subur, makin maju|6|🌱
昌盛|chāngshèng|jaya, makmur|6
周转|zhōuzhuǎn|perputaran (uang)|6
周折|zhōuzhé|lika-liku, kesulitan|6
周期|zhōuqī|siklus|6
周边|zhōubiān|sekitar|6
流通|liútōng|beredar|6
渠道|qúdào|saluran|6
前提|qiántí|prasyarat|6
大体|dàtǐ|secara garis besar|6
相应|xiāngyìng|sesuai, sepadan|6
相等|xiāngděng|sama besar|6
相差|xiāngchà|berselisih|6
将近|jiāngjìn|hampir (jumlah)|6`,
    grammar: [
      { t: 'Naik turunnya ekonomi: 递增, 高涨, 加剧, 缓和, 削弱', zh: '逐年递增 · 价格高涨 · 矛盾加剧 · 局势缓和', p: '',
        ex: `旅游收入逐年递增。|Lǚyóu shōurù zhúnián dìzēng.|Pendapatan pariwisata meningkat dari tahun ke tahun.
石油价格高涨，通货膨胀加剧了。|Shíyóu jiàgé gāozhǎng, tōng huò péng zhàng jiājù le.|Harga minyak melonjak, inflasi makin parah.
经过谈判，双方的关系缓和了。|Jīngguò tánpàn, shuāngfāng de guānxi huǎnhé le.|Setelah berunding, hubungan kedua pihak mereda.
金融危机削弱了公司的实力。|Jīnróng wēijī xuēruò le gōngsī de shílì.|Krisis keuangan melemahkan kekuatan perusahaan.
春节是出行的高峰。|Chūn Jié shì chūxíng de gāofēng.|Tahun Baru Imlek adalah puncak arus perjalanan.` },
      { t: 'Uang keluar dan masuk: 支出, 开支, 收益, 赤字, 结算', zh: '支出大于收入 · 每月结算', p: '',
        ex: `家里的开支太大，要学会储蓄。|Jiā li de kāizhī tài dà, yào xuéhuì chǔxù.|Pengeluaran rumah terlalu besar, harus belajar menabung.
支出超过收入，就会出现赤字。|Zhīchū chāoguò shōurù, jiù huì chūxiàn chìzì.|Kalau pengeluaran melebihi pendapatan, timbul defisit.
公司每个月月底结算。|Gōngsī měi ge yuè yuèdǐ jiésuàn.|Perusahaan menyelesaikan pembayaran tiap akhir bulan.
买基金和债券的收益不一定高。|Mǎi jījīn hé zhàiquàn de shōuyì bù yídìng gāo.|Hasil membeli reksa dana dan obligasi belum tentu tinggi.
财务部门说，资金周转有困难。|Cáiwù bùmén shuō, zījīn zhōuzhuǎn yǒu kùnnan.|Bagian keuangan bilang perputaran dananya sulit.` },
      { t: 'Pajak dan negara: 缴纳, 征收, 补贴, 财政', zh: '向国家缴纳 · 政府征收', p: '',
        ex: `公民应该依法缴纳税款。|Gōngmín yīnggāi yīfǎ jiǎonà shuìkuǎn.|Warga negara wajib membayar pajak sesuai hukum.
国家财政给农民提供补贴。|Guójiā cáizhèng gěi nóngmín tígōng bǔtiē.|Keuangan negara memberi subsidi kepada petani.
政府对香烟征收很高的税。|Zhèngfǔ duì xiāngyān zhēngshōu hěn gāo de shuì.|Pemerintah memungut pajak tinggi atas rokok.
农业和旅游业是这个地区的经济支柱。|Nóngyè hé lǚyóuyè shì zhège dìqū de jīngjì zhīzhù.|Pertanian dan pariwisata adalah pilar ekonomi daerah ini.` },
      { t: 'Angka: 将近, 共计, 相差, 相等, 大体', zh: '将近 + angka · 共计 + angka · 相差 + angka', p: '',
        ex: `参加的人将近一千，共计花了五万块。|Cānjiā de rén jiāngjìn yìqiān, gòngjì huā le wǔwàn kuài.|Pesertanya hampir seribu, totalnya habis lima puluh ribu yuan.
两种方法的结果大体相等，只相差一点儿。|Liǎng zhǒng fāngfǎ de jiéguǒ dàtǐ xiāngděng, zhǐ xiāngchà yìdiǎnr.|Hasil kedua cara itu kira-kira sama, hanya selisih sedikit.
时间越长，收益也会相应增加。|Shíjiān yuè cháng, shōuyì yě huì xiāngyìng zēngjiā.|Makin lama waktunya, hasilnya pun bertambah sepadan.` },
      { t: 'Makmur: 富裕, 兴旺, 欣欣向荣, 昌盛, 复兴', zh: '生活富裕 · 生意兴旺 · 国家昌盛', p: '',
        ex: `村里的生意兴旺，家家都富裕起来了。|Cūn li de shēngyi xīngwàng, jiājiā dōu fùyù qǐlai le.|Usaha di desa berkembang, semua keluarga menjadi makmur.
城市欣欣向荣，周边的乡镇也在发展。|Chéngshì xīn xīn xiàng róng, zhōubiān de xiāngzhèn yě zài fāzhǎn.|Kota makin maju, kota kecil di sekitarnya juga berkembang.
人们希望国家昌盛，民族复兴。|Rénmen xīwàng guójiā chāngshèng, mínzú fùxīng.|Orang berharap negara jaya dan bangsa bangkit kembali.
健康是最大的财富。|Jiànkāng shì zuì dà de cáifù.|Kesehatan adalah kekayaan terbesar.
诚信是合作的前提。|Chéngxìn shì hézuò de qiántí.|Kejujuran adalah prasyarat kerja sama.
人民币是在中国流通的货币。|Rénmínbì shì zài Zhōngguó liútōng de huòbì.|Renminbi adalah mata uang yang beredar di Tiongkok.
经济发展有一定的周期。|Jīngjì fāzhǎn yǒu yídìng de zhōuqī.|Perkembangan ekonomi punya siklus tertentu.
几根大柱子支撑着房顶。|Jǐ gēn dà zhùzi zhīchēng zhe fángdǐng.|Beberapa tiang besar menopang atap.
他把全部资本和资产都用来投机，结果失去了一切。|Tā bǎ quánbù zīběn hé zīchǎn dōu yònglái tóujī, jiéguǒ shīqù le yíqiè.|Dia memakai seluruh modal dan asetnya untuk berspekulasi, akhirnya kehilangan segalanya.
经过一番周折，他们才找到了新的销售渠道。|Jīngguò yì fān zhōuzhé, tāmen cái zhǎodào le xīn de xiāoshòu qúdào.|Setelah berliku-liku barulah mereka menemukan saluran penjualan baru.` }
    ],
    dialogs: [
      { title: 'Uang jajan', lines: `
A|妈，这个月的零花钱又用完了。|Mā, zhège yuè de línghuāqián yòu yòngwán le.|Bu, uang jajan bulan ini habis lagi.
B|又用完了？你应该学会支配自己的钱。|Yòu yòngwán le? Nǐ yīnggāi xuéhuì zhīpèi zìjǐ de qián.|Habis lagi? Kamu harus belajar mengatur uangmu sendiri.
A|您上次答应考得好有奖金，什么时候兑现呀？|Nín shàngcì dāying kǎo de hǎo yǒu jiǎngjīn, shénme shíhou duìxiàn ya?|Ibu dulu janji ada hadiah kalau nilainya bagus, kapan ditepati?
B|哈哈，记得真清楚！给你一百，但是要记账。|Hāhā, jìde zhēn qīngchu! Gěi nǐ yìbǎi, dànshì yào jìzhàng.|Haha, ingat betul! Ini seratus, tapi harus dicatat pemakaiannya.
A|没问题！我先存一半，以后发财了请您旅游！|Méi wèntí! Wǒ xiān cún yíbàn, yǐhòu fācái le qǐng nín lǚyóu!|Tidak masalah! Setengahnya kutabung, nanti kalau kaya kutraktir Ibu jalan-jalan!
B|那我可等着。|Nà wǒ kě děng zhe.|Kalau begitu Ibu tunggu.` }
    ],
    reading: { title: '日升昌的故事', id: 'Kisah Rishengchang', lines: `
两百年前，在中国做生意有一个大麻烦：钱太重了。|Liǎngbǎi nián qián, zài Zhōngguó zuò shēngyi yǒu yí ge dà máfan: qián tài zhòng le.|Dua ratus tahun lalu, berdagang di Tiongkok punya satu masalah besar: uangnya terlalu berat.
那时候用的是银子。商人要到很远的地方买东西，就得带着一箱一箱的银子，又慢又危险，路上还可能遇到强盗。|Nà shíhou yòng de shì yínzi. Shāngrén yào dào hěn yuǎn de dìfang mǎi dōngxi, jiù děi dài zhe yì xiāng yi xiāng de yínzi, yòu màn yòu wēixiǎn, lùshang hái kěnéng yùdào qiángdào.|Waktu itu yang dipakai perak. Pedagang yang belanja ke tempat jauh harus membawa berpeti-peti perak; lambat, berbahaya, dan bisa bertemu perampok.
山西平遥有一家卖颜料的商店，在北京也有分店。有的朋友在北京把银子交给他们，然后写信到平遥，家里人就能在平遥拿到钱。|Shānxī Píngyáo yǒu yì jiā mài yánliào de shāngdiàn, zài Běijīng yě yǒu fēndiàn. Yǒude péngyou zài Běijīng bǎ yínzi jiāogěi tāmen, ránhòu xiě xìn dào Píngyáo, jiā li rén jiù néng zài Píngyáo nádào qián.|Di Pingyao, Shanxi, ada toko cat warna yang punya cabang di Beijing. Ada teman yang menitipkan perak di Beijing, lalu menyurati Pingyao, dan keluarganya bisa mengambil uang di Pingyao.
这个办法很受欢迎。商店的经理雷履泰想：为什么不专门做这种生意呢？|Zhège bànfǎ hěn shòu huānyíng. Shāngdiàn de jīnglǐ LéiLǚtài xiǎng: wèishénme bù zhuānmén zuò zhè zhǒng shēngyi ne?|Cara ini sangat disukai. Manajer toko, Lei Lütai, berpikir: mengapa tidak khusus menjalankan usaha ini?
一八二三年左右，“日升昌”成立了，它是中国第一家“票号”。人们在一个城市交钱，拿一张汇票，到另一个城市就能换成银子。|Yī bā èr sān nián zuǒyòu, "Rìshēngchāng" chénglì le, tā shì Zhōngguó dì-yī jiā "piàohào". Rénmen zài yí ge chéngshì jiāoqián, ná yì zhāng huìpiào, dào lìng yí ge chéngshì jiù néng huàn chéng yínzi.|Sekitar tahun 1823 berdirilah “Rishengchang”, piaohao pertama di Tiongkok. Orang menyetor uang di satu kota, menerima selembar wesel, dan menukarnya dengan perak di kota lain.
怎么防止别人伪造汇票呢？他们用特别的纸，还用汉字代替数字，编成秘密的暗号，并且常常更换。|Zěnme fángzhǐ biérén wěizào huìpiào ne? Tāmen yòng tèbié de zhǐ, hái yòng Hànzì dàitì shùzì, biānchéng mìmì de ànhào, bìngqiě chángcháng gēng huàn.|Bagaimana mencegah wesel palsu? Mereka memakai kertas khusus dan mengganti angka dengan hanzi menjadi sandi rahasia yang sering diubah.
后来，山西人的票号越开越多，分店遍布全国。今天，日升昌的旧房子成了一座博物馆，人们叫它“中国银行的祖父”。|Hòulái, Shānxī rén de piàohào yuè kāi yuè duō, fēndiàn biànbù quán guó. Jīntiān, Rìshēngchāng de jiù fángzi chéng le yí zuò bówùguǎn, rénmen jiào tā "Zhōngguó yínháng de zǔfù".|Kemudian piaohao orang Shanxi makin banyak, cabangnya tersebar di seluruh negeri. Kini bangunan lama Rishengchang menjadi museum dan dijuluki “kakek bank Tiongkok”.`,
      qs: [
        ['从前商人去远方买东西，有什么麻烦？', '要带很重的银子', '找不到商店', '没有朋友', '不认识字', 'Teks: 就得带着一箱一箱的银子，又慢又危险.'],
        ['日升昌以前是做什么的？', '卖颜料', '卖茶叶', '开饭馆', '修房子', 'Teks: 山西平遥有一家卖颜料的商店.'],
        ['日升昌怎么防止伪造？', '用秘密的暗号', '只给朋友开汇票', '不用汇票', '请警察帮忙', 'Teks: 还用汉字代替数字，编成秘密的暗号.'],
        ['今天日升昌的旧房子是什么？', '博物馆', '银行', '饭馆', '学校', 'Teks: 日升昌的旧房子成了一座博物馆.']
      ] },
    note: `<p>Tahun berdirinya umumnya ditulis 1823 (daoguang tahun ke-3), walau ada sumber yang memberi tahun lain. “中国银行” dalam teks berarti bank di Tiongkok secara umum, bukan nama Bank of China.</p>
<p>Kosakata bantu: <b>银子</b> (yínzi) perak, <b>颜料</b> (yánliào) bahan warna, <b>票号</b> (piàohào) rumah kiriman uang, <b>汇票</b> (huìpiào) wesel, <b>暗号</b> (ànhào) sandi, <b>柱子</b> (zhùzi) tiang, <b>税款</b> (shuìkuǎn) uang pajak.</p>
<p>Kata dari pelajaran berikutnya: <b>公民</b> (gōngmín) warga negara, <b>遍布</b> (biànbù) tersebar di mana-mana.</p>`
  },
  {
    id: '6-34', title: 'Industri dan produksi', zh: '没有人的码头',
    goals: ['Membicarakan pabrik, bangunan dan pelaksanaan proyek', 'Membedakan 实施, 实行, 执行 dan 落实', 'Membedakan 解除, 消除, 清除 dan 排除'],
    words: `
基地|jīdì|basis, pusat|6|🏭
加工|jiāgōng|mengolah|6
机械|jīxiè|mesin; mekanis|6|⚙️
机动|jīdòng|bermotor; fleksibel|6
动力|dònglì|tenaga penggerak; dorongan|6
开展|kāizhǎn|menggelar (kegiatan)|6
开除|kāichú|mengeluarkan, memecat|6
铸造|zhùzào|mengecor (logam)|6
泡沫|pàomò|busa, gelembung|6|🫧
连锁|liánsuǒ|berantai, waralaba|6|🔗
拟定|nǐdìng|menyusun (rencana)|6
设置|shèzhì|memasang, mengatur|6
设立|shèlì|mendirikan (lembaga)|6
修建|xiūjiàn|membangun|6|🏗️
修复|xiūfù|memulihkan, merestorasi|6
落成|luòchéng|selesai dibangun|6
园林|yuánlín|taman klasik|6|🏞️
屏障|píngzhàng|penghalang pelindung|6
纵横|zònghéng|malang melintang|6
贯彻|guànchè|melaksanakan sampai tuntas|6
落实|luòshí|merealisasikan|6
实施|shíshī|menerapkan (kebijakan)|6
实行|shíxíng|menjalankan (sistem)|6
实质|shízhì|hakikat|6
执行|zhíxíng|melaksanakan (perintah)|6
切实|qièshí|sungguh-sungguh, nyata|6
可行|kěxíng|bisa dilaksanakan|6
可观|kěguān|lumayan besar, mengesankan|6
空洞|kōngdòng|kosong, tanpa isi|6
空隙|kòngxì|celah|6
孔|kǒng|lubang kecil|6|🕳️
坑|kēng|lubang (tanah)|6
缺口|quēkǒu|celah, kekurangan|6
缺陷|quēxiàn|cacat|6
缺席|quēxí|tidak hadir|6
走漏|zǒulòu|membocorkan (kabar)|6
损坏|sǔnhuài|merusak|6
作废|zuòfèi|tidak berlaku lagi|6
排除|páichú|menyingkirkan (kemungkinan, rintangan)|6
排斥|páichì|menolak, mengucilkan|6
解除|jiěchú|mencabut, membebaskan|6
消除|xiāochú|menghilangkan|6
清除|qīngchú|membersihkan habis|6
确保|quèbǎo|memastikan|6
保障|bǎozhàng|menjamin; jaminan|6
保管|bǎoguǎn|menyimpankan|6
安置|ānzhì|menempatkan|6
压榨|yāzhà|memeras|6
剥削|bōxuē|mengeksploitasi|6
生锈|shēngxiù|berkarat|6`,
    grammar: [
      { t: 'Melaksanakan: 实施, 实行, 执行, 落实, 贯彻', zh: '实施计划 · 实行制度 · 执行命令 · 落实政策', p: '<b>执行</b> perintah atau tugas, <b>实行</b> sistem, <b>落实</b> benar-benar terwujud.',
        ex: `新的规定从下个月开始实施。|Xīn de guīdìng cóng xià ge yuè kāishǐ shíshī.|Aturan baru mulai diterapkan bulan depan.
公司实行每周五天工作制。|Gōngsī shíxíng měi zhōuwǔ tiān gōngzuòzhì.|Perusahaan menjalankan sistem lima hari kerja.
飞行员正在执行任务。|Fēixíngyuán zhèngzài zhíxíng rènwu.|Pilot sedang melaksanakan tugas.
计划很好，关键是要切实落实。|Jìhuà hěn hǎo, guānjiàn shì yào qièshí luòshí.|Rencananya bagus, kuncinya sungguh-sungguh diwujudkan.
要把这个方针贯彻到底。|Yào bǎ zhège fāngzhēn guànchè dàodǐ.|Haluan ini harus dilaksanakan sampai tuntas.` },
      { t: 'Menghilangkan: 解除, 消除, 清除, 排除', zh: '解除合同 · 消除误会 · 清除垃圾 · 排除困难', p: '',
        ex: `双方解除了合同。|Shuāngfāng jiěchú le hétong.|Kedua pihak memutus kontrak.
面对面谈话能消除误会。|Miànduìmiàn tán huà néng xiāochú wùhuì.|Bicara tatap muka bisa menghilangkan salah paham.
工人清除了路上的石头。|Gōngrén qīngchú le lùshang de shítou.|Pekerja membersihkan batu di jalan.
医生排除了癌症的可能。|Yīshēng páichú le áizhèng de kěnéng.|Dokter menyingkirkan kemungkinan kanker.
不要排斥跟自己不同的人。|Bú yào páichì gēn zìjǐ bù tóng de rén.|Jangan mengucilkan orang yang berbeda.` },
      { t: 'Membangun: 修建, 修复, 落成, 设立, 设置', zh: '修建铁路 · 修复古画 · 大楼落成', p: '',
        ex: `新图书馆昨天正式落成。|Xīn túshūguǎn zuótiān zhèngshì luòchéng.|Perpustakaan baru kemarin resmi selesai dibangun.
苏州的园林修复得很好。|Sūzhōu de yuánlín xiūfù de hěn hǎo.|Taman-taman Suzhou direstorasi dengan baik.
学校设立了奖学金。|Xuéxiào shèlì le jiǎngxuéjīn.|Sekolah mengadakan beasiswa.
路口设置了红绿灯。|Lùkǒu shèzhì le hónglǜdēng.|Di persimpangan dipasang lampu lalu lintas.
铁路纵横全国，还在继续修建。|Tiělù zònghéng quán guó, hái zài jìxù xiūjiàn.|Rel kereta malang melintang di seluruh negeri dan masih terus dibangun.` },
      { t: 'Rusak dan kurang: 缺陷, 缺口, 损坏, 作废, 生锈', zh: '有缺陷 · 损坏公物 · 过期作废', p: '',
        ex: `这种机器有缺陷，容易损坏。|Zhè zhǒng jīqì yǒu quēxiàn, róngyì sǔnhuài.|Mesin ini ada cacatnya, mudah rusak.
票过期就作废了。|Piào guò qī jiù zuòfèi le.|Tiket yang lewat masa berlakunya hangus.
铁放在外面会生锈。|Tiě fàng zài wàimiàn huì shēngxiù.|Besi yang ditaruh di luar akan berkarat.
经费还有很大的缺口。|Jīngfèi hái yǒu hěn dà de quēkǒu.|Dananya masih kurang banyak.
今天有三个人缺席。|Jīntiān yǒu sān ge rén quēxí.|Hari ini tiga orang tidak hadir.` },
      { t: 'Lainnya', zh: '可行 · 可观 · 空洞', p: '',
        ex: `这个办法可行，收入也很可观。|Zhège bànfǎ kěxíng, shōurù yě hěn kěguān.|Cara ini bisa dilaksanakan, pemasukannya pun lumayan.
他的报告内容空洞，没有说到问题的实质。|Tā de bàogào nèiróng kōngdòng, méiyǒu shuōdào wèntí de shízhì.|Laporannya kosong, tidak menyentuh inti masalah.
小孩儿在沙滩上挖了一个坑，里面有个小孔。|Xiǎoháir zài shātān shang wā le yí ge kēng, lǐmiàn yǒu ge xiǎokǒng.|Anak kecil menggali lubang di pantai, di dalamnya ada lubang kecil.
阳光从树叶的空隙里照下来。|Yángguāng cóng shùyè de kòngxì li zhào xiàlai.|Sinar matahari menerobos celah dedaunan.
森林是城市的天然屏障。|Sēnlín shì chéngshì de tiānrán píngzhàng.|Hutan adalah pelindung alami kota.
从前，老板压榨工人，剥削他们的劳动。|Cóngqián, lǎobǎn yāzhà gōngrén, bōxuē tāmen de láodòng.|Dulu para majikan memeras pekerja dan mengeksploitasi tenaga mereka.
政府安置了没有房子的居民，保障了他们的生活。|Zhèngfǔ ānzhì le méiyǒu fángzi de jūmín, bǎozhàng le tāmen de shēnghuó.|Pemerintah menempatkan warga yang tak punya rumah dan menjamin hidup mereka.
护照请自己保管好。|Hùzhào qǐng zìjǐ bǎoguǎn hǎo.|Simpanlah paspor Anda sendiri baik-baik.
有人走漏了消息，被公司开除了。|Yǒu rén zǒulòu le xiāoxi, bèi gōngsī kāichú le.|Ada yang membocorkan kabar dan dikeluarkan dari perusahaan.
这个地区是有名的铸造基地，机械工业很发达。|Zhège dìqū shì yǒumíng de zhùzào jīdì, jīxiè gōngyè hěn fādá.|Daerah ini basis pengecoran ternama, industri mesinnya maju.` }
    ],
    dialogs: [
      { title: 'Kunjungan ke pabrik', lines: `
A|这里是我们的食品加工基地。|Zhèlǐ shì wǒmen de shípǐn jiāgōng jīdì.|Inilah pusat pengolahan makanan kami.
B|机器真多！它们用什么动力？|Jīqì zhēn duō! Tāmen yòng shénme dònglì?|Mesinnya banyak! Memakai tenaga apa?
A|都是电。为了确保安全，每天都要检查。|Dōu shì diàn. Wèile quèbǎo ānquán, měi tiān dōu yào jiǎnchá.|Semua listrik. Demi memastikan keselamatan, diperiksa setiap hari.
B|那些白色的泡沫是什么？|Nàxiē báisè de pàomò shì shénme?|Busa putih itu apa?
A|是洗水果用的，冲两遍就干净了。|Shì xǐ shuǐguǒ yòng de, chōng liǎng biàn jiù gānjìng le.|Untuk mencuci buah, dibilas dua kali sudah bersih.
B|听说你们还开了连锁店？|Tīngshuō nǐmen hái kāi le liánsuǒdiàn?|Katanya kalian juga membuka toko waralaba?
A|对，已经有三十家了。明年的计划也拟定好了，要开展网上销售。|Duì, yǐjīng yǒu sānshí jiā le. Míngnián de jìhuà yě nǐdìng hǎo le, yào kāizhǎn wǎngshàng xiāoshòu.|Ya, sudah tiga puluh. Rencana tahun depan juga sudah disusun: menggelar penjualan daring.
B|那送货呢？|Nà sòng huò ne?|Pengirimannya?
A|我们有自己的机动车队。|Wǒmen yǒu zìjǐ de jīdòng chēduì.|Kami punya armada kendaraan sendiri.` }
    ],
    reading: { title: '没有人的码头', id: 'Dermaga tanpa manusia', lines: `
上海是中国最大的港口城市，但是它旁边的海水不够深，大船进不来。|Shànghǎi shì Zhōngguó zuì dà de gǎngkǒu chéngshì, dànshì tā pángbiān de hǎishuǐ bú gòu shēn, dàchuán jìn bù lái.|Shanghai adalah kota pelabuhan terbesar di Tiongkok, tetapi laut di sampingnya kurang dalam, kapal besar tak bisa masuk.
怎么办呢？人们在东海上找到了几个小岛，那里的水很深。二十一世纪初，工人们开始在岛上修建港口，这就是洋山港。|Zěnme bàn ne? Rénmen zài Dōng Hǎi shang zhǎodào le jǐ ge xiǎodǎo, nàlǐ de shuǐ hěn shēn. Èrshíyī shìjì chū, gōngrénmen kāishǐ zài Dǎo shang xiūjiàn gǎngkǒu, zhè jiù shì Yángshān Gǎng.|Bagaimana caranya? Orang menemukan beberapa pulau kecil di Laut Cina Timur yang airnya dalam. Awal abad ke-21 para pekerja mulai membangun pelabuhan di sana: Pelabuhan Yangshan.
小岛离上海很远，所以还要造一座三十多公里长的大桥，把岛和陆地连起来。|Xiǎodǎo lí Shànghǎi hěn yuǎn, suǒyǐ hái yào zào yí zuò sānshí duō gōnglǐ cháng de dàqiáo, bǎ Dǎo hé lùdì lián qǐlai.|Pulaunya jauh dari Shanghai, maka dibangun juga jembatan sepanjang tiga puluh kilometer lebih yang menghubungkannya dengan daratan.
二〇一七年底，洋山港的第四期码头开始工作。来参观的人都很吃惊：码头上几乎看不到人！|Èr líng yī qī niándǐ, Yángshān Gǎng de dì sì qī mǎtóu kāishǐ gōngzuò. Lái cānguān de rén dōu hěn chī jīng: mǎtóu shang jīhū kàn bu dào rén!|Akhir 2017 dermaga tahap empat mulai beroperasi. Pengunjung terkejut: di dermaga hampir tak terlihat manusia!
没有司机的车来来往往，自己找最近的路，自己避开别的车；没电了，自己去换电池。|Méiyǒu sījī de chē láilai wǎngwǎng, zìjǐ zhǎo zuìjìn de lù, zìjǐ bìkāi biéde chē; méi diàn le, zìjǐ qù huàn diànchí.|Kendaraan tanpa sopir lalu-lalang, mencari jalan terdekat sendiri, menghindari kendaraan lain sendiri; kalau baterainya habis, pergi menggantinya sendiri.
从前，司机要在几十米高的地方，低着头装卸货物，一天下来脖子疼得厉害。现在，他们坐在有空调的办公室里，看着屏幕就能工作。|Cóngqián, sījī yào zài jǐshí mǐ gāo de dìfang, dī zhe tóu zhuāngxiè huòwù, yì tiān xiàlai bózi téng de lìhai. Xiànzài, tāmen zuò zài yǒu kōngtiáo de bàngōngshì li, kàn zhe píngmù jiù néng gōngzuò.|Dulu operator bekerja di ketinggian puluhan meter sambil menunduk memuat barang, sehari saja lehernya sakit sekali. Kini mereka duduk di kantor berpendingin dan bekerja lewat layar.
机器全部用电，码头又安静又干净。|Jīqì quánbù yòng diàn, mǎtóu yòu ānjìng yòu gānjìng.|Semua mesin memakai listrik, dermaganya tenang dan bersih.`,
      qs: [
        ['上海为什么要在小岛上建港口？', '旁边的海水不够深', '小岛很漂亮', '城里没有工人', '小岛离上海很近', 'Teks: 它旁边的海水不够深，大船进不来.'],
        ['岛和陆地是用什么连起来的？', '一座长长的大桥', '一条隧道', '小船', '飞机', 'Teks: 还要造一座三十多公里长的大桥，把岛和陆地连起来.'],
        ['来参观的人为什么吃惊？', '码头上几乎看不到人', '船太多了', '水太深了', '机器坏了', 'Teks: 码头上几乎看不到人！'],
        ['现在操作机器的人在哪儿工作？', '办公室里', '几十米高的地方', '船上', '车里', 'Teks: 他们坐在有空调的办公室里，看着屏幕就能工作.']
      ] },
    note: `<p>Terminal Yangshan tahap IV mulai beroperasi Desember 2017 dan termasuk terminal peti kemas otomatis terbesar di dunia. Jembatannya bernama 东海大桥.</p>
<p><b>剥削</b> dibaca <b>bōxuē</b>. Kosakata bantu: <b>陆地</b> (lùdì) daratan, <b>避开</b> (bìkāi) menghindari, <b>电池</b> (diànchí) baterai, <b>沙滩</b> (shātān) pantai pasir, <b>奖学金</b> (jiǎngxuéjīn) beasiswa.</p>`
  },
  {
    id: '6-35', title: 'Media dan informasi', zh: '三人成虎',
    goals: ['Membicarakan berita, sumber dan kebenaran', 'Membedakan 泄露, 透露, 揭露 dan 走漏', 'Bersikap kritis pada kabar bohong'],
    words: `
媒介|méijiè|media perantara|6
曝光|bàoguāng|terungkap ke publik; pencahayaan foto|6|📸
舆论|yúlùn|opini publik|6
专程|zhuānchéng|khusus datang|6
采纳|cǎinà|menerima (usul)|6
当事人|dāngshìrén|pihak yang terlibat|6
当场|dāngchǎng|di tempat, saat itu juga|6
当面|dāngmiàn|di hadapan, langsung|6
当前|dāngqián|saat ini|6
当代|dāngdài|zaman sekarang, kontemporer|6
现场|xiànchǎng|lokasi kejadian|6|📍
现状|xiànzhuàng|keadaan sekarang|6
事件|shìjiàn|peristiwa|6
事态|shìtài|perkembangan situasi|6
事项|shìxiàng|hal, butir|6
事务|shìwù|urusan|6
事故|shìgù|kecelakaan|6
真相|zhēnxiàng|kebenaran, duduk perkara|6
揭露|jiēlù|membongkar|6
泄露|xièlòu|membocorkan|6
透露|tòulù|mengungkapkan (sedikit)|6
掩盖|yǎngài|menutupi|6
掩饰|yǎnshì|menyembunyikan (perasaan, kesalahan)|6
隐瞒|yǐnmán|merahasiakan (yang seharusnya diberitahu)|6
隐私|yǐnsī|privasi|6|🔒
隐蔽|yǐnbì|tersembunyi|6
内幕|nèimù|cerita di balik layar|6
内涵|nèihán|isi mendalam, makna|6
内在|nèizài|batiniah, dari dalam|6
情报|qíngbào|informasi intelijen|6
机密|jīmì|rahasia (resmi)|6
谣言|yáoyán|kabar bohong, gosip|6
传达|chuándá|menyampaikan|6
传单|chuándān|selebaran|6|📃
散布|sànbù|menyebarkan (kabar)|6
散发|sànfā|membagikan; memancarkan|6
通讯|tōngxùn|komunikasi; laporan berita|6|📡
频繁|pínfán|sering, berulang kali|6
反馈|fǎnkuì|umpan balik|6
反面|fǎnmiàn|sisi sebaliknya|6
回顾|huígù|menengok ke belakang|6
回避|huíbì|menghindar|6
据悉|jùxī|menurut kabar|6
来历|láilì|asal-usul|6
来源|láiyuán|sumber|6
线索|xiànsuǒ|petunjuk|6|🔎
遍布|biànbù|tersebar di mana-mana|6
时事|shíshì|berita terkini|6
焦点|jiāodiǎn|fokus, pusat perhatian|6
问世|wènshì|terbit, muncul|6`,
    grammar: [
      { t: 'Membuka informasi: 透露, 泄露, 揭露, 曝光', zh: '透露消息 · 泄露机密 · 揭露真相 · 被曝光', p: '<b>透露</b> netral. <b>泄露</b> tidak boleh dilakukan. <b>揭露</b> membongkar kejahatan.',
        ex: `她透露，新书下个月问世。|Tā tòulù, xīn shū xià ge yuè wènshì.|Dia mengungkapkan buku barunya terbit bulan depan.
不要泄露别人的隐私和公司的机密。|Bú yào xièlòu biérén de yǐnsī hé gōngsī de jīmì.|Jangan membocorkan privasi orang dan rahasia perusahaan.
记者揭露了事件的真相，内幕被曝光了。|Jìzhě jiēlù le shìjiàn de zhēnxiàng, nèimù bèi bàoguāng le.|Wartawan membongkar duduk perkaranya, cerita di balik layarnya terungkap.` },
      { t: 'Menutupi: 掩盖, 掩饰, 隐瞒, 回避', zh: '掩盖事实 · 掩饰紧张 · 隐瞒病情 · 回避问题', p: '',
        ex: `他用笑来掩饰自己的紧张。|Tā yòng xiào lái yǎnshì zìjǐ de jǐnzhāng.|Dia menutupi kegugupannya dengan senyum.
事故发生以后，工厂想掩盖事实，隐瞒人数。|Shìgù fāshēng yǐhòu, gōngchǎng xiǎng yǎngài shìshí, yǐnmán rénshù.|Setelah kecelakaan, pabrik ingin menutupi fakta dan merahasiakan jumlah orangnya.
面对记者的问题，他总是回避。|Miànduì jìzhě de wèntí, tā zǒngshì huíbì.|Menghadapi pertanyaan wartawan dia selalu menghindar.` },
      { t: 'Kabar: 谣言, 散布, 传达, 据悉, 来源', zh: '散布谣言 · 传达通知 · 据悉，……', p: '<b>据悉</b> pembuka berita: menurut kabar.',
        ex: `没有来源的消息，很可能是谣言。|Méiyǒu láiyuán de xiāoxi, hěn kěnéng shì yáoyán.|Kabar tanpa sumber kemungkinan besar bohong.
在网上散布谣言要负法律责任。|Zài wǎngshàng sànbù yáoyán yào fù fǎlǜ zérèn.|Menyebarkan kabar bohong di internet ada akibat hukumnya.
据悉，大桥明年通车。|Jùxī, dàqiáo míngnián tōngchē.|Menurut kabar, jembatan itu dibuka tahun depan.
经理把会议的内容传达给大家。|Jīnglǐ bǎ huìyì de nèiróng chuándá gěi dàjiā.|Manajer menyampaikan isi rapat kepada semua.` },
      { t: '当-: 当场, 当面, 当前, 当代, 当事人', zh: '当面说清楚 · 当场抓住', p: 'Semua dibaca <b>dāng</b>.',
        ex: `小偷被警察当场抓住了。|Xiǎotōu bèi jǐngchá dāngchǎng zhuāzhù le.|Pencuri tertangkap basah oleh polisi.
有意见请当面提。|Yǒu yìjiàn qǐng dāngmiàn tí.|Kalau ada keberatan, sampaikan langsung.
当前的焦点是环境问题。|Dāngqián de jiāodiǎn shì huánjìng wèntí.|Fokus saat ini adalah masalah lingkungan.
记者专程到现场采访了当事人。|Jìzhě zhuānchéng dào xiànchǎng cǎifǎng le dāngshìrén.|Wartawan khusus datang ke lokasi mewawancarai pihak yang terlibat.
她喜欢中国当代文学。|Tā xǐhuan Zhōngguó dāngdài wénxué.|Dia menyukai sastra Tiongkok kontemporer.` },
      { t: 'Lainnya', zh: '频繁 · 反馈 · 遍布 · 内在', p: '',
        ex: `两地来往频繁，通讯也方便。|Liǎng de lái wǎng pínfán, tōngxùn yě fāngbiàn.|Hubungan kedua tempat sering, komunikasinya pun mudah.
公司根据顾客的反馈采纳了新的建议。|Gōngsī gēnjù gùkè de fǎnkuì cǎinà le xīn de jiànyì.|Berdasarkan umpan balik pelanggan, perusahaan menerima usulan baru.
他们的分店遍布全国。|Tāmen de fēndiàn biànbù quán guó.|Cabang mereka tersebar di seluruh negeri.
内在美比外表更重要。|Nèizàiměi bǐ wàibiǎo gèng zhòngyào.|Kecantikan batin lebih penting daripada penampilan.
这幅画很有内涵，来历也很特别。|Zhè fú huà hěn yǒu nèihán, láilì yě hěn tèbié.|Lukisan ini bermakna dalam, asal-usulnya pun istimewa.
报纸和电视是传统的媒介，对舆论影响很大。|Bàozhǐ hé diànshì shì chuántǒng de méijiè, duì yúlùn yǐngxiǎng hěn dà.|Koran dan televisi adalah media tradisional yang besar pengaruhnya pada opini publik.
警察在隐蔽的地方找到了重要的线索。|Jǐngchá zài yǐnbì de dìfang zhǎodào le zhòngyào de xiànsuǒ.|Polisi menemukan petunjuk penting di tempat tersembunyi.
会上先回顾历史，再分析现状。|Huì shang xiān huígù lìshǐ, zài fēnxī xiànzhuàng.|Dalam rapat, sejarah ditinjau dulu, lalu keadaan sekarang dianalisis.
他负责办公室的日常事务，注意事项都写在卡片反面。|Tā fùzé bàngōngshì de rìcháng shìwù, zhùyì shìxiàng dōu xiě zài kǎpiàn fǎnmiàn.|Dia mengurus urusan harian kantor; hal yang perlu diperhatikan tertulis di balik kartu.
事态越来越严重，情报部门也开始调查。|Shìtài yuè lái yuè yánzhòng, qíngbào bùmén yě kāishǐ diàochá.|Situasinya makin gawat, badan intelijen pun mulai menyelidiki.
花散发着香味。|Huā sànfā zhe xiāngwèi.|Bunga memancarkan keharuman.` }
    ],
    dialogs: [
      { title: 'Kabar di grup', lines: `
A|你看群里的消息了吗？说明天全市停水三天！|Nǐ kàn qún li de xiāoxi le ma? Shuō míngtiān quán shì tíng shuǐ sān tiān!|Kamu lihat pesan di grup? Katanya besok seluruh kota air mati tiga hari!
B|消息的来源是什么？|Xiāoxi de láiyuán shì shénme?|Sumbernya apa?
A|不知道，是我二姨转发的。她还让大家快去买水。|Bù zhīdào, shì wǒ èr yí zhuǎnfā de. Tā hái ràng dàjiā kuài qù mǎi shuǐ.|Tidak tahu, diteruskan bibiku. Dia juga menyuruh semua cepat beli air.
B|先别急，上官方网站看看。你看，根本没有这回事。|Xiān bié jí, shàng guānfāng wǎngzhàn kànkan. Nǐ kàn, gēnběn méiyǒu zhè huí shì.|Jangan panik, cek situs resminya. Lihat, sama sekali tidak ada.
A|那刚才有人在街上发传单呢！|Nà gāngcái yǒu rén zài jiē shang fā chuándān ne!|Tapi tadi ada orang membagikan selebaran di jalan!
B|可能是卖水的广告。|Kěnéng shì mài shuǐ de guǎnggào.|Mungkin iklan penjual air.
A|哎呀，差点儿上当！我得告诉二姨。|Āiyā, chàdiǎnr shàngdàng! Wǒ děi gàosu èr yí.|Aduh, nyaris tertipu! Aku harus kasih tahu bibi.
B|以后看时事新闻，要找可靠的媒体。|Yǐhòu kàn shíshì xīnwén, yào zhǎo kěkào de méitǐ.|Lain kali kalau baca berita, cari media yang tepercaya.` }
    ],
    reading: { title: '三人成虎', id: 'Tiga orang menjadikan harimau', lines: `
战国时候，魏国的大臣庞葱要陪太子去赵国的首都邯郸，一去就是好几年。|Zhànguó shíhou, Wèiguó de dàchén Páng Cōng yào péi tài zǐ qù Zhàoguó de shǒudū Hándān, yí qù jiù shì hǎo jǐ nián.|Pada Zaman Negara-Negara Berperang, menteri Wei bernama Pang Cong harus menemani putra mahkota ke Handan, ibu kota Zhao, selama bertahun-tahun.
出发以前，他对魏王说：“如果有一个人告诉您，街上有一只老虎，您相信吗？”|Chūfā yǐqián, tā duì Wèiwáng shuō: "Rúguǒ yǒu yí ge rén gàosu nín, jiē shang yǒu yì zhī lǎohǔ, nín xiāngxìn ma?"|Sebelum berangkat dia berkata kepada raja: “Kalau ada satu orang bilang di jalan ada harimau, apakah Baginda percaya?”
魏王说：“不相信。街上怎么会有老虎呢？”|Wèiwáng shuō: "Bù xiāngxìn. Jiē shang zěnme huì yǒu lǎohǔ ne?"|Raja menjawab: “Tidak. Mana mungkin ada harimau di jalan?”
“如果有两个人都这么说呢？”“那我就有点儿怀疑了。”|"Rúguǒ yǒu liǎng ge rén dōu zhème shuō ne?" "Nà wǒ jiù yǒudiǎnr huáiyí le."|“Kalau dua orang berkata begitu?” “Aku mulai ragu.”
“如果有三个人都说看见了老虎呢？”魏王点点头：“那我就相信了。”|"Rúguǒ yǒu sān ge rén dōu shuō kànjiàn le lǎohǔ ne?" Wèiwáng diǎndiǎn tóu: "Nà wǒ jiù xiāngxìn le."|“Kalau tiga orang bilang melihat harimau?” Raja mengangguk: “Kalau begitu aku percaya.”
庞葱说：“街上不会有老虎，这是很清楚的。可是三个人都这么说，就好像真的有老虎了。邯郸离这里比街上远得多，将来说我坏话的人，恐怕也不止三个。请您一定要弄清楚真相。”|Páng Cōng shuō: "Jiē shang bú huì yǒu lǎohǔ, zhè shì hěn qīngchu de. Kěshì sān ge rén dōu zhème shuō, jiù hǎoxiàng zhēn de yǒu lǎohǔ le. Hándān lí zhèlǐ bǐ jiē shang yuǎn de duō, jiānglái shuō wǒ huàihuà de rén, kǒngpà yě bùzhǐ sān ge. Qǐng nín yídìng yào nòng qīng chǔ zhēnxiàng."|Pang Cong berkata: “Di jalan tak mungkin ada harimau, itu jelas. Tetapi kalau tiga orang mengatakannya, seolah sungguh ada. Handan jauh lebih jauh daripada jalan itu, dan yang akan menjelekkan saya mungkin lebih dari tiga. Mohon Baginda mencari kebenarannya.”
魏王说：“我知道了，你放心去吧。”|Wèiwáng shuō: "Wǒ zhīdào le, nǐ fàng xīn qù ba."|Raja berkata: “Aku mengerti, pergilah dengan tenang.”
可是，庞葱刚走，就有人来说他的坏话。时间长了，魏王真的相信了。庞葱回国以后，再也没能见到魏王。|Kěshì, Páng Cōng gāng zǒu, jiù yǒu rén lái shuō tā de huàihuà. Shíjiān cháng le, Wèiwáng zhēn de xiāngxìn le. Páng Cōng huíguó yǐhòu, zài yě méi néng jiàndào Wèiwáng.|Namun begitu Pang Cong pergi, orang-orang mulai menjelekkannya. Lama-lama raja benar-benar percaya. Sepulangnya, Pang Cong tak pernah lagi bisa bertemu raja.`,
      qs: [
        ['一个人说街上有老虎，魏王相信吗？', '不相信', '相信', '有点儿怀疑', '很害怕', 'Teks: 不相信。街上怎么会有老虎呢？'],
        ['庞葱为什么说这个故事？', '怕别人说他的坏话', '想去看老虎', '不想去赵国', '想让魏王高兴', 'Teks: 将来说我坏话的人，恐怕也不止三个.'],
        ['庞葱走了以后，发生了什么？', '有人说他的坏话', '街上来了老虎', '魏王去看他', '太子病了', 'Teks: 庞葱刚走，就有人来说他的坏话.'],
        ['“三人成虎”告诉我们什么？', '假话说多了，人就会相信', '老虎很危险', '三个人力量大', '不要出国', 'Teks: 三个人都这么说，就好像真的有老虎了.']
      ] },
    note: `<p>Kisah ini dari <b>《战国策》</b>. Cocok untuk zaman grup percakapan: kabar yang diulang banyak orang belum tentu benar.</p>
<p><b>曝光</b> dibaca <b>bào</b>guāng. <b>散布</b> dan <b>散发</b> dibaca <b>sàn</b> (menyebar), sedangkan 散文 dibaca <b>sǎn</b>wén.</p>
<p>Kosakata bantu: <b>太子</b> (tàizǐ) putra mahkota, <b>转发</b> (zhuǎnfā) meneruskan pesan, <b>上当</b> (shàng dàng) tertipu, <b>群</b> (qún) grup, <b>媒体</b> (méitǐ) media, <b>通车</b> (tōng chē) dibuka untuk lalu lintas.</p>
<p>Kata dari pelajaran berikutnya: <b>官方</b> (guānfāng) resmi, <b>大臣</b> (dàchén) menteri kerajaan, <b>不止</b> (bùzhǐ) tidak hanya, tak henti.</p>`
  },
  {
    id: '6-36', title: 'Sejarah dan peninggalan', zh: '三星堆的秘密',
    goals: ['Membicarakan sejarah, temuan dan peninggalan', 'Menandai waktu: 起初, 原先, 先前, 昔日, 历来, 之际', 'Membedakan 占据 dan 占领, 埋葬 dan 埋没'],
    words: `
考古|kǎogǔ|arkeologi|6|⛏️
文物|wénwù|benda cagar budaya|6|🏺
遗产|yíchǎn|warisan|6
遗留|yíliú|meninggalkan (dari masa lalu)|6
昔日|xīrì|masa lampau|6
历代|lìdài|dari dinasti ke dinasti|6
历来|lìlái|sejak dulu|6
先前|xiānqián|sebelumnya|6
原先|yuánxiān|semula|6
起初|qǐchū|mula-mula|6
起源|qǐyuán|berasal; asal mula|6
皇帝|huángdì|kaisar|6|👑
皇后|huánghòu|permaisuri|6|👸
大臣|dàchén|menteri kerajaan|6
贵族|guìzú|bangsawan|6
奴隶|núlì|budak|6
封建|fēngjiàn|feodal|6
统治|tǒngzhì|memerintah, menguasai|6
儒家|rújiā|Konfusianisme|6
坟墓|fénmù|makam|6|🪦
埋葬|máizàng|menguburkan|6
埋没|máimò|terpendam, menyia-nyiakan|6
尸体|shītǐ|jenazah|6
变迁|biànqiān|perubahan (zaman)|6
变故|biàngù|kejadian tak terduga|6
灭亡|mièwáng|runtuh, musnah|6
消灭|xiāomiè|memusnahkan|6
占据|zhànjù|menempati, menguasai|6
占领|zhànlǐng|menduduki|6
殖民地|zhímíndì|koloni|6
侵略|qīnlüè|menginvasi|6
掠夺|lüèduó|merampas|6
解放|jiěfàng|membebaskan|6
革命|gémìng|revolusi|6
延续|yánxù|berlanjut|6
空白|kòngbái|kosong, celah|6
空前绝后|kōng qián jué hòu|belum pernah ada dan takkan terulang|6
追悼|zhuīdào|mengenang (almarhum)|6
逝世|shìshì|wafat|6
永恒|yǒnghéng|abadi|6
蕴藏|yùncáng|menyimpan (di dalam)|6
发觉|fājué|menyadari|6
发育|fāyù|tumbuh berkembang (tubuh)|6
轮廓|lúnkuò|garis bentuk|6
残留|cánliú|tersisa|6
还原|huányuán|mengembalikan ke bentuk semula|6
之际|zhījì|pada saat|6
光辉|guānghuī|cahaya kejayaan|6
瞻仰|zhānyǎng|berziarah dengan hormat|6
目睹|mùdǔ|menyaksikan sendiri|6`,
    grammar: [
      { t: 'Penanda waktu: 起初, 原先, 先前, 昔日, 历来, 之际', zh: '起初……后来…… · …之际', p: '<b>历来</b> = dari dulu sampai sekarang. <b>之际</b> ragam tulis: pada saat.',
        ex: `起初没有人相信他，后来大家才发觉他是对的。|Qǐchū méiyǒu rén xiāngxìn tā, hòulái dàjiā cái fājué tā shì duì de.|Mula-mula tak ada yang percaya, kemudian barulah semua sadar dia benar.
这里原先是一片田野，现在成了公园。|Zhèlǐ yuánxiān shì yí piàn tiányě, xiànzài chéng le gōngyuán.|Di sini semula ladang, sekarang menjadi taman.
昔日的皇宫，今天谁都可以参观。|Xīrì de huánggōng, jīntiān shéi dōu kěyǐ cānguān.|Istana kaisar masa lampau kini boleh dikunjungi siapa saja.
新年来到之际，祝大家身体健康！|Xīnnián láidào zhījì, zhù dàjiā shēntǐ jiànkāng!|Di saat Tahun Baru tiba, semoga semua sehat!
中国人历来重视教育。|Zhōngguó rén lìlái zhòngshì jiàoyù.|Orang Tiongkok sejak dulu mementingkan pendidikan.
他先前来过一次，对这里很熟。|Tā xiānqián lái guo yí cì, duì zhèlǐ hěn shú.|Dia pernah datang sebelumnya, kenal betul tempat ini.` },
      { t: 'Menguasai: 占据, 占领, 统治, 侵略, 掠夺', zh: '占领城市 · 占据重要的位置', p: '<b>占领</b> dengan tentara. <b>占据</b> juga kiasan.',
        ex: `敌人占领了城市，掠夺了很多文物。|Dírén zhànlǐng le chéngshì, lüèduó le hěn duō wénwù.|Musuh menduduki kota dan merampas banyak benda budaya.
这个国家从前是殖民地，后来通过革命得到了解放。|Zhège guójiā cóngqián shì zhímíndì, hòulái tōngguò gémìng dédào le jiěfàng.|Negara ini dulu koloni, lalu merdeka lewat revolusi.
清朝统治了中国两百多年，一九一二年灭亡。|Qīngcháo tǒngzhì le Zhōngguó liǎngbǎi duō nián, yī jiǔ yī èr nián mièwáng.|Dinasti Qing memerintah Tiongkok dua ratus tahun lebih dan runtuh pada 1912.
音乐在他心里占据着重要的位置。|Yīnyuè zài tā xīnli zhànjù zhe zhòngyào de wèizhi.|Musik menempati tempat penting di hatinya.
秦始皇消灭了六国，成了中国第一位皇帝。|Qín Shǐhuáng xiāomiè le liù guó, chéng le Zhōngguó dì-yī wèi huángdì.|Qin Shi Huang memusnahkan enam negara dan menjadi kaisar pertama Tiongkok.` },
      { t: 'Wafat dan mengenang: 逝世, 追悼, 埋葬, 瞻仰', zh: '逝世 (hormat) · 举行追悼会', p: '',
        ex: `这位科学家逝世以后，人们为他举行了追悼会。|Zhè wèi kēxuéjiā shìshì yǐhòu, rénmen wèi tā jǔxíng le zhuīdàohuì.|Setelah ilmuwan itu wafat, orang mengadakan acara mengenangnya.
皇帝和皇后埋葬在同一座坟墓里。|Huángdì hé huánghòu máizàng zài tóngyī zuò fénmù li.|Kaisar dan permaisuri dikuburkan di makam yang sama.
每年都有很多人来瞻仰他的故居。|Měi nián dōu yǒu hěn duō rén lái zhānyǎng tā de gùjū.|Setiap tahun banyak orang berziarah ke rumah lamanya.
是人才就不会被埋没。|Shì réncái jiù bú huì bèi máimò.|Orang berbakat tak akan terpendam.` },
      { t: 'Peninggalan: 遗产, 遗留, 残留, 延续, 起源', zh: '文化遗产 · 历史遗留问题', p: '',
        ex: `老房子里还有祖先遗留下来的东西。|Lǎofángzi li hái yǒu zǔxiān yíliú xiàlai de dōngxi.|Di rumah tua itu masih ada peninggalan leluhur.
这个国家历史上多次受到侵略。|Zhège guójiā lìshǐ shang duō cì shòudào qīnlüè.|Negara ini berkali-kali diserbu dalam sejarahnya.
长城是中国最有名的文化遗产。|Chángchéng shì Zhōngguó zuì yǒumíng de wénhuà yíchǎn.|Tembok Besar adalah warisan budaya paling terkenal di Tiongkok.
墙上残留着昔日的颜色，能看出人物的轮廓。|Qiáng shang cánliú zhe xīrì de yánsè, néng kànchū rénwù de lúnkuò.|Di dinding tersisa warna masa lampau, garis bentuk tokohnya masih tampak.
京剧起源于清代，一直延续到今天。|Jīngjù qǐyuán yú Qīngdài, yìzhí yánxù dào jīntiān.|Opera Beijing berasal dari zaman Qing dan berlanjut sampai sekarang.
专家用电脑还原了古城的样子。|Zhuānjiā yòng diànnǎo huányuán le gǔchéng de yàngzi.|Ahli mengembalikan rupa kota kuno itu dengan komputer.` },
      { t: 'Masyarakat lama: 封建, 贵族, 奴隶, 儒家', zh: '封建社会 · 儒家思想', p: '',
        ex: `在封建社会，贵族很富有，奴隶没有自由。|Zài fēngjiàn shèhuì, guìzú hěn fùyǒu, núlì méiyǒu zìyóu.|Dalam masyarakat feodal, bangsawan kaya raya dan budak tak punya kebebasan.
孔子是儒家思想的代表。|Kǒngzǐ shì rújiā sīxiǎng de dàibiǎo.|Konfusius adalah wakil pemikiran Konfusianisme.
爷爷目睹了这座城市的变迁。|Yéye mùdǔ le zhè zuò chéngshì de biànqiān.|Kakek menyaksikan sendiri perubahan kota ini.
家里发生变故以后，他一夜长大。|Jiā li fāshēng biàngù yǐhòu, tā yí yè zhǎngdà.|Setelah musibah menimpa keluarganya, dia dewasa dalam semalam.
儿童的大脑还在发育。|Értóng de dànǎo hái zài fāyù.|Otak anak masih berkembang.
这样的成就空前绝后，它的光辉是永恒的。|Zhèyàng de chéngjiù kōng qián jué hòu, tā de guānghuī shì yǒnghéng de.|Prestasi ini tiada duanya, kejayaannya abadi.
大海里蕴藏着丰富的石油。|Dàhǎi li yùncáng zhe fēngfù de shíyóu.|Laut menyimpan minyak yang melimpah.
两千年前的尸体保存得很好，让人吃惊。|Liǎngqiān nián qián de shītǐ bǎocún de hěn hǎo, ràng rén chī jīng.|Jenazah berumur dua ribu tahun itu terawat baik, mengejutkan.` }
    ],
    dialogs: [
      { title: 'Di museum', lines: `
A|这件文物是哪个朝代的？|Zhè jiàn wénwù shì nǎge cháodài de?|Benda ini dari dinasti apa?
B|唐代的，是修路的时候发现的。|Tángdài de, shì xiūlù de shíhou fāxiàn de.|Tang, ditemukan waktu membangun jalan.
A|历代的东西都有吗？|Lìdài de dōngxi dōu yǒu ma?|Ada barang dari semua dinasti?
B|大部分都有，不过这一段还是空白。|Dà bùfen dōu yǒu, búguò zhè yí duàn háishi kòngbái.|Sebagian besar ada, tetapi bagian ini masih kosong.
A|古代的大臣真的穿这样的衣服上班吗？|Gǔdài de dàchén zhēn de chuān zhèyàng de yīfu shàng bān ma?|Menteri zaman dulu benar-benar memakai baju begini ke kantor?
B|哈哈，听说夏天热得要命！|Hāhā, tīngshuō xiàtiān rè de yàomìng!|Haha, katanya kalau musim panas gerah setengah mati!
A|你怎么知道这么多？|Nǐ zěnme zhīdào zhème duō?|Kok kamu tahu banyak?
B|我大学学的是考古！|Wǒ dàxué xué de shì kǎogǔ!|Aku kuliah arkeologi!` }
    ],
    reading: { title: '三星堆的秘密', id: 'Rahasia Sanxingdui', lines: `
一九二九年的一天，四川广汉的农民燕道诚跟家人一起挖水沟，忽然碰到了一块大石头。他搬开一看，下面全是美丽的玉器！|Yī jiǔ èr jiǔ nián de yì tiān, Sìchuān Guǎnghàn de nóngmín yàn dào chéng gēn jiārén yìqǐ wā shuǐgōu, hūrán pèngdào le yí kuài dàshítou. Tā bānkāi yí kàn, xiàmiàn quán shì měilì de yùqì!|Suatu hari pada 1929, petani Yan Daocheng dari Guanghan, Sichuan, menggali parit bersama keluarganya dan membentur batu besar. Ketika dipindahkan, di bawahnya penuh benda giok yang indah!
起初，人们不知道这个发现有多重要。直到一九八六年，考古学家在三星堆找到了两个大坑，里面有几百件文物，全世界都震惊了。|Qǐchū, rénmen bù zhīdào zhège fāxiàn yǒu duō zhòngyào. Zhí dào yī jiǔ bā liù nián, kǎogǔxuéjiā zài Sānxīngduī zhǎodào le liǎng ge dàkēng, lǐmiàn yǒu jǐbǎi jiàn wénwù, quán shìjiè dōu zhènjīng le.|Mula-mula orang tak tahu betapa pentingnya temuan itu. Baru pada 1986 arkeolog menemukan dua lubang besar di Sanxingdui berisi ratusan benda; seluruh dunia terkejut.
那里有高高的青铜人像，加上底座一共两米六；有眼睛向外突出的面具；还有一棵将近四米高的青铜树，上面站着小鸟。|Nàlǐ yǒu gāogāo de qīngtóng rén xiàng, jiāshàng dǐzuò yígòng liǎng mǐ liù; yǒu yǎnjing xiàng wài tūchū de miànjù; hái yǒu yì kē jiāngjìn sì mǐ gāo de qīngtóng shù, shàngmiàn zhàn zhe xiǎoniǎo.|Di sana ada patung perunggu setinggi 2,6 meter beserta alasnya, topeng dengan mata menonjol, dan pohon perunggu setinggi hampir empat meter dengan burung-burung kecil di atasnya.
这些东西已经有三千多年了，可是跟中国别的地方的文物完全不同。|Zhèxiē dōngxi yǐjīng yǒu sānqiān duō nián le, kěshì gēn Zhōngguó biéde dìfang de wénwù wánquán bù tóng.|Benda-benda itu berumur tiga ribu tahun lebih, tetapi sama sekali berbeda dari temuan lain di Tiongkok.
是谁做的？为什么要把它们打碎、烧过，再埋在坑里？他们后来去了哪儿？没有文字记载，谁也说不清楚。|Shì shéi zuò de? Wèishénme yào bǎ tāmen dǎ suì, shāo guo, zài mái zài kēng li? Tāmen hòulái qù le nǎr? Méiyǒu wénzì jìzǎi, shéi yě shuō bù qīngchu.|Siapa pembuatnya? Mengapa dihancurkan, dibakar, lalu dikubur? Ke mana mereka kemudian? Tak ada catatan tertulis, tak seorang pun tahu pasti.
二〇一九年以后，考古学家又发现了六个坑，找到了一万多件文物。每一件都像一个新的问题。|Èr líng yī jiǔ nián yǐhòu, kǎogǔxuéjiā yòu fāxiàn le liù ge kēng, zhǎodào le yíwàn duō jiàn wénwù. Měi yí jiàn dōu xiàng yí ge xīn de wèntí.|Sejak 2019 arkeolog menemukan enam lubang lagi berisi sepuluh ribu lebih benda. Setiap benda seperti pertanyaan baru.
三星堆的秘密，还等着人们慢慢去解开。|Sānxīngduī de mìmì, hái děng zhe rénmen mànmàn qù jiěkāi.|Rahasia Sanxingdui masih menunggu untuk dipecahkan perlahan-lahan.`,
      qs: [
        ['燕道诚在做什么的时候发现了玉器？', '挖水沟', '种树', '修房子', '打猎', 'Teks: 四川广汉的农民燕道诚跟家人一起挖水沟.'],
        ['一九八六年发现了什么？', '两个大坑', '六个坑', '一座皇宫', '一条河', 'Teks: 考古学家在三星堆找到了两个大坑.'],
        ['为什么三星堆有很多秘密？', '没有文字记载', '文物太小', '没有人去研究', '东西都是假的', 'Teks: 没有文字记载，谁也说不清楚.'],
        ['二〇一九年以后有什么新的发现？', '又发现了六个坑', '找到了皇帝的坟墓', '发现了一本古书', '看到了活的鸟', 'Teks: 考古学家又发现了六个坑.']
      ] },
    note: `<p>Ada yang menulis tahun penemuan pertama 1927 atau 1929; situs berita Xinhua memakai 1929. Tinggi patung 260,8 cm sudah termasuk alas (tubuhnya sendiri 180 cm).</p>
<p>Kosakata bantu: <b>水沟</b> (shuǐgōu) parit, <b>玉器</b> (yùqì) benda giok, <b>青铜</b> (qīngtóng) perunggu, <b>底座</b> (dǐzuò) alas, <b>面具</b> (miànjù) topeng, <b>埋</b> (mái) mengubur, <b>故居</b> (gùjū) rumah lama tokoh. Marga <b>燕</b> dibaca Yān.</p>
<p>Kata dari pelajaran berikutnya: <b>要命</b> (yàomìng) setengah mati.</p>`
  },
  {
    id: '6-37', title: 'Perang dan pertahanan', zh: '空城计',
    goals: ['Menceritakan perang dan strategi', 'Membicarakan perdamaian, sengketa dan perbatasan', 'Membedakan 边境, 边界, 边疆 dan 边缘'],
    words: `
军队|jūnduì|tentara|6|🪖
国防|guófáng|pertahanan negara|6
武器|wǔqì|senjata|6|⚔️
武装|wǔzhuāng|persenjataan; bersenjata|6
战斗|zhàndòu|bertempur|6
战役|zhànyì|kampanye militer|6
打仗|dǎzhàng|berperang|6
俘虏|fúlǔ|tawanan; menawan|6
将军|jiāngjūn|jenderal|6|🎖️
司令|sīlìng|panglima|6
元首|yuánshǒu|kepala negara|6
舰艇|jiàntǐng|kapal perang|6|🚢
导弹|dǎodàn|peluru kendali|6|🚀
火药|huǒyào|mesiu|6
阵地|zhèndì|posisi tempur|6
阵容|zhènróng|susunan pasukan/pemain|6
边境|biānjìng|daerah perbatasan|6
边疆|biānjiāng|wilayah perbatasan jauh|6
边界|biānjiè|garis batas|6
边缘|biānyuán|tepi, ambang|6
掩护|yǎnhù|melindungi (gerakan)|6
埋伏|máifú|menyergap, bersembunyi menunggu|6
巡逻|xúnluó|berpatroli|6|👮
驻扎|zhùzhā|ditempatkan (pasukan)|6
撤退|chètuì|mundur|6
投降|tóuxiáng|menyerah|6|🏳️
征服|zhēngfú|menaklukkan|6
包围|bāowéi|mengepung|6
封锁|fēngsuǒ|memblokade|6
封闭|fēngbì|menutup rapat|6
牺牲|xīshēng|berkorban, gugur|6
捍卫|hànwèi|mempertahankan|6
英勇|yīngyǒng|gagah berani|6
英明|yīngmíng|bijaksana (pemimpin)|6
壮烈|zhuàngliè|heroik (gugur)|6
威信|wēixìn|wibawa, kredibilitas|6
敌视|díshì|memusuhi|6
争夺|zhēngduó|memperebutkan|6
争端|zhēngduān|sengketa|6
斗争|dòuzhēng|perjuangan|6
动员|dòngyuán|memobilisasi|6
摆脱|bǎituō|melepaskan diri|6
逢|féng|bertepatan, bertemu|6
果断|guǒduàn|tegas, cepat memutuskan|6
间谍|jiàndié|mata-mata|6|🕵️
侦探|zhēntàn|detektif|6|🔍
戒备|jièbèi|bersiaga|6
暴露|bàolù|terbongkar, terlihat|6
演习|yǎnxí|latihan militer, simulasi|6
联盟|liánméng|aliansi|6|🤝`,
    grammar: [
      { t: 'Batas: 边境, 边界, 边疆, 边缘', zh: '两国边界 · 边境城市 · 保卫边疆 · 悬崖边缘', p: '<b>边缘</b> juga kiasan: 死亡的边缘.',
        ex: `战士们在边境巡逻。|Zhànshìmen zài biānjìng xúnluó.|Para prajurit berpatroli di perbatasan.
这条河是两国的边界。|Zhè tiáo hé shì liǎng guó de biānjiè.|Sungai ini garis batas dua negara.
他在边疆工作了二十年。|Tā zài biānjiāng gōngzuò le èrshí nián.|Dia bekerja di wilayah perbatasan selama dua puluh tahun.
医生把他从死亡的边缘拉了回来。|Yīshēng bǎ tā cóng sǐwáng de biānyuán lā le huílai.|Dokter menariknya kembali dari ambang maut.` },
      { t: 'Perang: 进攻, 包围, 撤退, 投降, 俘虏', zh: '包围敌人 · 向后撤退 · 向…投降', p: '',
        ex: `敌人被包围以后，只好投降。|Dírén bèi bāowéi yǐhòu, zhǐhǎo tóuxiáng.|Setelah dikepung, musuh terpaksa menyerah.
军队趁着黑夜撤退，有人留下来掩护。|Jūnduì chèn zhe hēiyè chètuì, yǒu rén liúxià lái yǎnhù.|Tentara mundur di malam gelap, sebagian tinggal untuk melindungi.
这场战役俘虏了三千人。|Zhè chǎng zhànyì fúlǔ le sānqiān rén.|Dalam pertempuran ini tiga ribu orang ditawan.
他们在山谷里埋伏，没有暴露自己的位置。|Tāmen zài shāngǔ li máifú, méiyǒu bàolù zìjǐ de wèizhi.|Mereka bersembunyi di lembah tanpa membongkar posisinya.` },
      { t: 'Berjasa: 英勇, 壮烈, 牺牲, 捍卫', zh: '英勇战斗 · 壮烈牺牲', p: '<b>牺牲</b> juga umum: 牺牲休息时间.',
        ex: `战士们英勇战斗，很多人壮烈牺牲了。|Zhànshìmen yīngyǒng zhàndòu, hěn duō rén zhuàngliè xīshēng le.|Para prajurit bertempur gagah berani, banyak yang gugur secara heroik.
他们用生命捍卫了祖国的阵地。|Tāmen yòng shēngmìng hànwèi le zǔguó de zhèndì.|Mereka mempertahankan posisi tanah air dengan nyawa.
为了照顾孩子，她牺牲了自己的休息时间。|Wèile zhàogù háizi, tā xīshēng le zìjǐ de xiūxi shíjiān.|Demi merawat anak dia mengorbankan waktu istirahatnya.` },
      { t: 'Negara dan perdamaian: 元首, 争端, 联盟, 敌视, 国防', zh: '解决争端 · 结成联盟', p: '',
        ex: `两国元首见面，讨论怎么解决争端。|Liǎng guó yuánshǒu jiàn miàn, tǎolùn zěnme jiějué zhēngduān.|Kedua kepala negara bertemu membahas penyelesaian sengketa.
从敌视到合作，这是英明的决定。|Cóng díshì dào hézuò, zhè shì yīngmíng de juédìng.|Dari bermusuhan menjadi bekerja sama, itu keputusan bijaksana.
几个小国结成联盟，摆脱了大国的控制。|Jǐ ge xiǎoguó jié chéng liánméng, bǎituō le dàguó de kòngzhì.|Beberapa negara kecil beraliansi dan lepas dari kendali negara besar.
国防需要先进的武器、舰艇和导弹。|Guófáng xūyào xiānjìn de wǔqì, jiàntǐng hé dǎodàn.|Pertahanan negara memerlukan senjata, kapal perang dan peluru kendali yang canggih.
火药是中国古代的发明。|Huǒyào shì Zhōngguó gǔdài de fāmíng.|Mesiu adalah penemuan Tiongkok kuno.
司令动员大家参加军事演习。|Sīlìng dòngyuán dàjiā cānjiā jūnshì yǎnxí.|Panglima mengerahkan semua ikut latihan militer.
每逢节日，警察都要加强戒备。|Měi féng jiérì, jǐngchá dōu yào jiāqiáng jièbèi.|Setiap hari raya polisi meningkatkan kesiagaan.
侦探发现，那个商人是间谍。|Zhēntàn fāxiàn, nàge shāngrén shì jiàndié.|Detektif menemukan bahwa pedagang itu mata-mata.
他说到做到，在公司里很有威信。|Tā shuōdào zuò dào, zài gōngsī li hěn yǒu wēixìn.|Dia menepati ucapannya, sangat berwibawa di kantor.
河水上涨，道路被封闭了，港口也被封锁了。|Héshuǐ shàng zhǎng, dàolù bèi fēngbì le, gǎngkǒu yě bèi fēngsuǒ le.|Air sungai naik, jalan ditutup, pelabuhan pun diblokade.
人类跟疾病的斗争从来没有停止。|Rénlèi gēn jíbìng de dòuzhēng cónglái méiyǒu tíngzhǐ.|Perjuangan manusia melawan penyakit tak pernah berhenti.
他征服了世界最高的山。|Tā zhēngfú le shìjiè zuì gāo de shān.|Dia menaklukkan gunung tertinggi di dunia.
武装警察驻扎在城外。|Wǔzhuāng jǐngchá zhùzhā zài chéng wài.|Polisi bersenjata ditempatkan di luar kota.` }
    ],
    dialogs: [
      { title: 'Main catur', lines: `
A|你又输了！我包围了你的将军。|Nǐ yòu shū le! Wǒ bāowéi le nǐ de jiāngjūn.|Kamu kalah lagi! Jenderalmu kukepung.
B|等等，我还没投降呢！|Děngděng, wǒ hái méi tóuxiáng ne!|Tunggu, aku belum menyerah!
A|下棋跟打仗一样，要果断。你想得太久了。|Xià qí gēn dǎzhàng yíyàng, yào guǒduàn. Nǐ xiǎng de tài jiǔ le.|Main catur seperti berperang, harus tegas. Kamu berpikir terlalu lama.
B|再来一盘！这次你的阵容我看明白了。|Zài lái yì pán! Zhè cì nǐ de zhènróng wǒ kàn míngbai le.|Sekali lagi! Kali ini aku paham susunanmu.
A|来就来，还是争夺冠军？|Lái jiù lái, háishi zhēngduó guànjūn?|Ayo, memperebutkan juara lagi?
B|对，谁输谁洗碗！|Duì, shéi shū shéi xǐ wǎn!|Ya, yang kalah cuci piring!` }
    ],
    reading: { title: '空城计', id: 'Siasat kota kosong', lines: `
这个故事是小说《三国演义》里最有名的故事之一。|Zhège gùshi shì xiǎoshuō Sān Guó Yǎnyì li zuì yǒumíng de gùshi zhīyī.|Ini salah satu kisah paling terkenal dalam novel “Kisah Tiga Negara”.
有一次，诸葛亮在一座小城里，身边只有两千多个士兵，而且大多年老或者生病。忽然有人报告：司马懿带着十五万大军来了！|Yǒu yí cì, Zhūgě Liàng zài yí zuò xiǎochéng li, shēnbiān zhǐyǒu liǎngqiān duō ge shìbīng, érqiě dàduō niánlǎo huòzhě shēng bìng. Hūrán yǒu rén bàogào: Sīmǎ Yì dài zhe shíwǔ wàn dàjūn lái le!|Suatu kali Zhuge Liang berada di kota kecil dengan hanya dua ribu lebih prajurit, kebanyakan tua atau sakit. Tiba-tiba ada laporan: Sima Yi datang dengan seratus lima puluh ribu tentara!
大家吓得脸都白了。诸葛亮想了想，说：“别怕，听我的。”|Dàjiā xià de liǎn dōu bái le. Zhūgě Liàng xiǎng le xiǎng, shuō: "Bié pà, tīng wǒ de."|Semua pucat ketakutan. Zhuge Liang berpikir sejenak dan berkata: “Jangan takut, ikuti aku.”
他让士兵把旗子都收起来，不许大声说话，又把四个城门全部打开，每个门口派二十个人扮成老百姓扫地。|Tā ràng shìbīng bǎ qízi dōu shōu qǐlai, bù xǔ dàshēng shuō huà, yòu bǎ sì ge chéngmén quánbù dǎkāi, měi ge ménkǒu pài èrshí gèrén bànchéng lǎobǎixìng sǎodì.|Dia menyuruh menurunkan semua bendera, melarang bicara keras, membuka keempat gerbang, dan menempatkan dua puluh orang menyamar sebagai rakyat yang menyapu di tiap gerbang.
他自己呢，带着一把琴坐到城楼上，不慌不忙地弹了起来。|Tā zìjǐ ne, dài zhe yì bǎ qín zuòdào chénglóu shang, bù huāng bù máng de tán le qǐlai.|Dia sendiri membawa qin, duduk di menara kota, dan memetiknya dengan tenang.
司马懿来到城下，看见诸葛亮笑着弹琴，心里很怀疑：“他一生小心，从来不冒险。城门开着，里面一定有埋伏！”|Sīmǎ Yì láidào chéng xià, kànjiàn Zhūgě Liàng xiào zhe tánqín, xīnli hěn huáiyí: "Tā yì shēng xiǎoxīn, cónglái bú màoxiǎn. Chéngmén kāi zhe, lǐmiàn yídìng yǒu máifú!"|Sima Yi tiba di bawah kota dan melihat Zhuge Liang memetik qin sambil tersenyum. Dia curiga: “Seumur hidup dia hati-hati, tak pernah ambil risiko. Gerbang terbuka, pasti ada jebakan!”
于是，他果断地下令：“快撤退！”十五万人马上走了。|Yúshì, tā guǒduàn dìxià lìng: "Kuài chètuì!" Shíwǔ wàn rén mǎshàng zǒu le.|Maka dia segera memerintahkan: “Cepat mundur!” Seratus lima puluh ribu orang pun pergi.
诸葛亮擦擦手上的汗，对大家说：“他太了解我了，所以才不敢进来。”|Zhūgě Liàng cāca shǒu shang de hàn, duì dàjiā shuō: "Tā tài liǎojiě wǒ le, suǒyǐ cái bù gǎn jìnlai."|Zhuge Liang menyeka keringat di tangannya dan berkata: “Dia terlalu mengenalku, justru karena itu dia tak berani masuk.”`,
      qs: [
        ['诸葛亮身边有多少士兵？', '两千多', '十五万', '二十个', '一个也没有', 'Teks: 身边只有两千多个士兵.'],
        ['诸葛亮让士兵做什么？', '打开城门', '马上投降', '出去战斗', '关上城门', 'Teks: 又把四个城门全部打开.'],
        ['司马懿为什么撤退？', '怕城里有埋伏', '他生病了', '天黑了', '士兵太少', 'Teks: 城门开着，里面一定有埋伏！'],
        ['诸葛亮觉得司马懿为什么不敢进来？', '太了解他平时小心', '不认识他', '不喜欢音乐', '忘了带武器', 'Teks: 他太了解我了，所以才不敢进来.']
      ] },
    note: `<p>Kisah ini <b>rekaan novel</b> 《三国演义》 (abad ke-14). Sejarawan umumnya berpendapat peristiwa ini tidak terjadi seperti itu.</p>
<p><b>埋伏</b> dibaca <b>mái</b>fú, tetapi 埋怨 dibaca <b>mán</b>yuàn. <b>驻扎</b> dibaca zhù<b>zhā</b>. Kosakata bantu: <b>旗子</b> (qízi) bendera, <b>城楼</b> (chénglóu) menara gerbang, <b>不慌不忙</b> (bù huāng bù máng) tenang, <b>冒险</b> (mào xiǎn) ambil risiko, <b>趁</b> (chèn) selagi.</p>
<p>Kata dari pelajaran berikutnya: <b>死亡</b> (sǐwáng) kematian, <b>祖国</b> (zǔguó) tanah air, <b>先进</b> (xiānjìn) canggih, maju.</p>`
  },
  {
    id: '6-38', title: 'Pemerintahan dan politik', zh: '一根木头和五十两金子',
    goals: ['Memahami istilah pemerintahan dalam berita', 'Membicarakan pemilihan dan pengambilan suara', 'Membedakan 颁布, 颁发, 授予'],
    words: `
政权|zhèngquán|kekuasaan politik|6
政策|zhèngcè|kebijakan|6
国务院|GuóWùYuàn|Dewan Negara (kabinet Tiongkok)|6
公务|gōngwù|urusan dinas|6
公民|gōngmín|warga negara|6
民主|mínzhǔ|demokrasi|6|🗳️
共和国|gònghéguó|republik|6
选举|xuǎnjǔ|pemilihan umum|6
竞选|jìngxuǎn|berkampanye, mencalonkan diri|6
当选|dāngxuǎn|terpilih|6
投票|tóupiào|memberikan suara|6|🗳️
表决|biǎojué|memutuskan lewat suara|6
否决|fǒujué|menolak (usul)|6
党|dǎng|partai|6
派别|pàibié|faksi, aliran|6
派遣|pàiqiǎn|mengutus|6
主权|zhǔquán|kedaulatan|6
领土|lǐngtǔ|wilayah negara|6
中央|zhōngyāng|pusat|6
州|zhōu|prefektur, negara bagian|6
行政|xíngzhèng|administrasi|6
官方|guānfāng|resmi (pemerintah)|6
体系|tǐxì|sistem|6
纲领|gānglǐng|program pokok|6
提议|tíyì|mengusulkan|6
独裁|dúcái|diktator|6
贪污|tānwū|korupsi|6
腐败|fǔbài|korup, busuk|6
腐朽|fǔxiǔ|lapuk, bobrok|6
贿赂|huìlù|menyuap; suap|6|💸
治理|zhìlǐ|menata, memerintah|6
部位|bùwèi|bagian (tubuh)|6
层次|céngcì|lapisan, tingkatan|6
级别|jíbié|tingkat (jabatan)|6
阶层|jiēcéng|lapisan masyarakat|6
等级|děngjí|kelas, peringkat|6
公关|gōngguān|hubungan masyarakat|6
公道|gōngdào|adil|6
公正|gōngzhèng|adil, tidak memihak|6
公然|gōngrán|terang-terangan|6
公认|gōngrèn|diakui umum|6
拥护|yōnghù|mendukung|6
势力|shìli|kekuatan (kelompok)|6
自发|zìfā|spontan|6
颁布|bānbù|mengundangkan|6
颁发|bānfā|menganugerahkan|6
授予|shòuyǔ|memberikan (gelar)|6
不择手段|bù zé shǒu duàn|menghalalkan segala cara|6
举动|jǔdòng|tindakan|6
上进|shàngjìn|mau maju|6`,
    grammar: [
      { t: 'Mengumumkan dan memberi: 颁布, 颁发, 授予', zh: '颁布法律 · 颁发奖状 · 授予称号', p: '<b>颁布</b> untuk hukum, <b>颁发</b> untuk piagam dan hadiah, <b>授予</b> untuk gelar.',
        ex: `政府颁布了新的法律。|Zhèngfǔ bānbù le xīn de fǎlǜ.|Pemerintah mengundangkan undang-undang baru.
校长给获奖的学生颁发了证书。|Xiàozhǎng gěi huòjiǎng de xuésheng bānfā le zhèngshū.|Kepala sekolah menganugerahkan sertifikat kepada siswa pemenang.
大学授予他博士学位。|Dàxué shòuyǔ tā bóshì xuéwèi.|Universitas memberinya gelar doktor.` },
      { t: 'Memilih: 选举, 竞选, 投票, 当选, 表决, 否决', zh: '参加竞选 · 投票选举 · 当选为… · 以…票通过', p: '',
        ex: `今年有五位候选人竞选总统。|Jīnnián yǒu wǔ wèi hòuxuǎn rén jìngxuǎn zǒngtǒng.|Tahun ini ada lima calon berkampanye menjadi presiden.
全国选举每五年举行一次。|Quán guó xuǎnjǔ měi wǔ nián jǔxíng yí cì.|Pemilihan umum nasional diadakan lima tahun sekali.
十八岁以上的公民都可以投票。|Shíbā suì yǐshàng de gōngmín dōu kěyǐ tóupiào.|Warga berusia delapan belas tahun ke atas boleh memberikan suara.
她当选为班长。|Tā dāngxuǎn wéi bānzhǎng.|Dia terpilih menjadi ketua kelas.
经过表决，他的提议被否决了。|Jīngguò biǎojué, tā de tíyì bèi fǒujué le.|Setelah dipungut suara, usulnya ditolak.` },
      { t: 'Adil: 公正, 公道, 公认, 公然', zh: '公正的裁判 · 说句公道话 · 公认的专家 · 公然反对', p: '<b>公然</b> bernada negatif.',
        ex: `说句公道话，这不是他的错。|Shuō jù gōngdàohuà, zhè bú shì tā de cuò.|Kalau mau adil, ini bukan salahnya.
裁判要公正。|Cáipàn yào gōngzhèng.|Wasit harus adil.
他是大家公认的好老师。|Tā shì dàjiā gōngrèn de hǎo lǎoshī.|Dia guru baik yang diakui semua orang.
他公然违反规定，这种举动让人生气。|Tā gōngrán wéifǎn guīdìng, zhè zhǒng jǔdòng ràng rén shēng qì.|Dia terang-terangan melanggar aturan, tindakannya bikin marah.` },
      { t: 'Korupsi: 贪污, 腐败, 贿赂, 不择手段', zh: '接受贿赂 · 反对腐败', p: '',
        ex: `他因为贪污和接受贿赂，进了监狱。|Tā yīnwèi tānwū hé jiēshòu huìlù, jìn le jiānyù.|Dia masuk penjara karena korupsi dan menerima suap.
为了钱，他不择手段。|Wèile qián, tā bù zé shǒu duàn.|Demi uang dia menghalalkan segala cara.
腐败的政权得不到人民的拥护。|Fǔbài de zhèngquán dé bu dào Rénmín de yōnghù.|Rezim yang korup tidak didukung rakyat.
人们推翻了独裁和腐朽的统治。|Rénmen tuīfān le dúcái hé fǔxiǔ de tǒngzhì.|Rakyat menggulingkan pemerintahan diktator yang bobrok.` },
      { t: 'Tingkat: 级别, 等级, 阶层, 层次', zh: '高级别的会议 · 社会各阶层 · 文化层次', p: '',
        ex: `社会各阶层都支持这个政策。|Shèhuì gè jiēcéng dōu zhīchí zhège zhèngcè.|Semua lapisan masyarakat mendukung kebijakan ini.
酒店分成五个等级。|Jiǔdiàn fēnchéng wǔ ge děngjí.|Hotel dibagi menjadi lima kelas.
他的行政级别很高。|Tā de xíngzhèng jíbié hěn gāo.|Tingkat administratifnya tinggi.
这篇文章层次分明。|Zhè piān wénzhāng céngcì fēnmíng.|Tulisan ini tersusun jelas.` },
      { t: 'Istilah negara', zh: '共和国 · 国务院 · 中央 · 主权 · 领土', p: '',
        ex: `印尼是共和国，中国的全名是“中华人民共和国”。|Yìnní shì gònghéguó, Zhōngguó de quán míng shì "Zhōnghuá Rénmín Gònghéguó".|Indonesia adalah republik; nama lengkap Tiongkok “Republik Rakyat Tiongkok”.
国务院发布了中央的官方文件。|GuóWùYuàn fābù le zhōngyāng de guānfāng wénjiàn.|Dewan Negara merilis dokumen resmi pusat.
每个国家的主权和领土都要受到尊重。|Měi ge guójiā de zhǔquán hé lǐngtǔ dōu yào shòudào zūnzhòng.|Kedaulatan dan wilayah setiap negara harus dihormati.
国家派遣医生去帮助灾区。|Guójiā pàiqiǎn yīshēng qù bāngzhù zāiqū.|Negara mengutus dokter membantu daerah bencana.
那个党内部有不同的派别，但是纲领是一样的。|Nàge dǎng nèibù yǒu bù tóng de pàibié, dànshì gānglǐng shì yíyàng de.|Di dalam partai itu ada berbagai faksi, tetapi programnya sama.
美国有五十个州。|Měiguó yǒu wǔshí ge zhōu.|Amerika Serikat punya lima puluh negara bagian.
民主的体系不能靠一个人治理。|Mínzhǔ de tǐxì bù néng kào yí ge rén zhìlǐ.|Sistem demokrasi tidak bisa dijalankan satu orang saja.
地震以后，年轻人自发地组织起来救人。|Dìzhèn yǐhòu, niánqīng rén zìfā de zǔzhī qǐlai jiùrén.|Setelah gempa, anak-anak muda spontan berorganisasi menolong orang.
商人的势力越来越大。|Shāngrén de shìli yuè lái yuè dà.|Kekuatan para pedagang makin besar.
医生问他哪个部位疼。|Yīshēng wèn tā nǎge bùwèi téng.|Dokter bertanya bagian mana yang sakit.` }
    ],
    dialogs: [
      { title: 'Mencalonkan diri', lines: `
A|听说你要竞选学生会主席？|Tīngshuō nǐ yào jìngxuǎn xuésheng huì zhǔxí?|Katanya kamu mau mencalonkan diri jadi ketua OSIS?
B|对！我想为大家做点儿事。|Duì! Wǒ xiǎng wèi dàjiā zuò diǎnr shì.|Ya! Aku ingin berbuat sesuatu untuk semua.
A|你真上进！需要我帮忙吗？|Nǐ zhēn shàngjìn! Xūyào wǒ bāng máng ma?|Kamu memang mau maju! Butuh bantuanku?
B|需要一个人负责公关，你最会说话了。|Xūyào yí ge rén fùzé gōngguān, nǐ zuì huì shuō huà le.|Butuh orang untuk urusan humas, kamu paling pandai bicara.
A|没问题！投票是哪天？|Méi wèntí! Tóupiào shì nǎ tiān?|Beres! Pemungutan suaranya hari apa?
B|下周三。校长出差办公务，由李老师主持。|Xià zhōusān. Xiàozhǎng chū chāi bàn gōngwù, yóu Lǐ lǎoshī zhǔchí.|Rabu depan. Kepala sekolah sedang dinas, dipimpin guru Li.
A|好，我第一个投你！|Hǎo, wǒ dì-yī ge tóu nǐ!|Oke, aku orang pertama yang memilihmu!` }
    ],
    reading: { title: '一根木头和五十两金子', id: 'Sebatang kayu dan lima puluh tahil emas', lines: `
两千三百多年前，秦国还不强大。大臣商鞅准备颁布新的法律，可是他担心老百姓不相信。|Liǎngqiān sānbǎi duō nián qián, Qínguó hái bù qiángdà. Dàchén Shāng Yāng zhǔnbèi bānbù xīn de fǎlǜ, kěshì tā dān xīn lǎobǎixìng bù xiāngxìn.|Lebih dari dua ribu tiga ratus tahun lalu Qin belum kuat. Menteri Shang Yang hendak mengundangkan hukum baru, tetapi khawatir rakyat tidak percaya.
于是，他让人在城南门口立了一根三丈长的木头，告诉大家：“谁能把它搬到北门，就给他十两金子。”|Yúshì, tā ràng rén zài chéngnán ménkǒu lì le yì gēn sān zhàng cháng de mùtou, gàosu dàjiā: "Shéi néng bǎ tā bāndào běimén, jiù gěi tā shí liǎng jīnzi."|Maka dia menyuruh memancangkan kayu sepanjang tiga zhang di gerbang selatan dan mengumumkan: “Siapa yang memindahkannya ke gerbang utara, diberi sepuluh tahil emas.”
人越来越多，可是没有一个人动手。大家都说：“哪儿有这么容易的事？一定是开玩笑。”|Rén yuè lái yuè duō, kěshì méiyǒu yí ge rén dòngshǒu. Dàjiā dōu shuō: "Nǎr yǒu zhème róngyì de shì? Yídìng shì kāi wánxiào."|Orang makin banyak, tetapi tak seorang pun bergerak. Mereka berkata: “Mana ada hal semudah ini? Pasti bercanda.”
商鞅又说：“给五十两！”|Shāng Yāng yòu shuō: "Gěi wǔshí liǎng!"|Shang Yang berkata lagi: “Lima puluh tahil!”
大家更觉得奇怪了。这时候，一个男人站出来说：“我来试试。”他扛起木头，一直走到北门。|Dàjiā gèng juéde qíguài le. Zhè shíhou, yí ge nánrén zhàn chūlai shuō: "Wǒ lái shìshi." Tā kángqǐ mùtou, yìzhí zǒudào běimén.|Orang makin heran. Lalu seorang laki-laki maju: “Biar saya coba.” Dia memanggul kayu itu sampai ke gerbang utara.
商鞅马上给了他五十两金子，一两也没少。|Shāng Yāng mǎshàng gěi le tā wǔshí liǎng jīnzi, yì liǎng yě méi shǎo.|Shang Yang langsung memberinya lima puluh tahil emas, tak kurang sedikit pun.
这件事很快传遍了全国，老百姓都说：“商鞅说话算数！”|Zhè jiàn shì hěn kuài chuánbiàn le quán guó, lǎobǎixìng dōu shuō: "Shāng Yāng shuō huà suànshù!"|Kabar itu cepat tersebar ke seluruh negeri, rakyat berkata: “Shang Yang menepati kata-katanya!”
新的法律颁布以后，大家都认真遵守，秦国很快变得强大起来。|Xīn de fǎlǜ bānbù yǐhòu, dàjiā dōu rènzhēn zūnshǒu, Qínguó hěn kuài biàndé qiángdà qǐlai.|Setelah hukum baru diundangkan, semua menaatinya dan Qin cepat menjadi kuat.`,
      qs: [
        ['商鞅为什么要立一根木头？', '让老百姓相信他', '要修城门', '想做家具', '天气太冷', 'Teks: 可是他担心老百姓不相信.'],
        ['开始的时候，为什么没有人动手？', '觉得是开玩笑', '木头太重', '金子太少', '天太黑', 'Teks: 哪儿有这么容易的事？一定是开玩笑.'],
        ['那个男人搬了木头以后，得到了什么？', '五十两金子', '十两金子', '一根木头', '什么也没有', 'Teks: 商鞅马上给了他五十两金子，一两也没少.'],
        ['这个故事说明了什么？', '说话算数，人们才会相信', '金子很重要', '木头很有用', '法律太难', 'Teks: 老百姓都说：“商鞅说话算数！”']
      ] },
    note: `<p>Kisah <b>立木取信</b> (lì mù qǔ xìn) dari 《史记》. Kata 金 pada masa itu bisa berarti logam (perunggu), jadi “emas” dalam terjemahan modern belum tentu tepat.</p>
<p>Kosakata bantu: <b>丈</b> (zhàng) satuan ± 2,3 m pada masa itu, <b>动手</b> (dòng shǒu) mulai bertindak, <b>传遍</b> (chuánbiàn) tersebar luas, <b>算数</b> (suàn shù) menepati kata, <b>两</b> (liǎng) tahil.</p>
<p>Kata dari pelajaran berikutnya: <b>证书</b> (zhèngshū) sertifikat, <b>监狱</b> (jiānyù) penjara.</p>`
  },
  {
    id: '6-39', title: 'Hukum dan pengadilan', zh: '皇帝的马受惊了',
    goals: ['Memahami istilah hukum dan pengadilan', 'Membedakan 制止, 制裁, 制约 dan 约束', 'Membedakan 协议, 条约 dan 条款'],
    words: `
宪法|xiànfǎ|undang-undang dasar|6|📜
司法|sīfǎ|peradilan|6
刑事|xíngshì|pidana|6
诉讼|sùsòng|perkara, gugatan|6
打官司|dǎguānsi|berperkara di pengadilan|6|⚖️
审判|shěnpàn|mengadili|6
判决|pànjué|putusan; memutuskan|6
原告|yuángào|penggugat|6
被告|bèigào|tergugat, terdakwa|6
证实|zhèngshí|membuktikan kebenaran|6
证书|zhèngshū|sertifikat|6|📜
公证|gōngzhèng|pengesahan notaris|6
罪犯|zuìfàn|penjahat, terpidana|6
触犯|chùfàn|melanggar (hukum)|6
违背|wéibèi|menyalahi|6
非法|fēifǎ|ilegal|6
制裁|zhìcái|sanksi; menghukum|6
制止|zhìzhǐ|menghentikan|6
制约|zhìyuē|membatasi|6
约束|yuēshù|mengekang, mengikat|6
拘留|jūliú|menahan|6
逮捕|dàibǔ|menangkap|6|🚓
监狱|jiānyù|penjara|6
释放|shìfàng|membebaskan; melepaskan|6
处分|chǔfèn|sanksi disiplin|6
处置|chǔzhì|menangani, menindak|6
严厉|yánlì|keras, tegas|6
严峻|yánjùn|gawat, berat|6
条款|tiáokuǎn|pasal, klausul|6
条约|tiáoyuē|perjanjian (antarnegara)|6
协议|xiéyì|kesepakatan|6|🤝
协会|xiéhuì|perhimpunan|6
生效|shēngxiào|mulai berlaku|6
追究|zhuījiū|mengusut|6
查获|cháhuò|menyita, menemukan|6
正当|zhèngdàng|sah, wajar|6
正规|zhèngguī|resmi, reguler|6
正经|zhèngjing|serius, baik-baik|6
案件|ànjiàn|perkara, kasus|6
案例|ànlì|contoh kasus|6
档案|dàng'àn|arsip|6|🗂️
认定|rèndìng|menetapkan, yakin|6
认可|rènkě|menyetujui, mengakui|6
依据|yījù|dasar; berdasarkan|6
许可|xǔkě|izin; mengizinkan|6
公安局|gōng'ānjú|kantor polisi (Tiongkok)|6|🚔
遵循|zūnxún|mengikuti (prinsip)|6
准则|zhǔnzé|norma, patokan|6
擅自|shànzì|tanpa izin, semaunya|6
私自|sīzì|diam-diam tanpa izin|6`,
    grammar: [
      { t: 'Tanpa izin: 擅自, 私自, 非法', zh: '擅自离开 · 私自拆信 · 非法入境', p: '<b>擅自</b> = melampaui wewenang. <b>私自</b> = diam-diam.',
        ex: `工作时间不能擅自离开岗位。|Gōngzuò shíjiān bù néng shànzì líkāi gǎngwèi.|Pada jam kerja tidak boleh meninggalkan pos tanpa izin.
没有得到许可，不许私自进入实验室。|Méiyǒu dédào xǔkě, bù xǔ sīzì jìnrù shíyànshì.|Tanpa izin dilarang masuk laboratorium diam-diam.
警察查获了一批非法武器。|Jǐngchá cháhuò le yì pī fēifǎ wǔqì.|Polisi menyita sejumlah senjata ilegal.` },
      { t: 'Mengekang: 制止, 制裁, 制约, 约束', zh: '制止打架 · 受到法律的制裁 · 互相制约 · 约束自己', p: '',
        ex: `老师及时制止了他们打架。|Lǎoshī jíshí zhìzhǐ le tāmen dǎjià.|Guru segera menghentikan perkelahian mereka.
罪犯受到了法律的制裁。|Zuìfàn shòudào le fǎlǜ de zhìcái.|Penjahat itu mendapat sanksi hukum.
学生要学会约束自己。|Xuésheng yào xuéhuì yuēshù zìjǐ.|Siswa harus belajar mengendalikan diri.
经济发展受到交通的制约。|Jīngjì fāzhǎn shòudào jiāotōng de zhìyuē.|Perkembangan ekonomi terhambat oleh transportasi.` },
      { t: 'Di pengadilan: 原告, 被告, 审判, 判决, 诉讼', zh: '原告 ↔ 被告 · 做出判决', p: '',
        ex: `原告和被告都来到了法庭。|Yuángào hé bèigào dōu láidào le fǎtíng.|Penggugat dan tergugat datang ke ruang sidang.
这个刑事案件明天开始审判。|Zhège xíngshì ànjiàn míngtiān kāishǐ shěnpàn.|Perkara pidana ini mulai diadili besok.
为了房子的事，他们要打官司，诉讼费用很高。|Wèile fángzi de shì, tāmen yào dǎ guānsi, sùsòng fèiyòng hěn gāo.|Soal rumah itu mereka akan berperkara di pengadilan, biaya perkaranya mahal.
法院依据宪法和法律做出了判决。|Fǎyuàn yījù xiànfǎ hé fǎlǜ zuòchū le pànjué.|Pengadilan memutuskan berdasarkan undang-undang dasar dan hukum.
司法必须公正。|Sīfǎ bìxū gōngzhèng.|Peradilan harus adil.` },
      { t: 'Menangkap dan membebaskan: 拘留, 逮捕, 监狱, 释放', zh: '被拘留 → 被逮捕 → 进监狱 → 被释放', p: '',
        ex: `公安局逮捕了那个骗子。|Gōng'ānjú dàibǔ le nàge piànzi.|Kantor polisi menangkap penipu itu.
他被拘留了三天，因为没有证据，又被释放了。|Tā bèi jūliú le sān tiān, yīnwèi méiyǒu zhèngjù, yòu bèi shìfàng le.|Dia ditahan tiga hari, lalu dibebaskan karena tak ada bukti.
从监狱出来以后，他找了一份正经的工作。|Cóng jiānyù chūlai yǐhòu, tā zhǎo le yí fèn zhèngjing de gōngzuò.|Setelah keluar dari penjara dia mencari pekerjaan yang baik-baik.` },
      { t: 'Dokumen: 协议, 条约, 条款, 生效, 公证', zh: '签协议 · 签订条约 · 合同条款', p: '<b>条约</b> hanya antarnegara.',
        ex: `两国签订了和平条约，从明天起生效。|Liǎng guó qiāndìng le hépíng tiáoyuē, cóng míngtiān qǐ shēngxiào.|Dua negara menandatangani perjanjian damai yang berlaku mulai besok.
协议里的每一个条款都要看清楚。|Xiéyì li de měi yí ge tiáokuǎn dōu yào kàn qīngchu.|Setiap klausul dalam kesepakatan harus dibaca jelas.
这份证书要去公证。|Zhè fèn zhèngshū yào qù gōngzhèng.|Sertifikat ini harus disahkan notaris.` },
      { t: 'Lainnya', zh: '违背 · 触犯 · 追究 · 严厉 · 严峻', p: '',
        ex: `他违背了自己的承诺，触犯了法律。|Tā wéibèi le zìjǐ de chéngnuò, chùfàn le fǎlǜ.|Dia menyalahi janjinya dan melanggar hukum.
法律会追究他的责任，处分很严厉。|Fǎlǜ huì zhuījiū tā de zérèn, chǔfèn hěn yánlì.|Hukum akan mengusut tanggung jawabnya, sanksinya keras.
形势很严峻，要马上处置。|Xíngshì hěn yánjùn, yào mǎshàng chǔzhì.|Situasinya gawat, harus segera ditangani.
专家的检查证实了他的说法。|Zhuānjiā de jiǎnchá zhèngshí le tā de shuōfǎ.|Pemeriksaan ahli membuktikan ucapannya.
这个案例被放进了档案。|Zhège ànlì bèi fàngjìn le dàng'àn.|Kasus ini dimasukkan ke arsip.
做人要遵循基本的准则。|Zuò rén yào zūnxún jīběn de zhǔnzé.|Hidup harus mengikuti norma dasar.
他的正当要求得到了公司的认可。|Tā de zhèngdàng yāoqiú dédào le gōngsī de rènkě.|Tuntutannya yang wajar disetujui perusahaan.
这所学校是正规的，得到了教育协会的认定。|Zhè suǒ xuéxiào shì zhèngguī de, dédào le jiàoyù xiéhuì de rèndìng.|Sekolah ini resmi dan sudah diakui perhimpunan pendidikan.` }
    ],
    dialogs: [
      { title: 'Menandatangani kontrak sewa', lines: `
A|这是租房协议，请您看一下。|Zhè shì zūfáng xiéyì, qǐng nín kàn yíxià.|Ini perjanjian sewa rumah, silakan dibaca.
B|这一条款是什么意思？“不得擅自改变房屋结构。”|Zhè yì tiáokuǎn shì shénme yìsi? "Bù dé shànzì gǎibiàn fángwū jiégòu."|Pasal ini maksudnya apa? “Dilarang mengubah struktur rumah tanpa izin.”
A|就是说，没有房东许可，不能拆墙。|Jiù shì shuō, méiyǒu fángdōng xǔkě, bù néng chāiqiáng.|Artinya, tanpa izin pemilik tidak boleh membongkar dinding.
B|明白了。要是我提前搬走呢？|Míngbai le. Yàoshi wǒ tíqián bānzǒu ne?|Paham. Kalau saya pindah lebih awal?
A|要提前一个月通知，不然押金不退。|Yào tíqián yí ge yuè tōngzhī, bùrán yājīn bú tuì.|Harus memberi tahu sebulan sebelumnya, kalau tidak uang jaminan hangus.
B|好。合同从哪天开始生效？|Hǎo. Hétong cóng nǎ tiān kāishǐ shēngxiào?|Baik. Kontraknya mulai berlaku kapan?
A|从签字那天开始。|Cóng qiān zì nà tiān kāishǐ.|Sejak hari ditandatangani.
B|行，那我签了。|Xíng, nà wǒ qiān le.|Oke, saya tanda tangan.` }
    ],
    reading: { title: '皇帝的马受惊了', id: 'Kuda kaisar terkejut', lines: `
汉文帝的时候，有一位官员叫张释之，专门负责全国的案件。|Hàn Wéndì de shíhou, yǒu yí wèi guānyuán jiào Zhāng Shìzhī, zhuānmén fùzé quán guó de ànjiàn.|Pada masa Kaisar Wen dari Han ada pejabat bernama Zhang Shizhi yang khusus menangani perkara seluruh negeri.
有一天，皇帝坐着马车经过一座桥，突然有一个人从桥下跑出来。马受了惊，差点儿把皇帝摔下来。|Yǒu yì tiān, huángdì zuò zhe mǎchē jīngguò yí zuò qiáo, tūrán yǒu yí ge rén cóng qiáo xià pǎo chūlai. Mǎ shòu le jīng, chàdiǎnr bǎ huángdì shuāi xiàlai.|Suatu hari kaisar melewati jembatan dengan kereta kuda, tiba-tiba seseorang berlari keluar dari bawah jembatan. Kudanya terkejut dan nyaris menjatuhkan kaisar.
那个人马上被抓住，交给张释之审判。他说：“我听说皇帝要来，就躲到桥下。等了很久，以为已经过去了，就出来了，没想到正好碰上。”|Nàge rén mǎshàng bèi zhuāzhù, jiāogěi Zhāng Shìzhī shěnpàn. Tā shuō: "Wǒ tīngshuō huángdì yào lái, jiù duǒdào qiáo xià. Děng le hěn jiǔ, yǐwéi yǐjīng guòqù le, jiù chūlai le, méi xiǎngdào zhènghǎo pèngshang."|Orang itu segera ditangkap dan diserahkan kepada Zhang untuk diadili. Katanya: “Saya dengar kaisar akan lewat, jadi bersembunyi di bawah jembatan. Lama menunggu, saya kira sudah lewat, ternyata malah berpapasan.”
张释之查清楚以后，依据法律，判他交一笔罚款。|Zhāng Shìzhī chá qīngchu yǐhòu, yījù fǎlǜ, pàn tā jiāo yì bǐ fákuǎn.|Setelah memeriksa, Zhang berdasarkan hukum menjatuhkan denda.
皇帝很生气：“他吓了我的马！幸亏这匹马温和，不然我早就受伤了。你竟然只让他交钱？”|Huángdì hěn shēng qì: "Tā xià le wǒ de mǎ! Xìngkuī zhè pǐ mǎ wēnhé, bùrán wǒ zǎojiù shòu shāng le. Nǐ jìngrán zhǐ ràng tā jiāoqián?"|Kaisar marah: “Dia mengagetkan kudaku! Untung kudanya jinak, kalau tidak aku sudah terluka. Kamu cuma menyuruhnya bayar?”
张释之平静地说：“法律是皇帝和天下人共同遵守的。法律这样规定，我就这样判。如果因为您生气就加重，老百姓以后还怎么相信法律呢？”|Zhāng Shìzhī píngjìng de shuō: "Fǎlǜ shì huángdì hé tiān xià rén gòngtóng zūnshǒu de. Fǎlǜ zhèyàng guīdìng, wǒ jiù zhèyàng pàn. Rúguǒ yīnwèi nín shēng qì jiù jiāzhòng, lǎobǎixìng yǐhòu hái zěnme xiāngxìn fǎlǜ ne?"|Zhang menjawab tenang: “Hukum dipatuhi bersama oleh kaisar dan rakyat. Begitu bunyi hukum, begitu putusan saya. Kalau diperberat hanya karena Baginda marah, bagaimana rakyat bisa percaya pada hukum?”
皇帝想了很久，说：“你判得对。”|Huángdì xiǎng le hěn jiǔ, shuō: "Nǐ pàn de duì."|Kaisar berpikir lama lalu berkata: “Putusanmu benar.”`,
      qs: [
        ['那个人为什么躲在桥下？', '听说皇帝要来', '想抢皇帝的东西', '天下雨了', '在桥下钓鱼', 'Teks: 我听说皇帝要来，就躲到桥下.'],
        ['张释之怎么判？', '让他交罚款', '把他送进监狱', '马上释放了他', '打了他一顿', 'Teks: 判他交一笔罚款.'],
        ['皇帝开始时为什么生气？', '觉得判得太轻', '觉得判得太重', '不喜欢张释之', '他的马丢了', 'Teks: 你竟然只让他交钱？'],
        ['张释之认为法律是什么？', '皇帝和所有人都要遵守的', '只给老百姓的', '皇帝可以改变的', '没有用的', 'Teks: 法律是皇帝和天下人共同遵守的.']
      ] },
    note: `<p>Kisah ini dari <b>《史记·张释之冯唐列传》</b> dan sering dikutip dalam pembahasan tentang kesetaraan di depan hukum.</p>
<p><b>正当</b> (sah, wajar) dibaca zhèng<b>dàng</b>; 正当……的时候 (tepat ketika) dibaca zhèng<b>dāng</b>. Kosakata bantu: <b>罚款</b> (fákuǎn) denda, <b>法庭</b> (fǎtíng) ruang sidang, <b>房东</b> (fángdōng) pemilik rumah, <b>押金</b> (yājīn) uang jaminan, <b>官员</b> (guānyuán) pejabat.</p>`
  },
  {
    id: '6-40', title: 'Kejahatan dan penyelidikan', zh: '会抓小偷的钟',
    goals: ['Melapor polisi dan menceritakan kejadian kriminal', 'Menyatakan halangan: 阻拦, 阻挠, 阻碍, 障碍', 'Menyatakan kesadaran: 清醒, 觉悟, 觉醒, 冲动'],
    words: `
歹徒|dǎitú|penjahat|6|🦹
凶手|xiōngshǒu|pembunuh, pelaku|6
贼|zéi|pencuri|6|🥷
盗窃|dàoqiè|mencuri|6
抢劫|qiǎngjié|merampok|6
绑架|bǎngjià|menculik|6
人质|rénzhì|sandera|6
勾结|gōujié|bersekongkol|6
毒品|dúpǐn|narkoba|6|🚫
酗酒|xùjiǔ|mabuk-mabukan|6
嫌疑|xiányí|kecurigaan, status tersangka|6
踪迹|zōngjì|jejak|6|👣
跟踪|gēnzōng|membuntuti|6
跟前|gēnqián|di hadapan, dekat|6
监视|jiānshì|mengawasi diam-diam|6
通缉|tōngjī|mencari buronan|6
报警|bàojǐng|melapor polisi|6|🚨
治安|zhì'ān|keamanan umum|6
陷阱|xiànjǐng|jebakan|6
陷入|xiànrù|terjerumus|6
捆绑|kǔnbǎng|mengikat|6
诱惑|yòuhuò|menggoda; godaan|6
迷惑|míhuo|membingungkan|6
阴谋|yīnmóu|komplotan, rencana jahat|6
包庇|bāobì|melindungi (orang salah)|6
包袱|bāofu|buntalan; beban pikiran|6
性命|xìngmìng|nyawa|6
要命|yàomìng|setengah mati|6
滞留|zhìliú|tertahan|6
冲动|chōngdòng|impulsif; dorongan hati|6
清醒|qīngxǐng|sadar, jernih|6
觉悟|juéwù|kesadaran; sadar|6
觉醒|juéxǐng|bangkit kesadaran|6
阻拦|zǔlán|menghalangi|6
阻挠|zǔnáo|merintangi|6
阻碍|zǔ'ài|menghambat|6
障碍|zhàng'ài|rintangan|6|🚧
操纵|cāozòng|mengendalikan|6
狠心|hěnxīn|tega, kejam|6
受罪|shòuzuì|menderita|6
活该|huógāi|rasakan, salah sendiri|6
无辜|wúgū|tidak bersalah|6
驱逐|qūzhú|mengusir|6
销毁|xiāohuǐ|memusnahkan|6
粉碎|fěnsuì|hancur lebur; menggagalkan|6
分散|fēnsàn|menyebar, mengalihkan|6
缠绕|chánrào|melilit|6
子弹|zǐdàn|peluru|6|🔫
哨|shào|peluit; pos jaga|6
丧失|sàngshī|kehilangan (abstrak)|6`,
    grammar: [
      { t: 'Menghalangi: 阻拦, 阻挠, 阻碍, 障碍', zh: '阻拦 + orang · 阻挠 + usaha · 阻碍 + perkembangan · 克服障碍', p: '',
        ex: `他要去救火，谁也阻拦不了。|Tā yào qù jiù huǒ, shéi yě zǔlán bù liǎo.|Dia mau menolong memadamkan api, tak ada yang bisa menghalangi.
有人暗中阻挠这次调查。|Yǒu rén àn zhōng zǔnáo zhè cì diàochá.|Ada yang diam-diam merintangi penyelidikan ini.
坏习惯会阻碍你的发展。|Huài xíguàn huì zǔ'ài nǐ de fāzhǎn.|Kebiasaan buruk menghambat perkembanganmu.
语言不是交朋友的障碍。|Yǔyán bú shì jiāopéngyǒu de zhàng'ài.|Bahasa bukan rintangan untuk berteman.` },
      { t: 'Sadar: 清醒, 觉悟, 觉醒, 冲动', zh: '头脑清醒 · 一时冲动', p: '',
        ex: `生气的时候别冲动，头脑要清醒。|Shēng qì de shíhou bié chōngdòng, tóunǎo yào qīngxǐng.|Saat marah jangan impulsif, kepala harus jernih.
他终于觉悟了，决定重新做人。|Tā zhōngyú juéwù le, juédìng chóngxīn zuò rén.|Dia akhirnya sadar dan bertekad memulai hidup baru.
人民的觉醒推动了社会进步。|Rénmín de juéxǐng tuī dòng le shèhuì jìnbù.|Bangkitnya kesadaran rakyat mendorong kemajuan.` },
      { t: 'Kejahatan: 盗窃, 抢劫, 绑架, 勾结, 包庇', zh: '因盗窃被捕 · 抢劫银行', p: '',
        ex: `两个歹徒抢劫了银行，还绑架了一名人质。|Liǎng ge dǎitú qiǎngjié le yínháng, hái bǎngjià le yì míng rénzhì.|Dua penjahat merampok bank dan menyandera seorang.
这个贼跟仓库的人勾结，盗窃了很多货物。|Zhège zéi gēn cāngkù de rén gōujié, dàoqiè le hěn duō huòwù.|Pencuri itu bersekongkol dengan orang gudang dan mencuri banyak barang.
包庇罪犯也是犯罪。|Bāobì zuìfàn yě shì fànzuì.|Melindungi penjahat juga kejahatan.
警察粉碎了他们的阴谋。|Jǐngchá fěnsuì le tāmen de yīnmóu.|Polisi menggagalkan rencana jahat mereka.` },
      { t: 'Penyelidikan: 嫌疑, 跟踪, 监视, 踪迹, 通缉', zh: '嫌疑人 · 跟踪调查', p: '',
        ex: `警察跟踪和监视嫌疑人，终于找到了凶手的踪迹。|Jǐngchá gēnzōng hé jiānshì xiányí rén, zhōngyú zhǎodào le xiōngshǒu de zōngjì.|Polisi membuntuti dan mengawasi tersangka, akhirnya menemukan jejak pelaku.
这个人正在被全国通缉。|Zhège rén zhèngzài bèi quán guó tōngjī.|Orang ini sedang dicari di seluruh negeri.` },
      { t: 'Godaan dan akibat: 诱惑, 陷阱, 陷入, 丧失', zh: '经不起诱惑 · 掉进陷阱 · 陷入困境', p: '',
        ex: `他经不起金钱的诱惑，掉进了陷阱。|Tā jīng bu qǐ jīnqián de yòuhuò, diào jìn le xiànjǐng.|Dia tak tahan godaan uang dan jatuh ke jebakan.
酗酒和毒品会让人丧失一切。|Xùjiǔ hé dúpǐn huì ràng rén sàngshī yíqiè.|Mabuk-mabukan dan narkoba membuat orang kehilangan segalanya.
公司陷入了困境。|Gōngsī xiànrù le kùnjìng.|Perusahaan terjerumus dalam kesulitan.
政府公开销毁了查获的毒品。|Zhèngfǔ gōngkāi xiāohuǐ le cháhuò de dúpǐn.|Pemerintah memusnahkan narkoba sitaan di depan umum.` },
      { t: 'Lainnya', zh: '无辜 · 活该 · 受罪 · 要命', p: '',
        ex: `战争中受罪的往往是无辜的老百姓。|Zhànzhēng zhōng shòuzuì de wǎngwǎng shì wúgū de lǎobǎixìng.|Dalam perang yang menderita sering kali rakyat tak bersalah.
他总骗人，现在没人帮他，活该！|Tā zǒng piàn rén, xiànzài méi rén bāng tā, huógāi!|Dia selalu menipu, sekarang tak ada yang menolong, rasakan!
因为大雪，很多旅客滞留在机场。|Yīnwèi dàxuě, hěn duō lǚkè zhìliú zài jīchǎng.|Karena salju lebat, banyak penumpang tertahan di bandara.
子弹从他身边飞过，差点儿丢了性命。|Zǐdàn cóng tā shēnbiān fēi guò, chàdiǎnr diū le xìngmìng.|Peluru melesat di sampingnya, nyawanya nyaris melayang.
歹徒狠心地把人质捆绑在椅子上，绳子缠绕了好几圈。|Dǎitú hěnxīn de bǎ rénzhì kǔnbǎng zài yǐzi shang, shéngzi chánrào le hǎo jǐ quān.|Penjahat dengan kejam mengikat sandera di kursi, talinya dililit berkali-kali.
听到哨声，大家马上分散跑开了。|Tīngdào shàoshēng, dàjiā mǎshàng fēnsàn pǎokāi le.|Mendengar peluit, semua segera berpencar.
他在幕后操纵一切。|Tā zài mùhòu cāozòng yíqiè.|Dia mengendalikan semuanya dari balik layar.
那几个间谍被驱逐出境了。|Nà jǐ ge jiàndié bèi qūzhú chūjìng le.|Beberapa mata-mata itu diusir dari negara.
别被他的外表迷惑了。|Bié bèi tā de wàibiǎo míhuo le.|Jangan terkecoh penampilannya.
放下思想包袱，才能走得更远。|Fàngxià sīxiǎng bāofu, cáinéng zǒu de gèng yuǎn.|Lepaskan beban pikiran barulah bisa melangkah lebih jauh.` }
    ],
    dialogs: [
      { title: 'Melapor polisi', lines: `
A|喂，我要报警！我的包被抢了！|Wéi, wǒ yào bàojǐng! Wǒ de bāo bèi qiǎng le!|Halo, saya mau melapor! Tas saya dirampas!
B|别着急，您在哪儿？受伤了没有？|Bié zháojí, nín zài nǎr? Shòu shāng le méiyǒu?|Tenang, Anda di mana? Terluka?
A|没受伤，就是吓得要命。我在人民路，银行门口。|Méi shòu shāng, jiù shì xià de yàomìng. Wǒ zài Rénmín lù, yínháng ménkǒu.|Tidak, cuma takut setengah mati. Saya di Jalan Renmin, depan bank.
B|看清那个人的样子了吗？|Kànqīng nàge rén de yàngzi le ma?|Terlihat jelas orangnya?
A|高个子，戴着黑帽子。他跑到我跟前，抢了包就跑。|Gāo gèzi, dài zhe hēi màozi. Tā pǎodào wǒ gēnqián, qiǎng le bāo jiù pǎo.|Tinggi, bertopi hitam. Dia lari ke hadapan saya, merampas tas lalu kabur.
B|好，警察五分钟就到。请您在原地等。|Hǎo, jǐngchá wǔ fēnzhōng jiù dào. Qǐng nín zài yuándì děng.|Baik, polisi tiba lima menit lagi. Tunggu di tempat.
A|谢谢！这儿的治安不是一直很好吗？真没想到。|Xièxie! Zhèr de zhì'ān bú shì yìzhí hěn hǎo ma? Zhēn méi xiǎngdào.|Terima kasih! Bukankah di sini biasanya aman? Tak kusangka.` }
    ],
    reading: { title: '会抓小偷的钟', id: 'Lonceng yang bisa menangkap pencuri', lines: `
宋代有一位官员叫陈述古，非常聪明。有一次，一户人家丢了东西，抓来几个有嫌疑的人，可是谁都说：“不是我偷的！”|Sòngdài yǒu yí wèi guānyuán jiào Chén Shùgǔ, fēicháng cōngming. Yǒu yí cì, yí hù rénjia diū le dōngxi, zhuā lái jǐ ge yǒu xiányí de rén, kěshì shéi dōu shuō: "Bú shì wǒ tōu de!"|Pada zaman Song ada pejabat bernama Chen Shugu yang sangat cerdik. Suatu kali sebuah keluarga kehilangan barang dan beberapa tersangka ditangkap, tetapi semua berkata: “Bukan saya yang mencuri!”
没有证据，怎么办呢？陈述古想出了一个办法。|Méiyǒu zhèngjù, zěnme bàn ne? Chén Shùgǔ xiǎngchū le yí ge bànfǎ.|Tak ada bukti, bagaimana? Chen menemukan akal.
他对那几个人说：“庙里有一口神奇的大钟。没偷东西的人摸它，它没有声音；小偷一摸，它就会响。”|Tā duì nà jǐ ge rén shuō: "Miào li yǒu yì kǒu shénqí de dàzhōng. Méi tōu dōngxi de rén mō tā, tā méiyǒu shēngyīn; xiǎotōu yì mō, tā jiù huì xiǎng."|Dia berkata kepada mereka: “Di kuil ada lonceng ajaib. Kalau disentuh orang yang tidak mencuri, ia diam; kalau disentuh pencuri, ia berbunyi.”
他先让人用布把钟围起来，又悄悄地在钟上涂了墨水儿，然后让那几个人一个一个地进去摸钟。|Tā xiān ràng rén yòng bù bǎ zhōng wéi qǐlai, yòu qiāoqiāo de zài zhōng shang tú le mòshuǐr, ránhòu ràng nà jǐ ge rén yí ge yi ge de jìnqu mō zhōng.|Dia menyuruh menutupi lonceng dengan kain dan diam-diam mengolesinya dengan tinta, lalu menyuruh mereka masuk satu per satu menyentuhnya.
大家都出来以后，钟一直没有响。陈述古说：“把手伸出来，给我看看！”|Dàjiā dōu chūlai yǐhòu, zhōng yìzhí méiyǒu xiǎng. Chén Shùgǔ shuō: "Bǎshou shēnchū lái, gěi wǒ kànkan!"|Setelah semua keluar, lonceng tak juga berbunyi. Chen berkata: “Ulurkan tangan kalian, biar kulihat!”
别人的手都是黑的，只有一个人的手干干净净。陈述古指着他说：“小偷就是你！”|Biérén de shǒu dōu shì hēi de, zhǐyǒu yí ge rén de shǒu gāngānjìngjìng. Chén Shùgǔ zhǐ zhe tā shuō: "Xiǎotōu jiù shì nǐ!"|Tangan yang lain hitam semua, hanya satu orang yang tangannya bersih. Chen menunjuknya: “Kamulah pencurinya!”
原来，那个人怕钟响，根本没敢摸。他只好承认东西是自己偷的。|Yuánlái, nàge rén pà zhōng xiǎng, gēnběn méi gǎn mō. Tā zhǐhǎo chéngrèn dōngxi shì zìjǐ tōu de.|Ternyata orang itu takut lonceng berbunyi, jadi sama sekali tak berani menyentuh. Terpaksa dia mengaku.`,
      qs: [
        ['陈述古说那口钟有什么特别？', '小偷一摸就会响', '能告诉人时间', '是金子做的', '谁摸都会响', 'Teks: 小偷一摸，它就会响.'],
        ['他在钟上涂了什么？', '墨水儿', '油', '水', '糖', 'Teks: 又悄悄地在钟上涂了墨水儿.'],
        ['小偷的手为什么是干净的？', '他没敢摸钟', '他洗了手', '他戴了手套', '钟是干净的', 'Teks: 那个人怕钟响，根本没敢摸.'],
        ['陈述古是怎么找到小偷的？', '看谁的手没有黑', '听钟的声音', '问老百姓', '跟踪他们', 'Teks: 只有一个人的手干干净净.']
      ] },
    note: `<p>Kisah ini dicatat Shen Kuo dalam <b>《梦溪笔谈》</b> (abad ke-11). Cerdiknya terletak pada psikologi, bukan pada loncengnya.</p>
<p>Kosakata bantu: <b>庙</b> (miào) kuil, <b>摸</b> (mō) meraba, <b>涂</b> (tú) mengoles, <b>嫌疑人</b> (xiányírén) tersangka, <b>困境</b> (kùnjìng) kesulitan, <b>出境</b> (chū jìng) keluar dari negara.</p>`
  }
);
