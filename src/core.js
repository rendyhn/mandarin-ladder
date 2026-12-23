/* Mandarin Ladder core: helpers, storage, speech, pinyin tools and the word list. */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const uniqBy = (a, f) => { const s = new Set(); return a.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };

const store = {
  get(k, d) { try { const v = localStorage.getItem('mandarinladder:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mandarinladder:' + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } }
};

function toast(msg, ms = 3200) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, ms);
}

/* ---------------- speech (the browser's own Mandarin voice) ---------------- */
const Speech = {
  voice: null, voices: [],
  ok: 'speechSynthesis' in window,
  init() {
    if (!this.ok) return;
    const load = () => {
      const all = speechSynthesis.getVoices();
      // Mainland Mandarin only: zh-TW and zh-HK voices read characters with other accents (or in Cantonese)
      this.voices = all.filter(v => /^(zh[-_](CN|Hans|SG)|cmn)/i.test(v.lang) || v.lang === 'zh');
      const want = store.get('voice', '');
      const rank = v => (v.name === want ? 100 : 0) + (/Xiaoxiao|Xiaoyi|Yunxi|Natural|Online/i.test(v.name) ? 20 : 0)
        + (/Google/i.test(v.name) ? 15 : 0) + (/Tingting|Ting-Ting|Huihui|Yaoyao|Kangkang/i.test(v.name) ? 10 : 0) + (v.localService ? 1 : 0);
      this.voice = this.voices.slice().sort((a, b) => rank(b) - rank(a))[0] || null;
      if (typeof onVoices === 'function') onVoices();
    };
    load(); speechSynthesis.addEventListener('voiceschanged', load);
  },
  say(text, rate) {
    if (!this.ok) { toast('Browser ini tidak bisa memutar suara. Coba Chrome, Edge atau Safari terbaru.'); return; }
    if (!this.voices.length) toast('Suara Mandarin belum terpasang di perangkat ini; pelafalan bisa kurang tepat. Lihat tombol speaker di atas untuk petunjuk.', 5200);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/[_＿]+/g, '，'));
    u.lang = 'zh-CN'; if (this.voice) u.voice = this.voice;
    u.rate = rate || store.get('rate', 0.8);
    speechSynthesis.speak(u);
  }
};

/* ---------------- pinyin ---------------- */
const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ', n: 'nńňǹ' };   // n: only for 嗯 (ǹg), which has no vowel
const MARK2 = {}; for (const [v, m] of Object.entries(MARKS)) [...m].forEach((c, i) => { if (c !== v) MARK2[c] = [v, i + 1]; });
/* tone of a single syllable: 1-4, or 5 for the neutral tone */
function toneOf(syl) { for (const c of syl.toLowerCase()) if (MARK2[c]) return MARK2[c][1]; return 5; }
/* put tone t on a bare syllable, following the usual rule (a/e first, then the o of ou, else the last vowel) */
function markTone(base, t) {
  if (!(t >= 1 && t <= 4)) return base;
  let i = base.search(/[ae]/i);
  if (i < 0) i = base.indexOf('ou');
  if (i < 0) { const m = [...base.matchAll(/[iouü]/g)]; if (!m.length) return base; i = m[m.length - 1].index; }
  const v = base[i].toLowerCase(); return base.slice(0, i) + MARKS[v][t - 1] + base.slice(i + 1);
}
const bare = s => s.normalize('NFD').replace(/[̄́̌̀]/g, '').normalize('NFC');
const pyKey = s => bare(s).toLowerCase().replace(/ü/g, 'v').replace(/[^a-zv]/g, '');
/* wrong versions of a pinyin string: one or two tone marks changed (no syllable splitting needed) */
function pinyinDistractors(p, n = 3) {
  const chars = [...p], pos = chars.map((c, i) => MARK2[c] ? i : -1).filter(i => i >= 0), out = new Set();
  let guard = 0;
  while (out.size < n && guard++ < 60 && pos.length) {
    const c = chars.slice(), k = 1 + (pos.length > 1 && Math.random() < 0.4 ? 1 : 0);
    for (const i of pick(pos, k)) { const [v, t] = MARK2[c[i]]; let t2 = t; while (t2 === t) t2 = 1 + Math.floor(Math.random() * 4); c[i] = MARKS[v][t2 - 1]; }
    const s = c.join(''); if (s !== p) out.add(s);
  }
  return [...out];
}
/* every syllable of standard Mandarin (without tones) */
const SYL = new Set(('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo '
  + 'da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo '
  + 'ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo '
  + 'la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nü nüe o ou '
  + 'pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo '
  + 'sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo '
  + 'wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun '
  + 'za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo').split(' '));
/* split one pinyin word (no spaces or apostrophes) into syllables. Inside a word a syllable never starts with
   a, e or o (written pinyin puts an apostrophe there), which settles cases like fāngàn = fān|gàn. */
