import {specialties} from './data/specialties.mjs';
import { measurement } from './measurement-config.mjs';
// Újrafelhasználható HTML-komponensek (sima függvények → HTML-string). Nincs keretrendszer,
// nincs függőség: a scripts/build.mjs ebből állítja elő a statikus oldalakat.
// A nyelvfüggő szövegek a t()-n mennek át (src/i18n.mjs) — az adatfájlok { hu, en } objektumai is.
import { readFileSync } from 'node:fs';
import { site } from './data/site.mjs';
import { services } from './data/services.mjs';
import { lang, LANGS, t, href, anchors } from './i18n.mjs';

const IMAGES = JSON.parse(readFileSync(new URL('./data/images.json', import.meta.url), 'utf8'));

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false).map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`)).join('');

// több helyen használt UI-szövegek
const L = {
  before: { hu: 'Előtte', en: 'Before' },
  after: { hu: 'Utána', en: 'After' },
  zoom: { hu: 'Nagyítás', en: 'Enlarge' },
  close: { hu: 'Bezárás', en: 'Close' },
  menu: { hu: 'Menü', en: 'Menu' },
  services: { hu: 'Szolgáltatások', en: 'Services' },
};

export function img(id) {
  const m = IMAGES[id];
  if (!m) throw new Error(`Ismeretlen kép: ${id} (futtasd: python scripts/build_images.py)`);
  return m;
}
const imgPath = (id, w, ext) => `/images/projects/${id}-${w}.${ext}`;
export const imgUrl = (id, w) => imgPath(id, w ?? img(id).fallback, 'jpg');
export const largest = (id, ext = 'webp') => imgPath(id, img(id).widths.at(-1), ext);

// Picture: AVIF → WebP → JPEG fallback, srcset + sizes, explicit méret a CLS ellen.
export function Picture(id, { alt, sizes = '100vw', eager = false, cls, style, objectPosition } = {}) {
  const m = img(id);
  const set = (ext) => m.widths.map((w) => `${imgPath(id, w, ext)} ${w}w`).join(', ');
  const st = [style, objectPosition ? `object-position:${objectPosition}` : null].filter(Boolean).join(';') || undefined;
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${esc(sizes)}"><source type="image/webp" srcset="${set('webp')}" sizes="${esc(sizes)}"><img${attrs({
    src: imgPath(id, m.fallback, 'jpg'), width: m.width, height: m.height, alt: t(alt) ?? '',
    loading: eager ? 'eager' : 'lazy', fetchpriority: eager ? 'high' : undefined, decoding: eager ? undefined : 'async', class: cls, style: st,
  })}></picture>`;
}

export const navHref = (n) => href(n.key) + (n.hash ? `#${t(anchors[n.hash])}` : '');
const navLink = (n, path) => `<li><a href="${navHref(n)}"${path === navHref(n) ? ' aria-current="page"' : ''}>${esc(t(n.label))}</a></li>`;

// Nyelvváltó: a másik nyelv megfelelő oldalára mutat. alternates: { hu: '/…', en: '/en/…' }
const ukFlag = `<svg class="lang-flag" viewBox="0 0 60 36" width="17" height="11" aria-hidden="true" focusable="false"><rect width="60" height="36" fill="#18375c"/><path d="M0 0l60 36M60 0L0 36" stroke="#fff" stroke-width="8"/><path d="M0 0l60 36M60 0L0 36" stroke="#b32538" stroke-width="3"/><path d="M30 0v36M0 18h60" stroke="#fff" stroke-width="12"/><path d="M30 0v36M0 18h60" stroke="#b32538" stroke-width="7"/></svg>`;
export function LangSwitch(alternates, cls = 'lang-switch') {
  const other = LANGS.find((l) => l !== lang);
  if (!alternates?.[other]) return '';
  const name = { hu: 'Magyar', en: 'English' }[other];
  return `<a class="${cls}" href="${alternates[other]}" hreflang="${other}" lang="${other}">${other === 'en' ? ukFlag : ''}<span aria-hidden="true">${other.toUpperCase()}</span><span class="visually-hidden">${name}</span></a>`;
}

