import {lang,href} from './i18n.mjs';
import {Picture,BeforeAfterSlider,Breadcrumb} from './components.mjs';
import {projects} from './data/projects.mjs';
import {quickCalculator} from './campaign-pages.mjs';

const tr=(hu,en)=>lang==='hu'?hu:en;
const photo=(key,alt,wide=false)=>Picture('vamhaz-korut/gallery/'+key,{alt,eager:wide,sizes:wide?'(min-width:1200px) 600px, 95vw':'(min-width:900px) 480px, 90vw'});
const slider=(slug,index,room,eager=false)=>{
 const pair=projects.find(p=>p.slug===slug).beforeAfter[index];
 return BeforeAfterSlider({...pair,room,note:null},{eager,sizes:'(min-width:1150px) 630px, (min-width:900px) 52vw, 94vw'});
};
const plan=(key,label)=>`<figure class="id-walk__figure"><a href="/images/plans/v15/${key}.webp" target="_blank" rel="noopener" aria-label="${label} · ${tr('Nagyítás új lapon','Enlarge in a new tab')}"><img loading="lazy" decoding="async" src="/images/plans/v15/${key}.webp" alt="${label}"></a><figcaption>${label} ↗</figcaption></figure>`;
const finished=(key,label)=>`<figure class="rv-result">${photo(key,label)}<figcaption>${label}</figcaption></figure>`;

