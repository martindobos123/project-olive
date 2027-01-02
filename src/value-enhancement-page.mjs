import { site } from './data/site.mjs';
import { projects } from './data/projects.mjs';
import { preparationTasks, preparationFaq } from './data/value-enhancement.mjs';
import { staging, stagingTotal, stagingRate, formatFee } from './assets/value-enhancement.mjs';
import { lang, t, href } from './i18n.mjs';
import { esc, Picture, Breadcrumb, BeforeAfterSlider, SectionHeading } from './components.mjs';

const tx = (hu,en) => t({hu,en});
const cta = () => `<a class="btn btn--solid" href="#egyeztetes">${tx('Ajánlatot kérek','Request a quote')}</a>`;
const paths = {
  boxes:'M3 7h7v7H3zM14 10h7v11h-7zM4 18h6M7 15v6M15 3h5v4h-5z',
  sparkle:'m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3z',
  tool:'m14 6 4 4M4 20l10-10M15 3l6 6-4 4-6-6 4-4zM3 17l4 4',
  sofa:'M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M5 17H3v-5a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H5zM5 17v3M19 17v3',
  sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5',
  camera:'M3 7h4l2-3h6l2 3h4v13H3V7zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
};
const icon = name => `<svg class="value-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[name]}"></path></svg>`;

function pricing() {
  const {min, max, initial} = staging;
  const unit = formatFee(stagingRate(initial),lang)+'/m²';
  return `<section class="section value-pricing" id="arak" aria-labelledby="hs-price-title">
   <div class="wrap value-pricing__grid">
    <div class="hs-heading">
      <span class="eyebrow">${tx('Home staging · díjkalkulátor','Home staging · fee calculator')}</span>
      <h2 id="hs-price-title">${tx('Mennyibe kerül a felkészítés?','How much does home staging cost?')}</h2>
      <p id="hs-unit">${tx('Minél nagyobb a lakás, annál kedvezőbb a négyzetméterár.','The larger the apartment, the lower the rate per square metre.')}</p>
    </div>
    <div class="value-fee" data-preparation-fee>
      <div class="hs-controls" hidden>
        <div class="hs-size">
          <label for="hs-range">${tx('Alapterület','Floor area')}</label>
          <div class="hs-stepper">
            <button type="button" data-less aria-label="${tx('Egy négyzetméterrel kisebb','Decrease by one square metre')}">−</button>
            <span data-area aria-hidden="true">${initial} m²</span>
            <button type="button" data-more aria-label="${tx('Egy négyzetméterrel nagyobb','Increase by one square metre')}">+</button>
          </div>
        </div>
        <input type="range" id="hs-range" min="${min}" max="${max}" step="1" value="${initial}" aria-describedby="hs-unit">
        <div class="hs-limits" aria-hidden="true"><span>${min} m²</span><span>${max} m²</span></div>
      </div>
      <div class="value-fee__result">
        <p class="hs-rate"><span>${tx('Négyzetméterár','Rate per square metre')}</span> <strong data-rate>${unit}</strong></p>
        <p class="value-fee__label" id="hs-fee-label">${tx('Becsült bruttó szolgáltatási díj','Estimated gross service fee')}</p>
        <output class="value-fee__amount" id="hs-total" for="hs-range" aria-labelledby="hs-fee-label" aria-live="polite" aria-atomic="true">${formatFee(stagingTotal(initial),lang)}</output>
      </div>
      <a class="btn btn--solid" href="#hs-form">${tx('Pontos ajánlatot kérek','Request a quote')} <span aria-hidden="true">→</span></a>
    </div>
    <div class="hs-scope">
      <p>${tx('A bejáráson megmutatjuk, mit érdemes megtartani, átrendezni vagy kijavítani. Megszervezzük a munkákat és a beszerzést, berendezzük a szobákat, majd a fotózástól a hirdetés összeállításáig segítünk.','We show you what to keep, move or repair. We coordinate the work, source furnishings and style each room. We also arrange the photo shoot and help prepare your listing.')}</p>
      <p class="value-small">${tx('A kivitelezés, az anyagok, a bútorok, a szállítás és a fotós díja külön tétel. A bejárás után a teljes összeget előre rögzítjük az ajánlatban.','We quote separately for trades, materials, furniture, delivery and photography. After the visit, we agree the full cost with you in writing before work starts.')}</p>
    </div>
   </div>
  </section>`;
}

