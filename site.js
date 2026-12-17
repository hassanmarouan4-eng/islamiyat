// الصفحات العامة القابلة للفهرسة: المقالات، الألعاب التعليمية، الصفحات القانونية، خريطة الموقع
import { SITE } from './site_data.js';
import { LESSONS } from './lessons_index.js';

const NAME = 'منصة دروسي';
const e = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const CSS = `
:root{--bg:#F3F8F5;--surface:#fff;--ink:#0B2A22;--muted:#4D6359;--line:#D3E3DB;--bar:#064E3B;--primary:#047857;--gold:#F59E0B;--gold-soft:#FEF3C7;--ok:#0F7A4D;--ok-soft:#D9F5E6;--bad:#B42318;--bad-soft:#FBE4E1}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:"IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;font-size:17px;line-height:1.9;direction:rtl}
a{color:var(--primary)}h1,h2,h3{font-family:"Alexandria","IBM Plex Sans Arabic",sans-serif;line-height:1.35;color:var(--ink)}
.top{background:var(--bar);color:#ECFDF5}.top .w{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;min-height:62px}
.top a{color:#ECFDF5;text-decoration:none;font-weight:600}.brand{font-family:"Alexandria",sans-serif;font-size:1.25rem;margin-inline-end:auto}
.w{max-width:880px;margin:0 auto;padding:0 18px}.wide{max-width:1120px}
.crumb{font-size:.9rem;color:var(--muted);margin:22px 0 4px}.crumb a{text-decoration:none}
article,.card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:26px clamp(16px,4vw,38px);margin:14px 0 28px}
article h1{font-size:clamp(1.6rem,4vw,2.2rem);margin:0 0 8px}.lead{color:var(--muted);margin:0 0 18px}
article h2{font-size:1.3rem;margin:26px 0 8px}article ul{padding-inline-start:22px}article li{margin:6px 0}
.ex{background:var(--gold-soft);border-inline-start:5px solid var(--gold);border-radius:12px;padding:12px 16px;margin:16px 0}.ex b{color:#8A4B08}.ex p{margin:6px 0 0}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));margin:12px 0 30px}
.tile{display:block;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;text-decoration:none;color:var(--ink)}
.tile:hover{border-color:var(--primary)}.tile h3{font-size:1.08rem;margin:0 0 6px}.tile p{margin:0;font-size:.92rem;color:var(--muted);line-height:1.7}
.tag{display:inline-block;background:var(--ok-soft);color:var(--ok);border-radius:99px;padding:1px 10px;font-size:.8rem;font-weight:600;margin-bottom:6px}
.sec{font-size:1.35rem;margin:30px 0 4px}
.quiz{background:var(--surface);border:2px solid var(--primary);border-radius:16px;padding:20px;margin:20px 0 30px}
.qhead{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-weight:700;color:var(--primary)}
.qq{font-size:1.25rem;font-weight:700;margin:14px 0}.opts{display:grid;gap:10px}
.opt{border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:12px 14px;text-align:start;font:inherit;cursor:pointer}
.opt.ok{background:var(--ok-soft);border-color:var(--ok)}.opt.no{background:var(--bad-soft);border-color:var(--bad)}
.expl{margin:12px 0 0;padding:10px 14px;border-radius:10px;background:var(--gold-soft)}
.btn{display:inline-block;border:0;border-radius:12px;padding:10px 18px;font:600 1rem inherit;cursor:pointer;background:var(--primary);color:#fff;text-decoration:none;margin:12px 6px 0 0}
.btn.ghost{background:transparent;color:var(--primary);border:1px solid var(--primary)}
.show{position:fixed;inset:0;background:#06140F;color:#fff;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center}
.show .qq{font-size:clamp(1.6rem,4vw,2.8rem);color:#fff}.show .opt{font-size:clamp(1.1rem,2.6vw,1.6rem);background:#10261E;color:#fff;border-color:#2C4A3E;min-width:min(90vw,640px)}
.show .opt.ok{background:#0F7A4D}.show .expl{color:#1b1300}
footer{background:var(--bar);color:#ECFDF5;margin-top:30px;font-size:.92rem}footer .w{padding:24px 18px;display:flex;flex-wrap:wrap;gap:10px 22px}footer a{color:#ECFDF5}
.ad{margin:18px 0;min-height:90px}
@font-face{font-family:"KFWarsh";src:url(/fonts/warsh.woff2) format("woff2");font-display:swap}
.q{font-family:"KFWarsh","Amiri Quran","Noto Naskh Arabic",serif;font-size:1.15em;line-height:2.2;color:#064E3B;font-size:1.4em}
.tw td:empty{border-top-color:transparent}.cov{margin:18px 0}.cov svg{width:100%;height:auto;display:block}
.mm{margin:24px 0;padding:18px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(180deg,#F0FDF4,#fff)}.mm-c{width:max-content;max-width:90%;margin:0 auto 18px;background:#064E3B;color:#fff;font-weight:700;font-size:1.15rem;padding:12px 26px;border-radius:99px;box-shadow:0 6px 18px rgba(6,78,59,.25);position:relative}.mm-c:after{content:"";position:absolute;left:50%;bottom:-18px;height:18px;border-right:2px dashed #94A3B8}
.mm-b{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;border-top:2px dashed #94A3B8;padding-top:16px}.mm-n{background:#fff;border:2px solid var(--c);border-radius:14px;padding:10px 12px}.mm-n b{display:block;color:#fff;background:var(--c);margin:-10px -12px 8px;padding:8px 12px;border-radius:11px 11px 0 0}.mm-n ul{margin:0;padding-inline-start:18px}.mm-n li::marker{color:var(--c)}.mm figcaption,.inf figcaption{text-align:center;color:var(--muted);font-size:.85rem;margin-top:10px}
.inf{margin:24px 0;padding:18px;border-radius:18px;background:#FFFBEB;border:1px solid #FDE68A}.inf-t{font-weight:700;font-size:1.1rem;margin-bottom:12px;color:#92400E}.inf ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.inf li{background:#fff;border-radius:14px;padding:12px;border-top:4px solid var(--c)}.inf li span{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;font-weight:700;margin-inline-end:8px}.inf li p{margin:6px 0 0;font-size:.95rem}
.tw{overflow-x:auto;margin:14px 0}.tw table{border-collapse:collapse;width:100%}.tw td{border:1px solid var(--line);padding:10px 12px;vertical-align:top;background:#FBFDFC}
article h2{color:var(--primary)}.meta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.meta span{background:var(--ok-soft);color:var(--ok);border-radius:99px;padding:2px 12px;font-size:.85rem;font-weight:600}
.cta{background:var(--gold-soft);border:1px solid #F5D27A;border-radius:14px;padding:16px 18px;margin:20px 0}.lv{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 18px}.lv a{background:var(--surface);border:1px solid var(--line);border-radius:99px;padding:6px 14px;text-decoration:none;font-weight:600}
[dir=ltr] article,article.ltr{direction:ltr;text-align:left}
`;

