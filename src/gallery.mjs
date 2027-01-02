import { projects } from './data/projects.mjs';
import { site } from './data/site.mjs';
import { lang, href, t } from './i18n.mjs';
import { esc, largest, Picture, BeforeAfterSlider, AccessibleLightbox, ContactCTA } from './components.mjs';

const tx = (hu,en) => t({hu,en});
const project = slug => projects.find(p => p.slug === slug);
const homes = { V15:project('vamhaz-korut'), G14:project('gozmozdony-utca'), BB21:project('balazs-bela-utca') };

const scenes = [
  ['V15','living-room-01','A sarokszoba magas ablakai ma már a konyhát is bevilágítják. A válaszfal kibontásával a nappali, az étkező és a konyha egy térbe került.','Light from the tall windows now reaches the kitchen. Removing a partition brought the living room, dining area and kitchen together.'],
  ['BB21','bedroom-01','A sötét falat meleg bézsre festettük. A faágyat világos, kárpitozott ágyra cseréltük.','Warm beige replaced the dark feature wall. A bed with a pale upholstered headboard replaced the dark wooden frame.'],
  ['G14','kitchen-01','Az L alakú konyhában az ablak felől kap fényt a munkapult. A magas szekrény a hátsó sarokba került.','Daylight falls across the L-shaped worktop. We placed the tall cabinet in the far corner.'],
  ['BB21','living-room-01','A zöld kanapé helyére világos, ívelt kanapét tettünk. Az ajtó másik oldalán egy olvasósarkot alakítottunk ki.','A curved cream sofa replaced the green one. We made a reading corner on the other side of the door.'],
  ['V15','living-room-00','A régi ajtó helyén ma a konyha áll. Fölötte az acélszerkezetű galérián alakítottuk ki a hálót.','The kitchen now stands where the doorway used to be. We built a bedroom on a steel mezzanine above it.'],
  ['BB21','kitchen-01','A fekete szekrényeket világosra cseréltük. Az új konyhában a hűtő is a bútorfront mögé került.','Pale fronts replaced the black cabinets. The fridge now sits behind a matching door.'],
  ['G14','living-room-01','A kanapét az ablak mellé tettük, így a lakás belseje felé is szabadon jut be a fény. A nappalit a nagy szőnyeg fogja össze.','The sofa sits beside the window so daylight reaches further into the apartment. A large rug brings the seating area together.'],
  ['BB21','bathroom-01','A mosdó alá lebegő szekrény került. Alatta egészen a falig látszik a mintás padló.','The wall-mounted vanity leaves the patterned floor visible all the way to the wall.'],
  ['V15','shower-01'],
  ['G14','bedroom-01','Az ágy és a komód között szabadon hagytuk az utat az erkély felé. A régi ajtó helyén most a padlóig érő függönyök keretezik a kijáratot.','We left a clear path between the bed and the dresser to the balcony. Floor-length curtains frame the doorway.'],
  ['BB21','loggia-01','A loggia egyik végébe függőfotel került, mellette az étkezőasztal körül is kényelmesen el lehet férni.','A hanging chair fits at one end of the balcony, with plenty of space around the dining table.'],
  ['G14','bathroom-01','A keskeny fürdő végébe került a kád. Az ajtó mellett egymással szemben kapott helyet a mosdó és a mosógép.','The bath sits across the far end of this narrow room. The vanity and washing machine face each other near the door.'],
  ['V15','light-shaft-01','A régi drótüveges felülvilágító helyén ma tetőablak engedi be a fényt. Körülötte zöld növényfal fut fel a mennyezetig.','A roof window brings daylight through the former wired-glass skylight. Greenery lines the walls of the light well.'],
  ['G14','wc-01','A szabadon futó csöveket a burkolat mögé rejtettük. A keskeny hátsó falon egy kis polcnak is maradt hely.','We concealed the exposed pipes behind the tiled wall, leaving room for a small shelf above.'],
];
export const comparisons = scenes.map(([code,id,hu,en]) => {
  const home=homes[code], pair=home.beforeAfter.find(p=>p.pairId===id);
  if (!pair) throw new Error('Missing comparison '+code+' '+id);
  // The straight-on view shows both the original and the new basin beside the bath.
  if (code==='BB21' && id==='bathroom-01') {
    const bath=home.gallery.find(g=>g.image.endsWith('/furdo-kad'));
    return {home,pair:{...pair,after:bath.image,altAfter:bath.alt},note:{hu,en}};
  }
  return {home,pair,note:hu ? {hu,en} : pair.note};
});

