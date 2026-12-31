import {psPage,psCard} from './ps3.mjs';
import { ProjectCosts, ProjectCostJump, ProjectCostOverview } from './project-costs.mjs';
import {directory,relatedWork,specialtyPages,guidePages,guideLinks,press} from './guides.mjs';
import { interiorPage } from './interior-page.mjs';
import { legalPages } from './legal-pages.mjs';
// Oldalsablonok. Minden oldal: { key, path, title, description, ogImage, jsonLd, overlayHeader, body }.
// A build nyelvenként egyszer hívja az allPages()-t (src/i18n.mjs → setLang); a key-ből jön a
// másik nyelvű megfelelő (hreflang + nyelvváltó).
import { site, process, why, team } from './data/site.mjs';
import { investorPage, investorProjectPage } from './investor-pages.mjs';
import { valueEnhancementPage } from './value-enhancement-page.mjs';
import { services, featuredServiceSlugs, formServices } from './data/services.mjs';
import { projects } from './data/projects.mjs';
import { subprojects, subprojectsIntro } from './data/subprojects.mjs';
import { lang, t, href, anchors } from './i18n.mjs';
import {
  esc, Picture, Hero, PageHead, SectionHeading, ServiceBlock, ProjectCard, ProjectFacts, BeforeAfterSlider,
  ProjectGallery, AccessibleLightbox, ProcessTimeline, ContactCTA, MidCta, resetMidCta, ContactForm, serviceBySlug, imgUrl, Breadcrumb, Tags,
  PlanCarousel, SubprojectCard, largest,
} from './components.mjs';

const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

const abs = (p) => site.url + p;
const BRAND = ` | ${site.name}`;

const orgLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#business`,
  name: site.name,
  url: abs(href('home')),
  telephone: site.phone.replace(/\s/g, ''),
  email: site.email,
  image: abs(`/images/projects/${site.defaultOgImage}-og.jpg`),
  description: t(site.tagline),
  areaServed: { '@type': 'City', name: 'Budapest' },
  openingHours:'Mo-Su 10:00-19:00',
  sameAs: [site.instagram],
  inLanguage: lang,
});

const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.href) })),
});

const crumb = (key, label) => ({ href: href(key), label: t(label) });
const HOME = { hu: 'Kezdőlap', en: 'Home' };

const closingCta = () => ContactCTA({
  title: t({ hu: 'Beszéljünk az elképzeléseiről.', en: 'Let’s discuss your plans.' }),
  text: t({
    hu: 'Írja meg, hogy felújításhoz, lakberendezéshez, eladásra felkészítéshez vagy befektetői együttműködéshez keres segítséget. Átbeszéljük a feladatot és a következő lépést.',
    en: 'Tell us whether you need renovation, interior design, sale preparation or an investor partnership. We will discuss the scope and the next step.',
  }),
});

const whyList = () => `<ul class="why">${why.map((w) => `<li>${esc(t(w))}</li>`).join('')}</ul>`;

/* ===================== KEZDŐLAP ===================== */
const studioStatement = (includeOpening = false, afterOpening = '') => `
    <p>${includeOpening ? 'Mitől lesz jó egy szolgáltatás? ' : ''}Attól, hogy az csinálja aki 30 éve a piacon van? Hogy gyors? Hogy olcsó?</p>${afterOpening}
    <p>Nem mi vagyunk a legrégebben a szakmában, nem mi vagyunk a legolcsóbbak, és összecsapni sem fogjuk a gyorsaság kedvéért.</p>
    <p>Szerintünk az árat, a határidőt és a referenciákat könnyű összehasonlítani. Azt már sokkal nehezebb előre látni, ki mennyire lelkiismeretesen áll majd a munkához. Ki fog még egyszer visszamenni a helyszínre, mert valamit érdemes újra átgondolni? Ki szán időt arra, hogy megkeresse a jobb megoldást?</p>
    <p>Ezek vagyunk mi. Számunkra a legfontosabb, hogy kiemelkedő szolgáltatást adjunk az első perctől az utolsóig, amiben a kommunikáció, az odaadás, lelkiismeretesség és a minőségi munka áll. Eddig is, és továbbra is leginkább ajánlások útján kapunk munkákat.</p>
    <p>Egyszerre kevés projektet vállalunk, és azokba minden energiánkat, ötletünket és lelkesedésünket beletesszük. Odafigyelünk. Kommunikálunk. Ha kell, még egyszer kimegyünk a helyszínre, csinálunk még egy 3D látványtervet, és hétvégén is egyeztetünk.</p>
    <p>Mert mi tényleg szeretjük ezt csinálni. <strong>Nekünk ez hivatás.</strong></p>`;

