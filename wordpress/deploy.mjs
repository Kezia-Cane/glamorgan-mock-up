// Uploads the redesign CSS/JS/data and writes the Elementor content into the redesign DRAFTS.
// Usage: node wordpress/deploy.mjs [--shared-only] [slug ...]     (no slug = every page)
// Only draft pages whose slug starts with "gh-redesign" can be written; the PHP refuses anything else.
import {readFileSync,writeFileSync,mkdirSync,existsSync,statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const root=resolve(here,'..');
const site='www.glamorgan-hvac.com';
const args=process.argv.slice(2);
const sharedOnly=args.includes('--shared-only');
const only=args.filter(a=>!a.startsWith('--'));
const pages=JSON.parse(readFileSync(join(here,'pages.json'),'utf8'));
const UPLOADS='/wp-content/uploads/gh-redesign';
const ver=Date.now().toString(36);
const run=(cmdArgs)=>{const r=spawnSync('novamira',['--site',site,...cmdArgs],{encoding:'utf8',shell:true,maxBuffer:1<<28});return (r.stdout||'')+(r.stderr||'')};
// Replace-in-place upload: the upload command refuses to overwrite, and the raw upload endpoint is blocked by the host firewall,
// so the old copy is removed first (delete-file, restricted to gh-redesign paths) and the new one is uploaded with the CLI.
const upload=(local,remote)=>{
  if(!/^wp-content\/uploads\/gh-redesign\//.test(remote))throw new Error('refusing to touch '+remote);
  writeFileSync(join(here,'dist','.del.json'),JSON.stringify({path:remote,novamira_review:{attention:3,summary:'Removes one old redesign file inside wp-content/uploads/gh-redesign so the updated copy can replace it.',request_id:'rd26'}}));
  for(let attempt=1;;attempt++){
    run(['run','novamira/delete-file','--input',`"@${join(here,'dist','.del.json')}"`,'--yes','--json']);
    const out=run(['--json','upload',`"${local}"`,remote]);let j=null;try{j=JSON.parse(out)}catch{}
    if(j&&j.ok)return j.data.bytesTransferred;
    if(attempt>=4||(j&&j.error&&j.error.retryable===false))throw new Error('upload failed: '+(j?JSON.stringify(j):out).slice(0,400));
    console.log('  upload retry',attempt,remote);
  }
};// route map for previews: live path -> draft preview URL
const routeMap={};for(const p of pages)routeMap[p.route]=`/?page_id=${p.id}&preview=true`;
mkdirSync(join(here,'build'),{recursive:true});
writeFileSync(join(here,'build','route-map.json'),JSON.stringify(routeMap));

// shared files
for(const [loc,rem] of [['wordpress/build/arrow-right.svg','assets/graphics/arrow-right.svg'],['wordpress/build/redesign.css','css/redesign.css'],['wordpress/build/redesign.js','js/redesign.js'],['data/reviews.json','data/reviews.json']]){
  const n=upload(join(root,loc),`wp-content/uploads/gh-redesign/${rem}`);console.log('uploaded',rem,n,'bytes');
}
if(sharedOnly){console.log('shared files only; version',ver);process.exit(0)}

const loaderHtml=(page)=>{
  const cfg={uploads:UPLOADS,routes:routeMap,isHome:page.route==='/',route:page.route};
  const arrival=`(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.removeItem('gh-page-transition');return}var here=location.search?location.pathname+location.search:location.pathname.replace(/\\/?$/,'/'),raw=sessionStorage.getItem('gh-page-transition'),arriving=false;sessionStorage.removeItem('gh-page-transition');if(raw){var t=JSON.parse(raw);arriving=t.to===here&&Date.now()-t.t<10000}var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(nav&&nav.type==='back_forward')arriving=true;var home=window.GH_RD.isHome;if(arriving||home)document.documentElement.classList.add('pt-arriving');if(home&&!arriving)document.documentElement.classList.add('pt-home-intro')}catch(e){}})();`;
  return `<script>window.GH_RD=${JSON.stringify(cfg)};</script><script>${arrival}</script><link rel="stylesheet" href="${UPLOADS}/css/redesign.css?v=${ver}"><script src="${UPLOADS}/js/redesign.js?v=${ver}" defer></script>`;
};

const phpTpl=readFileSync(join(here,'php','apply-elementor.php'),'utf8');
const esc=s=>String(s??'').replace(/\\/g,'\\\\').replace(/'/g,"\\'");
mkdirSync(join(here,'dist','deploy'),{recursive:true});
const results=[];
for(const page of pages){
  if(only.length&&!only.includes(page.slug))continue;
  const src=join(here,'dist','elementor',page.slug+'.json');
  if(!existsSync(src)){console.log('no converted data for',page.slug);continue}
  const doc=JSON.parse(readFileSync(src,'utf8'));
  const loader={id:'ld'+page.id.toString(16).slice(-5),elType:'widget',widgetType:'html',settings:{html:loaderHtml(page),_css_classes:'rd-loader'},elements:[]};
  doc.data[0].elements[0].elements.unshift(loader);
  const local=join(here,'dist','deploy',page.slug+'.json');
  writeFileSync(local,JSON.stringify(doc));
  upload(local,`wp-content/uploads/gh-redesign/elementor/${page.slug}.json`);
  const code=phpTpl.replace('%ID%',String(page.id)).replace('%SLUG%',esc(page.slug)).replace('%TITLE%',esc(doc.title)).replace('%DESC%',esc(doc.description));
  const input={code,novamira_review:{attention:3,summary:`Writes the redesigned page content into the Draft "${page.title}". It only accepts gh-redesign drafts and leaves every published page untouched.`,request_id:'rd26'}};
  const inPath=join(here,'dist','.apply-input.json');writeFileSync(inPath,JSON.stringify(input));
  let j=null,out='';
  for(let attempt=1;attempt<=3;attempt++){
    out=run(['run','novamira/execute-php','--input',`"@${inPath}"`,'--yes','--json']);
    try{j=JSON.parse(out.replace(/^﻿/,''))}catch{j=null}
    if(j&&(j.data?.return_value||j.data?.novamira_confirmation))break;
    console.log('  write retry',attempt,page.slug);
  }
  if(!j){console.log(page.slug,'bad response',out.slice(0,500));results.push({slug:page.slug,error:out.slice(0,300)});continue}
  if(j.data?.novamira_confirmation){console.log(page.slug,'WAITING FOR APPROVAL',j.data.novamira_confirmation.request_id);results.push({slug:page.slug,waiting:j.data.novamira_confirmation.request_id});continue}
  const rv=j.data?.return_value;
  console.log(page.slug.padEnd(46),JSON.stringify(rv));
  results.push({slug:page.slug,result:rv});
}
writeFileSync(join(here,'dist','deploy-results.json'),JSON.stringify(results,null,1));
