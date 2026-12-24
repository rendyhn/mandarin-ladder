/* Mandarin Ladder app: navigation, pages, quizzes, mock exams, flashcards, dictionary, speaking practice. */
const main = $('#main');
const lvStyle = s => `style="--lv:${s.lv}"`;
/* a guide stage opens on its guide; one that also has lessons (Tahap 4, 5) opens on the lesson list, with the guide in its own tab */
const guideTab = s => s.lessons.length ? 'panduan' : '';
const coreTab = s => s.coreList.length ? 'Kosakata inti' : 'Kosakata';   // no core list: the tab shows every lesson word
const REG = STAGES.filter(s => s.lessons.length), GUIDE = STAGES.filter(s => s.guide);
const ZH_SEC = { Menyimak: '听力', Membaca: '阅读', Menulis: '书写', Berbicara: '口语', Menerjemahkan: '翻译' };
const levelChips = w => (w.yct ? `<span class="chip chip-y">YCT ${w.yct}</span>` : '') + (w.hsk ? `<span class="chip chip-h">${w.hsk === 7 ? 'HSK 7–9' : 'HSK ' + w.hsk}</span>` : '');
const crumbs = list => `<nav class="crumbs" aria-label="Lokasi">${list.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<span>/</span>')}</nav>`;
const stageLabel = s => `Tahap ${s.no} · ${s.name}`;
const lessonHref = L => `#/l/${L.id}`;
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* ---------------- view settings: pinyin and translation can be hidden while practising reading ---------------- */
const View = {
  py: store.get('showPy', true), id: store.get('showId', true),
  apply() { document.body.classList.toggle('hide-py', !this.py); document.body.classList.toggle('hide-id', !this.id); $$('[data-tog]').forEach(b => b.setAttribute('aria-pressed', String(this[b.dataset.tog]))); },
  toggle(k) { this[k] = !this[k]; store.set(k === 'py' ? 'showPy' : 'showId', this[k]); this.apply(); }
};
const togHTML = () => `<div class="view-tog" role="group" aria-label="Tampilan"><button type="button" data-tog="py" aria-pressed="${View.py}">Pinyin</button><button type="button" data-tog="id" aria-pressed="${View.id}">Arti</button></div>`;

/* ---------------- sidebar ---------------- */
function buildNav() {
  $('#nav-levels').innerHTML = STAGES.map(s => `<div class="nav-level" ${lvStyle(s)}>
<a class="nav-level-title" href="#/tahap/${s.id}"><span class="rung">${s.no}</span><span>${esc(s.name)}<small>${esc(s.targets.join(' · '))}</small></span></a>
<ul class="nav-topics">${s.lessons.map(L => `<li><a href="${lessonHref(L)}" data-id="${L.id}" data-pg="${L.id}"><span class="num">${L.id}</span>${esc(L.title)}</a></li>`).join('')}${s.guide
    ? [[guideTab(s), 'Panduan level'], ['tata-bahasa', 'Tata bahasa penting'], ['kosakata', coreTab(s)], ['latihan', 'Latihan']].map(([t, n]) => `<li><a href="#/tahap/${s.id}${t ? '/' + t : ''}" data-id="${s.id}${t ? ':' + t : ''}"><span class="num">${s.no}</span>${n}</a></li>`).join('') : ''}</ul></div>`).join('');
  markNav();
}
function markNav() {
  const h = location.hash || '#';
  $$('#sidebar a[href^="#"]').forEach(a => { const href = a.getAttribute('href'); const on = href === h || (href.startsWith('#/l/') && h.startsWith(href + '/')); a.toggleAttribute('aria-current', false); if (on) a.setAttribute('aria-current', 'page'); });
  $$('#nav-levels [data-pg]').forEach(a => { const st = Progress.state(a.dataset.pg); a.classList.toggle('pg-done', st === 'done'); a.classList.toggle('pg-started', st === 'started'); });
  const due = SRS.due().length, b = $('#due-badge'); b.hidden = !due; b.textContent = due;
}
$('#topic-search').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  $$('#nav-levels li').forEach(li => { li.hidden = q && !li.textContent.toLowerCase().includes(q); });
  $$('#nav-levels .nav-level').forEach(d => { d.hidden = q && !$$('li', d).some(li => !li.hidden) && !d.textContent.toLowerCase().includes(q); });
});
const setNav = open => { document.body.classList.toggle('nav-open', open); $('#menu-btn').setAttribute('aria-expanded', String(open)); };
$('#menu-btn').addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
$('#scrim').addEventListener('click', () => setNav(false));

/* ---------------- top bar: theme, other subjects, sound settings ---------------- */
const darkMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : !!(darkMq && darkMq.matches); };
function updateThemeBtn() { const b = $('#theme-btn'), l = isDark() ? 'Ganti ke mode siang' : 'Ganti ke mode malam'; b.setAttribute('aria-label', l); b.title = l; }
$('#theme-btn').addEventListener('click', () => {
  const t = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('mathladder:theme', JSON.stringify(t)); } catch (e) { /* storage blocked */ }
  updateThemeBtn();
});
updateThemeBtn();
$('#subj-menu').innerHTML = '<p class="subj-head">Mata pelajaran lain</p>' + SUBJECTS.map(s => `<a class="subj-item" href="${s.id === SUBJECT ? '#' : s.url}"${s.id === SUBJECT ? ' aria-current="page"' : ''}>${s.logo}<span><b>${esc(s.name)}</b><small>${esc(s.sub)}</small></span></a>`).join('');
function menuToggle(btnId, menuId, open) { const b = $(btnId), m = $(menuId); b.setAttribute('aria-expanded', String(open)); m.hidden = !open; }
$('#subj-btn').addEventListener('click', e => { e.stopPropagation(); menuToggle('#set-btn', '#set-menu', false); menuToggle('#subj-btn', '#subj-menu', $('#subj-menu').hidden); });
$('#set-btn').addEventListener('click', e => { e.stopPropagation(); menuToggle('#subj-btn', '#subj-menu', false); if ($('#set-menu').hidden) renderSettings(); menuToggle('#set-btn', '#set-menu', $('#set-menu').hidden); });
document.addEventListener('click', e => { if (!e.target.closest('#subj')) menuToggle('#subj-btn', '#subj-menu', false); if (!e.target.closest('#set')) menuToggle('#set-btn', '#set-menu', false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { menuToggle('#subj-btn', '#subj-menu', false); menuToggle('#set-btn', '#set-menu', false); closeModal(); setNav(false); } });
$('#subj-menu').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('aria-current')) { e.preventDefault(); menuToggle('#subj-btn', '#subj-menu', false); location.hash = ''; } });
function renderSettings() {
  const rate = store.get('rate', 0.8), vs = Speech.voices;
  $('#set-menu').innerHTML = `<p class="subj-head">Suara dan tampilan</p>
<div class="set-row"><span>Kecepatan suara: <b data-rate-val>${rate.toFixed(2)}×</b></span><input type="range" min="0.5" max="1.1" step="0.05" value="${rate}" data-rate aria-label="Kecepatan suara"></div>
<div class="set-row"><span>Suara Mandarin</span>${vs.length ? `<select data-voice aria-label="Pilih suara">${vs.map(v => `<option value="${esc(v.name)}"${Speech.voice && v.name === Speech.voice.name ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : '<p class="set-note">Belum ada suara Mandarin di perangkat ini.</p>'}<button class="btn btn-small" type="button" data-say="你好，欢迎来到汉语阶梯！">${SPK} Coba suara</button></div>
<div class="set-row"><label><input type="checkbox" data-set="py"${View.py ? ' checked' : ''}> Tampilkan pinyin</label><label><input type="checkbox" data-set="id"${View.id ? ' checked' : ''}> Tampilkan arti</label></div>
<p class="set-note">Suara memakai mesin suara perangkatmu. Jika tidak ada suara Mandarin: Windows → Pengaturan → Waktu &amp; bahasa → Ucapan → tambah “Chinese (Simplified)”; Android → Google Text-to-speech → pasang bahasa Mandarin; iPhone/Mac sudah punya.</p>`;
}
$('#set-menu').addEventListener('input', e => {
  if (e.target.matches('[data-rate]')) { const v = +e.target.value; store.set('rate', v); $('[data-rate-val]').textContent = v.toFixed(2) + '×'; }
  if (e.target.matches('[data-voice]')) { store.set('voice', e.target.value); Speech.voice = Speech.voices.find(v => v.name === e.target.value) || Speech.voice; Speech.say('你好'); }
  if (e.target.matches('[data-set]')) View.toggle(e.target.dataset.set);
});
/* the other language: same address, same progress; the choice is remembered (the Indonesian page forwards to it, see build.py) */
const LANG = document.documentElement.lang;
document.addEventListener('click', e => { const a = e.target.closest('#lang-btn, [data-lang]'); if (!a) return; store.set('lang', LANG === 'en' ? 'id' : 'en'); if (!e.ctrlKey && !e.metaKey) { e.preventDefault(); location.href = a.getAttribute('href') + location.hash; } });
/* on the home page, for a first visit with a browser set to another language */
const langHint = () => store.get('lang', '') || /^(id|ms|jv|su)\b/.test(navigator.language) === (LANG === 'id') ? '' : `<p class="lang-hint">${LANG === 'id' ? 'This course is also available in English: <a href="en/" lang="en" data-lang>open the English version</a>.' : 'Situs ini tersedia juga: <a href="../" lang="id" data-lang>versi bahasa Indonesia</a>.'}</p>`;
window.onVoices = () => { if (!$('#set-menu').hidden) renderSettings(); };

/* ---------------- modal ---------------- */
function openModal(title, html) { $('#modal-body').innerHTML = `<h2 id="modal-title" style="margin:0 40px 14px 0">${title}</h2>${html}`; $('#modal').hidden = false; $('#modal-x').focus(); }
function closeModal() { $('#modal').hidden = true; }
$('#modal-x').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

/* ---------------- shared click handling ---------------- */
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { Speech.say(s.dataset.say, s.dataset.rate ? +s.dataset.rate : undefined); }
  const r = e.target.closest('[data-rec]'); if (r) Rec.toggle(r);
  const t = e.target.closest('[data-tog]'); if (t) View.toggle(t.dataset.tog);
  const w = e.target.closest('[data-word]'); if (w) showWord(WMAP.get(w.dataset.word));
  const add = e.target.closest('[data-srs]');
  if (add) {
    const list = add.dataset.srs.split(',').map(id => WMAP.get(id)).filter(Boolean), n = SRS.add(list);
    toast(n ? `${n} kata ditambahkan ke kartu hafalan.` : 'Semua kata ini sudah ada di kartu hafalan.'); markNav();
    if (add.dataset.one) { add.textContent = '✓'; add.disabled = true; }
  }
});
function showWord(w) {
  if (!w) return;
  const L = lessonById(w.ref), S = L ? L.stage : stageById(w.ref);
  const ex = sentencesWith(w.h, 3);
  openModal(`<span class="zh" style="font-size:2.6rem">${esc(w.h)}</span>`, `<p style="font-size:1.3rem;margin:0">${toneHTML(w.p)} ${sayBtn(w.h)} ${w.e ? `<span style="font-size:1.8rem">${w.e}</span>` : ''}</p>
<p style="font-size:1.1rem">${esc(w.m)}</p><div class="chips">${levelChips(w)}</div>
${ex.length ? `<h3 style="margin-top:18px">Contoh kalimat</h3>${exHTML(ex)}` : ''}
<div class="btn-row" style="margin-top:16px">${L ? `<a class="btn btn-small" href="${lessonHref(L)}">Pelajaran ${L.id}</a>` : S ? `<a class="btn btn-small" href="#/tahap/${S.id}/kosakata">${esc(stageLabel(S))}</a>` : ''}<button class="btn btn-small btn-primary" type="button" data-srs="${esc(w.id)}" data-one="1">+ Kartu hafalan</button></div>`);
}

