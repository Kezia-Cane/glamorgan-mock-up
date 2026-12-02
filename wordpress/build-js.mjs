// Builds wordpress/build/redesign.js from the mockup's own modules (so behavior stays identical) plus a small WordPress glue layer.
// Output is one classic script; it only loads on redesign drafts and does nothing unless a .gh-page element is present.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>readFileSync(join(root,f),'utf8').replace(/\r\n/g,'\n');
const strip=src=>src.replace(/^import .*;\s*$/gm,'').replace(/^export (async )?function /gm,'$1function ').replace(/^export const /gm,'const ').replace(/^export \{[^}]*\};?\s*$/gm,'');

let config=strip(read('reviews-config.js'));
let reviews=strip(read('reviews.js'));
reviews=reviews.replace("load('/data/reviews-recent.json')","loadRecent()").replace("load('/data/reviews.json')","load(GH_RD.uploads+'/data/reviews.json')");
reviews=reviews.replace(/reduceMotion/g,'reduceMotionR');
let transition=strip(read('page-transition.js'));
transition=transition
  .replace("const LOGO='/assets/images/glamorgan-sailboat-logo-transparent-600.webp';","const LOGO=GH_RD.uploads+'/assets/images/glamorgan-sailboat-logo-transparent-600.webp';")
  .replace("const here=location.pathname.replace(/\\/?$/,'/'),there=url.pathname.replace(/\\/?$/,'/');","const here=pathKey(location),there=pathKey(url);")
  .replace("sessionStorage.setItem(KEY,JSON.stringify({to:url.pathname.replace(/\\/?$/,'/'),t:Date.now()}))","sessionStorage.setItem(KEY,JSON.stringify({to:pathKey(url),t:Date.now()}))");
if(!transition.includes('pathKey(url)'))throw new Error('page-transition.js patch did not apply');
let sticky=strip(read('sticky-header.js'));

