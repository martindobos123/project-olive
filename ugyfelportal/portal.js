import {blank,sample} from './sample.js?v=101';
const api='https://script.google.com/macros/s/AKfycbwifyvsGWe3bd_iRzRibKfxojSFa9-gpSbmATRdpy4WeDfWoL-Y7QmhFdw5FBu3R2CU/exec', root=document.getElementById('app'), account=document.getElementById('account'), modal=document.getElementById('modal'),status=document.getElementById('status');
const h=(s='')=>String(s??'').replace(/[<>"'&]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const ft=n=>new Intl.NumberFormat('hu-HU',{useGrouping:'always'}).format(n)+' Ft', diff=n=>(n>0?'+':'')+ft(n);
const fmt=d=>d?new Date(d.length===10?d+'T12:00:00Z':d).toLocaleDateString('hu-HU',{year:'numeric',month:'short',day:'numeric',timeZone:'Europe/Budapest'}):'Egyeztetés alatt';
const day=(plus=0)=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Budapest'}).format(new Date(Date.now()+plus*86400000));
const stamp=t=>`<span class="stamp">${h(t)}</span>`;
const tag=t=>`<div class="kicker">${h(t)}</div>`;
const btn=(a,t,c='',v='')=>`<button type="button" class="${c}" data-act="${a}" data-v="${h(v)}">${h(t)}</button>`;
const nav=(v,t,c='')=>btn('tab',t,c,v);
const pic={nappali:['balazs-bela-utca/gallery/nappali','BB21 · Nappali'],etkezo:['balazs-bela-utca/gallery/etkezo','BB21 · Étkező'],galeria:['vamhaz-korut/gallery/nappali-galeria','V15 · Nappali'],konyha:['vamhaz-korut/gallery/konyha','V15 · Konyha']};
const heroPic=k=>{const [key,label]=pic[k]||pic.nappali;return `<figure><img alt="${label}" src="/images/projects/${key}-960.jpg"><figcaption>Stúdióreferencia · ${label}</figcaption></figure>`};
const pageIntro=(title,body)=>`<div class="block">${tag('Urban Flip Studio  /  Projektkezelő')}<h1>${h(title)}</h1><p>${h(body)}</p></div>`;
const token=n=>Array.from(crypto.getRandomValues(new Uint8Array(n))).map(v=>v.toString(16).padStart(2,'0')).join('');
const messages={login:'A stúdió munkamenete lejárt. Lépjen be újra a saját Google-belépőjén.',ticket:'A belépő egyszer használható és három percig él. Nyissa meg újra a stúdió belépőjét, és kattintson a gombra.',access:'Ellenőrizze a linket és a kódot. Ha a hozzáférés lejárt, kérjen újat a stúdiótól.',size:'Túl sok adat. A fájlokat hivatkozásként adja hozzá, a régebbi bejegyzéseket archiválja.',storage:'A tárhely megtelt. Mentse le és törölje a már lezárt projektek adatait.',offer:'Ellenőrizze a három változat címét, tartalmát, bruttó összegét, időtartamát és érvényességét.',conflict:'Közben változott a projekt. Frissítsen a legújabb válaszokért. Az el nem mentett részeket előbb másolja ki.',busy:'Másik mentés folyamatban. Próbálja újra.',date:'Adjon meg mai vagy későbbi dátumot, legfeljebb egy évre.',data:'Ellenőrizze a kitöltött mezőket.',error:'A mentés vagy betöltés nem igazolható. Ellenőrizze a kapcsolatot és frissítse a projektet.'};
let P,session='',code='',projectId='',demo=false,tab='home',dirty=false,readOnly=false,busy=false,timer,editing=false;
function flash(s,ms=6500){clearTimeout(timer);status.textContent=s;if(ms)timer=setTimeout(()=>status.textContent='',ms)}
function fail(e){
 const s=messages[e.message]||messages.error;
 if(modal.open)modal.querySelector('.err').textContent=s;
 else flash(s,12000);
}
async function request(action,fields={}){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),35000);
 if(demo)throw Error('access');
 try{
  const r=await fetch(api,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action,...(session?{session}:{code}),id:P?.id||projectId,rev:P?.rev,...fields}),signal:c.signal});
  if(!r.ok)throw Error('error');const json=await r.json();if(!json.ok)throw Error(json.reason);return json;
 }finally{clearTimeout(t)}
}
async function run(fn){
 if(busy)return;busy=true;flash('Egy pillanat…',0);
 const target=modal.open?modal:root;target.setAttribute('aria-busy','true');
 const edit=editing&&root.querySelector('form');if(edit)edit.inert=true;
 try{await fn();if(status.textContent==='Egy pillanat…')flash('');}
 catch(e){flash('');fail(e)}
 finally{if(edit)edit.inert=false;target.removeAttribute('aria-busy');busy=false}
}
function setPage(content,user='Ügyfélportál',scroll=true){
 account.innerHTML=user;root.innerHTML=content;editing=false;
 if(scroll){window.scrollTo(0,0);root.focus({preventScroll:true})}
}
function popup(t,s){document.getElementById('dialog-body').innerHTML=`<div class="between">${tag('Urban Flip Studio')}${btn('close','Bezárás ×','flat')}</div><h3>${h(t)}</h3>${s}<p role="alert" class="err negative"></p>`;if(!modal.open)modal.showModal()}
const safe=u=>{
 if(!u||typeof u!=='string')return '';
 try{const x=new URL(u,location.origin);return ((x.protocol==='https:'&&!x.username&&!x.password)||(x.origin===location.origin&&x.pathname.startsWith('/images/')))?x.href:''}catch{return ''}
};
const url=(u,t)=>safe(u)?`<a href="${h(safe(u))}" target="_blank" rel="noopener noreferrer">${h(t)} ↗</a>`:'';
const thumb=v=>{
 const src=safe(v.url);
 if(!src||!src.startsWith(location.origin+'/images/')||!/[.](jpg|webp|png)$/i.test(src))return '';
 return `<a href="${h(src)}" target="_blank" rel="noopener"><img src="${h(src)}" alt="${h(v.title)}" loading="lazy"></a>`;
};
const ideas=d=>{
 const items=d.files.filter(x=>['Hangulattábla','360°-os terv','Látványterv','Bútorterv','Alaprajz'].includes(x.kind));
 if(!items.length)return '';
 return `<section class="noprint stack"><h2>Az ajánlathoz tartozó tervek</h2><p>A terveket és az anyagokat a közös egyeztetésen helyiségenként is végignézhetjük.</p><div class="cols">${items.map(x=>`<article class="card material stack">${thumb(x)}${tag(x.kind)}<h3>${h(x.title)}</h3><p>${h(x.note)}</p>${url(x.url,'Megnézem a tervet')}</article>`).join('')}</div></section>`;
};
const ownerNav=()=>`${btn('studio','Projektek','flat')}${btn('logout','Kilépés','ghost')}`;
const clientNav=()=>`${btn('reload','Frissítés','flat')}${btn('leave','Kilépés','ghost')}`;
function entrance(){
 const gate=projectId?`<form id="unlock" class="stack"><label>Hozzáférési kód<input id="code" type="password" maxlength="40" autocapitalize="off" autocomplete="off" required placeholder="A stúdiótól kapott kód"></label><button>Belépek →</button></form>`:`<div class="actions">${btn('demo','Megnézem a mintaprojektet →')}${btn('demoQuote','Mintaajánlat','ghost')}</div>`;
 setPage(`<section class="hero"><div>${tag('Ügyfélportál')}<h1>${projectId?'Üdvözöljük!':'Az otthona alakulása egy helyen'}</h1><p>${projectId?'Adja meg az ehhez a projekthez kapott kódot. A projekt megnyitása után itt érheti el a legfrissebb terveket, döntéseket és az ajánlatot.':'Az ütemezést, a költségeket és a következő döntéseket a saját projektlinkjén találja. A mintában előre kipróbálhatja a felületet.'}</p>${gate}</div>${heroPic('nappali')}</section><section><h2>Nem találja a linket?</h2><p>Írjon a <a href="mailto:martin@urbanflipstudio.com">stúdiónak</a> az egyeztetéskor megadott e-mail-címéről. A belépési kódot ne küldje el.</p></section>`)
}
const sections=[['home','Áttekintés'],['plan','Ütemterv'],['decide','Döntések'],['budget','Költségek'],['files','Anyagok'],['offer','Ajánlat']];
function totals(p){
 let d=p.doc,base=d.costs.reduce((a,x)=>a+x.amount,0),adjust=d.decisions.filter(x=>p.answers[x.id]?.value==='yes').reduce((a,x)=>a+x.amount,0);
 return {base,adjust,sum:base+adjust,left:d.budget-base-adjust}
}
function choiceText(a){return a.index!==undefined?'Kiválasztott változat':a.value==='yes'?'Jóváhagyva':'Egyeztetést kér'}
function answer(a){return a?`<div class="tip"><b>${choiceText(a)}</b> · ${fmt(a.at)}${a.note?`<p>${h(a.note)}</p>`:''}</div>`:''}
function view(scroll=true){
 const d=P.doc,t=totals(P),todo=d.decisions.filter(x=>!P.answers[x.id]),done=d.phases.filter(x=>x.state==='Kész').length,now=d.phases.find(x=>x.state==='Folyamatban')||d.phases.find(x=>x.state!=='Kész');
 const canReply=!session&&!readOnly;
 if(!d.offerActive&&tab==='offer')tab='home';
 const tabs=sections.filter(([k])=>k!=='offer'||d.offerActive).map(([k,t])=>nav(k,t,k===tab?'on':'')).join('');
 let body=demo?`<div class="demo"><span><strong>Mintaprojekt</strong> · Kitalált adatok, szemléltető bruttó árak. A próba nem küld üzenetet.</span>${btn('reset','Minta visszaállítása','flat')}</div>`:session?`<div class="demo">Ügyfélnézet • a válaszadás csak az ügyfél saját kódjával lehetséges.${btn('edit','Vissza a szerkesztéshez','flat')}</div>`:'';
 if(tab==='home'){
  body+=`<section class="hero"><div>${tag([d.area,'Projektáttekintés'].filter(Boolean).join('   /   '))}<h1>${h(d.name)}</h1><p>${h(d.intro||'Az ütemezést és az aktualitásokat itt osztjuk meg Önnel.')}</p><div class="actions">${todo.length?nav('decide','Döntésre vár · '+todo.length+' →'):d.offerActive?nav('offer','Ajánlat megtekintése →'):nav('plan','Ütemterv megnyitása →')}${todo.length&&d.offerActive?nav('offer','Ajánlat','ghost'):''}</div></div>${heroPic(d.cover)}</section>`;
 }else body+=`<div class="block">${tag(d.name+(d.area?'    /    '+d.area:''))}</div>`;
 body+=`<nav class="tabs" aria-label="Projektlapok">${tabs}</nav>`;
 if(tab==='home'){
  body+=`<section class="third"><div class="card">${tag('Jelenlegi munkafázis')}<h3>${h(now?.title||(done?'Minden szakasz elkészült':'Egyeztetés alatt'))}</h3>${d.phases.length?`<progress max="${d.phases.length}" value="${done}" aria-label="Kész szakaszok"></progress><small>${done} / ${d.phases.length} szakasz kész</small>`:''}<p>${nav('plan','Teljes ütemterv →','flat')}</p></div>
  <div class="shade">${tag('Tervezett összeg · bruttó')}<span class="money">${d.costs.length||t.adjust?ft(t.sum):'Egyeztetés alatt'}</span><small>${d.budget?'Keret · '+ft(d.budget):'A keret még nyitott'}</small><div class="actions">${nav('budget','Költségek részletei →')}</div></div>
  <div class="tone">${tag('Tervezett átadás')}<h3>${fmt(d.finish)}</h3><p>${h(d.owner)}</p><p><a href="mailto:martin@urbanflipstudio.com">Írok a stúdiónak ↗</a></p></div></section>`;
  if(d.next)body+=`<section class="card">${tag('Következő lépés')}<p>${h(d.next)}</p></section>`;
  body+=`<section class="stack"><h2>Helyszíni napló</h2>${[...d.diary].sort((a,b)=>b.date.localeCompare(a.date)).map(x=>`<article class="story"><div>${thumb(x)||tag(x.kind||'Helyszíni hír')}</div><div>${tag(fmt(x.date))}<h3>${h(x.title)}</h3><p>${h(x.note)}</p>${url(x.url,(x.kind||'Melléklet')+' megnyitása')}</div></article>`).join('')||'<p>Itt jelennek majd meg a heti fotók, videók és helyszíni hírek.</p>'}</section>`;
 }
 if(tab==='plan')body+=`<section><h2>Ütemterv</h2><p>Tervezett átadás · ${fmt(d.finish)}</p><div class="list block">${d.phases.map(x=>`<article class="phase ${x.state==='Kész'?'done':x.state==='Folyamatban'?'now':''}"><div class="between">${tag([x.start,x.due].filter(Boolean).map(fmt).join(' – ')||'Időpont egyeztetés alatt')}${stamp(x.state)}</div><h3>${h(x.title)}</h3><p>${h(x.note)}</p></article>`).join('')||'Az első ütemezés egyeztetés alatt áll.'}</div></section>`;
 if(tab==='decide')body+=`<section class="stack"><h2>Egyeztetendő részletek</h2><p>A jóváhagyott változások azonnal megjelennek a költségtervben. A visszajelzés a közös tervezést szolgálja, önmagában nem megrendelés.</p>${d.decisions.map((x,i)=>`<article class="card"><div class="between">${tag('Válasz kért időpontja · '+fmt(x.due))}${stamp(x.amount?diff(x.amount):'Változatlan összeg')}</div><h3>${h(x.title)}</h3><p>${h(x.note)}</p>${url(x.url,'Kapcsolódó terv')}${answer(P.answers[x.id])||(canReply?`<div class="actions">${btn('yes','Jóváhagyom','',i)}${btn('talk','Egyeztetést kérek','ghost',i)}</div>`:'<p>Válaszra vár</p>')}</article>`).join('')||'<p>Most nincs nyitott kérdés.</p>'}</section>`;
 if(tab==='budget'){
  const line=(k,v)=>`<div class="row"><p>${h(k)}</p><strong>${ft(v)}</strong></div>`;
  body+=`<section class="stack"><h2>A munka költségterve</h2><p>Bruttó tervezési összegek. A kiválasztott ajánlatot a stúdió külön vezeti át a költségtervbe.</p><div class="third"><div class="card">${tag('Teljes keret')}<span class="money">${d.budget?ft(d.budget):'Nyitott'}</span></div><div class="shade">${tag('Tervezett összeg')}<span class="money">${ft(t.sum)}</span></div><div class="tone">${tag(t.left<0&&d.budget?'Túllépés':'Fennmaradó keret')}<span class="money">${d.budget?ft(Math.abs(t.left)):'Nyitott'}</span></div></div><div class="card stack"><h3>Alaptételek</h3>${d.costs.map(x=>line(x.title,x.amount)).join('')||'<p>Még nincs rögzített tétel.</p>'}<h3>Jóváhagyott változások</h3>${d.decisions.filter(x=>P.answers[x.id]?.value==='yes').map(x=>line(x.title,x.amount)).join('')||'<p>Nincs jóváhagyott módosítás.</p>'}${line('Összesen',t.sum)}</div></section>`;
 }
 if(tab==='files')body+=['picks','files'].map((k,i)=>`<section class="stack"><h2>${i?'Tervek és dokumentumok':'Bútorok és anyagok'}</h2><div class="cols">${d[k].map(x=>`<div class="card material stack">${thumb(x)}${tag(x.kind)}<h3>${h(x.title)}</h3>${x.state?stamp(x.state):''}<p>${h(x.note)}</p>${url(x.url,'Megnyitás')}</div>`).join('')||'<p>Feltöltésre vár.</p>'}</div></section>`).join('');
 if(tab==='offer'){
 const expired=!demo&&d.valid<day();
 body+=`<section class="stack">${tag('Személyre szabott ajánlat  /  '+d.name)}<h1>${h(d.offerTitle)}</h1><p>${h(d.offerIntro)}</p><div class="between"><b>${expired?'Érvényessége lejárt':'Érvényes'} · ${fmt(d.valid)}</b>${btn('print','Nyomtatás / PDF','ghost')}</div>${P.choice?`<div class="tip">Választott változat · <b>${h(d.packages[P.choice.index].title)}</b> · ${fmt(P.choice.at)}<p>${h(P.choice.note)}</p></div>`:''}<div class="third packs">${d.packages.map((x,i)=>`<article class="card pack ${+d.recommend===i?'pick':''}">${tag('0'+(i+1)+'   /   '+x.duration)}${+d.recommend===i?stamp('A stúdió javaslata'):'<span class="placeholder"></span>'}<h3>${h(x.title)}</h3><div><small>Bruttó vállalási díj</small><span class="money">${ft(x.amount)}</span></div><ul>${x.scope.split('\n').filter(Boolean).map(v=>'<li>'+h(v)+'</li>').join('')}</ul><p>${h(x.terms)}</p>${canReply&&!expired?btn('choose',P.choice?.index===i?'Kiválasztva · megjegyzés':'Ezt beszélném át →','',i):''}</article>`).join('')}</div>
 <div class="card"><h3>Feltételek és külön egyeztetendő tételek</h3><p>${h(d.excluded)}</p><p>A változat kiválasztása egyeztetési szándékot jelez. Nem jár fizetéssel és nem hoz létre szerződést.</p><p><a href="mailto:martin@urbanflipstudio.com">${expired?'Friss ajánlatot kérek':'Kérdésem van az ajánlatról'} ↗</a></p></div></section>${ideas(d)}<section class="noprint shade stack"><h2>Nézzük át együtt!</h2><p>Melyik megoldás áll Önhöz a legközelebb? Válasszon egy változatot, és írja meg, min változtatna. A pontos ütemezést személyesen is átbeszéljük.</p><a class="btn ghost" href="tel:+36706043807">Beszélek Martinnal →</a></section>`
 }
 if(P.updated)body+=`<p class="muted block">Utoljára frissítve · ${fmt(P.updated)} · ${P.rev}. változat</p>`;
 setPage(body,demo?btn('leave','Kilépés a mintából','ghost'):session?ownerNav():clientNav(),scroll);
 root.querySelector('.tabs .on')?.setAttribute('aria-current','page');
 if(tab!=='home'&&scroll&&!demo)root.querySelector('.tabs')?.scrollIntoView({block:'start'});
}
const groups={
 phases:['Ütemterv','Szakasz',[['title','Munkafázis','req'],['state','Állapot',['Tervezett','Folyamatban','Kész','Várakozik']],['start','Kezdés','date'],['due','Tervezett befejezés','date'],['note','Részletek','area']]],
 diary:['Heti napló','Bejegyzés',[['title','Cím','req'],['date','Dátum','date'],['kind','Anyag',['Fotó','Videó','Helyszíni hír']],['url','Fotó, videó vagy mappa linkje','link'],['note','Mi történt ezen a héten?','area']]],
 costs:['Költségterv','Alaptétel',[['title','Tétel','req'],['amount','Bruttó ügyfélár (Ft)','sum']]],
 decisions:['Döntések','Kérdés',[['title','Miben várunk döntést?','req'],['due','Válasz kért időpontja','date'],['amount','Bruttó változás (Ft, lehet negatív)','delta'],['url','Kapcsolódó terv linkje','link'],['note','Javaslat és hatás az ütemezésre','area']]],
 picks:['Bútorok és anyagok','Kiválasztott termék',[['title','Megnevezés','req'],['kind','Helyiség'],['state','Állapot',['Javaslat','Kiválasztva','Megrendelve','Megérkezett','Beépítve']],['url','Termék vagy fotó linkje','link'],['note','Méret, anyag és további részletek','area']]],
 files:['Dokumentumok','Fájl',[['title','Név','req'],['kind','Típus',['Alaprajz','Hangulattábla','360°-os terv','Gépészeti terv','Villanyterv','Bútorterv','Látványterv','Műszaki leírás','Elszámolás','Egyéb']],['url','Dokumentum linkje','linkreq'],['note','Leírás','area']]],
 packages:['Ajánlat • három változat','Változat',[['title','Csomag neve','req'],['amount','Bruttó ügyfélár (Ft)','sum'],['duration','Várható időtartam'],['scope','Tartalom · soronként egy tétel','area'],['terms','Megjegyzés, ütemezés vagy fizetési feltétel','area']]]
};
const field=([name,label,kind],item,idx='')=>{
 let v=item[name]??(kind==='sum'||kind==='delta'?0:'');const key=idx+name;
 if(kind==='link'||kind==='linkreq')v=safe(v);
 const kv=`name="${key}"`;
 if(Array.isArray(kind))return `<label>${label}<select ${kv}>${kind.map(a=>`<option ${a===v?'selected':''}>${h(a)}</option>`).join('')}</select></label>`;
 if(kind==='area')return `<label class="wide">${label}<textarea ${kv} maxlength="2500">${h(v)}</textarea></label>`;
 return `<label>${label}<input ${kv} value="${h(v)}" ${kind==='req'||kind==='linkreq'?'required':''} ${kind==='date'?'type="date"':kind==='link'||kind==='linkreq'?'type="url" pattern="https://.+" placeholder="https://…" maxlength="1800"':kind==='sum'||kind==='delta'?`type="number" step="1" min="${kind==='sum'?0:-99999999999}" max="99999999999" required`:'maxlength="'+(name==='name'?100:180)+'"'}></label>`;
};
const fields=(defs,item)=>`<div class="fields">${defs.map(f=>field(f,item)).join('')}</div>`;
function unit(k,x={}){
 const q=k==='decisions'?x.id||token(8):'';
 return `<div class="unit" data-group="${k}" data-id="${q}"><div class="between"><b>${groups[k][1]}</b><div>${k==='packages'?'':btn('up','Feljebb ↑','flat')+btn('drop','Eltávolítás','flat negative')}</div></div>${fields(groups[k][2],x)}${q?answer(P.answers[q]):''}</div>`;
}
const share=(p=P)=>location.origin+'/ugyfelportal/#projekt/'+p.id;
const badge=p=>p.enabled?(p.until<day()?'Lejárt':'Aktív · '+fmt(p.until)):'Privát';
async function studio(){
 const {list}=await request('list');dirty=false;P=null;projectId='';tab='home';
 setPage(pageIntro('Projektjeink','Az új projektet először csak Ön látja. A megosztás külön lépés.')+`<div class="actions">${btn('create','Új projekt +')}${btn('sample','Szerkeszthető minta','ghost')}<a href="utmutato.html" target="_blank" rel="noopener">Használati útmutató ↗</a></div><section class="cols">${list.map(a=>`<article class="card stack">${stamp(badge(a))}<h3>${h(a.name)}</h3><p>${a.waiting} függő kérdés · ${a.signals} visszajelzés</p><small>Frissítve · ${fmt(a.updated)}</small><div class="actions">${btn('project','Megnyitás →','',a.id)}</div></article>`).join('')||'<p>Még nincs mentett projekt. Kezdjen egy üres lappal vagy a szerkeszthető mintával.</p>'}</section>`,ownerNav())
}
const baseFields=[['name','Projektnév vagy kód','req'],['area','Méret (például 118 m²)'],['owner','Kapcsolattartók'],['finish','Tervezett átadás','date'],['budget','Teljes bruttó keret (Ft, 0 ha még nyitott)','sum'],['intro','Aktuális helyzet','area'],['next','Következő lépés','area']];
const offerFields=[['offerTitle','Ajánlat címe'],['valid','Érvényesség vége','date'],['offerIntro','A tulajdonos céljai és a javaslatunk','area'],['excluded','Kizárások, feltételek és vállalások','area']];
function edit(scroll=true){
 const d=P.doc;
 let body=`<div class="block between"><div>${tag(P.id?'Szerkesztés  /  '+badge(P):'Új projekt  /  még nincs mentve')}<h2>${h(d.name||'Új projekt')}</h2></div><div class="actions">${P.id?btn('reload','Frissítés','flat')+btn('access','Megosztás és kód →'):''}</div></div>`;
 if(P.choice)body+=`<div class="tip">Az ügyfél választása · <strong>${h(d.packages[P.choice.index].title)}</strong> · ${fmt(P.choice.at)}<p>${h(P.choice.note)}</p></div>`;
 if(P.history?.length)body+=`<details><summary>Ügyfél-visszajelzések · ${P.history.length}</summary>${P.history.map(a=>`<div class="row"><div><strong>${h(a.title)}</strong><p>${choiceText(a)} · ${diff(a.amount)}</p><p>${h(a.note)}</p></div><small>${fmt(a.at)}</small></div>`).join('')}</details>`;
 body+=`<p class="muted">Az ügyfél a mentett tartalmat látja. Csak bruttó ügyfélárat és megosztható adatokat írjon be. A linkelt fájlokat a saját tárhelyén is ossza meg külön az ügyféllel.</p><form id="editor" novalidate><details open><summary>Projektadatok</summary><div class="fields">${baseFields.map(f=>field(f,d)).join('')}<label>Stúdióreferencia a fejlécben<select name="cover">${Object.entries(pic).map(([v,[_,label]])=>`<option value="${v}" ${d.cover===v?'selected':''}>${label}</option>`).join('')}</select></label></div></details>`;
 for(const [k,[label,desc]] of Object.entries(groups)){
  const offer=k==='packages';
  let extra=offer?`<label class="tip"><input type="checkbox" name="offerActive" ${d.offerActive?'checked':''}> Az ügyfél lássa az ajánlatot</label>${fields(offerFields,d)}<label>Ajánlott változat<select name="recommend">${['Első','Második','Harmadik','Egyik sem'].map((a,i)=>`<option value="${i}" ${String(i)===d.recommend?'selected':''}>${a}</option>`).join('')}</select></label><p class="muted">Az ajánlat tartalmának átírása után a korábbi választást újra kell egyeztetni. A visszajelzés megmarad az előzményekben.</p>`:k==='decisions'?'<p class="muted">A jóváhagyott összeget ne adja hozzá az alaptételekhez. Módosított kérdéshez új döntés szükséges. Újraegyeztetéshez rögzítsen új kérdést.</p>':k==='files'?'<p class="muted">Az alaprajz, hangulattábla, 360°-os terv, látványterv és bútorterv az ajánlat alatt is megjelenik. Más fájlok az Anyagok fülön érhetők el. A link megadásával a tárhely hozzáférése nem változik.</p>':k==='costs'?'<p class="muted">Csak a jóváhagyások előtti alaptételeket írja ide. A döntések automatikusan módosítják a végösszeget.</p>':'';
  body+=`<details id="group-${k}"><summary>${label}${offer?'':' · '+d[k].length}</summary>${extra}<div class="units">${d[k].map(x=>unit(k,x)).join('')}</div>${offer?'':btn('add',desc+' hozzáadása +','ghost',k)}</details>`;
 }
 body+=`<div class="dock between"><div class="between"><button>Projekt mentése</button>${btn('preview','Ügyfélnézet','ghost')}${d.offerActive?btn('quote','Ajánlat','ghost'):''}</div><small id="dirty">${dirty?'Nincs mentve':P.id?'Mentve · '+fmt(P.updated):'Privát piszkozat'}</small></div></form>${P.id?`<details><summary>Biztonsági mentés és törlés</summary><p>A mentés tartalmazza a projektet és az ügyfél válaszait, a kódot nem. A linkelt fájlokról külön gondoskodjon.</p><div class="actions">${btn('backup','JSON letöltése','ghost')}${P.enabled?'Törlés előtt kapcsolja ki a megosztást.':btn('remove','Projekt törlése','flat negative')}</div></details>`:''}`;
 setPage(body,ownerNav(),scroll);editing=true;
}
function mark(){dirty=true;const el=document.querySelector('#dirty');if(el)el.textContent='Nincs mentve'}
function readDoc(f){
 const get=(node,defs)=>Object.fromEntries(defs.map(([k,,kind])=>{let input=node.querySelector('[name="'+k+'"]');return [k,['sum','delta'].includes(kind)?Number(input.value):input.value.trim()]}));
 const d={...get(f,baseFields),...get(f,offerFields),cover:f.elements.cover.value,recommend:f.elements.recommend.value,offerActive:f.elements.offerActive.checked};
 for(const k of Object.keys(groups)){
  d[k]=[...f.querySelectorAll('[data-group="'+k+'"]')].map(n=>({...get(n,groups[k][2]),...(k==='decisions'?{id:n.dataset.id}:{})}));
 }
 return d;
}
function dialogAccess(){
 const shareable=P.enabled&&P.until>=day();
 popup('Ügyfél-hozzáférés',`<p>${badge(P)}</p>${shareable?`<label>Projektlink<input readonly id="link" value="${h(share())}"></label><div class="actions">${btn('copy','Link másolása','ghost','link')}${P.doc.offerActive?btn('qlink','Ajánlat linkje','ghost'):''}</div>`:''}<p>A kód csak a létrehozásakor látható. Új kóddal a régi érvényét veszti.</p><form id="rotate"><label>Hozzáférés vége<input name="until" required type="date" min="${day()}" max="${day(365)}" value="${day(90)}"></label><div class="actions"><button>${P.enabled?'Új kód készítése':'Megosztás engedélyezése'}</button>${P.enabled?btn('off','Hozzáférés visszavonása','flat negative'):''}</div></form>`)
}
async function rotate(f){
 if(P.enabled&&!confirm('A korábbi kód azonnal érvényét veszti. Készít új kódot?'))return;
 const newCode=token(12),until=f.elements.until.value;
 const r=await request('rotate',{newCode,until});P=r.project;edit(false);
 popup('A projekt megosztható',`<p>A linket és a kódot külön csatornán adja át, például e-mailben és telefonon. Most másolja ki a kódot, később nem olvasható vissza.</p><label>Projektlink<input id="link" readonly value="${h(share())}"></label><div class="actions">${btn('copy','Link másolása','ghost','link')}${P.doc.offerActive?btn('qlink','Ajánlat linkje','ghost'):''}</div><label>Egyszer megjelenő kód<input id="new-code" readonly value="${newCode.toUpperCase().match(/.{4}/g).join('-')}"></label><div class="actions">${btn('copy','Kód másolása','','new-code')}</div>`)
}
function reply(action,i){
 if(session||readOnly)return;
 const choosing=action==='choose',x=choosing?P.doc.packages[i]:P.doc.decisions[i];
 const label=choosing?'Ezt a változatot szeretném átbeszélni':action==='yes'?'Jóváhagyom a változást':'Egyeztetést kérek';
 popup(x.title,`<p class="money">${choosing?ft(x.amount):diff(x.amount)}</p><p>${choosing?'A választás nem jelent megrendelést.':action==='yes'?'A változás összege bekerül a költségtervbe.':'A költségterv nem változik.'}</p><form id="reply" data-i="${i}" data-verb="${action}"><label>Megjegyzés (nem kötelező)<textarea maxlength="600" name="note"></textarea></label><div class="actions"><button>${label}</button></div><p class="muted">${demo?'Próba. A válasz csak ezen az oldalon, a bezárásig látható.':'A stúdió a projekt felületén látja a visszajelzést.'}</p></form>`)
}
async function sendReply(f){
 const verb=f.dataset.verb,i=Number(f.dataset.i),x=verb==='choose'?P.doc.packages[i]:P.doc.decisions[i];
 const note=f.elements.note.value.trim(),at=new Date().toISOString();
 if(demo){
   if(verb==='choose')P.choice={index:i,note,at};else P.answers[x.id]={value:verb,note,at};
 }else P=(await request(verb==='choose'?'choose':'respond',{note,index:i,row:x.id,value:verb})).project;
 modal.close();view();flash(demo?'Próbaválasz rögzítve.':'Köszönjük! A stúdió látja a válaszát.');
}
function checkDirty(){return !dirty||confirm('Vannak el nem mentett módosítások. Elhagyja a szerkesztőt?')}
function requireSaved(){if(dirty||!P.id){flash('Előbb mentse el a projektet.');return false}return true}
async function copyText(value,el){
 try{await navigator.clipboard.writeText(value);flash('Vágólapra másolva.');modal.querySelector('.err').textContent='Másolva.'}
 catch{if(el){el.value=value;el.select()}modal.querySelector('.err').textContent='A kijelölt szöveget kézzel másolhatja ki.'}
}
async function act(button){
 const v=button.dataset.v,a=button.dataset.act;
 if(a==='close'){modal.close();return}
 if(a==='copy'||a==='qlink'){
   const el=document.getElementById(a==='copy'?v:'link');
   await copyText(a==='qlink'?share().replace('#projekt/','#ajanlat/'):v==='link'?share():el.value,el);return;
 }
 if(a==='tab'){tab=v;view();return}
 if(a==='demo'||a==='demoQuote'||a==='reset'){
  demo=true;P=sample();tab=a==='demoQuote'?'offer':'home';history.replaceState(null,'',a==='demoQuote'?'#mintaajanlat':'#minta');view();return
 }
 if(a==='leave'||a==='logout'){
   if(!checkDirty())return;
   if(session)try{await request('logout')}catch{}
   dirty=false;session=code=projectId='';P=null;demo=false;history.replaceState(null,'',location.pathname);entrance();return;
 }
 if(a==='print'){window.print();return}
 if(['choose','talk','yes'].includes(a)){reply(a,Number(v));return}
 if(a==='reload'){
   if(!checkDirty())return;
   try{P=(await request('open')).project;dirty=false;if(session)edit();else view()}
   catch(e){if(!session&&e.message==='access'){P=null;code='';entrance()}throw e}return;
 }
 if(!session)return;
 if(a==='studio'){if(checkDirty())await studio();return}
 if(a==='project'){projectId=v;P=(await request('open')).project;dirty=false;edit();return}
 if(a==='create'||a==='sample'){
   P=a==='create'?{doc:blank(),answers:{},history:[]}:{...sample(),id:undefined,enabled:false,rev:0,history:[]};
   if(a==='sample'){P.doc.name='MINTA · '+P.doc.name;P.doc.diary.forEach(x=>x.url=safe(x.url))}
   dirty=true;edit();return;
 }
 if(a==='add'){
   const node=root.querySelector('#group-'+v+' .units');node.insertAdjacentHTML('beforeend',unit(v,v==='diary'?{date:day()}:{}));node.lastElementChild.querySelector('input').focus();mark();return
 }
 if(a==='drop'||a==='up'){
  const node=button.closest('.unit');
  if(a==='up'){if(node.previousElementSibling)node.parentElement.insertBefore(node,node.previousElementSibling);else return}
  else if(!node.querySelector('[name=title]').value||confirm('Kiveszi ezt a sort? A módosítás mentéskor lép életbe.'))node.remove();else return;
  mark();return
 }
 if(a==='edit'){edit();return}
 if(!requireSaved())return;
 if(a==='preview'||a==='quote'){tab=a==='quote'?'offer':'home';view();return}
 if(a==='access'){dialogAccess();return}
 if(a==='off'&&confirm('Visszavonja a hozzáférést? Az ügyfél ezzel a kóddal többé nem nyithatja meg a projektet.')){
    P=(await request('off')).project;modal.close();edit();flash('A hozzáférés megszűnt.');return;
 }
 if(a==='backup'){
  const tmp=document.createElement('a');tmp.download='Urban-'+P.id.slice(0,8)+'.json';tmp.href=URL.createObjectURL(new Blob([JSON.stringify(P,null,2)],{type:'application/json'}));tmp.click();setTimeout(()=>URL.revokeObjectURL(tmp.href),2000);return;
 }
 if(a==='remove'&&prompt('A projekt és minden tárolt válasz végleg törlődik. A törléshez írja be a projekt nevét: '+P.doc.name)===P.doc.name){
   await request('remove',{confirm:P.id});await studio();flash('Projekt törölve.')
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){e.preventDefault();run(()=>act(b))}});
document.addEventListener('input',e=>{if(e.target.closest('#editor'))mark()});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;
 if(f.id==='editor'){
   const invalid=f.querySelector(':invalid');
   if(invalid){invalid.closest('details').open=true;invalid.focus();invalid.reportValidity();return}
   const d=readDoc(f);
   if(d.phases.some(p=>p.start&&p.due&&p.start>p.due)){flash('Az ütemtervben a kezdés nem lehet később a befejezésnél.');return}
   if(d.offerActive&&(!d.valid||!d.offerTitle||d.packages.some(p=>!p.scope||!p.duration||p.amount<=0))){root.querySelector('#group-packages').open=true;flash(messages.offer);return}
   if(P.id&&P.enabled&&!confirm('A mentett adatok az ügyfél számára is azonnal láthatók lesznek. Menti a módosítást?'))return;
   run(async()=>{P=(await request(P.id?'save':'create',{doc:d})).project;dirty=false;edit();flash('Projekt elmentve.')});
 }else run(async()=>{
  if(f.id==='unlock'){
   code=f.querySelector('input').value.toLowerCase().replace(/[-\s]/g,'');
   if(!/^[a-f0-9]{24}$/.test(code))throw Error('access');
   P=(await request('open')).project;view();
  }
  if(f.id==='rotate')await rotate(f);
  if(f.id==='reply')await sendReply(f)
 })
});
modal.addEventListener('close',()=>{if(!modal.open)document.getElementById('dialog-body').replaceChildren()});
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
window.addEventListener('hashchange',()=>{if(!dirty)location.reload()});
window.addEventListener('pagehide',()=>{if(P&&!demo){root.replaceChildren();if(modal.open)modal.close();P=null;code=session=''}});
window.addEventListener('pageshow',e=>{if(e.persisted&&!demo)location.reload()});
async function start(){
 const [type,id]=location.hash.slice(1).split('/');
 if(type==='belepes'){
   history.replaceState(null,'',location.pathname);
   setPage(pageIntro('Belépés a stúdióba','A belépő ellenőrzése folyamatban. Ha lejárt, térjen vissza a Google-belépőre, és frissítse azt.'));
   session=(await request('login',{ticket:id})).session;await studio();return
 }
 if(type==='minta'||type==='mintaajanlat'){demo=true;P=sample();tab=type==='minta'?'home':'offer';view();return}
 if((type==='projekt'||type==='ajanlat')&&/^[a-f0-9]{32}$/.test(id)){projectId=id;tab=type==='ajanlat'?'offer':'home'}
 entrance();
}
run(start);

