import regionalHouses from './house-campaigns.mjs';
import localHouses from './local-house-landings.mjs';
const houses = [...regionalHouses, ...localHouses];
import { Picture, esc } from './components.mjs';

const vam = 'vamhaz-korut';
const balazs = 'balazs-bela-utca';
const panel = 'gozmozdony-utca';
const calculator = '/lakasfelujitas-budapest/kalkulator/';
const project = (key, photo, title, text) => ({
  image: key + '/' + photo, title, text, href: '/projektek/' + key + '/'
});
const areas = ['Mekkora a lakás?', 'alapterulet', ['40 m² alatt', '40–60 m²', '61–90 m²', '90 m² felett']];
const timing = ['Mikor kezdene?', 'kezdes', ['Amint lehet', '1–3 hónapon belül', 'Később', 'Még tájékozódom']];
const scope = ['Miben segíthetünk?', 'feladat', ['Tervezés és berendezés', 'Kivitelezés is kell', 'Villany vagy gépészet is', 'Beszéljük át együtt']];
const status = ['Hol tart az eladás?', 'allapot', ['Még nincs meghirdetve', 'Már hirdetem', 'Üresen áll', 'Még laknak benne']];
const rooms = ['Hol kezdené a frissítést?', 'helyiseg', ['Nappali és étkező', 'Hálószoba', 'Konyha vagy fürdő', 'Több helyiség']];
const highlights = {
  home: {
    method:'Mire gondolunk már a bontás előtt?',
    points:[
      ['Hogyan telik egy nap?', 'Hol reggeliznek, hol dolgoznak, és mi az, ami ma útban van? Ezek alapján rajzoljuk meg a bútorozott alaprajzot.'],
      ['Mi kerül a falba?', 'A konyhai gépek, a lámpák és a kapcsolók helyét a bútorokkal együtt tervezzük. Így időben kiderül, hol kell új kiállás.'],
      ['Mi fér bele a keretbe?', 'Külön beszéljük át a kivitelezést, az anyagokat és a berendezést. A beszerzést és a helyszíni munkát is összehangoljuk.']
    ],
    evidence:project(vam, 'gallery/konyha', 'Konyha a régi ajtó helyén', 'A Vámház körúton a konyha fölé acélgaléria került. A lépcsőt, a világítást és a beépített bútorokat együtt kellett megterveznünk.'),
    cta:'Egyeztetek a felújításról', questions:[areas,scope,timing],
    formTitle:'Milyen otthont tervez?', formNote:'Pár rövid válasz után e-mailben egyeztetünk az első beszélgetésről.'
  },
  resale: {
    method:'Három tétel az eladás előtti döntéshez',
    points:[
      ['Jelenlegi állapot', 'Egy elavult villamos hálózat és egy kopott konyhafront egészen más ráfordítást igényel. Külön vesszük a műszaki és az esztétikai feladatokat.'],
      ['Két lehetséges terv', 'Összevetjük, mi fér bele egy célzott felkészítésbe, és mit adna hozzá a teljes felújítás új konyhával, fürdővel és berendezéssel.'],
      ['A vállalható ráfordítás', 'A várható eladási ár, a költségek és az Ön határideje alapján beszéljük át, melyik változat jöhet szóba.']
    ],
    evidence:project(panel, 'after/konyha', 'Mi került a Köki költségvetésébe?', 'Az 55 m²-es lakásnál külön látható, mennyit jelentett a kivitelezés, és mennyit tett hozzá a konyha, a bútor és a berendezés.'),
    projectCosts:panel, cta:'Javaslatot kérek eladás előtt', questions:[status,areas,timing],
    formTitle:'Nézzük meg, mi éri meg ennél a lakásnál', formNote:'Ha van hirdetése, a linket is elküldheti. A helyszín és az állapot alapján beszéljük át a lehetőségeket.', listing:true
  },
  stage: {
    method:'Mi látszik majd a hirdetés első képén?',
    points:[
      ['Ami javításra szorul', 'Átnézzük a falakat, ajtókat és lámpákat. Megmutatjuk, hol segíthet egy kisebb javítás vagy egy friss festés.'],
      ['Ami maradhat', 'A meglévő bútorokból indulunk ki. Átrendezzük a teret, hogy a vevő lássa, hol fér el egy étkezőasztal vagy egy kényelmes kanapé.'],
      ['Ami a fotóhoz hiányzik', 'A világítást, a textileket és a kiegészítőket a fotózás előtt hangoljuk össze. Az üres lakásnál a legfontosabb funkciókat emeljük ki.']
    ],
    evidence:project(balazs, 'gallery/olvasosarok', 'Egy sarok, aminek már látszik a szerepe', 'A Balázs Béla utcában az ablak mellé egy fotelt és egy állólámpát tettünk. Így lett a szabad sarokból olvasóhely.'),
    cta:'Felkészítési javaslatot kérek', questions:[status,['Milyen most a berendezés?', 'berendezes', ['Üres lakás', 'Régi bútorok', 'Részben berendezett', 'Teljesen berendezett']]],
    formTitle:'Mikor szeretné meghirdetni?', formNote:'A városrész és a jelenlegi állapot alapján indulunk el. Ha már hirdeti, a linket is csatolhatja.', listing:true
  },
  refresh: {
    method:'Hogyan kezdjünk hozzá egyetlen helyiséggel?',
    points:[
      ['Ami bevált', 'Megnézzük a meglévő padlót, bútorokat és burkolatokat. Azokhoz választunk anyagokat, amelyeket Ön szeretne megtartani.'],
      ['Ami zavaró', 'Kevés a fény az asztalnál? Nincs hely a könyveknek? Először a mindennapokban érezhető gondokra keresünk megoldást.'],
      ['Ami együtt működik', 'A fal színét, a lámpákat és a bútorokat egymás mellett mutatjuk meg. Így még vásárlás előtt összeáll a kép.']
    ],
    evidence:project(balazs, 'gallery/nappali-kanape', 'Színek és fények a Balázs Béla utcában', 'A részleges felújítás során a nappaliban a falak a helyükön maradtak. A kanapé, a függöny és a világítás színei egymáshoz igazodnak.'),
    cta:'Egyeztetek a frissítésről', questions:[rooms,['Mire lenne szüksége?', 'feladat', ['Színek és világítás', 'Tárolás és bútorok', 'Festés vagy burkolat', 'Többféle változtatás']]],
    formTitle:'Mi az, amin elsőként változtatna?', formNote:'Kezdjük azzal a helyiséggel, amelyikben a legtöbb időt tölti.'
  },
  move: {
    method:'Amit még a költözés előtt eldönthetünk',
    points:[
      ['Mi jön Önnel?', 'A megtartott bútorok méretei alapján berajzoljuk, hol férnek el, és mi az, amit érdemes egyedileg elkészíteni.'],
      ['Hol lesz szükség áramra és vízre?', 'A berendezési terven ellenőrizzük a világítás, a konyhai gépek és a mosógép helyét. Ha kell, villanyszerelővel és gépésszel egyeztetünk.'],
      ['Mivel kell kezdeni?', 'A beépített bútorokat, hosszabb szállítású darabokat és a helyszíni munkákat a tervezett költözéshez igazítjuk.']
    ],
    evidence:project(panel, 'gallery/haloszoba-iroasztal', 'Dolgozósarok a hálószobában', 'A Gőzmozdony utcai lakásban a hálóban kapott helyet az íróasztal. A tárolók, az ágy és a munkahely méreteit együtt terveztük meg.'),
    cta:'Egyeztetek a beköltözésről', questions:[['Hol tart a költözés?', 'atadas', ['Már nálam a kulcs', 'Átadás előtt állok', 'Még épül a lakás', 'Már beköltöztem']],areas,scope],
    formTitle:'Kezdjük az új lakással', formNote:'Ha van alaprajza, az első beszélgetésen már az alapján is el tudunk indulni.'
  },
  period: {
    method:'A lakás eredeti adottságaiból indulunk ki',
    points:[
      ['Arányok és fény', 'Megnézzük, meddig ér a természetes fény, hol van hely tárolásra, és milyen elrendezés illik a belmagassághoz.'],
      ['Műszaki lehetőségek', 'A gépészetet, a vezetékeket és a szerkezeti kérdéseket a helyszínen mérjük fel. A galéria lehetőségét külön vizsgáljuk.'],
      ['Egyedi részletek', 'A lépcső, a konyha és a rejtett tárolók méretezésekor az eredeti építészeti részleteket is figyelembe vesszük.']
    ],
    evidence:project(vam, 'gallery/galeria-haloszoba', 'A Vámház körút két szintje', 'Az eredetileg 58 m²-es lakásban az acélgalériával 79 m²-re nőtt a használható terület. A projektoldalon az alaprajzokat és a kész belső tereket is megnézheti.'),
    cta:'Helyszíni egyeztetést kérek', questions:[areas,['Mi a legfontosabb kérdés?', 'feladat', ['Új alaprajz', 'Galéria lehetősége', 'Műszaki felújítás', 'Teljes felújítás berendezéssel']],timing],
    formTitle:'Milyen adottságai vannak a lakásnak?', formNote:'Ha tudja a belmagasságot, írja meg a rövid leírásban.'
  },
  design: {
    method:'A látványtervtől a méretre készült bútorig',
    points:[
      ['Helyszíni felmérés', 'Méreteket veszünk, fotózunk, és átbeszéljük, mi maradjon meg. Egy alaprajz és pár Önnek tetsző kép sokat segít az indulásban.'],
      ['Bejárható terv', 'Megmutatjuk, milyen lesz a fény, hogyan férnek el a bútorok, és melyik anyag illik a meglévő felületekhez.'],
      ['Megvalósítás', 'A beépített bútorok és a világítás terve alapján egyeztetjük a kiállásokat, a gépészetet, a beszerzést és a beépítést.']
    ],
    evidence:{image:'pecz-samu/butorok/gardrob-komandor.webp', title:'Egyedi gardrób a Pecz Samu utcában', text:'A két fürdőszoba mellett egyedi bútorok és új lámpák is bekerültek a lakásba. A megvalósult költségeket tételenként is megmutatjuk.',href:'/lakberendezes/#projekt-koltseg'},
    projectCosts:'pecz-samu', cta:'Tervezési egyeztetést kérek', questions:[rooms,scope,areas],
    formTitle:'Melyik helyiséggel kezdjünk?', formNote:'Írja meg, mit szeretne megtartani és mit tervezne újra.'
  },
  buyer: {
    method:'Mit lehet megtudni egy hirdetésből?',
    points:[
      ['Alaprajz', 'Átnézzük, hogyan férhet el az étkező, a háló vagy a dolgozósarok a megadott méretek alapján.'],
      ['Ami külön vizsgálatot kér', 'Összeírjuk, mire kérdezzen rá a következő megtekintésen a vezetékekkel, a fűtéssel és a burkolatokkal kapcsolatban.'],
      ['A következő döntés', 'Különválasztjuk a beköltözéshez fontos munkákat és a későbbi lehetőségeket. Pontos műszaki állapotot helyszíni vizsgálattal lehet megállapítani.']
    ],
    evidence:project(panel, 'before/konyha', 'Ebből a konyhából indultunk', 'A Gőzmozdony utcai lakás képpárjain végigkövetheti, hogyan változott meg a konyha, a fürdőszoba és a nappali a felújítás során.'),
    buyer:true, heroCta:'Megnézem, mire kérdezzek rá', cta:'Kérem a hirdetés átnézését', questions:[
      ['Mit tervez az ingatlannal?', 'cel', ['Saját otthon', 'Kiadás', 'Továbbértékesítés', 'Még mérlegelek']],
      ['Mi befolyásolja leginkább a döntését?', 'fo_kerdes', ['A teljes felújítás költsége','Az alaprajz átalakítása','Konyha és fürdő','Beköltözés időpontja']]],
    formTitle:'Melyik ingatlant nézte ki?', formNote:'Másolja be a nyilvános hirdetés linkjét, majd válaszoljon két rövid kérdésre. A bejárási kérdéslistát azonnal lementheti. Ha elküldi a hirdetést, mi személyesen nézzük át, és e-mailben egyeztetjük a következő lépést.', listing:true, requireListing:true
  },
  prices: {
    method:'Mit tartalmaz a becslés?',
    points:[
      ['Kivitelezés', 'Az alap teljes felújításnál bontással, villannyal, gépészettel, fürdővel, festéssel, burkolattal és beltéri ajtókkal számolunk.'],
      ['Minőség és lakástípus', 'A kalkulátorban kiválaszthatja a kivitelt és a lakás típusát is. Panelnél a becslés külön szorzóval készül.'],
      ['Külön tételek', 'A tervezési díjat külön látja. A bútorok és a gépek vételárát a konkrét választás alapján lehet hozzáadni a költségvetéshez.']
    ],
    evidence:project(panel, 'gallery/konyha-reszlet', 'Egy 55 m²-es lakás költségei', 'Nézze meg, mire fordítottuk a keretet a Gőzmozdony utcában. A saját lakásához a kalkulátorban más alapterületet és műszaki tartalmat is választhat.'),
    heroLink:calculator, heroCta:'Kiszámolom az irányárat', projectCosts:panel, cta:'Személyes egyeztetést kérek', questions:[areas,scope],
    formTitle:'Pontosítaná a becslést?', formNote:'Írja meg a kerületet és a kérdését, hogy átbeszélhessük a fontosabb tételeket.'
  },
  rental: {
    method:'Amit a következő bérlő előtt átnézünk',
    points:[
      ['Elhasználódás', 'Megnézzük, hol elég kisebb javítás, és melyik kopott felületet vagy szerelvényt célszerű cserélni.'],
      ['Könnyű karbantartás', 'Olyan burkolatot, világítást és bútorokat keresünk, amelyeket könnyű tisztítani és szükség esetén pótolni.'],
      ['A hirdetés képei', 'A bútorokat és a fényeket úgy rendezzük el, hogy a szobák használata már az első képeken érthető legyen.']
    ],
    evidence:project(balazs, 'gallery/etkezo-konyha', 'Konyha és étkező egy térben', 'A Balázs Béla utcai felújításnál az asztal helyét is a konyhával együtt terveztük, hogy használat közben is kényelmes maradjon az átjárás.'),
    cta:'Egyeztetek a kiadás előtt', questions:[['Mikor lesz hozzáférhető?', 'kezdes', ['Már üres', 'Egy hónapon belül', 'Később', 'Még egyeztetés alatt']],rooms],
    formTitle:'Mi fér bele a bérlőváltásba?', formNote:'Írja meg, ha már megvan a következő beköltözés időpontja.'
  },
  panel: {
    method:'Miből állt össze a Köki felújítása?',
    points:[
      ['A konyha', 'A gépek helyét, a csatlakozásokat és a tárolást még a beépítés előtt összehangoltuk.'],
      ['A vizes helyiségek', 'A fürdő és a külön WC felújításánál a vezetékek, a burkolatok és a szerelvények is a terv részei voltak.'],
      ['A bútorok', 'A hálószobában dolgozóhelyet is kialakítottunk. A konyha és a bútorozás költségét külön is megmutatjuk.']
    ],
    evidence:project(panel,'after/nappali','Az 55 m²-es panel teljes története','A Gőzmozdony utcai képpárokon megnézheti a bontás előtti állapotot és a kész helyiségeket.'),
    projectCosts:panel, heroLink:'#projekt-koltseg', heroCta:'Megnézem a költségeket', cta:'Egyeztetést kérek a panelről', questions:[areas,scope],
    formTitle:'Milyen panelt szeretne felújítani?', formNote:'A kalkuláció mellett személyesen is átbeszélhetjük a tervezett munkákat.'
  },
  small: {
    method:'Hová kerüljön még egy funkció?',
    points:[
      ['Alvás', 'Megnézzük, hol lehet nyugodtabb hálórészt kialakítani úgy, hogy maradjon fény a nappaliban.'],
      ['Munka', 'Egy kisebb asztalhoz is kell fény, konnektor, hely a széknek és tároló. Mindezt berajzoljuk az alaprajzba.'],
      ['Tárolás', 'A holttereket és a mennyezetig használható felületeket is felmérjük, mielőtt egyedi bútort tervezünk.']
    ],
    evidence:project(panel,'gallery/haloszoba-uvegfal','Fény az üvegfal mögött','Az 55 m²-es Gőzmozdony utcai otthonból az üvegfal és a hálóba tervezett munkahely mutatja meg, hogyan férhet el több funkció egy lakásban.'),
    cta:'Segítséget kérek a tervezéshez', questions:[['Mi hiányzik leginkább?', 'feladat', ['Külön hálórész', 'Dolgozósarok', 'Tárolóhely', 'Étkező']],areas],
    formTitle:'Mi férjen el még a lakásban?', formNote:'Kezdjük a legfontosabb helyigénnyel. A beszélgetéshez egy egyszerű alaprajz is elég.'
  }
};

