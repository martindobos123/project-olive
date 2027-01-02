// Szolgáltatások — a kezdőlap előnézete és a /szolgaltatasok oldal is ebből épül.
// A slug a horgony (#felujitas) mindkét nyelven.
export const tradeServices = {
  sell: {hu:'Eladó lakást kínálok', en:'I have an apartment to sell'},
  buy: {hu:'Befektetőként lakást keresek', en:'I’m looking for an investment property'},
};

export const services = [
  {
    slug: 'felujitas',
    title: { hu: 'Teljes generálfelújítás', en: 'Full apartment renovation' },
    short: { hu: 'Teljes körű felújítás', en: 'Full renovation' },
    teaser: { hu: 'A bontástól az átadásig vállaljuk a teljes kivitelezést, egy kapcsolattartóval.', en: 'Full renovation from demolition to handover, with one point of contact.' },
    image: 'site/felujitas-parketta', // a tulajdonos választotta (2026-10-06): a csapat halszálkás parkettát fektet
    imagePosition: '50% 40%',
    text: {
      hu: 'Teljes generálfelújítást vállalunk Budapesten: a bontástól és a gépészeti munkáktól a burkoláson, festésen és padlózáson át az átadásig. Mi fogjuk össze a szakembereket, az ütemezést és az egyeztetett beszerzéseket. A lakberendezést és a kivitelezést együtt is ránk bízhatja; a munkák körét és díját a felmérés után, egyedi ajánlatban rögzítjük.',
      en: 'We undertake full apartment renovations in Budapest, from demolition and building services to tiling, painting, flooring and handover. We coordinate the trades, schedule and agreed purchases. Interior design and construction can be commissioned together; we confirm the scope and fee in a bespoke quote after the survey.',
    },
    listTitle: { hu: 'Fő munkaterületek', en: 'Main areas of work' },
    list: {
      hu: [
        'állapotfelmérés', 'bontás', 'falazás és gipszkartonozás', 'villanyszerelés',
        'víz- és gépészeti munkák', 'burkolás', 'festés', 'padlózás', 'világítás',
        'szaniterek', 'konyha és egyedi bútorok', 'szakemberek szervezése', 'ütemezés', 'beszerzés', 'átadás',
      ],
      en: [
        'condition survey', 'demolition', 'masonry and drywall', 'electrical work',
        'plumbing and mechanical work', 'tiling', 'painting', 'flooring', 'lighting',
        'sanitaryware', 'kitchen and custom furniture', 'coordination of trades', 'scheduling', 'procurement', 'handover',
      ],
    },
    note: {
      hu: 'A munkát az adott feladathoz értő szakemberek végzik. Mi szervezzük őket, és velünk tud egyeztetni a felújításról.',
      en: 'The work is carried out by specialists and trades suited to the project; organisation, coordination and communication all run through us.',
    },
  },
  {
    slug: 'tervezes',
    pageKey: 'interior',
    cta: {hu:'Tervek, csomagok és árak',en:'Plans, packages and prices'},
    note: {hu:'A lakberendezői kiállási tervek a kivitelezés előkészítését segítik. A szükséges statikai, engedélyezési vagy szakági mérnöki dokumentáció külön feladat, megfelelő jogosultságú szakemberrel.',en:'Interior point layouts support construction preparation. Any required structural, permit or licensed engineering documentation is a separate scope with the appropriate specialist.'},
    title: { hu: 'Alaprajzi tervezés és műszaki előkészítés', en: 'Layout design and technical coordination' },
    short: { hu: 'Tervezés', en: 'Design' },
    teaser: { hu: 'Előre megtervezzük az alaprajzot, a világítást és az anyagokat.', en: 'Layout, functions, light and materials — before construction starts.' },
    image: 'vamhaz-korut/floorplans/fo-szint',
    // a /szolgaltatasok oldalon a kép helyett lapozható tervsorozat (PlanCarousel) — a Projekt V15 tervei
    plans: 'vamhaz-korut',
    text: {
      hu: 'Felmérjük a lakást, átgondoljuk az elrendezést, és a választott feladathoz elkészítjük a lakberendezési és kiállási terveket. Így a konyha, a világítás, a konnektorok és a vízkiállások helye már a kivitelezés előtt összehangolható.',
      en: 'We survey the apartment, work through the layout and prepare interior and point layouts for the agreed scope. Kitchen, lighting, socket and plumbing locations can then be coordinated before construction starts.',
    },
    listTitle: { hu: 'A tervezés tartalma', en: 'What the design covers' },
    list: {
      hu: [
        'igényfelmérés', 'helyszíni felmérés', 'térszervezés', 'alaprajzi koncepció', 'funkciók kialakítása',
        'hangulat és színvilág', 'világítás', 'burkolatok és anyagok', 'szaniterek',
        'konyha és beépített bútorok', 'műszaki egyeztetés',
      ],
      en: [
        'brief', 'site survey', 'spatial planning', 'layout concept', 'functional zoning',
        'mood and colour palette', 'lighting', 'finishes and materials', 'sanitaryware',
        'kitchen and built-in furniture', 'technical coordination',
      ],
    },
  },
  {
    slug: 'lakberendezes',
    pageKey: 'interior',
    cta: { hu: 'Csomagok és árkalkulátor', en: 'Packages and price calculator' },
    title: { hu: 'Lakberendezés és styling', en: 'Interior design and styling' },
    short: { hu: 'Lakberendezés', en: 'Interiors' },
    teaser: { hu: '2D alaprajz, moodboard, részletes tervek és választható 3D, igény szerint berendezéssel.', en: '2D layouts, moodboards, detailed plans and optional 3D, with furnishing if requested.' },
    image: 'balazs-bela-utca/gallery/nappali',
    text: {
      hu: 'Az elrendezéstől a konyhán, világításon és burkolatokon át a bútorokig és a dekorációig tervezzük meg az otthonát. Választhat 2D alaprajzot és stíluskoncepciót, teljes lakberendezési terveket vagy beszerzéssel, szállítással és összeszereléssel kiegészített berendezést. Mindhárom csomaghoz választható 3D látványtervezés. Ha felújításra is szükség van, a generálkivitelezésre külön ajánlatot adunk.',
      en: 'We plan your home from the layout, kitchen, lighting and finishes to furniture and decor. Choose a 2D layout and style concept, complete interior plans or furnishing with procurement, delivery and assembly. Optional 3D visualisations are available with all three packages. If renovation is needed too, we quote for construction separately.',
    },
    listTitle: { hu: 'Amiben segítünk', en: 'How we help' },
    list: {
      hu: ['2D alaprajz és moodboard', 'konyha és egyedi bútorok tervezése a választott csomag szerint', 'anyag- és termékválasztás', 'világítási és kiállási tervek a teljes csomagban', 'választható 3D látványtervek és 360° panoráma', 'beszerzés, berendezés és styling a kulcsrakész csomagban'],
      en: ['2D layout and moodboard', 'kitchen and custom furniture design according to the package', 'material and product selection', 'lighting and point layouts in the complete package', 'optional 3D renders and a 360° panorama', 'procurement, furnishing and styling in the turnkey package'],
    },
  },
  {
    slug: 'home-staging',
    pageKey: 'valueEnhancement',
    title: {hu:'Home Staging',en:'Home Staging'},
    short: {hu:'Home Staging',en:'Home Staging'},
    teaser: {hu:'Eladás vagy kiadás előtt felfrissítjük, berendezzük és fotózásra készítjük fel a lakást. A várható díjat az alapterület alapján kiszámolhatja.',en:'We refresh and style your apartment for listing photos before you sell or let it. Estimate the fee using your floor area.'},
    image: 'gozmozdony-utca/gallery/nappali',
    text: {
      hu:'A bejáráson megnézzük, mit érdemes megtartani, felújítani vagy átrendezni. Nagyobb alapterületnél kedvezőbb a négyzetméterár. A teljes összeget még a munka kezdete előtt rögzítjük.',
      en:'We agree what to keep, repair or rearrange during a visit. Larger apartments have a lower rate per square metre. We confirm the full price before work begins.',
    },
    listTitle: { hu: 'Lehetséges elemek', en: 'Possible elements' },
    list: {
      hu: ['pakolás és rendrakás', 'takarítás', 'tisztasági festés', 'kisebb javítások', 'bútorozás és átrendezés', 'textilek, színek és dekoráció', 'fotózás és hirdetési anyag'],
      en: ['decluttering and tidying', 'cleaning', 'fresh paint', 'minor repairs', 'furnishing and rearranging', 'textiles, colour and accessories', 'photography and listing materials'],
    },
    note: {
      hu:'Az ajánlatban pontosan felsoroljuk a munkákat, anyagokat, bútorokat és az esetleges külön tételeket.',
      en:'Your quote lists the work, materials, furnishings and any extras separately.',
    },
    cta: {hu:'Így készítjük fel a lakását',en:'Explore home staging'},
  },
  {
    slug: 'reszleges-felujitas',
    title: { hu: 'Részleges felújítás és felfrissítés', en: 'Partial renovation and refresh' },
    short: { hu: 'Részleges felújítás', en: 'Partial renovation' },
    teaser: { hu: 'Egy konyhát, fürdőszobát vagy egyetlen szobát is felújítunk.', en: 'When not everything needs rethinking.' },
    image: 'balazs-bela-utca/after/konyha',
    text: {
      hu: 'Ha csak a lakás egy részén változtatna, abban is segítünk. Vállalunk konyha- és fürdőszoba-felújítást, burkolást, festést vagy a világítás cseréjét is.',
      en: 'Not every apartment needs a complete overhaul. A new kitchen, a bathroom, new flooring, paint or lighting can change a lot — in these cases we build on what is already there.',
    },
  },
  {
    slug: 'befektetoi-egyuttmukodes',
    pageKey: 'investors',
    title: { hu: 'Befektetői együttműködés', en: 'Investor partnership' },
    short: { hu: 'Befektetői együttműködés', en: 'Investor partnership' },
    teaser: { hu: 'Ön finanszírozza a lakásvásárlást és a felújítást. Mi intézzük a projektet az eladásig, a nettó profiton fele-fele arányban osztozunk.', en: 'You fund the apartment purchase and renovation. We manage the project through to sale and share the net profit equally.' },
    image: 'vamhaz-korut/after/nappali-szemben',
    text: {
      hu: 'Budapesti lakást keresünk, megvesszük az Ön nevére, felújítjuk és eladjuk. Ön biztosítja a vásárlás és a felújítás költségét, mi szervezzük a teljes projektet. Az elszámolt projektköltségek után fennmaradó nettó profitot 50–50%-ban osztjuk meg, a lakás az eladásig az Ön tulajdona.',
      en: 'We find a Budapest apartment, buy it in your name, renovate it and sell it. You fund the purchase and renovation; we manage the entire project. After accounted project costs, we split the net profit 50–50. The apartment stays in your ownership until the sale.',
    },
    note: {
      hu: 'Önnek nem kell hirdetéseket böngésznie, szakembereket hívogatnia vagy a helyszínre járnia. A feltételeket, a hozamgaranciát, a kalkulátort és a befektetői referenciákat külön oldalon találja.',
      en: 'You do not need to search listings, coordinate trades or visit the site. Our dedicated investor page covers the terms, return guarantee, calculator and investment case studies.',
    },
    cta: { hu: 'Megnézem a befektetési lehetőséget', en: 'Explore the investor partnership' },
    listTitle: { hu: 'Amit a projektben intézünk', en: 'What we handle' },
    list: {
      hu: ['lakáskeresés és vételi egyeztetés', 'tervezés és költségvetés', 'felújítás és berendezés', 'értékesítés és elszámolás'],
      en: ['property search and purchase negotiations', 'design and budgeting', 'renovation and furnishing', 'sale and settlement'],
    },
  },
  {
    slug: 'ingatlan-adasvetel',
    pageKey: 'trade',
    title: {hu:'Ingatlan-adásvétel', en:'Buying and selling'},
    image: 'vamhaz-korut/before/nappali',
    imagePosition: '50% 43%',
    text: {
      hu:'Készpénzzel vásárolunk felújítandó lakásokat Budapesten. Ha gyorsan eladná a lakását, szívesen megnézzük. Ha befektetőként vásárolna, szólunk, amikor a keresésének megfelelő lakást találunk, amit mi épp nem veszünk meg.',
      en:'We buy apartments in need of renovation in Budapest for cash. If you’re looking for a quick sale, we’d be happy to take a look. If you’re an investor, we can call when we find a property that fits your plans and we’re not buying it ourselves.',
    },
    cta: {hu:'Eladás és vásárlás', en:'Selling or buying an apartment'},
  },
  {
    slug: 'egyedi-projektek',
    pageKey: 'bespoke',
    title: {hu:'Egyedi projektek', en:'Bespoke projects'},
    text: {
      hu:'Egy kastély vagy villa felújítását tervezi? Szívesen megismernénk az épületet és az elképzeléseit. Egy vadászkastély, egy régi budai villa vagy egy erdei chalet berendezése is álommunka lenne számunkra. Ha a feladat úgy kívánja, akár egy évig kizárólag az Ön projektjén dolgoznánk.',
      en:'Planning to renovate a castle or villa? We’d love to hear about your plans for the building. A hunting lodge, a period villa in the Buda hills or a woodland chalet would be a dream commission for us. If needed, we’d dedicate up to a year exclusively to your project.',
    },
    cta: {hu:'Milyen helyekről álmodunk?', en:'Explore our dream projects'},
  },
];

export const featuredServiceSlugs = ['felujitas', 'lakberendezes', 'tervezes', 'home-staging', 'befektetoi-egyuttmukodes', 'reszleges-felujitas'];

// Az űrlap szolgáltatás-választója
export const formServices = {
  hu: ['Teljes generálfelújítás', 'Részleges felújítás', 'Lakásfrissítés', 'Alaprajzi tervezés', 'Lakberendezés és styling', 'Felújítás és lakberendezés együtt', 'Eladásra felkészítés / home staging', 'Befektetői együttműködés', tradeServices.sell.hu, tradeServices.buy.hu, 'Egyedi projekt', 'Egyéb'],
  en: ['Full apartment renovation', 'Partial renovation', 'Apartment refresh', 'Layout design', 'Interior design and styling', 'Renovation and interior design together', 'Sale preparation / home staging', 'Investor partnership', tradeServices.sell.en, tradeServices.buy.en, 'Bespoke project', 'Other'],
};

