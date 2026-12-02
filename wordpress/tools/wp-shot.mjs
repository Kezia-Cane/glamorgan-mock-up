// Screenshots redesign drafts through a signed-in headless Edge (profile keeps the one-time admin session).
// Usage: node wordpress/tools/wp-shot.mjs [--login <url-file>] <widths> <slug,slug|all> [outdir] [--full]
import {launch,sleep} from './cdp.mjs';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const wp=resolve(here,'..');
const args=process.argv.slice(2);
let loginFile=null;const li=args.indexOf('--login');if(li>=0){loginFile=args[li+1];args.splice(li,2)}
const full=args.includes('--full');const rest=args.filter(a=>!a.startsWith('--'));
const widths=(rest[0]||'1440').split(',').map(Number);
const pages=JSON.parse(readFileSync(join(wp,'pages.json'),'utf8'));
const sel=(rest[1]||'all')==='all'?pages:pages.filter(p=>rest[1].split(',').includes(p.slug));
const outDir=rest[2]?resolve(rest[2]):join(wp,'dist','shots','wp');mkdirSync(outDir,{recursive:true});
const page=await launch({profile:join(wp,'dist','edge-wp-profile'),port:9400,keep:true});
await page.reducedMotion(true);
if(loginFile){
  const url=readFileSync(loginFile,'utf8').trim();
  await page.viewport(1440,900);
  await page.goto(url,{settle:2500});
  console.log('login landed on',(await page.eval('location.href')).replace(/[?&](nonce|token)=[^&]+/g,''));
}
const logs=[];await page.send('Log.enable');await page.send('Network.enable');
page.on(m=>{if(m.method==='Runtime.exceptionThrown')logs.push('exception '+(m.params.exceptionDetails.exception?.description||'').split('\n')[0]);if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')logs.push('console '+m.params.args.map(a=>a.value||a.description).join(' ').slice(0,140));if(m.method==='Network.responseReceived'&&m.params.response.status>=400&&/glamorgan-hvac\.com/.test(m.params.response.url))logs.push(m.params.response.status+' '+m.params.response.url.replace(/^https:\/\/www\.glamorgan-hvac\.com/,''))});
for(const w of widths){
  await page.viewport(w,w<=600?800:900);
  for(const p of sel){
    logs.length=0;
    await page.goto(`https://www.glamorgan-hvac.com/?page_id=${p.id}&preview=true`,{settle:2500});
    await page.eval(`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0);await Promise.race([Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))),new Promise(r=>setTimeout(r,12000))]);await document.fonts.ready;return 1})()`);
    await sleep(500);
    const info=await page.eval(`({title:document.title,path:location.pathname+location.search,h:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth,gh:!!document.querySelector('.gh-page'),loggedIn:document.body.classList.contains('logged-in')||!!document.getElementById('wpadminbar')})`);
    const file=join(outDir,`${p.slug}-${w}.jpg`);
    if(full)await page.shot(file,{x:0,y:0,width:w,height:Math.min(info.h,12000),scale:w>1000?0.5:0.7});
    else await page.shot(file,{x:0,y:0,width:w,height:Math.min(info.h,1800),scale:1});
    console.log(`${p.slug}@${w}: gh-page=${info.gh} loggedIn=${info.loggedIn} h=${info.h} overflow=${info.overflow} ${logs.length?'| '+[...new Set(logs)].slice(0,5).join(' ; '):''}`);
  }
}
await page.close();process.exit(0);
