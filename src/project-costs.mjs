import { href, lang, t } from './i18n.mjs';
import { SectionHeading } from './components.mjs';

const projects = [
  {
    key: 'vamhaz-korut', name: 'Vámház körút', area: '58 → 79 m²',
    scope: { hu: 'Teljes felújítás, új acélgaléria és berendezés', en: 'Full renovation, new steel mezzanine and furnishing' },
    total: [58.4, 61],
    parts: [[1.2, 1.2], [35.1, 36.7], [13.8, 14.4], [8.3, 8.7]],
  },
  {
    key: 'gozmozdony-utca', name: 'Köki · Gőzmozdony utca', area: '55 m²',
    scope: { hu: 'Teljes felújítás, új konyha és berendezés', en: 'Full renovation, new kitchen and furnishing' },
    total: [15.9, 16.6],
    worksOnly: [12.1, 12.7],
    parts: [null, [8.5, 8.9], [3.6, 3.8], [3.7, 3.9]],
  },
  {
    key: 'pecz-samu', name: 'Pecz Samu utca',
    scope: { hu: 'Lakásfrissítés, két fürdőszoba és egyedi bútorok', en: 'Apartment refresh, two bathrooms and bespoke joinery' },
    total: 24930500,
    offerParts: [10073500, 2698000, 7747000, 4412000],
  },
];
const referenceLabels = [
  { hu: 'Tervezés és szakági tervek', en: 'Design and technical plans' },
  { hu: 'Kivitelezési munkák', en: 'Construction work' },
  { hu: 'Anyagok, szerkezetek és szerelvények', en: 'Materials, structures and fittings' },
  { hu: 'Konyha, bútorok és berendezés', en: 'Kitchen, cabinetry and furnishing' },
];
const offerLabels = [
  { hu: 'Kivitelezési munkák', en: 'Construction work' },
  { hu: 'Fürdőszobai anyagok és felszerelés', en: 'Bathroom materials and fittings' },
  { hu: 'Egyedi bútorok beépítéssel', en: 'Bespoke furniture and installation' },
  { hu: 'Egyéb bútorok, lámpák, ajtók és takarítás', en: 'Other furniture, lighting, doors and cleaning' },
];
const localized = (n) => new Intl.NumberFormat(lang === 'hu' ? 'hu-HU' : 'en-GB').format(n);
const money = (value) => {
  if (!Array.isArray(value)) return `${localized(value)} Ft`;
  const [low, high] = value;
  return `${localized(low)}${high === low ? '' : `–${localized(high)}`} ${t({ hu: 'millió Ft', en: 'million HUF' })}`;
};
const title = { hu: 'Mit jelent ez a költségvetésben?', en: 'What does this mean for the budget?' };

function costCard(project, linked) {
  const values = project.parts ?? project.offerParts;
  const labels = project.parts ? referenceLabels : offerLabels;
  const type = project.parts
    ? t({ hu: 'Bruttó irányár hasonló munkára', en: 'Gross estimate for comparable work' })
    : t({ hu: 'Projektajánlat · bruttó összeg', en: 'Project quote · gross amount' });
  return `<article class="project-costs__card"${project.parts ? '' : ' id="pecz-samu-ajanlat"'}>
    <h3>${project.name}</h3>
    <p class="project-costs__scope">${project.area ? `${project.area} · ` : ''}${t(project.scope)}</p>
    <p class="project-costs__amount"><span>${type}</span><strong>${money(project.total)}</strong></p>${project.worksOnly ? `
    <p class="project-costs__scope">${t({ hu: 'Kivitelezés és anyagok, berendezés nélkül', en: 'Construction and materials, excluding furnishing' })} · <strong>${money(project.worksOnly)}</strong></p>` : ''}
    <details${linked ? '' : ' open'}><summary>${t({ hu: 'Költségbontás', en: 'Cost breakdown' })}</summary>
    <dl>${labels.map((label, index) => values[index] ? `<div><dt>${t(label)}</dt><dd>${money(values[index])}</dd></div>` : '').join('')}</dl></details>${linked && project.parts ? `
    <a class="link-arrow" href="${href('project:' + project.key)}#projekt-koltseg">${t({ hu: 'A projekt részletei', en: 'Project details' })}</a>` : ''}
  </article>`;
}

export function ProjectCosts(key) {
  const selected = key ? projects.find(project => project.key === key) : null;
  if (key && !selected) return '';
  const intro = t({
    hu: 'A megvalósult munkák irányárait a projektelszámolásokból vezettük le. A kerekített bruttó összegek a lakáson végzett munkákra és a berendezésre vonatkoznak. A Pecz Samu utcánál a teljes tételes ajánlat bruttó összege szerepel.',
    en: 'Estimates for completed projects are based on their cost records. Rounded gross figures cover renovation and furnishing. The Pecz Samu example shows the gross total of the itemised quote.',
  });
  const selectedIntro = t({
    hu: 'Kerekített bruttó irányár a megvalósult felújítás és berendezés alapján. Az Ön lakására helyszíni felmérés után adunk tételes ajánlatot.',
    en: 'Rounded gross estimate based on this completed renovation and furnishing. We prepare an itemised quote for your apartment after a site survey.',
  });
  return `<section class="section section--alt project-costs" id="projekt-koltseg" aria-labelledby="projekt-koltseg-title"><div class="wrap">
    ${SectionHeading({ title: t(title), id: 'projekt-koltseg-title', intro: selected ? selectedIntro : intro, split: true })}
    <div class="project-costs__grid${selected ? ' project-costs__grid--single' : ''}">${(selected ? [selected] : projects).map(project => costCard(project, !selected)).join('')}</div>
    <p class="mt-lg"><a class="link-arrow" href="${lang === 'hu' ? '/lakasfelujitas-budapest/kalkulator/' : href('renovation') + '#kalkulator'}">${t({ hu: 'Kiszámolom a saját lakásomra', en: 'Calculate for my apartment' })}</a></p>
  </div></section>`;
}
