/* Tahap 4–5 — guide stages for HSK 4 and HSK 5: how to study the level, key grammar with examples, and a core word list
   (a selection, not the full official list). */
stage({
  id: 's4', no: 4, guide: true, name: 'Menengah', zh: '中级', lv: 'var(--lv4)',
  targets: ['HSK 4', 'HSK 3.0 · 3–4'],
  blurb: 'Dari ±600 ke ±1.200 kata. Membaca teks pendek, berdiskusi tentang topik umum, kalimat majemuk dengan kata penghubung. Sering menjadi syarat kuliah di Tiongkok.',
  html: () => `
<h2>Gambaran level</h2>
<p>HSK 4 (2.0) menguji sekitar <b>1.200 kata</b>. Di format baru HSK 3.0, kemampuan ini berada di antara level 3 (1.000 kata) dan level 4 (2.000 kata). Pada tahap ini kamu beralih dari “kalimat sehari-hari” ke <b>paragraf</b>: membaca cerita pendek, iklan, pengumuman, dan menyampaikan pendapat dengan alasan.</p>
${BOX('key', 'Target kemampuan (can-do)', `<ul>
<li>Memahami percakapan tentang pekerjaan, sekolah, perjalanan dan kesehatan dengan kecepatan normal.</li>
<li>Membaca teks 200–300 karakter tanpa pinyin dan menangkap ide pokoknya.</li>
<li>Menulis kalimat lengkap yang benar urutannya, dan mendeskripsikan gambar dengan satu kalimat.</li>
<li>Menyampaikan pendapat dengan alasan dan contoh selama 1–2 menit.</li></ul>`)}
<h3>Strategi per keterampilan</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Keterampilan</th><th>Latihan harian</th></tr></thead><tbody>
<tr><td><b>Menyimak</b></td><td>15 menit audio tanpa teks (podcast pelajar, berita lambat). Dengarkan sekali, tulis inti, lalu baca transkripnya. Latih menebak jawaban dari pilihan <i>sebelum</i> audio diputar.</td></tr>
<tr><td><b>Membaca</b></td><td>Satu teks pendek setiap hari tanpa pinyin. Garis bawahi kata penghubung (虽然, 而且, 却…) karena itulah kunci soal urutan kalimat.</td></tr>
<tr><td><b>Menulis</b></td><td>Setiap hari 5 kalimat dengan pola tata bahasa baru. Latih menulis hanzi tangan untuk 300 hanzi yang paling sering.</td></tr>
<tr><td><b>Berbicara</b></td><td>Rekam jawaban 1 menit untuk satu pertanyaan (你觉得…？为什么？). Dengarkan ulang dan perbaiki nada.</td></tr>
<tr><td><b>Kosakata</b></td><td>±10 kata baru per hari di kartu hafalan, selalu dengan satu contoh kalimat.</td></tr>
</tbody></table></div>
<h3>Rencana 6 bulan (±45 menit/hari)</h3>
<ol><li><b>Bulan 1–2:</b> pola tata bahasa di tab <i>Tata bahasa</i> (3–4 pola per minggu) + 300 kata.</li>
<li><b>Bulan 3–4:</b> 300 kata berikutnya; membaca cerita bergradasi (graded readers) level 600–1.200 kata.</li>
<li><b>Bulan 5:</b> latihan soal per bagian (menyimak, membaca, menulis), catat kesalahan.</li>
<li><b>Bulan 6:</b> simulasi ujian lengkap dengan waktu, 1 kali per minggu.</li></ol>
${BOX('tip', 'Bahan belajar', '<p>Buku resmi <i>HSK Standard Course</i> (标准教程) level 4 mengikuti silabus ujian. Kamus ponsel seperti <i>Pleco</i> sangat membantu untuk membaca. Untuk menyimak, pilih acara anak atau drama dengan subtitel Mandarin.</p>')}
`,
  grammarGuide: [
    { t: 'Bahkan …: 连 … 也/都 …', zh: '连……也/都', p: 'Menekankan hal yang ekstrem: “bahkan …”.', ex: `他忙得连饭都没吃。|Tā máng de lián fàn dōu méi chī.|Dia begitu sibuk sampai bahkan tidak makan.
这个字连老师也不认识。|Zhège zì lián lǎoshī yě bú rènshi.|Huruf ini bahkan guru pun tidak tahu.` },
    { t: 'Apa pun / bagaimanapun: 无论/不管 … 都 …', zh: '无论……都', p: 'Setelah 无论/不管 harus ada bentuk pertanyaan atau pilihan (什么, 怎么, 还是…).', ex: `无论多忙，他都每天锻炼。|Wúlùn duō máng, tā dōu měi tiān duànliàn.|Sesibuk apa pun, dia berolahraga setiap hari.
不管你去不去，我都去。|Bùguǎn nǐ qù bu qù, wǒ dōu qù.|Kamu pergi atau tidak, saya tetap pergi.` },
    { t: 'Sekalipun: 即使 … 也 …', zh: '即使……也', p: 'Pengandaian yang belum tentu terjadi: “sekalipun …, tetap …”.', ex: `即使明天下雨，比赛也会举行。|Jíshǐ míngtiān xià yǔ, bǐsài yě huì jǔxíng.|Sekalipun besok hujan, pertandingan tetap diadakan.` },
    { t: 'Karena sudah …: 既然 … 就 …', zh: '既然……就', p: 'Berdasarkan fakta yang sudah diketahui kedua pihak.', ex: `既然你不舒服，就早点儿回家吧。|Jìrán nǐ bù shūfu, jiù zǎo diǎnr huí jiā ba.|Karena kamu tidak enak badan, pulanglah lebih awal.` },
    { t: 'Asalkan … pasti …: 只要 … 就 …', zh: '只要……就', p: 'Syarat cukup.', ex: `只要每天练习，你的汉语就会越来越好。|Zhǐyào měi tiān liànxí, nǐ de Hànyǔ jiù huì yuè lái yuè hǎo.|Asalkan berlatih setiap hari, bahasa Mandarinmu pasti makin bagus.` },
    { t: 'Hanya jika … baru …: 只有 … 才 …', zh: '只有……才', p: 'Syarat mutlak (satu-satunya).', ex: `只有努力，才能成功。|Zhǐyǒu nǔlì, cái néng chénggōng.|Hanya dengan berusaha, baru bisa berhasil.` },
    { t: 'Meskipun (resmi): 尽管 … 但是/还是 …', zh: '尽管……但是', p: 'Mirip 虽然, sedikit lebih formal.', ex: `尽管工作很辛苦，但是他从来不抱怨。|Jǐnguǎn gōngzuò hěn xīnkǔ, dànshì tā cónglái bú bàoyuàn.|Meskipun pekerjaannya berat, dia tidak pernah mengeluh.` },
    { t: 'Bahkan: 甚至', zh: '甚至', p: 'Menambahkan hal yang lebih jauh.', ex: `他会说三种语言，甚至会说一点儿阿拉伯语。|Tā huì shuō sān zhǒng yǔyán, shènzhì huì shuō yìdiǎnr Ālābóyǔ.|Dia bisa tiga bahasa, bahkan sedikit bahasa Arab.` },
    { t: 'Akibat (resmi): 由于 … 因此 …; lalu: 于是', zh: '由于 · 因此 · 于是', p: '由于 = karena (tulisan). 因此 = oleh karena itu. 于是 = maka/lalu (urutan kejadian).', ex: `由于天气不好，航班推迟了。|Yóuyú tiānqì bù hǎo, hángbān tuīchí le.|Karena cuaca buruk, penerbangan ditunda.
他很喜欢中国文化，于是开始学汉语。|Tā hěn xǐhuan Zhōngguó wénhuà, yúshì kāishǐ xué Hànyǔ.|Dia suka budaya Tiongkok, maka mulai belajar bahasa Mandarin.` },
    { t: 'Namun: 却; sedangkan: 而', zh: '却 · 而', p: '却 diletakkan setelah subjek (sebelum kata kerja). 而 menghubungkan dua hal yang dikontraskan.', ex: `我等了他一个小时，他却没来。|Wǒ děng le tā yí ge xiǎoshí, tā què méi lái.|Saya menunggunya satu jam, namun dia tidak datang.
南方很热，而北方很冷。|Nánfāng hěn rè, ér běifāng hěn lěng.|Selatan panas, sedangkan utara dingin.` },
    { t: 'Ternyata (di luar dugaan): 竟然', zh: '竟然', p: 'Menyatakan keheranan.', ex: `这么难的题，他竟然五分钟就做完了。|Zhème nán de tí, tā jìngrán wǔ fēnzhōng jiù zuòwán le.|Soal sesulit ini, dia ternyata selesai dalam lima menit.` },
    { t: 'Masa sih …?: 难道 … 吗', zh: '难道……吗', p: 'Pertanyaan retoris untuk menegaskan.', ex: `难道你不知道吗？|Nándào nǐ bù zhīdào ma?|Masa kamu tidak tahu?` },
    { t: 'Sebenarnya …?: 到底 / 究竟', zh: '到底 · 究竟', p: 'Dalam pertanyaan: menuntut jawaban pasti.', ex: `你到底去不去？|Nǐ dàodǐ qù bu qù?|Sebenarnya kamu pergi atau tidak?` },
    { t: 'Dugaan: 恐怕, 也许, 估计', zh: '恐怕 · 也许 · 估计', p: '恐怕 = jangan-jangan/sepertinya (hal kurang baik). 也许 = mungkin. 估计 = kira-kira.', ex: `恐怕他今天来不了了。|Kǒngpà tā jīntiān lái bu liǎo le.|Sepertinya dia tidak bisa datang hari ini.
估计还要半个小时。|Gūjì hái yào bàn ge xiǎoshí.|Kira-kira masih perlu setengah jam.` },
    { t: 'Sempat / tidak sempat: 来得及 / 来不及', zh: '来得及', p: '', ex: `快走吧，还来得及。|Kuài zǒu ba, hái láidejí.|Ayo cepat, masih sempat.
来不及吃早饭了。|Láibují chī zǎofàn le.|Tidak sempat sarapan.` },
    { t: 'Kata depan: 对于, 按照, 随着, 通过', zh: '介词', p: '对于 = mengenai; 按照 = sesuai; 随着 = seiring; 通过 = melalui.', ex: `随着经济的发展，人们的生活越来越好。|Suízhe jīngjì de fāzhǎn, rénmen de shēnghuó yuè lái yuè hǎo.|Seiring perkembangan ekonomi, kehidupan orang makin baik.
请按照要求完成作业。|Qǐng ànzhào yāoqiú wánchéng zuòyè.|Kerjakan tugas sesuai ketentuan.
通过这次比赛，我认识了很多朋友。|Tōngguò zhè cì bǐsài, wǒ rènshi le hěn duō péngyou.|Melalui lomba ini, saya mengenal banyak teman.` },
    { t: 'Jangan sampai: 千万', zh: '千万', p: 'Nasihat kuat, sering dengan 别/不要.', ex: `你千万别忘了带护照。|Nǐ qiānwàn bié wàng le dài hùzhào.|Jangan sampai lupa membawa paspor.` },
    { t: 'Makna lanjutan 起来/下去/出来', zh: '趋向补语引申', p: '看起来 = kelihatannya; 说下去 = terus berbicara; 想出来 = berhasil memikirkan; 想起来 = teringat.', ex: `这个菜看起来很好吃。|Zhège cài kàn qilai hěn hǎochī.|Masakan ini kelihatannya enak.
我想起来了！|Wǒ xiǎng qilai le!|Saya ingat sekarang!
请继续说下去。|Qǐng jìxù shuō xiaqu.|Silakan teruskan bicaranya.` }
  ],
  core: `
安排|ānpái|mengatur, menjadwalkan|4
按照|ànzhào|menurut, sesuai|4
包括|bāokuò|termasuk, mencakup|4
保护|bǎohù|melindungi|4
报名|bào míng|mendaftar|4
毕业|bì yè|lulus|4|🎓
表示|biǎoshì|menyatakan, menunjukkan|4
表演|biǎoyǎn|pertunjukan; tampil|4|🎭
并且|bìngqiě|dan juga, serta|4
不过|búguò|tetapi, hanya saja|4
材料|cáiliào|bahan, materi|4
参观|cānguān|mengunjungi (tempat)|4
差不多|chàbuduō|hampir sama, kurang lebih|4
尝|cháng|mencicipi|4
成功|chénggōng|berhasil; sukses|4
诚实|chéngshí|jujur|4
出差|chū chāi|dinas ke luar kota|4
出发|chūfā|berangkat|4
出生|chūshēng|lahir|4|👶
粗心|cūxīn|ceroboh|4
打扰|dǎrǎo|mengganggu|4
打折|dǎ zhé|diskon|4|🏷️
大概|dàgài|kira-kira, mungkin|4
戴|dài|memakai (aksesori: topi, kacamata)|4
当时|dāngshí|saat itu|4
到处|dàochù|di mana-mana|4
到底|dàodǐ|sebenarnya; akhirnya|4
道歉|dào qiàn|minta maaf|4
地球|dìqiú|bumi|4|🌍
调查|diàochá|survei, menyelidiki|4
丢|diū|hilang; membuang|4
堵车|dǔ chē|macet|4|🚗
对面|duìmiàn|seberang, di depan|4
而|ér|sedangkan; dan|4
发生|fāshēng|terjadi|4
发展|fāzhǎn|berkembang; perkembangan|4|📈
法律|fǎlǜ|hukum|4|⚖️
翻译|fānyì|menerjemahkan; penerjemah|4
烦恼|fánnǎo|risau; kerisauan|4
反对|fǎnduì|menentang|4
方法|fāngfǎ|metode, cara|4
方面|fāngmiàn|aspek, segi|4
放弃|fàngqì|menyerah, melepaskan|4
放松|fàngsōng|santai, rileks|4|🧘
丰富|fēngfù|kaya, berlimpah|4
否则|fǒuzé|kalau tidak|4
负责|fùzé|bertanggung jawab|4
复杂|fùzá|rumit|4
改变|gǎibiàn|mengubah|4
敢|gǎn|berani|4
感动|gǎndòng|terharu|4|🥹
感觉|gǎnjué|merasa; perasaan|4
感谢|gǎnxiè|berterima kasih|4
各|gè|masing-masing, setiap|4
工资|gōngzī|gaji|4|💵
共同|gòngtóng|bersama|4
够|gòu|cukup|4
购物|gòuwù|berbelanja|4|🛍️
估计|gūjì|memperkirakan|4
鼓励|gǔlì|mendorong, menyemangati|4
故意|gùyì|sengaja|4
关键|guānjiàn|kunci, penting|4|🔑
管理|guǎnlǐ|mengelola|4
广告|guǎnggào|iklan|4
规定|guīdìng|peraturan; menetapkan|4
国际|guójì|internasional|4
过程|guòchéng|proses|4
害羞|hàixiū|malu|4|😳
好处|hǎochu|manfaat, keuntungan|4
合适|héshì|cocok, pas|4
互联网|hùliánwǎng|internet|4
互相|hùxiāng|saling|4
活动|huódòng|kegiatan|4
获得|huòdé|memperoleh|4
积极|jījí|aktif, positif|4
基础|jīchǔ|dasar, fondasi|4
激动|jīdòng|bersemangat, terharu|4
即使|jíshǐ|sekalipun|4
计划|jìhuà|rencana|4|🗓️
既然|jìrán|karena sudah|4
技术|jìshù|teknologi, teknik|4
继续|jìxù|melanjutkan|4
加班|jiā bān|lembur|4
坚持|jiānchí|bertahan, tekun|4
减肥|jiǎn féi|diet, menurunkan berat badan|4
建议|jiànyì|saran; menyarankan|4
将来|jiānglái|masa depan|4
交流|jiāoliú|bertukar, berkomunikasi|4
交通|jiāotōng|lalu lintas, transportasi|4|🚦
教育|jiàoyù|pendidikan|4
接受|jiēshòu|menerima|4
节约|jiéyuē|menghemat|4
结果|jiéguǒ|hasil; akhirnya|4
解释|jiěshì|menjelaskan|4
紧张|jǐnzhāng|gugup, tegang|4
尽管|jǐnguǎn|meskipun|4
进行|jìnxíng|melakukan, berlangsung|4
经济|jīngjì|ekonomi|4
经历|jīnglì|pengalaman (hidup); mengalami|4
经验|jīngyàn|pengalaman (keahlian)|4
精彩|jīngcǎi|menarik, seru|4
竞争|jìngzhēng|bersaing; persaingan|4
竟然|jìngrán|ternyata (di luar dugaan)|4
拒绝|jùjué|menolak|4
开玩笑|kāi wánxiào|bercanda|4|😜
考虑|kǎolǜ|mempertimbangkan|4
可惜|kěxī|sayang sekali|4
肯定|kěndìng|pasti; menegaskan|4
恐怕|kǒngpà|jangan-jangan, sepertinya|4
困难|kùnnan|kesulitan|4
浪费|làngfèi|memboroskan|4
理解|lǐjiě|memahami|4
理想|lǐxiǎng|cita-cita; ideal|4
联系|liánxì|menghubungi; hubungan|4|📲
流利|liúlì|lancar, fasih|4
麻烦|máfan|merepotkan; repot|4
免费|miǎnfèi|gratis|4|🆓
目的|mùdì|tujuan|4|🎯
耐心|nàixīn|sabar; kesabaran|4
难道|nándào|masa (pertanyaan retoris)|4
能力|nénglì|kemampuan|4
排队|pái duì|antre|4
批评|pīpíng|mengkritik|4
其中|qízhōng|di antaranya|4
千万|qiānwàn|jangan sampai, harus|4
签证|qiānzhèng|visa|4
轻松|qīngsōng|ringan, santai|4
情况|qíngkuàng|keadaan, situasi|4
区别|qūbié|perbedaan|4
却|què|namun|4
确实|quèshí|memang benar|4
热闹|rènao|ramai|4|🎊
任务|rènwu|tugas|4
仍然|réngrán|tetap, masih|4
社会|shèhuì|masyarakat|4
申请|shēnqǐng|melamar, mengajukan|4
甚至|shènzhì|bahkan|4
生活|shēnghuó|kehidupan; hidup|4
失败|shībài|gagal|4
适应|shìyìng|beradaptasi|4
收入|shōurù|pendapatan|4
首先|shǒuxiān|pertama-tama|4
熟悉|shúxī|akrab, kenal baik|4
顺利|shùnlì|lancar|4
随便|suíbiàn|terserah, sembarangan|4
随着|suízhe|seiring dengan|4
态度|tàidu|sikap|4
讨论|tǎolùn|berdiskusi|4
提供|tígōng|menyediakan|4
条件|tiáojiàn|syarat, kondisi|4
通过|tōngguò|melalui; lulus|4
通知|tōngzhī|memberi tahu; pemberitahuan|4
推迟|tuīchí|menunda|4
完全|wánquán|sepenuhnya|4
往往|wǎngwǎng|sering kali (cenderung)|4
危险|wēixiǎn|berbahaya|4|⚠️
味道|wèidào|rasa|4
文章|wénzhāng|artikel, tulisan|4
吸引|xīyǐn|menarik (perhatian)|4
详细|xiángxì|terperinci|4
消息|xiāoxi|kabar, berita|4
效果|xiàoguǒ|efek, hasil|4
辛苦|xīnkǔ|berat, melelahkan|4
信心|xìnxīn|kepercayaan diri|4
幸福|xìngfú|bahagia|4
压力|yālì|tekanan|4
研究|yánjiū|meneliti; penelitian|4|🔬
严重|yánzhòng|serius, parah|4
邀请|yāoqǐng|mengundang|4|💌
也许|yěxǔ|mungkin|4
意见|yìjiàn|pendapat, keberatan|4
因此|yīncǐ|oleh karena itu|4
印象|yìnxiàng|kesan|4
勇敢|yǒnggǎn|berani|4|🦁
优点|yōudiǎn|kelebihan|4
幽默|yōumò|humoris|4
尤其|yóuqí|terutama|4
由于|yóuyú|karena, disebabkan|4
于是|yúshì|maka, lalu|4
原来|yuánlái|ternyata; semula|4
原因|yuányīn|alasan, sebab|4
责任|zérèn|tanggung jawab|4
增加|zēngjiā|menambah|4
正确|zhèngquè|benar, tepat|4
支持|zhīchí|mendukung|4
只要|zhǐyào|asalkan|4
值得|zhídé|layak, pantas|4
质量|zhìliàng|kualitas|4
至少|zhìshǎo|setidaknya|4
主意|zhǔyi|ide|4|💡
祝贺|zhùhè|memberi selamat|4
专业|zhuānyè|jurusan; profesional|4
准时|zhǔnshí|tepat waktu|4
仔细|zǐxì|teliti|4
尊重|zūnzhòng|menghormati|4
左右|zuǒyòu|kira-kira, sekitar|4`
});

