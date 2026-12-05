// الصفحات العامة القابلة للفهرسة: المقالات، الألعاب التعليمية، الصفحات القانونية، خريطة الموقع
import { SITE } from './site_data.js';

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
    + '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + SITE_ADS + '" crossorigin="anonymous"></script>'
    + (jsonld ? '<script type="application/ld+json">' + JSON.stringify(jsonld) + '</script>' : '')
    + '<style>' + CSS + '</style></head><body>'
    + '<header class="top"><div class="w wide"><a class="brand" href="/">' + NAME + '</a>'
    + '<a href="/">الموارد والدروس</a><a href="/blog">مقالات تربوية</a><a href="/games">ألعاب تعليمية</a><a href="/about">من نحن</a><a href="/contact">اتصل بنا</a></div></header>'
    + '<main class="w' + (path === '/blog' || path === '/games' ? ' wide' : '') + '">' + body + '</main>'
    + '<footer><div class="w wide"><span>© ' + new Date().getFullYear() + ' ' + NAME + ' — الأستاذ حسن مروان</span>'
    + '<a href="/about">من نحن</a><a href="/privacy">سياسة الخصوصية</a><a href="/terms">شروط الاستخدام</a><a href="/contact">اتصل بنا</a><a href="/blog">المقالات</a><a href="/games">الألعاب</a><a href="/sitemap.xml">خريطة الموقع</a></div></footer>'
    + '</body></html>';
}
let SITE_ADS = '';

const CATS = [...new Set(SITE.articles.map(a => a.cat))];

function blogIndex() {
  let b = '<p class="crumb"><a href="/">الرئيسية</a> › المقالات</p><h1>مقالات تربوية للأستاذ</h1>'
    + '<p class="lead">مقالات عملية في تدبير القسم والزمن، وطرق التدريس الحديثة وكيفية تنزيلها في القسم المغربي، بأمثلة واقعية مبسطة.</p>';
  for (const c of CATS) {
    b += '<h2 class="sec">' + e(c) + '</h2><div class="grid">'
      + SITE.articles.filter(a => a.cat === c).map(a => '<a class="tile" href="/blog/' + a.slug + '"><h3>' + e(a.title) + '</h3><p>' + e(a.desc) + '</p></a>').join('') + '</div>';
  }
  b += '<h2 class="sec">ألعاب تعليمية في الثقافة العامة</h2><div class="grid">'
    + SITE.games.map(g => '<a class="tile" href="/games/' + g.slug + '"><span class="tag">لعبة + مقال</span><h3>' + e(g.title) + '</h3><p>' + e(g.desc) + '</p></a>').join('') + '</div>';
  return { title: 'مقالات تربوية: تدبير القسم وطرق التدريس', desc: 'مقالات عملية للأساتذة في تدبير القسم والزمن وطرق التدريس الحديثة بأمثلة من القسم المغربي.', body: b };
}

function articlePage(a, origin) {
  const rel = SITE.articles.filter(x => x.cat === a.cat && x.slug !== a.slug).slice(0, 3);
  const b = '<p class="crumb"><a href="/">الرئيسية</a> › <a href="/blog">المقالات</a> › ' + e(a.cat) + '</p>'
    + '<article><span class="tag">' + e(a.cat) + '</span><h1>' + e(a.title) + '</h1><p class="lead">' + e(a.desc) + '</p>'
    + '<p class="lead" style="font-size:.9rem">بقلم: الأستاذ حسن مروان</p>' + a.body + '</article>'
    + '<h2 class="sec">مقالات ذات صلة</h2><div class="grid">' + rel.map(x => '<a class="tile" href="/blog/' + x.slug + '"><h3>' + e(x.title) + '</h3><p>' + e(x.desc) + '</p></a>').join('') + '</div>';
  return { title: a.title, desc: a.desc, body: b, jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'ar', author: { '@type': 'Person', name: 'حسن مروان' }, publisher: { '@type': 'Organization', name: NAME }, mainEntityOfPage: origin + '/blog/' + a.slug } };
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
  const u = ['/', '/blog', '/games', '/about', '/privacy', '/terms', '/contact']
    .concat(SITE.articles.map(a => '/blog/' + a.slug), SITE.games.map(g => '/games/' + g.slug));
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + u.map(p => '<url><loc>' + origin + p + '</loc></url>').join('') + '</urlset>';
}

// روابط ظاهرة تُضاف إلى الصفحة الرئيسية حتى يجد الزائر ومحركات البحث المحتوى المكتوب
export function homeLinks() {
  return '<section style="max-width:1120px;margin:0 auto;padding:10px 18px 30px;font-family:inherit" aria-label="مقالات وألعاب">'
    + '<h2 style="font-size:1.3rem">من مقالات المنصة</h2><ul>' + SITE.articles.map(a => '<li><a href="/blog/' + a.slug + '">' + e(a.title) + '</a></li>').join('') + '</ul>'
    + '<h2 style="font-size:1.3rem">ألعاب تعليمية</h2><ul>' + SITE.games.map(g => '<li><a href="/games/' + g.slug + '">' + e(g.title) + '</a></li>').join('') + '</ul>'
    + '<p><a href="/about">من نحن</a> · <a href="/privacy">سياسة الخصوصية</a> · <a href="/terms">شروط الاستخدام</a> · <a href="/contact">اتصل بنا</a></p></section>';
}

export function sitePage(path, origin, adsClient) {
  SITE_ADS = adsClient;
  const p = decodeURIComponent(path.replace(/\/+$/, '')) || '/';
  let r = null;
  if (p === '/blog') r = blogIndex();
  else if (p.startsWith('/blog/')) { const a = SITE.articles.find(x => x.slug === p.slice(6)); if (a) r = articlePage(a, origin); }
  else if (p === '/games') r = gamesIndex();
  else if (p.startsWith('/games/')) { const g = SITE.games.find(x => x.slug === p.slice(7)); if (g) r = gamePage(g); }
  else if (['/about', '/privacy', '/terms', '/contact'].includes(p)) r = staticPage(p.slice(1));
  if (!r) return null;
  return layout({ ...r, path: p, origin });
}
