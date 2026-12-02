// Builds wordpress/build/redesign.css from the mockup's own stylesheets (cascade order preserved) plus wordpress/css/compat.css.
//  - asset URLs point at wp-content/uploads/gh-redesign
//  - child combinators (>) are adapted for Elementor's extra wrapper elements
// The CSS only loads on redesign drafts (each draft links it from its first widget), so it never touches the live site.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {fixStructure,spec,weight} from './css-structure.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const files=['styles.css','home.css','directions.css','inner-pages.css','brand-surfaces.css','brand-artwork.css','sticky-header.css','site-pages.css','reviews.css','site-ending.css','page-transition.css'];
const UPLOADS='/wp-content/uploads/gh-redesign';
// Drop rules for the retired comparison layouts and legacy markup the redesign no longer renders.
const LEGACY=/\.(concept-b|concept-c|direction-b|direction-c|direction-picker|review-carousel|story-grid|page-hero|header-actions|footer-grid|hero-content|pathway-grid|mobile-actions|area-layout|content-grid|blog-card|utility-right|footer-brand)\b/;

// children of a section live inside Elementor's container > column > widget-wrap wrappers
const WRAP='>:where(.elementor-container)>:where(.elementor-column)>:where(.elementor-widget-wrap)>';
function adaptSelector(sel){
  // split on '>' outside brackets/parens
  const parts=[];let cur='',depth=0;
  for(const ch of sel){if('([' .includes(ch))depth++;if(')]'.includes(ch))depth--;if(ch==='>'&&depth===0){parts.push(cur);cur=''}else cur+=ch}
  parts.push(cur);
  if(parts.length===1)return [sel];
  // returns one or more selectors (a child can be a section, or a text-only element inside a widget)
  let outs=[parts[0]];
  for(let i=1;i<parts.length;i++){
    const right=parts[i].trim();
    if(/^(p|a|span|button|img|article|details|li|ul|ol|dl|dt|dd|figure|figcaption|blockquote|strong|b|em|i|small|code|time|label|input|select|textarea|h[1-6]|svg)\b/.test(right)){
      // "x>a:last-child" means the last element in the group: the Text Editor wrapper is that last child
      const m=right.match(/^a(:last-child|:first-child)(.*)$/);
      outs=outs.map(o=>m?o.trimEnd()+'>*'+m[1]+' a'+m[2]:o.trimEnd()+' '+right);
      continue;
    }
    let fcEnd=0,d=0;
    for(;fcEnd<right.length;fcEnd++){const ch=right[fcEnd];if(ch==='('||ch==='[')d++;else if(ch===')'||ch===']')d--;else if(d===0&&/\s/.test(ch))break}
    const fc=right.slice(0,fcEnd),rem=right.slice(fcEnd);
    const next=[];
    for(const o of outs){
      // a generic child (div, *, :nth-child...) is a section here: a widget wrapper is not the mockup's child element
      // (its leaf is matched by the next form), and :where() keeps the weight unchanged
      const NOT_W=':where(:not(.elementor-widget))';
      const sectionFc=/^(div\b|\*)/.test(fc)?fc.replace(/^(div\b|\*)/,'*'+NOT_W):/^:(?!:)/.test(fc)?'*'+NOT_W+fc:fc;
      next.push(o.trimEnd()+WRAP+sectionFc+rem);
      if(/^(div\b|[.#\[*:])/.test(fc)){
        // same weight as the section form: the wrapper parts sit in :where(), a moved :nth-child() is re-weighted
        const STR=/:(first-child|last-child|only-child|nth-child\([^)]*\)|nth-last-child\([^)]*\)|first-of-type|last-of-type|nth-of-type\([^)]*\))/g;
        const st=(fc.match(STR)||[]);let fcNo=fc.replace(STR,'');
        const pm=fcNo.match(/::?(before|after|placeholder|marker|selection|-webkit-[\w-]+)$/);const pe=pm?pm[0]:'';if(pe)fcNo=fcNo.slice(0,-pe.length);
        next.push(o.trimEnd()+WRAP+`:where(.elementor-element${st.join('')})>:where(.elementor-widget-container)>`+(fcNo||'*')+':not(.rd-none)'.repeat(st.length)+pe+rem);
      }
    }
    outs=next;
  }
  return outs;
}