/* ---------------- sentences from the whole course ---------------- */
const ALL_SENT = [];
LESSONS.forEach(L => { L.grammar.forEach(g => g.exList.forEach(x => ALL_SENT.push({ ...x, st: L.stage.id }))); L.dialogs.forEach(d => d.lines.forEach(x => ALL_SENT.push({ h: x.h, p: x.p, m: x.m, st: L.stage.id }))); if (L.reading) L.reading.list.forEach(x => ALL_SENT.push({ ...x, st: L.stage.id })); });
GUIDE.forEach(S => (S.grammarGuide || []).forEach(g => g.exList.forEach(x => ALL_SENT.push({ ...x, st: S.id }))));
const goodSent = s => s.h && s.p && s.m && !s.h.includes('…') && s.h.length <= 40;
function sentencesWith(h, n) { return uniqBy(ALL_SENT.filter(s => goodSent(s) && s.h.includes(h)), s => s.h).slice(0, n); }

/* ---------------- question builders ---------------- */
/* a choice question: {type:'choice', q, say, big, sent, emoji, py, opts:[html…], a, why} — opts already shuffled */
function choiceQ(base, right, wrongs, why) {
  const opts = shuffle([right, ...wrongs.slice(0, 3)]);
  return { type: 'choice', ...base, opts, a: opts.indexOf(right), why };
}
const zhOpt = h => `<span class="zhc" lang="zh-CN">${esc(h)}</span>`;
const emoOpt = e => `<span class="emo">${e}</span>`;
/* two words that could both be right: they sound the same (坐/做) or share a meaning (年/岁 = tahun; English glosses are compared without 'to' and 'a') */
const glossesOf = w => w.gl || (w.gl = new Set(w.m.replace(/\([^)]*\)/g, '').toLowerCase().split(/[;,]/).map(t => t.trim().replace(/^(?:to|a|an|the) (?=.)/, '')).filter(Boolean)));
const soundOf = w => w.sn || (w.sn = w.p.toLowerCase().replace(/[^a-zà-ɏ]/g, ''));
const clash = (a, b) => soundOf(a) === soundOf(b) || [...glossesOf(a)].some(g => glossesOf(b).has(g));
/* the hanzi that must not be offered as a wrong answer for w; all readings count (长 cháng / zhǎng) */
function rivals(w, pool) {
  const me = [w, ...pool.filter(x => x.h === w.h)], sounds = new Set(me.map(soundOf)), gl = new Set(me.flatMap(x => [...glossesOf(x)]));
  return new Set(pool.filter(x => sounds.has(soundOf(x)) || [...glossesOf(x)].some(g => gl.has(g))).map(x => x.h));
}
function distract(w, pool, key, n = 3) {
  const no = rivals(w, pool), others = shuffle(pool.filter(x => x[key] && x[key] !== w[key] && !no.has(x.h)));
  return uniqBy(others, x => x[key]).slice(0, n);
}
function orderQ(s, why) {
  if (/[。！？].*[一-鿿]/.test(s.h)) return null;   // two sentences: their order is anyone's guess
  const toks = segment(s.h, s.p);
  if (toks.length < 3 || toks.length > 9) return null;
  return { type: 'order', q: 'Susun menjadi kalimat yang benar.', hint: s.m, tokens: shuffle(toks.map((t, i) => ({ t, i }))), answer: toks.join(''), full: s.h, p: s.p, why: `${s.h} (${s.p}) = ${s.m}` };
}
function fillQ(s, pool) {
  const toks = segment(s.h, s.p), cands = toks.map((t, i) => [t, i]).filter(([t]) => t.length >= 1 && pool.some(w => w.h === t) && !/^[的了吗呢吧啊]$/.test(t));
  if (!cands.length) return null;
  const [t, i] = rnd(cands), w = pool.find(x => x.h === t);
  let at = 0; toks.forEach((x, k) => { if (k <= i) { at = s.h.indexOf(x, at) + (k < i ? x.length : 0); } });
  const no = rivals(w, pool), rest = pool.filter(x => !no.has(x.h)), sameLen = rest.filter(x => [...x.h].length === [...t].length);
  const wrongs = uniqBy(shuffle(sameLen.length >= 3 ? sameLen : rest), x => x.h).slice(0, 3).map(x => zhOpt(x.h));
  if (wrongs.length < 2) return null;
  return choiceQ({ q: 'Pilih kata yang tepat untuk mengisi bagian kosong.', sent: s.h.slice(0, at) + '＿＿' + s.h.slice(at + t.length), hint: s.m, needHint: true }, zhOpt(t), wrongs, `${s.h} (${s.p}) = ${s.m}`);
}
/* lesson / stage practice: about 12 mixed questions */
function wordQuestions(words, pool, sents, n = 12) {
  const qs = [], P = pool.length >= 8 ? pool : WORDS.filter(w => w.hsk && w.hsk <= 3);
  const ws = shuffle(words);
  const mk = [
    w => choiceQ({ q: 'Apa arti kata ini?', big: w.h, py: w.p }, esc(w.m), distract(w, P, 'm').map(x => esc(x.m)), `${w.h} ${w.p} = ${w.m}`),
    w => choiceQ({ q: `Mana yang berarti “${w.m}”?` }, zhOpt(w.h), distract(w, P, 'h').map(x => zhOpt(x.h)), `${w.h} ${w.p} = ${w.m}`),
    w => choiceQ({ q: 'Dengarkan. Kata mana yang kamu dengar?', say: w.h }, zhOpt(w.h), distract(w, P, 'h').map(x => zhOpt(x.h)), `${w.h} ${w.p} = ${w.m}`),
    w => { const d = pinyinDistractors(w.p, 3); return d.length < 2 ? null : choiceQ({ q: 'Pilih pinyin yang benar.', big: w.h }, esc(w.p), d.map(esc), `${w.h} dibaca ${w.p}`); },
    w => { if (!w.e) return null; const o = distract(w, P.filter(x => x.e), 'e'); return o.length < 2 ? null : choiceQ({ q: 'Pilih gambar yang sesuai.', big: w.h, py: w.p }, emoOpt(w.e), o.map(x => emoOpt(x.e)), `${w.h} = ${w.m}`); }
  ];
  ws.forEach((w, i) => { const q = mk[i % mk.length](w) || mk[0](w); qs.push(q); });
  const ss = shuffle(sents.filter(goodSent));
  const extra = [];
  for (const s of ss) { if (extra.length >= 2) break; const q = orderQ(s); if (q) extra.push(q); }
  for (const s of ss) { if (extra.length >= 4) break; const q = fillQ(s, P); if (q) extra.push(q); }
  return [...qs.slice(0, Math.max(n - extra.length, 6)), ...extra];
}
const fromCustom = list => list.map(x => { const right = x.o[x.a]; return choiceQ({ q: x.q, say: x.say }, /[一-鿿]/.test(right) && right.length < 8 ? zhOpt(right) : esc(right), x.o.filter((_, i) => i !== x.a).map(o => /[一-鿿]/.test(o) && o.length < 8 ? zhOpt(o) : esc(o)), x.why); });