function layout({ title, desc, path, body, origin, jsonld }) {
  const url = origin + path;
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<title>' + e(title) + ' | ' + NAME + '</title>'
    + '<meta name="description" content="' + e(desc) + '">'
    + '<link rel="canonical" href="' + e(url) + '">'
    + '<meta property="og:title" content="' + e(title) + '"><meta property="og:description" content="' + e(desc) + '"><meta property="og:type" content="article"><meta property="og:url" content="' + e(url) + '">'
    + '<link rel="icon" href="/icon.svg" type="image/svg+xml">'
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap">'
    + (SITE_ADS ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + SITE_ADS + '" crossorigin="anonymous"></script>' : '')
    + (jsonld ? '<script type="application/ld+json">' + JSON.stringify(jsonld) + '</script>' : '')
    + '<style>' + CSS + '</style></head><body>'
    + '<header class="top"><div class="w wide"><a class="brand" href="/">' + NAME + '</a>'
    + '<a href="/">الرئيسية</a><a href="/lessons">ملخصات الدروس</a><a href="/blog">مقالات تربوية</a><a href="/games">ألعاب تعليمية</a><a href="/about">من نحن</a><a href="/contact">اتصل بنا</a></div></header>'
    + '<main class="w' + (path === '/blog' || path === '/games' || path.startsWith('/lessons') ? ' wide' : '') + '">' + body + '</main>'
    + '<footer><div class="w wide"><span>© ' + new Date().getFullYear() + ' ' + NAME + ' — الأستاذ حسن مروان</span>'
    + '<a href="/about">من نحن</a><a href="/privacy">سياسة الخصوصية</a><a href="/terms">شروط الاستخدام</a><a href="/contact">اتصل بنا</a><a href="/lessons">ملخصات الدروس</a><a href="/blog">المقالات</a><a href="/games">الألعاب</a><a href="/sitemap.xml">خريطة الموقع</a></div></footer>'
    + '</body></html>';
}
let SITE_ADS = '';

