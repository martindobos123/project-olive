import {questionFields} from './ad-landings.mjs';
import { landing } from './landing-sections.mjs';
export const calculatorEndpoint = 'https://script.google.com/macros/s/AKfycbxmcDnuzKoEGyiYmCoV6bJ_Rwmcbj2emNMmRIcvzF0UX4YXhJR2Ps6WFatNu65OQB0/exec';
export const quickCalculator = `<section id="ufquick" data-endpoint="${calculatorEndpoint}"></section>`;
import {Picture, esc} from './components.mjs';
import {site} from './data/site.mjs';
import { additionalCampaigns } from './ad-landings.mjs';

const boards = '/ajanlat/otthon-7k4m2q9/assets/moodboards/';
const panorama = 'https://www.coohom.com/pub/tool/panorama/viewer?obsPicId=3FOHYWKBDFT5&amp;utm_source=pano_share&amp;uri=%2Fpub%2Ftool%2Fbim%2Fcloud%3Fdesignid%3D3FO36WJ0IEP3%26redirecturl%3D%2Fpub%2Fsaas%2Fworkbench%26em%3D0%26locale%3Den_US&amp;utm_content=3FOHYWKBDFT5&amp;utm_medium=linkcopy';
const configs = [
  {
    id:'F08', path:'/elado-lakas-atnezes/',
    campaign:'Eladó lakás · eladás előtti áttekintés',
    title:'Felújítandó lakást árul?',
    description:'Nézzük meg, mit érdemes rendbe tenni eladás előtt, és milyen munkákat célszerű a következő tulajdonosra hagyni.',
    cta:'Elküldöm a hirdetést',
    hero:Picture('balazs-bela-utca/gallery/nappali-kanape',{alt:'Az Urban Flip Studio által felújított Balázs Béla utcai lakás nappalija',eager:true,sizes:'(min-width: 860px) 48vw, 100vw'}),
    caption:'Balázs Béla utca · megvalósult felújítás',
    method:'Mire érdemes költeni eladás előtt?',
    points:[
      ['Mit látnak most a vevők?', 'A hirdetés fotói és szövege alapján megnézzük, mennyire érthető az alaprajz, milyen állapot látszik, és mi szorul pontosításra.'],
      ['Mi fér bele a felkészítésbe?', 'Átbeszéljük, segíthet-e egy célzott festés, kisebb javítás, jobb világítás vagy rendezettebb berendezés.'],
      ['Mit hagyjunk a vevőre?', 'Ha a fürdőnek, a konyhának vagy a gépészetnek nagyobb beavatkozás kell, megbeszéljük, érdemes-e ezt még az eladás előtt vállalni.']
    ],
    evidence:`<section class="campaign-evidence" aria-labelledby="campaign-ref"><div><h2 id="campaign-ref">Ugyanaz a nappali előtte és utána</h2><p>A Balázs Béla utcában a részleges felújítás során a nappali falai a helyükön maradtak. A képpár azt mutatja meg, mennyit számítanak az összehangolt felületek, a világítás és a berendezés.</p><a href="/projektek/balazs-bela-utca/">Megnézem a projektet →</a></div>
      <div class="campaign-pair">${[['before','Előtte'],['after','Utána']].map(([stage,label])=>`<figure>${Picture('balazs-bela-utca/'+stage+'/nappali',{alt:'Balázs Béla utcai nappali · '+label,sizes:'(min-width: 860px) 25vw, 50vw'})}<figcaption>${label}</figcaption></figure>`).join('')}</div></section>`,
    formTitle:'Küldje el a lakáshirdetést',
    formNote:'Az első egyeztetésen átbeszéljük, milyen felkészítés jöhet szóba. Ha komolyabb felújítás indokolt, arra külön tudunk ajánlatot adni.',
    fields:`<div class="field"><label for="campaign-listing">A hirdetés linkje</label><input id="campaign-listing" name="hirdetes_link" type="url" pattern="https://.+" placeholder="https://…" required></div>
      <div class="field"><label for="campaign-goal">Mi okoz most nehézséget?</label><select id="campaign-goal" name="eladasi_helyzet"><option value="">Válasszon, ha szeretne</option><option>Kevés a megkeresés</option><option>Vannak megtekintések, de nincs ajánlat</option><option>Még most kezdem hirdetni</option><option>Egyéb</option></select></div>`,
    ogImagePath:'/images/projects/balazs-bela-utca/gallery/nappali-960.jpg'
  },
  {
    id:'F01', panorama, path:'/lakasfrissites-2000-2015/',
    campaign:'Lakásfrissítés · 2000–2015',
    title:'Frissítsük fel a 2000 és 2015 között épült lakását',
    description:'Ha az alaprajz bevált, de a világítás, a színek vagy a berendezés már idejétmúltnak hat, először nézzük meg, mit érdemes megtartani.',
    cta:'Egyeztetek a frissítésről',
    hero:`<img class="campaign-board" src="/images/interior/preview/nappali-800.webp" width="1600" height="2000" fetchpriority="high" alt="A Pecz Samu nappalijához tervezett színek, textilek és anyagok hangulattáblája">`,
    caption:'Pecz Samu · nappali hangulattábla',
    method:'Mi maradhat a régi otthonból?',
    points:[
      ['Világítás', 'Külön fényt tervezünk az étkezőhöz, a kanapéhoz és az esti hangulathoz. A meglévő kiállásokkal is számolunk.'],
      ['Színek és felületek', 'A megtartott padlóhoz, ajtókhoz és burkolatokhoz választunk hozzáillő színeket, anyagokat és textileket.'],
      ['Bútorok és tárolás', 'Átnézzük, melyik bútort érdemes megtartani, áthelyezni vagy lecserélni. A terv megmutatja, mi fér el kényelmesen.']
    ],
    evidence:`<section class="campaign-evidence" aria-labelledby="campaign-ref"><div><h2 id="campaign-ref">Pecz Samu</h2><p>A nappali és a fürdő hangulattábláján egyeztettük a színeket és anyagokat. A nappali 360°-os terve megmutatja a bútorok elrendezését és a tér arányait a megvalósítás előtt.</p><a href="${panorama}" target="_blank" rel="noopener">Bejárom a tervezett nappalit 360°-ban ↗</a></div>
      <div class="campaign-pair campaign-pair--boards"><figure><img src="/images/interior/preview/etkezo-800.webp" alt="Pecz Samu étkező hangulattábla" loading="lazy"><figcaption>Étkező · hangulattábla</figcaption></figure><figure><img src="/images/interior/preview/furdoszoba-800.webp" alt="Pecz Samu fürdőszoba hangulattábla" loading="lazy"><figcaption>Fürdő · hangulattábla</figcaption></figure></div></section>`,
    projectCosts: 'pecz-samu',
    formTitle:'Melyik helyiséggel kezdjünk?',
    formNote:'Egy helyiséggel is lehet kezdeni. Az első egyeztetéshez elég a kerület és egy rövid leírás arról, mi az, amin változtatna.',
    fields:`<div class="field"><label for="campaign-location">Kerület vagy városrész</label><input id="campaign-location" name="helyszin" type="text" maxlength="100" required></div>
      <div class="field"><label for="campaign-room">Melyik helyiség újulna meg?</label><select id="campaign-room" name="helyiseg" required><option value="">Válasszon…</option><option>Nappali és étkező</option><option>Konyha</option><option>Fürdőszoba</option><option>Hálószoba</option><option>Több helyiség</option></select></div>
      <div class="field"><label for="campaign-detail">Min szeretne változtatni? <span class="opt">(nem kötelező)</span></label><textarea id="campaign-detail" name="leiras" rows="3" maxlength="1200"></textarea></div>`,
    ogImagePath:boards+'nappali.jpeg'
  }
];

