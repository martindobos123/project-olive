export const renovationOptions = [
  [
    {label:'Egyszerű lakásfrissítés', en:'Light refresh', note:'Festés, kisebb faljavítások és egyszerű padlócsere.', price:[40000,60000], unit:'area'},
    {label:'Átfogó lakásfrissítés', en:'Extensive refresh', note:'Teljes felület-előkészítés, új burkolatok és beltéri ajtók. A gépészet marad.', price:[100000,150000], unit:'area', largeAreaPricing:true}
  ],
  [
    {label:'Fürdőszoba', en:'Bathroom', note:'Egy átlagos fürdő bontással, burkolattal és szaniterekkel. A helyiség a helyén marad.', price:[2400000,3200000], unit:'room'},
    {label:'Konyha', en:'Kitchen', note:'Bontás, kiállások, burkolás és festés egy konyhában. A bútor és a gépek külön tétel.', price:[1500000,2400000], unit:'room'},
    {label:'Fürdőszoba és konyha', en:'Bathroom and kitchen', note:'Mindkét helyiség kivitelezése. A konyhabútor és a gépek külön tétel.', price:[3900000,5600000], unit:'room'}
  ],
  [
    {label:'Alap teljes felújítás', en:'Standard full renovation', note:'Bontás, gépészet, villanyszerelés, fürdő, festés, burkolatok és beltéri ajtók.', price:[290000,330000], unit:'area'},
    {label:'Prémium teljes felújítás', en:'Premium full renovation', note:'Teljes műszaki felújítás magasabb kategóriájú burkolatokkal, szaniterekkel és összetettebb világítással.', price:[500000,650000], unit:'area'}
  ]
];

export const largeRefreshThreshold = 70;

export function estimateRenovation(option, area, panel = false) {
  const panelFactor = panel ? .75 : 1;
  let pricedArea = option.unit === 'room' ? 1 : area;
  if (option.largeAreaPricing && area > largeRefreshThreshold) {
    // Additional area initially uses a lower marginal rate, capped at a 30% average reduction.
    pricedArea = Math.max(area * .70, largeRefreshThreshold + (area - largeRefreshThreshold) * .20);
  }
  return option.price.map(rate => Math.round(rate * panelFactor * pricedArea));
}