// split a selector list on top-level commas only (keeps :is(a,b) / :where(a,b) intact)
function splitList(p){const out=[];let cur='',d=0;for(const ch of p){if(ch==='('||ch==='[')d++;else if(ch===')'||ch===']')d--;if(ch===','&&d===0){out.push(cur);cur=''}else cur+=ch}out.push(cur);return out}
// Raise every mockup selector by one id (matched through :root, so nothing extra is required in the markup).
// The mockup keeps its own internal cascade and wins over Elementor, kit and theme rules on the drafts.
const B=':is(:root,#gh-rd)';
// <details>/<summary> become Elementor Toggle widgets (class rd-details on the widget): map the selectors across
function mapDetails(s){
  // (each replacement keeps the weight of the original type selector: wrapper parts sit in :where())
  return s.replace(/(?<![-.\w])details\[open\]/g,':where(.rd-details:has(.elementor-tab-title.elementor-active)):not(.rd-none):not(rd-none)')
    .replace(/(?<![-.\w])details\s*>\s*p\b/g,':where(.rd-details) :where(.elementor-tab-content) p:not(rd-none)')
    .replace(/(?<![-.\w])summary(?![-\w])/g,':where(.elementor-tab-title):not(rd-none)')
    .replace(/(?<![-.\w])details(?![-\w])/g,':where(.rd-details):not(rd-none)')
    // a card that was a whole <a> is now a section (.rd-linked) with a covering link (.rd-cover)
    .replace(/(?<![-.\w#:\[(])a(?=$|[\s:>.\[+~),])/g,':where(a:not(.rd-cover),.rd-linked):not(rd-none)')
    // elements that had to become sections (convert.mjs marks them rd-t-<tag>) still match their type selectors
    .replace(/(?<![-.\w#:\[(])(li|ul|ol|dl|figure|span|p)(?=$|[\s:>.\[+~),])/g,':where($1,.rd-t-$1):not(rd-none)');
}
function boost(s){
  if(/^html(?![-\w])/.test(s))return s.replace(/^html/,'html'+B);
  if(/^:root(?![-\w])/.test(s))return s.replace(/^:root/,':root'+B);
  if(/^@/.test(s))return s;
  return B+' '+s;
}
function transform(css){
  let i=0,out='';
  const n=css.length;
  const readBlock=()=>{ // returns content between matching braces starting at css[i]==='{'
    let depth=0,start=i;
    for(;i<n;i++){if(css[i]==='{')depth++;else if(css[i]==='}'){depth--;if(depth===0){i++;return css.slice(start+1,i-1)}}}
    return css.slice(start+1)};
  while(i<n){
    const open=css.indexOf('{',i);
    if(open<0){out+=css.slice(i);break}
    const prelude=css.slice(i,open);
    i=open;
    const body=readBlock();
    const p=prelude.trim();
    if(p.startsWith('@media')||p.startsWith('@supports')){out+=prelude+'{'+transform(body)+'}';continue}
    if(p.startsWith('@')){out+=prelude+'{'+body+'}';continue}
    const sels=splitList(p).map(s=>s.trim()).filter(Boolean);
    const kept=sels.filter(s=>!LEGACY.test(s)).flatMap(adaptSelector).map(mapDetails).map(fixStructure).map(boost);
    if(!kept.length)continue;
    out+=kept.join(',')+'{'+body+'}';
  }
  return out;
}

let css='/* Glamorgan redesign (WordPress drafts). Built from the approved mockup; see wordpress/build-css.mjs. */\n';
for(const f of files){
  let c=readFileSync(join(root,f),'utf8').replace(/\r\n/g,'\n');
  c=c.replace(/\/\*[\s\S]*?\*\//g,'');
  c=c.replace(/url\((['"]?)\/assets\//g,`url($1${UPLOADS}/assets/`);
  css+=`\n/* ===== ${f} ===== */\n`+transform(c);
}
const compat=join(root,'wordpress','css','compat.css');
if(existsSync(compat))css+='\n/* ===== wordpress/css/compat.css ===== */\n'+readFileSync(compat,'utf8').replace(/^﻿/,'').replace(/url\((['"]?)\/assets\//g,`url($1${UPLOADS}/assets/`);
mkdirSync(join(root,'wordpress','build'),{recursive:true});
writeFileSync(join(root,'wordpress','build','redesign.css'),css);
console.log('redesign.css',(css.length/1024).toFixed(0)+' KB');
