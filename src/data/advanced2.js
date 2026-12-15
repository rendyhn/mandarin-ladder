/* Tahap 6–7: guide stages for HSK 6 and HSK 3.0 level 7–9. */
stage({
  id: 's6', no: 6, guide: true, name: 'Mahir', zh: '高级', lv: 'var(--lv6)',
  targets: ['HSK 6', 'HSK 3.0 · 5–6'],
  blurb: 'Dari ±2.500 ke 5.000+ kata. Gaya bahasa formal, 成语 (idiom empat karakter), membaca cepat teks panjang, dan meringkas artikel 1.000 karakter.',
  html: () => `
<h2>Gambaran level</h2>
<p>HSK 6 (2.0) menguji <b>5.000+ kata</b>, level tertinggi di format lama. Di HSK 3.0 kemampuan ini setara level 5 (3.600 kata) sampai level 6 (5.400 kata). Kamu sudah bisa membaca berita, novel populer dan dokumen kerja, serta mengikuti kuliah dalam bahasa Mandarin.</p>
${BOX('key', 'Target kemampuan', `<ul>
<li>Memahami ceramah, debat dan siaran berita dengan kecepatan asli.</li>
<li>Membaca artikel panjang dengan cepat dan menemukan kesalahan tata bahasa dalam kalimat (bagian 病句 di HSK 6).</li>
<li>Meringkas (缩写) teks naratif ±1.000 karakter menjadi ±400 karakter dalam 35 menit, tanpa melihat teks aslinya lagi.</li>
<li>Memakai 成语 dan kosakata tulis secara tepat.</li></ul>`)}
<h3>Tugas menulis HSK 6: 缩写 (meringkas)</h3>
<ol><li><b>10 menit membaca.</b> Teks dibaca sekali, lalu diambil kembali. Catat dalam kepala: <i>siapa, di mana, apa masalahnya, bagaimana berakhir, apa pesannya</i>.</li>
<li><b>35 menit menulis.</b> ±400 karakter, beri judul sendiri. Pakai kalimat sendiri; nama dan angka penting harus benar.</li>
<li><b>Struktur aman:</b> latar (1–2 kalimat) → masalah → usaha/titik balik → akhir → makna (satu kalimat penutup).</li>
<li>Hanzi yang lupa: ganti dengan kata lain yang kamu yakin. Jangan menulis pinyin.</li></ol>
<h3>Kalimat salah (病句): jenis kesalahan yang sering diuji</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Jenis</th><th>Contoh salah → benar</th></tr></thead><tbody>
<tr><td>Kolokasi salah</td><td>提高水平 ✓ / <s>提高环境</s> → 改善环境</td></tr>
<tr><td>Kata berlebih</td><td><s>大约三十人左右</s> → 大约三十人 / 三十人左右</td></tr>
<tr><td>Bagian kalimat hilang</td><td><s>通过这次活动，使我明白了很多</s> → 这次活动使我明白了很多</td></tr>
<tr><td>Urutan kata</td><td><s>我们讨论并听取了他的报告</s> → 我们听取并讨论了他的报告</td></tr>
<tr><td>Logika positif/negatif</td><td><s>防止不再发生</s> → 防止再次发生</td></tr>
</tbody></table></div>
<h3>Strategi belajar</h3>
<ul><li><b>Membaca ekstensif:</b> novel populer, kolom opini, situs berita. Target 3.000+ karakter per hari.</li>
<li><b>成语:</b> pelajari 5 per minggu lengkap dengan cerita asalnya; banyak 成语 berasal dari kisah sejarah.</li>
<li><b>Kosakata dari konteks:</b> pada level ini sebagian besar kata baru lebih efektif dipelajari dari bacaan, bukan dari daftar.</li>
<li><b>Ringkasan mingguan:</b> baca satu cerita, tutup, tulis ringkasan 400 karakter dalam 35 menit.</li></ul>
<h3>成语 yang sering muncul</h3>
${EX(`一举两得|yì jǔ liǎng dé|sekali tindakan dua hasil (sekali dayung dua pulau terlampaui)
半途而废|bàn tú ér fèi|berhenti di tengah jalan
千方百计|qiān fāng bǎi jì|dengan segala cara
自言自语|zì yán zì yǔ|berbicara sendiri
画蛇添足|huà shé tiān zú|melakukan hal yang tidak perlu dan merusak (menggambar ular lalu menambahkan kaki)
守株待兔|shǒu zhū dài tù|menunggu keberuntungan tanpa berusaha
一路平安|yí lù píng'ān|selamat jalan
津津有味|jīnjīn yǒu wèi|dengan sangat menikmati
络绎不绝|luòyì bù jué|datang terus tanpa henti (pengunjung)
举世闻名|jǔ shì wén míng|terkenal di seluruh dunia
各种各样|gè zhǒng gè yàng|bermacam-macam
不知不觉|bù zhī bù jué|tanpa disadari
实事求是|shí shì qiú shì|berpegang pada fakta
全力以赴|quán lì yǐ fù|mengerahkan seluruh tenaga`)}
`,
  grammarGuide: [
    { t: 'Kata depan formal: 以, 于, 予以', zh: '以 · 于', p: '以 = dengan/sebagai; 于 = di/pada/dari (gaya tulis); 予以 = memberikan (resmi).', ex: `长城以其悠久的历史闻名于世。|Chángchéng yǐ qí yōujiǔ de lìshǐ wénmíng yú shì.|Tembok Besar terkenal di dunia karena sejarahnya yang panjang.
对于优秀的学生，学校将予以奖励。|Duìyú yōuxiù de xuésheng, xuéxiào jiāng yǔyǐ jiǎnglì.|Bagi siswa berprestasi, sekolah akan memberi penghargaan.` },
    { t: 'Penanda waktu tulis: 曾, 将, 已', zh: '曾 · 将 · 已', p: 'Versi tulis dari 曾经, 将要, 已经.', ex: `他曾在国外工作多年，现已回国。|Tā céng zài guówài gōngzuò duō nián, xiàn yǐ huí guó.|Dia pernah bekerja di luar negeri bertahun-tahun, kini sudah pulang.
会议将于明天上午举行。|Huìyì jiāng yú míngtiān shàngwǔ jǔxíng.|Rapat akan diadakan besok pagi.` },
    { t: 'Kalau tidak …: 要不是 … (就) …', zh: '要不是', p: 'Pengandaian berlawanan fakta.', ex: `要不是你提醒我，我就忘了。|Yàobúshì nǐ tíxǐng wǒ, wǒ jiù wàng le.|Kalau bukan karena kamu mengingatkan, saya sudah lupa.` },
    { t: 'Bukan … melainkan …: 不是 … 而是 …', zh: '不是……而是', p: '', ex: `成功的关键不是聪明，而是坚持。|Chénggōng de guānjiàn bú shì cōngming, ér shì jiānchí.|Kunci keberhasilan bukan kepintaran, melainkan ketekunan.` },
    { t: 'Baik … maupun …: 无论是 … 还是 …', zh: '无论是……还是', p: '', ex: `无论是学生还是老师，都很喜欢这个活动。|Wúlùn shì xuésheng háishi lǎoshī, dōu hěn xǐhuan zhège huódòng.|Baik siswa maupun guru, semuanya menyukai kegiatan ini.` },
    { t: 'Dengan demikian: 由此可见, 换句话说', zh: '由此可见', p: 'Penghubung paragraf dalam esai.', ex: `由此可见，环境保护是每个人的责任。|Yóucǐ kějiàn, huánjìng bǎohù shì měi ge rén de zérèn.|Dengan demikian terlihat bahwa menjaga lingkungan adalah tanggung jawab setiap orang.
换句话说，我们必须改变生活方式。|Huàn jù huà shuō, wǒmen bìxū gǎibiàn shēnghuó fāngshì.|Dengan kata lain, kita harus mengubah gaya hidup.` },
    { t: 'Tidak bisa tidak: 不免, 难免, 未免', zh: '难免 · 未免', p: '难免 = tak terhindarkan; 未免 = agak terlalu (kritik halus).', ex: `第一次上台，难免有点儿紧张。|Dì-yī cì shàng tái, nánmiǎn yǒudiǎnr jǐnzhāng.|Pertama kali naik panggung, wajar agak gugup.
你这样说未免太早了。|Nǐ zhèyàng shuō wèimiǎn tài zǎo le.|Kamu bicara begitu agak terlalu cepat.` },
    { t: 'Dua kali negatif = positif kuat', zh: '双重否定', p: '不得不, 非 … 不可, 不能不, 没有 … 不.', ex: `这件事非你去不可。|Zhè jiàn shì fēi nǐ qù bùkě.|Urusan ini harus kamu yang pergi.
没有人不喜欢他。|Méiyǒu rén bù xǐhuan tā.|Tidak ada orang yang tidak menyukainya.` }
  ],
  core: `
颁布|bānbù|mengumumkan (peraturan)|6
包袱|bāofu|beban (pikiran)|6
保障|bǎozhàng|menjamin; jaminan|6
爆发|bàofā|meletus, pecah|6
本能|běnnéng|naluri|6
弊端|bìduān|kelemahan, ekses|6
摒弃|bìngqì|meninggalkan, membuang|6
博大精深|bódà jīngshēn|luas dan mendalam|6
不可思议|bù kě sīyì|tak terbayangkan|6
层出不穷|céng chū bù qióng|muncul terus-menerus|6
倡导|chàngdǎo|menganjurkan|6
沉思|chénsī|merenung|6
承担|chéngdān|memikul (tanggung jawab)|6
崇高|chónggāo|luhur|6
筹备|chóubèi|mempersiapkan|6
储存|chǔcún|menyimpan|6
传承|chuánchéng|mewariskan|6
淡化|dànhuà|meredupkan|6
颠覆|diānfù|menjungkirbalikkan|6
端正|duānzhèng|lurus, benar (sikap)|6
发扬|fāyáng|mengembangkan (tradisi)|6
繁荣|fánróng|makmur|6
奋斗|fèndòu|berjuang|6
风气|fēngqì|kebiasaan masyarakat|6
复兴|fùxīng|kebangkitan|6
干预|gānyù|campur tangan|6
高尚|gāoshàng|mulia|6
格局|géjú|pola, tatanan|6
公正|gōngzhèng|adil|6
巩固|gǒnggù|memperkuat|6
贯彻|guànchè|melaksanakan sepenuhnya|6
规范|guīfàn|standar, norma|6
核心|héxīn|inti|6
和谐|héxié|harmonis|6
宏观|hóngguān|makro|6
缓解|huǎnjiě|meredakan|6
机制|jīzhì|mekanisme|6
激励|jīlì|memotivasi|6
继承|jìchéng|mewarisi|6
鉴定|jiàndìng|menilai, sertifikasi|6
借鉴|jièjiàn|mengambil pelajaran dari|6
局限|júxiàn|keterbatasan|6
开拓|kāituò|merintis|6
可持续|kě chíxù|berkelanjutan|6
扩散|kuòsàn|menyebar|6
理念|lǐniàn|filosofi, konsep|6
领域|lǐngyù|bidang|6
落实|luòshí|melaksanakan|6
弥补|míbǔ|menutupi (kekurangan)|6
模式|móshì|model, pola|6
凝聚|níngjù|menghimpun|6
潜力|qiánlì|potensi|6
倾向|qīngxiàng|kecenderungan|6
权益|quányì|hak dan kepentingan|6
认可|rènkě|mengakui|6
融合|rónghé|berpadu|6
深远|shēnyuǎn|jangka panjang (pengaruh)|6
实施|shíshī|menerapkan|6
视野|shìyě|wawasan|6
特色|tèsè|ciri khas|6
提倡|tíchàng|menganjurkan|6
统筹|tǒngchóu|mengoordinasikan|6
挽救|wǎnjiù|menyelamatkan|6
维护|wéihù|memelihara, membela|6
务必|wùbì|harus, mohon pastikan|6
相辅相成|xiāng fǔ xiāng chéng|saling melengkapi|6
协调|xiétiáo|mengoordinasikan; serasi|6
欣慰|xīnwèi|lega dan senang|6
迅速|xùnsù|cepat|6
衍生|yǎnshēng|turunan|6
意识|yìshi|kesadaran|6
优化|yōuhuà|mengoptimalkan|6
战略|zhànlüè|strategi|6
制约|zhìyuē|membatasi|6
主导|zhǔdǎo|memimpin, dominan|6
着重|zhuózhòng|menitikberatkan|6
自主|zìzhǔ|mandiri|6
综合|zōnghé|menyeluruh|6
总而言之|zǒng ér yán zhī|singkat kata|6
遵循|zūnxún|mengikuti (prinsip)|6`
});

