// Search has separate destinations. The three regional Meta campaigns keep their own pages.
import regional from './house-campaigns.mjs';

const local = [
  {
    id:'G13', base:'F12', slug:'hazfelujitas-ii-kerulet', location:'Budapest II. kerület',
    title:'Házfelújítás a II. kerületben',
    lead:'A régi parkettát megtartaná, de a konyhát közelebb hozná a kerthez? A II. kerületben a helyszíni bejáráson együtt nézzük meg, hogyan fér össze a ház eredeti hangulata a család mai igényeivel.',
    method:'Mit érdemes megtartani a felújításkor?',
    first:['Mielőtt bontanánk','Végignézzük a nyílászárókat, a burkolatokat és a beépített bútorokat. Az alaprajzon megmutatjuk, hol elég egy ajtót áthelyezni ahhoz, hogy kényelmesebb legyen az átjárás.']
  },
  {
    id:'G14', base:'F12', slug:'hazfelujitas-xii-kerulet', location:'Budapest XII. kerület',
    title:'Házfelújítás a XII. kerületben',
    lead:'A nappaliból a kertre látni, az étkező mégis a ház legsötétebb részén van? A XII. kerületben a felújítást azzal kezdjük, hogy megnézzük, hol tölti a család a legtöbb időt, és hogyan lehetne oda több természetes fényt engedni.',
    method:'Hogyan kapcsolódjanak egymáshoz a terek?',
    first:['Fény és kilátás','Megnézzük, milyen a kilátás az asztal mellől, és honnan kényelmes kijutni a teraszra. Bútorozott alaprajzon hasonlítjuk össze az étkező és a nappali lehetséges helyeit.']
  },
  {
    id:'G15', base:'F13', slug:'hazfelujitas-budaors', location:'Budaörs',
    title:'Házfelújítás Budaörsön',
    lead:'Családi házat vásárolt Budaörsön? Még a költözés előtt nézzük meg együtt, mi fér el a konyhában, melyik fürdőt érdemes először felújítani, és hol lesz szükség új vezetékekre.',
    method:'Mi készüljön el a költözésig?',
    first:['A konyhától a teraszig','Az alaprajzra berajzoljuk a konyhaszigetet és a meglévő étkezőasztalt is. Így még a kiállások kialakítása előtt látszik, mennyi hely marad a kihúzott székek mögött.']
  },
  {
    id:'G16', base:'F13', slug:'hazfelujitas-erd', location:'Érd',
    title:'Házfelújítás Érden',
    lead:'Már tudja, mikor költözne be az új otthonába Érden? A bejáráson végigvesszük, mihez kell falat vagy padlót bontani, és melyik szobát lehet később is kényelmesen berendezni.',
    method:'Hogyan ütemezzük a felújítást?',
    first:['A költözés dátumától visszafelé','Együtt összeírjuk, mire lesz szükségük az első este. Ehhez igazítjuk a fürdő, a konyha és a hálók elkészülését, valamint a hosszabb szállítási idejű bútorok rendelését.']
  },
  {
    id:'G17', base:'F13', slug:'hazfelujitas-diosd', location:'Diósd',
    title:'Házfelújítás Diósdon',
    lead:'Házat vásárolt Diósdon, és még költözés előtt átalakítaná a fürdőt vagy a konyhát? Először a bútorok és a gépek helyét tervezzük meg, hogy a víz, az áram és a világítás oda kerüljön, ahol használni fogja.',
    method:'Mi legyen a helyén már az első napon?',
    first:['Hely a mindennapi dolgoknak','A bejáráson lemérjük, elfér-e egymás mellett a mosógép és a szárító, hová nyílik a kamraajtó, és mennyi munkafelület marad a konyhában.']
  },
  {
    id:'G18', base:'F14', slug:'lakberendezes-telki', location:'Telki',
    title:'Lakberendezés Telkiben',
    lead:'Nagy a nappali, mégis mindenki a konyhában ül le beszélgetni? Telkiben a családi házak berendezését azzal kezdjük, hogy megkeressük a közös étkezések, az esti olvasás és a vendégfogadás legjobb helyét.',
    method:'Hogyan lesz otthonos egy nagy nappali?',
    first:['Együtt, kényelmesen','Kipróbáljuk az alaprajzon, hogyan fordulhatnak egymás felé a fotelek és a kanapé úgy, hogy a kert felé is szabad maradjon az út.']
  },
  {
    id:'G19', base:'F14', slug:'lakberendezes-budajeno', location:'Budajenő',
    title:'Lakberendezés Budajenőn',
    lead:'Szívesen megtartaná a régi étkezőasztalt, de a körülötte lévő tér már nem tetszik? Budajenőn a kedvelt bútoraihoz választunk új színeket, anyagokat és lámpákat, és ha kell, a felújítást is megszervezzük.',
    method:'Mi illik a meglévő bútorokhoz?',
    first:['A darabok, amelyek maradnak','Lemérjük a megtartandó bútorokat, és megnézzük a fa, a kárpit és a padló színét nappali fényben. Ezek mellé keresünk új anyagmintákat.']
  },
  {
    id:'G20', base:'F14', slug:'lakberendezes-paty', location:'Páty',
    title:'Lakberendezés Pátyon',
    lead:'Van elég hely a házban, mégis az étkezőasztalon köt ki a laptop és az iskolatáska? Pátyon a család napi rutinjához tervezzük a tárolókat, a dolgozósarkot és a közös tereket.',
    method:'Hol lenne kéznél, amit naponta használ?',
    first:['Tárolás ott, ahol szükség van rá','A bejárattól a nappaliig végigvesszük, hol teszik le a kabátokat, a táskákat és a kulcsokat. Az egyedi szekrények belső kiosztását is ehhez igazítjuk.']
  },
  {
    id:'G21', base:'F14', slug:'lakberendezes-budakeszi', location:'Budakeszi',
    title:'Lakberendezés Budakeszin',
    lead:'Nappal szép világos a ház, este mégsem jó leülni olvasni? Budakeszin a bútorokkal együtt tervezzük meg a világítást, az étkezőasztal fölötti lámpától a kanapé melletti olvasófényig.',
    method:'Hogyan változzanak a fények estére?',
    first:['A kapcsolók helye','Végigjárjuk, hol lép be a szobába, hová ül le, és melyik lámpát szeretné onnan lekapcsolni. Még a festés előtt egyeztetjük a szükséges villanyszerelést.']
  }
];

