const examples = {
  'gozmozdony-utca': {
    title: 'Gőzmozdony utca',
    description: 'A panellakás új konyhát, fürdőszobát és külön WC-t kapott. A lakótereket egységes padlóval és új berendezéssel alakítottuk át.'
  },
  'balazs-bela-utca': {
    title: 'Balázs Béla utca',
    description: 'A felújítás során a falakat és a padlót is megújítottuk. A konyha és a nappali berendezését összehangoltuk.'
  },
  'vamhaz-korut': {
    title: 'Vámház körút',
    description: 'A nagypolgári lakás teljes műszaki felújítást kapott. Az új galéria és a fényakna a lakás elrendezését is megváltoztatta.'
  }
};
export function projectMatch(home, kitchen, bathroom) {
  const slug = home === 0 || home === 1 ? 'gozmozdony-utca'
    : home === 3 ? 'vamhaz-korut' : 'balazs-bela-utca';
  const room = kitchen ? 'konyha' : bathroom ? 'furdo' : 'nappali';
  const before = slug === 'vamhaz-korut' && room === 'nappali' ? 'nappali-szemben' : room;
  const after = slug === 'vamhaz-korut'
    ? {konyha:'gallery/konyha',furdo:'gallery/furdo-mosdo',nappali:'after/nappali-szemben'}[room]
    : 'after/'+room;
  return {...examples[slug], path:'/projektek/'+slug+'/',
    beforeImage:'/images/projects/'+slug+'/before/'+before+'-640.webp',
    afterImage:'/images/projects/'+slug+'/'+after+'-640.webp'};
}