function walk(){
 const steps=[
  [tr('Felmérés és új alaprajz','Survey and layout'),
   tr('Az 58 m²-es lakásban a belmagasság 4,6 méter volt. A nappali magas ablakait szabadon akartuk hagyni. A konyha fölé terveztük a hálót, és még az alaprajzon kipróbáltuk, mennyi hely marad az étkezőasztal és a lépcső között.','The 58 m² apartment had 4.6 m ceilings. We kept the tall windows clear and planned a bedroom over the kitchen. The first layout let us check the distance from the dining table to the stairs.'),
   plan('alaprajz',tr('Berendezési alaprajz','Furniture layout')),finished('nappali-konyha',tr('A konyha és az étkező helye','Kitchen and dining area'))],
  [tr('Bontás és az új nyílások','Strip-out and openings'),
   tr('A régi ajtó helyére került a konyha. A bontási terven pirossal jelöltük a kiveendő falrészeket és a felbontandó padlófelületeket. A kibontott térben újra ellenőriztük a méreteket, mielőtt elkészült az egyedi szerkezet.','The kitchen took the place of an old doorway. The demolition drawing marks the walls and floors to remove in red. Once the space was clear, we checked the measurements for the custom structure.'),
   plan('bontas',tr('Bontási terv','Demolition plan')),finished('konyha',tr('A régi ajtó helyén az új konyha','Kitchen in place of the old doorway'))],
  [tr('Galéria és lépcső','Mezzanine and stairs'),
   tr('Az acélszerkezetű galériával 79 m² lett a használható terület. A lépcső érkezését, az ágy helyét és a lenti konyha magasságát együtt kellett megoldani. A terven jól látszik, hol marad nyitott a tér a nappali fölött.','The steel mezzanine took the usable area to 79 m². We planned the stair landing, the position of the bed and the kitchen headroom together. The plan shows the open space above the living room.'),
   plan('galeria',tr('Az egyedi szerkezet terve','Mezzanine structure')),finished('galeria-haloszoba',tr('A felső szint hálótere','Sleeping area upstairs'))],
  [tr('Víz, szellőzés és elszívás','Plumbing and ventilation'),
   tr('A mosdók és a konyhai gépek helyét a vízvezetékek előtt rögzítettük. A szellőzés nyomvonalát az álmennyezettel és a galériával együtt terveztük meg. Így a szerelők már a falak lezárása előtt tudták, hol kell helyet hagyni a csöveknek.','We located the basins and appliances before running the plumbing. The ventilation route had to work with the suspended ceiling and mezzanine. The trades knew what space to reserve before closing the walls.'),
   plan('viz',tr('Vízkiállások','Plumbing points')),plan('legtechnika',tr('Elszívás és álmennyezet','Extraction and suspended ceiling'))],
  [tr('Villanyterv és egyedi bútorok','Wiring and fitted furniture'),
   tr('A konyhában gépenként néztük végig a csatlakozásokat. A nappaliban az ülőhelyek, az asztal és a lépcső helyéből indultunk ki. Az asztalos és a villanyszerelő így ugyanahhoz az elrendezéshez igazodott.','We checked each appliance connection in the kitchen. The sockets and lighting in the living room followed the positions of the sofa, table and stairs. The electrician and cabinetmaker worked to the same layout.'),
   plan('villany',tr('Elektromos kiállások','Electrical points')),finished('nappali-ablakok',tr('A kész nappali világítása','Living room lighting'))],
  [tr('Burkolatok, berendezés és átadás','Finishes, furnishing and handover'),
   tr('Itt három hónap alatt készült el a kivitelezés, majd még egy hónap kellett a berendezéshez és az utolsó részletekhez. A csempét a két-három hetes szállítás miatt előre rendeltük. Amikor egy szelep hiányzott, Martin még aznap elment érte, így a szerelő folytathatta a munkát.','Construction took three months on this project, followed by one month for furnishing and finishing touches. We ordered tiles ahead of their two to three week lead time. When a valve was missing, Martin picked it up that day so work could continue.'),
   finished('furdo-mosdo',tr('A kész fürdőszoba dupla mosdóval','The finished bathroom with a double vanity')),finished('nappali-galeria',tr('Az elkészült otthon','The completed home'))]
 ];
 return `<section class="section id-walk rv-walk" id="folyamat"><div class="wrap">
 <span class="eyebrow">${tr('Projekt V15 · A kivitelezés lépései','Project V15 · The process')}</span>
 <h2>${tr('Így készül el egy teljes felújítás','How a full renovation comes together')}</h2>
 <p class="copy">${tr('Nyissa le a lépéseket, és nézze meg, hogyan lett a rajzból kész otthon. A tervlapok nagyíthatók.','Open each step to follow the drawings through to the finished rooms. Select a drawing to enlarge it.')}</p>
 <div class="id-walk__steps">${steps.map(([title,copy,a,b],i)=>`<details name="build-walk"${i===0?' open':''}><summary><span class="id-walk__number">${i+1}</span><span>${title}</span></summary><div class="id-walk__body"><p class="copy">${copy}</p><div class="id-walk__plans">${a}${b}</div></div></details>`).join('')}</div>
 </div></section>`;
}

