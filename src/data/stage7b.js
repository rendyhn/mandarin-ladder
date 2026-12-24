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
白色的雪地上有几滴鲜血。|Báisè de xuědì shang yǒu jǐ dī xiānxuè.|Di salju putih ada beberapa tetes darah segar.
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
她怀的是双胞胎，这是第二胎。|Tā huái de shì shuāngbāotāi, zhè shì dì èr tāi.|Dia mengandung anak kembar, ini kehamilan kedua.` },
      { t: 'Penyakit menular: 传染病, 瘟疫, 霍乱, 艾滋病, 阳性, 阴性, 防疫', zh: '检测呈阳性 · 致命的疾病', p: '',
        ex: `霍乱是一种传染病，跟喝不干净的水有关。|Huòluàn shì yì zhǒng chuánrǎnbìng, gēn hē bú gānjìng de shuǐ yǒuguān.|Kolera adalah penyakit menular yang berkaitan dengan minum air kotor.
跟艾滋病人握手、吃饭，不会被传染。|Gēn àizībìng rén wòshǒu, chī fàn, bú huì bèi chuánrǎn.|Berjabat tangan atau makan bersama penderita AIDS tidak menularkan.
检查结果是阴性，大家松了一口气；要是阳性，就得隔离。|Jiǎnchá jiéguǒ shì yīnxìng, dàjiā sōng le yì kǒu qì; yàoshi yángxìng, jiù děi gélí.|Hasil pemeriksaan negatif, semua lega; kalau positif harus diisolasi.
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
当时人们认为这种病是老鼠传染的。伍连德检查以后却发现，它可以通过咳嗽和唾液，直接从人传给人。|Dāngshí rénmen rènwéi zhè zhǒng bìng shì lǎoshǔ chuánrǎn de. Wǔ Liándé jiǎnchá yǐhòu què fāxiàn, tā kěyǐ tōngguò késou hé tuòyè, zhíjiē cóng rén zhuàn gěi rén.|Saat itu orang mengira penyakit ini ditularkan tikus. Setelah memeriksa, Wu justru menemukan bahwa penyakit ini bisa menular langsung dari orang ke orang lewat batuk dan air liur.
于是，他用纱布做了简单的口罩，要求医生、护士和病人家属都戴上。|Yúshì, tā yòng shābù zuò le jiǎndān de kǒuzhào, yāoqiú yīshēng, hùshi hé bìngrén jiāshǔ dōu dàishang.|Maka dia membuat masker sederhana dari kain kasa dan meminta dokter, perawat serta keluarga pasien memakainya.
一位法国医生不相信他的话，不戴口罩就走进病房，结果几天后就病死了。|Yí wèi Fǎguó yīshēng bù xiāngxìn tā dehuà, bú dài kǒuzhào jiù zǒujìn bìngfáng, jiéguǒ jǐ tiān hòu jiù bìngsǐ le.|Seorang dokter Prancis tidak percaya kepadanya, masuk ke bangsal tanpa masker, dan beberapa hari kemudian meninggal.
伍连德把城市分成几个区，限制人们来往，隔离病人，还得到批准，把几千具尸体火化了。|Wǔ Liándé bǎ chéngshì fēnchéng jǐ ge qū, xiànzhì rénmen lái wǎng, gélí bìngrén, hái dédào pīzhǔn, bǎ jǐqiān jù shītǐ huǒhuà le.|Wu membagi kota menjadi beberapa zona, membatasi lalu lalang, mengisolasi pasien, dan setelah mendapat izin mengkremasi ribuan jenazah.
第二年春天，瘟疫终于结束了。这场灾难夺去了大约六万人的生命，但如果没有他，后果会更可怕。|Dì èr nián chūntiān, wēnyì zhōngyú jiéshù le. Zhè chǎng zāinàn duóqù le dàyuē liùwàn rén de shēngmìng, dàn rúguǒ méiyǒu tā, hòuguǒ huì gèng kěpà.|Musim semi berikutnya wabah akhirnya berakhir. Bencana ini merenggut sekitar enam puluh ribu nyawa, tetapi tanpa dia akibatnya akan lebih mengerikan.`,
      qs: [
        ['伍连德发现了什么？', '这种病能从人传给人', '老鼠不会得病', '这种病不传染', '天气太冷容易得病', 'Teks: 直接从人传给人。'],
        ['口罩是用什么做的？', '纱布', '纸', '皮', '塑料', 'Teks: 于是，他用纱布做了简单的口罩'],
        ['法国医生为什么死了？', '没戴口罩就去看病人', '年纪太大', '吃错了药', '在路上冻死了', 'Teks: 不戴口罩就走进病房，结果几天后就病死了。'],
        ['瘟疫什么时候结束的？', '第二年春天', '当年冬天', '三年以后', '第二年秋天', 'Teks: 第二年春天，瘟疫终于结束了。']
      ] },
    note: `<p>Wu Lien-teh (1879–1960), dokter kelahiran Penang, memimpin penanggulangan pes paru di Manchuria 1910–1911. Masker kasanya sering disebut salah satu pendahulu masker medis modern. Dokter Prancis dalam kisah ini adalah Gérald Mesny.</p>
