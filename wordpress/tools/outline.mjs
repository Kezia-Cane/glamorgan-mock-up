// Prints a compact outline of a captured page's DOM. Usage: node outline.mjs <slug> [maxDepth]
import {readFileSync} from 'node:fs';
import {parseHTML} from 'linkedom';
const slug=process.argv[2]||'home';const maxD=+(process.argv[3]||5);
const j=JSON.parse(readFileSync(new URL(`../dist/dom/${slug}.json`,import.meta.url),'utf8'));
const {document}=parseHTML(`<!doctype html><html><body>${j.html}</body></html>`);
const root=document.body.firstElementChild;
const walk=(el,d)=>{const tag=el.tagName.toLowerCase();const cls=(el.getAttribute('class')||'').split(/\s+/).filter(Boolean).slice(0,3).join('.');const kids=[...el.children];
 const txt=kids.length===0?(' "'+(el.textContent||'').trim().slice(0,40)+'"'):'';
 console.log('  '.repeat(d)+tag+(cls?'.'+cls:'')+(el.id?'#'+el.id:'')+txt);
 if(d<maxD)kids.forEach(k=>walk(k,d+1))};
walk(root,0);
