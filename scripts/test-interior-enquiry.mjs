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
    assert.ok([...nav.matchAll(/href="([^"]+)" aria-current="page"/g)].some(([,url])=>url===route));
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
  const nodes = Object.fromEntries(['id-area','id-number','iq-alapterulet','iq-csomag','iq-summary','iq-estimate','contact-form','id-3d-0','id-3d-1','id-3d-2','id-3d-inline-0','id-3d-inline-1','id-3d-inline-2','iq-3d','iq-3d-group','iq-visualisation'].map(id=>[id,{...element(id==='id-area'?'54':''),id}]));
  const toggles=[0,1,2].flatMap(i=>['id-3d-','id-3d-inline-'].map(prefix=>Object.assign(nodes[prefix+i],{checked:true,getAttribute:()=>String(i)})));
  nodes['iq-3d'].checked=true;
  const packages = ['Alaprajz és stílustervezés','Teljes lakberendezés','Kulcsrakész berendezés'];
  const choice = nodes['iq-csomag'];
  choice.querySelector = s => ({value:packages[Number(s.match(/\d/)[0])]});
  Object.defineProperty(choice,'selectedOptions',{get(){return [{getAttribute(){const i=packages.indexOf(choice.value);return i<0?null:String(i);}}];}});
  const prices = Array.from({length:3},()=>element());
  const units = Array.from({length:3},()=>element());
  const links = Array.from({length:3},(_,i)=>({...element(),id:'quote'+i,getAttribute:()=>String(i)}));
  const context = {Intl,setTimeout,document:{documentElement:{lang:'hu'},querySelector(s){
    if(s.startsWith('#'))return nodes[s.slice(1)];
    if(!s.match(/\d/))return null;const index=Number(s.match(/\d/)[0]);return s.includes('data-price')?prices[index]:units[index];
  },querySelectorAll:s=>s==='[data-3d]'?toggles:links}};
  vm.runInNewContext(read('src/assets/interior.mjs').replace(/export /g,''),context);
  nodes['id-area'].value='200';listeners.get('id-area:input')();
  listeners.get('quote1:click')();
  assert.equal(nodes['iq-alapterulet'].value,'60');
  assert.equal(choice.value,'Teljes lakberendezés');
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(1401400)+' Ft');
  nodes['iq-alapterulet'].value='54';listeners.get('iq-alapterulet:input')();
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(1272460)+' Ft');
  assert.equal(nodes['iq-3d-group'].hidden,false);
  assert.equal(nodes['iq-3d'].disabled,false);
  nodes['id-3d-inline-1'].checked=false;listeners.get('id-3d-inline-1:change')();
  assert.equal(nodes['id-3d-1'].checked,false);
  assert.equal(nodes['id-3d-inline-0'].checked,true);
  assert.equal(nodes['id-3d-inline-2'].checked,true);
  assert.equal(nodes['iq-alapterulet'].value,'54');
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(975460)+' Ft');
  assert.equal(nodes['iq-visualisation'].value,'3D látványtervek nélkül');
  assert.equal(nodes['iq-3d'].checked,false);
  nodes['iq-3d'].checked=true;listeners.get('iq-3d:change')();
  assert.equal(nodes['id-3d-1'].checked,true);
  assert.equal(nodes['id-3d-inline-1'].checked,true);
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(1272460)+' Ft');
  choice.value=packages[0];listeners.get('iq-csomag:change')();
  assert.equal(nodes['iq-3d-group'].hidden,false);assert.equal(nodes['iq-3d'].disabled,false);
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(967460)+' Ft');
  choice.value=packages[2];listeners.get('iq-csomag:change')();
  assert.equal(nodes['iq-estimate'].value,new Intl.NumberFormat('hu-HU').format(1699460)+' Ft');
  assert.match(nodes['iq-visualisation'].value,/5 500/);
  for(const index of [0,2]) {
    choice.value=packages[index];listeners.get('iq-csomag:change')();
    const before=nodes['iq-estimate'].value;
    nodes['id-3d-'+index].checked=false;listeners.get('id-3d-'+index+':change')();
    assert.notEqual(nodes['iq-estimate'].value,before);
    assert.equal(nodes['iq-3d'].checked,false);
    assert.equal(nodes['id-3d-inline-'+index].checked,false);
    assert.equal(nodes['id-3d-1'].checked,true);
    nodes['iq-3d'].checked=true;listeners.get('iq-3d:change')();
    assert.equal(nodes['iq-estimate'].value,before);
    assert.equal(nodes['id-3d-inline-'+index].checked,true);
  }
  choice.value=packages[1];listeners.get('iq-csomag:change')();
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
    const form = {elements:{namedItem:()=>({value:''})},reportValidity:()=>true,addEventListener:(type,fn)=>handlers[type]=fn,querySelector:()=>status,getAttribute:key=>({'data-mailto':'martin@urbanflipstudio.com','data-subject':'Interior design enquiry — '})[key]};
    const data = new Map([['nev','Test & Name'],['email','test@example.com'],['helyszin','Budapest'],['szolgaltatas','Complete Design'],['alapterulet','54'],['kalkulalt_dij','971 460 Ft'],['latvanyterv','3D nélkül'],['felujitas','Külön felújítási ajánlatot kérek'],['leiras','Living room & kitchen']]);
    const context = {document:{createElement:()=>({addEventListener(){}}),documentElement:{lang},querySelector:()=>null,getElementById:id=>id==='contact-form'?form:null,querySelectorAll:()=>[]},window:{location:{href:''}},FormData:class{get(k){return data.get(k);}},fetch:()=>assert.fail('The request must remain an email draft')};
    vm.runInNewContext(read('src/assets/site.js'),context);
    handlers.submit({preventDefault(){}});
    const url = new URL(context.window.location.href);
    assert.equal(url.protocol,'mailto:');
    assert.equal(url.pathname,'martin@urbanflipstudio.com');
    assert.equal(url.searchParams.get('subject'),'Interior design enquiry — Budapest');
    for (const value of ['Test & Name','Complete Design','54','971 460 Ft','3D nélkül','Külön felújítási ajánlatot kérek','Living room & kitchen']) assert.ok(url.searchParams.get('body').includes(value));
    assert.match(status.textContent,/pre-filled|előre kitöltött/);
    form.reportValidity=()=>false;context.window.location.href='';handlers.submit({preventDefault(){}});
    assert.equal(context.window.location.href,'');
  }
});

test('both languages expose selected-by-default 3D and carry the option into enquiry fields',()=>{for(const file of ['lakberendezes/index.html','en/interior-design/index.html']){const html=read(file);const cards=[...html.matchAll(/<article class="id-card[^"]*">(.*?)<\/article>/gs)];assert.equal(cards.length,3);for(const [i,card] of cards.entries()){assert.match(card[1],/data-3d="[012]" type="checkbox" checked/);assert.ok(card[1].indexOf('</ul>')<card[1].indexOf('class="id-3d-option"'));}assert.equal((html.match(/data-3d="[012]"/g)||[]).length,6);assert.equal((html.match(/data-3d-status="[012]"/g)||[]).length,3);assert.doesNotMatch(html,/<dd>\+ /);assert.match(html,/id="iq-3d" checked disabled/);assert.match(html,/name="latvanyterv"/);assert.match(html,/data-design-price/);assert.match(html,/data-3d-price/);assert.ok(!html.includes('Concept Design'));}const hu=read('lakberendezes/index.html');for(const name of ['Alaprajz és stílustervezés','Teljes lakberendezés','Kulcsrakész berendezés'])assert.ok(hu.includes(name));assert.doesNotMatch(hu,/Complete Design|Turnkey/);});
