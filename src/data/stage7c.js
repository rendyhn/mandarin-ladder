/* Tahap 7, continued (stage7c.js). */
S7.push(
  {
    id: '7-21', title: 'Hewan dan tumbuhan', zh: '七只朱鹮',
    goals: ['Menamai hewan, bunga dan pohon', 'Memakai simbol tumbuhan dan hewan dalam budaya Tiongkok', 'Membaca kisah ibis jambul yang nyaris punah'],
    words: `
百合|bǎihé|bunga bakung|7
柏树|bǎishù|pohon sipres|7
斑点|bāndiǎn|bintik|7
豹|bào|macan tutul|7
碧绿|bìlǜ|hijau zamrud|7
缤纷|bīnfēn|berwarna-warni|7
苍蝇|cāngying|lalat|7
翠绿|cuìlǜ|hijau segar|7
大雁|dàyàn|angsa liar|7
鹅|é|angsa|7
鳄鱼|èyú|buaya|7
芬芳|fēnfāng|harum|7
龟|guī|kura-kura|7
桂花|guìhuā|bunga osmanthus|7
海藻|hǎizǎo|rumput laut|7
荷花|héhuā|teratai|7
花卉|huāhuì|bunga hias|7
槐树|huáishù|pohon akasia Tiongkok|7
结|jiē|berbuah|7
荆棘|jīngjí|semak berduri|7
晶莹|jīngyíng|bening berkilau|7
菊花|júhuā|krisan|7
骏马|jùnmǎ|kuda gagah|7
壳|ké|cangkang|7
恐龙|kǒnglóng|dinosaurus|7
狼|láng|serigala|7
两栖|liǎngqī|amfibi|7
猎犬|lièquǎn|anjing pemburu|7
猎人|lièrén|pemburu|7
柳树|liǔshù|pohon dedalu|7
笼子|lóngzi|kandang|7
芦花|lúhuā|bunga gelagah|7
鹿|lù|rusa|7
卵|luǎn|telur|7
茂密|màomì|lebat|7
玫瑰|méigui|mawar|7
萌发|méngfā|bertunas|7
牡丹|mǔdan|peoni|7
鸟巢|niǎocháo|sarang burung|7
奇花异草|qí huā yì cǎo|tumbuhan langka|7
青蛙|qīngwā|katak|7
鲨鱼|shāyú|hiu|7
树木|shùmù|pepohonan|7
树梢|shùshāo|pucuk pohon|7
树荫|shùyīn|keteduhan pohon|7
树枝|shùzhī|ranting|7
水灵灵|shuǐlínglíng|segar berseri|7
天鹅|tiān'é|angsa putih|7
同类|tónglèi|sesama jenis|7
驮|tuó|mengangkut di punggung|7
蚊子|wénzi|nyamuk|7
仙鹤|xiānhè|bangau|7
猩猩|xīngxing|orang utan|7
凶猛|xiōngměng|buas|7
休眠|xiūmián|hibernasi, dorman|7
驯|xùn|menjinakkan|7
燕子|yànzi|burung layang-layang|7
杨树|yángshù|pohon poplar|7
椰子|yēzi|kelapa|7
野兽|yěshòu|binatang buas|7
鹰|yīng|elang|7
枣|zǎo|kurma Tiongkok|7
绽放|zhànfàng|mekar|7
竹竿|zhúgān|galah bambu|7
爪子|zhuǎzi|cakar|7
自然界|zìránjiè|alam|7`,
    grammar: [
      { t: 'Bunga: 牡丹, 菊花, 荷花, 桂花, 玫瑰, 百合, 花卉, 芬芳, 绽放', zh: '荷花绽放 · 花卉市场', p: 'Peoni melambangkan kemakmuran, teratai kemurnian, krisan keteguhan.',
        ex: `四月，洛阳的牡丹绽放了，游客人山人海。|Sì yuè, Luòyáng de mǔdan zhànfàng le, yóukè rén shān rén hǎi.|Bulan April peoni Luoyang bermekaran, wisatawan membludak.
荷花从泥里长出来，却一点儿也不脏。|Héhuā cóng ní li zhǎngchū lái, què yìdiǎnr yě bú zāng.|Teratai tumbuh dari lumpur, tetapi sama sekali tidak kotor.
秋天有菊花，还有桂花，满城芬芳。|Qiūtiān yǒu júhuā, hái yǒu guìhuā, mǎnchéng fēnfāng.|Musim gugur ada krisan dan osmanthus, seluruh kota harum.
玫瑰代表爱情，百合代表“百年好合”。|Méigui dàibiǎo àiqíng, bǎihé dàibiǎo "bǎi nián hǎo hé".|Mawar melambangkan cinta, bunga lili melambangkan “rukun seratus tahun”.
花卉市场里的花水灵灵的，颜色缤纷。|Huāhuì shìchǎng li de huā shuǐlínglíng de, yánsè bīnfēn.|Bunga di pasar bunga segar berseri dan berwarna-warni.` },
      { t: 'Pohon: 柳树, 杨树, 槐树, 柏树, 树木, 树枝, 树梢, 树荫, 茂密', zh: '茂密的树木 · 树荫下', p: '',
        ex: `河边的柳树发芽了，树枝随风摇摆。|Hébiān de liǔshù fāyá le, shùzhī suífēng yáobǎi.|Pohon dedalu di tepi sungai bertunas, rantingnya melambai tertiup angin.
村口有一棵老槐树，夏天大家坐在树荫下聊天儿。|Cūnkǒu yǒu yì kē lǎohuáishù, xiàtiān dàjiā zuò zài shùyīn xià liáotiānr.|Di mulut desa ada pohon saga tua; musim panas orang duduk mengobrol di bawah naungannya.
杨树长得快，柏树长得慢，但是能活几千年。|Yángshù zhǎng de kuài, bǎishù zhǎng de màn, dànshì néng huó jǐqiān nián.|Pohon poplar tumbuh cepat; cemara tumbuh lambat tetapi bisa hidup ribuan tahun.
茂密的树木里藏着一个鸟巢，在最高的树梢上。|Màomì de shùmù li cáng zhe yí ge niǎocháo, zài zuì gāo de shùshāo shang.|Di antara pohon lebat tersembunyi sarang burung, di pucuk tertinggi.
院子里的枣树结了很多枣。|Yuànzi li de zǎoshù jiē le hěn duō zǎo.|Pohon jujube di halaman berbuah lebat.
海南的椰子又大又甜。|Hǎinán de yēzi yòu dà yòu tián.|Kelapa Hainan besar dan manis.` },
      { t: 'Warna alam: 碧绿, 翠绿, 晶莹, 萌发, 奇花异草, 海藻, 芦花, 荆棘, 竹竿', zh: '碧绿的湖水 · 种子萌发', p: '',
        ex: `雨后，翠绿的叶子上有晶莹的水珠。|Yǔ hòu, cuìlǜ de yèzi shang yǒu jīngyíng de shuǐzhū.|Setelah hujan, di daun hijau zamrud ada butiran air bening.
植物园里有许多奇花异草。|Zhíwùyuán li yǒu xǔduō qí huā yì cǎo.|Di kebun raya banyak bunga dan tanaman langka.
春天，种子在土里萌发。|Chūntiān, zhǒngzi zài tǔ li méngfā.|Musim semi benih berkecambah di dalam tanah.
碧绿的湖边长满了芦苇，风一吹，芦花像雪一样飞。|Bìlǜ de húbiān zhǎngmǎn le lúwěi, fēng yì chuī, lúhuā xiàng xuě yíyàng fēi.|Tepi danau yang hijau penuh gelagah; tertiup angin, bunganya beterbangan seperti salju.
他用一根竹竿拨开荆棘，走出了一条路。|Tā yòng yì gēn zhúgān bōkāi jīngjí, zǒuchū le yì tiáo lù.|Dia menyibak semak berduri dengan sebatang bambu dan membuka jalan.
海藻不但人能吃，也是很多鱼的食物。|Hǎizǎo búdàn rén néng chī, yě shì hěn duō yú de shíwù.|Ganggang laut tak hanya bisa dimakan manusia, juga makanan banyak ikan.` },
      { t: 'Burung: 天鹅, 大雁, 仙鹤, 燕子, 鹰, 鹅, 鸟巢, 同类', zh: '大雁南飞 · 白天鹅', p: '',
        ex: `大雁成群地往南飞，排成“人”字。|Dàyàn chéngqún de wǎng nán fēi, páichéng "rén" zì.|Angsa liar terbang berkelompok ke selatan membentuk huruf “人”.
燕子每年春天回来，在屋檐下做窝。|Yànzi měi nián chūntiān huílai, zài wūyán xià zuò wō.|Burung walet kembali setiap musim semi dan bersarang di bawah atap.
仙鹤在中国代表长寿。|Xiānhè zài Zhōngguó dàibiǎo chángshòu.|Burung jenjang di Tiongkok melambangkan umur panjang.
天鹅和家里的鹅长得有点儿像，不过不是同类。|Tiān'é hé jiā li de é zhǎngde yǒudiǎnr xiàng, búguò bú shì tónglèi.|Angsa liar dan angsa peliharaan agak mirip, tetapi bukan sejenis.
鹰在天上飞，眼睛能看见地上的小老鼠。|Yīng zài tiānshàngfēi, yǎnjing néng kànjiàn dìshang de xiǎo lǎoshǔ.|Elang terbang di langit, matanya bisa melihat tikus kecil di tanah.` },
      { t: 'Binatang buas: 豹, 狼, 鳄鱼, 鲨鱼, 猩猩, 野兽, 凶猛, 猎人, 猎犬, 爪子, 斑点', zh: '凶猛的野兽 · 豹的斑点', p: '',
        ex: `豹身上有斑点，跑得比狼快。|Bào shēnshang yǒu bāndiǎn, pǎo de bǐ láng kuài.|Macan tutul berbintik-bintik dan berlari lebih cepat daripada serigala.
鲨鱼和鳄鱼都很凶猛，不要靠近。|Shāyú hé èyú dōu hěn xiōngměng, bú yào kàojìn.|Hiu dan buaya sama-sama ganas, jangan mendekat.
猎人带着猎犬进山，发现了野兽的脚印。|Lièrén dài zhe lièquǎn jìn shān, fāxiàn le yěshòu de jiǎoyìn.|Pemburu membawa anjingnya ke gunung dan menemukan jejak binatang buas.
猩猩很聪明，会用工具，跟人是近亲。|Xīngxing hěn cōngming, huì yòng gōngjù, gēn rén shì jìnqīn.|Orang utan cerdas, bisa memakai alat, dan berkerabat dekat dengan manusia.
小猫的爪子很尖，别惹它。|Xiǎo māo de zhuǎzi hěn jiān, bié rě tā.|Cakar kucing kecil tajam, jangan diganggu.` },
      { t: 'Hewan lain: 骏马, 驮, 鹿, 龟, 青蛙, 两栖, 壳, 卵, 休眠, 恐龙, 驯, 笼子', zh: '两栖动物 · 驯马', p: '',
        ex: `骏马可以跑得很快，也可以驮东西。|Jùnmǎ kěyǐ pǎo de hěn kuài, yě kěyǐ tuó dōngxi.|Kuda gagah bisa berlari kencang, bisa juga mengangkut barang.
驯马的人要有耐心。|Xùnmǎ de rén yào yǒu nàixīn.|Orang yang menjinakkan kuda harus sabar.
青蛙是两栖动物，冬天要休眠。|Qīngwā shì liǎngqī dòngwù, dōngtiān yào xiūmián.|Katak adalah hewan amfibi dan tidur di musim dingin.
龟背着硬硬的壳，把卵埋在沙子里。|Guī bēi zhe yìngyìng de ké, bǎ luǎn mái zài shāzi li.|Kura-kura menggendong cangkang keras dan mengubur telurnya di pasir.
小鹿被关在笼子里，看起来很可怜。|Xiǎolù bèi guān zài lóngzi li, kàn qǐlai hěn kělián.|Anak rusa dikurung di kandang, tampak kasihan.
恐龙大约在六千六百万年前灭绝了。|Kǒnglóng dàyuē zài liùqiān liùbǎi wàn nián qián mièjué le.|Dinosaurus punah sekitar enam puluh enam juta tahun lalu.
夏天，苍蝇和蚊子真讨厌。|Xiàtiān, cāngying hé wénzi zhēn tǎoyàn.|Musim panas lalat dan nyamuk sungguh menyebalkan.
人也是自然界的一部分。|Rén yě shì zìránjiè de yí bùfen.|Manusia juga bagian dari alam.` }
    ],
    dialogs: [
      { title: 'Di kebun binatang', lines: `
A|爸爸，那只豹为什么一直看着我？|Bàba, nà zhī bào wèishénme yìzhí kàn zhe wǒ?|Ayah, kenapa macan tutul itu terus menatapku?
B|因为它喜欢你。|Yīnwèi tā xǐhuan nǐ.|Karena dia suka kamu.
A|它的爪子好大，还流口水呢。|Tā de zhuǎzi hǎo dà, hái liú kǒushuǐ ne.|Cakarnya besar sekali, dan air liurnya menetes.
B|它非常喜欢你。|Tā fēicháng xǐhuan nǐ.|Dia sangat suka kamu.
A|那我们进去跟它玩儿吧！|Nà wǒmen jìnqu gēn tā wánr ba!|Kalau begitu, ayo masuk bermain dengannya!
B|不行，有的喜欢，隔着笼子最好。|Bù xíng, yǒude xǐhuan, gé zhe lóngzi zuìhǎo.|Jangan. Ada rasa suka yang paling baik dari balik kandang.` }
    ],
    reading: { title: '七只朱鹮', id: 'Tujuh ekor ibis jambul', lines: `
朱鹮是一种美丽的大鸟：羽毛白里带红，脸和脚是红色的。从前，中国、日本、朝鲜半岛都能看见它们。|Zhūhuán shì yì zhǒng měilì de dà niǎo: yǔmáo bái li dài hóng, liǎn hé jiǎo shì hóngsè de. Cóngqián, Zhōngguó, Rìběn, cháoxiān bàndǎo dōu néng kànjiàn tāmen.|Ibis jambul adalah burung besar yang indah: bulunya putih kemerahan, wajah dan kakinya merah. Dulu burung ini terlihat di Tiongkok, Jepang dan Semenanjung Korea.
后来，树木被砍了，农田里用了太多农药，朱鹮越来越少。很多人以为它们已经灭绝了。|Hòulái, shùmù bèi kǎn le, nóngtián li yòng le tài duō nóngyào, zhūhuán yuè lái yuè shǎo. Hěn duō rén yǐwéi tāmen yǐjīng mièjué le.|Kemudian pohon ditebang dan sawah memakai terlalu banyak pestisida, ibis pun makin sedikit. Banyak orang mengira mereka sudah punah.
从一九七八年开始，动物学家刘荫增带着几个人到处寻找。他们走了十几个省，行程五万多公里，每到一个村子就拿出照片问：“你见过这种鸟吗？”|Cóng yī jiǔ qī bā nián kāishǐ, dòngwùxué jiā Liú Yìnzēng dài zhe jǐ ge rén dàochù xúnzhǎo. Tāmen zǒu le shíjǐ ge shěng, xíngchéng wǔwàn duō gōnglǐ, měi dào yí ge cūnzi jiù náchū zhàopiàn wèn: "Nǐ jiàn guo zhè zhǒng niǎo ma?"|Mulai tahun 1978 ahli zoologi Liu Yinzeng dan beberapa orang mencari ke mana-mana. Mereka menjelajahi belasan provinsi, lebih dari lima puluh ribu kilometer, dan di setiap desa menunjukkan foto: “Pernah lihat burung ini?”
一九八一年五月，在陕西洋县的山里，他们终于看到了七只朱鹮。这是当时世界上最后的一群野生朱鹮。|Yī jiǔ bā yī nián wǔyuè, zài Shǎnxī Yáng Xiàn de shān li, tāmen zhōngyú kàndào le qī zhī zhūhuán. Zhè shì dāngshí shìjiè shang zuìhòu de yì qún yěshēng zhūhuán.|Mei 1981, di pegunungan Yangxian, Shaanxi, akhirnya mereka melihat tujuh ekor ibis. Itulah kelompok liar terakhir di dunia saat itu.
从那天起，当地不许打猎，不许砍树，也不许在稻田里用农药。有人日夜守在树下，保护鸟巢。|Cóng nà tiān qǐ, dāngdì bù xǔ dǎliè, bù xǔ kǎnshù, yě bù xǔ zài dàotián li yòng nóngyào. Yǒu rén rìyè shǒu zài shùxià, bǎohù niǎocháo.|Sejak hari itu di sana dilarang berburu, menebang pohon dan memakai pestisida di sawah. Ada yang berjaga siang malam di bawah pohon melindungi sarangnya.
农民的收成少了，但是他们说：“鸟能活的地方，人才能活得好。”|Nóngmín de shōuchéng shǎo le, dànshì tāmen shuō: "Niǎo néng huó de dìfang, réncái néng huó de hǎo."|Panen petani berkurang, tetapi kata mereka: “Di tempat burung bisa hidup, barulah manusia bisa hidup baik.”
四十多年过去了，七只变成了一万多只。傍晚，它们成群飞回洋县，落在村边的树上。|Sìshí duō nián guòqù le, qī zhī biànchéng le yíwàn duō zhī. Bàngwǎn, tāmen chéngqún fēi huí Yáng Xiàn, luò zài cūnbiān de shùshàng.|Lebih dari empat puluh tahun berlalu, tujuh ekor menjadi lebih dari sepuluh ribu. Sore hari mereka terbang berkelompok kembali ke Yangxian dan hinggap di pohon tepi desa.`,
      qs: [
        ['朱鹮为什么越来越少？', '树木被砍，农药太多', '天气太冷', '被关在笼子里', '飞到别的国家去了', 'Teks: 树木被砍了，农田里用了太多农药，朱鹮越来越少。'],
        ['刘荫增他们是怎么找的？', '走到各地，拿照片问人', '在报纸上写文章', '坐在家里等电话', '请猎人帮忙打鸟', 'Teks: 每到一个村子就拿出照片问'],
        ['一九八一年他们看到了几只？', '七只', '一万只', '十几只', '一只也没有', 'Teks: 他们终于看到了七只朱鹮。'],
        ['当地人为了保护朱鹮做了什么？', '不打猎，不用农药', '把鸟都关起来', '搬到城里去住', '把树都砍了', 'Teks: 当地不许打猎，不许砍树，也不许在稻田里用农药。']
      ] },
    note: `<p>Jumlah ibis jambul di dunia menurut data Shaanxi melewati 12.000 ekor pada akhir 2025. Perkataan petani di bacaan ini adalah karangan yang meringkas gagasan perlindungan setempat, bukan kutipan nyata.</p>
<p>Kosakata bantu: <b>芽</b> (yá) tunas, <b>芦苇</b> (lúwěi) gelagah, <b>屋檐</b> (wūyán) tepi atap, <b>窝</b> (wō) sarang, <b>长寿</b> (chángshòu) umur panjang, <b>灭绝</b> (mièjué) punah, <b>砍</b> (kǎn) menebang, <b>农药</b> (nóngyào) pestisida, <b>打猎</b> (dǎ liè) berburu.</p>
<p>Kata dari pelajaran berikutnya: <b>许</b> (xǔ) mengizinkan.</p>`
  },
  {
    id: '7-22', title: 'Desa dan pertanian', zh: '云上的梯田',
    goals: ['Membicarakan pekerjaan di ladang dan peternakan', 'Memakai kata alat dan gerak bertani: 刨, 铲, 栽, 灌', 'Membaca tentang sawah terasering suku Hani'],
    words: `
边远|biānyuǎn|terpencil di perbatasan|7
采|cǎi|memetik|7
铲|chǎn|menyekop|7
铲子|chǎnzi|sekop|7
纯朴|chúnpǔ|polos, bersahaja|7
大棚|dàpéng|rumah kaca plastik|7
担|dān|memikul|7
担子|dànzi|pikulan, beban|7
稻草|dàocǎo|jerami|7
肥料|féiliào|pupuk|7
粪|fèn|pupuk kandang|7
扶持|fúchí|membantu, menopang|7
公顷|gōngqǐng|hektare|7
灌|guàn|mengairi, mengisi|7
果园|guǒyuán|kebun buah|7
害虫|hàichóng|hama|7
禾苗|hémiáo|bibit padi|7
合作社|hézuòshè|koperasi|7
荒|huāng|gersang|7
家禽|jiāqín|unggas|7
节气|jiéqì|musim matahari (24)|7
开垦|kāikěn|membuka lahan|7
老汉|lǎohàn|lelaki tua|7
苗|miáo|bibit|7
亩|mǔ|mu (±667 m²)|7
牧场|mùchǎng|padang gembala|7
牧民|mùmín|penggembala|7
泥土|nítǔ|tanah|7
农场|nóngchǎng|pertanian besar|7
农民工|nóngmíngōng|buruh asal desa|7
农作物|nóngzuòwù|tanaman pangan|7
刨|páo|menggali|7
偏远|piānyuǎn|terpencil|7
水稻|shuǐdào|padi|7
饲料|sìliào|pakan|7
土生土长|tǔ shēng tǔ zhǎng|asli kelahiran setempat|7
屯|tún|menimbun, desa|7
温室|wēnshì|rumah kaca|7
下乡|xiàxiāng|pergi ke desa|7
乡亲|xiāngqīn|orang sekampung|7
乡下|xiāngxia|desa|7
小路|xiǎolù|jalan setapak|7
芽|yá|tunas|7
养殖|yǎngzhí|membudidayakan|7
窑|yáo|tungku pembakaran|7
有机|yǒujī|organik|7
栽|zāi|menanam|7
扎根|zhāgēn|berakar|7
致富|zhìfù|menjadi makmur|7
庄园|zhuāngyuán|tanah milik besar|7
作物|zuòwù|tanaman budi daya|7`,
    grammar: [
      { t: 'Desa: 乡下, 乡亲, 下乡, 纯朴, 土生土长, 边远, 偏远, 小路, 屯', zh: '回乡下 · 纯朴的乡亲', p: '',
        ex: `他是土生土长的农村人，乡亲们都很纯朴。|Tā shì tǔ shēng tǔ zhǎng de nóngcūn rén, xiāngqīnmen dōu hěn chúnpǔ.|Dia lahir dan besar di desa, warga sekampungnya polos dan tulus.
医生们下乡，给偏远山村的老人看病。|Yīshēngmen xiàxiāng, gěi piānyuǎn shāncūn de lǎorén kàn bìng.|Para dokter turun ke desa memeriksa orang tua di desa gunung terpencil.
边远地区的孩子要走两个小时的小路去上学。|Biānyuǎn dìqū de háizi yào zǒu liǎng ge xiǎoshí de xiǎolù qù shàngxué.|Anak-anak di daerah perbatasan berjalan dua jam lewat jalan setapak ke sekolah.
在东北，很多村子的名字叫“屯”。|Zài Dōngběi, hěn duō cūnzi de míngzi jiào "tún".|Di Timur Laut banyak desa namanya memakai “屯”.
奶奶在乡下住惯了，不愿意进城。|Nǎinai zài xiāngxia zhùguàn le, bú yuànyì jìnchéng.|Nenek terbiasa tinggal di desa, tak mau ke kota.` },
      { t: 'Mengolah tanah: 开垦, 荒, 刨, 铲, 铲子, 泥土, 肥料, 粪, 亩, 公顷', zh: '开垦荒地 · 一亩地', p: '',
        ex: `他们在荒山上开垦出十公顷土地。|Tāmen zài huāngshān shang kāikěn chū shí gōngqǐng tǔdì.|Mereka membuka sepuluh hektare lahan di gunung gersang.
老张用铲子铲土，儿子在旁边刨坑。|Lǎo Zhāng yòng chǎnzi chǎntǔ, érzi zài pángbiān páokēng.|Lao Zhang menyekop tanah, anaknya menggali lubang di sampingnya.
从前没有化学肥料，农民把猪粪撒在地里。|Cóngqián méiyǒu huàxué féiliào, nóngmín bǎ zhūfèn sǎ zài dìli.|Dulu tak ada pupuk kimia, petani menabur kotoran babi di ladang.
两亩地看起来不大，一个人种可不轻松。|Liǎng mǔ dì kàn qǐlai bú dà, yí ge rén zhǒng kě bù qīngsōng.|Dua mu tanah tampak tak luas, tetapi tak ringan digarap sendirian.
雨后的泥土有一股特别的味道。|Yǔ hòu de nítǔ yǒu yì gǔ tèbié de wèidào.|Tanah sehabis hujan punya bau khas.` },
      { t: 'Menanam: 苗, 禾苗, 栽, 芽, 灌, 水稻, 稻草, 农作物, 作物, 节气', zh: '栽树苗 · 灌田', p: '',
        ex: `春天栽树苗，夏天就能看见新芽了。|Chūntiān zāi shùmiáo, xiàtiān jiù néng kànjiàn xīn yá le.|Musim semi menanam bibit pohon, musim panas sudah terlihat tunas baru.
二十四节气告诉农民什么时候种地。|Èrshísì jiéqì gàosu nóngmín shénme shíhou zhòngdì.|Dua puluh empat musim surya memberi tahu petani kapan bertanam.
水稻是南方最重要的农作物。|Shuǐdào shì nánfāng zuì zhòngyào de nóngzuòwù.|Padi adalah tanaman pangan terpenting di selatan.
天太旱了，不灌水，禾苗就活不了。|Tiān tài hàn le, bú guànshuǐ, hémiáo jiù huó bu liǎo.|Terlalu kering; tanpa diairi, bibit padi tak akan hidup.
收割以后，稻草可以喂牛，也可以盖屋顶。|Shōugē yǐhòu, dàocǎo kěyǐ wéi niú, yě kěyǐ gài wūdǐng.|Setelah panen jeraminya bisa untuk pakan sapi, bisa juga untuk atap.
同一块地年年种一种作物，土会变差。|Tóngyī kuài dì niánnián zhòng yi zhǒng zuòwù, tǔ huì biàn chà.|Bila satu petak tiap tahun ditanami satu jenis tanaman saja, tanahnya memburuk.` },
      { t: 'Rumah kaca dan organik: 大棚, 温室, 有机, 害虫, 果园, 采, 农场, 庄园', zh: '有机蔬菜 · 去果园采苹果', p: '',
        ex: `有了温室大棚，冬天也能吃到新鲜蔬菜。|Yǒu le wēnshì dàpéng, dōngtiān yě néng chīdào xīnxiān shūcài.|Dengan rumah kaca, di musim dingin pun bisa makan sayur segar.
这个农场种的是有机蔬菜，不用农药。|Zhège nóngchǎng zhǒng de shì yǒujī shūcài, búyòng nóngyào.|Pertanian ini menanam sayur organik tanpa pestisida.
有的虫子是害虫，有的却帮人吃害虫。|Yǒude chóngzi shì hàichóng, yǒude què bāng rén chī hàichóng.|Ada serangga yang hama, ada yang justru membantu memakan hama.
秋天，我们去果园采苹果，采多少吃多少。|Qiūtiān, wǒmen qù guǒyuán cǎi píngguǒ, cǎi duōshao chī duōshao.|Musim gugur kami ke kebun memetik apel, sepetik semakan.
法国的葡萄庄园也接待游客。|Fǎguó de pútao zhuāngyuán yě jiēdài yóukè.|Perkebunan anggur Prancis juga menerima wisatawan.` },
      { t: 'Ternak: 养殖, 家禽, 饲料, 牧民, 牧场', zh: '养殖业 · 天然牧场', p: '',
        ex: `他家养殖家禽，有鸡、鸭和鹅。|Tā jiā yǎngzhí jiāqín, yǒu jī, yā hé é.|Keluarganya beternak unggas: ayam, bebek dan angsa.
饲料涨价了，养猪不赚钱了。|Sìliào zhǎngjià le, yǎngzhū bú zhuàn qián le.|Harga pakan naik, beternak babi tak lagi untung.
牧民骑着马，在辽阔的牧场上放羊。|Mùmín qí zhe mǎ, zài liáokuò de mùchǎng shang fàng yáng.|Gembala menunggang kuda menggembalakan domba di padang rumput luas.` },
      { t: 'Pekerja: 老汉, 担, 担子, 农民工, 扶持, 合作社, 致富, 扎根', zh: '农民工进城 · 勤劳致富', p: '',
        ex: `老汉担着一担子菜，走了十里路去卖。|Lǎohàn dān zhe yí dànzi cài, zǒu le shí li lù qù mài.|Lelaki tua itu memikul sayur, berjalan sepuluh li untuk menjualnya.
农民工在城里盖楼，挣的钱寄回老家。|Nóngmíngōng zài chéng li gài lóu, zhèng de qián jì huílǎojiā.|Pekerja migran membangun gedung di kota dan mengirim uangnya ke kampung.
大家成立了合作社，一起卖水果，慢慢致富了。|Dàjiā chénglì le hézuòshè, yìqǐ mài shuǐguǒ, mànmàn zhìfù le.|Mereka mendirikan koperasi, menjual buah bersama, dan lambat laun makmur.
政府扶持小农户，还派来了技术员。|Zhèngfǔ fúchí xiǎo nónghù, hái pài lái le jìshùyuán.|Pemerintah membantu petani kecil dan mengirim tenaga teknik.
大学毕业以后，她选择在农村扎根，教孩子们读书。|Dàxué bì yè yǐhòu, tā xuǎnzé zài nóngcūn zhāgēn, jiāo háizimen dú shū.|Setelah lulus kuliah dia memilih menetap di desa dan mengajar anak-anak.
这里以前有个烧瓷器的窑，现在成了博物馆。|Zhèlǐ yǐqián yǒu ge shāo cíqì de yáo, xiànzài chéng le bówùguǎn.|Di sini dulu ada tungku pembakaran keramik, kini jadi museum.` }
    ],
    dialogs: [
      { title: 'Sayur organik', lines: `
A|老板，这菜是有机的吗？|Lǎobǎn, zhè cài shì yǒujī de ma?|Pak, sayur ini organik?
B|当然！你看，叶子上都是洞。|Dāngrán! Nǐ kàn, yèzi shang dōu shì dòng.|Tentu! Lihat, daunnya berlubang-lubang.
A|有洞就是有机？|Yǒu dòng jiù shì yǒujī?|Kalau berlubang berarti organik?
B|害虫都吃了，说明没有农药。|Hàichóng dōu chī le, shuōmíng méiyǒu nóngyào.|Hama saja memakannya, artinya tanpa pestisida.
A|那请给我便宜一点儿。|Nà qǐng gěi wǒ piányi yìdiǎnr.|Kalau begitu, tolong kasih murah sedikit.
B|为什么？|Wèishénme?|Kenapa?
A|因为一半已经被它们买走了。|Yīnwèi yíbàn yǐjīng bèi tāmen mǎizǒu le.|Karena separuhnya sudah mereka beli.` }
    ],
    reading: { title: '云上的梯田', id: 'Terasering di atas awan', lines: `
在云南的红河南岸，山又高又陡，一千三百多年前，哈尼族人却在这里种出了水稻。|Zài Yúnnán de Hóng Hé nán'àn, shān yòu gāo yòu dǒu, yìqiān sānbǎi duō nián qián, Hānízú rén què zài zhèlǐ zhǒng chū le shuǐdào.|Di selatan Sungai Merah, Yunnan, gunungnya tinggi dan curam, namun lebih dari seribu tiga ratus tahun lalu orang Hani sudah menanam padi di sini.
他们沿着山坡开垦出一层一层的田，最多的地方有三千多层，从山脚一直通到云里，好像天梯。|Tāmen yán zhe shānpō kāikěn chū yì céng yi céng de tián, zuì duō de dìfang yǒu sānqiān duō céng, cóng shānjiǎo yì zhítōng dào yún li, hǎoxiàng tiāntī.|Mereka membuka petak bertingkat-tingkat di lereng; di tempat terbanyak ada lebih dari tiga ribu tingkat, dari kaki gunung sampai ke awan bagai tangga ke langit.
山这么高，水从哪里来？哈尼人的回答是森林。他们说：“有林才有水，有水才有田，有田才有人。”|Shān zhème gāo, shuǐ cóng nǎ lǐ lái? Hāní rén de huídá shì sēnlín. Tāmen shuō: "Yǒu Lín cái yǒu shuǐ, yǒu shuǐ cái yǒu tián, yǒu tián cái yǒu rén."|Gunung setinggi ini, dari mana airnya? Jawaban orang Hani: hutan. Kata mereka: “Ada hutan baru ada air, ada air baru ada sawah, ada sawah baru ada manusia.”
所以，山顶的树不能砍，村子建在山腰，梯田在村子下面，水从上往下流，每一家都能用到。|Suǒyǐ, shāndǐng de shù bù néng kǎn, cūnzi jiàn zài shānyāo, tītián zài cūnzi xiàmiàn, shuǐ cóng shàng wǎng xià liú, měi yì jiā dōu néng yòng dào.|Karena itu pohon di puncak tak boleh ditebang, desa dibangun di pinggang gunung, sawah di bawah desa, air mengalir dari atas ke bawah, setiap keluarga kebagian.
怎么分水才公平？他们把一根木头放在水沟里，上面刻着宽窄不同的口子。谁家的田多，口子就宽；谁家的田少，口子就窄。|Zěnme fēnshuǐ cái gōngpíng? Tāmen bǎ yì gēn mùtou fàng zài shuǐgōu li, shàngmiàn kè zhe kuānzhǎi bù tóng de kǒuzi. Shéi jiā de tián duō, kǒuzi jiù kuān; shéi jiā de tián shǎo, kǒuzi jiù zhǎi.|Bagaimana membagi air dengan adil? Mereka menaruh balok kayu di saluran air, dengan celah-celah yang berbeda lebarnya. Yang sawahnya banyak celahnya lebar, yang sedikit celahnya sempit.
这块木头不会说话，大家却都听它的，很少为水吵架。|Zhè kuài mùtou bú huì shuō huà, dàjiā què dōu tīng tā de, hěn shǎo wèi shuǐ chǎo jià.|Balok ini tak bisa bicara, tetapi semua menurutinya, jarang ada pertengkaran soal air.
二〇一三年，哈尼梯田成为世界文化遗产。可是，年轻人进城打工，谁来种田成了新的问题。|Èr líng yī sān nián, hāní tītián chéngwéi shìjiè wénhuà yíchǎn. Kěshì, niánqīng rén jìnchéng dǎ gōng, shéi lái zhòngtián chéng le xīn de wèntí.|Tahun 2013 terasering Hani menjadi warisan budaya dunia. Namun kaum muda bekerja di kota, dan siapa yang akan menggarap sawah menjadi persoalan baru.
现在，有的人回到家乡，在田里养鱼、养鸭，还开了客栈。他们说：“风景要有人种，才是活的。”|Xiànzài, yǒude rén huídào jiāxiāng, zài tián li yǎng yú, yǎngyā, hái kāi le kèzhàn. Tāmen shuō: "Fēngjǐng yào yǒu rén zhǒng, cái shì huó de."|Kini ada yang pulang kampung, memelihara ikan dan bebek di sawah, bahkan membuka penginapan. Kata mereka: “Pemandangan harus ada yang menanaminya, barulah hidup.”`,
      qs: [
        ['哈尼人的水从哪里来？', '森林', '海里', '地下的机器', '城里', 'Teks: 哈尼人的回答是森林。'],
        ['村子建在哪里？', '山腰', '山顶', '云里', '河里', 'Teks: 村子建在山腰，梯田在村子下面'],
        ['木头上的口子有什么用？', '公平地分水', '养鱼', '做桥', '写名字', 'Teks: 谁家的田多，口子就宽；谁家的田少，口子就窄。'],
        ['现在有什么新问题？', '年轻人进城，没有人种田', '水太多了', '山太高了', '鱼太贵了', 'Teks: 年轻人进城打工，谁来种田成了新的问题。']
      ] },
    note: `<p>Sawah terasering Hani di Honghe masuk daftar Warisan Dunia UNESCO tahun 2013. Cara membagi air dengan balok berlekuk disebut <b>木刻分水</b> (mùkè fēn shuǐ). Perkataan terakhir adalah ringkasan penulis.</p>
<p>Kosakata bantu: <b>坑</b> (kēng) lubang, <b>撒</b> (sǎ) menabur, <b>收割</b> (shōugē) memanen, <b>梯田</b> (tītián) sawah terasering, <b>山坡</b> (shānpō) lereng, <b>山腰</b> (shānyāo) pinggang gunung, <b>水沟</b> (shuǐgōu) saluran air, <b>刻</b> (kè) memahat, <b>客栈</b> (kèzhàn) penginapan.</p>
<p>Kata dari pelajaran berikutnya: <b>瓷器</b> (cíqì) porselen.</p>`
  },
  {
    id: '7-23', title: 'Energi, lingkungan, dan sains', zh: '寻找“天眼”的家',
    goals: ['Membicarakan energi, polusi dan penghematan', 'Menjelaskan gejala fisika sederhana', 'Membaca kisah Nan Rendong dan teleskop FAST'],
    words: `
坝|bà|bendungan|7
变异|biànyì|mutasi|7
超标|chāobiāo|melebihi ambang|7
低碳|dītàn|rendah karbon|7
堤|dī|tanggul|7
地下水|dìxiàshuǐ|air tanah|7
电网|diànwǎng|jaringan listrik|7
丢弃|diūqì|membuang|7
发电机|fādiànjī|generator|7
发光|fāguāng|bercahaya|7
废|fèi|limbah, membuang|7
废品|fèipǐn|barang rongsok|7
废物|fèiwù|sampah|7
焚烧|fénshāo|membakar|7
浮力|fúlì|gaya apung|7
复合|fùhé|gabungan, komposit|7
高新技术|gāo xīn jì shù|teknologi tinggi|7
高压|gāoyā|tekanan/tegangan tinggi|7
功率|gōnglǜ|daya|7
供暖|gōngnuǎn|pemanasan|7
观测|guāncè|mengamati|7
惯性|guànxìng|inersia|7
轨迹|guǐjì|lintasan|7
航天员|hángtiānyuán|astronaut|7
耗|hào|memakan (daya, waktu)|7
核|hé|nuklir, inti|7
核电站|hédiànzhàn|PLTN|7
核能|hénéng|energi nuklir|7
火花|huǒhuā|percikan api|7
激光|jīguāng|laser|7
节水|jiéshuǐ|hemat air|7
净化|jìnghuà|menjernihkan|7
静止|jìngzhǐ|diam|7
绝缘|juéyuán|terisolasi listrik|7
克隆|kèlóng|kloning|7
灭绝|mièjué|punah|7
能耗|nénghào|konsumsi energi|7
胚胎|pēitāi|embrio|7
气泡|qìpào|gelembung|7
前沿|qiányán|garis depan ilmu|7
去除|qùchú|menghilangkan|7
人造|rénzào|buatan|7
时空|shíkōng|ruang waktu|7
水源|shuǐyuán|sumber air|7
炭|tàn|arang|7
探|tàn|menjelajah, meraba|7
碳|tàn|karbon|7
天平|tiānpíng|neraca|7
停电|tíngdiàn|mati listrik|7
同步|tóngbù|serempak|7
投射|tóushè|memproyeksikan|7
外星人|wàixīngrén|makhluk luar angkasa|7
旺|wàng|menyala besar, ramai|7
旺盛|wàngshèng|subur, berlimpah|7
望远镜|wàngyuǎnjìng|teleskop|7
微弱|wēiruò|lemah|7
尾气|wěiqì|gas buang|7
温度计|wēndùjì|termometer|7
污秽|wūhuì|kotor|7
物体|wùtǐ|benda|7
细微|xìwēi|halus sekali|7
下坠|xiàzhuì|jatuh|7
消|xiāo|hilang|7
效应|xiàoyìng|efek|7
泄|xiè|keluar, bocor|7
泄漏|xièlòu|kebocoran|7
星座|xīngzuò|rasi bintang|7
演示|yǎnshì|mendemonstrasikan|7
验|yàn|menguji|7
氧|yǎng|oksigen|7
饮水|yǐnshuǐ|minum air|7
饮用水|yǐnyòngshuǐ|air minum|7
荧光|yíngguāng|fluoresens|7
源头|yuántóu|hulu, sumber|7
源源不断|yuán yuán bú duàn|tak henti mengalir|7
陨石|yǔnshí|meteorit|7
噪声|zàoshēng|kebisingan|7
闸|zhá|pintu air, rem|7
折射|zhéshè|pembiasan|7
真空|zhēnkōng|hampa udara|7`,
    grammar: [
      { t: 'Energi: 核能, 核, 核电站, 发电机, 功率, 电网, 供暖, 停电, 坝', zh: '核电站 · 集中供暖', p: '',
        ex: `核电站用核能发电，不会产生很多废气。|Hédiànzhàn yòng hénéng fādiàn, bú huì chǎnshēng hěn duō fèiqì.|PLTN membangkitkan listrik dengan tenaga nuklir tanpa banyak gas buang.
核电安全，核废物却要小心处理。|Hédiàn ānquán, hé fèiwù què yào xiǎoxīn chǔlǐ.|Listrik nuklir aman, tetapi limbah nuklirnya harus ditangani hati-hati.
三峡大坝的发电机把水的力量变成电。|Sānxiá dàbà de fādiànjī bǎ shuǐ de lìliàng biànchéng diàn.|Generator di Bendungan Tiga Ngarai mengubah tenaga air menjadi listrik.
电网出了问题，全城停电两个小时。|Diànwǎng chū le wèntí, quán chéng tíngdiàn liǎng ge xiǎoshí.|Jaringan listrik bermasalah, seluruh kota padam dua jam.
这台机器功率大，很耗电。|Zhè tái jīqì gōnglǜ dà, hěn hàodiàn.|Daya mesin ini besar, boros listrik.
北方冬天集中供暖，屋里很暖和。|Běifāng dōngtiān jízhōng gōngnuǎn, wū li hěn nuǎnhuo.|Di utara musim dingin ada pemanas terpusat, di dalam rumah hangat.` },
      { t: 'Lingkungan: 低碳, 碳, 节水, 能耗, 废品, 废, 丢弃, 尾气, 噪声, 超标', zh: '低碳生活 · 噪声超标', p: '',
        ex: `少开车、多走路，就是低碳生活。|Shǎo kāi chē, duō zǒulù, jiù shì dītàn shēnghuó.|Kurangi mengemudi, perbanyak jalan kaki, itulah hidup rendah karbon.
汽车尾气和工厂的废水都会污染环境。|Qìchē wěiqì hé gōngchǎng de fèishuǐ dūhuì wūrǎn huánjìng.|Gas buang mobil dan air limbah pabrik sama-sama mencemari lingkungan.
噪声超标，附近的居民睡不着觉。|Zàoshēng chāobiāo, fùjìn de jūmín shuì bu zháo jiào.|Kebisingan melebihi batas, warga sekitar tak bisa tidur.
不要随便丢弃电池，可以卖给收废品的人。|Bú yào suíbiàn diūqì diànchí, kěyǐ mài gěi shōu fèipǐn de rén.|Jangan membuang baterai sembarangan, bisa dijual ke pengumpul barang bekas.
新机器节水又省电，能耗降低了一半。|Xīn jīqì jiéshuǐ yòu shěngdiàn, nénghào jiàngdī le yíbàn.|Mesin baru hemat air dan listrik, konsumsi energinya turun separuh.
煤、石油里都有大量的碳。|Méi, shíyóu li dōu yǒu dàliàng de tàn.|Batu bara dan minyak bumi mengandung banyak karbon.` },
      { t: 'Air: 饮水, 饮用水, 地下水, 水源, 源头, 净化, 去除, 污秽, 堤, 闸, 泄', zh: '保护水源 · 净化污水', p: '',
        ex: `饮用水要先净化，去除有害物质。|Yǐnyòngshuǐ yào xiān jìnghuà, qùchú yǒuhài wùzhì.|Air minum harus dimurnikan dulu untuk menghilangkan zat berbahaya.
村里没有自来水，靠地下水解决饮水问题。|Cūn li méiyǒu zìlái shuǐ, kào dìxiàshuǐ jiějué yǐnshuǐ wèntí.|Desa itu tak punya air ledeng, kebutuhan air minum dipenuhi dari air tanah.
科学家走了三个月，终于到达黄河的源头。|Kēxuéjiā zǒu le sān ge yuè, zhōngyú dàodá Huáng Hé de yuántóu.|Ilmuwan berjalan tiga bulan, akhirnya tiba di hulu Sungai Kuning.
保护水源，不能把污秽的东西倒进河里。|Bǎohù shuǐyuán, bù néng bǎ wūhuì de dōngxi dàojìn hé li.|Lindungi sumber air, jangan membuang kotoran ke sungai.
水太大了，工人打开闸门泄洪，保住了河堤。|Shuǐ tài dà le, gōngrén dǎkāi zhámén xièhóng, bǎozhù le hédī.|Air terlalu besar, pekerja membuka pintu air dan menyelamatkan tanggul.` },
      { t: 'Fisika: 惯性, 浮力, 折射, 物体, 静止, 下坠, 绝缘, 高压, 真空', zh: '物体的惯性 · 光的折射', p: '',
        ex: `车突然停下，人往前倒，这是惯性。|Chē tūrán tíngxià, rén wǎng qián dào, zhè shì guànxìng.|Mobil mendadak berhenti, badan terdorong ke depan, itulah kelembaman.
物体在水里变轻，是因为有浮力。|Wùtǐ zài shuǐ li biànqīng, shì yīnwèi yǒu fúlì.|Benda terasa lebih ringan di air karena ada gaya apung.
筷子放进水里好像断了，这叫光的折射。|Kuàizi fàngjìn shuǐ li hǎoxiàng duàn le, zhè jiào guāng de zhéshè.|Sumpit di dalam air tampak patah, ini disebut pembiasan cahaya.
苹果下坠，月亮却不掉下来，牛顿想了很久。|Píngguǒ xiàzhuì, yuèliang què bú diào xiàlai, Niúdùn xiǎng le hěn jiǔ.|Apel jatuh, bulan tidak; Newton lama memikirkannya.
高压电很危险，手套必须是绝缘的。|Gāoyādiàn hěn wēixiǎn, shǒutào bìxū shì juéyuán de.|Listrik tegangan tinggi berbahaya, sarung tangan harus bersifat isolator.
在真空里，声音传不出去。|Zài zhēnkōng li, shēngyīn chuán bù chūqu.|Di ruang hampa suara tak bisa merambat.
看起来静止的山，其实也在慢慢移动。|Kàn qǐlai jìngzhǐ de shān, qíshí yě zài mànmàn yídòng.|Gunung yang tampak diam sebenarnya juga bergerak perlahan.` },
      { t: 'Kimia dan alat: 氧, 炭, 气泡, 火花, 激光, 荧光, 复合, 温度计, 泄漏, 焚烧, 演示, 验', zh: '水里的气泡 · 燃气泄漏', p: '',
        ex: `木炭烧起来需要氧。|Mùtàn shāo qǐlai xūyào yǎng.|Arang perlu oksigen untuk terbakar.
老师用激光笔演示了光的反射。|Lǎoshī yòng jīguāng bǐ yǎnshì le guāng de fǎnshè.|Guru memperagakan pantulan cahaya dengan pena laser.
燃气泄漏的时候，一点儿火花都可能引起爆炸。|Ránqì xièlòu de shíhou, yìdiǎnr huǒhuā dōu kěnéng yǐnqǐ bàozhà.|Saat gas bocor, percikan api sekecil apa pun bisa memicu ledakan.
水开了，冒出很多气泡，温度计上是一百度。|Shuǐ kāi le, màochū hěn duō qìpào, wēndùjì shang shì yìbǎi dù.|Air mendidih, banyak gelembung muncul, termometer menunjukkan seratus derajat.
验钞机用荧光检查钱的真假。|Yànchāojī yòng yíngguāng jiǎnchá qián de zhēnjiǎ.|Alat pemeriksa uang memakai cahaya fluoresen untuk memeriksa keaslian uang.
垃圾焚烧以后也能发电。|Lājī fénshāo yǐhòu yě néng fādiàn.|Sampah yang dibakar pun bisa menghasilkan listrik.
用天平称一称，能量出细微的差别。|Yòng tiānpíng chēng yi chēng, néng liáng chū xìwēi de chābié.|Dengan neraca, perbedaan yang sangat kecil pun terukur.
这种复合材料又轻又硬。|Zhè zhǒng fùhé cáiliào yòu qīng yòu yìng.|Bahan komposit ini ringan sekaligus keras.` },
      { t: 'Hayati: 变异, 克隆, 胚胎, 灭绝, 旺盛, 旺, 微弱', zh: '病毒变异 · 生命力旺盛', p: '',
        ex: `病毒不断变异，疫苗也要更新。|Bìngdú búduàn biànyì, yìmiáo yě yào gēngxīn.|Virus terus bermutasi, vaksin pun harus diperbarui.
第一只克隆羊叫“多莉”，它的胚胎是在实验室里培养的。|Dì-yī zhī kèlóngyáng jiào "Duō lì", tā de pēitāi shì zài shíyànshì li péiyǎng de.|Domba kloning pertama bernama “Dolly”; embrionya dibiakkan di laboratorium.
有的动物灭绝了，再也看不到了。|Yǒude dòngwù mièjué le, zài yě kàn bu dào le.|Ada hewan yang punah dan tak akan terlihat lagi.
竹子的生命力很旺盛，一天能长几十厘米。|Zhúzi de shēngmìnglì hěn wàngshèng, yì tiān néng zhǎng jǐshí límǐ.|Daya hidup bambu kuat, sehari bisa tumbuh puluhan sentimeter.
火烧得很旺，屋里只有微弱的灯光。|Huǒshāo de hěn wàng, wū li zhǐyǒu wēiruò de dēngguāng.|Api berkobar, di rumah hanya ada cahaya lampu yang lemah.` },
      { t: 'Antariksa: 望远镜, 星座, 陨石, 轨迹, 航天员, 外星人, 时空, 观测, 投射, 人造, 探', zh: '观测星座 · 人造卫星', p: '',
        ex: `他用望远镜观测星座，记录行星的轨迹。|Tā yòng wàngyuǎnjìng guāncè xīngzuò, jìlù xíngxīng de guǐjì.|Dia mengamati rasi bintang dengan teleskop dan mencatat lintasan planet.
陨石落在沙漠里，像火一样发光。|Yǔnshí luò zài shāmò li, xiàng huǒ yíyàng fāguāng.|Meteorit jatuh di gurun, bercahaya seperti api.
航天员在人造的太空站里工作了半年。|Hángtiānyuán zài rénzào de tàikōng zhàn li gōngzuò le bàn nián.|Astronaut bekerja setengah tahun di stasiun antariksa buatan.
孩子问：“外星人看得见我们吗？”|Háizi wèn: "Wàixīngrén kàn de jiàn wǒmen ma?"|Anak itu bertanya: “Apakah alien bisa melihat kita?”
我们看到的星光，是穿过时空来的“旧消息”。|Wǒmen kàndào de xīngguāng, shì chuānguò shíkōng lái de "jiù xiāoxi".|Cahaya bintang yang kita lihat adalah “kabar lama” yang menembus ruang dan waktu.
灯光把影子投射在墙上。|Dēngguāng bǎ yǐngzi tóushè zài qiáng shang.|Cahaya lampu memproyeksikan bayangan ke dinding.` },
      { t: 'Garis depan: 高新技术, 前沿, 同步, 效应, 源源不断, 消', zh: '科学前沿 · 温室效应', p: '',
        ex: `这里的高新技术企业站在科学的前沿。|Zhèlǐ de gāo xīn jì shù qǐyè zhàn zài kēxué de qiányán.|Perusahaan teknologi tinggi di sini berada di garis depan sains.
温室效应让地球变暖，冰川同步变小。|Wēnshì xiàoyìng ràng dìqiú biànnuǎn, bīngchuān tóngbù biànxiǎo.|Efek rumah kaca membuat bumi memanas, gletser pun mengecil bersamaan.
数据源源不断地从太空传回来。|Shùjù yuán yuán bú duàn de cóng tàikōng chuán huílai.|Data terus-menerus dikirim dari antariksa.
雾消了，山又看得见了。|Wù xiāo le, shān yòu kàn de jiàn le.|Kabut sirna, gunung terlihat lagi.
他为了探路，先走进了山洞。|Tā wèile tànlù, xiān zǒujìn le shāndòng.|Untuk memeriksa jalan dia masuk gua lebih dulu.` }
    ],
    dialogs: [
      { title: 'Pemadaman listrik', lines: `
A|停电了！晚饭做不了了。|Tíngdiàn le! Wǎnfàn zuò bu liǎoliǎo.|Listrik padam! Tak bisa masak makan malam.
B|正好，今天过低碳生活。|Zhènghǎo, jīntiān guò dītàn shēnghuó.|Pas sekali, hari ini hidup rendah karbon.
A|空调呢？|Kōngtiáo ne?|AC-nya?
B|打开窗，自然风，能耗是零。|Dǎkāi chuāng, zìrán fēng, nénghào shì líng.|Buka jendela, angin alami, konsumsi energinya nol.
A|那你的手机呢？只剩百分之三了。|Nà nǐ de shǒujī ne? Zhǐ shèng bǎi fēn zhī sān le.|Ponselmu? Tinggal tiga persen.
B|什么？！电网公司的电话是多少？|Shénme?! Diànwǎng gōngsī de diànhuà shì duōshao?|Apa?! Berapa nomor telepon perusahaan listrik?` }
    ],
    reading: { title: '寻找“天眼”的家', id: 'Mencari rumah bagi “Mata Langit”', lines: `
一九九三年，天文学家南仁东听说，外国科学家想建造新一代的大型射电望远镜，收集来自宇宙的微弱信号。他推开同事的门说：“咱们也建一个吧。”|Yī jiǔ jiǔ sān nián, tiānwénxué jiā Nán Réndōng tīngshuō, wàiguó kēxuéjiā xiǎng jiànzào xīn yí dài de dàxíng shèdiàn wàngyuǎnjìng, shōují láizì yǔzhòu de wēiruò xìnhào. Tā tuīkāi tóngshì de mén shuō: "Zánmen yě jiàn yí ge ba."|Tahun 1993 astronom Nan Rendong mendengar bahwa ilmuwan asing ingin membangun teleskop radio raksasa generasi baru untuk menangkap sinyal lemah dari alam semesta. Dia mendorong pintu rekannya: “Ayo kita bangun juga.”
那时，中国最大的射电望远镜只有二十五米，他却想建一个五百米的。很多人觉得他疯了。|Nà shí, Zhōngguó zuì dà de shèdiàn wàngyuǎnjìng zhǐyǒu èrshíwǔ mǐ, tā què xiǎng jiàn yí ge wǔbǎi mǐ de. Hěn duō rén juéde tā fēng le.|Waktu itu teleskop radio terbesar di Tiongkok hanya dua puluh lima meter, dia malah ingin membangun yang lima ratus meter. Banyak yang mengira dia gila.
这么大的“锅”，最好放在天然的圆形山谷里。为了找到合适的地方，他在贵州的大山里走了十二年，看了几百个山谷，有的地方连路都没有。|Zhème dà de "guō", zuìhǎo fàng zài tiānrán de yuánxíng shāngǔ li. Wèile zhǎodào héshì de dìfang, tā zài Guìzhōu de dàshān li zǒu le shí'èr nián, kàn le jǐbǎi ge shāngǔ, yǒude dìfang lián lù dōu méiyǒu.|“Wajan” sebesar itu paling baik diletakkan di lembah bundar alami. Demi menemukan tempat yang cocok, dia menjelajahi pegunungan Guizhou selama dua belas tahun, melihat ratusan lembah, sebagian bahkan tak ada jalannya.
最后，他选了平塘县的一个山谷：又圆又深，附近没有城市，非常安静。|Zuìhòu, tā xuǎn le Píngtáng xiàn de yí ge shāngǔ: yòu yuán yòu shēn, fùjìn méiyǒu chéngshì, fēicháng ānjìng.|Akhirnya dia memilih sebuah lembah di Kabupaten Pingtang: bundar, dalam, jauh dari kota, dan sangat sunyi.
二〇一六年九月二十五日，“中国天眼”建成了。它的面积大约有三十个足球场那么大。|Èr líng yī liù nián jiǔyuè èrshíwǔ rì, "Zhōngguó Tiānyǎn" jiànchéng le. Tā de miànjī dàyuē yǒu sānshí ge zúqiúchǎng nàme dà.|Pada 25 September 2016 “Mata Langit Tiongkok” rampung. Luasnya kira-kira tiga puluh lapangan sepak bola.
这时的南仁东已经得了重病，说话都很困难。不到一年，他就去世了，那是“天眼”生日的前十天。|Zhè shí de Nán Réndōng yǐjīng dé le zhòngbìng, shuō huà dōu hěn kùnnan. Bú dào yì nián, tā jiù qùshì le, nà shì "tiānyǎn" shēngrì de qián shí tiān.|Saat itu Nan Rendong sudah sakit parah, berbicara pun sulit. Belum setahun kemudian dia wafat, sepuluh hari sebelum ulang tahun “Mata Langit”.
今天，“天眼”已经发现了一千多颗新的脉冲星。还有一颗小行星，名字就叫“南仁东星”。|Jīntiān, "tiānyǎn" yǐjīng fāxiàn le yìqiān duō kē xīn de màichōngxīng. Hái yǒu yì kē xiǎoxíngxīng, míngzi jiù jiào "Nán Réndōng xīng".|Kini “Mata Langit” sudah menemukan lebih dari seribu pulsar baru. Dan ada sebuah asteroid yang bernama “Nan Rendong”.`,
      qs: [
        ['南仁东想建多大的望远镜？', '五百米', '二十五米', '十二米', '三十米', 'Teks: 他却想建一个五百米的。'],
        ['为什么要在山里找？', '需要天然的圆形山谷', '他喜欢爬山', '城里房子太贵', '山里有很多水', 'Teks: 最好放在天然的圆形山谷里。'],
        ['他找了多长时间？', '十二年', '一年', '十天', '五百天', 'Teks: 他在贵州的大山里走了十二年'],
        ['“天眼”是什么时候建成的？', '二〇一六年九月', '一九九三年', '二〇二〇年', '一九九四年', 'Teks: 二〇一六年九月二十五日，“中国天眼”建成了。']
      ] },
    note: `<p>FAST (Five-hundred-meter Aperture Spherical Telescope) terletak di Pingtang, Guizhou. Nan Rendong (1945–2017) wafat pada 15 September 2017. Jumlah pulsar temuan FAST melewati seribu pada akhir 2024 menurut laporan resmi.</p>
<p>Kosakata bantu: <b>污染</b> (wūrǎn) mencemari, <b>石油</b> (shíyóu) minyak bumi, <b>反射</b> (fǎnshè) memantul, <b>爆炸</b> (bàozhà) meledak, <b>病毒</b> (bìngdú) virus, <b>行星</b> (xíngxīng) planet, <b>射电望远镜</b> (shèdiàn wàngyuǎnjìng) teleskop radio, <b>山谷</b> (shāngǔ) lembah, <b>脉冲星</b> (màichōngxīng) pulsar.</p>
<p>Kata dari pelajaran berikutnya: <b>传</b> (zhuàn) biografi, <b>度</b> (dù) derajat, <b>真假</b> (zhēnjiǎ) asli atau palsu, <b>圆形</b> (yuánxíng) lingkaran.</p>`
  },
  {
    id: '7-24', title: 'Dunia digital', zh: '告别铅与火',
    goals: ['Membicarakan perangkat, internet dan keamanan data', 'Menjelaskan langkah memakai aplikasi', 'Membaca kisah Wang Xuan dan huruf Mandarin di komputer'],
    words: `
按键|ànjiàn|tombol|7
拨通|bōtōng|tersambung (telepon)|7
操控|cāokòng|mengendalikan|7
查找|cházhǎo|mencari|7
沉迷|chénmí|kecanduan|7
磁卡|cíkǎ|kartu magnetik|7
磁盘|cípán|cakram magnetik|7
打通|dǎtōng|menembus, tersambung|7
大数据|dàshùjù|big data|7
点击率|diǎnjīlǜ|tingkat klik|7
电信|diànxìn|telekomunikasi|7
电讯|diànxùn|telekomunikasi|7
多功能|duōgōngnéng|multifungsi|7
防火墙|fánghuǒqiáng|firewall|7
服务器|fúwùqì|server|7
付费|fùfèi|membayar|7
关掉|guāndiào|mematikan|7
光缆|guānglǎn|kabel serat optik|7
海量|hǎiliàng|jumlah sangat besar|7
黑客|hēikè|peretas|7
话费|huàfèi|biaya telepon|7
激活|jīhuó|mengaktifkan|7
兼容|jiānróng|kompatibel|7
接听|jiētīng|menerima telepon|7
接通|jiētōng|tersambung|7
卡片|kǎpiàn|kartu|7
来电|láidiàn|telepon masuk|7
联网|liánwǎng|terhubung internet|7
浏览器|liúlǎnqì|peramban|7
流量|liúliàng|kuota data, arus|7
模拟|mónǐ|menyimulasikan|7
内存|nèicún|memori|7
匿名|nìmíng|anonim|7
匹配|pǐpèi|cocok, sesuai|7
卡|qiǎ|tersangkut, macet|7
切断|qiēduàn|memutus|7
驱动|qūdòng|menggerakkan|7
人工智能|rén gōng zhì néng|kecerdasan buatan|7
容量|róngliàng|kapasitas|7
三维|sānwéi|tiga dimensi|7
扫描|sǎomiáo|memindai|7
删|shān|menghapus|7
设定|shèdìng|menyetel|7
数据库|shùjùkù|basis data|7
淘|táo|mencari barang murah, menyaring|7
天线|tiānxiàn|antena|7
添加|tiānjiā|menambahkan|7
调试|tiáoshì|menguji dan menyetel|7
帖子|tiězi|unggahan|7
图像|túxiàng|gambar|7
万能|wànnéng|serbabisa|7
网民|wǎngmín|warganet|7
微型|wēixíng|mikro|7
无线|wúxiàn|nirkabel|7
无线电|wúxiàndiàn|radio|7
显示器|xiǎnshìqì|monitor|7
芯片|xīnpiàn|cip|7
新款|xīnkuǎn|model baru|7
虚拟|xūnǐ|virtual|7
选项|xuǎnxiàng|pilihan|7
液晶|yèjīng|LCD|7
隐身|yǐnshēn|tak terlihat|7
隐形|yǐnxíng|tak kasatmata|7
瘾|yǐn|kecanduan|7
影像|yǐngxiàng|citra, rekaman gambar|7
硬盘|yìngpán|hard disk|7
优化|yōuhuà|mengoptimalkan|7
原装|yuánzhuāng|asli pabrik|7
远程|yuǎnchéng|jarak jauh|7
在线|zàixiàn|daring|7
载体|zàitǐ|media pembawa|7
账号|zhànghào|akun|7
主页|zhǔyè|beranda|7`,
    grammar: [
      { t: 'Perangkat: 显示器, 液晶, 硬盘, 内存, 芯片, 磁盘, 容量, 原装, 新款, 按键', zh: '液晶显示器 · 内存不够', p: '',
        ex: `这台电脑的内存不够，硬盘容量也小。|Zhè tái diànnǎo de nèicún bú gòu, yìngpán róngliàng yě xiǎo.|Memori komputer ini kurang, kapasitas cakram kerasnya pun kecil.
从前的显示器很厚，现在的液晶屏幕薄得像书。|Cóngqián de xiǎnshìqì hěn hòu, xiànzài de yèjīng píngmù báo de xiàng shū.|Monitor dulu tebal, layar kristal cair sekarang setipis buku.
手机里最贵的零件是芯片。|Shǒujī li zuì guì de língjiàn shì xīnpiàn.|Komponen termahal di ponsel adalah cip.
早期的电脑用磁盘存文件，一张只能存几页。|Zǎoqī de diànnǎo yòng cípán cún wénjiàn, yì zhāng zhǐ néng cún jǐ yè.|Komputer awal menyimpan berkas di disket, satu keping hanya muat beberapa halaman.
这部新款手机是原装的，没有按键，只有触摸屏。|Zhè bù xīnkuǎn shǒujī shì yuánzhuāng de, méiyǒu ànjiàn, zhǐyǒu chùmōpíng.|Ponsel model baru ini asli, tanpa tombol, hanya layar sentuh.` },
      { t: 'Menelepon: 来电, 接听, 接通, 拨通, 话费, 天线, 无线, 无线电, 电讯, 电信', zh: '接听电话 · 无线网络', p: '',
        ex: `看到陌生的来电，先不要接听。|Kàndào mòshēng de láidiàn, xiān bú yào jiētīng.|Kalau ada panggilan dari nomor asing, jangan langsung dijawab.
电话拨通了，可是一直没有人接。|Diànhuà bōtōng le, kěshì yìzhí méiyǒu rén jiē.|Teleponnya tersambung, tetapi tak ada yang mengangkat.
信号不好，接通以后什么也听不清。|Xìnhào bù hǎo, jiētōng yǐhòu shénme yě tīng bu qīng.|Sinyalnya buruk, setelah tersambung tak terdengar jelas.
这个月的话费是电信公司送的。|Zhège yuè de huàfèi shì diànxìn gōngsī sòng de.|Pulsa bulan ini hadiah dari perusahaan telekomunikasi.
爷爷的老收音机要拉出天线才有声音。|Yéye de lǎo shōuyīnjī yào lāchū tiānxiàn cái yǒu shēngyīn.|Radio tua kakek baru bersuara kalau antenanya ditarik.
船上用无线电跟岸上联系，这种电讯设备很重要。|Chuán shang yòng wúxiàndiàn gēn àn shang liánxì, zhè zhǒng diànxùn shèbèi hěn zhòngyào.|Kapal berhubungan dengan darat lewat radio; alat telekomunikasi ini sangat penting.
咖啡馆有无线网，密码写在墙上。|Kāfēiguǎn yǒu wúxiànwǎng, mìmǎ xiě zài qiáng shang.|Kafe itu punya Wi-Fi, kata sandinya tertulis di dinding.` },
      { t: 'Internet: 联网, 在线, 浏览器, 主页, 查找, 流量, 光缆, 服务器, 图像', zh: '在线学习 · 流量用完', p: '',
        ex: `打开浏览器，在主页上查找你要的资料。|Dǎkāi liúlǎnqì, zài zhǔyè shang cházhǎo nǐ yào de zīliào.|Buka peramban, cari bahan yang kamu perlukan di beranda.
一联网，流量就没了，都是妹妹看视频看的。|Yì liánwǎng, liúliàng jiù méi le, dōu shì mèimei kàn shìpín kàn de.|Begitu tersambung internet, kuota habis, gara-gara adik menonton video.
海底的光缆把各大洲连在一起。|Hǎidǐ de guānglǎn bǎ gè dàzhōu lián zài yìqǐ.|Kabel serat optik bawah laut menghubungkan benua-benua.
服务器坏了，图像打不开。|Fúwùqì huài le, túxiàng dǎ bu kāi.|Servernya rusak, gambarnya tak bisa dibuka.
现在，在线上课已经很普通了。|Xiànzài, zàixiàn shàng kè yǐjīng hěn pǔtōng le.|Kini belajar daring sudah biasa.` },
      { t: 'Akun dan forum: 账号, 匿名, 帖子, 网民, 添加, 删, 关掉, 付费, 点击率, 沉迷, 瘾', zh: '注册账号 · 沉迷游戏', p: '',
        ex: `有个网民匿名写了一个帖子，点击率很高。|Yǒu ge wǎngmín nìmíng xiě le yí ge tiězi, diǎnjīlǜ hěn gāo.|Seorang warganet menulis unggahan anonim yang banyak diklik.
他后悔了，想把帖子删掉，可是已经晚了。|Tā hòuhuǐ le, xiǎng bǎ tiězi shāndiào, kěshì yǐjīng wǎn le.|Dia menyesal ingin menghapusnya, tetapi sudah terlambat.
先添加一个账号，再选要付费还是免费的。|Xiān tiānjiā yí ge zhànghào, zài xuǎn yào fùfèi háishi miǎnfèi de.|Tambahkan akun dulu, lalu pilih yang berbayar atau gratis.
弟弟沉迷游戏，上了瘾，妈妈只好把网关掉。|Dìdi chénmí yóuxì, shàng le yǐn, māma zhǐhǎo bǎ wǎng guāndiào.|Adik kecanduan gim, ibu terpaksa mematikan internet.` },
      { t: 'Keamanan: 防火墙, 黑客, 切断, 隐形, 隐身, 匹配, 数据库', zh: '黑客入侵 · 数据库安全', p: '',
        ex: `防火墙能挡住黑客，保护数据库。|Fánghuǒqiáng néng dǎngzhù hēikè, bǎohù shùjùkù.|Tembok api bisa menahan peretas dan melindungi pangkalan data.
一发现问题，他马上切断了网络。|Yì fāxiàn wèntí, tā mǎshàng qiēduàn le wǎngluò.|Begitu menemukan masalah dia langsung memutus jaringan.
指纹匹配了，门才会打开。|Zhǐwén pǐpèi le, mén cái huì dǎkāi.|Pintu baru terbuka bila sidik jarinya cocok.
他上网的时候喜欢隐身，不让别人看见。|Tā shàng wǎng de shíhou xǐhuan yǐnshēn, bú ràng biérén kànjiàn.|Saat daring dia suka mode tak terlihat agar tak diketahui orang.
隐形眼镜也要每天洗。|Yǐnxíng yǎnjìng yě yào měi tiān xǐ.|Lensa kontak juga harus dicuci setiap hari.` },
      { t: 'Mengatur perangkat: 设定, 选项, 调试, 激活, 兼容, 驱动, 打通, 优化, 扫描, 操控, 远程, 卡, 卡片, 磁卡', zh: '打开选项 · 远程操控', p: '',
        ex: `打开“设定”，选第三个选项，就能激活了。|Dǎkāi "shèdìng", xuǎn dì-sān ge xuǎnxiàng, jiù néng jīhuó le.|Buka “Pengaturan”, pilih opsi ketiga, langsung aktif.
新系统跟旧软件不兼容，要先装驱动程序。|Xīn xìtǒng gēn jiù ruǎnjiàn bù jiānróng, yào xiān zhuāng qūdòng chéngxù.|Sistem baru tak cocok dengan perangkat lunak lama, harus memasang penggerak dulu.
工程师调试了一夜，终于把两个系统打通了。|Gōngchéngshī tiáoshì le yí yè, zhōngyú bǎ liǎng ge xìtǒng dǎtōng le.|Insinyur mengutak-atik semalaman, akhirnya kedua sistem terhubung.
程序优化以后，电脑不卡了。|Chéngxù yōuhuà yǐhòu, diànnǎo bù kǎ le.|Setelah programnya dioptimalkan, komputernya tak macet lagi.
扫描一下这张卡片，文字就出现在电脑里。|Sǎomiáo yíxià zhè zhāng kǎpiàn, wénzì jiù chūxiàn zài diànnǎo li.|Pindai kartu ini, tulisannya langsung muncul di komputer.
以前坐地铁用磁卡，现在用手机就行。|Yǐqián zuò dìtiě yòng cíkǎ, xiànzài yòng shǒujī jiù xíng.|Dulu naik metro pakai kartu magnetik, sekarang cukup ponsel.
医生可以远程操控机器，给千里之外的病人做手术。|Yīshēng kěyǐ yuǎnchéng cāokòng jīqì, gěi qiān li zhī wài de bìngrén zuò shǒushù.|Dokter bisa mengendalikan mesin dari jauh dan mengoperasi pasien di tempat ribuan li.` },
      { t: 'Teknologi baru: 人工智能, 大数据, 虚拟, 模拟, 三维, 影像, 微型, 多功能, 万能, 海量, 载体, 淘', zh: '虚拟世界 · 三维图像', p: '',
        ex: `人工智能靠海量的数据学习。|Rén gōng zhì néng kào hǎiliàng de shùjù xuéxí.|Kecerdasan buatan belajar dari data yang melimpah.
通过大数据，商店知道你想买什么。|Tōngguò dàshùjù, shāngdiàn zhīdào nǐ xiǎng mǎi shénme.|Lewat data besar toko tahu apa yang ingin kaubeli.
戴上眼镜，就能走进虚拟的三维世界。|Dàishang yǎnjìng, jiù néng zǒujìn xūnǐ de sānwéi shìjiè.|Kenakan kacamatanya, langsung masuk ke dunia tiga dimensi maya.
飞行员先在模拟机上练习。|Fēixíngyuán xiān zài mónǐjī shang liànxí.|Pilot berlatih dulu di simulator.
医生把微型相机放进身体里，得到清楚的影像。|Yīshēng bǎ wēixíng xiàngjī fàngjìn shēntǐ li, dédào qīngchu de yǐngxiàng.|Dokter memasukkan kamera mini ke dalam tubuh dan mendapat citra yang jelas.
这把多功能的刀什么都能做，简直是万能的。|Zhè bǎ duōgōngnéng de dāo shénme dōu néng zuò, jiǎnzhí shì wànnéng de.|Pisau serbaguna ini bisa apa saja, benar-benar serbabisa.
书是知识的载体，电脑也是。|Shū shì zhīshi de zàitǐ, diànnǎo yě shì.|Buku adalah wahana pengetahuan, komputer pun begitu.
奶奶学会了在网上淘便宜货。|Nǎinai xuéhuì le zài wǎngshàng táo piányíhuò.|Nenek sudah pandai berburu barang murah di internet.` }
    ],
    dialogs: [
      { title: 'Nenek dan ponsel', lines: `
A|奶奶，您怎么把手机关掉了？|Nǎinai, nín zěnme bǎ shǒujī guāndiào le?|Nenek, kenapa ponselnya dimatikan?
B|它说内存不够，我让它休息休息。|Tā shuō nèicún bú gòu, wǒ ràng tā xiūxi xiūxi.|Katanya memorinya kurang, jadi kuistirahatkan.
A|那您删几张照片就行了。|Nà nín shān jǐ zhāng zhàopiàn jiù xíng le.|Kalau begitu hapus saja beberapa foto.
B|都是你的照片，一张也不能删。|Dōu shì nǐ de zhàopiàn, yì zhāng yě bù néng shān.|Semuanya fotomu, satu pun tak boleh dihapus.
A|这张是您的手指。|Zhè zhāng shì nín de shǒuzhǐ.|Yang ini jari Nenek.
B|后面是你，仔细看。|Hòumiàn shì nǐ, zǐxì kàn.|Di belakangnya ada kamu, lihat baik-baik.` }
    ],
    reading: { title: '告别铅与火', id: 'Berpisah dengan timbal dan api', lines: `
八十年代以前，中国的报纸和书都是用铅字印的。工人先用火把铅熔化，做成一个个小字，再从几千个字里一个一个地找，慢慢排成一页。|Bāshí niándài yǐqián, Zhōngguó de bàozhǐ hé shū dōu shì yòng qiānzì yìn de. Gōngrén xiān yòng huǒbǎ qiān rónghuà, zuò chéng yí gègè xiǎozì, zài cóng jǐqiān ge zì li yí ge yi ge de zhǎo, mànmàn páichéng yí yè.|Sebelum tahun 1980-an koran dan buku di Tiongkok dicetak dengan huruf timbal. Pekerja melebur timbal dengan api menjadi huruf-huruf kecil, lalu mencarinya satu per satu di antara ribuan huruf dan menyusunnya jadi satu halaman.
英文只有二十六个字母，汉字却有好几万个，还有不同的字体和大小。当时的电脑根本存不下。有人甚至说：“要进入电脑时代，只能放弃汉字。”|Yīngwén zhǐyǒu èrshíliù ge zìmǔ, Hànzì què yǒu hǎo jǐwàn ge, hái yǒu bù tóng de zìtǐ hé dàxiǎo. Dāngshí de diànnǎo gēnběn cún bu xià. Yǒu rén shènzhì shuō: "Yào jìnrù diànnǎo shídài, zhǐ néng fàngqì Hànzì."|Bahasa Inggris hanya punya dua puluh enam huruf, aksara Tionghoa berpuluh ribu, dengan aneka jenis dan ukuran. Komputer saat itu sama sekali tak muat. Bahkan ada yang berkata: “Untuk masuk zaman komputer, aksara Tionghoa harus ditinggalkan.”
北京大学的王选不同意。他身体不好，常常躺在床上算。|Běijīng Dàxué de Wáng Xuǎn bù tóngyì. Tā shēntǐ bù hǎo, chángcháng tǎng zài chuáng shang suàn.|Wang Xuan dari Universitas Peking tidak setuju. Dia sakit-sakitan dan sering menghitung sambil berbaring.
他想：汉字的笔画有规律，横和竖很像。不用存每一个点，只要存笔画的特点，用的时候再让电脑“画”出来就行了。|Tā xiǎng: Hànzì de bǐhuà yǒu guīlǜ, héng hé shù hěn xiàng. Búyòng cún měi yí ge diǎn, zhǐyào cún bǐhuà de tèdiǎn, yòng de shíhou zài ràng diànnǎo "huà" chūlai jiù xíng le.|Pikirnya: goresan aksara punya pola, garis datar dan tegak mirip. Tak perlu menyimpan setiap titik, cukup ciri-ciri goresannya, lalu biar komputer yang “menggambarnya” saat dipakai.
用这个方法，海量的字变得很小很小，放进电脑里了。他还没有走当时流行的路，而是直接用激光把字“写”在底片上。|Yòng zhège fāngfǎ, hǎiliàng de zì biàndé hěn xiǎo hěn xiǎo, fàngjìn diànnǎo li le. Tā hái méiyǒu zǒu dāngshí liúxíng de lù, ér shì zhíjiē yòng jīguāng bǎ zì "xiě" zài dǐpiàn shang.|Dengan cara ini aksara yang melimpah menjadi sangat kecil dan masuk ke komputer. Dia juga tidak mengikuti jalan yang lazim saat itu, melainkan langsung “menulis” huruf di film dengan laser.
一九七九年七月，第一张用激光排出来的中文报纸样张诞生了。几年以后，《经济日报》卖掉了全部铅字，印刷工人从此告别了铅与火。|Yī jiǔ qī jiǔ nián qī yuè, dì-yī zhāng yòng jīguāng pái chūlai de Zhōngwén bàozhǐ yàngzhāng dànshēng le. Jǐ nián yǐhòu, Jīngjì Rìbào màidiào le quánbù qiānzì, yìnshuā gōngrén cóngcǐ gàobié le qiān yǔ huǒ.|Juli 1979 lahirlah contoh koran berbahasa Mandarin pertama yang disusun dengan laser. Beberapa tahun kemudian 《经济日报》 menjual semua huruf timbalnya; para pekerja cetak pun berpisah dengan timbal dan api.
今天，我们在手机上打出每一个汉字，都应该记得他。|Jīntiān, wǒmen zài shǒujī shang dǎchū měi yí ge Hànzì, dōu yīnggāi jìde tā.|Hari ini, setiap kali mengetik aksara Tionghoa di ponsel, kita patut mengingatnya.`,
      qs: [
        ['以前的报纸是用什么印的？', '铅字', '激光', '木头', '手写', 'Teks: 中国的报纸和书都是用铅字印的。'],
        ['为什么汉字很难放进电脑？', '字太多，存不下', '没有人会写', '字母太少', '电脑太便宜', 'Teks: 当时的电脑根本存不下。'],
        ['王选想了什么办法？', '只存笔画的特点', '把汉字变成英文', '放弃汉字', '买更大的电脑', 'Teks: 只要存笔画的特点，用的时候再让电脑“画”出来就行了。'],
        ['第一张激光排的报纸样张是什么时候出现的？', '一九七九年', '一九六六年', '二〇〇〇年', '一九九三年', 'Teks: 一九七九年七月，第一张用激光排出来的中文报纸样张诞生了。']
      ] },
    note: `<p>Wang Xuan (1937–2006) mengerjakan sistem ini bersama istrinya, <b>陈堃銶</b> (Chén Kūnqiú), yang memimpin pembuatan perangkat lunaknya. Pada 22 Mei 1987 《经济日报》 menjadi koran pertama yang seluruh halamannya disusun dengan laser.</p>
<p>Kosakata bantu: <b>屏幕</b> (píngmù) layar, <b>触摸屏</b> (chùmōpíng) layar sentuh, <b>密码</b> (mìmǎ) kata sandi, <b>指纹</b> (zhǐwén) sidik jari, <b>软件</b> (ruǎnjiàn) perangkat lunak, <b>程序</b> (chéngxù) program, <b>铅字</b> (qiānzì) huruf timbal, <b>熔化</b> (rónghuà) meleburkan, <b>笔画</b> (bǐhuà) goresan, <b>印刷</b> (yìnshuā) mencetak.</p>
<p>Kata dari pelajaran berikutnya: <b>铅</b> (qiān) timbal, <b>字体</b> (zìtǐ) jenis huruf.</p>`
  }
);
