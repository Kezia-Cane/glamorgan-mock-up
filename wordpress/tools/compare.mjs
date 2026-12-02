// Structural comparison of mockup routes and their WordPress drafts.
// For each page and width: page height, overflow, console errors / failed requests on the draft, and the
// visible text blocks / images matched in order with their position and size drift.
// Usage: node wordpress/tools/compare.mjs <widths> <slug,slug|all> [--detail]
import {launch,sleep} from './cdp.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);const detail=args.includes('--detail');const rest=args.filter(a=>!a.startsWith('--'));
const widths=(rest[0]||'1440').split(',').map(Number);
const pages=JSON.parse(readFileSync(join(wp,'pages.json'),'utf8'));
const sel=(rest[1]||'all')==='all'?pages:pages.filter(p=>rest[1].split(',').includes(p.slug));
const mock=await launch({profile:join(wp,'dist','edge-profile'),port:9360,keep:true});
const site=await launch({profile:join(wp,'dist','edge-wp-profile'),port:9400,keep:true});
await mock.reducedMotion(true);await site.reducedMotion(true);
const logs=[];await site.send('Network.enable');
site.on(m=>{if(m.method==='Runtime.exceptionThrown')logs.push('exception '+(m.params.exceptionDetails.exception?.description||'').split('\n')[0].slice(0,160));if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')logs.push('console '+m.params.args.map(a=>a.value||a.description).join(' ').slice(0,160));if(m.method==='Network.responseReceived'&&m.params.response.status>=400&&/glamorgan-hvac\.com/.test(m.params.response.url))logs.push(m.params.response.status+' '+m.params.response.url.replace(/^https:\/\/www\.glamorgan-hvac\.com/,'').slice(0,120))});
function collect(){
  const root=document.querySelector('.gh-page');if(!root)return null;
  const top=root.getBoundingClientRect().top+scrollY;
  const out=[];const seen=new Set();
  for(const e of root.querySelectorAll('h1,h2,h3,h4,p,li,img,button,a,strong,span,figcaption,label,iframe')){
    if(e.closest('[hidden],.mobile-menu,.gh-mobile-menu,dialog,.rd-loader'))continue;
    const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;
    const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
    let key;
    if(e.tagName==='IMG')key='img:'+(e.getAttribute('src')||'').split('/').pop().replace(/-\d+x\d+(?=\.)/,'');
    else if(e.tagName==='IFRAME')key='iframe';
    else{const t=(e.textContent||'').replace(/\s+/g,' ').trim();if(!t||t.length>140||e.children.length>3)continue;key=e.tagName.toLowerCase().replace(/^(strong|span|b)$/,'s')+':'+t.replace(/\(518\) \d{3}-\d{4}|518[-.]?\d{3}[-.]?\d{4}/g,'PHONE')}
    if(seen.has(key))continue;seen.add(key);
    out.push({k:key,x:Math.round(r.left),y:Math.round(r.top+scrollY-top),w:Math.round(r.width),h:Math.round(r.height),fs:Math.round(parseFloat(cs.fontSize)*10)/10,c:cs.color,ff:cs.fontFamily.split(',')[0].replace(/"/g,'')});
  }
  return {h:Math.round(root.getBoundingClientRect().height),ov:document.documentElement.scrollWidth-innerWidth,items:out};
}
const prep=`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0);await Promise.race([Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))),new Promise(r=>setTimeout(r,8000))]);await document.fonts.ready;document.querySelectorAll('.reveal,[data-reveal]').forEach(e=>e.classList.add('is-visible','revealed','in-view'));return 1})()`;
const report=[];
for(const w of widths){
  await mock.viewport(w,w<=600?800:900);await site.viewport(w,w<=600?800:900);
  for(const p of sel){
    logs.length=0;
    await mock.goto('http://127.0.0.1:4173'+p.route,{settle:2000});await mock.eval(prep);await sleep(300);
    await site.goto(`https://www.glamorgan-hvac.com/?page_id=${p.id}&preview=true`,{settle:2500});await site.eval(prep);await sleep(500);
    const a=await mock.eval(`(${collect})()`),b=await site.eval(`(${collect})()`);
    if(!b){console.log(`${p.slug}@${w}: DRAFT NOT RENDERED`);report.push({slug:p.slug,w,error:'not rendered'});continue}
    const bm=new Map(b.items.map(i=>[i.k,i]));const am=new Set(a.items.map(i=>i.k));
    const missing=a.items.filter(i=>!bm.has(i.k)).map(i=>i.k);
    const extra=b.items.filter(i=>!am.has(i.k)).map(i=>i.k);
    const drift=[];
    for(const i of a.items){const j=bm.get(i.k);if(!j)continue;
      const d={dx:j.x-i.x,dy:j.y-i.y,dw:j.w-i.w,dh:j.h-i.h};
      const bad=Math.abs(d.dx)>6||Math.abs(d.dw)>8||Math.abs(d.dh)>8||i.fs!==j.fs||i.ff!==j.ff||i.c!==j.c;
      if(bad)drift.push({k:i.k.slice(0,60),...d,fs:i.fs!==j.fs?i.fs+'>'+j.fs:undefined,ff:i.ff!==j.ff?i.ff+'>'+j.ff:undefined,c:i.c!==j.c?i.c+'>'+j.c:undefined,y:i.y});
    }
    const r={slug:p.slug,w,hMock:a.h,hWp:b.h,ov:b.ov,matched:a.items.length-missing.length,of:a.items.length,missing,extra,drift,logs:[...new Set(logs)]};
    report.push(r);
    console.log(`${p.slug.padEnd(44)}@${w} h ${a.h}/${b.h} (${b.h-a.h>=0?'+':''}${b.h-a.h}) ov=${b.ov} matched ${r.matched}/${r.of} drift=${drift.length} missing=${missing.length} errors=${r.logs.length}`);
    if(detail){for(const d of drift.slice(0,25))console.log('   ',JSON.stringify(d));if(missing.length)console.log('    missing:',missing.slice(0,12).join(' | '));if(extra.length)console.log('    extra:',extra.slice(0,8).join(' | '));for(const l of r.logs.slice(0,6))console.log('    log:',l)}
  }
}
mkdirSync(join(wp,'dist'),{recursive:true});writeFileSync(join(wp,'dist','compare-report.json'),JSON.stringify(report,null,1));
await mock.close();await site.close();process.exit(0);
