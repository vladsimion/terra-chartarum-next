#!/usr/bin/env python3
"""Draw a bias-audit claim sample from an Internet Archive OCR text (FRAMEWORK.md, "Bias audit", Sampling).

The split is mechanical, so another reader draws the same sample:
1. The unit is the OCR lines from the first line matching `start` to the line before `end`.
2. The lines are cut into pages at the running heads (`head`). A printed page number is trusted
   only if it belongs to the longest increasing run of printed numbers. A page whose head the OCR
   lost is folded into the page before it, which then gets a range "lo-hi".
3. On each page the running text ends, and the notes begin, after `gap` blank lines (default 2),
   or after one blank line followed by a line matching `note`, once the page has over 4 lines.
4. The running text is joined, hyphens at line ends are closed up, and sentences are split at
   . ! ? followed by a space and a capital, except after a word in ABBREV or a digit.
5. Every step-th sentence from index 0 is printed with its page, up to 30. The step is 10, or in a
   unit of fewer than 300 sentences the sentence count divided by 30, rounded down (at least 1). Whether a printed sentence is a
   factual claim, and which sentence replaces it when it is not, is the scorer's call, recorded
   on the sheet.

The OCR text is the <pre> block of https://archive.org/stream/<id>/<id>_djvu.txt, HTML-unescaped.
Give a saved copy as <ocr.txt>, or leave it out to fetch it (needs archive.org).

Usage: python3 -I sample_claims.py <unit> [ocr.txt] [--all | --notes]
  --all    print every sentence: index, page, text
  --notes  print the notes cut from each page
"""
import html
import re
import sys
import urllib.request

UNITS = {
    # Rösler 1871, ch. III, from the chapter title; ends before ch. IV's title
    'roesler-1871-iii': dict(
        ia='romnischestudie00roesgoog',
        start=r'^DIE WOHNSITZE DER ROM', end=r'^DIE ANFÄNGE DER UNGARN', first_page=65,
        head=r'Wohnsitze\s+der\s+Ro\w+\s+im\s+Mittelalter[.,]?\s*\S{0,4}\s*$',
        note=r'^\W{0,3}(\d{1,2}|[\'"‘’“”*])\s+\S',
    ),
    # Sulzer, vol. 2 (1781), Hauptstück II, Abschnitt 1, from its heading; ends at Abschnitt 2.
    # The OCR double-spaces every line, so only "(a)" note markers start the notes (gap=99).
    'sulzer-1781-ii-ii-1': dict(
        ia='10787118bsb',
        start=r'^ven dem ee der walachi', end=r'^\s*\S?weeter\s+Ab[ſs]chnitt', first_page=3,
        head=r'^(?=.{0,52}$).*(Ab[ſs]chni\w{0,2}\.?|[a-zA-Z]ation\.?\s+\d{1,2})\s*$',
        note=r'^\W{0,3}\([a-z]\)\s', gap=99,
    ),
    # Xenopol 1885, ch. II, from its first line; ends at ch. III
    'xenopol-1885-ii': dict(
        ia='unenigmehistor00xeno',
        start=r'^L\s+ÉVACUATION\s+DE\s+LA\s+DACIE\s*$', end=r'^III\s*$', first_page=15,
        head=r'^(?=.{0,64}$)\W{0,3}\S{0,4}\s+\S{2,4}\s+\S?OU\w*\s+\S{2,3}\s+MO\w+-\w+\s*$|^(?=.{0,64}$)\S{0,4}\s*\S{0,3}(VACUAT|vacuat)\w*\s+\S{2,3}\s+\S{2}\s+\S{4,5}\s+\S{1,3}\s*$',
        note=r'^\W{0,2}[\dZ\'/]{1,2}\.?\s',
    ),
}

ABBREV = {
    'vgl', 'u', 'a', 'S', 's', 'z', 'B', 'v', 'n', 'Chr', 'd', 'i', 'h', 'ff', 'f', 'Bd', 'Nr', 'cf', 'p', 'pp',
    'éd', 'ed', 'M', 'MM', 'St', 'Ders', 'ders', 'Anm', 'J', 'Jh', 'Jahrh', 'bez', 'resp', 'etc', 'Hr', 'Hrn',
    'Fr', 'Jos', 'Th', 'Ad', 'L', 'C', 'G', 'K', 'W', 'P', 'E', 'r', 'g', 'c', 't', 'sq', 'sqq', 'op', 'cit',
    'Mon', 'Arp', 'Script', 'rer', 'Hung', 'Akad', 'Sitzb', 'Wien', 'Wissensch', 'Ber', 'Zeitschr',
}


