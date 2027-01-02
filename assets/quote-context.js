/* The private part of a mailed link is consumed before any analytics loads.
 * The ordinary reference number never authorizes a remote lookup. */
(() => {
  // A second offer opened into an existing contact tab changes only the hash.
  window.addEventListener('hashchange',()=>{if (location.hash.startsWith('#kalkulacio-')) location.reload();});
  const match = /^#kalkulacio-([0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})(?:\.([0-9]{13}_[0-9a-f]{64}))?$/.exec(location.hash);
  if (!match) return;
  const [,id,token] = match;
  const endpoint = document.currentScript?.dataset.endpoint;
  try { history.replaceState(history.state,'',location.pathname+location.search); } catch {}
  const form = document.getElementById('contact-form');
  if (!form) return;
  const field = name => form.elements.namedItem(name);
  const description = field('leiras'), email = field('email'), service = field('szolgaltatas');
  const submit = form.querySelector('button[type="submit"]');
  if (!description || !email || !service || !submit) return;
  const ref = id.slice(0,8);
  const prefix = 'Felújítási kalkuláció azonosítója: '+ref;
  const notice = document.createElement('div'), status = document.createElement('p');
  notice.className = 'quote-context';
  notice.id = 'quote-context';
  const heading = document.createElement('strong');
  heading.textContent = 'Ajánlatkérés a kalkuláció alapján';
  status.setAttribute('role','status');
  notice.append(heading,status);
  form.prepend(notice);
  const hidden = document.createElement('input');
  hidden.type = 'hidden';
  hidden.name = 'kalkulacio_azonosito';
  hidden.value = id;
  form.append(hidden);
  description.value = prefix;
  submit.textContent = 'Árajánlatkérés elküldése';
  form.scrollIntoView({block:'start'});

  function serviceFor(q) {
    // Older tabs saved only the lines of the calculation.
    const combined = q.design===1 || q.design===2 ||
      (!Number.isInteger(q.design) && /Lakberendezés: Tervezést|Lakberendezés összesen:/.test(q.answers));
    if (combined) return 'Felújítás és lakberendezés együtt';
    // Free-form requests may mention another service. The actual choice takes precedence.
    if (q.type===1) return 'Részleges felújítás';
    if (q.type===0 || /lakásfrissítés/i.test(q.answers)) return 'Lakásfrissítés';
    if (/· (Fürdőszoba|Konyha|Fürdőszoba és konyha) ·/.test(q.answers)) return 'Részleges felújítás';
    return 'Teljes generálfelújítás';
  }

  function apply(q) {
    if (!q || q.id!==id || typeof q.answers!=='string' || !q.answers.trim() ||
        typeof q.email!=='string' || !q.email.includes('@') || !notice.isConnected) return false;
    const picked = serviceFor(q);
    const option = Array.from(service.options).find(o=>o.value===picked);
    if (option && !edited.has(service)) service.value = option.value;
    if (!edited.has(email)) email.value = q.email;
    if (!edited.has(description)) description.value = prefix+'\n\n'+q.answers;
    description.rows = 7;
    if (!edited.has(field('helyszin'))) field('helyszin').value = q.location || '';
    if (!edited.has(field('kezdes'))) field('kezdes').value = q.start || '';
    if (!edited.has(field('keret'))) field('keret').value = q.budget || '';
    status.textContent = 'Átvettük a kalkulációját és a válaszait. Küldés előtt mindent ellenőrizhet és kiegészíthet.';
    return true;
  }
  function local() {
    try {
      const q = JSON.parse(sessionStorage.getItem('uf:quote') || 'null');
      return q && Date.now()-q.time<7200000 && apply(q);
    } catch { return false; }
  }
  form.addEventListener('reset',()=>{
    try {
      if (JSON.parse(sessionStorage.getItem('uf:quote') || 'null')?.id===id) sessionStorage.removeItem('uf:quote');
    } catch {}
    description.rows=2;
  });
  const fallback = 'Azonosító alapján vissza tudjuk keresni a kalkulációját ('+ref+'). Kérjük, válassza ki a szolgáltatást, és adja meg elérhetőségét.';
  const edited = new Set();
  if (!token) {
    if (!local()) status.textContent=fallback;
    return;
  }

  const editable=[email,description,field('helyszin'),field('kezdes'),field('keret')];
  for (const el of [...editable,service]) el.addEventListener('input',()=>edited.add(el));
  let pending=false;
  form.addEventListener('submit',e=>{ if(pending){e.preventDefault();e.stopImmediatePropagation();} },true);
  function busy(value) {
    pending=value;
    submit.disabled=value;
    service.disabled=value;
    for(const input of editable) input.readOnly=value;
    notice.setAttribute('aria-busy',String(value));
  }

  async function restore() {
    if (pending || !notice.isConnected) return;
    busy(true);
    status.textContent='A válaszai betöltése folyamatban…';
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),16000);
    try {
      if (!endpoint) throw Error();
      const response=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',
        referrerPolicy:'no-referrer',signal:ctrl.signal,body:JSON.stringify({phase:'restore',id,token})});
      if(!response.ok) throw Error();
      const data=await response.json();
      if(data.ok && apply(data.quote)) return;
      if (!local()) status.textContent='A személyes link már nem érvényes. '+fallback;
    } catch {
      if (local()) return;
      status.textContent='A válaszok betöltése nem sikerült. '+fallback;
      const retry=document.createElement('button');
      retry.type='button';
      retry.className='link-arrow';
      retry.textContent='Betöltés újra';
      retry.addEventListener('click',restore);
      status.append(document.createElement('br'),retry);
    } finally {clearTimeout(timer);busy(false);}
  }
  restore();
})();
