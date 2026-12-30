import { esc } from './components.mjs';
import { href, t } from './i18n.mjs';
import { karpatItems } from './karpat-items.mjs';

const tr = (hu, en) => t({ hu, en });

function plan(key, width, height, hu, en) {
  const title = esc(tr(hu, en));
  const src = `/images/interior/plans/karpat/${key}.webp`;
  return `<figure class="id-walk__figure">
    <a href="${src}" target="_blank" rel="noopener"><img src="${src}" width="${width}" height="${height}" alt="${title}" loading="lazy" decoding="async"></a>
    <figcaption>${title}</figcaption>
  </figure>`;
}

function itemList() {
  const groups = karpatItems.map(([hu, en, items]) => `<details class="id-items__room">
    <summary>${tr(hu, en)} <span>${items.length} ${tr('tétel', 'items')}</span></summary>
    <ul>${items.map(([name, translated, spec, url]) => `<li><strong>${esc(tr(name, translated))}</strong>${spec ? `<span>${esc(spec)}</span>` : ''}${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${tr('Adatlap', 'Product details')}<span class="visually-hidden"> · ${esc(tr(name, translated))}</span></a>` : ''}</li>`).join('')}</ul>
  </details>`).join('');
  return `<p class="copy">${tr('A Kárpát utcai koncepció tételes kiírása. Ahol a tervből pontosan azonosítható a termék vagy a termékcsalád, a gyártói adatlapot is megnyithatja.', 'The itemised schedule from the Kárpát utca concept. Where the product or range can be identified in the plan, you can open the manufacturer’s details.')}</p><div class="id-items">${groups}</div>`;
}

export function InteriorWalkthrough() {
  const steps = [
    [
      tr('Felmérés és igények', 'Survey and brief'),
      tr('A helyszínen lemérjük a tereket, fotóval és videóval rögzítjük a részleteket, és átbeszéljük, mit szeretne megtartani vagy átalakítani. A tervezéshez elég kiindulás a meglévő alaprajz és néhány inspirációs kép.', 'On site, we take measurements and record details with photos and video. We discuss what you want to keep or change. An existing floor plan and a few inspiration images are enough to get started.'),
      [plan('existing', 1297, 1025, 'Eredeti alaprajz', 'Existing floor plan')],
      `<a class="link-arrow" href="${href('contact')}#elso-egyeztetes">${tr('Az első egyeztetés a Pecz Samu utcában', 'The first consultation on Pecz Samu utca')}</a>`,
    ],
    [
      tr('Alaprajz és konyhaváltozatok', 'Layout and kitchen options'),
      tr('Az alaprajzon kipróbáljuk a bútorok helyét és a közlekedést. A Kárpát utcában több elrendezést néztünk meg a konyhához, mielőtt véglegesítettük a berendezett alaprajzot.', 'We test furniture positions and routes through the apartment on the plan. On Kárpát utca, we explored several kitchen layouts before finalising the furnished floor plan.'),
      [plan('layout', 1138, 1050, 'Módosított berendezési alaprajz', 'Revised furnishing layout'), plan('kitchen', 1138, 1050, 'Konyhai elrendezések', 'Kitchen layout options')],
    ],
    [
      tr('Anyagok, színek és látvány', 'Materials, colours and visualisations'),
      tr('A hangulattáblán együtt látja a kiválasztott felületeket, bútorokat és fényeket. Ha 3D-t is kér, a jóváhagyott irányt fotórealisztikus nézeteken és nappali panorámán mutatjuk meg.', 'The moodboard brings finishes, furniture and lighting together. With the optional 3D package, we show the agreed direction in photorealistic views and a living-room panorama.'),
      [plan('mood', 1400, 1001, 'Nappali koncepció és anyagválasztás', 'Living room concept and materials'), plan('bedroom', 1400, 981, 'Hálószoba koncepció és bútorok', 'Bedroom concept and furniture')],
      `<a class="link-arrow" href="#pecz-360">${tr('Megnézem a Pecz Samu utcai 360°-os látványtervet', 'Explore the Pecz Samu utca 360° visualisation')}</a>`,
    ],
    [
      tr('Falak, villany és víz', 'Walls, electrical and plumbing'),
      tr('Külön lapokon rögzítjük a falak méreteit, a lámpák, kapcsolók és konnektorok helyét, valamint a vízkiállásokat. Így a szakemberek ugyanabból az egyeztetett tervből indulhatnak ki.', 'Separate drawings record wall dimensions, lights, switches, sockets and water points. This gives the trades an agreed set of information to work from.'),
      [
        plan('walls', 1126, 1038, 'Új fal méretekkel', 'New partition with dimensions'),
        plan('lighting', 1243, 1024, 'Világítás- és lámpakiosztási terv', 'Lighting and fixture layout'),
        plan('switches', 1400, 937, 'Kapcsoló- és konnektorterv', 'Switch and socket layout'),
        plan('water', 1400, 1026, 'Vízkiállási terv', 'Plumbing point layout'),
      ],
      `<p class="copy">${tr('A lakberendezési kiállási tervek mellé szükség esetén külön szakági mérnöki dokumentáció készül.', 'Separate licensed engineering documentation is prepared where required.')}</p>`,
    ],
    [
      tr('Tételes bútor- és lámpalista', 'Itemised furniture and lighting list'),
      tr('Helyiségenként rögzítjük a kiválasztott bútorokat, lámpákat, gépeket, szanitereket és főbb anyagokat, valamint az egyedi gyártású darabokat.', 'We list selected furniture, lighting, appliances, sanitaryware, key finishes and bespoke pieces room by room.'),
      [],
      itemList(),
    ],
    [
      tr('Tervátadás és berendezés', 'Handover and furnishing'),
      tr('Átadjuk a jóváhagyott terveket és a beszerzési listát. Kulcsrakész berendezésnél a rendeléseket, szállítást és a megbeszélt összeszerelést is intézzük. Teljes felújításra külön tételes ajánlatot adunk.', 'We hand over the approved drawings and procurement list. With turnkey furnishing, we coordinate ordering, delivery and the agreed assembly. Full renovation is quoted separately.'),
      [],
      `<a class="link-arrow" href="#kalkulator">${tr('Megnézem a csomagokat és az árakat', 'See packages and prices')}</a>`,
    ],
  ];
  return `<section class="section id-walk" id="tervek" aria-labelledby="id-walk-title"><div class="wrap">
    <span id="folyamat" aria-hidden="true"></span>
    <h2 id="id-walk-title">${tr('Így készül el a lakberendezési terv', 'How an interior design plan comes together')}</h2>
    <p class="copy">${tr('Nyisson meg egy lépést, és nézze meg, mit kap kézhez. A Kárpát utcai tervlapok és tétellista eredeti dokumentumokból készültek. Enteriőrkoncepció: TimeLessDesign.', 'Open a step to see what you receive. The Kárpát utca drawings and item list come from the original documents. Interior concept by TimeLessDesign.')}</p>
    <div class="id-walk__steps">${steps.map(([title, description, images, extra], index) => `<details name="design-walkthrough"${index ? '' : ' open'}>
      <summary><span class="id-walk__number">${index + 1}</span><span>${title}</span></summary>
      <div class="id-walk__body"><p class="copy">${description}</p>${images.length ? `<div class="id-walk__plans">${images.join('')}</div>` : ''}${extra || ''}</div>
    </details>`).join('')}</div>
  </div></section>`;
}