// المقالات المجدولة لا تظهر قبل تاريخ نشرها (يُحسب التاريخ عند كل طلب)
const today = () => new Date().toISOString().slice(0, 10);
const PUB = () => { const t = today(); return SITE.articles.filter(a => !a.date || a.date <= t).sort((x, y) => (y.date || '').localeCompare(x.date || '')); };
const fmtDate = d => { const m = ['يناير','فبراير','مارس','أبريل','ماي','يونيو','يوليوز','غشت','شتنبر','أكتوبر','نونبر','دجنبر']; const [y, mo, da] = d.split('-'); return +da + ' ' + m[+mo - 1] + ' ' + y; };

function blogIndex() {
  let b = '<p class="crumb"><a href="/">الرئيسية</a> › المقالات</p><h1>مقالات تربوية للأستاذ</h1>'
    + '<p class="lead">مقالات عملية في تدبير القسم والزمن، وطرق التدريس الحديثة وكيفية تنزيلها في القسم المغربي، بأمثلة واقعية مبسطة.</p>';
  const P = PUB();
  b += '<h2 class="sec">أحدث المقالات</h2><div class="grid">' + P.slice(0, 3).map(a => '<a class="tile" href="/blog/' + a.slug + '"><span class="tag">' + fmtDate(a.date) + '</span><h3>' + e(a.title) + '</h3><p>' + e(a.desc) + '</p></a>').join('') + '</div>';
  for (const c of [...new Set(P.map(a => a.cat))]) {
    b += '<h2 class="sec">' + e(c) + '</h2><div class="grid">'
      + P.filter(a => a.cat === c).map(a => '<a class="tile" href="/blog/' + a.slug + '"><h3>' + e(a.title) + '</h3><p>' + e(a.desc) + '</p></a>').join('') + '</div>';
  }
  b += '<h2 class="sec">ألعاب تعليمية في الثقافة العامة</h2><div class="grid">'
    + SITE.games.map(g => '<a class="tile" href="/games/' + g.slug + '"><span class="tag">لعبة + مقال</span><h3>' + e(g.title) + '</h3><p>' + e(g.desc) + '</p></a>').join('') + '</div>';
  return { title: 'مقالات تربوية: تدبير القسم وطرق التدريس', desc: 'مقالات عملية للأساتذة في تدبير القسم والزمن وطرق التدريس الحديثة بأمثلة من القسم المغربي.', body: b };
}

