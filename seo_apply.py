# -*- coding: utf-8 -*-
"""Per-size SEO: title, meta description, og/twitter and the opening line."""
import re, json, glob, os, sys

DEMAND = {"165/60R14": 1, "165/70R13": 1, "175/65R14": 1, "175/70R13": 2, "175/70R14": 1, "185/55R15": 1, "185/60R13": 1, "185/60R14": 3, "185/60R15": 1, "185/65R14": 2, "185/65R15": 2, "185/70R13": 1, "185/70R14": 2, "195/50R15": 1, "195/55R15": 2, "195/55R16": 2, "195/60R15": 2, "195/60R16": 2, "195/65R15": 2, "205/45R16": 1, "205/55R16": 3, "205/55R17": 2, "205/60R16": 2, "205/65R15": 2, "205/70R15": 1, "215/45R17": 2, "215/50R17": 2, "215/55R16": 1, "215/55R17": 1, "215/55R18": 1, "215/60R16": 1, "215/60R17": 2, "215/65R16": 1, "215/65R17": 1, "215/70R15": 1, "215/70R16": 2, "225/45R17": 3, "225/45R18": 2, "225/45R19": 2, "225/50R17": 2, "225/55R18": 2, "225/60R17": 2, "225/65R17": 1, "235/45R18": 1, "235/50R18": 1, "235/50R19": 2, "235/55R18": 1, "235/55R19": 1, "235/60R16": 1, "245/45R18": 1, "255/45R19": 1}
PRIO = ['ميشلان','بريدجستون','هانكوك','كونتيننتال','جوديير','بيريللي','كومهو','دونلوب',
        'يوكوهاما','فايرستون','لاسا','سيلون','لينج لونج','ماكسيس','نانكانج']

def brands_for(key, BR, n=3):
    lst = list(BR.get(key) or [])
    head = [b for b in PRIO if b in lst]
    rest = [b for b in lst if b not in head]
    return (head + rest)[:n]

def esc(x):
    return x.replace('&','&amp;').replace('"','&quot;').replace('<','&lt;')

