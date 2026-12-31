const examples = {
  'gozmozdony-utca': {
    title: 'Projekt G14',
    description: 'A panellakás új konyhát, fürdőszobát és külön WC-t kapott. A lakótereket egységes padlóval és új berendezéssel alakítottuk át.'
  },
  'balazs-bela-utca': {
    title: 'Projekt BB21',
    description: 'Ebben a 60 m²-es lakásban a részleges felújítás során megtartottuk az alaprajzot. Új konyha és fürdő készült, a többi szobát felfrissítettük és berendeztük.'
  },
  'vamhaz-korut': {
    title: 'Projekt V15',
    description: 'A nagypolgári lakás teljes műszaki felújítást kapott. Az új galéria és a fényakna a lakás elrendezését is megváltoztatta.'
  }
};
export function projectMatch(home, kitchen, bathroom, scope) {
  const slug = scope === 'partial' ? 'balazs-bela-utca'
    : home === 0 || home === 1 ? 'gozmozdony-utca'
    : scope === 'full' || home === 3 ? 'vamhaz-korut' : 'balazs-bela-utca';
  const room = kitchen ? 'konyha' : bathroom ? 'furdo' : 'nappali';
  const before = slug === 'vamhaz-korut' && room === 'nappali' ? 'nappali-szemben' : room;
  const after = slug === 'vamhaz-korut'
    ? {konyha:'gallery/konyha',furdo:'gallery/furdo-mosdo',nappali:'after/nappali-szemben'}[room]
    : 'after/'+room;
  return {...examples[slug], path:'/projektek/'+({'vamhaz-korut':'v15','balazs-bela-utca':'bb21','gozmozdony-utca':'g14'})[slug]+'/',
    beforeImage:'/images/projects/'+slug+'/before/'+before+'-640.webp',
    afterImage:'/images/projects/'+slug+'/'+after+'-640.webp'};
}
