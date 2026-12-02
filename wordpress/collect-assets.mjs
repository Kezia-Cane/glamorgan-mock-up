// Lists the asset files the redesign needs on WordPress (what the mockup code actually references).
// Usage: node wordpress/collect-assets.mjs   -> prints a summary and writes wordpress/dist/asset-list.json
import {readFileSync,readdirSync,statSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join,dirname,resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const sources=['app.js','home.js','directions.js','inner-pages.js','company-pages.js','reviews.js','reviews-config.js','crm-form.js','site-data.json','styles.css','home.css','directions.css','inner-pages.css','brand-surfaces.css','brand-artwork.css','sticky-header.css','site-pages.css','reviews.css','site-ending.css','page-transition.css','page-transition.js','index.html'];
const text=sources.map(f=>readFileSync(join(root,f),'utf8')).join('\n');
const found=new Set();
// explicit asset paths
for(const m of text.matchAll(/\/assets\/(?:images|brand-elements|graphics|fonts)\/[A-Za-z0-9_\-\/\.]+\.(?:webp|png|jpg|svg|ttf)/g))found.add(m[0].slice(1));
// image names used through the asset prefix in JS/JSON (e.g. 'homepage-nick-ac-visit.webp', "${img}name.webp")
for(const m of text.matchAll(/['"`/]([A-Za-z0-9][A-Za-z0-9_\-]*\.webp)['"`]/g))if(existsSync(join(root,'assets','images',m[1])))found.add('assets/images/'+m[1]);
// responsive -768 companions
for(const f of [...found]){if(/assets\/images\/.+\.webp$/.test(f)&&!/-768\.webp$/.test(f)){const c=f.replace('.webp','-768.webp');if(existsSync(join(root,c)))found.add(c)}}
// trimmed brand elements (all variants) and all graphics
const addDir=(rel,filter)=>{const d=join(root,rel);if(!existsSync(d))return;for(const f of readdirSync(d)){if(filter(f)&&statSync(join(d,f)).isFile())found.add(rel+'/'+f)}};
addDir('assets/brand-elements/trimmed',f=>f.endsWith('.webp'));
addDir('assets/graphics',f=>/\.svg$/.test(f));
addDir('assets/fonts',f=>f.endsWith('.ttf'));
// also anything the captured pages actually use as <img>
const usedFile=join(root,'wordpress','dist','images-used.json');if(existsSync(usedFile))for(const u of JSON.parse(readFileSync(usedFile,'utf8')))found.add(u.src.replace(/^\//,''));
const missing=[...found].filter(f=>!existsSync(join(root,f)));
const list=[...found].filter(f=>existsSync(join(root,f))).sort();
const bytes=list.reduce((a,f)=>a+statSync(join(root,f)).size,0);
mkdirSync(join(root,'wordpress','dist'),{recursive:true});
writeFileSync(join(root,'wordpress','dist','asset-list.json'),JSON.stringify(list,null,1));
console.log(`${list.length} files, ${(bytes/1048576).toFixed(1)} MB; missing: ${missing.length?missing.join(', '):'none'}`);
const groups={};list.forEach(f=>{const g=f.split('/').slice(0,2).join('/');groups[g]=(groups[g]||0)+1});console.log(JSON.stringify(groups));