/* ---------------- quiz runner ---------------- */
function qBody(q, py) {
  return `${q.read ? `<p class="qread" lang="zh-CN">${esc(q.read)}</p>` : ''}${q.say ? `<div class="btn-row" style="margin:6px 0">${`<button class="btn btn-primary" type="button" data-say="${esc(q.say)}" data-rate="0.75">${SPK} Putar</button>`}</div>` : ''}
${q.big ? `<p class="qbig" lang="zh-CN">${esc(q.big)}</p>${py && q.py ? `<p class="py" style="margin:0">${toneHTML(q.py)}</p>` : ''}` : ''}
${q.sent ? `<p class="qsent" lang="zh-CN">${esc(q.sent)}</p>${py && q.py && !q.sent.includes('＿') ? `<p class="py" style="margin:0">${toneHTML(q.py)}</p>` : ''}` : ''}${q.emoji ? `<p class="qemoji">${q.emoji}</p>` : ''}${q.hint && (View.id || q.needHint) ? `<p class="muted" style="margin:0">${esc(q.hint)}</p>` : ''}`;
}
function runQuiz(el, qs, { title = 'Latihan', onDone } = {}) {
  qs = qs.filter(Boolean);
  let i = 0, right = 0; const wrong = [];
  const next = () => {
    if (i >= qs.length) {
      const pct = Math.round(100 * right / qs.length);
      el.innerHTML = `<div class="qcard result"><p class="qtype">${esc(title)} selesai</p><p class="score-big">${pct}%</p><p>${right} dari ${qs.length} benar. ${pct >= 80 ? 'Hebat! Kamu siap lanjut.' : pct >= 60 ? 'Lumayan. Ulangi sekali lagi supaya lebih mantap.' : 'Baca lagi materinya, lalu coba lagi. Tidak apa-apa, ini bagian dari belajar.'}</p>
${wrong.length ? `<ul class="review-list">${wrong.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
<div class="btn-row" style="justify-content:center;margin-top:18px"><button class="btn" type="button" data-again>Ulangi</button>${onDone ? '' : ''}</div><div data-after></div></div>`;
      $('[data-again]', el).onclick = () => runQuiz(el, qs.map(q => q.type === 'choice' ? choiceQ({ ...q }, q.opts[q.a], q.opts.filter((_, k) => k !== q.a), q.why) : { ...q, tokens: shuffle(q.tokens) }), { title, onDone });
      if (onDone) onDone(pct, $('[data-after]', el));
      return;
    }
    const q = qs[i];
    el.innerHTML = `<div class="quiz"><div class="qbar"><div class="pg-track"><span style="width:${100 * i / qs.length}%"></span></div><span>${i + 1}/${qs.length}</span></div>
<div class="qcard"><p class="qtype">${esc(title)}</p><p class="qprompt">${esc(q.q)}</p>${qBody(q, View.py)}
${q.type === 'choice' ? `<div class="choices${q.opts.every(o => o.includes('class="emo"')) ? ' emoji-choices' : ''}">${q.opts.map((o, k) => `<button class="choice" type="button" data-k="${k}"><span class="letter">${'ABCD'[k]}</span>${o}</button>`).join('')}</div>`
    : `<div class="tokens answer" data-ans aria-label="Jawabanmu"></div><div class="tokens" data-pool>${q.tokens.map((t, k) => `<button class="tok" type="button" data-t="${k}">${esc(t.t)}</button>`).join('')}</div><div class="btn-row" style="margin-top:12px"><button class="btn btn-small" type="button" data-reset>Ulang susun</button><button class="btn btn-small btn-primary" type="button" data-check>Periksa</button></div>`}
<div data-fb></div></div></div>`;
    if (q.say) setTimeout(() => Speech.say(q.say, 0.75), 250);
    const done = ok => {
      if (ok) right++; else wrong.push(q.why || q.q);
      $('[data-fb]', el).innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b class="tag">${ok ? 'Benar' : 'Belum tepat'}</b> ${esc(q.why || '')}</div><div class="qnext"><button class="btn btn-primary" type="button" data-next>${i + 1 < qs.length ? 'Lanjut' : 'Lihat hasil'} ${ARROW}</button></div>`;
      $('[data-next]', el).onclick = () => { i++; next(); }; $('[data-next]', el).focus();
    };
    if (q.type === 'choice') {
      $$('.choice', el).forEach(b => b.onclick = () => {
        const k = +b.dataset.k; $$('.choice', el).forEach(c => { c.disabled = true; });
        b.classList.add(k === q.a ? 'right' : 'wrong'); $$('.choice', el)[q.a].classList.add('right'); done(k === q.a);
      });
    } else {
      const ans = $('[data-ans]', el), pool = $('[data-pool]', el), picked = [];
      const draw = () => { ans.innerHTML = picked.map((k, j) => `<button class="tok" type="button" data-back="${j}">${esc(q.tokens[k].t)}</button>`).join(''); $$('.tok', pool).forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.t))); };
      pool.onclick = e => { const b = e.target.closest('[data-t]'); if (b && !picked.includes(+b.dataset.t)) { picked.push(+b.dataset.t); draw(); } };
      ans.onclick = e => { const b = e.target.closest('[data-back]'); if (b) { picked.splice(+b.dataset.back, 1); draw(); } };
      $('[data-reset]', el).onclick = () => { picked.length = 0; draw(); };
      $('[data-check]', el).onclick = () => { if (picked.length < q.tokens.length) { toast('Pakai semua potongan kata dulu.'); return; } $('[data-check]', el).disabled = true; $('[data-reset]', el).disabled = true; pool.onclick = ans.onclick = null; done(picked.map(k => q.tokens[k].t).join('') === q.answer); };
    }
  };
  next();
}

/* ---------------- pages ---------------- */
const VIEWS = {};
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [a, b, c] = parts;
  setNav(false); closeModal(); if (Speech.ok) speechSynthesis.cancel();
  let title = '';
  if (!a) title = VIEWS.home();
  else if (a === 'l' && lessonById(b)) title = VIEWS.lesson(lessonById(b), c);
  else if (a === 'tahap' && stageById(b)) title = VIEWS.stage(stageById(b), c);
  else if (a === 'ujian' && !b) title = VIEWS.exams();
  else if (a === 'ujian' && EXAMS.find(x => x.id === b)) title = c === 'simulasi' ? VIEWS.mock(EXAMS.find(x => x.id === b)) : VIEWS.exam(EXAMS.find(x => x.id === b));
  else if (VIEWS[a] && !['home', 'lesson', 'stage', 'exams', 'exam', 'mock'].includes(a)) title = VIEWS[a](b);
  else title = VIEWS.home();
  document.title = title ? `${title} · Mandarin Ladder` : 'Mandarin Ladder · Belajar Mandarin dari nol sampai HSK 9';
  mountWidgets(main); View.apply(); markNav();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}
main.tabIndex = -1;
window.addEventListener('hashchange', route);

