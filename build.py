"""Inline src/ into a single page and check the course data.

   python build.py           -> index.html (Indonesian), en/index.html (English, texts from src/en/) and sw.js
   python build.py --check   -> only the data checks, no files written

The checks read every word list in src/data/*.js (the `words:` blocks) and report:
  - lines that do not have the form  hanzi|pinyin|arti|tags[|emoji]
  - words taught twice
  - how many words each HSK 2.0 / YCT level has
  - words of the official HSK 2.0 lists (tools/hsk20.txt) that no lesson teaches yet
"""
import hashlib
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).parent
src = root / 'src'
read = lambda name: (src / name).read_text(encoding='utf-8')

DATA = ['data/foundation.js', 'data/stage1.js', 'data/stage2.js', 'data/stage3.js', 'data/stage3b.js', 'data/stage4.js', 'data/stage4b.js', 'data/stage4c.js', 'data/stage5.js', 'data/stage5b.js', 'data/stage5c.js', 'data/stage5d.js', 'data/stage5e.js', 'data/stage6.js', 'data/stage6b.js', 'data/stage6c.js', 'data/stage6d.js', 'data/stage6e.js', 'data/stage7.js', 'data/stage7b.js', 'data/stage7c.js', 'data/stage7d.js', 'data/stage7e.js', 'data/stage7f.js', 'data/advanced.js', 'data/advanced2.js', 'data/exams.js', 'data/speaking.js']
JS = ['core.js'] + DATA + ['subjects.js', 'widgets.js', 'app.js']


# ---------------------------------------------------------------- pinyin checks
SYL = set(re.search(r"const SYL = new Set\(\((.*?)\)\.split", read('core.js'), re.S).group(1)
          .replace("'", '').replace('+', '').replace('\n', ' ').split())
import unicodedata


def bare(s):
    s = unicodedata.normalize('NFD', s)
    s = re.sub('[̄́̌̀]', '', s)
    return unicodedata.normalize('NFC', s).lower()


def split_word(w):
    """Same rule as splitSyl() in core.js: valid syllables, none starting with a/e/o inside a word."""
    b, n = bare(w), len(w)
    if b == 'ng':   # 嗯
        return (b,)
    from functools import lru_cache

    @lru_cache(None)
    def go(i):
        if i == n:
            return ()
        for L in range(min(6, n - i), 0, -1):
            s = b[i:i + L]
            if not (s in SYL or (s == 'r' and i > 0 and i + L == n)):
                continue
            if i > 0 and s[0] in 'aeo':
                continue
            rest = go(i + L)
            if rest is not None:
                return (s,) + rest
        return None
    return go(0)


def pinyin_problem(h, p):
    """None if the pinyin of h looks right, else a short reason."""
    hz = [c for c in h if '一' <= c <= '鿿' or c == '〇']
    syl = []
    for tok in re.split(r"[\s'’\-,.]+", p):
        tok = re.sub(r'[^a-zA-ZÀ-ɏ]', '', tok)
        if not tok or tok.lower() in h.lower():   # a Latin word quoted inside the Chinese text itself
            continue
        s = split_word(tok)
        if s is None:
            return f'cannot split "{tok}"'
        syl += s   # an erhua r (nàr) counts as one syllable, matching its 儿
    n = len(hz)
    if hz and len(syl) != n:
        return f'{len(hz)} hanzi but {len(syl)} syllables'
    return None


def sentence_lines(text):
    """Every 中文|pinyin|arti line in grammar examples and dialogues (dialogue lines start with a speaker)."""
    out = []
    for m in re.finditer(r'(?:ex|lines|repeat|qa|model):\s*`([^`]*)`', text):
        for line in m.group(1).strip().splitlines():
            parts = [x.strip() for x in line.split('|')]
            if len(parts) == 4:
                parts = parts[1:]
            if len(parts) >= 2 and re.search('[一-鿿]', parts[0]):
                out.append(parts)
    return out


