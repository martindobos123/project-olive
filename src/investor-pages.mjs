import { site } from './data/site.mjs';
import { investorFaq, investorSteps, investorResults } from './data/investors.mjs';
import { DEFAULT_PROJECT, calculateProject, calculateTwoProjects } from './assets/investor.mjs';
import { projects } from './data/projects.mjs';
import { t, href } from './i18n.mjs';
import { esc, Picture, Breadcrumb, SectionHeading, BeforeAfterSlider, ProjectGallery, AccessibleLightbox, PageHead } from './components.mjs';

const tx = (hu, en) => esc(t({ hu, en }));
const button = (to = '#erdeklodes') => `<a class="btn btn--solid" href="${to}">${tx('Érdekel a befektetés', 'Explore the investment')}</a>`;
const number = n => new Intl.NumberFormat(t({hu:'hu-HU',en:'en-GB'}),{maximumFractionDigits:2}).format(n);
const money = n => new Intl.NumberFormat(t({hu:'hu-HU',en:'en-GB'}),{maximumFractionDigits:0}).format(n) + t({hu:' Ft',en:' HUF'});

function investorIcon(name) {
  const paths = {
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 11l2 2 4-4"/>',
    plan:'<path d="M4 3h16v18H4zM4 9h10V3M10 9v12M10 15h10"/>',
    tools:'<path d="m4 20 9-9M14 4l6 6M13 3l-3 3 8 8 3-3M3 17l4 4M15 15l6 6"/>',
    home:'<path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7"/>',
    profit:'<path d="M4 20V4M4 20h17M8 15l4-4 4 2 5-7M16 6h5v5"/>',
    shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"/>',
  };
  return `<svg class="invest-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||paths.home}</svg>`;
}

function investorResponsibilities() {
  const photo = projects.find(p=>p.slug==='balazs-bela-utca');
  return `<section class="section invest-responsibilities" aria-labelledby="model-title"><div class="wrap">
  <div class="invest-responsibilities__intro"><div><span class="eyebrow">${tx('A napi teendőket mi intézzük', 'Your time stays your own')}</span><h2 id="model-title">${tx('A teljes folyamatot ránk bízhatja.', 'You can leave the full process to us.')}</h2><p class="lead mt-md">${tx('Önnek nem kell hirdetéseket böngésznie, szakembereket hívogatnia vagy a helyszínre járnia.', 'You do not need to browse listings, call contractors or visit the site.')}</p><p class="copy mt-md">${tx('A projekt részeként a tervezést, a teljes generálfelújítást, a lakberendezést és az értékesítést is összefogjuk.', 'Within the project, we coordinate the design, full renovation, interior furnishing and sale.')}</p></div>
  <figure class="invest-responsibilities__photo">${Picture(photo.hero,{alt:photo.heroAlt,sizes:'(min-width: 900px) 40vw, 100vw'})}<figcaption>${tx('Balázs Béla utca · megvalósult saját projekt', 'Balázs Béla utca · our completed project')}</figcaption></figure></div>
  <ol class="invest-benefit-grid">${investorSteps.map((step,i)=>`<li>${investorIcon(['search','plan','tools','home','profit'][i])}<h3>${esc(t(step.title))}</h3><p>${esc(t(step.text))}</p></li>`).join('')}</ol>
  <p class="invest-small mt-lg">${tx('Ön biztosítja a megbeszélt tőkét, és aláírja a szükséges szerződéseket. A többit mi szervezzük.', 'You sign the necessary agreements and provide the agreed funding. Daily coordination does not require your time.')}</p>
  </div></section>`;
}

function heroReference() {
  const project = projects.find(p => p.slug === 'vamhaz-korut');
  const result = investorResults[project.slug];
  const overlay = `<div class="invest-reference-overlay"><strong>≈ ${number(result.projectReturn)}%</strong><span>${tx('teljes projekthozam','full-project return')}</span><b>${result.months} ${tx('hónap','months')}</b></div>`;
  return `<aside class="invest-hero__reference" aria-label="${tx('Vámház körút — saját projektünk előtte és utána','Vámház körút — our project before and after')}">
  <div class="invest-hero__comparison">${BeforeAfterSlider(project.beforeAfter[0],{eager:true,sizes:'(min-width: 1280px) 1168px, 100vw',overlay})}</div>
  <a class="link-arrow" href="${href('investorProject:'+project.slug)}">${tx('Vámház körút · Megnézem a projektet','Vámház körút · View the project')}</a>
  <p class="invest-small mt-sm">${tx('Saját adataink, adózás előtt. Ez a teljes projekt hozama. Az 50–50-es megosztásban ennek fele jutna a befektetőnek.', 'Owner-reported, before tax. Full-project result; the investor share in the 50–50 model is half of this.')}</p>
  </aside>`;
}