/* ----- home ----- */
VIEWS.home = () => {
  const pool = WORDS.filter(w => w.hsk && w.hsk <= 3 && w.e), day = Math.floor(Date.now() / 864e5), w = pool[day % pool.length];
  const ex = sentencesWith(w.h, 1)[0];
  const last = store.get('last', '0-1'), lastL = lessonById(last) || LESSONS[0];
  const started = Object.keys(Progress.all()).length > 0, due = SRS.due().length;
  const fam = [['YCT', 'YCT 1–4', 'Untuk pelajar SD dan SMP: 80 sampai 600 kata, dengan banyak gambar.', 'var(--lv1)', ['Anak & remaja', '4 level']], ['YCT Speaking', 'YCT Speaking', 'Tes berbicara Dasar dan Menengah: mengulang, menjawab, bercerita dari gambar.', 'var(--lv2)', ['Lisan', 'Dasar · Menengah']], ['HSK 2.0', 'HSK 1–6', 'Format lama, 150 sampai 5.000+ kata. Tangga belajar yang masih banyak dipakai buku dan kursus.', 'var(--lv5)', ['Remaja & dewasa', '6 level']], ['HSK 3.0', 'HSK 3.0 · 1–9', 'Format ujian reguler sejak 13 Desember 2026, dengan berbicara mulai level 3 dan menerjemahkan di level 7–9.', 'var(--lv8)', ['Format baru', '9 level']]];
  main.innerHTML = `<section class="hero"><div><div class="hero-logo">${$('.brand-logo').outerHTML}</div>
<h1>Belajar Mandarin dari nol sampai HSK 9 <span class="zh">从零开始学汉语</span></h1>
<p class="lede">Tangga belajar yang runut untuk pemula sungguhan: mulai dari bunyi dan nada, lalu pelajaran bertahap dengan kosakata, tata bahasa, dialog, latihan dan kartu hafalan, sampai persiapan ujian YCT 1–4, YCT Speaking, HSK 1–6 dan HSK 3.0.</p>
<div class="hero-cta">${started ? `<a class="btn btn-primary" href="${lessonHref(lastL)}">Lanjutkan ${esc(lastL.id)} · ${esc(lastL.title)} ${ARROW}</a><a class="btn" href="#/mulai">Panduan belajar</a>` : `<a class="btn btn-primary" href="#/mulai">Mulai dari nol ${ARROW}</a><a class="btn" href="#/ujian">Peta ujian YCT &amp; HSK</a>`}${due ? `<a class="btn" href="#/kartu">${due} kartu menunggu</a>` : ''}</div>${langHint()}</div>
<div class="hero-side"><div class="card"><p class="card-label">Kata hari ini · 今日一词</p><div class="wotd"><button class="wotd-h" type="button" data-say="${esc(w.h)}" lang="zh-CN" style="background:none;border:0;padding:0;cursor:pointer;color:inherit">${esc(w.h)}</button><span class="wotd-p">${toneHTML(w.p)} ${w.e}</span><span class="wotd-m">${esc(w.m)}</span><span class="chips">${levelChips(w)}</span>
${ex ? `<p class="wotd-ex"><button class="say" type="button" data-say="${esc(ex.h)}" lang="zh-CN">${esc(ex.h)}</button><br><span class="muted">${esc(ex.m)}</span></p>` : ''}</div></div>
<div class="card"><p class="card-label">Jalur cepat</p><p style="margin:0">Anak SD–SMP: <b>Fondasi → Tahap 1–3 → YCT 1–4</b>.<br>Remaja &amp; dewasa: <b>Fondasi → Tahap 1–3 → HSK 1–3 → Tahap 4–7</b>.</p></div></div></section>
<div class="section-title"><h2>Tangga belajar</h2><p>Kerjakan dari bawah ke atas. Satu pelajaran ±30–45 menit.</p></div>
<div class="ladder">${STAGES.map(s => { const pg = stagePg(s); return `<a class="rungrow" href="#/tahap/${s.id}" ${lvStyle(s)}><span class="rung rung-lg">${s.no}</span><div><h3>${esc(s.name)} <span class="zh">${esc(s.zh)}</span></h3><p>${esc(s.blurb)}</p><div class="chips">${s.targets.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>
<div class="pg">${!s.lessons.length ? `<span class="pg-text">Panduan level · ${s.coreList.length + ' kata inti'}</span>` : `<div class="pg-track"><span style="width:${pg.pct}%"></span></div><span class="pg-text">${pg.done}/${pg.total} pelajaran${s.guide ? ' + panduan level' : ''}</span>`}</div></a>`; }).join('')}</div>
<div class="section-title"><h2>Ujian</h2><p>Format, tips dan simulasi.</p></div>
<div class="grid3">${fam.map(([f, n, d, lv, ch]) => `<a class="tile" href="#/ujian" data-fam="${f}" style="--lv:${lv}"><h3>${n}</h3><p>${d}</p><div class="chips">${ch.map(c => `<span class="chip">${c}</span>`).join('')}</div></a>`).join('')}</div>
<div class="section-title"><h2>Alat belajar</h2></div>
<div class="grid3"><a class="tile" href="#/kartu"><h3>Kartu hafalan</h3><p>Pengulangan berjarak: kata yang sulit muncul lebih sering, kata yang sudah hafal muncul lebih jarang.</p></a><a class="tile" href="#/kamus"><h3>Kamus kata</h3><p>${WORDS.length.toLocaleString('id-ID')} kata dengan pinyin, arti, level YCT/HSK dan contoh kalimat.</p></a><a class="tile" href="#/bicara"><h3>Latihan berbicara</h3><p>Rekam suaramu: mengulang kalimat, menjawab pertanyaan, bercerita dari gambar.</p></a></div>`;
  return '';
};
function stagePg(s) { const total = s.lessons.length, done = s.lessons.filter(L => Progress.state(L.id) === 'done').length; return { total, done, pct: total ? Math.round(100 * done / total) : 0 }; }

/* ----- start guide ----- */
VIEWS.mulai = () => {
  main.innerHTML = `<div class="page">${crumbs([['Beranda', '#'], ['Mulai di sini']])}
<header class="page-head"><p class="eyebrow">Panduan untuk pemula</p><h1>Mulai belajar Mandarin dari nol <span class="zh">从零开始</span></h1>
<p class="lede">Halaman ini menjelaskan cara memakai Mandarin Ladder supaya belajarmu teratur, dari hari pertama sampai siap ujian.</p></header>
<div class="prose" style="margin-top:28px">
<h2>1. Pilih jalurmu</h2>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kamu adalah…</th><th>Jalur</th><th>Ujian yang cocok</th></tr></thead><tbody>
<tr><td>Pelajar SD (7–12 tahun)</td><td>Fondasi → Tahap 1 → Tahap 2</td><td>YCT 1 → YCT 2 → YCT 3, lalu YCT Speaking Dasar</td></tr>
<tr><td>Pelajar SMP (12–15 tahun)</td><td>Fondasi → Tahap 1–3</td><td>YCT 2 → YCT 3 → YCT 4, YCT Speaking Menengah; atau langsung HSK</td></tr>
<tr><td>SMA, mahasiswa, dewasa</td><td>Fondasi → Tahap 1–3 → Tahap 4–7</td><td>HSK 1 → HSK 6 (2.0) atau HSK 3.0 level 1–9</td></tr>
<tr><td>Sudah pernah belajar</td><td>Kerjakan latihan di akhir Tahap 1, 2 atau 3; mulai dari tahap yang skornya di bawah 80%</td><td>Simulasi ujian sesuai level</td></tr>
</tbody></table></div>
<h2>2. Cara mengerjakan satu pelajaran</h2>
<ol><li><b>Dengarkan dulu.</b> Ketuk setiap kata dan kalimat (ikon speaker). Ucapkan keras-keras menirukan suaranya.</li>
<li><b>Pahami polanya.</b> Baca bagian tata bahasa; setiap pola punya contoh yang bisa diputar.</li>
<li><b>Baca dialog dua kali:</b> pertama dengan pinyin dan arti, kedua dengan pinyin dan arti disembunyikan (tombol <i>Pinyin</i>/<i>Arti</i>).</li>
<li><b>Kerjakan Latihan</b> sampai skor ≥ 80%. Pelajaran ditandai ✓ di menu.</li>
<li><b>Tambahkan kosakata ke kartu hafalan</b> dan ulangi setiap hari.</li></ol>
<h2>3. Rutinitas harian (30–45 menit)</h2>
<div class="tbl-wrap"><table class="tbl"><tbody>
<tr><td>5–10 menit</td><td>Kartu hafalan: kerjakan semua kartu yang jatuh tempo</td></tr>
<tr><td>20–25 menit</td><td>Satu bagian pelajaran baru (kosakata + tata bahasa, atau dialog + latihan)</td></tr>
<tr><td>5–10 menit</td><td>Latihan berbicara: rekam 3–5 kalimat, dengarkan, perbaiki nada</td></tr>
</tbody></table></div>
<h2>4. Perkiraan waktu</h2>
<p>Dengan 30–45 menit per hari, 5–6 hari per minggu:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tahap</th><th>Lama</th><th>Setelah selesai, kamu siap untuk</th></tr></thead><tbody>
<tr><td>Fondasi</td><td>1–2 minggu</td><td>membaca pinyin dan mengucapkan nada</td></tr>
<tr><td>Tahap 1 · Pemula</td><td>±2–3 bulan</td><td>YCT 1–2, HSK 1</td></tr>
<tr><td>Tahap 2 · Pemula lanjut</td><td>±2–3 bulan</td><td>YCT 3, HSK 2, HSK 3.0 level 1, YCT Speaking Dasar</td></tr>
<tr><td>Tahap 3 · Dasar mandiri</td><td>±4–6 bulan</td><td>YCT 4, HSK 3, HSK 3.0 level 2, YCT Speaking Menengah</td></tr>
<tr><td>Tahap 4 · HSK 4</td><td>±6 bulan</td><td>HSK 4, HSK 3.0 level 3</td></tr>
<tr><td>Tahap 5 · HSK 5</td><td>±9–12 bulan</td><td>HSK 5, HSK 3.0 level 4–5</td></tr>
<tr><td>Tahap 6–7</td><td>1–3 tahun</td><td>HSK 6, HSK 3.0 level 6 dan 7–9</td></tr>
</tbody></table></div>
<p class="muted">Ini perkiraan kasar; setiap orang berbeda. Yang penting konsisten setiap hari.</p>
<h2>5. Siap?</h2>
<p>Mulailah dari pelajaran pertama Fondasi. Jangan dilompati: nada dan pinyin adalah dasar dari semuanya.</p>
<p><a class="btn btn-primary" href="#/l/0-1">Mulai pelajaran 0-1 ${ARROW}</a></p></div></div>`;
  return 'Mulai di sini';
};

/* ----- lesson ----- */
VIEWS.lesson = (L, tab) => {
  store.set('last', L.id);
  const S = L.stage, i = LESSONS.indexOf(L), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  if (!Progress.get(L.id)) Progress.mark(L.id, { seen: true });
  const isQuiz = tab === 'latihan';
  main.innerHTML = `<div class="page" ${lvStyle(S)}>${crumbs([['Beranda', '#'], [stageLabel(S), '#/tahap/' + S.id], [L.id]])}
<header class="page-head"><p class="eyebrow"><span class="rung">${S.no}</span> Pelajaran ${L.id} · ${esc(S.name)}</p><h1>${esc(L.title)} <span class="zh">${esc(L.zh)}</span></h1></header>
<nav class="tabs" aria-label="Bagian pelajaran"><a href="${lessonHref(L)}"${isQuiz ? '' : ' aria-current="page"'}>Pelajaran</a><a href="${lessonHref(L)}/latihan"${isQuiz ? ' aria-current="page"' : ''}>Latihan</a></nav>
<div id="panel"></div>
<nav class="pager" aria-label="Pelajaran lain">${prev ? `<a href="${lessonHref(prev)}"><small>Sebelumnya</small>${prev.id} · ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="pager-next" href="${lessonHref(next)}"><small>Berikutnya</small>${next.id} · ${esc(next.title)}</a>` : `<a class="pager-next" href="#/tahap/${S.id}/panduan"><small>Berikutnya</small>${esc(stageLabel(S))} · panduan level</a>`}</nav></div>`;
  const panel = $('#panel');
  if (isQuiz) {
    const custom = L.quiz ? fromCustom(L.quiz) : [], gen = L.quizGen ? fromCustom(QUIZGEN[L.quizGen]()) : [];
    const pool = S.lessons.flatMap(x => x.wordList).concat(L.wordList);
    const sents = L.grammar.flatMap(g => g.exList).concat(L.dialogs.flatMap(d => d.lines), L.reading ? L.reading.list : []);
    const qs = custom.length || gen.length ? [...gen, ...custom, ...(L.wordList.length ? wordQuestions(L.wordList, pool, sents, 6) : [])] : wordQuestions(L.wordList, pool, sents, L.reading ? 16 : 12);
    if (L.reading) qs.push(...readQs(L, true));
    runQuiz(panel, qs, { title: `Latihan ${L.id}`, onDone: (pct, after) => {
      Progress.score(L.id, pct); markNav();
      after.innerHTML = `<div class="btn-row" style="justify-content:center;margin-top:12px">${pct >= 80 && next ? `<a class="btn btn-primary" href="${lessonHref(next)}">Lanjut ke ${next.id} ${ARROW}</a>` : `<a class="btn" href="${lessonHref(L)}">Baca lagi pelajarannya</a>`}${L.wordList.length ? `<button class="btn" type="button" data-srs="${L.wordList.map(w => w.id).join(',')}">+ Kosakata ke kartu</button>` : ''}</div>`;
    } });
    return `Latihan ${L.id}`;
  }
  const goals = L.goals ? `<div class="goals"><p>Tujuan pelajaran</p><ul>${L.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>` : '';
  let html = goals;
  if (L.html) html += `<div class="prose">${L.html()}</div>`;
  if (L.wordList.length && !L.html) html += wordSection(L.wordList, 'Kosakata baru', 1);
  else if (L.wordList.length) html += wordSection(L.wordList, 'Kosakata', 0);
  if (L.grammar.length) html += `<h2 style="margin-top:2em">${L.html ? '' : '2. '}Tata bahasa</h2>` + L.grammar.map(g => `<section class="gram"><h3>${esc(g.t)} <span class="zh">${esc(g.zh || '')}</span></h3>${g.p ? `<p>${g.p}</p>` : ''}${exHTML(g.exList)}</section>`).join('');
  if (L.dialogs.length) html += `<h2 style="margin-top:2em">3. Dialog</h2>${togHTML()}` + L.dialogs.map(d => dialogHTML(d)).join('');
  if (L.reading) html += `<h2 style="margin-top:2em">4. Bacaan</h2><p class="muted">Seperti di ujian: coba baca dulu tanpa pinyin dan arti, lalu jawab pertanyaannya.</p>${togHTML()}<div style="margin-top:10px">${readHTML(L.reading)}</div><h3 style="margin-top:1.4em">Pertanyaan bacaan</h3><div id="read-q"></div>`;
  if (L.note) html += `<h2 style="margin-top:2em">${L.reading ? 5 : 4}. Catatan</h2>${BOX('id', 'Budaya dan tips', L.note)}`;
  html += `<div class="btn-row" style="margin-top:2em"><a class="btn btn-primary" href="${lessonHref(L)}/latihan">Kerjakan latihan ${ARROW}</a>${L.wordList.length ? `<button class="btn" type="button" data-srs="${L.wordList.map(w => w.id).join(',')}">+ Semua kosakata ke kartu hafalan</button>` : ''}</div>`;
  panel.innerHTML = html;
  if (L.reading) runQuiz($('#read-q'), readQs(L), { title: 'Bacaan ' + L.id });
  return `${L.id} ${L.title}`;
};
function wordTable(list, { lesson = false } = {}) {
  return `<div class="tbl-wrap"><table class="wt"><thead><tr><th class="a-col"></th><th>Hanzi</th><th>Pinyin</th><th>Arti</th><th class="e-col"></th><th class="lv-col">Level</th>${lesson ? '<th class="lv-col">Pelajaran</th>' : ''}</tr></thead><tbody>
${list.map(w => `<tr><td class="a-col">${sayBtn(w.h, 'sm')}</td><td class="h-col"><button class="hz" type="button" data-word="${esc(w.id)}" lang="zh-CN" title="Lihat detail">${esc(w.h)}</button></td><td class="p-col">${toneHTML(w.p)}</td><td>${esc(w.m)}</td><td class="e-col">${w.e || ''}</td><td class="lv-col"><span class="chips">${levelChips(w)}</span></td>${lesson ? `<td class="lv-col">${lessonById(w.ref) ? `<a href="#/l/${w.ref}">${w.ref}</a>` : `<a href="#/tahap/${w.ref}/kosakata">Tahap ${(stageById(w.ref) || {}).no}</a>`}</td>` : ''}</tr>`).join('')}</tbody></table></div>`;
}
function wordSection(list, title, n) {
  return `<h2 style="margin-top:1.2em">${n ? n + '. ' : ''}${title} <span class="muted" style="font-size:0.9rem;font-weight:500">${list.length} kata</span></h2>${togHTML()}<div style="margin-top:10px">${wordTable(list)}</div>
<p class="muted" style="font-size:0.88rem">Ketuk hanzi untuk melihat contoh kalimat. Warna pinyin = nada: <span class="tone1">nada 1</span>, <span class="tone2">nada 2</span>, <span class="tone3">nada 3</span>, <span class="tone4">nada 4</span>, <span class="tone5">netral</span>.</p>`;
}
/* the short text of a lesson: one block, each sentence with its own pinyin and translation */
function readHTML(r) {
  return `<div class="reading"><p class="dlg-title"><span lang="zh-CN">${esc(r.title)}</span> <span class="muted">${esc(r.id)}</span> <button class="btn btn-small" type="button" data-say="${esc(r.list.map(x => x.h).join(''))}">${SPK} Putar semua</button></p>${r.list.map(x => `<div class="rd"><button class="say h" type="button" data-say="${esc(x.h)}" lang="zh-CN">${esc(x.h)}</button><div class="p">${toneHTML(x.p)}</div><div class="m">${esc(x.m)}</div></div>`).join('')}</div>`;
}
const readQs = (L, withText) => L.reading.qs.map(([q, right, w1, w2, w3, why]) => choiceQ({ q, read: withText ? L.reading.list.map(x => x.h).join('') : '' }, zhOpt(right), [w1, w2, w3].map(zhOpt), why));
function dialogHTML(d) {
  const all = d.lines.map(x => x.h).join('');
  return `<p class="dlg-title">${esc(d.title)} <button class="btn btn-small" type="button" data-say="${esc(all)}">${SPK} Putar semua</button></p><div class="dlg">${d.lines.map(x => `<div class="dlg-line"><span class="dlg-who">${esc(x.who)}</span><div class="dlg-bub"><div class="h" lang="zh-CN">${esc(x.h)}</div><div class="p">${toneHTML(x.p)}</div><div class="m">${esc(x.m)}</div></div>${sayBtn(x.h, 'sm')}</div>`).join('')}</div>`;
}

/* ----- stage ----- */
VIEWS.stage = (S, tab) => {
  const head = `<div class="page" ${lvStyle(S)}>${crumbs([['Beranda', '#'], [stageLabel(S)]])}
<header class="page-head"><p class="eyebrow"><span class="rung">${S.no}</span> Tahap ${S.no} · ${[S.lessons.length ? S.lessons.length + ' pelajaran' : '', S.guide ? 'panduan level' : ''].filter(Boolean).join(' + ')}</p><h1>${esc(S.name)} <span class="zh">${esc(S.zh)}</span></h1><p class="lede">${esc(S.blurb)}</p><div class="chips" style="margin-top:12px">${S.targets.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div></header>`;
  const lessonList = () => {
    const pg = stagePg(S), words = S.lessons.flatMap(L => L.wordList);
    return `<div style="margin-top:24px"><div class="pg-track"><span style="width:${pg.pct}%"></span></div><span class="pg-text">${pg.done} dari ${pg.total} pelajaran selesai · ${words.length} kata</span></div>${S.soon ? `<p class="muted">${esc(S.soon)}</p>` : ''}
<div class="ladder" style="margin-top:20px">${S.lessons.map(L => { const st = Progress.state(L.id), p = Progress.get(L.id); return `<a class="rungrow" href="${lessonHref(L)}"><span class="rung rung-lg" style="font-size:0.85rem">${L.id}</span><div><h3>${esc(L.title)} <span class="zh">${esc(L.zh)}</span></h3><p>${esc((L.goals || []).join(' · '))}</p></div><div class="pg"><span class="pg-text">${st === 'done' ? `✓ selesai · ${p.best}%` : st === 'started' ? (p.best != null ? `terbaik ${p.best}%` : 'sudah dibuka') : L.wordList.length ? L.wordList.length + ' kata' : ''}</span></div></a>`; }).join('')}</div>
${words.length ? `<div class="btn-row" style="margin-top:20px"><button class="btn" type="button" data-srs="${words.map(w => w.id).join(',')}">+ Semua kosakata tahap ini ke kartu hafalan</button><a class="btn" href="#/kamus">Lihat di kamus</a></div>` : ''}</div>`;
  };
  if (!S.guide) { main.innerHTML = head + lessonList() + '</div>'; return stageLabel(S); }
  const tabs = [...(S.lessons.length ? [['', 'Pelajaran']] : []), [guideTab(S), 'Panduan'], ['tata-bahasa', 'Tata bahasa'], ['kosakata', coreTab(S)], ['latihan', 'Latihan']];
  main.innerHTML = head + `<nav class="tabs">${tabs.map(([t, n]) => `<a href="#/tahap/${S.id}${t ? '/' + t : ''}"${(tab || '') === t ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav><div id="panel"></div>
<nav class="pager">${S.no > 0 ? `<a href="#/tahap/${STAGES[STAGES.indexOf(S) - 1].id}"><small>Sebelumnya</small>${esc(stageLabel(STAGES[STAGES.indexOf(S) - 1]))}</a>` : '<span></span>'}${STAGES[STAGES.indexOf(S) + 1] ? `<a class="pager-next" href="#/tahap/${STAGES[STAGES.indexOf(S) + 1].id}"><small>Berikutnya</small>${esc(stageLabel(STAGES[STAGES.indexOf(S) + 1]))}</a>` : `<a class="pager-next" href="#/ujian"><small>Berikutnya</small>Ujian YCT &amp; HSK</a>`}</nav></div>`;
  const panel = $('#panel');
  if (tab === 'tata-bahasa') { panel.innerHTML = `${togHTML()}` + S.grammarGuide.map(g => `<section class="gram"><h3>${esc(g.t)} <span class="zh">${esc(g.zh || '')}</span></h3>${g.p ? `<p>${g.p}</p>` : ''}${exHTML(g.exList)}</section>`).join(''); }
  else if (tab === 'kosakata' && !S.coreList.length) {
    const words = S.lessons.flatMap(L => L.wordList);
    panel.innerHTML = `<p>Semua <b>${words.length} kata</b> yang diajarkan di ${S.lessons.length} pelajaran tahap ini.</p>
<div class="btn-row" style="margin:12px 0"><button class="btn btn-primary" type="button" data-srs="${words.map(w => w.id).join(',')}">+ Semua ke kartu hafalan</button>${togHTML()}</div>${S.lessons.map(L => `<h3 style="margin-top:28px"><a href="${lessonHref(L)}">${L.id} · ${esc(L.title)}</a></h3>${wordTable(L.wordList)}`).join('')}`;
  } else if (tab === 'kosakata') {
    panel.innerHTML = `<p>${S.lessons.length ? `Selain ${S.lessons.reduce((a, L) => a + L.wordList.length, 0)} kata di tab Pelajaran, berikut <b>${S.coreList.length} kata inti pilihan</b> yang belum masuk pelajaran.` : `Daftar ini berisi <b>${S.coreList.length} kata inti pilihan</b> untuk level ini: kata penghubung, kata kerja dan kata benda yang paling sering muncul di ujian. Ini bukan daftar resmi lengkap; level ini mencakup ribuan kata, jadi lanjutkan dengan membaca bahan asli dan daftar resmi.`}</p>
<div class="btn-row" style="margin:12px 0"><button class="btn btn-primary" type="button" data-srs="${S.coreList.map(w => w.id).join(',')}">+ Semua ke kartu hafalan</button>${togHTML()}</div>${wordTable(S.coreList)}`;
  } else if (tab === 'latihan') {
    const pool = S.lessons.flatMap(L => L.wordList).concat(S.coreList), sents = S.grammarGuide.flatMap(g => g.exList);
    runQuiz(panel, wordQuestions(pick(pool, 12), pool, sents, 15), { title: `Latihan Tahap ${S.no}`, onDone: pct => Progress.score(S.id, pct) });
  } else panel.innerHTML = S.lessons.length && !tab ? lessonList() : `<div class="prose">${S.html()}</div>`;
  return stageLabel(S);
};

/* ----- exams ----- */
const FAMILIES = [['YCT', 'YCT (Youth Chinese Test) · untuk pelajar SD–SMP'], ['YCT Speaking', 'YCT Speaking · tes berbicara'], ['HSK 2.0', 'HSK 1–6 (format lama 2.0)'], ['HSK 3.0', 'HSK 3.0 · sembilan level (format sejak Desember 2026)']];
VIEWS.exams = () => {
  main.innerHTML = `<div class="page-wide">${crumbs([['Beranda', '#'], ['Ujian']])}<header class="page-head"><p class="eyebrow">Peta ujian</p><h1>Ujian YCT dan HSK <span class="zh">考试</span></h1>
<p class="lede">Semua ujian ini diselenggarakan oleh Chinese Testing International (CTI). Pilih ujian untuk melihat format, jumlah kata, tips persiapan, dan mengerjakan simulasi.</p></header>
<div class="prose" style="max-width:none;margin-top:24px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tahap di situs ini</th><th>YCT</th><th>HSK 2.0</th><th>HSK 3.0</th></tr></thead><tbody>
<tr><td>Tahap 1 · Pemula</td><td>YCT 1, YCT 2</td><td>HSK 1</td><td>Level 1 (sebagian)</td></tr>
<tr><td>Tahap 2 · Pemula lanjut</td><td>YCT 3 · Speaking Dasar</td><td>HSK 2</td><td>Level 1</td></tr>
<tr><td>Tahap 3 · Dasar mandiri</td><td>YCT 4 · Speaking Menengah</td><td>HSK 3</td><td>Level 2</td></tr>
<tr><td>Tahap 4 · Menengah</td><td>–</td><td>HSK 4</td><td>Level 3</td></tr>
<tr><td>Tahap 5 · Menengah atas</td><td>–</td><td>HSK 5</td><td>Level 4–5</td></tr>
<tr><td>Tahap 6 · Mahir</td><td>–</td><td>HSK 6</td><td>Level 5–6</td></tr>
<tr><td>Tahap 7 · Profesional</td><td>–</td><td>–</td><td>Level 7–9</td></tr>
</tbody></table></div></div>
${FAMILIES.map(([f, t]) => `<div class="section-title" style="margin-top:36px"><h2>${esc(t)}</h2></div><div class="grid3">${EXAMS.filter(x => x.family === f).map(x => { const best = (Progress.get('exam:' + x.id) || {}).best; return `<a class="tile" href="#/ujian/${x.id}" style="--lv:${x.lv}"><h3>${esc(x.name)}</h3><p>${esc(x.words)} · ${esc(x.time)}</p><div class="chips">${x.mock ? '<span class="chip chip-k">ada simulasi</span>' : ''}${x.speak ? '<span class="chip chip-y">latihan bicara</span>' : ''}${best != null ? `<span class="chip chip-n">terbaik ${best}%</span>` : ''}</div></a>`; }).join('')}</div>`).join('')}</div>`;
  return 'Ujian YCT & HSK';
};
VIEWS.exam = X => {
  const total = (X.sections || []).reduce((a, s) => [a[0] + s[2], a[1] + s[3]], [0, 0]);
  const learn = (X.learn || []).map(([id, name]) => id === 'bicara' ? `<a class="btn" href="#/bicara/${X.speak || 'dasar'}">${esc(name)}</a>` : `<a class="btn" href="#/tahap/${id}">${esc(name)}</a>`).join('');
  main.innerHTML = `<div class="page" style="--lv:${X.lv}">${crumbs([['Beranda', '#'], ['Ujian', '#/ujian'], [X.name]])}
<header class="page-head"><p class="eyebrow">${esc(X.family)}</p><h1>${esc(X.name)}</h1><p class="lede">${X.who}</p>
<div class="chips" style="margin-top:12px"><span class="chip">${esc(X.words)}</span><span class="chip">${esc(X.time)}</span><span class="chip">skor ${esc(X.score)}</span></div></header>
<div class="prose" style="margin-top:28px">${X.note || ''}
${X.info ? X.html() : `<h2>Format ujian</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Bagian</th>${X.sections.some(s => s[1]) ? '<th>Isi</th>' : ''}<th class="c">Soal</th><th class="c">± Menit</th></tr></thead><tbody>
${X.sections.map(([n, d, q, m]) => `<tr><td><b>${esc(n)}</b></td>${X.sections.some(s => s[1]) ? `<td>${esc(d)}</td>` : ''}<td class="c">${q}</td><td class="c">${m}</td></tr>`).join('')}</tbody>
<tfoot><tr><td>Total</td>${X.sections.some(s => s[1]) ? '<td></td>' : ''}<td class="c">${total[0]}</td><td class="c">±${total[1]}</td></tr></tfoot></table></div>
<p class="muted" style="font-size:0.88rem">Waktu per bagian adalah perkiraan; ujian resmi juga memberi waktu mengisi lembar jawaban.</p>
${X.cando && X.cando.length ? BOX('key', 'Kemampuan yang diharapkan', `<ul>${X.cando.map(c => `<li>${c}</li>`).join('')}</ul>`) : ''}
<h2>Cara bersiap</h2><ol>${X.prep.map(p => `<li>${p}</li>`).join('')}</ol>
${X.extra || ''}`}
${learn ? `<h2>Belajar di Mandarin Ladder</h2><div class="btn-row">${learn}</div>` : ''}
${X.mock ? `<h2>Simulasi</h2><p>${X.mock.short ? 'Simulasi <b>ringkas</b>' : 'Simulasi'} dengan ${X.mock.parts.reduce((a, p) => a + p.n, 0)} soal yang dibuat acak dari kosakata dan kalimat di situs ini, dengan timer ${X.mock.minutes} menit. Bentuk soalnya meniru ujian asli (gambar, dengar, isian, menyusun kalimat), tetapi bukan soal resmi.</p><p><a class="btn btn-primary" href="#/ujian/${X.id}/simulasi">Mulai simulasi ${ARROW}</a></p>` : ''}
${X.speak ? `<h2>Latihan</h2><p><a class="btn btn-primary" href="#/bicara/${X.speak}">Latihan bicara ${X.speak === 'dasar' ? 'Dasar' : 'Menengah'} ${ARROW}</a></p>` : ''}
<h2>Sumber</h2><ul>${X.src.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
<p class="muted" style="font-size:0.88rem">Format ujian dapat diperbarui oleh penyelenggara. Pastikan selalu dengan situs resmi atau pusat ujian sebelum mendaftar.</p></div></div>`;
  return X.name;
};

/* ----- mock exam ----- */
function mockPool(X) {
  const m = X.mock, f = m.words;
  let words = WORDS.filter(w => f.yct ? w.yct >= 1 && w.yct <= f.yct : w.hsk >= 1 && w.hsk <= f.hsk);
  const sents = uniqBy(ALL_SENT.filter(s => m.stages.includes(s.st) && goodSent(s)), s => s.h);
  return { words, sents };
}
/* the first sentence, in random order, that gives a question: many reading sentences are too long for word order */
function firstQ(S, make) { for (const s of shuffle(S)) { const q = make(s); if (q) return q; } return null; }
function mockQ(type, P, py) {
  const W = P.words, We = W.filter(w => w.e), S = P.sents;
  const w = rnd(type.includes('pic') || type.includes('judge') ? We : W);
  switch (type) {
    case 'l-judge': case 'r-judge': {
      const same = Math.random() < 0.5, other = distract(w, We, 'e', 1)[0], e = same || !other ? w.e : other.e;
      return { type: 'choice', listen: type[0] === 'l', q: type[0] === 'l' ? 'Dengarkan, lalu nilai: apakah gambar sesuai? (✓/✗)' : 'Apakah kata dan gambar sesuai? (✓/✗)', say: type[0] === 'l' ? w.h : null, big: type[0] === 'r' ? w.h : null, py: w.p, emoji: e, opts: ['<b>✓</b>', '<b>✗</b>'], a: e === w.e ? 0 : 1, judge: true, why: `${w.h} ${w.p} = ${w.m} ${w.e}` };
    }
    case 'l-pic': return choiceQ({ listen: true, q: 'Dengarkan, lalu pilih gambar yang sesuai.', say: w.h }, emoOpt(w.e), distract(w, We, 'e', 2).map(x => emoOpt(x.e)), `${w.h} ${w.p} = ${w.m}`);
    case 'r-pic': return choiceQ({ q: 'Pilih gambar yang sesuai dengan kata.', big: w.h, py: w.p }, emoOpt(w.e), distract(w, We, 'e', 3).map(x => emoOpt(x.e)), `${w.h} ${w.p} = ${w.m}`);
    case 'r-mean': return choiceQ({ q: 'Apa arti kata ini?', big: w.h, py: w.p }, esc(w.m), distract(w, W, 'm').map(x => esc(x.m)), `${w.h} ${w.p} = ${w.m}`);
    case 'l-mean': case 'r-sent': {
      if (!S.length) return mockQ('r-mean', P, py);
      const s = rnd(S), others = uniqBy(shuffle(S.filter(x => x.m !== s.m)), x => x.m).slice(0, 3);
      return choiceQ({ listen: type === 'l-mean', q: type === 'l-mean' ? 'Dengarkan kalimatnya, lalu pilih artinya.' : 'Apa arti kalimat ini?', say: type === 'l-mean' ? s.h : null, sent: type === 'r-sent' ? s.h : null, py: s.p }, esc(s.m), others.map(x => esc(x.m)), `${s.h} (${s.p}) = ${s.m}`);
    }
    case 'r-fill': return firstQ(S, s => fillQ(s, W)) || mockQ('r-mean', P, py);
    case 'w-order': return firstQ(S, s => orderQ(s)) || mockQ('r-mean', P, py);
    case 'w-hanzi': {
      const q = firstQ(S.filter(x => x.h.length < 20), s => fillQ(s, W)); if (!q) return mockQ('r-mean', P, py);
      const t = q.opts[q.a].replace(/<[^>]+>/g, ''), wt = W.find(x => x.h === t);
      return { ...q, q: `Tulis hanzi yang tepat untuk pinyin ( ${wt ? wt.p : ''} ).`, hint: null, needHint: false };
    }
  }
  return null;
}
VIEWS.mock = X => {
  const m = X.mock; if (!m) return VIEWS.exam(X);
  const P = mockPool(X), used = new Set(), qs = [];
  m.parts.forEach(part => { for (let k = 0; k < part.n; k++) { let q = null; for (let t = 0; t < 6; t++) { q = mockQ(part.type, P, m.py); if (q && !used.has(q.q + (q.say || q.big || q.sent || q.full || ''))) break; } if (q) { used.add(q.q + (q.say || q.big || q.sent || q.full || '')); qs.push({ ...q, sec: part.sec, part: part.type }); } } });
  const secs = uniqBy(qs.map(q => q.sec), s => s);
  const maxPlay = m.plays || 2;
  let n = 0, plays = {};
  main.innerHTML = `<div class="page" style="--lv:${X.lv}">${crumbs([['Beranda', '#'], ['Ujian', '#/ujian'], [X.name, '#/ujian/' + X.id], ['Simulasi']])}
<div class="timer" id="timer"><span>Sisa waktu <b data-left>${m.minutes}:00</b></span><span data-count>0/${qs.length} dijawab</span><button class="btn btn-small btn-primary" type="button" data-finish style="margin-inline-start:auto">Selesai &amp; nilai</button></div>
<div class="sheet"><div class="sheet-head"><div><p class="eyebrow" style="margin:0">${esc(X.family)} · simulasi</p><h2>${esc(X.name)}</h2></div><p class="muted" style="margin:0">${qs.length} soal · ${m.minutes} menit${m.py ? ' · dengan pinyin' : ''}</p></div>
${secs.map(sec => `<h3 class="sec-h">${sec} <span class="zh">${ZH_SEC[sec] || ''}</span></h3>${sec === 'Menyimak' ? '<p class="part-h">Setiap audio boleh diputar <b>' + maxPlay + ' kali</b>' + (X.family === 'HSK 3.0' ? ' di simulasi ini.' : ', seperti di ujian asli.') + '</p>' : ''}${qs.filter(q => q.sec === sec).map(q => { const k = n++; q.k = k; return `<div class="sq" data-q="${k}"><div class="sq-row"><span class="sq-n">${k + 1}</span><span>${esc(q.q)}</span>${q.say ? `<button class="btn btn-small" type="button" data-play="${k}">${SPK} Putar <span data-pl>(${maxPlay})</span></button>` : ''}</div>
${qBody({ ...q, say: null, hint: q.needHint ? q.hint : null }, m.py)}
${q.type === 'order' ? `<div class="tokens answer" data-ans></div><div class="tokens" data-pool>${q.tokens.map((t, j) => `<button class="tok" type="button" data-t="${j}">${esc(t.t)}</button>`).join('')}</div>`
    : `<div class="${q.judge ? 'judge' : `choices${q.opts.every(o => o.includes('class="emo"')) ? ' emoji-choices' : ''}`}">${q.opts.map((o, j) => `<button class="choice" type="button" data-c="${j}"${q.judge ? ` aria-label="${j ? 'Tidak sesuai' : 'Sesuai'}"` : ''}>${q.judge ? '' : `<span class="letter">${'ABCD'[j]}</span>`}${o}</button>`).join('')}</div>`}<p class="sq-fb" hidden></p></div>`; }).join('')}`).join('')}
<div class="btn-row" style="margin-top:24px"><button class="btn btn-primary" type="button" data-finish>Selesai &amp; nilai</button><button class="btn" type="button" data-again>Soal baru</button></div><div id="score"></div></div></div>`;
  const ans = {}, picked = {};
  const count = () => { $('[data-count]').textContent = `${Object.keys(ans).length}/${qs.length} dijawab`; };
  const sheet = $('.sheet');
  sheet.addEventListener('click', e => {
    if (sheet.dataset.done) return;
    const p = e.target.closest('[data-play]');
    if (p) { const k = +p.dataset.play; plays[k] = (plays[k] || 0) + 1; if (plays[k] <= maxPlay) { Speech.say(qs[k].say, 0.8); $('[data-pl]', p).textContent = `(${maxPlay - plays[k]})`; if (plays[k] === maxPlay) p.disabled = true; } return; }
    const box = e.target.closest('.sq'); if (!box) return;
    const k = +box.dataset.q, q = qs[k];
    const c = e.target.closest('[data-c]');
    if (c) { $$('.choice', box).forEach(b => b.classList.toggle('sel', b === c)); ans[k] = +c.dataset.c; count(); return; }
    const t = e.target.closest('[data-t]'), back = e.target.closest('[data-back]');
    if (t || back) {
      const pk = picked[k] = picked[k] || [];
      if (t && !pk.includes(+t.dataset.t)) pk.push(+t.dataset.t);
      if (back) pk.splice(+back.dataset.back, 1);
      $('[data-ans]', box).innerHTML = pk.map((j, i) => `<button class="tok" type="button" data-back="${i}">${esc(q.tokens[j].t)}</button>`).join('');
      $$('[data-pool] .tok', box).forEach(b => b.classList.toggle('used', pk.includes(+b.dataset.t)));
      if (pk.length === q.tokens.length) ans[k] = pk.map(j => q.tokens[j].t).join(''); else delete ans[k];
      count();
    }
  });
  const start = Date.now(), end = start + m.minutes * 60e3;
  const tick = () => {
    if (!document.body.contains(sheet) || sheet.dataset.done) return clearInterval(timer);
    const left = Math.max(0, end - Date.now()), mm = Math.floor(left / 60e3), ss = Math.floor(left / 1e3) % 60;
    $('[data-left]').textContent = `${mm}:${String(ss).padStart(2, '0')}`;
    if (!left) { toast('Waktu habis! Jawabanmu dinilai sekarang.'); finish(); }
  };
  const timer = setInterval(tick, 1000);
  const finish = () => {
    if (sheet.dataset.done) return; sheet.dataset.done = '1'; clearInterval(timer);
    const per = {}; let ok = 0;
    qs.forEach((q, k) => {
      const box = $(`.sq[data-q="${k}"]`), good = q.type === 'order' ? ans[k] === q.answer : ans[k] === q.a;
      if (good) ok++;
      (per[q.sec] = per[q.sec] || [0, 0])[0] += good ? 1 : 0; per[q.sec][1]++;
      box.classList.add(good ? 'ok' : 'no');
      if (q.type === 'choice') { $$('.choice', box).forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); else if (j === ans[k]) b.classList.add('wrong'); }); }
      const fb = $('.sq-fb', box); fb.hidden = false; fb.innerHTML = (q.say ? `<span class="zh">${esc(q.say)}</span> · ` : '') + esc(q.why || '');
    });
    // every published pass mark is 60% of the total; levels without one use 60% as a yardstick
    const pct = Math.round(100 * ok / qs.length), max = +(X.score.match(/^\d+/) || [0])[0], official = /^\d+ · lulus \d/.test(X.score), good60 = pct >= 60;
    const verdict = official ? (good60 ? 'LULUS' : 'belum lulus') : (good60 ? 'di atas patokan' : 'di bawah patokan');
    const p = Progress.get('exam:' + X.id) || {}; Progress.mark('exam:' + X.id, { best: Math.max(p.best || 0, pct), last: pct });
    $('#score').innerHTML = `<div class="score-box"><h3>Hasil: ${ok} dari ${qs.length} benar (${pct}%)</h3>
<p style="margin:0 0 8px">${max ? `Perkiraan skor: <b>${Math.round(max * pct / 100)} / ${max}</b> · ` : ''}${official ? 'batas lulus' : 'patokan simulasi'} ${max ? '±' + max * 0.6 : '60%'} → ${good60 ? `<b style="color:var(--good)">${verdict}</b> 🎉` : `<b style="color:var(--bad)">${verdict}</b>, terus berlatih!`}</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Bagian</th><th class="c">Benar</th><th class="c">%</th></tr></thead><tbody>${Object.entries(per).map(([s, [a, b]]) => `<tr><td>${s} <span class="zh">${ZH_SEC[s] || ''}</span></td><td class="c">${a}/${b}</td><td class="c">${Math.round(100 * a / b)}%</td></tr>`).join('')}</tbody></table></div>
<p class="muted" style="font-size:0.88rem;margin:8px 0 0">Skor ini hanya perkiraan dari simulasi, bukan konversi resmi. Gulir ke atas untuk melihat jawaban yang benar.</p>
<div class="btn-row" style="margin-top:10px"><button class="btn btn-primary" type="button" data-again>Coba soal baru</button><a class="btn" href="#/ujian/${X.id}">Kembali ke panduan</a></div></div>`;
    $$('[data-finish]').forEach(b => { b.disabled = true; });
    $('#score').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  main.addEventListener('click', function again(e) { if (e.target.closest('[data-again]') && document.body.contains(sheet)) { main.removeEventListener('click', again); route(); } });
  $$('[data-finish]').forEach(b => b.onclick = () => { const left = qs.length - Object.keys(ans).length; if (left && !confirm(`${left} soal belum dijawab. Tetap selesaikan?`)) return; finish(); });
  return `Simulasi ${X.name}`;
};

/* ----- flashcards ----- */
VIEWS.kartu = () => {
  const due = shuffle(SRS.due()), boxes = SRS.boxes(), total = boxes.reduce((a, b) => a + b, 0), mode = store.get('fcMode', 'zh');
  main.innerHTML = `<div class="page">${crumbs([['Beranda', '#'], ['Kartu hafalan']])}<header class="page-head"><p class="eyebrow">Pengulangan berjarak</p><h1>Kartu hafalan <span class="zh">生词卡</span></h1>
<p class="lede">Kartu yang kamu ingat naik ke kotak berikutnya dan muncul lagi beberapa hari kemudian (1, 3, 7, 16, 40 hari). Kartu yang masih ragu diulang besok, dan kartu yang lupa kembali ke kotak 0.</p></header>
<div class="boxes" style="margin-top:20px">${boxes.map((b, i) => `<span><b>${b}</b>kotak ${i}</span>`).join('')}</div>
<div class="btn-row" style="margin:10px 0 0"><span class="muted">Sisi depan:</span><div class="view-tog"><button type="button" data-mode="zh" aria-pressed="${mode === 'zh'}">Hanzi → arti</button><button type="button" data-mode="id" aria-pressed="${mode === 'id'}">Arti → hanzi</button><button type="button" data-mode="au" aria-pressed="${mode === 'au'}">Dengar → arti</button></div></div>
<div class="fc-wrap" id="fc"></div>
<h2 style="margin-top:36px">Tambah kartu</h2><p>Pilih kosakata yang ingin dihafal:</p><div class="btn-row">${STAGES.map(s => { const ws = s.lessons.flatMap(L => L.wordList).concat(s.coreList); return ws.length ? `<button class="btn btn-small" type="button" data-srs="${ws.map(w => w.id).join(',')}">${esc(stageLabel(s))} (${ws.length})</button>` : ''; }).join('')}</div>
<p class="muted" style="font-size:0.88rem">Total ${total} kartu. Data tersimpan di browser ini saja.</p></div>`;
  $$('[data-mode]').forEach(b => b.onclick = () => { store.set('fcMode', b.dataset.mode); route(); });
  const fc = $('#fc'); let i = 0;
  const show = () => {
    if (i >= due.length) { fc.innerHTML = `<div class="qcard result" style="margin-top:18px"><p class="score-big">${due.length ? '✓' : '🎉'}</p><p>${due.length ? `Selesai! ${due.length} kartu sudah diulang hari ini.` : total ? 'Tidak ada kartu yang jatuh tempo sekarang. Kembali lagi besok!' : 'Belum ada kartu. Tambahkan kosakata dari pelajaran atau tombol di bawah.'}</p></div>`; markNav(); return; }
    const w = due[i], front = mode === 'id' ? `<div class="m" style="font-size:1.6rem;color:var(--ink)">${esc(w.m)}</div>${w.e ? `<div style="font-size:2.4rem">${w.e}</div>` : ''}` : mode === 'au' ? `<button class="btn btn-primary" type="button" data-say="${esc(w.h)}">${SPK} Putar lagi</button>` : `<div class="big-zh" lang="zh-CN">${esc(w.h)}</div>`;
    fc.innerHTML = `<p class="muted" style="text-align:center;margin:18px 0 0">${i + 1} / ${due.length}</p><div class="fc" tabindex="0" role="button" aria-label="Balik kartu"><div class="fc-in"><div class="fc-face">${front}<span class="hint">ketuk untuk membalik</span></div>
<div class="fc-face fc-back"><div class="big-zh" lang="zh-CN" style="font-size:3rem">${esc(w.h)}</div><div class="p">${toneHTML(w.p)}</div><div class="m">${esc(w.m)} ${w.e || ''}</div>${sayBtn(w.h)}</div></div></div>
<div class="fc-rate" hidden><button class="btn btn-bad" type="button" data-r="0">Lupa<small>ulang hari ini</small></button><button class="btn" type="button" data-r="1">Ragu<small>besok</small></button><button class="btn btn-good" type="button" data-r="2">Ingat<small>${SRS.GAPS[Math.min(5, ((SRS.all()[w.id] || {}).b || 0) + 1)]} hari</small></button></div>`;
    if (mode === 'au') setTimeout(() => Speech.say(w.h), 200);
    const card = $('.fc', fc), flip = () => { card.classList.add('flip'); $('.fc-rate', fc).hidden = false; if (mode !== 'au') Speech.say(w.h); };
    card.onclick = e => { if (!e.target.closest('[data-say]')) flip(); };
    card.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    $$('[data-r]', fc).forEach(b => b.onclick = () => { const r = +b.dataset.r; SRS.rate(w, r); if (r === 0) due.push(w); i++; show(); });
  };
  show();
  return 'Kartu hafalan';
};

/* ----- dictionary ----- */
VIEWS.kamus = () => {
  main.innerHTML = `<div class="page-wide">${crumbs([['Beranda', '#'], ['Kamus']])}<header class="page-head"><p class="eyebrow">${WORDS.length.toLocaleString('id-ID')} kata</p><h1>Kamus kata <span class="zh">词典</span></h1>
<p class="lede">Semua kata di Mandarin Ladder. Cari dengan hanzi, pinyin (tanpa nada juga bisa, misalnya <i>xuexi</i>) atau arti bahasa Indonesia.</p></header>
<div class="dict-ctrl"><input type="search" id="dq" placeholder="Cari: 学习, xuexi, belajar" aria-label="Cari kata" autocomplete="off">
<select id="dl" aria-label="Level"><option value="">Semua level</option>${[1, 2, 3, 4].map(n => `<option value="y${n}">YCT ${n}</option>`).join('')}${[1, 2, 3, 4, 5, 6].map(n => `<option value="h${n}">HSK ${n}</option>`).join('')}<option value="h7">HSK 7–9</option></select>
<span class="dict-count" id="dc"></span><button class="btn btn-small" type="button" id="dadd">+ Hasil ke kartu</button>${togHTML()}</div><div id="dt"></div>
<p class="muted" style="font-size:0.88rem">Level YCT ditentukan dari kesetaraan YCT ↔ HSK (YCT 2 ≈ HSK 1, YCT 3 ≈ HSK 2, YCT 4 ≈ HSK 3), dengan penyesuaian untuk kata anak-anak; daftar resmi YCT bisa sedikit berbeda. Kata HSK 7–9 mengikuti daftar standar HSK 3.0 tahun 2021.</p></div>`;
  let res = [];
  const run = () => {
    const q = $('#dq').value.trim().toLowerCase(), lv = $('#dl').value, k = pyKey(q);
    res = WORDS.filter(w => (!lv || (lv[0] === 'y' ? w.yct === +lv[1] : w.hsk === +lv[1])) && (!q || w.h.includes(q) || (k && pyKey(w.p).includes(k)) || w.m.toLowerCase().includes(q)));
    $('#dc').textContent = `${res.length} kata${res.length > 300 ? ' · menampilkan 300 pertama' : ''}`;
    $('#dt').innerHTML = res.length ? wordTable(res.slice(0, 300), { lesson: true }) : '<p class="muted">Tidak ditemukan.</p>';
  };
  $('#dq').addEventListener('input', run); $('#dl').addEventListener('change', run);
  $('#dadd').onclick = () => { const n = SRS.add(res); toast(n ? `${n} kata ditambahkan ke kartu hafalan.` : 'Semua sudah ada di kartu.'); markNav(); };
  run();
  return 'Kamus';
};

/* ----- speaking ----- */
VIEWS.bicara = lv => {
  const L = SPEAK[lv];
  if (!L) {
    main.innerHTML = `<div class="page">${crumbs([['Beranda', '#'], ['Latihan berbicara']])}<header class="page-head"><p class="eyebrow">口语练习</p><h1>Latihan berbicara <span class="zh">说汉语</span></h1>
<p class="lede">Latihan dengan bentuk soal seperti YCT Speaking, HSKK dan bagian berbicara HSK 3.0. Dengarkan contoh, rekam suaramu, lalu bandingkan.</p></header>
<div class="grid3" style="margin-top:24px">${['dasar', 'menengah'].map(k => `<a class="tile" href="#/bicara/${k}" style="--lv:var(--lv${k === 'dasar' ? 2 : 3})"><h3>${SPEAK[k].title} <span class="zh">${SPEAK[k].zh}</span></h3><p>${esc(SPEAK[k].intro)}</p></a>`).join('')}</div>
<div class="prose" style="margin-top:28px"><h2>Cara berlatih</h2><ol><li>Ketuk ${SPK.replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-2px;fill:none;stroke:currentColor;stroke-width:2"')} untuk mendengar contoh.</li><li>Ketuk mikrofon untuk merekam (izinkan akses mikrofon). Ketuk lagi untuk berhenti.</li><li>Di Chrome/Edge, suaramu juga dikenali otomatis dan dibandingkan dengan teks contoh.</li><li>Dengarkan rekamanmu: apakah nadanya sama dengan contoh?</li></ol>
${BOX('tip', 'Tips ujian lisan', '<ul><li>Bicara dengan suara jelas dan kecepatan sedang; jangan terburu-buru.</li><li>Jawab dengan <b>kalimat lengkap</b>, bukan satu kata.</li><li>Kalau lupa kata, ganti dengan kata lain yang kamu tahu; jangan diam lama.</li><li>Gunakan waktu persiapan untuk menulis kata kunci, bukan kalimat penuh.</li></ul>')}</div></div>`;
    return 'Latihan berbicara';
  }
  const item = (inner, extra = '') => `<div class="speak-item">${inner}${extra}</div>`;
  let html = `<div class="page">${crumbs([['Beranda', '#'], ['Latihan berbicara', '#/bicara'], [L.title]])}<header class="page-head"><p class="eyebrow">Latihan berbicara · ${L.title}</p><h1>${L.title} <span class="zh">${L.zh}</span></h1><p class="lede">${esc(L.intro)} <a href="#/ujian/${L.exam}">Format ujiannya</a>.</p></header><div style="margin-top:20px">${togHTML()}</div>`;
  html += `<h2 style="margin-top:28px">Bagian 1 · Dengar dan ulangi <span class="zh">听后重复</span></h2><p class="muted">Dengarkan, lalu ulangi persis. Coba juga dengan pinyin dan arti disembunyikan.</p>`
    + L.repeatList.map(s => item(`<p class="qsent" lang="zh-CN" style="margin:0">${esc(s.h)}</p><p class="py" style="margin:0">${toneHTML(s.p)}</p><p class="muted" style="margin:0">${esc(s.m)}</p>`, recHTML(s.h))).join('');
  if (L.qaList) html += `<h2 style="margin-top:28px">Bagian 2 · Dengar dan jawab <span class="zh">听后回答</span></h2><p class="muted">Dengarkan pertanyaan, jawab dengan kalimat pendek tentang dirimu sendiri. Lihat contoh jawaban jika perlu.</p>`
    + L.qaList.map(x => item(`<div class="sq-row">${sayBtn(x.q.h)}<span class="zh" style="font-size:1.25rem">${esc(x.q.h)}</span></div><p class="py" style="margin:4px 0 0">${toneHTML(x.q.p)}</p><p class="muted" style="margin:0">${esc(x.q.m)}</p>`, `${recHTML(x.a ? x.a.h : '', false)}<details><summary>Contoh jawaban</summary>${x.a ? exHTML([x.a]) : ''}</details>`)).join('');
  html += `<h2 style="margin-top:28px">Bagian ${L.qaList ? 3 : 2} · Ceritakan gambar <span class="zh">看图说话</span></h2><p class="muted">${lv === 'dasar' ? 'Ucapkan satu atau dua kalimat tentang gambar.' : 'Ceritakan gambar dalam 3–5 kalimat: siapa, kapan, di mana, apa yang terjadi, bagaimana perasaannya.'}</p>`
    + L.pictures.map(x => item(`<p class="qemoji" style="margin:0">${x.e}</p><p style="margin:4px 0 0"><b>${esc(x.hint)}</b></p>`, `${recHTML(x.modelList.map(s => s.h).join(''), false)}<details><summary>Contoh jawaban</summary>${exHTML(x.modelList)}</details>`)).join('');
  if (L.ask) html += `<h2 style="margin-top:28px">Bagian 3 · Jawab pertanyaan <span class="zh">回答问题</span></h2><p class="muted">Bicara sekitar 1 menit. Pakai kerangka yang diberikan.</p>`
    + L.ask.map(x => item(`<div class="sq-row">${sayBtn(x.qObj.h)}<span class="zh" style="font-size:1.25rem">${esc(x.qObj.h)}</span></div><p class="py" style="margin:4px 0 0">${toneHTML(x.qObj.p)}</p><p class="muted" style="margin:0">${esc(x.qObj.m)}</p><p style="margin:8px 0 0">Kerangka: <span class="pattern">${esc(x.frame)}</span></p>`, `${recHTML(x.modelList.map(s => s.h).join(''), false)}<details><summary>Contoh jawaban</summary>${exHTML(x.modelList)}</details>`)).join('');
  main.innerHTML = html + '</div>';
  return `Latihan berbicara ${L.title}`;
};

/* ----- progress ----- */
VIEWS.progres = () => {
  const all = Progress.all(), boxes = SRS.boxes();
  main.innerHTML = `<div class="page">${crumbs([['Beranda', '#'], ['Progres']])}<header class="page-head"><p class="eyebrow">学习记录</p><h1>Progres saya</h1><p class="lede">Semua data tersimpan di browser ini (tidak ada akun). Simpan cadangan jika ingin pindah perangkat.</p></header>
<h2 style="margin-top:28px">Pelajaran</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tahap</th><th>Selesai</th><th style="width:40%">Kemajuan</th></tr></thead><tbody>${REG.map(s => { const pg = stagePg(s); return `<tr ${lvStyle(s)}><td><a href="#/tahap/${s.id}">${esc(stageLabel(s))}</a></td><td>${pg.done}/${pg.total}</td><td><div class="pg-track"><span style="width:${pg.pct}%"></span></div></td></tr>`; }).join('')}</tbody></table></div>
<h2>Simulasi ujian</h2>${EXAMS.some(x => all['exam:' + x.id]) ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ujian</th><th class="c">Terbaik</th><th class="c">Terakhir</th></tr></thead><tbody>${EXAMS.filter(x => all['exam:' + x.id]).map(x => `<tr><td><a href="#/ujian/${x.id}">${esc(x.name)}</a></td><td class="c">${all['exam:' + x.id].best}%</td><td class="c">${all['exam:' + x.id].last}%</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Belum ada simulasi yang dikerjakan.</p>'}
<h2>Kartu hafalan</h2><div class="boxes">${boxes.map((b, i) => `<span><b>${b}</b>kotak ${i}</span>`).join('')}</div>
<h2>Cadangan</h2><div class="btn-row"><button class="btn" type="button" id="pexp">Unduh cadangan (.json)</button><label class="btn">Pulihkan dari file<input type="file" accept="application/json" id="pimp" hidden></label><button class="btn btn-bad" type="button" id="preset">Hapus semua progres</button></div></div>`;
  $('#pexp').onclick = () => { const data = { v: 1, progress: Progress.all(), srs: SRS.all(), last: store.get('last', '') }; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })); a.download = 'mandarin-ladder-progres.json'; a.click(); };
  $('#pimp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const d = JSON.parse(t); if (d.progress) store.set('progress', d.progress); if (d.srs) store.set('srs', d.srs); if (d.last) store.set('last', d.last); toast('Progres dipulihkan.'); route(); }).catch(() => toast('File tidak bisa dibaca.')); };
  $('#preset').onclick = () => { if (confirm('Hapus semua progres dan kartu hafalan di browser ini? Ini tidak bisa dibatalkan.')) { store.set('progress', {}); store.set('srs', {}); toast('Progres dihapus.'); route(); } };
  return 'Progres';
};

/* ---------------- start ---------------- */
Speech.init();
buildNav();
View.apply();
route();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.__noSW) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* not available here */ }); });
