// Only canonical public URLs from sitemap.xml are eligible for submission.
import {readFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
const root='https://urbanflipstudio.com/';
const keyFile=readdirSync('.').find(f=>/^[a-f0-9]{32}\.txt$/.test(f));
const key=readFileSync(keyFile,'utf8').trim();
if(keyFile!==key+'.txt')throw Error('Missing IndexNow verification');
const before=process.env.BEFORE||'';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'});
const urls=xml=>Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]).filter(x=>x.startsWith(root)&&/^[a-z0-9/-]*$/.test(x.slice(root.length)));
const current=urls(readFileSync('sitemap.xml','utf8'));
let urlList=current;
if(/^[0-9a-f]{40}$/.test(before)&&!/^0+$/.test(before)){
 const changed=new Set(git('diff','--name-only',before,'HEAD').trim().split('\n'));
 if(!changed.has('.github/workflows/indexnow.yml')&&!changed.has('scripts/indexnow.mjs')){
 const old=urls(git('show',before+':sitemap.xml'));
 urlList=[...new Set([...old,...current])].filter(url=>changed.has(url.slice(root.length)+'index.html')||current.includes(url)!==old.includes(url));
 }
}
console.log('Public URLs selected:',urlList.length);
if(!urlList.length||process.argv.includes('--dry-run'))process.exit(0);
const keyLocation=root+keyFile;
async function ready(){
 const r=await fetch(keyLocation,{signal:AbortSignal.timeout(12000),cache:'no-store'});
 if(!r.ok||(await r.text()).trim()!==key)return false;
 const s=await fetch(root+'sitemap.xml',{signal:AbortSignal.timeout(12000),cache:'no-store'});
 return s.ok&&JSON.stringify(urls(await s.text()))===JSON.stringify(current);
}
for(let n=0;n<16;n++){
 if(await ready().catch(()=>false))break;
 if(n===15)throw Error('Published key or sitemap not yet available');
 await delay(30000);
}
const response=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:new URL(root).hostname,key,keyLocation,urlList}),signal:AbortSignal.timeout(30000)});
console.log('IndexNow response',response.status);
if(![200,202].includes(response.status))throw Error('IndexNow submission failed');