export function renovationBody(title,englishCalc,closing){
 const v='vamhaz-korut',bb='balazs-bela-utca';
 return `<main id="tartalom" class="rv" tabindex="-1">
 <header class="rv-open"><div class="wrap">
 ${Breadcrumb([{href:href('home'),label:tr('Kezdőlap','Home')},{href:href('renovation'),label:title}])}
 <div class="split rv-split"><div>
 <span class="eyebrow">Urban Flip Studio</span><h1>${title}</h1>
 <p class="lead">${tr('Elég egy új konyha és fürdőszoba, vagy a vezetékekig vissza kell bontani a lakást? A bejáráson együtt nézzük meg, mi maradhat, és mire érdemes költeni.','Could a new kitchen and bathroom be enough, or do the pipes and wiring need replacing too? We walk through the apartment with you to decide what to keep and where to invest.')}</p>
 <nav class="rv-paths" aria-label="${tr('A felújítás terjedelme','Scope of work')}"><a href="#teljes">${tr('Teljes felújítás','Full renovation')} ↓</a><a href="#reszleges">${tr('Részleges felújítás','Partial renovation')} ↓</a></nav>
 <a href="#kalkulator" class="btn btn--solid">${tr('Kiszámolom a költségeket','Estimate my budget')}</a></div>
 <figure>${photo('nappali-galeria',tr('Projekt V15 · Nappali a galériával és az új konyhával','Project V15 · Living space, mezzanine and new kitchen'),true)}<figcaption>${tr('Projekt V15 · 58 m²-ből 79 m²','Project V15 · From 58 m² to 79 m²')}</figcaption></figure>
 </div></div></header>
 <section class="section section--alt" id="teljes"><div class="wrap split rv-split">
 <div><span class="eyebrow">${tr('Projekt V15 · 58 → 79 m²','Project V15 · 58 → 79 m²')}</span>
 <h2>${tr('Teljes felújítás','Full renovation')}</h2>
 <p class="lead">${tr('Ha változik az alaprajz, új helyre kerül a konyha, vagy elöregedtek a vezetékek, a teljes lakást együtt tervezzük meg.','When the layout changes, the kitchen moves or the wiring needs replacing, we plan the apartment as a whole.')}</p>
 <p>${tr('Ennél a lakásnál a legnagyobb kérdés az volt, hogyan fér el még egy hálószoba úgy, hogy a nappali világos és tágas maradjon. Húzza el a csúszkát, és nézze meg, mit építettünk a régi ajtó helyére.','Our challenge was to add a bedroom and keep the living space bright and open. Move the slider to see what we built in place of the old doorway.')}</p>
 </div>${slider(v,0,tr('Bontás közben és átadáskor','During demolition and at handover'))}
 </div></section>
 ${walk()}
 <section class="section section--alt" id="reszleges"><div class="wrap split rv-split">
 <div><span class="eyebrow">${tr('Projekt BB21 · 60 m²','Project BB21 · 60 m²')}</span><h2>${tr('Részleges felújítás','Partial renovation')}</h2>
 <p class="lead">${tr('Ahol az alaprajz és a műszaki állapot engedi, csak azokhoz a helyiségekhez nyúlunk, amelyek már nem működnek jól.','When the layout and existing services work, we focus on the rooms that need attention.')}</p>
 <p>${tr('Ebben a 60 m²-es lakásban a falak a helyükön maradtak. A konyhát és a fürdőt felújítottuk, a többi helyiséget felfrissítettük és berendeztük.','In this 60 m² apartment, we kept the walls in place, replaced the kitchen and bathroom, then refreshed and furnished the remaining rooms.')}</p>
 <ol class="rv-list"><li>${tr('Felmérjük a megtartandó részek állapotát.','Check the condition of everything to keep.')}</li><li>${tr('Helyiségenként összeírjuk a szükséges munkákat.','List the work needed in each room.')}</li><li>${tr('Összehangoljuk a burkolatokat, a bútorokat és a világítást.','Coordinate finishes, furniture and lighting.')}</li></ol></div>
 ${slider(bb,0,tr('A hálószoba előtte és utána','Bedroom before and after'))}
 </div>
 <div class="wrap rv-room-pair">${[2,3].map((i,n)=>{
   const pair=projects.find(p=>p.slug===bb).beforeAfter[i];
   const caption=n?tr('Új fürdőszoba','New bathroom'):tr('Új konyha a meglévő alaprajzon','New kitchen in the existing layout');
   return `<figure>${Picture(pair.after,{alt:pair.altAfter,sizes:'(min-width:1200px) 565px, 48vw'})}<figcaption>${caption}</figcaption></figure>`
 }).join('')}</div></section>
 ${lang==='hu'?`<div class="rv-calc" id="kalkulator"><div class="wrap"><span class="eyebrow">Az Ön lakása</span><h2>Mennyibe kerülne a felújítás?</h2><p class="copy">Válassza ki, milyen munkát tervez. A kalkulációt e-mailben is elküldjük.</p></div>${quickCalculator}</div>`:englishCalc()}
 ${closing()}</main>`;
}
