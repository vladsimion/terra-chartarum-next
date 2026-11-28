import re,csv,glob,unicodedata
pages={int(re.search(r"p(\d+)\.txt",f).group(1)):open(f,encoding="utf-8").read() for f in glob.glob("/tmp/orel/p*.txt")}
CH={"ă":"(?:ă|a|d|ä|á|à|â|ci)","â":"[âîiíì]","î":"[âîiíì]","ș":"[șşsś]","ț":"[țţt]","i":"[iîí]","u":"[uü]"}
CANDS="abur baci baltă balaur barză brad brânză brâu buză căciulă cătun ceafă copil gard grumaz gușă mal mazăre mânz mugure murg năpârcă pârâu rânză sâmbure strugure șopârlă țap urdă vatră viezure zgardă".split()
HEAD=re.compile(r"^([a-zëçé][a-zëçéáà\-]{1,20})(?:\s+(?:m|f|n|adj|adv|aor\.|pl\.|conj|prep)\b|,)")
def printed(t):
    m=re.match(r"\s*(\d{1,3})\s+[A-ZËÇ]", t) or re.search(r"[A-ZËÇ]\s+(\d{1,3})\s*$", t.split("\n")[0])
    return m.group(1) if m else ""
rows=[]
for l in CANDS:
    body="".join(CH.get(c,re.escape(c)) for c in l)
    r=re.compile(rf"\bRum(?:\.|anian)?\s+{body}(?:[a-zăâîșț]{{0,3}})?(?![a-z])")
    hits=[]
    for p in sorted(pages):
        lines=pages[p].split("\n")
        for i,line in enumerate(lines):
            if r.search(line):
                head=""
                for j in range(i,-1,-1):
                    m=HEAD.match(lines[j].strip())
                    if m: head=m.group(1); break
                hits.append((p,printed(pages[p]),head," ".join(line.split())[:90]))
    rows.append(dict(form=l,orel_hits=len(hits),
        orel_hint="; ".join(f"s.v. {h[2] or '?'} (p. {h[1] or '?'}, PDF {h[0]})" for h in hits[:4]),
        first_line=hits[0][3] if hits else ""))
    print(l,"|",rows[-1]["orel_hint"][:110])
csv.DictWriter(open("/tmp/wp5/orel_hits.csv","w",newline="",encoding="utf-8"),fieldnames=rows[0].keys()).writerows([{}]*0)
with open("/tmp/wp5/orel_hits.csv","w",newline="",encoding="utf-8") as f:
    w=csv.DictWriter(f,fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
