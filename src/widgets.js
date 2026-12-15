/* Interactive pieces inside lesson texts (W('name') placeholders), the generated drills for the Fondasi lessons,
   and the voice recorder used on the speaking pages. */

/* ---------------- tones ---------------- */
const TONE_SETS = [['ma', '妈麻马骂', 'ibu · rami · kuda · memarahi'], ['ba', '八拔把爸', 'delapan · mencabut · memegang · ayah'], ['yi', '衣姨椅意', 'baju · bibi · kursi · makna'],
  ['wu', '屋无五雾', 'rumah · tidak ada · lima · kabut'], ['tang', '汤糖躺烫', 'sup · gula · berbaring · panas sekali'], ['shi', '诗十使是', 'puisi · sepuluh · menyuruh · adalah'],
  ['yu', '迂鱼雨玉', 'berliku · ikan · hujan · giok'], ['ti', '踢题体替', 'menendang · soal · tubuh · mengganti'], ['tong', '通同桶痛', 'tembus · sama · ember · sakit'],
  ['hui', '灰回毁会', 'abu · kembali · merusak · bisa'], ['mi', '眯迷米密', 'menyipit · bingung · beras · rahasia']];
/* tone contours on the 1–5 pitch scale (Chao numbers) */
const CONTOUR = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2], [0.45, 1], [1, 4]], 4: [[0, 5], [1, 1]], 5: [[0.35, 3], [0.6, 3]] };
const TONE_INFO = { 1: ['Nada 1', 'tinggi datar (55)'], 2: ['Nada 2', 'naik (35)'], 3: ['Nada 3', 'turun lalu naik (214)'], 4: ['Nada 4', 'turun tajam (51)'], 5: ['Nada netral', 'pendek, ringan'] };
function contourSVG(t) {
  const X = x => 14 + x * 96, Y = l => 58 - (l - 1) * 12.5;
  const pts = CONTOUR[t].map(([x, l]) => `${X(x).toFixed(1)},${Y(l).toFixed(1)}`).join(' ');
  const axis = [1, 2, 3, 4, 5].map(l => `<line class="tc-axis" x1="12" x2="112" y1="${Y(l)}" y2="${Y(l)}"/><text class="tc-lab" x="2" y="${Y(l) + 3}">${l}</text>`).join('');
  return `<svg viewBox="0 0 120 64" aria-hidden="true">${axis}<polyline class="tc-line" points="${pts}" style="stroke:var(--t${t})"/></svg>`;
}
function wTones(el) {
  const draw = k => {
    const [base, hz, mean] = TONE_SETS[k], ms = mean.split(' · ');
    $('.tone-grid', el).innerHTML = [1, 2, 3, 4].map(t => `<button class="tone-card" type="button" data-say="${hz[t - 1]}">${contourSVG(t)}<span class="zh">${hz[t - 1]}</span><b class="tone${t}">${markTone(base, t)}</b><small>${TONE_INFO[t][0]}: ${TONE_INFO[t][1]}<br>${esc(ms[t - 1])}</small></button>`).join('')
      + (k === 0 ? `<button class="tone-card" type="button" data-say="吗">${contourSVG(5)}<span class="zh">吗</span><b class="tone5">ma</b><small>${TONE_INFO[5][0]}: ${TONE_INFO[5][1]}<br>partikel tanya</small></button>` : '');
    $$('.writer-chars button', el).forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
  };
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Empat nada · pilih suku kata, lalu ketuk kartunya</p>
<div class="writer-chars">${TONE_SETS.map((s, i) => `<button type="button" data-k="${i}" style="width:auto;padding:0 10px;font:600 1rem var(--f-body)">${s[0]}</button>`).join('')}</div>
<div class="tone-grid"></div>
<div class="btn-row" style="margin-top:12px"><button class="btn btn-small" type="button" data-play4>▶ Putar keempat nada</button></div></div>`;
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (b) draw(+b.dataset.k);
    if (e.target.closest('[data-play4]')) { const hz = $('.tone-card .zh', el) ? $$('.tone-card .zh', el).slice(0, 4).map(s => s.textContent).join('，') : ''; Speech.say(hz, 0.6); }
  });
  draw(0);
}
const TONE_PAIRS = [['飞机', 'fēijī', 'pesawat'], ['中国', 'Zhōngguó', 'Tiongkok'], ['铅笔', 'qiānbǐ', 'pensil'], ['音乐', 'yīnyuè', 'musik'],
  ['昨天', 'zuótiān', 'kemarin'], ['学习', 'xuéxí', 'belajar'], ['啤酒', 'píjiǔ', 'bir'], ['学校', 'xuéxiào', 'sekolah'],
  ['老师', 'lǎoshī', 'guru'], ['旅游', 'lǚyóu', 'berwisata'], ['你好', 'nǐ hǎo', 'halo'], ['米饭', 'mǐfàn', 'nasi'],
  ['汽车', 'qìchē', 'mobil'], ['去年', 'qùnián', 'tahun lalu'], ['汉语', 'Hànyǔ', 'bahasa Mandarin'], ['再见', 'zàijiàn', 'sampai jumpa']];
function wTonePairs(el) {
  let target = null;
  el.innerHTML = `<div class="wdg"><p class="wdg-title">16 pasangan nada · baris = nada pertama, kolom = nada kedua</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th>${[1, 2, 3, 4].map(t => `<th class="c tone${t}">+ nada ${t}</th>`).join('')}</tr></thead><tbody>
${[0, 1, 2, 3].map(r => `<tr><th class="tone${r + 1}">nada ${r + 1}</th>${[0, 1, 2, 3].map(c => { const [h, p, m] = TONE_PAIRS[r * 4 + c]; return `<td class="c"><button class="py-cell" type="button" data-pair="${r * 4 + c}" style="align-items:center;width:100%"><span class="zh">${h}</span><b style="font-size:1rem">${toneHTML(p)}</b><small>${m}</small></button></td>`; }).join('')}</tr>`).join('')}
</tbody></table></div>
<div class="btn-row"><button class="btn btn-small btn-primary" type="button" data-guess>▶ Tebak pasangan nada</button><span class="muted" data-msg>Putar kata acak, lalu ketuk kotak yang menurutmu benar.</span></div></div>`;
  el.addEventListener('click', e => {
    if (e.target.closest('[data-guess]')) { target = Math.floor(Math.random() * 16); Speech.say(TONE_PAIRS[target][0], 0.7); $('[data-msg]', el).textContent = 'Kata mana yang tadi diputar?'; return; }
    const b = e.target.closest('[data-pair]'); if (!b) return;
    const k = +b.dataset.pair;
    if (target == null) { Speech.say(TONE_PAIRS[k][0]); return; }
    const [h, p] = TONE_PAIRS[target];
    $('[data-msg]', el).innerHTML = k === target ? `<b style="color:var(--good)">Benar!</b> ${h} ${p}` : `<b style="color:var(--bad)">Belum tepat.</b> Jawabannya ${h} ${p} (nada ${Math.floor(target / 4) + 1} + ${target % 4 + 1}).`;
    target = null;
  });
}

/* ---------------- pinyin tables ---------------- */
const INITIALS = [
  ['Bibir', [['b', '爸', 'bà', 'p lembut, tanpa hembusan'], ['p', '怕', 'pà', 'p dengan hembusan kuat'], ['m', '妈', 'mā', 'seperti m'], ['f', '发', 'fā', 'seperti f']]],
  ['Ujung lidah', [['d', '大', 'dà', 't lembut, tanpa hembusan'], ['t', '他', 'tā', 't dengan hembusan'], ['n', '你', 'nǐ', 'seperti n'], ['l', '来', 'lái', 'seperti l']]],
  ['Pangkal lidah', [['g', '哥', 'gē', 'k lembut, tanpa hembusan'], ['k', '看', 'kàn', 'k dengan hembusan'], ['h', '好', 'hǎo', 'h serak, mendekati kh']]],
  ['Lidah datar (selalu + i/ü)', [['j', '鸡', 'jī', 'j tipis, bibir tersenyum'], ['q', '七', 'qī', 'c tipis + hembusan'], ['x', '西', 'xī', 'sy tipis']]],
  ['Lidah ditekuk', [['zh', '知', 'zhī', 'j berat, lidah ditekuk'], ['ch', '吃', 'chī', 'c berat + hembusan'], ['sh', '是', 'shì', 'sy berat'], ['r', '日', 'rì', 'r tanpa getar, mirip “zh” bersuara']]],
  ['Gigi depan', [['z', '字', 'zì', 'ds'], ['c', '词', 'cí', 'ts + hembusan'], ['s', '四', 'sì', 's']]]
];
const FINALS = [
  ['Vokal dasar', [['a', '八', 'bā', 'a seperti “apa”'], ['o', '我', 'wǒ', 'o bulat (uo)'], ['e', '饿', 'è', 'ə ditarik ke belakang'], ['i', '一', 'yī', 'i; setelah z c s zh ch sh r = dengung'], ['u', '五', 'wǔ', 'u'], ['ü', '鱼', 'yú', 'i dengan bibir bulat']]],
  ['Gabungan', [['ai', '爱', 'ài', 'ai'], ['ei', '黑', 'hēi', 'ei'], ['ao', '好', 'hǎo', 'au'], ['ou', '狗', 'gǒu', 'ou']]],
  ['Diawali i', [['ia', '家', 'jiā', 'ia'], ['ie', '谢', 'xiè', 'ie (ye)'], ['iao', '小', 'xiǎo', 'iau'], ['iu', '六', 'liù', 'iou'], ['ian', '天', 'tiān', 'yen (bukan yan)'], ['in', '新', 'xīn', 'in'], ['iang', '想', 'xiǎng', 'iang'], ['ing', '听', 'tīng', 'ing'], ['iong', '熊', 'xióng', 'iong']]],
  ['Diawali u', [['ua', '花', 'huā', 'ua'], ['uo', '国', 'guó', 'uo'], ['uai', '快', 'kuài', 'uai'], ['ui', '对', 'duì', 'uei'], ['uan', '玩', 'wán', 'uan'], ['un', '春', 'chūn', 'uen'], ['uang', '黄', 'huáng', 'uang']]],
  ['Diawali ü', [['üe', '学', 'xué', 'üe'], ['üan', '远', 'yuǎn', 'üen'], ['ün', '云', 'yún', 'ün']]],
  ['Sengau -n / -ng', [['an', '饭', 'fàn', 'an'], ['en', '人', 'rén', 'ən'], ['ang', '忙', 'máng', 'ang'], ['eng', '冷', 'lěng', 'əng'], ['ong', '红', 'hóng', 'ung']]],
  ['Khusus', [['er', '二', 'èr', 'ar dengan lidah ditekuk']]]
];
const pyTable = (title, groups) => `<div class="wdg"><p class="wdg-title">${title}</p>${groups.map(([g, cells]) => `<p class="py-group">${g}</p><div class="py-grid">${cells.map(([k, h, p, hint]) => `<button class="py-cell" type="button" data-say="${h}"><b>${k}</b><span><span class="zh">${h}</span> ${toneHTML(p)}</span><small>${hint}</small></button>`).join('')}</div>`).join('')}</div>`;
const wInitials = el => { el.innerHTML = pyTable('21 bunyi awal · ketuk untuk mendengar', INITIALS); };
const wFinals = el => { el.innerHTML = pyTable('Bunyi akhir · ketuk untuk mendengar', FINALS); };

/* ---------------- strokes and the stroke-order writer ---------------- */
const STROKES = [['横', 'héng', 'horizontal', 'M10 32H54', '一 十'], ['竖', 'shù', 'vertikal', 'M32 8V56', '十 中'], ['撇', 'piě', 'ke kiri bawah', 'M44 10Q38 38 12 54', '人 八'],
  ['点', 'diǎn', 'titik', 'M26 20L36 34', '六 小'], ['捺', 'nà', 'ke kanan bawah', 'M14 12Q30 42 54 52', '人 大'], ['提', 'tí', 'naik ke kanan', 'M14 48L50 24', '打 我'],
  ['折', 'zhé', 'belokan', 'M12 16H48V52', '口 日'], ['钩', 'gōu', 'kait', 'M32 8V50L22 42', '小 水']];
function wStrokes(el) {
  el.innerHTML = `<div class="wdg"><p class="wdg-title">8 goresan dasar</p><div class="strokes">${STROKES.map(([h, p, m, d, ex]) => `<div class="stroke"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="${d}"/></svg><b>${Z(h)}</b><small>${p} · ${m}<br>contoh: ${ex.split(' ').map(c => Z(c)).join(' ')}</small></div>`).join('')}</div></div>`;
}
let writerLib = null;
function loadWriter() {
  if (window.HanziWriter) return Promise.resolve();
  if (!writerLib) writerLib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js'; s.onload = ok; s.onerror = () => { writerLib = null; no(); }; document.head.appendChild(s); });
  return writerLib;
}
function wWriter(el) {
  const chars = [...(el.dataset.c || '人大口')];
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Urutan goresan · tonton lalu tulis sendiri</p>
<div class="writer-chars">${chars.map((c, i) => `<button type="button" data-c="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}</div>
<div class="writer-box"><div class="writer-target" data-target></div><div style="flex:1;min-width:200px">
<div class="btn-row"><button class="btn btn-small" type="button" data-act="anim">▶ Animasi</button><button class="btn btn-small btn-primary" type="button" data-act="quiz">✍ Tulis sendiri</button><button class="btn btn-small btn-ghost" type="button" data-act="say">${SPK} Dengar</button></div>
<p class="muted" data-out style="margin-top:10px">Pilih hanzi di atas. “Tulis sendiri”: gores dengan jari atau mouse sesuai urutan; goresan yang salah akan ditolak.</p></div></div></div>`;
  let cur = chars[0], hw = null;
  const out = $('[data-out]', el);
  const make = () => loadWriter().then(() => {
    $('[data-target]', el).innerHTML = '';
    hw = HanziWriter.create($('[data-target]', el), cur, { width: 240, height: 240, padding: 16, showOutline: true, strokeAnimationSpeed: 1, delayBetweenStrokes: 250, strokeColor: getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#141B2B', radicalColor: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#2340B8', onLoadCharDataError: () => { out.textContent = 'Data goresan tidak bisa dimuat (perlu internet untuk pertama kali).'; } });
  }).catch(() => { out.textContent = 'Animasi goresan perlu koneksi internet untuk pertama kali dimuat.'; });
  el.addEventListener('click', e => {
    const c = e.target.closest('[data-c]');
    if (c) { cur = c.dataset.c; $$('[data-c]', el).forEach(b => b.setAttribute('aria-pressed', String(b === c))); make().then(() => hw && hw.animateCharacter()); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'say') { Speech.say(cur); return; }
    const go = () => {
      if (!hw) return;
      if (a.dataset.act === 'anim') hw.animateCharacter();
      else { out.textContent = 'Mulai menulis di kotak.'; hw.quiz({ onComplete: s => { out.innerHTML = `<b style="color:var(--good)">Selesai!</b> ${s.totalMistakes} kesalahan.`; } }); }
    };
    hw ? go() : make().then(go);
  });
  make();
}

/* ---------------- numbers ---------------- */
const DIG = '零一二三四五六七八九', DIGP = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
/* a whole number 0–99,999,999 in hanzi and pinyin (with the 一 tone change before 百/千/万) */
function numZh(n) {
  if (n === 0) return ['零', 'líng'];
  const part = (x, lead) => {   // 0..9999
    const units = [['千', 'qiān'], ['百', 'bǎi'], ['十', 'shí'], ['', '']], ds = String(x).padStart(4, '0').split('').map(Number);
    let h = '', p = [], zero = false, started = false;
    ds.forEach((d, i) => {
      if (d === 0) { if (started) zero = true; return; }
      if (zero) { h += '零'; p.push('líng'); zero = false; }
      if (d === 1 && i === 2 && !started && lead) { h += '十'; p.push('shí'); started = true; return; }   // 十五, not 一十五
      const [u, up] = units[i];
      const dp = d === 1 && u ? (u === '百' || u === '千' ? 'yì' : 'yī') : DIGP[d];
      h += DIG[d] + u; p.push(dp + up); started = true;
    });
    return [h, p.join(' ')];
  };
  const hi = Math.floor(n / 10000), lo = n % 10000;
  let h = '', p = '';
  if (hi) { const [a, b] = part(hi, true); h = a + '万'; p = (b === 'yī' ? 'yí' : b) + 'wàn'; }
  if (lo) { const [a, b] = part(lo, !hi); if (hi && lo < 1000) { h += '零'; p += ' líng'; } h += a; p += (p ? ' ' : '') + b; }
  return [h, p];
}
function wNumbers(el) {
  el.innerHTML = `<div class="wdg"><p class="wdg-title">0–10 · ketuk untuk mendengar</p>
<div class="py-grid">${[...Array(11).keys()].map(i => { const [h, p] = numZh(i); return `<button class="py-cell" type="button" data-say="${h}" style="align-items:center"><b>${i}</b><span class="zh" style="font-size:1.6rem">${h}</span><small>${p}</small></button>`; }).join('')}</div>
<p class="py-group">Latihan angka acak</p>
<div class="btn-row"><select data-range><option value="99">0–99</option><option value="999">0–999</option><option value="9999">0–9.999</option><option value="99999">0–99.999</option></select>
<button class="btn btn-small btn-primary" type="button" data-new>Angka baru</button><button class="btn btn-small" type="button" data-show>Tampilkan jawaban</button></div>
<p data-q style="font:800 2.2rem var(--f-display);margin:12px 0 0"></p><p data-a class="zh" style="font-size:1.4rem;margin:4px 0 0"></p></div>`;
  let cur = 0;
  const show = on => { const [h, p] = numZh(cur); $('[data-a]', el).innerHTML = on ? `${sayBtn(h, 'sm')} ${h} <span class="py">${p}</span>` : '<span class="muted" style="font:0.9rem var(--f-body)">Coba ucapkan dulu, lalu tampilkan jawaban.</span>'; };
  el.addEventListener('click', e => {
    if (e.target.closest('[data-new]')) { cur = Math.floor(Math.random() * (+$('[data-range]', el).value + 1)); $('[data-q]', el).textContent = cur.toLocaleString('id-ID'); show(false); }
    if (e.target.closest('[data-show]')) show(true);
  });
}

const WIDGETS = { tones: wTones, tonepairs: wTonePairs, initials: wInitials, finals: wFinals, strokes: wStrokes, writer: wWriter, numbers: wNumbers };
function mountWidgets(root) { $$('[data-w]', root).forEach(el => { const f = WIDGETS[el.dataset.w]; if (f && !el.dataset.on) { el.dataset.on = '1'; f(el); } }); }

/* ---------------- generated drills for the Fondasi lessons ---------------- */
const TONE_NAMES = ['Nada 1 ( ˉ )', 'Nada 2 ( ˊ )', 'Nada 3 ( ˇ )', 'Nada 4 ( ˋ )'];
const QUIZGEN = {
  tones() {
    const qs = [];
    for (const k of pick([...TONE_SETS.keys()], 6)) {
      const t = 1 + Math.floor(Math.random() * 4), [base, hz] = TONE_SETS[k];
      qs.push({ q: 'Dengarkan. Nada berapa?', say: hz[t - 1], o: [TONE_NAMES[t - 1], ...TONE_NAMES.filter((_, i) => i !== t - 1)], a: 0, why: `${hz[t - 1]} = ${markTone(base, t)}, ${TONE_INFO[t][1]}.` });
    }
    for (const [h, p, m] of pick(TONE_PAIRS, 6)) {
      const d = pinyinDistractors(p, 3); if (d.length < 3) continue;
      qs.push({ q: 'Dengarkan, lalu pilih pinyin yang benar.', say: h, o: [p, ...d], a: 0, why: `${h} ${p} = ${m}.` });
    }
    return shuffle(qs);
  },
  initials() { return pyDrill(INITIALS, [['b', 'p'], ['d', 't'], ['g', 'k'], ['z', 'c', 's'], ['zh', 'ch', 'sh', 'r'], ['j', 'q', 'x'], ['z', 'zh'], ['c', 'ch'], ['s', 'sh'], ['x', 'sh'], ['j', 'zh'], ['q', 'ch']], 'initial'); },
  finals() { return pyDrill(FINALS, [['an', 'ang'], ['en', 'eng'], ['in', 'ing'], ['ian', 'iang'], ['u', 'ü'], ['uan', 'üan'], ['un', 'ün'], ['ie', 'üe'], ['ou', 'uo'], ['ui', 'iu'], ['ao', 'ou'], ['ai', 'ei'], ['an', 'en']], 'final'); },
  numbers() {
    const qs = [];
    for (let i = 0; i < 5; i++) {
      const n = [rnd([3, 7, 12, 19, 25, 48, 66, 90, 99]), 100 + Math.floor(Math.random() * 900), 1000 + Math.floor(Math.random() * 9000)][i % 3];
      const near = uniqBy([n, n + 1, n - 1, n + 10, n - 10, n * 10, Math.floor(n / 10) || 1].filter(x => x >= 0 && x !== n), x => x);
      qs.push({ q: 'Dengarkan. Angka berapa?', say: numZh(n)[0], o: [String(n), ...pick(near, 3).map(String)], a: 0, why: `${n} = ${numZh(n).join(' ')}` });
    }
    for (let i = 0; i < 3; i++) {
      const n = 11 + Math.floor(Math.random() * 9000), [h, p] = numZh(n);
      const wrong = uniqBy([n + 1, n + 100, n - 1, n + 10].map(x => numZh(x)[0]), x => x);
      qs.push({ q: `Tulisan hanzi untuk ${n.toLocaleString('id-ID')} adalah…`, o: [h, ...wrong.slice(0, 3)], a: 0, why: `${h} ${p}` });
    }
    qs.push({ q: '“Dua orang” dalam Mandarin adalah…', o: ['两个人', '二个人', '二人', '两人个'], a: 0, why: 'Di depan kata satuan memakai 两: 两个人.' });
    qs.push({ q: 'Bulan Februari adalah…', o: ['二月', '两月', '月二', '第两月'], a: 0, why: 'Nama bulan memakai angka biasa: 二月 èryuè.' });
    return shuffle(qs);
  }
};
/* how a final is spelled with no initial: i → yi, ian → yan, u → wu, ui → wei, ü → yu, üan → yuan … */
function standalone(k) {
  if (k[0] === 'i') return k === 'i' || k === 'in' || k === 'ing' ? 'y' + k : k === 'iu' ? 'you' : 'y' + k.slice(1);
  if (k[0] === 'u') return k === 'u' ? 'wu' : k === 'ui' ? 'wei' : k === 'un' ? 'wen' : 'w' + k.slice(1);
  if (k[0] === 'ü') return 'yu' + k.slice(1);
  return k;
}
/* one listening drill over a pinyin table: hear the example, pick its pinyin among sounds that are easy to confuse */
function pyDrill(groups, sets, part) {
  const cells = groups.flatMap(g => g[1]), qs = [];
  for (const [key, h, p, hint] of pick(cells, 12)) {
    const b = bare(p).toLowerCase(), t = toneOf(p), set = sets.filter(s => s.includes(key)).flat();
    const others = set.filter(k => k !== key);
    let alts;
    if (part === 'initial') alts = others.map(k => k + b.slice(key.length));
    else {
      const ini = (b.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/) || [''])[0];
      alts = others.map(k => ini ? ini + (/^[jqx]$/.test(ini) ? k.replace(/^ü/, 'u') : k) : standalone(k));
    }
    alts = uniqBy(alts.filter(s => SYL.has(s) && s !== b), s => s);
    if (!alts.length) continue;
    const opts = [p, ...alts.slice(0, 3).map(s => markTone(s, t))];
    qs.push({ q: 'Dengarkan. Bunyi mana yang kamu dengar?', say: h, o: opts, a: 0, why: `${h} ${p}: ${key} = ${hint}.` });
  }
  return qs.slice(0, 10);
}

/* ---------------- recorder (speaking practice) ---------------- */
const Rec = {
  stream: null, mr: null, chunks: [], btn: null,
  ok: !!(navigator.mediaDevices && window.MediaRecorder),
  SR: window.SpeechRecognition || window.webkitSpeechRecognition,
  async toggle(btn) {
    if (this.mr && this.mr.state === 'recording') { this.mr.stop(); return; }
    if (!this.ok) { toast('Perekaman suara tidak didukung di browser ini.'); return; }
    const box = btn.closest('.rec'), target = btn.dataset.rec || '';
    try { this.stream = this.stream || await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { toast('Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser untuk berlatih.'); return; }
    this.chunks = []; this.mr = new MediaRecorder(this.stream); this.btn = btn;
    this.mr.ondataavailable = e => this.chunks.push(e.data);
    this.mr.onstop = () => {
      btn.classList.remove('on'); btn.title = 'Rekam';
      const url = URL.createObjectURL(new Blob(this.chunks, { type: this.mr.mimeType || 'audio/webm' }));
      let a = $('audio', box); if (!a) { a = document.createElement('audio'); a.controls = true; btn.after(a); } a.src = url;
      this.stream.getTracks().forEach(t => t.stop()); this.stream = null;
    };
    this.mr.start(); btn.classList.add('on'); btn.title = 'Berhenti';
    if (this.SR && target) this.listen(box, target);
  },
  listen(box, target) {
    const r = new this.SR(); r.lang = 'zh-CN'; r.interimResults = false; r.maxAlternatives = 1;
    const out = $('.rec-out', box);
    r.onresult = e => {
      const said = e.results[0][0].transcript, clean = s => s.replace(/[^一-鿿0-9]/g, '');
      const a = [...clean(target)], b = clean(said), hit = a.filter(c => b.includes(c)).length, pct = a.length ? Math.round(100 * hit / a.length) : 0;
      if (out) out.innerHTML = `Terdengar: <span class="zh">${esc(said)}</span> · kecocokan ${pct}%${pct >= 80 ? ' <b style="color:var(--good)">Bagus!</b>' : pct >= 50 ? ' · hampir, coba lagi' : ' · coba lebih pelan dan jelas'}`;
    };
    r.onerror = () => { if (out) out.textContent = 'Pengenalan suara tidak tersedia; dengarkan rekamanmu dan bandingkan dengan contoh.'; };
    r.onend = () => { if (this.mr && this.mr.state === 'recording') this.mr.stop(); };
    try { r.start(); } catch (e) { /* already running */ }
  }
};
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const recHTML = (target, withSay = true) => `<div class="rec">${withSay ? sayBtn(target) : ''}<button class="ico" type="button" data-rec="${esc(target)}" title="Rekam" aria-label="Rekam suaramu">${MIC}</button><p class="rec-out muted"></p></div>`;