function splitSyl(w) {
  const b = bare(w).toLowerCase().replace(/v/g, 'ü'), n = b.length, memo = {};
  const go = i => {
    if (i === n) return [];
    if (i in memo) return memo[i];
    for (let L = Math.min(6, n - i); L >= 1; L--) {
      const s = b.substr(i, L);
      if (!(SYL.has(s) || (s === 'r' && i > 0 && i + L === n))) continue;   // final r = erhua (nǎr, yìdiǎnr)
      if (i > 0 && /^[aeo]/.test(s)) continue;
      const rest = go(i + L); if (rest) return (memo[i] = [L, ...rest]);
    }
    return (memo[i] = null);
  };
  const lens = b === 'ng' ? null : go(0); if (!lens) return [w];
  const out = []; let i = 0; for (const L of lens) { out.push(w.slice(i, i + L)); i += L; }
  return out;
}
const syllables = p => p.split(/[\s'’\-]+/).filter(Boolean).flatMap(t => splitSyl(t.replace(/[^A-Za-zÀ-ɏ]/g, '')));
/* colour each syllable by its tone */
function toneHTML(p) {
  return p.replace(/([A-Za-zÀ-ɏ]+)|[^A-Za-zÀ-ɏ]+/g, (t, w) => w ? splitSyl(w).map(s => `<span class="tone${toneOf(s)}">${s}</span>`).join('') : esc(t));
}

/* ---------------- words ---------------- */
/* each word line: hanzi | pinyin | arti (Indonesian) | tags | emoji
   tags: 1-6 = HSK 2.0 level, 7 = HSK 7-9 (3.0), x = outside the HSK lists; y1-y4 = YCT level (else derived: HSK n -> YCT n+1) */
const WORDS = [], WMAP = new Map();
const pyTokens = p => (p || '').split(/[^A-Za-zÀ-ɏ'’]+/).filter(Boolean), JOINS = new Set();   // JOINS: 'hanzi|n', a word whose pinyin is written as n parts
function parseWords(src, ref) {
  const out = [];
  for (const raw of (src || '').trim().split('\n')) {
    const line = raw.trim(); if (!line) continue;
    const [h, p, m, tags = '', e = ''] = line.split('|').map(s => s.trim());
    const tl = tags.split(/\s+/), lv = tl.find(t => /^[1-7x]$/.test(t)) || 'x', yt = tl.find(t => /^y[1-4]$/.test(t));
    const hsk = lv === 'x' ? 0 : +lv;
    const yct = yt ? +yt[1] : (hsk >= 1 && hsk <= 3 ? hsk + 1 : 0);
    const w = { h, p, m, hsk, yct, e, ref, id: h + '|' + p };
    JOINS.add(h + '|' + pyTokens(p).length);
    out.push(w);
    if (!WMAP.has(w.id)) { WORDS.push(w); WMAP.set(w.id, w); }
    if (!WMAP.has(h)) WMAP.set(h, w);
  }
  return out;
}
const word = h => WMAP.get(h);
/* split a sentence into words, for the word-order and fill-in exercises. The spacing of the pinyin says where words
   end (雅加达 Yǎjiādá, 听懂 tīngdǒng). Neighbours that form a known word written with the same spaces are joined (没关系
   méi guānxi, but not the 人生 rénshēng in 一个人生气 yí ge rén shēng qì), and so are a surname and a given name (李月
   Lǐ Yuè). Without matching pinyin: greedy longest match against the word list. */
const isHan = c => (c >= '一' && c <= '鿿') || c === '〇';
function segment(s, p) {
  const chars = [], cut = new Set();   // cut: a punctuation mark stands before this character, never join across it
  for (const c of s) { if (isHan(c)) chars.push(c); else cut.add(chars.length); }
  const py = pyTokens(p).filter(t => /[A-Za-zÀ-ɏ]/.test(t));
  const parts = [];
  let n = 0;
  for (const t of py) { const k = syllables(t).length; parts.push({ at: n, h: chars.slice(n, n + k).join(''), cap: t[0] !== t[0].toLowerCase() }); n += k; }
  if (!parts.length || n !== chars.length || /[A-Za-z0-9]/.test(s)) return segmentByList(s);
  const out = [];
  for (let i = 0; i < parts.length;) {
    let take = 1;
    for (let j = i + 1, h = parts[i].h; j < parts.length && !cut.has(parts[j].at); j++) {
      h += parts[j].h; if (h.length > 5) break;
      if (JOINS.has(h + '|' + (j - i + 1)) || (j === i + 1 && /^[李王张陈刘黄]$/.test(parts[i].h) && parts[i].cap && parts[j].cap)) take = j - i + 1;
    }
    out.push(parts.slice(i, i + take).map(x => x.h).join('')); i += take;
  }
  return out;
}
function segmentByList(s) {
  const out = []; const t = s.replace(/[，。！？、：；“”‘’（）《》…—,.!?\s]/g, ' ').trim();
  for (const chunk of t.split(/\s+/)) {
    let i = 0;
    while (i < chunk.length) {
      let n = Math.min(5, chunk.length - i);
      while (n > 1 && !WMAP.has(chunk.substr(i, n))) n--;
      out.push(chunk.substr(i, n)); i += n;
    }
  }
  return out;
}
/* a sentence line: 中文|pinyin|arti */
function parseLines(src) {
  return (src || '').trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [h, p, m] = l.split('|').map(s => (s || '').trim()); return { h, p, m }; });
}

/* ---------------- small HTML builders, also used inside lesson texts ---------------- */
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
const sayBtn = (h, cls = '') => `<button class="ico ${cls}" type="button" data-say="${esc(h)}" aria-label="Dengarkan ${esc(h)}" title="Dengarkan">${SPK}</button>`;
function exHTML(list) {
  return '<ul class="ex">' + list.map(e => `<li>${sayBtn(e.h)}<span class="h" lang="zh-CN">${esc(e.h)}</span><span class="p">${toneHTML(e.p || '')}</span><span class="m">${esc(e.m || '')}</span></li>`).join('') + '</ul>';
}
/* EX(`中文|pinyin|arti`) inside a lesson text: a list of example sentences with sound buttons */
const EX = src => exHTML(parseLines(src));
/* Z('你好') inline Chinese that plays when tapped */
const Z = (h, p) => `<button class="say" type="button" data-say="${esc(h)}" lang="zh-CN">${esc(h)}</button>${p ? ` <span class="py">${toneHTML(p)}</span>` : ''}`;
const BOX = (kind, label, html) => `<div class="box box-${kind}"><p class="box-label">${label}</p>${html}</div>`;
const W = (name, attrs = '') => `<div data-w="${name}" ${attrs}></div>`;

/* ---------------- course registry ---------------- */
const STAGES = [];      // { id, no, name, zh, lv, targets, blurb, lessons:[...] }, a guide stage { guide: true, ... }, or both (Tahap 4, 5)
const LESSONS = [];     // flat list, in course order
const EXAMS = [];       // exam guides (data/exams.js)
function stage(def) {
  def.lessons = def.lessons || [];
  STAGES.push(def);
  def.lessons.forEach((L, i) => {
    L.stage = def; L.index = i;
    L.wordList = parseWords(L.words, L.id);
    L.grammar = (L.grammar || []).map(g => ({ ...g, exList: parseLines(g.ex) }));
    L.dialogs = (L.dialogs || []).map(d => ({ ...d, lines: (d.lines || '').trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [who, h, p, m] = l.split('|').map(s => (s || '').trim()); return { who, h, p, m }; }) }));
    if (L.reading) L.reading.list = parseLines(L.reading.lines);
    LESSONS.push(L);
  });
  def.coreList = def.core ? parseWords(def.core, def.id) : [];
  (def.grammarGuide || []).forEach(g => { g.exList = parseLines(g.ex); });
}
function exam(def) { EXAMS.push(def); }
const lessonById = id => LESSONS.find(L => L.id === id);
const stageById = id => STAGES.find(s => s.id === id);

