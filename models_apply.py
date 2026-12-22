# -*- coding: utf-8 -*-
"""Put Egyptian car-model names into the existing size pages."""
import json, re, glob, os, sys, collections

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
OUT  = ROOT
MODELS = [{'slug': 'corolla', 'ar': 'كورولا', 'me': ['195/65R15', '205/55R16', '225/40R18', '225/45R17']}, {'slug': 'yaris', 'ar': 'يارس', 'me': ['175/65R14', '185/60R15', '205/45R17']}, {'slug': 'rav4', 'ar': 'راف فور', 'me': ['235/50R20', '235/60R18', '235/65R17', '235/65R18']}, {'slug': 'fortuner', 'ar': 'فورتشنر', 'me': ['265/50R20', '265/55R19', '265/60R18', '265/65R17']}, {'slug': 'hilux', 'ar': 'هايلكس', 'me': ['205/70R15', '215/65R16', '225/70R17', '255/70R15', '265/60R18', '265/65R17']}, {'slug': 'land-cruiser-prado', 'ar': 'برادو', 'me': ['245/70R17', '265/50R20', '265/55R19', '265/60R18', '265/65R17', '275/50R20']}, {'slug': 'c-hr', 'ar': 'سي اتش ار', 'me': ['215/60R17', '225/50R18', '225/50R19', '225/55R18']}, {'slug': 'avanza', 'ar': 'افانزا', 'me': ['185/65R15', '185/70R14', '195/55R16', '195/60R15', '205/50R16']}, {'slug': 'corolla-cross', 'ar': 'كورولا كروس', 'me': ['215/60R17', '225/50R18']}, {'slug': 'elantra', 'ar': 'إلنترا', 'me': ['195/65R15', '205/50R17', '205/55R16', '225/45R17']}, {'slug': 'accent', 'ar': 'أكسنت', 'me': ['185/60R16', '185/65R15', '195/55R16', '205/45R17', '205/50R17', '205/55R16']}, {'slug': 'verna', 'ar': 'فيرنا', 'me': ['185/60R16', '185/65R15', '195/55R16', '205/45R17', '205/50R17', '205/55R16']}, {'slug': 'tucson', 'ar': 'توسان', 'me': ['215/65R17', '235/45R20', '235/50R19', '235/55R18', '235/60R17']}, {'slug': 'i10', 'ar': 'i10', 'me': ['155/70R13', '175/65R14', '185/50R16', '185/55R15', '195/45R16']}, {'slug': 'santa-fe', 'ar': 'سانتافي', 'me': ['235/60R18', '245/45R21', '245/60R18', '255/45R20']}, {'slug': 'sonata', 'ar': 'سوناتا', 'me': ['205/65R16', '215/55R17', '215/60R16', '235/45R18', '245/40R19']}, {'slug': 'cerato', 'ar': 'سيراتو', 'me': ['195/65R15', '205/50R17', '205/55R16', '205/55R17', '205/60R16', '215/50R17', '225/35R19', '225/40R18', '225/45R17', '235/35R19']}, {'slug': 'sportage', 'ar': 'سبورتاج', 'me': ['215/65R17', '235/45R20', '235/50R19', '235/55R18', '235/60R17']}, {'slug': 'picanto', 'ar': 'بيكانتو', 'me': ['155/80R13', '175/60R15', '175/65R14', '185/50R16', '185/55R15', '195/45R16']}, {'slug': 'sorento', 'ar': 'سورينتو', 'me': ['235/55R19', '235/60R18', '235/65R17', '255/45R20', '255/50R19']}, {'slug': 'carens', 'ar': 'كارينز', 'me': ['195/65R15', '205/65R16', '215/50R18', '215/55R17', '215/55R18']}, {'slug': 'soul', 'ar': 'سول', 'me': ['205/60R16', '215/50R18', '215/55R17', '235/45R18', '235/50R17']}, {'slug': 'sunny', 'ar': 'صني', 'me': ['175/70R14', '185/65R15', '195/65R15', '205/50R17', '205/55R16']}, {'slug': 'sentra', 'ar': 'سنترا', 'me': ['195/60R16', '195/65R15', '205/50R17', '205/55R16']}, {'slug': 'juke', 'ar': 'جوك', 'me': ['215/60R16', '215/60R17', '215/65R16', '225/45R19']}, {'slug': 'qashqai', 'ar': 'قشقاي', 'me': ['215/60R17', '215/65R16']}, {'slug': 'x-trail', 'ar': 'إكس تريل', 'me': ['225/55R19', '225/60R18', '225/65R17', '235/55R19', '235/60R18', '255/45R20']}, {'slug': 'navara', 'ar': 'نافارا', 'me': ['235/70R16', '255/60R18', '255/65R17', '255/70R16', '265/60R18']}, {'slug': 'patrol', 'ar': 'باترول', 'me': ['235/80R16', '265/70R16', '265/70R18', '275/60R20', '275/65R17', '275/70R16']}, {'slug': 'micra', 'ar': 'ميكرا', 'me': ['165/70R14', '175/60R15', '185/55R16', '185/65R15', '195/55R16', '205/45R17']}, {'slug': 'pickup', 'ar': 'بيك اب', 'me': ['265/70R16']}, {'slug': 'aveo', 'ar': 'أفيو', 'me': ['185/55R15', '185/60R14', '185/75R14', '195/65R15', '205/50R17', '205/55R16', '205/60R15']}, {'slug': 'optra', 'ar': 'أوبترا', 'me': ['185/60R15', '195/50R16', '195/55R16', '195/60R15', '205/50R16', '205/55R16']}, {'slug': 'cruze', 'ar': 'كروز', 'me': ['195/65R15', '205/50R17', '205/55R16']}, {'slug': 'spark', 'ar': 'سبارك', 'me': ['155/65R13', '155/70R14', '155/80R13', '165/60R15', '165/65R13', '165/65R14', '175/60R13', '185/55R14', '185/55R15', '185/60R14', '195/45R16']}, {'slug': 'captiva', 'ar': 'كابتيفا', 'me': ['215/55R18', '215/60R17', '225/55R18', '235/50R19', '235/55R18']}, {'slug': 'malibu', 'ar': 'ماليبو', 'me': ['205/60R16', '205/65R16', '225/55R17', '245/40R19', '245/45R18']}, {'slug': 'tahoe', 'ar': 'تاهو', 'me': ['265/65R18', '275/50R22', '275/55R21', '275/60R20', '285/45R22']}, {'slug': 'lanos', 'ar': 'لانوس', 'me': ['155/80R13', '175/70R13', '185/55R15', '185/60R14', '195/45R16', '195/50R15']}, {'slug': 'logan', 'ar': 'لوجان', 'me': ['185/65R15', '195/55R16', '195/65R15', '205/55R16']}, {'slug': 'sandero', 'ar': 'سانديرو', 'me': ['185/65R15', '195/55R16', '195/65R15', '205/55R16']}, {'slug': 'duster', 'ar': 'داستر', 'me': ['215/60R17', '215/65R16', '235/55R17', '235/60R16']}, {'slug': 'megane', 'ar': 'ميجان', 'me': ['205/50R17', '205/55R16', '205/55R17', '205/60R16', '225/40R18', '225/45R17', '225/50R17']}, {'slug': 'symbol', 'ar': 'سيمبول', 'me': ['185/60R16', '185/65R15', '195/55R16', '205/55R16']}, {'slug': 'tipo', 'ar': 'تيبو', 'me': ['195/65R15', '205/50R17', '205/55R16', '225/45R17']}, {'slug': 'doblo', 'ar': 'دوبلو', 'me': ['185/65R15', '195/60R16', '195/65R15', '205/55R16', '205/55R17', '205/60R16']}, {'slug': '2008', 'ar': '2008', 'me': ['215/55R18', '215/60R17', '215/65R16']}, {'slug': '208', 'ar': '208', 'me': ['185/65R15', '195/55R16', '195/60R15', '195/65R15', '205/45R17', '205/50R16', '205/55R16']}, {'slug': '308', 'ar': '308', 'me': ['205/50R17', '205/55R16', '205/60R16', '225/40R18', '225/45R17']}, {'slug': 'partner', 'ar': 'بارتنر', 'me': ['175/65R14', '175/70R14', '185/65R15', '195/55R16', '195/65R15', '195/70R15', '205/60R16', '205/60R17', '205/65R15', '215/55R16', '215/55R17', '215/60R17', '215/65R16']}, {'slug': 'octavia', 'ar': 'أوكتافيا', 'me': ['205/55R17', '205/60R16', '225/40R19', '225/45R18', '225/50R17']}, {'slug': 'fabia', 'ar': 'فابيا', 'me': ['185/60R15', '185/60R16', '185/65R15', '195/55R16', '215/40R17', '215/45R16', '215/45R17']}, {'slug': 'superb', 'ar': 'سوبيرب', 'me': ['205/60R16', '215/55R17', '215/60R16', '235/40R19', '235/45R18', '235/50R17']}, {'slug': 'kodiaq', 'ar': 'كودياك', 'me': ['215/65R17', '235/45R20', '235/50R19', '235/55R18']}, {'slug': 'golf', 'ar': 'جولف', 'me': ['205/50R17', '205/55R16', '225/40R18', '225/45R17']}, {'slug': 'jetta', 'ar': 'جيتا', 'me': ['205/55R17', '205/60R16', '225/45R18', '225/50R17']}, {'slug': 'touareg', 'ar': 'طوارق', 'me': ['235/65R18', '255/50R20', '255/55R19', '255/60R18', '285/35R22', '285/40R21', '285/45R20']}, {'slug': 'swift', 'ar': 'سويفت', 'me': ['165/80R14', '175/65R15', '185/55R16', '195/45R17', '195/50R16']}, {'slug': 'dzire', 'ar': 'ديزاير', 'me': ['165/80R14', '185/55R16', '185/65R15']}, {'slug': 'vitara', 'ar': 'فيتارا', 'me': ['215/50R18', '215/55R17', '215/60R16', '225/50R18']}, {'slug': 'ertiga', 'ar': 'إرتيجا', 'me': ['185/65R15', '195/55R16', '205/45R17']}, {'slug': 'celerio', 'ar': 'سيليريو', 'me': ['165/60R15', '165/65R14', '165/70R14', '175/55R15', '175/60R14', '175/60R15', '185/55R15', '185/60R14']}, {'slug': 'jimny', 'ar': 'جيمني', 'me': ['175/80R16', '185/85R16', '195/75R16', '195/80R15', '205/70R15', '205/70R16', '215/70R16', '215/75R15']}, {'slug': 'attrage', 'ar': 'أتراج', 'me': ['165/65R14', '175/65R14', '185/55R15', '195/45R16']}, {'slug': 'pajero', 'ar': 'باجيرو', 'me': ['265/50R20', '265/60R18', '265/65R17']}, {'slug': 'l200', 'ar': 'l200', 'me': ['205/70R16', '205/80R16', '215/70R15', '225/65R16', '245/60R18', '245/65R17', '245/70R16']}, {'slug': 'eclipse-cross', 'ar': 'إكليبس كروس', 'me': ['215/65R17', '215/70R16', '225/55R18', '235/50R19']}, {'slug': 'civic', 'ar': 'سيفيك', 'me': ['215/50R17', '215/55R16', '235/40R18']}, {'slug': 'accord', 'ar': 'أكورد', 'me': ['225/50R17', '235/40R19', '235/45R18']}, {'slug': 'cr-v', 'ar': 'cr-v', 'me': ['235/55R19', '235/60R18', '235/65R17']}, {'slug': 'mg5', 'ar': 'mg5', 'me': ['195/65R15', '205/50R17', '205/55R16', '215/50R17', '225/45R17', '225/50R16']}, {'slug': 'mg6', 'ar': 'mg6', 'me': ['205/60R16', '215/45R18', '215/50R17', '215/55R16', '225/45R18', '235/35R19']}, {'slug': 'rx5', 'ar': 'rx5', 'me': ['215/60R17', '215/65R16', '225/50R18', '235/45R19', '235/50R18', '235/55R17']}, {'slug': 'hs', 'ar': 'hs', 'me': ['215/55R18', '215/60R17', '215/60R18', '215/65R16', '225/55R19', '235/50R18', '245/45R20', '245/50R19']}, {'slug': 'tiggo-4', 'ar': 'تيجو 4', 'me': ['215/55R18', '215/60R17', '215/65R16']}, {'slug': 'tiggo-3', 'ar': 'تيجو 3', 'me': ['215/55R18', '215/60R17', '215/65R16']}, {'slug': 'tiggo-7', 'ar': 'تيجو 7', 'me': ['225/55R19', '225/60R18', '225/65R17']}, {'slug': 'emgrand-7', 'ar': 'إمجراند 7', 'me': ['205/50R17', '205/55R16']}, {'slug': 'coolray', 'ar': 'كولراي', 'me': ['215/55R18', '215/60R17']}, {'slug': 'emgrand', 'ar': 'إمجراند', 'me': ['195/55R16', '195/65R15', '205/50R17', '205/55R16']}, {'slug': 'f3', 'ar': 'f3', 'me': ['195/55R16', '195/60R15', '205/50R16', '205/55R16']}, {'slug': 'saga', 'ar': 'ساجا', 'me': ['175/65R14', '175/70R13', '185/55R15', '185/60R14', '195/45R16']}, {'slug': 'persona', 'ar': 'بيرسونا', 'me': ['195/55R15', '195/60R15', '205/45R17', '205/50R16', '205/55R15', '215/45R17']}, {'slug': 'astra', 'ar': 'أسترا', 'me': ['205/50R17', '205/55R16', '205/60R16', '225/40R18', '225/45R17']}, {'slug': 'corsa', 'ar': 'كورسا', 'me': ['175/70R14', '185/65R15', '185/70R14', '195/55R16', '205/40R18', '205/45R17', '205/50R16']}, {'slug': 'figo', 'ar': 'فيجو', 'me': ['165/70R14', '175/65R14', '195/55R15']}, {'slug': 'escape', 'ar': 'إسكيب', 'me': ['225/55R19', '225/60R18', '225/65R17', '245/45R20', '245/50R19']}, {'slug': 'ranger', 'ar': 'رينجر', 'me': ['215/70R16', '255/55R20', '255/60R19', '255/65R17', '255/65R18', '255/70R16', '255/70R17', '265/70R17', '275/45R21']}, {'slug': 'c-class', 'ar': 'c كلاس', 'me': ['195/60R16', '205/55R16', '225/40R18', '225/45R17', '225/50R16', '245/35R18', '245/40R17']}, {'slug': 'e-class', 'ar': 'e كلاس', 'me': ['205/60R16', '225/50R17', '225/55R16', '245/35R19', '245/40R18', '245/45R17', '265/35R18', '275/30R19']}, {'slug': 'a-class', 'ar': 'a كلاس', 'me': ['205/55R17', '205/60R16', '225/40R19', '225/45R18', '225/50R17']}, {'slug': 's-class', 'ar': 's كلاس', 'me': ['235/55R18', '255/35R21', '255/40R20', '255/45R19', '255/50R18', '285/30R21', '285/35R20', '285/40R19']}, {'slug': 'glc', 'ar': 'glc', 'me': ['235/55R19', '235/60R18', '255/45R20', '255/50R19', '255/55R18', '285/40R20']}, {'slug': 'gle', 'ar': 'gle', 'me': ['235/60R18', '255/50R19', '265/45R20', '275/45R21', '275/50R20', '285/40R22', '315/40R21', '325/35R22']}, {'slug': '7-series', 'ar': '7', 'me': ['245/50R19', '255/35R22', '255/40R21', '255/45R20', '285/30R22', '285/35R21', '285/40R20']}, {'slug': 'x3', 'ar': 'x3', 'me': ['225/60R18', '245/50R19', '255/40R21', '255/45R20', '285/35R21', '285/40R20']}, {'slug': 'x5', 'ar': 'x5', 'me': ['275/35R22', '275/40R21', '275/45R20', '305/40R20', '315/30R22', '315/35R21']}, {'slug': 'a4', 'ar': 'a4', 'me': ['225/45R18', '225/50R17', '245/35R19', '245/40R18']}, {'slug': 'a6', 'ar': 'a6', 'me': ['225/50R18', '225/55R17', '225/55R18', '225/60R16', '225/60R17', '235/45R19', '245/45R18', '245/45R19', '255/35R20', '255/35R21', '255/40R19', '255/40R20', '265/30R21']}, {'slug': 'q3', 'ar': 'q3', 'me': ['215/60R17', '215/65R16', '215/65R17', '235/50R18', '235/50R19', '235/55R17', '235/55R18', '255/35R20', '255/40R19', '255/40R20', '255/45R18', '255/45R19']}, {'slug': 'q5', 'ar': 'q5', 'me': ['235/55R19', '235/60R18', '235/65R17', '255/40R21', '255/45R20', '255/50R19']}, {'slug': 'a3', 'ar': 'a3', 'me': ['205/50R17', '205/55R16', '225/40R18', '225/45R17']}, {'slug': 'wrangler', 'ar': 'رانجلر', 'me': ['245/75R17', '255/70R18', '255/75R17', '275/55R20', '285/70R17', '315/70R17']}, {'slug': 'grand-cherokee', 'ar': 'جراند شيروكي', 'me': ['265/50R20', '265/60R18']}, {'slug': 'compass', 'ar': 'كومباس', 'me': ['215/60R17', '215/65R16', '215/65R17', '225/55R18', '225/60R17', '235/45R19']}, {'slug': 'logan', 'ar': 'لوجان', 'me': ['185/65R15', '195/55R16', '195/65R15', '205/55R16']}, {'slug': 'sandero', 'ar': 'سانديرو', 'me': ['185/65R15', '195/55R16', '195/65R15', '205/55R16']}, {'slug': 'ibiza', 'ar': 'إيبيزا', 'me': ['185/60R16', '185/65R15', '185/70R14', '195/55R16', '215/45R17']}, {'slug': 'leon', 'ar': 'ليون', 'me': ['205/50R17', '205/55R16', '225/40R18', '225/45R17']}, {'slug': 'alsvin', 'ar': 'ألسفين', 'me': ['175/65R14', '185/55R15']}, {'slug': 'cs35', 'ar': 'cs35', 'me': ['205/60R16', '215/50R17']}, {'slug': 'jolion', 'ar': 'جوليون', 'me': ['215/60R17', '225/50R19', '225/55R18']}, {'slug': 'x70', 'ar': 'x70', 'me': ['235/60R18', '235/65R17', '255/45R20']}, {'slug': 'd-max', 'ar': 'd-max', 'me': ['215/70R15', '215/70R16', '215/75R16', '245/70R16', '255/60R18', '255/65R17', '265/60R18']}, {'slug': 'impreza', 'ar': 'إمبريزا', 'me': ['205/50R17', '205/55R16', '225/40R18', '225/45R17']}, {'slug': 'c3', 'ar': 'c3', 'me': ['185/65R15', '195/65R15', '205/50R17', '205/55R16']}, {'slug': 'c4', 'ar': 'c4', 'me': ['195/60R18', '215/55R18', '215/60R17', '215/65R16']}, {'slug': 'tivoli', 'ar': 'تيفولي', 'me': ['205/65R16', '215/50R18']}, {'slug': 'es', 'ar': 'es', 'me': ['215/55R17', '235/40R19', '235/45R18', '235/50R17']}, {'slug': 'xc60', 'ar': 'xc60', 'me': ['235/55R19', '235/60R17', '235/60R18', '235/65R17', '255/40R21', '255/45R20', '265/35R22']}]
ms = MODELS
DISPLAY = {'mg5':'MG5','mg6':'MG6','hs':'HS','rx5':'RX5','zs':'ZS','f3':'F3','s7':'S7','x70':'X70','cs35':'CS35',
           'alsvin':'ألسفين','coolray':'كولراي','h6':'H6','es':'ES','xc60':'XC60','x1':'X1','x3':'X3','x5':'X5',
           'c-class':'C-Class','e-class':'E-Class','s-class':'S-Class','glc':'GLC','gla':'GLA','gle':'GLE','a3':'A3',
           'a4':'A4','a6':'A6','q3':'Q3','q5':'Q5','cr-v':'CR-V','tivoli':'تيفولي','d-max':'D-Max','l200':'L200',
           'i10':'i10','i20':'i20','3-series':'3','5-series':'5','7-series':'7','x-trail':'إكس تريل','128':'128',
           '301':'301','208':'208','308':'308','508':'508','2008':'2008','3008':'3008','5008':'5008'}
