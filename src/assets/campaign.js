(() => {
  'use strict';
  const form = document.getElementById('contact-form');
  const campaign = form?.querySelector('[data-campaign-id]');
  if (!campaign) return;
  const id = campaign.dataset.campaignId.toLowerCase();

  // Ad copy is determined solely by reviewed variants on the current route.
  const query = new URLSearchParams(location.search);
  const localMetaId = /^g(1[3-9]|2[01])$/.test(id) ? 'f' + (+id.slice(1)+2) : '';
  const ad = query.get('utm_campaign') === 'ufs_'+localMetaId && localMetaId ? localMetaId : id;
  const source = ad.startsWith('g') ? 'google' : 'meta';
  const tagged = query.get('utm_source')===source && query.get('utm_campaign')==='ufs_'+ad;
  const creative = tagged && ['a','b'].includes(query.get('utm_content')) ? query.get('utm_content') : '';
  // Only serve known text from this page. Never render URL-supplied strings.
  for(const node of document.querySelectorAll('.campaign-hero [data-alt]')){
    const field = localMetaId && tagged && ad===localMetaId ? (creative==='b'?'metaB':'metaA') : (creative==='b'?'alt':'');
    if(field && node.dataset[field]) node.textContent=node.dataset[field];
  }
  const sample = query.get('lp_preview');
  const preview = ['short','long'].includes(sample);
  const key = 'ufs-lp-length-v1';
  const root = document.documentElement;
  let length = preview ? sample : Math.random()<.5?'short':'long';
  root.dataset.lp = length;
  if (preview) root.dataset.lpPreview = 'true';
  const logo=document.querySelector('.uf-bar img');
  function fallback(){
    if(!logo || logo.hidden)return;
    const word=document.createElement('b');
    word.className='lp-press-text';
    word.textContent='Lakáskultúra';
    logo.hidden=true; logo.after(word);
  }
  logo?.addEventListener('error',fallback);
  if(logo?.complete && !logo.naturalWidth)fallback();
  if(preview){
    const note=document.createElement('div');
    note.className='lp-preview';
    note.textContent='Előnézet · '+(length==='short'?'Rövid':'Hosszú')+' változat. A mérés és az üzenetküldés szünetel.';
    document.querySelector('.campaign-enquiry>div').prepend(note);
    document.querySelector('#ufquick')?.setAttribute('data-demo','');

    form.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();form.querySelector('.form__status').textContent='Előnézetben nem küldünk üzenetet.'},true);
  }
  // A continuous invitation. A visitor who requests it gets one fixed deadline
  // shared across eligible pages. No date is stored just for viewing the page.
  const offer = document.getElementById('kedvezmeny');
  if (offer) {
    const storeKey='ufs-renovation-request-v1';
    const claim=offer.querySelector('[data-claim]');
    const state=offer.querySelector('[data-offer-state]');
    const contact=offer.querySelector('a');
    const note=offer.querySelector('[data-offer-note]');
    const teaser=document.querySelector('[href="#kedvezmeny"]');
    const dateFmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Budapest',year:'numeric',month:'2-digit',day:'2-digit'});
    const labelFmt=new Intl.DateTimeFormat('hu-HU',{timeZone:'UTC',year:'numeric',month:'long',day:'numeric'});
    const today=()=>dateFmt.format(new Date());
    const dateLabel=iso=>labelFmt.format(new Date(iso+'T12:00:00Z'));
    const endDay=iso=>{
      const d=new Date(iso+'T12:00:00Z');
      d.setUTCDate(d.getUTCDate()+5);
      return d.toISOString().slice(0,10);
    };
    let requested='',saved=false;
    const valid=s=>typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s+'T12:00:00Z'));
    function restore(){
      if(preview)return;
      try{
        const prev=localStorage.getItem(storeKey);
        if(valid(prev)&&(!requested||prev<=requested)){requested=prev;saved=true}
      }catch{}
    }
    const confirmation=document.createElement('p');
    confirmation.className='lp-confirmation';
    confirmation.hidden=true;
    document.querySelector('.campaign-enquiry>div').append(confirmation);
    const active=()=>!!requested && requested<=today() && today()<=endDay(requested);
    function refresh(){
      restore();
      const until=endDay(requested||today());
      const shown=dateLabel(until);
      const expired=requested&&!active();
      claim.hidden=!!requested;
      contact.hidden=!active();
      if(teaser)teaser.hidden=!!expired;
      if(expired){offer.querySelector('h2').textContent='A korábbi kedvezmény igénylése';offer.querySelector('[data-offer-terms]').hidden=true}
      confirmation.hidden=!!expired;
      if(!requested){
        confirmation.textContent='Ha most jelentkezik, a teljes felújítás és lakberendezés együttes megrendelésekor ingatlanonként egyszer bruttó 500 000 Ft kedvezményt kap. Az űrlap elküldésével még nem rendel meg munkát.';
        state.textContent='Ha ma igényli, a jelentkezési határidő '+shown+' 23:59 (budapesti idő). Öt napon belül elég jelentkeznie. A szerződésről később is dönthet.';
        if(preview) note.textContent='Előnézet. A kedvezmény kipróbálható, a dátumot nem mentjük.';
      }else if(!expired){
        state.textContent='A jelentkezés határideje '+shown+' 23:59 (budapesti idő). Küldje el az alábbi űrlapot, vagy telefonon jelezze az igénylés napját.';
        note.textContent=(preview?'Előnézet. ':saved?'':'A böngésző nem tudta menteni a dátumot. Jegyezze fel. ')+'Az igénylés napja '+dateLabel(requested)+' Az öt nap a kapcsolatfelvételre vonatkozik.';
        confirmation.textContent='A teljes felújítás és lakberendezés együttes megrendelésére szóló 500 000 Ft-os kedvezményt jelezzük az üzenetben. A jelentkezési határidő '+shown+' 23:59.';
      }else{
        state.textContent='Az igényléshez tartozó jelentkezési határidő lejárt. Ha időben jelentkezett, a kedvezményét figyelembe vesszük.';
        note.textContent='Az eredeti határidő '+shown+' 23:59 volt (budapesti idő).';
      }
      offer.hidden=false;
    }
    claim.addEventListener('click',()=>{
      restore();
      if(!requested){
        requested=today();
        if(!preview)try{localStorage.setItem(storeKey,requested);saved=localStorage.getItem(storeKey)===requested}catch{}
        if(!preview)window.ufsMeasurement?.track('calculator_interaction',{calculator_id:'lp_offer'});
      }
      refresh();
      if(!contact.hidden)contact.focus({preventScroll:true});
    });
    form.addEventListener('submit',()=>{if(requested)refresh()},true);
    form.addEventListener('formdata',e=>{
      if(preview)return;
      restore();
      if(requested&&!active())return;
      const start=requested||today();
      const details='Teljes felújítás és lakberendezés együtt · bruttó 500 000 Ft kedvezmény · igénylés '+start+' · jelentkezési határidő '+endDay(start)+' 23:59 (Budapest)';
      e.formData.set('kedvezmeny_hatarido',endDay(start));
      // The site's fallback e-mail composer uses the description field.
      e.formData.set('leiras',[e.formData.get('leiras'),details].filter(Boolean).join('\n'));
    });
    refresh();
    window.addEventListener('pageshow',refresh);
    window.addEventListener('storage',e=>{if(e.key===storeKey)refresh()});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
    let lastDay=today();
    setInterval(()=>{if(lastDay!==today()){lastDay=today();refresh()}},15000);
  }

  const flags = new Set();
  const group = tagged ? ad.toUpperCase()+'-'+(creative||'na').toUpperCase() : 'direct-'+id.toUpperCase();
  // Called exclusively inside the consent controller, after analytics opt-in.
  window.ufsLanding = (event,data) => {
    if(preview) return;
    if(event==='page_view'){
      try {
        const previous=JSON.parse(sessionStorage.getItem(key));
        if(previous && previous.at<=Date.now() && Date.now()-previous.at<1800000 && ['long','short'].includes(previous.length))
          root.dataset.lp=length=previous.length;
        sessionStorage.setItem(key,JSON.stringify({length,at:Date.now()}));
      } catch {}
    }
    const kind = ({
      page_view:'view',generate_lead:'lead',form_error:'error',contact_phone_click:'call',
      form_start:'start',cta_click:'cta'
    })[event] || (event==='calculator_interaction' && ({
      comparison:'compare',renovation_estimate_sent:'estimate',renovation_details_sent:'details',lp_calc:'calc',lp_offer:'offer'
    })[data.calculator_id]);
    if(!kind || flags.has(kind))return;
    if(kind==='view'||kind==='lead'||kind==='details'){
      try {sessionStorage.setItem('ufs-lp-origin', JSON.stringify({at:Date.now(),length,group,converted:kind==='lead'||flags.has('lead'),quote:kind==='details'||flags.has('details')}));} catch {}
    }
    if(event==='form_start' && data.form_id!=='contact')return;
    if(event==='cta_click' && !['hero','team','header','scroll_contact','bottom','offer_contact','panorama','costs','calculator'].includes(data.cta_id))return;
    flags.add(kind);
    // Built-in Event name and Content group dimensions work without a custom GA4 definition.
    window.gtag('event','lp_'+length+'_'+kind,{
      send_to:'G-11M7MVNNC8',content_group:group,lp_length:length,lp_test:'hierarchy_v1',
      page_location:location.origin+location.pathname,page_referrer:data.page_referrer||'',
      page_title:document.title,lp_campaign:tagged?ad:'direct',lp_creative:creative||'na'
    });
  };
  document.querySelectorAll('.ba__pair').forEach(pair=>{
    let initial=50;
    function compare(){
      const value=Number(pair.querySelector('input')?.value);
      if(Number.isFinite(value)&&value!==initial){
        initial=value;
        window.ufsMeasurement?.track('calculator_interaction',{calculator_id:'comparison'});
      }
    }
    pair.addEventListener('pointerup',compare);
    pair.addEventListener('input',compare);
  });
  const quick=document.getElementById('ufquick');
  if(quick){
    const calc=()=>window.ufsMeasurement?.track('calculator_interaction',{calculator_id:'lp_calc'});
    quick.addEventListener('click',calc,{once:true});
    quick.addEventListener('input',calc,{once:true});
  }
  form.addEventListener('reset',()=>{
    const status=form.querySelector('.form__status');
    if(!status.textContent.startsWith('Köszönjük'))return;
    status.textContent='Köszönjük, megérkezett az üzenete. E-mailben keressük a következő lépéssel. Ha van alaprajza vagy fotója, a válaszához csatolhatja.';
    status.tabIndex=-1;
    requestAnimationFrame(()=>{status.focus({preventScroll:true});status.scrollIntoView({block:'nearest'})});
  });

  // Only attach recognised test labels from a consented, current visit.
  form.addEventListener('formdata', ({formData}) => {
    try {
      if(preview || !flags.has('view'))return;
      const session = JSON.parse(sessionStorage.getItem('ufs-attribution-v1'));
      const consent = JSON.parse(localStorage.getItem('ufs-consent-v2'));
      const revision = window.__ufsMeasurementConfig?.revision;
      if (!revision || !consent?.analytics || consent.revision !== revision || session?.revision !== revision) return;
      const age = Date.now() - session.at;
      if (!(age >= 0 && age < 1800000) || Date.now() - consent.at >= 180 * 86400000) return;
      formData.set('landing_valtozat',length);
      // The three house pages share their forms with local Search campaigns.
      const localSearch = {
        f12: ['ufs_g13', 'ufs_g14'],
        f13: ['ufs_g15', 'ufs_g16', 'ufs_g17'],
        f14: ['ufs_g18', 'ufs_g19', 'ufs_g20', 'ufs_g21']
      }[id]?.includes(session.utm_campaign);
      // Each local page has one Search code and one corresponding Meta code.
      const metaId = {
        g13:'f15', g14:'f16', g15:'f17', g16:'f18', g17:'f19',
        g18:'f20', g19:'f21', g20:'f22', g21:'f23'
      }[id];
      const localMeta = metaId && session.utm_campaign === 'ufs_' + metaId;
      const source = localMeta ? 'meta' : (localSearch || id.startsWith('g') ? 'google' : 'meta');
      if (session.utm_source !== source || (!localSearch && !localMeta && session.utm_campaign !== 'ufs_' + id)) return;
      if (!['a','b'].includes(session.utm_content)) return;
      if (localMeta) {
        formData.set('kampany', campaign.value.replace(/^G\d+/, metaId.toUpperCase()));
      }
      formData.set('utm_source', source);
      formData.set('utm_campaign', session.utm_campaign);
      formData.set('utm_medium', source === 'google' ? 'cpc' : 'paid_social');
      formData.set('utm_content', session.utm_content);
    } catch { /* The form also works with storage disabled. */ }
  });

  const steps = Array.from(form.querySelectorAll('.campaign-step'));
  if (!steps.length) return;
  const details = document.createElement('div');
  details.className = 'campaign-contact';
  const last = steps[steps.length - 1];
  while (last.nextElementSibling) details.append(last.nextElementSibling);
  form.append(details);
  const progress = document.createElement('p');
  progress.className = 'campaign-progress';
  progress.setAttribute('aria-live','polite');
  form.prepend(progress);
  const nav = document.createElement('div');
  nav.className = 'campaign-navigation';
  nav.innerHTML = '<button type="button" class="btn btn--line">Vissza</button><button type="button" class="btn btn--solid">Tovább →</button>';
  form.append(nav);
  const [back, next] = nav.children;
  let index = 0;
  function show(step, focus=true) {
    index = step;
    const final = step === steps.length;
    steps.forEach((field, position) => { field.hidden = position !== step; });
    details.hidden = !final;
    back.hidden = step === 0;
    next.hidden = final;
    progress.textContent = (step + 1) + ' / ' + (steps.length + 1) + (final ? ' · Elérhetőség' : steps[0].hasAttribute('data-house') ? ' · Az Ön háza' : ' · Az Ön lakása');
    if (focus) {
      const target = final ? details.querySelector('input:not([type=hidden])') : steps[step].querySelector('legend');
      target.focus({preventScroll:true});
      form.scrollIntoView({block:'nearest'});
    }
  }
  next.addEventListener('click', () => {
    if (steps[index].querySelector('input').reportValidity()) show(index + 1);
  });
  back.addEventListener('click', () => show(index - 1));
  form.addEventListener('submit', event => {
    if (index < steps.length) {
      event.preventDefault();
      event.stopImmediatePropagation();
      next.click();
    }
  });
  form.addEventListener('reset', () => {
    // Keep the success message visible until the visitor starts another request.
    const status = details.querySelector('.form__status');
    form.append(status);
    show(0,false);
    form.addEventListener('change', () => {
      status.textContent = '';
      details.append(status);
    }, {once:true});
  });
  show(0,false);
})();