/* ---------------- progress ---------------- */
const Progress = {
  all() { return store.get('progress', {}); },
  get(id) { return this.all()[id] || null; },
  mark(id, patch) { const a = this.all(); a[id] = { ...(a[id] || {}), ...patch, t: Date.now() }; store.set('progress', a); },
  score(id, pct) { const p = this.get(id) || {}; this.mark(id, { best: Math.max(p.best || 0, pct), done: (p.done || pct >= 80) }); },
  state(id) { const p = this.get(id); return !p ? '' : p.done ? 'done' : 'started'; }
};

/* ---------------- flashcards (Leitner boxes) ---------------- */
const SRS = {
  GAPS: [0, 1, 3, 7, 16, 40],   // days until the next review for boxes 0..5
  all() { return store.get('srs', {}); },
  add(words) { const a = this.all(); let n = 0; for (const w of words) if (!a[w.id]) { a[w.id] = { b: 0, d: 0 }; n++; } store.set('srs', a); return n; },
  has(w) { return !!this.all()[w.id]; },
  rate(w, r) {   // r: 0 = lupa, 1 = ragu, 2 = ingat
    const a = this.all(), c = a[w.id] || { b: 0, d: 0 };
    c.b = r === 0 ? 0 : r === 1 ? Math.max(1, c.b) : Math.min(5, c.b + 1);
    c.d = Date.now() + (r === 0 ? 0 : (r === 1 ? 1 : this.GAPS[c.b]) * 864e5 - 36e5);   // ragu: tomorrow, whatever the box
    a[w.id] = c; store.set('srs', a);
  },
  due() { const a = this.all(), now = Date.now(); return Object.keys(a).filter(k => a[k].d <= now).map(k => WMAP.get(k)).filter(Boolean); },
  boxes() { const a = this.all(), b = [0, 0, 0, 0, 0, 0]; for (const k in a) b[a[k].b]++; return b; }
};
