/* Urban Flip Studio — progresszív bővítések. Minden tartalom JS nélkül is olvasható. */
(function () {
  'use strict';
  var doc = document;
  var EN = doc.documentElement.lang === 'en';
  var T = EN ? {
    contact: '/en/contact/',
    compare: 'Before and after comparison', compareHint: 'Higher values show more of the “before” photo.',
    before: 'Before', after: 'after',
    sending: 'Sending…',
    sent: 'Thank you, your message was submitted. We will be in touch soon.',
    failed: 'We could not confirm submission. Your details are still here. Open the message below and send it from your email app.',
    labels: { valasz: 'Reply via', nev: 'Name', email: 'Email', telefon: 'Phone', helyszin: 'Property location', szolgaltatas: 'Service / package', alapterulet: 'Area (m²)', latvanyterv: '3D visualisation option', felujitas: 'Separate renovation quote', kalkulalt_dij: 'Indicative gross service fee', kezdes: 'Planned start', keret: 'Estimated budget', leiras: 'Description' },
    subject: 'Project enquiry — ',
    mailto: function (to) { return 'We opened your email app with a pre-filled message — press send to deliver it. If it did not open, write to us directly at ' + to + '.'; },
  } : {
    contact: '/kapcsolat/',
    compare: 'Előtte–utána összehasonlítás', compareHint: 'Nagyobb értéknél több látszik az „előtte” képből.',
    before: 'Előtte', after: 'utána',
    sending: 'Küldés…',
    sent: 'Köszönjük, az üzenetet elküldtük. Hamarosan jelentkezünk.',
    failed: 'A küldést nem sikerült megerősíteni. Az adatok megmaradtak. Az alábbi gombbal megnyithatja az üzenetet, majd a levelezőjében küldheti el.',
    labels: { valasz: 'Válasz módja', nev: 'Név', email: 'E-mail', telefon: 'Telefon', helyszin: 'Ingatlan helye', szolgaltatas: 'Szolgáltatás / csomag', alapterulet: 'Alapterület (m²)', latvanyterv: '3D látványtervezés', felujitas: 'Külön felújítási ajánlat', kalkulalt_dij: 'Tájékoztató bruttó szolgáltatási díj', kezdes: 'Tervezett kezdés', keret: 'Becsült keret', leiras: 'Leírás' },
    subject: 'Projekt-megkeresés — ',
    mailto: function (to) { return 'Megnyitottuk a levelezőprogramját egy előre kitöltött üzenettel — a küldés gombbal juttathatja el hozzánk. Ha nem nyílt meg, írjon közvetlenül a ' + to + ' címre.'; },
  };

  /* ---------- Fejléc: a kezdőlapon a hero fölött átlátszó, görgetéskor visszafogott sticky ---------- */
  var header = doc.querySelector('.header--overlay');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-solid', window.scrollY > 40); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobilmenü: natív modális <dialog> (fókuszcsapda + Escape a böngészőtől) ---------- */
  var menuBtn = doc.getElementById('menu-open');
  var mnav = doc.getElementById('mnav');
  if (menuBtn && mnav && typeof mnav.showModal === 'function') {
    menuBtn.addEventListener('click', function () {
      mnav.showModal();
      menuBtn.setAttribute('aria-expanded', 'true');
    });
    mnav.addEventListener('close', function () {
      menuBtn.setAttribute('aria-expanded', 'false');
      // A menü bezárásakor ne görgessünk vissza az oldalon belüli célpontról.
      menuBtn.focus({ preventScroll: true });
    });
    mnav.querySelector('.mnav__close').addEventListener('click', function () { mnav.close(); });
    mnav.addEventListener('click', function (e) {
      if (e.target === mnav) mnav.close(); // a háttérre kattintás bezár
      if (e.target.closest('a')) mnav.close();
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1280 && mnav.open) mnav.close(); });
  } else if (menuBtn) {
    menuBtn.addEventListener('click', function () { window.location.href = T.contact; });
  }

  /* ---------- Before–after slider (csak data-mode="slider" esetén) ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll('.ba[data-mode="slider"]'), function (fig) {
    var pair = fig.querySelector('.ba__pair');
    var room = fig.getAttribute('data-room') || '';
    var input = doc.createElement('input');
    input.type = 'range';
    input.min = '0'; input.max = '100'; input.step = '1'; input.value = '50';
    input.className = 'ba__range';
    input.setAttribute('aria-label', T.compare + (room ? ' – ' + room : '') + '. ' + T.compareHint);
    var handle = doc.createElement('span');
    handle.className = 'ba__handle';
    handle.setAttribute('aria-hidden', 'true');
    var set = function () {
      pair.style.setProperty('--pos', input.value + '%');
      input.setAttribute('aria-valuetext', T.before + ' ' + input.value + '%, ' + T.after + ' ' + (100 - input.value) + '%');
    };
    input.addEventListener('input', set);
    // egér + érintés: pointer-események (a touch-action: pan-y miatt a függőleges görgetés megmarad)
    var dragging = false;
    var fromX = function (e) {
      var r = pair.getBoundingClientRect();
      input.value = String(Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 100));
      set();
    };
    pair.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      dragging = true;
      try { pair.setPointerCapture(e.pointerId); } catch (err) { /* régi böngésző */ }
      fromX(e);
      input.focus({ preventScroll: true });
      e.preventDefault();
    });
    pair.addEventListener('pointermove', function (e) { if (dragging) fromX(e); });
    var stop = function () { dragging = false; };
    pair.addEventListener('pointerup', stop);
    pair.addEventListener('pointercancel', stop);
    pair.appendChild(input);
    pair.appendChild(handle);
    fig.classList.add('ba--slider');
    var hint = fig.querySelector('.ba__hint');
    if (hint) hint.hidden = false;
    set();
  });

  /* ---------- Tervlapozó (PlanCarousel): natív scroll-snap sor + nyilak, fülek, számláló ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-plan-carousel]'), function (root) {
    var track = root.querySelector('.plans-carousel__track');
    var slides = Array.prototype.slice.call(track.children);
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var count = root.querySelector('.plans-carousel__count');
    if (!slides.length) return;
    var current = 0;
    var render = function (i) {
      current = i;
      tabs.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      if (count) count.textContent = (i + 1) + ' / ' + slides.length;
    };
    var goTo = function (i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      render(i);
    };
    tabs.forEach(function (b) { b.addEventListener('click', function () { goTo(Number(b.getAttribute('data-index'))); }); });
    Array.prototype.forEach.call(root.querySelectorAll('[data-dir]'), function (b) {
      b.addEventListener('click', function () { goTo(current + Number(b.getAttribute('data-dir'))); });
    });
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var w = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0');
        var i = Math.round(track.scrollLeft / (w || 1));
        if (i !== current) render(Math.max(0, Math.min(slides.length - 1, i)));
      });
    }, { passive: true });
    root.classList.add('is-ready');
    render(0);
  });

  /* ---------- Galéria: kezdetben csak az első képek töltődnek, a többi gombnyomásra ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-gallery]'), function (list) {
    var more = list.parentNode.querySelector('.gallery-more button');
    if (!more) return;
    more.addEventListener('click', function () {
      var hidden = list.querySelectorAll('li.is-hidden');
      Array.prototype.forEach.call(hidden, function (li) { li.classList.remove('is-hidden'); });
      more.parentNode.hidden = true;
      if (hidden[0]) hidden[0].querySelector('button').focus();
    });
  });

  /* ---------- AccessibleLightbox: <dialog>, fókuszcsapda + Escape natívan, nyilak lapoznak ---------- */
  var lb = doc.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('.lightbox__stage img');
    var lbCap = lb.querySelector('.lightbox__caption');
    var lbCount = lb.querySelector('.lightbox__count');
    var items = [], idx = 0, opener = null;
    var show = function (i) {
      idx = (i + items.length) % items.length;
      var b = items[idx];
      lbImg.src = b.getAttribute('data-full');
      lbImg.alt = b.getAttribute('data-alt') || '';
      lbCap.textContent = b.getAttribute('data-alt') || '';
      lbCount.textContent = (idx + 1) + ' / ' + items.length;
    };
    doc.addEventListener('click', function (e) {
      var b = e.target.closest('[data-full]');
      if (!b) return;
      var group = b.closest('[data-gallery]');
      items = Array.prototype.slice.call(group.querySelectorAll('[data-full]'));
      opener = b;
      show(items.indexOf(b));
      lb.showModal();
    });
    lb.querySelector('.lightbox__close').addEventListener('click', function () { lb.close(); });
    lb.querySelector('.lightbox__nav--prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lightbox__nav--next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { show(idx - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { show(idx + 1); e.preventDefault(); }
    });
    lb.addEventListener('close', function () {
      lbImg.removeAttribute('src');
      if (opener) {
        var li = opener.closest('li.is-hidden');
        if (!li) opener.focus();
      }
    });
  }

  /* ---------- Kapcsolati űrlap ----------
     Ha van data-endpoint: fetch POST, és CSAK valódi 2xx válasz után ír sikert.
     Ha nincs: a látogató levelezőjében nyit egy előre kitöltött e-mailt (nem jelez hamis sikert). */
  var form = doc.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form__status');
    function draftUrl(data) {
      var lines = [];
      var labels = T.labels;
      Object.keys(labels).forEach(function (k) {
        var v = (data.get(k) || '').toString().trim();
        if (v) lines.push(labels[k] + ': ' + v);
      });
      var to = form.getAttribute('data-mailto');
      return  'mailto:' + to + '?subject=' + encodeURIComponent((form.getAttribute('data-subject') || T.subject) + (data.get('helyszin') || '')) + '&body=' + encodeURIComponent(lines.join('\n'));
    }
    var fallback = doc.createElement('a');
    fallback.className = 'btn';
    fallback.textContent = EN ? 'Open in my email app' : 'Megnyitás a saját levelezőmben';
    fallback.href = 'mailto:' + form.getAttribute('data-mailto');
    fallback.addEventListener('click', function () {
      fallback.href = draftUrl(new FormData(form));
      setTimeout(function () { fallback.href = 'mailto:' + form.getAttribute('data-mailto'); }, 0);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.getAttribute('aria-busy') === 'true' || !form.reportValidity()) return;
      if (form.elements.namedItem('_gotcha').value) return;
      if (window.ufsMeasurement) window.ufsMeasurement.track('form_submit_attempt', { form_id: form.hasAttribute('data-subject') ? 'interior' : 'contact' });
      var data = new FormData(form);
      var callback=data.get('valasz')==='callback';
      var endpoint = form.getAttribute('data-endpoint');
      if (endpoint) {
        var button = form.querySelector('button[type="submit"]');
        var controller = new AbortController();
        var timer = setTimeout(function () { controller.abort(); }, 20000);
        form.setAttribute('aria-busy', 'true');
        button.disabled = true;
        status.textContent = T.sending;
        data.set('subject', callback ? 'Urban Flip Studio – Visszahíváskérés' : form.hasAttribute('data-subject') ? 'Urban Flip Studio – Lakberendezési ajánlatkérés' : 'Urban Flip Studio – Kapcsolat');
        var propertyChoice = form.querySelector('input[data-property]:checked');
        if (propertyChoice) data.set('subject', data.get('subject') + ' – ' + propertyChoice.value);
        data.set('language', EN ? 'en' : 'hu');
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' },
          signal: controller.signal, credentials: 'omit', referrerPolicy: 'origin', redirect: 'error' })
          .then(function (r) {
            if (!r.ok) throw new Error(String(r.status));
            return r.json();
          })
          .then(function (result) {
            if (!result || result.error || (result.errors && result.errors.length) || (result.ok !== true && result.success !== true && typeof result.next !== 'string')) throw new Error('Rejected');
            status.textContent = callback ? (EN?'Thanks, we received your callback request.':'Köszönjük! Megkaptuk a visszahívási kérését.') : T.sent;
            if(callback) window.ufsMeasurement?.stage?.('callback_sent');
            form.reset();
            if (window.ufsMeasurement) window.ufsMeasurement.track('generate_lead', { form_id: form.hasAttribute('data-subject') ? 'interior' : 'contact' });
          })
          .catch(function () {
            status.textContent = T.failed + ' ';
            status.appendChild(fallback);
            if (window.ufsMeasurement) window.ufsMeasurement.track('form_error', { form_id: form.hasAttribute('data-subject') ? 'interior' : 'contact' });
          })
          .finally(function () {
            clearTimeout(timer);
            button.disabled = false;
            form.removeAttribute('aria-busy');
          });
        return;
      }
      var href = draftUrl(data);
      status.textContent = T.mailto(form.getAttribute('data-mailto'));
      if (window.ufsMeasurement) window.ufsMeasurement.track('email_draft_open', { form_id: form.hasAttribute('data-subject') ? 'interior' : 'contact' });
      window.location.href = href;
    });
  }

})();