function propertySourcing() {
  const sources = [
    ['Piacon kívüli lehetőségek', 'Off-market opportunities', 'Ingatlanosoktól, örökölt lakások eladóitól és közös képviselőktől is kapunk ajánlatokat. Így olyan lakásokról is tudomást szerzünk, amelyeket még nem is hirdetnek.', 'Through estate-agent contacts, inherited-property sales and building managers, we also access apartments that have not yet appeared on listing sites.'],
    ['Készpénzzel jobb alkupozíció', 'A stronger position with cash', 'Nem kell hitelre várnunk, így gyorsabban meg tudunk állapodni az eladóval. Ez sokszor jobb alkupozíciót jelent, és segít piaci ár alatt vásárolni.', 'Available capital lets us buy without arranging a mortgage. A quick, predictable agreement is valuable to sellers and helps us negotiate a below-market purchase price.'],
    ['Saját szoftver figyeli a piacot', 'Our own software monitors the market', 'Saját szoftverünk folyamatosan figyeli a hirdetéseket, és jelzi a jó vételeket. Így hamar értesülünk azokról a lakásokról, amelyeket érdemes megnézni.', 'Alongside our network, our own software continuously monitors property listings and alerts us to good buying opportunities, helping us respond quickly.'],
  ];
  return `<section class="section section--alt" id="lakasforrasok" aria-labelledby="sourcing-title"><div class="wrap">
  ${SectionHeading({eyebrow:tx('Honnan vannak a jó vételek?', 'Where do we find good deals?'),title:tx('Így találunk kedvező árú lakásokat.', 'How we find apartments at attractive prices.'),id:'sourcing-title',intro:tx('Kapcsolatainkon keresztül, illetve a hirdetéseket figyelve keressük a jó áron megvehető budapesti lakásokat. A keresést saját piacfigyelő szoftverünk is segíti.', 'We use our network, off-market opportunities and our own monitoring software to find Budapest apartments below market value.'),split:true})}
  <ul class="invest-details">${sources.map(([hu,en,a,b])=>`<li><h3>${tx(hu,en)}</h3><p>${tx(a,b)}</p></li>`).join('')}</ul>
  <p class="lead mt-lg">${tx('A lakáskeresést, az ingatlanosokkal való egyeztetést és az áralkut is mi intézzük.', 'You do not need to browse listings or chase estate agents. Finding the right purchase and negotiating the price are part of our work.')}</p>
  </div></section>`;
}

function profitGuarantee() {
  return `<section class="section section--alt" id="profitgarancia" aria-labelledby="guarantee-title"><div class="wrap split split--top">
  <div><span class="eyebrow">${tx('A profit közös. A garanciát mi adjuk.','Shared profit. Our guarantee.')}</span><h2 id="guarantee-title">${tx('A nettó profit 50%-a az Öné. Projektenként 3% profitot garantálunk.','Half the net profit is yours. We guarantee 3% profit per project.')}</h2><p class="lead">${tx('A lakás eladása után visszakapja a teljes, igazoltan befektetett összegét és a nettó profit felét. Legalább 3% profitot mindenképp vállalunk a befektetett tőkére.', 'After the sale, you receive your full documented project funding and half the net profit — with at least 3% profit on your invested capital.')}</p>
  <p class="copy">${tx('Ha a profit fele több a 3%-nál, a nagyobb összeget kapja. A 3% már része a profitrészének. Ha az eladási ár nem fedezi a tőkéjét és a garantált profitot, a hiányzó összeget mi fizetjük ki.', 'If half the profit is higher, you receive the higher amount. The 3% is included in your profit share, not added to it. If the sale does not cover your capital and guaranteed profit, Urban Flip Studio funds the difference.')}</p><p class="invest-small mt-md">${tx('Az évi 20–30% adózás előtti cél, nem garantált éves hozam. Attól függ, mennyit keresünk az egyes lakásokon, mennyi idő alatt adjuk el őket, és mikor tudunk új lakást venni.', 'The 20–30% annual target is before your own taxes, not a guaranteed annual result. Actual annual returns depend on project results, duration and the timing of reinvestment.')}</p></div>
  <div class="invest-guarantee-example"><span class="eyebrow">${tx('Példa 50 millió Ft befektetésre','HUF 50 million capital · illustrative example')}</span><strong>6 000 000 Ft</strong><h3>${tx('az Ön adózás előtti profitja','your profit before tax')}</h3><p>${tx('Ha az összes projektköltség levonása után 12 millió Ft marad, ebből 6 millió Ft az Öné. Ez 50 millió Ft tőkére 12% hozam, saját adózás előtt.', 'You receive half of HUF 12 million net project profit: a 12% project return in this example. HUF 6 million is an illustrative result.')}</p><div class="invest-guarantee-floor">${investorIcon('shield')}<p><strong>${tx('Ha a projekt veszteséges, akkor is 1 500 000 Ft profitot garantálunk.','Even if the project makes a loss, we guarantee HUF 1,500,000 profit.')}</strong> ${tx('Az 50 millió Ft tőkéje visszafizetésén felül, az eladás utáni elszámoláskor. A 3% a profitrészébe beleszámít; saját adózás előtt, projektenként.', 'In addition to repayment of your HUF 50 million capital, at settlement after the sale. The 3% is included in your profit share; before your own taxes, per project.')}</p></div>${button()}</div>
  </div></section>`;
}

