// Parses build/redesign.css in Edge and lists any rule whose selector list the browser rejects.
import {launch} from './cdp.mjs';
import {readFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const css=readFileSync(join(wp,'build','redesign.css'),'utf8');
const page=await launch({profile:join(wp,'dist','edge-profile'),port:9360,keep:true});
await page.goto('about:blank',{settle:200});
function check(css){
  const bad=[];let total=0;
  const walk=(text)=>{let i=0;const n=text.length;
    while(i<n){const open=text.indexOf('{',i);if(open<0)break;const pre=text.slice(i,open).trim();let d=0,j=open;for(;j<n;j++){if(text[j]==='{')d++;else if(text[j]==='}'){d--;if(d===0)break}}const body=text.slice(open+1,j);i=j+1;
      if(pre.startsWith('@media')||pre.startsWith('@supports')){walk(body);continue}if(pre.startsWith('@'))continue;
      total++;let ok=true;try{document.querySelector(pre)}catch{ok=false}
      if(!ok){const parts=[];let cur='',dd=0;for(const ch of pre){if(ch==='('||ch==='[')dd++;else if(ch===')'||ch===']')dd--;if(ch===','&&dd===0){parts.push(cur);cur=''}else cur+=ch}parts.push(cur);
        const which=parts.filter(p=>{try{document.querySelector(p);return false}catch{return true}});bad.push(which.map(s=>s.trim().slice(0,220)).join(' || '))}}};
  walk(css.replace(/\/\*[\s\S]*?\*\//g,''));
  return {total,bad};
}
const r=await page.eval(`(${check})(${JSON.stringify(css)})`);
console.log('rules',r.total,'invalid',r.bad.length);for(const b of r.bad.slice(0,30))console.log(' -',b);
await page.close();process.exit(0);