RANK = {m: i+1 for i, m in enumerate("""
corolla elantra cerato sunny accent verna logan sandero tiggo-4 mg5 sportage tucson creta i10 picanto rio optra aveo lanos 301 tipo octavia duster x-trail qashqai civic passat camry lancer tiida matrix fabia c-elysee jolion emgrand-7 f3 tiggo-3 tiggo-5 tiggo-8 zs mg6 hs rx5 saga persona niva granta attrage kuga focus fiesta figo astra corsa ibiza leon coolray alsvin cs35 x70 tiggo-7 sonata santa-fe sorento carens soul optima ceed ix35 i20 micra juke sentra patrol navara hilux fortuner rav4 prado c-hr avanza corolla-cross rush yaris symbol clio megane fluence kangoo siena linea doblo punto 2008 3008 508 208 308 partner superb rapid kodiaq karoq yeti golf jetta polo tiguan touareg caddy vento swift dzire vitara ertiga alto celerio jimny baleno eclipse-cross outlander l200 pajero accord city cr-v tivoli es xc60 d-max h6 a3 a4 a6 q3 q5 c-class e-class s-class glc gla gle x1 x3 x5 wrangler cherokee grand-cherokee compass nubira c3 c4 impreza forester
""".split())}

# ---- site keys (passenger pages) ----
site = {}
for f in glob.glob(os.path.join(ROOT, 'size-passenger-*.html')):
    b = os.path.basename(f)
    m = re.match(r'size-passenger-(\d{3})-(\d{2})r(\d{2})(c)?\.html$', b)
    if m:
        site[f"{m.group(1)}/{m.group(2)}R{m.group(3)}" + (m.group(4) or '').upper()] = b

