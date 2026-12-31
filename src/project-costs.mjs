import { href, lang, t } from './i18n.mjs';
import { SectionHeading } from './components.mjs';

// Public, rounded client budgets for comparable scopes, in millions of HUF.
// The same estimates feed the cards, landing pages, and articles.
const projects = [
  {
    key:'vamhaz-korut', name:'Vámház körút', area:'58 → 79 m²',
    scope:{hu:'Teljes felújítás acélgalériával, konyhabútor és berendezés nélkül',en:'Full renovation with a steel mezzanine, excluding kitchen cabinets and furnishings'},
    short:{hu:'Acélgalériával, konyhabútor és berendezés nélkül',en:'With mezzanine, excluding kitchen cabinets and furnishings'},
    estimate:[52.2,52.2],
    includes:{
      hu:'A tervezés, a bontás, az acélszerkezet, a lépcső és a teljes kivitelezés anyaggal együtt szerepel az árban. A fotókon látható konyhabútor, gépek, lámpák és bútorok külön tételek.',
      en:'The estimate covers design, strip-out, the steel structure, stairs, materials and construction. The kitchen cabinets, appliances, light fittings and furniture shown in the photos are priced separately.'
    }
  },
  {
    key:'gozmozdony-utca', name:'Köki · Gőzmozdony utca', area:'55 m²',
    short:{hu:'Teljes panelfelújítás berendezéssel',en:'Full panel flat renovation with furnishings'},
    scope:{hu:'Teljes panelfelújítás, új konyha és berendezés',en:'Full panel flat renovation, new kitchen and furnishing'},
    parts:[
      [{hu:'Kivitelezés anyaggal, ablakcserével és üvegfallal',en:'Works and materials including windows and a glass partition'},[12.2,12.2]],
      [{hu:'Konyha, bútorok és berendezés',en:'Kitchen, furniture and furnishings'},[4.3,4.3]]
    ]
  },
  {
    key:'balazs-bela-utca', name:'Balázs Béla utca', area:'60 m² + 15 m² loggia',
    scope:{hu:'Részleges felújítás új konyhával, fürdőszobával és lakberendezéssel',en:'Partial renovation with a new kitchen, bathroom and furnishings'},
    short:{hu:'Részleges felújítás berendezéssel',en:'Partial renovation with furnishings'},
    estimate:[11,12],
    includes:{
      hu:'Az alaprajz maradt. Új konyhát és fürdőszobát alakítottunk ki, felfrissítettük a falakat és a padlót, majd berendeztük a lakást és a loggiát. Az irányár mindezt együtt tartalmazza.',
      en:'We kept the layout, fitted a new kitchen and bathroom, refreshed the walls and floors and furnished the flat and loggia. This estimate covers all of that work.'
    }
  },
  {
    short:{hu:'Lakásfrissítés egyedi bútorokkal',en:'Apartment refresh with bespoke furniture'},
    key:'pecz-samu', name:'Pecz Samu utca', area:'126 m²',
    scope:{hu:'Lakásfrissítés, két fürdőszoba és egyedi bútorok',en:'Apartment refresh, two bathrooms and bespoke joinery'},
    parts:[
      [{hu:'Kivitelezés, két fürdő, beltéri ajtók és takarítás',en:'Works, two bathrooms, internal doors and cleaning'},[14,15]],
      [{hu:'Egyedi bútorok beépítéssel, további bútorok és világítás',en:'Fitted joinery, other furniture and lighting'},[10,11]]
    ]
  }
];
const money=([low,high])=>{
  const fmt=new Intl.NumberFormat(lang==='hu'?'hu-HU':'en-GB');
  const value=low===high ? fmt.format(low) : `${fmt.format(low)}–${fmt.format(high)}`;
  return `${value} ${t({hu:'millió Ft',en:'million HUF'})}`;
};
const title = { hu: 'Megvalósult projektköltségek', en: 'Completed project costs' };
const detailUrl = project => (project.key==='pecz-samu' ? href('project:pecz-samu-utca') : href('project:' + project.key)) + '#projekt-koltseg';
const total = project => money(project.estimate ?? [0,1].map(i=>project.parts.reduce((sum,[,band])=>sum+band[i],0)));