function home() {
  const featured = featuredServiceSlugs.map((s) => serviceBySlug[s]);
  const processId = t(anchors.process);
  return {
    key: 'home',
    title: t({
      hu: 'Urban Flip Studio — Teljes körű lakásfelújítás és enteriőrtervezés Budapesten',
      en: 'Urban Flip Studio — Full-scope apartment renovation and interior design in Budapest',
    }),
    description: t({
      hu: 'Generálfelújítás, önálló lakberendezés és styling, eladásra felkészítés Budapesten. Befektetőknek a lakáskereséstől az eladásig intézzük a projektet.',
      en: 'Full apartment renovation, independent interior design and styling, and sale preparation in Budapest. Investor projects managed from property search through to sale.',
    }),
    ogImage: 'vamhaz-korut/gallery/nappali-galeria',
    overlayHeader: true,
    jsonLd: [orgLd()],
    body: `<main id="tartalom" tabindex="-1">
${Hero({
  image: 'vamhaz-korut/gallery/nappali-galeria',
  alt: { hu: 'Világos, tágas nappali a Vámház körúti projektben: galériaszint, gömblámpák, magas ablakok', en: 'Bright, spacious living room in the Vámház körút project: gallery level, globe pendants, tall windows' },
  eyebrow: t({ hu: 'Generálkivitelezés · Enteriőrtervezés · Lakberendezés', en: 'General contracting · Interior design · Furnishing' }),
  title: t({ hu: 'Lakásfelújítás A–Z-ig, a tervezéstől a lakberendezésig.', en: 'Apartment renovation from A to Z, from design to furnishing.' }),
  lead: t({
    hu: 'Teljes generálfelújítást, önálló lakberendezést és eladásra felkészítést vállalunk Budapesten. Befektetőknek a lakáskereséstől az eladásig intézzük a projektet.',
    en: 'We offer full apartment renovation, independent interior design and sale preparation in Budapest. For investors, we manage the project from finding the property through to sale.',
  }),
  ctas: [
    { label: t({ hu: 'Kérek konzultációt', en: 'Book a consultation' }), href: href('contact') },
    { label: t({ hu: 'Befektetőként csatlakoznék', en: 'Explore investing' }), href: href('investors') },
  ],
})}
${press()}
<section class="section" aria-labelledby="intro-title"><div class="wrap split split--top home-intro__grid">
  <div>
    <span class="eyebrow">Urban Flip Studio</span>
    <h2 id="intro-title">${t({ hu: 'A tervezéstől az átadásig számíthat ránk', en: 'From the first plans to handover' })}</h2>
    <p class="lead">${t({
      hu: 'Budapesten önálló lakberendezési tervezést, teljes generálfelújítást és kulcsrakész berendezést is vállalunk. Kérhet csak tervet, vagy a kivitelezést és a berendezést is ránk bízhatja. Velünk beszéli át a költségkeretet, az anyagokat és az ütemezést, és a munka során is velünk egyeztet. Ha a helyszínen új kérdés merül fel, elmondjuk, milyen lehetőségei vannak, és közösen döntünk.',
      en: 'In Budapest, we offer standalone interior design, full renovation and turnkey furnishing. You can ask us for plans or entrust us with the construction and furnishing as well. You discuss the budget, materials and schedule directly with us, and we stay in touch throughout the work. If something unexpected comes up on site, we explain the options and decide together.',
    })}</p>
    <p class="mt-md"><a class="link-arrow" href="${href('contact')}">${t({ hu: 'Kérjen konzultációt', en: 'Request a consultation' })}</a></p>
  </div>
  <div class="ba-list ba-list--single">${BeforeAfterSlider({ ...projectBySlug['vamhaz-korut'].beforeAfter[0], room: { hu: 'Vámház körút — bontás közben és készen', en: 'Vámház körút — mid-demolition and finished' } })}</div>
</div></section>
<section class="section studio-calling" aria-labelledby="studio-calling"><div class="wrap studio-calling__grid">
  <header class="studio-calling__head"><h2 id="studio-calling">${t({ hu: 'Nekünk ez hivatás', en: 'This is our calling' })}</h2></header>
  <figure class="studio-calling__photo">
    ${Picture('site/rolunk', { alt: { hu: 'Sugi és Martin, az Urban Flip Studio alapítói', en: 'Sugi and Martin, founders of Urban Flip Studio' }, sizes: '(min-width: 1216px) 360px, (min-width: 760px) 30vw, calc(100vw - 32px)' })}
    <figcaption>${t({ hu: 'Sugi és Martin', en: 'Sugi and Martin' })}</figcaption>
  </figure>
  <div class="studio-calling__copy">
${lang === 'hu' ? `    ${studioStatement(true, `
    <button class="studio-calling__toggle" type="button" aria-controls="studio-calling-more" aria-expanded="false" hidden>
      <span>Tovább olvasom</span><span>Kevesebb</span>
    </button>
    <div id="studio-calling-more">`).trimStart()}` : `    <p class="studio-calling__origin">${t({
      hu: 'Házaspárként indítottuk az Urban Flip Studiót. Először a saját lakásainkat újítottuk fel, később mások is ránk bízták az otthonukat.',
      en: 'We started Urban Flip Studio as a married couple, renovating our own apartments. Later, clients began trusting us with their homes too.',
    })}</p>
    <p class="studio-calling__lead">${t({ hu: 'A piacon talál nálunk régebb óta dolgozó, olcsóbb vagy gyorsabb csapatot is.', en: 'You can find teams that have been around longer, charge less or work faster.' })} <strong>${t({ hu: 'Mi abban vagyunk igazán jók, hogy meglátjuk, mi lehet egy lakásból, és az ötlettől az utolsó részletig lelkiismeretesen végigvisszük a munkát.', en: 'Our strength is seeing what an apartment can become and carrying the work through with care, from the first idea to the last detail.' })}</strong></p>
    <p>${t({ hu: 'Egyszerre kevés projektet vállalunk, hogy mindegyikbe beletehessük minden energiánkat és ötletünket. Ha kell, visszamegyünk a helyszínre, készítünk még egy 3D látványtervet, és hétvégén is egyeztetünk. Mert szeretjük, amit csinálunk.', en: 'We take on a few projects at a time so each receives all our energy and ideas. When needed, we go back to the site, make another 3D visualisation and discuss decisions over the weekend. We love what we do.' })}</p>`}
    <p class="studio-calling__link"><a class="link-arrow" href="${href('about')}">${t({ hu: 'Bővebben rólunk', en: 'More about us' })}</a></p>${lang === 'hu' ? '\n    </div>' : ''}
  </div>
</div></section>

<section class="section section--alt" aria-labelledby="szolg-title"><div class="wrap">
  ${SectionHeading({
    eyebrow: t({ hu: 'Szolgáltatások', en: 'Services' }), title: t({ hu: 'Felújítás, lakberendezés és ingatlanprojektek', en: 'Renovation, interior design and property projects' }), id: 'szolg-title', split: true,
    intro: t({
      hu: 'Saját otthonhoz terveket, felújítást és berendezést adunk. Eladó lakását célzott felfrissítéssel és home staginggel készítjük fel a piacra. Befektetőként pedig a vásárlástól az eladásig ránk bízhatja a projektet.',
      en: 'For your own home, we offer plans, renovation and furnishing. For a sale, we prepare the apartment with targeted improvements and home staging. Investor projects are managed from purchase through to sale.',
    }),
  })}
  <ul class="services">${featured.map(ServiceBlock).join('')}</ul>
  <p class="mt-xl"><a class="link-arrow" href="${href('services')}">${t({ hu: 'Minden szolgáltatás', en: 'All services' })}</a></p>
  ${MidCta({
    text: t({ hu: 'Nem tudja, melyik szolgáltatásra van szüksége? Egy rövid egyeztetésen segítünk eldönteni.', en: 'Not sure which service you need? A short conversation will help us work it out together.' }),
    label: t({ hu: 'Kérek egy egyeztetést', en: 'Ask for a conversation' }),
  })}
</div></section>

<section class="section" aria-labelledby="proj-title"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Projektek', en: 'Projects' }), title: t({ hu: 'Válogatott munkáink', en: 'Selected work' }), id: 'proj-title' })}
  <div class="featured-design">
    <a class="featured-design__picture" href="${href('project:pecz-samu-utca')}" aria-label="${t({hu:'Pecz Samu utca · a projekt története',en:'Pecz Samu utca · project story'})}"><img loading="lazy" decoding="async" src="/images/interior/preview/nappali-800.webp" width="800" height="1000" alt="${t({hu:'A Pecz Samu utcai nappali hangulattáblája',en:'Living room moodboard for Pecz Samu utca'})}"></a>
    <div><p class="eyebrow">Pecz Samu utca · 126 m²</p>
    <h3>${t({hu:'Két új fürdőszoba és egyedi bútorok',en:'Two new bathrooms and bespoke furniture'})}</h3>
    <p>${t({hu:'A lakás elrendezése bevált. A fürdőket megújítottuk, a beépített szekrényeket a helyükre terveztük, a világítást az új bútorokhoz igazítottuk.',en:'The layout worked well. We updated both bathrooms, designed built-in storage to fit the space and planned the lighting around the new furniture.'})}</p>
    <a class="link-arrow" href="${href('project:pecz-samu-utca')}">${t({hu:'Megnézem a terveket és a költségeket',en:'See the designs and costs'})}</a>
    </div>
  </div>
  ${ProjectCostOverview()}
  <ul class="projects">${projects.map((p) => ProjectCard(p)).join('')}</ul>
  ${MidCta({
    text: t({ hu: 'Tetszik, amit lát? Meséljen a saját lakásáról — megnézzük, mit lehet belőle kihozni.', en: 'Like what you see? Tell us about your own apartment — we’ll look at what it could become.' }),
    label: t({ hu: 'Mesélek a lakásomról', en: 'Tell us about my apartment' }), phone: true,
  })}
</div></section>

<section class="section section--alt" id="${processId}" aria-labelledby="folyamat-title"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'A felújítás menete', en: 'Renovation process' }), title: t({ hu: 'Öt lépésben az átadásig', en: 'Five steps to handover' }), id: 'folyamat-title', split: true, intro: t(process.intro) })}
  ${ProcessTimeline(process.steps)}
  <p class="copy mt-lg">${t({
    hu: 'Az árat és az ütemezést mindig az adott lakás állapota és a közösen meghozott döntések alapján határozzuk meg.',
    en: 'Price and schedule are always based on the condition of the apartment and the decisions we make together.',
  })}</p>
  <p class="mt-md"><a class="btn btn--line" href="${href('contact')}">${t({ hu: 'Kezdjük az első lépéssel', en: 'Start with step one' })}</a></p>
</div></section>

<section class="section" aria-labelledby="miert-title"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Miért velünk?', en: 'Why us?' }), title: t({ hu: 'Amit tőlünk várhat', en: 'What you can expect from us' }), id: 'miert-title' })}
  ${whyList()}
</div></section>

${guideLinks()}
${closingCta()}
</main>`,
  };
}

