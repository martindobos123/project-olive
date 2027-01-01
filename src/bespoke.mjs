import { lang, t, href } from './i18n.mjs';
import { site } from './data/site.mjs';
import { Breadcrumb, ContactForm, Picture, esc } from './components.mjs';

const tr = (hu, en) => lang === 'hu' ? hu : en;
const serviceName = { hu: 'Egyedi projektek', en: 'Bespoke projects' };

const inspiration = {
  manor: {
    sizes: [720, 1440, 831],
    place: ['Nádasdy-kastély, Nádasdladány', 'Nádasdy Mansion, Hungary'],
    alt: ['A nádasdladányi Nádasdy-kastély tornyos homlokzata a park felől.', 'The towers of Nádasdy Mansion seen from the grounds in Nádasdladány.'],
    credit: 'Kontiki',
    url: 'https://commons.wikimedia.org/wiki/File:V._N%C3%A1dasdy-kast%C3%A9ly_%283730._sz%C3%A1m%C3%BA_m%C5%B1eml%C3%A9k%29_2.jpg',
    licence: 'https://creativecommons.org/licenses/by-sa/2.5/hu/',
  },
  library: {
    sizes: [640, 1040, 1560],
    place: ['Könyvtárterem, Budapest', 'Library, Budapest'],
    alt: ['Íves falépcső és faragott oszlopok egy budapesti könyvtár polcai előtt.', 'Curved wooden stairs and carved columns beside bookshelves in a Budapest library.'],
    credit: 'Adrian Botica · Unsplash',
    url: 'https://unsplash.com/photos/a-staircase-in-a-library-with-a-chandelier-hanging-from-the-ceiling-LT9XWac-0Mw',
  },
  villa: {
    sizes: [720, 1440, 810],
    place: ['Villa a Garda-tónál, Olaszország', 'Villa on Lake Garda, Italy'],
    alt: ['A sárga villa nyitott ajtaja a napos teraszra és a kertre néz.', 'Open doors at a yellow villa overlooking a sunlit terrace and garden.'],
    credit: 'Marc Snailum · Unsplash',
    url: 'https://unsplash.com/photos/elegant-villa-with-manicured-gardens-by-a-lake-8oOPN5I_d2A',
  },
  cabin: {
    sizes: [640, 1040, 1560],
    place: ['Erdei faház, Ausztria', 'Woodland cabin, Austria'],
    alt: ['Keskeny erdei ösvény vezet a fenyők között álló kis faházhoz.', 'A narrow path through the trees leads to a small timber cabin in Austria.'],
    credit: 'Daniel J. Schwarz · Unsplash',
    url: 'https://unsplash.com/photos/brown-wooden-house-in-the-middle-of-green-trees-BNX4W2GDjxI',
  },
};