function practicalDetails() {
  const cards = [
    ['A lakás és a pénz útja','The property and your money','A lakás az Ön vagy a cége nevére kerül. Az induláshoz lakástól függően legalább 40–50 millió Ft kell. Ebből fizetjük a vételárat, a felújítást és a többi költséget. A kivitelezők számláit közvetlenül is kifizetheti.','The property is registered in your name or your company’s name. The minimum investment is HUF 40–50 million, depending on the project, funding purchase, renovation and associated costs. You can also pay contractor invoices directly.'],
    ['Mit felezünk pontosan?','What exactly do we split?','Az eladási árból levonjuk a vételárat, a felújítást, a berendezést, a vagyonszerzés, ügyvéd, fenntartás és értékesítés elszámolt költségeit. A megmaradó nettó projektprofitot felezzük, az Ön saját adózása előtt.','We deduct the purchase price, renovation, furnishing, acquisition, legal, holding and selling costs from the sale price. We split the remaining net project profit before your own taxes.'],
    ['Mikor érkezik a kifizetés?','When are you paid?','Az eladás utáni elszámoláskor kapja meg a tőkéjét és a profitját. A lakáskeresés, a felújítás és az eladás idejével is számolni kell. Ha lassabban találunk vevőt, a kifizetés is későbbre kerül.','At settlement after the sale, you receive your capital plus profit. The total timeline includes the search, renovation and sale. A longer sale period also delays payment.'],
    ['Magánszemélyként','As a private individual','Az ingatlaneladás adóköteles jövedelmét főszabály szerint 15% SZJA terheli. Rendszeres, üzletszerű flippelésnél eltérő szabályok és további közterhek is felmerülhetnek; induláskor ezt könyvelővel egyeztetjük.','Taxable income from a property sale is generally subject to 15% personal income tax. Regular business-like flipping may involve different rules and additional taxes; we clarify this with your accountant at the start.'],
    ['Cégen keresztül is működik','You can invest through a company','A lakást a cége is megveheti, így ehhez nem kell előbb magánszemélyként kivennie a pénzt. A díjunkról a cégének is tudunk számlát adni. Az adózást és a költségek elszámolását a könyvelőjével kell egyeztetni, a cégformája és az adózási módja alapján.','You do not need to withdraw capital personally from your company first: the company can buy the property. Urban Flip Studio can invoice the company for its fee. Taxation and deductibility depend on the legal form, tax regime and transaction.'],
    ['Időzítés, garancia, kiszállás','Timing, guarantee and exit','Gyengébb keresletnél tovább tarthat az eladás. A tőke visszafizetését és a 3% profitot mi vállaljuk a szerződésben. Ez nem banki vagy állami garancia: a kifizetés a mi fizetőképességünktől is függ. A rendkívüli események és az idő előtti kiszállás szabályait előre megbeszéljük és szerződésbe írjuk.','Demand affects when the apartment sells. Capital repayment and the 3% guaranteed profit are Urban Flip Studio’s contractual commitment, not a bank or government guarantee; performance also depends on our ability to pay. Force majeure and early exit are defined in the agreement.'],
  ];
  return `<section class="section" id="befektetoi-tudnivalok" aria-labelledby="details-title"><div class="wrap">
  ${SectionHeading({eyebrow:tx('Amit érdemes tudnia','The essentials before we start'),title:tx('Mikor jut pénzhez, és hogyan számolunk el?','When you receive funds and how we settle up'),id:'details-title'})}
  <ul class="invest-details">${cards.map(([hu,en,a,b],i)=>`<li><h3>${tx(hu,en)}</h3><p>${tx(a,b)}</p>${i===3?`<a href="${esc(investorFaq.find(f=>f.links).links[0].url)}" target="_blank" rel="noopener">${tx('NAV: ingatlanértékesítés adózása','NAV: taxation of property sales')}</a>`:''}</li>`).join('')}</ul>
  </div></section>`;
}

