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
  const title = document.getElementById('lp-title');
  if (title && creative==='b') title.textContent=title.dataset.alt;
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
      comparison:'compare',renovation_estimate_sent:'estimate',renovation_details_sent:'details',lp_calc:'calc'
    })[data.calculator_id]);
    if(!kind || flags.has(kind))return;
    if(kind==='view'||kind==='lead'||kind==='details'){
      try {sessionStorage.setItem('ufs-lp-origin', JSON.stringify({at:Date.now(),length,group,converted:kind==='lead'||flags.has('lead'),quote:kind==='details'||flags.has('details')}));} catch {}
    }
    if(event==='form_start' && data.form_id!=='contact')return;
    if(event==='cta_click' && !['hero','team','header','bottom'].includes(data.cta_id))return;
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
