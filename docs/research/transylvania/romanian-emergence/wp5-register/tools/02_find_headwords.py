import re,unicodedata,csv,json
def norm(s):
    s=unicodedata.normalize("NFD",s); s=re.sub("[́̀]","",s); s=unicodedata.normalize("NFC",s)
    return s.replace("ş","ș").replace("ţ","ț").lower()
CH={"ă":"ă","â":"[âî]","î":"[âî]","ș":"[șs]","ț":"[țt]"}
lem=[x.strip() for x in open("/tmp/wp5/lemmas.txt",encoding="utf-8") if x.strip()]
res={}
for key,f,lo,hi in [("R-BRA","/tmp/txt/bra.txt",25,135),("R-PAL","/tmp/txt/pal.txt",230,1060)]:
    P=[norm(p) for p in open(f,encoding="utf-8").read().split("\f")]
    for l in lem:
        b="".join(CH.get(c,re.escape(c)) for c in l)
        pat=re.compile(rf"^\s*[?*]?{b}(?:\([a-z]+\))?(?:,\s*(?:s\.|pl\.|adj|vb|ar\.)|\s+(?:s\.\s?[mfn]|adj\.|vb\.|‘|„|,,)|,\s*[a-zăâîșț\-]+\s+s\.)")
        hits=[]
        for p in range(lo,hi+1):
            for line in re.split(r"\n", P[p-1]):
                for col in re.split(r"\s{5,}", line):
                    if pat.match(col): hits.append((p," ".join(col.split()[:10])))
        res[(key,l)]=hits
        print(key,l,[h[0] for h in hits][:4], "|", hits[0][1][:60] if hits else "")
json.dump({f"{k[0]}|{k[1]}":v for k,v in res.items()},open("/tmp/wp5/heads.json","w"),ensure_ascii=False)