// Each block has two wide views, three details, then the reverse rhythm.
const sequence = [
  'V15/gallery/nappali-ablakok','BB21/gallery/olvasosarok',
  'G14/gallery/konyha-reszlet','V15/gallery/galeria-haloszoba','V15/gallery/nappali-galeria',
  'V15/gallery/furdo-mosdo','G14/gallery/nappali',
  'BB21/gallery/haloszoba','V15/gallery/fenyakna','BB21/gallery/konyha-reszlet',
  'BB21/gallery/nappali','V15/gallery/galeria-kad',
  'G14/gallery/haloszoba-uvegfal','BB21/gallery/furdo-kad','V15/gallery/eloszoba',
  'BB21/gallery/nappali-kanape','V15/gallery/konyha',
  'G14/gallery/etkezo','V15/gallery/furdo-zuhany','BB21/gallery/loggia',
  'BB21/gallery/etkezo','G14/after/haloszoba',
  'BB21/gallery/eloszoba','G14/gallery/konyha-bejarat','V15/gallery/galeria-ago',
  'G14/gallery/haloszoba-iroasztal','BB21/gallery/etkezo-konyha',
  'G14/gallery/nappali-ablakok','V15/gallery/nappali-konyha','BB21/gallery/nappali-ablak',
];
const photos=sequence.map(key=>{
  const [code,...path]=key.split('/'),home=homes[code];
  const photo=home.gallery.find(g=>g.image===home.slug+'/'+path.join('/'));
  if (!photo) throw new Error('Missing photo '+key);
  return {...photo,home};
});
const pad=n=>String(n).padStart(2,'0');
// Start with a little more of the finished room when its main detail is on the left.
const splitAt = { 'shower-01':27, 'bathroom-01':36, 'loggia-01':34, 'bedroom-01':40 };
const comparisonId = (code,room) => (code.split(' ').at(-1)+'-'+room).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ +/g,'-');

function pairArrows(attr) {
  return [-1,1].map(step=>`<button type="button" ${attr}="${step}" aria-label="${step===1?tx('Következő képpár','Next pair'):tx('Előző képpár','Previous pair')}">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="${step===1?'M3 12h18m-7-7 7 7-7 7':'M21 12H3m7-7-7 7 7 7'}"/></svg>
  </button>`).join('');
}

