import {guideCostData} from './project-costs.mjs';
import {estimateRenovation,largeRefreshThreshold,renovationOptions} from './assets/renovation-prices.mjs';
import {guides} from './data/guides.mjs';
import {lang,href} from './i18n.mjs';
import {site} from './data/site.mjs';
import {Picture,PageHead,ContactCTA,BeforeAfterSlider,largest,imgUrl,esc} from './components.mjs';
import {bands} from './assets/renovation.mjs';
const tx=(hu,en)=>lang==='hu'?hu:en;
const name=()=>tx('Tudástár','Guides');
const reno=()=>tx('Lakásfelújítás Budapesten','Apartment renovation in Budapest');
const str=(i,n)=>guides[i][4][n*2+(lang==='hu'?0:1)];
const url=i=>href('guide:'+i);
function cover(i){
 if([9,16].includes(i))return {src:'/images/projects/pecz-samu/butorok/gardrob-komandor.webp',w:936,h:1050,alt:tx('Pecz Samu utca · Gardrób belső kiosztása','Pecz Samu utca · Wardrobe interior'),label:'Pecz Samu utca',to:href('interior')+'#projekt-koltseg'};
 if(i===2)return {src:'/images/interior/plans/karpat/mood.webp',w:1400,h:1001,alt:tx('Kárpát utca · Nappali koncepció és anyagválasztás','Kárpát utca · Living room concept and materials'),label:'Kárpát utca',to:href('interior')+'#tervek'};
 const custom={
  3: 'vamhaz-korut/gallery/nappali-konyha',
  10:'gozmozdony-utca/gallery/konyha-reszlet',
  11:'balazs-bela-utca/after/furdo',
  14:'gozmozdony-utca/gallery/haloszoba-uvegfal',
  17:'balazs-bela-utca/gallery/etkezo',
  21:'balazs-bela-utca/after/loggia'
 };
 const id=custom[i]||guides[i][2];
 const project=projects.find(p=>p.slug===id.split('/')[0]);
 return {id,src:imgUrl(id),alt:project.gallery.find(p=>p.image===id).alt,label:t(project.title),to:href('project:'+project.slug)};
}
function photo(i,eager=false){
 const c=cover(i);
 const size='(max-width: 850px) 95vw, 460px';
 return c.id?Picture(c.id,{alt:c.alt,sizes:size,eager}):`<picture class="guide-plan"><img width="${c.w}" height="${c.h}" src="${c.src}" alt="${esc(c.alt)}" loading="${eager?'eager':'lazy'}"></picture>`;
}
function coverLink(i){
 const c=cover(i);
 const title=c.id?tx('Előtte és utána','Before and after'):i===2?tx('Tervlapok','Design plans'):tx('A lakás költségei','Project costs');
 return link(c.to,c.label+' · '+title);
}
const link=(to,label)=>`<a href="${to}">${esc(label)} →</a>`;
export const press=()=>`<div class="uf-bar"><div class="wrap"><a href="${url(12)}"><img src="https://www.lakaskultura.hu/wp-content/themes/lakaskultura/siteBuild/build/images/laku_logo.png" width="245" height="38" alt="Lakáskultúra" referrerpolicy="no-referrer"><span>${tx('A Vámház körúti lakás a Lakáskultúra 2027. márciusi számában lesz látható.','Our Vámház körút home is scheduled for the March 2027 issue of Lakáskultúra.')}</span><strong>${tx('A projekt története','Read the story')} →</strong></a></div></div>`;
export const guideLinks=()=>`<div class="wrap"><div class="uf-links">${link(href('renovation'),reno())}${link((lang==='hu'?'/lakasfelujitas-budapest/kalkulator/':href('renovation')+'#kalkulator'),tx('Felújítási kalkulátor','Renovation calculator'))}${link(url(0),tx('Felújítási árriport 2027','2027 renovation budgets'))}${link(href('guides'),tx('Tudástár és esettanulmányok','Guides and case studies'))}</div></div>`;
const source=()=>tx('Az Urban Flip Studio budapesti bruttó irányáraival számolunk. A költségfelosztás és a tartalék szemléltető példa. A pontos ajánlat helyszíni felmérés után készül.','Estimates use Urban Flip Studio’s indicative gross rates for Budapest. Cost allocations and contingencies are illustrative. A site survey is needed for a firm quote.');
const rateLabel=i=>bands[i].map(x=>x.toLocaleString(lang==='hu'?'hu-HU':'en-GB')).join('–')+' Ft/m²';
const table=(heads,rows)=>`<table><thead><tr>${heads.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
const cash=v=>v.toLocaleString(lang==='hu'?'hu-HU':'en-GB')+' Ft';
function extra(i){
 if(i===15)return '<p>'+source()+'</p>';

 if(i===12)return '<h2>'+tx('Hogyan lett két hálószoba?','How did we make space for a second bedroom?')+'</h2><p>'+tx('Az egyik háló az alsó szinten maradt. A másikat a konyha fölé emeltük, zárható üvegfallal. A csigalépcső helyét úgy választottuk meg, hogy a konyhából az étkezőhöz vezető út szabad maradjon. A két szint használatát a projekt alaprajzain lehet összevetni.','One bedroom stayed downstairs. The second sits above the kitchen behind a closable glass partition. The spiral stair leaves the route to the dining table clear. Compare both levels on the project plans.')+'</p>';

 if(i===0)return report();
 if(i===1)return table([tx('Munkarész','Work'),tx('Bruttó példa','Gross example')],[
 [tx('Bontás és elszállítás','Strip-out and disposal'),950000],[tx('Villamos hálózat','Electrical work'),1950000],[tx('Víz, fűtés, szerelés','Plumbing and heating'),2750000],[tx('Falak, aljzat, javítások','Walls and floor preparation'),1550000],[tx('Fürdő, szaniterek, vízszigetelés','Bathroom fittings and waterproofing'),1850000],[tx('Burkolatok és padló','Tiling and flooring'),2650000],[tx('Glettelés és festés','Skimming and painting'),1850000],[tx('Beltéri ajtók','Internal doors'),950000],[tx('Takarítás és anyagmozgatás','Cleaning and handling'),500000],[tx('Kivitelezés összesen','Works total'),15000000]].map(([k,v])=>[k,cash(v)]))+`<p>${source()}</p>`;
 if(i===2)return table([tx('Számítás','Calculation'),tx('Díj','Fee')],[['35 × 19 190 Ft',cash(671650)],['19 × 15 990 Ft',cash(303810)],['3D · 54 × 5 500 Ft',cash(297000)],[tx('Összesen','Total'),cash(quotePrice(54,1,true))]]);
 return '';
}
function calc(){
 if(lang==='hu')return `<div class="wrap" id="kalkulator"><a class="btn btn--solid" href="/lakasfelujitas-budapest/kalkulator/">Lakásfelújítási kalkulátor →</a></div>`;
 return `<section class="uf-cost" id="kalkulator"><div class="wrap"><span class="eyebrow">Budapest · 2027</span><h2>${tx('Lakásfelújítási kalkulátor','Renovation budget calculator')}</h2>
 <p>${tx('A kivitelezés anyaggal és munkadíjjal értendő. Alap kivitelben bontással, gépészettel, villanyszereléssel, fürdővel, burkolással, festéssel és beltéri ajtókkal számolunk. A Prémium csomag igényesebb burkolatokat, gipszkartonozást és világítást is feltételez.','The estimate includes labour and materials for strip-out, services, wiring, bathroom, finishes, paint and internal doors. The Complete package allows for higher-spec finishes, plasterboard and lighting.')}</p>
 <form id="reno-budget"><div class="uf-fields">
 <label>${tx('Alapterület (10–250 m²)','Area (10–250 m²)')}<input type="number" min="10" max="250" name="area" value="50" required></label>
 <label>${tx('Kivitel','Finish')}<select name="finish"><option value="0">${tx('Alap','Standard')}</option><option value="1">${tx('Prémium','Premium')}</option></select></label>
 <label>${tx('Egyéb tételek összesen (Ft)','Additional costs (HUF)')}<input name="extra" type="number" min="0" max="500000000" value="0" required></label>
 <label>${tx('Tartalék (0–30%)','Contingency (0–30%)')}<input type="number" name="reserve" min="0" max="30" value="10" required></label>
 <button type="reset" class="btn">${tx('Alaphelyzet','Reset')}</button></div>
 <div class="uf-sum" aria-live="polite">${tx('Kivitelezés','Works')}<output name="works"></output>${tx('Tartalék az egyéb tételekkel együtt számolva','Contingency on works and extras')}<output name="buffer"></output>${tx('Teljes becsült keret','Estimated total')}<output name="total"></output>
 <p data-error hidden>${tx('Adjon meg érvényes értékeket a megadott határokon belül.','Enter valid numbers within the indicated limits.')}</p></div></form>
 <p>${tx('Alap','Standard')} ${rateLabel(0)} · ${tx('Prémium','Premium')} ${rateLabel(1)}.</p><p>${tx('Az ablakcsere, konyhabútor, gépek, berendezés, tervezés és szerkezeti átalakítás külön tétel. Írja be ezek együttes keretét az „Egyéb tételek” mezőbe.','Windows, kitchen units, appliances, furniture, design and structural alterations are separate. Put the combined allowance under additional costs.')}</p>
 <p>${source()}</p><a class="btn btn--solid" href="${href('contact')}">${tx('Helyszíni felmérést kérek','Request a site visit')}</a></div></section>`;
}
const closing=()=>ContactCTA({title:tx('Milyen lakást szeretne átalakítani?','What would you like to change?'),text:tx('Írja meg a kerületet, az alapterületet és a tervezett kezdést. A helyszíni felmérés után tételes ajánlatot készítünk.','Tell us the district, floor area and preferred start. We prepare an itemised quote after a site survey.')});
function page(key,title,description,content,i){
 const article=i!==undefined, path=href(key);
 const published=i===siteDiaryGuide?'2026-12-31':i>=20?'2026-12-30':'2026-12-17';
 const crumbs=[{href:href('home'),label:tx('Kezdőlap','Home')},...(article?[{href:href('guides'),label:name()}]:[]),{href:path,label:title}];
 const entity={'@context':'https://schema.org','@type':article?'Article':key==='guides'?'CollectionPage':'Service',name:title,url:site.url+path,description,inLanguage:lang};
 if(article)Object.assign(entity,{headline:title,datePublished:published,dateModified:'2026-12-31',author:i===siteDiaryGuide?{'@type':'Person',name:site.legalOperator,url:site.url+personPath('martin')}:{'@type':'Organization',name:site.name,url:site.url},image:site.url+cover(i).src});
 if(key==='renovation')Object.assign(entity,{offers:offerLd(),provider:{'@id':site.url+'/#business',name:site.name,'@type':'ProfessionalService'},areaServed:'Budapest'});
 const trail={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,j)=>({'@type':'ListItem',position:j+1,name:c.label,item:site.url+c.href}))};
 return {key,title:title+' | '+site.name,description,ogImage:site.defaultOgImage,...(article?{ogImagePath:cover(i).src,article:true}:{}),jsonLd:[entity,trail],body:`<main id="tartalom" tabindex="-1">${PageHead({title,intro:description,crumbs,eyebrow:i===siteDiaryGuide?tx('Dobos Martin · Helyszíni napló · 2026. december 31.','Martin Dobos · Site diary · 31 December 2026'):article?'Urban Flip Studio · '+tx('Frissítve 2026. december 31.','Updated 31 December 2026'):'Urban Flip Studio'})}${i===0&&lang==='hu'?'<div class="wrap price-guide-link"><a class="btn btn--solid" href="/lakasfelujitas-budapest/kalkulator/">Kiszámolom a felújítás költségét →</a></div>':''}${content}${closing()}</main>`};
}
const siteDiaryGuide = 22;
const saleGuide = 20;
const furnishingGuide = 21;
const sources = {
 market: 'https://tudastar.ingatlan.com/hirek/5-millios-felujitas-200-ezerert-szazezernel-is-tobb-otthon-lephet-szintet/',
 mnb: 'https://www.mnb.hu/kiadvanyok/jelentesek/lakaspiaci-jelentes/lakaspiaci-jelentes-2026-november',
 rent: 'https://www.ksh.hu/s/kiserleti-statisztika/kiadvanyok/kshingatlancom-lakberindex-2026-november/',
 staging: 'https://www.nar.realtor/research-and-statistics/research-reports/profile-of-home-staging',
};
const renoCalculator = () => lang==='hu' ? '/lakasfelujitas-budapest/kalkulator/' : href('renovation')+'#kalkulator';
const designCalculator = () => href('interior')+'#kalkulator';
const sellerReview = () => lang==='hu' ? '/elado-lakas-atnezes/' : href('valueEnhancement');

function articleActions(i) {
 if(i===siteDiaryGuide)return `<section class="guide-actions"><h2>${tx('Mikor szeretne beköltözni?','When would you like to move in?')}</h2><p>${tx('Írja meg a tervezett dátumot, és ha van, küldje el az alaprajzot. Átbeszéljük, mely döntések és rendelések időpontján múlhat a költözés.','Tell us your target date and send a plan if you have one. We can work back to the decisions and orders that matter for your move.')}</p><a class="btn btn--solid" href="${href('contact')}#contact-form">${tx('Egyeztetek az ütemezésről','Discuss the schedule')} →</a></section>`;
 const design = [2,7,10,14,16,furnishingGuide].includes(i);
 const selling = [8,saleGuide,furnishingGuide].includes(i);
 const to = design ? designCalculator() : renoCalculator();
 const calculator = design ? tx('Lakberendezési kalkulátor','Interior design calculator') : tx('Felújítási kalkulátor','Renovation calculator');
 const title = design ? tx('Tervezzen a saját lakásával','Plan for your own flat') : tx('Mennyibe kerülhet az Ön lakásában?','What might it cost for your flat?');
 const text = design
   ? tx('Számolja ki a lakberendezési díjat. A bútorok vételárát külön vegye hozzá a kerethez.','Estimate the design or furnishing service fee. Add the purchase price of furniture to your budget separately.')
   : tx('Az alapterület és a munkák alapján bruttó irányárat kap. A konkrét műszaki tartalmat helyszíni felmérés után egyeztetjük.','Get an indicative gross budget based on floor area and scope. We agree the details after a site survey.');
 const secondary = selling
   ? link(sellerReview(),tx('Küldje el az eladó lakás hirdetését','Ask about preparing your flat for sale'))
   : link(href('contact'),tx('Kérjen egyeztetést','Request a consultation'));
 const rental = [saleGuide,furnishingGuide].includes(i)
   ? link(lang==='hu'?'/kiadas-elotti-lakasfrissites/':href('contact'),tx('Kiadásra készítem fel a lakást','Prepare a flat for letting'))
   : '';
 return `<section class="guide-actions" aria-label="${title}"><h2>${title}</h2><p>${text}</p>
   <div class="guide-actions__links"><a class="btn btn--solid" href="${to}">${calculator}</a>${secondary}${rental}</div></section>`;
}

function articleComparison(slug, pairId, caption='') {
 const project = projects.find(p=>p.slug===slug);
 const pair = project.beforeAfter.find(p=>p.pairId===pairId);
 const figure = BeforeAfterSlider(pair,{sizes:'(max-width: 850px) 95vw, 52vw'}).replace(/^[ \t]+$/gm,'');
 return `<div class="guide-visual"><span class="eyebrow">${esc(t(project.title))}</span>${figure}${caption?`<p>${caption}</p>`:''}
  <p>${link(href('project:'+slug),tx('A projekt képei és részletei','Project photos and details'))}</p></div>`;
}

function paybackForm(furnishing) {
 const budget = furnishing ? 1200000 : 2400000;
 const before = furnishing ? 240000 : 230000;
 const messages = {
   incomplete: tx('Adjon meg minden mezőben érvényes értéket.','Enter a valid value in every field.'),
   earlier: tx('{days} nappal hamarabb','{days} days earlier'),
   dayCount: tx('{days} nap','{days} days'),
   same: tx('Ugyanannyi idő','Same amount of time'),
   months: tx('Kb. {months} hónap a hirdetés kezdetétől','About {months} months from listing'),
   noPayback: tx('A megadott díjak mellett nincs megtérülés','No payback at the rents entered'),
   rentYear: tx('Első évi bérleti bevétel különbsége¹','Difference in first-year rental income¹'),
   rentResult: tx('Becsült megtérülés¹','Estimated payback¹'),
   saleHolding: tx('Fenntartási költségen megtakarított összeg¹','Holding costs saved¹'),
   saleResult: tx('Eladásból maradó becsült többlet¹','Estimated additional proceeds¹'),
 };
 const field = (name,label,value,minimum=0) => `<label for="guide-${name}">${label}<input id="guide-${name}" name="${name}" type="number" min="${minimum}" step="1" value="${value}" required></label>`;
 return `<form class="guide-payback" data-guide-payback data-messages="${esc(JSON.stringify(messages))}">
   <h3>${tx('Mikor térülhet meg a ráfordítás?','When might the investment pay back?')}</h3>
   <div class="guide-payback__inputs guide-payback__inputs--setup">
     <label for="guide-mode">${tx('Mi a célja a lakással?','What are you planning to do?')}
       <select id="guide-mode" name="mode"><option value="rent">${tx('Kiadás','Let')}</option><option value="sale">${tx('Eladás','Sell')}</option></select>
     </label>
     ${field('investment',tx('Felújítás vagy berendezés költsége (Ft)','Renovation or furnishing budget (HUF)'),budget,1)}
   </div>
   <fieldset class="guide-payback__fields guide-payback__inputs" data-for-mode="rent">
     <legend>${tx('Havi bérleti díj','Monthly rent')}</legend>
     ${field('rentBefore',tx('Jelenlegi állapotban (Ft)','In its current condition (HUF)'),before)}
     ${field('rentAfter',tx('Felkészítve (Ft)','After preparation (HUF)'),270000)}
   </fieldset>
   <fieldset class="guide-payback__fields guide-payback__inputs" data-for-mode="sale" hidden disabled>
     <legend>${tx('Eladási ár és fenntartás','Sale price and holding costs')}</legend>
     ${field('saleBefore',tx('Jelenlegi állapotban (Ft)','In its current condition (HUF)'),62000000)}
     ${field('saleAfter',tx('Felkészítve (Ft)','After preparation (HUF)'),furnishing?64000000:67000000)}
     ${field('holding',tx('Havi fenntartási költség (Ft)','Monthly holding costs (HUF)'),50000)}
   </fieldset>
   <fieldset class="guide-payback__fields">
     <legend>${tx('Idő a hirdetés kezdetétől','Time from listing')}</legend>
     ${field('daysAfter',tx('Felújított vagy felkészített állapotban (nap)','In renovated or prepared condition (days)'),30)}
     <p class="guide-payback__note">${tx('Régi állapotban a megadott idő 2,5-szeresével számolunk, például 30 helyett 75 nappal. Ez feltételezés. A munkák ideje kimarad.', 'For example, 30 days becomes 75 in the original condition. The 2.5× factor is an assumption. Preparation time is excluded.')}</p>
   </fieldset>
   <dl class="guide-payback__results" aria-live="polite">
     <div><dt>${tx('Hirdetési idő régi állapotban','Listing time in original condition')}</dt><dd><output name="oldTime"></output></dd></div>
     <div><dt>${tx('Időnyereség felkészítve','Time saved after preparation')}</dt><dd><output name="listingTime"></output></dd></div>
     <div><dt data-financial-label="secondary"></dt><dd><output name="secondary"></output></dd></div>
     <div><dt data-financial-label="primary"></dt><dd><output name="primary"></output></dd></div>
   </dl>
   <p class="guide-payback__note">${tx('¹ Adó és közvetítői díj nélkül. Kiadásnál az első bérlőtől folyamatos bérléssel számolunk. Eladásnál a havi fenntartási költséget arányosítjuk a hirdetés idejére.','¹ Before tax and agent fees. Letting assumes continuous occupancy from the first tenant. Sale holding costs are prorated over the listing period.')}</p>
 </form>`;
}

function roiExtras(i,n) {
 if(i===saleGuide){
  if(n===2)return `<p class="guide-source">${link(sources.market,tx('Ingatlan.com · 2026. októberi kínálati adatok','Ingatlan.com · October 2026 asking prices'))} · ${link(sources.mnb,tx('MNB · Lakáspiaci jelentés','MNB · Housing Market Report'))}</p>
    ${articleComparison('gozmozdony-utca','kitchen-01')}`;
  if(n===4)return `<div class="guide-example"><h3>${tx('Számoljon a különbözettel','Work with the difference')}</h3>
    <p>${tx('Szemléltető példa. Ha egy lakás jelenlegi állapotában 62 millió Ft-ért, felújítva 70 millióért kelhet el, 8 millió Ft az árkülönbség. Ha a teljes ráfordítás 6 millió, a számítás 2 millió Ft többletet mutat. Ha ugyanez a munka a járulékos költségekkel együtt 8,2 millió, már 200 ezer Ft a hiány.', 'Illustrative example. A sale at HUF 62 million as-is or HUF 70 million renovated gives an HUF 8 million difference. At HUF 6 million of total costs, the projected gain is HUF 2 million. If costs reach HUF 8.2 million, there is a HUF 200,000 shortfall.')}</p></div>`;
  if(n===6)return `${paybackForm(false)}<p class="guide-source">${link(sources.rent,tx('KSH–ingatlan.com · Kínálati lakbérindex','KSH–ingatlan.com · Asking-rent index'))}</p>`;
 }
 if(i===furnishingGuide){
  if(n===2)return `${articleComparison('balazs-bela-utca','living-room-01')}<p class="guide-source">${tx('A Balázs Béla utcai fotópáron a felújítás és a berendezés együttes eredménye látszik.', 'This Balázs Béla utca photo pair shows the combined changes from renovation and furnishing.')}</p>`;
  if(n===4)return `<p class="guide-source">${link(sources.staging,tx('NAR · 2025-ös amerikai home staging felmérés','NAR · 2025 US home staging survey'))}</p>`;
  if(n===6)return paybackForm(true);
 }
 return '';
}
function guideDrawing(kind) {
 const images = {
  wardrobe: ['projects/pecz-samu/butorok/gardrob-vazlat',1400,626,tx('Pecz Samu utca · A tükrös gardrób elölről és belülről','Pecz Samu utca · Mirrored doors and internal layout')],
  sockets: ['interior/plans/karpat/switches',1400,937,tx('Kárpát utca · Kapcsolók és konnektorok a bútorozott alaprajzon','Kárpát utca · Switches and sockets on the furniture plan')],

 };
 const [file,w,h,label]=images[kind];
 return `<figure class="guide-detail"><a href="/images/${file}.webp" target="_blank" rel="noopener"><img src="/images/${file}.webp" loading="lazy" decoding="async" width="${w}" height="${h}" alt="${label}"></a><figcaption>${label} · ${tx('Koppintson a nagyításhoz','Open to enlarge')}</figcaption></figure>`;
}
function guideDetail(id,caption){
 const project=projects.find(p=>p.slug===id.split('/')[0]);
 const shot=[...project.gallery,...project.beforeGallery].find(p=>p.image===id);
 return `<figure class="guide-detail"><a href="${largest(id)}" target="_blank" rel="noopener">${Picture(id,{alt:shot.alt,sizes:'(max-width:850px) 95vw, 52vw'})}</a><figcaption>${caption}</figcaption></figure>`;
}

function guideBreakdown(key){
 const {name,rows,total,detail}=guideCostData(key);
 const label=tx('Bruttó irányár együtt','Combined gross estimate');
 const note=tx('Kerekített irányárak hasonló munkára.','Rounded estimates for a similar project.');
 return `<div class="guide-budget">${table([name,tx('Bruttó ár','Gross price')],[...rows,[label,total]])}<p>${note} ${link(detail,tx('A projekt költségei','See project costs'))}</p></div>`;
}
function checkItems(start,items){
 return `<ol class="guide-check" start="${start}">${items.map(([hu,en])=>`<li><label><input type="checkbox"><span>${tx(hu,en)}</span></label></li>`).join('')}</ol>`;
}

function siteDiary(n){
 if(n===2)return `<p>${tx('Egy szelepért persze bárki el tud menni. Az számít, hogy amikor kiderül, hogy hiányzik, éppen ott van-e valaki, aki ezt rögtön el is intézi.','Anyone can go out for a valve. What matters is having someone on site who can sort it out the moment the problem comes up.')}</p>
  ${articleComparison('vamhaz-korut','living-room-00',tx('A bontási képen még az ajtó látszik. Ugyanott ma a konyha áll, fölötte a második háló.','Look for the doorway in the demolition photo. It is now the kitchen, with a second bedroom above it.'))}`;
 if(n===4)return `<p>${tx('A Vámház körúton az ilyen kérdések nagy részét azonnal el tudtam dönteni. A konyha fölött ott volt a galéria, mellette a csigalépcső. Sokkal könnyebb úgy megbeszélni, hogy mi hová fér, ha ott állunk alatta azzal, aki meg fogja csinálni.','At Vámház körút I could make most of those decisions on the spot. With the mezzanine over the kitchen and the spiral stair beside it, it was much easier to discuss what would fit standing underneath it with the person who was going to build it.')}</p>
  ${guideDetail('vamhaz-korut/before/galeria-acelszerkezet',tx('Már a helyükön vannak az acélgerendák. Alattuk még üres a leendő konyha helye.','The steel beams are in place. The space below, where the kitchen will go, is still empty.'))}
  <h3>${tx('Miben döntünk Ön helyett?','Which decisions can we take for you?')}</h3>
  <p>${tx('Ha abban már megegyeztünk, milyen csaptelep kerül a mosdóhoz, Önnek nem kell munka közben egy hozzá való szelep után járnia. Ezt elintézzük. Ha viszont a kiválasztott csaptelepet másikra kellene cserélni, vagy változna az ár, azt megbeszéljük Önnel. Mutatjuk a lehetőségeket, azt is, melyik mikorra érne ide, és mi mit választanánk.','Once we agree on the tap, you should not have to track down a matching valve during your working day. We take care of it. If the tap itself needs changing or the price would change, we talk to you. We show you the alternatives, when they can arrive and which one we would choose.')}</p>`;
 return `<div class="guide-example"><h3>${tx('Tegyük fel, hogy hétfőn jön a burkoló','Suppose the tiler is booked for a Monday')}</h3>
 <p>${tx('Ha három héttel korábban, hétfőn adjuk le a rendelést, és három hét a szállítás, pont aznapra várjuk a csempét, amikor már rakni kellene. Így egyetlen nap csúszás is elég ahhoz, hogy a burkoló hiába jöjjön.','Ordering exactly three weeks ahead with a three-week delivery time puts the tiles on site the day work is due to start. A single day’s delay could waste the tiler’s visit.')}</p>
 <p>${tx('Én azt szeretem, ha addigra már ott van a lakásban a csempe. Ki tudunk bontani egy dobozt, megnézzük, azt kaptuk-e, amit választottunk, és van időnk intézkedni, ha valami hiányzik vagy eltört.','I like to have the tiles in the flat earlier. That gives us time to open a box, check the finish against the sample and replace anything missing or broken.')}</p></div>
 <p>${tx('A 3+1 hónapban nekem ez volt a lényeg. A burkolónak akkor legyen ott a csempe, amikor szüksége van rá. Ha pedig ma kell egy döntés ahhoz, hogy holnap jöhessen a következő szakember, akkor azt ma hozzuk meg.','That was the key to those 3+1 months for me. Have the tiles ready when the tiler needs them. If tomorrow’s work depends on a decision today, make it today.')}</p>
 <p class="guide-ref">${link(href('project:vamhaz-korut'),tx('A kész lakás és a két szint alaprajza','The finished apartment and both floor plans'))}</p>`;
}


function projectExamples(i,n){
 if(i===siteDiaryGuide)return siteDiary(n);
 const vam='vamhaz-korut', g='gozmozdony-utca', bb='balazs-bela-utca', ps='pecz-samu';
 const fullKitchen=()=>articleComparison(g,'kitchen-01');
 const glass=()=>guideDetail(g+'/gallery/nappali',tx('Gőzmozdony utca · Az ágyat a kanapé mellől látni, a függöny az üveg teljes szélességét takarhatja.','Gőzmozdony utca · The curtain can screen the bed from the sofa across the full width of the glass.'));
 const costLink=key=>`<p class="guide-ref">${link(guideCostData(key).detail,guideCostData(key).name+tx(' · Mit tartalmaz az ár?',' · What is included?'))}</p>`;
 const plans=()=>`<p class="guide-ref">${link(href('interior')+'#tervek',tx('Kárpát utca · Tervlapok és tételes bútorlista','Kárpát utca · Plans and itemised schedule'))}</p>`;
 switch(i){
  case 0:
   if(n===2) return articleComparison(vam,'living-room-00');
   break;
  case 1:
   if(n===6) return articleComparison(bb,'kitchen-01')+costLink(bb);
   break;
  case 2:
   if(n===4) return guideDrawing('sockets');
   if(n===6) return plans();
   break;
  case 3:
   if(n===2) return articleComparison(vam,'living-room-00');
   if(n===6) return costLink(vam);
   break;
  case 4:
   if(n===2) return fullKitchen();
   if(n===6) return `<p class="guide-ref">${link(url(siteDiaryGuide),str(siteDiaryGuide,0))}</p>`;
   break;
  case 5:
   if(n===2) return glass();
   if(n===4) return articleComparison(g,'bathroom-01');
   if(n===6) return costLink(g);
   break;
  case 6:
   if(n===2) return articleComparison(vam,'living-room-01');
   if(n===6) return guideDetail(vam+'/gallery/galeria-kad',tx('Vámház körút · A felső szintre tervezett kád.','Vámház körút · The bath on the new upper level.'))+costLink(vam);
   break;
  case 7:
   if(n===2) return glass();
   if(n===4) return guideDetail(g+'/gallery/haloszoba-uvegfal',tx('A másik oldalról látszik, milyen közel van az ágy az üveghez.','From the other side you can see how closely the bed fits against the glass.'));
   break;
  case 8:
   if(n===4) return costLink(g);
   if(n===6) return articleComparison(bb,'loggia-01');
   break;
  case 9:
   if(n===2) return `<p class="guide-ref">${link(href('contact')+'#elso-egyeztetes',tx('Így zajlott az első bejárás','Our first site visit'))}</p>`;
   if(n===4) return guideDrawing('wardrobe');
   break;
  case 10:
   if(n===2) return fullKitchen();
   if(n===4) return costLink(g);
   break;
  case 11:
   if(n===2) return costLink(ps);
   if(n===4) return articleComparison(bb,'bathroom-01',tx('Balázs Béla utca · Ennél a mosdónál a fa pultot, a tálat, a csaptelepet és a szerelést is keresse az ajánlatban.','Balázs Béla utca · For this vanity, look for the timber top, basin, tap and fitting in the quote.'));
   break;
  case 12:
   if(n===2) return articleComparison(vam,'living-room-00');
   if(n===6) return articleComparison(vam,'light-shaft-01')+`<p class="guide-ref">${link(url(siteDiaryGuide),str(siteDiaryGuide,0))}</p>`;
   break;
  case 13:
   if(n===2) return guideBreakdown(g);
   if(n===6) return articleComparison(g,'wc-01');
   break;
  case 14:
   if(n===6) return glass();
   break;
  case 15:
   if(n===2) return articleComparison(bb,'kitchen-01')+costLink(bb);
   if(n===4) return costLink(g);
   if(n===6) return `<p class="guide-ref">${link(url(1),tx('50 m² költségei tételenként','Itemised budget for 50 m²'))}</p>`;
   break;
  case 16:
   if(n===2) return guideBreakdown(ps);
   if(n===4) return guideDrawing('wardrobe');
   break;
  case 17:
   if(n===2) return fullKitchen()+checkItems(1,[
    ['A nyitott sütőajtó mellett is el lehet menni.','There is space to walk past the open oven.'],
    ['A lenyitott mosogatógép mellett kihúzható az evőeszközös fiók.','The cutlery drawer opens with the dishwasher door down.'],
    ['A sarokban a fogantyúk nyitáskor sem akadnak össze.','Handles clear each other at corners.'],
    ['Az étkező lámpája a végleges asztal közepe fölé kerül.','The pendant is centred over the final table position.']
   ]);
   if(n===4) return articleComparison(bb,'bedroom-01')+checkItems(5,[
    ['Az ágykeretet is beleszámoltam a szélességbe.','I included the bed frame in the overall width.'],
    ['A fejtámla mellett elérem a kapcsolót.','The switch is within reach beside the headboard.'],
    ['A mosdó fiókja a szifonnal együtt is becsukható.','The vanity drawer closes with the trap in place.']
   ]);
   if(n===6) return guideDrawing('sockets')+checkItems(8,[
    ['A vezetékek helyéről takarás előtt méretezett fotó készült.','The service routes were photographed with measurements before covering.'],
    ['Félretettem javításhoz azonos gyártási tételből néhány burkolólapot.','I kept spare tiles from the same batch for repairs.'],
    ['A becsomagolt kanapé befér a liftajtón vagy elfordul a lépcsőházban.','The wrapped sofa fits through the lift door or around the stair landing.']
   ])+plans();
   break;
  case 18:
   if(n===2) return articleComparison(vam,'living-room-00');
   if(n===4) return articleComparison(bb,'loggia-01');
   if(n===6) return `<p class="guide-ref">${link(url(siteDiaryGuide),str(siteDiaryGuide,0))}</p>`;
   break;
  case 19:
   if(n===2) return fullKitchen();
   if(n===4) return glass();
   if(n===6) return costLink(g);
   break;
  case 20:
   if(n===4) return costLink(g);
   break;
  case 21:
   if(n===6) return guideDetail(g+'/gallery/haloszoba-iroasztal',tx('Gőzmozdony utca · Az íróasztal és az erkélyajtó közötti út is látszik a fotón.','Gőzmozdony utca · The view includes the route from the desk to the balcony door.'));
 }
 return '';
}

function article(i){
 const related=[1,0,10,11,3,7,12,5,saleGuide,4,2,3,6,5,7,0,furnishingGuide,11,12,13,furnishingGuide,saleGuide,4][i];
 const specialty=[3,4,5,3,6,0,1,2,4,6,3,0,1,0,2,4,3,7,1,0,4,3,1][i];
 const showDesign=[2,7,10,14,16,furnishingGuide].includes(i);
 return page('guide:'+i,str(i,0),str(i,1),`<article class="wrap uf-story"><div class="uf-text">${[2,4,6].map(n=>`<h2>${str(i,n)}</h2><p>${str(i,n+1)}</p>${projectExamples(i,n)}${n===2?extra(i):''}${roiExtras(i,n)}`).join('')}${articleActions(i)}
 <div class="uf-links">${i===16?link(href('project:pecz-samu-utca'),tx('126 m² a Pecz Samu utcában','126 m² in Pecz Samu utca')):''}${showDesign?link(personPath('sugi'),tx('Lakberendezés · Sugi','Design · Sugi')):link(personPath('martin'),tx('Kivitelezés · Martin','Construction · Martin'))}${link(url(related),str(related,0))}${service(specialty)}${link(href('guides'),name())}</div></div>
 <aside>${photo(i,true)}${coverLink(i)}${i===12?link('https://www.lakaskultura.hu/','Lakáskultúra'):''}</aside></article>`,i);
}
export function guidePages(){
 const hub=page('guides',tx('Felújítási és lakberendezési tudástár','Budapest renovation and design guides'),tx('Költségvetések, alaprajzi döntések és kivitelezési példák budapesti lakásokból.','Budgets, layout decisions and practical examples from Budapest apartments.'),guideLinks()+`<div class="wrap uf-cards">${[siteDiaryGuide,saleGuide,furnishingGuide,...guides.map((_,i)=>i).filter(i=>i<saleGuide)].map(i=>{return `<a href="${url(i)}">${photo(i,i===siteDiaryGuide)}<span class="eyebrow">${i===12?tx('Sajtó','Press'):i===siteDiaryGuide?tx('Martin · Helyszíni napló','Martin · Site diary'):cover(i).label}</span><h2>${str(i,0)}</h2><p>${str(i,1)}</p></a>`;}).join('')}</div>`);
 const work=page('renovation',reno(),tx('A felméréstől a kulcsátadásig vállaljuk a budapesti lakások teljes felújítását. A tervezést, a szakemberek munkáját és igény szerint a berendezést is összehangoljuk.','We manage full apartment renovations across Budapest from survey to handover, coordinating design, trades and optional furnishing.'),`<div class="wrap uf-links">${link(lang==='hu'?'/lakasfelujitas-budapest/kalkulator/':'#kalkulator',tx('Költségbecslés','Estimate costs'))}${link(href('contact'),tx('Ajánlatot kérek','Request a quote'))}</div>
 <div class="wrap uf-story"><div class="uf-text"><h2>${tx('Mit tartana meg a lakásból?','What would you keep?')}</h2><p>${tx('A bejáráson sorra vesszük a megtartandó ablakokat, padlókat és bútorokat. A berendezési tervből indulunk ki, így már a bontás előtt látszik, hol lesz szükség új vezetékre, világításra vagy tárolóra.','We identify windows, floors and furniture worth keeping. Planning the furniture first helps locate services, lighting and storage before strip-out.')}</p><h2>${tx('Mi kerül az ajánlatba?','What goes into the quote?')}</h2><p>${tx('A közösen kiválasztott munkákat tételesen rögzítjük. A Gőzmozdony utcában például új konyhát, fürdőt és külön WC-t alakítottunk ki. A Vámház körúton egyedi acélgaléria is készült. Az ilyen szerkezeti munka külön felmérést és árazást igényel.','We itemise the agreed scope. Gőzmozdony utca needed a kitchen, bathroom and separate WC. At Vámház körút the brief included a steel mezzanine. Structural work like this needs a separate survey and price.')}</p>
 <div class="uf-links">${link(url(1),str(1,0))}${link(url(4),str(4,0))}${link(url(siteDiaryGuide),str(siteDiaryGuide,0))}${link(href('interior'),tx('Lakberendezési csomagok','Interior design packages'))}</div></div><aside>${photo(12,true)}${link(href('project:vamhaz-korut'),'Vámház körút · Project Olive')}</aside></div>${calc()}${answers()}${directory()}${guideLinks()}`);
 return [hub,work,profile('sugi'),profile('martin'),...guides.map((_,i)=>article(i))];
}
import {specialties} from './data/specialties.mjs';
import {projects} from './data/projects.mjs';
import {quotePrice,packageNames} from './assets/interior.mjs';
import {t} from './i18n.mjs';
const details=i=>specialties[i][lang==='hu'?5:6];
const service=i=>link(href('special:'+i),details(i)[0]);
const design=()=>link(href('interior'),tx('Lakberendezés és árak','Interior design and fees'));
export const directory=()=>`<section class="wrap uf-directory" id="szakteruletek"><h2>${tx('Miben segíthetünk?','What are you planning?')}</h2><div>${specialties.map((_,i)=>service(i)).join('')}</div></section>`;
export function relatedWork(slug){
 const group=slug==='vamhaz-korut'?[1,5]:slug==='gozmozdony-utca'?[0,2,7]:[3,4,6];
 return `<div class="wrap uf-links">${design()}${link(href('renovation'),reno())}${slug==='vamhaz-korut'?link(url(siteDiaryGuide),str(siteDiaryGuide,0)):''}${link(url(group[0]===0?19:18),tx("Felújítás a kerületben","District case study"))}${group.map(service).join('')}</div>`;
}
const sample=(area,tier,panel=false)=>tier===null?
 `<p>${area} m² · ${estimateRenovation(renovationOptions[2][0],area,panel).map(cash).join(' – ')}<br>${panel?tx('A panelnél alkalmazott 25%-os csökkentéssel. ','Includes the 25% panel reduction. '):''}${tx('Bruttó példa alap kivitelre, anyaggal és munkadíjjal. A konyhabútor, a külső nyílászárók, a berendezés és az egyedi szerkezeti munkák külön tételek.','Gross example for standard work and materials. Kitchen cabinetry, replacement windows, furnishing and bespoke structural work are separate.')}</p><p>${source()}</p>`:
 `<p>${area} m² · ${packageNames(lang==='hu')[tier]}<br>${tx('Tervezési díj','Design fee')} ${cash(quotePrice(area,tier,false))}${tier===1?`<br>${tx('3D látványtervekkel összesen','Total with 3D renders')} ${cash(quotePrice(area,tier,true))}`:''}<br>${tx('A példa a stúdió sávos díjszabásával készült. A bútorok ára és a kivitelezés külön tétel.','Calculated using our sliding scale. Furniture purchases and construction are separate.')}</p>`;
function specialtyPage(i){
 const [,,g,a,tier]=specialties[i], [title,intro,h,p,h2,p2]=details(i);
 const room=guides[g][2], project=projects.find(x=>x.slug===room.split('/')[0]);
 const shot=project.gallery.find(x=>x.image===room)||project.gallery[0];
 const path=href('special:'+i), parent=href('services');
 const crumbs=[{href:href('home'),label:tx('Kezdőlap','Home')},{href:parent,label:tx('Szolgáltatások','Services')},{href:path,label:title}];
 const body=`<main id="tartalom" tabindex="-1">${PageHead({title,intro,crumbs,eyebrow:'Urban Flip Studio · Budapest'})}
 <div class="wrap uf-story"><div class="uf-text"><h2>${h}</h2><p>${p}</p><h2>${h2}</h2><p>${p2}</p>
 <h2>${tx('Költségpélda','Example budget')}</h2>${sample(a,tier,i===0)}
 <div class="uf-links">${link(href(tier===null?'renovation':'interior')+'#kalkulator',tx('Saját összeg kiszámítása','Calculate your budget'))}${i===4?link(href('valueEnhancement'),tx('Eladásra felkészítés','Sale preparation')):i===5?link(href('interior')+'#tervek',tx('Mintatervek','Sample plans')):design()}${link(url(g),str(g,0))}</div></div>
 <aside>${Picture(shot.image,{alt:t(shot.alt),eager:true,sizes:'(max-width:850px) 95vw, 40vw'})}${link(href('project:'+project.slug),guides[g][3]+' · '+tx('Előtte és utána','Before and after'))}${link(parent+'#szakteruletek',tx('További szolgáltatások','All services'))}</aside></div>${closing()}</main>`;
 return {key:'special:'+i,title:title+' | '+site.name,description:intro,ogImagePath:imgUrl(shot.image),body,jsonLd:[serviceLd(path,title,intro,shot.image),{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,j)=>({'@type':'ListItem',position:j+1,name:c.label,item:site.url+c.href}))}]};
}
export function serviceLd(path,name,description,image){
 return {'@context':'https://schema.org','@type':'Service',name,description,url:site.url+path,areaServed:{'@type':'City',name:'Budapest'},provider:{'@type':'ProfessionalService','@id':site.url+'/#business',name:site.name,url:site.url,telephone:site.phone,sameAs:[site.instagram]},...(image?{image:site.url+imgUrl(image)}:{})};
}
export const specialtyPages=()=>specialties.map((_,i)=>specialtyPage(i));
export const designLinks=()=>`<div class="wrap uf-links">${[2,5,7].map(service).join('')}${link(href('renovation'),reno())}</div>`;
import {team} from './data/site.mjs';
const projectLink=(slug,name)=>link(href('project:'+slug),name);
const personPath=id=>href('profile:'+id);
const priceTable=()=>table([tx('Méret','Area'),tx('Alap','Standard'),tx('Prémium','Premium')],[30,35,45,50,54,55,60,70,80,100].map(a=>[a+' m²',...bands.map(b=>b.map(x=>(x*a/1e6).toLocaleString(lang==='hu'?'hu-HU':'en-GB',{maximumFractionDigits:3})).join('–'))]));
const offerLd=()=>bands.map(([minPrice,maxPrice],i)=>({'@type':'Offer',name:i?tx('Prémium','Premium'):tx('Alap','Standard'),url:site.url+href('renovation')+'#kalkulator',priceSpecification:{'@type':'UnitPriceSpecification',minPrice,maxPrice,priceCurrency:'HUF',unitCode:'MTK',unitText:'m²',valueAddedTaxIncluded:true}}));
const quickAnswers=()=>[
 [tx('Ki tervezi és ki szervezi a felújítást?','Who handles design and construction in Budapest?'),tx('Az Urban Flip Studiónál Sugi tervezi a berendezést és a világítást, Martin szervezi a szakembereket és a műszaki egyeztetéseket. Budapesten a két szolgáltatás együtt és külön is kérhető.','At Urban Flip Studio, Sugi plans interiors and lighting. Martin coordinates contractors and technical work. You can commission both services together or separately in Budapest.'),'about'],
 [tx('Mennyibe kerül 50 m² felújítása?','What does renovating 50 m² cost?'),tx('Az Alap csomag kivitelezési sávja bruttó 14,5–16,5 millió Ft, a Prémiumé 25–32,5 millió Ft. A konyhabútor, a gépek, a nyílászárók cseréje, a tervezés, a bútorozás és a szerkezeti beavatkozás külön tétel.','Our gross construction estimates are HUF 14.5–16.5 million for Standard and HUF 25–32.5 million for Premium. Cabinets, appliances, replacement windows, design, furniture and structural changes are separate.'),'guide:0'],
 [tx('Kérhetek 3D tervet a kivitelezés előtt?','Can I see a 3D design before construction?'),tx('Igen. A méretezett bútorozási tervhez választható látványterv. A 3D opció árát a lakberendezési kalkulátorban külön láthatja.','Yes. You can add renders to the furniture plan. The interior design calculator lists the 3D fee separately.'),'special:5'],
 [tx('Hogyan szervezhető a felújítás külföldről?','Can I manage a Budapest renovation from abroad?'),tx('Angolul vagy magyarul egyeztetünk. Az első beszélgetésre alaprajzot, fényképeket és tervezett átadási időpontot kérünk. Még a rendelés előtt tisztázzuk, ki hagyhat jóvá anyagválasztást és többletköltséget.','We work in English or Hungarian. Start with a floor plan, photos and your preferred handover date. Before ordering, we agree who may approve materials and changes to the budget.'),'special:6'],
 [tx('Mitől lesz egy lakás költözhető?','Does a complete renovation include furnishing?'),tx('A Prémium ár a kivitelezésre vonatkozik. A berendezéshez külön kérhető beszerzés, szállítás és összeszerelés. A termékek vételárát a szolgáltatási díjon felül kell tervezni.','Premium covers construction. Procurement, delivery and assembly are available separately. Budget for the furniture purchases in addition to the service fee.'),'special:3']
];
function answers(){
 const items=quickAnswers();
 return `<section class="wrap uf-text" id="kerdesek"><h2>${tx('Gyakori kérdések a felújítás előtt','Before renovating in Budapest')}</h2>${items.map(([q,a,k])=>`<details style="padding-block:1rem;border-top:1px solid var(--line)"><summary style="cursor:pointer;font-weight:600">${q}</summary><p style="margin:1rem 0">${a}</p>${link(href(k),tx('Részletek','Details'))}</details>`).join('')}</section>`;
}
function report(){
 const csv=lang==='hu'?'/arak-budapest-2027.csv':'/budapest-costs-2027.csv';
 return `<h2>${tx('Mennyibe kerül a felújítás 2027-ben?','Urban Flip Studio 2027 budget report')}</h2>
 <p>${tx('A táblázatokban a saját budapesti bruttó irányárainkkal számolunk, anyaggal és munkadíjjal. A teljes felújításnál az alapterületet szorozzuk a választott csomag alsó és felső négyzetméterárával.','Budapest. These are our indicative gross budgets in millions of forints, including materials and labour. Multiply the floor area by each end of the selected rate range.')}<br>${tx('Alap','Standard')} · ${rateLabel(0)}<br>${tx('Prémium','Premium')} · ${rateLabel(1)}</p>
 <h3>${tx('Lakásfrissítés és részleges felújítás','Refresh and partial renovation')}</h3>
 ${table([tx('Munka','Scope'),tx('Bruttó irányár','Indicative gross price')],renovationOptions.slice(0,2).flat().map(o=>[lang==='hu'?o.label:o.en,o.price.map(n=>n.toLocaleString(lang==='hu'?'hu-HU':'en-GB')).join('–')+' Ft'+(o.unit==='area'?'/m²':'')]))}
 <p>${tx('Az egyszerű frissítés festéssel, kisebb faljavítással és egyszerű padlócserével számol. Az átfogó frissítéshez teljes felület-előkészítés, új burkolatok és beltéri ajtók is tartoznak. Átfogó frissítésnél a kalkulátor '+largeRefreshThreshold+' m² fölött fokozatosan alacsonyabb átlagos négyzetméterárat alkalmaz. A fürdő és a konyha ára átlagos méretű helyiségekre vonatkozik. A fürdő áthelyezése, a konyhabútor és a gépek külön tétel.','A light refresh includes painting, minor wall repairs and basic flooring. An extensive refresh adds full surface preparation, new finishes and internal doors. For extensive refreshes, the calculator gradually reduces the average rate above '+largeRefreshThreshold+' m². Bathroom and kitchen estimates cover typical-sized rooms. Relocating the bathroom, kitchen cabinetry and appliances are priced separately.')}</p>
 <h3>${tx('Teljes felújítás millió forintban, panelkedvezmény nélkül','Full renovation in millions of HUF, before panel adjustment')}</h3>
 ${priceTable()}<p><a download href="${csv}">${tx('Ártáblázat letöltése forintban (CSV)','Download costs in HUF (CSV)')}</a></p>
 <h2>${tx('Hogyan hasonlítsa össze a két csomagot?','What changes between packages?')}</h2>
 <p>${tx('Az Alap csomag a bontástól a gépészeti és villamos munkákon át a fürdőig, burkolásig, festésig és beltéri ajtókig számol. A Prémium magasabb kategóriájú burkolatokat, szanitereket és összetettebb világítást is feltételez. A tervezést, a szerkezeti munkákat, az ablakcserét, a konyhabútort, a gépeket és a berendezést mindkét esetben külön árazzuk.','Standard covers strip-out, plumbing, electrical work, bathroom, finishes, paint and internal doors. Premium allows for higher-spec finishes, sanitary fittings and more complex lighting. Both exclude design, structural work, replacement windows, cabinetry, appliances and furnishing.')}</p>
 <p>${tx('A költségtervhez a táblázat összegén felül érdemes tartalékot is félretenni.','These are studio estimates for planning. They do not represent a citywide survey or historical invoices. Contingency is excluded.')}</p>
 <h2>${tx('Új konyha és fürdő vagy teljes felújítás?','New kitchen and bathroom or a full renovation?')}</h2>
 <p>${tx('A Balázs Béla utcában a 60 m²-es lakás alaprajza maradt. Új konyhát és fürdőt építettünk, a többi helyiséget felfrissítettük és berendeztük. Az 55 m²-es Kökinél az ablakokat is cseréltük. A Vámház körúton az új acélgalériával 58 m²-ről 79 m²-re nőtt a lakótér.','We kept the layout of the 60 m² Balázs Béla utca flat, replaced the kitchen and bathroom and refreshed and furnished the other rooms. At the 55 m² Köki flat we also replaced the windows. The new steel mezzanine at Vámház körút increased the living space from 58 to 79 m².')}</p>
 ${table([tx('Munka és helyszín','Project and scope'),tx('Bruttó irányár','Gross estimate')],['balazs-bela-utca','gozmozdony-utca','vamhaz-korut'].map(key=>{
   const cost=guideCostData(key);
   return ['<strong>'+link(cost.detail,cost.name)+'</strong><br><span style="font-weight:400">'+cost.short+'</span>','<strong>'+cost.total+'</strong>'];
 }))}
 <div class="uf-links">${link(url(13),tx('55 m²-es panel részletesen','55 m² panel in detail'))}${link(url(1),tx('Tételes példa 50 m²-re','50 m² cost breakdown'))}${link(url(4),tx('Ütemezés','Timeline'))}</div>`;
}
function profile(id){
 const person=team[id],designer=id==='sugi',key='profile:'+id,path=personPath(id);
 const title=person.name+' · '+t(person.role);
 const crumbs=[{href:href('home'),label:site.name},{href:href('about'),label:tx('Rólunk','About')},{href:path,label:person.name}];
 const entity={'@context':'https://schema.org','@type':'ProfilePage',url:site.url+path,name:title,mainEntity:{'@type':'Person','@id':site.url+'/rolunk/'+id+'/#person',name:person.name,description:t(person.bio),jobTitle:t(person.role),worksFor:{'@type':'ProfessionalService','@id':site.url+'/#business',name:site.name}}};
 const [question,example,what,brief]=designer?
 [tx('Mi kerül először a tervre?','What goes into the first plan?'),tx('A Gőzmozdony utcában az ablak és az ágy közé került a kanapé. Az ágyat üvegfallal választottuk le, így napközben odáig is eljut a fény. Este a függöny ad takarást.','At Gőzmozdony utca the sofa sits between the windows and the bed. We used a glass partition to borrow daylight from the lounge and curtains for privacy at night.'),tx('Mit hozzon a tervezéshez?','Preparing for a design meeting'),tx('A megtartandó bútorok méretei mellett gondolja végig, hol dolgozik, hányan ülnek le vacsorázni és mit szeretne elrejteni szem elől. Ezekből indul ki a berendezési terv.','Bring the dimensions of furniture you want to keep. Think about where you work, how many people sit down for dinner and what needs to stay out of sight.')]
 :[tx('Miért kell együtt tervezni a munkákat?','Why coordinate the trades early?'),tx('A Vámház körúton a konyha fölé került a galéria. A tartószerkezet, a lépcső és a konyha helyigénye összefüggött. Ilyen helyzetben a szakembereknek ugyanazt a méretezett rajzot kell látniuk a gyártás előtt.','At Vámház körút the mezzanine sits over the kitchen. The structure, stairs and cabinets share limited space. Each trade needs the same measured drawing before fabrication.'),tx('Hogyan indul a felmérés?','Planning the first visit'),tx('A bejáráson érdemes végigvenni a megtartandó elemeket, a gépészeti kiállásokat és a szállítási útvonalat. Az ajánlatban így külön kezelhetők a szükséges és a választható tételek.','Walk through existing finishes, service points and delivery routes. The quote can then distinguish necessary work from optional improvements.')];
 return {key,title:title+' | '+site.name,description:t(person.bio),ogImage:site.defaultOgImage,jsonLd:[entity],body:`<main id="tartalom" tabindex="-1">${PageHead({title,intro:t(person.bio),crumbs,eyebrow:site.name})}<div class="wrap uf-story"><div class="uf-text"><h2>${question}</h2><p>${example}</p><h2>${what}</h2><p>${brief}</p><div class="uf-links">${designer?design():link(href('renovation'),reno())}${[...(designer?[2,7,16]:[0,4,11])].map(i=>link(url(i),str(i,0))).join('')}</div></div><aside>${Picture('site/rolunk',{eager:true,alt:tx('Sugi és Martin, az Urban Flip Studio alapítói','Sugi and Martin, founders of Urban Flip Studio')})}${projectLink(designer?'gozmozdony-utca':'vamhaz-korut',designer?'Gőzmozdony utca':'Vámház körút')}</aside></div>${closing()}</main>`};
}