/* Switch the reply channel without losing a prefilled calculator brief. */
(function(){
 const form=document.querySelector('#contact-form:has(.contact-choice)');
 if(form){
  const interests = [...form.querySelectorAll('input[data-property]')];
  if(interests.length){
   const clearResponse = () => {
    if(!form.hasAttribute('aria-busy')) form.querySelector('.form__status').textContent='';
   };
   interests.forEach(input=>input.addEventListener('change',clearResponse));
   const select = key => {
    const option = interests.find(input=>input.dataset.property===key);
    if(option){ option.checked=true; clearResponse(); }
   };
   const links = [...document.querySelectorAll('a[data-interest]')];
   links.forEach(a=>a.addEventListener('click',()=>select(a.dataset.interest)));
   const fromHash = () => select(links.find(a=>a.hash!=='#erdeklodes' && a.hash===location.hash)?.dataset.interest);
   window.addEventListener('hashchange',fromHash);
   fromHash();
  }
  const email=form.elements.email, phone=form.elements.telefon, submit=form.querySelector('button[type=submit]');
  const en=document.documentElement.lang==='en';
  const normal=en?'Send message':'Üzenet küldése';
  const sync=()=>{
   const callback=form.elements.valasz.value==='callback';
   phone.required=callback; email.required=!callback;
   phone.disabled=!callback; email.disabled=callback;
   phone.closest('.field').hidden=!callback;email.closest('.field').hidden=callback;
   submit.textContent=callback?(en?'Request a callback':'Visszahívást kérek'):form.querySelector('#quote-context')?'Árajánlatkérés elküldése':normal;
  };
  phone.pattern='(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[0-9+ \\(\\)\\-]+';
  phone.title=en?'Please enter a phone number with 7 to 15 digits.':'Adjon meg egy 7–15 számjegyből álló telefonszámot.';
  form.querySelector('.contact-choice').addEventListener('change',()=>{sync();if(phone.required)window.ufsMeasurement?.stage?.('callback_select')});
  form.addEventListener('reset',()=>requestAnimationFrame(()=>{
    form.querySelector('#quote-context')?.remove();
    form.querySelector('[name=kalkulacio_azonosito]')?.remove();
    const extra=form.querySelector('.contact-extra');
    if(extra) extra.open=false;
    sync();
  }));
  window.addEventListener('pageshow',sync);sync();
 }
 const link=document.querySelector('.scroll-contact');if(!link)return;
 const media=matchMedia('(max-width:799px)');
 const avoid=[...document.querySelectorAll('main form,main #ufquick,main [data-preparation-fee],main .closing-cta,footer,.campaign-enquiry,.id-quote-layout,main .mid-cta,main .ba,main [data-cta*=contact],main a.link-arrow[href*=kapcsolat],main .featured-design,main .id-panorama')];
 const visible=new Set();
 const update=()=>{link.hidden=!media.matches || scrollY<innerHeight*.85 || !!visible.size || !!document.querySelector('.consent:not([hidden]),dialog[open],input:focus,select:focus,textarea:focus')};
 if(!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)entry.isIntersecting?visible.add(entry.target):visible.delete(entry.target);update()},{rootMargin:'0px 0px 55px'});
 avoid.forEach(e=>observer.observe(e));
 let raf=false;
 function queue(){if(!raf){raf=true;requestAnimationFrame(()=>{raf=false;update()})}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);document.addEventListener('focusin',queue);document.addEventListener('focusout',queue);
 document.getElementById('consent')?.addEventListener('click',queue);update();
})();

