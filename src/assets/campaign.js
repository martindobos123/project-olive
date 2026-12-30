(() => {
  'use strict';
  const form = document.getElementById('contact-form');
  const campaign = form?.querySelector('[data-campaign-id]');
  if (!campaign) return;
  const id = campaign.dataset.campaignId.toLowerCase();

  // Only attach recognised test labels from a consented, current visit.
  form.addEventListener('formdata', ({formData}) => {
    try {
      const session = JSON.parse(sessionStorage.getItem('ufs-attribution-v1'));
      const consent = JSON.parse(localStorage.getItem('ufs-consent-v2'));
      const revision = window.__ufsMeasurementConfig?.revision;
      if (!revision || !consent?.analytics || consent.revision !== revision || session?.revision !== revision) return;
      const age = Date.now() - session.at;
      if (!(age >= 0 && age < 1800000) || Date.now() - consent.at >= 180 * 86400000) return;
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
