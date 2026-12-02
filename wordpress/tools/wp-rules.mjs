// Lists the CSS rules that set given properties on the first element matching a selector in a draft preview.
// Usage: node wordpress/tools/wp-rules.mjs <page-id|mock:route> "<selector>" "prop,prop" [width]
import {launch} from './cdp.mjs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const [,,id,sel,props,width]=process.argv;
const mock=id.startsWith('mock:');
const page=await launch({profile:join(wp,'dist',mock?'edge-profile':'edge-wp-profile'),port:mock?9360:9400,keep:true});
await page.viewport(+(width||1440),900);
await page.goto(mock?'http://127.0.0.1:4173'+id.slice(5):`https://www.glamorgan-hvac.com/?page_id=${id}&preview=true`,{settle:3000});
function probe(sel,P){const e=document.querySelector(sel);if(!e)return 'no element';const cs=getComputedStyle(e);const out=['computed: '+P.map(p=>p+'='+cs.getPropertyValue(p)).join(' ; '),'classes: '+e.className];
const walk=(rules,h)=>{for(const x of rules){if(x.cssRules&&!x.selectorText){if(x.media&&!matchMedia(x.media.mediaText).matches)continue;walk(x.cssRules,h)}else if(x.selectorText){let m=false;try{m=e.matches(x.selectorText)}catch{}if(!m)continue;const hit=P.filter(p=>x.style.getPropertyValue(p));if(hit.length)out.push(h+' | '+x.selectorText.slice(0,110)+' => '+hit.map(p=>p+':'+x.style.getPropertyValue(p)+(x.style.getPropertyPriority(p)?'!':'')).join('; '))}}};
for(const s of document.styleSheets){try{walk(s.cssRules,(s.href||'inline').split('/').pop().slice(0,28))}catch{}}return out.join('\n')}
console.log(await page.eval(`(${probe})(${JSON.stringify(sel)},${JSON.stringify(props.split(','))})`));
await page.close();process.exit(0);
