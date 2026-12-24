/* Tahap 7, continued (stage7b.js). */
S7.push(
  {
    id: '7-11', title: 'Penyakit dan luka', zh: '戴上口罩',
    goals: ['Menjelaskan gejala dan keadaan luka kepada dokter', 'Membedakan 患, 患有 dan 患病; 痛 dan 疼', 'Membaca kisah dokter Wu Lien-teh melawan wabah'],
    words: `
癌|ái|kanker|7
艾滋病|àizībìng|AIDS|7
包扎|bāozā|membalut|7
绷带|bēngdài|perban|7
病床|bìngchuáng|ranjang pasien|7
病症|bìngzhèng|penyakit|7
不适|búshì|tidak enak badan|7
出血|chūxiě|berdarah|7
传染病|chuánrǎnbìng|penyakit menular|7
喘|chuǎn|terengah|7
喘息|chuǎnxī|terengah, jeda napas|7
创伤|chuāngshāng|luka, trauma|7
床位|chuángwèi|jumlah ranjang|7
发热|fārè|demam|7
发作|fāzuò|kambuh, meledak|7
防疫|fángyì|pencegahan wabah|7
缝合|fénghé|menjahit luka|7
复查|fùchá|memeriksa ulang|7
复发|fùfā|kambuh|7
复原|fùyuán|pulih|7
高血压|gāoxuèyā|darah tinggi|7
骨折|gǔzhé|patah tulang|7
患|huàn|menderita (sakit)|7
患病|huànbìng|jatuh sakit|7
患有|huànyǒu|mengidap|7
霍乱|huòluàn|kolera|7
畸形|jīxíng|cacat bentuk|7
急性|jíxìng|akut|7
精神病|jīngshénbìng|penyakit jiwa|7
流血|liúxuè|berdarah|7
聋|lóng|tuli|7
聋人|lóngrén|orang tuli|7
麻|má|kesemutan, mati rasa|7
尿|niào|air seni|7
脾|pí|limpa|7
气管|qìguǎn|saluran napas|7
轻微|qīngwēi|ringan|7
确诊|quèzhěn|terdiagnosis pasti|7
人体|réntǐ|tubuh manusia|7
伤残|shāngcán|cacat karena luka|7
伤痕|shānghén|bekas luka|7
伤势|shāngshì|keadaan luka|7
上火|shànghuǒ|panas dalam|7
肾|shèn|ginjal|7
失明|shīmíng|kehilangan penglihatan|7
时好时坏|shí hǎo shí huài|kadang baik kadang buruk|7
衰竭|shuāijié|gagal (organ)|7
衰弱|shuāiruò|lemah|7
损伤|sǔnshāng|cedera|7
胎|tāi|janin, kandungan|7
胎儿|tāir|janin|7
瘫|tān|lumpuh|7
痰|tán|dahak|7
糖尿病|tángniàobìng|diabetes|7
体温|tǐwēn|suhu badan|7
痛|tòng|sakit|7
头晕|tóuyūn|pusing|7
唾液|tuòyè|air liur|7
晚期|wǎnqī|stadium akhir|7
瘟疫|wēnyì|wabah|7
无力|wúlì|tak bertenaga|7
先天|xiāntiān|bawaan lahir|7
鲜血|xiānxuè|darah segar|7
腺|xiàn|kelenjar|7
休克|xiūkè|syok|7
虚弱|xūruò|lemah|7
血栓|xuèshuān|trombus|7
哑|yǎ|bisu, serak|7
咽喉|yānhóu|tenggorokan|7
炎症|yánzhèng|peradangan|7
阳性|yángxìng|positif (tes)|7
抑郁症|yìyùzhèng|depresi|7
阴性|yīnxìng|negatif (tes)|7
隐性|yǐnxìng|laten, tersembunyi|7
诱发|yòufā|memicu|7
晕倒|yūndǎo|pingsan|7
胀|zhàng|kembung, bengkak|7
症结|zhēngjié|pangkal masalah|7
致命|zhìmìng|mematikan|7
窒息|zhìxī|sesak, mati lemas|7
重伤|zhòngshāng|luka berat|7`,
    grammar: [
      { t: 'Gejala: 不适, 发热, 头晕, 无力, 痛, 胀, 麻, 上火', zh: '感到不适 · 全身无力', p: '<b>痛</b> lebih tertulis, <b>疼</b> lebih lisan. <b>上火</b> adalah istilah pengobatan Tiongkok: sariawan, tenggorokan sakit, mudah kesal.',
        ex: `如果感到身体不适，请马上告诉护士。|Rúguǒ gǎndào shēntǐ búshì, qǐng mǎshàng gàosu hùshi.|Kalau merasa tidak enak badan, segera beri tahu perawat.
他发热三天了，体温一直在三十九度左右。|Tā fārè sān tiān le, tǐwēn yìzhí zài sānshíjiǔ dù zuǒyòu.|Dia demam tiga hari, suhu badannya terus sekitar tiga puluh sembilan derajat.
蹲久了突然站起来，会头晕，腿也会麻。|Dūn jiǔ le tūrán zhàn qǐlai, huì tóuyūn, tuǐ yě huì má.|Kalau lama jongkok lalu tiba-tiba berdiri, kepala pusing dan kaki kesemutan.
吃得太多，肚子胀得难受。|Chī de tài duō, dùzi zhàng de nánshòu.|Kebanyakan makan, perut kembung tak enak.
她咽喉痛，声音都哑了，大概是上火了。|Tā yānhóu tòng, shēngyīn dōu yǎ le, dàgài shì shànghuǒ le.|Tenggorokannya sakit, suaranya serak, mungkin panas dalam.
病人全身无力，非常虚弱。|Bìngrén quán shēn wúlì, fēicháng xūruò.|Pasien itu lemas sekujur badan dan sangat lemah.` },
      { t: 'Napas dan dahak: 喘, 喘息, 气管, 痰, 窒息', zh: '喘不过气来 · 有痰', p: '',
        ex: `他跑得直喘，话都说不出来。|Tā pǎo de zhí chuǎn, huà dōu shuōbuchūlái.|Dia berlari sampai terengah-engah, tak bisa berkata-kata.
忙了一个月，终于有了喘息的机会。|Máng le yí ge yuè, zhōngyú yǒu le chuǎnxī de jīhuì.|Setelah sibuk sebulan, akhirnya ada kesempatan menarik napas.
气管有炎症，所以咳嗽、有痰。|Qìguǎn yǒu yánzhèng, suǒyǐ késou, yǒu tán.|Saluran napasnya meradang, maka batuk dan berdahak.
小零件卡住孩子的喉咙，会引起窒息，非常危险。|Xiǎo língjiàn qiǎzhù háizi de hóulóng, huì yǐnqǐ zhìxī, fēicháng wēixiǎn.|Komponen kecil yang tersangkut di tenggorokan anak bisa membuatnya sesak napas, sangat berbahaya.` },
      { t: 'Luka: 骨折, 流血, 出血, 鲜血, 伤势, 伤痕, 重伤', zh: '伤势很重 · 流血不止', p: '<b>流血</b> dalam bacaan resmi liúxuè; dalam percakapan sering liúxiě.',
        ex: `他骑车摔倒，腿骨折了，伤口还在流血。|Tā qíchē shuāidǎo, tuǐ gǔzhé le, shāngkǒu hái zài liúxuè.|Dia jatuh dari sepeda, kakinya patah, lukanya masih berdarah.
医生给他包扎好伤口，手上缠着绷带。|Yīshēng gěi tā bāozā hǎo shāngkǒu, shǒu shang chán zhe bēngdài.|Dokter membalut lukanya, tangannya terlilit perban.
白色的雪地上有几滴鲜血。|Báisè de xuě dìshang yǒu jǐ dī xiānxuè.|Di salju putih ada beberapa tetes darah segar.
这次事故有两人重伤，其中一人伤势严重，已经休克。|Zhè cì shìgù yǒu liǎng rén zhòngshāng, qízhōng yì rén shāngshì yánzhòng, yǐjīng xiūkè.|Dalam kecelakaan ini dua orang luka berat, seorang di antaranya parah dan sudah syok.
伤口很深，要缝合十针。|Shāngkǒu hěn shēn, yào fénghé shí zhēn.|Lukanya dalam, harus dijahit sepuluh jahitan.
爷爷脸上的伤痕是当兵时留下的。|Yéye liǎn shang de shānghén shì dāng bīng shí liúxià de.|Bekas luka di wajah kakek berasal dari masa menjadi tentara.
战争结束了，伤残军人心里的创伤却没有消失。|Zhànzhēng jiéshù le, shāngcán jūnrén xīnli de chuāngshāng què méiyǒu xiāoshī.|Perang telah usai, tetapi luka batin para tentara yang cacat tak hilang.
刷牙时总是出血，应该去看牙医。|Shuāyá shí zǒngshì chūxiě, yīnggāi qù kàn yáyī.|Kalau gusi selalu berdarah saat sikat gigi, periksalah ke dokter gigi.` },
      { t: 'Menderita penyakit: 患, 患病, 患有, 确诊, 发作, 复发', zh: '患有糖尿病 · 确诊为…', p: '<b>患有</b> + nama penyakit; <b>患病</b> tanpa objek.',
        ex: `她患有高血压和糖尿病，饮食要特别注意。|Tā huànyǒu gāoxuèyā hé tángniàobìng, yǐnshí yào tèbié zhùyì.|Dia mengidap darah tinggi dan diabetes, makannya harus sangat diperhatikan.
他患癌五年了，一直很乐观。|Tā huàn ái wǔ nián le, yìzhí hěn lèguān.|Dia menderita kanker lima tahun dan selalu optimistis.
医生确诊他得的是急性肺炎。|Yīshēng quèzhěn tā dé de shì jíxìng fèiyán.|Dokter memastikan dia terkena radang paru akut.
这种病容易复发，出院以后要定期复查。|Zhè zhǒng bìng róngyì fùfā, chūyuàn yǐhòu yào dìngqī fùchá.|Penyakit ini mudah kambuh; setelah keluar rumah sakit harus diperiksa ulang secara berkala.
心脏病突然发作，老人晕倒在地上。|Xīnzàngbìng tūrán fāzuò, lǎorén yūndǎo zài dìshang.|Penyakit jantungnya mendadak kambuh dan orang tua itu pingsan di lantai.
父亲的病时好时坏，家人很担心。|Fùqīn de bìng shí hǎo shí huài, jiārén hěn dān xīn.|Penyakit ayah kadang membaik kadang memburuk, keluarga cemas.
癌症早期可以治好，到了晚期就难了。|Áizhèng zǎoqī kěyǐ zhìhǎo, dào le wǎnqī jiù nán le.|Kanker stadium awal bisa disembuhkan; bila stadium akhir sulit.` },
      { t: 'Organ dan tubuh: 人体, 肾, 脾, 尿, 腺, 唾液, 血栓', zh: '人体器官 · 肾衰竭', p: '',
        ex: `肾是人体的重要器官，负责产生尿。|Shèn shì réntǐ de zhòngyào qìguān, fùzé chǎnshēng niào.|Ginjal adalah organ penting tubuh manusia yang menghasilkan air seni.
唾液是由唾液腺产生的，能帮助消化。|Tuòyè shì yóu tuòyèxiàn chǎnshēng de, néng bāngzhù xiāohuà.|Air liur dihasilkan kelenjar ludah dan membantu pencernaan.
久坐不动容易形成血栓，坐飞机时要站起来走走。|Jiǔ zuò bu dòng róngyì xíngchéng xuèshuān, zuò fēijī shí yào zhàn qǐlai zǒuzou.|Duduk lama tanpa bergerak mudah menimbulkan trombus; di pesawat bangunlah dan berjalan.
中医认为脾跟消化有关，脾虚的人容易累。|Zhōngyī rènwéi pí gēn xiāohuà yǒuguān, píxū de rén róngyì lèi.|Pengobatan Tiongkok menganggap limpa berkaitan dengan pencernaan; orang yang limpanya lemah mudah lelah.
病人的器官开始衰竭，身体一天比一天衰弱。|Bìngrén de qìguān kāishǐ shuāijié, shēntǐ yì tiān bǐ yì tiān shuāiruò.|Organ pasien mulai gagal, tubuhnya makin hari makin lemah.` },
      { t: 'Bawaan dan disabilitas: 先天, 胎儿, 聋人, 失明, 瘫, 畸形', zh: '先天失明 · 聋人学校', p: '',
        ex: `孕期乱吃药，可能损伤胎儿，甚至造成畸形。|Yùnqī luàn chī yào, kěnéng sǔnshāng tāir, shènzhì zàochéng jīxíng.|Minum obat sembarangan saat hamil bisa merusak janin, bahkan menyebabkan cacat.
这个孩子先天失明，听力却特别好。|Zhège háizi xiāntiān shīmíng, tīnglì què tèbié hǎo.|Anak ini buta sejak lahir, tetapi pendengarannya luar biasa.
聋人用手语交流，和我们一样幽默。|Lóngrén yòng shǒuyǔ jiāoliú, hé wǒmen yíyàng yōumò.|Orang tuli berkomunikasi dengan bahasa isyarat dan sama jenakanya dengan kita.
奶奶耳朵有点儿聋，跟她说话要大声。|Nǎinai ěrduo yǒudiǎnr lóng, gēn tā shuō huà yào dàshēng.|Telinga nenek agak tuli, bicara dengannya harus keras.
那场事故以后他瘫在床上，靠妻子照顾。|Nà chǎng shìgù yǐhòu tā tān zài chuáng shang, kào qīzi zhàogù.|Sejak kecelakaan itu dia lumpuh di ranjang dan dirawat istrinya.
她怀的是双胞胎，这是第二胎。|Tā huái de shì shuāngbāotāi, zhè shì dì-èr tāi.|Dia mengandung anak kembar, ini kehamilan kedua.` },
      { t: 'Penyakit menular: 传染病, 瘟疫, 霍乱, 艾滋病, 阳性, 阴性, 防疫', zh: '检测呈阳性 · 致命的疾病', p: '',
        ex: `霍乱是一种传染病，跟喝不干净的水有关。|Huòluàn shì yì zhǒng chuánrǎnbìng, gēn hē bú gānjìng de shuǐ yǒuguān.|Kolera adalah penyakit menular yang berkaitan dengan minum air kotor.
跟艾滋病人握手、吃饭，不会被传染。|Gēn àizībìng rén wòshǒu, chī fàn, bú huì bèi chuánrǎn.|Berjabat tangan atau makan bersama penderita AIDS tidak menularkan.
检查结果是阴性，大家松了一口气；要是阳性，就得隔离。|Jiǎnchá jiéguǒ shì yīnxìng, dàjiā sōng le yì kǒuqì; yàoshi yángxìng, jiù děi gélí.|Hasil pemeriksaan negatif, semua lega; kalau positif harus diisolasi.
有的病是隐性的，没有症状，别人不知道。|Yǒude bìng shì yǐnxìng de, méiyǒu zhèngzhuàng, biérén bù zhīdào.|Ada penyakit yang laten, tanpa gejala, orang lain tak tahu.
这种病毒一般只引起轻微的病症，但对老人可能是致命的。|Zhè zhǒng bìngdú yìbān zhǐ yǐnqǐ qīngwēi de bìngzhèng, dàn duì lǎorén kěnéng shì zhìmìng de.|Virus ini umumnya hanya menimbulkan sakit ringan, tetapi bagi lansia bisa mematikan.
防疫人员挨家挨户地检查，提醒大家勤洗手。|Fángyì rényuán āi jiā āi hù de jiǎnchá, tíxǐng dàjiā qín xǐshǒu.|Petugas pencegahan wabah memeriksa dari rumah ke rumah dan mengingatkan semua orang rajin mencuci tangan.
床位不够，走廊里也放上了病床。|Chuángwèi bú gòu, zǒuláng li yě fàngshàng le bìngchuáng.|Ranjang tidak cukup, di lorong pun ditaruh ranjang pasien.` },
      { t: 'Penyakit jiwa dan pangkal masalah: 抑郁症, 精神病, 诱发, 症结, 复原', zh: '诱发疾病 · 找到症结', p: '<b>症结</b> dibaca zhēngjié, lebih sering dipakai kiasan.',
        ex: `压力太大可能诱发抑郁症。|Yālì tài dà kěnéng yòufā yìyùzhèng.|Tekanan berlebihan bisa memicu depresi.
精神病也是病，病人需要理解，不需要嘲笑。|Jīngshénbìng yě shì bìng, bìngrén xūyào lǐjiě, bù xūyào cháoxiào.|Penyakit jiwa juga penyakit; penderitanya butuh pengertian, bukan ejekan.
经过半年的治疗，他的身体完全复原了。|Jīngguò bàn nián de zhìliáo, tā de shēntǐ wánquán fùyuán le.|Setelah pengobatan setengah tahun, tubuhnya pulih sepenuhnya.
问题的症结不在钱，而在没有人负责。|Wèntí de zhēngjié bú zài qián, ér zài méiyǒu rén fùzé.|Pangkal masalahnya bukan uang, melainkan tak ada yang bertanggung jawab.` }
    ],
    dialogs: [
      { title: 'Di ruang dokter', lines: `
A|大夫，我浑身不适，手按哪儿哪儿痛。|Dàifu, wǒ húnshēn búshì, shǒu àn nǎr nǎr tòng.|Dokter, sekujur badan saya tidak enak, ditekan di mana pun sakit.
B|您按一下头。|Nín àn yíxià tóu.|Coba tekan kepala.
A|哎哟，痛！肚子也痛，腿也痛。是不是很严重？|Āiyō, tòng! Dùzi yě tòng, tuǐ yě tòng. Shì bu shì hěn yánzhòng?|Aduh, sakit! Perut juga sakit, kaki juga. Apakah parah?
B|别紧张，不是绝症。我看一下您的手。|Bié jǐnzhāng, bú shì juézhèng. Wǒ kàn yíxià nín de shǒu.|Jangan tegang, bukan penyakit fatal. Coba saya lihat tangan Anda.
A|手？手怎么了？|Shǒu? Shǒu zěnme le?|Tangan? Ada apa dengan tangan?
B|您的手指骨折了，所以按哪儿哪儿痛。|Nín de shǒuzhǐ gǔzhé le, suǒyǐ àn nǎr nǎr tòng.|Jari Anda patah, maka ditekan di mana pun sakit.` }
    ],
    reading: { title: '戴上口罩', id: 'Kenakan masker', lines: `
一九一〇年冬天，中国东北发生了可怕的瘟疫。患病的人先发热、咳嗽，很快就吐出带血的痰，几天之内死去。|Yī jiǔ yī líng nián dōngtiān, Zhōngguó Dōngběi fāshēng le kěpà de wēnyì. Huànbìng de rén xiān fārè, késou, hěn kuài jiù tǔchū dài xiě de tán, jǐ tiān zhī nèi sǐqù.|Musim dingin 1910, wabah mengerikan melanda Tiongkok Timur Laut. Penderita mula-mula demam dan batuk, segera memuntahkan dahak berdarah, dan meninggal dalam beberapa hari.
政府派三十一岁的医生伍连德去哈尔滨。他出生在今天马来西亚的槟城，是剑桥大学的医学博士。|Zhèngfǔ pài sānshíyī suì de yīshēng Wǔ Liándé qù Hā'ěrbīn. Tā chūshēng zài jīntiān Mǎláixīyà de Bīnchéng, shì Jiànqiáo dàxué de yīxué bóshì.|Pemerintah mengirim dokter berumur tiga puluh satu tahun, Wu Lien-teh, ke Harbin. Dia lahir di Penang, kini Malaysia, dan bergelar doktor kedokteran dari Universitas Cambridge.
当时人们认为这种病是老鼠传染的。伍连德检查以后却发现，它可以通过咳嗽和唾液，直接从人传给人。|Dāngshí rénmen rènwéi zhè zhǒng bìng shì lǎoshǔ chuánrǎn de. Wǔ Liándé jiǎnchá yǐhòu què fāxiàn, tā kěyǐ tōngguò késou hé tuòyè, zhíjiē cóng rén chuán gěi rén.|Saat itu orang mengira penyakit ini ditularkan tikus. Setelah memeriksa, Wu justru menemukan bahwa penyakit ini bisa menular langsung dari orang ke orang lewat batuk dan air liur.
于是，他用纱布做了简单的口罩，要求医生、护士和病人家属都戴上。|Yúshì, tā yòng shābù zuò le jiǎndān de kǒuzhào, yāoqiú yīshēng, hùshi hé bìngrén jiāshǔ dōu dàishang.|Maka dia membuat masker sederhana dari kain kasa dan meminta dokter, perawat serta keluarga pasien memakainya.
一位法国医生不相信他的话，不戴口罩就走进病房，结果几天后就病死了。|Yí wèi Fǎguó yīshēng bù xiāngxìn tā dehuà, bú dài kǒuzhào jiù zǒujìn bìngfáng, jiéguǒ jǐ tiān hòu jiù bìngsǐ le.|Seorang dokter Prancis tidak percaya kepadanya, masuk ke bangsal tanpa masker, dan beberapa hari kemudian meninggal.
伍连德把城市分成几个区，限制人们来往，隔离病人，还得到批准，把几千具尸体火化了。|Wǔ Liándé bǎ chéngshì fēnchéng jǐ ge qū, xiànzhì rénmen lái wǎng, gélí bìngrén, hái dédào pīzhǔn, bǎ jǐqiān jù shītǐ huǒhuà le.|Wu membagi kota menjadi beberapa zona, membatasi lalu lalang, mengisolasi pasien, dan setelah mendapat izin mengkremasi ribuan jenazah.
第二年春天，瘟疫终于结束了。这场灾难夺去了大约六万人的生命，但如果没有他，后果会更可怕。|Dì-èr nián chūntiān, wēnyì zhōngyú jiéshù le. Zhè chǎng zāinàn duóqù le dàyuē liùwàn rén de shēngmìng, dàn rúguǒ méiyǒu tā, hòuguǒ huì gèng kěpà.|Musim semi berikutnya wabah akhirnya berakhir. Bencana ini merenggut sekitar enam puluh ribu nyawa, tetapi tanpa dia akibatnya akan lebih mengerikan.`,
      qs: [
        ['伍连德发现了什么？', '这种病能从人传给人', '老鼠不会得病', '这种病不传染', '天气太冷容易得病', 'Teks: 直接从人传给人。'],
        ['口罩是用什么做的？', '纱布', '纸', '皮', '塑料', 'Teks: 于是，他用纱布做了简单的口罩'],
        ['法国医生为什么死了？', '没戴口罩就去看病人', '年纪太大', '吃错了药', '在路上冻死了', 'Teks: 不戴口罩就走进病房，结果几天后就病死了。'],
        ['瘟疫什么时候结束的？', '第二年春天', '当年冬天', '三年以后', '第二年秋天', 'Teks: 第二年春天，瘟疫终于结束了。']
      ] },
    note: `<p>Wu Lien-teh (1879–1960), dokter kelahiran Penang, memimpin penanggulangan pes paru di Manchuria 1910–1911. Masker kasanya sering disebut salah satu pendahulu masker medis modern. Dokter Prancis dalam kisah ini adalah Gérald Mesny.</p>
<p>Kosakata bantu: <b>肺炎</b> (fèiyán) radang paru, <b>症状</b> (zhèngzhuàng) gejala, <b>手语</b> (shǒuyǔ) bahasa isyarat, <b>双胞胎</b> (shuāngbāotāi) kembar, <b>绝症</b> (juézhèng) penyakit tak tersembuhkan, <b>纱布</b> (shābù) kain kasa, <b>尸体</b> (shītǐ) jenazah, <b>火化</b> (huǒhuà) mengkremasi.</p>
<p>Kata dari pelajaran berikutnya: <b>度</b> (dù) derajat, <b>口罩</b> (kǒuzhào) masker.</p>`
  },
  {
    id: '7-12', title: 'Pengobatan dan kesehatan', zh: '走遍名山的医生',
    goals: ['Berbicara dengan dokter dan apoteker tentang obat', 'Membedakan 见效, 奏效, 管用 dan 疗效', 'Membaca kisah Li Shizhen menulis 《本草纲目》'],
    words: `
安眠药|ānmiányào|obat tidur|7
残|cán|cacat, sisa|7
长效|chángxiào|berefek lama|7
痴呆|chīdāi|demensia|7
处方|chǔfāng|resep|7
催眠|cuīmián|hipnosis|7
粪便|fènbiàn|tinja|7
敷|fū|mengompres, mengoles|7
服用|fúyòng|meminum (obat)|7
副作用|fùzuòyòng|efek samping|7
根治|gēnzhì|menyembuhkan tuntas|7
管用|guǎnyòng|manjur|7
酣睡|hānshuì|tidur nyenyak|7
后遗症|hòuyízhèng|gejala sisa|7
护理|hùlǐ|perawatan|7
幻觉|huànjué|halusinasi|7
会诊|huìzhěn|konsultasi dokter bersama|7
激素|jīsù|hormon|7
忌口|jìkǒu|pantang makanan|7
剂|jì|dosis, bahan|7
减压|jiǎnyā|mengurangi tekanan|7
见效|jiànxiào|terasa khasiatnya|7
胶囊|jiāonáng|kapsul|7
戒烟|jièyān|berhenti merokok|7
救治|jiùzhì|mengobati, menolong|7
就医|jiùyī|berobat|7
就诊|jiùzhěn|memeriksakan diri|7
看护|kānhù|merawat|7
抗生素|kàngshēngsù|antibiotik|7
口罩|kǒuzhào|masker|7
老化|lǎohuà|menua|7
疗法|liáofǎ|terapi|7
疗效|liáoxiào|khasiat pengobatan|7
秘方|mìfāng|resep rahasia|7
偏方|piānfāng|resep tradisional|7
器械|qìxiè|alat|7
切除|qiēchú|mengangkat (operasi)|7
求医|qiúyī|mencari pengobatan|7
膳食|shànshí|pola makan|7
身心|shēnxīn|jiwa raga|7
失效|shīxiào|kedaluwarsa, tak manjur|7
适度|shìdù|secukupnya|7
适量|shìliàng|takaran pas|7
手术室|shǒushùshì|ruang operasi|7
受益|shòuyì|mendapat manfaat|7
输血|shūxuè|transfusi darah|7
输液|shūyè|infus|7
体质|tǐzhì|kondisi tubuh|7
献血|xiànxiě|donor darah|7
效力|xiàolì|khasiat, kekuatan|7
泻|xiè|diare|7
休养|xiūyǎng|memulihkan diri|7
穴位|xuéwèi|titik akupunktur|7
养生|yǎngshēng|menjaga kesehatan|7
药材|yàocái|bahan obat|7
药方|yàofāng|resep obat|7
医务|yīwù|medis|7
移植|yízhí|mencangkok|7
抑制|yìzhì|menghambat|7
疫苗|yìmiáo|vaksin|7
有效期|yǒuxiàoqī|masa berlaku|7
愈合|yùhé|sembuh menutup (luka)|7
孕妇|yùnfù|ibu hamil|7
针灸|zhēnjiǔ|akupunktur|7
诊所|zhěnsuǒ|klinik|7
止咳|zhǐké|meredakan batuk|7
止血|zhǐxuè|menghentikan darah|7
治愈|zhìyù|menyembuhkan|7
奏效|zòuxiào|berhasil, manjur|7`,
    grammar: [
      { t: 'Berobat: 就医, 就诊, 求医, 诊所, 处方, 药方, 会诊', zh: '及时就医 · 开处方', p: '<b>就医</b> dan <b>就诊</b> ragam tulis untuk <b>看病</b>.',
        ex: `发烧三天不退，应该及时就医。|Fā shāo sān tiān bú tuì, yīnggāi jíshí jiùyī.|Kalau demam tiga hari tak turun, segeralah berobat.
请带上身份证到二楼就诊。|Qǐng dàishàng shēnfènzhèng dào èr lóu jiùzhěn.|Silakan bawa KTP dan periksa di lantai dua.
小病去诊所，大病去医院。|Xiǎo bìng qù zhěnsuǒ, dàbìng qù yīyuàn.|Sakit ringan ke klinik, sakit berat ke rumah sakit.
这种药要凭医生的处方才能买。|Zhè zhǒng yào yào píng yīshēng de chǔfāng cáinéng mǎi.|Obat ini hanya bisa dibeli dengan resep dokter.
为了给儿子治病，他们到处求医，还请了三位专家会诊。|Wèile gěi érzi zhì bìng, tāmen dàochù qiúyī, hái qǐng le sān wèi zhuānjiā huìzhěn.|Demi mengobati anaknya mereka mencari dokter ke mana-mana dan meminta tiga ahli berkonsultasi bersama.
老中医给她开了一张药方，抓了七剂药。|Lǎozhōngyī gěi tā kāi le yì zhāng yàofāng, zhuā le qī jì yào.|Tabib tua menuliskan resep untuknya dan menyiapkan tujuh dosis ramuan.` },
      { t: 'Minum obat: 服用, 胶囊, 安眠药, 抗生素, 激素, 副作用', zh: '每日服用三次 · 有副作用', p: '',
        ex: `胶囊一天服用两次，饭后吃。|Jiāonáng yì tiān fúyòng liǎng cì, fànhòu chī.|Kapsul diminum dua kali sehari sesudah makan.
抗生素只对细菌有用，对普通感冒没有用。|Kàngshēngsù zhǐ duì xìjūn yǒuyòng, duì pǔtōng gǎnmào méiyǒu yòng.|Antibiotik hanya berguna untuk bakteri, tidak untuk flu biasa.
这种激素药有副作用，不能自己停药。|Zhè zhǒng jīsù yào yǒu fùzuòyòng, bù néng zìjǐ tíng yào.|Obat hormon ini punya efek samping, tak boleh dihentikan sendiri.
她靠安眠药才能入睡，医生建议试试催眠疗法。|Tā kào ānmiányào cáinéng rùshuì, yīshēng jiànyì shìshi cuīmián liáofǎ.|Dia baru bisa tidur dengan obat tidur; dokter menyarankan mencoba terapi hipnosis.
高烧的时候，他出现了幻觉。|Gāoshāo de shíhou, tā chūxiàn le huànjué.|Saat demam tinggi dia berhalusinasi.
吃药前看一看有效期，药已经失效了就别吃。|Chī yào qián kàn yi kàn yǒuxiàoqī, yào yǐjīng shīxiào le jiù bié chī.|Sebelum minum obat lihat masa berlakunya; kalau sudah kedaluwarsa jangan diminum.` },
      { t: 'Khasiat: 见效, 奏效, 管用, 疗效, 效力, 长效', zh: '疗效显著 · 很管用', p: '<b>管用</b> bahasa lisan; <b>奏效</b> ragam tulis, juga untuk cara atau siasat.',
        ex: `这种药见效快，但效力只有四个小时；那种是长效的。|Zhè zhǒng yào jiànxiào kuài, dàn xiàolì zhǐyǒu sì ge xiǎoshí; nà zhǒng shì chángxiào de.|Obat ini cepat terasa khasiatnya, tetapi hanya empat jam; yang itu berefek lama.
新药的疗效还需要进一步证明。|Xīnyào de liáoxiào hái xūyào jìn yí bù zhèngmíng.|Khasiat obat baru itu masih perlu dibuktikan lebih lanjut.
外婆的偏方治咳嗽挺管用的。|Wàipó de piānfāng zhì késou tǐng guǎnyòng de.|Resep tradisional nenek cukup manjur untuk batuk.
广告上说的“祖传秘方”，不要轻易相信。|Guǎnggào shang shuō de "zǔchuán mìfāng", bú yào qīngyì xiāngxìn.|“Resep rahasia leluhur” di iklan jangan mudah dipercaya.
劝他戒烟的办法终于奏效了。|Quàn tā jièyān de bànfǎ zhōngyú zòuxiào le.|Cara membujuknya berhenti merokok akhirnya berhasil.` },
      { t: 'Operasi: 手术室, 器械, 切除, 移植, 输血, 献血, 止血', zh: '推进手术室 · 移植手术', p: '',
        ex: `护士在手术室里准备好了各种器械。|Hùshi zài shǒushùshì li zhǔnbèi hǎo le gè zhǒng qìxiè.|Perawat menyiapkan berbagai alat di ruang operasi.
医生先给他止血，再输血、输液。|Yīshēng xiān gěi tā zhǐxuè, zài shūxuè, shūyè.|Dokter lebih dulu menghentikan darahnya, lalu memberi transfusi dan infus.
手术很顺利，肿瘤全部切除了，伤口两周就能愈合。|Shǒushù hěn shùnlì, zhǒngliú quánbù qiēchú le, shāngkǒu liǎng zhōu jiù néng yùhé.|Operasinya lancar, tumornya diangkat semua, lukanya bisa menutup dalam dua minggu.
弟弟把自己的一个肾移植给了哥哥。|Dìdi bǎ zìjǐ de yí ge shèn yízhí gěi le gēge.|Adik mencangkokkan satu ginjalnya kepada kakaknya.
他每年献血两次，身体一直很好。|Tā měi nián xiànxiě liǎng cì, shēntǐ yìzhí hěn hǎo.|Dia donor darah dua kali setahun dan selalu sehat.
医务人员日夜救治伤员。|Yīwù rényuán rìyè jiùzhì shāngyuán.|Tenaga medis merawat korban luka siang malam.` },
      { t: 'Merawat dan pulih: 护理, 看护, 休养, 治愈, 根治, 后遗症, 残', zh: '护理病人 · 在家休养', p: '<b>看护</b> dibaca kānhù.',
        ex: `手术后的护理非常重要。|Shǒushù hòu de hùlǐ fēicháng zhòngyào.|Perawatan setelah operasi sangat penting.
姐姐请了假，在医院看护母亲。|Jiějie qǐng le jià, zài yīyuàn kānhù mǔqīn.|Kakak mengambil cuti untuk merawat ibu di rumah sakit.
医生让他回家休养一个月。|Yīshēng ràng tā huíjiā xiūyǎng yí ge yuè.|Dokter menyuruhnya memulihkan diri di rumah sebulan.
这种病可以治愈，不过要根治需要时间。|Zhè zhǒng bìng kěyǐ zhìyù, búguò yào gēnzhì xūyào shíjiān.|Penyakit ini bisa disembuhkan, tetapi sembuh tuntas butuh waktu.
车祸没有让他残废，但留下了后遗症，常常头疼。|Chēhuò méiyǒu ràng tā cánfèi, dàn liúxià le hòuyízhèng, chángcháng tóuténg.|Kecelakaan itu tidak membuatnya cacat, tetapi menyisakan gejala: sering sakit kepala.
老年痴呆是大脑老化引起的疾病，家人要有耐心。|Lǎonián chīdāi shì dànǎo lǎohuà yǐnqǐ de jíbìng, jiārén yào yǒu nàixīn.|Demensia adalah penyakit akibat perubahan otak di usia tua; keluarga harus sabar.` },
      { t: 'Pengobatan Tiongkok: 针灸, 穴位, 药材, 敷, 忌口, 止咳, 泻', zh: '扎针灸 · 按摩穴位', p: '',
        ex: `针灸就是用细针扎在穴位上。|Zhēnjiǔ jiù shì yòng xì zhēn zhā zài xuéwèi shang.|Akupunktur berarti menusukkan jarum halus pada titik-titik tertentu.
这种药材可以止咳，也可以敷在伤口上。|Zhè zhǒng yàocái kěyǐ zhǐké, yě kěyǐ fū zài shāngkǒu shang.|Bahan obat ini bisa meredakan batuk, bisa juga ditempelkan pada luka.
吃中药时要忌口，辣的、凉的都不能吃。|Chī zhōngyào shí yào jìkǒu, là de, liáng de dōu bù néng chī.|Saat minum obat Tiongkok harus berpantang; yang pedas dan dingin tak boleh dimakan.
他吃坏了肚子，一晚上泻了好几次。|Tā chīhuài le dùzi, yì wǎnshang xiè le hǎo jǐ cì.|Dia salah makan, semalam diare beberapa kali.
医生让我把粪便送去化验。|Yīshēng ràng wǒ bǎ fènbiàn sòng qù huàyàn.|Dokter menyuruhku membawa tinja untuk diperiksa di laboratorium.` },
      { t: 'Mencegah dan menjaga: 养生, 膳食, 适度, 适量, 减压, 疫苗, 口罩', zh: '注意养生 · 打疫苗', p: '',
        ex: `合理的膳食、适度的运动，就是最好的养生。|Hélǐ de shànshí, shìdù de yùndòng, jiù shì zuìhǎo de yǎngshēng.|Pola makan yang wajar dan olahraga secukupnya adalah cara terbaik menjaga kesehatan.
适量喝茶对身体有好处，喝多了就睡不着。|Shìliàng hē chá duì shēntǐ yǒu hǎochù, hē duō le jiù shuì bu zháo.|Minum teh secukupnya baik bagi tubuh; kebanyakan tak bisa tidur.
听音乐可以减压，让人身心放松。|Tīng yīnyuè kěyǐ jiǎnyā, ràng rén shēnxīn fàngsōng.|Mendengar musik bisa mengurangi tekanan dan merilekskan jiwa raga.
打疫苗能让千千万万的孩子受益。|Dǎ yìmiáo néng ràng qiānqiān wànwàn de háizi shòuyì.|Vaksinasi memberi manfaat bagi jutaan anak.
流感季节，人多的地方最好戴口罩。|Liúgǎn jìjié, rén duō de dìfang zuìhǎo dài kǒuzhào.|Musim influenza, di tempat ramai sebaiknya memakai masker.
每个人体质不同，孕妇吃药更要小心。|Měi ge rén tǐzhì bù tóng, yùnfù chī yào gèng yào xiǎoxīn.|Kondisi tubuh tiap orang berbeda; ibu hamil harus lebih hati-hati minum obat.
药物抑制了疼痛，他终于酣睡了一晚。|Yàowù yìzhì le téngtòng, tā zhōngyú hānshuì le yì wǎn.|Obat menghambat rasa sakit, akhirnya dia tidur nyenyak semalaman.` }
    ],
    dialogs: [
      { title: 'Resep yang manjur', lines: `
A|大夫，我晚上睡不着，安眠药也不管用。|Dàifu, wǒ wǎnshang shuì bu zháo, ānmiányào yě bù guǎnyòng.|Dokter, malam saya tak bisa tidur, obat tidur pun tak manjur.
B|睡前您都做什么？|Shuì qián nín dōu zuò shénme?|Sebelum tidur Anda melakukan apa?
A|看看手机，喝杯咖啡，再想想工作。|Kànkan shǒujī, hē bēi kāfēi, zài xiǎngxiang gōngzuò.|Melihat ponsel, minum kopi, lalu memikirkan pekerjaan.
B|我给您开个处方：手机放客厅，咖啡换成牛奶。|Wǒ gěi nín kāi ge chǔfāng: shǒujī fàng kètīng, kāfēi huàn chéng niúnǎi.|Saya beri resep: ponsel taruh di ruang tamu, kopi ganti susu.
A|就这样？没有副作用吧？|Jiù zhèyàng? Méiyǒu fùzuòyòng ba?|Cuma itu? Tak ada efek sampingnya?
B|有，您可能会听到太太跟您说话。|Yǒu, nín kěnéng huì tīngdào tàitai gēn nín shuō huà.|Ada. Anda mungkin akan mendengar istri berbicara dengan Anda.` }
    ],
    reading: { title: '走遍名山的医生', id: 'Tabib yang menjelajahi gunung-gunung', lines: `
明代的李时珍出生在一个医生家庭。他年轻时考了三次科举都没有成功，就决定跟父亲学医。|Míngdài de Lǐ Shízhēn chūshēng zài yí ge yīshēng jiātíng. Tā niánqīng shí kǎo le sān cì kējǔ dōu méiyǒu chénggōng, jiù juédìng gēn fùqīn xuéyī.|Li Shizhen dari zaman Ming lahir di keluarga tabib. Semasa muda dia tiga kali gagal dalam ujian negara, lalu memutuskan belajar pengobatan dari ayahnya.
看病的时候他发现，古代的药书有不少错误：有的把两种药材当成一种，有的把有毒的药说成能“长生”的药。|Kàn bìng de shíhou tā fāxiàn, gǔdài de yào shū yǒu bù shǎo cuòwù: yǒude bǎ liǎng zhǒng yàocái dàngchéng yì zhǒng, yǒude bǎ yǒu dú de yào shuō chéng néng "chángshēng" de yào.|Saat mengobati dia menemukan banyak kesalahan dalam kitab obat kuno: ada yang menganggap dua bahan sebagai satu, ada yang menyebut obat beracun bisa “memanjangkan umur”.
“药书错了，会害死人的！”他决定重新写一本。|"Yào shū cuò le, huì hài sǐ rén de!" Tā juédìng chóngxīn xiě yì běn.|“Kitab obat yang salah bisa membunuh orang!” Dia memutuskan menulis yang baru.
为了弄清每一种药，他背着药筐，走遍名山，向农民、渔民和猎人请教，还亲自尝药。|Wèile nòng qīng měi yì zhǒng yào, tā bēi zhe yào kuāng, zǒubiàn míngshān, xiàng nóngmín, yúmín hé lièrén qǐngjiào, hái qīnzì cháng yào.|Untuk memastikan setiap obat, dia memanggul keranjang, menjelajahi gunung-gunung, bertanya kepada petani, nelayan dan pemburu, bahkan mencicipi sendiri.
他花了将近三十年，改了三次，终于写成了《本草纲目》。书里记录了一千八百多种药，还有一千多幅图。|Tā huā le jiāngjìn sānshí nián, gǎi le sān cì, zhōngyú xiěchéng le Běncǎo Gāngmù. Shū li jìlù le yìqiān bābǎi duō zhǒng yào, hái yǒu yìqiān duō fú tú.|Hampir tiga puluh tahun dihabiskannya, tiga kali direvisi, hingga selesailah 《本草纲目》. Kitab itu mencatat lebih dari seribu delapan ratus obat dan lebih dari seribu gambar.
可惜，书在南京出版的时候，李时珍已经去世三年了。|Kěxī, shū zài Nánjīng chūbǎn de shíhou, Lǐ Shízhēn yǐjīng qùshì sān nián le.|Sayangnya, ketika kitab itu terbit di Nanjing, Li Shizhen sudah wafat tiga tahun.
后来，这本书被翻译成多种语言，直到今天，研究药材的人还在读它。|Hòulái, zhè běnshū bèi fānyì chéng duō zhǒng yǔyán, zhí dào jīntiān, yánjiū yàocái de rén hái zài dú tā.|Kemudian kitab ini diterjemahkan ke banyak bahasa, dan sampai hari ini para peneliti bahan obat masih membacanya.`,
      qs: [
        ['李时珍为什么要重新写药书？', '古代的药书有不少错误', '父亲要求他写', '他想赚钱', '皇帝让他写', 'Teks: 古代的药书有不少错误'],
        ['为了弄清每一种药，他做了什么？', '走遍名山，向人请教', '一直坐在家里读书', '去国外学习', '让别人替他尝药', 'Teks: 走遍名山，向农民、渔民和猎人请教，还亲自尝药。'],
        ['书里记录了多少种药？', '一千八百多种', '三十种', '一百多种', '一万多种', 'Teks: 书里记录了一千八百多种药，还有一千多幅图。'],
        ['书出版的时候，李时珍怎么样了？', '已经去世了', '刚刚结婚', '正在南京看病', '还在改书', 'Teks: 李时珍已经去世三年了。']
      ] },
    note: `<p>Li Shizhen (1518–1593) bekerja sekitar 27 tahun untuk <b>《本草纲目》</b>; menurut hitungan yang lazim ada 1.892 bahan obat. Edisi pertama terbit di Nanjing tahun 1596, dan sejak 2011 kitab ini masuk daftar Memory of the World UNESCO.</p>
<p>Kosakata bantu: <b>细菌</b> (xìjūn) bakteri, <b>肿瘤</b> (zhǒngliú) tumor, <b>流感</b> (liúgǎn) influenza, <b>化验</b> (huàyàn) tes laboratorium, <b>科举</b> (kējǔ) ujian negara kekaisaran, <b>筐</b> (kuāng) keranjang, <b>抓药</b> (zhuā yào) menebus ramuan. Pelajaran ini bukan nasihat medis.</p>
<p>Kata dari pelajaran berikutnya: <b>祖传</b> (zǔchuán) warisan leluhur, <b>车祸</b> (chēhuò) kecelakaan mobil, <b>猎人</b> (lièrén) pemburu.</p>`
  },
  {
    id: '7-13', title: 'Makanan dan dapur', zh: '火候足时他自美',
    goals: ['Menamai cara memasak dan bumbu', 'Menggambarkan rasa dan tekstur makanan', 'Membaca kisah Su Dongpo dan daging babi masaknya'],
    words: `
拌|bàn|mengaduk campur|7
剥|bāo|mengupas|7
煲|bāo|merebus lama|7
保鲜|bǎoxiān|menjaga kesegaran|7
保质期|bǎozhìqī|masa simpan|7
冰棍儿|bīnggùnr|es loli|7
菜市场|càishìchǎng|pasar basah|7
茶道|chádào|upacara teh|7
掺|chān|mencampurkan|7
常温|chángwēn|suhu ruang|7
橙汁|chéngzhī|jus jeruk|7
稠|chóu|kental|7
醇厚|chúnhòu|pekat dan lembut|7
葱|cōng|daun bawang|7
淀粉|diànfěn|pati, tepung kanji|7
豆浆|dòujiāng|susu kedelai|7
豆子|dòuzi|kacang, kedelai|7
炖|dùn|mengukus/merebus lama|7
发酵|fājiào|fermentasi|7
蜂蜜|fēngmì|madu|7
富含|fùhán|kaya akan|7
瓜子|guāzǐ|kuaci|7
罐头|guàntou|makanan kaleng|7
核桃|hétao|kenari|7
红薯|hóngshǔ|ubi jalar|7
回味|huíwèi|menikmati kembali rasanya|7
火锅|huǒguō|hot pot|7
火候|huǒhou|besar kecilnya api, kematangan|7
火辣辣|huǒlàlà|pedas menyengat|7
姜|jiāng|jahe|7
焦|jiāo|gosong|7
嚼|jiáo|mengunyah|7
搅|jiǎo|mengaduk|7
橘子|júzi|jeruk keprok|7
烤|kǎo|memanggang|7
口感|kǒugǎn|tekstur di mulut|7
口香糖|kǒuxiāngtáng|permen karet|7
冷冻|lěngdòng|membekukan|7
莲子|liánzǐ|biji teratai|7
料理|liàolǐ|masakan|7
卤味|lǔwèi|masakan berbumbu kecap|7
萝卜|luóbo|lobak|7
麻辣|málà|pedas menggigit|7
茅台|máotái|arak Moutai|7
美味|měiwèi|lezat|7
蜜|mì|madu|7
面粉|miànfěn|tepung terigu|7
蘑菇|mógu|jamur|7
南瓜|nánguā|labu|7
黏|nián|lengket|7
酿造|niàngzào|menyeduh, memfermentasi|7
浓缩|nóngsuō|pekat, konsentrat|7
浓郁|nóngyù|harum pekat|7
浓重|nóngzhòng|kental, berat|7
烹调|pēngtiáo|memasak|7
沏|qī|menyeduh|7
呛|qiàng|menyengat (bau)|7
热气|rèqì|uap panas|7
热腾腾|rèténgténg|mengepul panas|7
润|rùn|lembap, melembapkan|7
砂糖|shātáng|gula pasir|7
筛|shāi|menyaring, ayakan|7
烧烤|shāokǎo|barbeku|7
食用|shíyòng|dimakan, konsumsi|7
柿子|shìzi|kesemek|7
涮|shuàn|mencelup di kuah|7
酥|sū|renyah rapuh|7
素|sù|vegetarian, polos|7
蒜|suàn|bawang putih|7
糖果|tángguǒ|permen|7
甜美|tiánměi|manis|7
味精|wèijīng|vetsin|7
稀|xī|encer|7
虾|xiā|udang|7
鲜活|xiānhuó|segar hidup|7
鲜美|xiānměi|lezat segar|7
香料|xiāngliào|rempah|7
香味|xiāngwèi|aroma sedap|7
香油|xiāngyóu|minyak wijen|7
熏|xūn|mengasapi|7
咽|yàn|menelan|7
易拉罐|yìlāguàn|minuman kaleng|7
诱人|yòurén|menggiurkan|7
原汁原味|yuán zhī yuán wèi|rasa asli|7
炸|zhá|menggoreng|7
榨|zhà|memeras|7
蘸|zhàn|mencelupkan|7
蒸|zhēng|mengukus|7
汁|zhī|sari, jus|7
芝麻|zhīma|wijen|7
芝士|zhīshì|keju|7
主食|zhǔshí|makanan pokok|7
贮藏|zhùcáng|menyimpan|7
佐料|zuǒliào|bumbu|7`,
    grammar: [
      { t: 'Memasak dengan air dan uap: 蒸, 炖, 煲, 涮, 火锅', zh: '清蒸鱼 · 煲汤 · 涮羊肉', p: '',
        ex: `妈妈蒸鱼，奶奶炖肉，厨房里热气腾腾。|Māma zhēng yú, nǎinai dùn ròu, chúfáng li rèqì téngténg.|Ibu mengukus ikan, nenek merebus daging, dapur penuh uap panas.
广东人爱煲汤，一煲就是三个小时。|Guǎngdōng rén ài bāo tāng, yì bāo jiù shì sān ge xiǎoshí.|Orang Guangdong suka merebus sup, sekali merebus tiga jam.
冬天吃火锅，涮几片羊肉，真舒服。|Dōngtiān chī huǒguō, shuàn jǐ piàn yángròu, zhēn shūfu.|Musim dingin makan hot pot, mencelup beberapa iris daging kambing, nikmat sekali.
重庆火锅麻辣，吃得嘴里火辣辣的。|Chóngqìng huǒguō málà, chī de zuǐ li huǒlàlà de.|Hot pot Chongqing pedas menggigit, mulut serasa terbakar.` },
      { t: 'Memasak dengan minyak dan api: 炸, 烤, 烧烤, 熏, 焦, 酥', zh: '炸虾 · 烤红薯', p: '<b>炸</b> dibaca zhá untuk menggoreng, zhà untuk meledak.',
        ex: `虾用油炸一下，又香又酥。|Xiā yòng yóuzhá yíxià, yòu xiāng yòu sū.|Udang digoreng sebentar, harum dan renyah.
冬天街上卖烤红薯，热腾腾的，香味很诱人。|Dōngtiān jiē shang mài kǎohóngshǔ, rèténgténg de, xiāngwèi hěn yòurén.|Musim dingin di jalan ada penjual ubi panggang, mengepul panas dan aromanya menggiurkan.
周末我们去河边烧烤，结果肉烤焦了。|Zhōumò wǒmen qù hébiān shāokǎo, jiéguǒ ròu kǎo jiāo le.|Akhir pekan kami barbeku di tepi sungai, ternyata dagingnya gosong.
这种鱼是用茶叶熏的，有特别的味道。|Zhè zhǒng yú shì yòng cháyè xūn de, yǒu tèbié de wèidào.|Ikan ini diasapi dengan daun teh, rasanya khas.
烟太大了，呛得我直流眼泪。|Yān tài dà le, qiàng de wǒ zhíliú yǎnlèi.|Asapnya terlalu banyak, menyengat sampai air mataku mengalir.` },
      { t: 'Menyiapkan bahan: 剥, 拌, 搅, 掺, 筛, 蘸, 榨', zh: '剥橘子 · 凉拌黄瓜 · 榨果汁', p: '<b>剥</b> dibaca bāo untuk mengupas dengan tangan.',
        ex: `请你帮我剥几头蒜，再切一点儿葱和姜。|Qǐng nǐ bāng wǒ bāo jǐ tóu suàn, zài qiē yìdiǎnr cōng hé jiāng.|Tolong kupaskan beberapa bonggol bawang putih, lalu iris daun bawang dan jahe.
面粉先筛一遍，掺一点儿水，慢慢搅。|Miànfěn xiān shāi yí biàn, chān yìdiǎnr shuǐ, mànmàn jiǎo.|Ayak dulu tepung terigunya, campur sedikit air, aduk perlahan.
黄瓜拌上香油和醋，夏天吃最合适。|Huángguā bànshàng xiāngyóu hé cù, xiàtiān chī zuì héshì.|Mentimun diaduk dengan minyak wijen dan cuka, paling cocok dimakan musim panas.
饺子蘸点儿醋更香。|Jiǎozi zhàn diǎnr cù gèng xiāng.|Pangsit dicelup sedikit cuka lebih sedap.
早上榨一杯橙汁，喝着很新鲜。|Zǎoshang zhà yì bēi chéngzhī, hē zhe hěn xīnxiān.|Pagi-pagi memeras segelas jus jeruk, segar diminum.` },
      { t: 'Bumbu: 葱, 姜, 蒜, 香料, 佐料, 味精, 砂糖', zh: '放佐料 · 少放味精', p: '',
        ex: `佐料要最后放，味精少放一点儿。|Zuǒliào yào zuìhòu fàng, wèijīng shǎo fàng yìdiǎnr.|Bumbu dimasukkan terakhir, vetsin sedikit saja.
这道菜用了十几种香料，味道非常浓郁。|Zhè dàocài yòng le shíjǐ zhǒng xiāngliào, wèidào fēicháng nóngyù.|Masakan ini memakai belasan rempah, rasanya sangat pekat.
做蛋糕要用细砂糖和淀粉。|Zuò dàngāo yào yòng xìshātáng hé diànfěn.|Membuat kue perlu gula pasir halus dan pati.
汤太稀了，加点儿淀粉，就稠了。|Tāng tài xī le, jiā diǎnr diànfěn, jiù chóu le.|Supnya terlalu encer, tambah sedikit kanji nanti kental.
卤味店的老板把肉放在浓重的汤汁里煮。|Lǔwèi diàn de lǎobǎn bǎ ròu fàng zài nóngzhòng de tāngzhī li zhǔ.|Pemilik kedai masakan berbumbu merebus daging dalam kuah pekat.` },
      { t: 'Tekstur dan rasa: 口感, 黏, 鲜美, 甜美, 醇厚, 美味, 原汁原味', zh: '口感很好 · 味道鲜美', p: '',
        ex: `年糕口感又软又黏，粘牙。|Niángāo kǒugǎn yòu ruǎn yòu nián, zhān yá.|Kue keranjang lembut dan lengket, menempel di gigi.
鲜活的鱼清蒸，才能吃出原汁原味，鲜美极了。|Xiānhuó de yú qīngzhēng, cáinéng chīchū yuán zhī yuán wèi, xiānměi jí le.|Ikan segar hidup dikukus polos, barulah terasa rasa aslinya, lezat sekali.
新疆的瓜果很甜美，像蜜一样。|Xīnjiāng de guāguǒ hěn tiánměi, xiàng mì yíyàng.|Buah-buahan Xinjiang manis seperti madu.
茅台是贵州出产的名酒，味道醇厚。|Máotái shì Guìzhōu chūchǎn de míngjiǔ, wèidào chúnhòu.|Moutai adalah arak ternama dari Guizhou, rasanya pekat dan lembut.
吃完以后，那种美味还让人回味。|Chīwán yǐhòu, nà zhǒng měiwèi hái ràng rén huíwèi.|Setelah selesai makan, kelezatannya masih terkenang.` },
      { t: 'Bahan makanan: 蘑菇, 萝卜, 南瓜, 莲子, 核桃, 芝麻, 芝士', zh: '南瓜粥 · 核桃仁', p: '',
        ex: `菜市场里，萝卜、南瓜、蘑菇，什么都有。|Càishìchǎng li, luóbo, nánguā, mógu, shénme dōu yǒu.|Di pasar basah, lobak, labu, jamur, semuanya ada.
奶奶给我煮莲子粥，说可以润肺。|Nǎinai gěi wǒ zhǔ liánzizhōu, shuō kěyǐ rùnfèi.|Nenek memasakkanku bubur biji teratai, katanya melembapkan paru-paru.
核桃和芝麻富含油脂，一次别吃太多。|Hétao hé zhīma fùhán yóuzhī, yí cì bié chī tài duō.|Kenari dan wijen kaya minyak, jangan makan terlalu banyak sekaligus.
柿子和橘子是秋天的水果，豆子可以做豆浆。|Shìzi hé júzi shì qiūtiān de shuǐguǒ, dòuzi kěyǐ zuò dòujiāng.|Kesemek dan jeruk keprok buah musim gugur; kedelai bisa dibuat susu kedelai.
南方人的主食是米饭，北方人爱吃面。|Nánfāng rén de zhǔshí shì mǐfàn, běifāng rén ài chī miàn.|Makanan pokok orang selatan nasi, orang utara suka mi.
我吃素，这个汉堡能只放芝士吗？|Wǒ chī sù, zhège hànbǎo néng zhǐ fàng zhīshì ma?|Saya vegetarian, bisakah burger ini hanya diisi keju?` },
      { t: 'Fermentasi dan penyimpanan: 发酵, 酿造, 保鲜, 贮藏, 冷冻, 保质期, 罐头', zh: '保质期三个月 · 冷冻食品', p: '',
        ex: `面要发酵两个小时，才能做馒头。|Miàn yào fājiào liǎng ge xiǎoshí, cáinéng zuò mántou.|Adonan harus difermentasi dua jam baru bisa dibuat bakpao.
酱油和酒都是用粮食酿造的。|Jiàngyóu hé jiǔ dōu shì yòng liángshi niàngzào de.|Kecap dan arak dibuat dengan memfermentasi biji-bijian.
罐头在常温下贮藏就行，保质期是两年。|Guàntou zài chángwēn xià zhùcáng jiù xíng, bǎozhìqī shì liǎng nián.|Makanan kaleng cukup disimpan pada suhu ruang, masa simpannya dua tahun.
没吃完的肉可以冷冻，用保鲜袋装好。|Méi chīwán de ròu kěyǐ lěngdòng, yòng bǎoxiān dàizhuāng hǎo.|Daging yang tak habis bisa dibekukan, bungkus dengan kantong plastik penjaga kesegaran.
这是浓缩果汁，要加水才能喝；打开以后请尽快食用。|Zhè shì nóngsuō guǒzhī, yào jiā shuǐ cáinéng hē; dǎkāi yǐhòu qǐng jǐnkuài shíyòng.|Ini jus konsentrat, harus ditambah air; setelah dibuka harap segera dikonsumsi.` },
      { t: 'Camilan dan minuman: 瓜子, 糖果, 口香糖, 冰棍儿, 易拉罐, 沏, 茶道', zh: '嗑瓜子 · 沏茶', p: '',
        ex: `客人来了，先沏一壶茶，再端上瓜子和糖果。|Kèrén lái le, xiān qī yì hú chá, zài duānshàng guāzǐ hé tángguǒ.|Tamu datang, seduh dulu sepoci teh, lalu suguhkan kuaci dan permen.
小时候，五毛钱一根的冰棍儿就是最大的幸福。|Xiǎoshíhou, wǔ máo qián yì gēn de bīnggùnr jiù shì zuì dà de xìngfú.|Waktu kecil, es loli lima puluh sen adalah kebahagiaan terbesar.
嚼完的口香糖要用纸包好，别咽下去。|Jiáowán de kǒuxiāngtáng yào yòng zhǐ bāo hǎo, bié yàn xiàqu.|Permen karet bekas kunyahan harus dibungkus kertas, jangan ditelan.
喝完的易拉罐可以回收。|Hēwán de yìlāguàn kěyǐ huíshōu.|Kaleng minuman yang habis bisa didaur ulang.
他学过茶道，也会做日本料理。|Tā xué guò chádào, yě huì zuò Rìběn liàolǐ.|Dia pernah belajar upacara teh dan bisa memasak makanan Jepang.
往牛奶里加一点儿蜂蜜，睡得更香。|Wǎng niúnǎi li jiā yìdiǎnr fēngmì, shuì de gèng xiāng.|Tambahkan sedikit madu ke susu, tidur jadi lebih nyenyak.` }
    ],
    dialogs: [
      { title: 'Koki pemula', lines: `
A|你在烹调什么？厨房怎么这么大的烟？|Nǐ zài pēngtiáo shénme? Chúfáng zěnme zhème dà de yān?|Kamu masak apa? Kok dapur penuh asap begini?
B|红烧肉。网上说，要注意火候。|Hóngshāoròu. Wǎngshàng shuō, yào zhùyì huǒhou.|Daging babi kecap. Kata internet, perhatikan besar api.
A|你注意了吗？|Nǐ zhùyì le ma?|Kamu perhatikan?
B|注意了，我一直看着它，看着它变黑了。|Zhùyì le, wǒ yìzhí kàn zhe tā, kàn zhe tā biànhēi le.|Iya, aku terus melihatnya, melihatnya jadi hitam.
A|没关系，焦的部分切掉，还能吃。|Méi guānxi, jiāo de bùfen qiēdiào, hái néng chī.|Tak apa, bagian gosongnya dipotong, masih bisa dimakan.
B|切掉以后，就只剩葱了。|Qiēdiào yǐhòu, jiù zhǐ shèng cōng le.|Kalau dipotong, yang tersisa cuma daun bawang.` }
    ],
    reading: { title: '火候足时他自美', id: 'Bila apinya pas, lezat dengan sendirinya', lines: `
苏东坡是宋代的大诗人，也是一位爱吃又会做菜的人。|Sū Dōngpō shì Sòngdài de dà shīrén, yě shì yí wèi ài chī yòu huì zuò cài de rén.|Su Dongpo adalah penyair besar zaman Song, juga orang yang gemar makan dan pandai memasak.
他被贬到黄州以后，日子过得很苦。可是他发现，那里的猪肉又好又便宜，有钱人不肯吃，穷人不知道怎么煮。|Tā bèi biǎndào Huángzhōu yǐhòu, rìzi guò de hěn kǔ. Kěshì tā fāxiàn, nàlǐ de zhūròu yòu hǎo yòu piányi, yǒu qián rén bù kěn chī, qióngrén bù zhīdào zěnme zhǔ.|Setelah diturunkan jabatannya ke Huangzhou, hidupnya susah. Namun dia menemukan daging babi di sana bagus dan murah: orang kaya tak mau makan, orang miskin tak tahu cara memasaknya.
于是他自己动手，把锅洗干净，少放水，用小火慢慢炖，还写了一首有趣的《猪肉颂》。|Yúshì tā zìjǐ dòngshǒu, bǎ guō xǐ gānjìng, shǎo fàng shuǐ, yòng xiǎohuǒ mànmàn dùn, hái xiě le yì shǒu yǒuqù de zhūròu sòng.|Maka dia turun tangan sendiri: mencuci bersih wajan, memakai sedikit air, merebus perlahan dengan api kecil, bahkan menulis 《猪肉颂》 yang jenaka.
诗里说：“待他自熟莫催他，火候足时他自美。”意思是：别着急，等它自己熟，火候够了，味道自然就好。|Shī li shuō: "Dài tā zì shú mò cuī tā, huǒhou zú shí tā zì měi." Yìsi shì: bié zháojí, děng tā zìjǐ shú, huǒhou gòu le, wèidào zìrán jiù hǎo.|Dalam syairnya tertulis: “待他自熟莫催他，火候足时他自美。” Artinya: jangan terburu-buru, tunggu matang sendiri; bila apinya sudah cukup, rasanya pasti lezat.
后来，他到杭州做官，带着老百姓治理西湖。传说，人们为了感谢他，给他送来了很多猪肉。|Hòulái, tā dào Hángzhōu zuò guān, dài zhe lǎobǎixìng zhìlǐ Xīhú. Chuánshuō, rénmen wèile gǎnxiè tā, gěi tā sòng lái le hěn duō zhūròu.|Kemudian dia menjabat di Hangzhou dan memimpin rakyat menata Danau Barat. Konon, sebagai terima kasih rakyat mengiriminya banyak daging babi.
苏东坡叫家人把肉切成方块，用酒和酱油慢慢煮，煮得又红又香，再一家一家地送给修湖的工人。|Sū Dōngpō jiào jiārén bǎ ròu qiēchéng fāngkuài, yòng jiǔ hé jiàngyóu mànmàn zhǔ, zhǔ de yòu hóng yòu xiāng, zài yì jiā yi jiā de sònggěi xiū hú de gōngrén.|Su Dongpo menyuruh keluarganya memotong daging jadi kotak-kotak, memasaknya perlahan dengan arak dan kecap sampai merah dan harum, lalu membagikannya kepada para pekerja danau.
这道菜肥而不腻，口感软糯，从此就叫“东坡肉”。|Zhè dàocài féi ér bú nì, kǒugǎn ruǎn nuò, cóngcǐ jiù jiào "Dōngpōròu".|Masakan ini berlemak tetapi tak enek, lembut di mulut, dan sejak itu disebut “Daging Dongpo”.
做菜要有耐心，做人、做事，不也是这样吗？|Zuò cài yào yǒu nàixīn, zuò rén, zuò shì, bù yě shì zhèyàng ma?|Memasak butuh kesabaran. Bukankah menjadi manusia dan bekerja juga begitu?`,
      qs: [
        ['黄州的猪肉怎么样？', '又好又便宜', '很贵', '不新鲜', '买不到', 'Teks: 那里的猪肉又好又便宜，有钱人不肯吃，穷人不知道怎么煮。'],
        ['“莫催他”告诉我们什么？', '别着急，等肉自己熟', '多放一点儿水', '要用大火', '别吃猪肉', 'Teks: 别着急，等它自己熟，火候够了，味道自然就好。'],
        ['传说人们为什么送猪肉给他？', '感谢他治理西湖', '他过生日', '他要开饭馆', '他生病了', 'Teks: 人们为了感谢他，给他送来了很多猪肉。'],
        ['苏东坡把做好的肉送给了谁？', '修湖的工人', '皇帝', '他的老师', '有钱人', 'Teks: 再一家一家地送给修湖的工人。']
      ] },
    note: `<p>Su Dongpo (1037–1101), nama asli <b>苏轼</b> (Sū Shì), memang menulis <b>《猪肉颂》</b> di Huangzhou. Kisah daging untuk pekerja Danau Barat adalah legenda setempat, tetapi tanggul yang dibangunnya, <b>苏堤</b> (Sū Dī), masih ada sampai sekarang.</p>
<p>Kosakata bantu: <b>醋</b> (cù) cuka, <b>年糕</b> (niángāo) kue beras ketan, <b>酱油</b> (jiàngyóu) kecap asin, <b>馒头</b> (mántou) bakpao tanpa isi, <b>贬</b> (biǎn) menurunkan jabatan, <b>莫</b> (mò) jangan (sastra), <b>肥而不腻</b> (féi ér bú nì) berlemak tetapi tak enek, <b>软糯</b> (ruǎnnuò) lembut kenyal.</p>
<p>Kata dari pelajaran berikutnya: <b>粘</b> (zhān) menempelkan.</p>`
  },
  {
    id: '7-14', title: 'Kehidupan sehari-hari', zh: '成都的茶馆儿',
    goals: ['Membicarakan kebiasaan, hiburan dan cara menjalani hidup', 'Membedakan 节俭 dan 节衣缩食; 就餐 dan 用餐', 'Membaca tentang kedai teh Chengdu'],
    words: `
便饭|biànfàn|makan sederhana|7
便利店|biànlìdiàn|toserba 24 jam|7
餐桌|cānzhuō|meja makan|7
蹭|cèng|menumpang gratis, menggesek|7
茶馆儿|cháguǎnr|kedai teh|7
吃不上|chībushàng|tak bisa makan|7
吃喝玩乐|chī hē wán lè|berfoya-foya|7
打盹儿|dǎdǔnr|terkantuk|7
翻来覆去|fān lái fù qù|membolak-balik|7
丰富多彩|fēng fù duō cǎi|beraneka ragam|7
风筝|fēngzheng|layang-layang|7
过日子|guòrìzi|menjalani hidup|7
伙食|huǒshí|makanan (kantin)|7
集邮|jíyóu|filateli|7
忌|jì|pantang|7
家政|jiāzhèng|jasa rumah tangga|7
节俭|jiéjiǎn|hemat|7
节衣缩食|jié yī suō shí|berhemat ketat|7
酒楼|jiǔlóu|restoran besar|7
就餐|jiùcān|bersantap|7
溜达|liūda|jalan santai|7
遛|liù|mengajak jalan (hewan)|7
麻将|májiàng|mahyong|7
忙活|mánghuo|sibuk bekerja|7
忙乱|mángluàn|sibuk kacau|7
平淡|píngdàn|biasa saja|7
扑克|pūkè|kartu remi|7
乞讨|qǐtǎo|mengemis|7
情调|qíngdiào|suasana romantis|7
取暖|qǔnuǎn|menghangatkan diri|7
忍饥挨饿|rěn jī ái è|menahan lapar|7
桑拿|sāngná|sauna|7
晒太阳|shàitàiyáng|berjemur|7
玩耍|wánshuǎ|bermain|7
位子|wèizi|tempat duduk|7
无家可归|wú jiā kě guī|tak punya rumah|7
无所事事|wú suǒ shì shì|menganggur|7
席|xí|jamuan, tempat duduk|7
香烟|xiāngyān|rokok|7
享|xiǎng|menikmati|7
消遣|xiāoqiǎn|hiburan|7
夜市|yèshì|pasar malam|7
夜总会|yèzǒnghuì|kelab malam|7
衣食住行|yī shí zhù xíng|sandang pangan papan|7
一锅粥|yìguōzhōu|kacau balau|7
一无所有|yì wú suǒ yǒu|tak punya apa-apa|7
应有尽有|yīng yǒu jìn yǒu|serba ada|7
用餐|yòngcān|bersantap|7
悠闲|yōuxián|santai|7
主妇|zhǔfù|ibu rumah tangga|7
捉迷藏|zhuōmícáng|petak umpet|7
自理|zìlǐ|mengurus diri|7
自助|zìzhù|swalayan|7`,
    grammar: [
      { t: 'Makan bersama: 餐桌, 就餐, 用餐, 便饭, 酒楼, 位子, 席', zh: '吃顿便饭 · 订位子', p: '<b>就餐</b> dan <b>用餐</b> ragam resmi untuk <b>吃饭</b>.',
        ex: `晚上来我家吃顿便饭吧，别客气。|Wǎnshang lái wǒ jiā chī dùn biànfàn ba, bié kèqi.|Malam ini makan sederhana di rumahku ya, jangan sungkan.
这家酒楼生意很好，不预订就没有位子。|Zhè jiā jiǔlóu shēngyi hěn hǎo, bú yùdìng jiù méiyǒu wèizi.|Restoran ini sangat ramai, tanpa pesan tak dapat tempat.
餐桌上有爷爷的位子，他不坐，谁也不能先吃。|Cānzhuō shang yǒu yéye de wèizi, tā bú zuò, shéi yě bù néng xiān chī.|Di meja makan ada tempat kakek; sebelum dia duduk, tak boleh ada yang makan dulu.
学校的伙食不错，学生可以自助用餐。|Xuéxiào de huǒshí búcuò, xuésheng kěyǐ zìzhù yòngcān.|Makanan di sekolah lumayan, siswa bisa bersantap swalayan.
就餐时请不要大声说话。|Jiùcān shí qǐng bú yào dàshēng shuō huà.|Saat bersantap mohon jangan berbicara keras.
父亲在席上喝多了，话也多了。|Fùqīn zài xí shang hē duō le, huà yě duō le.|Dalam jamuan ayah kebanyakan minum, bicaranya pun jadi banyak.` },
      { t: 'Hidup hemat dan susah: 节俭, 节衣缩食, 一无所有, 忍饥挨饿, 乞讨, 无家可归', zh: '生活节俭 · 沿街乞讨', p: '',
        ex: `奶奶一生节俭，一张纸也要用两面。|Nǎinai yì shēng jiéjiǎn, yì zhāng zhǐ yě yào yòng liǎng miàn.|Nenek hemat seumur hidup, selembar kertas pun dipakai dua sisi.
父母节衣缩食，供三个孩子上大学。|Fùmǔ jié yī suō shí, gōng sān ge háizi shang dàxué.|Orang tua berhemat ketat demi menguliahkan tiga anak.
战争年代，很多人忍饥挨饿，靠乞讨生活。|Zhànzhēng niándài, hěn duō rén rěn jī ái è, kào qǐtǎo shēnghuó.|Di masa perang banyak orang menahan lapar dan hidup dari mengemis.
那时候一天只吃一顿，有时还吃不上。|Nà shíhou yì tiān zhǐ chī yí dùn, yǒushí hái chībushàng.|Waktu itu sehari makan sekali, kadang pun tak dapat makan.
地震让几万人无家可归，他们围着火取暖。|Dìzhèn ràng jǐwàn rén wú jiā kě guī, tāmen wéi zháo huǒ qǔnuǎn.|Gempa membuat puluhan ribu orang kehilangan rumah; mereka menghangatkan diri di sekeliling api.
他刚来城市时一无所有，现在开了自己的公司。|Tā gāng lái chéngshì shí yì wú suǒ yǒu, xiànzài kāi le zìjǐ de gōngsī.|Waktu baru datang ke kota dia tak punya apa-apa, kini punya perusahaan sendiri.` },
      { t: 'Mengurus rumah: 过日子, 主妇, 家政, 忙活, 忙乱, 自理, 衣食住行', zh: '生活自理 · 家政公司', p: '',
        ex: `过日子离不开衣食住行，一样都要花钱。|Guòrìzi líbukāi yī shí zhù xíng, yíyàng dōu yào huā qián.|Menjalani hidup tak lepas dari sandang, pangan, papan dan angkutan, semuanya perlu uang.
家庭主妇的工作从早忙到晚，应该得到尊重。|Jiātíng zhǔfù de gōngzuò cóng zǎo mángdào wǎn, yīnggāi dédào zūnzhòng.|Pekerjaan ibu rumah tangga dari pagi sampai malam, patut dihargai.
除夕那天，全家人都在厨房里忙活。|Chúxī nà tiān, quán jiārén dōu zài chúfáng li mánghuo.|Pada malam tahun baru seluruh keluarga sibuk di dapur.
搬家那几天一片忙乱，屋里乱得像一锅粥。|Bān jiā nà jǐ tiān yí piàn mángluàn, wū li luàn de xiàng yìguōzhōu.|Hari-hari pindahan kacau, rumah berantakan seperti bubur.
老人生活不能自理，家人请了家政公司来帮忙。|Lǎorén shēnghuó bù néng zìlǐ, jiārén qǐng le jiāzhèng gōngsī lái bāng máng.|Orang tua itu tak bisa mengurus diri sendiri, keluarganya memakai jasa rumah tangga.
生活虽然平淡，但是很踏实。|Shēnghuó suīrán píngdàn, dànshì hěn tāshi.|Hidup memang biasa saja, tetapi tenang di hati.` },
      { t: 'Bersantai: 悠闲, 溜达, 遛, 晒太阳, 打盹儿, 消遣', zh: '出去溜达 · 遛狗', p: '',
        ex: `吃完晚饭，老李牵着狗出去溜达。|Chīwán wǎnfàn, Lǎo Lǐ qiān zhe gǒu chūqu liūda.|Selesai makan malam, Lao Li membawa anjingnya jalan santai.
他每天遛两次狗，比上班还准时。|Tā měi tiān liù liǎng cì gǒu, bǐ shàng bān hái zhǔnshí.|Dia mengajak anjingnya jalan dua kali sehari, lebih tepat waktu daripada masuk kerja.
猫躺在窗台上晒太阳，悠闲极了。|Māo tǎng zài chuāngtái shang shàitàiyáng, yōuxián jí le.|Kucing berbaring di ambang jendela berjemur, santai sekali.
午后，爷爷坐在椅子上打盹儿。|Wǔhòu, yéye zuò zài yǐzi shang dǎdǔnr.|Sesudah tengah hari kakek terkantuk-kantuk di kursi.
集邮是父亲多年的消遣。|Jíyóu shì fùqīn duō nián de xiāoqiǎn.|Filateli adalah hiburan ayah selama bertahun-tahun.
烦心事在他心里翻来覆去，整夜没睡好。|Fánxīnshì zài tā xīnli fān lái fù qù, zhěngyè méi shuìhǎo.|Hal yang mengganggu berputar-putar di benaknya, semalaman tak tidur nyenyak.` },
      { t: 'Bermain: 风筝, 捉迷藏, 玩耍, 麻将, 扑克', zh: '放风筝 · 打麻将 · 打扑克', p: '',
        ex: `孩子们在院子里玩耍，玩儿的是捉迷藏。|Háizimen zài yuànzi li wánshuǎ, wánr de shì zhuōmícáng.|Anak-anak bermain di halaman, main petak umpet.
三月风大，正好放风筝。|Sānyuè fēng dà, zhènghǎo fàng fēngzheng.|Bulan Maret anginnya kencang, pas untuk bermain layang-layang.
过年时，大人打麻将、打扑克，小孩儿放鞭炮。|Guònián shí, dàren dǎ májiàng, dǎ pūkè, xiǎoháir fàng biānpào.|Saat tahun baru orang dewasa main mahyong dan kartu, anak-anak menyalakan petasan.
退休生活丰富多彩：唱歌、跳舞、学画画儿。|Tuì xiū shēnghuó fēng fù duō cǎi: chàng gē, tiào wǔ, xuéhuà huàr.|Masa pensiun beraneka ragam: bernyanyi, menari, belajar melukis.` },
      { t: 'Keluar malam: 夜市, 便利店, 夜总会, 情调, 应有尽有', zh: '逛夜市 · 有情调', p: '',
        ex: `夜市上小吃应有尽有，热闹到半夜。|Yèshì shang xiǎochī yīng yǒu jìn yǒu, rènao dào bàn yè.|Di pasar malam segala jajanan ada, ramai sampai tengah malam.
那家咖啡馆很有情调，适合约会。|Nà jiā kāfēiguǎn hěn yǒu qíngdiào, shìhé yuēhuì.|Kafe itu suasananya romantis, cocok untuk kencan.
便利店二十四小时营业，加班的人都感谢它。|Biànlìdiàn èrshísì xiǎoshí yíngyè, jiā bān de rén dōu gǎnxiè tā.|Toserba itu buka dua puluh empat jam, orang yang lembur berterima kasih padanya.
他从不去夜总会，也不买香烟，钱都存起来。|Tā cóng bú qù yèzǒnghuì, yě bù mǎi xiāngyān, qián dōu cún qǐlai.|Dia tak pernah ke kelab malam atau membeli rokok, uangnya ditabung semua.
北方人冬天爱去洗澡，蒸桑拿，再睡一觉。|Běifāng rén dōngtiān ài qù xǐ zǎo, zhēng sāngná, zài shuì yí jiào.|Orang utara di musim dingin suka ke pemandian, sauna, lalu tidur.` },
      { t: 'Malas dan menikmati: 吃喝玩乐, 无所事事, 蹭, 忌, 享', zh: '有福同享 · 蹭饭', p: '',
        ex: `他整天无所事事，只知道吃喝玩乐。|Tā zhěngtiān wú suǒ shì shì, zhǐ zhīdào chī hē wán lè.|Seharian dia menganggur, tahunya cuma berfoya-foya.
表哥又来蹭饭，还带走了两个苹果。|Biǎogē yòu lái cèng fàn, hái dàizǒu le liǎng ge píngguǒ.|Sepupu datang menumpang makan lagi, malah membawa pulang dua apel.
大夫说，吃药期间忌烟忌酒。|Dàifu shuō, chī yào qījiān jì yān jì jiǔ.|Kata dokter, selama minum obat pantang rokok dan arak.
真正的朋友有福同享，有难同当。|Zhēnzhèng de péngyou yǒu fú tóngxiǎng, yǒu nàn tóng dāng.|Teman sejati berbagi suka dan duka.` }
    ],
    dialogs: [
      { title: 'Rencana pensiun', lines: `
A|老李，你退休以后，每天都干什么？|Lǎo Lǐ, nǐ tuì xiū yǐhòu, měi tiān dōu gàn shénme?|Lao Li, setelah pensiun tiap hari kerjanya apa?
B|早上遛狗，中午打盹儿，晚上打麻将。|Zǎoshang liù gǒu, zhōngwǔ dǎdǔnr, wǎnshang dǎ májiàng.|Pagi jalan dengan anjing, siang tidur ayam, malam main mahyong.
A|真悠闲！我也想过这样的日子。|Zhēn yōuxián! Wǒ yě xiǎng guo zhèyàng de rìzi.|Santai sekali! Aku juga ingin hidup begitu.
B|别羡慕了，都是我太太安排的。|Bié xiànmù le, dōu shì wǒ tàitai ānpái de.|Jangan iri, semua diatur istriku.
A|她安排你打麻将？|Tā ānpái nǐ dǎ májiàng?|Dia mengatur kamu main mahyong?
B|是啊，她三缺一。|Shì a, tā sān quē yī.|Iya, dia kurang satu pemain.` }
    ],
    reading: { title: '成都的茶馆儿', id: 'Kedai teh Chengdu', lines: `
有人说，中国的茶馆儿看四川，四川的茶馆儿看成都。|Yǒu rén shuō, Zhōngguó de cháguǎnr kàn Sìchuān, Sìchuān de cháguǎnr kàn Chéngdū.|Ada yang bilang, kedai teh Tiongkok lihatlah Sichuan, kedai teh Sichuan lihatlah Chengdu.
在成都，茶馆儿到处都是：公园里、河边、小巷中，几把竹椅，几张小桌，就是一家茶馆儿。|Zài Chéngdū, cháguǎnr dàochù dōu shì: gōngyuán li, hébiān, xiǎoxiàng zhōng, jǐ bǎ zhúyǐ, jǐ zhāng xiǎozhuō, jiù shì yì jiā cháguǎnr.|Di Chengdu kedai teh ada di mana-mana: di taman, tepi sungai, gang kecil; beberapa kursi bambu dan meja kecil sudah jadi kedai teh.
茶用盖碗喝：上面是盖，中间是碗，下面是托。有人说，它们代表天、人、地。|Chá yòng gài wǎn hē: shàngmiàn shì gài, zhōngjiān shì wǎn, xiàmiàn shì tuō. Yǒu rén shuō, tāmen dàibiǎo tiān, rén, de.|Teh diminum dengan cawan bertutup: di atas tutup, di tengah cawan, di bawah tatakan. Ada yang bilang, ketiganya melambangkan langit, manusia dan bumi.
想加水，不用喊，把盖子斜放在碗边，师傅看见了就会过来。|Xiǎng jiā shuǐ, búyòng hǎn, bǎ gài zi xié fàng zài wǎn biān, shīfu kànjiàn le jiù huì guòlai.|Kalau mau tambah air tak perlu berseru, letakkan tutupnya miring di pinggir cawan; pelayan yang melihat akan datang.
茶馆儿里做什么的都有：打牌的，看报的，聊天儿的，还有请人掏耳朵的，舒服得直打盹儿。|Cháguǎnr li zuò shénme de dōu yǒu: dǎ pái de, kàn bào de, liáotiānr de, hái yǒu qǐng rén tāo ěrduo de, shūfu de zhí dǎdǔnr.|Di kedai teh segala macam orang ada: main kartu, membaca koran, mengobrol, bahkan membersihkan telinga sampai terkantuk-kantuk keenakan.
一杯茶可以喝一个下午。外地人问：“你们都不用上班吗？”|Yì bēi chá kěyǐ hē yí ge xiàwǔ. Wàidì rén wèn: "Nǐmen dōu búyòng shàng bān ma?"|Secangkir teh bisa diminum sepanjang sore. Orang luar daerah bertanya: “Kalian semua tidak perlu bekerja?”
成都人笑着说：“当然要上班，可是生活不只有工作。会忙，也会玩，这才叫过日子。”|Chéngdū rén xiào zhe shuō: "Dāngrán yào shàng bān, kěshì shēnghuó bù zhǐyǒu gōngzuò. Huì máng, yě huì wán, zhè cái jiào guòrìzi."|Orang Chengdu menjawab sambil tersenyum: “Tentu harus, tetapi hidup bukan cuma kerja. Bisa sibuk, bisa juga bersantai, itulah namanya menjalani hidup.”`,
      qs: [
        ['成都的茶馆儿一般有什么？', '竹椅和小桌', '高级音乐', '很大的电视', '很多服务员', 'Teks: 几把竹椅，几张小桌，就是一家茶馆儿。'],
        ['想加水的时候怎么办？', '把盖子斜放在碗边', '大声喊师傅', '自己去倒水', '把碗放在地上', 'Teks: 把盖子斜放在碗边，师傅看见了就会过来。'],
        ['盖、碗、托代表什么？', '天、人、地', '过去、现在、将来', '早、中、晚', '茶、水、火', 'Teks: 它们代表天、人、地。'],
        ['成都人觉得什么叫过日子？', '会忙也会玩', '天天加班', '天天喝茶，不工作', '赚很多钱', 'Teks: 会忙，也会玩，这才叫过日子。']
      ] },
    note: `<p>Kedai teh di Taman Rakyat Chengdu, <b>鹤鸣茶社</b> (Hèmíng Cháshè), sudah berdiri sejak tahun 1920-an. <b>三缺一</b>: mahyong dimainkan empat orang, jadi “tiga kurang satu” adalah ajakan bermain.</p>
<p>Kosakata bantu: <b>除夕</b> (chúxī) malam tahun baru Imlek, <b>鞭炮</b> (biānpào) petasan, <b>窗台</b> (chuāngtái) ambang jendela, <b>盖碗</b> (gàiwǎn) cawan bertutup, <b>托</b> (tuō) tatakan, <b>斜</b> (xié) miring, <b>掏耳朵</b> (tāo ěrduo) membersihkan telinga.</p>`
  }
);