<p>Kosakata bantu: <b>肺炎</b> (fèiyán) radang paru, <b>症状</b> (zhèngzhuàng) gejala, <b>手语</b> (shǒuyǔ) bahasa isyarat, <b>双胞胎</b> (shuāngbāotāi) kembar, <b>绝症</b> (juézhèng) penyakit tak tersembuhkan, <b>纱布</b> (shābù) kain kasa, <b>尸体</b> (shītǐ) jenazah, <b>火化</b> (huǒhuà) mengkremasi.</p>
<p>Kata dari pelajaran berikutnya: <b>度</b> (dù) derajat, batas, <b>口罩</b> (kǒuzhào) masker.</p>`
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
小病去诊所，大病去医院。|Xiǎobìng qù zhěnsuǒ, dàbìng qù yīyuàn.|Sakit ringan ke klinik, sakit berat ke rumah sakit.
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
外婆的偏方治咳嗽挺管用的。|Wàipó de piānfāng zhìkésòu tǐng guǎnyòng de.|Resep tradisional nenek cukup manjur untuk batuk.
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
医生让他回家休养一个月。|Yīshēng ràng tā huí jiā xiūyǎng yí ge yuè.|Dokter menyuruhnya memulihkan diri di rumah sebulan.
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
打疫苗能让无数的孩子受益。|Dǎ yìmiáo néng ràng wúshù de háizi shòuyì.|Vaksinasi memberi manfaat bagi jutaan anak.
流感季节，人多的地方最好戴口罩。|Liúgǎn jìjié, rén duō de dìfang zuìhǎo dài kǒuzhào.|Musim influenza, di tempat ramai sebaiknya memakai masker.
每个人体质不同，孕妇吃药更要小心。|Měi ge rén tǐzhì bù tóng, yùnfù chī yào gèng yào xiǎoxīn.|Kondisi tubuh tiap orang berbeda; ibu hamil harus lebih hati-hati minum obat.
药物抑制了疼痛，他终于酣睡了一晚。|Yàowù yìzhì le téngtòng, tā zhōngyú hānshuì le yì wǎn.|Obat menghambat rasa sakit, akhirnya dia tidur nyenyak semalaman.` }
    ],
    dialogs: [
      { title: 'Resep yang manjur', lines: `
A|大夫，我晚上睡不着，安眠药也不管用。|Dàifu, wǒ wǎnshang shuì bu zháo, ānmiányào yě bù guǎnyòng.|Dokter, malam saya tak bisa tidur, obat tidur pun tak manjur.
B|睡前您都做什么？|Shuì qián nín dōu zuò shénme?|Sebelum tidur Anda melakukan apa?
A|看看手机，喝杯咖啡，再想想工作。|Kànkan shǒujī, hē bēi kāfēi, zài xiǎngxiang gōngzuò.|Melihat ponsel, minum kopi, lalu memikirkan pekerjaan.
B|我给您开个处方：手机放客厅，咖啡换成牛奶。|Wǒ gěi nín kāi ge chǔfāng: shǒujī fàng kètīng, kāfēi huànchéng niúnǎi.|Saya beri resep: ponsel taruh di ruang tamu, kopi ganti susu.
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
后来，这本书被翻译成多种语言，直到今天，研究药材的人还在读它。|Hòulái, zhè běn shū bèi fānyì chéng duō zhǒng yǔyán, zhí dào jīntiān, yánjiū yàocái de rén hái zài dú tā.|Kemudian kitab ini diterjemahkan ke banyak bahasa, dan sampai hari ini para peneliti bahan obat masih membacanya.`,
      qs: [
        ['李时珍为什么要重新写药书？', '古代的药书有不少错误', '父亲要求他写', '他想赚钱', '皇帝让他写', 'Teks: 古代的药书有不少错误'],
        ['为了弄清每一种药，他做了什么？', '走遍名山，向人请教', '一直坐在家里读书', '去国外学习', '让别人替他尝药', 'Teks: 走遍名山，向农民、渔民和猎人请教，还亲自尝药。'],
        ['书里记录了多少种药？', '一千八百多种', '三十种', '一百多种', '一万多种', 'Teks: 书里记录了一千八百多种药，还有一千多幅图。'],
        ['书出版的时候，李时珍怎么样了？', '已经去世了', '刚刚结婚', '正在南京看病', '还在改书', 'Teks: 李时珍已经去世三年了。']
      ] },
    note: `<p>Li Shizhen (1518–1593) bekerja sekitar 27 tahun untuk <b>《本草纲目》</b>; menurut hitungan yang lazim ada 1.892 bahan obat. Edisi pertama terbit di Nanjing tahun 1596, dan sejak 2011 kitab ini masuk daftar Memory of the World UNESCO.</p>
<p>Kosakata bantu: <b>细菌</b> (xìjūn) bakteri, <b>肿瘤</b> (zhǒngliú) tumor, <b>流感</b> (liúgǎn) influenza, <b>化验</b> (huàyàn) tes laboratorium, <b>科举</b> (kējǔ) ujian negara kekaisaran, <b>筐</b> (kuāng) keranjang, <b>抓药</b> (zhuā yào) menebus ramuan. Pelajaran ini bukan nasihat medis.</p>
<p>Kata dari pelajaran berikutnya: <b>祖传</b> (zǔchuán) warisan leluhur, <b>车祸</b> (chēhuò) kecelakaan mobil, <b>换成</b> (huànchéng) menukar menjadi, <b>猎人</b> (lièrén) pemburu.</p>`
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
酱油和酒都是用粮食酿造的。|Jiàngyóu hé jiǔdōu shì yòng liángshi niàngzào de.|Kecap dan arak dibuat dengan memfermentasi biji-bijian.
罐头在常温下贮藏就行，保质期是两年。|Guàntou zài chángwēn xià zhùcáng jiù xíng, bǎozhìqī shì liǎng nián.|Makanan kaleng cukup disimpan pada suhu ruang, masa simpannya dua tahun.
没吃完的肉可以冷冻，用保鲜袋装好。|Méi chīwán de ròu kěyǐ lěngdòng, yòng bǎoxiāndài zhuānghǎo.|Daging yang tak habis bisa dibekukan, bungkus dengan kantong plastik penjaga kesegaran.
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
他被贬到黄州以后，日子过得很苦。可是他发现，那里的猪肉又好又便宜，有钱人不肯吃，穷人不知道怎么煮。|Tā bèi biǎndào Huángzhōu yǐhòu, rìzi guò de hěn kǔ. Kěshì tā fāxiàn, nàlǐ de zhūròu yòu hǎo yòu piányi, yǒu qián rén bùkěn chī, qióngrén bù zhīdào zěnme zhǔ.|Setelah diturunkan jabatannya ke Huangzhou, hidupnya susah. Namun dia menemukan daging babi di sana bagus dan murah: orang kaya tak mau makan, orang miskin tak tahu cara memasaknya.
于是他自己动手，把锅洗干净，少放水，用小火慢慢炖，还写了一首有趣的《猪肉颂》。|Yúshì tā zìjǐ dòngshǒu, bǎ guō xǐ gānjìng, shǎo fàngshuǐ, yòng xiǎohuǒ mànmàn dùn, hái xiě le yì shǒu yǒuqù de zhūròu sòng.|Maka dia turun tangan sendiri: mencuci bersih wajan, memakai sedikit air, merebus perlahan dengan api kecil, bahkan menulis 《猪肉颂》 yang jenaka.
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
<p>Kata dari pelajaran berikutnya: <b>粘</b> (zhān) menempelkan, <b>不肯</b> (bùkěn) tak mau, <b>放水</b> (fàngshuǐ) sengaja mengalah.</p>`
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
B|是啊，她三缺一。|Shì a, tā sānquēyī.|Iya, dia kurang satu pemain.` }
    ],
    reading: { title: '成都的茶馆儿', id: 'Kedai teh Chengdu', lines: `
有人说，中国的茶馆儿看四川，四川的茶馆儿看成都。|Yǒu rén shuō, Zhōngguó de cháguǎnr kàn Sìchuān, Sìchuān de cháguǎnr kàn Chéngdū.|Ada yang bilang, kedai teh Tiongkok lihatlah Sichuan, kedai teh Sichuan lihatlah Chengdu.
在成都，茶馆儿到处都是：公园里、河边、小巷中，几把竹椅，几张小桌，就是一家茶馆儿。|Zài Chéngdū, cháguǎnr dàochù dōu shì: gōngyuán li, hébiān, xiǎoxiàng zhōng, jǐ bǎ zhúyǐ, jǐ zhāng xiǎozhuō, jiù shì yì jiā cháguǎnr.|Di Chengdu kedai teh ada di mana-mana: di taman, tepi sungai, gang kecil; beberapa kursi bambu dan meja kecil sudah jadi kedai teh.
茶用盖碗喝：上面是盖，中间是碗，下面是托。有人说，它们代表天、人、地。|Chá yòng gài wǎn hē: shàngmiàn shì gài, zhōngjiān shì wǎn, xiàmiàn shì tuō. Yǒu rén shuō, tāmen dàibiǎo tiān, rén, de.|Teh diminum dengan cawan bertutup: di atas tutup, di tengah cawan, di bawah tatakan. Ada yang bilang, ketiganya melambangkan langit, manusia dan bumi.
想加水，不用喊，把盖子斜放在碗边，师傅看见了就会过来。|Xiǎng jiā shuǐ, búyòng hǎn, bǎ gàizi xié fàng zài wǎn biān, shīfu kànjiàn le jiù huì guòlai.|Kalau mau tambah air tak perlu berseru, letakkan tutupnya miring di pinggir cawan; pelayan yang melihat akan datang.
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
<p>Kosakata bantu: <b>除夕</b> (chúxī) malam tahun baru Imlek, <b>鞭炮</b> (biānpào) petasan, <b>窗台</b> (chuāngtái) ambang jendela, <b>盖碗</b> (gàiwǎn) cawan bertutup, <b>托</b> (tuō) tatakan, <b>斜</b> (xié) miring, <b>掏耳朵</b> (tāo ěrduo) membersihkan telinga.</p>
<p>Kata dari pelajaran berikutnya: <b>盖子</b> (gàizi) tutup.</p>`
  },
  {
    id: '7-15', title: 'Rumah dan perabot', zh: '陋室不陋',
    goals: ['Menggambarkan rumah, perabot dan peralatan', 'Memakai kata bilangan khas: 一盏灯, 一格, 一桩事', 'Membaca 《陋室铭》 karya Liu Yuxi'],
    words: `
摆放|bǎifàng|menata|7
摆设|bǎishe|pajangan|7
背面|bèimiàn|sisi belakang|7
笨重|bènzhòng|berat dan besar|7
彩电|cǎidiàn|TV berwarna|7
槽|cáo|palung, alur|7
沉甸甸|chéndiàndiàn|berat terasa|7
冲洗|chōngxǐ|membilas|7
锤子|chuízi|palu|7
瓷|cí|porselen|7
存放|cúnfàng|menyimpan|7
灯泡|dēngpào|bola lampu|7
凳子|dèngzi|bangku|7
电铃|diànlíng|bel listrik|7
电线|diànxiàn|kabel listrik|7
垫子|diànzi|alas, bantalan|7
钉子|dīngzi|paku|7
钉|dìng|memaku|7
丢掉|diūdiào|membuang|7
防盗门|fángdàomén|pintu antimaling|7
放置|fàngzhì|meletakkan|7
斧子|fǔzi|kapak|7
盖子|gàizi|tutup|7
缸|gāng|tempayan|7
格|gé|kotak, petak|7
棍|gùn|tongkat|7
棍子|gùnzi|tongkat kayu|7
过道|guòdào|lorong|7
海绵|hǎimián|spons|7
横七竖八|héng qī shù bā|berserakan|7
烘干|hōnggān|mengeringkan (mesin)|7
糊|hú|gosong, mengelem|7
家用|jiāyòng|keperluan rumah|7
架子|jiàzi|rak|7
简易|jiǎnyì|sederhana, darurat|7
阶梯|jiētī|anak tangga|7
洁净|jiéjìng|bersih|7
金子|jīnzi|emas|7
空荡荡|kōngdàngdàng|kosong melompong|7
窟窿|kūlong|lubang|7
框|kuàng|bingkai|7
蜡|là|lilin|7
栏杆|lángān|pagar pembatas|7
帘子|liánzi|tirai|7
炉子|lúzi|kompor, tungku|7
乱七八糟|luàn qī bā zāo|berantakan|7
罗|luó|kasa, mengumpulkan|7
马桶|mǎtǒng|kloset|7
门槛|ménkǎn|ambang pintu|7
门铃|ménlíng|bel pintu|7
木板|mùbǎn|papan|7
沐浴露|mùyùlù|sabun mandi cair|7
盘|pán|piring besar, melingkar|7
破旧|pòjiù|usang|7
破碎|pòsuì|pecah|7
漆|qī|cat|7
卡子|qiǎzi|jepitan|7
钳子|qiánzi|tang|7
亲手|qīnshǒu|dengan tangan sendiri|7
燃气|ránqì|gas|7
柔软|róuruǎn|empuk|7
扫除|sǎochú|menyapu bersih|7
省事|shěngshì|praktis|7
书橱|shūchú|lemari buku|7
水槽|shuǐcáo|bak cuci|7
水管|shuǐguǎn|pipa air|7
水壶|shuǐhú|ceret|7
水晶|shuǐjīng|kristal|7
毯子|tǎnzi|selimut|7
腾|téng|mengosongkan|7
藤椅|téngyǐ|kursi rotan|7
梯子|tīzi|tangga|7
填充|tiánchōng|mengisi|7
通风|tōngfēng|berventilasi|7
桶|tǒng|ember|7
筒|tǒng|tabung|7
透气|tòuqì|berpori, tembus udara|7
涂|tú|mengecat, mengoles|7
瓦|wǎ|genting|7
完好|wánhǎo|utuh|7
围墙|wéiqiáng|tembok pagar|7
蚊帐|wénzhàng|kelambu|7
洗涤剂|xǐdíjì|deterjen|7
镶|xiāng|menatah, membingkai|7
像样|xiàngyàng|lumayan bagus|7
一干二净|yì gān èr jìng|bersih tak bersisa|7
一塌糊涂|yì tā hú tú|kacau balau|7
一应俱全|yì yīng jù quán|lengkap semua|7
浴室|yùshì|kamar mandi|7
杂乱无章|zá luàn wú zhāng|semrawut|7
渣子|zhāzi|remah|7
粘|zhān|menempelkan|7
盏|zhǎn|kata bilangan lampu|7
帐子|zhàngzi|kelambu|7
照明|zhàomíng|penerangan|7
罩|zhào|menutupi, tudung|7
遮|zhē|menutupi|7
遮盖|zhēgài|menutupi|7
折叠|zhédié|melipat|7
整洁|zhěngjié|rapi bersih|7
置|zhì|membeli, menaruh|7
桩|zhuāng|tiang pancang, kata bilangan perkara|7`,
    grammar: [
      { t: 'Perabot: 摆放, 摆设, 书橱, 凳子, 藤椅, 垫子, 毯子, 水晶, 瓷', zh: '摆放整齐 · 屋里的摆设', p: '',
        ex: `书橱靠墙摆放，下面一格放词典。|Shūchú kào qiáng bǎifàng, xiàmiàn yì gé fàng cídiǎn.|Rak buku ditaruh merapat ke dinding, kotak terbawah untuk kamus.
客厅的摆设很简单：一把藤椅、两个凳子、一台彩电。|Kètīng de bǎishe hěn jiǎndān: yì bǎ téngyǐ, liǎng ge dèngzi, yì tái cǎidiàn.|Perabot ruang tamu sederhana: satu kursi rotan, dua bangku, satu televisi berwarna.
藤椅上放个柔软的垫子，坐着更舒服。|Téngyǐ shang fàng ge róuruǎn de diànzi, zuò zhe gèng shūfu.|Taruh alas empuk di kursi rotan, duduk jadi lebih nyaman.
天冷了，给奶奶盖上一条毯子吧。|Tiān lěng le, gěi nǎinai gàishàng yì tiáo tǎnzi ba.|Cuaca dingin, selimuti nenek dengan selimut.
桌上那只瓷盘是奶奶亲手画的，水晶杯是别人送的。|Zhuō shang nà zhī cípán shì nǎinai qīnshǒu huà de, shuǐjīng bēi shì biérén sòng de.|Piring porselen di meja itu dilukis nenek sendiri, gelas kristalnya pemberian orang.
这个老柜子又笨重又占地方。|Zhège lǎo guìzi yòu bènzhòng yòu zhàn dìfang.|Lemari tua ini berat dan makan tempat.` },
      { t: 'Lampu dan listrik: 灯泡, 照明, 电线, 电铃, 门铃, 燃气, 通风, 盏', zh: '一盏灯 · 注意通风', p: '<b>盏</b> adalah kata bilangan untuk lampu.',
        ex: `灯泡坏了，过道里没有照明，走路要小心。|Dēngpào huài le, guòdào li méiyǒu zhàomíng, zǒulù yào xiǎoxīn.|Bohlamnya putus, lorong tak berpenerangan, jalan hati-hati.
窗前那盏灯是给加班的爸爸留的。|Chuāng qián nà zhǎn dēng shì gěi jiā bān de bàba liú de.|Lampu di dekat jendela itu dibiarkan menyala untuk ayah yang lembur.
电线破旧了容易着火，应该换新的。|Diànxiàn pòjiù le róngyì zháohuǒ, yīnggāi huàn xīn de.|Kabel listrik yang usang mudah terbakar, harus diganti.
门铃响了半天，原来是送快递的。|Ménlíng xiǎng le bàntiān, yuánlái shì sòng kuàidì de.|Bel pintu berbunyi lama, ternyata kurir.
上课的电铃一响，学生都跑进教室。|Shàng kè de diànlíng yì xiǎng, xuésheng dōu pǎojìn jiàoshì.|Begitu bel listrik tanda pelajaran berbunyi, siswa berlari ke kelas.
用燃气做饭一定要通风。|Yòng ránqì zuò fàn yídìng yào tōngfēng.|Memasak dengan gas harus ada ventilasi.` },
      { t: 'Kamar mandi: 浴室, 马桶, 沐浴露, 洗涤剂, 冲洗, 水管, 水槽, 桶, 缸', zh: '冲洗干净 · 一桶水', p: '',
        ex: `浴室里沐浴露用完了，洗涤剂也没有了。|Yùshì li mùyùlù yòngwán le, xǐdíjì yě méiyǒu le.|Sabun mandi cair di kamar mandi habis, cairan pembersih juga tak ada.
马桶堵了，水管也漏水，得请人来修。|Mǎtǒng dǔ le, shuǐguǎn yě lòushuǐ, děi qǐng rén lái xiū.|Kloset mampet, pipa air juga bocor, harus panggil tukang.
把水槽冲洗干净，别留下菜渣子。|Bǎ shuǐcáo chōngxǐ gānjìng, bié liúxià cài zhāzi.|Bilas bak cuci sampai bersih, jangan sisakan ampas sayur.
用水壶烧水，用桶提水，用缸存水。|Yòng shuǐhú shāo shuǐ, yòng tǒng tí shuǐ, yòng gāng cún shuǐ.|Cerek untuk merebus air, ember untuk mengangkut, tempayan untuk menyimpan.
海绵吸水，洗碗时很好用。|Hǎimián xī shuǐ, xǐwǎn shí hěn hǎo yòng.|Spons menyerap air, enak dipakai mencuci piring.
下雨天衣服不干，只好放进机器里烘干。|Xiàyǔ tiān yīfu bú gān, zhǐhǎo fàngjìn jīqì li hōnggān.|Hari hujan baju tak kering, terpaksa dikeringkan di mesin.` },
      { t: 'Alat pertukangan: 锤子, 钉子, 斧子, 钳子, 梯子, 棍子, 木板, 蜡', zh: '钉钉子 · 一块木板', p: '<b>钉</b> sebagai kata kerja dibaca dìng, sebagai benda dīng.',
        ex: `爸爸用锤子把钉子钉在木板上，做了个架子。|Bàba yòng chuízi bǎ dīngzi dìng zài mùbǎn shang, zuò le ge jiàzi.|Ayah memakukan paku ke papan dengan palu dan membuat rak.
把画框钉在墙上以前，先用尺子量一量。|Bǎ huàkuāng dìng zài qiáng shang yǐqián, xiān yòng chǐzi liáng yi liáng.|Sebelum memaku bingkai lukisan ke dinding, ukur dulu dengan penggaris.
斧子和钳子放在梯子下面的木桶里。|Fǔzi hé qiánzi fàng zài tīzi xiàmiàn de mùtǒng li.|Kapak dan tang ada di ember kayu di bawah tangga.
他拿起一根棍子，把狗赶走了；棍还在手里，人却在发抖。|Tā náqǐ yì gēn gùnzi, bǎ gǒu gǎnzǒu le; gùn hái zài shǒu li, rén què zài fādǒu.|Dia mengambil tongkat dan mengusir anjing; tongkatnya masih di tangan, orangnya malah gemetar.
停电了，家里只有一根蜡，大家围着它讲故事。|Tíngdiàn le, jiā li zhǐyǒu yì gēn là, dàjiā wéi zhe tā jiǎng gùshi.|Listrik padam, di rumah cuma ada sebatang lilin, semua mengelilinginya sambil bercerita.` },
      { t: 'Merenovasi: 漆, 涂, 粘, 糊, 填充, 窟窿, 瓦, 镶, 筒', zh: '涂上漆 · 补窟窿', p: '',
        ex: `墙上有个窟窿，先用东西填充，再涂一层漆。|Qiáng shang yǒu ge kūlong, xiān yòng dōngxi tiánchōng, zài tú yì céng qī.|Di dinding ada lubang; isi dulu, lalu poles selapis cat.
他买来一筒漆，把旧门涂成了绿色。|Tā mǎi lái yì tǒng qī, bǎ jiù mén túchéng le lǜsè.|Dia membeli sekaleng cat dan mengecat pintu lama jadi hijau.
从前的窗户是用纸糊的，风一吹就响。|Cóngqián de chuānghu shì yòng zhǐ hú de, fēng yì chuī jiù xiǎng.|Dulu jendela dilapisi kertas, tertiup angin langsung berbunyi.
照片粘在相册里，不会丢掉。|Zhàopiàn zhān zài xiàngcè li, bú huì diūdiào.|Foto direkatkan di album supaya tidak hilang.
屋顶的瓦破碎了几块，一下雨就漏水。|Wūdǐng de wǎ pòsuì le jǐ kuài, yí xiàyǔ jiù lòushuǐ.|Beberapa genting atap pecah, begitu hujan langsung bocor.
这个盒子的盖子上镶着金子。|Zhège hézi de gàizi shang xiāng zhe jīnzi.|Tutup kotak ini bertatahkan emas.` },
      { t: 'Menutup dan melindungi: 帘子, 蚊帐, 帐子, 罩, 遮, 遮盖, 罗, 透气', zh: '拉上帘子 · 遮太阳', p: '',
        ex: `把帘子拉上，遮一遮太阳。|Bǎ liánzi lāshàng, zhē yi zhē tàiyáng.|Tutup tirainya, halangi sinar matahari.
南方的夏天蚊子多，睡觉要挂蚊帐。|Nánfāng de xiàtiān wénzi duō, shuìjiào yào guà wénzhàng.|Musim panas di selatan banyak nyamuk, tidur harus pakai kelambu.
奶奶的帐子是用罗做的，又薄又透气。|Nǎinai de zhàngzi shì yòng luó zuò de, yòu báo yòu tòuqì.|Kelambu nenek dibuat dari kain kasa sutra, tipis dan sejuk.
剩菜用罩子罩上，别让虫子碰到。|Shèngcài yòng zhàozi zhàoshàng, bié ràng chóngzi pèngdào.|Sisa lauk ditutup tudung saji, jangan sampai terkena serangga.
雪遮盖了地面，看不清哪儿是台阶。|Xuě zhēgài le dìmiàn, kàn bu qīng nǎr shì táijiē.|Salju menutupi tanah, tak terlihat mana anak tangga.
她用一个卡子把长头发夹住了。|Tā yòng yí ge qiǎzi bǎ cháng tóufa jiāzhù le.|Dia menjepit rambut panjangnya dengan jepitan.` },
      { t: 'Pintu dan halaman: 防盗门, 门槛, 栏杆, 围墙, 阶梯, 过道, 槽, 桩, 炉子', zh: '跨过门槛 · 院子的围墙', p: '',
        ex: `防盗门装好了，晚上睡觉安心多了。|Fángdàomén zhuānghǎo le, wǎnshang shuìjiào ānxīn duō le.|Pintu antimaling sudah dipasang, tidur malam jadi jauh lebih tenang.
老房子的门槛很高，奶奶扶着栏杆慢慢走。|Lǎofángzi de ménkǎn hěn gāo, nǎinai fú zhe lángān mànmàn zǒu.|Ambang pintu rumah tua tinggi, nenek berjalan perlahan berpegangan pagar.
沿着石头阶梯往上走，就看见围墙了。|Yán zhe shítou jiētī wǎng shàng zǒu, jiù kànjiàn wéiqiáng le.|Naiklah menyusuri tangga batu, nanti terlihat tembok pagarnya.
马在槽里吃草，绳子拴在木桩上。|Mǎ zài cáo li chī cǎo, shéngzi shuān zài mùzhuāng shang.|Kuda makan rumput di palung, talinya terikat di tiang kayu.
冬天，一家人围着炉子吃饭，心里也暖和。|Dōngtiān, yìjiārén wéi zhe lúzi chī fàn, xīnli yě nuǎnhuo.|Musim dingin sekeluarga makan mengelilingi tungku, hati pun hangat.` },
      { t: 'Rapi dan berantakan: 整洁, 洁净, 乱七八糟, 一塌糊涂, 横七竖八, 杂乱无章, 一干二净, 空荡荡', zh: '打扫得一干二净 · 房间乱七八糟', p: '',
        ex: `哥哥的房间乱七八糟，衣服横七竖八地堆着。|Gēge de fángjiān luàn qī bā zāo, yīfu héng qī shù bā de duī zhe.|Kamar kakak berantakan, bajunya bertumpuk malang melintang.
妈妈不到一小时就把它收拾得整洁了，垃圾也扔得一干二净。|Māma bú dào yì xiǎoshí jiù bǎ tā shōushi de zhěngjié le, lājī yě rēng de yì gān èr jìng.|Kurang dari sejam ibu merapikannya, sampah pun dibuang sampai bersih tuntas.
文件存放得杂乱无章，要用的时候什么也找不到。|Wénjiàn cúnfàng de zá luàn wú zhāng, yào yòng de shíhou shénme yě zhǎobudào.|Berkas disimpan tak beraturan, saat perlu tak ada yang ketemu.
水把厨房弄得一塌糊涂，他拿着抹布不知从哪儿开始。|Shuǐ bǎ chúfáng nòng de yì tā hú tú, tā ná zhe mābù bùzhī cóng nǎr kāishǐ.|Air membuat dapur kacau balau; dia memegang lap, tak tahu mulai dari mana.
东西搬走以后，屋里空荡荡的，像个窟窿。|Dōngxi bānzǒu yǐhòu, wū li kōngdàngdàng de, xiàng ge kūlong.|Setelah barang dipindahkan, rumah kosong melompong seperti lubang.
过年前要大扫除，家里洁净了，心情也好。|Guò nián qián yào dà sǎochú, jiā li jiéjìng le, xīnqíng yě hǎo.|Sebelum tahun baru rumah dibersihkan besar-besaran; rumah bersih, hati pun senang.` },
      { t: 'Menata dan membeli: 折叠, 放置, 置, 腾, 家用, 省事, 像样, 一应俱全, 完好, 简易', zh: '腾出地方 · 置了新家具', p: '',
        ex: `为了腾地方，他买了一张可以折叠的简易床。|Wèile téng dìfang, tā mǎi le yì zhāng kěyǐ zhédié de jiǎnyì chuáng.|Demi menghemat tempat dia membeli ranjang lipat sederhana.
这套家用工具一应俱全，放在一个沉甸甸的箱子里。|Zhè tào jiāyòng gōngjù yì yīng jù quán, fàng zài yí ge chéndiàndiàn de xiāngzi li.|Perkakas rumah ini lengkap, disimpan dalam kotak yang berat.
结婚时他们没有一件像样的家具，后来才慢慢置了几件。|Jié hūn shí tāmen méiyǒu yí jiàn xiàngyàng de jiājù, hòulái cái mànmàn zhì le jǐ jiàn.|Waktu menikah mereka tak punya satu pun perabot yang bagus, baru kemudian membeli sedikit demi sedikit.
箱子的背面写着“小心轻放”，请把它放置在阴凉处。|Xiāngzi de bèimiàn xiě zhe "xiǎoxīn qīng fàng", qǐng bǎ tā fàngzhì zài yīnliángchù.|Di belakang kotak tertulis “Hati-hati, jangan dibanting”; taruhlah di tempat sejuk.
买现成的更省事，自己做的更有意思。|Mǎi xiànchéng de gèng shěngshì, zìjǐ zuò de gèng yǒu yìsi.|Membeli yang jadi lebih praktis, membuat sendiri lebih asyik.
地震以后，只有这桩老房子还完好，真是一桩怪事。|Dìzhèn yǐhòu, zhǐyǒu zhè zhuāng lǎofángzi hái wánhǎo, zhēn shì yì zhuāng guàishì.|Setelah gempa hanya rumah tua ini yang utuh, sungguh kejadian aneh.` }
    ],
    dialogs: [
      { title: 'Merakit rak', lines: `
A|架子装好了！说明书都没看，省事吧？|Jiàzi zhuānghǎo le! Shuōmíngshū dōu méi kàn, shěngshì ba?|Raknya sudah jadi! Buku petunjuk saja tak kulihat, praktis kan?
B|像样！不过，桌上为什么还有六颗钉子？|Xiàngyàng! Búguò, zhuō shang wèishénme hái yǒu liù kē dīngzi?|Lumayan! Tapi kenapa masih ada enam paku di meja?
A|那是多出来的，厂家真大方。|Nà shì duō chūlai de, chǎngjiā zhēn dàfang.|Itu kelebihan, pabriknya murah hati sekali.
B|你先放本书试试？|Nǐ xiān fàng běn shū shìshi?|Coba taruh satu buku dulu?
A|好……你看，稳稳的……哎呀！|Hǎo… nǐ kàn, wěnwěn de… āiyā!|Oke... lihat, kokoh... aduh!
B|现在我知道钉子是做什么用的了。|Xiànzài wǒ zhīdào dīngzi shì zuò shénme yòng de le.|Sekarang aku tahu paku itu untuk apa.` }
    ],
    reading: { title: '陋室不陋', id: 'Gubuk yang tidak hina', lines: `
唐代诗人刘禹锡写过一篇只有八十一个字的短文，叫《陋室铭》。“陋室”就是又小又破旧的房子。|Tángdài shīrén Liú Yǔxī xiě guo yì piān zhǐyǒu bāshíyī ge zì de duǎnwén, jiào Lòushì Míng. "Lòushì" jiù shì yòu xiǎo yòu pòjiù de fángzi.|Penyair Tang Liu Yuxi pernah menulis esai pendek yang hanya delapan puluh satu huruf, berjudul 《陋室铭》. “陋室” berarti rumah kecil dan usang.
文章一开头就说：“山不在高，有仙则名；水不在深，有龙则灵。”|Wénzhāng yì kāi tóu jiù shuō: "Shān bú zài gāo, yǒu xiān zé míng; shuǐ bú zài shēn, yǒu lóng zé líng."|Pembukaannya: “Gunung tak perlu tinggi, bila ada dewa ia termasyhur; air tak perlu dalam, bila ada naga ia keramat.”
意思是，一个地方好不好，不看它大不大、贵不贵，要看里面有什么。|Yìsi shì, yí ge dìfang hǎo bu hǎo, bú kàn tā dà bu dà, guì bu guì, yào kàn lǐmiàn yǒu shénme.|Maksudnya, baik tidaknya suatu tempat bukan dilihat dari besar atau mahalnya, melainkan dari apa yang ada di dalamnya.
他的房子没有像样的摆设，台阶上长着绿苔，帘子外面是青草。|Tā de fángzi méiyǒu xiàngyàng de bǎishe, táijiē shang zhǎng zhe lǜtái, liánzi wàimiàn shì qīngcǎo.|Rumahnya tak punya perabot bagus; lumut hijau tumbuh di tangga, di luar tirai rumput menghijau.
可是来这里谈笑的都是有学问的朋友；他可以弹琴，可以读书，没有吵闹的音乐，也没有看不完的公文。|Kěshì lái zhèlǐ tánxiào de dōu shì yǒu xuéwen de péngyou; tā kěyǐ tánqín, kěyǐ dú shū, méiyǒu chǎonào de yīnyuè, yě méiyǒu kàn bu wán de gōngwén.|Namun yang datang bercengkerama adalah sahabat berilmu; dia bisa main kecapi, bisa membaca, tanpa musik bising, tanpa surat dinas yang tak habis dibaca.
文章最后引用孔子的话问：“何陋之有？”意思是：有什么简陋的呢？|Wénzhāng zuìhòu yǐnyòng Kǒngzǐ dehuà wèn: "Hé lòu zhī yǒu?" Yìsi shì: yǒu shénme jiǎnlòu de ne?|Di akhir tulisan dia mengutip Konghucu: “何陋之有？” Artinya: apanya yang hina?
房子可以小，可以旧；主人的心宽，屋子就不会窄。|Fángzi kěyǐ xiǎo, kěyǐ jiù; zhǔrén de xīn kuān, wūzi jiù bú huì zhǎi.|Rumah boleh kecil, boleh tua; bila hati pemiliknya lapang, rumah tak akan sempit.`,
      qs: [
        ['《陋室铭》有多少字？', '八十一个字', '一千个字', '二十八个字', '三百个字', 'Teks: 写过一篇只有八十一个字的短文，叫《陋室铭》。'],
        ['一个地方好不好，要看什么？', '里面有什么', '大不大', '贵不贵', '新不新', 'Teks: 不看它大不大、贵不贵，要看里面有什么。'],
        ['来他家的是什么人？', '有学问的朋友', '有钱的商人', '修房子的工人', '吵闹的孩子', 'Teks: 来这里谈笑的都是有学问的朋友'],
        ['“何陋之有”是什么意思？', '一点儿也不简陋', '太简陋了', '房子在哪儿', '谁住在这里', 'Teks: 意思是：有什么简陋的呢？']
      ] },
    note: `<p>Kalimat <b>“何陋之有”</b> berasal dari 《论语》: Konghucu berkata bahwa bila orang berbudi tinggal di suatu tempat, tempat itu tidak akan hina.</p>
<p>Kosakata bantu: <b>堵</b> (dǔ) mampet, <b>抹布</b> (mābù) lap, <b>相册</b> (xiàngcè) album foto, <b>现成</b> (xiànchéng) sudah jadi, <b>仙</b> (xiān) dewa, <b>灵</b> (líng) keramat, <b>苔</b> (tái) lumut, <b>简陋</b> (jiǎnlòu) sederhana dan buruk.</p>
<p>Kata dari pelajaran berikutnya: <b>停电</b> (tíngdiàn) mati listrik, <b>屋顶</b> (wūdǐng) atap, <b>蚊子</b> (wénzi) nyamuk, <b>拴</b> (shuān) menambatkan, <b>不知</b> (bùzhī) tidak tahu, <b>厂家</b> (chǎngjiā) produsen, <b>哎呀</b> (āiyā) aduh.</p>`
  },
  {
    id: '7-16', title: 'Kota dan lingkungan tempat tinggal', zh: '胡同里的四合院',
    goals: ['Membicarakan pembangunan, perumahan dan kehidupan kota', 'Membedakan 开工, 动工, 竣工 dan 封顶', 'Membaca tentang gang dan rumah berhalaman di Beijing'],
    words: `
搬迁|bānqiān|pindah|7
便道|biàndào|trotoar, jalan pintas|7
标示|biāoshì|menandai|7
草坪|cǎopíng|halaman rumput|7
承载|chéngzài|menanggung beban|7
搭建|dājiàn|mendirikan|7
大街小巷|dà jiē xiǎo xiàng|seluruh jalan dan gang|7
底层|dǐcéng|lantai dasar, lapisan bawah|7
地段|dìduàn|lokasi|7
定居|dìngjū|menetap|7
动工|dònggōng|mulai dibangun|7
都会|dūhuì|metropolis|7
封顶|fēngdǐng|pemasangan atap, batas atas|7
工地|gōngdì|lokasi proyek|7
公共场所|gōng gòng chǎng suǒ|tempat umum|7
公用|gōngyòng|untuk umum|7
混凝土|hùnníngtǔ|beton|7
家家户户|jiā jiā hù hù|setiap rumah|7
建筑师|jiànzhùshī|arsitek|7
建筑物|jiànzhùwù|bangunan|7
居民楼|jūmínlóu|gedung hunian|7
聚集|jùjí|berkumpul|7
竣工|jùngōng|rampung|7
开发商|kāifāshāng|pengembang|7
开工|kāigōng|mulai bekerja|7
看热闹|kànrènao|menonton keramaian|7
空地|kòngdì|lahan kosong|7
扩建|kuòjiàn|memperluas bangunan|7
临街|línjiē|menghadap jalan|7
路灯|lùdēng|lampu jalan|7
路面|lùmiàn|permukaan jalan|7
绿地|lǜdì|ruang hijau|7
落户|luòhù|menetap (terdaftar)|7
美化|měihuà|memperindah|7
喷泉|pēnquán|air mancur|7
僻静|pìjìng|sepi terpencil|7
铺路|pūlù|membuat jalan|7
气派|qìpài|megah|7
迁|qiān|pindah|7
清静|qīngjìng|tenang|7
施工|shīgōng|pengerjaan konstruksi|7
四合院|sìhéyuàn|rumah berhalaman tengah|7
耸立|sǒnglì|menjulang|7
堂|táng|aula|7
屋顶|wūdǐng|atap|7
熙熙攘攘|xī xī rǎng rǎng|hiruk-pikuk|7
狭小|xiáxiǎo|sempit|7
小区|xiǎoqū|kompleks perumahan|7
新房|xīnfáng|rumah baru|7
兴建|xīngjiàn|membangun|7
修路|xiūlù|memperbaiki jalan|7
喧闹|xuānnào|riuh|7
烟囱|yāncōng|cerobong asap|7
营造|yíngzào|menciptakan (suasana)|7
张贴|zhāngtiē|menempelkan|7
住处|zhùchù|tempat tinggal|7
住户|zhùhù|penghuni|7
住址|zhùzhǐ|alamat rumah|7
筑|zhù|membangun|7
坐落|zuòluò|terletak|7`,
    grammar: [
      { t: 'Membangun: 开工, 动工, 施工, 封顶, 竣工, 工地, 混凝土, 搭建', zh: '开工典礼 · 建筑工地', p: 'Urutannya: <b>动工/开工</b> → <b>施工</b> → <b>封顶</b> → <b>竣工</b>.',
        ex: `大楼去年三月开工，年底就封顶了。|Dàlóu qùnián sānyuè kāigōng, niándǐ jiù fēngdǐng le.|Gedung itu mulai dibangun Maret tahun lalu, akhir tahun sudah tutup atap.
新图书馆下个月动工，预计明年竣工。|Xīn túshūguǎn xià ge yuè dònggōng, yùjì míngnián jùngōng.|Perpustakaan baru mulai dibangun bulan depan, diperkirakan rampung tahun depan.
前面正在施工，请走旁边的便道。|Qiánmiàn zhèngzài shīgōng, qǐngzǒu pángbiān de biàndào.|Di depan sedang ada pekerjaan, silakan lewat jalan samping.
工地上，工人们正在用混凝土筑墙。|Gōngdì shang, gōngrénmen zhèngzài yòng hùnníngtǔ zhù qiáng.|Di lokasi proyek para pekerja sedang membangun tembok beton.
他们用木板搭建了一间临时住处。|Tāmen yòng mùbǎn dājiàn le yì jiān línshí zhùchù.|Mereka mendirikan tempat tinggal sementara dari papan.` },
      { t: 'Gedung: 建筑物, 建筑师, 居民楼, 底层, 屋顶, 烟囱, 耸立, 坐落', zh: '坐落在… · 高楼耸立', p: '',
        ex: `这位建筑师设计了城里最高的建筑物。|Zhè wèi jiànzhùshī shèjì le chéng li zuì gāo de jiànzhùwù.|Arsitek ini merancang bangunan tertinggi di kota.
博物馆坐落在河边，屋顶像一条鱼。|Bówùguǎn zuòluò zài hébiān, wūdǐng xiàng yì tiáo yú.|Museum itu terletak di tepi sungai, atapnya seperti ikan.
居民楼的底层是商店，楼上是住户。|Jūmínlóu de dǐcéng shì shāngdiàn, lóu shang shì zhùhù.|Lantai dasar rumah susun itu toko, di atasnya penghuni.
工厂搬走了，只有高高的烟囱还耸立着。|Gōngchǎng bānzǒu le, zhǐyǒu gāogāo de yāncōng hái sǒnglì zhe.|Pabriknya sudah pindah, hanya cerobong tinggi yang masih menjulang.
柱子承载着整个屋顶的重量。|Zhùzi chéngzài zhe zhěnggè wūdǐng de zhòngliàng.|Tiang-tiang menopang berat seluruh atap.
礼堂里能坐一千人，这种大堂很气派。|Lǐtáng li néng zuò yìqiān rén, zhè zhǒng dàtáng hěn qìpài.|Aula itu memuat seribu orang, aula sebesar ini megah sekali.` },
      { t: 'Membeli rumah: 开发商, 地段, 新房, 小区, 绿地, 临街, 狭小, 落户', zh: '好地段 · 小区的绿地', p: '',
        ex: `开发商说这里地段好，新房很快就卖光了。|Kāifāshāng shuō zhèlǐ dìduàn hǎo, xīnfáng hěn kuài jiù màiguāng le.|Kata pengembang lokasinya bagus, rumah barunya cepat habis terjual.
小区里有大片的绿地，孩子在草坪上踢球。|Xiǎoqū li yǒu dàpiàn de lǜdì, háizi zài cǎopíng shang tīqiú.|Di kompleks itu ada ruang hijau luas, anak-anak main bola di rumput.
临街的房子太吵，里面的又太狭小。|Línjiē de fángzi tài chǎo, lǐmiàn de yòu tài xiáxiǎo.|Rumah di pinggir jalan terlalu bising, yang di dalam terlalu sempit.
毕业以后，他在这座城市落户，后来结婚定居了。|Bì yè yǐhòu, tā zài zhè zuò chéngshì luòhù, hòulái jié hūn dìngjū le.|Setelah lulus dia menjadi penduduk kota ini, lalu menikah dan menetap.
请在表格上写清住户的姓名和住址。|Qǐng zài biǎogé shang xiěqīng zhùhù de xìngmíng hé zhùzhǐ.|Tulis nama dan alamat penghuni dengan jelas di formulir.` },
      { t: 'Pindah dan memperluas: 搬迁, 迁, 扩建, 兴建, 美化, 营造', zh: '搬迁到郊外 · 营造气氛', p: '',
        ex: `老工厂迁到了郊外，原来的空地兴建了公园。|Lǎo gōngchǎng qiāndào le jiāowài, yuánlái de kòngdì xīngjiàn le gōngyuán.|Pabrik lama pindah ke pinggiran, di lahan kosongnya dibangun taman.
学校扩建以后，操场大了一倍。|Xuéxiào kuòjiàn yǐhòu, cāochǎng dà le yí bèi.|Setelah sekolah diperluas, lapangannya dua kali lebih besar.
居民楼要搬迁，有人高兴，有人舍不得。|Jūmínlóu yào bānqiān, yǒu rén gāoxìng, yǒu rén shěbude.|Rumah susun akan direlokasi, ada yang senang ada yang berat hati.
种花不但能美化环境，还能营造轻松的气氛。|Zhòng huā búdàn néng měihuà huánjìng, hái néng yíngzào qīngsōng de qìfēn.|Menanam bunga tak hanya memperindah lingkungan, juga menciptakan suasana santai.` },
      { t: 'Jalan: 铺路, 修路, 路面, 路灯, 标示, 大街小巷, 张贴', zh: '路灯亮了 · 张贴广告', p: '',
        ex: `村里先修路，再铺路面，最后装路灯。|Cūn li xiān xiūlù, zài pūlù miàn, zuìhòu zhuāng lùdēng.|Desa itu lebih dulu membangun jalan, lalu melapisi permukaannya, terakhir memasang lampu jalan.
春节前，大街小巷都张贴着红色的对联。|Chūn Jié qián, dà jiē xiǎo xiàng dōu zhāngtiē zhe hóngsè de duìlián.|Menjelang Imlek, di semua jalan dan gang tertempel syair merah berpasangan.
地上的黄线标示着盲人走的路，不能占。|Dìshang de huángxiàn biāoshì zhe mángrén zǒu de lù, bù néng zhàn.|Garis kuning di lantai menandai jalur tunanetra, tak boleh ditempati.
铺路的工人汗流浃背，路面热得烫脚。|Pūlù de gōngrén hàn liú jiā bèi, lùmiàn rè de tàng jiǎo.|Pekerja pengaspal jalan bermandi keringat, permukaan jalan panas menyengat kaki.` },
      { t: 'Tempat umum: 公共场所, 公用, 喷泉, 聚集, 看热闹, 都会', zh: '公用电话 · 聚集在广场', p: '',
        ex: `公共场所不能抽烟，公用的东西要爱护。|Gōng gòng chǎng suǒ bù néng chōu yān, gōngyòng de dōngxi yào àihù.|Di tempat umum dilarang merokok, barang milik bersama harus dijaga.
广场上的喷泉一开，孩子们就聚集过来。|Guǎngchǎng shang de pēnquán yì kāi, háizimen jiù jùjí guòlai.|Begitu air mancur di alun-alun menyala, anak-anak berkumpul.
路上有人吵架，看热闹的比吵架的还多。|Lùshang yǒu rén chǎo jià, kànrènao de bǐ chǎo jià de hái duō.|Ada yang bertengkar di jalan, yang menonton lebih banyak daripada yang bertengkar.
香港是国际大都会，来自世界各地的人都有。|Xiānggǎng shì guójì dà dūhuì, láizì shìjiè gè dì de rén dōu yǒu.|Hong Kong adalah metropolis internasional, ada orang dari seluruh dunia.` },
      { t: 'Ramai dan sepi: 熙熙攘攘, 喧闹, 清静, 僻静, 家家户户', zh: '人来人往，熙熙攘攘', p: '',
        ex: `步行街上熙熙攘攘，十分喧闹。|Bùxíngjiē shang xī xī rǎng rǎng, shífēn xuānnào.|Jalan pejalan kaki penuh sesak dan sangat riuh.
他喜欢清静，就在山边找了个僻静的地方住下。|Tā xǐhuan qīngjìng, jiù zài shānbiān zhǎo le ge pìjìng de dìfang zhùxià.|Dia suka ketenangan, maka mencari tempat sepi di tepi gunung untuk tinggal.
到了中秋，家家户户都吃月饼。|Dào le Zhōngqiū, jiā jiā hù hù dōu chī yuèbing.|Saat Pertengahan Musim Gugur, setiap keluarga makan kue bulan.` }
    ],
    dialogs: [
      { title: 'Rumah impian', lines: `
A|这个小区真气派，还有喷泉！|Zhège xiǎoqū zhēn qìpài, hái yǒu pēnquán!|Kompleks ini megah sekali, ada air mancur pula!
B|地段也好，离地铁站只有五分钟。|Dìduàn yě hǎo, lí dìtiězhàn zhǐyǒu wǔ fēnzhōng.|Lokasinya juga bagus, cuma lima menit ke stasiun metro.
A|五分钟？我刚才走了二十分钟。|Wǔ fēnzhōng? Wǒ gāngcái zǒu le èrshí fēnzhōng.|Lima menit? Tadi aku jalan dua puluh menit.
B|是坐开发商的车，五分钟。|Shì zuò kāifāshāng de chē, wǔ fēnzhōng.|Naik mobil pengembang, lima menit.
A|那喷泉呢？怎么没有水？|Nà pēnquán ne? Zěnme méiyǒu shuǐ?|Lalu air mancurnya? Kok tak ada airnya?
B|水要等到您付了钱才开。|Shuǐ yào děngdào nín fù le qián cái kāi.|Airnya menunggu Anda bayar baru dinyalakan.` }
    ],
    reading: { title: '胡同里的四合院', id: 'Rumah berhalaman di gang', lines: `
想了解老北京，不要只看高楼，要走进胡同。|Xiǎng liǎojiě lǎo Běijīng, bú yào zhǐ kàn gāolóu, yào zǒujìn hútòng.|Ingin mengenal Beijing lama? Jangan cuma melihat gedung tinggi, masuklah ke gang-gangnya.
“胡同”就是小巷。很多胡同从元代就有了，已经七百多年。|"Hútòng" jiù shì xiǎoxiàng. Hěn duō hútòng cóng Yuándài jiù yǒu le, yǐjīng qībǎi duō nián.|“胡同” berarti gang kecil. Banyak yang sudah ada sejak zaman Yuan, lebih dari tujuh ratus tahun.
胡同两边是四合院：东、南、西、北四面都有房子，中间围成一个院子。|Hútòng liǎngbiān shì sìhéyuàn: dōng, nán, xī, běi sì miàn dōu yǒu fángzi, zhōngjiān wéichéng yí ge yuànzi.|Di kedua sisi gang ada rumah berhalaman: bangunan di keempat sisi, timur, selatan, barat dan utara, mengelilingi halaman di tengah.
北边的房子冬天阳光最好，一般给长辈住，孩子们住在东西两边。|Běibiān de fángzi dōngtiān yángguāng zuìhǎo, yìbān gěi zhǎngbèi zhù, háizimen zhù zài dōngxi liǎngbiān.|Bangunan utara paling banyak sinar mataharinya di musim dingin, biasanya untuk orang tua; anak-anak tinggal di sisi timur dan barat.
院子里种树、养鱼，夏天一家人在树下吃饭，抬头就是天空。|Yuànzi li zhòngshù, yǎng yú, xiàtiān yìjiārén zài shùxià chī fàn, tái tóu jiù shì tiānkōng.|Di halaman ditanam pohon dan dipelihara ikan; musim panas sekeluarga makan di bawah pohon, menengadah langsung langit.
后来城市发展，不少四合院拆了，邻居们搬进了居民楼。|Hòulái chéngshì fāzhǎn, bù shǎo sìhéyuàn chāi le, línjūmen bānjìn le jūmínlóu.|Kemudian kota berkembang, banyak rumah berhalaman dibongkar dan para tetangga pindah ke rumah susun.
刘大妈说：“楼房干净、方便，可是关上门，谁也不认识谁。以前谁家包饺子，整个院子都能吃上一口。”|Liú dàmā shuō: "Lóufáng gānjìng, fāngbiàn, kěshì guānshang mén, shéi yě bú rènshi shéi. Yǐqián shéi jiā bāo jiǎozi, zhěnggè yuànzi dōu néng chīshàng yì kǒu."|Bibi Liu berkata: “Rumah susun bersih dan praktis, tapi begitu pintu ditutup, tak ada yang saling kenal. Dulu kalau ada yang membuat pangsit, sehalaman kebagian.”
现在，剩下的四合院受到了保护。人们保护的不只是房子，还有那种住在一起的感觉。|Xiànzài, shèngxià de sìhéyuàn shòudào le bǎohù. Rénmen bǎohù de bù zhǐshì fángzi, hái yǒu nà zhǒng zhù zài yìqǐ de gǎnjué.|Kini rumah berhalaman yang tersisa dilindungi. Yang dijaga orang bukan hanya bangunannya, juga rasa hidup bersama itu.`,
      qs: [
        ['“胡同”是什么？', '小巷', '高楼', '饭馆', '大路', 'Teks: “胡同”就是小巷。'],
        ['北边的房子一般给谁住？', '长辈', '孩子', '客人', '邻居', 'Teks: 一般给长辈住，孩子们住在东西两边。'],
        ['刘大妈觉得楼房怎么样？', '方便，但是邻居不认识', '又脏又乱', '比院子热闹', '太贵了', 'Teks: 可是关上门，谁也不认识谁。'],
        ['人们保护的是什么？', '房子和住在一起的感觉', '只有房子', '只有树和鱼', '开发商的地段', 'Teks: 人们保护的不只是房子，还有那种住在一起的感觉。']
      ] },
    note: `<p>Kata <b>胡同</b> sudah dipakai sejak zaman Yuan (1271–1368); asal katanya masih diperdebatkan, sering dikaitkan dengan bahasa Mongol. Dalam percakapan orang Beijing mengucapkannya hútòngr.</p>
<p>Kosakata bantu: <b>对联</b> (duìlián) syair berpasangan, <b>盲人</b> (mángrén) tunanetra, <b>月饼</b> (yuèbing) kue bulan, <b>拆</b> (chāi) membongkar, <b>巷</b> (xiàng) gang, <b>气氛</b> (qìfēn) suasana.</p>
<p>Kata dari pelajaran berikutnya: <b>大片</b> (dàpiàn) hamparan luas, <b>郊外</b> (jiāowài) pinggir kota.</p>`
  },
  {
    id: '7-17', title: 'Kendaraan dan jalan', zh: '“人”字形的铁路',
    goals: ['Membicarakan lalu lintas, mengemudi dan angkutan', 'Memakai 驾车, 驾驶, 驾驭 dan kata tentang kecelakaan', 'Membaca kisah Zhan Tianyou membangun rel di pegunungan'],
    words: `
便捷|biànjié|praktis cepat|7
超车|chāochē|menyalip|7
超速|chāosù|ngebut|7
车道|chēdào|lajur|7
车祸|chēhuò|kecelakaan mobil|7
车轮|chēlún|roda|7
车速|chēsù|laju kendaraan|7
车位|chēwèi|tempat parkir|7
车型|chēxíng|model mobil|7
车轴|chēzhóu|as roda|7
冲撞|chōngzhuàng|menabrak|7
船桨|chuánjiǎng|dayung|7
搭乘|dāchéng|menumpang (kendaraan)|7
登机|dēngjī|naik pesawat|7
渡过|dùguò|menyeberangi, melewati|7
舵手|duòshǒu|juru mudi|7
二手车|èrshǒuchē|mobil bekas|7
帆|fān|layar|7
帆船|fānchuán|perahu layar|7
方向盘|fāngxiàngpán|setir|7
飞往|fēiwǎng|terbang ke|7
高峰期|gāofēngqī|jam sibuk|7
搁浅|gēqiǎn|kandas|7
公车|gōngchē|mobil dinas, bus|7
海运|hǎiyùn|angkutan laut|7
航海|hánghǎi|pelayaran|7
航运|hángyùn|pelayaran niaga|7
红灯|hóngdēng|lampu merah|7
后备箱|hòubèixiāng|bagasi mobil|7
货车|huòchē|truk|7
货运|huòyùn|angkutan barang|7
机舱|jīcāng|kabin pesawat|7
吉普|jípǔ|jip|7
急转弯|jízhuǎnwān|tikungan tajam|7
集装箱|jízhuāngxiāng|peti kemas|7
驾|jià|mengemudi|7
驾车|jiàchē|mengemudi mobil|7
驾驭|jiàyù|mengendalikan|7
减速|jiǎnsù|mengurangi kecepatan|7
轿车|jiàochē|mobil sedan|7
接送|jiēsòng|antar jemput|7
进出|jìnchū|keluar masuk|7
客机|kèjī|pesawat penumpang|7
客流|kèliú|arus penumpang|7
客运|kèyùn|angkutan penumpang|7
快捷|kuàijié|cepat|7
来回|láihuí|pulang pergi|7
路程|lùchéng|jarak tempuh|7
路段|lùduàn|ruas jalan|7
路况|lùkuàng|kondisi jalan|7
路人|lùrén|orang lewat|7
绿灯|lǜdēng|lampu hijau|7
落地|luòdì|mendarat|7
牌照|páizhào|pelat nomor|7
跑车|pǎochē|mobil sport|7
跑道|pǎodào|landasan, lintasan|7
碰撞|pèngzhuàng|bertabrakan|7
燃油|rányóu|bahan bakar|7
绕行|ràoxíng|memutar|7
人行道|rénxíngdào|trotoar|7
失控|shīkòng|lepas kendali|7
十字路口|shí zì lù kǒu|perempatan|7
时速|shísù|kecepatan per jam|7
枢纽|shūniǔ|simpul, hub|7
疏导|shūdǎo|mengurai (kemacetan)|7
疏通|shūtōng|melancarkan|7
拴|shuān|menambatkan|7
双向|shuāngxiàng|dua arah|7
水手|shuǐshǒu|pelaut|7
顺畅|shùnchàng|lancar|7
私家车|sījiāchē|mobil pribadi|7
提速|tísù|menambah kecepatan|7
天桥|tiānqiáo|jembatan penyeberangan|7
停车位|tíngchēwèi|tempat parkir|7
停放|tíngfàng|memarkir|7
通畅|tōngchàng|lancar|7
通车|tōngchē|dibuka untuk lalu lintas|7
通往|tōngwǎng|menuju|7
拓宽|tuòkuān|melebarkan|7
违章|wéizhāng|melanggar aturan|7
熄火|xīhuǒ|mesin mati|7
新手|xīnshǒu|pemula|7
沿线|yánxiàn|sepanjang jalur|7
一卡通|yìkǎtōng|kartu serbaguna|7
涌入|yǒngrù|membanjiri masuk|7
有序|yǒuxù|teratur|7
渔船|yúchuán|kapal nelayan|7
月票|yuèpiào|tiket bulanan|7
运河|yùnhé|kanal|7
运送|yùnsòng|mengangkut|7
运营|yùnyíng|beroperasi|7
占用|zhànyòng|menduduki, memakai|7
肇事|zhàoshì|menyebabkan kecelakaan|7
直达|zhídá|langsung sampai|7
转机|zhuǎnjī|transit pesawat, titik balik|7
撞击|zhuàngjī|menghantam|7
追尾|zhuīwěi|menabrak dari belakang|7`,
    grammar: [
      { t: 'Mengemudi: 驾, 驾车, 驾驭, 新手, 方向盘, 牌照, 车型, 轿车', zh: '酒后不驾车 · 握住方向盘', p: '<b>驾驭</b> dipakai juga kiasan: mengendalikan keadaan atau bahasa.',
        ex: `新手驾车，双手要握紧方向盘。|Xīnshǒu jiàchē, shuāngshǒu yào wòjǐn fāngxiàngpán.|Pemula yang mengemudi harus memegang kemudi erat dengan dua tangan.
酒后驾车不但会吊销牌照，还可能撞到路人。|Jiǔhòu jiàchē búdàn huì diàoxiāo páizhào, hái kěnéng zhuàngdào lùrén.|Mengemudi setelah minum tak hanya membuat izin dicabut, juga bisa menabrak orang lewat.
这种车型很受欢迎，后备箱特别大。|Zhè zhǒng chēxíng hěn shòu huānyíng, hòubèixiāng tèbié dà.|Model mobil ini laris, bagasinya sangat besar.
他买的不是新轿车，是一辆二手车。|Tā mǎi de bú shì xīn jiàochē, shì yí liàng èrshǒuchē.|Yang dibelinya bukan sedan baru, melainkan mobil bekas.
野马不好驾驭，跑车也一样。|Yěmǎ bù hǎo jiàyù, pǎochē yě yíyàng.|Kuda liar sulit dikendalikan, mobil sport pun sama.
开吉普上山，路再差也不怕。|Kāi jípǔ shàng shān, lù zài chà yě bú pà.|Naik jip ke gunung, jalan seburuk apa pun tak takut.` },
      { t: 'Aturan jalan: 红灯, 绿灯, 人行道, 十字路口, 天桥, 违章, 超车, 超速, 车道, 减速', zh: '闯红灯 · 违章停车', p: '',
        ex: `十字路口红灯亮了，车要停在线后。|Shí zì lù kǒu hóngdēng liàng le, chē yào tíng zàixiàn hòu.|Lampu merah menyala di perempatan, mobil harus berhenti di belakang garis.
绿灯亮了，行人才能走人行横道，或者走天桥。|Lǜdēng liàng le, xíngrén cáinéng zǒu rénxínghéngdào, huòzhě zǒu tiānqiáo.|Setelah lampu hijau, pejalan kaki baru boleh menyeberang, atau lewat jembatan penyeberangan.
把车停在人行道上，是违章停车。|Bǎ chē tíng zài rénxíngdào shang, shì wéizhāng tíng chē.|Parkir di trotoar adalah parkir melanggar aturan.
前面有急转弯，请减速，不要超车。|Qiánmiàn yǒu jízhuǎnwān, qǐng jiǎnsù, bú yào chāochē.|Di depan ada tikungan tajam, kurangi kecepatan, jangan menyalip.
这条车道限速八十，他的时速到了一百二，超速了。|Zhè tiáo chēdào xiànsù bāshí, tā de shísù dào le yìbǎi èr, chāosù le.|Batas jalur ini delapan puluh, kecepatannya seratus dua puluh, melanggar.` },
      { t: 'Kecelakaan: 车祸, 追尾, 碰撞, 撞击, 冲撞, 失控, 肇事, 熄火, 车轮', zh: '肇事司机 · 车辆失控', p: '',
        ex: `雨天路滑，后车追尾，造成了车祸。|Yǔ tiān lù huá, hòu chē zhuīwěi, zàochéng le chēhuò.|Jalan licin saat hujan, mobil belakang menabrak dari belakang dan terjadilah kecelakaan.
货车突然失控，冲撞了路边的栏杆。|Huòchē tūrán shīkòng, chōngzhuàng le lùbiān de lángān.|Truk tiba-tiba hilang kendali dan menghantam pagar jalan.
碰撞虽然不严重，车轮却被撞歪了。|Pèngzhuàng suīrán bù yánzhòng, chēlún què bèi zhuàng wāi le.|Benturannya tidak parah, tetapi rodanya jadi miring.
肇事司机跑了，警察正在找他。|Zhàoshì sījī pǎo le, jǐngchá zhèngzài zhǎo tā.|Sopir penyebab kecelakaan kabur, polisi sedang mencarinya.
撞击以后车轴断了，发动机也熄火了。|Zhuàngjī yǐhòu chēzhóu duàn le, fādòngjī yě xīhuǒ le.|Setelah benturan as rodanya patah, mesin pun mati.` },
      { t: 'Macet dan lancar: 高峰期, 路况, 路段, 车速, 顺畅, 通畅, 疏导, 疏通, 绕行, 有序, 涌入', zh: '避开高峰期 · 交通顺畅', p: '',
        ex: `高峰期车速很慢，请绕行。|Gāofēngqī chēsù hěn màn, qǐng ràoxíng.|Pada jam sibuk laju mobil lambat, silakan memutar.
收音机里说，这个路段路况不好。|Shōuyīnjī li shuō, zhège lùduàn lùkuàng bù hǎo.|Kata radio, kondisi jalan di ruas ini buruk.
警察疏导交通以后，车辆开始有序地通过。|Jǐngchá shūdǎo jiāotōng yǐhòu, chēliàng kāishǐ yǒuxù de tōngguò.|Setelah polisi mengatur lalu lintas, kendaraan mulai lewat dengan tertib.
工人疏通了被雪堵住的公路，交通又顺畅了。|Gōngrén shūtōng le bèi xuě dǔzhù de gōnglù, jiāotōng yòu shùnchàng le.|Pekerja membuka jalan yang tersumbat salju, lalu lintas lancar lagi.
道路拓宽以后变成了双向六车道，一路通畅。|Dàolù tuòkuān yǐhòu biànchéng le shuāngxiàng liù chēdào, yí lù tōngchàng.|Setelah dilebarkan jalan menjadi enam lajur dua arah, lancar sepanjang jalan.
节日里，大量游客涌入古城，连便道都被占用了。|Jiérì li, dàliàng yóukè yǒngrù gǔchéng, lián biàndào dōu bèi zhànyòng le.|Saat hari raya banyak wisatawan membanjiri kota tua, trotoar pun terpakai.` },
      { t: 'Parkir dan angkutan umum: 停放, 停车位, 车位, 公车, 私家车, 一卡通, 月票, 搭乘, 接送', zh: '买月票 · 接送孩子', p: '',
        ex: `小区的车位不够，私家车只好停放在路边。|Xiǎoqū de chēwèi bú gòu, sījiāchē zhǐhǎo tíngfàng zài lùbiān.|Tempat parkir kompleks kurang, mobil pribadi terpaksa diparkir di pinggir jalan.
找停车位的时间比开车的时间还长。|Zhǎo tíngchēwèi de shíjiān bǐ kāi chē de shíjiān hái cháng.|Waktu mencari tempat parkir lebih lama daripada mengemudi.
坐公车刷一卡通很方便，常坐的话买月票更便宜。|Zuò gōngchē shuā yìkǎtōng hěn fāngbiàn, cháng zuò dehuà mǎi yuèpiào gèng piányi.|Naik bus pakai kartu terpadu praktis; kalau sering, tiket bulanan lebih murah.
爷爷每天接送孙子上下学。|Yéye měi tiān jiēsòng sūnzi shang xià xué.|Kakek mengantar jemput cucunya ke sekolah setiap hari.
从机场搭乘地铁进城，来回只要五十块。|Cóng jīchǎng dāchéng dìtiě jìnchéng, láihuí zhǐyào wǔshí kuài.|Dari bandara naik metro ke kota, pulang pergi cuma lima puluh yuan.` },
      { t: 'Kereta dan barang: 通车, 提速, 直达, 沿线, 通往, 货运, 集装箱, 枢纽, 运送, 便捷', zh: '全线通车 · 交通枢纽', p: '',
        ex: `新铁路通车以后，沿线的城市都发展起来了。|Xīn tiělù tōngchē yǐhòu, yánxiàn de chéngshì dōu fāzhǎn qǐlai le.|Setelah rel baru beroperasi, kota-kota di sepanjang jalur berkembang.
火车提速了，直达北京只要四个小时，快捷又舒服。|Huǒchē tísù le, zhídá Běijīng zhǐyào sì ge xiǎoshí, kuàijié yòu shūfu.|Kereta dipercepat, langsung ke Beijing cuma empat jam, cepat dan nyaman.
这条路通往港口，进出的大多是运送集装箱的货车。|Zhè tiáo lù tōngwǎng gǎngkǒu, jìnchū de dàduō shì yùnsòng jízhuāngxiāng de huòchē.|Jalan ini menuju pelabuhan, yang keluar masuk kebanyakan truk peti kemas.
郑州是全国的铁路枢纽，客流和货运量都很大。|Zhèngzhōu shì quán guó de tiělù shūniǔ, kèliú hé huòyùnliàng dōu hěn dà.|Zhengzhou adalah simpul kereta nasional, arus penumpang dan barangnya besar.
全程一千公里，路程虽然远，但是交通便捷。|Quánchéng yìqiān gōnglǐ, lùchéng suīrán yuǎn, dànshì jiāotōng biànjié.|Jarak totalnya seribu kilometer; jauh, tetapi transportasinya mudah.` },
      { t: 'Pesawat dan kapal: 登机, 机舱, 跑道, 落地, 转机, 飞往, 客机, 航海, 帆船, 搁浅, 渔船', zh: '准备登机 · 平安落地', p: '',
        ex: `飞往上海的客机已经开始登机了。|Fēiwǎng Shànghǎi de kèjī yǐjīng kāishǐ dēngjī le.|Pesawat menuju Shanghai sudah mulai naik penumpang.
飞机在跑道上落地，机舱里响起了掌声。|Fēijī zài pǎodào shàng luòdì, jīcāng li xiǎngqǐ le zhǎngshēng.|Pesawat mendarat di landasan, kabin bergemuruh tepuk tangan.
没有直飞的航班，要在广州转机。|Méiyǒu zhífēi de hángbān, yào zài Guǎngzhōu zhuǎnjī.|Tak ada penerbangan langsung, harus transit di Guangzhou.
渔船在浅水里搁浅了，水手们等着涨潮。|Yúchuán zài qiǎnshuǐ li gēqiǎn le, shuǐshǒumen děng zhe zhǎngcháo.|Kapal nelayan kandas di perairan dangkal, para pelaut menunggu air pasang.
从前的帆船靠风航行，风停了就用船桨；帆升起来，舵手握着舵。|Cóngqián de fānchuán kào fēng hángxíng, fēng tíng le jiù yòng chuánjiǎng; fān shēng qǐlai, duòshǒu wò zhe duò.|Dulu kapal layar mengandalkan angin, bila angin reda memakai dayung; layar naik, juru mudi memegang kemudi.
郑和七次航海，船队到过非洲。|ZhèngHé qī cì hánghǎi, chuánduì dào guo Fēizhōu.|Zheng He tujuh kali berlayar, armadanya sampai ke Afrika.
海运比空运便宜，但是慢得多。|Hǎiyùn bǐ kōngyùn piányi, dànshì màn de duō.|Angkutan laut lebih murah daripada udara, tetapi jauh lebih lambat.
京杭大运河有一千七百多公里长，古代的航运和客运都靠它运营。|Jīng-Háng Dà Yùnhé yǒu yìqiān qībǎi duō gōnglǐ cháng, gǔdài de hángyùn hé kèyùn dōu kào tā yùnyíng.|Terusan Besar Beijing–Hangzhou panjangnya lebih dari seribu tujuh ratus kilometer; dahulu pelayaran barang dan penumpang bergantung padanya.
小船渡过了河，人们把船拴在树上；船上的燃油也用完了。|Xiǎochuán dùguò le hé, rénmen bǎ chuán shuān zài shùshàng; chuán shang de rányóu yě yòngwán le.|Perahu kecil menyeberangi sungai, orang menambatkannya di pohon; bahan bakarnya pun habis.` }
    ],
    dialogs: [
      { title: 'Ujian SIM', lines: `
A|教练，我开得怎么样？|Jiàoliàn, wǒ kāi de zěnmeyàng?|Pelatih, bagaimana cara saya mengemudi?
B|很稳。时速十公里，路人都超过我们了。|Hěn wěn. Shísù shí gōnglǐ, lùrén dōu chāoguò wǒmen le.|Stabil sekali. Sepuluh kilometer per jam, pejalan kaki pun menyalip kita.
A|安全第一嘛！前面是十字路口，绿灯。|Ānquán dì yī ma! Qiánmiàn shì shí zì lù kǒu, lǜdēng.|Kan keselamatan nomor satu! Di depan perempatan, lampu hijau.
B|那你为什么停下来？|Nà nǐ wèishénme tíng xiàlai?|Lalu kenapa kamu berhenti?
A|我怕它马上变红。|Wǒ pà tā mǎshàng biàn hóng.|Saya takut sebentar lagi jadi merah.
B|好吧……现在它真的红了。|Hǎo ba… xiànzài tā zhēn de hóng le.|Baiklah... sekarang benar-benar merah.` }
    ],
    reading: { title: '“人”字形的铁路', id: 'Rel berbentuk huruf “人”', lines: `
一九〇五年，清朝政府决定修一条从北京到张家口的铁路。这里到处是高山，路又陡又险。|Yī jiǔ líng wǔ nián, Qīngcháo zhèngfǔ juédìng xiū yì tiáo cóng Běijīng dào Zhāngjiākǒu de tiělù. Zhèlǐ dàochù shì gāoshān, lù yòu dǒu yòu xiǎn.|Tahun 1905 pemerintah Qing memutuskan membangun rel dari Beijing ke Zhangjiakou. Di sana penuh gunung tinggi, jalurnya curam dan berbahaya.
一些外国人看不起中国工程师，说：“能修这条铁路的中国人还没有出生呢！”|Yìxiē wàiguó rén kànbuqǐ Zhōngguó gōngchéngshī, shuō: "Néng xiū zhè tiáo tiělù de Zhōngguó rén hái méiyǒu chūshēng ne!"|Sebagian orang asing meremehkan insinyur Tiongkok: “Orang Tiongkok yang mampu membangun rel ini belum lahir!”
詹天佑接受了任务。他十二岁就去美国留学，在大学学的正是铁路工程。|Zhān Tiānyòu jiēshòu le rènwu. Tā shí'èr suì jiù qù Měiguó liú xué, zài dàxué xué de zhèng shì tiělù gōngchéng.|Zhan Tianyou menerima tugas itu. Dia belajar ke Amerika sejak umur dua belas, dan di universitas memang mempelajari teknik perkeretaapian.
他带着学生和工人，背着仪器在山里走来走去，一段一段地测量。|Tā dài zhe xuésheng hé gōngrén, bēi zhe yíqì zài shān li zǒu lái zǒu qù, yí duàn yi duàn de cèliáng.|Bersama murid dan pekerja dia memanggul alat, mondar-mandir di gunung, mengukur ruas demi ruas.
最难的是青龙桥一带：山太陡，火车爬不上去。|Zuì nán de shì Qīnglóngqiáo yí dài: shān tài dǒu, huǒchē pá bú shàngqu.|Yang tersulit daerah Qinglongqiao: gunungnya terlalu curam, kereta tak bisa menanjak.
詹天佑想出了一个办法：把铁路修成“人”字形，两个火车头，一个在前面拉，一个在后面推，到了转弯的地方换一个方向，火车就慢慢上了山。|Zhān Tiānyòu xiǎngchū le yí ge bànfǎ: bǎ tiělù xiūchéng "rén" zìxíng, liǎng ge huǒchētóu, yí ge zài qiánmiàn lā, yí ge zài hòumiàn tuī, dào le zhuǎnwān de dìfang huàn yí ge fāngxiàng, huǒchē jiù mànmàn shang le shān.|Zhan menemukan cara: rel dibuat berbentuk huruf “人”, dengan dua lokomotif, satu menarik di depan dan satu mendorong di belakang; di titik belok arahnya diganti, dan kereta pun perlahan naik gunung.
一九〇九年，京张铁路全线通车，比计划提前两年，还省了不少钱。|Yī jiǔ líng jiǔ nián, Jīng-Zhāng Tiělù quán xiàn tōngchē, bǐ jìhuà tíqián liǎng nián, hái shěng le bù shǎo qián.|Tahun 1909 rel Jing-Zhang beroperasi penuh, dua tahun lebih cepat dari rencana dan juga menghemat banyak uang.
一百多年以后，京张高铁从青龙桥车站下面穿过。从空中看，新铁路和老铁路正好组成一个“大”字。|Yìbǎi duō nián yǐhòu, jīng zhāng gāotiě cóng Qīnglóngqiáo chēzhàn xiàmiàn chuānguò. Cóng kōng zhōng kàn, xīn tiělù hé lǎo tiělù zhènghǎo zǔchéng yí ge "dà" zì.|Lebih dari seratus tahun kemudian, kereta cepat Jing-Zhang melintas di bawah stasiun Qinglongqiao. Dari udara, rel baru dan rel lama tepat membentuk huruf “大”.`,
      qs: [
        ['外国人为什么说那句话？', '看不起中国工程师', '想帮助詹天佑', '不喜欢火车', '怕铁路太贵', 'Teks: 一些外国人看不起中国工程师'],
        ['詹天佑在大学学的是什么？', '铁路工程', '医学', '法律', '历史', 'Teks: 在大学学的正是铁路工程。'],
        ['火车是怎么上山的？', '一个车头拉，一个车头推', '用马拉上去', '从山下面穿过去', '乘客下车推车', 'Teks: 两个火车头，一个在前面拉，一个在后面推'],
        ['京张铁路是什么时候通车的？', '一九〇九年', '一九〇五年', '一九一二年', '去年', 'Teks: 一九〇九年，京张铁路全线通车']
      ] },
    note: `<p>Zhan Tianyou (1861–1919) lulus dari Universitas Yale pada 1881. Rel kereta cepat Beijing–Zhangjiakou dibuka 30 Desember 2019. Upacara pembukaan rel lama diadakan pada Oktober 1909.</p>
<p>Kosakata bantu: <b>限速</b> (xiànsù) batas kecepatan, <b>航班</b> (hángbān) penerbangan, <b>涨潮</b> (zhǎngcháo) air pasang, <b>空运</b> (kōngyùn) angkutan udara, <b>仪器</b> (yíqì) alat ukur, <b>测量</b> (cèliáng) mengukur, <b>火车头</b> (huǒchētóu) lokomotif, <b>高铁</b> (gāotiě) kereta cepat.</p>
<p>Kata dari pelajaran berikutnya: <b>吊销</b> (diàoxiāo) mencabut, <b>在线</b> (zàixiàn) daring, <b>全程</b> (quánchéng) sepanjang perjalanan, <b>响起</b> (xiǎngqǐ) mulai berbunyi, <b>高山</b> (gāoshān) gunung tinggi, <b>陡</b> (dǒu) curam.</p>`
  },
  {
    id: '7-18', title: 'Perjalanan', zh: '玄奘西行',
    goals: ['Merencanakan wisata dan memesan penginapan', 'Memakai 沿途, 中途, 顺路, 走弯路', 'Membaca kisah perjalanan Xuanzang ke India'],
    words: `
避暑|bìshǔ|berlibur menghindari panas|7
成群结队|chéng qún jié duì|berombongan|7
出境|chūjìng|keluar negeri|7
出游|chūyóu|bertamasya|7
带路|dàilù|menunjukkan jalan|7
钓鱼|diàoyú|memancing|7
度假|dùjià|berlibur|7
风餐露宿|fēng cān lù sù|hidup di jalan, tidur di alam terbuka|7
风情|fēngqíng|nuansa khas|7
海滩|hǎitān|pantai|7
环球|huánqiú|keliling dunia|7
汇合|huìhé|bertemu, bergabung|7
郊外|jiāowài|pinggir kota|7
郊游|jiāoyóu|piknik|7
尽头|jìntóu|ujung|7
惊险|jīngxiǎn|menegangkan|7
景观|jǐngguān|pemandangan|7
景区|jǐngqū|kawasan wisata|7
客房|kèfáng|kamar tamu|7
缆车|lǎnchē|kereta gantung|7
乐园|lèyuán|taman hiburan|7
领略|lǐnglüè|meresapi, menikmati|7
路途|lùtú|perjalanan, jarak|7
露天|lùtiān|terbuka (di luar)|7
旅程|lǚchéng|perjalanan|7
旅途|lǚtú|perjalanan|7
漫游|mànyóu|mengembara, roaming|7
美景|měijǐng|pemandangan indah|7
迷失|míshī|tersesat|7
目的地|mùdìdì|tujuan|7
起程|qǐchéng|berangkat|7
亲身|qīnshēn|secara langsung sendiri|7
去处|qùchù|tempat tujuan|7
全程|quánchéng|sepanjang perjalanan|7
热气球|rèqìqiú|balon udara|7
食宿|shísù|makan dan penginapan|7
入境|rùjìng|masuk ke suatu negara|7
手册|shǒucè|buku panduan|7
售票|shòupiào|menjual tiket|7
睡袋|shuìdài|kantong tidur|7
顺路|shùnlù|sejalan, sekalian|7
探险|tànxiǎn|berpetualang|7
通行证|tōngxíngzhèng|izin masuk|7
徒步|túbù|berjalan kaki|7
旺季|wàngjì|musim ramai|7
温泉|wēnquán|pemandian air panas|7
五星级|wǔxīngjí|bintang lima|7
沿途|yántú|sepanjang jalan|7
野餐|yěcān|piknik makan|7
野炊|yěchuī|memasak di alam|7
野外|yěwài|alam terbuka|7
野营|yěyíng|berkemah|7
游船|yóuchuán|kapal wisata|7
预定|yùdìng|memesan|7
指南|zhǐnán|panduan|7
中途|zhōngtú|tengah perjalanan|7
住宿|zhùsù|menginap|7
转悠|zhuànyou|berkeliling santai|7
走弯路|zǒuwānlù|salah jalan, berputar-putar|7
足迹|zújì|jejak kaki|7
作客|zuòkè|bertamu|7`,
    grammar: [
      { t: 'Merencanakan: 度假, 出游, 旅程, 旅途, 路途, 目的地, 起程, 预定, 指南, 手册', zh: '旅途愉快 · 到达目的地', p: '',
        ex: `这个假期我们去海南度假。|Zhège jiàqī wǒmen qù Hǎinán dùjià.|Liburan ini kami berlibur ke Hainan.
旅程有七天，目的地是桂林，明天一早起程。|Lǚchéng yǒu qī tiān, mùdìdì shì Guìlín, míngtiān yìzǎo qǐchéng.|Perjalanannya tujuh hari, tujuannya Guilin, besok pagi berangkat.
出游以前先看旅行指南，再预定房间。|Chūyóu yǐqián xiān kàn lǚxíng zhǐnán, zài yùdìng fángjiān.|Sebelum berwisata lihat dulu panduan perjalanan, lalu pesan kamar.
路途虽然遥远，但是旅途中认识了很多朋友。|Lùtú suīrán yáoyuǎn, dànshì lǚtú zhōng rènshi le hěn duō péngyou.|Jalannya jauh, tetapi sepanjang perjalanan berkenalan dengan banyak teman.
旅客手册上写着入境和出境的手续。|Lǚkè shǒucè shang xiě zhe rùjìng hé chū jìng de shǒuxù.|Di buku panduan penumpang tertulis prosedur masuk dan keluar negeri.` },
      { t: 'Penginapan: 食宿, 住宿, 客房, 五星级, 旺季, 售票, 通行证', zh: '旺季客房很贵 · 五星级酒店', p: '',
        ex: `旅行社负责食宿，我们只管玩儿。|Lǚxíngshè fùzé shísù, wǒmen zhǐ guǎn wánr.|Biro perjalanan mengurus makan dan penginapan, kami tinggal bersenang-senang.
旺季的客房很贵，五星级酒店更不用说。|Wàngjì de kèfáng hěn guì, wǔxīngjí jiǔdiàn gèng búyòngshuō.|Kamar di musim ramai mahal, apalagi hotel bintang lima.
住宿要登记，请带好通行证。|Zhùsù yào dēngjì, qǐng dàihǎo tōngxíngzhèng.|Menginap harus mendaftar, bawalah surat izin jalan.
景区门口的售票处排着长队。|Jǐngqū ménkǒu de shòupiào chù pái zhe chángduì.|Di loket gerbang kawasan wisata antreannya panjang.` },
      { t: 'Kawasan wisata: 景区, 景观, 美景, 风情, 乐园, 缆车, 全程, 去处', zh: '欣赏美景 · 民族风情', p: '',
        ex: `坐缆车上山，沿途的美景看不完。|Zuò lǎnchē shàng shān, yántú de měijǐng kàn bu wán.|Naik kereta gantung ke gunung, pemandangan indah sepanjang jalan tak habis dilihat.
云南的民族风情和自然景观都很有名。|Yúnnán de mínzú fēngqíng hé zìrán jǐngguān dōu hěn yǒumíng.|Budaya suku dan pemandangan alam Yunnan sama-sama terkenal.
周末带孩子去儿童乐园，是个好去处。|Zhōumò dài háizi qù értóng lèyuán, shì ge hǎo qùchù.|Akhir pekan membawa anak ke taman hiburan anak, tempat yang bagus.
全程有导游讲解，让人领略到历史的魅力。|Quánchéng yǒu dǎoyóu jiǎngjiě, ràng rén lǐnglüè dào lìshǐ de mèilì.|Sepanjang perjalanan pemandu menjelaskan, membuat orang merasakan pesona sejarah.` },
      { t: 'Alam bebas: 露天, 野外, 野餐, 野炊, 野营, 睡袋, 徒步, 探险, 郊外, 郊游', zh: '去郊外野餐 · 徒步旅行', p: '',
        ex: `春天，学校组织学生去郊外郊游、野餐。|Chūntiān, xuéxiào zǔzhī xuésheng qù jiāowài jiāoyóu, yěcān.|Musim semi sekolah mengadakan tamasya dan piknik ke luar kota.
我们背着睡袋徒步进山，在野外野营了三天。|Wǒmen bēi zhe shuìdài túbù jìn shān, zài yěwài yěyíng le sān tiān.|Kami memanggul kantong tidur, berjalan kaki masuk gunung dan berkemah tiga hari di alam bebas.
野炊最麻烦的不是做饭，是找干柴。|Yěchuī zuì máfan de bú shì zuò fàn, shì zhǎo gānchái.|Yang paling merepotkan dari masak di alam bukan memasaknya, tetapi mencari kayu kering.
山洞探险很惊险，没有经验的人不要去。|Shāndòng tànxiǎn hěn jīngxiǎn, méiyǒu jīngyàn de rén bú yào qù.|Menjelajahi gua sangat menegangkan, yang tak berpengalaman jangan ikut.
夏天有露天电影，大家带着凳子去看。|Xiàtiān yǒu lùtiān diànyǐng, dàjiā dài zhe dèngzi qù kàn.|Musim panas ada layar tancap, semua datang membawa bangku.` },
      { t: 'Bersantai: 避暑, 温泉, 海滩, 钓鱼, 热气球, 游船, 漫游, 转悠', zh: '泡温泉 · 坐热气球', p: '',
        ex: `夏天去山里避暑，冬天去泡温泉。|Xiàtiān qù shān li bìshǔ, dōngtiān qù pào wēnquán.|Musim panas mengungsi ke gunung yang sejuk, musim dingin berendam di air panas.
爸爸在海滩上钓鱼，一条也没钓到。|Bàba zài hǎitān shang diàoyú, yì tiáo yě méi diàodào.|Ayah memancing di pantai, tak dapat seekor pun.
坐热气球看日出，比坐游船贵多了。|Zuò rèqìqiú kàn rì chū, bǐ zuò yóuchuán guì duō le.|Melihat matahari terbit dari balon udara jauh lebih mahal daripada naik perahu wisata.
我没有计划，就在老城里转悠了一天。|Wǒ méiyǒu jìhuà, jiù zài lǎochéng li zhuànyou le yì tiān.|Aku tak punya rencana, hanya berkeliling di kota tua seharian.
退休以后，他们夫妻俩去环球旅行了。|Tuì xiū yǐhòu, tāmen fūqīliǎ qù huánqiú lǚxíng le.|Setelah pensiun, suami istri itu berkeliling dunia.
他想用一年的时间漫游中国。|Tā xiǎng yòng yì nián de shíjiān mànyóu Zhōngguó.|Dia ingin mengembara di Tiongkok selama setahun.` },
      { t: 'Di jalan: 沿途, 中途, 顺路, 走弯路, 带路, 迷失, 汇合, 尽头, 成群结队', zh: '在路的尽头 · 中途下车', p: '',
        ex: `汽车中途停了两次，让大家休息。|Qìchē zhōngtú tíng le liǎng cì, ràng dàjiā xiūxi.|Bus berhenti dua kali di tengah jalan agar semua beristirahat.
有当地人带路，我们少走弯路。|Yǒu dāngdì rén dàilù, wǒmen shǎo zǒuwānlù.|Dengan penduduk setempat sebagai penunjuk jalan, kami tak perlu berputar-putar.
你先走，我们在路的尽头汇合。|Nǐ xiān zǒu, wǒmen zài lù de jìntóu huìhé.|Kamu duluan, kita bertemu di ujung jalan.
我顺路去看老朋友，到他家作客。|Wǒ shùnlù qù kàn lǎo péngyou, dào tā jiā zuòkè.|Sekalian jalan aku menjenguk teman lama dan bertamu di rumahnya.
他在森林里迷失了方向。|Tā zài sēnlín li míshī le fāngxiàng.|Dia kehilangan arah di hutan.
游客成群结队地来，古镇一下子热闹起来。|Yóukè chéng qún jié duì de lái, gǔzhèn yíxià zi rènao qǐlai.|Wisatawan datang berbondong-bondong, kota kuno mendadak ramai.` },
      { t: 'Pengalaman: 亲身, 领略, 足迹, 风餐露宿, 惊险', zh: '亲身经历 · 留下足迹', p: '',
        ex: `只有亲身去过，才知道沙漠有多大。|Zhǐyǒu qīnshēn qù guo, cái zhīdào shāmò yǒu duō dà.|Hanya bila pernah ke sana sendiri barulah tahu betapa luasnya gurun.
他的足迹遍及五大洲。|Tā de zújì biànjí wǔ dàzhōu.|Jejak kakinya tersebar di lima benua.
为了拍野生动物，摄影师风餐露宿了一个月。|Wèile pāi yěshēng dòngwù, shèyǐngshī fēng cān lù sù le yí ge yuè.|Demi memotret satwa liar, sang fotografer hidup di alam terbuka sebulan.` }
    ],
    dialogs: [
      { title: 'Liburan hemat', lines: `
A|客房这么贵，咱们住帐篷吧？|Kèfáng zhème guì, zánmen zhù zhàngpeng ba?|Kamarnya mahal sekali, kita tidur di tenda saja?
B|好啊！野营多有意思，星星就是电视。|Hǎo a! Yěyíng duō yǒu yìsi, xīngxīng jiù shì diànshì.|Boleh! Berkemah asyik, bintang jadi televisinya.
A|你带睡袋了吗？|Nǐ dài shuìdài le ma?|Kamu bawa kantong tidur?
B|我以为你带了。|Wǒ yǐwéi nǐ dài le.|Kukira kamu yang bawa.
A|那你带帐篷了吧？|Nà nǐ dài zhàngpeng le ba?|Tapi tendanya kamu bawa, kan?
B|……五星级酒店其实也不算贵。|… Wǔxīngjí jiǔdiàn qíshí yě búsuàn guì.|...Hotel bintang lima sebenarnya tidak terlalu mahal.` }
    ],
    reading: { title: '玄奘西行', id: 'Perjalanan Xuanzang ke barat', lines: `
《西游记》里的唐僧有孙悟空保护，历史上真正的玄奘却只有一匹瘦马。|Xīyóu Jì li de Tángsēng yǒu SūnWùkōng bǎohù, lìshǐ shang zhēnzhèng de Xuánzàng què zhǐyǒu yì pǐ shòumǎ.|Biksu Tang dalam 《西游记》 dikawal Sun Wukong, tetapi Xuanzang yang sesungguhnya hanya punya seekor kuda kurus.
唐代初年，佛经的翻译有很多错误，各家的说法也不一样。玄奘决定亲自去印度寻找原文。|Tángdài chūnián, fójīng de fānyì yǒu hěn duō cuòwù, gè jiā de shuōfǎ yě bù yíyàng. Xuánzàng juédìng qīnzì qù Yìndù xúnzhǎo yuánwén.|Pada awal zaman Tang terjemahan kitab Buddha banyak salahnya, tafsirannya pun berbeda-beda. Xuanzang memutuskan sendiri pergi ke India mencari naskah aslinya.
当时政府不许百姓出境，他就悄悄离开了长安。|Dāngshí zhèngfǔ bù xǔ bǎi xìng chū jìng, tā jiù qiāoqiāo líkāi le Cháng'ān.|Saat itu pemerintah melarang rakyat ke luar negeri, maka dia diam-diam meninggalkan Chang'an.
走进沙漠以后，他不小心打翻了水袋，四天五夜没有喝到一滴水，几乎丧命。|Zǒujìn shāmò yǐhòu, tā bù xiǎoxīn dǎ fān le shuǐdài, sì tiān wǔ yè méiyǒu hēdào yì dī shuǐ, jīhū sàngmìng.|Setelah memasuki gurun, dia tak sengaja menumpahkan kantong airnya; empat hari lima malam tanpa setetes air, dia nyaris mati.
有人劝他回去，他说：“宁可向西而死，也不向东而生。”|Yǒu rén quàn tā huíqu, tā shuō: "Nìngkě xiàng xī ér sǐ, yě bú xiàng dōng ér shēng."|Ada yang membujuknya pulang, katanya: “Lebih baik mati menuju barat daripada hidup kembali ke timur.”
几年以后，他终于到了印度，在那烂陀寺学习了大约五年，又走访了很多国家。|Jǐ nián yǐhòu, tā zhōngyú dào le Yìndù, zài Nàlàntuó Sì xuéxí le dàyuē wǔ nián, yòu zǒu fǎng le hěn duō guójiā.|Beberapa tahun kemudian dia akhirnya sampai di India, belajar sekitar lima tahun di Nalanda, lalu mengunjungi banyak negeri.
公元六四五年，玄奘带着六百多部佛经回到长安，街上挤满了欢迎他的人。|Gōngyuán liù sì wǔ nián, Xuánzàng dài zhe liùbǎi duō bù fójīng huídào Cháng'ān, jiē shang jǐmǎn le huānyíng tā de rén.|Tahun 645 Xuanzang kembali ke Chang'an membawa lebih dari enam ratus kitab Buddha; jalanan penuh orang yang menyambutnya.
他用剩下的十九年翻译佛经，还把一路上看到的一百多个国家写进了《大唐西域记》。直到今天，考古学家还在用这本书寻找印度的古城。|Tā yòng shèngxià de shíjiǔ nián fānyì fójīng, hái bǎ yí lùshang kàndào de yìbǎi duō ge guójiā xiějìn le Dàtáng Xīyù Jì. Zhí dào jīntiān, kǎogǔxuéjiā hái zài yòng zhè běn shū xúnzhǎo Yìndù de gǔchéng.|Sembilan belas tahun sisa hidupnya dipakai menerjemahkan kitab, dan lebih dari seratus negeri yang dilihatnya ditulis dalam 《大唐西域记》. Sampai kini arkeolog masih memakai buku ini untuk mencari kota kuno India.`,
      qs: [
        ['玄奘为什么去印度？', '寻找佛经的原文', '保护孙悟空', '皇帝派他去', '想去做生意', 'Teks: 玄奘决定亲自去印度寻找原文。'],
        ['他在沙漠里遇到了什么？', '没有水喝', '被人打伤', '马跑丢了', '下大雨', 'Teks: 四天五夜没有喝到一滴水'],
        ['他带回了什么？', '六百多部佛经', '很多金子', '一匹瘦马', '一百多个学生', 'Teks: 玄奘带着六百多部佛经回到长安'],
        ['《大唐西域记》写的是什么？', '他看到的国家', '孙悟空的故事', '长安的生活', '佛经的翻译方法', 'Teks: 还把一路上看到的一百多个国家写进了《大唐西域记》。']
      ] },
    note: `<p>Xuanzang (sekitar 602–664) berangkat tahun 627 atau 629 menurut sumber yang berbeda, dan pulang tahun 645 membawa 657 kitab. Kalimat “lebih baik mati menuju barat” berasal dari biografinya yang ditulis murid-muridnya.</p>
<p>Kosakata bantu: <b>旅行社</b> (lǚxíngshè) biro perjalanan, <b>帐篷</b> (zhàngpeng) tenda, <b>柴</b> (chái) kayu bakar, <b>沙漠</b> (shāmò) gurun, <b>唐僧</b> (Tángsēng) Biksu Tang, <b>佛经</b> (fójīng) kitab Buddha, <b>考古学家</b> (kǎogǔxuéjiā) arkeolog.</p>
<p>Kata dari pelajaran berikutnya: <b>一早</b> (yìzǎo) pagi-pagi, <b>不用说</b> (búyòngshuō) tak perlu dikatakan, <b>讲解</b> (jiǎngjiě) menerangkan, <b>不算</b> (búsuàn) tidak terhitung, <b>许</b> (xǔ) mengizinkan.</p>`
  },
  {
    id: '7-19', title: 'Bentang alam', zh: '八八四八点八六',
    goals: ['Menggambarkan gunung, sungai, laut dan pantai', 'Memakai kata sastra untuk pemandangan: 荡漾, 屹立, 连绵', 'Membaca kisah pengukuran Gunung Everest'],
    words: `
板块|bǎnkuài|lempeng, sektor|7
半岛|bàndǎo|semenanjung|7
滨海|bīnhǎi|tepi laut|7
冰山|bīngshān|gunung es|7
波澜|bōlán|gelombang|7
丛林|cónglín|hutan rimba|7
大地|dàdì|bumi, daratan|7
大气|dàqì|atmosfer|7
荡漾|dàngyàng|beriak|7
地域|dìyù|wilayah|7
陡|dǒu|curam|7
风貌|fēngmào|rupa, ciri|7
港|gǎng|pelabuhan|7
高空|gāokōng|ketinggian|7
高山|gāoshān|gunung tinggi|7
戈壁|gēbì|gurun berbatu|7
国土|guótǔ|wilayah negara|7
海岸|hǎi'àn|pesisir|7
海面|hǎimiàn|permukaan laut|7
海峡|hǎixiá|selat|7
海域|hǎiyù|perairan laut|7
河流|héliú|sungai|7
河畔|hépàn|tepi sungai|7
环绕|huánrào|mengelilingi|7
火山|huǒshān|gunung api|7
交界|jiāojiè|berbatasan|7
礁石|jiāoshí|karang|7
界线|jièxiàn|garis batas|7
经度|jīngdù|garis bujur|7
居高临下|jū gāo lín xià|memandang dari ketinggian|7
浪|làng|ombak|7
连绵|liánmián|sambung-menyambung|7
流水|liúshuǐ|air mengalir|7
流淌|liútǎng|mengalir|7
流向|liúxiàng|arah aliran, mengalir ke|7
流域|liúyù|daerah aliran sungai|7
漫|màn|meluap, luas|7
泥潭|nítán|kubangan lumpur|7
逆|nì|melawan (arah)|7
攀|pān|memanjat|7
漂|piāo|hanyut, mengapung|7
迁移|qiānyí|berpindah|7
热带|rèdài|daerah tropis|7
山川|shānchuān|gunung dan sungai|7
山顶|shāndǐng|puncak gunung|7
山冈|shāngāng|bukit|7
山岭|shānlǐng|pegunungan|7
山路|shānlù|jalan gunung|7
上空|shàngkōng|udara di atas|7
渗|shèn|merembes|7
生命线|shēngmìngxiàn|urat nadi|7
曙光|shǔguāng|cahaya fajar|7
水面|shuǐmiàn|permukaan air|7
水域|shuǐyù|perairan|7
淌|tǎng|mengalir (air mata)|7
天地|tiāndì|langit dan bumi, dunia|7
汪洋|wāngyáng|samudra luas|7
纬度|wěidù|garis lintang|7
下山|xiàshān|turun gunung|7
下游|xiàyóu|hilir|7
相连|xiānglián|bersambung|7
小溪|xiǎoxī|anak sungai|7
秀丽|xiùlì|indah permai|7
秀美|xiùměi|elok|7
悬崖|xuányá|tebing|7
旋涡|xuánwō|pusaran|7
雪山|xuěshān|gunung bersalju|7
沿岸|yán'àn|sepanjang pantai|7
屹立|yìlì|berdiri tegak|7
溢|yì|meluap|7
映|yìng|terpantul|7
涌|yǒng|menyembur, mengalir deras|7
纵横交错|zòng héng jiāo cuò|saling silang|7`,
    grammar: [
      { t: 'Gunung: 高山, 雪山, 山岭, 山冈, 山顶, 悬崖, 陡, 连绵, 屹立, 攀', zh: '连绵的山岭 · 屹立不倒', p: '',
        ex: `远处是连绵的雪山，在阳光下闪闪发光。|Yuǎnchù shì liánmián de xuěshān, zài yángguāng xià shǎnshan fāguāng.|Di kejauhan pegunungan salju membentang, berkilauan di bawah matahari.
一座古塔屹立在山冈上，已经一千年了。|Yí zuò gǔtǎ yìlì zài shāngāng shang, yǐjīng yìqiān nián le.|Sebuah pagoda kuno berdiri tegak di bukit, sudah seribu tahun.
山路很陡，旁边就是悬崖，走路要扶着石头。|Shānlù hěn dǒu, pángbiān jiù shì xuányá, zǒulù yào fú zhe shítou.|Jalan gunungnya curam, di sampingnya jurang; berjalanlah sambil berpegangan batu.
他们攀上山顶，居高临下，整个城市都在脚下。|Tāmen pānshàng shāndǐng, jū gāo lín xià, zhěnggè chéngshì dōu zài jiǎo xià.|Mereka memanjat ke puncak; dari ketinggian seluruh kota ada di bawah kaki.
下山比上山更累，膝盖疼得要命。|Xiàshān bǐ shàng shān gèng lèi, xīgài téng de yàomìng.|Turun gunung lebih melelahkan daripada naik, lutut sakit sekali.
在高山上，空气稀薄，火也不容易点着。|Zài gāoshān shang, kōngqì xībó, huǒ yě bù róngyì diǎn zháo.|Di gunung tinggi udaranya tipis, api pun sulit dinyalakan.
山岭上住着几户人家，山川虽美，生活却不容易。|Shānlǐng shang zhù zhe jǐ hù rénjia, shānchuān suī měi, shēnghuó què bù róngyì.|Di pegunungan tinggal beberapa keluarga; alamnya indah, hidupnya tidak mudah.` },
      { t: 'Sungai: 河流, 河畔, 小溪, 流域, 下游, 沿岸, 流淌, 流向, 流水, 旋涡', zh: '长江流域 · 黄河下游', p: '',
        ex: `这条河流流向东南，流域有三个省。|Zhè tiáo héliú liúxiàng dōngnán, liúyù yǒu sān ge shěng.|Sungai ini mengalir ke tenggara, wilayah alirannya meliputi tiga provinsi.
这片水域不深，适合学游泳。|Zhè piàn shuǐyù bù shēn, shìhé xué yóu yǒng.|Perairan ini tidak dalam, cocok untuk belajar berenang.
小溪从山上流淌下来，流水的声音像音乐。|Xiǎoxī cóng shān shang liútǎng xiàlai, liúshuǐ de shēngyīn xiàng yīnyuè.|Anak sungai mengalir turun dari gunung, bunyi airnya seperti musik.
黄河下游带来大量的泥沙。|Huáng Hé xiàyóu dài lái dàliàng de níshā.|Hilir Sungai Kuning membawa banyak lumpur dan pasir.
傍晚，老人们在河畔散步。|Bàngwǎn, lǎo rénmen zài hépàn sàn bù.|Sore hari para lansia berjalan-jalan di tepi sungai.
长江沿岸有很多大城市，这条江是它们的生命线。|Cháng Jiāng yán'àn yǒu hěn duō dà chéngshì, zhè tiáo Jiāng shì tāmen de shēngmìngxiàn.|Di sepanjang Sungai Yangtze banyak kota besar; sungai ini urat nadi mereka.
河中间有旋涡，千万别下去游泳。|Hé zhōngjiān yǒu xuánwō, qiānwàn bié xiàqu yóu yǒng.|Di tengah sungai ada pusaran, jangan sekali-kali turun berenang.
逆水行船，不进则退。|Nìshuǐ xíngchuán, bú jìn zé tuì.|Berperahu melawan arus, tak maju berarti mundur.` },
      { t: 'Laut: 海面, 海域, 海峡, 海岸, 滨海, 半岛, 岛, 礁石, 港, 浪', zh: '海面平静 · 滨海城市', p: '',
        ex: `台湾海峡在福建和台湾之间。|Táiwān Hǎixiá zài Fújiàn hé Táiwān zhījiān.|Selat Taiwan terletak di antara Fujian dan Taiwan.
山东半岛三面是海，滨海城市夏天很凉快。|Shāndōng Bàndǎo sān miàn shì hǎi, bīnhǎi chéngshì xiàtiān hěn liángkuai.|Semenanjung Shandong dikelilingi laut di tiga sisi; kota pesisirnya sejuk di musim panas.
浪打在礁石上，溅起白色的水花。|Làng dǎ zài jiāoshí shang, jiànqǐ báisè de shuǐhuā.|Ombak memukul karang, memercikkan buih putih.
风平浪静，海面像一面镜子。|Fēng pínglàng jìng, hǎimiàn xiàng yímiàn jìngzi.|Angin reda, ombak tenang, permukaan laut bagai cermin.
这片海域有冰山，船要小心。|Zhè piàn hǎiyù yǒu bīngshān, chuán yào xiǎoxīn.|Di perairan ini ada gunung es, kapal harus hati-hati.
船进了港，海岸上的人向我们招手。|Chuán jìn le gǎng, hǎi'àn shang de rén xiàng wǒmen zhāo shǒu.|Kapal masuk pelabuhan, orang di pantai melambai kepada kami.
树叶在水上漂，一直漂向汪洋大海。|Shùyè zài shuǐ shang piāo, yìzhí piāoxiàng wāngyáng dàhǎi.|Daun hanyut di air, terus hanyut ke samudra luas.` },
      { t: 'Air dan cahaya: 水面, 荡漾, 波澜, 映, 溢, 漫, 渗, 淌, 涌, 曙光', zh: '湖水荡漾 · 泪水涌了出来', p: '',
        ex: `湖水轻轻荡漾，水面上映着雪山的影子。|Húshuǐ qīngqīng dàngyàng, shuǐmiàn shàngyìng zhe xuěshān de yǐngzi.|Air danau beriak lembut, di permukaannya terpantul bayangan gunung salju.
大雨过后，河水漫过了小桥。|Dàyǔ guòhòu, héshuǐ màn guò le xiǎoqiáo.|Setelah hujan lebat, air sungai meluap melewati jembatan kecil.
水从地下涌出来，慢慢渗进泥土里。|Shuǐ cóng dìxià yǒng chūlai, mànmàn shènjìn nítǔ li.|Air menyembur dari dalam tanah, perlahan merembes ke dalam tanah liat.
杯子太满，水都溢出来了。|Bēizi tài mǎn, shuǐ dōu yì chūlai le.|Gelasnya terlalu penuh, airnya meluber.
汗水从他脸上淌下来。|Hànshuǐ cóng tā liǎn shang tǎng xiàlai.|Keringat mengucur dari wajahnya.
天边露出了第一道曙光。|Tiānbiān lùchū le dì yī dào shǔguāng.|Di ufuk muncul seberkas cahaya fajar pertama.
听到这个消息，他心里起了波澜。|Tīngdào zhège xiāoxi, tā xīnli qǐ le bōlán.|Mendengar kabar itu, hatinya bergejolak.` },
      { t: 'Tanah dan iklim: 大地, 国土, 地域, 戈壁, 丛林, 热带, 火山, 泥潭, 交界', zh: '热带丛林 · 两省交界', p: '',
        ex: `春风吹绿了大地。|Chūnfēng chuī lǜ le dàdì.|Angin musim semi menghijaukan bumi.
中国国土面积约九百六十万平方公里，地域差异很大。|Zhōngguó guótǔ miànjī yuē jiǔbǎi liùshí wàn píngfāng gōnglǐ, dìyù chāyì hěn dà.|Luas wilayah Tiongkok sekitar 9,6 juta kilometer persegi, perbedaan antardaerahnya besar.
戈壁上很少下雨，热带丛林里天天下雨。|Gēbì shang hěn shǎo xià yǔ, rèdài cónglín li tiāntiān xià yǔ.|Di gurun gobi jarang hujan, di hutan tropis hujan tiap hari.
火山爆发以后，大气里都是灰。|Huǒshān bàofā yǐhòu, dàqì li dōu shì huī.|Setelah gunung api meletus, atmosfer penuh abu.
汽车陷进了泥潭，三个人都推不动。|Qìchē xiànjìn le nítán, sān ge rén dōu tuī bu dòng.|Mobil terperosok ke kubangan lumpur, tiga orang pun tak kuat mendorong.
这个村子在两个省的交界处，两省山水相连。|Zhège cūnzi zài liǎng ge shěng de jiāojièchù, liǎng shěng shānshuǐ xiānglián.|Desa ini di perbatasan dua provinsi yang gunung dan sungainya bersambung.` },
      { t: 'Peta: 经度, 纬度, 界线, 板块, 上空, 高空, 迁移', zh: '经度和纬度 · 板块运动', p: '',
        ex: `有了经度和纬度，就能找到地球上的任何地方。|Yǒu le jīngdù hé wěidù, jiù néng zhǎodào dìqiú shang de rènhé dìfang.|Dengan garis bujur dan lintang, tempat mana pun di bumi bisa ditemukan.
地球的板块一直在慢慢移动。|Dìqiú de bǎnkuài yìzhí zài mànmàn yídòng.|Lempeng bumi terus bergerak perlahan.
飞机在城市上空盘旋，高空的风很大。|Fēijī zài chéngshì shàngkōng pánxuán, gāokōng de fēng hěn dà.|Pesawat berputar di atas kota, angin di ketinggian sangat kencang.
地图上的红线是两国的界线。|Dìtú shang de hóngxiàn shì liǎng guó de jièxiàn.|Garis merah di peta adalah batas kedua negara.
冬天，候鸟迁移到南方。|Dōngtiān, hòuniǎo qiānyí dào nánfāng.|Musim dingin burung migran berpindah ke selatan.` },
      { t: 'Pemandangan: 秀丽, 秀美, 风貌, 环绕, 天地, 纵横交错', zh: '风景秀丽 · 群山环绕', p: '',
        ex: `桂林山水秀丽，好像画里的天地。|Guìlín shānshuǐ xiùlì, hǎoxiàng huà li de tiāndì.|Pemandangan Guilin permai, seperti dunia dalam lukisan.
古城四周群山环绕，保留着原来的风貌。|Gǔchéng sì zhōu qúnshān huánrào, bǎoliú zhe yuánlái de fēngmào.|Kota kuno itu dikelilingi pegunungan dan masih mempertahankan rupa aslinya.
水乡的小河纵横交错，景色秀美。|Shuǐxiāng de xiǎohé zòng héng jiāo cuò, jǐngsè xiùměi.|Di desa air, sungai-sungai kecil silang-menyilang, pemandangannya elok.` }
    ],
    dialogs: [
      { title: 'Di puncak', lines: `
A|终于到山顶了！风景真秀丽。|Zhōngyú dào shāndǐng le! Fēngjǐng zhēn xiùlì.|Akhirnya sampai puncak! Pemandangannya permai.
B|我只看见雾。|Wǒ zhǐ kànjiàn wù.|Aku cuma lihat kabut.
A|你要用心看，雾后面是连绵的雪山。|Nǐ yào yòngxīn kàn, wù hòumiàn shì liánmián de xuěshān.|Lihatlah dengan hati, di balik kabut ada pegunungan salju.
B|你怎么知道的？|Nǐ zěnme zhīdào de?|Dari mana kamu tahu?
A|手机上的照片就是这样。|Shǒujī shang de zhàopiàn jiù shì zhèyàng.|Di foto di ponsel begitu.
B|早说嘛，我在家里也能用心看！|Zǎo shuō ma, wǒ zài jiā li yě néng yòngxīn kàn!|Bilang dari tadi, di rumah pun aku bisa melihat dengan hati!` }
    ],
    reading: { title: '八八四八点八六', id: '8848,86', lines: `
珠穆朗玛峰在中国和尼泊尔的交界处，是世界上最高的山峰。可是，它到底有多高呢？|Zhūmùlǎngmǎ Fēng zài Zhōngguó hé Níbó'ěr de jiāojièchù, shì shìjiè shang zuì gāo de shānfēng. Kěshì, tā dàodǐ yǒu duō gāo ne?|Gunung Everest di perbatasan Tiongkok dan Nepal adalah puncak tertinggi di dunia. Namun, berapa tepatnya tingginya?
一九七五年，中国测量队把一个红色的金属架子背上了山顶，测出高度是八八四八点一三米。|Yī jiǔ qī wǔ nián, Zhōngguó cèliángduì bǎ yí ge hóngsè de jīnshǔ jiàzi bēishàng le shāndǐng, cèchū gāodù shì bā bā sì bā diǎn yī sān mǐ.|Tahun 1975 tim pengukur Tiongkok memanggul rangka logam merah ke puncak dan mendapat angka 8.848,13 meter.
二〇二〇年五月，新的队伍又出发了。因为天气不好，他们两次往上走，两次退了回来。|Èr líng èr líng nián wǔyuè, xīn de duìwu yòu chūfā le. Yīnwèi tiānqì bù hǎo, tāmen liǎng cì wǎng shàng zǒu, liǎng cì tuì le huílai.|Mei 2020 tim baru berangkat lagi. Karena cuaca buruk, dua kali mereka naik, dua kali mundur.
五月二十七日上午，八名队员终于站在了山顶。那里又冷又缺氧，一般人停留几分钟就受不了，他们却工作了一百五十分钟。|Wǔyuè èrshíqī rì shàngwǔ, bā míng duìyuán zhōngyú zhàn zài le shāndǐng. Nàlǐ yòu lěng yòu quēyǎng, yìbān rén tíngliú jǐ fēnzhōng jiù shòubuliǎo, tāmen què gōngzuò le yìbǎi wǔshí fēnzhōng.|Pada 27 Mei pagi, delapan anggota tim akhirnya berdiri di puncak. Di sana dingin dan kurang oksigen, orang biasa tak tahan lebih dari beberapa menit, tetapi mereka bekerja 150 menit.
为了操作仪器，有的队员脱掉了厚厚的手套。|Wèile cāozuò yíqì, yǒude duìyuán tuōdiào le hòuhòu de shǒutào.|Demi mengoperasikan alat, ada anggota yang melepas sarung tangan tebalnya.
同年十二月八日，中国和尼泊尔共同宣布：珠峰的高度是八八四八点八六米。|Tóngnián shí'èr yuè bā rì, Zhōngguó hé Níbó'ěr gòngtóng xuānbù: Zhūfēng de gāodù shì bā bā sì bā diǎn bā liù mǐ.|Pada 8 Desember tahun itu, Tiongkok dan Nepal bersama-sama mengumumkan: tinggi Everest 8.848,86 meter.
这座山是印度板块和欧亚板块碰撞形成的，到今天还在慢慢变化。所以，以后的人也许还要再去量一次。|Zhè zuò shān shì Yìndù bǎnkuài hé ŌuYà bǎnkuài pèngzhuàng xíngchéng de, dào jīntiān hái zài mànmàn biànhuà. Suǒyǐ, yǐhòu de rén yěxǔ hái yào zài qù liáng yí cì.|Gunung ini terbentuk dari tumbukan lempeng India dan Eurasia, dan sampai kini masih berubah perlahan. Jadi, kelak mungkin orang harus mengukurnya lagi.`,
      qs: [
        ['一九七五年测出的高度是多少？', '八八四八点一三米', '八八四八点八六米', '八八四四点四三米', '九千米', 'Teks: 测出高度是八八四八点一三米。'],
        ['二〇二〇年的队伍为什么退回来两次？', '天气不好', '有人生病', '仪器坏了', '找不到路', 'Teks: 因为天气不好，他们两次往上走，两次退了回来。'],
        ['队员在山顶工作了多长时间？', '一百五十分钟', '几分钟', '一整天', '二十七分钟', 'Teks: 他们却工作了一百五十分钟。'],
        ['为什么以后还要再量？', '山还在慢慢变化', '数字写错了', '没有人记得', '尼泊尔不同意', 'Teks: 到今天还在慢慢变化。']
      ] },
    note: `<p>Tinggi 8.848,86 m diumumkan bersama pada 8 Desember 2020. Pengukuran Tiongkok tahun 2005 menghasilkan 8.844,43 m karena yang diukur adalah batu di puncak, tanpa lapisan salju.</p>
<p>Kosakata bantu: <b>泥沙</b> (níshā) lumpur dan pasir, <b>溅</b> (jiàn) memercik, <b>候鸟</b> (hòuniǎo) burung migran, <b>盘旋</b> (pánxuán) berputar di udara, <b>雾</b> (wù) kabut, <b>金属</b> (jīnshǔ) logam, <b>缺氧</b> (quē yǎng) kekurangan oksigen, <b>操作</b> (cāozuò) mengoperasikan.</p>
<p>Kata dari pelajaran berikutnya: <b>发光</b> (fāguāng) bercahaya, <b>一面</b> (yímiàn) satu sisi, <b>上映</b> (shàngyìng) tayang, <b>泥土</b> (nítǔ) tanah, <b>汗水</b> (hànshuǐ) keringat, <b>同年</b> (tóngnián) tahun yang sama.</p>`
  },
  {
    id: '7-20', title: 'Cuaca dan bencana', zh: '水旱从人的都江堰',
    goals: ['Menggambarkan cuaca indah dan cuaca buruk', 'Membicarakan bencana, penyelamatan dan korban', 'Membaca kisah bendungan Dujiangyan'],
    words: `
暴风骤雨|bào fēng zhòu yǔ|badai dahsyat|7
避难|bìnàn|mengungsi|7
彩霞|cǎixiá|langit senja berwarna|7
刺骨|cìgǔ|menusuk tulang|7
打捞|dǎlāo|mengangkat dari air|7
大面积|dàmiànjī|area luas|7
倒塌|dǎotā|runtuh|7
断裂|duànliè|patah, retak|7
躲避|duǒbì|menghindar|7
防汛|fángxùn|pencegahan banjir|7
风和日丽|fēng hé rì lì|cerah berangin sepoi|7
风浪|fēnglàng|angin dan ombak|7
风力|fēnglì|kekuatan angin|7
风沙|fēngshā|badai pasir|7
风雨|fēngyǔ|angin dan hujan|7
赶赴|gǎnfù|bergegas ke|7
赶往|gǎnwǎng|bergegas menuju|7
海啸|hǎixiào|tsunami|7
旱|hàn|kering (tanpa hujan)|7
旱灾|hànzāi|bencana kekeringan|7
结冰|jiébīng|membeku|7
空难|kōngnàn|kecelakaan pesawat|7
口子|kǒuzi|celah, luka terbuka|7
涝|lào|tergenang banjir|7
凉爽|liángshuǎng|sejuk|7
裂缝|lièfèng|retakan|7
朦胧|ménglóng|samar berkabut|7
明朗|mínglǎng|cerah, jelas|7
明媚|míngmèi|cerah indah|7
暖烘烘|nuǎnhōnghōng|hangat nyaman|7
扑面而来|pū miàn ér lái|menerpa wajah|7
气息|qìxī|napas, aroma|7
清脆|qīngcuì|nyaring jernih|7
清凉|qīngliáng|segar dingin|7
清新|qīngxīn|segar|7
瑞雪|ruìxuě|salju pembawa berkah|7
丧生|sàngshēng|tewas|7
湿度|shīdù|kelembapan|7
疏散|shūsàn|mengevakuasi|7
霜|shuāng|embun beku|7
水温|shuǐwēn|suhu air|7
四季|sìjì|empat musim|7
搜救|sōujiù|mencari dan menyelamatkan|7
搜寻|sōuxún|mencari|7
逃生|táoshēng|menyelamatkan diri|7
突发|tūfā|terjadi mendadak|7
突如其来|tū rú qí lái|datang tiba-tiba|7
危及|wēijí|membahayakan|7
危急|wēijí|genting|7
响起|xiǎngqǐ|mulai berbunyi|7
幸存|xìngcún|selamat (dari bencana)|7
幸好|xìnghǎo|untunglah|7
幸免|xìngmiǎn|lolos dari bahaya|7
旭日|xùrì|matahari terbit|7
淹|yān|terendam|7
阴暗|yīn'àn|gelap suram|7
营救|yíngjiù|menyelamatkan|7
遇难|yùnàn|tewas dalam bencana|7
遇险|yùxiǎn|dalam bahaya|7
震|zhèn|berguncang|7
震动|zhèndòng|getaran, mengguncang|7
拯救|zhěngjiù|menyelamatkan|7
灼热|zhuórè|panas membakar|7`,
    grammar: [
      { t: 'Cuaca indah: 四季, 风和日丽, 明媚, 明朗, 凉爽, 清凉, 清新, 旭日, 彩霞', zh: '阳光明媚 · 空气清新', p: '',
        ex: `昆明四季如春，夏天很凉爽。|Kūnmíng sìjì rúchūn, xiàtiān hěn liángshuǎng.|Kunming seperti musim semi sepanjang tahun, musim panasnya sejuk.
今天风和日丽，阳光明媚，去公园吧！|Jīntiān fēng hé rì lì, yángguāng míngmèi, qù gōngyuán ba!|Hari ini cerah dan berangin lembut, ayo ke taman!
旭日从海上升起，天边一片彩霞。|Xùrì cóng hǎi shang shēngqǐ, tiānbiān yí piàn cǎixiá.|Matahari pagi terbit dari laut, ufuk penuh awan berwarna.
雨后，空气清新，天空也明朗了。|Yǔ hòu, kōngqì qīngxīn, tiānkōng yě mínglǎng le.|Setelah hujan udara segar dan langit pun cerah.
树下很清凉，鸟叫声清脆好听。|Shùxià hěn qīngliáng, niǎojiàoshēng qīngcuì hǎo tīng.|Di bawah pohon sejuk, kicau burung nyaring merdu.
一打开窗，春天的气息扑面而来。|Yì dǎkāi chuāng, chūntiān de qìxī pū miàn ér lái.|Begitu jendela dibuka, hawa musim semi menerpa wajah.` },
      { t: 'Dingin dan panas: 刺骨, 结冰, 霜, 瑞雪, 暖烘烘, 灼热, 水温, 湿度', zh: '寒风刺骨 · 湿度很大', p: '',
        ex: `寒风刺骨，河面都结冰了。|Hánfēng cìgǔ, hémiàn dōu jiébīng le.|Angin dingin menusuk tulang, permukaan sungai membeku.
早晨，草地上有一层白霜。|Zǎochén, cǎodì shang yǒu yì céng báishuāng.|Pagi hari di rumput ada selapis embun beku putih.
俗话说“瑞雪兆丰年”，农民最喜欢冬天的雪。|Súhuàshuō "ruìxuězhàofēngnián", nóngmín zuì xǐhuan dōngtiān de xuě.|Kata pepatah “salju baik pertanda panen baik”; petani paling suka salju musim dingin.
屋里暖烘烘的，外面却是灼热的反面。|Wū li nuǎnhōnghōng de, wàimiàn què shì zhuórè de fǎnmiàn.|Di dalam rumah hangat, di luar justru kebalikan dari panas terik.
南方湿度大，水温二十度也觉得冷。|Nánfāng shīdù dà, shuǐwēn èrshí dù yě juéde lěng.|Di selatan kelembapannya tinggi, air dua puluh derajat pun terasa dingin.` },
      { t: 'Angin dan hujan: 暴风骤雨, 风雨, 风力, 风浪, 风沙, 朦胧, 阴暗', zh: '风力八级 · 经历风雨', p: '',
        ex: `天色突然阴暗下来，暴风骤雨就要来了。|Tiānsè tūrán yīn'àn xiàlai, bào fēng zhòu yǔ jiù yào lái le.|Langit tiba-tiba gelap, badai hujan segera datang.
海上风力八级，风浪很大，渔船都回港了。|Hǎi shang fēnglì bā jí, fēnglàng hěn dà, yúchuán dōu huígǎng le.|Di laut angin berkekuatan delapan, ombak besar, kapal nelayan kembali ke pelabuhan.
春天北方风沙大，出门要戴口罩。|Chūntiān běifāng fēngshā dà, chū mén yào dài kǒuzhào.|Musim semi di utara banyak badai pasir, keluar rumah harus bermasker.
月光朦胧，看不清路。|Yuèguāng ménglóng, kàn bu qīng lù.|Cahaya bulan samar, jalan tak terlihat jelas.
他们一起经历了三十年的风雨。|Tāmen yìqǐ jīnglì le sānshí nián de fēngyǔ.|Mereka bersama melewati tiga puluh tahun suka duka.` },
      { t: 'Kering dan banjir: 旱, 旱灾, 涝, 防汛, 淹, 水温, 大面积', zh: '抗旱 · 大面积停电', p: '',
        ex: `北方常旱，南方常涝，这是个老问题。|Běifāng cháng hàn, nánfāng cháng lào, zhè shì ge lǎo wèntí.|Utara sering kekeringan, selatan sering banjir, ini masalah lama.
旱灾让大面积的庄稼死了。|Hànzāi ràng dàmiànjī de zhuāngjia sǐ le.|Kekeringan mematikan tanaman di areal luas.
每年夏天，沿江的城市都要防汛。|Měi nián xiàtiān, yánjiāng de chéngshì dōu yào fángxùn.|Setiap musim panas kota-kota di tepi sungai harus siaga banjir.
大水淹了村子，房子倒塌了一半。|Dà shuǐyān le cūnzi, fángzi dǎotā le yíbàn.|Air bah merendam desa, separuh rumah roboh.` },
      { t: 'Gempa dan tsunami: 震, 震动, 海啸, 断裂, 裂缝, 口子, 突发, 突如其来', zh: '突如其来的灾难 · 墙上的裂缝', p: '',
        ex: `半夜，房子突然震动起来，墙上出现了裂缝。|Bàn yè, fángzi tūrán zhèndòng qǐlai, qiáng shang chūxiàn le lièfèng.|Tengah malam rumah tiba-tiba berguncang, dinding retak.
桌上的碗都震碎了，水管也断裂了。|Zhuō shang de wǎn dōu zhèn suì le, shuǐguǎn yě duànliè le.|Mangkuk di meja pecah terguncang, pipa air pun patah.
海底地震引起了海啸，海水冲开了一个大口子。|Hǎidǐ dìzhèn yǐnqǐ le hǎixiào, hǎishuǐ chōngkāi le yí ge dà kǒuzi.|Gempa bawah laut memicu tsunami, air laut menjebol tanggul.
面对突如其来的灾难，大家没有慌乱。|Miànduì tū rú qí lái de zāinàn, dàjiā méiyǒu huāngluàn.|Menghadapi bencana mendadak, mereka tidak panik.
警报一响起，学生就按计划疏散。|Jǐngbào yì xiǎngqǐ, xuésheng jiù àn jìhuà shūsàn.|Begitu alarm berbunyi, siswa dievakuasi sesuai rencana.` },
      { t: 'Menyelamatkan diri: 避难, 躲避, 逃生, 幸好, 幸免, 幸存, 危急, 危及', zh: '紧急避难 · 幸存者', p: '',
        ex: `幸好大家及时逃生，没有人受伤。|Xìnghǎo dàjiā jíshí táoshēng, méiyǒu rén shòu shāng.|Untung semua sempat menyelamatkan diri, tak ada yang luka.
为了躲避洪水，村民到学校避难。|Wèile duǒbì hóngshuǐ, cūnmín dào xuéxiào bìnàn.|Demi menghindari banjir, warga mengungsi ke sekolah.
在那个危急的时刻，他先救了邻居的孩子。|Zài nàge wēijí de shíkè, tā xiān jiù le línjū de háizi.|Di saat genting itu dia lebih dulu menyelamatkan anak tetangga.
烟雾已经危及生命，必须马上离开。|Yānwù yǐjīng wēijí shēngmìng, bìxū mǎshàng líkāi.|Asap sudah membahayakan nyawa, harus segera pergi.
整条街都烧了，只有这家书店幸免。|Zhěngtiáo jiē dōu shāo le, zhǐyǒu zhè jiā shūdiàn xìngmiǎn.|Seluruh jalan terbakar, hanya toko buku ini yang selamat.` },
      { t: 'Menolong korban: 搜救, 搜寻, 营救, 拯救, 打捞, 赶赴, 赶往, 遇难, 遇险, 丧生, 空难', zh: '赶赴现场 · 营救成功', p: '',
        ex: `救援队连夜赶赴灾区，搜寻幸存者。|Jiùyuánduì liányè gǎnfù zāiqū, sōuxún xìngcúnzhě.|Tim penyelamat berangkat malam itu juga ke daerah bencana mencari korban selamat.
搜救犬在石头下面发现了一个小女孩儿。|Sōujiù quǎn zài shítou xiàmiàn fāxiàn le yí ge xiǎo nǚháir.|Anjing penyelamat menemukan seorang gadis kecil di bawah reruntuhan.
渔民遇险以后，直升机赶往海上营救。|Yúmín yùxiǎn yǐhòu, zhíshēngjī gǎnwǎng hǎi shang yíngjiù.|Setelah nelayan mendapat celaka, helikopter bergegas ke laut menyelamatkan.
空难中有三人遇难，两人幸存。|Kōngnàn zhōng yǒu sān rén yùnàn, liǎng rén xìngcún.|Dalam kecelakaan pesawat itu tiga orang tewas, dua selamat.
火灾让五个人丧生，全城都很悲痛。|Huǒzāi ràng wǔ ge rén sàngshēng, quán chéng dōu hěn bēitòng.|Kebakaran merenggut lima nyawa, seluruh kota berduka.
工人用机器把沉船打捞上来。|Gōngrén yòng jīqì bǎ chénchuán dǎlāo shànglai.|Pekerja mengangkat kapal karam dengan mesin.
医生拯救了无数的生命。|Yīshēng zhěngjiù le wúshù de shēngmìng.|Dokter menyelamatkan nyawa yang tak terhitung.` }
    ],
    dialogs: [
      { title: 'Ramalan cuaca', lines: `
A|天气预报说今天风和日丽。|Tiānqì yùbào shuō jīntiān fēng hé rì lì.|Kata ramalan cuaca hari ini cerah dan berangin lembut.
B|那为什么外面在下暴雨？|Nà wèishénme wàimiàn zài xià bàoyǔ?|Lalu kenapa di luar hujan badai?
A|可能是突发情况。|Kěnéng shì tūfā qíngkuàng.|Mungkin keadaan mendadak.
B|你带伞了吗？|Nǐ dài sǎn le ma?|Kamu bawa payung?
A|没有，我相信天气预报。|Méiyǒu, wǒ xiāngxìn tiānqì yùbào.|Tidak, aku percaya ramalan cuaca.
B|幸好我不信，来，一起躲避吧。|Xìnghǎo wǒ bú xìn, lái, yìqǐ duǒbì ba.|Untung aku tidak percaya. Sini, berteduh bersama.` }
    ],
    reading: { title: '水旱从人的都江堰', id: 'Dujiangyan, air tunduk pada manusia', lines: `
两千多年以前，四川的岷江常常带来灾难：雨季大水淹没田地，旱季又没有水种庄稼。|Liǎngqiān duō nián yǐqián, Sìchuān de Mín Jiāng chángcháng dài lái zāinàn: yǔjì dàshuǐ yānmò tiándì, hànjì yòu méiyǒu shuǐ zhòng zhuāngjia.|Lebih dari dua ribu tahun lalu Sungai Min di Sichuan sering membawa bencana: musim hujan banjir merendam sawah, musim kering tak ada air untuk bertanam.
战国末年，李冰来到这里做官。他和儿子沿着江走了很远，仔细研究水的流向。|Zhànguó mònián, Lǐ Bīng láidào zhèlǐ zuò guān. Tā hé érzi yán zhe Jiāng zǒu le hěn yuǎn, zǐxì yánjiū shuǐ de liúxiàng.|Pada akhir zaman Negara Berperang Li Bing menjabat di sini. Dia dan putranya menyusuri sungai jauh-jauh, meneliti arah aliran air.
一般人治水，会建一座大坝把水拦住。李冰却没有拦水，而是请水“分家”。|Yìbān rén zhì shuǐ, huì jiàn yí zuò dàbà bǎ shuǐ lánzhù. Lǐ Bīng què méiyǒu lán shuǐ, ér shì qǐng shuǐ "fēnjiā".|Orang biasa mengatasi air dengan membangun bendungan. Li Bing justru tidak membendung, melainkan menyuruh air “berpisah rumah”.
他在江中间修了一道堤，前面像鱼的嘴，所以叫“鱼嘴”。鱼嘴把江水分成两半：外江排洪水，内江引水灌田。|Tā zài jiāng zhōngjiān xiū le yí dào dī, qiánmiàn xiàng yú de zuǐ, suǒyǐ jiào "yú zuǐ". Yú zuǐ bǎ jiāngshuǐ fēnchéng liǎng bàn: wàijiāng pái hóngshuǐ, nèijiāng yǐn shuǐ guàn tián.|Di tengah sungai dia membangun tanggul yang ujungnya seperti mulut ikan, maka disebut “鱼嘴”. Ia membelah air jadi dua: sungai luar membuang banjir, sungai dalam mengairi sawah.
要让水流进平原，还得打开一座山。那时没有炸药，工人就先用火烧石头，再浇冷水，让石头自己裂开。|Yào ràng shuǐ liújìn píngyuán, hái děi dǎkāi yí zuò shān. Nà shí méiyǒu zhàyào, gōngrén jiù xiān yòng huǒshāo shítou, zài jiāo lěngshuǐ, ràng shítou zìjǐ lièkāi.|Agar air masuk ke dataran, sebuah bukit harus dibuka. Saat itu belum ada bahan peledak, maka pekerja membakar batu lalu menyiramnya dengan air dingin sampai retak sendiri.
从此，成都平原“水旱从人”，不再怕旱，也不再怕涝，成了富饶的“天府之国”。|Cóngcǐ, Chéngdū Píngyuán "shuǐhàn cóng rén", bú zài pà hàn, yě bú zài pà lào, chéng le fùráo de "tiānfǔ zhī guó".|Sejak itu di Dataran Chengdu “banjir dan kering tunduk pada manusia”; tak lagi takut kekeringan maupun banjir, dan menjadi “negeri surgawi” yang subur.
两千多年过去了，都江堰还在工作。二〇〇〇年，它成为世界文化遗产。|Liǎngqiān duō nián guòqù le, Dūjiāngyàn hái zài gōngzuò. Èr líng líng líng nián, tā chéngwéi shìjiè wénhuà yíchǎn.|Lebih dari dua ribu tahun berlalu, Dujiangyan masih bekerja. Tahun 2000 ia menjadi warisan budaya dunia.`,
      qs: [
        ['岷江以前常常带来什么？', '灾难', '金子', '很多鱼', '客人', 'Teks: 四川的岷江常常带来灾难'],
        ['李冰治水的办法有什么特别？', '不拦水，而是分水', '建了一座大坝', '把江水排干', '让村民搬走', 'Teks: 李冰却没有拦水，而是请水“分家”。'],
        ['为什么叫“鱼嘴”？', '前面像鱼的嘴', '那里鱼很多', '李冰爱吃鱼', '是一条鱼发现的', 'Teks: 前面像鱼的嘴，所以叫“鱼嘴”。'],
        ['没有炸药，怎么打开山？', '先用火烧，再浇冷水', '用手慢慢挖', '等地震', '用大船撞', 'Teks: 工人就先用火烧石头，再浇冷水']
      ] },
    note: `<p>Dujiangyan dibangun sekitar tahun 256 SM. Ungkapan <b>“水旱从人”</b> berasal dari catatan sejarah 《华阳国志》 (Huáyáng Guó Zhì) dari abad ke-4. Tokoh putra Li Bing, Erlang, lebih banyak hidup dalam legenda.</p>
<p>Kosakata bantu: <b>警报</b> (jǐngbào) alarm, <b>洪水</b> (hóngshuǐ) banjir, <b>烟雾</b> (yānwù) asap, <b>灾区</b> (zāiqū) daerah bencana, <b>坝</b> (bà) bendungan, <b>堤</b> (dī) tanggul, <b>炸药</b> (zhàyào) bahan peledak, <b>浇</b> (jiāo) menyiram, <b>灌</b> (guàn) mengairi, <b>富饶</b> (fùráo) subur makmur.</p>
<p>Kata dari pelajaran berikutnya: <b>俗话说</b> (súhuàshuō) kata pepatah, <b>度</b> (dù) derajat, batas, <b>连夜</b> (liányè) malam itu juga.</p>`
  }
);
