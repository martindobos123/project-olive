(()=>{
const form = document.querySelector('#contact-form');
const match = /^#kalkulacio-([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/.exec(location.hash);
if (!form || !match) return;
const id = match[1];
const tag = id.slice(0,8);
const field = name => form.elements.namedItem(name);
const description = field('leiras');
const email = field('email');
const service = field('szolgaltatas');
if (!description || !email || !service) return;
let saved;
try {
  const candidate = JSON.parse(sessionStorage.getItem('uf:quote') || 'null');
  if (candidate?.id === id && Date.now() - candidate.time < 7200000) saved = candidate;
} catch {}
const linkText = 'Felújítási kalkuláció azonosítója: '+tag;
description.value = saved ? linkText+'\n\n'+saved.answers : linkText;
if (saved) {
  email.value = saved.email;
  field('kezdes').value = saved.start || '';
  field('keret').value = saved.budget || '';
  field('helyszin').value = saved.location || '';
}
const renovation = Array.from(service.options).find(option=>/felújítás/i.test(option.value));
if (renovation) service.value = renovation.value;
const notice = document.createElement('p');
notice.id = 'quote-context';
notice.className = 'quote-context';
notice.innerHTML = '<strong>Ajánlatkérés a kalkulációd alapján</strong><br>';
notice.append(saved
  ? 'Átvettük a korábbi válaszaidat. Egészítsd ki őket, ha szeretnéd.'
  : 'A kalkuláció azonosítója alapján látjuk a már elküldött válaszaidat. Itt megadhatod, amit még fontosnak tartasz.');
form.prepend(notice);
const idInput = document.createElement('input');
idInput.type = 'hidden';
idInput.name = 'kalkulacio_azonosito';
idInput.value = id;
form.append(idInput);
form.querySelector('button[type="submit"]').textContent = 'Árajánlatkérés elküldése';
form.scrollIntoView({block:'start'});
})();
