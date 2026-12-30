// Progressive base fees: first 35 m², next 25 m², then the portion above 60 m².
// The same approximate +20% / reference / -20% proportions apply to all packages.
export const rates = [[13190,10990,8790],[19190,15990,12790],[27590,22990,18390]];
export const visualisationRate = 5500;
export const packageNames = hu => hu ? ['Alaprajz és stílustervezés','Teljes lakberendezés','Kulcsrakész berendezés'] : ['Layout and style design','Complete interior design','Turnkey furnishing'];
export const priceBreakdown = (a,i,with3d=true) => {
  const base = Math.round(estimate(a,rates[i]));
  const visualisation = with3d ? Math.round(a*visualisationRate) : 0;
  return {base,visualisation,total:base+visualisation};
};
export const quotePrice = (a,i,with3d=true) => priceBreakdown(a,i,with3d).total;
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
  const toggles = [...document.querySelectorAll('[data-3d]')];
  const quoteToggle = document.querySelector('#iq-3d');
  const quoteToggleGroup = document.querySelector('#iq-3d-group');
  const optionField = document.querySelector('#iq-visualisation');
  const hu = document.documentElement.lang === 'hu';
  const format = n => new Intl.NumberFormat(hu?'hu-HU':'en-GB').format(n)+' Ft';
  const with3d = index => toggles.find(toggle=>Number(toggle.getAttribute('data-3d'))===index)?.checked ?? true;
  const set3d = (index,checked) => toggles.forEach(toggle=>{if(Number(toggle.getAttribute('data-3d'))===index) toggle.checked=checked;});
  const selectedIndex = () => {const value=choice?.selectedOptions[0]?.getAttribute('data-package');return value==null?null:Number(value);};

  function updateQuote() {
    if (!area || !choice || !summary || !fee) return;
    const index = selectedIndex();
    if (quoteToggleGroup) quoteToggleGroup.hidden = index===null;
    if (quoteToggle) {quoteToggle.disabled=index===null;quoteToggle.checked=with3d(index);}
    if (optionField) optionField.value = index===null ? '' : with3d(index)
      ? (hu?'3D látványtervekkel és nappali 360° panorámával (+5 500 Ft/m²)':'With 3D renders and living-room 360° panorama (+5,500 Ft/m²)')
      : (hu?'3D látványtervek nélkül':'Without 3D renders');
    const size = Number(area.value);
    const validSize = area.value !== '' && area.validity.valid;
    if (validSize && size >= 10 && size <= 200 && index !== null) {
      const breakdown = priceBreakdown(size,index,with3d(index));
      fee.value = format(breakdown.total);
      summary.textContent = (hu?'Tájékoztató bruttó lakberendezési díj: ':'Indicative gross interior-design fee: ')+fee.value;
      summary.textContent += with3d(index)
        ? ' ('+(hu?'tervezés: ':'design: ')+format(breakdown.base)+' + 3D: '+format(breakdown.visualisation)+')'
        : (hu?' · 3D nélkül':' · without 3D');
    } else {
      const custom = !!choice.value && validSize;
      fee.value = custom ? (hu?'Egyedi ajánlat szükséges':'Bespoke quote required') : '';
      summary.textContent = custom
        ? (hu?'Egyedi ajánlatot készítünk az egyeztetett feladatra.':'We will prepare a bespoke quote for the agreed scope.')
        : (hu?'Adja meg az alapterületet és válasszon csomagot a tájékoztató díjhoz.':'Enter the area and choose a package to see an indicative fee.');
    }
  }

  function update(value,syncArea=true) {
    if(!slider || !number) return;
    const size = Math.max(10,Math.min(200,Math.round(Number(value)||10)));
    slider.value = String(areaToSlider(size));
    slider.setAttribute('aria-valuetext',size+' m²');
    number.value = String(size);
    rates.forEach((rate,index) => {
      const total = quotePrice(size,index,with3d(index));
      document.querySelector('[data-price="'+index+'"]').textContent = format(total);
      document.querySelector('[data-unit="'+index+'"]').textContent = format(Math.round(priceBreakdown(size,index).base/size))+'/m²';
    });
    rates.forEach((rate,index)=>{
      const base=document.querySelector('[data-design-price="'+index+'"]');
      const addon=document.querySelector('[data-3d-price="'+index+'"]');
      const status=document.querySelector('[data-3d-status="'+index+'"]');
      if(status) status.textContent=with3d(index)?(hu?'Az ár tartalmazza':'Included in total'):(hu?'Kikapcsolva':'Not included');
      if(base) base.textContent=format(priceBreakdown(size,index,with3d(index)).base);
      if(addon) addon.textContent=with3d(index)?format(size*visualisationRate):(hu?'Nincs kiválasztva':'Not selected');
    });
    if (area && syncArea) area.value = String(size);
    updateQuote();
  }
  if(slider && number) {
    slider.addEventListener('input',()=>update(sliderToArea(Number(slider.value))));
    number.addEventListener('change',()=>update(number.value));
    number.addEventListener('input',()=>{if(number.validity.valid && number.value!=='') update(number.value);});
    document.querySelectorAll('[data-quote]').forEach(link=>{
      link.addEventListener('click',()=>{
        if(!choice || !area) return;
        const option=choice.querySelector('[data-package="'+link.getAttribute('data-quote')+'"]');
        if(option) choice.value=option.value;
        area.value=number.value;
        updateQuote();
      });
    });
    update(number.value || 54);
  }
  toggles.forEach(toggle=>toggle.addEventListener('change',()=>{
    set3d(Number(toggle.getAttribute('data-3d')),toggle.checked);
    update(number.value,false);
  }));
  quoteToggle?.addEventListener('change',()=>{
    set3d(selectedIndex(),quoteToggle.checked);
    update(number.value,false);
  });
  area?.addEventListener('input',updateQuote);
  choice?.addEventListener('change',updateQuote);
  if (number) document.querySelector('#contact-form')?.addEventListener('reset',()=>setTimeout(()=>update(number.value,false),0));
}
