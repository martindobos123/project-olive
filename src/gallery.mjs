import { projects } from './data/projects.mjs';
import { site } from './data/site.mjs';
import { lang, href, t } from './i18n.mjs';
import { esc, largest, Picture, BeforeAfterSlider, AccessibleLightbox, ContactCTA } from './components.mjs';

const tx = (hu,en) => t({hu,en});
const project = slug => projects.find(p => p.slug === slug);
const homes = { V15:project('vamhaz-korut'), G14:project('gozmozdony-utca'), BB21:project('balazs-bela-utca') };

// Keep the original display mode and framing for each documented viewpoint.
const scenes = [
  ['V15','living-room-00','A régi ajtó helyén ma a konyha áll. Fölötte az acélszerkezetű galérián alakítottuk ki a hálót.','The kitchen now stands where the doorway used to be. We built a bedroom on a steel mezzanine above it.'],
  ['BB21','bedroom-01','A sötét falat meleg bézsre festettük. A faágyat világos, kárpitozott ágyra cseréltük.','Warm beige replaced the dark feature wall. A bed with a pale upholstered headboard replaced the dark wooden frame.'],
  ['G14','kitchen-01','Az L alakú konyhában az ablak felől kap fényt a munkapult. A magas szekrény a hátsó sarokba került.','Daylight falls across the L-shaped worktop. We placed the tall cabinet in the far corner.'],
  ['BB21','living-room-01','A zöld kanapé helyére világos, ívelt kanapét tettünk. Az ajtó másik oldalán egy olvasósarkot alakítottunk ki.','A curved cream sofa replaced the green one. We made a reading corner on the other side of the door.'],
  ['BB21','kitchen-01','A fekete szekrényeket világosra cseréltük. Az új konyhában a hűtő is a bútorfront mögé került.','Pale fronts replaced the black cabinets. The fridge now sits behind a matching door.'],
  ['G14','bathroom-01','A keskeny fürdő végébe került a kád. Az ajtó mellett egymással szemben kapott helyet a mosdó és a mosógép.','The bath sits across the far end of this narrow room. The vanity and washing machine face each other near the door.'],
  ['BB21','bathroom-01','A mosdó alá lebegő szekrény került. Alatta egészen a falig látszik a mintás padló.','The wall-mounted vanity leaves the patterned floor visible all the way to the wall.'],
  ['BB21','loggia-01','A loggia egyik végébe függőfotel került, mellette az étkezőasztal körül is kényelmesen el lehet férni.','A hanging chair fits at one end of the balcony, with plenty of space around the dining table.'],
  ['V15','shower-01'],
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
  'V15/gallery/nappali-galeria','BB21/gallery/olvasosarok',
  'G14/gallery/konyha-reszlet','V15/gallery/galeria-haloszoba','BB21/gallery/etkezo',
  'V15/gallery/furdo-mosdo','G14/gallery/nappali',
  'BB21/gallery/haloszoba','V15/gallery/fenyakna','BB21/gallery/konyha-reszlet',
  'BB21/gallery/nappali','V15/gallery/galeria-kad',
  'G14/gallery/haloszoba-uvegfal','BB21/gallery/furdo-kad','V15/gallery/eloszoba',
  'BB21/gallery/nappali-kanape','V15/gallery/konyha',
  'G14/gallery/etkezo','V15/gallery/furdo-zuhany','BB21/gallery/loggia',
  'V15/gallery/nappali-ablakok','G14/after/haloszoba',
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
const imageButton=(image,alt,sizes,content='')=>`<button type="button" class="ga-photo" data-full="${largest(image)}" data-alt="${esc(alt)}" aria-label="${esc(tx('Nagyítás','Enlarge')+' · '+alt)}">${Picture(image,{alt,sizes})}${content}</button>`;
function scene({home,pair,note},i) {
  const code=t(home.title),room=t(pair.room),slide=pair.displayMode==='slider';
  const visual=slide
    ? BeforeAfterSlider({...pair,note:null,room:code+' · '+room},{eager:i===0,sizes:'(min-width:1250px) 750px, (min-width:900px) 58vw, 94vw'})
    : `<div class="ga-duo" data-view="${pair.pairId}" data-gallery>${['Before','After'].map((side,j)=>{
        const label=j?tx('Utána','After'):tx('Előtte','Before');
        return imageButton(pair[side.toLowerCase()],code+' · '+label+' · '+t(pair['alt'+side]),'(min-width:900px) 30vw, 48vw',`<span class="ba__label">${label}</span>`);
      }).join('')}</div>`;
  const anchor=(code.split(' ').at(-1)+'-'+room).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ +/g,'-');
  return `<div class="ga-scene" id="${esc(anchor)}" data-scene>
    <div class="ga-visual">${visual}</div>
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
        <button type="button" data-step="-1" aria-label="${tx('Előző képpár','Previous pair')}">←</button>
        <button type="button" data-step="1" aria-label="${tx('Következő képpár','Next pair')}">→</button>
      </div>
      <div class="ga-picks" role="group" aria-label="${tx('Képpár választása','Choose a comparison')}" hidden>
        ${comparisons.map(({home,pair},i)=>`<button type="button" aria-pressed="${i===0}" aria-label="${esc(t(home.title)+' · '+t(pair.room))}">${Picture(pair.after,{alt:'',sizes:'(min-width:900px) 130px, 30vw'})}</button>`).join('')}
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