const glue=`
/* ---------- WordPress glue ---------- */
const pathKey=u=>u.search?u.pathname+u.search:u.pathname.replace(/\\/?$/,'/');
const GH_RD=window.GH_RD||{uploads:'/wp-content/uploads/gh-redesign',routes:{},isHome:false};
const recentSlice=async()=>{const r=await fetch(GH_RD.uploads+'/data/reviews.json');if(!r.ok)throw new Error(String(r.status));const d=await r.json();return d.reviews.filter(x=>x.text!=='').slice(0,3)};
async function loadRecent(){return recentSlice()}
`;
const boot=`
(function(){
  const GH_RD=window.GH_RD||{uploads:'/wp-content/uploads/gh-redesign',routes:{},isHome:false};
  window.GH_RD=GH_RD;
  const pathKey=u=>u.search?u.pathname+u.search:u.pathname.replace(/\\/?$/,'/');
  const root=document.querySelector('.gh-page');
  if(!root)return;
  document.body.classList.add('gh-rd-active');
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHome=root.classList.contains('direction-a');
  const isPreview=/[?&]preview=true/.test(location.search);

  // While previewing drafts, internal links go to the matching draft instead of the live page.
  const mapHref=a=>{const raw=a.getAttribute('href');if(!raw||raw[0]!=='/'||raw.startsWith('//'))return;const u=new URL(raw,location.origin);const key=u.pathname.replace(/\\/?$/,'/');const hit=GH_RD.routes&&GH_RD.routes[key];if(hit){a.setAttribute('href',hit+(u.hash||''));a.setAttribute('data-gh-live',raw)}};
  if(isPreview)document.querySelectorAll('a[href^="/"]').forEach(mapHref);

  // ----- mobile menu -----
  const menu=document.querySelector('.mobile-menu'),scrim=document.querySelector('.drawer-scrim');
  if(menu){
    menu.inert=true;let opener;
    const setMenu=open=>{const was=menu.classList.contains('open');menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',String(!open));menu.inert=!open;if(scrim)scrim.hidden=!open;document.body.classList.toggle('menu-open',open);document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(open)));if(open)menu.querySelector('button')?.focus();else if(was)opener?.focus()};
    document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',e=>{if(!menu.classList.contains('open'))opener=e.currentTarget;setMenu(!menu.classList.contains('open'))}));
    document.querySelectorAll('[data-close-menu]').forEach(b=>b.addEventListener('click',()=>setMenu(false)));
    document.addEventListener('keydown',e=>{if(!menu.classList.contains('open'))return;if(e.key==='Escape'){setMenu(false);return}if(e.key!=='Tab')return;const f=[...menu.querySelectorAll('a,button:not([disabled])')];const first=f[0],last=f.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}else if(!menu.contains(document.activeElement)){e.preventDefault();first.focus()}});
    window.__ghSetMenu=setMenu;
  }
  // ----- "More" dropdown -----
  const more=document.querySelector('[data-more]');
  more?.addEventListener('click',()=>more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded')!=='true')));
  document.addEventListener('click',e=>{if(!e.target.closest('.gh-more'))more?.setAttribute('aria-expanded','false')});

  // ----- header, transitions -----
  setupStickyHeader();
  setupPageTransitions({onRestore:()=>{if(window.__ghSetMenu)window.__ghSetMenu(false)}});
  const arrived=runArrival(root);

  // ----- home intro curtain (direct load only) -----
  if(isHome&&!arrived){
    const curtain=document.createElement('div');curtain.className='intro-curtain';curtain.setAttribute('aria-hidden','true');
    curtain.innerHTML='<div class="intro-curtain-mark"><img src="'+GH_RD.uploads+'/assets/images/glamorgan-sailboat-logo-transparent-600.webp" alt=""></div>';
    root.classList.add('intro-pending');document.body.classList.add('intro-lock');document.body.append(curtain);
    const reveal=()=>{root.classList.remove('intro-pending');root.classList.add('intro-complete');document.body.classList.remove('intro-lock')};
    const finish=quick=>{curtain.classList.add('is-done');if(quick)reveal();else setTimeout(reveal,420);setTimeout(()=>curtain.remove(),1100)};
    if(reduced())finish(true);else setTimeout(()=>finish(false),1500);
  }
  document.documentElement.classList.remove('pt-arriving','pt-home-intro');

  // ----- scroll reveal -----
  (function(){
    if(reduced()||!('IntersectionObserver' in window))return;
    const sel=isHome
      ?'.gh-services .gh-section-intro,.gh-service-row,.gh-about-photo,.gh-about-copy,.gh-work-heading,.gh-work-grid figure,.gh-process li,.gh-team-feature figure,.gh-team-feature-copy,.gh-reviews-layout>*,.gh-areas-layout>*,.concept-consult-grid>*,.gh-final-layout>*'
      :'.ip-feature-grid>*,.ip-story-grid>*,.ip-story-photo,.ip-related .ip-section-heading,.ip-related-grid a,.ip-editorial .ip-section-heading,.ip-article-grid article,.rd-details,.ip-contact-grid>*,.ip-closing-grid>*';
    // Elementor wraps a section's children (container > column > widget-wrap) and turns cards/list items into sections
    const W='>.elementor-container>.elementor-column>.elementor-widget-wrap>*';
    const wpSel=sel.split(',').map(x=>x.trim()).flatMap(x=>x.endsWith('>*')?[x.slice(0,-2)+W]:x.endsWith(' a')?[x,x.slice(0,-2)+' .rd-linked']:x.endsWith(' li')?[x,x.slice(0,-3)+' .rd-t-li']:x.endsWith(' figure')?[x,x.slice(0,-7)+' .rd-t-figure']:[x]).join(',');
    const targets=[...root.querySelectorAll(wpSel)].filter(el=>getComputedStyle(el).display!=='contents');if(!targets.length)return;
    targets.forEach((el,i)=>{el.classList.add('scroll-reveal-child');el.style.setProperty('--reveal-delay',(i%3)*65+'ms')});
    root.classList.add('reveal-enabled');
    const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target)}}),{threshold:.08,rootMargin:'0px 0px -4%'});
    targets.forEach(el=>io.observe(el));
  })();

  // ----- reviews (Home section and Reviews page) -----
  setupHomeReviews();
  setupReviewsPage();

  // ----- CRM form: the vendor script sizes the iframe (same script and rule as the mockup's loadCrmFormScript) -----
  if(root.querySelector('.crm-form iframe')&&!document.querySelector('script[src="https://link.msgsndr.com/js/form_embed.js"]')){const s=document.createElement('script');s.src='https://link.msgsndr.com/js/form_embed.js';s.async=true;document.body.append(s)}
})();
`;
const iife=`/* Glamorgan redesign script (WordPress drafts). Built from the mockup modules; see wordpress/build-js.mjs. */\n(function(){\n'use strict';\n${glue}\n${config}\n${reviews}\n${transition}\n${sticky}\n})();\n`;
// boot needs the module functions, so it lives inside the same closure
const full=iife.replace(/\}\)\(\);\n$/,boot.replace(/^\n\(function\(\)\{/,'\n(function boot(){')+'})();\n');
mkdirSync(join(root,'wordpress','build'),{recursive:true});
writeFileSync(join(root,'wordpress','build','redesign.js'),full);
console.log('redesign.js',(full.length/1024).toFixed(0)+' KB');
