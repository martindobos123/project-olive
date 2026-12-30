import {largeRefreshThreshold,renovationOptions} from './assets/renovation-prices.mjs';
import {guides} from './data/guides.mjs';
import {lang,href} from './i18n.mjs';
import {site} from './data/site.mjs';
import {Picture,PageHead,ContactCTA,imgUrl,esc} from './components.mjs';
import {bands} from './assets/renovation.mjs';
const tx=(hu,en)=>lang==='hu'?hu:en;
const name=()=>tx('Tudástár','Guides');
const reno=()=>tx('Lakásfelújítás Budapesten','Apartment renovation in Budapest');
const str=(i,n)=>guides[i][4][n*2+(lang==='hu'?0:1)];
const url=i=>href('guide:'+i);
const photo=(i,eager=false)=>Picture(guides[i][2],{alt:guides[i][3]+' · '+tx('Urban Flip Studio, felújítás után','Urban Flip Studio, after renovation'),sizes:'(max-width: 760px) 100vw, 460px',eager});
const link=(to,label)=>`<a href="${to}">${esc(label)} →</a>`;
export const press=()=>`<div class="uf-bar"><div class="wrap"><a href="${url(12)}"><img src="https://www.lakaskultura.hu/wp-content/themes/lakaskultura/siteBuild/build/images/laku_logo.png" width="245" height="38" alt="Lakáskultúra" referrerpolicy="no-referrer"><span>${tx('A Vámház körúti lakás a Lakáskultúra 2027. márciusi számában lesz látható.','Our Vámház körút home is scheduled for the March 2027 issue of Lakáskultúra.')}</span><strong>${tx('A projekt története','Read the story')} →</strong></a></div></div>`;
export const guideLinks=()=>`<div class="wrap"><div class="uf-links">${link(href('renovation'),reno())}${link((lang==='hu'?'/lakasfelujitas-budapest/kalkulator/':href('renovation')+'#kalkulator'),tx('Felújítási kalkulátor','Renovation calculator'))}${link(url(0),tx('Felújítási árriport 2027','2027 renovation budgets'))}${link(href('guides'),tx('Tudástár és esettanulmányok','Guides and case studies'))}</div></div>`;
const source=()=>tx('Az Urban Flip Studio budapesti bruttó irányáraival számolunk. A költségfelosztás és a tartalék szemléltető példa. A pontos ajánlat helyszíni felmérés után készül.','Estimates use Urban Flip Studio’s indicative gross rates for Budapest. Cost allocations and contingencies are illustrative. A site survey is needed for a firm quote.');
const rateLabel=i=>bands[i].map(x=>x.toLocaleString(lang==='hu'?'hu-HU':'en-GB')).join('–')+' Ft/m²';
const table=(heads,rows)=>`<table><thead><tr>${heads.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
const cash=v=>v.toLocaleString(lang==='hu'?'hu-HU':'en-GB')+' Ft';
function extra(i){
 if(i===18)return '<p>'+link(href('project:balazs-bela-utca'),'Balázs Béla utca · '+tx('Képek és alaprajz','Photos and floor plan'))+'</p>';

 if(i===13)return sample(55,null);
 if(i===15)return '<p>'+source()+'</p>';
 if(i===16){const fee=quotePrice(54,2,true);return table([tx('Tétel','Item'),tx('Összeg','Cost')],[[tx('Kulcsrakész csomag 3D-vel','Turnkey with 3D'),cash(fee)],[tx('Bútorok és kiegészítők','Furniture and accessories'),cash(3000000)],[tx('Összesen','Total'),cash(fee+3000000)]]);}
 if(i===12)return '<h2>'+tx('Hogyan lett két hálószoba?','Where did the second bedroom go?')+'</h2><p>'+tx('Az egyik háló az alsó szinten maradt. A másikat a konyha fölé emeltük, zárható üvegfallal. A csigalépcső helyét úgy választottuk meg, hogy a konyhából az étkezőhöz vezető út szabad maradjon. A két szint használatát a projekt alaprajzain lehet összevetni.','One bedroom stayed downstairs. The second sits above the kitchen behind a closable glass partition. The spiral stair leaves the route to the dining table clear. Compare both levels on the project plans.')+'</p>';

 if(i===0)return report();
 if(i===1)return table([tx('Munkarész','Work'),tx('Bruttó példa','Gross example')],[
 [tx('Bontás és elszállítás','Strip-out and disposal'),950000],[tx('Villamos hálózat','Electrical work'),1950000],[tx('Víz, fűtés, szerelés','Plumbing and heating'),2750000],[tx('Falak, aljzat, javítások','Walls and floor preparation'),1550000],[tx('Fürdő, szaniterek, vízszigetelés','Bathroom fittings and waterproofing'),1850000],[tx('Burkolatok és padló','Tiling and flooring'),2650000],[tx('Glettelés és festés','Skimming and painting'),1850000],[tx('Beltéri ajtók','Internal doors'),950000],[tx('Takarítás és anyagmozgatás','Cleaning and handling'),500000],[tx('Kivitelezés összesen','Works total'),15000000]].map(([k,v])=>[k,cash(v)]))+`<p>${source()}</p>`;
 if(i===2)return table([tx('Számítás','Calculation'),tx('Díj','Fee')],[['35 × 19 190 Ft',cash(671650)],['19 × 15 990 Ft',cash(303810)],['3D · 54 × 5 500 Ft',cash(297000)],[tx('Összesen','Total'),cash(1272460)]]);
 return '';
}
function calc(){
 if(lang==='hu')return `<div class="wrap" id="kalkulator"><a class="btn btn--solid" href="/lakasfelujitas-budapest/kalkulator/">Lakásfelújítási kalkulátor →</a></div>`;
 return `<section class="uf-cost" id="kalkulator"><div class="wrap"><span class="eyebrow">Budapest · 2026</span><h2>${tx('Lakásfelújítási kalkulátor','Renovation budget calculator')}</h2>
 <p>${tx('A kivitelezés anyaggal és munkadíjjal értendő. Alap kivitelben bontással, gépészettel, villanyszereléssel, fürdővel, burkolással, festéssel és beltéri ajtókkal számolunk. A Prémium csomag igényesebb burkolatokat, gipszkartonozást és világítást is feltételez.','The estimate includes labour and materials for strip-out, services, wiring, bathroom, finishes, paint and internal doors. The Complete package allows for higher-spec finishes, plasterboard and lighting.')}</p>
 <form id="reno-budget"><div class="uf-fields">
 <label>${tx('Alapterület (10–250 m²)','Area (10–250 m²)')}<input type="number" min="10" max="250" name="area" value="50" required></label>
 <label>${tx('Kivitel','Finish')}<select name="finish"><option value="0">${tx('Alap','Standard')}</option><option value="1">${tx('Prémium','Premium')}</option></select></label>
 <label>${tx('Egyéb tételek összesen (Ft)','Additional costs (HUF)')}<input name="extra" type="number" min="0" max="500000000" value="0" required></label>
 <label>${tx('Tartalék (0–30%)','Contingency (0–30%)')}<input type="number" name="reserve" min="0" max="30" value="10" required></label>
 <button type="reset" class="btn">${tx('Alaphelyzet','Reset')}</button></div>
 <div class="uf-sum" aria-live="polite">${tx('Kivitelezés','Works')}<output name="works"></output>${tx('Tartalék az egyéb tételekkel együtt számolva','Contingency on works and extras')}<output name="buffer"></output>${tx('Teljes becsült keret','Estimated total')}<output name="total"></output></div></form>
 <p data-error hidden>${tx('Adjon meg érvényes értékeket a megadott határokon belül.','Enter valid numbers within the indicated limits.')}</p>
 <p>${tx('Alap','Standard')} ${rateLabel(0)} · ${tx('Prémium','Premium')} ${rateLabel(1)}.</p><p>${tx('Az ablakcsere, konyhabútor, gépek, berendezés, tervezés és szerkezeti átalakítás külön tétel. Írja be ezek együttes keretét az „Egyéb tételek” mezőbe.','Windows, kitchen units, appliances, furniture, design and structural alterations are separate. Put the combined allowance under additional costs.')}</p>
 <p>${source()}</p><a class="btn btn--solid" href="${href('contact')}">${tx('Helyszíni felmérést kérek','Request a site visit')}</a></div></section>`;
}
const closing=()=>ContactCTA({title:tx('Milyen lakást szeretne átalakítani?','What would you like to change?'),text:tx('Írja meg a kerületet, az alapterületet és a tervezett kezdést. A helyszíni felmérés után tételes ajánlatot készítünk.','Tell us the district, floor area and preferred start. We prepare an itemised quote after a site survey.')});
function page(key,title,description,content,i){
 const article=i!==undefined, path=href(key);
 const crumbs=[{href:href('home'),label:tx('Kezdőlap','Home')},...(article?[{href:href('guides'),label:name()}]:[]),{href:path,label:title}];
 const entity={'@context':'https://schema.org','@type':article?'Article':key==='guides'?'CollectionPage':'Service',name:title,url:site.url+path,description,inLanguage:lang};
 if(article)Object.assign(entity,{headline:title,datePublished:'2026-12-17',author:{'@type':'Organization',name:site.name,url:site.url},image:site.url+imgUrl(guides[i][2])});
 if(key==='renovation')Object.assign(entity,{offers:offerLd(),provider:{'@id':site.url+'/#business',name:site.name,'@type':'ProfessionalService'},areaServed:'Budapest'});
 const trail={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,j)=>({'@type':'ListItem',position:j+1,name:c.label,item:site.url+c.href}))};
 return {key,title:title+' | '+site.name,description,ogImage:site.defaultOgImage,...(article?{ogImagePath:imgUrl(guides[i][2]),article:true}:{}),jsonLd:[entity,trail],body:`<main id="tartalom" tabindex="-1">${PageHead({title,intro:description,crumbs,eyebrow:article?'Urban Flip Studio · 2026. 12. 17.':'Urban Flip Studio'})}${i===0&&lang==='hu'?'<div class="wrap"><a class="btn btn--solid" href="/lakasfelujitas-budapest/kalkulator/">Kiszámolom a felújítás költségét →</a></div>':''}${content}${closing()}</main>`};
}
function article(i){
 const g=guides[i], related=[1,0,10,11,3,7,12,5,1,4,2,3,6,5,7,0,2,11,12,13][i];
 const to=i===2?href('interior')+'#kalkulator':i===8?href('valueEnhancement'):(lang==='hu'?'/lakasfelujitas-budapest/kalkulator/':href('renovation')+'#kalkulator');
 const label=i===2?tx('Lakberendezési kalkulátor','Interior design calculator'):i===8?tx('Eladásra felkészítés','Sale preparation'):tx('Felújítási kalkulátor','Renovation calculator');
 return page('guide:'+i,str(i,0),str(i,1),`<article class="wrap uf-story"><div class="uf-text">${[2,4,6].map(n=>`<h2>${str(i,n)}</h2><p>${str(i,n+1)}</p>${n===2?extra(i):''}`).join('')}<div class="uf-links">${link(to,label)}${[2,7,10,14,16].includes(i)?link(personPath('sugi'),tx('Lakberendezés · Sugi','Design · Sugi')):link(personPath('martin'),tx('Kivitelezés · Martin','Construction · Martin'))}${link(url(related),str(related,0))}${service([3,4,5,3,6,0,1,2,4,6,3,0,1,0,2,4,3,7,1,0][i])}${i===2?'':design()}${link(href('guides'),name())}</div></div>
 <aside>${photo(i,true)}${link(href('project:'+g[2].split('/')[0]),g[3]+' · '+tx('Előtte és utána','Before and after'))}${i===12?link('https://www.lakaskultura.hu/','Lakáskultúra'):''}</aside></article>`,i);
}
export function guidePages(){
 const hub=page('guides',tx('Felújítási és lakberendezési tudástár','Budapest renovation and design guides'),tx('Költségvetések, alaprajzi döntések és kivitelezési példák budapesti lakásokból.','Budgets, layout decisions and practical examples from Budapest apartments.'),guideLinks()+`<div class="wrap uf-cards">${guides.map((g,i)=>`<a href="${url(i)}">${photo(i,i===0)}<span class="eyebrow">${i===12?tx('Sajtó','Press'):g[3]}</span><h2>${str(i,0)}</h2><p>${str(i,1)}</p></a>`).join('')}</div>`);
 const work=page('renovation',reno(),tx('A felméréstől a kulcsátadásig vállaljuk a budapesti lakások teljes felújítását. A tervezést, a szakemberek munkáját és igény szerint a berendezést is összehangoljuk.','We manage full apartment renovations across Budapest from survey to handover, coordinating design, trades and optional furnishing.'),`<div class="wrap uf-links">${link(lang==='hu'?'/lakasfelujitas-budapest/kalkulator/':'#kalkulator',tx('Költségbecslés','Estimate costs'))}${link(href('contact'),tx('Ajánlatot kérek','Request a quote'))}</div>
 <div class="wrap uf-story"><div class="uf-text"><h2>${tx('Mit tartana meg a lakásból?','What would you keep?')}</h2><p>${tx('A bejáráson sorra vesszük a megtartandó ablakokat, padlókat és bútorokat. A berendezési tervből indulunk ki, így már a bontás előtt látszik, hol lesz szükség új vezetékre, világításra vagy tárolóra.','We identify windows, floors and furniture worth keeping. Planning the furniture first helps locate services, lighting and storage before strip-out.')}</p><h2>${tx('Mi kerül az ajánlatba?','What goes into the quote?')}</h2><p>${tx('A közösen kiválasztott munkákat tételesen rögzítjük. A Gőzmozdony utcában például új konyhát, fürdőt és külön WC-t alakítottunk ki. A Vámház körúton egyedi acélgaléria is készült. Az ilyen szerkezeti munka külön felmérést és árazást igényel.','We itemise the agreed scope. Gőzmozdony utca needed a kitchen, bathroom and separate WC. At Vámház körút the brief included a steel mezzanine. Structural work like this needs a separate survey and price.')}</p>
 <div class="uf-links">${link(url(1),str(1,0))}${link(url(4),str(4,0))}${link(href('interior'),tx('Lakberendezési csomagok','Interior design packages'))}</div></div><aside>${photo(12,true)}${link(href('project:vamhaz-korut'),'Vámház körút · Project Olive')}</aside></div>${calc()}${answers()}${directory()}${guideLinks()}`);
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
 return `<div class="wrap uf-links">${design()}${link(href('renovation'),reno())}${link(url(group[0]===0?19:18),tx("Felújítás a kerületben","District case study"))}${group.map(service).join('')}</div>`;
}
const sample=(area,tier)=>tier===null?
 `<p>${area} m² · ${bands[0].map(rate=>cash(rate*area)).join(' – ')}<br>${tx('Bruttó példa alap kivitelre, anyaggal és munkadíjjal. A konyhabútor, a külső nyílászárók, a berendezés és az egyedi szerkezeti munkák külön tételek.','Gross example for standard work and materials. Kitchen cabinetry, replacement windows, furnishing and bespoke structural work are separate.')}</p><p>${source()}</p>`:
 `<p>${area} m² · ${packageNames(lang==='hu')[tier]}<br>${tx('Tervezési díj','Design fee')} ${cash(quotePrice(area,tier,false))}${tier===1?`<br>${tx('3D látványtervekkel összesen','Total with 3D renders')} ${cash(quotePrice(area,tier,true))}`:''}<br>${tx('A példa a stúdió sávos díjszabásával készült. A bútorok ára és a kivitelezés külön tétel.','Calculated using our sliding scale. Furniture purchases and construction are separate.')}</p>`;
function specialtyPage(i){
 const [,,g,a,tier]=specialties[i], [title,intro,h,p,h2,p2]=details(i);
 const room=guides[g][2], project=projects.find(x=>x.slug===room.split('/')[0]);
 const shot=project.gallery.find(x=>x.image===room)||project.gallery[0];
 const path=href('special:'+i), parent=href('services');
 const crumbs=[{href:href('home'),label:tx('Kezdőlap','Home')},{href:parent,label:tx('Szolgáltatások','Services')},{href:path,label:title}];
 const body=`<main id="tartalom" tabindex="-1">${PageHead({title,intro,crumbs,eyebrow:'Urban Flip Studio · Budapest'})}
 <div class="wrap uf-story"><div class="uf-text"><h2>${h}</h2><p>${p}</p><h2>${h2}</h2><p>${p2}</p>
 <h2>${tx('Költségpélda','Example budget')}</h2>${sample(a,tier)}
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
 [tx('Kérhetek 3D tervet a kivitelezés előtt?','Can I see a 3D design before construction?'),tx('Igen. A méretezett bútorozási tervhez választható látványterv. Egy 54 m²-es lakásnál a Teljes lakberendezés alapdíja 975 460 Ft, a 3D opció további 297 000 Ft.','Yes. You can add renders to the furniture plan. For 54 m², Complete interior design costs HUF 975,460 plus HUF 297,000 for the optional 3D views.'),'special:5'],
 [tx('Hogyan szervezhető a felújítás külföldről?','Can I manage a Budapest renovation from abroad?'),tx('Angolul vagy magyarul egyeztetünk. Az első beszélgetésre alaprajzot, fényképeket és tervezett átadási időpontot kérünk. Még a rendelés előtt tisztázzuk, ki hagyhat jóvá anyagválasztást és többletköltséget.','We work in English or Hungarian. Start with a floor plan, photos and your preferred handover date. Before ordering, we agree who may approve materials and changes to the budget.'),'special:6'],
 [tx('Mitől lesz egy lakás költözhető?','Does a complete renovation include furnishing?'),tx('A Prémium ár a kivitelezésre vonatkozik. A berendezéshez külön kérhető beszerzés, szállítás és összeszerelés. A termékek vételárát a szolgáltatási díjon felül kell tervezni.','Premium covers construction. Procurement, delivery and assembly are available separately. Budget for the furniture purchases in addition to the service fee.'),'special:3']
];
function answers(){
 const items=quickAnswers();
 return `<section class="wrap uf-text" id="kerdesek"><h2>${tx('Gyakori kérdések a felújítás előtt','Before renovating in Budapest')}</h2>${items.map(([q,a,k])=>`<details style="padding-block:1rem;border-top:1px solid var(--line)"><summary style="cursor:pointer;font-weight:600">${q}</summary><p style="margin:1rem 0">${a}</p>${link(href(k),tx('Részletek','Details'))}</details>`).join('')}</section>`;
}
function report(){
 const csv=lang==='hu'?'/arak-budapest-2027.csv':'/budapest-costs-2027.csv';
 return `<h2>${tx('Az Urban Flip Studio 2027-es tervezési árriportja','Urban Flip Studio 2027 budget report')}</h2>
 <p>${tx('Budapest. A táblázat a stúdió saját bruttó tervezési irányárait mutatja millió forintban, anyaggal és munkadíjjal. A számításhoz az alapterületet szorozzuk a csomag alsó és felső négyzetméterárával.','Budapest. These are our indicative gross budgets in millions of forints, including materials and labour. Multiply the floor area by each end of the selected rate range.')}<br>${tx('Alap','Standard')} · ${rateLabel(0)}<br>${tx('Prémium','Premium')} · ${rateLabel(1)}</p>
 <h3>${tx('Lakásfrissítés és részleges felújítás','Refresh and partial renovation')}</h3>
 ${table([tx('Munka','Scope'),tx('Bruttó irányár','Indicative gross price')],renovationOptions.slice(0,2).flat().map(o=>[lang==='hu'?o.label:o.en,o.price.map(n=>n.toLocaleString(lang==='hu'?'hu-HU':'en-GB')).join('–')+' Ft'+(o.unit==='area'?'/m²':'')]))}
 <p>${tx('Az egyszerű frissítés festéssel, kisebb faljavítással és egyszerű padlócserével számol. Az átfogó frissítéshez teljes felület-előkészítés, új burkolatok és beltéri ajtók is tartoznak. Átfogó frissítésnél a kalkulátor '+largeRefreshThreshold+' m² fölött fokozatosan alacsonyabb átlagos négyzetméterárat alkalmaz. A fürdő és a konyha ára átlagos méretű helyiségekre vonatkozik. A fürdő áthelyezése, a konyhabútor és a gépek külön tétel.','A light refresh includes painting, minor wall repairs and basic flooring. An extensive refresh adds full surface preparation, new finishes and internal doors. For extensive refreshes, the calculator gradually reduces the average rate above '+largeRefreshThreshold+' m². Bathroom and kitchen estimates cover typical-sized rooms. Relocating the bathroom, kitchen cabinetry and appliances are priced separately.')}</p>
 <h3>${tx('Teljes felújítás alapterület szerint','Full renovation by floor area')}</h3>
 ${priceTable()}<p><a download href="${csv}">${tx('Ártáblázat letöltése forintban (CSV)','Download costs in HUF (CSV)')}</a></p>
 <h2>${tx('Hogyan hasonlítsa össze a két csomagot?','What changes between packages?')}</h2>
 <p>${tx('Az Alap csomag a bontástól a gépészeti és villamos munkákon át a fürdőig, burkolásig, festésig és beltéri ajtókig számol. A Prémium magasabb kategóriájú burkolatokat, szanitereket és összetettebb világítást is feltételez. A tervezést, a szerkezeti munkákat, az ablakcserét, a konyhabútort, a gépeket és a berendezést mindkét esetben külön árazzuk.','Standard covers strip-out, plumbing, electrical work, bathroom, finishes, paint and internal doors. Premium allows for higher-spec finishes, sanitary fittings and more complex lighting. Both exclude design, structural work, replacement windows, cabinetry, appliances and furnishing.')}</p>
 <p>${tx('A számok a stúdió ajánlatkérés előtti becslései. Piaci átlag vagy lezárt projektek számlái helyett az aktuális díjsávokkal számoltunk. A táblázat nem tartalmaz tartalékot.','These are studio estimates for planning. They do not represent a citywide survey or historical invoices. Contingency is excluded.')}</p>
 <h2>${tx('Panel vagy nagypolgári lakás?','Panel flat or period apartment?')}</h2>
 <p>${tx('A Gőzmozdony utcai panelnél a konyha csatlakozásait és a fürdő melletti külön WC-t érdemes megnézni. A Vámház körúton az acélgaléria és a lépcső önálló szerkezeti feladat volt. Ha azonos a két lakás mérete, az ilyen munkák akkor is különbséget okoznak.','At Gőzmozdony utca, compare the kitchen connections and separate WC. At Vámház körút, the steel mezzanine and stairs were a separate structural project. Those differences matter even for flats of equal area.')}</p>
 <div class="uf-links">${projectLink('gozmozdony-utca','Gőzmozdony utca')}${projectLink('vamhaz-korut','Vámház körút')}${link(url(1),tx('Tételes példa 50 m²-re','50 m² cost breakdown'))}${link(url(4),tx('Ütemezés','Timeline'))}</div>`;
}
function profile(id){
 const person=team[id],designer=id==='sugi',key='profile:'+id,path=personPath(id);
 const title=person.name+' · '+t(person.role);
 const crumbs=[{href:href('home'),label:site.name},{href:href('about'),label:tx('Rólunk','About')},{href:path,label:person.name}];
 const entity={'@context':'https://schema.org','@type':'ProfilePage',url:site.url+path,name:title,mainEntity:{'@type':'Person','@id':site.url+'/rolunk/'+id+'/#person',name:person.name,description:t(person.bio),jobTitle:t(person.role),worksFor:{'@type':'ProfessionalService','@id':site.url+'/#business',name:site.name}}};
 const [question,example,what,brief]=designer?
 [tx('Mi kerül először a tervre?','What goes into the first plan?'),tx('A Gőzmozdony utcai lakásban a háló elválasztását egy tükrös gardrób oldja meg. A nappali felől a bútor hátát is látni lehet, ezért a felületét a kanapéval és a padlóval együtt érdemes kiválasztani.','At Gőzmozdony utca a mirrored wardrobe separates the bed from the lounge. The rear of the unit is visible from the sofa, so its finish needs to work with the upholstery and the floor.'),tx('Mit hozzon a tervezéshez?','Preparing for a design meeting'),tx('A megtartandó bútorok méretei mellett gondolja végig, hol dolgozik, hányan ülnek le vacsorázni és mit szeretne elrejteni szem elől. Ezekből indul ki a berendezési terv.','Bring the dimensions of furniture you want to keep. Think about where you work, how many people sit down for dinner and what needs to stay out of sight.')]
 :[tx('Miért kell együtt tervezni a munkákat?','Why coordinate the trades early?'),tx('A Vámház körúton a konyha fölé került a galéria. A tartószerkezet, a lépcső és a konyha helyigénye összefüggött. Ilyen helyzetben a szakembereknek ugyanazt a méretezett rajzot kell látniuk a gyártás előtt.','At Vámház körút the mezzanine sits over the kitchen. The structure, stairs and cabinets share limited space. Each trade needs the same measured drawing before fabrication.'),tx('Hogyan indul a felmérés?','Planning the first visit'),tx('A bejáráson érdemes végigvenni a megtartandó elemeket, a gépészeti kiállásokat és a szállítási útvonalat. Az ajánlatban így külön kezelhetők a szükséges és a választható tételek.','Walk through existing finishes, service points and delivery routes. The quote can then distinguish necessary work from optional improvements.')];
 return {key,title:title+' | '+site.name,description:t(person.bio),ogImage:site.defaultOgImage,jsonLd:[entity],body:`<main id="tartalom" tabindex="-1">${PageHead({title,intro:t(person.bio),crumbs,eyebrow:site.name})}<div class="wrap uf-story"><div class="uf-text"><h2>${question}</h2><p>${example}</p><h2>${what}</h2><p>${brief}</p><div class="uf-links">${designer?design():link(href('renovation'),reno())}${[...(designer?[2,7,16]:[0,4,11])].map(i=>link(url(i),str(i,0))).join('')}</div></div><aside>${Picture('site/rolunk',{eager:true,alt:tx('Sugi és Martin, az Urban Flip Studio alapítói','Sugi and Martin, founders of Urban Flip Studio')})}${projectLink(designer?'gozmozdony-utca':'vamhaz-korut',designer?'Gőzmozdony utca':'Vámház körút')}</aside></div>${closing()}</main>`};
}