/* ===================== SZOLGÁLTATÁSOK ===================== */
function servicesPage() {
  const crumbs = [crumb('home', HOME), crumb('services', { hu: 'Szolgáltatások', en: 'Services' })];
  return {
    key: 'services',
    title: t({ hu: 'Szolgáltatások — generálfelújítás, lakberendezés és ingatlanprojektek', en: 'Services — renovation, interior design and property projects' }) + BRAND,
    description: t({
      hu: 'Generálfelújítás, alaprajzi tervezés, lakberendezési csomagok és styling Budapesten. Eladásra felkészítés és befektetői együttműködés teljes projektszervezéssel.',
      en: 'Full renovation, layout planning, interior design packages and styling in Budapest. Sale preparation and investor partnerships with complete project coordination.',
    }),
    ogImage: 'gozmozdony-utca/gallery/nappali',
    jsonLd: [orgLd(), breadcrumbLd(crumbs), ...services.map((s) => ({
      '@context': 'https://schema.org', '@type': 'Service', name: t(s.title), description: t(s.text),
      provider: { '@id': `${site.url}/#business` }, areaServed: { '@type': 'City', name: 'Budapest' },
      url: abs(s.pageKey ? href(s.pageKey) : `${href('services')}#${s.slug}`), inLanguage: lang,
    }))],
    body: `<main id="tartalom" tabindex="-1">
${PageHead({
  crumbs, eyebrow: t({ hu: 'Szolgáltatások', en: 'Services' }),
  title: t({ hu: 'Saját otthon vagy befektetés — a megvalósítást ránk bízhatja', en: 'Your home or an investment — we manage the project' }),
  intro: t({
    hu: 'Önálló tervezést, teljes generálfelújítást vagy berendezést is kérhet. Eladó lakásoknál külön eladásra felkészítési ajánlatunk van, befektetőknek pedig a lakáskereséstől az elszámolásig szervezzük a projektet. A vállalt feladatokat és a díjazást az adott munkához rögzítjük. Úgy ütemezzük a projektjeinket, hogy legyen időnk személyesen egyeztetni és átgondolni a kivitelezés során felmerülő döntéseket.',
    en: 'Commission standalone design, a full renovation or furnishing. We offer a separate sale-preparation service and manage investor projects from property search to settlement. We agree the scope and fees for each project. We schedule our work to make time for personal discussions and for decisions that come up during construction.',
  }),
})}
${directory()}
${guideLinks()}
<section class="section section--flush" style="padding-top:0"><div class="wrap">
  ${services.map((s) => `<article class="sblock" id="${s.slug}" aria-labelledby="h-${s.slug}">
    <div>
      <h2 id="h-${s.slug}">${esc(t(s.title))}</h2>
      <p class="copy">${esc(t(s.text))}</p>
      ${s.slug==='reszleges-felujitas' ? `<p class="mt-md"><a class="link-arrow" href="${href('project:balazs-bela-utca')}">${t({hu:'Balázs Béla utca · képek és költségek',en:'Balázs Béla utca · photos and costs'})}</a></p>` : ''}
      ${s.note ? `<p class="sblock__note">${esc(t(s.note))}</p>` : ''}${s.pageKey ? `
      <p class="mt-md"><a class="btn btn--solid" href="${href(s.pageKey)}">${esc(t(s.cta))}</a></p>` : ''}
    </div>
    <div class="sblock__aside">
      ${s.plans ? PlanCarousel(projectBySlug[s.plans].plans, { id: `plans-${s.slug}`, sizes: '(min-width: 900px) 55vw, 100vw' }) : s.image ? `<figure class="media">${Picture(s.image, { alt: '', sizes: '(min-width: 900px) 55vw, 100vw', objectPosition: s.imagePosition })}</figure>` : ''}
      ${s.plans ? `<p class="caption">${t({ hu: 'A Vámház körúti projekt saját tervlapjai: koncepció, falak, galéria, világítás, elszívás, fűtés és víz.', en: 'Our own plan sheets for the Vámház körút project: concept, walls, gallery, lighting, ventilation, heating and plumbing.' })}</p>` : ''}
      ${s.list ? `<h3 class="visually-hidden">${esc(t(s.listTitle))}</h3><ul class="sblock__list" aria-label="${esc(t(s.listTitle))}">${t(s.list).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
    </div>
  </article>`).join('')}
  ${MidCta({
    text: t({ hu: 'Teljes felújításban gondolkodik, vagy csak egy kisebb munkát bízna ránk? Írja meg, mire van szüksége.', en: 'A full renovation or just one part of it? Tell us what you need and we’ll suggest a way forward.' }),
    label: t({ hu: 'Megírom, mire van szükségem', en: 'Tell us what you need' }), phone: true,
  })}
</div></section>
<section class="section section--alt" aria-labelledby="folyamat-title"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'A felújítás menete', en: 'Renovation process' }), title: t({ hu: 'Így zajlik a felújítás', en: 'How a renovation works' }), id: 'folyamat-title', split: true, intro: t(process.intro) })}
  ${ProcessTimeline(process.steps)}
