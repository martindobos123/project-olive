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
export const guideLinks=()=>`<div class="wrap"><div class="uf-links">${link(href('renovation'),reno())}${link(href('renovation')+'#kalkulator',tx('Felújítási kalkulátor','Renovation calculator'))}${link(href('guides'),tx('Tudástár és esettanulmányok','Guides and case studies'))}</div></div>`;
const source=()=>tx('A példák alapja a METE Építő 2026-os budapesti bruttó ársávja. A tartalék és a tételek felosztása saját szemléltető számítás. A becslés nem árajánlat.','The examples use METE Építő’s published 2026 gross Budapest ranges. The contingency and cost allocations are illustrative. This is not a quotation.')+' '+link('https://mete.hu/budapest-lakasfelujitas-kivitelezes-arak/',tx('Árforrás','Pricing source'));
const table=(heads,rows)=>`<table><thead><tr>${heads.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
const cash=v=>v.toLocaleString(lang==='hu'?'hu-HU':'en-GB')+' Ft';
function extra(i){
 if(i===0)return table([tx('Alapterület','Area'),tx('Alap kivitel','Standard')],[35,50,60,80].map(a=>[a+' m²',bands[0].map(x=>cash(x*a)).join(' – ')]))+`<p>${source()}</p>`;
 if(i===1)return table([tx('Munkarész','Work'),tx('Bruttó példa','Gross example')],[
 [tx('Bontás és elszállítás','Strip-out and disposal'),950000],[tx('Villamos hálózat','Electrical work'),1750000],[tx('Víz, fűtés, szerelés','Plumbing and heating'),2450000],[tx('Falak, aljzat, javítások','Walls and floor preparation'),1550000],[tx('Fürdő, szaniterek, vízszigetelés','Bathroom fittings and waterproofing'),1850000],[tx('Burkolatok és padló','Tiling and flooring'),2350000],[tx('Glettelés és festés','Skimming and painting'),1650000],[tx('Beltéri ajtók','Internal doors'),950000],[tx('Takarítás és anyagmozgatás','Cleaning and handling'),500000],[tx('Kivitelezés összesen','Works total'),14000000]].map(([k,v])=>[k,cash(v)]))+`<p>${source()}</p>`;
 if(i===2)return table([tx('Számítás','Calculation'),tx('Díj','Fee')],[['35 × 19 190 Ft',cash(671650)],['19 × 15 990 Ft',cash(303810)],['3D · 54 × 5 500 Ft',cash(297000)],[tx('Összesen','Total'),cash(1272460)]]);
 return '';
}
function calc(){
 return `<section class="uf-cost" id="kalkulator"><div class="wrap"><span class="eyebrow">Budapest · 2026</span><h2>${tx('Lakásfelújítási kalkulátor','Renovation budget calculator')}</h2>
 <p>${tx('A kivitelezés anyaggal és munkadíjjal értendő. Alap kivitelben bontással, gépészettel, villanyszereléssel, fürdővel, burkolással, festéssel és beltéri ajtókkal számolunk. Az emelt szint igényesebb burkolatokat, gipszkartonozást és világítást is feltételez.','The estimate includes labour and materials for strip-out, services, wiring, bathroom, finishes, paint and internal doors. The upgraded example allows for higher-spec finishes, plasterboard and lighting.')}</p>
 <form id="reno-budget"><div class="uf-fields">
 <label>${tx('Alapterület (10–250 m²)','Area (10–250 m²)')}<input type="number" min="10" max="250" name="area" value="50" required></label>
 <label>${tx('Kivitel','Finish')}<select name="finish"><option value="0">${tx('Alap','Standard')}</option><option value="1">${tx('Emelt','Upgraded')}</option></select></label>
 <label>${tx('Egyéb tételek összesen (Ft)','Additional costs (HUF)')}<input name="extra" type="number" min="0" max="500000000" value="0" required></label>
 <label>${tx('Tartalék (0–30%)','Contingency (0–30%)')}<input type="number" name="reserve" min="0" max="30" value="10" required></label>
 <button type="reset" class="btn">${tx('Alaphelyzet','Reset')}</button></div>
 <div class="uf-sum" aria-live="polite">${tx('Kivitelezés','Works')}<output name="works"></output>${tx('Tartalék az egyéb tételekkel együtt számolva','Contingency on works and extras')}<output name="buffer"></output>${tx('Teljes becsült keret','Estimated total')}<output name="total"></output></div></form>
 <p data-error hidden>${tx('Adjon meg érvényes értékeket a megadott határokon belül.','Enter valid numbers within the indicated limits.')}</p>
 <p>${tx('Alap','Standard')} 260 000–290 000 Ft/m² · ${tx('Emelt','Upgraded')} 410 000–450 000 Ft/m².</p><p>${tx('Az ablakcsere, konyhabútor, gépek, berendezés, tervezés és szerkezeti átalakítás külön tétel. Írja be ezek együttes keretét az „Egyéb tételek” mezőbe.','Windows, kitchen units, appliances, furniture, design and structural alterations are separate. Put the combined allowance under additional costs.')}</p>
 <p>${source()}</p><a class="btn btn--solid" href="${href('contact')}">${tx('Helyszíni felmérést kérek','Request a site visit')}</a></div></section>`;
}
const closing=()=>ContactCTA({title:tx('Milyen lakást szeretne átalakítani?','What would you like to change?'),text:tx('Írja meg a kerületet, az alapterületet és a tervezett kezdést. A helyszíni felmérés után tételes ajánlatot készítünk.','Tell us the district, floor area and preferred start. We prepare an itemised quote after a site survey.')});
function page(key,title,description,content,i){
 const article=i!==undefined, path=href(key);
 const crumbs=[{href:href('home'),label:tx('Kezdőlap','Home')},...(article?[{href:href('guides'),label:name()}]:[]),{href:path,label:title}];
 const entity={'@context':'https://schema.org','@type':article?'Article':key==='guides'?'CollectionPage':'Service',name:title,url:site.url+path,description,inLanguage:lang};
 if(article)Object.assign(entity,{headline:title,datePublished:'2026-12-17',author:{'@type':'Organization',name:site.name,url:site.url},image:site.url+imgUrl(guides[i][2])});
 if(key==='renovation')Object.assign(entity,{provider:{'@id':site.url+'/#business',name:site.name,'@type':'ProfessionalService'},areaServed:'Budapest'});
 const trail={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,j)=>({'@type':'ListItem',position:j+1,name:c.label,item:site.url+c.href}))};
 return {key,title:title+' | '+site.name,description,ogImage:site.defaultOgImage,jsonLd:[entity,trail],body:`<main id="tartalom" tabindex="-1">${PageHead({title,intro:description,crumbs,eyebrow:article?'Urban Flip Studio · 2026. 12. 17.':'Urban Flip Studio'})}${content}${closing()}</main>`};
}
function article(i){
 const g=guides[i], related=[1,0,10,11,3,7,12,5,1,4,2,3,6][i];
 const to=i===2?href('interior')+'#kalkulator':i===8?href('valueEnhancement'):href('renovation')+'#kalkulator';
 const label=i===2?tx('Lakberendezési kalkulátor','Interior design calculator'):i===8?tx('Eladásra felkészítés','Sale preparation'):tx('Felújítási kalkulátor','Renovation calculator');
 return page('guide:'+i,str(i,0),str(i,1),`<article class="wrap uf-story"><div class="uf-text">${[2,4,6].map(n=>`<h2>${str(i,n)}</h2><p>${str(i,n+1)}</p>${n===2?extra(i):''}`).join('')}<div class="uf-links">${link(to,label)}${link(url(related),str(related,0))}${link(href('guides'),name())}</div></div>
 <aside>${photo(i,true)}${link(href('project:'+g[2].split('/')[0]),g[3]+' · '+tx('Előtte és utána','Before and after'))}${i===12?link('https://www.lakaskultura.hu/','Lakáskultúra'):''}</aside></article>`,i);
}
export function guidePages(){
 const hub=page('guides',tx('Felújítási és lakberendezési tudástár','Budapest renovation and design guides'),tx('Költségvetések, alaprajzi döntések és kivitelezési példák budapesti lakásokból.','Budgets, layout decisions and practical examples from Budapest apartments.'),guideLinks()+`<div class="wrap uf-cards">${guides.map((g,i)=>`<a href="${url(i)}">${photo(i,i===0)}<span class="eyebrow">${i===12?tx('Sajtó','Press'):g[3]}</span><h2>${str(i,0)}</h2><p>${str(i,1)}</p></a>`).join('')}</div>`);
 const work=page('renovation',reno(),tx('A felméréstől a kulcsátadásig vállaljuk a budapesti lakások teljes felújítását. A tervezést, a szakemberek munkáját és igény szerint a berendezést is összehangoljuk.','We manage full apartment renovations across Budapest from survey to handover, coordinating design, trades and optional furnishing.'),`<div class="wrap uf-links">${link('#kalkulator',tx('Költségbecslés','Estimate costs'))}${link(href('contact'),tx('Ajánlatot kérek','Request a quote'))}</div>
 <div class="wrap uf-story"><div class="uf-text"><h2>${tx('Mit tartana meg a lakásból?','What would you keep?')}</h2><p>${tx('A bejáráson sorra vesszük a megtartandó ablakokat, padlókat és bútorokat. A berendezési tervből indulunk ki, így már a bontás előtt látszik, hol lesz szükség új vezetékre, világításra vagy tárolóra.','We identify windows, floors and furniture worth keeping. Planning the furniture first helps locate services, lighting and storage before strip-out.')}</p><h2>${tx('Mi kerül az ajánlatba?','What goes into the quote?')}</h2><p>${tx('A közösen kiválasztott munkákat tételesen rögzítjük. A Gőzmozdony utcában például új konyhát, fürdőt és külön WC-t alakítottunk ki. A Vámház körúton egyedi acélgaléria is készült. Az ilyen szerkezeti munka külön felmérést és árazást igényel.','We itemise the agreed scope. Gőzmozdony utca needed a kitchen, bathroom and separate WC. At Vámház körút the brief included a steel mezzanine. Structural work like this needs a separate survey and price.')}</p>
 <div class="uf-links">${link(url(1),str(1,0))}${link(url(4),str(4,0))}${link(href('interior'),tx('Lakberendezési csomagok','Interior design packages'))}</div></div><aside>${photo(12,true)}${link(href('project:vamhaz-korut'),'Vámház körút · Project Olive')}</aside></div>${calc()}${guideLinks()}`);
 return [hub,work,...guides.map((_,i)=>article(i))];
}