const housePhotos = {
  G13:['balazs-bela-utca/gallery/etkezo-konyha','Projekt BB21 · az étkező és a konyha kapcsolata'],
  G14:['balazs-bela-utca/gallery/etkezo-konyha','Projekt BB21 · világos étkező a konyha mellett'],
  G15:['balazs-bela-utca/after/konyha','Projekt BB21 · a konyha felújítás után'],
  G16:['balazs-bela-utca/gallery/furdo-kad','Projekt BB21 · a kész fürdő'],
  G17:['gozmozdony-utca/after/konyha','Projekt G14 · a felújított konyha'],
  G18:['balazs-bela-utca/gallery/etkezo','Projekt BB21 · hely a közös vacsorákhoz'],
  G19:['balazs-bela-utca/gallery/etkezo','Projekt BB21 · fa és kárpit az étkezőben'],
  G20:['gozmozdony-utca/gallery/haloszoba-iroasztal','Projekt G14 · az ablak mellé tervezett íróasztal'],
  G21:['balazs-bela-utca/gallery/olvasosarok','Projekt BB21 · olvasófény a fotelnél']
};
export default local.map(({base,first,...page}) => {
  const parent = regional.find(h => h.id === base);
  return {
    ...page, photo:housePhotos[page.id][0], caption:housePhotos[page.id][1]+" · lakásreferencia", ref:parent.ref, cta:parent.cta,
    points:[first,...parent.points.slice(1)]
  };
});