</div></section>
${closingCta()}
</main>`,
  };
}

/* ===================== PROJEKTEK ===================== */
const furnitureTitle = { hu: 'Egyedi bútorok', en: 'Bespoke furniture' };

function furnitureSection() {
  const size = '(min-width: 760px) 25vw, 50vw';
  const zoom = t({ hu: 'Nagyítás', en: 'Enlarge' });
  const tile = (preview, full, caption) => `<figure>
    <button class="furniture__image" type="button" aria-label="${zoom} · ${esc(caption)}" data-full="${full}" data-alt="${esc(caption)}">${preview}</button>
    <figcaption class="caption">${esc(caption)}</figcaption>
  </figure>`;
  const photo = (image, alt) => tile(Picture(image, { alt, sizes: size }), largest(image), t(alt));
  const plan = (name, width, height, alt) => {
    const src = `/images/projects/pecz-samu/butorok/${name}.webp`;
    const caption = t(alt);
    return tile(`<img src="${src}" width="${width}" height="${height}" alt="${esc(caption)}" loading="lazy" decoding="async">`, src, caption);
  };
  return `<section class="furniture" id="egyedi-butorok" aria-labelledby="furniture-title">
  <h3 id="furniture-title">${t(furnitureTitle)}</h3>
  <p class="furniture__intro">${t({
    hu: 'Konyhát, gardróbot és más beépített bútort is tervezünk méretre. Kivitelező partnereinkkel a gyártást és a beépítést is megszervezzük.',
    en: 'We design made-to-measure kitchens, wardrobes and other fitted furniture. We also coordinate fabrication and installation with our specialist partners.',
  })}</p>
  <div class="furniture__projects">
    <article>
      <h4>Vámház körút</h4>
      <p>${t({ hu: 'Fehér, beépített konyhabútor és fa mosdószekrény a kész lakásban.', en: 'White fitted kitchen cabinets and a wooden vanity in the finished apartment.' })}</p>
      <div class="furniture__pair" data-gallery>
        ${photo('vamhaz-korut/gallery/konyha', { hu: 'Beépített konyhabútor', en: 'Fitted kitchen cabinets' })}
        ${photo('vamhaz-korut/gallery/furdo-mosdo', { hu: 'Dupla mosdó egyedi szekrénnyel', en: 'Double vanity with bespoke cabinetry' })}
      </div>
      <a class="link-arrow" href="${href('project:vamhaz-korut')}">${t({ hu: 'A Vámház körúti lakás', en: 'The Vámház körút apartment' })}</a>
    </article>
    <article>
      <h4>Pecz Samu utca</h4>
      <p>${t({ hu: 'A hálószobai tükrös gardrób előnézete és belső kiosztása a tervezési szakaszból.', en: 'The mirrored bedroom wardrobe and its internal layout during the design stage.' })}</p>
      <div class="furniture__pair furniture__pair--plans" data-gallery>
        ${plan('gardrob-vazlat', 1400, 626, { hu: 'A gardrób vázlata és belső kiosztása', en: 'Wardrobe sketch and internal layout' })}
        ${plan('gardrob-komandor', 936, 1050, { hu: 'A Komandor gardróbterve', en: 'Wardrobe design by Komandor' })}
      </div>
    </article>
  </div>
  <p class="mt-lg"><a class="link-arrow" href="${href('contact')}">${t({ hu: 'Egyeztessünk egyedi bútoráról', en: 'Discuss your bespoke furniture' })}</a></p>
</section>`;
}

function projectsIndex() {
  const crumbs = [crumb('home', HOME), crumb('projects', { hu: 'Projektek', en: 'Projects' })];
  return {
    key: 'projects',
    title: t({ hu: 'Projektek és referenciák — lakásfelújítás előtte–utána', en: 'Projects — apartment renovations before and after' }) + BRAND,
    description: t({
      hu: 'Budapesti lakásfelújítási és enteriőrtervezési referenciáink előtte–utána képekkel: Vámház körút (Project Olive), Gőzmozdony utca, Balázs Béla utca.',
      en: 'Our apartment renovation and interior design projects in Budapest with before-and-after photos: Vámház körút (Project Olive), Gőzmozdony utca, Balázs Béla utca.',
    }),
    ogImage: 'balazs-bela-utca/gallery/nappali',
    jsonLd: [breadcrumbLd(crumbs)],
    body: `<main id="tartalom" tabindex="-1">
${PageHead({
  crumbs, eyebrow: t({ hu: 'Projektek', en: 'Projects' }),
  title: t({ hu: 'Ezeket a lakásokat újítottuk fel', en: 'Apartments we have renovated' }),
  intro: t({ hu: 'Nézze meg, milyenek voltak a lakások a felújítás előtt, és mi készült belőlük.', en: 'See what the apartments looked like before the renovation and how they turned out.' }),
})}
${press()}
<section class="section" style="padding-top:clamp(1.75rem,4vw,3rem)"><div class="wrap">
  <p class="mb-md"><a class="link-arrow" href="#projekt-koltseg">${t({ hu: 'Megnézem a projektköltségeket', en: 'See project costs' })}</a></p>
  <ul class="projects">${psCard()}${projects.map((p) => ProjectCard(p, { headingLevel: 2 })).join('')}</ul>
</div></section>
${ProjectCosts()}
${roomGallery()}
<section class="section section--alt" aria-labelledby="reszprojektek"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Részprojektek', en: 'Partial projects' }), title: t({ hu: 'Kisebb munkáink', en: 'Smaller jobs' }), id: 'reszprojektek', split: true, intro: t(subprojectsIntro) })}
  <ul class="subprojects">${subprojects.map(SubprojectCard).join('')}</ul>
  ${MidCta({
    text: t({ hu: 'Egy konkrét részfeladatra keres kivitelezőt? Írja meg röviden, mit szeretne.', en: 'Looking for a contractor for one specific job? Tell us briefly what you need.' }),
    label: t({ hu: 'Részmunkát kérek', en: 'Ask about a partial job' }),
  })}
