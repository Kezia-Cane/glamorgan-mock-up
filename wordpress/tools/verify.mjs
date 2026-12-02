// Runs php/verify.php (read-only) through Novamira and saves the result to dist/verify-<label>.json.
// Usage: node wordpress/tools/verify.mjs <label>
import {readFileSync,writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const label=process.argv[2]||'now';
const pages=JSON.parse(readFileSync(join(wp,'pages.json'),'utf8'));
const code=readFileSync(join(wp,'php','verify.php'),'utf8').replace(/^\/\/.*\n/,'').replace('%IDS%',pages.map(p=>p.id).join(','));
const inPath=join(wp,'dist','.verify-input.json');
writeFileSync(inPath,JSON.stringify({code,novamira_review:{attention:1,summary:'Read-only check of the redesign drafts and fingerprints of live pages and global settings. Changes nothing.',request_id:'rd26'}}));
const r=spawnSync('novamira',['--site','www.glamorgan-hvac.com','run','novamira/execute-php','--input',`"@${inPath}"`,'--yes','--json'],{encoding:'utf8',shell:true,maxBuffer:1<<26});
const j=JSON.parse((r.stdout||'').replace(/^﻿/,''));
const rv=j.data?.return_value;if(!rv){console.log(JSON.stringify(j).slice(0,800));process.exit(1)}
writeFileSync(join(wp,'dist',`verify-${label}.json`),JSON.stringify(rv,null,1));
for(const d of rv.drafts)console.log(String(d.id).padEnd(6),d.status.padEnd(6),d.slug.padEnd(44),d.edit_mode,d.template,'sections='+d.sections,Object.entries(d.widgets).map(([k,v])=>k+':'+v).join(' '));
console.log('published',rv.published.filter(p=>p.status==='publish').length,'front',rv.front,rv.show_on_front,'permalinks',rv.permalinks,'theme',rv.theme,'plugins',rv.plugins,'kit',rv.kit,rv.kit_modified,'container',rv.elementor_container,'templates',rv.templates,'menus',rv.menus.map(m=>m.name+':'+m.count).join(','));
