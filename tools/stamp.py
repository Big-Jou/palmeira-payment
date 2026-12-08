#!/usr/bin/env python3
"""يحدّث بصمة ملفات js/ في index.html (?h=...) بعد أي تعديل فيها.
شغّله قبل كل نشر:  python3 tools/stamp.py"""
import hashlib,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
def rep(m):
    f=m.group(1);h=hashlib.sha256(open(f,'rb').read()).hexdigest()[:8]
    return f'<script src="{f}?h={h}"></script>'
for page in ['index.html','b.html','p.html']:
    if not os.path.exists(page): continue
    s=open(page,encoding='utf-8').read()
    n=re.sub(r'<script src="(js/[\w.-]+\.js)(?:\?h=\w+)?"></script>',rep,s)
    if n!=s: open(page,'w',encoding='utf-8').write(n)
    print(page,'stamped',len(re.findall(r'src="js/',n)),'files')
