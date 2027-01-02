import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tradeServices } from '../src/data/services.mjs';
const read = f => readFileSync(new URL('..' + f, import.meta.url), 'utf8');
for (const [lang,home,url,other,catalog,contact,sell,buy] of [
  ['hu','/','/ingatlan-adasvetel/','/en/buying-and-selling/','/szolgaltatasok/','/kapcsolat/','eladas','vasarlas'],
  ['en','/en/','/en/buying-and-selling/','/ingatlan-adasvetel/','/en/services/','/en/contact/','sell','buy'],
]) {
  const page=read(url+'index.html');
  test(url+' is in both menus, the services catalogue and the bilingual sitemap',()=>{
    assert.equal(read(home+'index.html').split('href="'+url+'"').length-1,2);
    assert.ok(read(catalog+'index.html').includes('class="btn btn--solid" href="'+url+'"'));
    assert.ok(read('/sitemap.xml').includes('<loc>https://urbanflipstudio.com'+url+'</loc>'));
    assert.ok(page.includes('rel="canonical" href="https://urbanflipstudio.com'+url+'"'));
    assert.ok(page.includes('hreflang="'+(lang==='hu'?'en':'hu')+'" href="https://urbanflipstudio.com'+other+'"'));
    assert.equal((page.match(/<h1>/g)||[]).length,1);
    assert.doesNotMatch(page,/noindex|vamhaz|gozmozdony|Vámház|Gőzmozdony/i);
    assert.match(page,/images\/projects\/v15\/before\/nappali-/);
    assert.match(page,/images\/projects\/v15\/before\/konyha-/);
    assert.match(page,/data-mode="slider"/);
    assert.match(page,/images\/projects\/g14\/after\/konyha-/);
    assert.match(page,/Sürgősen eladó olcsó ingatlanok/);
    assert.match(page,lang==='hu'?/közvetítői jutalékunkat/:/brokerage fee/);
  });
  test(url+' gives sellers and investors distinct enquiry subjects and preserves the callback flow',()=>{
    assert.equal(page.split('id="contact-form"').length-1,1);
    for(const [role,id] of [['sell',sell],['buy',buy]]){
      const label=tradeServices[role][lang];
      assert.ok(page.includes('href="#'+id+'" data-interest="'+role+'"'));
      assert.ok(page.includes('id="'+id+'"'));
      assert.ok(page.includes('href="#erdeklodes" data-interest="'+role+'"'));
      assert.ok(page.includes('name="szolgaltatas" data-property="'+role+'" value="'+label+'" required'));
      assert.ok(read(contact+'index.html').includes('<option>'+label+'</option>'));
    }
    assert.ok(page.includes('data-endpoint="https://formspree.io/'));
    assert.ok(page.includes('name="valasz" value="callback"'));
    assert.ok(page.includes('name="hozzajarulas" type="checkbox" required'));
    assert.doesNotMatch(page,/id="quote-context"|id="ufquick"|name="kezdes"/);
  });
}
