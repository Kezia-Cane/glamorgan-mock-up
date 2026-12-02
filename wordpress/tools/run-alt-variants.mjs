// Collects every (image, alt) pair from the captured mockup pages and makes sure each has a Media Library item
// with that alt (php/alt-variants.php). Writes dist/media-alt-map.json, which convert.mjs prefers over media-map.json.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseHTML} from 'linkedom';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const media=JSON.parse(readFileSync(join(wp,'dist','media-map.json'),'utf8'));
const pairs=new Map();
for(const f of readdirSync(join(wp,'dist','dom'))){
  const p=JSON.parse(readFileSync(join(wp,'dist','dom',f),'utf8'));
  const {document}=parseHTML('<html><body>'+p.html+'</body></html>');
  for(const i of document.querySelectorAll('img')){const src=i.getAttribute('src');if(!media[src])continue;const alt=i.getAttribute('alt')||'';pairs.set(src+'|'+alt,{src,file:src.replace(/^\//,''),alt})}
}
const list=[...pairs.values()];
console.log('pairs',list.length);
const code=readFileSync(join(wp,'php','alt-variants.php'),'utf8').replace(/^\/\/.*\n/gm,'').replace('%LIST%',JSON.stringify(list.map(({file,alt})=>({file,alt}))).replace(/\\/g,'\\\\').replace(/'/g,"\\'"));
const inPath=join(wp,'dist','.alt-input.json');
writeFileSync(inPath,JSON.stringify({code,novamira_review:{attention:3,summary:'Adds Media Library items (same files, no copies) so each redesign photo has its exact alt text in the drafts. Touches only attachments tagged for the redesign.',request_id:'rd26'}}));
const r=spawnSync('novamira',['--site','www.glamorgan-hvac.com','run','novamira/execute-php','--input',`"@${inPath}"`,'--yes','--json'],{encoding:'utf8',shell:true,maxBuffer:1<<26});
const j=JSON.parse((r.stdout||'').replace(/^﻿/,''));const rv=j.data?.return_value;
if(!Array.isArray(rv)){console.log(JSON.stringify(j).slice(0,800));process.exit(1)}
const map={};for(const x of rv){if(x.error){console.log('ERROR',x);continue}map[pairs.get('/'+x.file+'|'+x.alt)?.src+'|'+x.alt]={id:x.id,url:x.url}}
writeFileSync(join(wp,'dist','media-alt-map.json'),JSON.stringify(map,null,1));
console.log('mapped',Object.keys(map).length,'created',rv.filter(x=>x.created).length,'errors',rv.filter(x=>x.error).length);
