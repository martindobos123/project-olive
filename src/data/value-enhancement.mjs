import { staging, stagingRate, stagingTotal, formatFee } from '../assets/value-enhancement.mjs';

export const preparationTasks = [
  { icon:'boxes', title:{hu:'Pakolás és rend',en:'Decluttering and order'}, text:{hu:'Átrendezzük a bútorokat, rendet teszünk, és megbeszéljük, mely tárgyakat érdemes elpakolni, hogy jobban látszódjon a lakás.',en:'We rearrange furniture, tidy up and agree which items to put away so buyers can see the apartment clearly.'} },
  { icon:'sparkle', title:{hu:'Tisztaság és friss festés',en:'Cleaning and fresh paint'}, text:{hu:'Megszervezzük a takarítást, és ahol indokolt, tisztasági festéssel frissítjük fel a helyiségeket.',en:'We arrange cleaning and refresh rooms with a coat of paint where it will make a difference.'} },
  { icon:'tool', title:{hu:'Kisebb javítások',en:'Minor repairs'}, text:{hu:'Rendbe tesszük az apró, zavaró részleteket: egy meglazult kilincset, sérült szegélyt vagy hibás lámpát.',en:'We fix small details that spoil the impression: a loose handle, damaged trim or a faulty light.'} },
  { icon:'sofa', title:{hu:'Bútorok és berendezés',en:'Furniture and layout'}, text:{hu:'A meglévő bútorokból indulunk ki, és szükség szerint saját berendezéssel egészítjük ki a lakást.',en:'We work with the furniture already there and add our own furnishings where needed.'} },
  { icon:'sun', title:{hu:'Színek és otthonosság',en:'Colour and finishing touches'}, text:{hu:'Lámpákkal, textilekkel, képekkel és dekorációval tesszük egységessé és otthonossá a tereket.',en:'Lighting, textiles, artwork and accessories bring the rooms together and make them feel welcoming.'} },
  { icon:'camera', title:{hu:'Fotózás és hirdetés',en:'Photography and listing'}, text:{hu:'Fotózásra kész állapotba hozzuk a lakást, megszervezzük a fotózást, és segítünk a hirdetési anyag összeállításában.',en:'We get the apartment photo-ready, arrange photography and help prepare the listing materials.'} },
];
export const preparationFaq = [
 ['Hogyan számolják ki a díjat?', 'How is the fee calculated?',
 `A bejárás és a szervezés költsége nagyobb lakásnál több négyzetméterre oszlik el, így az egységár alacsonyabb. Egy ${staging.initial} m²-es lakásnál a bruttó szolgáltatási díj ${formatFee(stagingRate(staging.initial),'hu')}/m², összesen ${formatFee(stagingTotal(staging.initial),'hu')}. Az anyagokat, a bútorokat, a kivitelezést, a szállítást és a fotózást külön árazzuk. A teljes összeget a bejárás után, a munka kezdete előtt rögzítjük.`,
 `The cost of the visit and coordination is spread over more square metres in a larger apartment, reducing the unit rate. For a ${staging.initial} m² apartment, the gross service fee is ${formatFee(stagingRate(staging.initial),'en')}/m², or ${formatFee(stagingTotal(staging.initial),'en')} in total. We quote separately for materials, furniture, trades, delivery and photography. We confirm the total after the visit and before work begins.`],
 ['Ki fizeti a felkészítést?', 'Who pays for the work?',
 'A tulajdonos rendeli meg és fizeti a munkát az elfogadott ajánlat szerint. A díj független attól, hogy mikor és milyen áron talál vevőt vagy bérlőt.',
 'The owner commissions and pays for the agreed work. The fee is independent of the eventual price and date of sale or letting.'],
 ['Lakott otthont is vállalnak?', 'Can you stage an occupied home?',
 'Igen. Először a meglévő bútorokat rendezzük át. Közösen választjuk ki, mit érdemes a fotózás és a megtekintések idejére elpakolni.',
 'Yes. We start with the existing furniture and agree what to store for photography and viewings.'],
 ['Mi történik egy üres lakással?', 'What about an empty apartment?',
 'A berendezéssel megmutatjuk, hol fér el egy étkezőasztal, egy kanapé vagy egy teljes méretű ágy. Az ajánlatban rögzítjük, mely bútorok maradnak a lakásban.',
 'Furniture shows where a dining table, sofa or full-size bed will fit. The quote specifies which items will remain in the property.'],
 ['Milyen felújítás fér bele?', 'How much renovation is included?',
 'A festéstől a kisebb javításokon át a lámpák cseréjéig mindent tételesen egyeztetünk. Ha a konyha vagy a fürdő teljes cserére szorul, arra külön költségtervet adunk.',
 'We list all agreed work, from painting and repairs to replacing lights. If the kitchen or bathroom needs a complete refit, we price that separately.'],
 ['Mikor lehet fotózni?', 'When can we take photos?',
 'A bejárás után a munkákhoz és a bútorok szállításához igazítjuk a fotózás időpontját. A kész lakást a hirdetéshez berendezzük és igény szerint lefotózzuk.',
 'After the visit, we plan photography around the work and furniture deliveries. We style the finished apartment and can photograph it for the listing.'],
 ['Mit küldjek az első egyeztetéshez?', 'What should I send first?',
 'A kerület, az alapterület és néhány friss fotó elég a beszélgetéshez. Ha már van hirdetése, annak a linkjét is elküldheti.',
 'The district, floor area and a few recent photos are enough to get started. You can also send the listing link.']
].map(([hu,en,a,b])=>({q:{hu,en},a:{hu:a,en:b}}));