# ---- size -> models (Middle East confirmed only) ----
size_models = collections.defaultdict(list)
used = []
for m in ms:
    if not m['me']:
        continue
    hit = [s for s in m['me'] if s in site]
    if not hit:
        continue
    m = dict(m); m['ar'] = DISPLAY.get(m['slug'], m['ar'])
    used.append(m)
    for s in hit:
        size_models[s].append(m)

for s in size_models:
    size_models[s].sort(key=lambda m: (RANK.get(m['slug'], 200), m['ar']))

allc = {s: len(v) for s, v in size_models.items()}

# ---- title assignment: each top model gets exactly one size ----
cand = collections.defaultdict(list)   # model -> sizes where it is the top-ranked
for s, lst in size_models.items():
    top = lst[0]
    cand[top['slug']].append(s)
title_models = collections.defaultdict(list)   # size -> [models]
for k, sizes in cand.items():
    r = RANK.get(k, 999)
    if r > 15:
        continue
    sizes.sort(key=lambda s: (-allc[s], s))
    title_models[sizes[0]].append(size_models[sizes[0]][0])
for s in list(title_models):
    extra = [m for m in size_models[s] if m not in title_models[s] and RANK.get(m['slug'], 200) <= 15]
    title_models[s] = (title_models[s] + extra)[:2]

