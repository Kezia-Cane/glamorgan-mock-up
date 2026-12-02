// Stages everything WordPress needs into wordpress/dist/stage/gh-redesign and zips it.
//   assets/...  images, brand artwork, graphics, fonts (same paths as the mockup)
//   css/redesign.css, js/redesign.js, data/reviews.json
//   elementor/<slug>.json   (only when present in wordpress/dist/elementor)
// Usage: node wordpress/build-stage.mjs [--assets-only]
import {readFileSync,writeFileSync,mkdirSync,copyFileSync,existsSync,readdirSync,rmSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const dist=join(root,'wordpress','dist');
const stage=join(dist,'stage','gh-redesign');
const assetsOnly=process.argv.includes('--assets-only');
rmSync(join(dist,'stage'),{recursive:true,force:true});
const list=JSON.parse(readFileSync(join(dist,'asset-list.json'),'utf8'));
for(const rel of list){const to=join(stage,rel);mkdirSync(dirname(to),{recursive:true});copyFileSync(join(root,rel),to)}
if(!assetsOnly){
  for(const [src,dst] of [['wordpress/build/redesign.css','css/redesign.css'],['wordpress/build/redesign.js','js/redesign.js'],['data/reviews.json','data/reviews.json'],['wordpress/build/route-map.json','data/route-map.json']]){
    const from=join(root,src);if(existsSync(from)){const to=join(stage,dst);mkdirSync(dirname(to),{recursive:true});copyFileSync(from,to)}else console.log('missing (skipped):',src)}
  mkdirSync(join(stage,'assets','graphics'),{recursive:true});copyFileSync(join(root,'wordpress','build','arrow-right.svg'),join(stage,'assets','graphics','arrow-right.svg'));
  const el=join(dist,'elementor');
  if(existsSync(el))for(const f of readdirSync(el)){const to=join(stage,'elementor',f);mkdirSync(dirname(to),{recursive:true});copyFileSync(join(el,f),to)}
}
const zip=join(dist,assetsOnly?'gh-redesign-assets.zip':'gh-redesign-full.zip');
rmSync(zip,{force:true});
const r=spawnSync('tar',['-a','-c','-f',zip,'-C',join(dist,'stage'),'gh-redesign'],{encoding:'utf8'});
if(r.status!==0){console.log(r.stderr);process.exit(1)}
console.log('zip:',zip,(readFileSync(zip).length/1048576).toFixed(1)+' MB');