function articlePage(a, origin) {
  const P = PUB(); let rel = P.filter(x => x.cat === a.cat && x.slug !== a.slug).slice(0, 3);
  if (rel.length < 3) rel = rel.concat(P.filter(x => x.cat !== a.cat).slice(0, 3 - rel.length));
  const b = '<p class="crumb"><a href="/">الرئيسية</a> › <a href="/blog">المقالات</a> › ' + e(a.cat) + '</p>'
    + '<article><span class="tag">' + e(a.cat) + '</span><h1>' + e(a.title) + '</h1><p class="lead">' + e(a.desc) + '</p>'
    + '<p class="lead" style="font-size:.9rem">بقلم: الأستاذ حسن مروان' + (a.date ? ' · نُشر في ' + fmtDate(a.date) : '') + '</p>' + (a.cover || '') + a.body + '</article>'
    + '<h2 class="sec">مقالات ذات صلة</h2><div class="grid">' + rel.map(x => '<a class="tile" href="/blog/' + x.slug + '"><h3>' + e(x.title) + '</h3><p>' + e(x.desc) + '</p></a>').join('') + '</div>';
  return { title: a.title, desc: a.desc, body: b, jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'ar', datePublished: a.date, dateModified: a.date, author: { '@type': 'Person', name: 'حسن مروان' }, publisher: { '@type': 'Organization', name: NAME }, mainEntityOfPage: origin + '/blog/' + a.slug } };
}

function gamesIndex() {
  const b = '<p class="crumb"><a href="/">الرئيسية</a> › الألعاب التعليمية</p><h1>ألعاب تعليمية في الثقافة العامة</h1>'
    + '<p class="lead">لكل لعبة مقال قصير يُقرأ أولا، ثم أسئلة تفاعلية مع التصحيح والشرح. ويمكن للأستاذ عرضها على المسلاط في «وضع العرض» لمسابقة بين فريقين.</p>'
    + '<div class="grid">' + SITE.games.map(g => '<a class="tile" href="/games/' + g.slug + '"><span class="tag">' + g.qs.length + ' سؤالا</span><h3>' + e(g.title) + '</h3><p>' + e(g.desc) + '</p></a>').join('') + '</div>';
  return { title: 'ألعاب تعليمية: تاريخ، جغرافيا، ثقافة إسلامية، تربية على المواطنة', desc: 'ألعاب تفاعلية في الثقافة العامة للتلاميذ، تسبقها مقالات مبسطة.', body: b };
}

const QUIZ_JS = `
(function(){var D=JSON.parse(document.getElementById('qd').textContent),i=0,score=0,box=document.getElementById('quiz'),show=false;
function sh(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1));var t=a[k];a[k]=a[j];a[j]=t}return a}
D.forEach(function(q){q.o=q.o.map(function(t,k){return{t:t,c:k===q.a}});sh(q.o)});
function render(){var q=D[i];if(!q){box.innerHTML='<div class="qhead"><span>انتهت اللعبة</span></div><p class="qq">نتيجتك: '+score+' من '+D.length+'</p><button class="btn" id="again">إعادة اللعبة</button>'+(show?'<button class="btn ghost" id="exit">خروج من وضع العرض</button>':'');document.getElementById('again').onclick=function(){i=0;score=0;render()};var x=document.getElementById('exit');if(x)x.onclick=toggle;return}
box.innerHTML='<div class="qhead"><span>السؤال '+(i+1)+' من '+D.length+'</span><span>النقاط: '+score+'</span></div><p class="qq"></p><div class="opts"></div><div id="ex"></div>'+(show?'<button class="btn ghost" id="exit">خروج من وضع العرض</button>':'');
box.querySelector('.qq').textContent=q.q;var os=box.querySelector('.opts');
q.o.forEach(function(o){var b=document.createElement('button');b.className='opt';b.textContent=o.t;b.onclick=function(){if(os.dataset.done)return;os.dataset.done=1;if(o.c){score++;b.classList.add('ok')}else{b.classList.add('no');[].forEach.call(os.children,function(c,k){if(q.o[k].c)c.classList.add('ok')})}
var ex=document.getElementById('ex');ex.innerHTML='<p class="expl"></p><button class="btn" id="nx">'+(i+1<D.length?'السؤال التالي':'النتيجة')+'</button>';ex.querySelector('.expl').textContent=(o.c?'أحسنت! ':'الجواب الصحيح مظلل. ')+q.e;document.getElementById('nx').onclick=function(){i++;render()}};os.appendChild(b)});
var x=document.getElementById('exit');if(x)x.onclick=toggle}
function toggle(){show=!show;box.classList.toggle('show',show);render()}
document.getElementById('present').onclick=toggle;render()})();`;

