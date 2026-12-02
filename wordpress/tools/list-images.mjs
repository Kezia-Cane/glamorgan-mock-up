// Lists every <img> source used by the captured pages, with the first alt text seen, for the Media Library import.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {parseHTML} from 'linkedom';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const dom=resolve(dirname(fileURLToPath(import.meta.url)),'..','dist','dom');
const map=new Map();
for(const f of readdirSync(dom).filter(f=>f.endsWith('.json'))){
  const j=JSON.parse(readFileSync(join(dom,f),'utf8'));
  const {document}=parseHTML(`<!doctype html><html><body>${j.html}</body></html>`);
  for(const img of document.querySelectorAll('img')){const src=img.getAttribute('src');if(!src)continue;const e=map.get(src)||{src,alts:new Set(),pages:new Set()};e.alts.add(img.getAttribute('alt')||'');e.pages.add(j.path);map.set(src,e)}
}
const out=[...map.values()].map(e=>({src:e.src,alt:[...e.alts][0],alts:[...e.alts],pages:[...e.pages].length})).sort((a,b)=>a.src.localeCompare(b.src));
writeFileSync(join(dom,'..','images-used.json'),JSON.stringify(out,null,1));
console.log(out.length,'distinct images');out.forEach(o=>console.log(String(o.pages).padStart(2),'pages',o.alts.length>1?'(alts:'+o.alts.length+')':'',o.src));
