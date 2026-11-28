import re, csv, json, unicodedata, os, urllib.parse
from collections import Counter
OUT="/mnt/user-data/outputs/wp5-substrate-register"
os.makedirs(OUT+"/data",exist_ok=True)
def norm(s):
    s=unicodedata.normalize("NFD",s); s=re.sub("[́̀]","",s); s=unicodedata.normalize("NFC",s)
    return s.replace("ş","ș").replace("ţ","ț").lower()
W="a-zăâîșț"
CH={"ă":"(?:ă|a|d|ci|ii)","â":"[âîi]","î":"[âîi]","ș":"[șs§]","ț":"[țt]","i":"[iî]"}
def rx(l): return re.compile(rf"(?<![{W}]){''.join(CH.get(c,re.escape(c)) for c in l)}(?:ul|ului|a|ei|e|i|ii|le|lor|uri|ua)?(?![{W}])")
CANDS="abur baci baltă balaur barză brad brânză brâu buză căciulă cătun ceafă copil gard grumaz gușă mal mazăre mânz mugure murg năpârcă pârâu rânză sâmbure strugure șopârlă țap urdă vatră viezure zgardă".split()
CTRL="apă pâine frate biserică iubi nevastă prieten oraș".split()
LEM=CANDS+CTRL
HEADS=json.load(open("/tmp/wp5/heads.json",encoding="utf-8"))
raw={(r["rater_id"],r["lemma"]):r for r in csv.DictReader(open("/tmp/wp5/locator_raw.csv",encoding="utf-8"))}
rus=[norm(p) for p in open("/tmp/txt/rus81.txt",encoding="utf-8").read().split("\f")]
def densest(pages, lemma, lo, hi):
    r=rx(norm(lemma)); c=Counter()
    for p in range(lo,hi+1): c[p]=len(r.findall(pages[p-1]))
    if not c or max(c.values())<3: return None
    best=max(c,key=lambda p:c[p]+c.get(p+1,0))
    span=[p for p in (best-1,best,best+1,best+2) if c.get(p,0)>=2]
    return (min(span),max(span), c[best])
def first_in(pages_str, lo, hi):
    ps=[int(x) for x in pages_str.split(";") if x and lo<=int(x)<=hi]
    return ps[0] if ps else None
lemma_rows=[]; verdict_rows=[]
for i,l in enumerate(LEM,1):
    lid=f"L{i:03d}"
    lemma_rows.append(dict(lemma_id=lid,form=l,in_pilot="TRUE",is_control="TRUE" if l in CTRL else "FALSE",
        variety_forms="",alb_cognate="",alb_ref="",semantic_field="",first_attestation="",notes=""))
    for rid in ["R-RUS81","R-BRA","R-CIO","R-PAL","R-UNG"]:
        hint=src=""; seen=""
        if rid=="R-BRA":
            hs=[h for h in HEADS.get(f"R-BRA|{l}",[]) if h[0]>=28]; p=hs[0][0] if hs else None
            seen=raw[(rid,l)]["mention_pdf_pages"]
            if p: hint=f"p. {p} (entry: {hs[0][1][:45]})"; src="own search, entry line; printed page = PDF page"
            else: hint="no entry line found: check by hand"; src="own search"
        elif rid=="R-RUS81":
            d=densest(rus,l,236,430); seen=raw[(rid,l)]["mention_pdf_pages"]
            if d: hint=f"pp. {d[0]+1}–{d[1]+1}"; src="own search, densest mentions in the lexical section (OCR is poor); printed = PDF + 1"
            else: hint="no dense cluster in the lexical section"; src="own search"
        elif rid=="R-PAL":
            hs=[h for h in HEADS.get(f"R-PAL|{l}",[]) if h[0]>=335]; p=hs[0][0] if hs else None; seen=raw[(rid,l)]["mention_pdf_pages"]
            if p: hint=f"s.v. {l}, PDF p. {p}"; src="own search, entry line; book PDF has no printed page numbers in its text"
            else: hint="no entry line found: check by hand"; src="own search"
        elif rid=="R-UNG":
            ps=raw[(rid,l)]["entry_pdf_pages"] or raw[(rid,l)]["mention_pdf_pages"]; seen=raw[(rid,l)]["mention_pdf_pages"]
            if ps: hint="p. "+", ".join(str(int(x)+348) for x in ps.split(";")); src="own search; printed = PDF + 348"
            else: hint="not mentioned"; src="own search"
        elif rid=="R-CIO":
            hint="dexonline DER s.v. "+l; src="https://dexonline.ro/definitie/"+urllib.parse.quote(l)
        verdict_rows.append(dict(verdict_id=f"V-{lid}-{rid}",lemma_id=lid,rater_id=rid,primary="",alternatives="",hedge="",
            locator="",locator_status="pending",verified_by="",verified_on="",consulted_copy="",coder="",notes="",
            locator_hint=hint,hint_source=src,pdf_pages_mentioned=seen))
def w(name,rows,fields=None):
    with open(f"{OUT}/data/{name}","w",newline="",encoding="utf-8") as f:
        wr=csv.DictWriter(f,fieldnames=fields or list(rows[0].keys())); wr.writeheader(); wr.writerows(rows)
w("lemma.csv",lemma_rows); w("verdict.csv",verdict_rows)
raters=[
 ("R-RUS81","I. I. Russu","Etnogeneza românilor","1981","Ed. Științifică și Enciclopedică","TRUE","FALSE"),
 ("R-BRA","Grigore Brâncuș","Vocabularul autohton al limbii române","1983","Ed. Științifică și Enciclopedică","TRUE","FALSE"),
 ("R-CIO","Alexandru Ciorănescu","Dicționarul etimologic român (DER)","1958–1966","Universidad de La Laguna, Tenerife; consulted via dexonline","TRUE","FALSE"),
 ("R-PAL","Sorin Paliga","An Etymological Dictionary of the Romanian Language","2024","Peter Lang","TRUE","FALSE"),
 ("R-UNG","Dan Ungureanu","Cît din substratul lexical al limbii române e dacic?","2019","Analele Banatului S.N. XXVII, 349–362","TRUE","FALSE"),
 ("R-RUS70","I. I. Russu","Elemente autohtone în limba română","1970","Ed. Academiei RSR","FALSE","FALSE"),
 ("R-POG","C. Poghirc","Istoria limbii române II (substrate chapter)","1969","Ed. Academiei RSR","FALSE","FALSE"),
 ("R-BOE","Pârvu Boerescu","Elementele de substrat (autohtone) ale limbii române. Compendiu","2018","Ed. Academiei Române","FALSE","TRUE"),
 ("R-VIN","Mihai Vinereanu","Dicționar etimologic al limbii române","2008","to confirm","FALSE","FALSE"),
 ("R-PHI","Alexandru Philippide","Originea românilor II","1928","Iași","FALSE","FALSE"),
]
w("rater.csv",[dict(rater_id=a,author=b,title=c,year=d,edition=e,in_pilot=f,is_meta_source=g,school="",bibliography_id="") for a,b,c,d,e,f,g in raters])
w("genealogy.csv",[],["rater_id","cites_rater_id","lemma_id","locator","notes"])
w("coder_check.csv",[],["verdict_id","second_coder","second_primary","second_hedge","adjudicated_primary","adjudicated_hedge","notes"])
print("ok", len(lemma_rows), len(verdict_rows))
