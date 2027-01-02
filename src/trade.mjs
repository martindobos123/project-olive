import { lang, t, href } from './i18n.mjs';
import { site } from './data/site.mjs';
import { tradeServices } from './data/services.mjs';
import { Breadcrumb, ContactForm, Picture, BeforeAfterSlider, esc } from './components.mjs';

const tr = (hu, en) => lang === 'hu' ? hu : en;
const serviceName = { hu: 'Ingatlan-adásvétel', en: 'Buying and selling' };
const sizes = '(min-width: 1280px) 550px, (min-width: 880px) 44vw, 100vw';

function enquiryChoices() {
  return `
  <fieldset class="trade-choices">
    <legend>${tr('Miben segíthetünk?', 'How can we help?')}</legend>
    ${Object.entries(tradeServices).map(([key, label]) => `<label><input type="radio" name="szolgaltatas" data-property="${key}" value="${esc(t(label))}" required> ${esc(t(label))}</label>`).join('\n    ')}
    <p class="trade-hint trade-hint--sell">${tr('Az üzenetben elég a kerület, az alapterület, az irányár és az, hogy mikor szeretné eladni a lakást.', 'In your message, include the district, size, asking price and your preferred sale date.')}</p>
    <p class="trade-hint trade-hint--buy">${tr('Írja meg, melyik környék érdekli, mekkora lakást keres és mennyit szán a vásárlásra.', 'Tell us your preferred neighbourhoods, apartment size and purchase budget.')}</p>
  </fieldset>`;
}