def main(root):
    src = open(os.path.join(root,'sizedata.js'), encoding='utf-8').read()
    BR = json.loads(re.search(r'window\.TYRE_SIZE_BRANDS *= *(\{.*?\});', src, re.S).group(1))
    changed = 0
    for path in sorted(glob.glob(os.path.join(root,'size-*.html'))):
        f = os.path.basename(path)
        h = open(path, encoding='utf-8').read()
        v = f.split('-')[1]
        h1 = re.search(r'<h1 class="szh1">(.*?)</h1>', h, re.S)
        sz = re.search(r'<span class="sz" dir="ltr">([^<]+)</span>', h1.group(1)) if h1 else None
        S = sz.group(1) if sz else ''
        inch = re.search(r'<span>الجنط</span><b>([^<]+)</b>', h)
        rim = inch.group(1).replace(' بوصة','') if inch else ''
        lead = None
        if v == 'passenger':
            m = re.match(r'(\d+)/(\d+)R(\d+)', S)
            if not m:
                title = 'كاوتش %s | سعر على واتساب | كاوتش مصر' % S
                desc = 'كاوتش ملاكي وأوف رود %s (جنط %s). السعر على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % (S, rim)
                lead = ('مقاس %s جنط %s، من مقاسات الأوف رود والـ4x4. ابعت المقاس والعدد على واتساب '
                        'ونقولك السعر والتوفر والماركات المتاحة.' % (S, rim))
            else:
                w, hh, rm = m.groups()
                Sd = '%s/%s R%s' % (w, hh, rm); alt = '%s %s' % (w, hh)
                b = brands_for(S, BR); d = DEMAND.get(S, 0)
                if d >= 1 and len(b) >= 2:
                    title = 'سعر كاوتش %s جنط %s | %s و%s | كاوتش مصر' % (Sd, rm, b[0], b[1])
                    if len(title) > 68: title = 'سعر كاوتش %s | %s و%s | كاوتش مصر' % (Sd, b[0], b[1])
                elif len(b) >= 2:
                    title = 'كاوتش %s جنط %s | %s و%s | كاوتش مصر' % (Sd, rm, b[0], b[1])
                    if len(title) > 66: title = 'كاوتش %s | %s و%s | كاوتش مصر' % (Sd, b[0], b[1])
                else:
                    title = 'كاوتش %s جنط %s | سعر على واتساب | كاوتش مصر' % (Sd, rm)
                old = re.search(r'<meta name="description" content="([^"]*)"', h).group(1)
                fit = re.search(r'وبيتركب على ([^.]+)\.', old)
                intro = 'مقاس %s جنط %s من %s' % (Sd, rm, 'أكتر مقاسات الملاكي اللي بتتسأل في مصر' if d >= 1
                                                   else 'مقاسات الملاكي المتداولة في السوق المصري')
                if fit: intro += '، وبيتركب على %s' % fit.group(1)
                intro += '.'
                if len(b) >= 3:
                    lead = intro + ' متوفر عندنا من %s و%s و%s، وابعت المقاس والعدد على واتساب ونقولك السعر والتوفر.' % (b[0], b[1], b[2])
                else:
                    lead = intro + ' ابعت المقاس والعدد على واتساب ونقولك السعر والتوفر والماركات المتاحة.'
                if len(b) >= 2:
                    desc = 'كاوتش ملاكي %s، مقاس %s جنط %s. متوفر من %s و%s. السعر على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % (Sd, alt, rm, b[0], b[1])
                else:
                    desc = 'كاوتش ملاكي %s، مقاس %s جنط %s. السعر على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % (Sd, alt, rm)
                if fit:
                    desc = 'كاوتش ملاكي %s، مقاس %s جنط %s، وبيتركب على %s. السعر على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % (Sd, alt, rm, fit.group(1))
        elif v == 'truck':
            title = 'كاوتش نقل %s | سعر على واتساب | كاوتش مصر' % S
            desc = 'كاوتش نقل %s. مقاسات النقل والنصف نقل بتتطلب على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % S
            lead = 'مقاس كاوتش نقل %s. ابعت المقاس والعدد على واتساب ونقولك السعر والمتاح، والتوصيل لكل محافظات مصر.' % S
        elif v == 'moto':
            title = 'كاوتش موتوسيكل واسكوتر %s | سعر على واتساب | كاوتش مصر' % S
            desc = 'كاوتش موتوسيكل واسكوتر %s. السعر والتوفر على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % S
            lead = 'مقاس كاوتش موتوسيكل/اسكوتر %s. ابعت المقاس والعدد على واتساب ونقولك السعر والمتاح.' % S
        elif v == 'forklift':
            title = 'كاوتش كلارك ولودر %s | سعر على واتساب | كاوتش مصر' % S
            desc = 'كاوتش كلارك ولودر ومعدات %s. الطلب على واتساب، والتوصيل لكل محافظات مصر. كاوتش مصر.' % S
            lead = 'مقاس كاوتش كلارك/لودر %s. ابعت المقاس والعدد على واتساب ونقولك السعر والمتاح.' % S
        else:
            title = 'كاوتش جرار زراعي %s | سعر على واتساب | كاوتش مصر' % S
            desc = 'كاوتش جرارات ومعدات زراعية %s. المقاس بالبوصة زي ما هو مكتوب على الكاوتش، والسعر على واتساب والتوصيل لكل المحافظات. كاوتش مصر.' % S
        new = re.sub(r'<title>.*?</title>', '<title>%s</title>' % esc(title), h, count=1, flags=re.S)
        new = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % esc(desc), new, count=1)
        new = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + esc(title) + m.group(2), new, count=1)
        new = re.sub(r'(<meta property="og:description" content=")[^"]*(")', lambda m: m.group(1) + esc(desc) + m.group(2), new, count=1)
        new = re.sub(r'(<meta name="twitter:title" content=")[^"]*(")', lambda m: m.group(1) + esc(title) + m.group(2), new, count=1)
        new = re.sub(r'(<meta name="twitter:description" content=")[^"]*(")', lambda m: m.group(1) + esc(desc) + m.group(2), new, count=1)
        if lead:
            new = re.sub(r'<p class="szline">[^<]*</p>', '<p class="szline">%s</p>' % lead, new, count=1)
        if new != h:
            open(path, 'w', encoding='utf-8').write(new); changed += 1
    # sitemap lastmod for size pages
    sp = os.path.join(root, 'sitemap.xml')
    sm = open(sp, encoding='utf-8').read()
    sm2 = re.sub(r'(<loc>https://kaotchmasr\.com/size-[^<]+</loc><lastmod>)[^<]+(</lastmod>)', r'\g<1>2026-12-22\g<2>', sm)
    have = set(re.findall(r'<loc>https://kaotchmasr\.com/(size-[^<]+)</loc>', sm2))
    add = sorted(set(os.path.basename(p) for p in glob.glob(os.path.join(root,'size-*.html'))) - have)
    if add:
        rows = ''.join('  <url><loc>https://kaotchmasr.com/%s</loc><lastmod>2026-12-22</lastmod><priority>0.6</priority></url>\n' % f for f in add)
        sm2 = sm2.replace('</urlset>', rows + '</urlset>')
    if sm2 != sm:
        open(sp, 'w', encoding='utf-8').write(sm2)
    print('pages changed:', changed)

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '.')