function calculator() {
  const initial = calculateProject(DEFAULT_PROJECT);
  const two = calculateTwoProjects(initial);
  const fields = [
    ['purchase', 'Vételár', 'Purchase price', DEFAULT_PROJECT.purchase, 1, 200, 1],
    ['renovation', 'Felújítás és berendezés', 'Renovation and furnishing', DEFAULT_PROJECT.renovation, 0, 100, 1],
    ['other', 'Egyéb költségek és felhasznált tartalék', 'Other costs and spent contingency', DEFAULT_PROJECT.other, 0, 50, 1],
    ['sale', 'Feltételezett eladási ár', 'Assumed sale price', DEFAULT_PROJECT.sale, 1, 350, 1],
    ['months', 'Feltételezett teljes projektidő', 'Assumed total project duration', DEFAULT_PROJECT.months, 1, 60, 1],
  ];
  return `<section class="section section--alt" id="kalkulator" aria-labelledby="calc-title"><div class="wrap">
  ${SectionHeading({ eyebrow: tx('Számoljunk', 'Run the numbers'), title: tx('Mennyi jutna Önnek?', 'What would your share be?'), id: 'calc-title', intro: tx('Állítsa be a vételárat, a költségeket és az eladási árat. Megmutatjuk az Ön profitrészét, a projekthozamot és annak évesített értékét.', 'Set the purchase price, costs and sale price. See your profit share, project return and its annualised equivalent.'), split: true })}
  <div class="invest-calc" data-invest-calculator>
    <div class="invest-calc__inputs" aria-describedby="calc-costs">${fields.map(([name, hu, en, val, min, max, step]) => `<div class="invest-control"><label for="calc-${name}">${tx(hu, en)} <span>(${name === 'months' ? tx('hónap', 'months') : tx('millió Ft', 'HUF million')})</span></label><div><input type="range" data-pair="${name}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${tx(hu, en)} – ${tx('csúszka', 'slider')}"><input type="number" inputmode="decimal" id="calc-${name}" name="${name}" min="${min}" max="${max}" step="${step}" value="${val}" required></div></div>`).join('')}
    <p class="invest-small" id="calc-costs">${tx('Az egyéb költségekhez írja be az illetéket, az ügyvédet, a fenntartást, az eladás költségeit és a felhasznált tartalékot is. A kalkulátor nem ad hozzá külön díjat, és az Ön saját adóját sem vonja le.', 'Include acquisition, legal, holding, selling and all other project costs, plus contingency actually spent. Personal taxes are separate. No fee or tax rate is added automatically.')}</p></div>
    <div class="invest-result" aria-labelledby="result-title"><span class="eyebrow">${tx('Ennyi jutna Önnek', 'Your results for this example')}</span><h3 id="result-title">${tx('Évesített hozam', 'Annualised return')}</h3>
    <div class="invest-result__main" aria-live="polite" aria-atomic="true"><strong data-result="annualized">${number(initial.annualized)}%</strong><span class="invest-project-return"><b data-result="roi">${number(initial.roi)}%</b> ${tx('projekthozam', 'project return')}</span><div class="invest-result__profit"><span>${tx('Az Ön adózás előtti profitja', 'Your profit before tax')}</span><strong data-result="investor">${money(initial.investor)}</strong><span>${tx('egy projektből', 'from one project')}</span></div><span>${tx('Adózás előtt · számítási példa', 'Before your own taxes · illustrative calculation')}</span></div>
    <dl class="invest-breakdown">
      ${[['total','Teljes projektfinanszírozás','Total project funding',money(initial.total)],['profit','Nettó projektprofit','Net project profit',money(initial.profit)],['operator','Urban Flip Studio számolt projekteredménye','Urban Flip Studio calculated project result',money(initial.operator)],['settlement','Tőke és az Ön hozama együtt','Your capital plus return',money(initial.settlement)],['duration','Teljes projektidő','Total project duration',tx('6 hónap','6 months')]].map(([key,hu,en,val])=>`<div><dt>${tx(hu,en)}</dt><dd data-result="${key}">${val}</dd></div>`).join('')}
    </dl><p class="invest-small" data-calc-status role="status"></p>
    <p class="invest-small">${tx('Az évesített szám azt feltételezi, hogy a következő lakáson is ugyanekkora százalékos hozamot ér el, és a teljes összeget rögtön újra befekteti. Ez nem garantált éves hozam. A 3%-os garancia egy projektre szól.', 'The annualised figure assumes the same percentage result and full reinvestment with no waiting time. It is not an annual return promise. The 3% profit guarantee applies per project, not per year.')}</p>
    <details class="invest-formula"><summary>${tx('Hogyan jön ki az eredmény?', 'How is this calculated?')}</summary><p>${tx('Nettó projektprofit = eladási ár − vételár − felújítás − egyéb költségek. Az Ön jövedelme a nettó projektprofit 50%-a, de legalább a teljes projektfinanszírozás 3%-a. Az ehhez szükséges hiányt az Urban Flip Studio pótlásaként számoljuk. Projekthozam = az Ön jövedelme / teljes finanszírozás × 100. Évesített hozam = ((1 + projekthozam / 100)^(12 / hónap) − 1) × 100. Az adózás nincs levonva.', 'Net project profit = sale price − purchase price − renovation − other costs. Your income is 50% of net project profit, with a minimum of 3% of total funding. Any shortfall is shown as funding required from Urban Flip Studio. Project return = your income / total funding × 100. Annualised return = ((1 + project return / 100)^(12 / months) − 1) × 100. Taxes are not deducted.')}</p></details>
    <details class="invest-formula invest-two"><summary>${tx('És ha két projektet forgatnék végig?', 'What if I completed two projects?')}</summary>
    <p>${tx('Ebben a példában az első lakásból visszakapott teljes összeget újra befekteti. A második lakásnál ugyanakkora százalékos hozammal és arányosan változó költségekkel számolunk. Ez egy számítási példa, nem megígért eredmény.', 'We assume two consecutive projects with the same percentage investor result, reinvesting the entire closing amount. Second-project costs scale proportionally. This is a calculation assumption, not a promise of an achievable return.')}</p>
    <dl class="invest-breakdown"><div><dt>${tx('Két projekt számolt záróösszege', 'Calculated closing amount after two projects')}</dt><dd data-two="settlement">${money(two.settlement)}</dd></div><div><dt>${tx('Összesített befektetői eredmény', 'Combined investor return')}</dt><dd data-two="roi">${number(two.roi)}%</dd></div><div><dt>${tx('Két projekt feltételezett teljes ideje', 'Assumed total time for two projects')}</dt><dd data-two="duration">${tx('12 hónap', '12 months')}</dd></div></dl>
    <p class="invest-small">${tx('Az összesített eredmény csak akkor tekinthető 12 hónaposnak, ha a keresés, a két felújítás, az értékesítések és az elszámolások együtt beleférnek 12 hónapba. A személyes adók és a projektek közötti várakozás csökkenthetik az újrabefektethető összeget, illetve növelhetik az időtartamot.', 'This is a 12-month result only if the search, both renovations, sales and settlements all fit within 12 months. Personal taxes and waiting between projects may reduce reinvestable funds or extend the timeline.')}</p></details>
    <div class="mt-md">${button()}</div></div>
  </div><noscript><p class="invest-notice">${tx('Az alap példa 45 + 8 + 2 = 55 M Ft finanszírozás, 67 M Ft eladás és 6 hónap. Ebből 6 M Ft az Ön számolt projektjövedelme. A csúszkákhoz JavaScript szükséges.', 'The default example uses HUF 45m + 8m + 2m = 55m funding, a HUF 67m sale and 6 months. Your calculated project income is HUF 6m. Sliders require JavaScript.')}</p></noscript>
  </div></section>`;
}

