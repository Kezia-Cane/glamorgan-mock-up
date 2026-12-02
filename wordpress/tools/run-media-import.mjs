// Imports the photos listed in dist/images-used.json into the Media Library (in batches) and writes dist/media-map.json.
import {readFileSync,writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const used=JSON.parse(readFileSync(join(root,'dist','images-used.json'),'utf8'));
const tpl=readFileSync(join(root,'php','media-import.php'),'utf8');
const items=used.map(u=>{const file=u.src.replace(/^\//,'').replace(/^assets/,'assets');const name=file.split('/').pop().replace(/\.webp$/,'');
  return {file,alt:u.alt||'',title:name.replace(/[-_]+/g,' ')}});
const map={};
const BATCH=6;
for(let i=0;i<items.length;i+=BATCH){
  const chunk=items.slice(i,i+BATCH);
  const code=tpl.replace('%LIST%',JSON.stringify(chunk).replace(/\\/g,'\\\\').replace(/'/g,"\\'"));
  const input={code,novamira_review:{attention:2,summary:`Adds ${chunk.length} redesign photos to the Media Library (new items only; existing media and pages are not changed).`,request_id:'rd26'}};
  const inPath=join(root,'dist','.media-input.json');writeFileSync(inPath,JSON.stringify(input));
  const r=spawnSync('novamira',['--site','www.glamorgan-hvac.com','run','novamira/execute-php','--input','"@'+inPath+'"','--yes','--json'],{encoding:'utf8',shell:true,maxBuffer:1<<26});
  let j;try{j=JSON.parse(r.stdout.replace(/^﻿/,''))}catch{console.log(r.stdout.slice(0,1500));process.exit(1)}
  if(j.data?.novamira_confirmation){console.log('CONFIRMATION',JSON.stringify(j.data.novamira_confirmation).slice(0,800));process.exit(2)}
  const rv=j.data?.return_value;
  if(!Array.isArray(rv)){console.log(JSON.stringify(j).slice(0,1500));process.exit(1)}
  for(const e of rv){if(e.error)console.log('ERR',e.file,e.error);else map['/'+e.file]={id:e.id,url:e.url}}
  console.log(`batch ${i/BATCH+1}: ${rv.length} done`);
}
writeFileSync(join(root,'dist','media-map.json'),JSON.stringify(map,null,1));
console.log(Object.keys(map).length,'media items mapped');
