#!/usr/bin/env python3
"""Generate static, crawlable grammar lesson pages from the LESSONS data in grammatik.html.
Run from the repo root:  python3 tools/build_grammar.py
Writes grammar/*.html, grammar/grammar.css and regenerates sitemap.xml."""
import json,re,html,os,unicodedata,datetime
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
g=open('grammatik.html',encoding='utf-8').read()
i=g.index('const LESSONS=');j=g.index('\n',i)
L=json.loads(g[i+14:j].rstrip(';'))
gi=g.index('const GROUPS=');gj=g.index('\n',gi)
GROUPS=json.loads(g[gi+13:gj].rstrip(';').replace("'",'"'))
BY={l['id']:l for l in L}
SITE='https://ragnarskatt.com'
TODAY=datetime.date.today().isoformat()
def strip(s):return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s))).strip()
def slug(t):
    t=t.replace('å','a').replace('ä','a').replace('ö','o').replace('Å','a').replace('Ä','a').replace('Ö','o')
    t=unicodedata.normalize('NFKD',t).encode('ascii','ignore').decode().lower()
    t=re.sub(r'[^a-z0-9]+','-',t).strip('-')
    return t[:60].rstrip('-')
SL={};used=set()
for l in L:
    s=slug(l['title']) or l['id']
    if s in used:s=s+'-'+l['id']
    used.add(s);SL[l['id']]=s
def esc(s):return html.escape(s,quote=True)
def trunc(s,n):
    if len(s)<=n:return s
    c=s[:n-1].rsplit(' ',1)[0].rstrip(',;:.-')
    return c+'…'
LV={'A1':'A1 · beginner','A2':'A2 · elementary','B1':'B1 · intermediate','B2':'B2 · upper-intermediate','C1':'C1 · advanced'}
CSS="""/* Page chrome matches the app: tokens and header come from ../polish.css */
*{box-sizing:border-box}body{margin:0;line-height:1.65;font-size:18px}
header,footer{max-width:980px;margin:auto;display:flex;align-items:center;gap:12px 20px}
main{max-width:800px;margin:auto;padding:22px 20px 10px}footer{display:block;padding:22px 20px;margin-top:30px;font-size:14px}
a{color:var(--accent-hover)}.brandlogo{text-decoration:none;color:var(--ink)}
.crumbs{font-size:14px;color:var(--muted);margin:0 0 6px}.crumbs a{color:var(--muted)}
h2{font-size:clamp(24px,3.4vw,30px);line-height:1.2;margin:1.6em 0 .4em}h3{line-height:1.2}
.label{display:inline-block;margin:0 0 2px}
.hook{font-size:20px;background:var(--card);border:1.5px solid var(--line);border-left:6px solid var(--accent);border-radius:var(--r);padding:14px 18px;margin:16px 0;box-shadow:var(--shadow-soft)}
table{border-collapse:collapse;width:100%;margin:10px 0 4px;background:var(--card);font-size:16px}th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}th{background:var(--wash)}
.tablewrap{overflow-x:auto;border-radius:12px}caption{caption-side:top;text-align:left;font-weight:700;padding:6px 0}
.ex{background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:8px 14px;margin:8px 0}.ex b{display:block;font-size:19px}.ex span{color:var(--muted);font-size:16px}
.bad{color:#9a2b1f}.good{color:var(--good)}.mist{background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:10px 14px;margin:10px 0}
.trick{background:var(--gold-soft);border:1.5px solid var(--gold);border-radius:14px;padding:12px 16px;margin:16px 0}
details{background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:8px 14px;margin:8px 0}summary{cursor:pointer;font-weight:700}
.cta{background:var(--bg-warm);border:1.5px solid var(--line);border-radius:var(--r);padding:20px;margin:30px 0;box-shadow:var(--shadow-soft)}
.cta .btn{display:inline-block;text-decoration:none;padding:10px 18px;margin:10px 10px 0 0;border:2px solid var(--ink);border-radius:999px;background:var(--card);color:var(--ink)}
.pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:24px 0}.pn a{background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:10px 14px;text-decoration:none;flex:1 1 220px;color:var(--ink)}
.grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));list-style:none;padding:0}.grid a{display:block;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:10px 14px;text-decoration:none;color:var(--ink);box-shadow:var(--shadow-soft)}.grid a:hover{border-color:var(--accent)}.grid small{display:block;color:var(--muted)}
footer a{color:var(--muted)}@media(max-width:600px){body{font-size:17px}}
"""
open('grammar/grammar.css','w',encoding='utf-8').write(CSS)
HEAD="""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index, follow">
<title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Ragnars skatt"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{url}"><meta property="og:image" content="https://ragnarskatt.com/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../fonts.css"><link rel="stylesheet" href="../polish.css"><link rel="stylesheet" href="grammar.css"><meta name="theme-color" content="#fcfaf8">
<script type="application/ld+json">{ld}</script></head><body>
<header><a class="brandlogo" href="../"><img src="../icon-192.png" alt="" width="38" height="38"><strong>RAGNARS SKATT</strong></a><nav aria-label="Main navigation"><a href="../daily.html">Idag</a><a href="../uppdrag.html">Uppdrag</a><a href="../arena.html">Arena</a><a href="../reader.html">Läsa</a><a href="../ordbank.html">Ord</a><a href="../resurser.html">Resurser</a><a href="./" aria-current="page">Grammatik</a><a href="../learn/">Guider</a></nav></header><main>
"""
FOOT="""</main><footer><p><a href="../">Ragnars skatt</a> (“Ragnar’s treasure”) is a free daily Swedish practice app for families. <a href="./">All grammar lessons</a> · <a href="../daily.html">Start today’s lesson</a> · <a href="../grammatik.html">Interactive grammar school</a></p></footer></body></html>"""
def page(title,desc,url,ld,body):
    return HEAD.format(title=esc(title),desc=esc(desc),url=url,ld=json.dumps(ld,ensure_ascii=False))+body+FOOT