function gamePage(g) {
  const b = '<p class="crumb"><a href="/">الرئيسية</a> › <a href="/games">الألعاب التعليمية</a></p>'
    + '<article><span class="tag">مقال يسبق اللعبة</span><h1>' + e(g.title) + '</h1><p class="lead">' + e(g.desc) + '</p>' + g.body + '</article>'
    + '<h2 class="sec">ابدأ اللعبة</h2><p>اقرأ المقال أعلاه أولا. ولعرض اللعبة على المسلاط في القسم:</p><button class="btn ghost" id="present" type="button">وضع العرض (المسلاط)</button>'
    + '<div class="quiz" id="quiz"><noscript>' + g.qs.map((q, k) => '<p><b>' + (k + 1) + '. ' + e(q.q) + '</b><br>الجواب: ' + e(q.o[q.a]) + ' — ' + e(q.e) + '</p>').join('') + '</noscript></div>'
    + '<script type="application/json" id="qd">' + JSON.stringify(g.qs).replace(/</g, '\\u003c') + '</script><script>' + QUIZ_JS + '</script>'
    + '<h2 class="sec">ألعاب أخرى</h2><div class="grid">' + SITE.games.filter(x => x.slug !== g.slug).map(x => '<a class="tile" href="/games/' + x.slug + '"><h3>' + e(x.title) + '</h3><p>' + e(x.desc) + '</p></a>').join('') + '</div>';
  return { title: g.title, desc: g.desc, body: b };
}

function staticPage(k) {
  const p = SITE.pages[k];
  return { title: p.title, desc: p.desc, body: '<p class="crumb"><a href="/">الرئيسية</a> › ' + e(p.title) + '</p><article><h1>' + e(p.title) + '</h1>' + p.body + '</article>' };
}

export function sitemap(origin) {
  const lv = [];
  for (const l in LEVELS) { if (L.some(x => x.level === l)) lv.push('/lessons/level/' + l); for (const s in SUBJECTS) if (L.some(x => x.level === l && x.subject === s)) lv.push('/lessons/level/' + l + '/' + s); }
  const u = ['/', '/lessons', '/blog', '/games', '/about', '/privacy', '/terms', '/contact']
    .concat(lv, L.map(x => '/lessons/' + x.id), SITE.games.map(g => '/games/' + g.slug));
  const art = PUB();
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + u.map(p => '<url><loc>' + origin + p + '</loc><lastmod>' + UPDATED + '</lastmod></url>').join('')
    + art.map(a => '<url><loc>' + origin + '/blog/' + a.slug + '</loc><lastmod>' + (a.date || UPDATED) + '</lastmod></url>').join('') + '</urlset>';
}


// ============ ملخصات الدروس العامة (محتوى أصلي قابل للفهرسة) ============
export const LEVELS = { '1ac': 'الأولى إعدادي', '2ac': 'الثانية إعدادي', '3ac': 'الثالثة إعدادي', tc: 'الجذع المشترك', '1bac': 'الأولى باكالوريا', '2bac': 'الثانية باكالوريا' };
export const SUBJECTS = { islamic: 'التربية الإسلامية', arabic: 'اللغة العربية', french: 'اللغة الفرنسية', english: 'اللغة الإنجليزية', math: 'الرياضيات', physics: 'الفيزياء والكيمياء', svt: 'علوم الحياة والأرض', social: 'الاجتماعيات', philo: 'الفلسفة', info: 'المعلوميات' };
const LTR = { french: 1, english: 1, math: 1, physics: 1, svt: 1, info: 1 };
const UPDATED = '2026-12-16';
const L = LESSONS.map(r => ({ id: r[0], title: r[1], subject: r[2], level: r[3], sem: r[4], desc: r[5] }));
const lessonTile = x => '<a class="tile" href="/lessons/' + x.id + '"><span class="tag">' + e(SUBJECTS[x.subject]) + ' · الدورة ' + (x.sem || 1) + '</span><h3' + (LTR[x.subject] ? ' dir="ltr" style="text-align:left"' : '') + '>' + e(x.title) + '</h3><p' + (LTR[x.subject] ? ' dir="ltr" style="text-align:left"' : '') + '>' + e(x.desc.slice(0, 120)) + '…</p></a>';

