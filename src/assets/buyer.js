(()=>{
  const form=document.querySelector('#contact-form'),input=form?.querySelector('#campaign-listing'),box=document.getElementById('buyer-list');
  if(!box||!input)return;
  const purposes=[
   'Mely falak és beépített bútorok maradhatnak, ha a saját bútorainkkal rendezzük be a lakást?',
   'Melyik berendezés marad a lakásban, és mit kell cserélni, mielőtt bérlő költözhet be?',
   'Milyen korábbi munkákról van számla, garancia vagy fénykép, amit majd a következő vevőnek is megmutathatunk?',
   'Mi az a három munka, amit mindenképpen a beköltözés előtt kellene elvégezni?'
  ];
  const priorities=[
    ['Mikor cserélték a vízvezetékeket és az elektromos hálózatot? Van róla dokumentáció?','Volt beázás, nedvesedés, biztosítói kár vagy javított repedés?','Milyen közös épületfelújítást terveznek a következő évben?'],
    ['Van méretezett, a jelenlegi állapotot mutató alaprajz?','Mely falak tartószerkezetek? Van korábbi statikai dokumentáció?','Hol futnak a víz- és lefolyóvezetékek, és hol csatlakozik hozzájuk a lakás?'],
    ['Hol vannak a strangok, a vízórák és a szellőzők?','Milyen elektromos teljesítmény áll rendelkezésre a konyhai gépekhez?','Mikor készült a vízszigetelés, és volt-e csőtörés vagy szivárgás?'],
    ['Melyik naptól lehet felmérni a lakást, és mikor vehetők át a kulcsok?','Milyen napokon lehet zajjal járó munkát végezni? Hogyan oldható meg az anyagmozgatás?','Mely egyedi tételekhez kell már most gyártási határidőt kérni?']
  ];
  function questions(){
    const which=name=>Array.from(form.querySelectorAll('input[name="'+name+'"]')).findIndex(r=>r.checked);
    const p=which('cel'),f=which('fo_kerdes');
    if(p<0||f<0)return [];
    return [purposes[p],...priorities[f],'Mit tartalmaz a vételár, és pontosan milyen állapotban adják át az ingatlant?'];
  }
  function show(){
    const ol=box.querySelector('ol');ol.replaceChildren();
    for(const text of questions()){const li=document.createElement('li');li.textContent=text;ol.append(li)}
  }
  function check(){
    input.setCustomValidity('');if(!input.value.trim())return;
    try{
      const u=new URL(input.value.trim());
      if(u.protocol!=='https:'||u.username||u.password||!u.hostname.includes('.')||/^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)||/[?&](token|code|access_token|password|signature|secret)=/i.test(u.search))throw Error();
    }catch{input.setCustomValidity('Nyilvános, https:// kezdetű hirdetéslinket adjon meg.')}
  }
  input.addEventListener('input',check);
  input.addEventListener('change',check);
  form.addEventListener('change',show);
  form.addEventListener('formdata',e=>{
    if(!questions().length)return;
    e.formData.set('bejarasi_kerdesek',questions().join('\n'));
    e.formData.set('szolgaltatas','Vásárlás előtti felújítási áttekintés');
    const u=new URL(input.value);
    for(const k of [...u.searchParams.keys()])if(/^utm_|^(fbclid|gclid|msclkid)$/i.test(k))u.searchParams.delete(k);
    e.formData.set('hirdetes_link',u.href);
  });
  document.getElementById('buyer-save').addEventListener('click',()=>{
    const blob=new Blob(['\ufeffUrban Flip Studio  ·  Bejárási kérdéslista\n\n'+questions().map((q,i)=>(i+1)+'. '+q+'\nJegyzet:\n').join('\n')+'\nA hirdetés alapján műszaki állapot nem állapítható meg.\nmartin@urbanflipstudio.com'],{type:'text/plain;charset=utf-8'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Urban-Flip-bejarasi-kerdesek.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
  });
  form.addEventListener('reset',()=>{
    if(!form.querySelector('.form__status').textContent.startsWith('Köszönjük'))return;
    const saved=box.cloneNode(true);saved.removeAttribute('id');
    saved.querySelector('button').remove();saved.id='buyer-receipt';
    document.querySelector('#buyer-receipt')?.remove();form.after(saved);
  });
  form.addEventListener('input',()=>document.getElementById('buyer-receipt')?.remove());
  show();
})();