# ---------------------------------------------------------------- data checks
def check():
    word_re = re.compile(r'(?:words|core):\s*`([^`]*)`')
    pin_ok = re.compile(r"^[a-zA-ZÀ-ɏ' ,.\-]+$")
    seen, problems = {}, []
    hsk, yct = {}, {}
    for f in DATA:
        text = read(f)
        for block in word_re.findall(text):
            for line in block.strip().splitlines():
                line = line.strip()
                if not line:
                    continue
                parts = [p.strip() for p in line.split('|')]
                if len(parts) not in (4, 5) or not all(parts[:3]):
                    problems.append(f'{f}: bad line: {line}')
                    continue
                h, p, m, tags = parts[:4]
                if not pin_ok.match(p):
                    problems.append(f'{f}: odd pinyin: {line}')
                else:
                    why = pinyin_problem(h, p)
                    if why:
                        problems.append(f'{f}: {why}: {h} {p}')
                key = h + '|' + p
                if key in seen:
                    problems.append(f'{f}: taught twice ({seen[key]}): {h} {p}')
                seen[key] = f
                tl = tags.split()
                lv = next((t for t in tl if t in '1234567x'), None)
                if lv is None:
                    problems.append(f'{f}: no level tag: {line}')
                    continue
                hsk.setdefault(lv, set()).add(h)
                y = next((t for t in tl if re.fullmatch(r'y[1-4]', t)), None)
                if y is None and lv in '123':
                    y = 'y' + str(int(lv) + 1)
                if y:
                    yct.setdefault(y, set()).add(h)
        lines = sentence_lines(text)
        for m in re.finditer(r'EX\(`([^`]*)`\)', text):
            lines += [[x.strip() for x in l.split('|')] for l in m.group(1).strip().splitlines() if '→' not in l]
        for parts in lines:
            if len(parts) < 2:
                problems.append(f'{f}: sentence without pinyin: {parts}')
                continue
            h, p = parts[0], parts[1]
            if '…' in h or '…' in p:
                continue
            why = pinyin_problem(h, p)
            if why:
                problems.append(f'{f}: sentence {why}: {h} | {p}')
    official = {}
    hp = root / 'tools' / 'hsk20.txt'
    if hp.exists():
        for line in hp.read_text(encoding='utf-8').splitlines():
            m = re.match(r'^HSK([1-6]):\s*(.*)$', line.strip())
            if m:
                official.setdefault(m.group(1), []).extend(m.group(2).split())
    print('words per HSK 2.0 tag:', {k: len(v) for k, v in sorted(hsk.items())})
    print('words per YCT level:  ', {k: len(v) for k, v in sorted(yct.items())},
          '(cumulative', sum(len(v) for v in yct.values()), ')')
    taught = set().union(*hsk.values()) if hsk else set()
    for lv, words in sorted(official.items()):
        missing = [w for w in words if w not in taught]
        wrong = [w for w in words if w in taught and w not in hsk.get(lv, set())]
        print(f'HSK{lv}: official {len(words)}, missing {len(missing)}' + (': ' + ' '.join(missing) if missing else ''))
        if wrong:
            print(f'   tagged with another level: ' + ' '.join(wrong))
    for p in problems:
        print('!', p)
    return not problems


ok = check()
if '--check' in sys.argv:
    sys.exit(0 if ok else 1)

# ---------------------------------------------------------------- pages: index.html (Indonesian), en/index.html (English)
URL = 'https://rendyhn.github.io/mandarin-ladder/'
LANGS = f'<link rel="alternate" hreflang="id" href="{URL}">\n<link rel="alternate" hreflang="en" href="{URL}en/">\n<link rel="alternate" hreflang="x-default" href="{URL}en/">'
# the reader chose English before: go there, to the same lesson
FORWARD = """<script>try { if (localStorage.getItem('mandarinladder:lang') === '"en"') location.replace('en/' + location.hash); } catch (e) { /* storage unavailable */ }</script>"""


def page(lang, text):
    """The single page of one language; text(name) gives the source file in that language."""
    js = '\n'.join(text(f) for f in JS)
    assert '</script' not in js.lower(), 'script body must not contain a closing script tag'
    head = text('head.html').replace('/*CSS*/', read('style.css')).replace('<!--LANGS-->', LANGS + ('\n' + FORWARD if lang == 'id' else ''))
    return (f'<!doctype html>\n<html lang="{lang}">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            + head + '</head>\n<body>\n' + text('body.html') + '<script>\n' + js + '\n</script>\n</body>\n</html>\n')


import i18n

todo, pairs = [], i18n.ui()
english = page('en', lambda f: i18n.data_en(f, read(f), todo) if f in DATA else i18n.ui_en(f, read(f), pairs, todo))
manifest = json.loads((root / 'manifest.webmanifest').read_text(encoding='utf-8'))
manifest.update(lang='en', scope='../', description=re.search(r'name="description" content="([^"]*)"', english)[1])
for x in manifest['icons']:
    x['src'] = '../' + x['src']
(root / 'en').mkdir(exist_ok=True)
for name, text in (('index.html', page('id', read)), ('en/index.html', english),
                   ('en/manifest.webmanifest', json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')):
    (root / name).write_text(text, encoding='utf-8')
    print(f'{name}  {len(text.encode()) / 1024:.0f} KB')
for p in todo:
    print('! English:', p)
for p in i18n.leftovers(english):
    print('! Indonesian text in the English page:', p)

# offline support: the cache name changes with every build
sw_files = ['manifest.webmanifest', 'en/manifest.webmanifest'] + [f'icons/{p.name}' for p in sorted((root / 'icons').glob('*.png'))]
version = hashlib.sha256(b''.join((root / f).read_bytes() for f in ['index.html', 'en/index.html'] + sw_files)).hexdigest()[:10]
warm = re.findall(r'https://(?:cdn\.jsdelivr\.net|fonts\.googleapis\.com/css2)[^"\']*', read('head.html'))
(root / 'sw.js').write_text(read('sw.js').replace('__VERSION__', version).replace('__FILES__', json.dumps(sw_files))
                            .replace('__WARM__', json.dumps(warm)), encoding='utf-8')
print(f'sw.js       cache {version}')
