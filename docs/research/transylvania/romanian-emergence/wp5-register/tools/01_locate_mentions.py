import re, unicodedata, csv
SRC = {"R-RUS81":"/tmp/txt/rus81.txt","R-BRA":"/tmp/txt/bra.txt","R-PAL":"/tmp/txt/pal.txt",
       "R-UNG":"/tmp/txt/ung.txt","R-BOE":"/tmp/txt/boe.txt"}
LEMMAS=[l.strip() for l in open("/tmp/wp5/lemmas.txt",encoding="utf-8") if l.strip()]
def norm(s):
    s=unicodedata.normalize("NFD",s); s=re.sub("[́̀̋́]","",s); s=unicodedata.normalize("NFC",s)
    return s.replace("ş","ș").replace("ţ","ț").replace("Ş","ș").replace("Ţ","ț").lower()
CH={"ă":"(?:ă|a|d|ci|á)","â":"[âîi]","î":"[âîi]","ș":"[șs]","ț":"[țt]","i":"[iî]"}
W="a-zăâîșț"
INFL="(?:ul|ului|a|ei|e|i|ii|le|lor|uri|urile|ua|ii)?"
def body(l): return "".join(CH.get(c,re.escape(c)) for c in l)
def rx_any(l): return re.compile(rf"(?<![{W}]){body(l)}{INFL}(?![{W}])")
def rx_head(l): return re.compile(rf"^\s*[?*●♦•]*\s*{body(l)}(?:\s*[,(;:.]|\s+(?:s\.|adj|vb|pl\.|‘|'|„|\"|,,|ar\.|reg\.|înv|dial))")
SPLIT=re.compile(r"\s{5,}")
rows=[]
for rid,path in SRC.items():
    pages=norm(open(path,encoding="utf-8").read()).split("\f")
    for lem in LEMMAS:
        ra,rh=rx_any(norm(lem)),rx_head(norm(lem)); men=set(); heads=[]
        for i,p in enumerate(pages,1):
            for line in p.split("\n"):
                for col in SPLIT.split(line):
                    if ra.search(col): men.add(i)
                    if rh.match(col): heads.append((i," ".join(col.split()[:12])))
        rows.append(dict(rater_id=rid,lemma=lem,mention_pdf_pages=";".join(map(str,sorted(men))),
            entry_pdf_pages=";".join(sorted({str(h[0]) for h in heads},key=int)),
            entry_line=heads[0][1] if heads else ""))
with open("/tmp/wp5/locator_raw.csv","w",newline="",encoding="utf-8") as f:
    w=csv.DictWriter(f,fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