order=[x for grp in GROUPS for x in grp[1] if x in BY]
order+= [l['id'] for l in L if l['id'] not in order]
def card_list(ids):
    return '<ul class="grid">'+''.join('<li><a href="%s.html">%s<small>%s</small></a></li>'%(SL[i],esc(BY[i]['title']),BY[i]['level']) for i in ids)+'</ul>'
urls=[]
for n,id_ in enumerate(order):
    l=BY[id_];s=SL[id_];url=f'{SITE}/grammar/{s}.html'
    shortt=l['title'] if len(l['title'])<=36 else trunc(l['title'],36)
    title=f"{shortt} · Swedish grammar {l['level']}"
    desc=trunc(strip(l['hook']),155)
    b=[f'<p class="crumbs"><a href="../">Home</a> › <a href="./">Grammar lessons</a> › {esc(l["title"])}</p><span class="label">{LV.get(l["level"],l["level"])}</span><h1>{esc(l["title"])}</h1>']
    b.append(f'<p class="hook">{l["hook"]}</p>')
    for st in l['steps']:
        b.append(f'<h2>{esc(st["h"])}</h2><p>{st["t"]}</p>')
    for t in l.get('tables') or []:
        head=''.join(f'<th scope="col">{c}</th>' for c in t['head'])
        rows=''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in t['rows'])
        b.append(f'<div class="tablewrap"><table><caption>{t["caption"]}</caption><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table></div>')
    if l.get('examples'):
        b.append('<h2>Examples</h2>'+''.join(f'<div class="ex"><b lang="sv">{esc(sv)}</b><span>{esc(en)}</span></div>' for sv,en in l['examples']))
    if l.get('mistakes'):
        b.append('<h2>Common mistakes</h2>'+''.join(f'<div class="mist"><p><span class="bad">✗ <i lang="sv">{m["wrong"]}</i></span><br><span class="good">✓ <i lang="sv">{m["right"]}</i></span></p><p>{m["why"]}</p></div>' for m in l['mistakes']))
    if l.get('trick'):b.append(f'<div class="trick"><b>Memory trick:</b> {l["trick"]}</div>')
    if l.get('check'):
        b.append('<h2>Quick check</h2><p>Try each one, then open the answer.</p>'+''.join(f'<details><summary lang="sv">{esc(c["q"])}</summary><p><b lang="sv">{esc(c["a"])}</b> — {c["why"]}</p></details>' for c in l['check']))
    b.append(f'<div class="cta"><b>Practise this, don’t just read it.</b><br>Ragnars skatt is a free daily Swedish practice app for kids and grown-ups: new words, grammar games, listening and speaking in about 10 minutes a day. No account needed.<br><a class="btn primary" href="../daily.html">Start today’s lesson</a><a class="btn" href="../grammatik.html#{id_}">Interactive version of this lesson</a></div>')
    pn=''
    if n>0:p=BY[order[n-1]];pn+=f'<a href="{SL[p["id"]]}.html">← {esc(p["title"])}</a>'
    if n<len(order)-1:q=BY[order[n+1]];pn+=f'<a href="{SL[q["id"]]}.html">{esc(q["title"])} →</a>'
    b.append(f'<nav class="pn" aria-label="Previous and next lesson">{pn}</nav>')
    rel=[x for x in order if BY[x]['level']==l['level'] and x!=id_][:6]
    if rel:b.append(f'<h2>More {l["level"]} grammar</h2>'+card_list(rel))
    ld={"@context":"https://schema.org","@graph":[
        {"@type":"Article","headline":l['title'],"description":desc,"inLanguage":"en","isAccessibleForFree":True,"url":url,"mainEntityOfPage":url,"dateModified":TODAY,"author":{"@type":"Organization","name":"Ragnars skatt","url":SITE+"/"},"publisher":{"@type":"Organization","name":"Ragnars skatt","url":SITE+"/"},"image":SITE+"/og.png","educationalLevel":l['level'],"about":"Swedish grammar","teaches":strip(l['hook'])[:200]},
        {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},{"@type":"ListItem","position":2,"name":"Grammar lessons","item":SITE+"/grammar/"},{"@type":"ListItem","position":3,"name":l['title'],"item":url}]}]}
    open(f'grammar/{s}.html','w',encoding='utf-8').write(page(title,desc,url,ld,'\n'.join(b)))
    urls.append(url)