export function inspirationPhoto(name, { compact = false } = {}) {
  const photo = inspiration[name];
  const base = '/images/bespoke/' + name;
  const [small, large, height] = photo.sizes;
  const landmark = tr(...photo.place);
  const alt = tr(...photo.alt);
  const credit = `<a rel="noopener" href="${esc(photo.url)}">${esc(photo.credit)}</a>` +
    (photo.licence ? ` · <a rel="license" href="${photo.licence}">CC BY-SA 2.5 HU</a> (${tr('átméretezve', 'resized')})` : '');
  return `<figure class="bespoke-photo" style="margin:0">
    <img width="${large}" height="${height}" style="width:100%" alt="${esc(alt)}" src="${base}-${small}.webp"
      srcset="${base}-${small}.webp ${small}w, ${base}-${large}.webp ${large}w"
      sizes="(min-width:1280px) 656px, (min-width:900px) 52vw, 94vw"
      ${name === 'manor' && !compact ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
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
    'Kastélyfelújítás és villafelújítás az eredeti részletek megőrzésével. A tervezéstől a berendezésig akár egy évig csak az Ön projektjén dolgoznánk.',
    'Castle and villa renovation with care for original details. From planning to furnishing, we could dedicate up to a year exclusively to your project.'
  );
  return {
    key: 'bespoke',
    title: tr('Kastélyfelújítás és villafelújítás', 'Castle and villa renovation') + ' | ' + site.name,
    description,
    ogImagePath: '/images/bespoke/manor-og.jpg',
    jsonLd: [orgLd(), breadcrumbLd(crumbs), {
      '@context': 'https://schema.org', '@type': 'Service', name: t(serviceName),
      serviceType: lang === 'hu' ? ['Kastélyfelújítás', 'Villafelújítás', 'Lakberendezés'] : ['Castle renovation', 'Villa renovation', 'Interior design'],
      url: site.url + href('bespoke'), description, provider: { '@id': site.url + '/#business' },
    }],
    body: `<main id="tartalom" class="bespoke" tabindex="-1">
  <header class="wrap bespoke-intro">
    ${Breadcrumb(crumbs)}
    <div class="bespoke-pair">
      <div>
        <span class="eyebrow">${tr('Kastély- és villafelújítás', 'Castle and villa renovation')}</span>
        <h1>${tr('Lehet, hogy épp az Ön házáról álmodunk.', 'Perhaps yours is the place we’ve been dreaming of.')}</h1>
        <p>${tr('Az egyik nagy álmunk, hogy egyszer felújítsunk és berendezzünk egy vadászkastélyt. Ugyanilyen lelkesedéssel vágnánk bele egy régi budai villa felújításába, egy vízimalom vagy egy apró erdei faház átalakításába is.', 'We’ve always dreamed of restoring and furnishing a hunting lodge. We’d be just as excited to renovate a period villa in the Buda hills, turn an old watermill into a home or bring a little woodland cabin back to life.')}</p>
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

  <section class="wrap bespoke-pair bespoke-detail bespoke-library" id="${tr('kastelyfelujitas','castle-renovation')}" aria-labelledby="castle-title">
    ${inspirationPhoto('library')}
    <div>
      <h2 id="castle-title">${tr('Kastélyfelújítás', 'Castle renovation')}</h2>
      <p>${tr('Egy kastély felújítása előtt azt kérdeznénk Öntől, melyik a kedvenc szobája. Tegyük fel, hogy a könyvtár. A polcok az ablakig érnek, a parketta megkopott. A kedvenc karosszékében szívesen olvasna estig, de délutánra már kevés ott a fény.', 'Before renovating a castle, we’d ask which room you love most. Imagine it’s the library. Shelves run right up to the window, the parquet is worn and there’s barely enough light to read in your favourite armchair by mid-afternoon.')}</p>
      <p>${tr('Hová tegyük az olvasólámpát? Hogyan jusson el odáig az áram úgy, hogy a régi faburkolat épen maradjon? Már az első bejáráson megmutatnánk az asztalosnak és a villanyszerelőnek, mit szeretnénk megőrizni.', 'Where should the reading lamp go? How could we get power to it while keeping the original panelling intact? We’d show the joiner and electrician exactly what we want to preserve on the first visit.')}</p>
      <p>${tr('Egy vadászkastély vagy kúria minden helyiségét így járnánk végig. A megfelelő szakemberekkel felmérnénk, melyik ablak, ajtó vagy parketta menthető meg. A fűtést, a világítást és a bútorokat már ennek ismeretében terveznénk meg.', 'We’d walk through each room of a hunting lodge or country house in the same way. With the right specialists, we’d assess which windows, doors and floors can be repaired, then plan the heating, lighting and furniture around them.')}</p>
    </div>
  </section>

  <section class="section--alt" id="${tr('villafelujitas','villa-renovation')}" aria-labelledby="villa-title">
    <div class="wrap bespoke-pair bespoke-villa">
      <div>
        <h2 id="villa-title">${tr('Villafelújítás', 'Villa renovation')}</h2>
        <p>${tr('Képzeljen el egy régi budai villát. A szalonból nyílik a terasz, a konyha pedig a ház másik végében van. Önök a kert miatt szerettek bele a házba, de a család a legtöbb időt a konyhaasztal körül tölti. Érdemes lenne felcserélni a két helyiséget?', 'Picture a villa in the Buda hills. The drawing room opens onto the terrace, but the kitchen is at the other end of the house. You fell in love with the garden, yet your family spends most of its time around the kitchen table. Would it make sense to swap the two rooms?')}</p>
        <p>${tr('Két alaprajzot tennénk egymás mellé. Az egyiken a konyha maradna, és a régi kétszárnyú ajtón át nyílna az étkezőbe. A másikon a terasz mellé kerülne, így reggel a konyhából egyenesen a kertbe léphetnének.', 'We’d put two layouts side by side. In one, the kitchen stays where it is and opens into the dining room through the original double doors. In the other, it moves beside the terrace so you can step straight into the garden in the morning.')}</p>
        <p>${tr('Még a villa felújítása előtt látványterven mutatnánk meg mindkét változatot. Kiszámolnánk azt is, mennyivel kerülne többe a konyha áthelyezése a vízvezetékek és az elszívás átalakításával együtt.', 'Before work starts, we’d show you both options in 3D, explain how the plumbing and ventilation would change and compare the costs so you could make an informed choice.')}</p>
        <a class="link-arrow" href="${href('interior')}#tervek">${tr('Megnézek egy mintatervet', 'See a sample design')}</a>
      </div>
      ${inspirationPhoto('villa')}
    </div>
  </section>

  <section class="wrap bespoke-pair bespoke-detail bespoke-cabin" aria-labelledby="wood-title">
    ${inspirationPhoto('cabin')}
    <div>
      <span class="eyebrow">${tr('Egy apró faház', 'A tiny cabin')}</span>
      <h2 id="wood-title">${tr('Hol inná meg a reggeli kávéját?', 'Where would you have your morning coffee?')}</h2>
      <p>${tr('Képzelje el, hogy ott állunk a faházban. Ön megmutatja, honnan a legszebb a kilátás, mi pedig már azon gondolkodunk, hogyan férne el ott egy mély ablakpad, mellette a könyvei és egy kis asztal.', 'Imagine sitting together in a little cabin. You show us where the view is best. We’re already working out how to fit a deep window seat there, with your books within reach and a small table for your morning coffee.')}</p>
      <p>${tr('Ha a házban minden centiméter számít, a pad alá kerülhet az ágynemű, a lépcső alá a tűzifa. Egy ilyen kis ház berendezését ugyanúgy élveznénk, mint egy egész kastélyét.', 'When every centimetre counts, the bedding can tuck under the seat and the firewood under the stairs. We’d enjoy furnishing this tiny cabin just as much as an entire castle.')}</p>
    </div>
  </section>

  <section class="wrap bespoke-questions" aria-labelledby="questions-title">
    <h2 id="questions-title">${tr('Ami még a bejárás előtt felmerülhet', 'Before the first visit')}</h2>
    <div>
      <details>
        <summary>${tr('Még csak nézegetjük a házat. Már most beszélhetünk róla?', 'Can we talk before we buy the property?')}</summary>
        <p>${tr('Igen. Küldje el a hirdetést vagy az alaprajzot, és írja meg, mire szeretné használni az épületet. Át tudjuk beszélni, mit lenne érdemes a következő bejáráson megnézni, és mely kérdésekhez vonjunk be építészt vagy más szakembert.', 'Yes. Send us the listing or a floor plan and tell us how you imagine using the building. We can discuss what to look for on your next visit and where an architect or another specialist could help.')}</p>
      </details>
      <details>
        <summary>${tr('Mitől függ egy kastély vagy villa felújításának ára?', 'What affects the cost of renovating a castle or villa?')}</summary>
        <p>${tr('Két azonos méretű szalon között is nagy lehet a különbség. Az egyikben elég lehet felcsiszolni a parkettát, a másikban az aljzatot is javítani kell, a hiányzó elemeket pedig egyedileg legyártatni. A felmérés után az ajánlatban külön bontanánk a helyreállítás, a gépészet és a berendezés tételeit.', 'Even two reception rooms of the same size may call for very different work. One parquet floor might need sanding, while the other needs subfloor repairs and matching pieces made to order. After the survey we’d itemise restoration, building services and furnishings in our proposal.')}</p>
      </details>
      <details>
        <summary>${tr('Megoldható a felújítás több ütemben?', 'Can we renovate in stages?')}</summary>
        <p>${tr('Igen, ha az épület állapota és a tervezett munkák ezt lehetővé teszik. Ha előbb a családi lakrészt szeretné használni, a vendégszobákat pedig csak később, a közös vezetékek útját már az elején megterveznénk, hogy a kész szobákat később ne kelljen újra megbontani.', 'Yes, if the building and scope of work allow it. If you want to move into the family rooms first and finish the guest rooms later, we’d plan the shared pipes and wiring up front to avoid opening finished walls again.')}</p>
      </details>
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
