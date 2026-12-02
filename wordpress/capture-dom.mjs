// Captures the rendered markup of every mockup route (the source for the Elementor conversion).
// Requires the local preview at http://127.0.0.1:4173/ and Microsoft Edge. Output: wordpress/dist/dom/<slug>.json
import {launch} from './tools/cdp.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const out=join(root,'wordpress','dist','dom');mkdirSync(out,{recursive:true});
// Routes come from the mockup's own registry, so nothing is left out.
const reg=readFileSync(join(root,'site-routes.js'),'utf8');
const routes=[...reg.matchAll(/path:'([^']+)',title:'([^']*)',group:'([a-z]+)'/g)].map(m=>({path:m[1],title:m[2],group:m[3]}));
console.log(routes.length,'routes');
const page=await launch({profile:join(root,'wordpress','dist','edge-profile'),port:9360});
await page.viewport(1440,900);await page.reducedMotion(true);
// Do not run the vendor form script; we want the iframe exactly as the mockup writes it.
await page.send('Network.enable');await page.send('Network.setBlockedURLs',{urls:['*link.msgsndr.com*']});
const slugOf=p=>p==='/'?'home':p.replace(/^\/|\/$/g,'').replace(/\//g,'__');
for(const r of routes){
  await page.goto('http://127.0.0.1:4173'+r.path,{settle:2500});
  await page.eval(`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');await document.fonts.ready;return 1})()`);
  const data=await page.eval(`(()=>{
    const app=document.querySelector('#app');
    const root=app.firstElementChild;
    // dynamic regions are rebuilt by script in WordPress: leave only their mount markup
    for(const sel of ['[data-home-reviews-list]','[data-reviews-list]','[data-reviews-nav]']){const e=root.querySelector(sel);if(e)e.replaceChildren()}
    const st=root.querySelector('[data-reviews-status]');if(st)st.textContent='';
    return {
      path:location.pathname,
      pageClass:root.className.replace(/\\b(intro-pending|intro-complete|reveal-enabled)\\b/g,'').replace(/\\s+/g,' ').trim(),
      title:document.title,
      description:(document.querySelector('meta[name=description]')||{}).content||'',
      html:root.outerHTML
    }})()`);
  writeFileSync(join(out,slugOf(r.path)+'.json'),JSON.stringify({...r,...data},null,1));
  console.log(r.path.padEnd(52),'class:',data.pageClass,'| html',(data.html.length/1024).toFixed(0)+'KB');
}
await page.close();process.exit(0);
