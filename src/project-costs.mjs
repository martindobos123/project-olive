import { href, lang, t } from './i18n.mjs';
import { SectionHeading } from './components.mjs';

// Public, rounded client budgets for comparable scopes, in millions of HUF.
// The same bands feed the cards, landing pages, and articles.
const projects = [
  {
    key:'vamhaz-korut', name:'Vámház körút', area:'58 → 79 m²',
    scope:{hu:'Teljes felújítás, új acélgaléria és berendezés',en:'Full renovation, new steel mezzanine and furnishing'},
    parts:[
      [{hu:'Tervezés, szerkezet és teljes kivitelezés anyaggal',en:'Design, structural work, labour and materials'},[55,58]],
      [{hu:'Konyha, bútorok és berendezés',en:'Kitchen, furniture and furnishings'},[9,10]]
    ]
  },
  {
    key:'gozmozdony-utca', name:'Köki · Gőzmozdony utca', area:'55 m²',
    scope:{hu:'Teljes panelfelújítás, új konyha és berendezés',en:'Full panel flat renovation, new kitchen and furnishing'},
    parts:[
      [{hu:'Kivitelezés anyaggal, ablakcserével és üvegfallal',en:'Works and materials including windows and a glass partition'},[13.5,15]],
      [{hu:'Konyha, bútorok és berendezés',en:'Kitchen, furniture and furnishings'},[4.5,5]]
    ]
  },
  {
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
  return `${fmt.format(low)}–${fmt.format(high)} ${t({hu:'millió Ft',en:'million HUF'})}`;
};
const title = { hu: 'Megvalósult projektköltségek', en: 'Completed project costs' };
const detailUrl = project => (project.key==='pecz-samu' ? href('interior') : href('project:' + project.key)) + '#projekt-koltseg';
const total = project => money([0,1].map(i=>project.parts.reduce((sum,[,band])=>sum+band[i],0)));

export function guideCostData(key) {
  const project = projects.find(p=>p.key===key);
  return {
    name:project.name,detail:detailUrl(project),total:total(project),
    rows:project.parts.map(([label,band])=>[t(label),money(band)])
  };
}

export function ProjectCostOverview() {
  return `<aside class="project-costs-overview" aria-labelledby="project-costs-overview-title">
    <h3 id="project-costs-overview-title">${t({hu:'Három költségpélda',en:'Three budget examples'})}</h3>
    <ul>${projects.map(project=>`<li><a href="${detailUrl(project)}"><span>${project.name}</span><strong>${total(project)}</strong><small>${t({hu:'Bruttó irányár',en:'Gross estimate'})}</small></a></li>`).join('')}</ul>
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
    <details${linked?'':' open'}><summary>${t({hu:'Költségbontás',en:'Cost breakdown'})}</summary>
    <dl>${rows.map(([label,price])=>`<div><dt>${label}</dt><dd>${price}</dd></div>`).join('')}</dl></details>${linked?`
    <a class="link-arrow" href="${detail}">${t({hu:'A projekt részletei',en:'Project details'})}</a>`:''}
  </article>`;
}

export function ProjectCosts(key, { showCalculator = true } = {}) {
  const selected = key ? projects.find(project => project.key === key) : null;
  if (key && !selected) return '';
  const intro=t({
    hu:'Mekkora keret kellene ma egy hasonló otthonhoz? A megvalósult munkák alapján bruttó irányárakat mutatunk, berendezéssel együtt. A pontos ajánlathoz felmérjük a lakást és egyeztetjük a műszaki tartalmat.',
    en:'These gross budgets include furnishing and reflect what similar work could cost today. A detailed quote follows a site visit and an agreed scope.'
  });
  const selectedIntro=t({
    hu:'Az ársáv egy hasonló felújítás és berendezés mai bruttó irányárát mutatja. Az Ön lakására helyszíni felmérés után adunk tételes ajánlatot.',
    en:'This gross budget is for a comparable renovation and furnishing project today. We provide an itemised quote after a site survey.'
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