</div></section>
${closingCta()}
${AccessibleLightbox()}
</main>`,
  };
}

function projectPage(p, i) {
  const next = projects[(i + 1) % projects.length];
  const title = t(p.title);
  const crumbs = [crumb('home', HOME), crumb('projects', { hu: 'Projektek', en: 'Projects' }), crumb(`project:${p.slug}`, p.title)];
  const titleFull = p.subtitle ? `${title} – ${p.subtitle}` : title;
  const summary = t(p.summary);
  return {
    key: `project:${p.slug}`,
    title: `${titleFull} · ${district(p)} — ${t({ hu: 'lakásfelújítás és enteriőr', en: 'renovation and interior design' })}${BRAND}`,
    description: `${summary.split('. ')[0].replace(/\.$/, '')}. ${t({ hu: 'Előtte–utána képek, megoldások és galéria.', en: 'Before-and-after photos, solutions and gallery.' })}`,
    ogImage: p.hero,
    jsonLd: [breadcrumbLd(crumbs)],
    body: `<main id="tartalom" tabindex="-1">
<header class="page-head"><div class="wrap">
  ${Breadcrumb(crumbs)}
  <span class="eyebrow">${esc(t(p.location))} · ${district(p)}</span>
  <h1>${esc(title)}${p.subtitle ? ` <span style="font-style:italic;color:var(--olive)">– ${esc(p.subtitle)}</span>` : ''}</h1>
  <p class="lead">${esc(summary)}</p>
  ${Tags(p.tags, 'tags mt-md')}${ProjectCostJump(p.slug)}
</div></header>
${p.slug==='vamhaz-korut'?press():''}
<div class="phero">${Picture(p.hero, { alt: p.heroAlt, eager: true, sizes: '100vw' })}</div>

<section class="section" aria-labelledby="adatok"><div class="wrap">
  <h2 id="adatok" class="visually-hidden">${t({ hu: 'Projektadatok', en: 'Project facts' })}</h2>
  ${ProjectFacts(p.facts)}
  <div class="split mt-xl" style="align-items:start">
    <div><span class="eyebrow">${t({ hu: 'Kiindulási állapot', en: 'Starting point' })}</span><div class="copy">${p.starting.map((x) => `<p>${esc(t(x))}</p>`).join('')}</div></div>
    <div><span class="eyebrow">${t({ hu: 'A cél', en: 'The goal' })}</span><p class="lead" style="font-size:1.2rem">${esc(t(p.goal))}</p></div>
  </div>
</div></section>

${ProjectCosts(p.slug)}

<section class="section section--alt" aria-labelledby="galeria"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Galéria', en: 'Gallery' }), title: t({ hu: 'A kész lakás', en: 'The finished apartment' }), id: 'galeria' })}
  ${ProjectGallery(p.gallery, { id: `g-${p.slug}` })}
</div></section>

<section class="section" aria-labelledby="elotte-utana"><div class="wrap">
  ${SectionHeading({
    eyebrow: t({ hu: 'Előtte – utána', en: 'Before – after' }), title: t({ hu: 'Ugyanaz a tér, felújítás előtt és után', en: 'The same space, before and after' }), id: 'elotte-utana',
    intro: t({
      hu: 'A képeken ugyanaz a helyiség látszik felújítás előtt és után. Húzza el a csúszkát az összehasonlításhoz. A más nézőpontból készült fotókat egymás mellé tettük.',
      en: 'Each pair shows the same room. Where the viewpoint matches, you can compare them with a slider; otherwise they are shown side by side.',
    }),
  })}
  <div class="ba-list">${p.beforeAfter.map(BeforeAfterSlider).join('')}</div>
  ${p.beforeGallery.length ? `<h3 class="mt-xl" style="font-size:var(--fs-h3)">${t({ hu: 'A kiindulási állapotról', en: 'More of the starting point' })}</h3>
  <ul class="gallery mt-md" data-gallery aria-label="${t({ hu: 'Felújítás előtti képek', en: 'Photos before the renovation' })}">${p.beforeGallery.map((b) => `<li><button type="button" data-full="${imgUrl(b.image, 960)}" data-alt="${esc(t(b.alt))}" aria-label="${t({ hu: 'Nagyítás', en: 'Enlarge' })}: ${esc(t(b.alt))}">${Picture(b.image, { alt: b.alt, sizes: '(min-width: 800px) 33vw, 50vw' })}</button></li>`).join('')}</ul>` : ''}
  ${MidCta({
    text: t({ hu: 'Hasonló változást szeretne a saját lakásában? Küldjön néhány fotót és pár mondatot — a többit megbeszéljük.', en: 'Would you like a similar change in your own apartment? Send a few photos and a few lines — we’ll discuss the rest.' }),
    label: t({ hu: 'Hasonlót szeretnék', en: 'I’d like something similar' }), phone: true,
  })}
</div></section>

<section class="section section--alt" aria-labelledby="megoldasok"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Megoldások', en: 'Solutions' }), title: t({ hu: 'Mit és hogyan alakítottunk át', en: 'What we changed and how' }), id: 'megoldasok' })}
  <ul class="solutions">${p.solutions.map((s) => `<li><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p></li>`).join('')}</ul>
</div></section>

${relatedWork(p.slug)}
${p.floorplans.length || p.plans?.length ? `<section class="section" aria-labelledby="alaprajz"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Alaprajz és tervek', en: 'Floor plan and drawings' }), title: p.floorplans.length > 1 ? t({ hu: 'Alaprajzok', en: 'Floor plans' }) : t({ hu: 'Alaprajz', en: 'Floor plan' }), id: 'alaprajz' })}
  <div class="plans">${p.floorplans.map((f) => `<figure>${Picture(f.image, { alt: f.alt, sizes: '(min-width: 800px) 45vw, 100vw' })}<figcaption>${esc(t(f.caption))}</figcaption></figure>`).join('')}</div>
  ${p.plans?.length ? `<h3 class="mt-xl" style="font-size:var(--fs-h3)">${t({ hu: 'A műszaki tervek', en: 'The technical drawings' })}</h3>
  <p class="copy mt-sm">${t({ hu: 'A falakról, a világításról, a szellőzésről, a fűtésről és a vízszerelésről is készítettünk tervet, még a kivitelezés előtt.', en: 'Every trade got its own plan sheet before construction started — so decisions were not improvised on site.' })}</p>
  ${PlanCarousel(p.plans, { id: `plans-${p.slug}` })}` : ''}
</div></section>` : ''}

