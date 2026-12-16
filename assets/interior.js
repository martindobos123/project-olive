export const rates = [[12990,10990,8990],[17990,15990,13990],[32990,28990,24990]];
export const quotePrice = (a,i) => Math.round(estimate(a,rates[i])*(i===1?.9:1));
export const sliderToArea = p => Math.round(p<=100?10+p*.25:p<=200?35+(p-100)*.25:60+(p-200)*1.4);
export const areaToSlider = a => a<=35?(a-10)*4:a<=60?100+(a-35)*4:200+(a-60)/1.4;
export function estimate(a,r) {
  return Math.min(a,35)*r[0] + Math.min(Math.max(a-35,0),25)*r[1] + Math.max(a-60,0)*r[2];
}

if (typeof document !== 'undefined') {
  const slider = document.querySelector('#id-area');
  const number = document.querySelector('#id-number');
  const area = document.querySelector('#iq-alapterulet');
  const choice = document.querySelector('#iq-csomag');
  const summary = document.querySelector('#iq-summary');
  const fee = document.querySelector('#iq-estimate');
  const hu = document.documentElement.lang === 'hu';
  document.querySelector('[data-load-tour]')?.addEventListener('click',event=>{const frame=document.querySelector('[data-tour-frame]');frame.src=frame.dataset.src;frame.hidden=false;event.currentTarget.hidden=true;});
  const format = n => new Intl.NumberFormat(hu?'hu-HU':'en-GB').format(n)+' Ft';

  function updateQuote() {
    if (!area || !choice || !summary || !fee) return;
    const index = choice.selectedOptions[0]?.getAttribute('data-package');
    const size = Number(area.value);
    const validSize = area.value !== '' && area.validity.valid;
    if (validSize && size >= 10 && size <= 200 && index !== null && index !== undefined) {
      const total = format(quotePrice(size,Number(index)));
      fee.value = total;
      summary.textContent = (hu?'Tájékoztató bruttó szolgáltatási díj: ':'Indicative gross service fee: ')+total;
    } else {
      const custom = !!choice.value && validSize;
      fee.value = custom ? (hu?'Egyedi ajánlat szükséges':'Bespoke quote required') : '';
      summary.textContent = custom
        ? (hu?'Egyedi ajánlatot készítünk az egyeztetett feladatra.':'We will prepare a bespoke quote for the agreed scope.')
        : (hu?'Adja meg az alapterületet és válasszon csomagot a tájékoztató díjhoz.':'Enter the area and choose a package to see an indicative fee.');
    }
  }

  if (slider && number) {
    function update(value) {
      const size = Math.max(10,Math.min(200,Math.round(Number(value)||10)));
      slider.value = String(areaToSlider(size));
      slider.setAttribute('aria-valuetext',size+' m²');
      number.value = String(size);
      rates.forEach((rate,index) => {
        const total = quotePrice(size,index);
        const original = document.querySelector('[data-original="'+index+'"]');
        if(original) original.textContent = format(estimate(size,rate));
        document.querySelector('[data-price="'+index+'"]').textContent = format(total);
        document.querySelector('[data-unit="'+index+'"]').textContent = format(Math.round(total/size))+'/m²';
      });
      if (area) area.value = String(size);
      updateQuote();
    }
    slider.addEventListener('input',()=>update(sliderToArea(Number(slider.value))));
    number.addEventListener('change',()=>update(number.value));
    number.addEventListener('input',()=>{
      if (number.validity.valid && number.value !== '') update(number.value);
    });
    document.querySelectorAll('[data-quote]').forEach(link=>{
      link.addEventListener('click',()=>{
        if (!choice || !area) return;
        const option = choice.querySelector('[data-package="'+link.getAttribute('data-quote')+'"]');
        if (option) choice.value = option.value;
        area.value = number.value;
        updateQuote();
      });
    });
    update(number.value || 54);
  }
  area?.addEventListener('input',updateQuote);
  choice?.addEventListener('change',updateQuote);
  document.querySelector('#contact-form')?.addEventListener('reset',()=>setTimeout(updateQuote,0));
}

