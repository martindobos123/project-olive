const examples = {
  'g14': {
    title: 'Projekt G14',
    description: 'A panellakás új konyhát, fürdőszobát és külön WC-t kapott. A lakótereket egységes padlóval és új berendezéssel alakítottuk át.'
  },
  'bb21': {
    title: 'Projekt BB21',
    description: 'Ebben a 60 m²-es lakásban a részleges felújítás során megtartottuk az alaprajzot. Új konyha és fürdő készült, a többi szobát felfrissítettük és berendeztük.'
  },
  'v15': {
    title: 'Projekt V15',
    description: 'A nagypolgári lakás teljes műszaki felújítást kapott. Az új galéria és a fényakna a lakás elrendezését is megváltoztatta.'
  }
};
export function projectMatch(home, kitchen, bathroom, scope) {
  const slug = scope === 'partial' ? 'bb21'
    : home === 0 || home === 1 ? 'g14'
    : scope === 'full' || home === 3 ? 'v15' : 'bb21';
  const room = kitchen ? 'konyha' : bathroom ? 'furdo' : 'nappali';
  const before = slug === 'v15' && room === 'nappali' ? 'nappali-szemben' : room;
  const after = slug === 'v15'
    ? {konyha:'gallery/konyha',furdo:'gallery/furdo-mosdo',nappali:'after/nappali-szemben'}[room]
    : 'after/'+room;
  return {...examples[slug], path:'/projektek/'+({'v15':'v15','bb21':'bb21','g14':'g14'})[slug]+'/',
    beforeImage:'/images/projects/'+slug+'/before/'+before+'-640.webp',
    afterImage:'/images/projects/'+slug+'/'+after+'-640.webp'};
}