function enquiry() {
  const endpoint=site.investorFormEndpoint;
  return `<section class="section section--alt" id="egyeztetes" aria-labelledby="value-enquiry-title"><div class="wrap split split--top">
  <div><span class="eyebrow">${tx('Kezdjük az Ön lakásával','Let’s start with your apartment')}</span><h2 id="value-enquiry-title">${tx('Nézzük meg, mit hozhatunk ki belőle.','Let’s see what we can do with it.')}</h2>
  <p class="lead">${tx('Írja meg, hol van a lakás és milyen állapotban van. Ha már hirdeti, a hirdetés linkjét is elküldheti. Átbeszéljük a lehetőségeket és a következő lépést.','Tell us where the apartment is and its current condition. If it is already listed, you can include the listing link. We will discuss the options and the next step.')}</p>
  <p class="value-small">${tx('A megkeresés még nem jelent megrendelést. A munkákat és a feltételeket indulás előtt egyeztetjük.','An enquiry does not commit you to a service. We agree the work and terms before starting.')}</p>
  <p class="mt-md"><a class="link-arrow" href="${site.phoneHref}">${esc(site.phone)}</a></p></div>
  <form class="form" id="hs-form" data-invest-form data-preparation-form data-mailto="${esc(site.email)}" action="mailto:${esc(site.email)}" method="POST" enctype="text/plain" aria-describedby="value-form-note">
    <input type="hidden" name="_subject" value="${tx('Home Staging — Urban Flip Studio','Home Staging enquiry — Urban Flip Studio')}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false">
    <div class="value-trap" aria-hidden="true"><label for="value-website">${tx('Hagyja üresen','Leave empty')}</label><input id="value-website" name="_honey" tabindex="-1" autocomplete="off"></div>
    <div class="form__row"><div class="field"><label for="value-name">${tx('Név','Name')} *</label><input id="value-name" name="name" autocomplete="name" maxlength="120" required></div><div class="field"><label for="value-email">E-mail *</label><input id="value-email" name="email" type="email" autocomplete="email" maxlength="180" required></div></div>
    <div class="form__row"><div class="field"><label for="value-location">${tx('Hol van a lakás?','Apartment location')} *</label><input id="value-location" name="location" placeholder="${tx('Pl. Budapest, XI. kerület','E.g. Budapest, District XI')}" maxlength="180" required></div><div class="field"><label for="value-phone">${tx('Telefonszám (nem kötelező)','Phone (optional)')}</label><input id="value-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div></div>
    <div class="form__row"><div class="field"><label for="hs-area">${tx('Alapterület (m²)','Floor area (m²)')}</label><input id="hs-area" name="area" type="number" step="any" min="1" inputmode="decimal"></div>
    <div class="field"><label for="hs-purpose">${tx('Mire készül?','What are you planning?')}</label><select id="hs-purpose" name="purpose"><option value="">${tx('Még mérlegelem','Undecided')}</option><option>${tx('Eladás','Selling')}</option><option>${tx('Kiadás','Letting')}</option></select></div></div>
    <p id="hs-summary" role="status" hidden></p>
    <div class="field"><label for="value-condition">${tx('Milyen állapotú a lakás?','What condition is the apartment in?')} *</label><select id="value-condition" name="condition" required><option value="">${tx('Válasszon…','Please choose…')}</option>${[
      ['Jó állapotú, de ráférne egy kis frissítés','Good condition, needs a refresh'],['Üres vagy elavult berendezésű','Vacant or dated furnishings'],['Elhanyagolt / felújítandó','Neglected / needs renovation'],['Félkész / befejezésre vár','Unfinished'],['Teljes felújítást szeretnék','I am interested in a full renovation'],
    ].map(([hu,en])=>`<option>${esc(tx(hu,en))}</option>`).join('')}</select></div>
    <div class="field"><label for="value-listing">${tx('A hirdetés linkje (nem kötelező)','Listing link (optional)')}</label><input id="value-listing" name="listing" type="url" placeholder="https://" maxlength="1000"></div>
    <div class="field"><label for="value-message">${tx('Tervezett időpont és kérdések (nem kötelező)','Timing and questions (optional)')}</label><textarea id="value-message" name="message" maxlength="2000" rows="3"></textarea></div>
    <div class="field field--check"><input id="value-consent" name="consent" type="checkbox" required><label for="value-consent">${tx('Adataimat Dobos Martin a megkeresésem megválaszolásához kezeli. Megismertem az','Dobos Martin processes my data to respond to my enquiry. I have read the')} <a href="${href('privacy')}">${tx('adatkezelési tájékoztatót','privacy notice')}</a>. *</label></div>
    <button class="btn btn--solid" type="submit">${tx('E-mail előkészítése','Prepare email')}</button><p class="form__status" role="status" aria-live="polite" tabindex="-1"></p>
    <p class="form__alt" id="value-form-note">${tx('A gomb megnyitja a levelezőjét. Az üzenetet ott kell elküldenie. Ha nem nyílik meg, írjon ide:','The button opens your email app. Send the message there. If no app opens, email')} <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
    <noscript><p>${tx('JavaScript nélkül írjon közvetlenül a fenti e-mail-címre, vagy használja a levelezőjét.', 'Without JavaScript, email the address above directly or use your email app.')}</p></noscript>
  </form></div></section>`;
}

