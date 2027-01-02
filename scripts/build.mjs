// Statikus oldalgenerátor — függőség nélkül (csak Node beépített modulok).
// Futtatás: node scripts/build.mjs
// Kimenet: a GitHub Pages által kiszolgált gyökérbe (index.html, <útvonal>/index.html, assets/,
// sitemap.xml, robots.txt, site.webmanifest, 404.html, régi /project-olive/ átirányítás).
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.mjs';
import { measurement, measurementCsp } from '../src/measurement-config.mjs';
import { campaignPages, quickCalculator, calculatorEndpoint } from '../src/campaign-pages.mjs';
import { allPages } from '../src/pages.mjs';
import { Header, Footer, ConsentBanner, LangSwitch, esc, img } from '../src/components.mjs';
import { LANGS, setLang, href, t } from '../src/i18n.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// The older site, bookmarks and past e-mails use descriptive slugs. Public
// markup, static assets and newly generated links only use portfolio codes.
const publicPath = str => str.replaceAll('vamhaz-korut','v15').replaceAll('vamhaz','v15')
  .replaceAll('balazs-bela-utca','bb21').replaceAll('gozmozdony-utca','g14')
  .replaceAll('pecz-samu-utca','ps3').replaceAll('pecz-samu','ps3').replaceAll('karpat','k01');