def ar_list(models, n=4):
    names = [m['ar'] for m in models[:n]]
    if len(names) == 1:
        return names[0]
    return ' و'.join(names)

def edit_page(path, size_key):
    html = open(path, encoding='utf-8').read()
    models = size_models.get(size_key, [])
    if not models:
        return None, html
    lst = ar_list(models, 4)
    changed = []

    # 1) opening line inside the page
    m = re.search(r'(<p class="szline">)(.*?)(</p>)', html, re.S)
    if m:
        body = m.group(2)
        clause = 'وبيتركب على %s.' % lst
        if re.search(r'وبيتركب على [^.]*\.', body):
            new = re.sub(r'وبيتركب على [^.]*\.', clause, body, count=1)
        elif 'ابعت ' in body:
            i = body.find('ابعت ')
            if i > 0 and body[i-1] == 'و':
                new = body[:i-1] + clause + ' ابعت ' + body[i+5:]
            else:
                new = body[:i] + clause + ' ' + body[i:]
        else:
            new = body.rstrip() + ' ' + clause
        if new != body:
            html = html[:m.start(2)] + new + html[m.end(2):]
            changed.append('szline')

    # 2) the description Google shows (meta + og + twitter all carry it)
    dm = re.search(r'<meta name="description" content="(.*?)">', html)
    if dm:
        old = dm.group(1)
        if re.search(r'وبيتركب على [^.]*\.', old):
            new = re.sub(r'وبيتركب على [^.]*\.', 'وبيتركب على %s.' % lst, old, count=1)
        else:
            nm = re.search(r'(جنط \d{2})(\.\s)', old)
            new = (old[:nm.start(2)] + '، وبيتركب على %s' % lst + old[nm.start(2):]) if nm else old
        if new != old and len(new) <= 210:
            html = html.replace('content="%s"' % old, 'content="%s"' % new)
            changed.append('description')

    # 3) title, only where one or two top models belong
    tm = title_models.get(size_key)
    if tm:
        t = re.search(r'<title>(.*?)</title>', html)
        if t:
            old = t.group(1)
            if 'كاوتش' in old and 'لكورولا' not in old and len(old) < 100:
                names = ' و'.join(m['ar'] for m in tm)
                head, sep, tail = old.partition(' | ')
                new = head + ' ل' + names[1:] if False else head + ' ل' + names
                new = new + (sep + tail if sep else '')
                if len(new) <= 120:
                    html = html.replace('<title>%s</title>' % old, '<title>%s</title>' % new)
                    html = html.replace('content="%s"' % old, 'content="%s"' % new)  # og/twitter titles
                    changed.append('title')
    return changed, html


touched = {}
for key, fname in site.items():
    if key not in size_models:
        continue
    changed, html = edit_page(os.path.join(ROOT, fname), key)
    if changed:
        open(os.path.join(OUT, fname), 'w', encoding='utf-8').write(html)
        touched[fname] = changed

print('models with Middle East data:', sum(1 for m in ms if m['me']))
print('models placed on a page:', len(used))
print('size pages with models:', len(size_models))
print('pages edited:', len(touched))
print('title edits:', sum(1 for v in touched.values() if 'title' in v))
print('sizes:', sorted(size_models)[:5], '...')
json.dump({k: v for k, v in touched.items()}, open('/tmp/ws/touched.json', 'w'), ensure_ascii=False, indent=0)
