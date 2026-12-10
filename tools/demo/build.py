#!/usr/bin/env python3
"""Build the JORA demo from the Palmeira app: fake project name, blurred imagery, scaled prices,
no server, no real data. Usage: python3 build.py SRC OUT"""
import sys, os, re, json, shutil, base64, random, hashlib, glob
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
GEN = os.path.join(HERE, 'gen')

# ---------- 1. copy what the app needs ----------
keep_files = ['index.html', 'p.html', 'b.html', 'sw.js', 'manifest.webmanifest', 'version.txt']
keep_dirs = ['js', 'vendor', 'data', 'media', 'renders']
for d in os.listdir(OUT) if os.path.isdir(OUT) else []:
    if d in ('.git',):
        continue
    p = os.path.join(OUT, d)
    shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
os.makedirs(OUT, exist_ok=True)
for f in keep_files:
    shutil.copy2(os.path.join(SRC, f), os.path.join(OUT, f))
for d in keep_dirs:
    shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d))

# drop things that must never ship in the demo
for pat in ['media/*.mp4', 'media/form_judges.jpg', 'data/benc.*.js', 'data/ry.*.js', 'data/acct.*.js']:
    for f in glob.glob(os.path.join(OUT, pat)):
        os.remove(f)

# ---------- 2. images: blur every project photo / render / plan ----------
skip = re.compile(r'(icon-|apple-touch|logo_)', re.I)
n_img = 0
for f in glob.glob(os.path.join(OUT, 'media', '**', '*'), recursive=True) + glob.glob(os.path.join(OUT, 'renders', '**', '*'), recursive=True):
    if not os.path.isfile(f) or skip.search(os.path.basename(f)):
        continue
    ext = f.lower().rsplit('.', 1)[-1]
    if ext not in ('jpg', 'jpeg', 'png', 'webp'):
        continue
    try:
        im = Image.open(f)
        mode = im.mode
        im = im.convert('RGBA' if 'A' in mode else 'RGB')
        r = max(10, int(max(im.size) / 60))
        im = im.filter(ImageFilter.GaussianBlur(r))
        if ext in ('jpg', 'jpeg'):
            im.convert('RGB').save(f, quality=70, optimize=True)
        else:
            im.save(f)
        n_img += 1
    except Exception as e:
        print('skip image', f, e)
for f in os.listdir(GEN):
    shutil.copy2(os.path.join(GEN, f), os.path.join(OUT, 'media', f))
print('blurred images:', n_img)

# ---------- 3. logos inside data/logos.*.js ----------
lg = glob.glob(os.path.join(OUT, 'data', 'logos.*.js'))[0]
s = open(lg, encoding='utf-8').read()
def b64(p):
    return 'data:image/png;base64,' + base64.b64encode(open(os.path.join(GEN, p), 'rb').read()).decode()
s = re.sub(r"LOGO_PAL\s*=\s*'data:[^']*'", "LOGO_PAL='" + b64('logo_pal_green.png') + "'", s)
s = re.sub(r"LOGO_MO\s*=\s*'data:[^']*'", "LOGO_MO='" + b64('logo_ma_green.png') + "'", s)
open(lg, 'w', encoding='utf-8').write(s)

# encrypted real data -> empty stubs (same file names the pages load)
def stub_for(src_pat, body):
    for f in glob.glob(os.path.join(SRC, 'data', src_pat)):
        open(os.path.join(OUT, 'data', os.path.basename(f)), 'w').write(body)
stub_for('benc.*.js', 'window.__BENC=null;')
stub_for('ry.*.js', "window.__RY={s:'demo',it:1,T:{}};")
stub_for('acct.*.js', 'window.__ACCT=null;')

# ---------- 4. unit data: same buildings, different prices & statuses ----------
core = os.path.join(OUT, 'js', 'core.js')
s = open(core, encoding='utf-8').read()
i = s.index('const DATA=') + len('const DATA=')
d = 0
for j in range(i, len(s)):
    if s[j] == '[':
        d += 1
    elif s[j] == ']':
        d -= 1
        if d == 0:
            break
arr = json.loads(s[i:j + 1])
rnd = random.Random(20261210)
F = 0.86
r500 = lambda x: int(round(x * F / 500.0)) * 500
for a in arr:
    a[7] = r500(a[7]); a[9] = r500(a[9]) if a[9] else 0; a[11] = r500(a[11]) if a[11] else 0
    a[12] = int(round(a[6] * a[7] + a[8] * a[9] + a[10] * a[11]))
    a[1] = rnd.choices(['Available', 'Hold', 'Sold'], [0.5, 0.25, 0.25])[0]
s = s[:i] + json.dumps(arr, ensure_ascii=False, separators=(',', ':')) + s[j + 1:]
open(core, 'w', encoding='utf-8').write(s)