${p.video || p.press || p.story ? `<section class="section${relatedWork(p.slug)}
${p.floorplans.length || p.plans?.length ? ' section--alt' : ''}" aria-labelledby="tortenet"><div class="wrap split" style="align-items:start">
  <div>
    <span class="eyebrow">${t({ hu: 'A projekt története', en: 'The story of the project' })}</span>
    <h2 id="tortenet">${esc(p.subtitle || title)}</h2>
    ${p.story ? `<p class="copy">${esc(t(p.story))}</p>` : ''}
    ${p.press ? `<p class="press mt-lg">${esc(t(p.press))}</p>` : ''}
  </div>
  ${p.video ? `<div class="video-frame"><video controls preload="none" playsinline poster="${imgUrl(p.video.poster)}" aria-label="${esc(t(p.video.title))}"><source src="${p.video.src}" type="video/mp4"></video></div>` : '<div></div>'}
</div></section>` : ''}

<section class="section" aria-labelledby="kapcs-szolg"><div class="wrap">
  <h2 id="kapcs-szolg" style="font-size:var(--fs-h3);margin-bottom:var(--sp-md)">${t({ hu: 'Kapcsolódó szolgáltatások', en: 'Related services' })}</h2>
  <ul class="related">${p.serviceSlugs.map((s) => `<li><a href="${href('services')}#${s}">${esc(t(serviceBySlug[s].title))}</a></li>`).join('')}</ul>
</div></section>

<section class="section section--alt" aria-labelledby="kovetkezo"><div class="wrap">
  <a class="next-project" href="${href(`project:${next.slug}`)}">
    <div><span class="eyebrow">${t({ hu: 'Következő projekt', en: 'Next project' })}</span><h2 id="kovetkezo">${esc(t(next.title))}</h2><p class="copy">${esc(t(next.cardText))}</p></div>
    <div class="media">${Picture(next.hero, { alt: '', sizes: '(min-width: 800px) 45vw, 100vw' })}</div>
  </a>
</div></section>

${closingCta()}
${AccessibleLightbox()}
</main>`,
  };
}

/* ===================== RÓLUNK ===================== */
function about() {
  const crumbs = [crumb('home', HOME), crumb('about', { hu: 'Rólunk', en: 'About' })];
  return {
    key: 'about',
    title: t({ hu: 'Rólunk — egy házaspár, aki A-tól Z-ig felújít', en: 'About us — a couple who renovate from A to Z' }) + BRAND,
    description: t({
      hu: 'Sugi és Martin: lakberendezés és styling, teljes generálfelújítás, eladásra felkészítés és befektetői lakásprojektek Budapesten.',
      en: 'Sugi and Martin: interior design and styling, full renovations, sale preparation and investor-funded apartment projects in Budapest.',
    }),
    ogImage: 'vamhaz-korut/gallery/nappali-konyha',
    jsonLd: [orgLd(), breadcrumbLd(crumbs)],
    body: `<main id="tartalom" tabindex="-1">
${PageHead({
  crumbs, eyebrow: t({ hu: 'Rólunk', en: 'About us' }),
  title: t({ hu: 'Szeretünk lakásokat felújítani.', en: 'We enjoy renovating apartments.' }),
  intro: t({ hu: 'Házaspár vagyunk, és együtt vezetjük az Urban Flip Studiót. A közös munkát a saját lakásaink felújításával kezdtük.', en: 'We are a married couple and run Urban Flip Studio together. We started by renovating our own apartments.' }),
})}
<section class="section" style="padding-top:0"><div class="wrap split" style="align-items:start">
  <div class="copy">
    <p>${t({
      hu: 'Az első lakásokat a saját pénzünkből újítottuk fel. Ezeken tanultuk meg, hogyan kell megtervezni, megszervezni és végigvinni egy felújítást.',
      en: 'We renovated our first apartments with our own money, at our own risk. That is where we learned how much a good layout, well-planned light or a precisely finished joint matters.',
    })}</p>
    <p>${t({
      hu: 'Ma már ügyfeleinknek is tervezünk és újítunk fel otthonokat. Önálló lakberendezést és stylingot, teljes generálfelújítást vagy ezek együttes megvalósítását is vállaljuk. Sugi a tereket és a berendezést tervezi, Martin a műszaki egyeztetéseket és a kivitelezést szervezi.',
      en: 'We now design and renovate clients’ homes too. We offer independent interior design and styling, full renovations or both together. Sugi plans the spaces and interiors; Martin coordinates technical decisions and construction.',
    })}</p>
    <p>${t({
      hu: 'A saját lakásprojektjeink tapasztalatára épül a befektetői együttműködésünk is. A befektető finanszírozza a vásárlást és a felújítást, mi intézzük a lakáskeresést, a kivitelezést és az eladást.',
      en: 'Our investor partnership builds on our own apartment projects. The investor funds the purchase and renovation; we handle the property search, construction and sale.',
    })} <a href="${href('investors')}">${t({ hu: 'A befektetői együttműködés részletei', en: 'How the investor partnership works' })}</a></p>
    <h2>${t({ hu: 'Mitől lesz jó egy szolgáltatás?', en: 'What makes a service good?' })}</h2>${lang === 'hu' ? studioStatement() : `
    <p>Is it the quality? How quickly it is delivered? The price?</p>
    <p>Prices, timelines and past work are easy to compare. You can find teams that have been around longer, charge less or work faster. What is harder to judge in advance is the care someone will bring to the work. Who will take the time to see whether there is a better solution after finding the first good one?</p>
    <p><strong>We make time for that.</strong> We take on a few projects at a time and put all our energy, ideas and enthusiasm into them.</p>
    <p>We pay attention. We stay in touch. We think things through. When needed, we go back to the site, make another 3D visualisation and discuss decisions over the weekend.</p>
    <p>We genuinely love doing this. <strong>For us, it is a calling.</strong></p>`}
    <p>${t({ hu: 'Az eddigi legnagyobb közös munkánk a Vámház körúti lakás, a', en: 'Our biggest project together so far is the Vámház körút apartment,' })} <a href="${href('project:vamhaz-korut')}">Project Olive</a>${t({
      hu: ' volt. Hónapokig kerestük a burkolatokat, a lámpákat, a kilincseket és a színeket — ugyanezzel a figyelemmel dolgozunk az ügyfeleink lakásain is.',
      en: '. We spent months searching for the tiles, the lamps, the door handles and the colours — and we bring the same attention to our clients’ homes.',
    })}</p>
  </div>
  <figure class="media media--45" style="max-width:30rem">${Picture('site/rolunk', { alt: { hu: 'Az Urban Flip Studio két alapítója', en: 'The two founders of Urban Flip Studio' }, sizes: '(min-width: 900px) 30rem, 100vw' })}</figure>
