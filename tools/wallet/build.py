#!/usr/bin/env python3
"""يبني كارتين Apple Wallet لبالميرا (عميل + بروكر) ويعملهم sign.
الاستخدام (مرة واحدة بعد ما يبقى فيه Apple Developer):
  python3 tools/wallet/build.py pass.p12 PASSWORD wwdr.pem
الناتج: wallet/palmeira-client.pkpass و wallet/palmeira-broker.pkpass
بدون شهادة: python3 tools/wallet/build.py --dry  (يبني الملفات من غير توقيع للمراجعة)"""
import json, hashlib, zipfile, subprocess, sys, os, tempfile, re
from PIL import Image, ImageEnhance
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..'))
M = lambda p: os.path.join(ROOT, 'media', p)
BASE = 'https://big-jou.github.io/palmeira-payment/'
CARDS = {
 'client': dict(kind='CLIENT', url=BASE + 'c.html', s2=('بالميرا', 'كل تفاصيل المشروع'), alt='اعمل اسكان وشوف بالميرا كاملة'),
 'broker': dict(kind='BROKER', url=BASE + 'b.html', s2=('المطور', 'المعمرون العرب'), alt='اعمل اسكان وشوف دليل البروكر'),
}

def images(d):
    ic = Image.open(M('icon-192.png')).convert('RGBA')
    for n, s in (('icon.png', 29), ('icon@2x.png', 58), ('icon@3x.png', 87)): ic.resize((s, s), Image.LANCZOS).save(os.path.join(d, n))
    lg = Image.open(M('logo_pal_white.png')).convert('RGBA'); lg = lg.crop(lg.getbbox())
    for n, k in (('logo.png', 1), ('logo@2x.png', 2), ('logo@3x.png', 3)):
        w, h = 160 * k, 50 * k; t = lg.copy(); t.thumbnail((w, h), Image.LANCZOS); t.save(os.path.join(d, n))
    st = Image.open(M('aqua.jpg')).convert('RGB')
    for n, k in (('strip.png', 1), ('strip@2x.png', 2), ('strip@3x.png', 3)):
        W, H = 375 * k, 123 * k; sc = max(W / st.width, H / st.height)
        t = st.resize((round(st.width * sc), round(st.height * sc)), Image.LANCZOS)
        x, y = (t.width - W) // 2, (t.height - H) // 2; t = t.crop((x, y, x + W, y + H))
        ImageEnhance.Brightness(t).enhance(.62).save(os.path.join(d, n))

def pass_json(key, c, ptid, team):
    return {
     'formatVersion': 1, 'passTypeIdentifier': ptid, 'teamIdentifier': team,
     'serialNumber': 'palmeira-' + key, 'organizationName': 'Palmeira Residence',
     'description': 'Palmeira Residence – ' + c['kind'].title(), 'logoText': '',
     'backgroundColor': 'rgb(11,74,66)', 'foregroundColor': 'rgb(255,255,255)', 'labelColor': 'rgb(231,207,150)',
     'storeCard': {
      'headerFields': [{'key': 'type', 'label': 'MEMBER', 'value': c['kind']}],
      'primaryFields': [{'key': 'p', 'label': 'NEW ALAMEIN', 'value': 'Palmeira Residence'}],
      'secondaryFields': [{'key': 's', 'label': c['s2'][0], 'value': c['s2'][1]}],
      'backFields': [{'key': 'link', 'label': 'اللينك', 'value': c['url']},
                     {'key': 'call', 'label': 'للحجز والاستفسار', 'value': '01000923809'}]},
     'barcodes': [{'format': 'PKBarcodeFormatQR', 'message': c['url'], 'messageEncoding': 'iso-8859-1', 'altText': c['alt']}],
     'barcode': {'format': 'PKBarcodeFormatQR', 'message': c['url'], 'messageEncoding': 'iso-8859-1', 'altText': c['alt']},
    }

def main():
    dry = '--dry' in sys.argv; out = os.path.join(ROOT, 'wallet')
    if not dry:
        p12, pw, wwdr = sys.argv[1:4]; tmp = tempfile.mkdtemp()
        cert, keyf = os.path.join(tmp, 'c.pem'), os.path.join(tmp, 'k.pem')
        subprocess.run(['openssl', 'pkcs12', '-in', p12, '-clcerts', '-nokeys', '-out', cert, '-passin', 'pass:' + pw, '-legacy'], check=True)
        subprocess.run(['openssl', 'pkcs12', '-in', p12, '-nocerts', '-nodes', '-out', keyf, '-passin', 'pass:' + pw, '-legacy'], check=True)
        subj = subprocess.run(['openssl', 'x509', '-in', cert, '-noout', '-subject', '-nameopt', 'RFC2253'], capture_output=True, text=True).stdout
        ptid = re.search(r'UID=([^,\n]+)', subj).group(1); team = re.search(r'OU=([^,\n]+)', subj).group(1)
    else: ptid, team = 'pass.com.palmeira.card', 'TEAMID0000'
    for key, c in CARDS.items():
        d = tempfile.mkdtemp(); images(d)
        json.dump(pass_json(key, c, ptid, team), open(os.path.join(d, 'pass.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        man = {f: hashlib.sha1(open(os.path.join(d, f), 'rb').read()).hexdigest() for f in sorted(os.listdir(d))}
        json.dump(man, open(os.path.join(d, 'manifest.json'), 'w'))
        if not dry:
            subprocess.run(['openssl', 'smime', '-binary', '-sign', '-certfile', wwdr, '-signer', cert, '-inkey', keyf,
                            '-in', os.path.join(d, 'manifest.json'), '-out', os.path.join(d, 'signature'), '-outform', 'DER'], check=True)
        dst = os.path.join(out, 'palmeira-%s%s.pkpass' % (key, '-unsigned' if dry else ''))
        with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
            for f in sorted(os.listdir(d)): z.write(os.path.join(d, f), f)
        print('✔', dst)
main()
