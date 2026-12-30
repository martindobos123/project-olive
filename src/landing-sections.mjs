import { Picture, BeforeAfterSlider, esc } from './components.mjs';
import { projects } from './data/projects.mjs';
import { press } from './guides.mjs';
import { ProjectCosts } from './project-costs.mjs';
import { headlines, intro, topics, concerns } from './landing-copy.mjs';

const cases = [
  ['vamhaz-korut','Vámház körút','58 → 79 m² · Acélgaléria','gallery/nappali-ablakok','Az ajtó helyén ma a konyha áll','A konyha fölé háló került. A lépcsőt, a galériát és a bútorokat együtt terveztük meg.'],
  ['gozmozdony-utca','Köki','55 m² · Teljes panelfelújítás','gallery/nappali-ablakok','Több munkafelület egy keskeny konyhában','A mosogató és a főzőlap helyét a szabad pultfelülethez igazítottuk. A magas tárolók a konyha végébe kerültek.'],
  ['balazs-bela-utca','Balázs Béla utca','Hálószoba és nappali','gallery/nappali','Ugyanaz a háló, más hangulat','A világos fa, a kárpitozott ágyvég és a visszafogott textilek egymás mellett látszanak igazán.']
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
  const i=slide(topic), [slug,room,,pic,change,story]=cases[i];
  const pair=projects.find(p=>p.slug===slug).beforeAfter[0];
  const inline=['G01','G12','F09'].includes(id);
  const topSlider=['G01','G02','F03','F09','G10','F11'].includes(id);
  const slider=BeforeAfterSlider(pair,{eager:topSlider,sizes:'(min-width: 760px) 50vw, 100vw'});
  const region={F12:'II. és XII. kerület',F13:'Budaörs · Érd · Diósd',F14:'Telki és környéke'};
  const eyebrow=isHouse?(region[id]||'Családi házak')+' · 100–300 m²':kicker[topic]+' · Budapest';
  const [q,answer]=concerns[topic];
  const heroLink=inline&&id!=='F09'?'#ufquick':c.heroLink||'#erdeklodes';
  const hint=heroLink==='#ufquick'?'Öt rövid lépés. A bruttó becslést e-mailben is elküldjük.':heroLink==='#projekt-koltseg'?'Tételes bontás, e-mail-cím megadása nélkül.':id==='F08'||id==='G11'?'A hirdetés linkjét kérjük. E-mailben válaszolunk.':c.questions?'Pár rövid válasz után e-mailben egyeztetünk.':'Az első egyeztetéshez e-mailben keressük.';
  const price=c.projectCosts ? ProjectCosts(c.projectCosts,{showCalculator:['G07','F01'].includes(id)}) : '';
  const extra=['F01','G07','F10','F08'].includes(id);
  const detail = ['G02','F03','G01','F09','G10','F11'].includes(id)?'':c.evidence;
  const alt=isHouse&&c.evidence.includes(c.ogImagePath.split('/').pop().split('-960')[0]+'-640');
  const more=alt?detail.replace(/<figure>[\s\S]*?<\/figure>/,'<figure>'+Picture('balazs-bela-utca/gallery/etkezo',{alt:'Étkező egy budapesti otthonunkban'})+'</figure>'):detail;
  const sample=topSlider?`<a class="lp-result" href="/projektek/${slug}/">${Picture(slug+'/'+pic,{alt:room+' – a kész nappali',sizes:'(min-width:760px) 46vw, 95vw'})}</a>`:slider;
  return `<section class="campaign-hero" aria-labelledby="lp-title">
     <div><p class="eyebrow">${eyebrow}</p>
       <h1 id="lp-title" data-alt="${esc(b)}">${esc(a)}</h1>
       <p class="campaign-lead">${esc(intro[id]||c.description)}</p>
       <a class="btn btn--solid" data-cta="hero" href="${heroLink}">${esc(c.heroCta||c.cta)} <span aria-hidden="true">→</span></a>
       <small class="lp-note">${hint}</small>
     </div>
     ${topSlider?slider:`<figure class="lp-photo">${c.hero}<figcaption>${esc(c.caption)}</figcaption></figure>`}
   </section>
   ${press()}
   ${id==='F09'?price:''}
   ${inline?`<section class="lp-calc" aria-label="Költségbecslés">${calculator}</section>`:''}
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
   <section class="lp-proof"><div><p class="lp-caption">Referenciáink</p><h2>Két másik otthonunk</h2><a class="link-arrow" href="/projektek/" data-cta="portfolio">Összes munkánk</a></div>
     ${link((i+1)%3)}${link((i+2)%3)}</section>
   <section class="lp-objections"><h2>${q}</h2><p>${answer}</p>
     <details class="lp-more"><summary>Mit készítsek elő az első egyeztetésre?</summary><p>${id==='G11'||id==='F08'?'Küldje el a nyilvános hirdetés linkjét és a legfontosabb kérdését. Ha van alaprajz, a válaszlevelünkhöz azt is csatolhatja.':'Ha kéznél van, az első beszélgetéshez jól jön egy alaprajz és néhány fotó. Mutassa meg azt is, mit szeretne mindenképp megtartani. Ezeket a válaszlevelünkhöz is csatolhatja.'}</p></details>
     <details class="lp-more"><summary>Mikor kapok pontos árajánlatot?</summary><p>Először egyeztetjük a feladatot és a szükséges felmérést. A tételeket és a vállalási díjat az egyeztetett tartalom alapján tudjuk megadni. Az üzenet elküldésével még nem rendel meg munkát.</p></details>
   </section>
   ${team}`;
}

