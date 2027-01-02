import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { comparisons } from '../src/gallery.mjs';
import { projects } from '../src/data/projects.mjs';

const read = file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');

test('all project comparisons appear once, with the V15 corner first and kitchen fifth',()=>{
  assert.equal(comparisons.length,14);
  const projectPhotos=projects.flatMap(p=>p.beforeAfter.map(pair=>pair.before));
  assert.deepEqual(comparisons.map(c=>c.pair.before).sort(),projectPhotos.sort());
  assert.equal(comparisons[0].pair.before,'vamhaz-korut/before/nappali');
  assert.equal(comparisons[4].pair.before,'vamhaz-korut/before/nappali-szemben');
});

for (const [prefix,url] of [['','/galeria/'],['en/','/en/gallery/']]) {
  test('homepage opens with the straight-on kitchen pair and keeps only titles and controls '+url,()=>{
    const home=read(prefix+'index.html');
    const tour=home.split('class="home-tour"')[1].split('</section>')[0];
    const gallery=read(url.slice(1)+'index.html');
    const sources=html=>[...html.matchAll(/<img src="([^"]+\/before\/[^"]+)"/g)].map(m=>m[1]);
    const photos=sources(tour);
    assert.match(photos[0],/v15\/before\/nappali-szemben-/);
    assert.match(photos[4],/v15\/before\/nappali-\d/);
    assert.deepEqual(photos.sort(),sources(gallery).sort());
    assert.doesNotMatch(tour,/<a |<p>|Teljes galéria|Full gallery/);
    assert.ok(tour.indexOf('class="home-tour__buttons"')>tour.lastIndexOf('class="ba__pair"'));
    assert.equal(gallery.match(/class="ga-story"[\s\S]*?<\/h2><p>[^<]+<\/p>/g).length,14);
    assert.match(tour,/data-turn="-1"/);
    assert.match(tour,/data-turn="1"/);
    assert.equal(tour.match(/data-mode="slider"/g).length,comparisons.length);
    assert.equal(tour.match(/data-split="\d+" hidden/g).length,comparisons.length-1);
    assert.equal(tour.match(/loading="lazy"/g).length,comparisons.length*2);
    assert.ok(home.indexOf('/assets/home.js')>home.indexOf('/assets/site.js'));
  });

  test('gallery links, photographs and slider modes '+url,()=>{
    const page=read(url.slice(1)+'index.html');
    const home=read(prefix+'index.html');
    for (const id of ['class="nav"', 'id="mnav"']) {
      const menu=home.split(id)[1].split('</nav>')[0];
      assert.ok(menu.includes('href="'+url+'"'));
    }
    assert.ok(read('sitemap.xml').includes('<loc>https://urbanflipstudio.com'+url+'</loc>'));
    assert.equal(page.match(/data-scene>/g).length,comparisons.length);
    const keys=[...page.matchAll(/class="ga-scene" id="([^"]+)" data-scene>/g)].map(m=>m[1]);
    assert.equal(new Set(keys).size,comparisons.length);
    const id=prefix?'v15-bathroom':'v15-furdoszoba';
    const bath=page.split('id="'+id+'" data-scene>')[1].split('class="ga-story"')[0];
    assert.match(bath,/data-full="\/images\/projects\/v15\/before\/furdo-.*?"/);
    assert.match(bath,/data-full="\/images\/projects\/v15\/gallery\/furdo-zuhany-.*?"/);
    assert.equal(page.match(/data-mode="slider"/g).length,14);
    assert.equal(page.match(/class="ga-enlarge"/g).length,14);
    const listing=prefix?'en/projects/':'projektek/';
    for (const [id,n] of [['bb21',5],['g14',5],['v15',4]]) {
      const project=read(listing+id+'/index.html');
      assert.equal(project.match(/data-mode="slider"/g).length,n);
    }
    for (const html of [home,read(listing+'index.html')]) {
      assert.equal(html.match(/class="pcard__compare"><figure class="ba" data-mode="slider"/g).length,3);
    }
    assert.doesNotMatch(page,/vamhaz|gozmozdony|balazs-bela|pecz-samu|Vámház|Gőzmozdony|Balázs Béla|Pecz Samu/i);
    const collection=page.split('class="ga-grid" data-gallery>')[1].split('</div>')[0];
    const urls=[...collection.matchAll(/data-full="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(urls.length,30);
    assert.match(urls[0],/v15\/gallery\/nappali-ablakok-/);
    assert.match(urls[4],/v15\/gallery\/nappali-galeria-/);
    assert.equal(urls.length,new Set(urls).size);
    assert.ok(urls.every(u=>/\/(gallery|after)\//.test(u)));
    const ld=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(ld['@type'],'ImageGallery');
    assert.deepEqual(ld.image,urls.map(url=>'https://urbanflipstudio.com'+url));
    assert.equal((page.match(/id="lightbox"/g)||[]).length,1);
  });
}
