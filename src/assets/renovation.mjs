import {renovationOptions} from './renovation-prices.mjs';
export const bands=renovationOptions[2].map(option=>option.price);
export function estimate(area,tier,extra,reserve){
 if(!Number.isInteger(area)||area<10||area>250||!bands[tier]||!Number.isFinite(extra)||extra<0||extra>500000000||!Number.isFinite(reserve)||reserve<0||reserve>30)return null;
 return bands[tier].map(rate=>{const works=rate*area,buffer=Math.round((works+extra)*reserve/100);return {works,buffer,total:works+extra+buffer}});
}
if(typeof document!=='undefined'){
 const form=document.querySelector('#reno-budget');
 if(form){
 const hu=document.documentElement.lang==='hu',fmt=new Intl.NumberFormat(hu?'hu-HU':'en-GB');
 const f=form.elements;
 function render(){
 const result=estimate(f.area.valueAsNumber,Number(f.finish.value),f.extra.valueAsNumber,f.reserve.valueAsNumber);
 for(const key of ['works','buffer','total'])f[key].value=result?result.map(row=>fmt.format(row[key])).join(' – ')+' Ft':'—';
 form.querySelector('[data-error]').hidden=!!result;
 }
 form.addEventListener('input',render);form.addEventListener('change',render);
 form.addEventListener('submit',e=>{e.preventDefault();render()});
 form.addEventListener('reset',()=>setTimeout(render,0));render();
 }
}
