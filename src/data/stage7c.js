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
边远地区的孩子要走两个小时的小路去上学。|Biānyuǎn dìqū de háizi yào zǒu liǎng ge xiǎoshí de Xiǎo Lù qù shàngxué.|Anak-anak di daerah perbatasan berjalan dua jam lewat jalan setapak ke sekolah.
在东北，很多村子的名字叫“屯”。|Zài Dōngběi, hěn duō cūnzi de míngzi jiào "tún".|Di Timur Laut banyak desa namanya memakai “屯”.
奶奶在乡下住惯了，不愿意进城。|Nǎinai zài xiāngxia zhùguàn le, bú yuànyì jìnchéng.|Nenek terbiasa tinggal di desa, tak mau ke kota.` },
      { t: 'Mengolah tanah: 开垦, 荒, 刨, 铲, 铲子, 泥土, 肥料, 粪, 亩, 公顷', zh: '开垦荒地 · 一亩地', p: '',
        ex: `他们在荒山上开垦出十公顷土地。|Tāmen zài huāngshān shang kāikěn chū shí gōngqǐng tǔdì.|Mereka membuka sepuluh hektare lahan di gunung gersang.
老张用铲子铲土，儿子在旁边刨坑。|Lǎo Zhāng yòng chǎnzi chǎntǔ, érzi zài pángbiān páokēng.|Lao Zhang menyekop tanah, anaknya menggali lubang di sampingnya.
从前没有化学肥料，农民把猪粪撒在地里。|Cóngqián méiyǒu huàxué féiliào, nóngmín bǎ zhūfèn sǎ zài dìli.|Dulu tak ada pupuk kimia, petani menabur kotoran babi di ladang.
两亩地看起来不大，一个人种可不轻松。|Liǎng mǔ dì kàn qǐlai bú dà, yí ge rén zhǒng kě bù qīngsōng.|Dua mu tanah tampak tak luas, tetapi tak ringan digarap sendirian.
雨后的泥土有一股特别的味道。|Yǔ hòu de nítǔ yǒu yì gǔ tèbié de wèidào.|Tanah sehabis hujan punya bau khas.` },
      { t: 'Menanam: 苗, 禾苗, 栽, 芽, 灌, 水稻, 稻草, 农作物, 作物, 节气', zh: '栽树苗 · 灌田', p: '',
        ex: `春天栽树苗，夏天就能看见新芽了。|Chūntiān zāi shùmiáo, xiàtiān jiù néng kànjiàn xīnyá le.|Musim semi menanam bibit pohon, musim panas sudah terlihat tunas baru.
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
大学毕业以后，她选择在农村扎根，教孩子们读书。|Dàxué bì yè yǐhòu, tā xuǎnzé zài nóngcūn zhāgēn, jiào háizimen dú shū.|Setelah lulus kuliah dia memilih menetap di desa dan mengajar anak-anak.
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
他们沿着山坡开垦出一层一层的田，最多的地方有三千多层，从山脚一直通到云里，好像天梯。|Tāmen yán zhe shānpō kāikěn chū yì céng yi céng de tián, zuì duō de dìfang yǒu sānqiān duō céng, cóng shānjiǎo yìzhí tōngdào yún li, hǎoxiàng tiāntī.|Mereka membuka petak bertingkat-tingkat di lereng; di tempat terbanyak ada lebih dari tiga ribu tingkat, dari kaki gunung sampai ke awan bagai tangga ke langit.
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
第一只克隆羊叫“多莉”，它的胚胎是在实验室里培养的。|Dì yī zhī kèlóngyáng jiào "Duō lì", tā de pēitāi shì zài shíyànshì li péiyǎng de.|Domba kloning pertama bernama “Dolly”; embrionya dibiakkan di laboratorium.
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
A|停电了！晚饭做不了了。|Tíngdiàn le! Wǎnfàn zuòbuliǎole.|Listrik padam! Tak bisa masak makan malam.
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
<p>Kata dari pelajaran berikutnya: <b>传</b> (zhuàn) biografi, <b>度</b> (dù) derajat, batas, <b>真假</b> (zhēnjiǎ) asli atau palsu, <b>圆形</b> (yuánxíng) lingkaran.</p>`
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
        ex: `打开“设定”，选第三个选项，就能激活了。|Dǎkāi "shèdìng", xuǎn dì sān ge xuǎnxiàng, jiù néng jīhuó le.|Buka “Pengaturan”, pilih opsi ketiga, langsung aktif.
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
一九七九年七月，第一张用激光排出来的中文报纸样张诞生了。几年以后，《经济日报》卖掉了全部铅字，印刷工人从此告别了铅与火。|Yī jiǔ qī jiǔ nián qī yuè, dì yī zhāng yòng jīguāng pái chūlai de Zhōngwén bàozhǐ yàngzhāng dànshēng le. Jǐ nián yǐhòu, Jīngjì Rìbào màidiào le quánbù qiānzì, yìnshuā gōngrén cóngcǐ gàobié le qiān yǔ huǒ.|Juli 1979 lahirlah contoh koran berbahasa Mandarin pertama yang disusun dengan laser. Beberapa tahun kemudian 《经济日报》 menjual semua huruf timbalnya; para pekerja cetak pun berpisah dengan timbal dan api.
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
  },
  {
    id: '7-25', title: 'Pabrik dan bahan', zh: '大飞机的几百万个零件',
    goals: ['Menjelaskan proses pembuatan barang di pabrik', 'Menamai bahan: logam, karet, serat sintetis', 'Membaca kisah pesawat C919'],
    words: `
报废|bàofèi|dibuang karena rusak|7
备用|bèiyòng|cadangan|7
部件|bùjiàn|komponen|7
采矿|cǎikuàng|menambang|7
产|chǎn|memproduksi|7
产物|chǎnwù|hasil, produk|7
车间|chējiān|bengkel pabrik|7
成型|chéngxíng|terbentuk|7
出厂|chūchǎng|keluar pabrik|7
出毛病|chūmáobìng|rusak, bermasalah|7
打磨|dǎmó|menggosok halus|7
点火|diǎnhuǒ|menyalakan api|7
阀门|fámén|katup|7
钢|gāng|baja|7
工序|gōngxù|tahapan kerja|7
焊|hàn|mengelas|7
化纤|huàxiān|serat sintetis|7
精细|jīngxì|halus teliti|7
巨型|jùxíng|raksasa|7
开动|kāidòng|menjalankan (mesin)|7
矿藏|kuàngcáng|kandungan tambang|7
炼|liàn|meleburkan, menempa|7
铝|lǚ|aluminium|7
螺丝|luósī|sekrup|7
马力|mǎlì|tenaga kuda|7
煤矿|méikuàng|tambang batu bara|7
民用|mínyòng|untuk sipil|7
磨损|mósǔn|aus|7
木材|mùcái|kayu|7
木匠|mùjiàng|tukang kayu|7
尼龙|nílóng|nilon|7
配件|pèijiàn|suku cadang|7
铅|qiān|timbal|7
切割|qiēgē|memotong|7
轻型|qīngxíng|tipe ringan|7
失灵|shīlíng|tidak berfungsi|7
手动|shǒudòng|manual|7
输送|shūsòng|mengalirkan, mengangkut|7
特制|tèzhì|dibuat khusus|7
图纸|túzhǐ|gambar rancangan|7
锡|xī|timah|7
橡胶|xiàngjiāo|karet|7
卸|xiè|membongkar|7
新式|xīnshì|model baru|7
修补|xiūbǔ|menambal|7
锈|xiù|karat|7
选用|xuǎnyòng|memilih memakai|7
原材料|yuáncáiliào|bahan baku|7
原型|yuánxíng|purwarupa|7
运转|yùnzhuǎn|beroperasi|7
凿|záo|memahat|7
造价|zàojià|biaya pembuatan|7
制|zhì|membuat|7
制品|zhìpǐn|produk|7
质地|zhìdì|mutu bahan|7
中型|zhōngxíng|ukuran sedang|7
重型|zhòngxíng|tipe berat|7
组装|zǔzhuāng|merakit|7`,
    grammar: [
      { t: 'Di bengkel: 车间, 开动, 运转, 工序, 手动, 切割, 打磨, 焊, 出厂', zh: '车间里的机器 · 最后一道工序', p: '',
        ex: `车间里的机器一开动，说话就听不见了。|Chējiān li de jīqì yì kāidòng, shuō huà jiù tīng bu jiàn le.|Begitu mesin bengkel dijalankan, orang bicara pun tak terdengar.
钢板先切割，再焊起来，最后打磨光滑。|Gāngbǎn xiān qiēgē, zài hàn qǐlai, zuìhòu dǎmó guānghuá.|Pelat baja dipotong dulu, lalu dilas, terakhir dihaluskan.
这道工序很精细，机器做不了，只能手动。|Zhè dàogōngxù hěn jīngxì, jīqì zuò bu liǎo, zhǐ néng shǒudòng.|Tahap ini sangat halus, mesin tak bisa, harus manual.
产品出厂以前要检查三遍。|Chǎnpǐn chūchǎng yǐqián yào jiǎnchá sān biàn.|Sebelum keluar pabrik produk diperiksa tiga kali.
工厂每天二十四小时运转，一天产一千辆自行车。|Gōngchǎng měi tiān èrshísì xiǎoshí yùnzhuǎn, yì tiān chǎn yìqiān liàng zìxíngchē.|Pabrik beroperasi dua puluh empat jam, sehari menghasilkan seribu sepeda.` },
      { t: 'Logam: 钢, 铝, 铅, 锡, 炼, 点火, 成型, 锈, 特制', zh: '炼钢 · 铝合金', p: '',
        ex: `炼钢的炉子一点火，就几年不停。|Liàngāng de lúzi yì diǎnhuǒ, jiù jǐ nián bù tíng.|Tungku pembuat baja, sekali dinyalakan, bertahun-tahun tak berhenti.
铝比钢轻，铅却很重。|Lǚ bǐ gāng qīng, qiān què hěn zhòng.|Aluminium lebih ringan daripada baja, timbal justru berat.
锡很软，加热以后容易成型。|Xī hěn ruǎn, jiārè yǐhòu róngyì chéngxíng.|Timah lunak, mudah dibentuk setelah dipanaskan.
铁放在雨里会生锈，要涂一层特制的油。|Tiě fàng zài yǔ li huì shēngxiù, yào tú yì céng tèzhì de yóu.|Besi yang kehujanan akan berkarat, harus diolesi lapisan minyak khusus.` },
      { t: 'Suku cadang: 部件, 配件, 螺丝, 阀门, 组装, 修补, 备用, 卸, 民用', zh: '组装机器 · 备用零件', p: '',
        ex: `把旧轮子卸下来，换上备用的。|Bǎ jiù lúnzi xiè xiàlai, huàn shang bèiyòng de.|Lepaskan roda lama, ganti dengan yang cadangan.
少一颗螺丝，整台机器就装不起来。|Shǎo yì kē luósī, zhěngtái jīqì jiù zhuāng bu qǐlai.|Kurang satu sekrup, seluruh mesin tak bisa dirakit.
这些部件在三个城市生产，最后运到上海组装。|Zhèxiē bùjiàn zài sān ge chéngshì shēngchǎn, zuìhòu yùn dào Shànghǎi zǔzhuāng.|Komponen-komponen ini dibuat di tiga kota, terakhir dirakit di Shanghai.
配件涨价了，修补旧车不划算。|Pèijiàn zhǎngjià le, xiūbǔ jiù chē bù huásuàn.|Suku cadang naik harga, menambal mobil tua tak menguntungkan.
关上阀门，水就停了。|Guānshàng fámén, shuǐ jiù tíng le.|Tutup katupnya, air pun berhenti.
这种技术原来是军用的，现在也民用了。|Zhè zhǒng jìshù yuánlái shì jūnyòng de, xiànzài yě mínyòng le.|Teknologi ini semula untuk militer, kini juga dipakai sipil.` },
      { t: 'Rusak: 出毛病, 失灵, 磨损, 报废', zh: '机器出毛病 · 刹车失灵', p: '',
        ex: `机器用久了会磨损，早晚要出毛病。|Jīqì yòng jiǔ le huì mósǔn, zǎowǎn yào chūmáobìng.|Mesin yang lama dipakai akan aus, cepat atau lambat rusak.
刹车失灵了，幸好车速不快。|Shāchē shīlíng le, xìnghǎo chēsù bú kuài.|Remnya blong, untung lajunya tidak kencang.
这辆卡车太旧，只能报废。|Zhè liàng kǎchē tài jiù, zhǐ néng bàofèi.|Truk ini terlalu tua, terpaksa dibesituakan.` },
      { t: 'Bahan lain: 橡胶, 尼龙, 化纤, 木材, 原材料, 制品, 质地, 选用, 产物, 制', zh: '橡胶制品 · 质地柔软', p: '',
        ex: `轮胎是橡胶制品，绳子是尼龙的。|Lúntāi shì xiàngjiāo zhìpǐn, shéngzi shì nílóng de.|Ban terbuat dari karet, talinya dari nilon.
这种布是化纤的，质地很轻，可是不透气。|Zhè zhǒng bù shì huàxiān de, zhìdì hěn qīng, kěshì bú tòuqì.|Kain ini serat sintetis, ringan tetapi tak menyerap udara.
我们选用最好的木材，纯手工制成。|Wǒmen xuǎnyòng zuìhǎo de mùcái, chúnshǒugōng zhì chéng.|Kami memilih kayu terbaik dan membuatnya sepenuhnya dengan tangan.
原材料越来越贵，造价也提高了。|Yuáncáiliào yuè lái yuè guì, zàojià yě tígāo le.|Bahan baku makin mahal, biaya pembuatannya pun naik.
二氧化碳是燃烧的产物。|Èryǎnghuàtàn shì ránshāo de chǎnwù.|Karbon dioksida adalah hasil pembakaran.` },
      { t: 'Tambang: 采矿, 矿藏, 煤矿, 输送', zh: '丰富的矿藏 · 煤矿工人', p: '',
        ex: `山西的矿藏很丰富，煤矿特别多。|Shānxī de kuàngcáng hěn fēngfù, méikuàng tèbié duō.|Shanxi kaya bahan tambang, terutama tambang batu bara.
从前采矿全靠人，现在用机器把煤输送到地面。|Cóngqián cǎikuàng quán kào rén, xiànzài yòng jīqì bǎ méi shūsòng dào dìmiàn.|Dulu menambang mengandalkan manusia, kini batu bara dikirim ke permukaan dengan mesin.` },
      { t: 'Ukuran dan rancangan: 图纸, 原型, 新式, 巨型, 重型, 中型, 轻型, 马力', zh: '画图纸 · 重型卡车', p: '',
        ex: `工程师先画图纸，再做一个小的原型。|Gōngchéngshī xiān huà túzhǐ, zài zuò yí ge xiǎo de yuánxíng.|Insinyur menggambar rancangan dulu, lalu membuat purwarupa kecil.
重型卡车有五百马力，中型的有三百。|Zhòngxíng kǎchē yǒu wǔbǎi mǎlì, zhōngxíng de yǒu sānbǎi.|Truk berat bertenaga lima ratus daya kuda, yang sedang tiga ratus.
这台新式机器像巨型的手，一次能举起二十吨。|Zhè tái xīnshì jīqì xiàng jùxíng de shǒu, yí cì néng jǔqǐ èrshí dūn.|Mesin model baru ini seperti tangan raksasa, sekali angkat dua puluh ton.
轻型飞机用不着这么长的跑道。|Qīngxíng fēijī yòng bu zháo zhème cháng de pǎodào.|Pesawat ringan tak perlu landasan sepanjang ini.` },
      { t: 'Tukang kayu: 木匠, 凿', zh: '老木匠 · 凿个洞', p: '',
        ex: `老木匠不用钉子，只在木头上凿几个洞，就把桌子做好了。|Lǎo mùjiàng búyòng dīngzi, zhǐ zài mùtou shang záo jǐ ge dòng, jiù bǎ zhuōzi zuòhǎo le.|Tukang kayu tua tak memakai paku; hanya memahat beberapa lubang di kayu, jadilah meja.` }
    ],
    dialogs: [
      { title: 'Mesin rusak', lines: `
A|老陈，机器出毛病了，不转了！|Lǎo Chén, jīqì chūmáobìng le, bù zhuàn le!|Lao Chen, mesinnya rusak, tak berputar!
B|别急。检查螺丝了吗？|Bié jí. Jiǎnchá luósī le ma?|Tenang. Sudah periksa sekrupnya?
A|检查了，一颗也不少。|Jiǎnchá le, yì kē yě bù shǎo.|Sudah, tak kurang satu pun.
B|阀门呢？|Fámén ne?|Katupnya?
A|开着。配件也都是新的。|Kāi zhe. Pèijiàn yě dōu shì xīn de.|Terbuka. Suku cadangnya juga baru semua.
B|那插头呢？|Nà chātóu ne?|Kalau stekernya?
A|……啊，我去叫它“上班”。|… A, wǒ qù jiào tā "shàng bān".|...Ah, kusuruh dia “masuk kerja”.` }
    ],
    reading: { title: '大飞机的几百万个零件', id: 'Jutaan komponen pesawat besar', lines: `
一架大型客机有几百万个零件，从发动机到小小的螺丝，哪一个都不能出错。所以有人说，大飞机是“工业的皇冠”。|Yí jià dàxíng kèjī yǒu jǐbǎi wàn ge língjiàn, cóng fādòngjī dào xiǎoxiǎo de luósī, nǎ yí ge dōu bù néng chūcuò. Suǒyǐ yǒu rén shuō, dà fēijī shì "gōngyè de huángguān".|Sebuah pesawat penumpang besar punya jutaan komponen, dari mesin sampai sekrup kecil, tak satu pun boleh salah. Maka ada yang menyebut pesawat besar “mahkota industri”.
中国人的大飞机梦做了很久。一九八〇年，国产的“运-10”飞上了天空，可是因为种种原因，后来没有继续生产。|Zhōngguó rén de dà fēijī mèng zuò le hěn jiǔ. Yī jiǔ bā líng nián, guóchǎn de "Yùn-10" fēi shang le tiānkōng, kěshì yīnwèi zhǒngzhǒng yuányīn, hòulái méiyǒu jìxù shēngchǎn.|Impian orang Tiongkok akan pesawat besar sudah lama. Tahun 1980 “Yun-10” buatan dalam negeri terbang, tetapi karena berbagai sebab kemudian tidak diteruskan.
二十多年以后，国家决定重新开始，新飞机叫C919。|Èrshí duō nián yǐhòu, guójiā juédìng chóngxīn kāishǐ, xīn fēijī jiào C919.|Lebih dari dua puluh tahun kemudian negara memutuskan memulai lagi; pesawat barunya bernama C919.
工程师画了无数张图纸，做了一个又一个试验。有一位老师傅，专门用手打磨机器做不了的部件，误差比一根头发还细。|Gōngchéngshī huà le wúshù zhāng túzhǐ, zuò le yí ge yòu yí ge shìyàn. Yǒu yí wèi lǎoshīfù, zhuānmén yòng shǒu dǎmó jīqì zuò bu liǎo de bùjiàn, wùchā bǐ yì gēn tóufa hái xì.|Para insinyur menggambar rancangan yang tak terhitung dan melakukan uji demi uji. Seorang tukang senior khusus menghaluskan dengan tangan komponen yang tak bisa dikerjakan mesin; selisihnya lebih tipis dari sehelai rambut.
二〇一七年五月五日，C919在上海首飞成功，机场上很多人流下了眼泪。|Èr líng yī qī nián wǔyuè wǔ rì, C919 zài Shànghǎi shǒufēi chénggōng, jīchǎng shang hěn duō rén liú xià le yǎnlèi.|Pada 5 Mei 2017 C919 berhasil terbang perdana di Shanghai; banyak orang di bandara menitikkan air mata.
之后的五年，飞行员带着它去过最冷、最热、风最大的地方，检查它在各种情况下是不是安全。|Zhīhòu de wǔ nián, fēixíngyuán dài zhe tā qù guo zuì lěng, zuì rè, fēng zuì dà de dìfang, jiǎnchá tā zài gè zhǒng qíngkuàng xià shì bu shì ānquán.|Lima tahun berikutnya pilot membawanya ke tempat paling dingin, paling panas dan paling berangin untuk memeriksa keamanannya dalam segala keadaan.
二〇二三年五月二十八日，它第一次载着乘客，从上海飞到北京。|Èr líng èr sān nián wǔyuè èrshíbā rì, tā dì yī cì zài zhe chéngkè, cóng Shànghǎi fēidào Běijīng.|Pada 28 Mei 2023 untuk pertama kali ia membawa penumpang dari Shanghai ke Beijing.
一位乘客留下登机牌做纪念，他说：“我爸爸是造运-10的工人，这张票是替他买的。”|Yí wèi chéngkè liúxià dēngjīpái zuò jìniàn, tā shuō: "Wǒ bàba shì zào Yùn-10 de gōngrén, zhè zhāng piào shì tì tā mǎi de."|Seorang penumpang menyimpan pas naiknya sebagai kenangan, katanya: “Ayahku pekerja pembuat Yun-10, tiket ini kubeli mewakili beliau.”`,
      qs: [
        ['为什么说大飞机是“工业的皇冠”？', '零件多，不能出错', '颜色很漂亮', '只有皇帝能坐', '价格不高', 'Teks: 哪一个都不能出错。'],
        ['老师傅做什么？', '用手打磨部件', '开飞机', '卖票', '画图纸', 'Teks: 专门用手打磨机器做不了的部件'],
        ['C919什么时候第一次载客？', '二〇二三年五月', '二〇一七年五月', '一九八〇年', '二〇〇七年', 'Teks: 二〇二三年五月二十八日，它第一次载着乘客'],
        ['那位乘客的票是替谁买的？', '他爸爸', '他朋友', '飞行员', '工程师', 'Teks: 我爸爸是造运{Yùn}-10的工人，这张票是替他买的。']
      ] },
    note: `<p>Penerbangan komersial pertama C919 adalah MU9191 milik China Eastern dari Hongqiao, Shanghai, ke Beijing. Penumpang dengan pas naik di akhir bacaan adalah tokoh rekaan.</p>
<p>Kosakata bantu: <b>刹车</b> (shāchē) rem, <b>轮胎</b> (lúntāi) ban, <b>加热</b> (jiārè) memanaskan, <b>燃烧</b> (ránshāo) terbakar, <b>插头</b> (chātóu) steker, <b>皇冠</b> (huángguān) mahkota, <b>误差</b> (wùchā) selisih, <b>首飞</b> (shǒufēi) penerbangan perdana, <b>登机牌</b> (dēngjīpái) pas naik pesawat.</p>
<p>Kata dari pelajaran berikutnya: <b>划算</b> (huásuàn) menguntungkan.</p>`
  },
  {
    id: '7-26', title: 'Mengelola perusahaan', zh: '三百多年的药铺',
    goals: ['Membicarakan pendirian, struktur dan strategi perusahaan', 'Membedakan 创, 开办, 筹办 dan 组建', 'Membaca kisah toko obat Tongrentang'],
    words: `
并购|bìnggòu|merger dan akuisisi|7
撤换|chèhuàn|mengganti (orang)|7
筹办|chóubàn|mempersiapkan|7
筹划|chóuhuà|merencanakan|7
出任|chūrèn|menjabat sebagai|7
创|chuàng|menciptakan|7
创始人|chuàngshǐrén|pendiri|7
促成|cùchéng|mewujudkan|7
带头人|dàitóurén|pelopor|7
到位|dàowèi|siap di tempat, tepat|7
调度|diàodù|mengatur penugasan|7
董事|dǒngshì|anggota dewan direksi|7
董事会|dǒngshìhuì|dewan direksi|7
发起人|fāqǐrén|pemrakarsa|7
孵化|fūhuà|menetaskan, inkubasi|7
高效|gāoxiào|efisien|7
管家|guǎnjiā|pengurus rumah|7
开办|kāibàn|membuka (usaha)|7
开发区|kāifāqū|kawasan pengembangan|7
跨国|kuàguó|lintas negara|7
理念|lǐniàn|gagasan dasar|7
理事|lǐshì|pengurus, anggota dewan|7
领军|lǐngjūn|memimpin barisan|7
流程|liúchéng|alur kerja|7
拍板|pāibǎn|mengetuk keputusan|7
牵头|qiāntóu|memimpin prakarsa|7
人选|rénxuǎn|calon orang|7
商讨|shāngtǎo|bermusyawarah|7
设|shè|menyediakan, mendirikan|7
剔除|tīchú|membuang yang buruk|7
替换|tìhuàn|mengganti|7
填补|tiánbǔ|mengisi kekosongan|7
统筹|tǒngchóu|mengatur menyeluruh|7
妥|tuǒ|beres, tepat|7
拓展|tuòzhǎn|memperluas|7
外企|wàiqǐ|perusahaan asing|7
万无一失|wàn wú yì shī|dijamin tak meleset|7
稳妥|wěntuǒ|aman dan tepat|7
下海|xiàhǎi|terjun berbisnis|7
协作|xiézuò|bekerja sama|7
一把手|yìbǎshǒu|orang nomor satu|7
引领|yǐnlǐng|memimpin arah|7
引入|yǐnrù|memasukkan|7
用人|yòngrén|mempekerjakan orang|7
元老|yuánlǎo|sesepuh|7
远见|yuǎnjiàn|pandangan jauh|7
掌管|zhǎngguǎn|mengurus|7
招募|zhāomù|merekrut|7
召集|zhàojí|mengumpulkan orang|7
照办|zhàobàn|melaksanakan sesuai|7
征集|zhēngjí|mengumpulkan (karya)|7
整合|zhěnghé|mengintegrasikan|7
重任|zhòngrèn|tugas berat|7
重中之重|zhòng zhōng zhī zhòng|yang terpenting|7
主|zhǔ|utama, tuan|7
组建|zǔjiàn|membentuk|7`,
    grammar: [
      { t: 'Mendirikan: 创, 开办, 筹办, 组建, 创始人, 发起人, 元老, 下海, 孵化', zh: '开办公司 · 创始人之一', p: '<b>下海</b> secara harfiah “turun ke laut”: meninggalkan pekerjaan tetap untuk berdagang.',
        ex: `八十年代，他辞掉工作下海，创了自己的品牌。|Bāshí niándài, tā cídiào gōngzuò xiàhǎi, chuàng le zìjǐ de pǐnpái.|Tahun delapan puluhan dia keluar kerja, terjun berdagang dan menciptakan mereknya sendiri.
公司的创始人有三位，最早的员工都成了元老。|Gōngsī de chuàngshǐrén yǒu sān wèi, zuì zǎo de yuángōng dōu chéng le yuánlǎo.|Perusahaan itu punya tiga pendiri; karyawan paling awal kini jadi sesepuh.
学校正在筹办一个孵化中心，帮助学生开办公司。|Xuéxiào zhèngzài chóubàn yí ge fūhuà zhōngxīn, bāngzhù xuésheng kāibàn gōngsī.|Sekolah sedang menyiapkan pusat inkubasi untuk membantu siswa mendirikan perusahaan.
活动的发起人提议组建一个新团队。|Huódòng de fāqǐrén tíyì zǔjiàn yí ge xīn tuánduì.|Pemrakarsa kegiatan mengusulkan membentuk tim baru.` },
      { t: 'Pimpinan: 董事, 董事会, 理事, 一把手, 管家, 掌管, 拍板, 出任', zh: '出任经理 · 召开董事会', p: '',
        ex: `董事会一共有七名董事，大事由他们拍板。|Dǒngshìhuì yígòng yǒu qī míng dǒngshì, dàshì yóu tāmen pāibǎn.|Dewan direksi ada tujuh orang; urusan besar mereka yang memutuskan.
她出任总经理以后，成了公司的一把手。|Tā chūrèn zǒngjīnglǐ yǐhòu, chéng le gōngsī de yìbǎshǒu.|Setelah menjabat direktur utama dia menjadi orang nomor satu di perusahaan.
协会的理事每年选一次。|Xiéhuì de lǐshì měi nián xuǎn yí cì.|Pengurus perhimpunan dipilih setahun sekali.
从前，大家族里的钱由管家掌管。|Cóngqián, dàjiāzú li de qián yóu guǎnjiā zhǎngguǎn.|Dulu uang keluarga besar dipegang oleh kepala rumah tangga.` },
      { t: 'Memimpin tim: 带头人, 牵头, 领军, 引领, 统筹, 调度, 协作, 高效, 流程', zh: '由…牵头 · 分工协作', p: '<b>调度</b> dibaca diàodù.',
        ex: `这个项目由北京大学牵头，五家公司协作。|Zhège xiàngmù yóu Běijīng Dàxué qiāntóu, wǔ jiā gōngsī xiézuò.|Proyek ini dipimpin Universitas Peking dengan kerja sama lima perusahaan.
她是这个行业的领军人物，引领了技术的方向。|Tā shì zhège hángyè de lǐngjūn rénwù, yǐnlǐng le jìshù de fāngxiàng.|Dia tokoh terkemuka di bidang ini dan memimpin arah teknologinya.
村里的致富带头人是个年轻姑娘。|Cūn li de zhìfù dàitóurén shì ge niánqīng gūniang.|Pelopor kemakmuran desa itu seorang gadis muda.
经理统筹安排，车辆统一调度，工作非常高效。|Jīnglǐ tǒngchóu ānpái, chēliàng tǒngyī diàodù, gōngzuò fēicháng gāoxiào.|Manajer mengatur menyeluruh, kendaraan dikoordinasi terpadu, kerja sangat efisien.
新流程省了一半时间。|Xīn liúchéng shěng le yíbàn shíjiān.|Alur kerja baru menghemat separuh waktu.` },
      { t: 'Orang: 招募, 用人, 人选, 重任, 撤换, 替换, 到位, 召集', zh: '合适的人选 · 担当重任', p: '',
        ex: `公司正在招募人才，经理的人选还没有定。|Gōngsī zhèngzài zhāomù réncái, jīnglǐ de rénxuǎn hái méiyǒu dìng.|Perusahaan sedang merekrut tenaga berbakat, calon manajernya belum ditetapkan.
用人要看能力，不看关系。|Yòngrén yào kàn nénglì, bú kàn guānxi.|Memakai orang harus melihat kemampuan, bukan koneksi.
他虽然年轻，却能担当重任。|Tā suīrán niánqīng, què néng dāndāng zhòngrèn.|Meski muda, dia mampu memikul tugas berat.
负责人被撤换了，新的人员三天内到位。|Fùzé rén bèi chèhuàn le, xīn de rényuán sān tiān nèi dàowèi.|Penanggung jawabnya diganti, petugas baru siap dalam tiga hari.
他召集大家开会，说要替换旧设备。|Tā zhàojí dàjiā kāi huì, shuō yào tìhuàn jiù shèbèi.|Dia mengumpulkan semua orang untuk rapat dan berkata peralatan lama harus diganti.` },
      { t: 'Strategi: 筹划, 商讨, 征集, 理念, 远见, 重中之重, 主, 填补, 剔除', zh: '商讨方案 · 经营理念', p: '',
        ex: `公司向顾客征集意见，然后一起商讨。|Gōngsī xiàng gùkè zhēngjí yìjiàn, ránhòu yìqǐ shāngtǎo.|Perusahaan mengumpulkan pendapat pelanggan lalu membahasnya bersama.
他们筹划了两年，产品填补了市场的空白。|Tāmen chóuhuà le liǎng nián, chǎnpǐn tiánbǔ le shìchǎng de kòngbái.|Mereka merencanakan dua tahun; produknya mengisi kekosongan pasar.
有远见的老板把质量看成重中之重。|Yǒu yuǎnjiàn de lǎobǎn bǎ zhìliàng kànchéng zhòng zhōng zhī zhòng.|Bos yang berpandangan jauh menganggap mutu sebagai yang terpenting.
这家店的理念是“顾客为主，利润为次”。|Zhè jiā diàn de lǐniàn shì "gùkè wéizhǔ, lìrùn wéi cì".|Prinsip toko ini “pelanggan utama, laba kedua”.
不合格的产品要剔除，不能卖给顾客。|Bù hégé de chǎnpǐn yào tīchú, bù néng mài gěi gùkè.|Produk yang tak memenuhi syarat harus disingkirkan, tak boleh dijual.` },
      { t: 'Memperbesar: 拓展, 并购, 跨国, 外企, 开发区, 引入, 整合, 设, 促成', zh: '拓展市场 · 跨国公司', p: '',
        ex: `这家跨国公司在开发区设了一个新厂。|Zhè jiā kuàguó gōngsī zài kāifāqū shè le yí ge xīnchǎng.|Perusahaan multinasional ini mendirikan pabrik baru di kawasan pengembangan.
她在外企工作，负责拓展中国市场。|Tā zài wàiqǐ gōngzuò, fùzé tuòzhǎn Zhōngguó shìchǎng.|Dia bekerja di perusahaan asing, bertugas memperluas pasar Tiongkok.
两位老同学促成了这次并购。|Liǎng wèi lǎo tóngxué cùchéng le zhè cì bìnggòu.|Dua teman sekolah lama memperantarai akuisisi ini.
并购以后，先整合两边的团队，再引入新技术。|Bìnggòu yǐhòu, xiān zhěnghé liǎngbiān de tuánduì, zài yǐnrù xīn jìshù.|Setelah akuisisi, satukan dulu tim kedua pihak, baru masukkan teknologi baru.` },
      { t: 'Hati-hati: 妥, 稳妥, 万无一失, 照办', zh: '安排妥了 · 稳妥的办法', p: '',
        ex: `合同要看三遍，这样才稳妥。|Hétong yào kàn sān biàn, zhèyàng cái wěntuǒ.|Kontrak harus dibaca tiga kali, barulah aman.
事情都办妥了，保证万无一失。|Shìqing dōu bàntuǒ le, bǎozhèng wàn wú yì shī.|Semua sudah beres, dijamin tak akan gagal.
老板说什么，他都照办，从来不问为什么。|Lǎobǎn shuō shénme, tā dōu zhàobàn, cóngláibù wèn wèishénme.|Apa pun kata bos dilaksanakannya, tak pernah bertanya kenapa.` }
    ],
    dialogs: [
      { title: 'Rapat strategi', lines: `
A|王总，我有个想法，能让公司高效十倍。|Wáng zǒng, wǒ yǒu ge xiǎngfǎ, néng ràng gōngsī gāoxiào shí bèi.|Pak Wang, saya punya ide yang bisa membuat perusahaan sepuluh kali lebih efisien.
B|哦？说说看。|Ó? Shuōshuo kàn.|Oh? Coba katakan.
A|少开会。每周只开一次。|Shǎo kāi huì. Měi zhōu zhǐ kāi yí cì.|Kurangi rapat. Seminggu cukup sekali.
B|好！这个理念有远见，我们马上商讨。|Hǎo! Zhège lǐniàn yǒu yuǎnjiàn, wǒmen mǎshàng shāngtǎo.|Bagus! Gagasan yang berpandangan jauh, segera kita bahas.
A|怎么商讨？|Zěnme shāngtǎo?|Bagaimana membahasnya?
B|明天开会，后天开会，周五再开个总结会。|Míngtiān kāi huì, hòutiān kāi huì, zhōuwǔ zài kāi ge zǒngjié huì.|Besok rapat, lusa rapat, Jumat rapat kesimpulan.` }
    ],
    reading: { title: '三百多年的药铺', id: 'Toko obat berusia tiga ratus tahun lebih', lines: `
北京有一家药铺，一六六九年开张，今天还在卖药，它就是同仁堂。|Běijīng yǒu yì jiā yàopù, yī liù liù jiǔ nián kāizhāng, jīntiān hái zài mài yào, tā jiù shì Tóngréntáng.|Di Beijing ada sebuah toko obat yang dibuka tahun 1669 dan sampai hari ini masih menjual obat: Tongrentang.
创始人乐显扬是清朝宫里的医官。他说，“可以养生，可以救人”的事，只有医药最好。|Chuàngshǐrén Yuè Xiǎnyáng shì Qīngcháo gōng li de yīguān. Tā shuō, "kěyǐ yǎngshēng, kěyǐ jiùrén" de shì, zhǐyǒu yīyào zuìhǎo.|Pendirinya, Yue Xianyang, adalah tabib istana Qing. Katanya, untuk “merawat hidup dan menolong orang”, yang terbaik hanyalah pengobatan.
后来，他的儿子整理了几百个药方，在书里写下了两句话：“炮制虽繁必不敢省人工，品味虽贵必不敢减物力。”|Hòulái, tā de érzi zhěnglǐ le jǐbǎi ge yàofāng, zài shū li xiěxià le liǎng jù huà: "Páozhì suī fán bì bù gǎn shěng réngōng, pǐnwèi suī guì bì bù gǎn jiǎn wùlì."|Kemudian putranya menyusun ratusan resep dan menulis dua kalimat di dalam bukunya: “Sekalipun pembuatannya rumit, takkan berani menghemat tenaga; sekalipun bahannya mahal, takkan berani mengurangi mutu.”
意思是，做药的过程再复杂，也不能偷懒；材料再贵，也不能少放。|Yìsi shì, zuò yào de guòchéng zài fùzá, yě bù néng tōulǎn; cáiliào zài guì, yě bù néng shǎo fàng.|Artinya, serumit apa pun membuat obat, jangan malas; semahal apa pun bahannya, jangan dikurangi.
可是，药放在瓶子里，少放一点儿，谁会知道呢？同仁堂的回答是：“修合无人见，存心有天知。”做药的时候没有人看见，但是你的心，天知道。|Kěshì, yào fàng zài píngzi li, shǎo fàng yìdiǎnr, shéi huì zhīdào ne? Tóngréntáng de huídá shì: "Xiū hé wúrén jiàn, cúnxīn yǒu tiān zhī." Zuò yào de shíhou méiyǒu rén kànjiàn, dànshì nǐ de xīn, tiān zhīdào.|Namun obat ada di dalam botol; kalau dikurangi sedikit, siapa yang tahu? Jawaban Tongrentang: “Saat meracik tak ada yang melihat, niat hati diketahui langit.”
从一七二三年开始，皇宫里的药也由同仁堂供应，一做就是一百八十八年。|Cóng yī qī èr sān nián kāishǐ, huánggōng li de yào yě yóu Tóngréntáng gōngyìng, yí zuò jiù shì yìbǎi bāshíbā nián.|Mulai tahun 1723 obat untuk istana pun dipasok Tongrentang, selama seratus delapan puluh delapan tahun.
皇帝早就没有了，药铺还在。能让一家店活三百年的，不是秘方，是两个字：“不敢”。|Huángdì zǎojiù méiyǒu le, yàopù hái zài. Néng ràng yì jiā diàn huó sānbǎi nián de, bú shì mìfāng, shì liǎng ge zì: "Bù gǎn".|Kaisar sudah lama tiada, toko obatnya masih ada. Yang membuat sebuah toko hidup tiga ratus tahun bukan resep rahasia, melainkan dua kata: “tidak berani”.`,
      qs: [
        ['同仁堂是什么时候开张的？', '一六六九年', '一七二三年', '一八八八年', '一九六九年', 'Teks: 一六六九年开张，今天还在卖药'],
        ['创始人原来是做什么的？', '宫里的医官', '卖菜的商人', '农民', '董事长', 'Teks: 创始人乐显扬是清朝宫里的医官。'],
        ['“必不敢省人工”是什么意思？', '做药不能偷懒', '不能多用人', '要省钱', '不敢做药', 'Teks: 做药的过程再复杂，也不能偷懒'],
        ['“存心有天知”说的是什么？', '没有人看见也要诚实', '天气很重要', '药要放在外面', '皇帝什么都知道', 'Teks: 做药的时候没有人看见，但是你的心，天知道。']
      ] },
    note: `<p>Tongrentang memasok obat istana dari tahun 1723 sampai runtuhnya Dinasti Qing, melewati delapan kaisar. Dua baris semboyannya berasal dari buku resep keluarga tahun 1706.</p>
<p>Kosakata bantu: <b>设备</b> (shèbèi) peralatan, <b>空白</b> (kòngbái) kekosongan, <b>利润</b> (lìrùn) laba, <b>药铺</b> (yàopù) toko obat, <b>炮制</b> (páozhì) mengolah bahan obat, <b>繁</b> (fán) rumit, <b>修合</b> (xiūhé) meracik obat, <b>存心</b> (cúnxīn) niat hati, <b>皇宫</b> (huánggōng) istana kaisar.</p>
<p>Kata dari pelajaran berikutnya: <b>辞</b> (cí) mengundurkan diri, <b>从来不</b> (cóngláibù) tidak pernah, <b>开张</b> (kāizhāng) mulai buka usaha.</p>`
  },
  {
    id: '7-27', title: 'Karier dan pekerjaan', zh: '一个被踩过的本子',
    goals: ['Membicarakan lamaran, masa percobaan dan pergantian kerja', 'Membedakan 辞职, 辞退, 离职 dan 下岗', 'Membaca cerita tentang wawancara kerja'],
    words: `
差错|chācuò|kesalahan|7
察看|chákàn|memeriksa|7
出山|chūshān|turun gunung, kembali bertugas|7
出头|chūtóu|menonjol, tampil membela|7
穿小鞋|chuānxiǎoxié|mempersulit bawahan diam-diam|7
辞|cí|mengundurkan diri|7
辞呈|cíchéng|surat pengunduran diri|7
辞去|cíqù|melepas jabatan|7
辞退|cítuì|memberhentikan|7
从业|cóngyè|bekerja di bidang|7
大包大揽|dà bāo dà lǎn|mengambil alih semuanya|7
怠工|dàigōng|mogok pelan, bermalas kerja|7
担负|dānfù|memikul|7
递交|dìjiāo|menyerahkan|7
第一线|dìyīxiàn|garis depan|7
多劳多得|duō láo duō dé|banyak kerja banyak hasil|7
繁重|fánzhòng|berat dan banyak|7
饭碗|fànwǎn|mangkuk nasi, pekerjaan|7
负有|fùyǒu|memikul (tanggung jawab)|7
工会|gōnghuì|serikat pekerja|7
工作量|gōngzuòliàng|beban kerja|7
公事|gōngshì|urusan dinas|7
雇|gù|menyewa tenaga|7
雇员|gùyuán|karyawan|7
雇主|gùzhǔ|majikan|7
过硬|guòyìng|benar-benar mumpuni|7
核对|héduì|mencocokkan|7
会场|huìchǎng|tempat rapat|7
活儿|huór|pekerjaan|7
棘手|jíshǒu|pelik|7
肩负|jiānfù|memikul (tugas)|7
兼|jiān|merangkap|7
兼顾|jiāngù|memperhatikan keduanya|7
兼任|jiānrèn|merangkap jabatan|7
交接|jiāojiē|serah terima|7
接班|jiēbān|menggantikan giliran|7
接班人|jiēbānrén|penerus|7
接手|jiēshǒu|mengambil alih|7
接替|jiētì|menggantikan|7
进度|jìndù|kemajuan kerja|7
苦力|kǔlì|kuli|7
劳累|láolèi|letih bekerja|7
离职|lízhí|keluar kerja|7
轮换|lúnhuàn|bergiliran|7
面面俱到|miàn miàn jù dào|memperhatikan semua sisi|7
谋生|móushēng|mencari nafkah|7
年薪|niánxīn|gaji tahunan|7
聘|pìn|mengontrak|7
聘任|pìnrèn|mengangkat (jabatan)|7
聘用|pìnyòng|mempekerjakan|7
前辈|qiánbèi|senior|7
前任|qiánrèn|pendahulu, mantan|7
人手|rénshǒu|tenaga kerja|7
任职|rènzhí|menjabat|7
上岗|shànggǎng|mulai bertugas|7
上司|shàngsi|atasan|7
上头|shàngtou|atasan, atas|7
生涯|shēngyá|karier|7
胜任|shèngrèn|mampu mengemban|7
时间表|shíjiānbiǎo|jadwal|7
使唤|shǐhuan|menyuruh-nyuruh|7
试用|shìyòng|masa percobaan|7
试用期|shìyòngqī|masa percobaan kerja|7
所属|suǒshǔ|yang dibawahi|7
跳槽|tiàocáo|pindah kerja|7
头衔|tóuxián|gelar jabatan|7
下岗|xiàgǎng|kena PHK|7
下级|xiàjí|bawahan|7
业|yè|bidang usaha|7
业绩|yèjì|prestasi kerja|7
夜班|yèbān|giliran malam|7
一技之长|yí jì zhī cháng|satu keahlian|7
移交|yíjiāo|menyerahterimakan|7
在职|zàizhí|sedang bekerja|7
职业病|zhíyèbìng|penyakit akibat kerja|7
职员|zhíyuán|pegawai|7
专人|zhuānrén|petugas khusus|7
专职|zhuānzhí|penuh waktu|7
着落|zhuóluò|kejelasan, tempat bernaung|7
资历|zīlì|riwayat kerja|7`,
    grammar: [
      { t: 'Merekrut: 聘, 聘用, 聘任, 雇, 雇员, 雇主, 试用, 试用期, 上岗', zh: '试用期三个月 · 培训上岗', p: '<b>聘用</b> lebih resmi daripada <b>雇</b>.',
        ex: `公司聘用了五名新职员，试用期三个月。|Gōngsī pìnyòng le wǔ míng xīn zhíyuán, shìyòngqī sān ge yuè.|Perusahaan mempekerjakan lima pegawai baru dengan masa percobaan tiga bulan.
先试用一个月，合格了才能正式上岗。|Xiān shìyòng yí ge yuè, hégé le cáinéng zhèngshì shànggǎng.|Dicoba sebulan dulu, kalau memenuhi syarat baru resmi bekerja.
学校聘任她当教授。|Xuéxiào pìnrèn tā dāng jiàoshòu.|Universitas mengangkatnya menjadi guru besar.
雇主要跟雇员签合同，这是法律规定的。|Gùzhǔ yào gēn gùyuán qiānhétóng, zhè shì fǎlǜ guīdìng de.|Majikan harus menandatangani kontrak dengan karyawan, itu ketentuan hukum.
饭店雇了两个人洗碗，还想再聘一位厨师。|Fàndiàn gù le liǎng ge rén xǐwǎn, hái xiǎng zài pìn yí wèi chúshī.|Restoran mempekerjakan dua orang pencuci piring dan ingin merekrut seorang koki lagi.` },
      { t: 'Berhenti: 辞, 辞呈, 辞去, 辞退, 离职, 下岗, 跳槽, 炒鱿鱼', zh: '递交辞呈 · 被公司辞退', p: '<b>辞去</b> atas kemauan sendiri; <b>辞退</b> diberhentikan perusahaan.',
        ex: `他向上司递交了辞呈，下个月离职。|Tā xiàng shàngsi dìjiāo le cíchéng, xià ge yuè lízhí.|Dia menyerahkan surat pengunduran diri kepada atasan dan keluar bulan depan.
她辞去了经理的职务，回家照顾孩子。|Tā cíqù le jīnglǐ de zhíwù, huí jiā zhàogù háizi.|Dia melepas jabatan manajer dan pulang mengurus anak.
他常常怠工，最后被公司辞退了。|Tā chángcháng dàigōng, zuìhòu bèi gōngsī cítuì le.|Dia sering bermalas-malasan, akhirnya diberhentikan perusahaan.
九十年代，很多工人下岗，只好重新谋生。|Jiǔshí niándài, hěn duō gōngrén xiàgǎng, zhǐhǎo chóngxīn móushēng.|Tahun sembilan puluhan banyak buruh di-PHK dan terpaksa mencari nafkah baru.
听说你要跳槽？那边的年薪高吗？|Tīngshuō nǐ yào tiàocáo? Nàbiān de niánxīn gāo ma?|Kudengar kamu mau pindah kerja? Gaji setahunnya tinggi di sana?
那时候人人想要一个铁饭碗，辞职的人很少。|Nà shíhou rénrén xiǎng yào yí ge tiěfànwǎn, cí zhí de rén hěn shǎo.|Waktu itu semua orang ingin pekerjaan tetap, jarang yang mengundurkan diri.` },
      { t: 'Jabatan: 任职, 兼任, 兼, 头衔, 上司, 上头, 下级, 职员, 所属', zh: '在公司任职 · 直属上司', p: '',
        ex: `他在银行任职，还兼任大学的老师。|Tā zài yínháng rènzhí, hái jiānrèn dàxué de lǎoshī.|Dia bekerja di bank dan merangkap dosen.
她是校长兼语文老师。|Tā shì xiàozhǎng jiān yǔwén lǎoshī.|Dia kepala sekolah merangkap guru bahasa.
名片上的头衔很长，其实他只管一个人。|Míngpiàn shang de tóuxián hěn cháng, qíshí tā zhǐ guǎn yí ge rén.|Gelar di kartu namanya panjang, padahal bawahannya cuma satu orang.
这是上头的决定，下级只能照办。|Zhè shì shàngtou de juédìng, xiàjí zhǐ néng zhàobàn.|Ini keputusan atasan, bawahan tinggal melaksanakan.
请写清你所属的部门。|Qǐng xiěqīng nǐ suǒshǔ de bùmén.|Tuliskan dengan jelas bagian tempatmu bekerja.` },
      { t: 'Beban kerja: 工作量, 繁重, 劳累, 苦力, 活儿, 夜班, 担负, 肩负, 第一线, 多劳多得', zh: '上夜班 · 任务繁重', p: '',
        ex: `工作量太大，她劳累过度，病倒了。|Gōngzuòliàng tài dà, tā láolèi guòdù, bìngdǎo le.|Beban kerjanya terlalu besar, dia kelelahan lalu jatuh sakit.
护士上夜班很辛苦，肩负的责任也重。|Hùshi shang yèbān hěn xīnkǔ, jiānfù de zérèn yě zhòng.|Perawat bertugas malam sangat berat, tanggung jawab di pundaknya pun besar.
农忙的时候，地里的活儿十分繁重。|Nóngmáng de shíhou, dìli de huór shífēn fánzhòng.|Saat musim sibuk, pekerjaan di sawah sangat berat.
从前，码头上的苦力一天只能吃一顿饱饭。|Cóngqián, mǎtou shang de kǔlì yì tiān zhǐ néng chī yí dùn bǎo fàn.|Dulu kuli pelabuhan sehari hanya bisa makan kenyang sekali.
厂里实行多劳多得，大家都有干劲。|Chǎng li shíxíng duō láo duō dé, dàjiā dōu yǒu gànjìn.|Pabrik menerapkan siapa banyak bekerja banyak menerima, semua bersemangat.
他六十岁了，还站在生产的第一线。|Tā liùshí suì le, hái zhàn zài shēngchǎn de dìyīxiàn.|Usianya enam puluh, masih berdiri di garis depan produksi.
工程队担负着修桥的任务。|Gōngchéngduì dānfù zhe xiūqiáo de rènwu.|Tim teknik memikul tugas memperbaiki jembatan.` },
      { t: 'Mampu dan berprestasi: 胜任, 过硬, 资历, 一技之长, 业绩, 业, 从业, 生涯, 出头, 着落', zh: '胜任工作 · 业绩突出', p: '',
        ex: `她资历不深，可是技术过硬，完全能胜任。|Tā zīlì bù shēn, kěshì jìshù guòyìng, wánquán néng shèngrèn.|Pengalamannya belum lama, tetapi keterampilannya mumpuni, sepenuhnya mampu.
有一技之长，走到哪儿都有饭吃。|Yǒu yí jì zhī cháng, zǒudào nǎr dōu yǒu fàn chī.|Punya satu keahlian, ke mana pun pergi bisa makan.
他从业三十年，业绩一直是全公司第一。|Tā cóngyè sānshí nián, yèjì yìzhí shì quán gōngsī dì yī.|Tiga puluh tahun berkarier, prestasinya selalu nomor satu di perusahaan.
俗话说“业精于勤”，运动员的生涯就是练习。|Súhuàshuō "yè jīngyú qín", yùndòngyuán de shēngyá jiù shì liànxí.|Kata pepatah “keahlian terasah oleh ketekunan”; karier atlet adalah latihan.
熬了十年，他终于出头了。|Áo le shí nián, tā zhōngyú chūtóu le.|Setelah bertahan sepuluh tahun, akhirnya dia berhasil.
工作有了着落，父母也放心了。|Gōngzuò yǒu le zhuóluò, fùmǔ yě fàng xīn le.|Pekerjaannya sudah pasti, orang tua pun tenang.
公司里的前辈常常指点新来的人。|Gōngsī li de qiánbèi chángcháng zhǐdiǎn xīn lái de rén.|Para senior di kantor sering membimbing orang baru.` },
      { t: 'Bekerja sehari-hari: 进度, 时间表, 核对, 差错, 公事, 会场, 察看, 专人, 专职, 人手', zh: '按时间表 · 人手不够', p: '',
        ex: `按照时间表，工程的进度慢了两周。|Ànzhào shíjiānbiǎo, gōngchéng de jìndù màn le liǎng zhōu.|Menurut jadwal, kemajuan proyek terlambat dua minggu.
会计把数字核对了三遍，没有差错。|Kuàijì bǎ shùzì héduì le sān biàn, méiyǒu chācuò.|Akuntan mencocokkan angkanya tiga kali, tak ada kesalahan.
明天开大会，领导先去会场察看了一下。|Míngtiān kāi dàhuì, lǐngdǎo xiān qù huìchǎng chákàn le yíxià.|Besok rapat besar, pimpinan lebih dulu memeriksa tempatnya.
我们人手不够，没有专人负责打扫。|Wǒmen rénshǒu bú gòu, méiyǒu zhuānrén fùzé dǎsǎo.|Tenaga kami kurang, tak ada petugas khusus kebersihan.
她原来是兼职，现在是专职律师了。|Tā yuánlái shì jiānzhí, xiànzài shì zhuānzhí lǜshī le.|Dulu dia paruh waktu, sekarang pengacara purnawaktu.
公事公办，不能因为是朋友就照顾。|Gōngshì gōngbàn, bù néng yīnwèi shì péngyou jiù zhàogù.|Urusan dinas harus menurut aturan, tak boleh diistimewakan karena teman.
在职学习虽然累，但是很有用。|Zàizhí xuéxí suīrán lèi, dànshì hěn yǒuyòng.|Belajar sambil bekerja memang lelah, tetapi berguna.` },
      { t: 'Serah terima: 交接, 移交, 接手, 接替, 接班, 接班人, 前任, 轮换', zh: '办理交接 · 培养接班人', p: '',
        ex: `前任经理把文件都移交给了我。|Qiánrèn jīnglǐ bǎ wénjiàn dōu yíjiāo gěi le wǒ.|Manajer sebelumnya menyerahkan semua berkas kepadaku.
早班的人走，夜班的人来接班，两个小时轮换一次。|Zǎo bān de rén zǒu, yèbān de rén lái jiēbān, liǎng ge xiǎoshí lúnhuàn yí cì.|Orang giliran pagi pulang, giliran malam menggantikan, bergiliran tiap dua jam.
老赵要退休了，正在培养接班人。|Lǎo Zhào yào tuì xiū le, zhèngzài péiyǎng jiēbānrén.|Lao Zhao akan pensiun dan sedang membina penggantinya.
谁来接替他，还没有决定，交接只好推迟。|Shéi lái jiētì tā, hái méiyǒu juédìng, jiāojiē zhǐhǎo tuīchí.|Siapa penggantinya belum diputuskan, serah terima terpaksa ditunda.
这个项目很棘手，没有人愿意接手。|Zhège xiàngmù hěn jíshǒu, méiyǒu rén yuànyì jiēshǒu.|Proyek ini pelik, tak ada yang mau mengambil alih.` },
      { t: 'Hubungan di kantor: 穿小鞋, 大包大揽, 面面俱到, 使唤, 工会, 兼顾, 职业病, 负有, 出山', zh: '给人穿小鞋 · 兼顾家庭', p: '<b>穿小鞋</b> “memakaikan sepatu sempit”: sengaja mempersulit seseorang.',
        ex: `他批评过上司，后来总被穿小鞋。|Tā pīpíng guo shàngsi, hòulái zǒng bèi chuānxiǎoxié.|Dia pernah mengkritik atasan, sejak itu selalu dipersulit.
经理大包大揽，什么都自己做，结果哪件也没做好。|Jīnglǐ dà bāo dà lǎn, shénme dōu zìjǐ zuò, jiéguǒ nǎ jiàn yě méi zuòhǎo.|Manajer memborong semua pekerjaan sendiri, akhirnya tak satu pun beres.
报告要抓住重点，不必面面俱到。|Bàogào yào zhuāzhù zhòngdiǎn, bú bì miàn miàn jù dào.|Laporan harus menangkap pokoknya, tak perlu mencakup semuanya.
别把新来的人当佣人使唤。|Bié bǎ xīn lái de rén dàng yōngrén shǐhuan.|Jangan menyuruh-nyuruh orang baru seperti pembantu.
有问题可以找工会，工会负有保护工人的责任。|Yǒu wèntí kěyǐ zhǎo gōnghuì, gōnghuì fùyǒu bǎohù gōngrén de zérèn.|Kalau ada masalah bisa ke serikat pekerja; serikat bertanggung jawab melindungi pekerja.
要兼顾工作和家庭，真不容易。|Yào jiāngù gōngzuò hé jiātíng, zhēn bù róngyì.|Menyeimbangkan kerja dan keluarga sungguh tidak mudah.
老师咽喉常常疼，这是一种职业病。|Lǎoshī yānhóu chángcháng téng, zhè shì yì zhǒng zhíyèbìng.|Tenggorokan guru sering sakit, ini penyakit akibat kerja.
老专家退休多年，这次又被请出山了。|Lǎo zhuānjiā tuì xiū duō nián, zhè cì yòu bèi qǐng chūshān le.|Pakar tua yang lama pensiun itu kali ini diminta turun gunung lagi.` }
    ],
    dialogs: [
      { title: 'Wawancara', lines: `
A|你为什么从上一家公司离职？|Nǐ wèishénme cóng shàng yì jiā gōngsī lízhí?|Kenapa Anda keluar dari perusahaan sebelumnya?
B|公司搬家了。|Gōngsī bān jiā le.|Perusahaannya pindah.
A|搬到很远的地方吗？|Bāndào hěn yuǎn de dìfang ma?|Pindah ke tempat jauh?
B|不知道，他们没有告诉我地址。|Bù zhīdào, tāmen méiyǒu gàosu wǒ dìzhǐ.|Tidak tahu, mereka tidak memberi tahu saya alamatnya.
A|……那你有什么一技之长？|… Nà nǐ yǒu shénme yí jì zhī cháng?|...Lalu apa keahlian Anda?
B|我心态好。|Wǒ xīntài hǎo.|Mental saya kuat.` }
    ],
    reading: { title: '一个被踩过的本子', id: 'Buku catatan yang terinjak', lines: `
一家公司要招一名职员，来了三十多个人。小林是最后一个。|Yì jiā gōngsī yào zhāo yì míng zhíyuán, lái le sānshí duō ge rén. Xiǎo Lín shì zuìhòu yí ge.|Sebuah perusahaan mencari seorang pegawai, lebih dari tiga puluh orang datang. Xiao Lin yang terakhir.
她在走廊里看见地上有个本子，上面已经有好几个脚印。前面的人都从旁边走过去，好像没看见。|Tā zài zǒuláng li kànjiàn dìshang yǒu ge běnzi, shàngmiàn yǐjīng yǒu hǎo jǐ ge jiǎoyìn. Qiánmiàn de rén dōu cóng pángbiān zǒu guòqu, hǎoxiàng méi kànjiàn.|Di lorong dia melihat sebuah buku di lantai, sudah ada beberapa jejak sepatu di atasnya. Orang-orang di depannya lewat di samping seolah tak melihat.
小林把本子捡起来，擦干净，放在经理的桌子上，说：“这可能是哪位同事丢的。”|Xiǎo Lín bǎ běnzi jiǎn qǐlai, cā gānjìng, fàng zài jīnglǐ de zhuōzi shang, shuō: "Zhè kěnéng shì nǎwèi tóngshì diū de."|Xiao Lin memungutnya, membersihkannya, dan meletakkannya di meja manajer: “Mungkin ini milik rekan yang tercecer.”
刘经理问了几个问题，她有的会，有的不会。不会的，她就老实说：“这个我不懂，不过我可以学。”|Liú jīnglǐ wèn le jǐ ge wèntí, tā yǒude huì, yǒude bú huì. Bú huì de, tā jiù lǎoshishuō: "Zhège wǒ bù dǒng, búguò wǒ kěyǐ xué."|Manajer Liu mengajukan beberapa pertanyaan; ada yang bisa dijawabnya, ada yang tidak. Yang tak bisa dijawabnya jujur: “Ini saya tidak paham, tapi saya bisa belajar.”
第二天，她接到了电话：“你被录取了，下周上岗。”|Dì èr tiān, tā jiēdào le diànhuà: "Nǐ bèi lùqǔ le, xiàzhōu shànggǎng."|Keesokan harinya dia menerima telepon: “Anda diterima, minggu depan mulai bekerja.”
小林很吃惊：“别人的资历都比我好，为什么是我？”|Xiǎo Lín hěn chī jīng: "Biérén de zīlì dōu bǐ wǒ hǎo, wèishénme shì wǒ?"|Xiao Lin terkejut: “Pengalaman yang lain lebih baik, kenapa saya?”
经理笑了：“那个本子是我放的。技术可以在试用期里学，把别人的东西当一回事，这个很难教。”|Jīnglǐ xiào le: "Nàge běnzi shì wǒ fàng de. Jìshù kěyǐ zài shìyòngqī li xué, bǎ biérén de dōngxi dàng yìhuíshì, zhège hěn nán jiào."|Manajer tertawa: “Buku itu saya yang taruh. Keterampilan bisa dipelajari selama masa percobaan; memedulikan milik orang lain sulit diajarkan.”
很多年以后，小林也当了经理。每次招人以前，她都会在走廊里放一个旧本子。|Hěn duō nián yǐhòu, Xiǎo Lín yě dāng le jīnglǐ. Měi cì zhāo rén yǐqián, tā dūhuì zài zǒuláng li fàng yí ge jiù běnzi.|Bertahun-tahun kemudian Xiao Lin pun menjadi manajer. Setiap kali hendak merekrut, dia menaruh sebuah buku tua di lorong.`,
      qs: [
        ['小林在走廊里做了什么？', '把本子捡起来擦干净', '从旁边走过去', '踩了本子一脚', '把本子带回家', 'Teks: 小林把本子捡起来，擦干净'],
        ['不会的问题，小林怎么回答？', '老实说不懂，可以学', '不说话', '随便说一个答案', '问别的人', 'Teks: 这个我不懂，不过我可以学。'],
        ['本子是谁放的？', '刘经理', '一位同事', '小林', '前面的人', 'Teks: 那个本子是我放的。'],
        ['小林当经理以后常做什么？', '在走廊里放旧本子', '自己打扫走廊', '只看资历', '不再招人', 'Teks: 她都会在走廊里放一个旧本子。']
      ] },
    note: `<p>Cerita ini karangan, tetapi motif “ujian tersembunyi” seperti ini populer dalam buku bacaan Tiongkok tentang dunia kerja. <b>业精于勤</b> berasal dari esai Han Yu (768–824).</p>
<p>Kosakata bantu: <b>走廊</b> (zǒuláng) lorong, <b>脚印</b> (jiǎoyìn) jejak kaki, <b>捡</b> (jiǎn) memungut, <b>录取</b> (lùqǔ) menerima (calon), <b>名片</b> (míngpiàn) kartu nama, <b>码头</b> (mǎtou) dermaga, <b>律师</b> (lǜshī) pengacara, <b>会计</b> (kuàijì) akuntan, <b>当一回事</b> (dàng yì huí shì) menganggap penting.</p>
<p>Kata dari pelajaran berikutnya: <b>俗话说</b> (súhuàshuō) kata pepatah, <b>指点</b> (zhǐdiǎn) memberi petunjuk, <b>老实说</b> (lǎoshishuō) sejujurnya, <b>一回事</b> (yìhuíshì) perkara yang sama.</p>`
  },
  {
    id: '7-28', title: 'Jual beli', zh: '“戒欺”的匾',
    goals: ['Menawar, membandingkan harga dan mengembalikan barang', 'Membedakan 低价, 廉价, 平价 dan 划算', 'Membaca kisah papan “Jangan menipu” di Hu Qing Yu Tang'],
    words: `
保修|bǎoxiū|garansi|7
暴利|bàolì|laba berlebihan|7
标签|biāoqiān|label|7
产地|chǎndì|daerah asal|7
厂家|chǎngjiā|produsen|7
驰名|chímíng|ternama|7
大宗|dàzōng|partai besar|7
代理人|dàilǐrén|agen|7
代言人|dàiyánrén|duta merek, juru bicara|7
倒卖|dǎomài|menjadi calo|7
低价|dījià|harga rendah|7
顶级|dǐngjí|kelas teratas|7
订单|dìngdān|pesanan|7
订购|dìnggòu|memesan|7
兜售|dōushòu|menjajakan|7
返还|fǎnhuán|mengembalikan|7
仿制|fǎngzhì|meniru|7
高昂|gāo'áng|mahal|7
购|gòu|membeli|7
光顾|guānggù|berkunjung (pelanggan)|7
贵重|guìzhòng|berharga|7
红火|hónghuo|laris, ramai|7
划算|huásuàn|menguntungkan|7
换成|huànchéng|menukar menjadi|7
换取|huànqǔ|menukarkan demi|7
回馈|huíkuì|memberi balik|7
货物|huòwù|barang dagangan|7
假冒|jiǎmào|palsu|7
价位|jiàwèi|tingkat harga|7
贱|jiàn|murah, hina|7
交付|jiāofù|menyerahkan|7
开张|kāizhāng|mulai buka usaha|7
看中|kànzhòng|jatuh hati pada|7
亏本|kuīběn|rugi modal|7
老字号|lǎozìhao|toko lama ternama|7
礼品|lǐpǐn|hadiah|7
连锁店|liánsuǒdiàn|toko waralaba|7
廉价|liánjià|murah|7
劣质|lièzhì|bermutu buruk|7
零售|língshòu|eceran|7
买不起|mǎibuqǐ|tak sanggup beli|7
名贵|míngguì|mahal dan langka|7
拍卖|pāimài|melelang|7
赔钱|péiqián|merugi, ganti rugi|7
配送|pèisòng|mengantar barang|7
平价|píngjià|harga wajar|7
契约|qìyuē|kontrak|7
倾销|qīngxiāo|dumping|7
清单|qīngdān|daftar|7
商贩|shāngfàn|pedagang kecil|7
实体|shítǐ|fisik, badan|7
实物|shíwù|barang nyata|7
售价|shòujià|harga jual|7
水货|shuǐhuò|barang selundupan|7
索赔|suǒpéi|menuntut ganti rugi|7
掏钱|tāoqián|merogoh kantong|7
特产|tèchǎn|oleh-oleh khas|7
甜头|tiántou|keuntungan manis|7
退回|tuìhuí|mengembalikan|7
违约|wéiyuē|ingkar kontrak|7
物流|wùliú|logistik|7
销|xiāo|menjual|7
销量|xiāoliàng|volume penjualan|7
小贩|xiǎofàn|pedagang asongan|7
性价比|xìngjiàbǐ|nilai guna dibanding harga|7
逾期|yúqī|lewat tenggat|7
预售|yùshòu|prapenjualan|7
展览会|zhǎnlǎnhuì|pameran|7
招揽|zhāolǎn|menarik (pelanggan)|7
招牌|zhāopai|papan nama, andalan|7
折扣|zhékòu|potongan harga|7
值钱|zhíqián|bernilai|7
专柜|zhuānguì|gerai khusus|7
专卖店|zhuānmàidiàn|toko resmi|7
做生意|zuòshēngyi|berdagang|7`,
    grammar: [
      { t: 'Harga: 售价, 价位, 低价, 廉价, 平价, 高昂, 折扣, 划算, 性价比, 贱', zh: '打折扣 · 性价比高', p: '',
        ex: `这台冰箱售价三千，打九折，很划算。|Zhè tái bīngxiāng shòujià sānqiān, dǎ jiǔ zhé, hěn huásuàn.|Kulkas ini harganya tiga ribu, diskon sepuluh persen, menguntungkan.
廉价的东西不一定差，要看性价比。|Liánjià de dōngxi bù yídìng chà, yào kàn xìngjiàbǐ.|Barang murah belum tentu jelek, lihat perbandingan mutu dan harganya.
你想买什么价位的？平价的在左边。|Nǐ xiǎng mǎi shénme jiàwèi de? Píngjià de zài zuǒbian.|Mau yang kisaran harga berapa? Yang harga terjangkau di sebelah kiri.
名贵的药材价格高昂，普通人买不起。|Míngguì de yàocái jiàgé gāo'áng, pǔtōngrén mǎibuqǐ.|Bahan obat langka harganya mahal, orang biasa tak mampu beli.
苹果太多，卖得很贱，果农赔钱了。|Píngguǒ tài duō, mài de hěn jiàn, guǒnóng péiqián le.|Apel terlalu banyak, dijual sangat murah, petani buah merugi.
“双十一”那天折扣大，很多人低价买了一堆用不着的东西。|"Shuāng Shíyī" nà tiān zhékòu dà, hěn duō rén dījià mǎi le yì duī yòng bu zháo de dōngxi.|Pada “Hari 11-11” diskonnya besar, banyak orang membeli murah setumpuk barang tak terpakai.` },
      { t: 'Merek dan mutu: 老字号, 招牌, 驰名, 顶级, 产地, 厂家, 标签, 特产, 代言人', zh: '百年老字号 · 驰名中外', p: '',
        ex: `这家老字号的招牌挂了一百多年，驰名中外。|Zhè jiā lǎozìhao de zhāopai guà le yìbǎi duō nián, chímíng zhōng wài.|Papan nama toko tua ini tergantung seratus tahun lebih, terkenal di dalam dan luar negeri.
标签上写着产地和厂家。|Biāoqiān shang xiě zhe chǎndì hé chǎngjiā.|Pada label tertulis tempat asal dan produsennya.
这瓶酒是法国的特产，算是顶级的。|Zhè píng jiǔ shì Fǎguó de tèchǎn, suàn shì dǐngjí de.|Anggur ini hasil khas Prancis, tergolong kelas atas.
这个牌子请了明星做代言人，售价马上涨了一倍。|Zhège páizi qǐng le míngxīng zuò dàiyánrén, shòujià mǎshàng zhǎng le yí bèi.|Merek ini memakai bintang sebagai duta, harganya langsung dua kali lipat.` },
      { t: 'Tempat berjualan: 专卖店, 连锁店, 专柜, 展览会, 商贩, 小贩, 零售, 实体, 红火', zh: '连锁店 · 实体店', p: '',
        ex: `网上生意红火，实体店却越来越少。|Wǎngshàng shēngyi hónghuo, shítǐdiàn què yuè lái yuè shǎo.|Bisnis daring laris manis, toko fisik justru makin sedikit.
这个品牌在商场有专柜，在步行街有专卖店。|Zhège pǐnpái zài shāngchǎng yǒu zhuānguì, zài bùxíngjiē yǒu zhuānmàidiàn.|Merek ini punya gerai di mal dan toko khusus di jalan pejalan kaki.
他从一个卖面的小贩，做到有五十家连锁店。|Tā cóng yí ge mài miàn de xiǎofàn, zuò dào yǒu wǔshí jiā liánsuǒdiàn.|Dari penjual mi keliling dia berkembang hingga punya lima puluh toko cabang.
市场里的商贩一边兜售，一边喊：“便宜了！”|Shìchǎng li de shāngfàn yìbiān dōushòu, yìbiān hǎn: "Piányi le!"|Pedagang di pasar menjajakan sambil berteriak: “Murah, murah!”
这里只批发，不零售。|Zhèlǐ zhǐ pīfā, bù língshòu.|Di sini hanya grosir, tidak eceran.
展览会上可以看到实物，还能当场下订单。|Zhǎnlǎnhuì shang kěyǐ kàndào shíwù, hái néng dāngchǎng xià dìngdān.|Di pameran bisa melihat barang aslinya, bisa pula langsung memesan.` },
      { t: 'Memesan dan mengirim: 订单, 订购, 预售, 购, 配送, 物流, 清单, 交付, 货物, 大宗', zh: '网上订购 · 免费配送', p: '',
        ex: `新手机还在预售，订购以后两周才交付。|Xīn shǒujī hái zài yùshòu, dìnggòu yǐhòu liǎng zhōu cái jiāofù.|Ponsel baru masih pra-pesan, dua minggu setelah dipesan baru diserahkan.
物流很快，早上下的订单，晚上就配送到家。|Wùliú hěn kuài, zǎoshang xià de dìngdān, wǎnshang jiù pèisòng dào jiā.|Pengirimannya cepat, dipesan pagi, malam sudah diantar ke rumah.
请按清单检查货物，少了请马上说。|Qǐng àn qīngdān jiǎnchá huòwù, shǎo le qǐng mǎshàng shuō.|Periksa barang menurut daftar, kalau kurang segera beri tahu.
购物时别忘了要发票。|Gòuwù shí bié wàng le yào fāpiào.|Saat berbelanja jangan lupa minta faktur.
这家公司只做大宗买卖。|Zhè jiā gōngsī zhǐ zuò dàzōng mǎi mài.|Perusahaan ini hanya melayani transaksi besar.` },
      { t: 'Untung dan rugi: 做生意, 亏本, 赔钱, 暴利, 销量, 销, 倾销, 倒卖, 甜头', zh: '亏本买卖 · 尝到甜头', p: '',
        ex: `做生意有赚有赔，亏本也很正常。|Zuò shēngyi yǒu zhuàn yǒu péi, kuīběn yě hěn zhèngcháng.|Berdagang ada untung ada rugi, rugi pun wajar.
他倒卖球票，赚的是暴利，后来被罚了。|Tā dǎomài qiúpiào, zhuàn de shì bàolì, hòulái bèi fá le.|Dia calo tiket pertandingan, untungnya besar, lalu didenda.
尝到了甜头，他又开了两家店。|Chángdào le tiántou, tā yòu kāi le liǎng jiā diàn.|Setelah merasakan untungnya, dia membuka dua toko lagi.
薄利多销，价格低了，销量就上去了。|Bólì duō xiāo, jiàgé dī le, xiāoliàng jiù shàngqu le.|Untung tipis penjualan banyak: harga turun, penjualan naik.
为了抢市场，他们把产品倾销到国外。|Wèile qiǎng shìchǎng, tāmen bǎ chǎnpǐn qīngxiāo dào guówài.|Demi merebut pasar mereka membanting harga produk di luar negeri.` },
      { t: 'Menarik pembeli: 光顾, 招揽, 开张, 礼品, 回馈, 看中, 掏钱, 值钱, 贵重', zh: '招揽顾客 · 看中一件衣服', p: '',
        ex: `新店开张，免费送礼品招揽顾客。|Xīndiàn kāizhāng, miǎnfèi sòng lǐpǐn zhāolǎn gùkè.|Toko baru buka, membagikan hadiah gratis untuk menarik pelanggan.
欢迎光顾！为了回馈老顾客，今天全场八折。|Huānyíng guānggù! Wèile huíkuì lǎo gùkè, jīntiān quán chǎng bā zhé.|Selamat datang! Sebagai balas budi bagi pelanggan setia, hari ini semua diskon dua puluh persen.
太太看中了一条裙子，我只好掏钱。|Tàitai kànzhòng le yì tiáo qúnzi, wǒ zhǐhǎo tāoqián.|Istriku tertarik pada sebuah rok, aku terpaksa merogoh kocek.
贵重物品请自己保管。|Guìzhòng wùpǐn qǐng zìjǐ bǎoguǎn.|Barang berharga harap dijaga sendiri.
这个旧花瓶看着不起眼，其实很值钱，拍卖的时候卖了十万。|Zhège jiù huāpíng kàn zhe bùqǐyǎn, qíshí hěn zhíqián, pāimài de shíhou mài le shí wàn.|Vas tua ini tampak biasa, padahal bernilai; di lelang laku seratus ribu.` },
      { t: 'Palsu dan pengaduan: 假冒, 劣质, 水货, 仿制, 保修, 退回, 换取, 换成, 返还, 索赔, 违约, 逾期, 契约, 代理人', zh: '假冒产品 · 保修一年', p: '',
        ex: `假冒的、劣质的产品可以退回，商店要返还全部的钱。|Jiǎmào de, lièzhì de chǎnpǐn kěyǐ tuìhuí, shāngdiàn yào fǎnhuán quánbù de qián.|Produk palsu dan bermutu rendah bisa dikembalikan, toko harus mengembalikan seluruh uang.
水货便宜，可是没有保修。|Shuǐhuò piányi, kěshì méiyǒu bǎoxiū.|Barang pasar gelap murah, tetapi tanpa garansi.
这件不是真的，是仿制的。|Zhè jiàn bú shì zhēn de, shì fǎngzhì de.|Yang ini bukan asli, melainkan tiruan.
能不能换成大一号的？|Néng bu néng huànchéng dà yí hào de?|Bisa ditukar dengan satu ukuran lebih besar?
从前的人用粮食换取布和盐。|Cóngqián de rén yòng liángshi huànqǔ bù hé yán.|Orang zaman dulu menukar gandum dengan kain dan garam.
对方逾期没有交货，已经违约，我们可以索赔。|Duìfāng yúqī méiyǒu jiāohuò, yǐjīng wéiyuē, wǒmen kěyǐ suǒpéi.|Pihak sana terlambat menyerahkan barang, sudah melanggar kontrak, kita bisa menuntut ganti rugi.
代理人代替老板签了契约。|Dàilǐrén dàitì lǎobǎn qiān le qìyuē.|Agen menandatangani perjanjian mewakili bos.` }
    ],
    dialogs: [
      { title: 'Menawar', lines: `
A|老板，这件多少钱？|Lǎobǎn, zhè jiàn duōshao qián?|Pak, yang ini berapa?
B|五百。不过看你有眼光，三百。|Wǔbǎi. Búguò kàn nǐ yǒu yǎnguāng, sānbǎi.|Lima ratus. Tapi karena seleramu bagus, tiga ratus.
A|八十。|Bāshí.|Delapan puluh.
B|八十？那我要亏本了！|Bāshí? Nà wǒ yào kuīběn le!|Delapan puluh? Aku rugi dong!
A|那算了，我走了。|Nà suàn le, wǒ zǒu le.|Ya sudah, aku pergi.
B|回来回来！八十就八十，我就当交个朋友。|Huílai huílai! Bāshí jiù bāshí, wǒ jiù dàng jiāo ge péngyou.|Sini, sini! Delapan puluh ya delapan puluh, anggap saja menambah teman.
A|既然是朋友，七十吧？|Jìrán shì péngyou, qīshí ba?|Kalau sudah teman, tujuh puluh ya?` }
    ],
    reading: { title: '“戒欺”的匾', id: 'Papan “Jangan menipu”', lines: `
走进杭州的老药店胡庆余堂，你会看到很多匾，都朝着外面，是给顾客看的。|Zǒujìn Hángzhōu de lǎo yàodiàn Húqìngyú Táng, nǐ huì kàndào hěn duō biǎn, dōu cháozhe wàimiàn, shì gěi gùkè kàn de.|Masuklah ke toko obat tua Hu Qing Yu Tang di Hangzhou; akan kaulihat banyak papan, semua menghadap ke luar, untuk dilihat pelanggan.
只有一块匾朝着里面，对着店员的柜台。上面写着两个大字：“戒欺”。|Zhǐyǒu yí kuài biǎn cháozhe lǐmiàn, duì zhe diànyuán de guìtái. Shàngmiàn xiě zhe liǎng ge dàzì: "Jiè qī".|Hanya satu papan yang menghadap ke dalam, ke arah meja pegawai. Di situ tertulis dua huruf besar: “戒欺”.
“戒”是不许，“欺”是欺骗。写字的人是商人胡雪岩，他就是这家店的主人。|"Jiè" shì bù xǔ, "qī" shì qīpiàn. Xiě zì de rén shì shāngrén Hú Xuěyán, tā jiù shì zhè jiā diàn de zhǔrén.|“戒” berarti dilarang, “欺” berarti menipu. Penulisnya saudagar Hu Xueyan, pemilik toko ini.
匾上说：做买卖都不能骗人，药关系到人的生命，更是绝对不可以。|Biǎn shang shuō: zuò mǎi mài dōu bù néng piàn rén, yào guānxi dào rén de shēngmìng, gèng shì juéduì bù kěyǐ.|Papan itu berkata: dalam dagang apa pun tak boleh menipu; obat menyangkut nyawa manusia, lebih-lebih tidak boleh.
店里还有一块匾，叫“真不二价”：东西是真的，价钱只有一个。|Diàn li hái yǒu yí kuài biǎn, jiào "zhēn bú èr jià": dōngxi shì zhēn de, jiàqián zhǐyǒu yí ge.|Di toko itu ada papan lain: “真不二价”, barangnya asli, harganya hanya satu.
据说，有一次，别的药店都降价抢生意，伙计很着急。胡雪岩说：“好药有好药的价钱，便宜了，就得少放东西。那不是降价，是骗人。”|Jùshuō, yǒu yí cì, biéde yàodiàn dōu jiàngjià qiǎng shēngyi, huǒji hěn zháojí. Hú Xuěyán shuō: "Hǎo yào yǒu hǎo yào de jiàqián, piányi le, jiù děi shǎo fàng dōngxi. Nà bú shì jiàngjià, shì piàn rén."|Konon suatu kali toko obat lain menurunkan harga untuk merebut pelanggan, para pegawai gelisah. Kata Hu Xueyan: “Obat bagus ada harganya. Kalau murah, bahannya harus dikurangi. Itu bukan menurunkan harga, itu menipu.”
胡雪岩后来破产了，可是药店留了下来，那块匾也留了下来。|Hú Xuěyán hòulái pòchǎn le, kěshì yàodiàn liú le xiàlai, nà kuài biǎn yě liú le xiàlai.|Kemudian Hu Xueyan bangkrut, tetapi toko obatnya bertahan, begitu pula papan itu.
给顾客看的话容易写，给自己看的话最难做到。|Gěi gùkè kàn dehuà róngyì xiě, gěi zìjǐ kàn dehuà zuì nán zuò dào.|Kata-kata untuk pelanggan mudah ditulis; kata-kata untuk diri sendiri paling sulit dilaksanakan.`,
      qs: [
        ['“戒欺”的匾是给谁看的？', '店员', '顾客', '皇帝', '别的药店', 'Teks: 只有一块匾朝着里面，对着店员的柜台。'],
        ['“戒欺”是什么意思？', '不许骗人', '不许降价', '欢迎光顾', '价钱便宜', 'Teks: “戒”是不许，“欺”是欺骗。'],
        ['胡雪岩为什么不愿意降价？', '降价就得少放东西', '他不缺钱', '伙计不同意', '顾客太多', 'Teks: 便宜了，就得少放东西。'],
        ['胡雪岩后来怎么样了？', '破产了', '当了皇帝', '关了药店', '去了国外', 'Teks: 胡雪岩后来破产了，可是药店留了下来']
      ] },
    note: `<p>Papan <b>戒欺</b> ditulis Hu Xueyan pada 1878 dan masih tergantung di Hangzhou. Kisah tentang perang harga beredar dalam cerita rakyat setempat, jadi anggaplah sebagai legenda.</p>
<p>Kosakata bantu: <b>匾</b> (biǎn) papan bertulisan, <b>戒</b> (jiè) menghindari, <b>欺骗</b> (qīpiàn) menipu, <b>柜台</b> (guìtái) meja toko, <b>伙计</b> (huǒji) pegawai toko, <b>降价</b> (jiàng jià) menurunkan harga, <b>批发</b> (pīfā) grosir, <b>发票</b> (fāpiào) faktur, <b>破产</b> (pò chǎn) bangkrut.</p>
<p>Kata dari pelajaran berikutnya: <b>普通人</b> (pǔtōngrén) orang biasa, <b>许</b> (xǔ) mengizinkan, <b>骗人</b> (piànrén) menipu.</p>`
  },
  {
    id: '7-29', title: 'Uang pribadi dan bank', zh: '爷爷付钱',
    goals: ['Mengurus tabungan, pinjaman, pajak dan tagihan', 'Membedakan 筹, 筹集, 筹措 dan 集资', 'Membaca cerita kakek yang belajar membayar lewat ponsel'],
    words: `
财力|cáilì|kemampuan finansial|7
充|chōng|mengisi (saldo)|7
筹|chóu|menggalang|7
筹措|chóucuò|menggalang dana|7
筹集|chóují|mengumpulkan dana|7
筹码|chóumǎ|alat tawar, chip|7
出资|chūzī|menanam modal|7
存折|cúnzhé|buku tabungan|7
大笔|dàbǐ|sejumlah besar (uang)|7
大款|dàkuǎn|orang kaya|7
抵消|dǐxiāo|menutup, mengimbangi|7
抵押|dǐyā|menggadaikan|7
定金|dìngjīn|uang muka|7
房地产|fángdìchǎn|properti|7
丰厚|fēnghòu|besar, berlimpah|7
富豪|fùháo|hartawan|7
富翁|fùwēng|orang kaya|7
富足|fùzú|berkecukupan|7
高额|gāo'é|jumlah besar|7
公积金|gōngjījīn|dana perumahan|7
股民|gǔmín|investor saham|7
股市|gǔshì|pasar saham|7
挂失|guàshī|melapor kehilangan|7
管理费|guǎnlǐfèi|biaya pengelolaan|7
行情|hángqíng|keadaan pasar|7
还款|huánkuǎn|membayar kembali|7
活期|huóqī|tabungan biasa|7
积蓄|jīxù|simpanan|7
集资|jízī|menghimpun dana|7
减免|jiǎnmiǎn|meringankan|7
交纳|jiāonà|membayar (iuran)|7
缴|jiǎo|membayar|7
缴费|jiǎofèi|membayar biaya|7
借条|jiètiáo|surat utang|7
津贴|jīntiē|tunjangan|7
巨额|jù'é|jumlah raksasa|7
开销|kāixiāo|pengeluaran|7
扣除|kòuchú|memotong|7
款项|kuǎnxiàng|dana|7
阔绰|kuòchuò|royal|7
利率|lìlǜ|suku bunga|7
免|miǎn|bebas|7
免除|miǎnchú|membebaskan dari|7
纳税|nàshuì|membayar pajak|7
纳税人|nàshuìrén|wajib pajak|7
凭证|píngzhèng|bukti|7
钱财|qiáncái|harta|7
欠条|qiàntiáo|surat utang|7
倾家荡产|qīng jiā dàng chǎn|bangkrut habis-habisan|7
收支|shōuzhī|pemasukan pengeluaran|7
手头|shǒutóu|di tangan, keuangan saat ini|7
税收|shuìshōu|penerimaan pajak|7
税务|shuìwù|perpajakan|7
算账|suànzhàng|menghitung, membuat perhitungan|7
透支|tòuzhī|menarik melebihi saldo|7
退休金|tuìxiūjīn|uang pensiun|7
拖欠|tuōqiàn|menunggak|7
网点|wǎngdiǎn|cabang layanan|7
信贷|xìndài|kredit|7
养老金|yǎnglǎojīn|dana pensiun|7
一毛不拔|yì máo bù bá|pelit sekali|7
英镑|yīngbàng|pound sterling|7
硬币|yìngbì|koin|7
余额|yú'é|saldo|7
债务|zhàiwù|utang|7
账单|zhàngdān|tagihan|7
折合|zhéhé|setara dengan|7
总额|zǒng'é|jumlah total|7`,
    grammar: [
      { t: 'Menabung: 存折, 活期, 利率, 积蓄, 余额, 挂失, 硬币, 网点', zh: '查询余额 · 活期存款', p: '',
        ex: `奶奶一辈子的积蓄都在这本存折里。|Nǎinai yíbèizi de jīxù dōu zài zhè běn cúnzhé li.|Tabungan nenek seumur hidup ada di buku tabungan ini.
活期的利率低，不过随时可以取。|Huóqī de lìlǜ dī, búguò suíshí kěyǐ qǔ.|Bunga tabungan biasa rendah, tetapi bisa diambil kapan saja.
银行卡丢了，要马上挂失。|Yínhángkǎ diū le, yào mǎshàng guàshī.|Kalau kartu bank hilang, segera laporkan agar diblokir.
余额不够，请先充钱。|Yú'é bú gòu, qǐng xiān chōng qián.|Saldonya tidak cukup, silakan isi dulu.
这家银行在全国有五千多个网点。|Zhè jiā yínháng zài quánguó yǒu wǔqiān duō ge wǎngdiǎn.|Bank ini punya lebih dari lima ribu cabang di seluruh negeri.
孩子把硬币都放进小猪里。|Háizi bǎ yìngbì dōu fàngjìn xiǎo zhū li.|Anak itu memasukkan semua koin ke celengan babi.` },
      { t: 'Pengeluaran: 开销, 收支, 算账, 账单, 手头, 总额, 折合, 英镑, 免', zh: '手头紧 · 收支平衡', p: '',
        ex: `月底一算账，开销比收入还多。|Yuèdǐ yí suànzhàng, kāixiāo bǐ shōurù hái duō.|Akhir bulan dihitung, pengeluaran lebih besar daripada pemasukan.
这个月手头有点儿紧，账单总额是八千。|Zhège yuè shǒutóu yǒudiǎnr jǐn, zhàngdān zǒng'é shì bāqiān.|Bulan ini keuangan agak ketat, total tagihannya delapan ribu.
收支平衡，日子才过得安稳。|Shōuzhī pínghéng, rìzi cái guò de ānwěn.|Pemasukan dan pengeluaran seimbang, barulah hidup tenang.
一英镑折合人民币九块多。|Yì yīngbàng zhéhé rénmínbì jiǔ kuài duō.|Satu pound setara sembilan yuan lebih.
老顾客可以免管理费。|Lǎo gùkè kěyǐ miǎn guǎnlǐfèi.|Pelanggan lama bebas biaya pengelolaan.` },
      { t: 'Berutang: 借条, 欠条, 债务, 拖欠, 还款, 透支, 抵押, 信贷, 凭证', zh: '写借条 · 按时还款', p: '',
        ex: `朋友借钱也要写借条，欠条就是凭证。|Péngyou jiè qián yě yào xiě jiètiáo, qiàntiáo jiù shì píngzhèng.|Meminjam uang ke teman pun harus menulis surat utang; itu buktinya.
信用卡透支以后要按时还款。|Xìnyòngkǎ tòuzhī yǐhòu yào ànshí huánkuǎn.|Setelah memakai kredit kartu, harus membayar tepat waktu.
他用房子抵押，向银行借了五十万。|Tā yòng fángzi dǐyā, xiàng yínháng jiè le wǔshí wàn.|Dia menjaminkan rumah dan meminjam lima ratus ribu dari bank.
公司拖欠工人的工资，债务越来越多。|Gōngsī tuōqiàn gōngrén de gōngzī, zhàiwù yuè lái yuè duō.|Perusahaan menunggak gaji pekerja, utangnya makin banyak.
信贷部门要先看你的收入。|Xìndài bùmén yào xiān kàn nǐ de shōurù.|Bagian kredit harus melihat penghasilanmu dulu.` },
      { t: 'Menggalang dana: 筹, 筹集, 筹措, 集资, 出资, 款项, 筹码, 巨额', zh: '筹集资金 · 款项到账', p: '<b>筹码</b> semula keping judi; kiasannya alat tawar.',
        ex: `大家出资出力，为他筹医疗费。|Dàjiā chūzī chūlì, wèi tā chóu yīliáofèi.|Semua menyumbang uang dan tenaga untuk biaya pengobatannya.
村民集资修路，三个月就筹集了二十万。|Cūnmín jízī xiūlù, sān ge yuè jiù chóují le èrshí wàn.|Warga patungan membangun jalan, tiga bulan terkumpul dua ratus ribu.
这么巨额的款项，一时很难筹措。|Zhème jù'é de kuǎnxiàng, yì shí hěn nán chóucuò.|Dana sebesar ini sulit dikumpulkan dalam waktu singkat.
技术是我们谈判的筹码。|Jìshù shì wǒmen tánpàn de chóumǎ.|Teknologi adalah alat tawar kita dalam perundingan.` },
      { t: 'Kaya: 富翁, 富豪, 大款, 富足, 丰厚, 财力, 钱财, 阔绰, 大笔, 高额', zh: '收入丰厚 · 出手阔绰', p: '',
        ex: `他年轻时很穷，老了却成了富翁。|Tā niánqīng shí hěn qióng, lǎo liǎoquè chéng le fùwēng.|Waktu muda dia miskin, setelah tua malah jadi jutawan.
那位富豪把大笔的钱送给了医院。|Nà wèi fùháo bǎ dàbǐ de qián sònggěi le yīyuàn.|Hartawan itu menyumbangkan uang dalam jumlah besar ke rumah sakit.
他出手阔绰，别人以为他是大款，其实都是借的。|Tā chūshǒu kuòchuò, biérén yǐwéi tā shì dàkuǎn, qíshí dōu shì jiè de.|Dia royal, orang mengira dia kaya raya, padahal semuanya pinjaman.
钱财是身外之物，生活富足不等于心里富足。|Qiáncái shì shēn wài zhī wù, shēnghuó fùzú bù děngyú xīnli fùzú.|Harta hanyalah benda di luar diri; hidup berkecukupan tak sama dengan hati yang kaya.
公司的财力有限，付不起高额的广告费。|Gōngsī de cáilì yǒuxiàn, fù bu qǐ gāo'é de guǎnggàofèi.|Kemampuan keuangan perusahaan terbatas, tak sanggup membayar iklan mahal.
这份工作报酬丰厚，可是很累。|Zhè fèn gōngzuò bàochóu fēnghòu, kěshì hěn lèi.|Bayaran pekerjaan ini besar, tetapi melelahkan.` },
      { t: 'Pajak dan tunjangan: 纳税, 纳税人, 税收, 税务, 缴, 缴费, 交纳, 扣除, 免除, 减免, 津贴', zh: '依法纳税 · 按月缴费', p: '',
        ex: `纳税是公民的义务，税收用来修路、办学校。|Nàshuì shì gōngmín de yìwù, shuìshōu yònglái xiūlù, bàn xuéxiào.|Membayar pajak adalah kewajiban warga; pajak dipakai membangun jalan dan sekolah.
税务局的人耐心地给纳税人解释。|Shuìwùjú de rén nàixīn de gěi nàshuìrén jiěshì.|Petugas kantor pajak menjelaskan dengan sabar kepada wajib pajak.
工资扣除税和保险以后，还剩六千。|Gōngzī kòuchú shuì hé bǎoxiǎn yǐhòu, hái shèng liùqiān.|Setelah dipotong pajak dan asuransi, gaji tersisa enam ribu.
每个月十号以前交纳水电费，可以在手机上缴。|Měi ge yuè shí hào yǐqián jiāonà shuǐdiànfèi, kěyǐ zài shǒujī shang jiǎo.|Bayar listrik dan air sebelum tanggal sepuluh tiap bulan, bisa lewat ponsel.
缴费的时候，请带上身份证。|Jiǎofèi de shíhou, qǐng dàishàng shēnfènzhèng.|Saat membayar, bawalah KTP.
家庭困难的学生可以减免学费，特别困难的全部免除。|Jiātíng kùnnan de xuésheng kěyǐ jiǎnmiǎn xuéfèi, tèbié kùnnan de quánbù miǎnchú.|Siswa dari keluarga kurang mampu bisa mendapat keringanan; yang sangat sulit dibebaskan sepenuhnya.
上夜班有津贴。|Shàng yèbān yǒu jīntiē.|Giliran malam ada tunjangannya.` },
      { t: 'Masa tua dan rumah: 退休金, 养老金, 公积金, 房地产, 定金, 管理费', zh: '领退休金 · 付定金', p: '',
        ex: `爷爷每个月领退休金，奶奶有养老金。|Yéye měi ge yuè lǐng tuìxiūjīn, nǎinai yǒu yǎnglǎojīn.|Kakek menerima uang pensiun tiap bulan, nenek punya tunjangan hari tua.
买房可以用公积金，先付两万定金。|Mǎifáng kěyǐ yòng gōngjījīn, xiān fù liǎngwàn dìngjīn.|Membeli rumah bisa memakai dana perumahan, bayar uang muka dua puluh ribu dulu.
这几年房地产不好做。|Zhè jǐ nián fángdìchǎn bù hǎo zuò.|Beberapa tahun ini bisnis properti sulit.` },
      { t: 'Saham dan sifat boros: 股市, 股民, 行情, 抵消, 倾家荡产, 一毛不拔', zh: '股市行情 · 倾家荡产', p: '',
        ex: `股市行情一好，人人都成了股民。|Gǔshì hángqíng yì hǎo, rénrén dōu chéng le gǔmín.|Begitu pasar saham bagus, semua orang jadi pemain saham.
今年赚的和去年亏的正好抵消。|Jīnnián zhuàn de hé qùnián kuī de zhènghǎo dǐxiāo.|Untung tahun ini pas menutup rugi tahun lalu.
他赌博赌得倾家荡产。|Tā dǔbó dǔ de qīng jiā dàng chǎn.|Dia berjudi sampai ludes hartanya.
那个有钱人一毛不拔，连一杯茶也不请。|Nàge yǒu qián rén yì máo bù bá, lián yì bēi chá yě bù qǐng.|Orang kaya itu pelitnya bukan main, secangkir teh pun tak mau mentraktir.` }
    ],
    dialogs: [
      { title: 'Pinjam uang', lines: `
A|老吴，借我一千块，下个月还你。|Lǎo Wú, jiè wǒ yìqiān kuài, xià ge yuè huán nǐ.|Lao Wu, pinjami aku seribu, bulan depan kukembalikan.
B|上个月借的还没还呢。|Shàng ge yuè jiè de hái méi huán ne.|Yang bulan lalu saja belum dikembalikan.
A|所以我要借一千，好还你上个月的。|Suǒyǐ wǒ yào jiè yìqiān, hǎo huán nǐ shàng ge yuè de.|Makanya aku pinjam seribu, untuk melunasi yang bulan lalu.
B|那下个月呢？|Nà xià ge yuè ne?|Lalu bulan depan?
A|下个月再借两千，把债务都算清楚。|Xià ge yuè zài jiè liǎngqiān, bǎ zhàiwù dōu suàn qīngchu.|Bulan depan pinjam dua ribu, biar semua utang beres.
B|你应该去银行工作。|Nǐ yīnggāi qù yínháng gōngzuò.|Kamu harusnya kerja di bank.` }
    ],
    reading: { title: '爷爷付钱', id: 'Kakek membayar', lines: `
爷爷今年七十八岁，出门还带着一个旧钱包，里面有硬币，有零钱，整整齐齐。|Yéye jīnnián qīshíbā suì, chū mén hái dài zhe yí ge jiù qiánbāo, lǐmiàn yǒu yìngbì, yǒu língqián, zhěngzhěngqíqí.|Kakek tahun ini tujuh puluh delapan, keluar rumah masih membawa dompet tua berisi koin dan uang kecil yang tertata rapi.
有一天，他去买菜，小贩说：“大爷，我没有零钱找，您扫码吧。”爷爷看着那张黑白的小图，不知道怎么办，只好空着手回来了。|Yǒu yì tiān, tā qù mǎi cài, xiǎofàn shuō: "Dàye, wǒ méiyǒu língqián zhǎo, nín sǎo mǎ ba." Yéye kàn zhe nà zhāng hēibái de xiǎo tú, bù zhīdào zěnme bàn, zhǐhǎo kōng zhuóshǒu huílai le.|Suatu hari dia membeli sayur; kata penjualnya: “Pak, saya tak punya kembalian, pindai kodenya saja.” Kakek memandangi gambar hitam putih kecil itu, tak tahu harus bagaimana, dan pulang dengan tangan kosong.
孙子小军知道了，说：“爷爷，我教您。”爷爷摇头：“钱摸得着才是钱。”|Sūnzi Xiǎojūn zhīdào le, shuō: "Yéye, wǒ jiào nín." Yéye yáo tóu: "Qián mō de zháo cái shì qián."|Cucunya, Xiaojun, tahu lalu berkata: “Kakek, aku ajari.” Kakek menggeleng: “Uang itu baru uang kalau bisa diraba.”
小军没有再劝，只是每天请爷爷“帮忙”买一瓶水，用他的手机付。第一次，爷爷按错了三遍；第十次，他已经比小军还快。|Xiǎojūn méiyǒu zài quàn, zhǐshì měi tiān qǐng yéye "bāng máng" mǎi yì píng shuǐ, yòng tā de shǒujī fù. Dì yī cì, yéye àn cuò le sān biàn; dì shí cì, tā yǐjīng bǐ Xiǎojūn hái kuài.|Xiaojun tak membujuk lagi, hanya tiap hari meminta kakek “menolong” membelikan sebotol air dan membayar dengan ponselnya. Pertama kali kakek salah tekan tiga kali; kali kesepuluh dia sudah lebih cepat daripada Xiaojun.
过年的时候，全家人坐在一起，小军的手机响了一声。他打开一看，是爷爷发来的红包，下面还有一行字：“摸不着的钱，也是爷爷的心意。”|Guònián de shíhou, quán jiārén zuò zài yìqǐ, Xiǎojūn de shǒujī xiǎng le yì shēng. Tā dǎkāi yí kàn, shì yéye fālai de hóngbāo, xiàmiàn hái yǒu yì xíng zì: "Mō bu zháo de qián, yě shì yéye de xīnyì."|Saat tahun baru seluruh keluarga berkumpul, ponsel Xiaojun berbunyi. Ternyata angpau dari kakek, dengan sebaris tulisan: “Uang yang tak bisa diraba pun tetap kasih sayang kakek.”
小军抬头看，爷爷正得意地喝茶。那个旧钱包还放在桌上，里面装着全家人的照片。|Xiǎojūn tái tóu kàn, yéye zhèng déyì de hē chá. Nàge jiù qiánbāo hái fàng zài zhuō shang, lǐmiàn zhuāng zhe quán jiārén de zhàopiàn.|Xiaojun menengadah; kakek sedang minum teh dengan bangga. Dompet tua itu masih di meja, isinya foto seluruh keluarga.`,
      qs: [
        ['爷爷为什么空着手回来？', '不会扫码', '没有带钱包', '菜太贵了', '小贩不在', 'Teks: 爷爷看着那张黑白的小图，不知道怎么办'],
        ['小军怎么教爷爷？', '每天请他帮忙买水', '给他一本书', '送他去上课', '买了新手机', 'Teks: 每天请爷爷“帮忙”买一瓶水，用他的手机付。'],
        ['过年时爷爷给小军发了什么？', '红包', '一瓶水', '旧钱包', '硬币', 'Teks: 是爷爷发来的红包'],
        ['旧钱包里现在有什么？', '全家人的照片', '很多硬币', '一张存折', '一张欠条', 'Teks: 里面装着全家人的照片。']
      ] },
    note: `<p>Cerita karangan. Di Tiongkok pembayaran dengan memindai kode QR lazim sampai ke pedagang kaki lima, tetapi menurut aturan bank sentral pedagang tidak boleh menolak uang tunai.</p>
<p>Kosakata bantu: <b>信用卡</b> (xìnyòngkǎ) kartu kredit, <b>工资</b> (gōngzī) gaji, <b>医疗费</b> (yīliáofèi) biaya pengobatan, <b>报酬</b> (bàochóu) imbalan, <b>赌博</b> (dǔbó) berjudi, <b>零钱</b> (língqián) uang kecil, <b>扫码</b> (sǎo mǎ) memindai kode, <b>心意</b> (xīnyì) ketulusan hati.</p>
<p>Kata dari pelajaran berikutnya: <b>了却</b> (liǎoquè) menuntaskan, <b>黑白</b> (hēibái) hitam putih.</p>`
  },
  {
    id: '7-30', title: 'Ekonomi negara', zh: '一张编号10101的执照',
    goals: ['Menjelaskan naik turunnya ekonomi', 'Memakai 上调, 下调, 攀升, 回落 untuk angka', 'Membaca kisah Zhang Huamei, pedagang perorangan pertama'],
    words: `
贬值|biǎnzhí|turun nilai|7
飙升|biāoshēng|melesat|7
不景气|bùjǐngqì|lesu|7
财经|cáijīng|keuangan dan ekonomi|7
产值|chǎnzhí|nilai produksi|7
低迷|dīmí|lesu|7
短缺|duǎnquē|kekurangan|7
恶性|èxìng|ganas, buruk|7
翻番|fānfān|berlipat dua|7
反弹|fǎntán|memantul, naik kembali|7
分割|fēngē|membagi-bagi|7
份额|fèn'é|pangsa|7
富强|fùqiáng|makmur dan kuat|7
工商界|gōngshāngjiè|dunia usaha|7
供求|gōngqiú|permintaan dan penawaran|7
关税|guānshuì|bea masuk|7
观望|guānwàng|menunggu dan melihat|7
国有|guóyǒu|milik negara|7
过剩|guòshèng|berlebih|7
合资|hézī|patungan modal|7
回落|huíluò|turun kembali|7
回升|huíshēng|naik kembali|7
紧缺|jǐnquē|langka|7
紧缩|jǐnsuō|mengetatkan|7
进出口|jìnchūkǒu|ekspor impor|7
经贸|jīngmào|ekonomi dan perdagangan|7
巨头|jùtóu|raksasa (usaha)|7
崛起|juéqǐ|bangkit|7
拉动|lādòng|mendorong|7
劳动力|láodònglì|tenaga kerja|7
劳务|láowù|jasa tenaga kerja|7
流入|liúrù|mengalir masuk|7
流失|liúshī|hilang, hanyut|7
内需|nèixū|permintaan dalam negeri|7
攀升|pānshēng|merangkak naik|7
贫富|pínfù|kaya miskin|7
贫穷|pínqióng|miskin|7
强劲|qiángjìng|kuat|7
人均|rénjūn|per kapita|7
弱势|ruòshì|lemah, rentan|7
上调|shàngtiáo|menaikkan|7
升温|shēngwēn|memanas|7
剩余|shèngyú|sisa|7
失业率|shīyèlǜ|tingkat pengangguran|7
市场经济|shì chǎng jīng jì|ekonomi pasar|7
势头|shìtou|momentum|7
水涨船高|shuǐ zhǎng chuán gāo|ikut naik bersama|7
顺差|shùnchā|surplus dagang|7
私营|sīyíng|swasta|7
私有|sīyǒu|milik pribadi|7
调控|tiáokòng|mengatur, mengendalikan|7
停业|tíngyè|menghentikan usaha|7
外贸|wàimào|perdagangan luar negeri|7
吸纳|xīnà|menyerap|7
下跌|xiàdiē|turun|7
下调|xiàtiáo|menurunkan|7
萧条|xiāotiáo|depresi, lesu|7
小康|xiǎokāng|cukup sejahtera|7
一揽子|yìlǎnzi|paket menyeluruh|7
增收|zēngshōu|menambah pendapatan|7`,
    grammar: [
      { t: 'Naik: 上调, 升温, 攀升, 飙升, 翻番, 回升, 反弹, 水涨船高, 增收', zh: '价格攀升 · 产值翻番', p: '<b>上调</b> dibaca shàngtiáo: menaikkan tarif.',
        ex: `油价上调，运费也水涨船高。|Yóujià shàngtiáo, yùnfèi yě shuǐ zhǎng chuán gāo.|Harga minyak dinaikkan, ongkos angkut pun ikut naik.
夏天，西瓜的价格先飙升，后来又回落了。|Xiàtiān, xīguā de jiàgé xiān biāoshēng, hòulái yòu huíluò le.|Musim panas harga semangka melonjak lalu turun lagi.
十年里，这个城市的产值翻番了。|Shí nián li, zhège chéngshì de chǎnzhí fānfān le.|Dalam sepuluh tahun nilai produksi kota ini berlipat dua.
旅游市场升温，酒店的收入不断攀升。|Lǚyóu shìchǎng shēngwēn, jiǔdiàn de shōurù búduàn pānshēng.|Pasar wisata memanas, pendapatan hotel terus naik.
今年玉米的收成好，农民增收了。|Jīnnián yùmǐ de shōuchéng hǎo, nóngmín zēngshōu le.|Tahun ini panen jagung bagus, pendapatan petani naik.
股市跌了一个月，今天终于反弹，经济也在回升。|Gǔshì diē le yí ge yuè, jīntiān zhōngyú fǎntán, jīngjì yě zài huíshēng.|Bursa saham turun sebulan, hari ini akhirnya berbalik naik, ekonomi pun membaik.` },
      { t: 'Turun: 下调, 下跌, 回落, 贬值, 低迷, 萧条, 不景气, 停业, 弱势', zh: '市场低迷 · 货币贬值', p: '',
        ex: `经济不景气，街上很多商店停业了。|Jīngjì bùjǐngqì, jiē shang hěn duō shāngdiàn tíngyè le.|Ekonomi lesu, banyak toko di jalan tutup.
货币贬值，同样的钱买的东西少了。|Huòbì biǎnzhí, tóngyàng de qián mǎi de dōngxi shǎo le.|Mata uang melemah, uang yang sama membeli lebih sedikit.
市场低迷，房价连续三个月下跌。|Shìchǎng dīmí, fángjià liánxù sān ge yuè xiàdiē.|Pasar lesu, harga rumah turun tiga bulan berturut-turut.
为了帮助企业，政府下调了税率。|Wèile bāngzhù qǐyè, zhèngfǔ xiàtiáo le shuìlǜ.|Untuk membantu perusahaan, pemerintah menurunkan tarif pajak.
三十年代的大萧条让千万人失去了工作。|Sānshí niándài de dà xiāotiáo ràng qiānwàn rén shīqù le gōngzuò.|Depresi besar tahun tiga puluhan membuat jutaan orang kehilangan pekerjaan.
社会应该帮助弱势的人。|Shèhuì yīnggāi bāngzhù ruòshì de rén.|Masyarakat harus membantu orang yang lemah.` },
      { t: 'Penawaran dan permintaan: 供求, 短缺, 紧缺, 过剩, 剩余, 市场经济, 恶性', zh: '供求关系 · 产能过剩', p: '',
        ex: `在市场经济里，价格由供求决定。|Zài shì chǎng jīng jì li, jiàgé yóu gōngqiú juédìng.|Dalam ekonomi pasar harga ditentukan penawaran dan permintaan.
东西短缺，价格就高；东西过剩，价格就低。|Dōngxi duǎnquē, jiàgé jiù gāo; dōngxi guòshèng, jiàgé jiù dī.|Barang langka harganya tinggi, barang berlebih harganya rendah.
那年煤很紧缺，家家把剩余的都存起来。|Nà nián méi hěn jǐnquē, jiājiā bǎ shèngyú de dōu cún qǐlai.|Tahun itu batu bara langka, setiap rumah menyimpan sisanya.
两家公司不停地降价，变成了恶性竞争。|Liǎng jiā gōngsī bù tíng de jiàngjià, biànchéng le èxìng jìngzhēng.|Kedua perusahaan terus menurunkan harga hingga jadi persaingan tak sehat.` },
      { t: 'Perdagangan luar negeri: 进出口, 外贸, 经贸, 关税, 顺差, 流入, 流失, 观望', zh: '对外贸易 · 贸易顺差', p: '',
        ex: `出口比进口多，叫贸易顺差。|Chū kǒu bǐ jìn kǒu duō, jiào màoyì shùnchā.|Ekspor lebih besar daripada impor disebut surplus perdagangan.
降低关税以后，进出口都增加了。|Jiàngdī guānshuì yǐhòu, jìnchūkǒu dōu zēngjiā le.|Setelah tarif bea diturunkan, ekspor dan impor sama-sama naik.
两国签了经贸合作的协议，外资大量流入。|Liǎng guó qiān le jīngmào hézuò de xiéyì, wàizī dàliàng liúrù.|Kedua negara menandatangani perjanjian kerja sama dagang, modal asing masuk deras.
做外贸的企业都在观望，不敢投资。|Zuò wàimào de qǐyè dōu zài guānwàng, bù gǎn tóuzī.|Perusahaan ekspor-impor semua menunggu, tak berani berinvestasi.
待遇太低，人才就会流失。|Dàiyù tài dī, réncái jiù huì liúshī.|Kalau perlakuannya buruk, tenaga berbakat akan pergi.` },
      { t: 'Kepemilikan: 国有, 私有, 私营, 合资, 巨头, 份额, 分割, 工商界', zh: '国有企业 · 市场份额', p: '',
        ex: `这家私营企业比国有的还大。|Zhè jiā sīyíng qǐyè bǐ guóyǒu de hái dà.|Perusahaan swasta ini lebih besar daripada yang milik negara.
三大巨头分割了市场，小公司只有很少的份额。|Sān dà jùtóu fēngē le shìchǎng, xiǎo gōngsī zhǐyǒu hěn shǎo de fèn'é.|Tiga raksasa membagi pasar, perusahaan kecil hanya kebagian sedikit.
工商界的代表参观了那家合资工厂。|Gōngshāngjiè de dàibiǎo cānguān le nà jiā hézī gōngchǎng.|Wakil kalangan usaha mengunjungi pabrik patungan itu.
私有的财产受法律保护。|Sīyǒu de cáichǎn shòu fǎlǜ bǎohù.|Harta pribadi dilindungi hukum.` },
      { t: 'Tenaga kerja dan kesejahteraan: 劳动力, 劳务, 吸纳, 失业率, 人均, 小康, 贫富, 贫穷, 富强', zh: '人均收入 · 过上小康生活', p: '',
        ex: `服务业吸纳了大量的劳动力，失业率下降了。|Fúwùyè xīnà le dàliàng de láodònglì, shīyèlǜ xià jiàng le.|Sektor jasa menyerap banyak tenaga kerja, angka pengangguran turun.
村里人出国做劳务，把钱寄回家。|Cūn li rén chūguó zuò láowù, bǎ qián jì huí jiā.|Warga desa bekerja di luar negeri dan mengirim uang ke rumah.
人均收入提高了，很多家庭过上了小康生活。|Rénjūn shōurù tígāo le, hěn duō jiātíng guò shang le xiǎokāng shēnghuó.|Pendapatan per kapita naik, banyak keluarga hidup berkecukupan.
摆脱贫穷不容易，缩小贫富差距更难。|Bǎituō pínqióng bù róngyì, suōxiǎo pínfù chājù gèng nán.|Lepas dari kemiskinan tak mudah, memperkecil jurang kaya miskin lebih sulit.
国家富强，人民才能安居乐业。|Guójiā fùqiáng, Rénmín cáinéng ānjū lèyè.|Bila negara kaya dan kuat, barulah rakyat hidup tenteram.` },
      { t: 'Kebijakan: 调控, 紧缩, 内需, 拉动, 一揽子, 势头, 强劲, 崛起, 财经', zh: '宏观调控 · 拉动内需', p: '',
        ex: `政府推出一揽子计划，拉动内需。|Zhèngfǔ tuīchū yìlǎnzi jìhuà, lādòng nèixū.|Pemerintah meluncurkan paket kebijakan untuk mendorong permintaan dalam negeri.
财经新闻说，今年的发展势头强劲。|Cáijīng xīnwén shuō, jīnnián de fāzhǎn shìtou qiángjìng.|Berita ekonomi mengatakan laju pertumbuhan tahun ini kuat.
沿海城市的崛起，靠的是开放。|Yánhǎi chéngshì de juéqǐ, kào de shì kāifàng.|Kebangkitan kota-kota pesisir bertumpu pada keterbukaan.
价格涨得太快，政府开始调控，实行紧缩政策。|Jiàgé zhǎng de tài kuài, zhèngfǔ kāishǐ tiáokòng, shíxíng jǐnsuō zhèngcè.|Harga naik terlalu cepat, pemerintah mulai mengendalikan dan menerapkan pengetatan.` }
    ],
    dialogs: [
      { title: 'Teori ekonomi', lines: `
A|老孙，你研究财经三十年，股市会涨吗？|Lǎo Sūn, nǐ yánjiū cáijīng sānshí nián, gǔshì huì zhǎng ma?|Lao Sun, kamu tiga puluh tahun meneliti ekonomi, saham bakal naik?
B|会涨，也可能会跌。|Huì zhǎng, yě kěnéng huì diē.|Akan naik, mungkin juga turun.
A|这谁不知道！那什么时候买呢？|Zhè shéi bù zhīdào! Nà shénme shíhou mǎi ne?|Siapa yang tak tahu itu! Lalu kapan belinya?
B|在低的时候买，高的时候卖。|Zài dī de shíhou mǎi, gāo de shíhou mài.|Beli waktu rendah, jual waktu tinggi.
A|有道理！那你赚了多少？|Yǒu dàolǐ! Nà nǐ zhuàn le duōshao?|Masuk akal! Lalu kamu untung berapa?
B|我？我在观望，已经观望了三十年。|Wǒ? Wǒ zài guānwàng, yǐjīng guānwàng le sānshí nián.|Aku? Aku masih menunggu, sudah tiga puluh tahun menunggu.` }
    ],
    reading: { title: '一张编号10101的执照', id: 'Izin usaha nomor 10101', lines: `
一九七九年，温州姑娘章华妹十八九岁，家里很穷，找不到工作。她在家门口放了一张小桌子，卖纽扣和针线。|Yī jiǔ qī jiǔ nián, Wēnzhōu gūniang Zhāng Huámèi shíbā jiǔ suì, jiā li hěn qióng, zhǎobudào gōngzuò. Tā zài jiā ménkǒu fàng le yì zhāng xiǎo zhuōzi, mài niǔkòu hé zhēnxiàn.|Tahun 1979 Zhang Huamei, gadis Wenzhou yang belum genap dua puluh tahun, miskin dan tak mendapat pekerjaan. Dia menaruh meja kecil di depan rumah dan menjual kancing serta benang jarum.
那时候，自己做买卖被人看不起。同学从门口经过，都装着不认识她。|Nà shíhou, zìjǐ zuò mǎi mài bèi rén kànbuqǐ. Tóngxué cóng ménkǒu jīngguò, dōu zhuāng zhe bú rènshi tā.|Saat itu berdagang sendiri dipandang rendah. Teman-teman sekolah yang lewat berpura-pura tak mengenalnya.
看见有人来检查，她就赶紧把东西收起来。她怕的不是没有生意，是第二天不让做了。|Kànjiàn yǒu rén lái jiǎnchá, tā jiù gǎnjǐn bǎ dōngxi shōu qǐlai. Tā pà de bú shì méiyǒu shēngyi, shì dì èr tiān bú ràng zuò le.|Bila ada yang datang memeriksa, dia buru-buru menyimpan dagangannya. Yang ditakutinya bukan sepi pembeli, melainkan besok tak diizinkan lagi.
一九八〇年，有人告诉她，现在可以申请营业执照了。她半信半疑，填了表，交了照片。|Yī jiǔ bā líng nián, yǒu rén gàosu tā, xiànzài kěyǐ shēnqǐng yíngyè zhízhào le. Tā bàn xìn bàn yí, tián le biǎo, jiāo le zhàopiàn.|Tahun 1980 ada yang memberitahunya bahwa kini orang bisa mengajukan izin usaha. Setengah percaya, dia mengisi formulir dan menyerahkan foto.
那年十二月十一日，她拿到了一张用毛笔写的执照，编号10101。后来人们才知道，这是中国第一张个体工商户的营业执照。|Nà nián shí'èr yuè shíyī rì, tā nádào le yì zhāng yòng máobǐ xiě de zhízhào, biānhào 10101. Hòulái rénmen cái zhīdào, zhè shì Zhōngguó dì yī zhāng gètǐ gōngshānghù de yíngyè zhízhào.|Pada 11 Desember tahun itu dia menerima izin yang ditulis dengan kuas, bernomor 10101. Baru kemudian orang tahu, inilah izin usaha perorangan pertama di Tiongkok.
从那以后，她可以大大方方地做生意了。几十年后，她还在卖纽扣，不过小桌子变成了公司。|Cóng nà yǐhòu, tā kěyǐ dà dàfang fāng de zuò shēngyi le. Jǐshí nián hòu, tā hái zài mài niǔkòu, búguò xiǎo zhuōzi biànchéng le gōngsī.|Sejak itu dia bisa berdagang dengan terang-terangan. Puluhan tahun kemudian dia masih menjual kancing, hanya saja meja kecilnya menjadi perusahaan.
纽扣很小，却扣住了一个时代。|Niǔkòu hěn xiǎo, què kòuzhù le yí ge shídài.|Kancing itu kecil, tetapi mengancingkan sebuah zaman.`,
      qs: [
        ['章华妹开始卖什么？', '纽扣和针线', '水果', '衣服', '书', 'Teks: 卖纽扣和针线。'],
        ['那时候她最怕什么？', '第二天不让做了', '没有生意', '下雨', '同学来买东西', 'Teks: 是第二天不让做了。'],
        ['她是哪一年拿到执照的？', '一九八〇年', '一九七九年', '一九八九年', '一九九〇年', 'Teks: 那年十二月十一日，她拿到了一张用毛笔写的执照'],
        ['这张执照有什么特别？', '是中国第一张', '是最贵的', '是最大的', '是最后一张', 'Teks: 这是中国第一张个体工商户的营业执照。']
      ] },
    note: `<p>Zhang Huamei lahir sekitar 1960–1961; tahun lahirnya berbeda antarsumber. Izin nomor 10101 bertanggal 11 Desember 1980 dan mencatat tanggal mulai usaha 30 November 1979.</p>
<p>Kosakata bantu: <b>经济</b> (jīngjì) ekonomi, <b>货币</b> (huòbì) mata uang, <b>协议</b> (xiéyì) perjanjian, <b>投资</b> (tóuzī) berinvestasi, <b>差距</b> (chājù) kesenjangan, <b>政策</b> (zhèngcè) kebijakan, <b>纽扣</b> (niǔkòu) kancing, <b>针线</b> (zhēnxiàn) jarum dan benang, <b>营业执照</b> (yíngyè zhízhào) izin usaha, <b>个体工商户</b> (gètǐ gōngshānghù) usaha perorangan.</p>
<p>Kata dari pelajaran berikutnya: <b>半信半疑</b> (bàn xìn bàn yí) setengah percaya, <b>编号</b> (biānhào) nomor urut.</p>`
  }
);
