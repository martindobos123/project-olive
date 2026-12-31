export function blank(){
 return {name:'',area:'',owner:'Sugi és Martin',intro:'',next:'',budget:0,finish:'',cover:'',phases:[],costs:[],decisions:[],picks:[],files:[],diary:[],
 offerActive:false,offerTitle:'Felújítás és lakberendezés',offerIntro:'',excluded:'',valid:'',recommend:'1',
 packages:['Alap','Összehangolt','Kulcsrakész'].map(title=>({title,amount:0,scope:'',duration:'',terms:''}))};
}
export function sample(){
 return {id:'demo',rev:1,enabled:true,answers:{},choice:null,doc:{...blank(),
 name:'A diófás otthon',area:'118 m²',owner:'Sugi és Martin',cover:'nappali',
 intro:'Elkészült az étkező világítási terve. A héten véglegesítjük a bútorok belső kiosztását, utána az asztalos ismét felméri a helyszínt.',
 next:'Kérjük, nézze át a gardrób belső kiosztását. A mintákat a következő bejárásra magunkkal visszük.',
 finish:'2027-05-28',budget:32000000,
 phases:[
 {title:'Felmérés és közös tervezés',start:'2027-01-11',due:'2027-02-05',state:'Kész',note:'Rögzítettük, mi marad meg az eredeti elrendezésből.'},
 {title:'Bontás és előkészítés',start:'2027-02-08',due:'2027-02-19',state:'Kész',note:'Kibontottuk a régi burkolatokat, a parkettát megvédtük.'},
 {title:'Gépészet és villanyszerelés',start:'2027-02-22',due:'2027-03-19',state:'Folyamatban',note:'A konyhai gépek helyét a bútortervvel egyeztetjük.'},
 {title:'Burkolás és festés',start:'2027-03-22',due:'2027-04-23',state:'Tervezett',note:'A két fürdőben a burkolatkiosztás lesz az első lépés.'},
 {title:'Bútorok és világítás',start:'2027-04-26',due:'2027-05-21',state:'Tervezett',note:'Gardrób, konyhai beépítés, lámpák és textilek.'},
 {title:'Közös átadás',start:'2027-05-24',due:'2027-05-28',state:'Tervezett',note:'Végigjárjuk az otthont, átadjuk a dokumentumokat.'}],
 decisions:[
 {id:'1111111111111111',title:'Két fiókkal több a gardróbban',due:'2027-03-09',note:'A jobb oldali polcok helyére két teljesen kihúzható fiókot javaslunk. A változás a beépítés napját nem érinti.',amount:78000,url:'/images/projects/pecz-samu/butorok/gardrob-komandor.webp'},
 {id:'2222222222222222',title:'Az étkező függesztékének helye',due:'2027-03-11',note:'A lámpa az asztal középvonalához igazodna, a jelenlegi kiállást 28 cm-rel beljebb helyeznénk.',amount:0,url:''}],
 diary:[
 {date:'2027-03-05',title:'Fény az étkezőasztal fölött',note:'Kipróbáltuk a lámpa helyét az asztal tervezett szélességével. A kiállás áthelyezéséhez az Ön döntését várjuk.',url:'/images/projects/balazs-bela-utca/gallery/etkezo-960.jpg',kind:'Fotó'},
 {date:'2027-02-26',title:'A konyha kiállásai',note:'A víz és az elektromos csatlakozások helyét feljelöltük a falra. A rajzot az asztalos is ellenőrizte.',url:'/images/projects/balazs-bela-utca/gallery/konyha-reszlet-960.jpg',kind:'Fotó'}],
 costs:[{title:'Tervezés és projektvezetés',amount:2400000},{title:'Kivitelezés és anyagok',amount:15700000},{title:'Egyedi bútorok',amount:6800000},{title:'Világítás és berendezés',amount:3600000}],
 picks:[{title:'Étkezőszék',kind:'Étkező',state:'Kiválasztva',note:'Homokszínű kárpit, tömörfa láb, hat darab.',url:'/images/projects/balazs-bela-utca/gallery/etkezo-konyha-960.jpg'},
 {title:'Konyhai munkapult',kind:'Konyha',state:'Megrendelve',note:'Világos, finoman erezett felület.',url:'/images/projects/balazs-bela-utca/gallery/konyha-reszlet-960.jpg'}],
 files:[{title:'Nappali • inspiráció',kind:'Hangulattábla',note:'PS3 referencia • színek, textilek és bútorok.',url:'/images/interior/preview/nappali-800.webp'},
 {title:'Járja be a nappalit!',kind:'360°-os terv',note:'PS3 referencia • megnyitás után húzza a képet a körülnézéshez.',url:'/lakberendezes/#pecz-360'},
 {title:'Gardrób • első vázlat',kind:'Bútorterv',note:'Külső nézet és nyitásirányok.',url:'/images/projects/pecz-samu/butorok/gardrob-vazlat.webp'},
 {title:'Gardrób • asztalosrajz',kind:'Bútorterv',note:'A polcok és a fiókok belső rendje.',url:'/images/projects/pecz-samu/butorok/gardrob-komandor.webp'}],
 offerActive:true,valid:'2027-03-31',recommend:'1',
 offerTitle:'Három út ugyanahhoz az otthonhoz',
 offerIntro:'Az alaprajz maradna. A két fürdő, a konyha és a világítás megújulna. A különbség az, mennyi berendezést és helyszíni szervezést bíznának ránk.',
 excluded:'A feltáráskor előkerülő rejtett hibák, a háztartási gépek és az átmeneti szállás külön egyeztetést igényelnek. A kezdés a helyszín átadásától és a megrendelések visszaigazolásától függ.',
 packages:[
 {title:'Felújítás',amount:21900000,duration:'12–14 hét',scope:'Helyszíni felmérés és kiviteli tervek\nKét fürdő és a konyha felújítása\nElektromos és vízkiállások\nBurkolás, festés és átadás',terms:'A berendezést a tulajdonos intézi.'},
 {title:'Felújítás és berendezés',amount:28500000,duration:'15–17 hét',scope:'Az első változat teljes tartalma\nKonyhabútor és gardrób tervezése, beépítése\nDekorvilágítás és étkezőbútorok\nHelyszíni koordináció és beszerzés',terms:'A meglévő kanapét és ágyat megtartjuk.'},
 {title:'Kulcsrakész otthon',amount:34900000,duration:'17–20 hét',scope:'A második változat teljes tartalma\nNappali és hálószoba teljes berendezése\nEgyedi függönyök, szőnyegek, kiegészítők\nSzállítás, összeszerelés és végső dekoráció',terms:'Az összes kiválasztott darab a helyére kerül.'}]
 }};
}