def trusted_numbers(printed):
    """Keep the printed page numbers that form the longest strictly increasing run (OCR misreads drop out)."""
    idx = [i for i, n in enumerate(printed) if n is not None]
    best = {}  # i -> (length, prev)
    for j, i in enumerate(idx):
        best[i] = (1, None)
        for k in idx[:j]:
            gap = i - k  # heads between: a later page is at least that much higher
            if printed[k] + gap <= printed[i] and best[k][0] + 1 > best[i][0]:
                best[i] = (best[k][0] + 1, k)
    if not best:
        return [None] * len(printed)
    end = max(best, key=lambda i: best[i][0])
    keep = set()
    while end is not None:
        keep.add(end)
        end = best[end][1]
    return [n if i in keep else None for i, n in enumerate(printed)]


def pages(lines, cfg):
    """Cut the unit at its running heads. Each segment is (first_page, last_page, body, notes):
    a page whose head the OCR lost is folded into the segment before it, so its range widens."""
    head = re.compile(cfg['head'])
    note = re.compile(cfg['note'])
    segments, printed = [], [cfg['first_page']]
    body, notes, in_notes, blanks = [], [], False, 0
    for line in lines:
        if head.search(line):
            segments.append((body, notes))
            nums = [int(n) for n in re.findall(r'\d+', line)]
            printed.append(nums[0] if nums else None)
            body, notes, in_notes, blanks = [], [], False, 0
            continue
        nonblank = [l for l in body if l.strip()]
        if not in_notes and line.strip() and len(nonblank) > 4 and (blanks >= cfg.get('gap', 2) or (blanks and note.search(line))):
            in_notes = True
        (notes if in_notes else body).append(line)
        blanks = blanks + 1 if line.strip() == '' else 0
    segments.append((body, notes))
    known = trusted_numbers(printed)
    lo = []
    for i, n in enumerate(known):
        lo.append(n if n is not None else lo[-1] + 1)
    out = []
    for i, (b, n) in enumerate(segments):
        nxt = next((known[j] - (j - i - 1) for j in range(i + 1, len(known)) if known[j] is not None), None)
        hi = max(lo[i], (nxt - 1) if nxt is not None else lo[i])
        out.append((lo[i], hi, b, n))
    return out


def sentences(page_list):
    tokens = []  # (page, text)
    for lo_p, hi_p, body, _ in page_list:
        page = str(lo_p) if lo_p == hi_p else f'{lo_p}–{hi_p}'
        text = ''
        for line in body:
            s = line.strip()
            if not s:
                continue
            if text.endswith(('-', '¬', '=', '⸗')):
                text = text[:-1] + s
            else:
                text = (text + ' ' + s) if text else s
        tokens.append((page, text))
    out, buf, buf_page = [], '', None
    for page, text in tokens:
        if buf.endswith(('-', '¬', '=', '⸗')):
            buf = buf[:-1]
        else:
            buf += ' '
        if buf_page is None:
            buf_page = page
        start = 0
        for m in re.finditer(r'[.!?]["”’\'»)]?\s+(?=["„“»(]?[A-ZÄÖÜÉÈÀÂÎ])', text):
            before = text[start:m.start()].split()
            last = re.sub(r'\W', '', before[-1]) if before else ''
            if last in ABBREV or last.isdigit():
                continue
            out.append((buf_page, (buf + text[start:m.end()]).strip()))
            buf, buf_page, start = '', page, m.end()
        buf += text[start:]
        if not buf.strip():
            buf, buf_page = '', None
    if buf.strip():
        out.append((buf_page, buf.strip()))
    return out


def load(cfg, args):
    files = [a for a in args if not a.startswith('--')]
    if files:
        return open(files[0], encoding='utf-8').read(), files[0]
    url = f"https://archive.org/stream/{cfg['ia']}/{cfg['ia']}_djvu.txt"
    page = urllib.request.urlopen(url).read().decode('utf-8')
    return html.unescape(re.search(r'<pre[^>]*>(.*?)</pre>', page, re.S).group(1)), url


def main():
    unit = sys.argv[1]
    cfg = UNITS[unit]
    text, path = load(cfg, sys.argv[2:])
    lines = text.split('\n')
    s = next(i for i, l in enumerate(lines) if re.search(cfg['start'], l))
    e = next(i for i, l in enumerate(lines) if i > s and re.search(cfg['end'], l))
    page_list = pages(lines[s:e], cfg)
    sents = sentences(page_list)
    print(f'# {unit}: lines {s + 1}-{e} of {path}; pages {page_list[0][0]}-{page_list[-1][1]}; {len(sents)} sentences')
    if '--all' in sys.argv:
        for i, (p, t) in enumerate(sents):
            print(f'{i}\tp.{p}\t{t}')
    elif '--notes' in sys.argv:
        for lo_p, hi_p, _, n in page_list:
            print(f'--- p.{lo_p}-{hi_p} notes:')
            print('\n'.join(l for l in n if l.strip()))
    else:
        step = 10 if len(sents) >= 300 else max(1, len(sents) // 30)
        print(f'# step {step}')
        for i, (p, t) in enumerate(sents):
            if i % step == 0:
                print(f'{i}\tp.{p}\t{t}')


if __name__ == '__main__':
    main()