function lessonsIndex() {
  let b = '<p class="crumb"><a href="/">الرئيسية</a> › ملخصات الدروس</p><h1>ملخصات الدروس حسب المستوى والمادة</h1>'
    + '<p class="lead">' + L.length + ' ملخصا مكتوبا ومراجعا وفق المنهاج المغربي الرسمي، من الأولى إعدادي إلى الثانية باكالوريا: أهداف الدرس، والمفاهيم الأساسية، والقواعد التي يجب حفظها، وتمارين تطبيقية مع حلولها. تُقرأ كلها مجانا، ويجد المشترك في المنصة الجذاذات وأوراق الأنشطة والعروض المرافقة لكل درس.</p>'
    + '<p class="lead" style="font-size:.9rem">آخر تحديث: ' + UPDATED + ' · إعداد ومراجعة: الأستاذ حسن مروان</p>';
  for (const lv in LEVELS) {
    const xs = L.filter(x => x.level === lv); if (!xs.length) continue;
    const subs = [...new Set(xs.map(x => x.subject))];
    b += '<h2 class="sec"><a href="/lessons/level/' + lv + '" style="text-decoration:none">' + e(LEVELS[lv]) + '</a> <small style="font-size:.9rem;color:var(--muted)">(' + xs.length + ' درسا)</small></h2><div class="lv">'
      + subs.map(s => '<a href="/lessons/level/' + lv + '/' + s + '">' + e(SUBJECTS[s]) + ' (' + xs.filter(x => x.subject === s).length + ')</a>').join('') + '</div>';
  }
  return { title: 'ملخصات الدروس لجميع المستويات — الإعدادي والثانوي التأهيلي', desc: 'ملخصات دروس مجانية وفق المنهاج المغربي من الأولى إعدادي إلى الثانية باكالوريا، مع تمارين تطبيقية وحلولها.', body: b };
}

function levelPage(lv, sub) {
  if (!LEVELS[lv] || (sub && !SUBJECTS[sub])) return null;
  const xs = L.filter(x => x.level === lv && (!sub || x.subject === sub)); if (!xs.length) return null;
  const name = LEVELS[lv] + (sub ? ' — ' + SUBJECTS[sub] : '');
  let b = '<p class="crumb"><a href="/">الرئيسية</a> › <a href="/lessons">ملخصات الدروس</a> › ' + (sub ? '<a href="/lessons/level/' + lv + '">' + e(LEVELS[lv]) + '</a> › ' + e(SUBJECTS[sub]) : e(LEVELS[lv])) + '</p>'
    + '<h1>ملخصات دروس ' + e(name) + '</h1><p class="lead">' + xs.length + ' ملخصا مرتبة حسب الدورة وتسلسل الدروس في المقرر، مع تمارين محلولة في آخر كل ملخص.</p>';
  const subs = sub ? [sub] : [...new Set(xs.map(x => x.subject))];
  for (const s of subs) for (const sem of [1, 2]) {
    const ys = xs.filter(x => x.subject === s && (x.sem || 1) === sem); if (!ys.length) continue;
    b += '<h2 class="sec">' + e(SUBJECTS[s]) + ' — الدورة ' + (sem === 1 ? 'الأولى' : 'الثانية') + '</h2><div class="grid">' + ys.map(lessonTile).join('') + '</div>';
  }
  return { title: 'ملخصات دروس ' + name, desc: 'ملخصات دروس ' + name + ' وفق المنهاج المغربي مع تمارين تطبيقية وحلولها.', body: b };
}

