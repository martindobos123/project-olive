import { lang, t, href } from './i18n.mjs';
import { site } from './data/site.mjs';
import { Breadcrumb, ContactForm, Picture, esc } from './components.mjs';

const tr = (hu, en) => lang === 'hu' ? hu : en;
const serviceName = { hu: 'Egyedi projektek', en: 'Bespoke projects' };

export function inspirationPhoto(name, { compact = false } = {}) {
  const manor = name === 'manor';
  const base = '/images/bespoke/' + name;
  const [small, large, height] = manor ? [720, 1440, 831] : [640, 1040, 1560];
  const landmark = manor
    ? tr('Nádasdy-kastély, Nádasdladány', 'Nádasdy Mansion, Hungary')
    : tr('Erdei faház, Ausztria', 'Woodland cabin, Austria');
  const alt = manor
    ? tr('A nádasdladányi Nádasdy-kastély tornyos homlokzata a park felől.', 'The towers of Nádasdy Mansion seen from the grounds in Nádasdladány.')
    : tr('Keskeny erdei ösvény vezet a fenyők között álló kis faházhoz.', 'A narrow path through the trees leads to a small timber cabin in Austria.');
  const credit = manor
    ? `<a rel="noopener" href="https://commons.wikimedia.org/wiki/File:V._N%C3%A1dasdy-kast%C3%A9ly_%283730._sz%C3%A1m%C3%BA_m%C5%B1eml%C3%A9k%29_2.jpg">Kontiki</a> · <a rel="license" href="https://creativecommons.org/licenses/by-sa/2.5/hu/">CC BY-SA 2.5 HU</a> (${tr('átméretezve', 'resized')})`
    : `<a rel="noopener" href="https://unsplash.com/photos/brown-wooden-house-in-the-middle-of-green-trees-BNX4W2GDjxI">Daniel J. Schwarz · Unsplash</a>`;
  return `<figure class="bespoke-photo" style="margin:0">
    <img width="${large}" height="${height}" style="width:100%" alt="${esc(alt)}" src="${base}-${small}.webp"
      srcset="${base}-${small}.webp ${small}w, ${base}-${large}.webp ${large}w"
      sizes="(min-width:1280px) 656px, (min-width:900px) 52vw, 94vw"
      ${manor && !compact ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
    <figcaption class="caption">${tr('Inspiráció', 'Inspiration')} · ${landmark}<br><small>${tr('Fotó', 'Photo')} · ${credit}</small></figcaption>
  </figure>`;
}