const houseAreas = ['Mekkora a ház?', 'alapterulet', ['100 m² alatt', '100–149 m²', '150–199 m²', '200–300 m²', '300 m² felett']];
const houseScope = ['Miben segíthetünk?', 'feladat', ['Lakberendezés', 'Részleges felújítás', 'Teljes felújítás és berendezés', 'Együtt gondoljuk át']];
for (const h of houses) {
  const [image,title,text] = h.ref;
  highlights[h.id] = {
    house:true, method:h.method, points:h.points, evidence:{image,title,text,href:'#erdeklodes'},
    cta:h.cta, questions:[houseAreas,houseScope,timing],formTitle:'Meséljen a házról',
    location:h.location,
    formNote:h.location
      ? '100–300 m²-es családi házakat is vállalunk. Három rövid kérdés után ellenőrizze a helyszínt, és adja meg az e-mail-címét. A válaszai alapján egyeztetünk Önnel.'
      : 'Három rövid kérdés után adja meg a helyszínt és az e-mail-címét. A válaszai alapján egyeztetünk Önnel a következő lépésről.'
  };
}
const landings = [
  ...houses.map(h=>[h.id,h.slug,h.id,h.title,h.lead,h.photo.split('/')[0],h.photo.split('/').slice(1).join('/'),h.caption]),
  ['G02','teljes-felujitas-sajat-otthonra','home','Teljes lakásfelújítás lakberendezéssel','Budapesti otthonát az első alaprajztól az utolsó lámpáig együtt tervezzük meg. A kivitelezést és a berendezést is ránk bízhatja.',vam,'gallery/nappali-konyha','Nappali és konyha a Vámház körúton'],
  ['G03','teljes-felujitas-eladas-elott','resale','Megéri teljesen felújítani eladás előtt?','Nézzük meg, mekkora ráfordítást indokolhat a lakás állapota és a környék. A kivitelezést és a berendezést külön is átszámoljuk.',panel,'gallery/nappali-ablakok','Gőzmozdony utca · felújított nappali'],
  ['G04','home-staging-budapest','stage','Home staging eladás előtt','Budapesti lakását a meglévő bútorok, kisebb javítások, fények és textilek összehangolásával készítjük fel a fotózásra és a megtekintésekre.',balazs,'gallery/nappali-ablak','A Balázs Béla utcai lakás nappalija'],
  ['G06','reszleges-lakasfrissites','refresh','Lakásfrissítés, akár egy szobával kezdve','A nappalira, hálóra vagy étkezőre is készítünk tervet. Együtt döntjük el, mi maradjon, mi kerüljön máshová, és mit érdemes lecserélni.',balazs,'gallery/haloszoba','Hálószoba a Balázs Béla utcában'],
  ['G07','lakberendezes-egyedi-butorokkal','design','Lakberendezés egyedi bútorokkal','A Pecz Samu utcában a fürdőket, a világítást és a beépített bútorokat együtt terveztük meg. Nézze meg, mit foglalt magában a munka.','pecz-samu','moodboards/etkezo.jpeg','Pecz Samu utca · az étkező hangulattáblája'],
  ['G08','bekoltozes-elotti-lakberendezes','move','Lakberendezés beköltözés előtt','Újonnan vásárolt budapesti lakásához alaprajzot, bútorozási és világítási tervet készítünk. Ha a villanyhoz vagy a gépészethez is hozzá kell nyúlni, azt már a tervezéskor figyelembe vesszük.',balazs,'gallery/etkezo-konyha','Balázs Béla utca · konyha és étkező'],
  ['G10','nagypolgari-otthon-felujitasa','period','Nagypolgári lakás teljes felújítása','Budapesti polgári lakások műszaki felújítását és berendezését vállaljuk. Megmutatjuk, hogyan férhet össze a régi lakás karaktere az új igényekkel.',vam,'gallery/nappali-ablakok','A Vámház körúti nappali ablakai'],
  ['G11','vetel-elotti-felujitasi-attekintes','buyer','Felújítandó lakást venne?','Még a vétel előtt nézzük át a hirdetést és az alaprajzot. Segítünk összeszedni, melyik munkával érdemes számolnia és mit kérdezzen meg a helyszínen.',panel,'before/nappali','Gőzmozdony utca · nappali felújítás előtt'],
  ['G12','teljes-felujitas-iranyar','prices','Mennyibe kerül a teljes lakásfelújítás?','Adja meg az alapterületet, a lakás típusát és a tervezett kivitelt. A bruttó irányárat az oldalon és e-mailben is megkapja.',vam,'gallery/furdo-mosdo','Vámház körút · elkészült fürdőszoba'],
  ['F02','eladas-elotti-fotozas','stage','Melyik kép legyen az első a hirdetésben?','Még a fotózás előtt végigmegyünk a lakáson. Megnézzük, hogyan látszik legjobban a tér, mit érdemes áthelyezni és hol segíthet egy kis javítás.',balazs,'gallery/nappali','Balázs Béla utca · nappali a felújítás után'],
  ['F03','bontastol-a-kesz-otthonig','home','Az ajtó helyén ma a konyha áll','A Vámház körúton a bontás előtt már tudnunk kellett, hogyan fér el egymás mellett a konyha és a galériára vezető lépcső. Így tervezünk meg egy teljes otthont.',vam,'gallery/nappali-galeria','Vámház körút · a konyha fölé épített galéria'],
  ['F04','eladas-elotti-koltsegek','resale','Mennyit költsön a lakásra eladás előtt?','Az 55 m²-es Gőzmozdony utcai panellakás költségein mutatjuk meg, milyen tételeken érdemes végigmenni, mielőtt belevágna a teljes felújításba.',panel,'gallery/konyha-bejarat','Konyha a Gőzmozdony utcai panelben'],
  ['F05','ket-berlo-kozott','rental','Két bérlő között újulna meg a lakás?','A következő beköltözéshez igazítjuk a javításokat és a berendezést. Segítünk eldönteni, mit érdemes most rendbe tenni és mi várhat későbbre.',balazs,'gallery/etkezo','Balázs Béla utca · berendezett étkező'],
  ['F06','egy-szoba-frissitese','refresh','Kezdjük azzal a szobával, ahol a legtöbbet van','Lehet, hogy a kanapé marad, és új fényekre, jobb tárolásra vagy más elrendezésre van szükség. Nézzük meg együtt, mi hiányzik.',balazs,'gallery/nappali-kanape','BB21 · a nappali és a kanapé'],
  ['F07','kulcsatadas-utan','move','Megvan a kulcs. Mi hová kerül?','Kezdjük az alaprajzzal és azokkal a bútorokkal, amelyeket magával hoz. Megtervezzük az új helyüket, a világítást és az esetleges műszaki munkákat.',balazs,'gallery/eloszoba','BB21 · beépített tároló az előszobában'],
  ['F09','panel-koltsegek-55-m2','panel','Mibe került ez az 55 m²-es panel?','A Gőzmozdony utcai lakásnál külön is megnézheti a felújítás és a berendezés bruttó irányárát. Utána a saját lakására is számolhat.',panel,'gallery/nappali','Gőzmozdony utca · a kész nappali'],
  ['F10','hely-egy-dolgozosaroknak','small','Hová fér még egy dolgozósarok?','Egy kisebb lakásban a bútorok néhány centiméteren is múlhatnak. Megmutatjuk, hogyan kaphat helyet a munka, az alvás és a tárolás ugyanabban a térben.',panel,'gallery/haloszoba-iroasztal','Gőzmozdony utca · íróasztal a hálóban'],
  ['F11','vamhaz-galerias-otthon','period','Hogyan lett 58 m²-ből 79 m²?','A Vámház körúton a nagy belmagasság adott helyet a hálónak. Nézze meg a galériát, az alatta kialakított konyhát és az egyedi lépcsőt.',vam,'gallery/nappali-konyha','Vámház körút · konyha, lépcső és galéria']
];