async function lessonPage(x, origin, env) {
  let d = null;
  try { const r = await env.ASSETS.fetch(new Request('https://assets.local/seo/' + x.id + '.json')); if (r.ok) d = await r.json(); } catch (err) {}
  if (!d) return null;
  const ltr = LTR[x.subject];
  const same = L.filter(y => y.level === x.level && y.subject === x.subject);
  const k = same.findIndex(y => y.id === x.id), prev = same[k - 1], next = same[k + 1];
  const relTypes = { jathatha: 'جذاذة الدرس', tamrin: 'ورقة الأنشطة والتمارين', presentation: 'عرض تقديمي', summary: 'ملخص' };
  const rel = (d.related || []).map(r => relTypes[r.type]).filter(Boolean);
  const b = '<p class="crumb"><a href="/">الرئيسية</a> › <a href="/lessons">ملخصات الدروس</a> › <a href="/lessons/level/' + x.level + '">' + e(LEVELS[x.level]) + '</a> › <a href="/lessons/level/' + x.level + '/' + x.subject + '">' + e(SUBJECTS[x.subject]) + '</a></p>'
    + '<article' + (ltr ? ' class="ltr" dir="ltr"' : '') + '><h1>' + e(x.title) + '</h1>'
    + '<div class="meta" dir="rtl"><span>' + e(SUBJECTS[x.subject]) + '</span><span>' + e(LEVELS[x.level]) + '</span><span>الدورة ' + (x.sem === 2 ? 'الثانية' : 'الأولى') + '</span><span>إعداد: الأستاذ حسن مروان</span><span>تحديث: ' + UPDATED + '</span></div>'
    + d.html + '</article>'
    + '<div class="cta"><b>مرافقات هذا الدرس على المنصة</b><p style="margin:6px 0 0">' + (rel.length ? 'يتوفر لهذا الدرس أيضا: ' + rel.join('، ') + '. ' : '') + 'تُفتح من <a href="/">مكتبة منصة دروسي</a> باختيار المستوى والمادة.</p></div>'
    + '<p>' + (prev ? '<a class="btn ghost" href="/lessons/' + prev.id + '">→ الدرس السابق</a>' : '') + (next ? '<a class="btn ghost" href="/lessons/' + next.id + '">الدرس التالي ←</a>' : '') + '</p>'
    + '<h2 class="sec">دروس أخرى في ' + e(SUBJECTS[x.subject]) + ' — ' + e(LEVELS[x.level]) + '</h2><div class="grid">' + same.filter(y => y.id !== x.id).slice(Math.max(0, k - 2), Math.max(0, k - 2) + 4).map(lessonTile).join('') + '</div>';
  return { title: x.title + ' — ملخص ' + SUBJECTS[x.subject] + ' ' + LEVELS[x.level], desc: x.desc, body: b,
    jsonld: { '@context': 'https://schema.org', '@type': 'LearningResource', name: x.title, description: x.desc, inLanguage: ltr ? (x.subject === 'english' ? 'en' : 'fr') : 'ar', educationalLevel: LEVELS[x.level], about: SUBJECTS[x.subject], learningResourceType: 'ملخص درس', author: { '@type': 'Person', name: 'حسن مروان' }, publisher: { '@type': 'Organization', name: NAME }, dateModified: UPDATED, isAccessibleForFree: true, mainEntityOfPage: origin + '/lessons/' + x.id } };
}

export async function lessonsPage(path, origin, adsClient, env) {
  SITE_ADS = adsClient;
  const p = decodeURIComponent(path.replace(/\/+$/, ''));
  let r = null;
  if (p === '/lessons') r = lessonsIndex();
  else if (p.startsWith('/lessons/level/')) { const [lv, sub] = p.slice(15).split('/'); r = levelPage(lv, sub); }
  else if (p.startsWith('/lessons/')) { const x = L.find(y => y.id === p.slice(9)); if (x) r = await lessonPage(x, origin, env); }
  else return null;
  if (!r) return null;
  return layout({ ...r, path: p, origin });
}