export function homeComparisons() {
  const label=tx('Felújítások előtte és utána','Renovations before and after');
  // Keep the gallery order independent from the straight-on V15 opener here.
  const slides=[...comparisons];
  const opener=slides.findIndex(({pair})=>pair.pairId==='living-room-00');
  if(opener>0) [slides[0],slides[opener]]=[slides[opener],slides[0]];
  return `<div class="home-tour" id="elotte-utana" role="group" aria-label="${label}">
    ${slides.map(({home,pair},i)=>{
      const code=t(home.title),room=t(pair.room);
      const heading=pair.pairId==='living-room-00' ? tx('Galériás konyha','Loft kitchen') : room;
      return `<div class="home-tour__scene" data-split="${splitAt[pair.pairId] ?? 50}"${i?' hidden':''}>
        <div class="home-tour__title">
          <span class="eyebrow">${esc(code)}</span>
          <h3>${esc(heading)}</h3>
        </div>
        ${BeforeAfterSlider({...pair,room:code+' · '+room,aspect:'4 / 3'}, {showHeading:false,sizes:'(min-width:1280px) 640px, (min-width:900px) 50vw, 94vw'})}
      </div>`;
    }).join('')}
    <div class="home-tour__buttons" hidden>
      <span class="home-tour__count" aria-hidden="true"><span data-current>01</span> / ${pad(slides.length)}</span>
      ${pairArrows('data-turn')}
    </div>
    <span class="visually-hidden" role="status" aria-atomic="true"></span>
  </div>`;
}
const imageButton=(image,alt,sizes,content='')=>`<button type="button" class="ga-photo" data-full="${largest(image)}" data-alt="${esc(alt)}" aria-label="${esc(tx('Nagyítás','Enlarge')+' · '+alt)}">${Picture(image,{alt,sizes})}${content}</button>`;
function scene({home,pair,note},i) {
  const code=t(home.title),room=t(pair.room);
  const visual=BeforeAfterSlider({...pair,aspect:'4 / 3',note:null,room:code+' · '+room},{eager:i===0,sizes:'(min-width:1250px) 750px, (min-width:900px) 58vw, 94vw'});
  const zoom=tx('Képpár nagyítása','Enlarge pair')+' · '+code+' · '+room;
  const anchor=comparisonId(code,room);
  return `<div class="ga-scene" id="${esc(anchor)}" data-scene>
    <div class="ga-visual" data-gallery data-split="${splitAt[pair.pairId] ?? 50}">
      ${visual}
      <button type="button" class="ga-enlarge" aria-label="${esc(zoom)}" title="${esc(zoom)}" data-full="${largest(pair.before)}" data-alt="${esc(code+' · '+tx('Előtte','Before')+' · '+t(pair.altBefore))}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg>
      </button>
      <span hidden data-full="${largest(pair.after)}" data-alt="${esc(code+' · '+tx('Utána','After')+' · '+t(pair.altAfter))}"></span>
    </div>
    <div class="ga-story">
      <a class="eyebrow" href="${href('project:'+home.slug)}">${code} <span aria-hidden="true">↗</span></a>
      <h2>${room}</h2><p>${t(note)}</p>
    </div>
  </div>`;
}
export function galleryPage(){
  const title=tx('Galéria · Lakásfelújítás előtte és utána','Gallery · Apartment renovations before and after');
  const description=tx('Budapesti otthonok felújítás előtt és után. Húzza el a csúszkát, majd nézze meg a kész lakások enteriőrfotóit és az egyedi részleteket.','Compare our Budapest homes before and after renovation, then explore the finished interiors and bespoke details.');
  const finished=tx('kesz-otthonok','finished-homes'), heading=tx('Kész otthonok','Finished homes');
  const body=`<main id="tartalom" tabindex="-1" class="ga-page">
  <section class="wrap ga-top" aria-labelledby="ga-title">
    <div class="ga-heading">
      <div><p class="eyebrow">${tx('Galéria','Gallery')}</p><h1 id="ga-title">${tx('Előtte és utána','Before and after')}</h1></div>
      <a class="link-arrow" href="#${finished}">${heading} <span aria-hidden="true">↓</span></a>
    </div>
    <div class="ga-stage" data-comparisons>
      ${comparisons.map(scene).join('')}
      <div class="ga-paging" hidden>
        <span class="ga-count" aria-hidden="true"><span data-current>01</span> / ${pad(comparisons.length)}</span>
        <span class="visually-hidden" data-status role="status" aria-atomic="true"></span>
        <span class="ga-rule"></span>
        ${pairArrows('data-step')}
      </div>
      <div class="ga-picks" role="group" aria-label="${tx('Képpár választása','Choose a comparison')}" hidden>
        ${comparisons.map(({home,pair},i)=>`<button type="button" aria-pressed="${i===0}" aria-label="${esc(t(home.title)+' · '+t(pair.room))}">${Picture(pair.after,{alt:'',sizes:'(min-width:900px) 96px, 22vw'})}</button>`).join('')}
      </div>
    </div>
  </section>
  <section class="ga-collection" id="${finished}" aria-labelledby="ga-finished">
    <div class="wrap">
      <div class="ga-heading"><h2 id="ga-finished">${heading}</h2>
      <span class="eyebrow">${photos.length} ${tx('fotó','photos')}</span></div>
      <div class="ga-grid" data-gallery>${photos.map(({home,image,alt},i)=>{
        const wide=i%5===0,large=i%10===0||i%10===6;
        return imageButton(image,t(home.title)+' · '+t(alt),`(max-width:680px) ${wide?'95':'47'}vw, (min-width:1400px) ${large?748:520}px, ${large?56:40}vw`,
          `<span aria-hidden="true">${t(home.title)}<b>＋</b></span>`);
      }).join('')}</div>
      <div class="ga-tail"><a class="link-arrow" href="${href('projects')}">${tx('A projektek története','Explore the projects')} →</a>
      <a href="#tartalom">${tx('Vissza az elejére','Back to top')} ↑</a></div>
    </div>
  </section>
  ${ContactCTA({title:tx('Melyik részletet látná szívesen otthon?','What would you love to see in your own home?'),text:tx('Írja meg a projekt kódját és a helyiséget. Megbeszéljük, hogyan illene az ötlet az Ön lakásába.','Tell us the project code and the room. We’ll explore how the idea could work in your home.')})}
  </main>${AccessibleLightbox()}`;
  return {key:'gallery',title:title+' | '+site.name,description,ogImage:'vamhaz-korut/gallery/nappali-galeria',
    jsonLd:[{'@context':'https://schema.org','@type':'ImageGallery',name:title,description,inLanguage:lang,url:site.url+href('gallery'),image:photos.map(photo=>site.url+largest(photo.image))}],body};
}