export function guideCostData(key) {
  const project = projects.find(p=>p.key===key);
  return {
    name:project.name,detail:detailUrl(project),total:total(project),
    short:t(project.short),
    rows:(project.parts ?? []).map(([label,band])=>[t(label),money(band)])
  };
}

export function ProjectCostOverview() {
  return `<aside class="project-costs-overview" aria-labelledby="project-costs-overview-title">
    <h3 id="project-costs-overview-title">${t({hu:'Négy projekt bruttó irányára',en:'Gross estimates for four projects'})}</h3>
    <ul>${projects.map(project=>`<li><a href="${detailUrl(project)}"><span>${project.name}</span><strong>${total(project)}</strong><small>${t(project.short)}</small></a></li>`).join('')}</ul>
  </aside>`;
}

export function ProjectCostJump(key) {
  if (!projects.some(p=>p.key===key)) return '';
  return `\n  <a class="link-arrow mt-md" href="#projekt-koltseg">${t({ hu: 'A felújítás költségei', en: 'Renovation costs' })}</a>`;
}

function costCard(project, linked) {
  const {name,rows,total:budget,detail}=guideCostData(project.key);
  return `<article class="project-costs__card"${project.key==='pecz-samu' ? ' id="pecz-samu-ajanlat"' : ''}>
    <h3>${name}</h3>
    <p class="project-costs__scope">${project.area} · ${t(project.scope)}</p>
    <p class="project-costs__amount"><span>${t({hu:'Bruttó irányár hasonló munkára',en:'Gross estimate for comparable work'})}</span><strong>${budget}</strong></p>
    <details${linked?'':' open'}><summary>${rows.length ? t({hu:'Költségbontás',en:'Cost breakdown'}) : t({hu:'Mit tartalmaz az ár?',en:'What is included?'})}</summary>
    ${rows.length ? `<dl>${rows.map(([label,price])=>`<div><dt>${label}</dt><dd>${price}</dd></div>`).join('')}</dl>` : `<p class="project-costs__scope">${t(project.includes)}</p>`}</details>${linked?`
    <a class="link-arrow" href="${detail}">${t({hu:'A projekt részletei',en:'Project details'})}</a>`:''}
  </article>`;
}

export function ProjectCosts(key, { showCalculator = true } = {}) {
  const selected = key ? projects.find(project => project.key === key) : null;
  if (key && !selected) return '';
  const intro=t({
    hu:'A Balázs Béla utcában megtartottuk az alaprajzot, a Vámház körúton új lakószintet építettünk. Nézze meg, mit tartalmaz az ár az egyes lakásoknál.',
    en:'We kept the original layout at Balázs Béla utca and built a new level at Vámház körút. See what each estimate includes.'
  });
  const selectedIntro=t({
    hu:'Hasonló munkára ezzel a bruttó összeggel érdemes tervezni. Az Ön lakására helyszíni felmérés után adunk tételes ajánlatot.',
    en:'This gross estimate covers a project of similar scope. We provide an itemised quote after a site survey.'
  });
  const furnishingProject = selected?.key==='pecz-samu';
  const selectedTitle = furnishingProject
    ? t({hu:'A Pecz Samu utcai felújítás költségei',en:'Pecz Samu utca renovation costs'})
    : t({hu:'A felújítás költségei',en:'Renovation costs'});
  const calculator = furnishingProject ? href('interior') + '#kalkulator'
    : lang === 'hu' ? '/lakasfelujitas-budapest/kalkulator/' : href('renovation') + '#kalkulator';
  const calculatorLabel = furnishingProject ? t({ hu: 'Lakberendezési árak és kalkulátor', en: 'Interior design prices and calculator' })
    : t({ hu: 'Kiszámolom a saját lakásomra', en: 'Calculate for my apartment' });
  return `<section class="section section--alt project-costs" id="projekt-koltseg" aria-labelledby="projekt-koltseg-title"><div class="wrap">
    ${SectionHeading({ title: selected ? selectedTitle : t(title), id: 'projekt-koltseg-title', intro: selected ? selectedIntro : intro, split: true })}
    <div class="project-costs__grid${selected ? ' project-costs__grid--single' : ''}">${(selected ? [selected] : projects).map(project => costCard(project, !selected)).join('')}</div>${showCalculator ? `
    <p class="mt-lg"><a class="link-arrow" href="${calculator}">${calculatorLabel}</a></p>` : ''}
  </div></section>`;
}
