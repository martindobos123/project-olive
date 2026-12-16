import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('both languages put pricing after plans and the quote form directly after pricing',()=>{
  for (const [file,route] of [['lakberendezes/index.html','/lakberendezes/'],['en/interior-design/index.html','/en/interior-design/']]) {
    const html = read(file);
    assert.ok(html.indexOf('id="tervek"') < html.indexOf('id="kalkulator"'));
    assert.ok(html.indexOf('id="kalkulator"') < html.indexOf('id="ajanlatkeres"'));
    assert.match(html,/<\/section><section[^>]*id="ajanlatkeres"/);
    const nav = html.match(/<nav class="nav"[^>]*>(.*?)<\/nav>/s)[1];
    assert.equal([...nav.matchAll(/href="([^"]+)"/g)][3][1],route);
    assert.equal((html.match(/id="contact-form"/g)||[]).length,1);
    assert.equal((html.match(/href="#ajanlatkeres" data-quote=/g)||[]).length,3);
    for (const name of ['nev','email','helyszin','alapterulet','szolgaltatas','leiras','hozzajarulas']) {
      assert.match(html,new RegExp('name="'+name+'"[^>]*required'));
    }
  }
});

test('calculator carries package and area into the enquiry and handles bespoke sizes',()=>{
  const listeners = new Map();
  function element(value='') {
    return {value,textContent:'',validity:{valid:true},addEventListener(type,fn){listeners.set(this.id+':'+type,fn);},setAttribute(){}};
  }
  const nodes = Object.fromEntries(['id-area','id-number','iq-alapterulet','iq-csomag','iq-summary','iq-estimate','contact-form'].map(id=>[id,{...element(id==='id-area'?'54':''),id}]));
  const packages = ['Concept Design','Complete Design','Turnkey'];
  const choice = nodes['iq-csomag'];
  choice.querySelector = s => ({value:packages[Number(s.match(/\d/)[0])]});
  Object.defineProperty(choice,'selectedOptions',{get(){return [{getAttribute(){const i=packages.indexOf(choice.value);return i<0?null:String(i);}}];}});
  const prices = Array.from({length:3},()=>element());
  const units = Array.from({length:3},()=>element());
  const links = Array.from({length:3},(_,i)=>({...element(),id:'quote'+i,getAttribute:()=>String(i)}));
  const context = {Intl,setTimeout,document:{documentElement:{lang:'hu'},querySelector(s){
    if(s.startsWith('#'))return nodes[s.slice(1)];
    if(!s.match(/\d/))return null;const index=Number(s.match(/\d/)[0]);return s.includes('data-price')?prices[index]:units[index];
  },querySelectorAll:()=>links}};
  vm.runInNewContext(read('src/assets/interior.mjs').replace(/export /g,''),context);
  nodes['id-area'].value='200';listeners.get('id-area:input')();
  listeners.get('quote1:click')();
  assert.equal(nodes['iq-alapterulet'].value,'60');
  assert.equal(choice.value,'Complete Design');
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(926460)+' Ft');
  nodes['iq-alapterulet'].value='54';listeners.get('iq-alapterulet:input')();
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(840114)+' Ft');
  for(const area of ['9','201']) {
    nodes['iq-alapterulet'].value=area;listeners.get('iq-alapterulet:input')();
    assert.equal(nodes['iq-estimate'].value,'Egyedi ajánlat szükséges');
  }
  nodes['iq-alapterulet'].value='';listeners.get('iq-alapterulet:input')();
  assert.equal(nodes['iq-estimate'].value,'');
});

test('quote draft includes package, area and fee, respects validation and does not send data',()=>{
  for (const lang of ['hu','en']) {
    const handlers = {};
    const status = {textContent:''};
    const form = {reportValidity:()=>true,addEventListener:(type,fn)=>handlers[type]=fn,querySelector:()=>status,getAttribute:key=>({'data-mailto':'martin@urbanflipstudio.com','data-subject':'Interior design enquiry — '})[key]};
    const data = new Map([['nev','Test & Name'],['email','test@example.com'],['helyszin','Budapest'],['szolgaltatas','Complete Design'],['alapterulet','54'],['kalkulalt_dij','1 273 460 Ft'],['leiras','Living room & kitchen']]);
    const context = {document:{documentElement:{lang},querySelector:()=>null,getElementById:id=>id==='contact-form'?form:null,querySelectorAll:()=>[]},window:{location:{href:''}},FormData:class{get(k){return data.get(k);}},fetch:()=>assert.fail('The request must remain an email draft')};
    vm.runInNewContext(read('src/assets/site.js'),context);
    handlers.submit({preventDefault(){}});
    const url = new URL(context.window.location.href);
    assert.equal(url.protocol,'mailto:');
    assert.equal(url.pathname,'martin@urbanflipstudio.com');
    assert.equal(url.searchParams.get('subject'),'Interior design enquiry — Budapest');
    for (const value of ['Test & Name','Complete Design','54','1 273 460 Ft','Living room & kitchen']) assert.ok(url.searchParams.get('body').includes(value));
    assert.match(status.textContent,/pre-filled|előre kitöltött/);
    form.reportValidity=()=>false;context.window.location.href='';handlers.submit({preventDefault(){}});
    assert.equal(context.window.location.href,'');
  }
});
