(()=>{
const root=document.querySelector('#ufquick');
if(!root)return;
const demo=root.hasAttribute('data-demo');
const types=[
 ['Lakásfrissítés','Festés, padló és kisebb javítások','balazs-bela-utca/gallery/nappali-kanape',100,150],
 ['Részleges felújítás','Egy vagy több helyiség átépítése','vamhaz-korut/gallery/furdo-mosdo',200,230],
 ['Teljes felújítás','Bontás, új gépészet és burkolatok','vamhaz-korut/gallery/nappali-konyha',500,650]
];
const homes=['Panel','Csúsztatott zsalus','Téglalakás','Nagypolgári lakás','Új építésű lakás','Egyéb / nem tudom'];
const goals=['Saját otthon','Hosszú távú kiadás','Rövid távú kiadás','Eladás előtti értéknövelés','Vásárlás előtt tájékozódom'];
const designs=['Nem kérek','Tervezést kérek','Tervezést és bútorozást kérek','Még nem tudom'];
const rooms=['Nappali','Hálószoba','Konyha','Fürdőszoba','Külön WC','Előszoba','Gyerekszoba','Erkély'];
const titles=['Milyen felújítást tervezel?','Milyen típusú a lakás?','Mi a célod a lakással?','Lakberendezést is szeretnél?','Hova küldhetjük a kalkulációt?','Melyik helyiség újul meg?','Pontosítanád az elképzelésed?','Köszönjük!'];
let step=0,area=60,type,home,goal,design,id,email='',states={},extras={},pending=false;
const $=s=>root.querySelector(s);
const button=(id,label)=>'<button type="button" class="qsubmit" id="'+id+'">'+label+' →</button>';
function band(){
 return types[type].slice(3).map(n=>(n*area/1000).toLocaleString('hu-HU',{maximumFractionDigits:2})).join('–')+' millió Ft';
}
function summary(){
 return [area+' m²',types[type][0],homes[home],goals[goal],'Lakberendezés: '+designs[design],band()].join(' · ');
}
function move(n){
 if(n<4)id=null;step=n;draw();$('#qtitle').focus({preventScroll:true});root.scrollIntoView({block:'start'});
}
function draw(){
 const stage=step<5?step+1:5;
 root.innerHTML='<div class="qtop"><span>'+(step<5?'Budapest · 2027':'Bruttó irányár')+'</span><span>'+(step<5?stage+' / 5':step===7?'Kész':'Opcionális · '+(step-4)+' / 2')+'</span></div>'+
 (step<5?'<progress max="5" value="'+stage+'"></progress>':'<div class="qsum"><div><strong>'+band()+'</strong><br>'+area+' m² · '+types[type][0]+'</div><span>'+types[type].slice(3).join('–')+' ezer Ft/m²</span></div><small>A teljes alapterületre számolt irányár, lakberendezés, bútorok és gépek nélkül. A további válaszok segítenek megismerni a terveidet. Az itt látható összeg nem változik.</small>')+
 ([1,2,3,4,6].includes(step)?'<button class="qback" id="qback">← Vissza</button>':'')+
 '<h2 tabindex="-1" id="qtitle">'+titles[step]+'</h2><div id="qbody"></div>';
 const body=$('#qbody');
 if($('#qback'))$('#qback').onclick=()=>move(step-1);
 if(step===0){
 body.innerHTML='<div class="qsize"><button aria-label="Egy négyzetméterrel kisebb" id="qminus">−</button><output id="qsize" for="qrange"></output><button aria-label="Egy négyzetméterrel nagyobb" id="qplus">+</button></div><div class="qrange">15 m²<input aria-label="Alapterület négyzetméterben" type="range" min="15" max="200" value="'+area+'" id="qrange">200 m²</div><p>Állítsd be a lakás méretét, majd kattints az egyik kártyára a folytatáshoz.</p><div class="qcards">'+types.map(([name,sub,img],i)=>'<button data-pick="'+i+'"><img alt="" src="/images/projects/'+img+'-640.webp"><strong>'+name+'</strong><span>'+sub+'</span><b>Ezt választom →</b></button>').join('')+'</div>';
 const update=()=>{area=+$('#qrange').value;$('#qsize').textContent=area+' m²';$('#qminus').disabled=area===15;$('#qplus').disabled=area===200};
 $('#qrange').oninput=update;
 for(const [id,n] of [['plus',1],['minus',-1]])$('#q'+id).onclick=()=>{$('#qrange').value=area+n;update()};
 update();
 }else if(step<4){
 body.innerHTML='<p>'+[area+' m²',types[type][0],step>=2?homes[home]:'',step===3?goals[goal]:''].filter(Boolean).join(' · ')+'</p><div class="qchoices">'+(step===1?homes:step===2?goals:designs).map((x,i)=>'<button data-pick="'+i+'">'+x+'<b>→</b></button>').join('')+'</div>';
 }else if(step===4){
 body.innerHTML='<p>'+[area+' m²',types[type][0],homes[home],goals[goal],'Lakberendezés: '+designs[design]].join(' · ')+'</p><p>Az eredményt itt is rögtön megmutatjuk. A tervezést, a bútorokat és a gépeket külön árazzuk.</p><form><div class="qrow"><input type="email" name="email" autocomplete="email" aria-label="E-mail-címed" placeholder="E-mail-címed" required><button class="qsubmit">Kérem a kalkulációt →</button></div><label><input type="checkbox" required> Hozzájárulok, hogy az Urban Flip Studio megkapja a válaszaimat, és e-mailben elküldje a kalkulációt. <a href="/adatkezeles/" target="_blank" rel="noopener">Adatkezelés</a></label><input type="text" name="_gotcha" tabindex="-1" hidden><small role="status">'+(demo?'Előnézet · Próbáld ki egy minta e-mail-címmel. Nincs valódi küldés.':'')+'</small></form>';
 $('input[type=email]').value=email;
 $('form').onsubmit=e=>{e.preventDefault();const value=e.target.elements.email.value.trim();if(!id||value!==email)id=crypto.randomUUID();email=value;send(new FormData(e.target),5)};
 }else if(step===5){
 body.innerHTML='<p>Több helyiséget is kijelölhetsz. Ami kérdéses, hagyd üresen.</p>'+rooms.map((r,i)=>'<div class="qroom" role="group" aria-label="'+r+'"><span>'+r+'</span>'+['Megújul','Marad'].map(x=>'<button data-room="'+i+'" aria-pressed="'+(states[i]===x)+'">'+x+'</button>').join('')+'</div>').join('')+'<div class="qactions"><button id="qskip" class="qback">Mentés és befejezés</button>'+button('qnext','További részletek')+'</div>';
 root.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{
 const i=b.dataset.room;
 if(i==='2'){delete extras['Kell új konyhabútor?'];delete extras['Konyhagépek']}
 if(i==='3'){delete extras['Fürdőszoba kialakítása'];delete extras['Vizes kiállások']}if(states[i]===b.textContent)delete states[i];else states[i]=b.textContent;
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(states[i]===x.textContent)));
 });
 $('#qskip').onclick=()=>details().length?follow():move(7);
 $('#qnext').onclick=()=>move(6);
 }else if(step===6){
 const groups=[['Milyen kivitelben?', 'Praktikus','Igényes','Prémium'],['Mikor kezdenél?', '3 hónapon belül','Később','Még nem tudom']];
 groups.push(['Hol található?', 'Buda','Pest','Agglomeráció','Egyéb'],['Milyen állapotban van?', 'Jó állapotú','Elavult','Erősen felújítandó'],['Lakott lesz a munkák alatt?', 'Igen','Nem','Még nem tudom'],['Mekkora a teljes keret?', '5 M Ft alatt','5–10 M Ft','10–20 M Ft','20–40 M Ft','40 M Ft felett','Még nincs keret']);
 if(design!==0)groups.push(['Milyen berendezés érdekel?','Meglévő bútorokkal','Kész bútorok','Egyedi bútorok','Vegyesen'],['Kérsz 3D látványtervet?', 'Igen','Nem','Még kérdéses']);
 if(type!==0){
 for(const name of ['Villanyhálózat','Vízvezetékek','Fűtés','Ablakok','Beltéri ajtók','Padlóburkolat'])groups.push([name,'Marad','Részleges csere','Teljes csere','Felmérés kell']);
 groups.push(['Alaprajz','Marad','Falbontás','Új elrendezés'],['Klíma','Nem kell','1 egység','2 vagy több'],['Bontás','Nincs','Részleges','Teljes','Felmérés kell']);
 if(states[3]==='Megújul')groups.push(['Fürdőszoba kialakítása','Kád','Zuhany','Mindkettő'],['Vizes kiállások','Maradnak','Áthelyezés','Felmérés kell']);
 if(states[2]==='Megújul')groups.push(['Konyhagépek','Maradnak','Csere','Még kérdéses']);
 }
 if(type!==0&&states[2]==='Megújul')groups.push(['Kell új konyhabútor?', 'Igen','Nem','Még kérdéses']);
 if(type!==0)groups.push(['Szükség van szellőztetésre?', 'Igen','Nem','Szakemberre bízom']);
 else groups.push(['Mi frissüljön?', 'Festés','Padló','Mindkettő']);
 body.innerHTML='<p>Csak arra válaszolj, amit már tudsz. A lap alján küldheted el a részleteket.</p>'+groups.map(([q,...opts])=>'<div class="qextra"><p>'+q+'</p>'+opts.map(x=>'<button aria-pressed="'+(extras[q]===x)+'">'+x+'</button>').join('')+'</div>').join('')+button('qsend','Pontosítás elküldése');
 root.querySelectorAll('.qextra button').forEach(b=>b.onclick=()=>{
 const q=b.parentElement.firstChild.textContent;
 if(extras[q]===b.textContent)delete extras[q];else extras[q]=b.textContent;
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(extras[q]===x.textContent)));
 });
 $('#qsend').onclick=follow;
 }else{
 body.innerHTML='<p>'+(demo?'Az előnézetben nem küldtünk el adatokat.':'Megkaptuk a kérésed. A kalkulációt e-mailben küldjük el.')+'</p><p>'+summary()+'</p><p>'+details().join('<br>')+'</p>'+button('qnew','Új számítás');
 $('#qnew').onclick=()=>{states={};extras={};email='';area=60;move(0)};
 }
 root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
 const i=+b.dataset.pick;
 if(step===0)type=i;else if(step===1)home=i;else if(step===2)goal=i;else design=i;
 move(step+1);
 });
 if(step===5||step===6)body.insertAdjacentHTML('beforeend','<small role="status">'+(demo?'Előnézet · Nincs valódi küldés.':'')+'</small>');
}
function details(){
 return [...Object.entries(states).map(([i,v])=>rooms[i]+' – '+v),...Object.entries(extras).map(([q,v])=>q+' '+v)];
}
function follow(){
 if(!details().length)return move(7);
 const data=new FormData();data.set('email',email);send(data,7);
}
async function send(data,next){
 if(pending)return;
 pending=true;
 const status=$('[role=status]');
 const payload={id,area,type,home,goal,design,email,trap:data.get('_gotcha')||'',phase:next===5?'estimate':'details',details:details().join('\n')};
 const controls=root.querySelectorAll('button,input');
 controls.forEach(b=>b.disabled=true);
 status.textContent='Küldés…';
 try{
 if(!demo){
 const r=await fetch(root.dataset.endpoint,{method:'POST',body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(40000)});
 if(!r.ok||!(await r.json()).ok)throw Error();
 }
 move(next);
 }catch{
 controls.forEach(b=>b.disabled=false);
 status.textContent='A küldést nem sikerült visszaigazolni. Próbáld újra, vagy írj a martin@urbanflipstudio.com címre.';
 }finally{pending=false}
}
draw();
})();