const followupCampaigns = [
  {
    id:'G01', path:'/panel-teljes-felujitas/', campaign:'Panel · teljes felújítás',
    title:'Teljes panelfelújítás Budapesten',
    description:'Új fürdő, konyha és vezetékek egy budapesti panelben. Nézze meg, mekkora kerettel érdemes elindulni.',
    heroImage:'gozmozdony-utca/gallery/nappali', heroAlt:'A felújított Gőzmozdony utcai panellakás nappalija', caption:'Gőzmozdony utca · megvalósult panelfelújítás',
    heroLink:'/lakasfelujitas-budapest/kalkulator/', heroCta:'Kiszámolom a felújítás árát',
    method:'Három döntés a bontás előtt',
    points:[
      ['Vezetékek és kiállások','Felmérjük a villany- és vízhálózatot, valamint a konyhai gépek és a mosógép helyét.'],
      ['Fürdő és konyha','Megnézzük, mit érdemes a helyén hagyni, és milyen munkával járna az áthelyezés.'],
      ['Tervezési keret','Az ablakcserét, az egyedi üvegfalat, a konyhabútort és a gépeket a saját lakása méretei alapján külön árazzuk be.']
    ],
    evidenceTitle:'Egy 55 m²-es panel a Gőzmozdony utcában',
    evidenceText:'A lakásban a konyhát, a fürdőt és a külön WC-t újítottuk meg. A szobák egységes padlót és új berendezést kaptak.',
    evidenceLink:'/projektek/gozmozdony-utca/', evidenceImage:'gozmozdony-utca/after/konyha',
    projectCosts:'gozmozdony-utca',
    formTitle:'Egyeztessünk a panellakásról', cta:'Egyeztetést kérek',
    formNote:'Írja meg a kerületet, az alapterületet és hogy melyik helyiséggel kezdene.'
  },
  {
    id:'G05', path:'/kiadas-elotti-lakasfrissites/', campaign:'Kiadás előtti frissítés',
    title:'Megüresedett a kiadó lakása?',
    description:'A következő bérlő előtt nézzük meg, mi igényel javítást, és mi az, ami már most is jól működik.',
    heroImage:'balazs-bela-utca/gallery/etkezo-konyha', heroAlt:'Az Urban Flip Studio megvalósult lakásprojektjének étkezője és konyhája', caption:'Balázs Béla utca · felújítási referencia',
    method:'A következő bérlő előtt',
    points:[
      ['Javítás és festés','A falak, a padló és a működő szerelvények állapota alapján rangsoroljuk a munkákat.'],
      ['Tartós, javítható megoldások','Burkolatot, világítást és berendezést úgy választunk, hogy a következő javítás vagy csere is kezelhető legyen.'],
      ['Hirdetésre kész lakás','Az átrendezés, a világítás és az egységes berendezés segít, hogy a helyiségek használata a fotókon is érthető legyen.']
    ],
    evidenceTitle:'Milyen egy átgondolt étkező?',
    evidenceText:'A Balázs Béla utcai részleges felújításnál a konyha és az étkező kialakítását egyben kezeltük. Az étkezőasztal helye és a munkafelületek használata együtt dőlt el.',
    evidenceLink:'/projektek/balazs-bela-utca/', evidenceImage:'balazs-bela-utca/gallery/etkezo',
    formTitle:'Mutassa meg, mi vár frissítésre', cta:'Egyeztetek a kiadás előtt',
    formNote:'Írja meg a kerületet, és röviden azt, mi maradt a korábbi bérlő után. Ha van hirdetése, belinkelheti.'
  },
  {
    id:'G09', path:'/budapesti-felujitas-kulfoldrol/', campaign:'Budapesti felújítás külföldről',
    title:'Budapesti lakásfelújítás, ha külföldön él',
    description:'Helyben koordináljuk a tervezést és a kivitelezést. A munkákról, az anyagválasztásról és a változtatásokról távolról egyeztetünk.',
    heroImage:'vamhaz-korut/gallery/nappali-galeria', heroAlt:'Felújított budapesti nagypolgári lakás a Vámház körúton', caption:'Vámház körút · megvalósult felújítás',
    method:'Hogyan zajlik a távoli egyeztetés?',
    points:[
      ['Kulcsátadás','Induláskor egyeztetjük a helyszíni hozzáférést és a tulajdonos vagy a helyi kapcsolattartó szerepét.'],
      ['Jóváhagyás','Előre tisztázzuk, milyen döntéshez kell jóváhagyás. Anyagválasztásnál fotókkal és cikkszámokkal egyeztetünk.'],
      ['Kivitelezés','Mi szervezzük a szakembereket. A mérföldkövekről és az esetleges változásokról egyeztetünk.']
    ],
    evidenceTitle:'Vámház körút',
    evidenceText:'A galéria, a lépcső és a konyha egy közös alaprajzi döntésből indult. A projekt megmutatja, hogyan hangoljuk össze a kivitelezést és a berendezést.',
    evidenceLink:'/projektek/vamhaz-korut/', evidenceImage:'vamhaz-korut/gallery/nappali-konyha',
    formTitle:'Kezdjük egy online egyeztetéssel', cta:'Online egyeztetést kérek',
    formNote:'Az induláshoz elég a kerület, az alapterület és a tervezett átadás ideje.'
  }
].map(config => ({
  ...config,
  hero:Picture(config.heroImage,{alt:config.heroAlt,eager:true,sizes:'(min-width: 860px) 48vw, 100vw'}),
  ogImagePath:'/images/projects/'+config.heroImage+'-960.jpg',
  evidence:`<section class="campaign-evidence" aria-labelledby="campaign-ref"><div><h2 id="campaign-ref">${config.evidenceTitle}</h2><p>${config.evidenceText}</p><a href="${config.evidenceLink}">Megnézem a projektet →</a></div><figure>${Picture(config.evidenceImage,{alt:config.evidenceTitle,sizes:'(min-width: 860px) 48vw, 100vw'})}</figure></section>`,
  fields:`<div class="field"><label for="campaign-location">Kerület vagy városrész</label><input id="campaign-location" name="helyszin" type="text" required maxlength="100"></div><div class="field"><label for="campaign-detail">Miben segíthetünk?</label><textarea id="campaign-detail" name="leiras" rows="3" maxlength="1200" required></textarea></div>`
}));