</div></section>

<section class="section section--alt" aria-labelledby="kik-title"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Kik vagyunk', en: 'Who we are' }), title: t({ hu: 'Ki mivel foglalkozik?', en: 'Who does what?' }), id: 'kik-title', split: true,
    intro: t({ hu: 'Sugi a lakás berendezését tervezi, Martin a műszaki munkákat szervezi. A fontos döntéseket együtt hozzuk meg.', en: 'Sugi plans the interiors and Martin organises the building work. We make the important decisions together.' }) })}
  <ul class="profiles">${[team.sugi,team.martin].map(person=>`<li class="profile"><span class="eyebrow">${esc(t(person.role))}</span><h3><a href="${href('profile:'+person.name.toLowerCase())}">${person.name} →</a></h3><p class="copy">${esc(t(person.bio))}</p></li>`).join('')}</ul>
</div></section>

<section class="section" aria-labelledby="helyszin-title"><div class="wrap split split--top">
  <figure class="media media--45" style="max-width:30rem">${Picture('site/munka-kozben', { alt: { hu: 'Festékárnyalatok próbája a felújítás alatt álló lakásban, a padlóra terített mintalapokon', en: 'Testing paint shades in the apartment under renovation, on sample boards laid out on the floor' }, sizes: '(min-width: 900px) 30rem, 100vw', objectPosition: '50% 40%' })}</figure>
  <div>
    <span class="eyebrow">${t({ hu: 'Ahogy dolgozunk', en: 'How we work' })}</span>
    <h2 id="helyszin-title">${t({ hu: 'Végig ott vagyunk.', en: 'We are there throughout.' })}</h2>
    <p class="copy">${t({
      hu: 'A burkolatokat, a lámpákat, a kilincseket és a színeket az adott lakáshoz választjuk. A festékeket a helyszínen is kipróbáljuk, mert a színek másképp mutatnak a lakás fényében. A kivitelezés alatt rendszeresen kijárunk, és ellenőrizzük a munkát.',
      en: 'We choose tiles, lamps, handles and colours to suit each apartment. We also test paints on site because colours look different in the apartment’s own light. During the build, we visit regularly to check the work.',
    })}</p>
    <p class="copy">${t({
      hu: 'A fizikai munkát egy állandó, megbízható csapat végzi, akikkel projektről projektre együtt dolgozunk — bontástól a parkettázásig.',
      en: 'The physical work is done by a steady, reliable team we work with from project to project — from demolition to laying the parquet.',
    })}</p>
    <p class="mt-md"><a class="link-arrow" href="${href('contact')}">${t({ hu: 'Beszéljünk a lakásáról', en: 'Let’s talk about your apartment' })}</a></p>
  </div>
</div></section>

<section class="section" aria-labelledby="miert-title"><div class="wrap">
  ${SectionHeading({ eyebrow: t({ hu: 'Alapelvek', en: 'Principles' }), title: t({ hu: 'Amit tőlünk várhat', en: 'What you can expect from us' }), id: 'miert-title' })}
  ${whyList()}
  <p class="copy mt-lg">${t({ hu: 'További képeket az', en: 'Everyday life in the studio is also on' })} <a href="${site.instagram}" rel="noopener" target="_blank">${t({ hu: 'Instagramon', en: 'Instagram' })}</a>${t({ hu: ' is talál.', en: '.' })}</p>
</div></section>
${closingCta()}
</main>`,
  };
}

/* ===================== KAPCSOLAT ===================== */
function contact() {
  const crumbs = [crumb('home', HOME), crumb('contact', { hu: 'Kapcsolat', en: 'Contact' })];
  return {
    key: 'contact',
    title: t({ hu: 'Kapcsolat — felújítás, lakberendezés és ingatlanprojektek', en: 'Contact — renovation, interior design and property projects' }) + BRAND,
    description: t({
      hu: 'Keressen minket generálfelújítással, lakberendezéssel, eladásra felkészítéssel vagy befektetői együttműködéssel kapcsolatban.',
      en: 'Contact us about full renovation, interior design, sale preparation or an investor partnership.',
    }),
    ogImage: 'balazs-bela-utca/after/konyha',
    jsonLd: [orgLd(), breadcrumbLd(crumbs)],
    body: `<main id="tartalom" tabindex="-1">
${PageHead({
  crumbs, eyebrow: t({ hu: 'Kapcsolat', en: 'Contact' }),
  title: t({ hu: 'Egyeztessünk a terveiről', en: 'Let’s discuss your plans' }),
  intro: t({
    hu: 'Írjon nekünk, kérjen visszahívást, vagy hívjon közvetlenül.',
    en: 'Send us a message, request a callback or call us directly.',
  }),
})}
<div class="wrap direct-call"><a class="link-arrow" href="${site.phoneHref}">${esc(site.phone)}</a> <a class="link-arrow" href="${site.whatsapp}" rel="noopener" target="_blank">WhatsApp</a></div>
<section class="section contact-main"><div class="wrap contact-grid">
  <div><h2 class="mb-md">${t({ hu: 'Miben segíthetünk?', en: 'How can we help?' })}</h2>${ContactForm({ services: formServices })}</div>
  <aside aria-labelledby="elerhetoseg">
    <h2 id="elerhetoseg" class="eyebrow">${t({ hu: 'Közvetlen elérhetőség', en: 'Direct contact' })}</h2>
    <ul class="contact-list">
      <li><span>${t({ hu: 'Telefon', en: 'Phone' })}</span><a href="${site.phoneHref}">${esc(site.phone)}</a></li>
      <li><span>${t({ hu: 'E-mail', en: 'Email' })}</span><a href="mailto:${site.email}">${esc(site.email)}</a></li>
      <li><span>WhatsApp</span><a href="${site.whatsapp}" target="_blank" rel="noopener">${t({ hu: 'Üzenet WhatsAppon', en: 'Message on WhatsApp' })}<span class="visually-hidden"> (${t({ hu: 'új lapon nyílik', en: 'opens in a new tab' })})</span></a></li>
      <li><span>Instagram</span><a href="${site.instagram}" target="_blank" rel="noopener">@urbanflipstudio<span class="visually-hidden"> (${t({ hu: 'új lapon nyílik', en: 'opens in a new tab' })})</span></a></li>
    </ul>
    <p class="copy mt-md" style="font-size:var(--fs-small)">${t({ hu: 'Budapesti lakásokkal dolgozunk.', en: 'We work on apartments in Budapest.' })}</p>
    ${lang==='hu'?`<p class="mt-md"><a class="link-arrow" href="/vetel-elotti-felujitasi-attekintes/">Vétel előtt áll? Nézzük át a hirdetést</a></p><p class="mt-md"><a class="link-arrow" href="/ugyfelportal/#minta">Így követheti projektjét az ügyfélportálon</a></p><p class="mt-md"><a class="link-arrow" href="/ugyfelportal/#mintaajanlat">Háromváltozatos mintaajánlat</a></p>`:''}
    <a class="link-arrow" href="#elso-egyeztetes">${t({ hu: 'Mi történik az első egyeztetésen?', en: 'What happens at the first consultation?' })}</a>
  </aside>