export function questionFields(config) {
  const steps = config.questions.map(([title, name, options], index) => {
    const answers = options.map(option => `<label class="campaign-choice"><input type="radio" name="${name}" value="${esc(option)}" required><span>${esc(option)}</span></label>`).join('');
    return `<fieldset class="campaign-step"${config.house?' data-house':''}><legend tabindex="-1">${index+(config.buyer?2:1)}. ${title}</legend><div class="campaign-options">${answers}</div></fieldset>`;
  });
  const url = config.listing ? `<div class="field"><label for="campaign-listing">Hirdetés linkje${config.requireListing ? '' : ' (nem kötelező)'}</label><input id="campaign-listing" type="url" name="hirdetes_link" placeholder="https://…" pattern="https://.+" ${config.requireListing ? 'required' : ''}></div>` : '';
  if(config.buyer)return `<fieldset class="campaign-step"><legend tabindex="-1">1. A hirdetés linkje</legend><div class="field"><label for="campaign-listing">Nyilvános ingatlanhirdetés</label><input id="campaign-listing" type="url" name="hirdetes_link" maxlength="1600" placeholder="https://ingatlan.com/…" required autocomplete="off" aria-describedby="listing-help"><small id="listing-help">Ingatlan.com, Facebook vagy más, bejelentkezés nélkül megnyitható oldal. A címet csak elküldéskor kapjuk meg.</small></div></fieldset>${steps}
    <section id="buyer-list" aria-live="polite" class="campaign-step-summary"><h3>Vigye magával a bejárásra</h3><ol></ol><button class="btn btn--line" type="button" id="buyer-save">Kérdéslista mentése ↓</button><p class="lp-note">A lista a választásai alapján készült. Az ingatlan műszaki állapotát csak helyszíni vizsgálattal lehet megítélni.</p></section>
    <div class="field"><label for="campaign-location">Kerület vagy település</label><input id="campaign-location" name="helyszin" maxlength="100" required></div>
    <div class="field"><label for="buyer-budget">Felújítási keret a vételáron felül (opcionális)</label><select name="keret" id="buyer-budget">${['Még nincs keret','5 M Ft alatt', '5–10 M Ft', '10–20 M Ft', '20–25 M Ft', '25–40 M Ft', '40–50 M Ft', '50–75 M Ft', '75–100 M Ft', '100–150 M Ft', '150 M Ft-tól'].map(v=>'<option>'+v+'</option>').join('')}</select></div>
    <div class="field"><label for="campaign-detail">Mikor nézi meg, és mit szeretne még tudni? (opcionális)</label><textarea id="campaign-detail" name="leiras" rows="2" maxlength="1200"></textarea></div>`;
  const place = config.location ? ` value="${esc(config.location)}"` : '';
  return steps.join('') + url + `<div class="field"><label for="campaign-location">${config.house?'Kerület vagy település':'Kerület vagy városrész'}</label><input id="campaign-location" name="helyszin" type="text" required maxlength="100"${place}></div>
    <div class="field"><label for="campaign-detail">Amit még fontosnak tart (nem kötelező)</label><textarea id="campaign-detail" name="leiras" rows="2" maxlength="1200"></textarea></div>`;
}