export function bespokePage({ orgLd, breadcrumbLd, crumb }) {
  const crumbs = [
    crumb('home', { hu: 'Kezdőlap', en: 'Home' }),
    crumb('services', { hu: 'Szolgáltatások', en: 'Services' }),
    crumb('bespoke', serviceName),
  ];
  const description = tr(
    'Vadászkastély, erdei faház vagy egy régi malom felújítását tervezi? Különleges épületeket keresünk, amelyekre akár egy teljes évet is szánnánk.',
    'Planning to restore a hunting lodge, woodland cabin or old mill? We are looking for an unusual renovation we could dedicate a whole year to.'
  );
  return {
    key: 'bespoke',
    title: tr('Egyedi projektek – különleges épületek felújítása és berendezése', 'Bespoke projects – renovation and interiors for unusual buildings') + ' | ' + site.name,
    description,
    ogImagePath: '/images/bespoke/manor-og.jpg',
    jsonLd: [orgLd(), breadcrumbLd(crumbs), {
      '@context': 'https://schema.org', '@type': 'Service', name: t(serviceName),
      url: site.url + href('bespoke'), description, provider: { '@id': site.url + '/#business' },
    }],
    body: `<main id="tartalom" class="bespoke" tabindex="-1">
  <header class="wrap bespoke-intro">
    ${Breadcrumb(crumbs)}
    <div class="bespoke-pair">
      <div>
        <span class="eyebrow">${t(serviceName)}</span>
        <h1>${tr('Lehet, hogy épp az Ön házáról álmodunk.', 'Perhaps yours is the place we’ve been dreaming of.')}</h1>
        <p>${tr('Az egyik nagy álmunk, hogy egyszer felújítsunk és berendezzünk egy vadászkastélyt. Ugyanilyen lelkesedéssel vágnánk bele egy régi vízimalom vagy egy apró erdei faház átalakításába is.', 'We’ve always dreamed of restoring and furnishing a hunting lodge. We’d be just as excited to turn an old watermill into a home or bring a tiny woodland cabin back to life.')}</p>
        <a class="btn btn--solid" data-cta="bespoke_contact" href="#erdeklodes">${tr('Mesélek a tervemről', 'Tell us about your idea')} <span aria-hidden="true">↓</span></a>
      </div>
      ${inspirationPhoto('manor')}
    </div>
  </header>

  <section class="bespoke-focus" aria-labelledby="year-title"><div class="wrap bespoke-founders">
    <div>
      <span class="eyebrow">${tr('Sugi és Martin', 'Sugi and Martin')}</span>
      <h2 id="year-title">${tr('Akár egy évig csak az Ön projektjén dolgoznánk.', 'We’d dedicate up to a year to your project alone.')}</h2>
      <p>${tr('Ha a feladat úgy kívánja, készek vagyunk kizárólagosan elköteleződni. Közösen megbeszéljük, mikor kezdjünk, és mennyi időre lesz szükség. Erre az időszakra más munkát nem vállalnánk.', 'If the project calls for it, we’re ready to make an exclusive commitment. We’d agree on the start date and duration together, and take on no other work during that time.')}</p>
      <p>${tr('Mi ketten járnánk ki a helyszínre. Sugi a tereket és a berendezést tervezné, Martin a szakemberek munkáját fogná össze. Az első bejárástól a beköltözésig közvetlenül velünk beszélne.', 'We’d both be on site. Sugi would design the interiors and furnishings, and Martin would coordinate the trades. You’d speak directly with us from the first visit until you move in.')}</p>
      <a class="link-arrow" href="${href('about')}">${tr('Ismerjen meg minket', 'Meet the two of us')}</a>
    </div>
    ${Picture('site/rolunk', {alt:tr('Sugi és Martin, az Urban Flip Studio alapítói','Sugi and Martin, founders of Urban Flip Studio'),sizes:'(min-width:900px) 364px, 85vw'})}
  </div></section>

  <section class="wrap bespoke-pair bespoke-detail" aria-labelledby="wood-title">
    ${inspirationPhoto('cabin')}
    <div>
      <span class="eyebrow">${tr('Egy apró faház', 'A tiny cabin')}</span>
      <h2 id="wood-title">${tr('Hol inná meg a reggeli kávéját?', 'Where would you have your morning coffee?')}</h2>
      <p>${tr('Képzelje el, hogy ott állunk a faházban. Ön megmutatja, honnan a legszebb a kilátás, mi pedig már azon gondolkodunk, hogyan férne el ott egy mély ablakpad, mellette a könyvei és egy kis asztal.', 'Imagine sitting together in a little cabin. You show us where the view is best. We’re already working out how to fit a deep window seat there, with your books within reach and a small table for your morning coffee.')}</p>
      <p>${tr('Egy kastélyban talán egy régi cserépkályha köré terveznénk a szalont. Egy malomban meghagynánk a kopott gerendákat. Arra vagyunk kíváncsiak, Ön miért szeretett bele ebbe a helybe.', 'In a manor house, we might plan the sitting room around an old tiled stove. In a mill, we’d keep the worn timber beams. We want to know what made you fall in love with your place.')}</p>
    </div>
  </section>

  <section class="contact-main section--alt" id="erdeklodes" aria-labelledby="idea-title">
    <div class="wrap bespoke-enquiry">
      <div>
        <span class="eyebrow">${tr('Az első beszélgetés', 'A first conversation')}</span>
        <h2 id="idea-title">${tr('Ön milyen helyről álmodik?', 'What place do you dream about?')}</h2>
        <p>${tr('Egy régi présház, egy elhagyott állomásépület vagy valami egészen más? Írja meg pár mondatban, hol van, és mit képzelt el oda. Akkor is örömmel beszélgetünk róla, ha még csak az ötlet van meg.', 'A vineyard cottage, a disused railway station or something else entirely? Tell us where it is and what you have in mind. We’d be glad to talk even if it’s still just an idea.')}</p>
        <p>${tr('Ha van róla fotója vagy egy vázlata, e-mailben is elküldheti.', 'If you have photos or a sketch, you can email them to us.')}</p>
        <a class="link-arrow" href="mailto:${site.email}?subject=${encodeURIComponent(tr('Egyedi projekt','Bespoke project'))}">${site.email}</a>
      </div>
      ${ContactForm({fixedService:{hu:'Egyedi projekt', en:'Bespoke project'}})}
    </div>
  </section>
</main>`,
  };
}