# ---------- 5. text: names, places, server, people ----------
REP = [
    (r"const API_BAKED='[^']*'", "const API_BAKED=''"), (r"LIVE_ID='[^']*'", "LIVE_ID='demo'"),
    (r"https://script\.google\.com/macros/s/[A-Za-z0-9_\-]+/exec", ""),
    (r"Palmeira Residence Alamein", "Demo Residence"), (r"PALMEIRA RESIDENCE", "DEMO RESIDENCE"),
    (r"Palmeira Residence", "Demo Residence"), (r"PALMEIRA", "DEMO"), (r"Palmeira", "Demo Residence"), (r"Palmiera", "Demo Residence"), (r"palmeira", "demo"),
    (r"بالميرا ريزيدنس", "ديمو ريزيدنس"), (r"بالميرة", "ديمو ريزيدنس"), (r"بالميرا", "ديمو ريزيدنس"),
    (r"المعمرون العرب", "ديمو للتطوير العقاري"), (r"المعمرون", "ديمو"),
    (r"AL[-\s]?MOAMERON AL[-\s]?ARAB(?: S\.A\.E)?", "DEMO DEVELOPMENTS"), (r"ALMOAMERON ALARAB GROUP", "DEMO DEVELOPMENTS"),
    (r"Al[-\s]?Moameron Al[-\s]?Arab", "Demo Developments"), (r"MOAMERON", "DEMO"), (r"Moameron", "Demo"),
    (r"العلمين الجديدة", "المدينة الجديدة"), (r"العلمين", "الساحل"),
    (r"New Alamein", "New City"), (r"El[-\s]Alamein", "North Coast"), (r"Alamein", "Coast"),
    (r"الأكاديمية العربية للعلوم والتكنولوجيا", "الجامعة"), (r"الأكاديمية العربية", "الجامعة"), (r"الأكاديمية", "الجامعة"),
    (r"المدينة التراثية", "المنطقة التجارية"), (r"الحي اللاتيني", "الحي السكني"), (r"الأبراج الشاطئية", "الأبراج"),
    (r"محور C4", "الطريق الرئيسي"), (r"\bC4\b", "الرئيسي"),
    (r"سانتوريني", "الشريك"), (r"سموحة", "الشريك"),
    (r"يوسف", "الإدارة"), (r"01044425321", "01000000000"),
    (r"big-jou\.github\.io/palmeira-payment", "big-jou.github.io/jora-demo"),
    (r"yousefalaa[^\s'\"<]*", "demo@example.com"),
]
TXT = [os.path.join(OUT, f) for f in ('index.html', 'p.html', 'b.html', 'manifest.webmanifest', 'sw.js')] + glob.glob(os.path.join(OUT, 'js', '*.js'))
shutil.copy2(os.path.join(HERE, 'bkdata.demo.js'), os.path.join(OUT, 'js', 'bkdata.js'))
for f in TXT:
    s = open(f, encoding='utf-8').read()
    for a, b in REP:
        s = re.sub(a, b, s)
    open(f, 'w', encoding='utf-8').write(s)

# ---------- 6. demo behaviour patches ----------
def patch(fn, a, b, count=1):
    p = os.path.join(OUT, fn)
    s = open(p, encoding='utf-8').read()
    assert s.count(a) >= 1, (fn, a[:60])
    s = s.replace(a, b, count)
    open(p, 'w', encoding='utf-8').write(s)

patch('index.html', '<h1>Payment Plan</h1>', '<h1>Proposal</h1>')
patch('index.html', '<title>Demo Residence – Payment Plan', '<title>Proposal – Demo Residence')
patch('js/core.js', "if(SES)delete SES.vf", "if(SES&&!window.DEMO)delete SES.vf")
patch('js/jai.js', "function aiPost(body){", "function aiPost(body){if(window.DEMO)return demoAI(body);")
patch('js/jai.js', "const ready=()=>{", "const ready=()=>{if(window.DEMO)return true;")
patch('js/core.js', "async function liveSync(manual){", "async function liveSync(manual){if(window.DEMO)return;")
patch('index.html', "if(localStorage.getItem(K)===WN.id)return", "if(window.DEMO||localStorage.getItem(K)===WN.id)return")
patch('js/lnk.js', "function toast(r){", "window.lkToast=r=>toast(r);function toast(r){")
shutil.copy2(os.path.join(HERE, 'demo.js'), os.path.join(OUT, 'js', 'demo.js'))
for f in ('index.html', 'p.html', 'b.html'):
    patch(f, '<head>', '<head>\n<script src="js/demo.js"></script>')
# 3D video section out of the links
patch('b.html', "h+=sec('v3d',", "if(0)h+=sec('v3d',")
s = open(os.path.join(OUT, 'p.html'), encoding='utf-8').read()
s = re.sub(r" h2\+='<h2>🎬[^\n]*\n", "\n", s)
open(os.path.join(OUT, 'p.html'), 'w', encoding='utf-8').write(s)

# ---------- 7. leak check ----------
bad = re.compile(r"1ggym9z|بالميرا|Palmeira|PALMEIRA|المعمرون|Moameron|MOAMERON|العلمين|Alamein|سانتوريني|سموحة|01044425321|script\.google\.com/macros|AKfycb")
hits = []
for f in TXT + glob.glob(os.path.join(OUT, 'data', '*.js')):
    for m in bad.finditer(open(f, encoding='utf-8').read()):
        hits.append((os.path.relpath(f, OUT), m.group(0)))
print('leaks:', len(hits), hits[:10])