export function tradePage({ orgLd, breadcrumbLd, crumb, projectBySlug }) {
  const crumbs = [
    crumb('home', { hu: 'Kezdőlap', en: 'Home' }),
    crumb('services', { hu: 'Szolgáltatások', en: 'Services' }),
    crumb('trade', serviceName),
  ];
  const description = tr(
    'Felújítandó lakást venne vagy adna el Budapesten? Készpénzzel vásárolunk, befektetőknek pedig szólunk, ha a keresésükhöz illő lakást találunk.',
    'Selling or buying an apartment to renovate in Budapest? We buy for cash and let investors know when we find a property that matches their plans.'
  );
  const kitchen = projectBySlug['gozmozdony-utca'].beforeAfter.find(p => p.pairId === 'kitchen-01');
  const sell = tr('eladas','sell'), buy = tr('vasarlas','buy');
  return {
    key: 'trade',
    title: tr('Felújítandó lakások vétele és eladása Budapesten', 'Buying and selling apartments to renovate in Budapest') + ' | ' + site.name,
    description,
    ogImage: 'vamhaz-korut/gallery/nappali-galeria',
    jsonLd: [orgLd(), breadcrumbLd(crumbs), {
      '@context': 'https://schema.org', '@type': 'Service', name: t(serviceName),
      serviceType: [tr('Készpénzes lakásvásárlás','Cash purchase of apartments'), tr('Lakáskeresés befektetőknek','Property sourcing for investors')],
      url: site.url + href('trade'), description, provider: { '@id': site.url + '/#business' },
      areaServed: { '@type': 'City', name: 'Budapest' }, inLanguage: lang,
    }],
    body: `<main id="tartalom" class="trade" tabindex="-1">
  <header class="wrap trade-intro">
    ${Breadcrumb(crumbs)}
    <div class="trade-pair">
      <div>
        <span class="eyebrow">${tr('Ingatlan-adásvétel · Budapest','Buying and selling · Budapest')}</span>
        <h1>${tr('Felújítandó lakást adna el vagy vásárolna?', 'Selling or buying an apartment to renovate?')}</h1>
        <p class="lead">${tr('Budapesten készpénzzel vásárolunk felújítandó lakásokat. Felújítjuk, majd eladjuk őket.', 'We’re always looking for well-priced apartments in Budapest. We buy them for cash, renovate them and sell them on.')}</p>
        <p class="copy">${tr('Ha egy jó vételre bukkanunk, de épp máshol dolgozunk, felhívjuk azt a befektetőt, aki pont ilyen lakást keres.', 'When we’re busy with another renovation, we call the investor who’s looking for just that kind of property.')}</p>
        <div class="btn-row">
          <a class="btn btn--solid" href="#${sell}" data-interest="sell" data-cta="property_sell">${tr('Eladnám a lakásom', 'I want to sell')} <span aria-hidden="true">↓</span></a>
          <a class="btn btn--line" href="#${buy}" data-interest="buy" data-cta="property_buy">${tr('Befektetőként keresek', 'I’m an investor')} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure class="trade-photo">
        ${Picture('vamhaz-korut/before/nappali',{eager:true,sizes,alt:{hu:'A V15 sarokszobája a felújítás előtt, régi parkettával, csillárral és magas ablakokkal',en:'The corner room in V15 before renovation, with old parquet, a chandelier and tall windows'}})}
        <figcaption>Projekt V15 · ${tr('A nappali a felújítás előtt','Living room before renovation')}</figcaption>
      </figure>
    </div>
  </header>
  <section class="trade-band section--alt" id="${sell}" aria-labelledby="sell-title">
    <div class="wrap trade-pair trade-sell">
      <div>
        <span class="eyebrow">${tr('Eladóknak', 'For sellers')}</span>
        <h2 id="sell-title">${tr('A felújítást nyugodtan hagyja ránk.', 'Leave the renovation to us.')}</h2>
        <p>${tr('Ha gyorsan szeretné eladni a lakását, úgy mutassa meg, ahogy van. A régi konyha, a kopott parketta vagy a cserére szoruló vezetékek miatt sem kell előbb szakembert keresnie.', 'If you want to sell quickly, show us the apartment as it is. There’s no need to find a contractor to replace the old kitchen, worn floors or wiring first.')}</p>
        <p>${tr('Elsőre elég, ha megírja, hol van a lakás, hány négyzetméteres és mennyit kér érte. Ha szóba jöhet nálunk, egyeztetünk egy bejárást.', 'Start with the neighbourhood, floor area and asking price. If it looks like a fit, we’ll arrange a viewing.')}</p>
        <p><strong>${tr('Mi magunk vagyunk a vevők.', 'You deal directly with us as the buyers.')}</strong> ${tr('Ha megegyezünk, saját forrásból fizetünk, így a bank hitelbírálatára sem kell várnia.', 'If we agree on the terms, we pay with our own funds, so there’s no wait for mortgage approval.')}</p>
        <a class="btn btn--solid" href="#erdeklodes" data-interest="sell" data-cta="property_sell_contact">${tr('Megadom a lakás adatait', 'Share my property details')} <span aria-hidden="true">↓</span></a>
      </div>
      ${BeforeAfterSlider({ ...kitchen, room: {hu:'Projekt G14 · A konyha',en:'Project G14 · The kitchen'} }, { sizes })}
    </div>
  </section>
  <section class="trade-band trade-invest" id="${buy}" aria-labelledby="buy-title">
    <div class="wrap trade-pair">
      <div>
        <span class="eyebrow">${tr('Befektetőknek', 'For investors')}</span>
        <h2 id="buy-title">${tr('Van, hogy még a lakásból telefonálunk.', 'Sometimes we call you while we’re still at the viewing.')}</h2>
        <p class="trade-story">${tr('„Most nézek egy lakást. Pont ilyet keresett. El tud jönni ma?”', '“I’m looking at an apartment that matches your brief. Can you come by today?”')}</p>
      </div>
      <div>
        <p>${tr('Járjuk a várost, és van, hogy egy-két nappal a hirdetés megjelenése előtt már bent állunk a lakásban. Máskor már fent van a hirdetés, de mi érünk oda elsőként.', 'Some apartments we see won’t be advertised for another day or two. Others are already listed, but we manage to get there first.')}</p>
        <p>${tr('Mondja el, hol és mennyiért vásárolna. Ha találunk Önnek egy jó vételt, felhívjuk. Sokszor még aznap érdemes megnézni a lakást, és a foglalóról is gyorsan kell dönteni.', 'Tell us where you want to buy and how much you’re looking to spend. If we find a match and aren’t buying it ourselves, we’ll call you. You may need to view it that same day and decide quickly whether you’re ready to put down a deposit.')}</p>
        <p class="trade-fee"><strong>${tr('A megadott ár már tartalmazza a közvetítői jutalékunkat.', 'The price we quote you includes our brokerage fee.')}</strong> ${tr('A lakást Ön veszi meg. A felújítást külön is ránk bízhatja.', 'You buy the apartment yourself. You can also commission us to renovate it separately.')}</p>
        <a class="btn btn--light" href="#erdeklodes" data-interest="buy" data-cta="property_buy_contact">${tr('Megírom, milyen lakást keresek', 'Tell us what you’re looking for')} <span aria-hidden="true">↓</span></a>
        <p class="trade-partner">${tr('A vásárlástól az eladásig együtt dolgozna velünk?', 'Want us to manage the project through to resale?')} <a href="${href('investors')}">${tr('Befektetői együttműködés','Investor partnership')} →</a></p>
      </div>
    </div>
  </section>
  <section class="wrap trade-pair trade-band trade-sources" aria-labelledby="sources-title">
    <div>
      <h2 id="sources-title">${tr('Hogyan találunk jó áron lakásokat?', 'How do we find well-priced apartments?')}</h2>
      <dl>
        <div><dt>${tr('Személyes kapcsolatok','Local contacts')}</dt>
        <dd>${tr('Sok ingatlanos és közös képviselő ismer minket. Tudják, milyen lakásokat keresünk, így van, hogy már a hirdetés előtt szólnak.', 'Estate agents and building managers know what we look for. Sometimes they call before the listing goes live.')}</dd></div>
        <div><dt>${tr('Saját fejlesztésű szoftver','Software we built ourselves')}</dt>
        <dd>${tr('Ha megjelenik egy hirdetés, ami megfelel a keresésünknek, azonnal jelzést kapunk. Már hívhatjuk is az eladót, hogy mikor nézhetjük meg.', 'As soon as a listing matches our search, we get an alert and can call the seller to arrange a viewing.')}</dd></div>
        <div><dt>${tr('A saját Facebook-csoportunk','Our Facebook group')}</dt>
        <dd>${tr('Mi működtetjük a „Sürgősen eladó olcsó ingatlanok” Facebook-csoportot. Itt közvetlenül is találkozunk olyan tulajdonosokkal, akiknek fontos a gyors eladás.', 'We run the Hungarian Facebook group “Sürgősen eladó olcsó ingatlanok”, where we hear directly from owners looking for a quick sale.')}</dd></div>
      </dl>
    </div>
    <figure class="trade-photo">
      ${Picture('vamhaz-korut/before/konyha',{sizes,alt:{hu:'A V15 régi konyhája zöld szekrényekkel, nyitott polcokkal és gáztűzhellyel',en:'The original kitchen in V15 with green cabinets, open shelving and a gas stove'}})}
      <figcaption>Projekt V15 · ${tr('A konyha a felújítás előtt','Kitchen before renovation')}</figcaption>
    </figure>
  </section>
  <section class="trade-band section--alt contact-main" id="erdeklodes" aria-labelledby="trade-title">
    <div class="wrap trade-pair trade-contact">
      <div>
        <span class="eyebrow">Urban Flip Studio</span>
        <h2 id="trade-title">${tr('Beszéljünk a lakásról.', 'Let’s talk about the apartment.')}</h2>
        <p class="trade-for-seller">${tr('Ha egyszerűbb, hívjon közvetlenül. Néhány fotót vagy a hirdetés linkjét WhatsAppon is elküldheti.', 'You can call us directly or send a few photos or the listing link on WhatsApp.')}</p>
        <p class="trade-for-investor">${tr('Inkább telefonon beszélné át, milyen lakást keres? Hívjon közvetlenül, vagy kérjen visszahívást.', 'Prefer to discuss what you’re looking for by phone? Call us directly or request a callback.')}</p>
        <a class="trade-phone" href="${site.phoneHref}">${esc(site.phone)}</a>
        <a class="link-arrow" href="${site.whatsapp}" rel="noopener" target="_blank"><span class="trade-for-seller">${tr('Fotókat küldök WhatsAppon', 'Send photos on WhatsApp')}</span><span class="trade-for-investor">${tr('Írok WhatsAppon', 'Message us on WhatsApp')}</span></a>
      </div>
      ${ContactForm({ propertyChoices: enquiryChoices() })}
    </div>
  </section>
</main>`,
  };
}
