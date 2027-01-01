/* No click ID in URLs we create, analytics events, or the lead tracker. */
(() => {
  if(/^#kalkulacio-[a-f0-9-]+\./i.test(location.hash))return; // Preserve the original calculator source, not a later visit.
  const key='ufs-ads-click:v1', qs=new URLSearchParams(location.search);
  const form=document.querySelector('form#contact-form');
  const googleCampaign=/^ufs_g(?:0[1-9]|1\d|2[0-4])$/;
  const idPattern=/^[A-Za-z0-9][A-Za-z0-9_-]{9,240}$/;
  let ui,box,timer,handled=false;
  const toggleCalc=visible=>{
    const row=document.querySelector('#ufquick [data-uf-opt]');
    if(!row)return;
    row.hidden=!visible;
    if(!visible)row.querySelector('input').checked=false;
  };
  const clear=()=>{toggleCalc(false);try{sessionStorage.removeItem(key)}catch{} if(ui){ui.hidden=true;box.checked=false;}};
  function active(){
    try {
      const now=Date.now(), cfg=window.__ufsMeasurementConfig;
      const c=JSON.parse(localStorage.getItem('ufs-consent-v2'));
      if (!cfg?.active||!cfg.revision||c?.analytics!==true||c.marketing!==true||c.revision!==cfg.revision||
          !Number.isFinite(c.at)||c.at>now||now-c.at>=180*86400000) {clear();return;}
      if (!handled) {
        handled=true;
        const click=qs.get('gclid'), campaign=qs.get('utm_campaign');
        const code=form?.querySelector('[data-campaign-id]')?.dataset.campaignId?.toLowerCase();
        if(['gclid','fbclid','utm_source','utm_campaign','wbraid','gbraid','oppref'].some(k=>qs.has(k))) {
          clear();
          if(qs.get('utm_source')==='google'&&googleCampaign.test(campaign)&&
             (!code||campaign==='ufs_'+code)&&click&&idPattern.test(click)) {
            sessionStorage.setItem(key,JSON.stringify({click,campaign,at:now,consent:c.at}));
          }
        }
      }
      const record=JSON.parse(sessionStorage.getItem(key));
      if(!record||!idPattern.test(record.click)||!googleCampaign.test(record.campaign)||
        record.consent!==c.at||!Number.isFinite(record.at)||record.at<c.at||record.at>now||now-record.at>=1800000){clear();return;}
      return record;
    } catch { clear(); }
  }
  function refresh(){
    if(qs.has('lp_preview')||document.documentElement.dataset.lpPreview)return;
    const record=active();
    if(!record)return;
    clearTimeout(timer);
    timer=setTimeout(clear,Math.max(1,1800000+record.at-Date.now()));
    toggleCalc(true);
    const target=form?.querySelector('input[name="hozzajarulas"]')?.closest('.field');
    if(!target)return;
    if(!ui) {
      ui=document.createElement('div');ui.className='field field--check';
      box=document.createElement('input');box.type='checkbox';box.id='uf-offline';
      const label=document.createElement('label');label.htmlFor=box.id;
      label.textContent=document.documentElement.lang.startsWith('en')?
        'Optional. I agree to the studio using my Google Ads click ID to report if my enquiry qualifies or leads to a signed contract within 90 days. No name, email or phone number is sent to Google.':
        'Hozzájárulok, hogy a stúdió a kattintási azonosítóval 90 napon belül jelezze a Google Adsnek, ha megkeresésemből komoly érdeklődés vagy szerződés lesz. Nevet, e-mail-címet és telefonszámot nem adnak át. (Nem kötelező.)';
      ui.append(box,label);target.after(ui);
      form.addEventListener('formdata',e=>{
        if(!box.checked||ui.hidden)return;
        const current=active();
        if(!current||!e.formData.get('hozzajarulas'))return;
        e.formData.set('google_click_id',current.click);
        e.formData.set('ads_kampany',current.campaign);
        e.formData.set('ads_kattintas',new Date(current.at).toISOString());
        e.formData.set('ads_meres','GCLID_ONLY_OPT_IN_V1');
      });
    }
    ui.hidden=false;
  }
  function sourceCode(){
    try{
      if(qs.has('lp_preview')||document.documentElement.dataset.lpPreview)return '';
      const cfg=window.__ufsMeasurementConfig,c=JSON.parse(localStorage.getItem('ufs-consent-v2')),a=JSON.parse(sessionStorage.getItem('ufs-attribution-v1'));
      const now=Date.now();
      if(!cfg?.active||!cfg.revision||c?.analytics!==true||c.revision!==cfg.revision||a?.revision!==cfg.revision||
         !Number.isFinite(c.at)||c.at>now||now-c.at>=180*86400000||!Number.isFinite(a.at)||a.at<c.at||a.at>now||now-a.at>=1800000)return '';
      const k=a.utm_campaign;
      if((a.utm_source==='google'&&googleCampaign.test(k))||
         (a.utm_source==='meta'&&/^ufs_f(0[1-9]|1\d|2[0-3])$/.test(k)))return k.slice(4).toUpperCase();
    }catch{}
    return '';
  }
  form?.addEventListener('formdata',e=>{
    const code=sourceCode();
    if(code&&e.formData.get('hozzajarulas'))e.formData.set('meresi_kod',code);
  });
  document.addEventListener('ufs:calculator-email',refresh);
  document.addEventListener('ufs:calculator-send',e=>{
    const code=sourceCode();
    if(!code||!e.detail||!['estimate','details'].includes(e.detail.phase))return;
    e.detail.measurement='UFS_ANALYTICS_V1';e.detail.sourceCode=code;
    const opt=document.querySelector('#ufquick [data-uf-opt]:not([hidden]) input:checked');
    if(e.detail.phase!=='estimate'||!opt)return;
    const r=active();
    if(!r||r.campaign!=='ufs_'+code.toLowerCase())return;
    Object.assign(e.detail,{adsClick:r.click,adsAt:new Date(r.at).toISOString(),adsConsent:'GCLID_ONLY_OPT_IN_V1'});
  });
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',refresh);
  document.addEventListener('click',e=>{if(e.target.closest('[data-consent]'))queueMicrotask(refresh);});
  document.addEventListener('DOMContentLoaded',refresh);
})();
