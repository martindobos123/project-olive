import { Picture, BeforeAfterSlider, esc } from './components.mjs';
import { projects } from './data/projects.mjs';
import { press } from './guides.mjs';
import { ProjectCosts } from './project-costs.mjs';
import { headlines, intro, topics, concerns } from './landing-copy.mjs';

const cases = [
  ['vamhaz-korut','Projekt V15','58 → 79 m² · Acélgaléria','gallery/nappali-ablakok','Az ajtó helyén ma a konyha áll','A konyha fölé háló került. A lépcsőt, a galériát és a bútorokat együtt terveztük meg.'],
  ['gozmozdony-utca','Projekt G14','55 m² · Teljes panelfelújítás','gallery/nappali-ablakok','Több munkafelület egy keskeny konyhában','A mosogató és a főzőlap helyét a szabad pultfelülethez igazítottuk. A magas tárolók a konyha végébe kerültek.'],
  ['balazs-bela-utca','Projekt BB21','Hálószoba és nappali','gallery/nappali','Ugyanaz a háló, más hangulat','A világos fa, a kárpitozott ágyvég és a visszafogott textilek egymás mellett látszanak igazán.']
];
const slide = t => ['stage','refresh','design','rental','furnish','move'].includes(t)?2:['panel','resale','small','buyer'].includes(t)?1:0;
const kicker = {
  panel:'Felújítási költségek', home:'Teljes lakásfelújítás', resale:'Eladás előtt', stage:'Home staging', rental:'Kiadás előtt',
  refresh:'Lakásfrissítés', design:'Egyedi bútorok', move:'Költözés előtt',abroad:'Online egyeztetés',period:'Nagypolgári otthonok',buyer:'Vásárlás előtt',
  small:'Kis lakások',house:'Családi házak',furnish:'Családi házak'
};
function link(i) {
  const [slug,name,tag,pic] = cases[i];
  return `<a class="lp-ref" href="/projektek/${slug}/" data-cta="project_${i}">${Picture(slug+'/'+pic,{alt:name+' · '+tag,sizes:'(min-width:760px) 28vw, 45vw'})}<strong>${name} <span aria-hidden="true">↗</span></strong><small>${tag}</small></a>`;
}
export function landing(c, team, calculator) {
  const id=c.id, topic=topics[id]||'house', isHouse=['house','furnish'].includes(topic);
  const a=headlines[id].a, b=headlines[id].b||a;
  const meta = /^G(1[3-9]|2[01])$/.test(id) ? 'F'+(+id.slice(1)+2) : null;
  const swap = dict => meta ? ` data-meta-a="${esc(dict[meta].a)}" data-meta-b="${esc(dict[meta].b)}"` : '';
  const leads = key => ({a:intro[key][0], b:intro[key][1]||intro[key][0]});
  const leadMeta = meta ? swap({[meta]:leads(meta)}) : '';
  const hasOffer = ['G02','F03','F12','F13','G13','G14','G15','G16','G17'].includes(id);
  // Compare only same-angle pairs. Keep the specific room in the lead photo.
  const i=isHouse ? 2 : slide(topic);
  const [slug,room,,pic,change,story]=cases[i];
  const pair=projects.find(p=>p.slug===slug).beforeAfter.find(p=>p.displayMode==='slider');
  if(!pair)throw new Error('Missing comparable project photos for '+id);
  const inline=['G01','G12','F09'].includes(id);
  const topSlider=['G01','G02','F03','F09','G10','F11','G15','G17','F12','F13','F04'].includes(id);
  const slider=BeforeAfterSlider(pair,{eager:topSlider,sizes:'(min-width: 760px) 50vw, 100vw'});
  const region={F12:'II. és XII. kerület',F13:'Budaörs · Érd · Diósd',F14:'Telki és környéke'};
  const eyebrow=isHouse?(region[id]||(topic==='house'?'Házfelújítás':'Lakberendezés'))+' · 100–300 m²':({G12:'Teljes felújítás',F01:'Otthonfrissítés · 2000–2015',F08:'Eladó lakás',F07:'Új lakás berendezése',F05:'Bérbeadóknak',F03:'Felújítás és lakberendezés'}[id]||kicker[topic])+' · Budapest';
  const [q,answer]=id==='F01'?['Mi maradhat, ha két fürdőt is átépítünk?','A Projekt PS3-ban bevált a helyiségek elrendezése. Megtartottuk az alaprajzot, a két fürdő mellett a világítást és a tárolást is átgondoltuk. A felmérésen Önnel is sorra vesszük, mi működik ma is jól.']:id==='F09'?['Miért térhet el a kalkulátor eredménye a Projekt G14 irányárától?','A Projekt G14 esetében az ablakcsere, a hálórész üvegfala, a konyhabútor és a berendezés is szerepel a teljes összegben. A kalkulátor a kiválasztott munkákra ad becslést.']:concerns[topic];
  const heroLink=id==='F04'?'#projekt-koltseg':inline&&id!=='F09'?'#ufquick':c.heroLink||'#erdeklodes';
  const hint=heroLink==='#ufquick'?'A bruttó becslést az oldalon és e-mailben is megkapja.':heroLink==='#projekt-koltseg'?'Bruttó irányárak, e-mail-cím megadása nélkül.' :id==='G11'?'Két választás után már letöltheti a kérdéslistát.':id==='F08'?'A hirdetés linkjét kérjük. E-mailben válaszolunk.':c.questions?'Néhány választ kérünk, majd e-mailben keressük.':'Az üzenetére e-mailben válaszolunk.';
  const price=c.projectCosts ? ProjectCosts(c.projectCosts,{showCalculator:['G07','F01'].includes(id)}) : '';
  const extra=['F01','G07','F10','F08'].includes(id);
  const detail = ['G02','F03','G01','F09','G10','F11'].includes(id)?'':c.evidence;
  const alt=isHouse&&c.evidence.includes(c.ogImagePath.split('/').pop().split('-960')[0]+'-640');
  const more=alt?detail.replace(/<figure>[\s\S]*?<\/figure>/,'<figure>'+Picture('balazs-bela-utca/gallery/etkezo',{alt:'Étkező egy budapesti otthonunkban'})+'</figure>'):detail;
  const resultPic=i===1?'gallery/konyha-reszlet':pic;
  const sample=topSlider?`<a class="lp-result" href="/projektek/${slug}/">${Picture(slug+'/'+resultPic,{alt:room+' – '+change,sizes:'(min-width:760px) 46vw, 95vw'})}</a>`:slider;
  return `<section class="campaign-hero" aria-labelledby="lp-title">
     <div><p class="eyebrow">${eyebrow}</p>
       <h1 id="lp-title" data-alt="${esc(b)}"${swap(headlines)}>${esc(a)}</h1>
       <p class="campaign-lead" data-alt="${esc(leads(id).b)}"${leadMeta}>${esc(leads(id).a)}</p>
       <a class="btn btn--solid" data-cta="hero" href="${heroLink}">${esc(id==='F04'?'Megnézem a költségeket':c.heroCta||c.cta)} <span aria-hidden="true">→</span></a>
       <small class="lp-note">${hint}</small>
       ${c.panorama?`<a class="lp-next" href="${c.panorama}" data-cta="panorama" target="_blank" rel="noopener">Körülnézek a nappaliban 360°-ban ↗</a>`:''}
       ${['G01','G03','G07','G12'].includes(id)?'<a class="lp-next" href="#projekt-koltseg" data-cta="costs">Megnézem a költségbontást ↓</a>':''}
       ${id==='F09'?'<a class="lp-next" href="#ufquick" data-cta="calculator">A saját lakásomra számolok ↓</a>':''}
       ${id==='G02'?'<a class="lp-next" href="/tudastar/vamhaz-korut-felujitas-3-plusz-1-honap/" data-cta="portfolio">Hogyan készült el a Projekt V15 3 + 1 hónap alatt? ↗</a>':hasOffer?'<a class="lp-next" hidden href="#kedvezmeny" data-cta="offer">500 000 Ft kedvezmény teljes felújításra lakberendezéssel ↓</a>':''}
     </div>
     ${topSlider?(isHouse?'<div>'+slider+'<small class="lp-note">Projekt BB21 · hálószoba egy korábbi lakásfelújításunkból</small></div>':slider):`<figure class="lp-photo">${c.hero}<figcaption>${esc(c.caption)}</figcaption></figure>`}
   </section>
   ${press()}
   ${hasOffer?offer():''}
   ${id==='F09'?price:''}
   ${inline?`<section class="lp-calc" aria-label="Költségbecslés">${calculator}</section>`:''}${id==='G11'?`
   <section class="card buyer-info"><div><p class="lp-caption">Mit kap tőlünk?</p><h2>Vételár és felújítás együtt</h2></div><div><p>Először a képeket, az alaprajzot és az Ön terveit vetjük össze. Külön vesszük a beköltözéshez szükséges munkákat, a későbbre halasztható tételeket és azokat, amelyekhez szakember helyszíni felmérése kell.</p><p>Például egy új konyhánál a bútor mellett a víz, az elszívás és az elektromos kiállások helyét is érdemes tisztázni. Ezek befolyásolják az előzetes költségsávot. A bejárás feltételeiről és esetleges díjáról előre egyeztetünk.</p><a class="link-arrow" href="#erdeklodes">Elküldöm a hirdetést →</a></div></section>`:''}
   <section class="campaign-method"><div class="lp-caption">Így dolgozunk</div>
     <h2>${c.method}</h2><div class="campaign-points">${c.points.map(([title,text],j)=>`<div class="campaign-point"><span aria-hidden="true">0${j+1}</span><div><h3>${title}</h3><p class="lp-more">${text}</p></div></div>`).join('')}</div>
   </section>
   <section class="lp-change"><div><p class="lp-caption">${isHouse?'Lakásreferencia · ':''}${room}</p>
     <h2>${change}</h2><p>${story}</p>
     <a class="link-arrow" href="/projektek/${slug}/" data-cta="case_study">Megnézem a teljes projektet</a></div>
     ${sample}
   </section>
   <div class="${extra?'lp-detail':'lp-detail lp-more'}">${more}</div>
   ${id==='F09'?'':price}
   <section class="lp-proof"><div><p class="lp-caption">Referenciáink</p><h2>${isHouse?'További lakásreferenciák':'Két másik otthonunk'}</h2><a class="link-arrow" href="/projektek/" data-cta="portfolio">Összes munkánk</a></div>
     ${c.premium||id==='G11'?`<a class="lp-ref" href="/projektek/pecz-samu-utca/" data-cta="portfolio"><img src="/images/interior/preview/etkezo-800.webp" loading="lazy" alt="Az étkező hangulattáblája"><strong>Projekt PS3 · 126 m² ↗</strong><small>Két fürdő, világítás és egyedi bútorok. Tervek és költségek.</small></a>`+(isHouse?`<a class="lp-ref" href="/projektek/#egyedi-butorok" data-cta="furniture">${Picture('balazs-bela-utca/gallery/konyha-reszlet',{alt:'Méretre tervezett konyhabútor'})}<strong>Egyedi bútorok ↗</strong><small>Tervezés és beépítés</small></a>`:link(i===0?2:0)):isHouse?link(i===1?2:1)+`<a class="lp-ref" href="/projektek/#egyedi-butorok" data-cta="furniture">${Picture('balazs-bela-utca/gallery/konyha-reszlet',{alt:'Méretre tervezett konyhabútor'})}<strong>Egyedi bútorok ↗</strong><small>Tervezés és beépítés</small></a>`:link((i+1)%3)+link((i+2)%3)}</section>
   <section class="lp-objections"><h2>${q}</h2><p>${answer}</p>
     <details class="lp-more"><summary>Mit készítsek elő az első egyeztetésre?</summary><p>${id==='G11'||id==='F08'?'Küldje el a nyilvános hirdetés linkjét és a legfontosabb kérdését. Ha van alaprajz, a válaszlevelünkhöz azt is csatolhatja.':'Ha kéznél van, az első beszélgetéshez jól jön egy alaprajz és néhány fotó. Mutassa meg azt is, mit szeretne mindenképp megtartani. Ezeket a válaszlevelünkhöz is csatolhatja.'}</p></details>
     <details class="lp-more"><summary>Mikor kapok pontos árajánlatot?</summary><p>Először egyeztetjük a feladatot és a szükséges felmérést. A tételeket és a vállalási díjat az egyeztetett tartalom alapján tudjuk megadni. Az egyeztetés után Ön dönt a megrendelésről.</p></details>
   </section>
   ${team}`;
}


function offer(){
  return `<section class="lp-offer" id="kedvezmeny" aria-labelledby="offer-title" hidden>
    <div><p class="lp-caption">Teljes felújítás és lakberendezés együtt</p>
      <h2 id="offer-title"><span>500&nbsp;000&nbsp;Ft</span> kedvezmény</h2>
      <p data-offer-terms>Ha a teljes felújítást és a lakberendezést is ránk bízza, a bruttó vállalási díjból 500 000 Ft-ot levonunk. Ingatlanonként egyszer veheti igénybe.</p>
    </div>
    <div><p data-offer-state role="status"></p>
      <button class="btn btn--solid" type="button" data-claim>Kérem a kedvezményt</button>
      <a class="btn btn--solid" data-cta="offer_contact" href="#erdeklodes" hidden>Felveszem a kapcsolatot →</a>
      <small class="lp-note" data-offer-note>Az igényléskor csak a kezdőnapot mentjük ebben a böngészőben. A gomb még nem küld üzenetet.</small>
    </div>
  </section>`;
}