function references(landing) {
  const shown = projects;
  return `<section class="section" id="referenciak" aria-labelledby="reference-title"><div class="wrap">
  ${SectionHeading({ eyebrow: tx('Korábbi saját projektjeink', 'Our earlier projects'), title: tx('Nézze meg a korábbi lakásainkat.', 'Take a look at our earlier apartments.'), id: 'reference-title', intro: tx('Ezeket a lakásokat mi újítottuk fel. Megmutatjuk a képeket, a teljes projekt hozamát és az időtartamát. A pontos vételárat és eladási árat nem tesszük közzé, mert ezek magánadatok.', 'Our own renovations, photos and earlier project results. Exact purchase and sale figures are private; here we share the returns and timeframes.'), split: true })}
  <ul class="invest-references">${shown.map(p=>{const r=investorResults[p.slug];return `<li><article><a class="media media--32" href="${href('investorProject:'+p.slug)}">${Picture(p.hero,{alt:p.heroAlt,sizes:'(min-width: 900px) 33vw, 100vw'})}</a><h3>${esc(t(p.title))}</h3><p class="invest-reference-return"><strong>≈ ${number(r.projectReturn)}%</strong><span>${r.months} ${tx('hónap · teljes projekthozam','months · full-project return')}</span></p><p class="invest-small">${tx('Saját adataink, adózás előtt.','Owner-reported, before tax.')}</p><p class="copy">${tx('Ha a profitot feleztük volna:', 'Illustrating a 50–50 split:')} <strong>${number(r.projectReturn/2)}% ${tx('befektetői projekthozam','investor project return')}</strong>.</p><a class="link-arrow" href="${href('investorProject:'+p.slug)}">${tx('Megnézem a befektetői referenciát', 'View the investor case study')}<span class="visually-hidden">: ${esc(t(p.title))}</span></a></article></li>`;}).join('')}</ul><p class="invest-small mt-md">${tx('A százalékok azt mutatják, mennyit kerestünk a teljes befektetett összeghez képest, nagyjából számolva. A felezett hozam egy példa a mai ajánlatunkra, nem egy korábbi külső befektető kifizetése. A következő lakás eredménye eltérhet.', 'Returns are approximate project results relative to total capital spent. The 50–50 investor share is an illustration, not a payout to a previous external investor. Past results are not a promise of future returns.')}</p></div></section>`;
}