stage({
  id: 's5', no: 5, guide: true, name: 'Menengah atas', zh: '中高级', lv: 'var(--lv5)',
  targets: ['HSK 5', 'HSK 3.0 · 4–5'],
  blurb: 'Dari ±1.200 ke ±2.500 kata. Membaca artikel dan koran, menonton film tanpa subtitel Indonesia, menulis paragraf 80 karakter, presentasi dan rapat.',
  html: () => `
<h2>Gambaran level</h2>
<p>HSK 5 (2.0) menguji sekitar <b>2.500 kata</b>. Di HSK 3.0, ini setara level 4 (2.000 kata) sampai awal level 5 (3.600 kata). Teks ujian sudah berupa artikel utuh, dan menulis meminta karangan pendek. Banyak universitas di Tiongkok mensyaratkan HSK 5 untuk program sarjana dan magister berbahasa Mandarin.</p>
${BOX('key', 'Target kemampuan', `<ul>
<li>Memahami berita, wawancara dan ceramah tentang topik umum.</li>
<li>Membaca artikel koran/majalah 500–800 karakter dan memahami sudut pandang penulis.</li>
<li>Menulis paragraf ±80 karakter yang runtut, memakai kata yang diberikan atau mendeskripsikan gambar.</li>
<li>Berbicara 2–3 menit tentang pengalaman dan pendapat, dengan struktur: pendapat → alasan → contoh → kesimpulan.</li></ul>`)}
<h3>Lompatan terbesar: dari kata ke gaya bahasa</h3>
<ul><li><b>Kosakata tulis vs lisan.</b> 因此 (tulis) vs 所以 (lisan), 是否 vs 是不是, 如何 vs 怎么. Teks ujian banyak memakai bentuk tulis.</li>
<li><b>Kata yang mirip makna (近义词).</b> 经历 vs 经验, 发现 vs 发明, 改变 vs 改善. Soal isian sering menguji perbedaan ini; selalu pelajari kata dalam kolokasi (改善环境, 改变主意).</li>
<li><b>Membaca cepat.</b> Bagian membaca HSK 5 berisi 45 soal dalam 45 menit. Baca pertanyaan dulu, lalu cari jawabannya di teks.</li></ul>
<h3>Menulis karangan 80 karakter</h3>
<p>Struktur sederhana yang aman: <b>waktu/tempat → kejadian → perasaan/pelajaran</b>. Contoh dengan kata wajib 毕业、紧张、准备、终于、成功:</p>
${EX(`去年我大学毕业了。为了找到一份好工作，我认真准备了很久。第一次面试的时候，我特别紧张，回答得不太好。但是我没有放弃，继续努力练习。最后，我终于成功了，进入了一家国际公司。这次经历让我明白：只要坚持，就一定会有收获。|Qùnián wǒ dàxué bì yè le. Wèile zhǎodào yí fèn hǎo gōngzuò, wǒ rènzhēn zhǔnbèi le hěn jiǔ. Dì-yī cì miànshì de shíhou, wǒ tèbié jǐnzhāng, huídá de bú tài hǎo. Dànshì wǒ méiyǒu fàngqì, jìxù nǔlì liànxí. Zuìhòu, wǒ zhōngyú chénggōng le, jìnrù le yì jiā guójì gōngsī. Zhè cì jīnglì ràng wǒ míngbai: zhǐyào jiānchí, jiù yídìng huì yǒu shōuhuò.|Tahun lalu saya lulus kuliah. Untuk mendapat pekerjaan yang baik, saya lama bersiap. Saat wawancara pertama saya sangat gugup dan menjawab kurang baik. Tetapi saya tidak menyerah dan terus berlatih. Akhirnya saya berhasil masuk perusahaan internasional. Pengalaman ini mengajarkan: asal tekun, pasti ada hasilnya.`)}
<h3>Rencana 9–12 bulan</h3>
<ol><li>±8–10 kata baru per hari (≈ 1.300 kata dalam 5 bulan), selalu dengan kolokasi.</li>
<li>Satu artikel pendek per hari (berita, blog, cerita). Catat 5 kata dan 1 pola kalimat.</li>
<li>Satu karangan 80 karakter per minggu; bandingkan dengan contoh di atas dan perbaiki.</li>
<li>Bulan terakhir: simulasi lengkap 125 menit setiap minggu.</li></ol>
`,
  grammarGuide: [
    { t: 'Daripada … lebih baik …: 与其 … 不如 …', zh: '与其……不如', p: 'Memilih B karena lebih baik dari A.', ex: `与其在家等，不如我们去找他。|Yǔqí zài jiā děng, bùrú wǒmen qù zhǎo tā.|Daripada menunggu di rumah, lebih baik kita mencarinya.` },
    { t: 'Lebih rela …: 宁可 … 也 (不) …', zh: '宁可……也', p: 'Memilih yang kurang enak demi menghindari yang lebih buruk.', ex: `我宁可走路，也不想挤公共汽车。|Wǒ nìngkě zǒu lù, yě bù xiǎng jǐ gōnggòng qìchē.|Saya lebih rela jalan kaki daripada berdesakan di bus.` },
    { t: 'Apalagi: 何况 / 况且', zh: '何况', p: '何况 = apalagi (argumen yang lebih kuat), 况且 = lagi pula.', ex: `这个问题老师都不会，何况学生呢？|Zhège wèntí lǎoshī dōu bú huì, hékuàng xuésheng ne?|Soal ini guru saja tidak bisa, apalagi murid?` },
    { t: 'Agar tidak: 以免 / 免得', zh: '以免', p: '', ex: `出门前看看天气预报，以免被雨淋。|Chū mén qián kànkan tiānqì yùbào, yǐmiǎn bèi yǔ lín.|Lihat prakiraan cuaca sebelum keluar, agar tidak kehujanan.` },
    { t: 'Terpaksa: 不得不', zh: '不得不', p: '', ex: `因为下大雪，飞机不得不推迟起飞。|Yīnwèi xià dà xuě, fēijī bùdébù tuīchí qǐfēi.|Karena salju lebat, pesawat terpaksa menunda keberangkatan.` },
    { t: 'Pantas saja: 难怪', zh: '难怪', p: 'Setelah tahu alasannya.', ex: `他在中国住了十年，难怪汉语说得这么好。|Tā zài Zhōngguó zhù le shí nián, nánguài Hànyǔ shuō de zhème hǎo.|Dia tinggal di Tiongkok sepuluh tahun, pantas saja bahasa Mandarinnya bagus.` },
    { t: 'Bagaimanapun juga: 毕竟', zh: '毕竟', p: 'Menyebut fakta penting yang harus dipertimbangkan.', ex: `别生他的气了，他毕竟还是个孩子。|Bié shēng tā de qì le, tā bìjìng hái shì ge háizi.|Jangan marah padanya, bagaimanapun dia masih anak-anak.` },
    { t: 'Malah: 反而', zh: '反而', p: 'Hasil berlawanan dengan harapan.', ex: `吃了药，病不但没好，反而更严重了。|Chī le yào, bìng búdàn méi hǎo, fǎn'ér gèng yánzhòng le.|Setelah minum obat, sakitnya bukan sembuh malah makin parah.` },
    { t: 'Benar-benar (berlebihan): 简直', zh: '简直', p: '', ex: `这里的风景简直太美了！|Zhèlǐ de fēngjǐng jiǎnzhí tài měi le!|Pemandangan di sini benar-benar indah sekali!` },
    { t: 'Belum tentu: 未必 / 不见得', zh: '未必', p: '', ex: `贵的东西未必都是好的。|Guì de dōngxi wèibì dōu shì hǎo de.|Barang mahal belum tentu bagus.` },
    { t: 'Sekalipun hanya: 哪怕 … 也 …', zh: '哪怕……也', p: 'Lebih kuat dan lisan daripada 即使.', ex: `哪怕只有一点儿希望，我们也不能放弃。|Nǎpà zhǐ yǒu yìdiǎnr xīwàng, wǒmen yě bù néng fàngqì.|Sekalipun hanya ada sedikit harapan, kita tidak boleh menyerah.` },
    { t: 'Kalau-kalau / sekali …: 万一, 一旦 … 就 …', zh: '万一 · 一旦', p: '万一 = kalau-kalau (kemungkinan kecil, buruk). 一旦 = sekali/begitu (kondisi terjadi).', ex: `带上伞吧，万一下雨呢。|Dài shang sǎn ba, wànyī xià yǔ ne.|Bawa payung, kalau-kalau hujan.
一旦决定了，就要坚持下去。|Yídàn juédìng le, jiù yào jiānchí xiaqu.|Sekali sudah memutuskan, harus terus bertahan.` },
    { t: 'Sehingga: 从而', zh: '从而', p: 'Gaya tulis: menyatakan akibat/tujuan.', ex: `公司改进了技术，从而提高了产品质量。|Gōngsī gǎijìn le jìshù, cóng'ér tígāo le chǎnpǐn zhìliàng.|Perusahaan memperbaiki teknologi sehingga meningkatkan kualitas produk.` },
    { t: 'Adapun: 至于', zh: '至于', p: 'Beralih ke topik terkait.', ex: `我们先定时间，至于地点，以后再说。|Wǒmen xiān dìng shíjiān, zhìyú dìdiǎn, yǐhòu zài shuō.|Kita tentukan waktu dulu, adapun tempatnya nanti saja.` },
    { t: 'Memanfaatkan saat: 趁; berdasarkan: 凭', zh: '趁 · 凭', p: '', ex: `趁年轻，多去看看世界。|Chèn niánqīng, duō qù kànkan shìjiè.|Selagi muda, lihatlah dunia sebanyak-banyaknya.
他凭自己的努力考上了大学。|Tā píng zìjǐ de nǔlì kǎoshang le dàxué.|Dia masuk universitas berkat usahanya sendiri.` },
    { t: 'Penegasan negatif: 并 + 不/没', zh: '并不', p: 'Membantah anggapan orang: “sama sekali tidak / tidak seperti yang dikira”.', ex: `这个问题并不难。|Zhège wèntí bìng bù nán.|Soal ini sebenarnya tidak sulit.` },
    { t: 'Kesimpulan: 总之, 可见', zh: '总之 · 可见', p: '总之 = singkatnya. 可见 = dari situ terlihat bahwa.', ex: `总之，学习语言需要耐心。|Zǒngzhī, xuéxí yǔyán xūyào nàixīn.|Singkatnya, belajar bahasa perlu kesabaran.` }
  ],
  core: `
爱护|àihù|menyayangi, merawat|5
安慰|ānwèi|menghibur|5
把握|bǎwò|keyakinan; memegang (kesempatan)|5
保存|bǎocún|menyimpan|5
背景|bèijǐng|latar belakang|5
本领|běnlǐng|keahlian|5
比例|bǐlì|proporsi, rasio|5
避免|bìmiǎn|menghindari|5
毕竟|bìjìng|bagaimanapun juga|5
表达|biǎodá|mengungkapkan|5
表现|biǎoxiàn|menunjukkan; penampilan|5
不得不|bùdébù|terpaksa|5
不断|búduàn|terus-menerus|5
采取|cǎiqǔ|mengambil (tindakan)|5
参考|cānkǎo|merujuk; referensi|5
曾经|céngjīng|pernah|5
差距|chājù|kesenjangan, selisih|5
产品|chǎnpǐn|produk|5
产生|chǎnshēng|menimbulkan|5
长期|chángqī|jangka panjang|5
吵架|chǎo jià|bertengkar|5
彻底|chèdǐ|tuntas|5
成熟|chéngshú|matang, dewasa|5
程度|chéngdù|tingkat, derajat|5
充分|chōngfèn|cukup, penuh|5
传统|chuántǒng|tradisi; tradisional|5|🏮
创造|chuàngzào|menciptakan|5
存在|cúnzài|ada, eksis|5
达到|dádào|mencapai|5
代表|dàibiǎo|mewakili; wakil|5
当地|dāngdì|setempat|5
导致|dǎozhì|mengakibatkan|5
地道|dìdao|asli, autentik|5
独立|dúlì|mandiri, merdeka|5
对待|duìdài|memperlakukan|5
发挥|fāhuī|mengembangkan (kemampuan)|5
反而|fǎn'ér|malah|5
范围|fànwéi|lingkup|5
方式|fāngshì|cara|5
分析|fēnxī|menganalisis|5
风格|fēnggé|gaya|5
改善|gǎishàn|memperbaiki|5
概念|gàiniàn|konsep|5
感受|gǎnshòu|merasakan; perasaan|5
个性|gèxìng|kepribadian|5
根本|gēnběn|sama sekali; mendasar|5
公平|gōngpíng|adil|5
沟通|gōutōng|berkomunikasi|5
观念|guānniàn|pandangan, gagasan|5
规律|guīlǜ|keteraturan, hukum (alam)|5
何必|hébì|buat apa|5
何况|hékuàng|apalagi|5
合作|hézuò|bekerja sama|5|🤝
忽然|hūrán|tiba-tiba|5
话题|huàtí|topik pembicaraan|5
恢复|huīfù|pulih|5
记录|jìlù|mencatat; rekor|5
坚强|jiānqiáng|tangguh|5
简直|jiǎnzhí|benar-benar|5
角度|jiǎodù|sudut pandang|5
结构|jiégòu|struktur|5
尽量|jǐnliàng|sebisa mungkin|5
精神|jīngshén|semangat; jiwa|5
具体|jùtǐ|konkret, spesifik|5
绝对|juéduì|mutlak|5
控制|kòngzhì|mengendalikan|5
利用|lìyòng|memanfaatkan|5
逻辑|luójí|logika|5
矛盾|máodùn|kontradiksi; konflik|5
面对|miànduì|menghadapi|5
明确|míngquè|jelas, tegas|5
难怪|nánguài|pantas saja|5
宁可|nìngkě|lebih rela|5
培养|péiyǎng|membina, memupuk|5
平衡|pínghéng|seimbang|5
气氛|qìfēn|suasana|5
谦虚|qiānxū|rendah hati|5
强调|qiángdiào|menekankan|5
趋势|qūshì|tren, kecenderungan|5
确定|quèdìng|memastikan|5
人生|rénshēng|kehidupan manusia|5
如何|rúhé|bagaimana|5
善良|shànliáng|baik hati|5
设计|shèjì|merancang; desain|5
深刻|shēnkè|mendalam|5
失去|shīqù|kehilangan|5
时代|shídài|zaman|5
实践|shíjiàn|praktik|5
始终|shǐzhōng|dari awal sampai akhir|5
似乎|sìhū|tampaknya|5
损失|sǔnshī|kerugian|5
所谓|suǒwèi|yang disebut|5
特殊|tèshū|khusus, istimewa|5
体会|tǐhuì|memahami (dari pengalaman)|5
体验|tǐyàn|mengalami langsung|5
完善|wánshàn|menyempurnakan|5
万一|wànyī|kalau-kalau|5
未必|wèibì|belum tentu|5
稳定|wěndìng|stabil|5
无论|wúlùn|apa pun, bagaimanapun|5
显然|xiǎnrán|jelas sekali|5
现象|xiànxiàng|fenomena|5
相对|xiāngduì|relatif|5
形成|xíngchéng|membentuk|5
宣传|xuānchuán|mempromosikan|5
一旦|yídàn|sekali (terjadi)|5
以及|yǐjí|serta|5
意义|yìyì|makna, arti penting|5
因素|yīnsù|faktor|5
与其|yǔqí|daripada|5
预防|yùfáng|mencegah|5
至于|zhìyú|adapun|5
制定|zhìdìng|menetapkan (rencana)|5
逐渐|zhújiàn|berangsur-angsur|5
主动|zhǔdòng|proaktif|5
追求|zhuīqiú|mengejar|5
资源|zīyuán|sumber daya|5
总之|zǒngzhī|singkatnya|5
作为|zuòwéi|sebagai|5`
});