function photo(image, alt, eager=false) {
  if (image.endsWith('.webp')) return `<img src="/images/projects/${image}" alt="${esc(alt)}" loading="lazy">`;
  if (image.endsWith('.jpeg')) return `<img class="campaign-board" src="/images/interior/preview/etkezo-800.webp" alt="${esc(alt)}" fetchpriority="high">`;
  return Picture(image, {alt,eager,sizes:'(min-width: 860px) 48vw, 100vw'});
}

export function additionalCampaigns() {
  return landings.map(([id,slug,topic,title,description,building,room,caption]) => {
    const config = highlights[topic];
    const ref = config.evidence;
    const image = building + '/' + room;
    const ogImagePath = room.endsWith('.jpeg') ? '/ajanlat/otthon-7k4m2q9/assets/' + room : '/images/projects/' + image + '-960.jpg';
    return {
      ...config, id, path:'/'+slug+'/', campaign:id+' · '+title, title, description, caption,
      hero:photo(image,caption,true), ogImagePath,
      fields:questionFields(config),
      evidence:`<section class="campaign-evidence" aria-labelledby="campaign-ref">
        <div><h2 id="campaign-ref">${ref.title}</h2><p>${ref.text}</p><a class="link-arrow" href="${ref.href}">${config.house?'A saját házamról egyeztetnék':'Megnézem a részleteket'}</a></div>
        <figure>${photo(ref.image,ref.title)}</figure></section>`
    };
  });
}
