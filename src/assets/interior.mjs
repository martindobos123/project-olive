export const rates = [[12990,10990,8990],[17990,17990,17990],[32990,28990,24990]];
export const visualisationRate = 5500;
export const packageNames = hu => hu ? ['Alaprajz és stílustervezés','Teljes lakberendezés','Kulcsrakész berendezés'] : ['Layout and style design','Complete interior design','Turnkey furnishing'];
export const priceBreakdown = (a,i,with3d=true) => {
  const base = Math.round(estimate(a,rates[i]));
  const visualisation = i===1 && with3d ? Math.round(a*visualisationRate) : 0;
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
  const toggle = document.querySelector('#id-3d');
  const quoteToggle = document.querySelector('#iq-3d');
  const quoteToggleGroup = document.querySelector('#iq-3d-group');
  const optionField = document.querySelector('#iq-visualisation');
  const hu = document.documentElement.lang === 'hu';
  const format = n => new Intl.NumberFormat(hu?'hu-HU':'en-GB').format(n)+' Ft';
  const with3d = () => toggle ? toggle.checked : true;

  function updateQuote() {
    if (!area || !choice || !summary || !fee) return;
    const selected = choice.selectedOptions[0]?.getAttribute('data-package');
    const index = selected===null || selected===undefined ? null : Number(selected);
    if (quoteToggleGroup) quoteToggleGroup.hidden = index!==1;
    if (quoteToggle) {quoteToggle.disabled=index!==1;quoteToggle.checked=with3d();}
    if (optionField) optionField.value = index===1
      ? (with3d() ? (hu?'3D látványtervekkel és nappali 360° panorámával (+5 500 Ft/m²)':'With 3D renders and living-room 360° panorama (+5,500 Ft/m²)') : (hu?'3D látványtervek nélkül':'Without 3D renders'))
      : index===2 ? (hu?'3D látványtervek és 360° panoráma a csomagban':'3D renders and 360° panorama included') : index===0 ? (hu?'2D tervezés, 3D nélkül':'2D design, without 3D') : '';
    const size = Number(area.value);
    const validSize = area.value !== '' && area.validity.valid;
    if (validSize && size >= 10 && size <= 200 && index !== null) {
      const breakdown = priceBreakdown(size,index,with3d());
      fee.value = format(breakdown.total);
      summary.textContent = (hu?'Tájékoztató bruttó szolgáltatási díj: ':'Indicative gross service fee: ')+fee.value;
      if(index===1) summary.textContent += with3d()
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
      const total = quotePrice(size,index,with3d());
      document.querySelector('[data-price="'+index+'"]').textContent = format(total);
      document.querySelector('[data-unit="'+index+'"]').textContent = format(Math.round(total/size))+'/m²';
    });
    const base = document.querySelector('[data-design-price]');
    const addon = document.querySelector('[data-3d-price]');
    if(base) base.textContent = format(priceBreakdown(size,1,with3d()).base);
    if(addon) addon.textContent = with3d() ? format(size*visualisationRate) : (hu?'Nincs kiválasztva':'Not selected');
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
  toggle?.addEventListener('change',()=>update(number.value,false));
  quoteToggle?.addEventListener('change',()=>{if(toggle) toggle.checked=quoteToggle.checked;update(number.value,false);});
  area?.addEventListener('input',updateQuote);
  choice?.addEventListener('change',updateQuote);
  document.querySelector('#contact-form')?.addEventListener('reset',()=>setTimeout(()=>{if(toggle && quoteToggle) toggle.checked=quoteToggle.checked;update(number.value,false);},0));
}
