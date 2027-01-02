import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { staging, stagingRate, stagingTotal, formatFee } from '../src/assets/value-enhancement.mjs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('both Hungarian price menus link to the home staging slider after the design calculator',()=>{
  const menus=[...read('index.html').matchAll(/<summary>Árak<\/summary>([\s\S]*?)<\/details>/g)];
  assert.equal(menus.length,2);
  for(const [,menu] of menus){
    assert.deepEqual([...menu.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[
      '/lakasfelujitas-budapest/kalkulator/','/lakberendezes/#kalkulator',
      '/erteknoveles/#arak','/projektek/#projekt-koltseg',
    ]);
  }
  const section=read('erteknoveles/index.html').split('id="arak"')[1].split('</section>')[0];
  assert.match(section,/type="range" id="hs-range"/);
});
test('home staging rates decline with size while the total always rises',()=>{
  assert.equal(staging.initial,40);
  for(const [area,rate,fee] of [[15,31900,478500],[20,27900,558000],[40,21900,876000],[60,19900,1194000],[72.5,19210,1392750],[100,18300,1830000],[300,16700,5010000]]){
    assert.equal(stagingRate(area),rate);
    assert.equal(stagingTotal(area),fee);
  }
  for(let n=staging.min+1;n<=staging.max;n++){
    assert.ok(stagingRate(n)<stagingRate(n-1));
    assert.ok(stagingTotal(n)>stagingTotal(n-1));
    assert.equal(stagingRate(n),Math.round(stagingTotal(n)/n));
  }
  for(const invalid of [14,301,0,NaN,Infinity,'60',null]){
    assert.equal(stagingTotal(invalid),null);
    assert.equal(stagingRate(invalid),null);
  }
});
test('home staging starts at 40 m² with the corresponding rate and total in both languages',()=>{
  for(const [lang,path] of [['hu','erteknoveles'],['en','en/sale-preparation']]){
    const html=read(path+'/index.html');
    assert.ok(html.includes('data-preparation-fee'));
    assert.match(html, /src="\/assets\/value\.js\?v=/);
    assert.match(html, /for="hs-range"/);
    assert.match(html, /id="hs-range" min="15" max="300" step="1" value="40"/);
    assert.ok(html.includes('data-rate>'+formatFee(stagingRate(staging.initial),lang)+'/m²'));
    assert.ok(html.includes(formatFee(stagingTotal(staging.initial),lang)));
    assert.ok(html.includes('href="#hs-form"')&&html.includes('id="hs-form"'));
  }
});
test('both languages expose discoverable, indexable pages with matching FAQ and accessible enquiry forms',()=>{
  for(const [route,other,home,services,privacy] of [
    ['/erteknoveles/','/en/sale-preparation/','index.html','szolgaltatasok/index.html','adatkezeles/index.html'],
    ['/en/sale-preparation/','/erteknoveles/','en/index.html','en/services/index.html','en/privacy/index.html'],
  ]) {
    const html=read(route.slice(1)+'index.html');
    assert.ok(html.includes(`<link rel="canonical" href="https://urbanflipstudio.com${route}">`));
    assert.ok(html.includes(`href="https://urbanflipstudio.com${other}"`));
    assert.ok(read('sitemap.xml').includes(`https://urbanflipstudio.com${route}`));
    for(const entry of [home,services]) assert.ok(read(entry).includes(`href="${route}"`));
    const json=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).flat();
    assert.ok(json.some(j=>j['@type']==='Service'&&j.url===`https://urbanflipstudio.com${route}`));
    const faq=json.find(j=>j['@type']==='FAQPage');
    assert.equal(faq.mainEntity.length,7);
    for(const q of faq.mainEntity){ assert.ok(html.includes(q.name));assert.ok(html.includes(q.acceptedAnswer.text)); }
    assert.ok(html.includes('data-preparation-form'));
    assert.ok(html.includes('data-mailto="martin@urbanflipstudio.com"'));
    assert.ok(!html.includes('formsubmit.co'));
    for(const id of ['value-name','value-email','value-location','value-condition','value-consent']) {
      assert.match(html,new RegExp(`id="${id}"[^>]*required`));
      assert.ok(html.includes(`for="${id}"`));
    }
    assert.ok(html.includes('name="_honey"'));
    assert.ok(html.includes('role="status" aria-live="polite"'));
    assert.ok(read(privacy).includes(route.startsWith('/en')?'sale-preparation':'Home Staging'));
    assert.ok(html.indexOf('id="value-faq-title"')<html.indexOf('id="egyeztetes"'));
    assert.doesNotMatch(html,/jutalék|saját költség|after commission|we pay upfront|pay after selling/i);
    assert.ok(html.includes('Home Staging')&&html.includes('hs-area')&&html.includes('hs-purpose'));
    assert.match(html,/kedvezőbb a négyzetméterár|lower the rate per square metre/i);
    assert.doesNotMatch(html,/fix négyzetméterár|fixed rate per square metre/i);
  }
});
test('both languages show four work types with PS3 last and no homepage prices',()=>{
 for(const root of ['','en/']){
  const home=read(root+'index.html'),work=read(root+(root?'projects':'projektek')+'/index.html');
  for(const page of [home,work]){
   assert.deepEqual([...page.matchAll(/class="p-code">(?:Projekt|Project) (\w+)</g)].map(m=>m[1]),['V15','G14','BB21','PS3']);
   assert.doesNotMatch(page,/Vámház|Gőzmozdony|Balázs Béla|Pecz Samu|Kárpát utca|Köki|vamhaz|gozmozdony|balazs-bela|pecz-samu/i);
  }
  assert.doesNotMatch(home,/Négy projekt bruttó irányára|Gross estimates for four projects|52,2 millió|project-costs__grid/);
  assert.match(work,/id="projekt-koltseg"/);
 }
});
test('full and partial work are distinct, six steps have anonymised plans and local calculator',()=>{
 const html=read('lakasfelujitas-budapest/index.html');
 assert.ok(html.indexOf('id="teljes"')<html.indexOf('id="reszleges"')&&html.indexOf('id="reszleges"')<html.indexOf('id="ufquick"'));
 assert.equal((html.match(/<details name="build-walk"/g)||[]).length,6);
 assert.equal((html.match(/data-mode="slider"/g)||[]).length,2);
 for(const plan of ['bontas','alaprajz','legtechnika','villany','viz','galeria'])assert.ok(html.includes('href="/images/plans/v15/'+plan+'.webp"'));
});
test('design walkthrough comes before the PS3 cost section',()=>{
 for(const path of ['lakberendezes/','en/interior-design/']){
  const html=read(path+'index.html'),plans=html.indexOf('id="id-walk-title"');
  assert.ok(plans>0&&plans<html.indexOf('id="projekt-koltseg-title"'));
 }
});
test('old project paths have safe on-site redirects',()=>{
 for(const slug of ['vamhaz-korut','balazs-bela-utca','pecz-samu-utca','gozmozdony-utca']){
  const old=read('projektek/'+slug+'/index.html');
  assert.match(old,/https:\/\/urbanflipstudio.com\/projektek\/[a-z0-9]+\//);
  assert.doesNotMatch(old,/content="0; url=\/\//);
 }
});
