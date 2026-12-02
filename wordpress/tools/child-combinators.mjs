// Lists every selector in the mockup CSS that uses a child combinator (>), so each can be adapted for Elementor markup.
import {readFileSync,writeFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..','..');
const files=['styles.css','home.css','directions.css','inner-pages.css','brand-surfaces.css','brand-artwork.css','sticky-header.css','site-pages.css','reviews.css','site-ending.css','page-transition.css'];
const seen=new Map();
for(const f of files){
  const css=readFileSync(join(root,f),'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
  // crude rule scan: selector{body}, also inside @media
  const re=/([^{}@][^{}]*)\{[^{}]*\}/g;let m;
  while((m=re.exec(css))){for(const sel of m[1].split(',')){const s=sel.trim();if(s.includes('>'))seen.set(s,(seen.get(s)||0)+1)}}
}
const list=[...seen.keys()].sort();
console.log(list.length,'distinct selectors with >');
// classify the right-hand side tails
const tails={};list.forEach(s=>{const t=s.split('>').pop().trim().split(/[\s:.#\[]/)[0]||s.split('>').pop().trim().slice(0,12);tails[t]=(tails[t]||0)+1});
console.log(JSON.stringify(tails));
writeFileSync(join(root,'wordpress','dist','child-combinators.txt'),list.join('\n'));
list.slice(0,200).forEach(s=>console.log(s));