</div></section>
<section class="section section--alt" id="elso-egyeztetes" aria-labelledby="elso-egyeztetes-title"><div class="wrap split split--top">
  <div>
    <p class="eyebrow">${t({ hu: 'Pecz Samu utca', en: 'Pecz Samu utca' })}</p>
    <h2 id="elso-egyeztetes-title">${t({ hu: 'Így indul a közös munka', en: 'How we get started' })}</h2>
    <p class="copy">${t({ hu: 'A Pecz Samu utcai lakásnál az első találkozót a helyszínen tartottuk. Így együtt tudtuk végignézni, mi működik jól, és min szeretnének változtatni.', en: 'For the Pecz Samu apartment, we met on site first so we could walk through what already worked and what the clients wanted to change.' })}</p>
  </div>
  <div>
    <h3>${t({ hu: 'Átbeszéljük, mit szeretne', en: 'We discuss what you want' })}</h3>
    <p class="copy">${t({ hu: 'Végigjárjuk a lakást, és helyiségenként átbeszéljük az igényeit, azt is, hogy mi maradjon meg.', en: 'We walk through the apartment room by room and discuss what you need, including what you would like to keep.' })}</p>
    <h3 class="mt-md">${t({ hu: 'A helyszínen felmérünk mindent', en: 'We take measurements on site' })}</h3>
    <p class="copy">${t({ hu: 'Lemérjük az érintett tereket, fotókat és rövid videót készítünk, hogy a tervezésnél a részletekhez is vissza tudjunk nyúlni.', en: 'We measure the spaces and take photos and a short video so we can refer back to the details as we design.' })}</p>
    <h3 class="mt-md">${t({ hu: 'Öntől elég az alaprajz és pár kép', en: 'A floor plan and a few images are enough' })}</h3>
    <p class="copy">${t({ hu: 'A felmérés után csak a meglévő alaprajzot és néhány inspirációs képet kértünk. Pár Pinterest-kép vagy elmentett fotó is elég ahhoz, hogy lássuk, mi tetszik Önnek. Utána elkezdünk tervezni.', en: 'After the visit, we only asked for the existing floor plan and a few inspiration images. A handful of Pinterest pins or saved photos is enough to show us what you like. Then we start designing.' })}</p>
    <a class="link-arrow" href="#contact-form">${t({ hu: 'Egyeztessünk a lakásáról', en: 'Discuss your apartment' })}</a>
  </div>
</div></section>
</main>`,
  };
}

/* ===================== ADATKEZELÉSI TÁJÉKOZTATÓ ===================== */
/* ===================== 404 (csak a gyökérben — a GitHub Pages egyetlen 404.html-t szolgál ki) ===================== */
function notFound() {
  return {
    key: null,
    path: '/404.html',
    noindex: true,
    title: `Az oldal nem található / Page not found${BRAND}`,
    description: 'A keresett oldal nem található.',
    ogImage: site.defaultOgImage,
    jsonLd: [],
    body: `<main id="tartalom" tabindex="-1">
${PageHead({ eyebrow: '404', title: 'Ezt az oldalt nem találjuk', intro: 'Lehet, hogy a cím megváltozott. Innen biztosan továbbjut:' })}
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="btn-row"><a class="btn btn--solid" href="/">Kezdőlap</a><a class="btn btn--line" href="/projektek/">Projektek</a><a class="btn btn--line" href="/kapcsolat/">Kapcsolat</a></div>
  <p class="copy mt-lg" lang="en">Page not found — <a href="/en/">continue in English</a>.</p>
</div></section>
</main>`,
  };
}

export function allPages() {
  resetMidCta();
  const pages = [home(), servicesPage(), projectsIndex(), psPage(), ...projects.map(projectPage), about(), contact(), ...legalPages(), investorPage(), investorPage(true), ...projects.map(investorProjectPage), valueEnhancementPage(), interiorPage(), ...guidePages(),...specialtyPages()];
  for (const p of pages) p.path = href(p.key);
  if (lang === 'hu') pages.push(notFound());
  return pages;
}

const rooms=[['konyha','Konyhák','Kitchens'],['furdo','Fürdőszobák','Bathrooms'],['nappali','Nappalik','Living rooms'],['haloszoba','Hálószobák','Bedrooms']];
function roomGallery(){
 return `<section class="wrap uf-rooms" id="inspiracio"><h2>${t({hu:'Helyiségek három budapesti otthonból',en:'Rooms from three Budapest homes'})}</h2>
 <div class="uf-links">${rooms.map(([id,hu,en])=>`<a href="#${id}">${t({hu,en})}</a>`).join('')}<a href="#egyedi-butorok">${t(furnitureTitle)}</a></div>
 ${rooms.map(([id,hu,en])=>`<section id="${id}"><h3>${t({hu,en})}</h3><div class="uf-cards">${projects.map(p=>{
 const pic=p.gallery.find(g=>g.image.split('/').pop().startsWith(id));
 return `<a href="${href('project:'+p.slug)}#galeria">${Picture(pic.image,{alt:t(pic.alt),sizes:'(max-width:720px) 90vw, 33vw'})}<strong>${t(p.title)} ↗</strong><p>${esc(t(pic.alt))}</p></a>`;
 }).join('')}</div></section>`).join('')}
 ${furnitureSection()}
 <div class="uf-links"><a href="${href('interior')}">${t({hu:'Lakberendezési tervek és árak',en:'Interior design plans and fees'})} →</a></div></section>`;
}
function district(p){
 return p.slug==='gozmozdony-utca'?t({hu:'X. kerület · Kőbánya',en:'District X · Kőbánya'}):t({hu:'IX. kerület · Ferencváros',en:'District IX · Ferencváros'});
}