const redirects = new Map();
const out = (rel, content) => {
  const clean = publicPath(rel);
  if(rel!==clean && rel.endsWith('/index.html'))redirects.set(rel,'/'+clean.replace(/^\/+/, '').slice(0,-10));
  rel=clean;
  content=publicPath(content);
  if(/^\/?en\//.test(rel))content=content.replace(/Projekt (V15|G14|BB21|PS3|K01)\b/g,'Project $1');

  const p = join(ROOT, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
};

// assets: tartalom-hash a cache-törléshez (a Pages ~10 percig cache-el)
// a betű-deklarációk (fonts.css) a site.css elejére kerülnek: egy CSS-kérés, nincs külső betűszerver
const assets = {};
// Legacy loaders remain disabled: the common consent controller owns all measurement.
if (process.env.OAI_PIXEL_ID || site.oaiPixelId || site.goatcounter || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(site.formEndpoint) || site.investorFormEndpoint) throw new Error('Legacy tracking and external forms need a separate consent/legal review.');
const measurementPages = LANGS.flatMap(l => { setLang(l); return allPages(); });
setLang('hu');
const extraPaths = ['/lakasfelujitas-budapest/kalkulator/',...campaignPages().map(page=>page.path)];
const isPaybackGuide = page => page.body.includes('data-guide-payback');
const measurementPaths = measurementPages.filter(page => !isPaybackGuide(page)).map(page => page.path).concat(extraPaths);
const extendedMeasurementPaths = measurementPages.map(page => page.path).concat(extraPaths);
const measurementCode = readFileSync(join(ROOT, 'src/assets/measurement.js'), 'utf8');
const measurementAsset = paths => 'window.__ufsMeasurementConfig = ' + JSON.stringify({ ...measurement, paths }) + ';\n' + measurementCode;
setLang('hu');
const assetSrc = {
  'web-vitals-6.2.3.js': readFileSync(join(ROOT,'src/assets/web-vitals-6.2.3.js'),'utf8'),
  'gallery.css': readFileSync(join(ROOT,'src/assets/gallery.css'),'utf8'),
  'gallery.js': readFileSync(join(ROOT,'src/assets/gallery.js'),'utf8'),
  'trade.css': readFileSync(join(ROOT,'src/assets/trade.css'),'utf8'),
  'bespoke.css': readFileSync(join(ROOT,'src/assets/bespoke.css'),'utf8'),
  'home.js': readFileSync(join(ROOT,'src/assets/home.js'),'utf8'),
  'buyer.js': readFileSync(join(ROOT,'src/assets/buyer.js'),'utf8'),
  'buyer.css': readFileSync(join(ROOT,'src/assets/buyer.css'),'utf8'),
  'ps3.css': readFileSync(join(ROOT,'src/assets/ps3.css'),'utf8'),
  'lead-attribution.js': readFileSync(join(ROOT,'src/assets/lead-attribution.js'),'utf8'),
  'projects.css': readFileSync(join(ROOT,'src/assets/projects.css'),'utf8'),
  'studio-pages.css':readFileSync(join(ROOT,'src/assets/studio-pages.css'),'utf8'),
  'home.css': readFileSync(join(ROOT,'src/assets/home.css'),'utf8'),
  'campaign.css': readFileSync(join(ROOT,'src/assets/campaign.css'),'utf8'),
  'campaign.js': readFileSync(join(ROOT,'src/assets/campaign.js'),'utf8'),
  'guide-actions.css': readFileSync(join(ROOT,'src/assets/guide-actions.css'),'utf8'),
  'guide-payback.css': readFileSync(join(ROOT,'src/assets/guide-payback.css'),'utf8'),
  'guide-payback.js': readFileSync(join(ROOT,'src/assets/guide-payback.js'),'utf8'),
  'guides.css': readFileSync(join(ROOT,'src/assets/guides.css'),'utf8'),
  'renovation.js': readFileSync(join(ROOT,'src/assets/renovation.mjs'),'utf8').replace('./renovation-prices.mjs','./renovation-prices.js'),
  'site.css': readFileSync(join(ROOT, 'src', 'assets', 'fonts.css'), 'utf8') + readFileSync(join(ROOT, 'src', 'assets', 'site.css'), 'utf8'),
  'measurement.js': measurementAsset(measurementPaths),
  'guide-measurement.js': measurementAsset(extendedMeasurementPaths),
  'renovation-prices.js': readFileSync(join(ROOT,'src/assets/renovation-prices.mjs'),'utf8'),
  'project-match.js': readFileSync(join(ROOT,'src/assets/project-match.mjs'),'utf8'),
  'quote-context.js': readFileSync(join(ROOT,'src/assets/quote-context.js'),'utf8'),
  'quote-context.css': readFileSync(join(ROOT,'src/assets/quote-context.css'),'utf8'),
  'quick.js': readFileSync(join(ROOT,'src/assets/quick.js'),'utf8'),
  'quick.css': readFileSync(join(ROOT,'src/assets/quick.css'),'utf8'),
  'nav.js': readFileSync(join(ROOT,'src/assets/nav.js'),'utf8'),
  'nav.css': readFileSync(join(ROOT,'src/assets/nav.css'),'utf8'),
  'site.js': readFileSync(join(ROOT, 'src', 'assets', 'site.js'), 'utf8'),
  'investor.css': readFileSync(join(ROOT, 'src', 'assets', 'investor.css'), 'utf8'),
  'investor.js': readFileSync(join(ROOT, 'src', 'assets', 'investor.mjs'), 'utf8'),
  'interior.css': readFileSync(join(ROOT, 'src', 'assets', 'interior.css'), 'utf8'),
  'interior.js': readFileSync(join(ROOT, 'src', 'assets', 'interior.mjs'), 'utf8'),
  'value.css': readFileSync(join(ROOT, 'src', 'assets', 'value-enhancement.css'), 'utf8'),
  'value.js': readFileSync(join(ROOT, 'src', 'assets', 'value-enhancement.mjs'), 'utf8'),
  // Régi /project-olive/ cím → projektoldal; a query stringet (pl. az OpenAI ?oppref=… attribúciós
  // paramétert) és a hash-t megőrzi, hogy a Pixel a céloldalon még lássa. A CSP tiltja az inline scriptet,
  // ezért külön fájl; JS nélkül a <noscript> meta-refresh visz tovább (query nélkül).
  'redirect.js': `const next = document.querySelector('link[rel="canonical"]'); if (next && new URL(next.href).pathname !== location.pathname) location.replace(new URL(next.href).pathname + location.search + location.hash);\n`,
};
for(const file of Object.keys(assetSrc))if(file.endsWith('.js'))assetSrc[file]=publicPath(assetSrc[file]);
const assetVersion = content => createHash('sha1').update(content).digest('hex').slice(0, 8);
assetSrc['quick.js'] = assetSrc['quick.js'].replace(
  './project-match.js',
  './project-match.js?v=' + assetVersion(assetSrc['project-match.js']),
).replace(
  './renovation-prices.js',
  './renovation-prices.js?v=' + assetVersion(assetSrc['renovation-prices.js']),
);
assetSrc['quick.js'] = assetSrc['quick.js'].replace('./interior.js','./interior.js?v='+assetVersion(assetSrc['interior.js']));
mkdirSync(join(ROOT, 'assets', 'fonts'), { recursive: true });
for (const [f, content] of Object.entries(assetSrc)) {
  writeFileSync(join(ROOT, 'assets', f), content);
  assets[f] = `/assets/${f}?v=${assetVersion(content)}`;
}
for (const f of readdirSync(join(ROOT, 'src', 'assets', 'fonts'))) copyFileSync(join(ROOT, 'src', 'assets', 'fonts', f), join(ROOT, 'assets', 'fonts', f));
const PRELOAD_FONTS = ['fraunces-normal-400-latin.woff2', 'fraunces-normal-400-hu.woff2', 'inter-latin.woff2'];

// Expand only to configured providers, keeping inline scripts and eval blocked.
const sources = measurementCsp();
const CSP = [
  "default-src 'self'", "base-uri 'self'", `img-src 'self' data: ${sources.img}`,
  "style-src 'self' 'unsafe-inline'", "font-src 'self'",
  `script-src 'self' ${sources.script}`, `connect-src 'self' ${sources.connect}`,
  "media-src 'self'", "object-src 'none'", `frame-src ${sources.frame}`, "form-action 'self'", 'upgrade-insecure-requests',
].join('; ');

function layout(page, lang) {
  const url = site.url + (page.path === '/404.html' ? '/' : page.path);
  const alternates = page.key
    ? Object.fromEntries(LANGS.map((l) => [l, href(page.key, l)]))
    : page.path === '/lakasfelujitas-budapest/kalkulator/' ? {en: href('renovation','en')+'#kalkulator'} : null;
  const hreflang = alternates?.hu
    ? [...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${site.url}${alternates[l]}">`), `<link rel="alternate" hreflang="x-default" href="${site.url}${alternates.hu}">`].join('\n')
    : '';
  let pageCsp = page.interiorAssets ? CSP.replace(`frame-src ${sources.frame}`, `frame-src ${sources.frame === "'none'" ? "" : sources.frame + " "}https://www.coohom.com`) : CSP;
  if (page.body.includes('class="uf-bar"')) pageCsp=pageCsp.replace("img-src 'self'", "img-src 'self' https://www.lakaskultura.hu");
  if (page.body.includes('id="contact-form"')) pageCsp = pageCsp.replace("connect-src 'self'", "connect-src 'self' https://formspree.io");
  if (page.body.includes('id="ufquick"') || (page.key==="contact" && lang==="hu")) pageCsp=pageCsp.replace("connect-src 'self'", "connect-src 'self' https://script.google.com https://script.googleusercontent.com");
  const og = page.ogImagePath ? null : img(page.ogImage);
  if (!page.ogImagePath && !og.og) throw new Error(`${page.path}: az OG-képnek (${page.ogImage}) nincs -og.jpg változata (image-sources.json: "og": true)`);
  const ogUrl = site.url + (page.ogImagePath || `/images/projects/${page.ogImage}-og.jpg`);
  return `<!DOCTYPE html>
<html lang="${lang}" data-measure-path="${esc(page.path)}">
<head>
<meta charset="utf-8">
${page.path==='/'?'<meta name="msvalidate.01" content="14AC06F2EEB58BB3D24D991A5E0A10BE" />\n<meta name="google-site-verification" content="9ss25vD4_WaONKxJPUVf9YxJbWGpRLuyCZ3ve2VpuaM" />':''}
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${pageCsp}">
<meta name="referrer" content="origin">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${hreflang}
<meta name="theme-color" content="#FAF8F3">
<meta property="og:type" content="${page.article?'article':'website'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${t(site.locale)}">
${alternates ? LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${site.locale[l]}">`).join('\n') : ''}
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogUrl}">
${page.ogImagePath?'':`<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">`}
<meta name="twitter:card" content="summary_large_image">
${page.ogImagePath ? `<meta name="twitter:image" content="${ogUrl}">\n` : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${PRELOAD_FONTS.map((f) => `<link rel="preload" href="/assets/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${assets['site.css']}">
${page.key==='project:pecz-samu-utca'?'<link rel="stylesheet" href="'+assets['ps3.css']+'">':''}${page.article?`<link rel="stylesheet" href="${assets['guide-actions.css']}">\n` : ''}${isPaybackGuide(page)?`<link rel="stylesheet" href="${assets['guide-payback.css']}">\n<script src="${assets['guide-payback.js']}" defer></script>\n`:''}${(page.key==='projects'||page.body.includes('class="section section--alt project-costs"')||page.body.includes('class="project-costs-overview"'))?`<link rel="stylesheet" href="${assets['projects.css']}">\n`:''}${page.key==='home'?`<link rel="stylesheet" href="${assets['home.css']}">\n`:''}${page.body.includes('class="uf-')||page.body.includes('wrap uf-')?`<link rel="stylesheet" href="${assets['guides.css']}">`:''}
${page.body.includes('id="ufquick"')?['project-match.js','interior.js','renovation-prices.js'].map(x=>`<link rel="modulepreload" href="${assets[x]}">`).join(''):''}
${(page.campaignAssets||page.path==='/en/services/renovation-for-overseas-owners/'||page.body.includes('id="contact-form"')||page.body.includes('id="ufquick"'))?'<script defer src="'+assets['lead-attribution.js']+'"></script>':''}${page.campaignAssets?`<link rel="stylesheet" href="${assets['campaign.css']}"><script src="${assets['campaign.js']}" defer></script>\n`:''}${page.campaignId==='G11'?`<link rel="stylesheet" href="${assets['buyer.css']}"><script defer src="${assets['buyer.js']}"></script>`:''}${(lang==='hu'||!page.landing)?`<link rel="stylesheet" href="${assets['nav.css']}"><script defer src="${assets['nav.js']}"></script>\n`:''}${page.body.includes('id="ufquick"')?`<link rel="stylesheet" href="${assets['quick.css']}"><script type="module" src="${assets['quick.js']}"></script>\n`:''}${page.key==='renovation'&&lang!=='hu'?`<script type="module" src="${assets['renovation.js']}"></script>`:''}
${page.key==='contact'&&lang==='hu'?`<link rel="stylesheet" href="${assets['quote-context.css']}"><script src="${assets['quote-context.js']}" data-endpoint="${calculatorEndpoint}" defer></script>\n`:''}<script src="${assets[isPaybackGuide(page)?'guide-measurement.js':'measurement.js']}" defer></script>
${page.key==='trade' ? `<link rel="stylesheet" href="${assets['trade.css']}">` : ''}${page.key==='bespoke' ? `<link rel="stylesheet" href="${assets['bespoke.css']}">` : ''}${page.investorAssets ? `<link rel="stylesheet" href="${assets['investor.css']}"><script type="module" src="${assets['investor.js']}"></script>` : ''}
${page.interiorAssets ? `<link rel="stylesheet" href="${assets['interior.css']}"><script type="module" src="${assets['interior.js']}"></script>` : ''}
${page.valueAssets ? `<link rel="stylesheet" href="${assets['value.css']}"><script type="module" src="${assets['investor.js']}"></script><script type="module" src="${assets['value.js']}"></script>` : ''}
<script src="${assets['site.js']}" defer></script>${page.key==='home' ? `<script src="${assets['home.js']}" defer></script>` : ''}${page.key==='gallery' ? `<link rel="stylesheet" href="${assets['gallery.css']}"><script defer src="${assets['gallery.js']}"></script>` : ''}
${page.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
${page.key==='renovation'?`<link rel="stylesheet" href="${assets['interior.css']}">`:''}${['home','about','projects','renovation','valueEnhancement'].includes(page.key)?`<link rel="stylesheet" href="${assets['studio-pages.css']}">`:''}
</head>
<body>
<a class="skip-link" href="#tartalom">${t({ hu: 'Ugrás a tartalomhoz', en: 'Skip to content' })}</a>
${page.landing ? `<header class="header header--landing"><div class="header__inner"><a class="brand" href="${href('home')}">${esc(site.name)}</a><div class="header__end">${LangSwitch(alternates)}<a class="btn btn--solid" href="#erdeklodes">${t({hu:'Egyeztessünk',en:'Let’s talk'})}</a></div></div></header>` : Header({ path: page.path, overlay: !!page.overlayHeader, alternates })}
${page.body}
${!['contact','terms','cookies','privacy','bespoke','trade','gallery'].includes(page.key)&&!page.path?.includes('/kalkulator/')&&page.path!=='/404.html'?`<a class="scroll-contact" data-cta="scroll_contact" href="${page.landing?'#erdeklodes':page.key==='interior'?'#ajanlatkeres':href('contact')}" hidden>${t({hu:'Egyeztetést kérek',en:'Get in touch'})} <span aria-hidden="true">→</span></a>`:''}
${page.landing ? `<footer class="footer"><div class="wrap"><p class="footer__brand">${esc(site.name)}</p><p>Budapest · <a href="${site.phoneHref}">${esc(site.phone)}</a> · <a href="mailto:${site.email}">${esc(site.email)}</a></p><p><a href="${href('privacy')}">${t({hu:'Adatkezelési tájékoztató',en:'Privacy notice'})}</a> · <a href="${href('imprint')}">${t({hu:'Impresszum',en:'Legal notice'})}</a> · <a href="${href('terms')}">${t({hu:'ÁSZF',en:'Terms'})}</a> · <a href="${href('cookies')}">${t({hu:'Sütitájékoztató',en:'Cookies'})}</a>${measurement.active ? ` · <a href="#consent" data-consent-open>${t({hu:'Mérési beállítások',en:'Measurement settings'})}</a>` : ''}</p></div></footer>` : Footer()}
${measurement.active ? ConsentBanner() : ''}
</body>
</html>
`;
}

const pages = [];
for (const lang of LANGS) {
  setLang(lang);
  for (const p of allPages()) {
    const file = p.path === '/404.html' ? '404.html' : join(p.path, 'index.html');
    out(file, layout(p, lang));
    pages.push(p);
  }
}
setLang('hu');
for (const page of campaignPages()) out(join(page.path,'index.html'),layout(page,'hu'));
const calculator={path:'/lakasfelujitas-budapest/kalkulator/',title:'Lakásfelújítási kalkulátor | Urban Flip Studio',description:'Budapesti lakásfelújítás költségbecslése öt lépésben.',ogImage:site.defaultOgImage,jsonLd:[],body:`<main id="tartalom" tabindex="-1"><header class="page-head"><div class="wrap"><h1>Lakásfelújítási kalkulátor</h1></div></header>${quickCalculator}</main>`};
out('lakasfelujitas-budapest/kalkulator/index.html',layout(calculator,'hu'));

// régi útvonal → új projektoldal (a GitHub Pages nem tud szerveroldali 301-et)
redirects.set('project-olive/index.html','/projektek/v15/');
for(const [file,target] of redirects){
 const en=file.startsWith('en/'),title=en?'Continue to the project':'Tovább az oldalra';
 const dest=join(ROOT,file);
 mkdirSync(dirname(dest),{recursive:true});
 writeFileSync(dest,`<!DOCTYPE html>
<html lang="${en?'en':'hu'}"><head><meta charset="utf-8"><title>${title} · Urban Flip Studio</title>
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${site.url}${target}">
<script defer src="${assets['redirect.js']}"></script>
<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
</head><body><p><a href="${target}">${title}</a></p></body></html>\n`);
}
const today = new Date().toISOString().slice(0, 10);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.url}${p.path}</loc>${LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${href(p.key, l)}"/>`).join('')}<lastmod>${today}</lastmod>${p.key.startsWith('project:')?[...new Set(Array.from(p.body.matchAll(/src="(\/images\/projects\/[^"]+\.jpg)"/g),m=>m[1]))].map(src=>`<image:image><image:loc>${site.url}${src}</image:loc></image:image>`).join(''):''}</url>`).join('\n')}
<url><loc>${site.url}${calculator.path}</loc><lastmod>${today}</lastmod></url>
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
out('site.webmanifest', JSON.stringify({
  name: site.name, short_name: 'Urban Flip', lang: 'hu', start_url: '/', display: 'browser',
  background_color: '#FAF8F3', theme_color: '#3B4A32',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
}, null, 2) + '\n');

console.log(`${pages.length} oldal + átirányítás, sitemap, robots, manifest kész.`);


import {bands} from '../src/assets/renovation.mjs';
for(const l of LANGS){
 const hu=l==='hu',sep=hu?';':',';
 const columns=hu?['Alapterület (m²)','Alap minimum (Ft)','Alap maximum (Ft)','Prémium minimum (Ft)','Prémium maximum (Ft)','Forrás']:['Area (m2)','Standard low (HUF)','Standard high (HUF)','Premium low (HUF)','Premium high (HUF)','Source'];
 const rows=[30,35,45,50,54,55,60,70,80,100].map(a=>[a,...bands.flat().map(n=>n*a),site.url+href('guide:0',l)]);
 out(hu?'arak-budapest-2027.csv':'budapest-costs-2027.csv','\uFEFF'+[columns,...rows].map(r=>r.join(sep)).join('\r\n')+'\r\n');
}
out('llms.txt',['# '+site.name,'','> Budapest, Hungary. Apartment renovation, interior design and furnishing. English and Hungarian. Gross indicative prices in HUF.','',...LANGS.flatMap(l=>['## '+(l==='hu'?'Magyar':'English'),'',...pages.filter(p=>p.key && !p.noindex && p.path===href(p.key,l) && (['home','renovation','interior','about','contact','guides','projects','gallery','services','trade','bespoke','guide:0','guide:2','guide:9','guide:20','guide:21'].includes(p.key)||/^(profile|project|special):/.test(p.key))).map(p=>`- [${p.title.split(' | ')[0]}](${site.url}${p.path})`),''])].join('\n'));

