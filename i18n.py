"""English edition: the pages are built from the same source files as the Indonesian ones; the English texts live in src/en/.

   src/en/ui.txt            snippets of the page shell and scripts:  '@file' starts a file, then  Indonesian<TAB>English
   src/en/<name>.txt        catalog of src/data/<name>.js:           key<TAB>English
                            key = hanzi|pinyin of a word, the Chinese text of a sentence, or the Indonesian text itself;
                            '~old<TAB>new' changes the finished English text
   src/en/foundation.js     a full English version (the sound lessons compare Mandarin with English, not with Indonesian);
                            its first line keeps the hash of the Indonesian file it was written from

   python i18n.py           -> list every text that has no English yet
"""
import hashlib
import pathlib
import re

src = pathlib.Path(__file__).parent / 'src'
EN = src / 'en'
TABLE = re.compile(r'(?:\b(?:words|core|ex|lines|repeat|qa|model):\s*|EX\()$')
WORDS = re.compile(r'\b(?:words|core):\s*$')
HAN = re.compile('[〇一-鿿]')
# code strings that are never shown
CODE = re.compile(r"^(?:[a-z][\w-]*|var\(--\w+\)|https?://\S+|#/\S*|\d+-\d+|[^A-Za-z]*|[A-Z])$")
KEEP = {'YCT', 'HSK', 'YCT Speaking', 'HSK 2.0', 'HSK 3.0', 'Hokkien'}


def scan(js):
    """Yield (start, end, kind, text) for every string of a data file; kind: str, tpl (raw template text), word / sent (table templates)."""
    i, n = 0, len(js)
    while i < n:
        c = js[i]
        if js.startswith('/*', i):
            i = js.index('*/', i) + 2
        elif js.startswith('//', i) and js[i - 1] != ':':
            i = js.find('\n', i) if js.find('\n', i) >= 0 else n
        elif c in '\'"':
            j = i + 1
            while js[j] != c:
                j += 2 if js[j] == '\\' else 1
            yield i + 1, j, 'str', js[i + 1:j]
            i = j + 1
        elif c == '`':
            j = end_tpl(js, i)
            kind = 'tpl'
            if TABLE.search(js[max(0, i - 12):i]):
                kind = 'word' if WORDS.search(js[max(0, i - 12):i]) else 'sent'
            yield i + 1, j, kind, js[i + 1:j]
            i = j + 1
        else:
            i += 1


def end_tpl(js, i):
    """Index of the back quote that closes the template starting at i (templates may be nested inside ${ })."""
    j, depth = i + 1, 0
    while True:
        if js[j] == '\\':
            j += 2
            continue
        if depth == 0 and js[j] == '`':
            return j
        if js.startswith('${', j):
            depth += 1
            j += 2
            continue
        if depth and js[j] == '{':
            depth += 1
        elif depth and js[j] == '}':
            depth -= 1
        elif depth and js[j] == '`':
            j = end_tpl(js, j)
        elif depth and js[j] in '\'"':
            q = js[j]
            j += 1
            while js[j] != q:
                j += 2 if js[j] == '\\' else 1
        j += 1


def units(js):
    """Every translatable unit as (start, end, key, kind, Indonesian text). Template text is split into lines."""
    for a, b, kind, t in scan(js):
        if kind == 'str':
            f = t.split('|')
            if len(f) == 3 and HAN.match(t):   # 中文|pinyin|arti in a plain string
                yield b - len(f[2]), b, f[0], 'sent', f[2]
            elif not CODE.match(t) and t not in KEEP and re.search('[A-Za-z]', t):
                yield a, b, t, 'text', t
            continue
        pos, table = a, kind != 'tpl'
        for line in t.split('\n'):
            s = line.strip()
            p0 = pos + len(line) - len(line.lstrip())
            pos += len(line) + 1
            if not s:
                continue
            if kind == 'tpl' and (m := re.match(r"\$\{EX\(`(.*)", s)):   # first line of an EX(` ... `) block inside a text
                table, p0, s = True, p0 + len(s) - len(m[1]), m[1]
            tail = ''
            if kind == 'tpl' and table and '`)}' in s:
                s, tail = s.split('`)}')[0], 'x'
            if table and s.count('|') >= 2:
                f = s.split('|')
                if kind == 'word':
                    k, key = 2, f[0].strip() + '|' + f[1].strip()
                else:
                    k = 3 if len(f) >= 4 else 2
                    key = f[k - 2].strip()
                q = p0 + sum(len(x) + 1 for x in f[:k])
                yield q, q + len(f[k]), key, 'word' if kind == 'word' else 'sent', f[k]
            elif re.search('[A-Za-z]', re.sub(r'<[^>]*>|\$\{(?!BOX)[^}]*\}', '', s)):
                yield p0, p0 + len(s), s, 'text', s
            if tail:
                table = False


