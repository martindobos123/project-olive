import {projectMatch} from './project-match.js?v=aa56ed72';
import {estimateRenovation,largeRefreshThreshold,renovationOptions} from './renovation-prices.js?v=123f482d';
import {priceBreakdown,packageNames,visualisationRate} from './interior.js?v=6cf3e9b1';
(()=>{
const root=document.querySelector('#ufquick');
if(!root)return;
const demo=root.hasAttribute('data-demo');
const types=[
 ['Lakásfrissítés','Festés, padló és kisebb javítások','balazs-bela-utca/gallery/nappali-kanape'],
 ['Részleges felújítás','Új konyha, fürdőszoba vagy mindkettő','balazs-bela-utca/after/konyha'],
 ['Teljes felújítás','Bontás, új gépészet és burkolatok','vamhaz-korut/gallery/nappali-konyha']
];
const homes=['Panel','Csúsztatott zsalus','Téglalakás','Nagypolgári lakás','Új építésű lakás','Egyéb / nem tudom'];
const goals=['Saját otthon','Hosszú távú kiadás','Rövid távú kiadás','Eladás előtti értéknövelés','Vásárlás előtt tájékozódom'];
const designs=['Nem kérek','Tervezést kérek','Tervezést és bútorozást kérek','Még nem tudom'];
const rooms=['Nappali','Hálószoba','Konyha','Fürdőszoba','Külön WC','Előszoba','Gyerekszoba','Erkély'];
const titles=['Milyen felújítást tervez?','Milyen típusú a lakás?','Mi a célja a lakással?','Szeretne lakberendezést is?','Hova küldhetjük a kalkulációt?','Melyik helyiség újul meg?','Pontosítaná az elképzelését?','Köszönjük!'];
let choosingScope=false,scope;
const visited=new Set();
function event(name){
 if(demo||visited.has(name))return;
 visited.add(name);window.ufsMeasurement?.stage?.('calc_'+name);
}
let step=0,area=60,type,home,goal,design,id,email='',states={},extras={},pending=false;
const $=s=>root.querySelector(s);
const button=(id,label)=>'<button type="button" class="qsubmit" id="'+id+'">'+label+' →</button>';
const option=()=>renovationOptions[type][scope];
const estimate=()=>estimateRenovation(option(),area,home===0);
const scopeUnit=()=>option().unit==='area'
  ? estimate().map(amount=>Math.round(amount/area).toLocaleString('hu-HU')).join('–')+' Ft/m²'
  : 'Helyiségenkénti becslés';
const money=n=>new Intl.NumberFormat('hu-HU').format(n)+' Ft';
const needsDesign=()=>design===1||design===2;
let furnishing=null;
function designSummary(){
 if(!furnishing || furnishing.pack===null)return [];
 const {size,pack,render}=furnishing;
 const fee=priceBreakdown(size,pack,render);
 return [packageNames(true)[pack]+' · '+size+' m²','Alapdíj: '+money(fee.base),'3D látványtervezés: '+(render?money(fee.visualisation):'nem kérek'),'Lakberendezés összesen: '+money(fee.total),'Felújítás és lakberendezés együtt: '+estimate().map(n=>money(n+fee.total)).join(' – ')];
}
function updateTotal(){
 const amount=$('.qsum strong'),label=$('.qsum span');
 if(!amount||!label)return;
 if(furnishing && furnishing.pack!==null){
 const {size,pack,render}=furnishing;
 const fee=priceBreakdown(size,pack,render).total;
 amount.textContent=estimate().map(n=>((n+fee)/1000000).toLocaleString('hu-HU',{minimumFractionDigits:2,maximumFractionDigits:2})).join('–')+' M Ft';
 label.textContent='Felújítás + lakberendezés';
 }else{
 amount.textContent=band();label.textContent=scopeUnit();
 }
}
function designPanel(){
 if(!needsDesign())return;
 furnishing??={size:area,pack:null,render:true};
 const f=furnishing;
 const descriptions=['Méretezett 2D alaprajz, színek, anyagok és stílusjavaslatok.','Felmérés, alaprajzváltozatok, konyhatervezés és részletes beszerzési lista.','A teljes tervezés mellett a beszerzést, szállítást és berendezést is megszervezzük.'];
 const panel=$('#qdesign');
 panel.innerHTML=`<h3>Lakberendezési kalkulátor</h3>
 <p>Mekkora területet szeretne berendezni?</p>
 <div class="qdsize"><input aria-label="Berendezendő terület" type="range" min="10" max="200" value="${f.size}"><input type="number" aria-label="Terület négyzetméterben" min="10" max="200" required value="${f.size}"> m²</div>
 <label><input type="checkbox" ${f.render?'checked':''}> 3D látványtervek és 360°-os nappalipanoráma (+${money(visualisationRate)}/m²)</label>
 <p>Válasszon csomagot a közös becsléshez.</p><div class="qdgrid">${packageNames(true).map((name,i)=>`<button data-plan="${i}" aria-pressed="${f.pack===i}"><strong>${name}</strong><span>${descriptions[i]}</span><span class="qdfee"></span><b></b><span class="qdmark"></span></button>`).join('')}</div>
 <button class="qback" id="qnone">Most csomag nélkül kérem</button>
 <div aria-live="polite" id="qtotal"></div><small>A bruttó szolgáltatási díj a bútorok, gépek és anyagok vételárát nem tartalmazza. <a href="/lakberendezes/#kalkulator" target="_blank" rel="noopener">Részletes csomagtartalom ↗</a></small>`;
 const range=$('#qdesign input[type=range]'),number=$('#qdesign input[type=number]'),toggle=$('#qdesign input[type=checkbox]');
 const refresh=()=>{
 const valid=number.validity.valid;updateTotal();
 $('#qsend').disabled=!valid;
 panel.querySelectorAll('[data-plan]').forEach((btn,i)=>{
 const fee=priceBreakdown(f.size,i,f.render);
 btn.disabled=!valid;
 btn.setAttribute('aria-pressed',String(i===f.pack));
 btn.querySelector('.qdfee').textContent=valid?'Alapdíj '+money(fee.base)+(f.render?' + 3D '+money(fee.visualisation):''):'';
 btn.querySelector('b').textContent=valid?money(fee.total):'';
 btn.querySelector('.qdmark').textContent=i===f.pack?'✓ Kiválasztva':'Ezt választom';
 });
 $('#qtotal').textContent=!valid?'Adjon meg 10 és 200 közötti egész számot.':f.pack===null?'A felújítási becsléshez még nem adtunk lakberendezési díjat.':designSummary().slice(-2).join('\n');
 };
 range.oninput=()=>{number.value=range.value;f.size=+range.value;refresh()};
 number.oninput=()=>{if(number.validity.valid){range.value=number.value;f.size=+number.value}refresh()};
 toggle.onchange=()=>{f.render=toggle.checked;refresh()};
 panel.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{f.pack=+b.dataset.plan;refresh()});
 $('#qnone').onclick=()=>{number.value=f.size;f.pack=null;refresh()};
 refresh();
}

function band(){
 return estimate().map(n=>(n/1000000).toLocaleString('hu-HU',{maximumFractionDigits:5})).join('–')+' millió Ft';
}
function summary(){
 return [area+' m²',option().label,homes[home],goals[goal],'Lakberendezés: '+designs[design],band()].join(' · ');
}
function move(n){
 if(n<4)id=null;step=n;
 if(choosingScope)event('scope');
 else if(n>0)event(['','home','purpose','design','email','estimate','rooms','details'][n]);
 draw();$('#qtitle').focus({preventScroll:true});root.scrollIntoView({block:'start'});
}
function draw(){
 const stage=step<5?step+1:5;
 root.innerHTML='<div class="qtop"><span>'+(step<5?'Budapest · 2027':'Bruttó irányár')+'</span><span>'+(step<5?stage+' / 5':step===7?'Kész':'Opcionális · '+(step-4)+' / 2')+'</span></div>'+
 (step<5?'<progress max="5" value="'+stage+'"></progress>':'<div class="qsum"><div><strong>'+band()+'</strong><br>'+area+' m² · '+option().label+'</div><span>'+scopeUnit()+'</span></div><small>'+(option().unit==='area'?'A kivitelezés díja a lakás alapterületén alapul.':'A becslés a kiválasztott helyiségekre vonatkozik.')+' A kiválasztott lakberendezési csomag díját hozzáadjuk a becsléshez. A bútorok és gépek vételára külön tétel.'+(option().largeAreaPricing&&area>largeRefreshThreshold?' Átfogó frissítésnél a nagyobb lakásokra alacsonyabb átlagos négyzetméterárat számolunk.':'')+(home===0?' A panel felújítási díja 25%-kal alacsonyabb az alapul vett irányárnál.':'')+'</small>')+
 ((choosingScope||[1,2,3,4,6].includes(step))?'<button class="qback" id="qback">← Vissza</button>':'')+
 '<h2 tabindex="-1" id="qtitle">'+(choosingScope?['Mekkora frissítést tervez?','Melyik helyiség újul meg?','Milyen kivitelben szeretné felújítani a lakást?'][type]:titles[step])+'</h2><div id="qbody"></div>';
 const body=$('#qbody');
 if($('#qback'))$('#qback').onclick=()=>{
 if(choosingScope){choosingScope=false;move(0)}
 else if(step===1){choosingScope=true;move(0)}
 else move(step-1);
 };
 if(choosingScope){
 body.innerHTML='<div class="qchoices">'+renovationOptions[type].map(({label,note},i)=>'<button data-pick="'+i+'"><span>'+label+'<small>'+note+'</small></span><b>→</b></button>').join('')+'</div>';
 }else if(step===0){
 body.innerHTML='<div class="qsize"><button aria-label="Egy négyzetméterrel kisebb" id="qminus">−</button><output id="qsize" for="qrange"></output><button aria-label="Egy négyzetméterrel nagyobb" id="qplus">+</button></div><div class="qrange">15 m²<input aria-label="Alapterület négyzetméterben" type="range" min="15" max="200" value="'+area+'" id="qrange">200 m²</div><p>Állítsa be a méretet, majd válasszon.</p><div class="qcards">'+[2,1,0].map(i=>{const [name,sub,img]=types[i];return '<button data-pick="'+i+'"><img alt="" src="/images/projects/'+img+'-640.webp"><strong>'+name+'</strong><span>'+sub+'</span><b>Ezt választom →</b></button>'}).join('')+'</div>';
 const update=()=>{area=+$('#qrange').value;$('#qsize').textContent=area+' m²';$('#qminus').disabled=area===15;$('#qplus').disabled=area===200};
 $('#qrange').oninput=update;
 for(const [id,n] of [['plus',1],['minus',-1]])$('#q'+id).onclick=()=>{$('#qrange').value=area+n;update()};
 update();
 }else if(step<4){
 body.innerHTML='<p>'+[area+' m²',types[type][0],step>=2?homes[home]:'',step===3?goals[goal]:''].filter(Boolean).join(' · ')+'</p><div class="qchoices">'+(step===1?homes:step===2?goals:designs).map((x,i)=>'<button data-pick="'+i+'">'+x+'<b>→</b></button>').join('')+'</div>';
 }else if(step===4){
 body.innerHTML='<p>'+[area+' m²',option().label,homes[home],goals[goal],'Lakberendezés: '+designs[design]].join(' · ')+'</p><p>Az eredményt itt is rögtön megmutatjuk. A tervezést, a bútorokat és a gépeket külön árazzuk.</p><form><div class="qrow"><input type="email" name="email" autocomplete="email" aria-label="E-mail-címe" placeholder="E-mail-címe" required><button class="qsubmit">Kérem a kalkulációt →</button></div><label><input type="checkbox" required> Hozzájárulok, hogy az Urban Flip Studio megkapja a válaszaimat, és e-mailben elküldje a kalkulációt. <a href="/adatkezeles/" target="_blank" rel="noopener">Adatkezelés</a></label><label data-uf-opt hidden><input type="checkbox"> Hozzájárulok, hogy a stúdió a kattintási azonosítóval 90 napon belül jelezze a Google Adsnek, ha megkeresésemből komoly érdeklődés vagy szerződés lesz. Nevet, e-mail-címet és telefonszámot nem adnak át. (Nem kötelező.)</label><input type="text" name="_gotcha" tabindex="-1" hidden><small role="status">'+(demo?'Előnézet · Próbálja ki egy minta e-mail-címmel. Nincs valódi küldés.':'')+'</small></form>';
 document.dispatchEvent(new Event('ufs:calculator-email'));
 $('input[type=email]').value=email;
 $('form').onsubmit=e=>{e.preventDefault();const value=e.target.elements.email.value.trim();if(!id||value!==email)id=crypto.randomUUID();email=value;send(new FormData(e.target),5)};
 }else if(step===5){
 body.innerHTML='<p>Több helyiséget is kijelölhet. Ami kérdéses, azt üresen hagyhatja.</p>'+rooms.map((r,i)=>'<div class="qroom" role="group" aria-label="'+r+'"><span>'+r+'</span>'+['Megújul','Marad'].map(x=>'<button data-room="'+i+'" aria-pressed="'+(states[i]===x)+'">'+x+'</button>').join('')+'</div>').join('')+'<div class="qactions"><button id="qskip" class="qback">Mentés és befejezés</button>'+button('qnext','További részletek')+'</div>';
 root.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{
 const i=b.dataset.room;
 if(i==='2'){delete extras['Kell új konyhabútor?'];delete extras['Konyhagépek']}
 if(i==='3'){delete extras['Fürdőszoba kialakítása'];delete extras['Vizes kiállások']}if(states[i]===b.textContent)delete states[i];else states[i]=b.textContent;
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(states[i]===x.textContent)));
 });
 if(needsDesign()){
 $('#qskip').textContent='Ugrás a lakberendezéshez';
 $('#qskip').onclick=()=>{move(6);$('#qdesign').scrollIntoView({block:'start'})};
 }else $('#qskip').onclick=follow;
 $('#qnext').onclick=()=>move(6);
 }else if(step===6){
 const groups=[['Milyen kivitelben?', 'Praktikus','Igényes','Prémium'],['Mikor kezdené a munkát?', '3 hónapon belül','Később','Még nem tudom']];
 groups.push(['Hol található?', 'Buda','Pest','Agglomeráció','Egyéb'],['Milyen állapotban van?', 'Jó állapotú','Elavult','Erősen felújítandó'],['Lakott lesz a munkák alatt?', 'Igen','Nem','Még nem tudom'],['Mekkora a teljes keret?', '5 M Ft alatt', '5–10 M Ft', '10–20 M Ft', '20–25 M Ft', '25–40 M Ft', '40–50 M Ft', '50–75 M Ft', '75–100 M Ft', '100–150 M Ft', '150 M Ft-tól', 'Még nincs keret']);
 if(design!==0)groups.push(['Milyen berendezést szeretne?','Meglévő bútorokkal','Kész bútorok','Egyedi bútorok','Vegyesen']);
 if(type!==0){
 for(const name of ['Villanyhálózat','Vízvezetékek','Fűtés','Ablakok','Beltéri ajtók','Padlóburkolat'])groups.push([name,'Marad','Részleges csere','Teljes csere','Felmérés kell']);
 groups.push(['Alaprajz','Marad','Falbontás','Új elrendezés'],['Klíma','Nem kell','1 egység','2 vagy több'],['Bontás','Nincs','Részleges','Teljes','Felmérés kell']);
 if(states[3]==='Megújul')groups.push(['Fürdőszoba kialakítása','Kád','Zuhany','Mindkettő'],['Vizes kiállások','Maradnak','Áthelyezés','Felmérés kell']);
 if(states[2]==='Megújul')groups.push(['Konyhagépek','Maradnak','Csere','Még kérdéses']);
 }
 if(type!==0&&states[2]==='Megújul')groups.push(['Kell új konyhabútor?', 'Igen','Nem','Még kérdéses']);
 if(type!==0)groups.push(['Szükség van szellőztetésre?', 'Igen','Nem','Szakemberre bízom']);
 else groups.push(['Mi frissüljön?', 'Festés','Padló','Mindkettő']);
 body.innerHTML='<p>Csak arra válaszoljon, amiről már döntött. A lap alján kérheti a részletes összesítőt.</p>'+groups.map(([q,...opts])=>'<div class="qextra"><p>'+q+'</p>'+opts.map(x=>'<button aria-pressed="'+(extras[q]===x)+'">'+x+'</button>').join('')+'</div>').join('')+'<small>A keretsávok alsó határa már az adott sávba tartozik.</small><div id="qdesign"></div>'+button('qsend','Kérem a részletes összesítőt e-mailben');
 root.querySelectorAll('.qextra button').forEach(b=>b.onclick=()=>{
 const q=b.parentElement.firstChild.textContent;
 if(extras[q]===b.textContent)delete extras[q];else extras[q]=b.textContent;
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(extras[q]===x.textContent)));
 });
 designPanel();
 $('#qsend').onclick=follow;
 }else{
 const project=projectMatch(home,states[2]==='Megújul',states[3]==='Megújul',['refresh','partial','full'][type]);
 const photo=(url,label)=>`<figure><img src="${url}" loading="lazy" alt="${project.title} – ${label.toLowerCase()}"><figcaption>${label}</figcaption></figure>`;
 body.innerHTML=`<p>${demo?'Az előnézetben nem küldtünk el adatokat.':'Az összesítőt elküldtük az e-mail-címére.'}</p>
 <section class="qproject" aria-labelledby="qproject-title">
   <h3 id="qproject-title">Hasonló projektünk · ${project.title}</h3>
   <div class="qproject__pictures">${photo(project.beforeImage,'Előtte')}${photo(project.afterImage,'Utána')}</div>
   <p>${project.description}</p>
   <a class="qreference" href="${project.path}">Megnézem a projektet →</a>
 </section>
 <div class="qfinal-actions"><a class="qquote" href="/kapcsolat/#kalkulacio-${id}">Árajánlatot kérek →</a>${button('qnew','Új számítás')}</div>
 <details class="qanswers"><summary>A kalkuláció és a válaszai</summary><p>${summary()}</p><p>${[...details(),...designSummary()].join('<br>')}</p></details>`;
 $('.qquote').addEventListener('click',()=>{
   event('quote');
   if(demo)return;
   try {
     sessionStorage.setItem('uf:quote',JSON.stringify({id,email,type,design,time:Date.now(),
       answers:[summary(),...details(),...designSummary()].join('\n'),
       start:extras['Mikor kezdené a munkát?'],budget:extras['Mekkora a teljes keret?'],location:extras['Hol található?']}));
   } catch {}
 });

 updateTotal();
 $('#qnew').onclick=()=>{visited.clear();states={};extras={};furnishing=null;email='';area=60;move(0)};
 }
 root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
 const i=+b.dataset.pick;
 if(choosingScope){
 scope=i;
 choosingScope=false;
 states=type===1?{...(scope!==0?{2:'Megújul'}:{}),...(scope!==1?{3:'Megújul'}:{})}:{};
 move(1);
 return;
 }
 if(step===0){event('start');type=i;choosingScope=true;move(0);return}
 if(step===1)home=i;else if(step===2)goal=i;else design=i;
 move(step+1);
 });
 if((step===5||step===7)&&!demo){
   const ref=id.slice(0,8);
   const request=document.createElement('a');
   request.className='qcontact';
   request.href='mailto:martin@urbanflipstudio.com?subject='+encodeURIComponent('Egyeztetés a kalkulációról · '+ref)+'&body='+encodeURIComponent('Kérem, hogy az Urban Flip Studio e-mailben keressen meg a '+ref+' azonosítójú kalkulációmmal kapcsolatban.');
   request.textContent='Szeretném e-mailben átbeszélni a kalkulációt →';
   body.append(request);
 }
 if(step===5||step===6)body.insertAdjacentHTML('beforeend','<small role="status">'+(demo?'Előnézet · Nincs valódi küldés.':'')+'</small>');
}
function details(){
 return [...Object.entries(states).map(([i,v])=>rooms[i]+' – '+v),...Object.entries(extras).map(([q,v])=>q+' '+v)];
}
function follow(){
 const data=new FormData();data.set('email',email);send(data,7);
}
async function send(data,next){
 if(pending)return;
 pending=true;
 const status=$('[role=status]');
 const payload={id,area,type,scope,home,goal,design,email,trap:data.get('_gotcha')||'',phase:next===5?'estimate':'details',details:details().join('\n'),furnishing:next===7?furnishing:null,version:5};
 if(!demo)document.dispatchEvent(new CustomEvent('ufs:calculator-send',{detail:payload}));
 const controls=root.querySelectorAll('button,input');
 controls.forEach(b=>b.disabled=true);
 status.textContent='Küldés…';
 try{
 if(!demo){
 const r=await fetch(root.dataset.endpoint,{method:'POST',body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(40000)});
 if(!r.ok||!(await r.json()).ok)throw Error();
 window.ufsMeasurement?.track('calculator_interaction',{
   calculator_id: next===5 ? 'renovation_estimate_sent' : 'renovation_details_sent'
 });
 }
 move(next);
 }catch{
 controls.forEach(b=>b.disabled=false);
 event('error');status.textContent='A küldést nem sikerült visszaigazolni. Próbálja újra, vagy írjon a martin@urbanflipstudio.com címre.';
 }finally{pending=false}
}
draw();
})();
