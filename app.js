/* عوارة — واجهة تجريبية. مفيش أسعار على الموقع، ولا سلة، ولا قاعدة بيانات.
   كل زرار بيفتح واتساب برسالة جاهزة فيها المنتج والمقاس والعدد. */
(function () {
  'use strict';

  /* عداد زوار جوجل أناليتيكس ٤ — كاوتش مصر */
  (function () {
    var GA_ID = 'G-9Q60DHSVZ8';
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  })();

  var WA_NUMBER = '201014521807';   // واتساب ١ — الرقم الأساسي
  var WA2_NUMBER = '201275102030';  // واتساب ٢ — الرقم التاني
  var WA_DISP = '01014521807';
  var WA2_DISP = '01275102030';
  var MSG = 'سلام عليكم، عايز أستفسر عن كاوتش — من موقع كاوتش مصر';
  var P = window.SAMPLE_PRODUCTS || [];
  var R = window.SAMPLE_RIMS || [];
  var nf = new Intl.NumberFormat('ar-EG');
  function num(n) { return nf.format(n); }

  var WHEEL = '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="4"/>' +
    '<circle cx="50" cy="50" r="34" stroke="currentColor" stroke-width="2" opacity=".55"/>' +
    '<circle cx="50" cy="50" r="11" stroke="currentColor" stroke-width="4"/>' +
    '<g stroke="currentColor" stroke-width="3" opacity=".9">' +
    '<path d="M50 39V16M50 84V61M39 50H16M84 50H61M42 42 26 26M74 74 58 58M58 42l16-16M42 58 26 74"/></g>' +
    '<g stroke="currentColor" stroke-width="3" opacity=".45">' +
    '<path d="M50 5v6M50 89v6M5 50h6M89 50h6M18 18l4 4M78 78l4 4M82 18l-4 4M22 78l-4 4"/></g></svg>';

  /* رسمة كاوتش محايدة — مش صورة ماركة. الكاوتش أسود بنقشة، والجنط بسيط من غير شعاعات. */
  var TYRE_SVG = '<svg class="tyresvg" viewBox="0 0 200 200" aria-hidden="true">' +
    '<circle cx="100" cy="100" r="97" fill="#191a21"/>' +
    '<g fill="#05060a"><rect x="95.5" y="2" width="9" height="18" transform="rotate(0 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(9 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(18 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(27 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(36 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(45 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(54 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(63 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(72 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(81 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(90 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(99 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(108 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(117 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(126 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(135 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(144 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(153 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(162 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(171 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(180 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(189 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(198 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(207 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(216 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(225 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(234 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(243 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(252 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(261 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(270 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(279 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(288 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(297 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(306 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(315 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(324 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(333 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(342 100 100)"/><rect x="95.5" y="2" width="9" height="18" transform="rotate(351 100 100)"/></g>' +
    '<circle cx="100" cy="100" r="96.5" fill="none" stroke="#ffd300" stroke-opacity=".35" stroke-width="1.5"/>' +
    '<circle cx="100" cy="100" r="84" fill="none" stroke="#34353d" stroke-opacity=".6" stroke-width="1"/>' +
    '<circle cx="100" cy="100" r="75" fill="none" stroke="#26272f" stroke-width="12"/>' +
    '<circle cx="100" cy="100" r="63" fill="#101116" stroke="#2c2d35" stroke-width="2"/>' +
    '<circle cx="100.0" cy="56.0" r="6" fill="#07080b" stroke="#2c2d35" stroke-width="1.5"/><circle cx="141.8" cy="86.4" r="6" fill="#07080b" stroke="#2c2d35" stroke-width="1.5"/><circle cx="125.9" cy="135.6" r="6" fill="#07080b" stroke="#2c2d35" stroke-width="1.5"/><circle cx="74.1" cy="135.6" r="6" fill="#07080b" stroke="#2c2d35" stroke-width="1.5"/><circle cx="58.2" cy="86.4" r="6" fill="#07080b" stroke="#2c2d35" stroke-width="1.5"/>' +
    '<circle cx="100" cy="100" r="13" fill="#15161c" stroke="#ffd300" stroke-opacity=".45" stroke-width="2"/>' +
    '<circle cx="100" cy="100" r="3.5" fill="#ffd300" fill-opacity=".5"/>' +
    '</svg>';

  var ICON_RIM = '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="5"/>' +
    '<circle cx="50" cy="50" r="33" stroke="currentColor" stroke-width="2" opacity=".5"/>' +
    '<circle cx="50" cy="50" r="12" stroke="currentColor" stroke-width="4"/>' +
    '<g stroke="currentColor" stroke-width="7" stroke-linecap="round">' +
    '<path d="M50 37V19"/><path d="M62 46l17-6"/><path d="M57 61l11 15"/>' +
    '<path d="M43 61l-11 15"/><path d="M38 46l-17-6"/></g>' +
    '<g fill="currentColor" opacity=".9">' +
    '<circle cx="50" cy="50" r="3.4"/></g></svg>';

  var ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.5-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.3.3-.9 1-.9 2.2s.9 2.5 1 2.7c.1.2 1.6 2.6 4 3.5 1.4.6 2 .6 2.7.5.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1z"/></svg>';


  var VTYPES = [
    { id:'passenger', label:'ملاكي', hint:'عربيات الركوب', icon:'car' },
    { id:'truck', label:'نقل', hint:'شاحنات وقلاب', icon:'truck' },
    { id:'forklift', label:'كلارك ولودر', hint:'معدات ومناولة', icon:'fork' },
    { id:'moto', label:'موتوسيكل واسكوتر', hint:'دراجات واسكوتر', icon:'moto' },
    { id:'agri', label:'جرارات ومعدات زراعية', hint:'جرارات وحصادات', icon:'tractor' }
  ];
  var ICONS = {
    car:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 15.2v-3c0-.4.2-.8.7-.9l3.1-.9 2.4-2.6c.2-.2.5-.3.8-.3h4c.3 0 .6.1.8.3l2.3 2.6 3.1.9c.4.1.7.5.7.9v3"/><path d="M7.2 8.5h4.1l1.9 2.2H5.4z"/><circle cx="7.4" cy="16.9" r="1.7"/><circle cx="16.6" cy="16.9" r="1.7"/></svg>',
    truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 7h11v9h-11z"/><path d="M13.5 10.5h4l3 3.2V16h-7z"/><circle cx="6" cy="18" r="1.4"/><circle cx="17.5" cy="18" r="1.4"/></svg>',
    fork:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.8 15.6v-4.4h5.4v4.4z"/><path d="M4.6 11.2V7.6h3.2v3.6"/><path d="M8.2 11.6 13.6 9.6"/><path d="M8.4 14.6 13.8 12.4"/><path d="M13.6 9.6h4.2l-1.4 4.6h-3.4z"/><circle cx="5.2" cy="16.6" r="1.7"/><circle cx="11" cy="16.6" r="1.7"/></svg>',
    moto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h5l3-6h-4l-2 3H7"/><path d="M14 6h3"/></svg>',
    tractor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3.4 13.4v-1.9h5.4v1.9"/><path d="M9.2 13.4V7.2h4.1v6.2"/><path d="M13.3 12.4h2.7"/><path d="M10.6 7.2V5.2"/><circle cx="5.6" cy="16.6" r="2.2"/><circle cx="16.2" cy="15.2" r="3.4"/></svg>'
  };
  function vLabel(id){ for (var i=0;i<VTYPES.length;i++){ if (VTYPES[i].id===id) return VTYPES[i].label; } return ''; }

  function waTo(n, text) { return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text); }
  function wa(text) { return waTo(WA_NUMBER, text); }
  function wa2(text) { return waTo(WA2_NUMBER, text); }
  function normalizeGreeting(text) { return String(text || '').replace(/^مساء الخير/, 'سلام عليكم'); }
  function sizeOf(p) { return p.size; }
  function defaultQty(p) { return 4; }
  function askText(p, qty) {
    return 'سلام عليكم، عايز أعرف سعر: ' + p.brand + ' ' + p.model +
      ' — مقاس ' + sizeOf(p) + ' — عدد ' + num(qty || defaultQty(p)) + ' — من موقع كاوتش مصر';
  }
  function stockLabel(s) {
    if (s === 'out') return '<span class="stock out"><i></i>غير متوفر</span>';
    if (s === 'low') return '<span class="stock low"><i></i>آخر قطعة</span>';
    return '<span class="stock"><i></i>متوفر</span>';
  }

  /* ---------- chrome ---------- */
  function header() {
    return '<div class="bar"><div class="wrap bar__in">' +
        '<a class="logo" href="index.html" aria-label="كاوتش مصر">' +
          '<img class="logo__img" src="logo.png" alt="" width="680" height="269"><span class="logo__name"><span>كاوتش</span> <span>مصر</span></span>' +
        '</a>' +
        '<a class="iconbtn iconbtn--wa" href="' + wa(MSG) + '" aria-label="كلّمنا على واتساب">' + ICON_WA + '</a>' +
      '</div></div>';
  }
  /* صفحات الفوتر: كل لينك ليه صفحة html صغيرة بتعرض المحتوى من docs.js */
  var FOOTER_COLS = [
    { h: 'كاوتش مصر', items: [['about.html','من نحن'],['founders.html','المؤسسون'],['partners.html','شركات متعاقدة'],['branches.html','الفروع'],['blog.html','المدونة'],['support.html','الدعم']] },
    { h: 'الطلبات', items: [['shipping.html','سياسة التسليم والشحن'],['shipping-rates.html','أسعار الشحن'],['price-index.html','مؤشر الأسعار']] },
    { h: 'قانوني', items: [['terms.html','الشروط والأحكام'],['privacy.html','سياسة الخصوصية'],['cookies.html','إعدادات الكوكيز']] }
  ];
  function footer() {
    var cols = FOOTER_COLS.map(function (c) {
      return '<div class="fcol"><b class="fcol__h">' + c.h + '</b>' +
        c.items.map(function (it) { return '<a href="' + it[0] + '">' + it[1] + '</a>'; }).join('') + '</div>';
    }).join('');
    return '<footer><div class="wrap">' +
      '<div class="frow"><span>كاوتش مصر</span><b>بنشحن لكل مصر</b></div>' +
      '<div class="frow"><span>واتساب</span><a class="fnum" data-wa="' + MSG + '" href="' + wa(MSG) + '"><b>رقمين — اختار اللي تحبه</b></a></div>' +
      '<div class="frow"><span>التركيب</span><a class="frow__a" href="partners.html"><b>عند شركات متعاقدة</b></a></div>' +
      '<div class="frow"><span>فيسبوك</span><a class="frow__a" href="https://www.facebook.com/people/Kaoutch-Masr/61597189784202/" target="_blank" rel="noopener"><b>صفحتنا على فيسبوك</b></a></div>' +
      '<div class="frow"><span>يوتيوب</span><a class="frow__a" href="https://www.youtube.com/@kaoutchmasr" target="_blank" rel="noopener"><b>قناتنا على يوتيوب</b></a></div>' +
      '<div class="flinks">' + cols + '</div>' +
      '<p class="fnote">مفيش أسعار منشورة على الموقع، والسعر بيتحدد على واتساب.</p>' +
      '<p class="fcopy">كاوتش مصر — طنطا، الغربية · الصفحات محدّثة ديسمبر ٢٠٢٦</p>' +
      '<div class="fcredit"><button class="fcredit__btn" type="button" data-foundopen="1">مؤسس الموقع</button></div>' +
      '</div></footer>';
  }
  function tabbar() {
    return '<div class="tabbar"><div class="tabbar__in">' +
      '<span class="tabbar__lbl">كلّمنا على واتساب</span>' +
      '<a class="tabnum" data-direct href="' + wa(MSG) + '" aria-label="واتساب ' + WA_DISP + '">' +
        ICON_WA + '<b dir="ltr">' + WA_DISP + '</b></a>' +
      '<a class="tabnum" data-direct href="' + wa2(MSG) + '" aria-label="واتساب ' + WA2_DISP + '">' +
        ICON_WA + '<b dir="ltr">' + WA2_DISP + '</b></a>' +
      '</div></div>';
  }

  /* ---------- كلّمنا على واتساب: زرار واحد بيفتح شيت فيه الرقمين ---------- */
  function contactCard(msg) {
    var m = msg || MSG;
    return '<section class="callus"><div class="wrap">' +
      '<div class="callus__head"><b>كلّمنا على واتساب</b><span>رقمين واتساب — إنت تختار</span></div>' +
      '<div class="callus__rows">' +
        '<a class="callus__row callus__row--wa" href="' + wa(m) + '" aria-label="كلّمنا على واتساب">' +
          '<span class="callus__ic">' + ICON_WA + '</span>' +
          '<span class="callus__tx"><b>واتساب</b><span class="callus__hint">اختار الرقم اللي تحبه</span></span>' +
          '<span class="callus__go">افتح</span>' +
        '</a>' +
      '</div>' +
    '</div></section>';
  }

  /* ---------- شيت اختيار رقم الواتساب ---------- */
  function waSheet() {
    return '<div class="washeet" id="washeet" hidden>' +
      '<div class="washeet__ov" data-waclose="1"></div>' +
      '<div class="washeet__box" role="dialog" aria-modal="true" aria-labelledby="washeet-t">' +
        '<div class="washeet__grab"></div>' +
        '<div class="washeet__head"><b id="washeet-t">كلّمنا على واتساب</b><span>اختار الرقم اللي تحب تكلّمنا عليه</span></div>' +
        '<a class="washeet__opt" data-waopt="1" href="#" aria-label="واتساب ' + WA_DISP + '">' +
          '<span class="washeet__ic">' + ICON_WA + '</span>' +
          '<span class="washeet__tx"><span class="washeet__n" dir="ltr">' + WA_DISP + '</span><span class="washeet__s">واتساب — رقم ١</span></span>' +
          '<span class="washeet__go">افتح الشات</span>' +
        '</a>' +
        '<a class="washeet__opt" data-waopt="2" href="#" aria-label="واتساب ' + WA2_DISP + '">' +
          '<span class="washeet__ic">' + ICON_WA + '</span>' +
          '<span class="washeet__tx"><span class="washeet__n" dir="ltr">' + WA2_DISP + '</span><span class="washeet__s">واتساب — رقم ٢</span></span>' +
          '<span class="washeet__go">افتح الشات</span>' +
        '</a>' +
        '<button class="washeet__close" type="button" data-waclose="1">إلغاء</button>' +
      '</div></div>';
  }
  /* ---------- شيت مؤسس الموقع: الاسم والرقم بيظهروا لما الزبون يدوس ---------- */
  function founderSheet() {
    return '<div class="washeet" id="foundsheet" hidden>' +
      '<div class="washeet__ov" data-foundclose="1"></div>' +
      '<div class="washeet__box" role="dialog" aria-modal="true" aria-labelledby="foundsheet-t">' +
        '<div class="washeet__grab"></div>' +
        '<div class="washeet__head"><b id="foundsheet-t">مؤسس الموقع</b><span>أحمد محمد شاهين</span></div>' +
        '<a class="washeet__opt" data-direct="1" href="' + wa('سلام عليكم يا أحمد — من موقع كاوتش مصر') + '" aria-label="واتساب ' + WA_DISP + '">' +
          '<span class="washeet__ic">' + ICON_WA + '</span>' +
          '<span class="washeet__tx"><span class="washeet__n" dir="ltr">' + WA_DISP + '</span><span class="washeet__s">واتساب — كلّم المؤسس</span></span>' +
          '<span class="washeet__go">افتح الشات</span>' +
        '</a>' +
        '<button class="washeet__close" type="button" data-foundclose="1">إلغاء</button>' +
      '</div></div>';
  }
  function openFounder() {
    var box = document.getElementById('foundsheet');
    if (!box) return;
    box.hidden = false;
    document.body.classList.add('wa-open');
  }
  function closeFounder() {
    var box = document.getElementById('foundsheet');
    if (box) box.hidden = true;
    document.body.classList.remove('wa-open');
  }

  function openSheet(href) {
    var m = MSG;
    try { var t = new URL(href, location.href).searchParams.get('text'); if (t) m = t; } catch (err) {}
    m = normalizeGreeting(m);
    var box = document.getElementById('washeet');
    if (!box) return;
    var o1 = box.querySelector('[data-waopt="1"]');
    var o2 = box.querySelector('[data-waopt="2"]');
    if (o1) o1.setAttribute('href', wa(m));
    if (o2) o2.setAttribute('href', wa2(m));
    box.hidden = false;
    document.body.classList.add('wa-open');
    if (o1) setTimeout(function () { try { o1.focus(); } catch (err) {} }, 30);
  }
  function closeSheet() {
    var box = document.getElementById('washeet');
    if (box) box.hidden = true;
    document.body.classList.remove('wa-open');
  }

  /* صور المنتجات الحقيقية: كل موديل بصورة المنتج نفسه (من كتالوجات المصنّعين والموزّعين).
     الموديل اللي مفيش له صورة مطابقة بيفضل بالرسمة زي ما هي. */
  var TYRE_PHOTOS = {
    'ميشلان|primacy 4':            'tyre-michelin-primacy-4.webp',
    'بريدجستون|turanza t005':      'tyre-bridgestone-turanza-t005.webp',
    'كونتيننتال|premiumcontact 6': 'tyre-continental-premiumcontact-6.webp',
    'هانكوك|kinergy eco2':         'tyre-hankook-kinergy-eco2.webp',
    'كومهو|ecowing kh27':          'tyre-kumho-ecowing-kh27.webp',
    'بيريللي|cinturato p1':        'tyre-pirelli-cinturato-p1.webp',
    'لاسا|competus':               'tyre-lassa-competus.webp',
    'جوديير|efficientgrip':        'tyre-goodyear-efficientgrip.webp',
    'ميشلان|city grip':            'tyre-michelin-city-grip.webp',
    'بيريللي|diablo rosso':        'tyre-pirelli-diablo-rosso.webp',
    'ميشلان|x multi z':            'tyre-michelin-x-multi-z.webp',
    'بوتو|genesys 228':            'tyre-boto-genesys-228.webp',
    'بيريللي|fg85':                'tyre-pirelli-fg85.webp'
  };
  function keyOf(p) {
    var b = (p.brand || '').replace(/\s+/g, ' ').trim().toLowerCase();
    var m = (p.model || '').replace(/\s+/g, ' ').trim().toLowerCase();
    return b + '|' + m;
  }
  function photoOf(p, cls) {
    var src = TYRE_PHOTOS[keyOf(p)];
    if (!src) return WHEEL;
    return '<img class="' + cls + '" src="' + src + '" alt="' + p.brand + ' ' + p.model +
      '" width="400" height="400" loading="lazy" decoding="async">';
  }

  /* ---------- components ---------- */
  /* لوجو الماركة على الكارت: صورة اللوجو لو موجودة، وإلا اسم الماركة في نفس المكان. */
  function brandBadge(name) {
    if (!name) return '';
    var src = brandLogoOf(name);
    if (src) return '<span class="card__logo"><img src="' + src + '" alt="' + name + '" loading="lazy" decoding="async"></span>';
    return '<span class="card__logo card__logo--txt">' + name + '</span>';
  }
  /* ---------- شريط كل الماركات اللي بنشتغل عليها (تحت في الرئيسية) ---------- */
  /* الترتيب مقصود: الماركات اللي الزبون بيسأل عنها الأول، وبعدين الباقي. كلها موجودة في الكتالوج. */
  var BRAND_WALL = ['ميشلان','بريدجستون','كونتيننتال','بيريللي','هانكوك','كومهو','فولكن','سيات','سيلون','لينج لونج','ديستون','لونج مارش','دوبل كوين','ليو','جوديير','دونلوب','يوكوهاما','سوميتومو','فايرستون','ماكسيس','نيكسين','لاسا','نانكانج','كيندا','جي تي','تراينجل','فولدا','بوتو','ستارماكس','لاندسيل','لاوفين','جودرايد','رودكس','روفيلو','بلاك هوك','ترانسميت','جي كي','ايرس','برينكس','رودستون','ثاندير','ويستليك','اطلس','ناما','رودوينج'];
  function brandWall() {
    var chips = BRAND_WALL.map(function (b) {
      var logo = brandLogoOf(b);
      var inner = logo
        ? '<img src="' + logo + '" alt="' + b + '" loading="lazy" decoding="async" width="140" height="40">'
        : '<span class="brandwall__txt">' + b + '</span>';
      return '<a class="brandwall__chip" href="' + wa('سلام عليكم، عايز أعرف سعر: ' + b + ' — من موقع كاوتش مصر') +
        '" aria-label="' + b + ' — اسأل على السعر">' + inner + '</a>';
    }).join('');
    return '<div class="sec-head"><h2>كل الماركات دي بنشتغل عليها</h2></div>' +
      '<div class="brandwall">' + chips + '</div>' +
      '<p class="brandwall__note">كله أصلي — السعر والتوفر على واتساب. مش لاقي الماركة اللي بتدور عليها؟ ابعتلنا اسمها على واتساب.</p>';
  }

  function card(p) {
    var href = 'product.html?id=' + p.id;
    return '<article class="card">' +
      '<a class="card__img" href="' + href + '">' + brandBadge(p.brand) + photoOf(p, 'card__photo') + '</a>' +
      '<div class="card__body">' +
        '<div class="card__brand">' + p.brand + '</div>' +
        '<a class="card__name" href="' + href + '">' + p.model + '</a>' +
        '<div class="card__row"><span class="card__size">' + sizeOf(p) + '</span></div>' +
        '<div class="card__stock">' + stockLabel(p.stock) + '</div>' +
        '<a class="ask" href="' + wa(askText(p)) + '">' + ICON_WA + ' اسأل على السعر</a>' +
      '</div></article>';
  }

  function askRimText(p) {
    return 'سلام عليكم، عايز أعرف سعر جنط: ' + p.brand + ' — مقاس ' + p.size +
      ' — عدد ٤ — من موقع كاوتش مصر';
  }
  function rimCard(p) {
    return '<article class="card card--rim">' +
      '<div class="card__img">' + ICON_RIM + '</div>' +
      '<div class="card__body">' +
        '<div class="card__brand">' + p.brand + '</div>' +
        '<div class="card__name">جنط ' + p.size + '</div>' +
        '<div class="card__row">' + stockLabel(p.stock) + '</div>' +
        '<a class="ask" href="' + wa(askRimText(p)) + '">' + ICON_WA + ' اسأل على السعر</a>' +
      '</div></article>';
  }

  /* ---------- شركات متعاقدة ---------- */
  var PARTNERS = [{
    name: 'شركة أبناء جابر عوارة',
    en: 'Awara',
    work: 'كاوتش وبطاريات وجنوط',
    city: 'طنطا',
    role: 'التركيب متاح عندهم لعملاء كاوتش مصر',
    img: 'partner-awara.jpg',
    link: 'https://www.facebook.com/AWARA.1970'
  }];
  function partnerCard(p) {
    return '<article class="partner">' +
      '<div class="partner__logo"><img src="' + p.img + '" alt="' + p.name + '" width="360" height="360" loading="lazy"></div>' +
      '<div class="partner__body">' +
        '<b class="partner__name">' + p.name + '</b>' +
        '<span class="partner__meta">' + p.work + ' — ' + p.city + '</span>' +
        '<span class="partner__role">' + p.role + '</span>' +
        '<a class="partner__link" href="' + p.link + '" target="_blank" rel="noopener">صفحتهم على فيسبوك</a>' +
      '</div></article>';
  }
  function pagePartners(root) {
    root.innerHTML = '<section style="padding-top:18px"><div class="wrap">' +
      '<h1 style="font-size:23px;margin-bottom:6px">شركات متعاقدة</h1>' +
      '<p style="color:var(--muted);font-size:13px;margin:0 0 14px">كاوتش مصر بتشتغل مع شركات تركيب وخدمة متعاقدة معاها. الشركات اللي تحت هي اللي التركيب متاح عندها دلوقتي.</p>' +
      '<div class="partners">' + PARTNERS.map(partnerCard).join('') + '</div>' +
      '<div class="note" style="margin-top:14px">القايمة بتكبر. لو عندك شركة تركيب في محافظتك وعايز تتعاقد معانا، كلّمنا على واتساب.</div>' +
      '<p style="color:var(--muted);font-size:12px;margin:12px 0 0">التفاصيل والتوفر بيتحددوا على واتساب — مفيش أسعار منشورة على الموقع.</p>' +
      '<a class="ask ask--big" style="margin-top:16px" href="' + wa('سلام عليكم، عايز أعرف تفاصيل التركيب — من موقع كاوتش مصر') + '">' + ICON_WA + ' اسأل عن التركيب</a>' +
      '</div></section>';
  }

  /* ---------- pages ---------- */
  function pageIndex(root) {
    var best = P.filter(function (p) { return p.kind === 'tyre'; }).slice(0, 4);
    var brands = ['ميشلان', 'بريدجستون', 'كونتيننتال', 'هانكوك', 'بيريللي', 'كومهو', 'جوديير', 'دونلوب'];
    root.innerHTML = '' +
    '<header class="hero"><div class="wrap hero__in">' +
      '<span class="hero__wheel">' + WHEEL + '</span>' +
      '<span class="eyebrow">كاوتش سيارات — بنشحن لكل مصر</span>' +
      '<h1>اختار نوع عربيتك</h1>' +
      '<p>كل نوع ليه مقاساته وأحماله. اختار النوع الأول، وبعدين المقاس.</p>' +
      '<div class="vtypes">' +
        VTYPES.map(function (v) {
          return '<a class="vtype" href="sizes-' + v.id + '.html">' +
            '<span class="vtype__icon">' + ICONS[v.icon] + '</span>' +
            '<span class="vtype__t">' + v.label + '</span>' +
            '<span class="vtype__s">' + v.hint + '</span></a>';
        }).join('') +
      '</div>' +
      '<form class="search search--after" action="results.html" method="get">' +
        '<div class="search__label"><span>●</span> أو ابحث بالمقاس</div>' +
        '<div class="search__row">' +
          '<div class="field"><label>العرض</label><select name="w"><option>175</option><option>185</option><option selected>205</option><option>215</option><option>225</option></select></div>' +
          '<div class="field"><label>النسبة</label><select name="h"><option>55</option><option>60</option><option>65</option><option>70</option></select></div>' +
          '<div class="field"><label>الجنط</label><select name="r"><option>R13</option><option>R15</option><option selected>R16</option><option>R17</option></select></div>' +
        '</div>' +
        '<button class="btn btn--gold" type="submit">ابحث عن كاوتش</button>' +
      '</form>' +
    '</div></header>' +
    '<section class="sec-rims"><div class="wrap">' +
      '<a class="rimband" href="rims.html">' +
        '<span class="rimband__icon">' + ICON_RIM + '</span>' +
        '<span class="rimband__txt"><b>جنوط</b><span>لكل المقاسات — السعر على واتساب</span></span>' +
        '<span class="rimband__go">شوف ←</span>' +
      '</a>' +
    '</div></section>' +
    '<section><div class="wrap">' +
      '<div class="sec-head"><h2>الماركات</h2><a href="results.html">الكل</a></div>' +
      '<div class="brands">' + brands.map(function (b) { return '<span class="brand">' + b + '</span>'; }).join('') + '</div>' +
    '</div></section>' +
    '<section style="padding-top:0"><div class="wrap">' +
      '<div class="tiles tiles--one">' +
        '<a class="tile" href="results.html?kind=tyre"><span class="tile__icon">' + WHEEL + '</span><span class="tile__t">كاوتش</span><span class="tile__s">كل المقاسات والماركات</span><span class="tile__go">تسوق ←</span></a>' +
      '</div>' +
    '</div></section>' +
    '<section style="padding-top:0"><div class="wrap">' +
      '<div class="sec-head"><h2>الأكثر طلباً</h2><a href="results.html">شوف الكل</a></div>' +
      '<div class="grid">' + best.map(card).join('') + '</div>' +
    '</div></section>' +
    '<section style="padding-top:0"><div class="wrap">' +
      '<div class="sec-head"><h2>الطلب بيمشي إزاي</h2></div>' +
      '<div class="steps">' +
        '<div class="step"><span class="step__n">١</span><div><b>اختار المقاس</b><span>أو دوّر بالمقاس اللي على إطارك</span></div></div>' +
        '<div class="step"><span class="step__n">٢</span><div><b>دوس «اسأل على السعر»</b><span>اختار رقم واتساب والرسالة جاهزة</span></div></div>' +
        '<div class="step"><span class="step__n">٣</span><div><b>ابعت</b><span>بنرد عليك بالسعر والمتاح</span></div></div>' +
        '<div class="step"><span class="step__n">٤</span><div><b>توصيل</b><span>بنشحن لكل محافظات مصر</span></div></div>' +
      '</div>' +
    '</div></section>' +
    '<section style="padding-top:0"><div class="wrap">' +
      '<div class="sec-head"><h2>إيه اللي بنقدمه</h2><a href="services.html">التفاصيل</a></div>' +
      '<div class="svc">' +
        '<div>كاوتش<small>لكل أنواع العربيات</small></div>' +
        '<div>جنوط<small>لكل المقاسات</small></div>' +
        '<div>توصيل<small>لكل محافظات مصر</small></div>' +
        '<div>الطلب<small>على واتساب</small></div>' +
      '</div>' +
      '<p style="color:var(--muted);font-size:12px;margin:10px 0 0">التركيب متاح عند <a href="partners.html" style="color:var(--gold);font-weight:700">شركات متعاقدة معانا</a>.</p>' +
    '</div></section>' +
    '<section style="padding-top:0"><div class="wrap">' +
      '<div class="sec-head"><h2>شركات متعاقدة</h2><a href="partners.html">الكل</a></div>' +
      '<div class="partners">' + PARTNERS.map(partnerCard).join('') + '</div>' +
    '</div></section>' +
    '<section class="sec-wall"><div class="wrap">' + brandWall() + '</div></section>';
  }

  function pageResults(root) {
    var q = new URLSearchParams(location.search);
    var size = q.get('size') || '';
    var brand = q.get('brand') || '';
    var only = q.get('only') || '';
    var cond = q.get('cond') || '';
    var vtype = q.get('type') || '';
    var brands = ['ميشلان', 'بريدجستون', 'كونتيننتال', 'هانكوك', 'بيريللي', 'كومهو', 'لاسا', 'بوتو', 'جوديير', 'دونلوب'];

    function apply() {
      var list = P.slice();
      if (vtype) list = list.filter(function (p) { return p.vtype === vtype; });
      if (size) list = list.filter(function (p) { return p.size === size; });
      if (brand) list = list.filter(function (p) { return p.brand === brand; });
      if (cond) list = list.filter(function (p) { return p.cond === cond; });
      if (only === 'in') list = list.filter(function (p) { return p.stock !== 'out'; });
      return list;
    }
    function render() {
      var list = apply();
      var title = size ? 'مقاس ' + size : (vtype ? 'كاوتش ' + vLabel(vtype) : 'كل الكاوتش');
      var chip = function (key, val, label) {
        var on = (q.get(key) || '') === val;
        return '<button class="chip' + (on ? ' on' : '') + '" data-f="' + key + '" data-v="' + val + '">' + label + '</button>';
      };
      root.innerHTML = '' +
        '<div class="filters"><div class="wrap"><div class="chips chips--type">' +
          VTYPES.map(function (v) { return '<a class="chip' + (vtype === v.id ? ' on' : '') + '" href="results.html?type=' + v.id + '">' + v.label + '</a>'; }).join('') +
        '</div><div class="chips">' +
          chip('only', '', 'الكل') + chip('only', 'in', 'متوفر فقط') +
          chip('cond', 'جديد', 'جديد') + chip('cond', 'مستعمل', 'مستعمل') +
          brands.map(function (b) { return chip('brand', b, b); }).join('') +
        '</div></div></div>' +
        '<section style="padding-top:14px"><div class="wrap">' +
          '<div class="result-line"><b>' + title + '</b><span>' + num(list.length) + ' نتيجة</span></div>' +
          (vtype ? '<p class="szback"><a href="sizes-' + vtype + '.html">شوف كل مقاسات ' + vLabel(vtype) + '</a></p>' : '') +
          (list.length ? '<div class="grid">' + list.map(card).join('') + '</div>'
            : '<div class="empty">مفيش نتايج بالمقاس ده دلوقتي.<br>جرّب مقاس تاني أو اسألنا على واتساب.</div>') +
        '</div></section>';
      root.querySelectorAll('[data-f]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-f'), v = b.getAttribute('data-v');
          if (v) q.set(k, v); else q.delete(k);
          history.replaceState(null, '', location.pathname + '?' + q.toString());
          render();
        });
      });
    }
    render();
  }

  function pageProduct(root) {
    var id = new URLSearchParams(location.search).get('id');
    var p = P.filter(function (x) { return x.id === id; })[0] || P[0];
    var qty = defaultQty(p);
    var others = P.filter(function (x) { return x.kind === p.kind && x.id !== p.id; }).slice(0, 2);

    root.innerHTML = '' +
      '<section class="pdp" style="padding-top:14px"><div class="wrap">' +
        '<div class="pdp__img">' + photoOf(p, 'pdp__photo') + '</div>' +
        '<h1>' + p.brand + ' ' + p.model + '</h1>' +
        '<div class="pdp__meta">' + sizeOf(p) + (p.load ? ' · مؤشر الحمولة ' + p.load : '') + ' · ' + p.cond + '</div>' +
        '<div style="margin:2px 0 12px">' + stockLabel(p.stock) + '</div>' +
        '<div class="note">السعر مش منشور على الموقع. دوس على واتساب وابعتلنا المقاس والعدد، ونجهزلك السعر والمتاح.</div>' +
        '<div class="qty"><span style="font-size:13px;color:var(--muted);font-weight:700">الكمية</span>' +
          '<div class="qty__box"><button data-q="-1" aria-label="أقل">−</button><span data-qty>٤</span><button data-q="1" aria-label="أكتر">+</button></div>' +
        '</div>' +
        '<a class="ask ask--big" id="ask-main" href="#">' + ICON_WA + ' اسأل على السعر على واتساب</a>' +
        '<table class="spec" style="margin-top:22px">' +
          '<tr><th>المقاس</th><td>' + sizeOf(p) + '</td></tr>' +
          '<tr><th>الحالة</th><td>' + p.cond + '</td></tr>' +
          '<tr><th>مؤشر الحمولة / السرعة</th><td>' + (p.load || '—') + '</td></tr>' +
          '<tr><th>سنة الإنتاج</th><td>—</td></tr>' +
          '<tr><th>بلد المنشأ</th><td>—</td></tr>' +
          '<tr><th>الضمان</th><td>حسب الموزّع</td></tr>' +
        '</table>' +
        '<div class="sec-head" style="margin-top:26px"><h2>منتجات تانية</h2></div>' +
        '<div class="grid">' + others.map(card).join('') + '</div>' +
      '</div></section>';

    var qtyEl = root.querySelector('[data-qty]');
    var ask = root.querySelector('#ask-main');
    function paint() {
      qtyEl.textContent = num(qty);
      ask.setAttribute('href', wa(askText(p, qty)));
    }
    root.querySelectorAll('[data-q]').forEach(function (b) {
      b.addEventListener('click', function () {
        qty = Math.max(1, Math.min(8, qty + parseInt(b.getAttribute('data-q'), 10)));
        paint();
      });
    });
    paint();
  }

  /* عدد مكتوب بالحروف لحد عشرة — عشان الرقم ٥ في الخط العربي بيتقري غلط كأنه صفر */
  function arCount(n) {
    var w = ['', 'قطعة واحدة', 'قطعتين', 'ثلاث قطع', 'أربع قطع', 'خمس قطع',
             'ست قطع', 'سبع قطع', 'ثماني قطع', 'تسع قطع', 'عشر قطع'];
    return (n >= 1 && n <= 10) ? w[n] : num(n) + ' قطعة';
  }

  function pageRims(root) {
    var brands = R.map(function (p) { return p.brand; }).filter(function (b, i, a) { return a.indexOf(b) === i; });
    root.innerHTML = '' +
      '<section style="padding-top:18px"><div class="wrap">' +
        '<h1 style="font-size:23px;margin-bottom:6px">جنوط</h1>' +
        '<p style="color:var(--muted);font-size:13px;margin:0 0 12px">المقاسات والماركات اللي تحت أمثلة للتصميم. ' +
        'ابعتلنا المقاس اللي محتاجه ونجهزلك السعر والمتاح على واتساب.</p>' +
        '<div class="result-line"><b>كل الجنوط</b><span>' + arCount(R.length) + '</span></div>' +
        (R.length ? '<div class="grid">' + R.map(rimCard).join('') + '</div>'
          : '<div class="empty">مفيش جنوط مضافة دلوقتي.<br>اسألنا على واتساب.</div>') +
        '<div class="note" style="margin-top:14px">مفيش أسعار منشورة على الموقع. السعر بيتحدد على واتساب حسب المقاس والماركة.</div>' +
        '<a class="ask ask--big" style="margin-top:14px" href="' + wa('سلام عليكم، عايز أعرف سعر جنوط — من موقع كاوتش مصر') + '">' + ICON_WA + ' اسأل على سعر الجنوط</a>' +
      '</div></section>';
  }

  function pageServices(root) {
    var rows = [
      ['الكاوتش', 'لكل أنواع العربيات والمقاسات'],
      ['الجنوط', 'لكل المقاسات'],
      ['التوصيل', 'لكل محافظات مصر'],
      ['الطلب', 'على واتساب'],
      ['الأسعار', 'بتتحدد على واتساب']
    ];
    root.innerHTML = '<section style="padding-top:18px"><div class="wrap">' +
      '<h1 style="font-size:23px;margin-bottom:6px">الخدمات</h1>' +
      '<p style="color:var(--muted);font-size:13px;margin:0 0 14px">كاوتش وجنوط لكل أنواع العربيات، وتوصيل لكل محافظات مصر. الطلب على واتساب.</p>' +
      '<div class="note">مفيش أسعار منشورة هنا. ابعتلنا المقاس والعدد ونجهزلك السعر على واتساب.</div>' +
      '<table class="spec"><tr><th>إيه اللي متاح</th><td>التفاصيل</td></tr>' +
        rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') +
      '</table>' +
      '<div class="sec-head" style="margin-top:24px"><h2>التركيب</h2><a href="partners.html">الشركات المتعاقدة</a></div>' +
      '<div class="note">التركيب متاح عند شركات متعاقدة معانا — أولها شركة أبناء جابر عوارة في طنطا. وفي محافظات تانية بنساعدك تختار ورشة مناسبة على واتساب.</div>' +
      '<a class="ask ask--big" style="margin-top:18px" href="' + wa('سلام عليكم، عايز أعرف سعر — من موقع كاوتش مصر') + '">' + ICON_WA + ' اسأل على السعر</a>' +
      '</div></section>';
  }

  function pageContact(root) {
    root.innerHTML = '<section style="padding-top:18px"><div class="wrap">' +
      '<h1 style="font-size:23px;margin-bottom:6px">كلّمنا</h1>' +
      '<p style="color:var(--muted);font-size:13px;margin:0 0 10px">بنشحن الكاوتش لكل محافظات مصر، والطلب على واتساب.</p>' +
      '<p style="color:var(--muted);font-size:12px;margin:0 0 16px">التركيب متاح عند <a href="partners.html" style="color:var(--gold);font-weight:700">شركات متعاقدة معانا</a>.</p>' +
      '</div></section>' + contactCard();
  }


  /* ---------- كاوتش حقيقي لكل مقاس ---------- */
  function sizeKeyFromPage() {
    var b = document.querySelector('.szhero .szrow b.sz');
    return b ? b.textContent.trim().replace(/\s+/g, '') : '';
  }
  function renderSizeProducts() {
    var phs = document.querySelectorAll('.szpage .ph');
    for (var pi = 0; pi < phs.length; pi++) { if (phs[pi].parentNode) phs[pi].parentNode.removeChild(phs[pi]); }
    var cat = window.TYRE_CATALOG || {};
    var key = sizeKeyFromPage();
    var list = cat[key] || cat[key.replace('R', 'R')] || null;
    if (!list || !list.length) return;
    var box = document.querySelector('.tyrebox');
    if (box) box.style.display = 'none';
    var ph = document.querySelector('.ph');
    if (ph) ph.style.display = 'none';
    var hero = document.querySelector('.szhero');
    if (!hero) return;
    var grid = '<div class="tyres-block"><div class="tyres-head"><h2>كاوتش بالمقاس ده</h2>' +
      '<span>السعر والتوفر على واتساب</span></div><div class="tyregrid">';
    grid += list.map(function (t) {
      var bname = brandCanon(t.brand_ar), mname = modelFix(t.brand_ar, t.model);
      var txt = 'سلام عليكم، عايز أعرف سعر وتوفر: ' + bname + ' ' + mname + ' — مقاس ' + key + ' — من موقع كاوتش مصر';
      return '<article class="card">' +
        '<div class="card__img">' + brandBadge(bname) +
          '<img class="card__photo" src="' + t.img + '" alt="' + bname + ' ' + mname + '" loading="lazy" decoding="async" width="400" height="400">' +
        '</div>' +
        '<div class="card__body">' +
          '<div class="card__brand">' + bname + '</div>' +
          '<div class="card__name" dir="ltr">' + mname + '</div>' +
          '<div class="card__row"><span class="card__size">' + key + '</span></div>' +
          '<a class="ask" href="' + wa(txt) + '">' + ICON_WA + ' اسأل على السعر</a>' +
        '</div></article>';
    }).join('');
    grid += '</div></div>';
    hero.insertAdjacentHTML('afterend', grid);
  }


  /* شريط لوجوهات الماركات — تحت عنوان المقاس على طول، وكل ماركة بتفتح واتساب بالمقاس */
  function brandLogoOf(b) {
    var L = window.TYRE_BRAND_LOGOS || {}, A = window.TYRE_BRAND_ALIAS || {};
    return L[A[b] || b] || '';
  }
  /* أسماء ماركات مكتوبة بأكتر من شكل في الكتالوج — بتتوحّد عشان الشريط ما يكرّرهاش */
  var BRAND_FIX = {
    'تي': 'تي بي بي', 'تاون': 'تاون هول', 'تاون هول ( تاون هول': 'تاون هول',
    'بريللي': 'بيريللي', 'دانلوب': 'دونلوب', 'ويستليك': 'ويستلايك',
    'لينج لونج تايلاندي': 'لينج لونج', 'كومهو فتنامى': 'كومهو', 'ميشلان اسباني': 'ميشلان',
    'فايرستون اسباني': 'فايرستون', 'نانكانج تايواني': 'نانكانج', 'سيلون صيني': 'سيلون',
    'ترانسميت صيني': 'ترانسميت', 'بلاك هوك صيني': 'بلاك هوك', 'دوبل': 'دوبل كوين',
    'لونج': 'لونج مارش', 'ماكسيس تايلاندي': 'ماكسيس', 'بريدجستون اوروبي': 'بريدجستون'
  };
  function brandCanon(b) {
    if (!b) return '';
    var A = window.TYRE_BRAND_ALIAS || {};
    return BRAND_FIX[b] || A[b] || b;
  }
  /* بعض الموديلات اتقسمت غلط في الكتالوج: الماركة اتقطعت من أول الموديل */
  function modelFix(b, m) {
    if (b === 'تي') return String(m || '').replace(/^بي بي\s*/, '');
    if (b === 'تاون') return String(m || '').replace(/^هول\s*/, '');
    return m;
  }
  function sizeBrandList() {
    var key = sizeKeyFromPage(), out = [], seen = {};
    function push(b) { if (!b) return; var c = brandCanon(b); if (seen[c]) return; seen[c] = 1; out.push(c); }
    ((window.TYRE_SIZE_BRANDS || {})[key] || []).forEach(push);
    var cat = window.TYRE_CATALOG || {};
    (cat[key] || []).forEach(function (t) { push(t.brand_ar); });
    if (!out.length) ((window.TYRE_CATALOG_BRANDS || {})[key] || []).forEach(push);
    return out;
  }
  function renderSizeBrands() {
    if (!window.TYRE_BRAND_LOGOS) return;   /* مستنيين ملف اللوجوهات */
    var list = sizeBrandList();
    if (!list.length) return;
    var h1 = document.querySelector('.szh1');
    if (!h1 || document.querySelector('.brandstrip')) return;
    var key = sizeKeyFromPage();
    var chips = list.map(function (b) {
      var logo = brandLogoOf(b);
      var txt = 'سلام عليكم، عايز أعرف سعر: ' + b + ' — مقاس ' + key + ' — من موقع كاوتش مصر';
      var inner = logo
        ? '<img class="brandstrip__logo" src="' + logo + '" alt="' + b + '" loading="lazy" width="140" height="40">'
        : '<span class="brandstrip__txt">' + b + '</span>';
      return '<a class="brandstrip__chip" href="' + wa(txt) + '" aria-label="' + b + '">' + inner + '</a>';
    }).join('');
    h1.insertAdjacentHTML('afterend',
      '<div class="brandstrip"><div class="brandstrip__head">الماركات المتاحة في المقاس ده</div>' +
      '<div class="brandstrip__row">' + chips + '</div></div>');
  }

  /* ---------- صفحات الفوتر (من نحن، السياسات، الدعم…) ---------- */
  function pageDoc(root) {
    var slug = document.body.getAttribute('data-doc') || '';
    var D = (window.DOCS || {})[slug];
    if (!D) {
      root.innerHTML = '<section style="padding-top:18px"><div class="wrap">' +
        '<h1 style="font-size:23px;margin-bottom:6px">الصفحة مش موجودة</h1>' +
        '<p style="color:var(--muted);font-size:13px;margin:0 0 14px">يمكن اللينك قديم. ارجع للرئيسية أو كلّمنا على واتساب.</p>' +
        '<a class="btn btn--ghost" href="index.html">الرئيسية</a></div></section>';
      return;
    }
    root.innerHTML = '<section class="doc"><div class="wrap">' +
      '<nav class="crumbs"><a href="index.html">الرئيسية</a><span>›</span><span>' + D.title + '</span></nav>' +
      '<h1 class="doc__h1">' + D.title + ' — كاوتش مصر</h1>' +
      (D.lead ? '<p class="doc__lead">' + D.lead + '</p>' : '') +
      '<div class="doc__body">' + D.body + '</div>' +
      '</div></section>';
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    var top = document.getElementById('chrome-top');
    if (top) top.innerHTML = header();
    var root = document.getElementById('page');
    if (page === 'index') pageIndex(root);
    else if (page === 'results') pageResults(root);
    else if (page === 'product') pageProduct(root);
    else if (page === 'rims') pageRims(root);
    else if (page === 'services') pageServices(root);
    else if (page === 'contact') pageContact(root);
    else if (page === 'partners') pagePartners(root);
    else if (page === 'doc') pageDoc(root);
    if (top) top.insertAdjacentHTML('afterend', tabbar());
    var bot = document.getElementById('chrome-bottom');
    if (bot) bot.innerHTML = footer();
    /* زرار واتساب واحد: كل زرار واتساب في الموقع بيفتح شيت فيه الرقمين، والزبون يختار. */
    document.body.insertAdjacentHTML('beforeend', waSheet());
    document.body.insertAdjacentHTML('beforeend', founderSheet());
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[data-foundopen]')) { e.preventDefault(); openFounder(); return; }
      if (t && t.closest && t.closest('[data-foundclose]')) { e.preventDefault(); closeFounder(); return; }
      if (t && t.closest && t.closest('[data-waclose]')) { e.preventDefault(); closeSheet(); return; }
      var a = t && t.closest ? t.closest('a[href*="wa.me/"]') : null;
      if (!a || (a.closest && a.closest('#washeet'))) return;
      if (a.hasAttribute('data-direct')) return;
      e.preventDefault();
      openSheet(a.getAttribute('href'));
    }, false);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeSheet(); closeFounder(); } });
    /* كلّمنا في كل صفحة: في صفحة المقاس تتحط تحت زرار السعر على طول، وفي باقي الصفحات فوق الفوتر.
       وكل زرار واتساب في صفحة المقاس بياخد المقاس نفسه في الرسالة. */
    var sizeMsg = '';
    if (page === 'size') {
      var sk = sizeKeyFromPage();
      if (sk) sizeMsg = 'سلام عليكم، عايز أعرف سعر كاوتش مقاس ' + sk + ' — من موقع كاوتش مصر';
    }
    if (sizeMsg) {
      var hwa = document.querySelector('#chrome-top .iconbtn--wa');
      if (hwa) { hwa.setAttribute('href', wa(sizeMsg)); hwa.setAttribute('aria-label', 'واتساب ' + WA_DISP); }
      Array.prototype.forEach.call(document.querySelectorAll('#chrome-bottom [data-wa]'), function (a) { a.setAttribute('data-wa', sizeMsg); });
      Array.prototype.forEach.call(document.querySelectorAll('#chrome-bottom [data-wa2]'), function (a) { a.setAttribute('data-wa2', sizeMsg); });
    }
    if (page !== 'contact') {
      var chtml = contactCard(sizeMsg);
      var sizeAnchor = (page === 'size')
        ? (document.querySelector('.szpage .sznote') || document.querySelector('.szpage .ask--big'))
        : null;
      if (sizeAnchor) sizeAnchor.insertAdjacentHTML('afterend', chtml);
      else if (bot) bot.insertAdjacentHTML('afterbegin', chtml);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.tyrebox'), function (b) {
      b.innerHTML = TYRE_SVG;
    });
    if (page === 'size') {
      var TYRE_FILES = {"205/55R16": "tyres.js", "195/65R15": "tyres.js", "205/60R16": "tyres.js", "185/65R15": "tyres2.js", "195/60R15": "tyres2.js", "185/65R14": "tyres2.js", "215/70R15": "tyres3.js", "225/70R15": "tyres3.js", "165/70R13": "tyres3.js", "185/60R13": "tyres3.js", "185/70R13": "tyres3.js", "175/65R14": "tyres4.js", "185/60R14": "tyres4.js", "185/70R14": "tyres4.js", "195/70R14": "tyres4.js", "205/65R15": "tyres5.js", "205/70R15": "tyres5.js", "195/55R16": "tyres5.js", "195/60R16": "tyres5.js", "215/60R16": "tyres6.js", "215/65R16": "tyres6.js", "205/55R17": "tyres6.js", "215/45R17": "tyres6.js", "215/50R17": "tyres7.js", "215/55R17": "tyres7.js", "215/60R17": "tyres7.js", "225/45R17": "tyres7.js", "225/50R17": "tyres8.js", "225/55R17": "tyres8.js", "245/45R17": "tyres8.js", "225/45R18": "tyres8.js", "225/50R18": "tyres9.js", "225/55R18": "tyres9.js", "235/45R18": "tyres9.js", "235/55R18": "tyres9.js", "245/45R18": "tyres10.js", "195R14C": "tyres11.js", "195R15C": "tyres11.js", "205R16C": "tyres11.js", "215/70R15C": "tyres11.js", "225/70R15C": "tyres11.js", "315/80R22.5": "tyres12.js", "385/65R22.5": "tyres12.js", "750R16": "tyres12.js", "750R16C": "tyres12.js", "10-16.5": "tyres13.js", "17.5-25": "tyres13.js", "28x9-15": "tyres13.js", "6.50-10": "tyres13.js", "7.00-12": "tyres13.js", "7.00-15": "tyres13.js", "8.25-15": "tyres13.js", "2.75-18": "tyres14.js", "3.00-10": "tyres14.js", "4.50-12": "tyres14.js", "90/100-16": "tyres14.js", "175/70R13": "tyres15.js", "1000R20": "tyres16.js", "1200R20": "tyres16.js", "1200R24": "tyres16.js", "165/60R14": "tyres16.js", "175/70R12": "tyres17.js", "175/70R14": "tyres17.js", "175/80R14": "tyres17.js", "185/80R14": "tyres17.js", "195/50R15": "tyres17.js", "195/55R15": "tyres18.js", "195/70R15": "tyres18.js", "205/45R16": "tyres18.js", "205/45R17": "tyres18.js", "205/50R16": "tyres18.js", "205/60R15": "tyres19.js", "205/65R16": "tyres19.js", "205/75R14C": "tyres19.js", "205/75R16": "tyres19.js", "215/45R16": "tyres19.js", "215/55R16": "tyres20.js", "215/65R17": "tyres20.js", "215/70R16": "tyres20.js", "215/70R17.5": "tyres20.js", "215/75R17.5": "tyres21.js", "225/40R18": "tyres21.js", "225/40R19": "tyres21.js", "225/45R19": "tyres21.js", "225/55R16": "tyres22.js", "225/60R17": "tyres22.js", "225/65R17": "tyres22.js", "225/70R17": "tyres22.js", "235/45R17": "tyres23.js", "235/50R18": "tyres23.js", "235/50R19": "tyres23.js", "235/55R17": "tyres23.js", "235/55R19": "tyres23.js", "235/60R16": "tyres24.js", "235/60R17": "tyres24.js", "235/60R18": "tyres24.js", "235/65R16": "tyres24.js", "235/65R17": "tyres25.js", "235/70R16": "tyres25.js", "235/75R15": "tyres25.js", "235/85R16": "tyres26.js", "245/40R18": "tyres26.js", "245/40R19": "tyres26.js", "245/45R19": "tyres26.js", "245/45R20": "tyres27.js", "245/65R17": "tyres27.js", "245/70R16": "tyres27.js", "245/70R17": "tyres27.js", "245/75R16": "tyres27.js", "255/35R19": "tyres28.js", "255/45R19": "tyres28.js", "255/70R15": "tyres28.js", "255/70R16": "tyres28.js", "265/50R20": "tyres28.js", "265/60R18": "tyres29.js", "265/65R17": "tyres29.js", "265/65R18": "tyres29.js", "265/70R15": "tyres29.js", "265/70R16": "tyres30.js", "265/75R16": "tyres30.js", "275/40R22": "tyres30.js", "275/45R21": "tyres30.js", "275/50R20": "tyres30.js", "275/70R16": "tyres31.js", "275/70R18": "tyres31.js", "285/50R20": "tyres31.js", "285/60R18": "tyres31.js", "285/65R17": "tyres32.js", "285/70R17": "tyres32.js", "31x10.5-15": "tyres32.js", "325/95R24": "tyres32.js", "33x12.5-15": "tyres33.js", "35x12.5-17": "tyres33.js", "5.00-15": "tyres33.js", "6.00-16": "tyres33.js", "700R16": "tyres33.js", "750R20": "tyres33.js", "8.15-15": "tyres33.js", "8.25R16": "tyres34.js", "900R20": "tyres34.js"};
      var sizeKey = sizeKeyFromPage();
      function loadJS(src, cb) {
        var sc = document.createElement('script');
        sc.src = src; sc.onload = cb; sc.onerror = cb;
        document.body.appendChild(sc);
      }
      /* sizedata.js: ماركات كل مقاس + ملف الموديلات الإضافي. بعدها اللوجوهات، بعدها الكتالوج، وبعدين الموديلات الإضافية */
      loadJS('sizedata.js', function () {
        loadJS('brandlogos.js', function () {
          loadJS('brands.js', function () {
            var tsrc = TYRE_FILES[sizeKey];
            var afterBase = function () {
              var addf = (window.TYRE_ADD_FILE || {})[sizeKey];
              if (addf) loadJS(addf, function () { renderSizeProducts(); renderSizeBrands(); });
              else { renderSizeProducts(); renderSizeBrands(); }
            };
            if (tsrc) loadJS(tsrc, afterBase); else afterBase();
          });
        });
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-wa]'), function (a) {
      var msg = normalizeGreeting(a.getAttribute('data-wa'));
      a.setAttribute('data-wa', msg);
      a.setAttribute('href', wa(msg));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wa2]'), function (a) {
      var msg = normalizeGreeting(a.getAttribute('data-wa2'));
      a.setAttribute('data-wa2', msg);
      a.setAttribute('href', wa2(msg));
    });
  });
})();