export function valueEnhancementPage() {
  const key='valueEnhancement';
  const project=projects.find(p=>p.slug==='balazs-bela-utca');
  const crumbs=[{href:href('home'),label:tx('Kezdőlap','Home')},{href:href(key),label:'Home Staging'}];
  const description=tx('Home staging Budapesten eladás vagy kiadás előtt. Számolja ki a felkészítés bruttó díját a lakás alapterülete alapján.','Home staging in Budapest before selling or letting. Estimate the gross service fee based on the size of your apartment.');
  const faq=preparationFaq.map(f=>({q:t(f.q),a:t(f.a)}));
  return {key,valueAssets:true,
    title:tx('Home Staging Budapesten · Felkészítés eladásra és kiadásra','Home staging in Budapest · Prepare to sell or let')+' | '+site.name,
    description,ogImage:'balazs-bela-utca/gallery/nappali',
    jsonLd:[
      {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.label,item:site.url+c.href}))},
      {'@context':'https://schema.org','@type':'Service',name:'Home Staging',description,url:site.url+href(key),provider:{'@type':'Organization',name:site.name,url:site.url},areaServed:{'@type':'City',name:'Budapest'},inLanguage:lang},
      {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))},
    ],
    body:`<main id="tartalom" tabindex="-1" class="value-page">
    <section class="value-hero"><div class="wrap">${Breadcrumb(crumbs)}
      <div class="split hs-head mt-lg">
       <div><span class="eyebrow">Home Staging · Budapest</span>
       <h1>${tx('Hozzuk ki a legtöbbet a lakásából eladás vagy kiadás előtt','Prepare your apartment for sale or rent')}</h1>
       <p class="lead">${tx('Kijavítjuk, ami zavaró, felfrissítjük a falakat és berendezzük a szobákat. Már az első fotókon látszódjon, milyen lenne itt élni.','We repair worn details, refresh the walls and style the rooms so viewers can picture living here from the first photo.')}</p>
       <p>${tx('A kalkulátorban a lakás mérete alapján azonnal láthatja a becsült díjat. A bejárás után a teljes árat írásban rögzítjük.','Use the calculator to estimate the fee based on your floor area. We confirm the full price in writing after the visit.')}</p>
       <div class="btn-row">${cta()}<a class="link-arrow" href="#arak">${tx('Kiszámolom a díjat','Calculate the fee')} <span aria-hidden="true">↓</span></a></div></div>
       <figure>${Picture(project.hero,{alt:{hu:'Projekt BB21 · A berendezett nappali',en:'Project BB21 · The finished living room'},eager:true,sizes:'(min-width:900px) 55vw, 95vw'})}<figcaption>${tx('Projekt BB21 · Részleges felújítás és berendezés','Project BB21 · Partial renovation and styling')}</figcaption></figure>
      </div></div></section>
    <section class="section section--alt"><div class="wrap split">
      <div><span class="eyebrow">${tx('Egy példa a munkáinkból','A detail from our portfolio')}</span>
      <h2>${tx('Ugyanaz a szoba, más első benyomás','Same bedroom, a different first impression')}</h2>
      <p>${tx('A Projekt BB21 hálójában a falak a helyükön maradtak. Az ágy helye, a világítás és a textilek együtt mutatják meg a szoba arányait.','We kept the walls in the bedroom of Project BB21. The bed, lighting and textiles bring the proportions of the room into focus.')}</p>
      <p>${tx('A bejáráson szobáról szobára eldöntjük, hol elég egy átrendezés, és hol indokolt a festés vagy egy kisebb felújítás.','On the first visit we decide room by room where rearranging the furniture will do and where paint or repairs would help.')}</p></div>
      ${BeforeAfterSlider({...project.beforeAfter[0],note:null},{sizes:'(min-width:900px) 47vw, 95vw'})}
    </div></section>
    <section class="section"><div class="wrap"><h2>${tx('Mi kerülhet az ajánlatba?','What can we include?')}</h2>
      <ul class="value-tasks mt-lg">${preparationTasks.map(item=>`<li>${icon(item.icon)}<h3>${esc(t(item.title))}</h3><p>${esc(t(item.text))}</p></li>`).join('')}</ul>
    </div></section>
    ${pricing()}
    <section class="section section--alt" aria-labelledby="value-faq-title"><div class="wrap value-faq">
      ${SectionHeading({eyebrow:tx('Kérdések és válaszok','Questions and answers'),title:tx('Amit még érdemes tudnia.','What else you may want to know.'),id:'value-faq-title'})}
      ${faq.map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
    </div></section>
    ${enquiry()}
    <div class="value-mobile-cta">${cta()}</div>
    </main>`.replace(/[ \t]+\n/g,'\n'),
  };
}

