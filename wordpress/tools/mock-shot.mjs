// Screenshots the local mockup routes (http://127.0.0.1:4173) the same way wp-shot.mjs shoots the drafts.
// Usage: node wordpress/tools/mock-shot.mjs <widths> <slug,slug|all> [--full]
import {launch,sleep} from './cdp.mjs';
import {readFileSync,mkdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);const full=args.includes('--full');const rest=args.filter(a=>!a.startsWith('--'));
const widths=(rest[0]||'1440').split(',').map(Number);
const pages=JSON.parse(readFileSync(join(wp,'pages.json'),'utf8'));
const sel=(rest[1]||'all')==='all'?pages:pages.filter(p=>rest[1].split(',').includes(p.slug));
const outDir=join(wp,'dist','shots','mock');mkdirSync(outDir,{recursive:true});
const page=await launch({profile:join(wp,'dist','edge-profile'),port:9360,keep:true});
await page.reducedMotion(true);
for(const w of widths){
  await page.viewport(w,w<=600?800:900);
  for(const p of sel){
    await page.goto('http://127.0.0.1:4173'+p.route,{settle:2500});
    await page.eval(`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0);await Promise.race([Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))),new Promise(r=>setTimeout(r,12000))]);await document.fonts.ready;return 1})()`);
    await sleep(500);
    const info=await page.eval(`({h:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth})`);
    const file=join(outDir,`${p.slug}-${w}.jpg`);
    if(full)await page.shot(file,{x:0,y:0,width:w,height:Math.min(info.h,12000),scale:w>1000?0.5:0.7});
    else await page.shot(file,{x:0,y:0,width:w,height:Math.min(info.h,1800),scale:1});
    console.log(`mock ${p.slug}@${w}: h=${info.h} overflow=${info.overflow}`);
  }
}
await page.close();process.exit(0);
