import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { comparisons } from '../src/gallery.mjs';

const read = file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');

for (const [prefix,url] of [['','/galeria/'],['en/','/en/gallery/']]) {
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
    assert.equal(page.match(/data-mode="slider"/g).length,comparisons.filter(c=>c.pair.displayMode==='slider').length);
    assert.doesNotMatch(page,/vamhaz|gozmozdony|balazs-bela|pecz-samu|Vámház|Gőzmozdony|Balázs Béla|Pecz Samu/i);
    const collection=page.split('class="ga-grid" data-gallery>')[1].split('</div>')[0];
    const urls=[...collection.matchAll(/data-full="([^"]+)"/g)].map(m=>m[1]);
    assert.ok(urls.length>=24);
    assert.equal(urls.length,new Set(urls).size);
    assert.ok(urls.every(u=>/\/(gallery|after)\//.test(u)));
    const ld=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(ld['@type'],'ImageGallery');
    assert.deepEqual(ld.image,urls.map(url=>'https://urbanflipstudio.com'+url));
    assert.equal((page.match(/id="lightbox"/g)||[]).length,1);
  });
}