function campaignTeam(cta) {
  return `<section class="campaign-team" aria-labelledby="campaign-team-title">
    <figure>${Picture('site/rolunk', {
      alt:'Sugi és Martin, az Urban Flip Studio alapítói',
      sizes:'(min-width: 760px) 25vw, 90vw',
    })}</figure>
    <div>
      <h2 id="campaign-team-title">Nekünk ez hivatás</h2>
      <p>Sugi és Martin vagyunk, az Urban Flip Studio alapítói. Sugi a tereket és a berendezést tervezi, Martin a műszaki egyeztetést és a kivitelezést fogja össze. </p><p class="lp-more">Egyszerre kevés projektet vállalunk. Ha kell, még egyszer kimegyünk a helyszínre, csinálunk még egy 3D látványtervet, és hétvégén is egyeztetünk.</p>
      <div class="campaign-team__links"><a class="btn btn--solid" data-cta="team" href="#erdeklodes">${cta}</a><a class="link-arrow" href="/rolunk/">Bővebben rólunk</a></div>
    </div>
  </section>`;
}

function premiumCampaign(c) {
  const premium=c.house||['G02','G07','G08','G09','G10','F01','F03','F07','F11'].includes(c.id);
  if(!premium) return c;
  const area=c.house?c.questions[0]:['Mekkora a lakás?', 'alapterulet', ['60 m² alatt','60–89 m²','90–124 m²','125–159 m²','160 m² vagy több']];
  const scope=['Miben segíthetünk?', 'feladat', ['Teljes felújítás és lakberendezés','Több helyiség felújítása','Lakberendezés és egyedi bútorok','Csak tervezés','Együtt döntenénk el']];
  const budget=['Mekkora a teljes keret?', 'keret', ['5 M Ft alatt', '5–10 M Ft', '10–20 M Ft', '20–25 M Ft', '25–40 M Ft', '40–50 M Ft', '50–75 M Ft', '75–100 M Ft', '100–150 M Ft', '150 M Ft-tól', 'Még nincs keret']];
  const cfg={...c,premium:true,
    ...({G02:{heroCta:'Átbeszélem a költözés időpontját',cta:'Egyeztetést kérek a költözésről'},F01:{heroCta:'Megnézem, mi maradhat az otthonomban',cta:'Egyeztetést kérek az otthonomról'}}[c.id]||{}),
    questions:[area,scope,budget],campaign:/^[FG]\d{2}/.test(c.campaign)?c.campaign:c.id+' · '+c.campaign,
    formTitle:c.house?'Beszéljük át, mi változzon a házban':'Mit szeretne megváltoztatni az otthonában?',
    formNote:'Három választ kérünk, majd egy elérhetőséget. E-mailben egyeztetünk arról, mit érdemes elsőként felmérni. Ha szeretné, egy rövid videóhívásban is átbeszélhetjük a terveit.'};
  cfg.fields=questionFields(cfg).replace('Mekkora a teljes keret?</legend>','Mekkora a teljes keret?</legend><p class="lp-note">Ha a berendezést is ránk bízná, a bútorokkal együtt számoljon. A sáv alsó határa már beletartozik az összegbe.</p>')+`
    <div class="field"><label for="uf-start">Mikor kezdene?</label><select name="kezdes" id="uf-start"><option>Még egyeztetnénk</option><option>3 hónapon belül</option><option>3–6 hónap múlva</option><option>Fél évnél később</option></select></div>
    <div class="field field--check"><input id="uf-meet" type="checkbox" name="videohivas" value="Igen"><label for="uf-meet">Kérek időpontjavaslatot egy 20 perces online egyeztetésre.</label></div>`;
  return cfg;
}
function renderCampaign(config) {
  config=premiumCampaign(config);
  return {
    path:config.path, campaignId:config.id, landing:true, campaignAssets:true, noindex:true, jsonLd:[],
    title:config.title+' | Urban Flip Studio', description:config.description,
    ogImagePath:config.ogImagePath,
    body:`<main class="campaign wrap" id="tartalom" tabindex="-1">
      ${landing(config,campaignTeam(config.cta),quickCalculator)}
      <section class="campaign-enquiry" id="erdeklodes"><div>
        <p class="lp-caption">Következő lépés</p><h2>${config.formTitle}</h2><p>${config.formNote}</p>
        <p class="lp-after">Telefonon is szívesen egyeztetünk.</p><a href="${site.phoneHref}">${esc(site.phone)}</a>
      </div>
      <form class="form" id="contact-form" method="post" novalidate data-endpoint="${esc(site.formEndpoint)}" data-mailto="${esc(site.email)}">
        <input type="hidden" name="kampany" value="${esc(config.campaign)}" data-campaign-id="${config.id}">
        ${config.fields}
        <div class="field"><label for="campaign-email">E-mail</label><input id="campaign-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field field--check"><input id="campaign-consent" name="hozzajarulas" type="checkbox" required><label for="campaign-consent">Az Urban Flip Studio felveheti velem a kapcsolatot a megkeresés kapcsán. Megismertem az <a href="/adatkezeles/" target="_blank" rel="noopener">adatkezelési tájékoztatót</a>.</label></div>
        <input type="text" name="_gotcha" hidden tabindex="-1" autocomplete="off">
        <button class="btn btn--solid" type="submit">${config.cta} →</button>
        <p class="form__status" role="status" aria-live="polite"></p>
        <noscript><p>Az űrlaphoz JavaScript szükséges. Írjon nekünk a <a href="mailto:${site.email}">${site.email}</a> címre.</p></noscript>
      </form></section>
    </main>`
  };
}
export const campaignPages = () => [...configs,...followupCampaigns,...additionalCampaigns()].map(renderCampaign);