# index
b=['<p class="crumbs"><a href="../">Home</a> › Grammar lessons</p><h1>Swedish grammar in plain English</h1>',f'<p class="hook">{len(L)} short lessons from A1 to C1. Each one explains the rule with simple words, shows tables and examples, lists the mistakes English speakers make and ends with a quick check. Free, no sign-up.</p>']
for name,ids in GROUPS:
    ids=[x for x in ids if x in BY]
    if ids:b.append(f'<h2>{esc(name)}</h2>'+card_list(ids))
b.append('<div class="cta"><b>Want to practise?</b><br>Everything here comes with games and exercises in the free app.<br><a class="btn primary" href="../daily.html">Start today’s lesson</a><a class="btn" href="../arena.html">Grammar games</a></div>')
ld={"@context":"https://schema.org","@type":"CollectionPage","name":"Swedish grammar in plain English","url":SITE+"/grammar/","inLanguage":"en","isPartOf":{"@type":"WebSite","name":"Ragnars skatt","url":SITE+"/"}}
open('grammar/index.html','w',encoding='utf-8').write(page('Swedish grammar in plain English · 41 free lessons','Free Swedish grammar lessons in plain English, A1 to C1: word order, en/ett, verbs, adjectives, prepositions and more, with examples and quick checks.',SITE+'/grammar/',ld,'\n'.join(b)))
# sitemap
top=['','daily.html','uppdrag.html','arena.html','grammatik.html','ordbank.html','reader.html','resurser.html','klubben.html','kemi.html','app.html','grammar/']
x='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for u in top:x+=f'  <url><loc>{SITE}/{u}</loc><lastmod>{TODAY}</lastmod><priority>{"1.0" if not u else "0.8"}</priority></url>\n'
import glob
for f in sorted(glob.glob('learn/*.html')):
    u=SITE+'/'+('learn/' if f.endswith('index.html') else f)
    x+=f'  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod><priority>0.8</priority></url>\n'
for u in urls:x+=f'  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod><priority>0.7</priority></url>\n'
x+='</urlset>\n'
open('sitemap.xml','w',encoding='utf-8').write(x)
print(len(urls),'lesson pages + index; sitemap',len(top)+len(urls),'urls')
