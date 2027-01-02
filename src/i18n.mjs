// Kétnyelvűség (HU alap, EN a /en/ alatt). A build nyelvenként egyszer rendereli az összes oldalt:
// setLang('hu') → oldalak → setLang('en') → oldalak. A szövegek { hu, en } objektumok, a t() a
// futó nyelv változatát adja vissza (sima string/szám változatlanul megy át).
export let lang = 'hu';
export const LANGS = ['hu', 'en'];
export const setLang = (l) => { lang = l; };

export const t = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'hu' in v ? (v[lang] ?? v.hu) : v);

import { guides } from './data/guides.mjs';
import {specialties} from './data/specialties.mjs';
const ROUTES = {
  'profile:sugi':{hu:'/rolunk/sugi/',en:'/en/about/sugi/'},
  'profile:martin':{hu:'/rolunk/martin/',en:'/en/about/martin/'},
  ...Object.fromEntries(specialties.map(([hu,en],i)=>['special:'+i,{hu:'/szolgaltatasok/'+hu+'/',en:'/en/services/'+en+'/'}])),
  guides:{hu:'/tudastar/',en:'/en/guides/'},
  renovation:{hu:'/lakasfelujitas-budapest/',en:'/en/apartment-renovation-budapest/'},
  ...Object.fromEntries(guides.map(([hu,en],i)=>['guide:'+i,{hu:'/tudastar/'+hu+'/',en:'/en/guides/'+en+'/'}])),
  home: { hu: '/', en: '/en/' },
  services: { hu: '/szolgaltatasok/', en: '/en/services/' },
  trade: { hu: '/ingatlan-adasvetel/', en: '/en/buying-and-selling/' },
  bespoke: { hu: '/egyedi-projektek/', en: '/en/bespoke-projects/' },
  interior: { hu: '/lakberendezes/', en: '/en/interior-design/' },
  gallery: { hu: '/galeria/', en: '/en/gallery/' },
  projects: { hu: '/projektek/', en: '/en/projects/' },
  about: { hu: '/rolunk/', en: '/en/about/' },
  contact: { hu: '/kapcsolat/', en: '/en/contact/' },
  imprint: { hu: '/impresszum/', en: '/en/legal-notice/' },
  terms: { hu: '/aszf/', en: '/en/terms/' },
  cookies: { hu: '/sutik/', en: '/en/cookies/' },
  privacy: { hu: '/adatkezeles/', en: '/en/privacy/' },
  investors: { hu: '/befektetoknek/', en: '/en/investors/' },
  investorLanding: { hu: '/befektetoi-egyuttmukodes/', en: '/en/investor-partnership/' },
  valueEnhancement: { hu: '/erteknoveles/', en: '/en/sale-preparation/' },
};

// href('services') / href('project:vamhaz-korut') — az aktuális (vagy megadott) nyelv útvonala
export function href(key, l = lang) {
  if (key.startsWith('investorProject:')) return `${ROUTES.investors[l]}${l === 'hu' ? 'projektek' : 'projects'}/${key.slice('investorProject:'.length)}/`;
  if (key.startsWith('project:')) return `${ROUTES.projects[l]}${key.slice(8)}/`;
  if (!ROUTES[key]) throw new Error(`Ismeretlen útvonal-kulcs: ${key}`);
  return ROUTES[key][l];
}

// a szakasz-horgonyok is nyelvfüggők (/#folyamat ↔ /en/#process)
export const anchors = { process: { hu: 'folyamat', en: 'process' } };
