/* Foundations in English, written from src/data/foundation.js version bf933485ce27. The sound lessons compare Mandarin with English. */
stage({
  id: 's0', no: 0, name: 'Foundations', zh: '基础', lv: 'var(--lv0)',
  targets: ['For everyone', 'Needed before YCT/HSK'],
  blurb: 'Start from absolute zero: what Mandarin is, pinyin, the four tones, the sounds that are hard for English speakers, how characters are built, numbers, and how to study effectively.',
  lessons: [
    {
      id: '0-1', title: 'Meet Mandarin Chinese', zh: '认识汉语',
      goals: ['Know what Mandarin (普通话), hanzi and pinyin are', 'Know why tones matter', 'Know the order of study on this site'],
      html: () => `
<h2>Which language are we actually learning?</h2>
<p>What English calls "Mandarin" is Standard Chinese. In China it is called ${Z('普通话', 'Pǔtōnghuà')} ("common speech"), and in the exams ${Z('汉语', 'Hànyǔ')} ("the language of the Han"). It is used in mainland China, Taiwan and Singapore, and it is the language of the YCT and HSK exams. Other Chinese languages such as Cantonese, Hokkien or Hakka (which you may hear in many Chinatowns) are <b>pronounced differently</b>; this site teaches only standard Mandarin.</p>
${BOX('key', 'Three things that make up Mandarin', `<ol>
<li><b>Hanzi (汉字)</b>: Chinese characters. Each character is one syllable and usually has a meaning of its own, for example ${Z('人', 'rén')} = person, ${Z('大', 'dà')} = big.</li>
<li><b>Pinyin (拼音)</b>: a way of writing the sound of a character with Latin letters. Pinyin is a bridge for beginners; the goal is still to read hanzi.</li>
<li><b>Tones (声调)</b>: the rise and fall of the voice on each syllable. The same syllable with a different tone is a different word.</li></ol>`)}
<h3>Example: one syllable, several meanings</h3>
<p>Tap each word to hear it. The letters are the same, <i>ma</i>, but the tone is different:</p>
${EX(`妈|mā|mother (tone 1: high and level)
麻|má|hemp (tone 2: rising)
马|mǎ|horse (tone 3: falling, then rising)
骂|mà|to scold (tone 4: sharp fall)
吗|ma|question particle (neutral tone: short and light)`)}
<h3>Good news for English speakers</h3>
<ul>
<li><b>Words never change their form.</b> No "eat, ate, eaten", no "I am, you are, he is", no plural -s and no grammatical gender: ${Z('我吃', 'wǒ chī')} = I eat, ${Z('他吃', 'tā chī')} = he eats.</li>
<li><b>The basic word order is the same as in English:</b> subject + verb + object. ${Z('我喝水。', 'Wǒ hē shuǐ.')} = I drink water.</li>
<li><b>Time is shown with words</b> such as "yesterday" or "already", not by changing the verb.</li>
<li>There is no "a" or "the" to worry about.</li>
<li>You already know a few words with Chinese roots: <i>tea</i> (from the Hokkien pronunciation of 茶, which Mandarin says ${Z('茶', 'chá')}), <i>kowtow</i> (${Z('叩头', 'kòutóu')}), <i>kung fu</i> (${Z('功夫', 'gōngfu')}), <i>feng shui</i> (${Z('风水', 'fēngshuǐ')}) and <i>lychee</i> (${Z('荔枝', 'lìzhī')}).</li>
</ul>
<h3>What needs special attention</h3>
<ul>
<li><b>Tones</b>: English uses pitch for feeling and emphasis ("Really?" / "Really!"), not to tell words apart, so your ears need training. This stage has listening drills.</li>
<li><b>Sounds that English does not have</b>: x, q, j, ü, and the difference between zh/j, ch/q and sh/x.</li>
<li><b>Hanzi</b>: they have to be learned one by one, but they are built from parts (radicals) that come back again and again, so it gets easier as you go.</li>
<li><b>Where time and place go</b>: they stand <i>before</i> the verb. ${Z('我在家吃饭。', 'Wǒ zài jiā chī fàn.')} = literally "I at home eat" (I eat at home).</li>
</ul>
<h3>Simplified and traditional characters</h3>
<p>There are two forms of hanzi. <b>Simplified characters (简体字)</b> are used in mainland China, Singapore and Malaysia, and in the YCT and HSK exams. <b>Traditional characters (繁體字)</b> are used in Taiwan and Hong Kong. This site uses simplified characters. Example: 学 (simplified) = 學 (traditional), meaning "to study".</p>
<h3>How this site is organised</h3>
<ol>
<li><b>Stage 0 · Foundations</b> (you are here): sounds, tones, characters, numbers, how to study.</li>
<li><b>Stages 1–3</b>: step-by-step lessons with vocabulary, grammar, dialogues and practice. After Stage 3 your vocabulary matches HSK 3 / YCT 4 (600 words).</li>
<li><b>Stage 4</b> (HSK 4): lessons with short readings, plus a level guide.</li>
<li><b>Stage 5</b> (HSK 5): 50 lessons with 1,300 new words and longer readings. After Stage 5 your vocabulary matches HSK 5 (2,500 words).</li>
<li><b>Stage 6</b> (HSK 6): 50 lessons with 2,500 new words; many of the readings are classic stories that the exam often refers to. After Stage 6 your vocabulary matches HSK 6 (5,000 words).</li>
<li><b>Stage 7</b> (HSK 7–9): 55 lessons with 4,043 new words arranged by theme, from character and family to law, science and literature, plus a level guide.</li>
<li><b>Exams</b>: formats explained and mock tests for YCT 1–4, YCT Speaking, HSK 1–6 and HSK 3.0.</li>
</ol>
${BOX('tip', 'Advice', '<p>Do not skip Stage 0, even if it feels slow. Getting sounds and tones right from the start is much easier than repairing bad habits later.</p>')}
`,
      quiz: [
        { q: 'The language tested in YCT and HSK is…', o: ['Standard Mandarin (普通话)', 'Hokkien', 'Cantonese', 'Hakka'], a: 0, why: 'YCT and HSK test Standard Chinese, Putonghua.' },
        { q: 'Pinyin is…', o: ['Mandarin sounds written in Latin letters', 'Another name for traditional characters', 'The accent of Beijing', 'The name of a language exam'], a: 0, why: 'Pinyin writes the sounds with Latin letters, including the tone marks.' },
        { q: 'Listen, then choose the meaning.', say: '马', o: ['horse (mǎ)', 'mother (mā)', 'to scold (mà)', 'hemp (má)'], a: 0, why: '马 mǎ: tone 3, falling and then rising.' },
        { q: 'The characters used in the HSK exam are…', o: ['Simplified characters (简体字)', 'Traditional characters (繁體字)', 'Both are required', 'No characters, only pinyin'], a: 0, why: 'HSK and YCT use simplified characters.' },
        { q: '“我在家吃饭” means…', o: ['I eat at home', 'I am at a restaurant', 'My home is eating', 'I cook at home'], a: 0, why: 'The place (在家) stands before the verb (吃饭).' }
      ]
    },
    {
      id: '0-2', title: 'The four tones and the neutral tone', zh: '四个声调',
      goals: ['Pronounce tones 1, 2, 3, 4 and the neutral tone', 'Recognise tones when you hear them', 'Read the tone marks in pinyin'],
      html: () => `
<p>Imagine that your voice has a scale from 1 (lowest) to 5 (highest). Each tone is a movement of the voice on that scale. Tap a card to listen.</p>
${W('tones')}
${BOX('key', 'How to make each tone', `<ul>
<li><b>Tone 1 ( ˉ )</b>, as in <i>mā</i>: high and level, like holding one sung note, "maaa".</li>
<li><b>Tone 2 ( ˊ )</b>, as in <i>má</i>: rising from the middle to the top, like a surprised "Huh?" or "What?".</li>
<li><b>Tone 3 ( ˇ )</b>, as in <i>mǎ</i>: down to the bottom of your voice and then slightly up, like a doubtful "Weeell…". In fast speech you often hear only the low part.</li>
<li><b>Tone 4 ( ˋ )</b>, as in <i>mà</i>: a sharp drop from top to bottom, like a firm "No!" or "Stop!".</li>
<li><b>Neutral tone</b> (no mark), as in <i>ma</i>: short, light and unstressed.</li>
</ul>`)}
<h3>Where does the tone mark go?</h3>
<p>It stands above a vowel: <b>a</b> or <b>e</b> comes first (hǎo, méi); in <b>ou</b> it is above the o (gǒu); otherwise above the last vowel (duì, liù, guó).</p>
<h3>Train your ear: tone pairs</h3>
<p>Most Mandarin words have two syllables. Listen to the most common tone combinations:</p>
${EX(`中国|Zhōngguó|China (1 + 2)
飞机|fēijī|aeroplane (1 + 1)
老师|lǎoshī|teacher (3 + 1)
学生|xuésheng|student (2 + neutral)
电视|diànshì|television (4 + 4)
你好|nǐ hǎo|hello (3 + 3, said as ní hǎo)
米饭|mǐfàn|cooked rice (3 + 4)
喝茶|hē chá|to drink tea (1 + 2)`)}
${W('tonepairs')}
${BOX('tip', 'A 3-minute daily exercise', '<p>Say out loud: <b>mā má mǎ mà</b>, then <b>bā bá bǎ bà</b>, then <b>yī yí yǐ yì</b>. Move your hand along with the shape of the tone (level, rising, down and up, falling). Record yourself on the Speaking practice page and compare. Watch out for one English habit: do not let your voice rise at the end just because the sentence is a question; every word keeps its own tone.</p>')}
`,
      quizGen: 'tones'
    },
    {
      id: '0-3', title: 'Initials: how syllables begin', zh: '声母',
      goals: ['Pronounce the 21 pinyin initials', 'Tell b/p, d/t and g/k apart by the puff of air', 'Master the hard ones: zh ch sh r, j q x, z c s'],
      html: () => `
<p>A Mandarin syllable = <b>initial</b> (opening consonant) + <b>final</b> (the rest) + <b>tone</b>. Example: <i>m + ā = mā</i>. There are 21 initials. Many sound like English, but a few letters stand for <b>very different sounds</b>. Tap each box to hear an example.</p>
${W('initials')}
${BOX('key', 'b/p, d/t, g/k: it is all about the puff of air', `<p>In Mandarin the only difference inside these pairs is the <b>puff of air</b>; the voice does not buzz for either of them:</p>
<ul><li><b>b, d, g</b> = the p, t, k you say after an s in English: <i>s<b>p</b>y, s<b>t</b>y, s<b>k</b>y</i>. No puff.</li>
<li><b>p, t, k</b> = the p, t, k at the start of <i><b>p</b>ie, <b>t</b>ie, <b>k</b>ey</i>, with a <i>strong puff</i>. Hold a thin sheet of paper in front of your mouth: it should move when you say <i>pà</i> and stay still when you say <i>bà</i>.</li></ul>
<p>An English b, d or g is close enough to be understood. The same puff separates <b>z/c</b>, <b>zh/ch</b> and <b>j/q</b>.</p>`)}
<h3>Three groups that are often mixed up</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Group</th><th>Tongue position</th><th>Roughly like</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>z c s</b></td><td>tip of the tongue behind the upper front teeth</td><td>z = "ds" in <i>kids</i>, c = "ts" in <i>cats</i> + a puff, s = "s"</td><td>${Z('字', 'zì')} ${Z('菜', 'cài')} ${Z('四', 'sì')}</td></tr>
<tr><td><b>zh ch sh r</b></td><td>tip of the tongue <b>curled up</b> towards the roof of the mouth</td><td>zh = "j" in <i>jerk</i>, ch = "ch" in <i>church</i> + a puff, sh = "sh" in <i>shirt</i>, r = between the "r" in <i>run</i> and the "s" in <i>pleasure</i></td><td>${Z('中', 'zhōng')} ${Z('吃', 'chī')} ${Z('是', 'shì')} ${Z('热', 'rè')}</td></tr>
<tr><td><b>j q x</b></td><td>tip of the tongue behind the <b>lower</b> teeth, lips in a smile; always followed by i or ü</td><td>j = "j" in <i>jeep</i>, q = "ch" in <i>cheese</i> + a puff, x = between "s" and "sh", as in <i>sheep</i> with a smile</td><td>${Z('鸡', 'jī')} ${Z('七', 'qī')} ${Z('西', 'xī')}</td></tr>
</tbody></table></div>
<p>Take care with the spelling: <b>q</b> has nothing to do with "kw", <b>x</b> is never "ks" or "z", <b>c</b> is never "k", and <b>zh</b> is not the sound in "pleasure".</p>
${BOX('tip', 'The trap of the letter "i"', `<p>After <b>z c s zh ch sh r</b> the letter <b>i</b> is <u>not</u> said "ee". It is only the buzz of the consonant going on a little longer. So ${Z('四', 'sì')} is not "see" but "sssz", and ${Z('是', 'shì')} sounds a bit like "shr". Compare ${Z('四', 'sì')} (four) with ${Z('戏', 'xì')} (play, drama), where the i is a real "ee".</p>`)}
<h3>The sounds h and r</h3>
<ul><li><b>h</b> is rougher than an English h. It comes from the back of the mouth, like a soft version of the "ch" in Scottish <i>loch</i>: ${Z('好', 'hǎo')}, ${Z('喝', 'hē')}.</li>
<li><b>r</b> is made without rounding the lips. Curl your tongue as for <i>sh</i>, then switch your voice on: ${Z('人', 'rén')}, ${Z('日', 'rì')}.</li></ul>
`,
      quizGen: 'initials'
    },
    {
      id: '0-4', title: 'Finals and spelling rules', zh: '韵母',
      goals: ['Pronounce the vowels a o e i u ü and the combined finals', 'Tell -n and -ng apart', 'Understand the spelling with y and w and the dots on ü'],
      html: () => `
<p>The final is the part of the syllable after the initial. There are 6 basic vowels and about 30 combinations. Tap to listen.</p>
${W('finals')}
${BOX('key', 'Finals that English speakers often get wrong', `<ul>
<li><b>e</b>: not the "e" of <i>bed</i> or <i>me</i>. Start from the "u" in <i>duh</i> and pull your tongue back: ${Z('饿', 'è')}, ${Z('喝', 'hē')}.</li>
<li><b>ü</b>: say "ee" and round your lips as if to whistle, like French <i>tu</i> or German <i>über</i>: ${Z('鱼', 'yú')}, ${Z('女', 'nǚ')}.</li>
<li><b>-n</b> and <b>-ng</b>: as in English <i>sin</i> and <i>sing</i>, but the vowel changes too: <i>an</i> is a bright "ahn", <i>ang</i> a dark "ahng". ${Z('饭', 'fàn')} (cooked rice) ≠ ${Z('放', 'fàng')} (to put).</li>
<li><b>ian</b> is said "yen", not "ee-an": ${Z('天', 'tiān')}, ${Z('见', 'jiàn')}.</li>
<li><b>ou</b> is "oh", never the "ou" in <i>out</i>: ${Z('狗', 'gǒu')}. <b>ao</b> is the "ow" in <i>how</i>: ${Z('好', 'hǎo')}.</li>
<li><b>ei</b> is the "ay" in <i>day</i>, and <b>ui</b> is "way": ${Z('黑', 'hēi')}, ${Z('对', 'duì')}.</li>
<li><b>er</b>: like American English "are" with the tongue curled: ${Z('二', 'èr')}.</li>
</ul>`)}
<h3>Spelling rules worth learning by heart</h3>
<ol>
<li><b>y and w</b> replace i and u at the start of a syllable: i → <b>yi</b>, ia → <b>ya</b>, ie → <b>ye</b>, u → <b>wu</b>, uo → <b>wo</b>, ü → <b>yu</b>.</li>
<li><b>The dots of ü disappear</b> after j, q, x and y, but the sound stays ü: ${Z('去', 'qù')} (qü), ${Z('学', 'xué')} (xüé), ${Z('鱼', 'yú')} (yü). After n and l the dots are written: ${Z('女', 'nǚ')} ≠ ${Z('努', 'nǔ')}.</li>
<li><b>Short forms</b>: iou → <b>iu</b> (${Z('六', 'liù')}), uei → <b>ui</b> (${Z('对', 'duì')}), uen → <b>un</b> (${Z('春', 'chūn')}). You can still hear a small "o" or "e" in the middle.</li>
<li>An <b>apostrophe</b> separates syllables that could be misread: ${Z('西安', "Xī'ān")} (the city of Xi'an, two syllables) ≠ ${Z('先', 'xiān')} (first, one syllable).</li>
</ol>
`,
      quizGen: 'finals'
    },
    {
      id: '0-5', title: 'Tone changes and the neutral tone', zh: '变调',
      goals: ['Apply the tone change 3 + 3', 'Pronounce 不 and 一 correctly', 'Recognise the neutral tone and the ending 儿'],
      html: () => `
<p>In real speech some tones change so that they are easier to say. Dictionaries give the original tone, so these rules have to be learned.</p>
<h3>1. Tone 3 + tone 3 → tone 2 + tone 3</h3>
<p>When two third tones follow each other, the first becomes a second tone. The spelling keeps tone 3.</p>
${EX(`你好|nǐ hǎo → ní hǎo|hello
很好|hěn hǎo → hén hǎo|very good
可以|kěyǐ → kéyǐ|may, can
水果|shuǐguǒ → shuíguǒ|fruit`)}
<p>Before any other tone, only the low part of tone 3 is usually said (the "half third tone"): ${Z('好吃', 'hǎochī')}, ${Z('老师', 'lǎoshī')}.</p>
<h3>2. 不 bù</h3>
<p>不 (not) has tone 4, but it becomes <b>tone 2</b> before another tone 4. On this site, as in the HSK textbooks, the pinyin of sentences already shows the tone that is spoken.</p>
${EX(`不是|bú shì|is not
不要|bú yào|do not / do not want
不好|bù hǎo|not good
不来|bù lái|not coming`)}
<h3>3. 一 yī</h3>
<p>一 (one) changes with the tone that follows:</p>
<ul><li>before tone 4 → <b>yí</b>: ${Z('一个', 'yí ge')}, ${Z('一样', 'yíyàng')}</li>
<li>before tones 1, 2 and 3 → <b>yì</b>: ${Z('一天', 'yì tiān')}, ${Z('一年', 'yì nián')}, ${Z('一起', 'yìqǐ')}</li>
<li>it stays <b>yī</b> when counting, at the end of a word, or as an ordinal number: ${Z('一', 'yī')}, ${Z('十一', 'shíyī')}, ${Z('第一', 'dì-yī')}, ${Z('一月', 'yīyuè')}</li></ul>
<h3>4. The neutral tone</h3>
<p>Some syllables are short and light, without a tone, much like the unstressed syllables of English: particles (${Z('吗', 'ma')} ${Z('呢', 'ne')} ${Z('的', 'de')} ${Z('了', 'le')}), the ending ${Z('们', 'men')}, and the second syllable of doubled words.</p>
${EX(`妈妈|māma|mum
爸爸|bàba|dad
谢谢|xièxie|thank you
朋友|péngyou|friend
我们|wǒmen|we, us`)}
<h3>5. The ending 儿 (er)</h3>
<p>In Beijing and northern China many words end in an extra <b>-r</b> (written 儿). In the south people use it much less. Both are correct.</p>
${EX(`哪儿|nǎr|where (= 哪里 nǎlǐ)
这儿|zhèr|here (= 这里 zhèlǐ)
一点儿|yìdiǎnr|a little`)}
`,
      quiz: [
        { q: '你好 is said…', say: '你好', o: ['ní hǎo', 'nǐ hǎo', 'nǐ háo', 'nì hǎo'], a: 0, why: 'Tone 3 + tone 3: the first third tone becomes a second tone.' },
        { q: '不是 (is not) is said…', say: '不是', o: ['bú shì', 'bù shì', 'bǔ shì', 'bū shì'], a: 0, why: '不 becomes tone 2 before tone 4.' },
        { q: '一天 (one day) is said…', say: '一天', o: ['yì tiān', 'yī tiān', 'yí tiān', 'yǐ tiān'], a: 0, why: '一 is said with tone 4 (yì) before tone 1.' },
        { q: '一个 (one of something) is said…', say: '一个', o: ['yí ge', 'yì ge', 'yī ge', 'yǐ ge'], a: 0, why: '个 is originally tone 4 (gè), so 一 becomes tone 2.' },
        { q: 'Which word has a neutral tone on the second syllable?', o: ['谢谢 xièxie', '中国 Zhōngguó', '电视 diànshì', '飞机 fēijī'], a: 0, why: 'Doubled words such as 谢谢, 妈妈 and 爸爸 have a neutral tone on the second syllable.' },
        { q: '第一 (the first) is said…', o: ['dì-yī', 'dì-yí', 'dì-yì', 'dí-yī'], a: 0, why: 'As an ordinal number, 一 stays yī.' }
      ]
    },
    {
      id: '0-6', title: 'Meet the characters: strokes, order, radicals', zh: '认识汉字',
      goals: ['Know the 8 basic strokes', 'Apply the rules of stroke order', 'Use radicals to guess the meaning'],
      html: () => `
<p>Hanzi look complicated, but all of them are built from a small number of <b>strokes</b> (笔画), and many are put together from <b>components</b> that keep coming back.</p>
<h3>Eight basic strokes</h3>
${W('strokes')}
<h3>Seven rules of stroke order (笔顺)</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Rule</th><th>Examples</th></tr></thead><tbody>
<tr><td>Horizontal before vertical (先横后竖)</td><td>${Z('十')}</td></tr>
<tr><td>Falling left (撇) before falling right (捺)</td><td>${Z('人')} ${Z('八')}</td></tr>
<tr><td>From top to bottom (从上到下)</td><td>${Z('三')}</td></tr>
<tr><td>From left to right (从左到右)</td><td>${Z('明')} ${Z('你')}</td></tr>
<tr><td>From outside to inside (从外到内)</td><td>${Z('月')} ${Z('同')}</td></tr>
<tr><td>Fill the box, then close it (先里头后封口)</td><td>${Z('日')} ${Z('国')}</td></tr>
<tr><td>Middle first, then both sides (先中间后两边)</td><td>${Z('小')} ${Z('水')}</td></tr>
</tbody></table></div>
<p>Try it yourself: choose a character, watch the animation, then write it in the box with your finger or mouse.</p>
${W('writer', 'data-c="人大口中日月水火木好"')}
<h3>Radicals: the key to guessing the meaning</h3>
<p>Most characters have a <b>meaning part</b> (the radical) and a <b>sound part</b>. Example: ${Z('妈', 'mā')} = 女 (woman, meaning) + 马 (mǎ, sound). Knowing the 20 radicals below already helps a great deal.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Radical</th><th>Meaning</th><th>Examples</th></tr></thead><tbody>
${[['亻 (人)', 'person', '你 他 们 住'], ['口', 'mouth', '吃 喝 叫 吗'], ['女', 'woman', '妈 她 好 姐'], ['木', 'tree, wood', '树 椅 桌 杯'], ['氵(水)', 'water', '河 汤 洗 游'], ['灬 (火)', 'fire, heat', '热 点 照 熊'], ['忄/心', 'heart, feelings', '忙 快 想 意'], ['扌(手)', 'hand', '打 找 拿 把'], ['日', 'sun, day', '明 时 早 晚'], ['月', 'moon; body', '朋 服 脸 腿'], ['讠(言)', 'words, speech', '说 话 语 谁'], ['钅(金)', 'metal', '钱 铅 银 错'], ['艹', 'grass, plants', '草 花 茶 菜'], ['宀', 'roof, house', '家 字 安 室'], ['门', 'door', '们 问 间 闻'], ['饣(食)', 'food', '饭 饿 饱 馆'], ['纟(丝)', 'silk, thread', '红 绿 给 经'], ['辶', 'walking', '这 进 远 近'], ['⻊(足)', 'foot', '跑 跳 踢 路'], ['目', 'eye', '看 眼 睛 睡']].map(r => `<tr><td class="zh" style="font-size:1.3rem">${r[0]}</td><td>${r[1]}</td><td>${r[2].split(' ').map(c => Z(c)).join(' ')}</td></tr>`).join('')}
</tbody></table></div>
<h3>Four ways characters are put together</h3>
<ul><li><b>Single</b>: ${Z('人')} ${Z('大')} ${Z('中')}</li><li><b>Left and right</b>: ${Z('明')} = 日 + 月, ${Z('你')} = 亻 + 尔</li><li><b>Top and bottom</b>: ${Z('字')} = 宀 + 子, ${Z('爸')} = 父 + 巴</li><li><b>Enclosing</b>: ${Z('国')} = 囗 + 玉, ${Z('问')} = 门 + 口</li></ul>
${BOX('tip', 'How to remember characters', '<ol><li>Learn a character <b>inside words</b>, not on its own: 学 is easier to remember through 学生, 学校 and 学习.</li><li>Make up a story from its parts: 好 = 女 (woman) + 子 (child) → "mother and child = good".</li><li>Write it 3–5 times in the right stroke order while saying the sound.</li><li>Review with flashcards: tomorrow, in 3 days, in a week.</li></ol>')}
`,
      quiz: [
        { q: 'The first stroke of 十 is…', o: ['horizontal (横)', 'vertical (竖)', 'a dot (点)', 'a hook (钩)'], a: 0, why: 'The rule: horizontal before vertical.' },
        { q: 'The radical 氵 has to do with…', o: ['water', 'fire', 'hands', 'people'], a: 0, why: '氵 is the form of 水 (water) on the left side, as in 河 (river) and 洗 (to wash).' },
        { q: '妈 consists of 女 + 马. Which part gives the sound?', o: ['马 (mǎ)', '女 (nǚ)', 'both', 'neither'], a: 0, why: '马 mǎ gives the sound "ma"; 女 gives the meaning "woman".' },
        { q: 'When do you write the bottom stroke that closes 国?', o: ['at the very end', 'at the very beginning', 'after the left stroke', 'there is no rule'], a: 0, why: 'Fill the box, then close it: the bottom of the frame comes last.' },
        { q: 'The radical 扌 means…', o: ['hand', 'foot', 'eye', 'heart'], a: 0, why: '扌 = 手 (hand): 打 (to hit), 找 (to look for), 拿 (to take).' },
        { q: 'Characters with the radical 讠 usually have to do with…', o: ['speech / words', 'metal', 'food', 'doors'], a: 0, why: '讠 = 言 (words), as in 说 (to speak) and 话 (speech).' }
      ]
    },
    {
      id: '0-7', title: 'Numbers from 0 to 10,000', zh: '数字',
      goals: ['Count from 0 to 99 and in hundreds', 'Tell 二 and 两 apart', 'Read phone numbers and years'],
      words: `
一|yī|one|1 y1|1️⃣
二|èr|two|1 y1|2️⃣
三|sān|three|1 y1|3️⃣
四|sì|four|1 y1|4️⃣
五|wǔ|five|1 y1|5️⃣
六|liù|six|1 y1|6️⃣
七|qī|seven|1 y1|7️⃣
八|bā|eight|1 y1|8️⃣
九|jiǔ|nine|1 y1|9️⃣
十|shí|ten|1 y1|🔟
零|líng|zero|2
两|liǎng|two (of something)|2
百|bǎi|hundred|2 y2
千|qiān|thousand|2
万|wàn|ten thousand|3`,
      html: () => `
<p>Chinese numbers are very regular. Learn 0–10 by heart and put the rest together. Tap a number to listen.</p>
${W('numbers')}
<h3>11 to 99: like building blocks</h3>
<p>No "eleven", "twelve" or "thirteen" to memorise:</p>
${EX(`十一|shíyī|11 (ten-one)
十五|shíwǔ|15
二十|èrshí|20 (two-ten)
二十一|èrshíyī|21
四十八|sìshíbā|48
九十九|jiǔshíjiǔ|99`)}
<h3>Hundreds, thousands, tens of thousands</h3>
${EX(`一百|yìbǎi|100
一百零五|yìbǎi líng wǔ|105 (a zero in the middle is read 零)
三百二十|sānbǎi èrshí|320
一千|yìqiān|1,000
一万|yíwàn|10,000 (Chinese has its own unit, 万 = ten thousand)
十万|shíwàn|100,000`)}
<p>English groups large numbers by thousands, Chinese by ten thousands. So 100,000 is "ten 万" and one million is "a hundred 万": ${Z('一百万', 'yìbǎi wàn')}.</p>
${BOX('key', '二 èr or 两 liǎng?', `<ul><li><b>二</b> for counting, inside numbers, for ordinals and dates: ${Z('二', 'èr')}, ${Z('十二', 'shí\'èr')}, ${Z('二月', 'èryuè')} (February), ${Z('第二', 'dì-èr')}.</li>
<li><b>两</b> for "two of something", in front of a measure word: ${Z('两个人', 'liǎng ge rén')} (two people), ${Z('两点', 'liǎng diǎn')} (two o'clock).</li></ul>`)}
<h3>Phone numbers, rooms and years</h3>
<p>These are read digit by digit. The digit 1 is often said <b>yāo</b> so that it is not mistaken for 七 qī.</p>
${EX(`我的电话是一三八…|wǒ de diànhuà shì yāo sān bā…|my phone number is 138…
二〇二六年|èr líng èr liù nián|the year 2026
三零五房间|sān líng wǔ fángjiān|room 305`)}
${BOX('id', 'Culture', '<p>The number <b>8 (八 bā)</b> is considered lucky because it sounds similar to 发 (fā, to prosper). The number <b>4 (四 sì)</b> is avoided because it sounds like 死 (sǐ, to die). Chinese people also have hand signs for 6 to 10; for example, 6 is shown with the thumb and the little finger.</p>')}
`,
      quizGen: 'numbers'
    },
    {
      id: '0-8', title: 'How to study, and a map of the exams', zh: '怎么学',
      goals: ['Have a daily study routine', 'Be able to type hanzi with pinyin', 'Choose your route: YCT or HSK'],
      html: () => `
<h2>A routine of 30 minutes a day</h2>
<p>A little study <b>every day</b> works far better than three hours once a week. A sample routine:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Minutes</th><th>Activity</th><th>On this site</th></tr></thead><tbody>
<tr><td>5</td><td>Review old words</td><td><a href="#/kartu">Flashcards</a></td></tr>
<tr><td>10</td><td>New lesson: listen first, then read the pinyin, then look at the hanzi</td><td>The <i>Lesson</i> tab</td></tr>
<tr><td>5</td><td>Repeat the audio out loud (<i>shadowing</i>)</td><td>The speaker buttons and <a href="#/bicara">Speaking practice</a></td></tr>
<tr><td>5</td><td>Write 3–5 new characters</td><td>On paper, following the stroke order rules of lesson <a href="#/l/0-6">0-6</a></td></tr>
<tr><td>5</td><td>Quiz</td><td>The <i>Practice</i> tab (pass at ≥ 80%)</td></tr>
</tbody></table></div>
<h3>Seven habits of successful learners</h3>
<ol>
<li><b>Say it out loud.</b> Reading silently trains neither your mouth nor your tones.</li>
<li><b>Learn in sentences</b>, not as loose words. ${Z('我喜欢喝茶。', 'Wǒ xǐhuan hē chá.')} is more useful than 喜欢 on its own.</li>
<li><b>Do not lean on pinyin for too long.</b> Start recognising hanzi from Stage 1. The lesson pages have a button that hides the pinyin.</li>
<li><b>Review on time.</b> The flashcards on this site schedule the reviews for you (tomorrow, 3 days, a week and so on).</li>
<li><b>Listen every day</b>: songs, children's videos, dramas with subtitles. Tones are easier for an ear that is used to them.</li>
<li><b>Do not be afraid of mistakes.</b> Chinese speakers are usually delighted to hear a foreigner try to speak Mandarin.</li>
<li><b>Have an exam to aim for.</b> A YCT or HSK goal with a clear date keeps your study on track.</li>
</ol>
<h2>Typing hanzi with pinyin</h2>
<p>You type characters by typing the pinyin (without tones) and choosing the hanzi that appears. Install the keyboard now:</p>
<ul>
<li><b>Android (Gboard):</b> Settings → Languages → Add keyboard → <i>Chinese (Simplified)</i> → Pinyin.</li>
<li><b>iPhone/iPad:</b> Settings → General → Keyboard → Keyboards → Add New Keyboard → <i>Chinese, Simplified</i> → Pinyin – QWERTY.</li>
<li><b>Windows:</b> Settings → Time &amp; language → Language &amp; region → Add a language → <i>Chinese (Simplified, China)</i>. Switch keyboards with Win + Space.</li>
<li><b>Mac:</b> System Settings → Keyboard → Input Sources → + → <i>Chinese, Simplified</i> → Pinyin – Simplified.</li>
</ul>
<p>Example: type <code>nihao</code> → choose 你好. For ü, type <code>v</code>: <code>nv</code> → 女.</p>
<h2>A map of the exams: YCT or HSK?</h2>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Stage on this site</th><th>Vocabulary</th><th>YCT (school pupils)</th><th>HSK 2.0</th><th>HSK 3.0 (new)</th></tr></thead><tbody>
<tr><td>Stage 1</td><td>±150</td><td>YCT 1 (80) → YCT 2 (150)</td><td>HSK 1</td><td rowspan="2">HSK 1 (300)</td></tr>
<tr><td>Stage 2</td><td>±300</td><td>YCT 3</td><td>HSK 2</td></tr>
<tr><td>Stage 3</td><td>±600</td><td>YCT 4 (+ YCT Speaking Intermediate)</td><td>HSK 3</td><td>HSK 2 (500) → towards HSK 3 (1,000)</td></tr>
<tr><td>Stage 4</td><td>±1,200</td><td>–</td><td>HSK 4</td><td>HSK 3–4</td></tr>
<tr><td>Stage 5</td><td>±2,500</td><td>–</td><td>HSK 5</td><td>HSK 4–5</td></tr>
<tr><td>Stage 6</td><td>±5,000</td><td>–</td><td>HSK 6</td><td>HSK 6</td></tr>
<tr><td>Stage 7</td><td>±11,000</td><td>–</td><td>–</td><td>HSK 7–9</td></tr>
</tbody></table></div>
<ul>
<li><b>School pupils (about 7–15):</b> YCT 1 → 2 → 3 → 4, plus YCT Speaking Basic (after YCT 2) and Intermediate (after YCT 4). After YCT 4, go on to HSK 3 or 4.</li>
<li><b>Teenagers and adults:</b> go straight to HSK. Universities in China usually ask for HSK 4 or 5. Since 13 December 2026 the regular HSK 1–6 exams use the new format (HSK 3.0); see the <a href="#/ujian">Exams</a> page.</li>
<li>The route is the same for everyone: <b>Foundations → Stage 1 → Stage 2 → Stage 3 → …</b>. The exams are just checkpoints along the ladder.</li>
</ul>
${BOX('tip', 'How long does it take?', '<p>A rough guide for 30–45 minutes a day: Stage 1 ≈ 1–2 months, Stage 2 ≈ 2 months, Stage 3 ≈ 3–4 months, HSK 4 ≈ another 6–9 months. Everyone is different; what counts is being consistent.</p>')}
`,
      quiz: [
        { q: 'The most effective way to study is…', o: ['A little, but every day', '3 hours once a week', 'Reading only pinyin', 'Only watching films'], a: 0, why: 'Regular review makes memories last.' },
        { q: 'To type 你好 on a pinyin keyboard, you type…', o: ['nihao', 'ni3hao3', '你好', 'nǐhǎo with tone marks'], a: 0, why: 'On a pinyin keyboard you type without tones and then choose the hanzi.' },
        { q: 'The exam for school pupils is…', o: ['YCT', 'HSK 7–9', 'HSKK Advanced', 'TOEFL'], a: 0, why: 'YCT (Youth Chinese Test) was designed for school pupils.' },
        { q: 'After Stage 3 your vocabulary roughly matches…', o: ['HSK 3 / YCT 4', 'HSK 6', 'HSK 1', 'HSK 7–9'], a: 0, why: 'Stage 3 brings you to 600 words, the level of HSK 3 (2.0) and YCT 4.' }
      ]
    }
  ]
});