function enquiry() {
  return `<section class="section section--alt" id="erdeklodes" aria-labelledby="enquiry-title"><div class="wrap split split--top">
  <div><span class="eyebrow">${tx('Első lépés: egy beszélgetés', 'First step: a conversation')}</span><h2 id="enquiry-title">${tx('Egyeztessünk a továbbiakról', 'Let’s discuss the next steps')}</h2><p class="lead">${tx('Írja meg, mekkora összeget fektetne be, és mikor lenne aktuális a kezdés. Az egyeztetésen átbeszéljük az együttműködés menetét és a felmerülő kérdéseket.', 'Tell us your planned investment amount and when you would like to start. We will discuss how the partnership works and answer your questions.')}</p><p class="invest-small">${tx('Az első beszélgetés nem kötelezi semmire. Ha együtt dolgozunk, a részleteket szerződésbe foglaljuk.', 'The first conversation does not commit you to anything. If we work together, we put the details in a contract.')}</p><a class="link-arrow" href="${site.phoneHref}">${esc(site.phone)}</a></div>
  <form class="form" data-invest-form data-mailto="${esc(site.email)}" action="mailto:${esc(site.email)}" method="POST" enctype="text/plain" aria-describedby="invest-form-note">
    <input type="hidden" name="_subject" value="${tx('Befektetői érdeklődés — Urban Flip Studio','Investor enquiry — Urban Flip Studio')}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false">
    <div class="invest-form-trap" aria-hidden="true"><label for="invest-website">${tx('Hagyja üresen', 'Leave empty')}</label><input id="invest-website" name="_honey" type="text" tabindex="-1" autocomplete="off"></div>
    <div class="form__row"><div class="field"><label for="invest-name">${tx('Név', 'Name')} *</label><input id="invest-name" name="name" autocomplete="name" maxlength="120" required></div><div class="field"><label for="invest-email">${tx('E-mail', 'Email')} *</label><input id="invest-email" name="email" type="email" autocomplete="email" maxlength="180" required></div></div>
    <div class="form__row"><div class="field"><label for="invest-budget">${tx('Mennyit fektetne be? (nem kötelező)', 'Planned capital (optional)')}</label><select id="invest-budget" name="budget"><option value="">${tx('Még egyeztetnék róla', 'Let’s discuss it')}</option><option>40–50 M Ft</option><option>50–80 M Ft</option><option>80+ M Ft</option></select></div><div class="field"><label for="invest-phone">${tx('Telefonszám (nem kötelező)', 'Phone (optional)')}</label><input id="invest-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div></div>
    <div class="field"><label for="invest-message">${tx('Mikor kezdene? Van kérdése? (nem kötelező)', 'Timing, questions or ideas (optional)')}</label><textarea id="invest-message" name="message" maxlength="1500" rows="3"></textarea></div>
    <div class="field field--check"><input id="invest-consent" name="consent" type="checkbox" required><label for="invest-consent">${tx('Adataimat Dobos Martin a megkeresésem megválaszolásához kezeli. Megismertem az', 'Dobos Martin processes my data to respond to my enquiry. I have read the')} <a href="${href('privacy')}">${tx('adatkezelési tájékoztatót', 'privacy notice')}</a>. *</label></div>
    <button class="btn btn--solid" type="submit">${tx('E-mail előkészítése', 'Prepare email')}</button><p class="form__status" role="status" aria-live="polite" tabindex="-1"></p>
    <p class="form__alt" id="invest-form-note">${tx('A gomb megnyitja a levelezőjét. Az üzenetet ott kell elküldenie; az oldal nem küldi el automatikusan. Ha nem nyílik meg, írjon ide:', 'The button opens your email app. Send the message there; this page does not send it automatically. If no app opens, email:')} <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
    <noscript><p>${tx('JavaScript nélkül írjon közvetlenül a fenti e-mail-címre, vagy használja a levelezőjét.', 'Without JavaScript, email the address above directly or use your email app.')}</p></noscript>
  </form></div></section>`;
}