stage({
  id: 's7', no: 7, guide: true, name: 'Profesional', zh: '高等', lv: 'var(--lv7)',
  targets: ['HSK 3.0 · 7–9'],
  blurb: 'Level baru HSK 3.0: ±11.000 kata, 3.000+ hanzi. Satu ujian, skor menentukan level 7, 8 atau 9. Termasuk berbicara dan menerjemahkan.',
  html: () => `
<h2>Apa itu HSK 7–9?</h2>
<p>HSK 7–9 (高等) adalah level teratas di <b>HSK 3.0</b>. Bukan tiga ujian terpisah: kamu mengikuti <b>satu ujian</b>, lalu skormu menentukan apakah kamu mencapai level 7, 8 atau 9. Ditujukan untuk mahasiswa pascasarjana di Tiongkok, penerjemah, diplomat dan sinolog.</p>
${BOX('key', 'Angka penting (silabus 2025)', `<ul>
<li>Kosakata kumulatif ±<b>11.000</b> kata; hanzi dikenali ±<b>3.088</b>, hanzi ditulis ±<b>1.200</b>; ±<b>593</b> poin tata bahasa.</li>
<li>Lima bagian: menyimak, membaca, menulis, berbicara, dan <b>menerjemahkan</b> (tulis dan lisan).</li>
<li>Durasi sekitar <b>3,5 jam</b>. Detail format di <a href="#/ujian/hsk30">panduan HSK 3.0</a>.</li></ul>`)}
<h3>Kemampuan yang diharapkan</h3>
<ul><li>Memahami kuliah akademik, debat, film dan acara tanpa subtitel, termasuk logat dan bahasa gaul umum.</li>
<li>Membaca karya ilmiah, laporan resmi dan sastra modern; mengenali gaya bahasa dan sindiran.</li>
<li>Menulis esai argumentatif dan laporan formal dengan struktur jelas (±600 karakter).</li>
<li>Menerjemahkan teks umum Mandarin ↔ bahasa ibu secara tertulis dan lisan.</li></ul>
<h3>Menulis esai argumentatif (议论文)</h3>
<ol><li><b>开头 (pembuka):</b> nyatakan posisi dengan jelas. 在当今社会，… 越来越受到人们的关注。我认为……</li>
<li><b>论据 (argumen 1–3):</b> 首先…… 其次…… 此外……; setiap argumen diberi contoh atau data.</li>
<li><b>反驳 (sanggahan):</b> 有人认为……，然而……</li>
<li><b>结尾 (penutup):</b> 综上所述 / 总而言之，…… beri saran atau harapan.</li></ol>
${EX(`在当今社会，人工智能越来越受到人们的关注。|Zài dāngjīn shèhuì, réngōng zhìnéng yuè lái yuè shòudào rénmen de guānzhù.|Dalam masyarakat masa kini, kecerdasan buatan makin mendapat perhatian.
有人认为它会代替人类的工作，然而我认为它更多的是一种工具。|Yǒu rén rènwéi tā huì dàitì rénlèi de gōngzuò, rán'ér wǒ rènwéi tā gèng duō de shì yì zhǒng gōngjù.|Ada yang berpendapat ia akan menggantikan pekerjaan manusia, namun saya berpendapat ia lebih merupakan alat.
综上所述，我们应该积极适应技术的发展。|Zōng shàng suǒ shù, wǒmen yīnggāi jījí shìyìng jìshù de fāzhǎn.|Dengan demikian, kita harus aktif beradaptasi dengan perkembangan teknologi.`)}
<h3>Menerjemahkan: prinsip 信、达、雅</h3>
<p>Prinsip klasik Yan Fu: <b>信</b> (setia pada makna), <b>达</b> (lancar dibaca), <b>雅</b> (elegan). Untuk ujian: utamakan makna yang tepat, lalu kalimat yang wajar dalam bahasa sasaran. Jangan menerjemahkan kata per kata; 成语 diterjemahkan maknanya, bukan gambarannya.</p>
<h3>Cara belajar di level ini</h3>
<ul><li><b>Bahan asli setiap hari:</b> 人民日报 atau 新华网 (bahasa resmi), podcast diskusi, kuliah daring universitas Tiongkok.</li>
<li><b>Bahasa klasik ringan (文言):</b> kenali kata fungsi 之、其、而、以、于、者、也, karena sering muncul dalam 成语 dan teks formal.</li>
<li><b>Latihan terjemahan:</b> ambil berita berbahasa Indonesia tentang Tiongkok, terjemahkan, lalu bandingkan dengan versi Mandarin.</li>
<li><b>Bicara terstruktur:</b> rekam pendapat 3 menit tentang isu sosial; pakai pola esai di atas secara lisan.</li></ul>
${BOX('tip', 'Catatan jujur', '<p>Level 7–9 butuh ribuan jam belajar. Situs ini memberi peta jalan, tata bahasa penting dan kosakata contoh. Untuk daftar resmi lengkap, gunakan <i>Standar Kemahiran Bahasa Mandarin untuk Pendidikan Internasional</i> (GF0025-2021) dan buku latihan resmi 2025.</p>')}
`,
  grammarGuide: [
    { t: 'Kata fungsi klasik: 之', zh: '之', p: '之 = 的 dalam gaya tulis/klasik, atau kata ganti “nya”.', ex: `这是成功之道。|Zhè shì chénggōng zhī dào.|Inilah jalan menuju keberhasilan.
我们应该以理服人，而不是以势压人。|Wǒmen yīnggāi yǐ lǐ fú rén, ér bú shì yǐ shì yā rén.|Kita harus meyakinkan orang dengan nalar, bukan menekan dengan kuasa.` },
    { t: 'Penekanan formal: 所 + kata kerja', zh: '所', p: '为 … 所 + V (pasif formal); 所 + V + 的 (yang di-…).', ex: `这种现象为大多数人所接受。|Zhè zhǒng xiànxiàng wéi dà duōshù rén suǒ jiēshòu.|Fenomena ini diterima oleh sebagian besar orang.
我们所做的一切都是为了未来。|Wǒmen suǒ zuò de yíqiè dōu shì wèile wèilái.|Segala yang kita lakukan adalah demi masa depan.` },
    { t: 'Kalimat bertingkat: 不仅 … 更 …, 尚且 … 何况 …', zh: '尚且……何况', p: '尚且 = bahkan … saja (premis ringan), 何况 = apalagi.', ex: `专家尚且解决不了，何况我们？|Zhuānjiā shàngqiě jiějué bu liǎo, hékuàng wǒmen?|Ahli saja tidak bisa memecahkannya, apalagi kita?` },
    { t: 'Konsesi tulis: 固然 … 但 …', zh: '固然', p: 'Mengakui satu sisi, lalu menekankan sisi lain.', ex: `经济发展固然重要，但环境保护同样不可忽视。|Jīngjì fāzhǎn gùrán zhòngyào, dàn huánjìng bǎohù tóngyàng bùkě hūshì.|Pembangunan ekonomi memang penting, tetapi perlindungan lingkungan juga tak boleh diabaikan.` },
    { t: 'Penutup esai: 综上所述, 归根结底', zh: '综上所述', p: '', ex: `归根结底，教育的目的是培养人。|Guī gēn jié dǐ, jiàoyù de mùdì shì péiyǎng rén.|Pada akhirnya, tujuan pendidikan adalah membina manusia.` }
  ],
  core: `
暧昧|àimèi|samar, ambigu|7
颁发|bānfā|menganugerahkan|7
弊病|bìbìng|penyakit (sosial), kelemahan|7
秉持|bǐngchí|memegang teguh|7
阐述|chǎnshù|menguraikan|7
诚然|chéngrán|memang benar|7
充斥|chōngchì|dipenuhi (hal negatif)|7
筹措|chóucuò|menggalang (dana)|7
雏形|chúxíng|bentuk awal|7
磋商|cuōshāng|berunding|7
殆尽|dàijìn|hampir habis|7
诋毁|dǐhuǐ|memfitnah|7
缔结|dìjié|menandatangani (perjanjian)|7
颠沛流离|diānpèi liúlí|hidup terlunta-lunta|7
斐然|fěirán|gemilang|7
赋予|fùyǔ|memberikan (makna, hak)|7
亘古|gèngǔ|sejak zaman dahulu|7
固然|gùrán|memang|7
归根结底|guī gēn jié dǐ|pada akhirnya|7
涵盖|hángài|mencakup|7
毫不犹豫|háo bù yóuyù|tanpa ragu|7
宏伟|hóngwěi|megah|7
讳言|huìyán|enggan menyebut|7
汲取|jíqǔ|menimba (pelajaran)|7
践行|jiànxíng|mempraktikkan|7
截然不同|jiérán bù tóng|sama sekali berbeda|7
竭尽全力|jiéjìn quánlì|mengerahkan segenap tenaga|7
精髓|jīngsuǐ|intisari|7
举足轻重|jǔ zú qīng zhòng|sangat menentukan|7
可圈可点|kě quān kě diǎn|patut dipuji|7
匮乏|kuìfá|kekurangan|7
滥用|lànyòng|menyalahgunakan|7
屡见不鲜|lǚ jiàn bù xiān|sudah sering terjadi|7
蔓延|mànyán|menjalar|7
秉性|bǐngxìng|watak|7
默契|mòqì|saling pengertian tanpa kata|7
蓬勃|péngbó|bergairah, berkembang pesat|7
迄今|qìjīn|hingga kini|7
潜移默化|qián yí mò huà|pengaruh yang tak terasa|7
倾注|qīngzhù|mencurahkan|7
诠释|quánshì|menafsirkan|7
尚且|shàngqiě|bahkan … saja|7
甄别|zhēnbié|menyaring, memilah|7
探讨|tàntǎo|membahas, menelaah|7
推崇|tuīchóng|menjunjung|7
妥协|tuǒxié|berkompromi|7
惋惜|wǎnxī|menyayangkan|7
微妙|wēimiào|halus, pelik|7
相得益彰|xiāng dé yì zhāng|saling menonjolkan|7
宣扬|xuānyáng|menyebarluaskan|7
延续|yánxù|berlanjut|7
一概而论|yígài ér lùn|menyamaratakan|7
因地制宜|yīn dì zhì yí|menyesuaikan dengan kondisi setempat|7
与日俱增|yǔ rì jù zēng|bertambah dari hari ke hari|7
蕴含|yùnhán|mengandung (makna)|7
运筹帷幄|yùn chóu wéi wò|menyusun strategi dari balik layar|7
斟酌|zhēnzhuó|menimbang dengan cermat|7
旨在|zhǐzài|bertujuan|7
综上所述|zōng shàng suǒ shù|berdasarkan semua di atas|7
左右为难|zuǒ yòu wéi nán|serba salah|7`
});