// روابط ظاهرة تُضاف إلى الصفحة الرئيسية حتى يجد الزائر ومحركات البحث المحتوى المكتوب
export function homeLinks() {
  const latest = ['isl1ac', 'isl3ac', 'ar2ac', 'math1ac', 'fr1ac', 'hg2ac'].map(p => L.find(x => x.id.startsWith(p))).filter(Boolean);
  return '<section style="max-width:1120px;margin:0 auto;padding:10px 18px 30px;font-family:inherit;line-height:1.9" aria-label="عن المنصة ومحتواها">'
    + '<h2 style="font-size:1.45rem">منصة دروسي: موارد مدرسية مغربية من الإعدادي إلى الباكالوريا</h2>'
    + '<p>منصة دروسي مشروع تربوي يُشرف عليه الأستاذ حسن مروان، أستاذ التربية الإسلامية بالتعليم الثانوي بمديرية سطات. تضم المنصة ملخصات الدروس، والجذاذات، وأوراق الأنشطة والتمارين، والعروض التقديمية، والمصحف المرتل برواية ورش، في عشر مواد وستة مستويات، وكلها مُعدّة وفق المنهاج المغربي الرسمي والأطر المرجعية للامتحانات.</p>'
    + '<p>تُقرأ <a href="/lessons">ملخصات الدروس</a> (' + L.length + ' ملخصا) مجانا ودون تسجيل، وتتضمن أهداف الدرس، والمفاهيم والقواعد التي يجب حفظها، وتمارين تطبيقية مع الحل. كما ننشر <a href="/blog">مقالات تربوية</a> للأساتذة في تدبير القسم وطرق التدريس، و<a href="/games">ألعابا تعليمية</a> تسبقها مقالات مبسطة.</p>'
    + '<h2 style="font-size:1.3rem">تصفح الدروس حسب المستوى</h2><p>' + Object.keys(LEVELS).map(lv => '<a href="/lessons/level/' + lv + '">' + e(LEVELS[lv]) + '</a> (' + L.filter(x => x.level === lv).length + ')').join(' · ') + '</p>'
    + '<h2 style="font-size:1.3rem">من ملخصات الدروس</h2><ul>' + latest.map(x => '<li><a href="/lessons/' + x.id + '">' + e(x.title) + '</a> — ' + e(SUBJECTS[x.subject]) + '، ' + e(LEVELS[x.level]) + '</li>').join('') + '</ul>'
    + '<h2 style="font-size:1.3rem">أحدث مقالات المنصة</h2><ul>' + PUB().slice(0, 8).map(a => '<li><a href="/blog/' + a.slug + '">' + e(a.title) + '</a></li>').join('') + '</ul>'
    + '<h2 style="font-size:1.3rem">ألعاب تعليمية</h2><ul>' + SITE.games.map(g => '<li><a href="/games/' + g.slug + '">' + e(g.title) + '</a></li>').join('') + '</ul>'
    + '<p><a href="/about">من نحن</a> · <a href="/privacy">سياسة الخصوصية</a> · <a href="/terms">شروط الاستخدام</a> · <a href="/contact">اتصل بنا</a></p></section>';
}

export function sitePage(path, origin, adsClient) {
  SITE_ADS = adsClient;
  const p = decodeURIComponent(path.replace(/\/+$/, '')) || '/';
  let r = null;
  if (p === '/blog') r = blogIndex();
  else if (p.startsWith('/blog/')) { const a = PUB().find(x => x.slug === p.slice(6)); if (a) r = articlePage(a, origin); }
  else if (p === '/games') r = gamesIndex();
  else if (p.startsWith('/games/')) { const g = SITE.games.find(x => x.slug === p.slice(7)); if (g) r = gamePage(g); }
  else if (['/about', '/privacy', '/terms', '/contact'].includes(p)) r = staticPage(p.slice(1));
  if (!r) return null;
  return layout({ ...r, path: p, origin });
}