export function investorPage(landing = false) {
  const key = landing ? 'investorLanding' : 'investors';
  const crumbs = [{href:href('home'),label:tx('Kezdőlap','Home')},{href:href(key),label:tx('Befektetőknek','For investors')}];
  return {
    key, landing, noindex: landing, investorAssets: true,
    title: tx(landing ? 'Budapesti lakásprojekt befektetőknek' : 'Befektetőknek — budapesti lakásprojektek', landing ? 'Budapest apartment projects for investors' : 'For investors — Budapest apartment projects') + ' | ' + site.name,
    description: tx('Ön finanszírozza a budapesti lakást és a felújítást, mi szervezzük a projektet. Saját tulajdonú ingatlan, 50–50% pozitív projektprofit-megosztás, átlátható kalkulátor és egyeztetés.', 'You fund the Budapest apartment and renovation; we organise the project. Property in your name, 50–50 positive project profit sharing, a transparent calculator and a conversation.'),
    ogImage: 'vamhaz-korut/gallery/nappali-galeria',
    jsonLd: [{ '@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.label,item:site.url+c.href})) }],
    body: `<main id="tartalom" tabindex="-1" class="invest-page${landing?' invest-page--landing':''}">
    <section class="invest-hero"><div class="wrap invest-hero__grid"><div>
      ${landing?'':Breadcrumb(crumbs)}<span class="eyebrow">${tx('Budapest · Befektetői együttműködés', 'Budapest · Investor partnership')}</span>
      <h1>${tx('Mi megtaláljuk a lakást, felújítjuk és eladjuk. Ön finanszírozza a projektet, tulajdonolja a lakást, és megtartja a profit felét évi 20–30%-os hozamcéllal.', 'We find the apartment, renovate it and sell it. You fund the project, own the apartment and keep half the profit, targeting a 20–30% annual return.')}</h1>
      <p class="lead">${tx('Garanciát is vállalunk projektenként minimum 3%-os hozamra, veszteség esetén is! A lakás az Ön nevén van, minden mást mi végzünk.', 'We also guarantee a minimum 3% return per project, even if the project makes a loss! The apartment is in your name; we handle everything else.')}</p>
      <ul class="invest-offer"><li><strong>50–50%</strong><span>${tx('nettó profitmegosztás', 'net profit split')}</span></li><li><strong>${tx('Garancia', 'Guarantee')}</strong><span>${tx('tőkegarancia és minimum 3% profit projektenként', 'capital guarantee and at least 3% profit per project')}</span></li><li><strong>${tx('Saját néven', 'In your name')}</strong><span>${tx('az ingatlan az Öné', 'you own the apartment')}</span></li></ul>
      <div class="btn-row">${button()}${landing?'':`<a class="btn btn--line" href="#kalkulator">${tx('Kiszámolom egy projekt eredményét', 'Explore a project’s numbers')}</a>`}</div>
      <p class="invest-small mt-md"><strong>${tx('Minimum beszálló: 40–50 millió Ft', 'Minimum investment: HUF 40–50 million')}</strong> · ${tx('projekttől függően', 'depending on the project')}</p>
    </div>${heroReference()}</div></section>
    ${references(landing)}
    ${propertySourcing()}
    ${investorResponsibilities()}
    ${profitGuarantee()}${calculator()}${practicalDetails()}
    <section class="section" aria-labelledby="faq-title"><div class="wrap invest-faq">
    ${SectionHeading({eyebrow:tx('Kérdések és válaszok','Questions and answers'),title:tx('Gyakori kérdések', 'Frequently asked questions'),id:'faq-title'})}
    ${investorFaq.map(f=>`<details><summary>${esc(t(f.q))}</summary><p>${esc(t(f.a))}${f.links?` <a href="${esc(f.links[0].url)}" target="_blank" rel="noopener">${esc(t(f.links[0].label))}</a>`:''}</p></details>`).join('')}
    <div class="mt-lg">${button()}</div></div></section>
    ${enquiry()}
    <div class="invest-mobile-cta">${button()}</div>
    </main>`.replace(/[ \t]+\n/g, '\n'),
  };
}

// Separate financial case studies: never add return figures to renovation portfolio data/pages.
export function investorProjectPage(project) {
  const result = investorResults[project.slug];
  const key = 'investorProject:' + project.slug;
  const crumbs = [{href:href('home'),label:tx('Kezdőlap','Home')},{href:href('investors'),label:tx('Befektetőknek','Investors')},{href:href(key),label:t(project.title)}];
  return {
    key, investorAssets:true,
    title:t(project.title) + ' — ' + tx('befektetői referencia','investor case study') + ' | ' + site.name,
    description:tx('Saját budapesti lakásprojektünk bemutatása: felújítás, tulajdonos által közölt projekthozam és időtartam, az 50–50-es befektetői modell szemléltetésével.', 'Our Budapest apartment project: renovation, owner-reported project return and duration, illustrating the 50–50 investor model.'),
    ogImage:site.defaultOgImage,
    jsonLd:[{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.label,item:site.url+c.href}))}],
    body:`<main id="tartalom" tabindex="-1" class="invest-page invest-case">
      ${PageHead({crumbs,eyebrow:tx('Befektetői referencia','Investor case study'),title:t(project.title),intro:t(project.summary)})}
      <section class="section section--tight"><div class="wrap split split--top">
      <figure class="media media--43">${Picture(project.hero,{alt:project.heroAlt,eager:true,sizes:'(min-width: 900px) 50vw, 100vw'})}</figure>
      <div><span class="eyebrow">${tx('Korábbi saját lakásunk · saját adatok','Earlier owner-funded project · owner-reported figures')}</span>
      <dl class="invest-case__facts"><div><dt>${tx('Teljes projekthozam, adózás előtt','Full-project return, before tax')}</dt><dd>≈ ${number(result.projectReturn)}%</dd></div><div><dt>${tx('Teljes projektidő','Total project duration')}</dt><dd>${result.months} ${tx('hónap','months')}</dd></div></dl>
      <p class="copy">${tx('A hozam azt mutatja, mennyit kerestünk a lakáson a teljes befektetett összeghez képest, nagyjából számolva. A pontos vételárat és eladási árat nem tesszük közzé, mert magánadatok.', 'The return is the approximate project result relative to the total capital spent. Exact purchase and sale figures are private.')}</p>
      <div class="invest-notice"><h2>${tx('Mit jelentene ez 50–50-es megosztással?','What would a 50–50 split mean?')}</h2><p><strong>${number(result.projectReturn/2)}% ${tx('befektetői projekthozamot','investor project return')}</strong> ${tx('a fenti idő alatt, saját adózás előtt. Ennyi jutna a befektetőnek a mai ajánlatunk szerint. Ez nem egy korábbi külső befektető tényleges kifizetése.', 'over the project duration above, before personal taxes. This illustrates today’s partnership model, not a payout to a previous external investor.')}</p></div>
      <p class="invest-small mt-md">${tx('A következő lakás hozama eltérhet. A mostani ajánlatunkban projektenként legalább 3% profitot garantálunk.', 'The earlier project result does not promise the same future return. The current offer includes our contractual 3% profit guarantee per project.')}</p>
      ${button(href('investors')+'#erdeklodes')}</div></div></section>
      <section class="section section--alt"><div class="wrap">${SectionHeading({title:tx('A lakás átalakulása','The apartment’s transformation'),id:'case-before-after'})}${BeforeAfterSlider(project.beforeAfter[0])}</div></section>
      <section class="section"><div class="wrap">${SectionHeading({title:tx('A kész lakás','The completed work'),id:'case-gallery'})}${ProjectGallery(project.gallery,{id:'invest-gallery-'+project.slug})}</div></section>
      <section class="section section--alt"><div class="wrap"><h2>${tx('Ön is így fektetne ingatlanba?','Would you invest in property this way?')}</h2><p class="lead mt-md">${tx('Ön adja a tőkét. Mi elvégezzük a munkát, a nettó profitot felezzük.','You provide the capital. We do the work and share the net profit equally.')}</p>${button(href('investors')+'#erdeklodes')}</div></section>
      ${AccessibleLightbox()}</main>`,
  };
}