def catalog(name):
    f, d = EN / (name + '.txt'), {}
    if f.exists():
        for line in f.read_text(encoding='utf-8').splitlines():
            if line and not line.startswith('# '):
                k, _, v = line.partition('\t')
                d[k] = v
    return d


WORD_EN = {}


def later_words(line):
    """The generated note 'Kata dari pelajaran berikutnya: <b>词</b> (pinyin) arti, ...' with the English of the word catalogs."""
    if not WORD_EN:
        for f in sorted(EN.glob('*.txt')):
            for k, v in catalog(f.stem).items():
                h, bar, p = k.partition('|')
                if (bar or f.stem == 'extra') and len(h) < 9:
                    WORD_EN.setdefault(h, re.sub(r' \([^)]*\)', '', v).split(';')[0].split(',')[0])
    out = []
    for w, p in re.findall(r'<b>([^<]+)</b> \(([^)]*)\)', line):
        if w not in WORD_EN:
            return None
        out.append(f'<b>{w}</b> ({p}) {WORD_EN[w]}')
    return '<p>Words from later lessons: ' + ', '.join(out) + '.</p>'


def data_en(path, js, problems):
    """English version of one data file ('data/stage1.js')."""
    name = pathlib.PurePath(path).stem
    own = EN / (name + '.js')
    if own.exists():
        t = own.read_text(encoding='utf-8')
        h = hashlib.sha256(js.encode()).hexdigest()[:12]
        if h not in t.split('\n', 1)[0]:
            problems.append(f'src/en/{name}.js was written for another version of {path} (now {h})')
        return t
    d, out, at = catalog(name), [], 0
    for a, b, key, kind, text in units(js):
        en = d.get(key)
        if en is None and re.match('Teks: ', key):   # a quotation from the reading text
            en = 'Text' + key[4:]
        if en is None and 'Kata dari pelajaran berikutnya: ' in key:
            en = later_words(key)
        if en is None:
            problems.append(f'{path}: no English for {key}')
            continue
        if js[b] in '\'"':   # the text of a quoted string
            en = re.sub(r'(?<!\\)' + js[b], '\\\\' + js[b], en)
        out += [js[at:a], en]
        at = b
    text = ''.join(out) + js[at:]
    for k, v in d.items():   # '~old<TAB>new': a change in the finished text, Chinese included
        if k[0] == '~':
            if k[1:] not in text:
                problems.append(f'src/en/{name}.txt: "{k[1:]}" is not in the text')
            text = text.replace(k[1:], v)
    return text


def ui():
    d, cur = {}, None
    for line in (EN / 'ui.txt').read_text(encoding='utf-8').splitlines():
        if line.startswith('@'):
            cur = d.setdefault(line[1:].strip(), [])
        elif '\t' in line:
            cur.append(tuple(line.split('\t', 1)))
    return d


def ui_en(name, text, pairs, problems):
    """Replace the snippets of one file, longest first; every snippet must still be there."""
    for a, b in sorted(pairs.get(name, []), key=lambda x: -len(x[0])):
        if a not in text:
            problems.append(f'src/en/ui.txt: "{a}" is no longer in {name}')
        text = text.replace(a, b)
    return text


# words that only occur in Indonesian text; one of them left in the English page means a forgotten translation
LEFT = re.compile(r'(?<![\w/#\'"-])(yang|dan|untuk|dengan|tidak|kamu|adalah|dari|belum|sudah|atau|bukan|pelajaran|soal|arti|dibaca|saya|dia|bisa|orang|karena|sangat|akan|lebih|setiap|seperti|dalam)(?![\w/\'"-])')


def leftovers(page):
    page = re.sub(r'/\*.*?\*/|const SYL = .*?;', '', page, flags=re.S)   # comments, and the list of pinyin syllables (dan, yang)
    for m in LEFT.finditer(page):
        yield page[max(0, m.start() - 50):m.end() + 40].replace('\n', ' ')


if __name__ == '__main__':
    import collections
    import sys
    n = collections.Counter()
    for f in sorted((src / 'data').glob('*.js')):
        name, js = f.stem, f.read_text(encoding='utf-8')
        if (EN / (name + '.js')).exists():
            continue
        d = catalog(name)
        miss = [(k, kind, t) for _, _, k, kind, t in units(js) if k not in d and not k.startswith('Teks: ')]
        for k, kind, t in miss:
            n[name, kind] += 1
            if '-l' in sys.argv:
                print(name, kind, k, '=', t)
        print(f'{name}: {len(miss)} without English', {k[1]: v for k, v in n.items() if k[0] == name}, sum(len(t) for *_, t in miss), 'characters')