function primaryNavigation(path) {
  const dropdown = (title, items) => `<li class="ufdrop"><details><summary>${title}</summary><div>
    ${items.map(([label, url]) => `<a href="${url}"${path === url ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
  </div></details></li>`;
  const services = dropdown(t(L.services), [
    ...(lang === 'en' ? [['All services', href('services')]] : []),
    [t({hu:'Felújítás', en:'Renovation'}), href('renovation')],
    [t({hu:'Lakberendezés', en:'Interior design'}), href('interior')],
    ['Home Staging', href('valueEnhancement')],
    [t({hu:'Befektetőknek', en:'Investors'}), href('investors')],
    [t({hu:'Ingatlan-adásvétel', en:'Buying and selling'}), href('trade')],
    [t({hu:'Egyedi projektek', en:'Bespoke projects'}), href('bespoke')]
  ]);
  const prices = dropdown('Árak', [
    ['Felújítás', '/lakasfelujitas-budapest/kalkulator/'],
    ['Lakberendezés', href('interior')+'#kalkulator'],
    ['Home Staging', href('valueEnhancement')+'#arak'],
    ['Megvalósult projektköltségek', href('projects')+'#projekt-koltseg']
  ]);
  const link = key => navLink(site.nav.find(item => item.key === key), path);
  return [services, link('projects'), link('gallery'),
    ...(lang === 'hu' ? [prices, navLink({key:'guides',label:{hu:'Tudástár'}}, path)] : []),
    link('about'), link('contact')].join('');
}

export function Header({ path, overlay = false, alternates }) {
  return `<header class="header header--studio${overlay ? ' header--overlay' : ''}">
  <div class="header__inner">
    <a class="brand" href="${href('home')}" aria-label="${esc(site.name)} – ${t({ hu: 'kezdőlap', en: 'home' })}">${esc(site.name)}</a>
    <nav class="nav" aria-label="${t({ hu: 'Fő navigáció', en: 'Main navigation' })}"><ul>${primaryNavigation(path)}</ul></nav>
    <div class="header__end">
      ${LangSwitch(alternates)}
      <a class="btn btn--solid header__cta" href="${([href('bespoke'),href('trade')].includes(path)) ? '#erdeklodes' : href(site.headerCta.key)}">${esc(t(site.headerCta.label))}</a>
      <button class="menu-btn" id="menu-open" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mnav"><span class="menu-btn__bars" aria-hidden="true"><span></span><span></span><span></span></span>${t(L.menu)}</button>
    </div>
  </div>
</header>
${MobileNavigation({ path, alternates })}`;
}

export function MobileNavigation({ path, alternates }) {
  const home = href('home');
  return `<dialog class="mnav" id="mnav" aria-label="${t(L.menu)}">
  <div class="mnav__inner">
    <div class="mnav__top"><a class="brand" href="${home}">${esc(site.name)}</a><button class="mnav__close" type="button">${t(L.close)}<span class="visually-hidden"> – ${t(L.menu).toLowerCase()}</span></button></div>
    <nav aria-label="${t({ hu: 'Mobil navigáció', en: 'Mobile navigation' })}"><ul>
      <li><a href="${home}"${path === home ? ' aria-current="page"' : ''}>${t({ hu: 'Kezdőlap', en: 'Home' })}</a></li>
      ${primaryNavigation(path)}
    </ul></nav>
    <div class="mnav__foot">
      <a class="btn btn--solid" href="${([href('bespoke'),href('trade')].includes(path)) ? '#erdeklodes' : href(site.headerCta.key)}">${esc(t(site.headerCta.label))}</a>
      <div class="mnav__contact"><a href="${site.phoneHref}">${esc(site.phone)}</a><a href="mailto:${site.email}">${esc(site.email)}</a>${LangSwitch(alternates, 'lang-switch lang-switch--mnav')}</div>
    </div>
  </div>
</dialog>`;
}

export function Hero({ image, alt, eyebrow, title, lead, leadEmphasis, ctas = [] }) {
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">${Picture(image, { alt, eager: true, sizes: '100vw' })}</div>
  <div class="hero__content">
    ${eyebrow ? `<span class="hero__eyebrow">${esc(eyebrow)}</span>` : ''}
    <h1 id="hero-title">${esc(title).replace('A–Z-ig','<span style="white-space:nowrap">A–Z-ig</span>')}</h1>
    ${lead ? `<p class="hero__lead">${esc(lead)}${leadEmphasis ? ` <strong>${esc(leadEmphasis)}</strong>` : ''}</p>` : ''}
    ${ctas.length ? `<div class="btn-row">${ctas.map((c, i) => `<a class="btn ${i ? 'btn--ghost-light' : 'btn--light'}" data-cta="hero-${i + 1}" href="${c.href}">${esc(c.label)}</a>`).join('')}</div>` : ''}
  </div>
</section>`;
}

export function PageHead({ eyebrow, title, intro, crumbs }) {
  return `<header class="page-head"><div class="wrap">
  ${crumbs ? Breadcrumb(crumbs) : ''}
  ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
  <h1>${esc(title)}</h1>
  ${intro ? `<p class="lead">${esc(intro)}</p>` : ''}
</div></header>`;
}

export function Breadcrumb(crumbs) {
  return `<nav class="breadcrumb" aria-label="${t({ hu: 'Morzsamenü', en: 'Breadcrumb' })}"><ol>${crumbs.map((c, i) => `<li>${i < crumbs.length - 1 ? `<a data-cta="hero-${i + 1}" href="${c.href}">${esc(c.label)}</a>` : `<span aria-current="page">${esc(c.label)}</span>`}</li>`).join('')}</ol></nav>`;
}

export function SectionHeading({ eyebrow, title, intro, id, split = false, level = 2 }) {
  return `<div class="sh${split ? ' sh--split' : ''}">
  <div>${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}<h${level}${id ? ` id="${id}"` : ''}>${esc(title)}</h${level}></div>
  ${intro ? `<p class="sh__intro">${esc(intro)}</p>` : ''}
</div>`;
}

export function Tags(tags, cls = 'tags') {
  return `<ul class="${cls}" aria-label="${t(L.services)}">${tags.map((x) => `<li>${esc(t(x))}</li>`).join('')}</ul>`;
}

export function ServiceBlock(s, i) {
  return `<li class="service"><a class="service__link" href="${s.pageKey ? href(s.pageKey) : `${href('services')}#${s.slug}`}">
  ${s.image ? `<div class="media">${Picture(s.image, { alt: '', sizes: '(min-width: 760px) 45vw, 100vw', objectPosition: s.imagePosition })}</div>` : ''}
  <span class="service__num">${String(i + 1).padStart(2, '0')}</span>
  <h3>${esc(t(s.short))}</h3>
  <p>${esc(t(s.teaser))}</p>
</a></li>`;
}

export function ProjectCard(p, { headingLevel = 3 } = {}) {
  const ba = p.beforeAfter[0];
  const url = href(`project:${p.slug}`);
  const h = `h${headingLevel}`;
  const [code,area,hu,en,copy,copyEn]={
    'vamhaz-korut':['V15','58 → 79 m²','Teljes felújítás','Full renovation','A régi ajtó helyén ma a konyha áll, fölötte egy új hálószoba. A 4,6 méteres belmagasságot kihasználva acélszerkezetű galériát építettünk.','The old doorway became a kitchen with a new bedroom above it. A steel mezzanine makes use of the 4.6 m ceiling height.'],
    'gozmozdony-utca':['G14','55 m²','Panelfelújítás','Panel apartment renovation','Új konyha, fürdő és külön WC készült. A keskeny konyhában az ablak alatti radiátor mellett is jutott hely hosszú munkapultnak.','We replaced the bathroom, separate toilet and kitchen, making room for a long worktop in a narrow space with a radiator under the window.'],
    'balazs-bela-utca':['BB21','60 m²','Részleges felújítás','Partial renovation','Megtartottuk a bevált alaprajzot. Új konyhát és fürdőt építettünk, a szobákat frissítettük és berendeztük.','We kept a layout that worked, fitted a new kitchen and bathroom, and refreshed and furnished the other rooms.']
  }[p.slug];
  const title=t({hu,en});
  return `<li><article class="pcard" aria-labelledby="pc-${code}">
  <a class="pcard__media" href="${url}" tabindex="-1" aria-hidden="true">${Picture(p.hero, { alt: '', sizes: '(min-width: 900px) 58vw, 100vw' })}</a>
  <div>
    <p class="pcard__meta"><span class="p-code">${t({hu:'Projekt',en:'Project'})} ${code}</span> · ${area}</p>
    <${h} class="pcard-title" id="pc-${code}"><a href="${url}">${esc(title)}</a></${h}>
    <p>${esc(t({hu:copy,en:copyEn}))}</p>
    ${Tags(p.tags)}
    ${ba ? `<div class="pcard__ba" role="group" aria-label="${t({ hu: 'Előtte–utána előnézet', en: 'Before and after preview' })}: ${esc(t(ba.room))}">
      <figure>${Picture(ba.before, { alt: ba.altBefore, sizes: '11rem', objectPosition: ba.objectPositionBefore })}<figcaption>${t(L.before)}</figcaption></figure>
      <figure>${Picture(ba.after, { alt: ba.altAfter, sizes: '11rem', objectPosition: ba.objectPositionAfter })}<figcaption>${t(L.after)}</figcaption></figure>
    </div>` : ''}
    <a class="link-arrow" href="${url}">${t({ hu: 'Projekt megtekintése', en: 'View project' })}<span class="visually-hidden">: ${esc(title)}</span></a>
  </div>
</article></li>`;
}

export function ProjectFacts(facts) {
  const known = facts.filter((f) => f.value); // ismeretlen (null/TODO) adat nem jelenik meg
  return `<dl class="facts">${known.map((f) => `<div><dt>${esc(t(f.label))}</dt><dd>${esc(t(f.value))}</dd></div>`).join('')}</dl>`;
}

export function BeforeAfterSlider(pair, { eager = false, sizes: pictureSizes, overlay = '' } = {}) {
  const aspect = pair.aspect ? ` style="--ba-aspect:${esc(pair.aspect)}"` : '';
  const sizes = pictureSizes || (pair.displayMode === 'slider' ? '(min-width: 1280px) 1180px, 100vw' : '(min-width: 640px) 50vw, 100vw');
  const [aw, ah] = (pair.aspect || '4 / 3').split('/').map(Number); // pl. '3 / 4'
  const portrait = aw < ah;
  const room = t(pair.room);
  return `<figure class="ba${portrait ? ' ba--portrait' : ''}" data-mode="${pair.displayMode}" data-room="${esc(room)}"${aspect}>
  <div class="ba__head"><h3 class="ba__room">${esc(room)}</h3>${pair.note ? `<p class="ba__note">${esc(t(pair.note))}</p>` : ''}</div>
  <div class="ba__pair">
    <div class="ba__item ba__item--before">${Picture(pair.before, { alt: pair.altBefore, sizes, eager, objectPosition: pair.objectPositionBefore })}<span class="ba__label">${t(L.before)}</span></div>
    <div class="ba__item ba__item--after">${Picture(pair.after, { alt: pair.altAfter, sizes, eager, objectPosition: pair.objectPositionAfter })}<span class="ba__label">${t(L.after)}</span></div>${overlay ? `\n    ${overlay}` : ''}
  </div>
  ${pair.displayMode === 'slider' ? `<p class="ba__hint" hidden>${t({ hu: 'Húzza a csúszkát, vagy fókuszálva használja a nyílbillentyűket.', en: 'Drag the slider, or focus it and use the arrow keys.' })}</p>` : ''}
</figure>`;
}

const INITIAL_GALLERY = 10; // 1 széles + 3×3 rács
export function ProjectGallery(items, { id }) {
  const rest = items.length - INITIAL_GALLERY;
  return `<ul class="gallery" data-gallery id="${id}">${items.map((g, i) => `<li${i >= INITIAL_GALLERY ? ' class="is-hidden"' : ''}><button type="button" data-full="${largest(g.image)}" data-alt="${esc(t(g.alt))}" aria-label="${t(L.zoom)}: ${esc(t(g.alt))}">${Picture(g.image, { alt: g.alt, sizes: i === 0 ? '(min-width: 1280px) 1180px, 100vw' : '(min-width: 800px) 33vw, 50vw' })}</button></li>`).join('')}</ul>
${rest > 0 ? `<p class="gallery-more"><button class="btn btn--line" type="button">${t({ hu: `További ${rest} kép`, en: `${rest} more photos` })}</button></p>
<noscript><style>.gallery li.is-hidden{display:block}.gallery-more{display:none}</style></noscript>` : ''}`;
}

export function AccessibleLightbox() {
  return `<dialog class="lightbox" id="lightbox" aria-label="${t({ hu: 'Képnézegető', en: 'Image viewer' })}">
  <div class="lightbox__inner">
    <div class="lightbox__bar"><span class="lightbox__count" aria-live="polite"></span><button class="lightbox__close" type="button">${t(L.close)} <span aria-hidden="true">✕</span></button></div>
    <div class="lightbox__stage">
      <img alt="">
      <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="${t({ hu: 'Előző kép', en: 'Previous image' })}">‹</button>
      <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="${t({ hu: 'Következő kép', en: 'Next image' })}">›</button>
    </div>
    <p class="lightbox__caption"></p>
  </div>
</dialog>`;
}

// Lapozható tervsorozat: natív scroll-snap sor (JS nélkül is görgethető), a site.js nyilakat és
// aktív-címke-követést ad hozzá. A címkék (data-label) mutatják, épp melyik terv látszik.
export function PlanCarousel(plans, { id, sizes = '(min-width: 1280px) 1180px, 100vw' }) {
  return `<div class="plans-carousel" id="${id}" data-plan-carousel>
  <div class="plans-carousel__head">
    <ul class="plans-carousel__tabs" role="tablist" aria-label="${t({ hu: 'Tervlapok', en: 'Plan sheets' })}">${plans.map((p, i) => `<li><button type="button" role="tab" aria-selected="${i === 0}" aria-controls="${id}-${i}" data-index="${i}">${esc(t(p.label))}</button></li>`).join('')}</ul>
    <div class="plans-carousel__nav"><button type="button" class="plans-carousel__btn" data-dir="-1" aria-label="${t({ hu: 'Előző terv', en: 'Previous plan' })}">‹</button><span class="plans-carousel__count" aria-live="polite">1 / ${plans.length}</span><button type="button" class="plans-carousel__btn" data-dir="1" aria-label="${t({ hu: 'Következő terv', en: 'Next plan' })}">›</button></div>
  </div>
  <ul class="plans-carousel__track">${plans.map((p, i) => `<li id="${id}-${i}" role="tabpanel" aria-label="${esc(t(p.label))}"><figure>${Picture(p.image, { alt: p.alt, sizes })}<figcaption>${esc(t(p.label))}</figcaption></figure></li>`).join('')}</ul>
</div>`;
}

export function SubprojectCard(sp) {
  const [first, ...rest] = sp.images;
  return `<li class="subproject" id="${sp.slug}"><article aria-labelledby="sp-${sp.slug}">
  <div class="subproject__media">
    <figure class="media">${Picture(first.image, { alt: first.alt, sizes: '(min-width: 900px) 40vw, 100vw' })}</figure>
    ${rest.length ? `<div class="subproject__thumbs">${rest.map((g) => `<figure class="media">${Picture(g.image, { alt: g.alt, sizes: '(min-width: 900px) 20vw, 50vw' })}</figure>`).join('')}</div>` : ''}
  </div>
  <div class="subproject__text">
    <h3 id="sp-${sp.slug}">${esc(t(sp.title))}</h3>
    ${sp.where ? `<p class="pcard__meta">${esc(t(sp.where))}</p>` : ''}
    <p class="copy">${esc(t(sp.text))}</p>
  </div>
</article></li>`;
}

export function ProcessTimeline(steps) {
  return `<ol class="timeline">${steps.map((s) => `<li><div><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p></div></li>`).join('')}</ol>`;
}

export function ContactCTA({ title, text, label = t({ hu: 'Beszéljünk a projektről', en: 'Let’s talk about your project' }), to = href('contact') }) {
  return `<section class="section cta" aria-labelledby="cta-title"><div class="wrap">
  <h2 id="cta-title">${esc(title)}</h2>
  <p>${esc(text)}</p>
  <div class="btn-row"><a class="btn btn--light" data-cta="contact-section" href="${to}">${esc(label)}</a><a class="btn btn--ghost-light" href="${site.phoneHref}">${esc(site.phone)}</a></div>
</div></section>`;
}

// Közbenső, kisebb kapcsolat-felhívás egy szakasz végére (a témához illő szöveggel). Egy sorban: szöveg + gomb.
let midCtaN = 0;
export function MidCta({ text, label, to = href('contact'), phone = false, statement = false }) {
  const id = `mid-cta-${++midCtaN}`;
  return `<aside class="mid-cta${statement ? ' mid-cta--statement' : ''}" aria-labelledby="${id}">
  <p id="${id}">${statement ? `<strong>${esc(text)}</strong>` : esc(text)}</p>
  <div class="btn-row"><a class="btn btn--solid" data-cta="mid-section" href="${to}">${esc(label)}</a>${phone ? `<a class="btn btn--line" href="${site.phoneHref}">${esc(site.phone)}</a>` : ''}</div>
</aside>`;
}
export const resetMidCta = () => { midCtaN = 0; };

// Purpose-specific choices; optional boxes always start unchecked.
export function ConsentBanner() {
  return `<section class="consent" id="consent" aria-labelledby="consent-title" hidden>
  <div><h2 id="consent-title">${t({hu:'Sütik',en:'Cookies'})}</h2>
  <p>${t({hu:'Engedélyezi a sütiket látogatásméréshez, hirdetések méréséhez és személyre szabásához?',en:'Allow cookies to measure visits and ads, and personalise advertising?'})} <a href="${href('cookies')}">${t({hu:'Részletek',en:'Details'})}</a></p>
  ${measurement.gtm && !measurement.purposeGatingVerified && measurement.providers.includes('ga4') && measurement.providers.length > 1 ? `<p>${t({hu:'A Tag Manager csak mindkét kategória engedélyezésekor indul el.',en:'Tag Manager loads only when both categories are allowed.'})}</p>` : ''}
  </div>
  <div class="btn-row"><button type="button" class="btn btn--line" data-consent="all">${t({hu:'Elfogadom',en:'Accept'})}</button><button type="button" class="btn btn--line" data-consent="none">${t({hu:'Elutasítom',en:'Reject'})}</button></div>
  <details><summary>${t({hu:'Beállítások',en:'Settings'})}</summary>
  <p>${esc(measurement.providers.map(x => ({openai:'ChatGPT Ads Pixel',ga4:'Google Analytics 4',meta:'Meta Pixel',googleAds:'Google Ads',linkedin:'LinkedIn Insight Tag',tiktok:'TikTok Pixel'})[x]).join(', '))}</p>
  <fieldset><legend>${t({hu:'Választható célok',en:'Optional purposes'})}</legend>
  ${measurement.providers.includes('ga4') ? `<label><input type="checkbox" name="analytics"> ${t({hu:'Analitika',en:'Analytics'})}</label>` : ''}
  ${measurement.providers.some(provider => provider !== 'ga4') ? `<label><input type="checkbox" name="marketing"> ${t({hu:'Marketing',en:'Marketing'})}</label>` : ''}</fieldset>
  <button type="button" class="btn btn--line" data-consent="save">${t({hu:'Kiválasztás mentése',en:'Save selection'})}</button></details>
</section>`.replace(/^[ \t]+$/gm, '');
}

export function ContactForm({ services: opts, fixedService, propertyChoices = '' }) {
  const opt = t({ hu: 'nem kötelező', en: 'optional' });
  const field = (name, label, { type = 'text', required = false, auto, optional = false } = {}) => `<div class="field"><label for="f-${name}">${esc(t(label))}${optional ? ` <span class="opt">(${opt})</span>` : ''}</label><input id="f-${name}" name="${name}" type="${type}"${required ? ' required' : ''}${auto ? ` autocomplete="${auto}"` : ''}></div>`;
  const wa = t({ hu: 'WhatsAppon', en: 'on WhatsApp' });
  return `<form class="form" id="contact-form" method="post" novalidate${site.formEndpoint ? ` data-endpoint="${esc(site.formEndpoint)}"` : ''} data-mailto="${esc(site.email)}" aria-describedby="form-note">${propertyChoices}
  <fieldset class="contact-choice"><legend class="visually-hidden">${t({hu:'Hogyan válaszoljunk?',en:'How should we get back to you?'})}</legend>
    <label><input type="radio" name="valasz" value="email" checked> ${t({hu:'Üzenetet írok',en:'Message'})}</label>
    <label><input type="radio" name="valasz" value="callback"> ${t({hu:'Visszahívást kérek',en:'Call me back'})}</label>
  </fieldset>
  <div class="form__row">${field('nev', {hu:'Név',en:'Name'},{required:true,auto:'name'})}
    ${field('email',{hu:'E-mail',en:'Email'},{type:'email',required:true,auto:'email'})}
    ${field('telefon',{hu:'Telefonszám',en:'Phone number'},{type:'tel',auto:'tel'})}
  </div>
  ${propertyChoices ? '' : fixedService ? `<input type="hidden" name="szolgaltatas" value="${esc(t(fixedService))}">` : `<div class="field"><label for="f-szolgaltatas">${t({hu:'Milyen munkát tervez?',en:'Which service do you need?'})}</label><select id="f-szolgaltatas" name="szolgaltatas" required><option value="">${t({hu:'Válasszon…',en:'Please choose…'})}</option>${t(opts).map(o=>`<option>${esc(o)}</option>`).join('')}</select></div>`}
  <div class="field"><label for="f-leiras">${t({hu:'Üzenet',en:'Message'})} <span class="opt">(${opt})</span></label><textarea id="f-leiras" name="leiras" rows="2"></textarea></div>
  ${propertyChoices ? '' : `<details class="contact-extra"><summary>${t({hu:'Helyszín, kezdés és keret',en:'Location, start date and budget'})} (${opt})</summary>
   <div class="form__row">${field('helyszin',{hu:'Kerület vagy település',en:'Location'})}${field('kezdes',{hu:'Tervezett kezdés',en:'Planned start'})}</div>
   ${field('keret',{hu:'Tervezett költségkeret',en:'Estimated budget'})}
  </details>`}
  <div class="field field--check"><input id="f-consent" name="hozzajarulas" type="checkbox" required><label for="f-consent">${t({ hu: 'A megadott adataimat Dobos Martin a megkeresésem megválaszolásához kezeli. Megismertem az', en: 'Dobos Martin processes the data I provide to respond to my enquiry. I have read the' })} <a href="${href('privacy')}" target="_blank" rel="noopener">${t({ hu: 'adatkezelési tájékoztatót', en: 'privacy notice' })}</a>.</label></div>
  <input type="text" name="_gotcha" hidden tabindex="-1" autocomplete="off"><div><button class="btn btn--solid" type="submit">${t(site.formEndpoint ? {hu:'Üzenet küldése',en:'Send message'} : {hu:'E-mail előkészítése',en:'Prepare email'})}</button></div>
  <p class="form__status" role="status" aria-live="polite"></p>
  <p class="form__alt" id="form-note">${site.formEndpoint ? t({hu:'Az üzenetet a Formspree továbbítja. ',en:'Formspree forwards your message. '}) : t({ hu: 'A gomb a levelezőprogramjában készít elő egy üzenetet. Az üzenetet ott kell elküldenie. ', en: 'The button prepares a message in your email app. Send it there to deliver it. ' })}${t({ hu: 'Ha egyszerűbb: hívjon a', en: 'If it’s easier, call' })} <a href="${site.phoneHref}">${esc(site.phone)}</a>${t({ hu: ' számon, írjon a', en: ', email' })} <a href="mailto:${site.email}">${esc(site.email)}</a>${t({ hu: ' címre, vagy üzenjen', en: ', or message us' })} <a href="${site.whatsapp}" rel="noopener" target="_blank">${wa}</a>.</p>
</form>`;
}

export function Footer() {
  const year = new Date().getFullYear();
  return `<footer class="footer"><div class="wrap">
  <div class="footer__grid">
    <div><p class="footer__brand">${esc(site.name)}</p><p>${esc(t(site.tagline))}</p></div>
    <nav aria-label="${t({ hu: 'Lábléc navigáció', en: 'Footer navigation' })}"><h2>${t({ hu: 'Oldalak', en: 'Pages' })}</h2><ul>${[...site.nav.filter((n) => !n.hash),{key:"renovation",label:{hu:"Lakásfelújítás",en:"Renovation"}},{key:"guides",label:{hu:"Tudástár",en:"Guides"}}].map((n) => `<li><a href="${navHref(n)}">${esc(t(n.label))}</a></li>`).join('')}</ul></nav>
    <div><h2>${t({ hu: 'Kapcsolat', en: 'Contact' })}</h2><ul><li><a href="${site.phoneHref}">${esc(site.phone)}</a></li><li><a href="mailto:${site.email}">${esc(site.email)}</a></li><li><a href="${site.whatsapp}" rel="noopener" target="_blank">WhatsApp</a></li><li><a href="${site.instagram}" rel="noopener" target="_blank">Instagram</a></li></ul></div>
  </div>
  <details class="uf-foot"><summary>${t({hu:'Szolgáltatások lakástípus és feladat szerint',en:'Services by property type and project'})}</summary><ul>${specialties.map((row,i)=>`<li><a href="${href('special:'+i)}">${esc(row[lang==='hu'?5:6][0])}</a></li>`).join('')}</ul></details>
  <p><a href="${href('projects')}#inspiracio">${t({hu:"Galéria helyiségenként",en:"Gallery by room"})} →</a></p>
  <div class="footer__bottom"><span>© ${year} ${esc(site.name)}</span><a href="${href('privacy')}">${t({ hu: 'Adatkezelési tájékoztató', en: 'Privacy notice' })}</a> · <a href="${href('imprint')}">${t({hu:'Impresszum',en:'Legal notice'})}</a> · <a href="${href('terms')}">${t({hu:'ÁSZF',en:'Terms'})}</a> · <a href="${href('cookies')}">${t({hu:'Sütitájékoztató',en:'Cookies'})}</a>${measurement.active ? `<a href="#consent" data-consent-open>${t({ hu: 'Mérési beállítások', en: 'Measurement settings' })}</a>` : ''}<span>Budapest</span></div>
</div></footer>`;
}

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

