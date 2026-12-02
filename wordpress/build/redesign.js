/* Glamorgan redesign script (WordPress drafts). Built from the mockup modules; see wordpress/build-js.mjs. */
(function(){
'use strict';

/* ---------- WordPress glue ---------- */
const pathKey=u=>u.search?u.pathname+u.search:u.pathname.replace(/\/?$/,'/');
const GH_RD=window.GH_RD||{uploads:'/wp-content/uploads/gh-redesign',routes:{},isHome:false};
const recentSlice=async()=>{const r=await fetch(GH_RD.uploads+'/data/reviews.json');if(!r.ok)throw new Error(String(r.status));const d=await r.json();return d.reviews.filter(x=>x.text!=='').slice(0,3)};
async function loadRecent(){return recentSlice()}

// Google rating summary and shared wording for the Home and Reviews pages.
// These two numbers are the values supplied for this site (not recalculated from the data file) and do not refresh automatically.
const GOOGLE={
  rating:'4.9',
  count:446,
  url:'https://maps.app.goo.gl/ZZVG2wFJjHFnGCEh7',
  businessName:'Glamorgan Heating & Cooling'
};
const SORT_NOTE='Reviews are shown in list order, not sorted by date or rating.';

// Summary block: text-only "Google" attribution (no logo asset is in the project) linking to the listing.
function summaryHTML(){
  return `<a class="rv-summary" href="${GOOGLE.url}" target="_blank" rel="noopener noreferrer">
    <span class="rv-summary-brand" aria-hidden="true">Google</span>
    <span class="rv-summary-score" aria-hidden="true">${GOOGLE.rating}</span>
    <span class="rv-summary-stars" aria-hidden="true">★★★★★</span>
    <span class="rv-summary-text"><strong>${GOOGLE.rating} out of 5 stars</strong><span>${GOOGLE.count} Google reviews</span></span>
    <span class="lp-visually-hidden"> View ${GOOGLE.businessName} on Google (opens in a new tab)</span>
  </a>`;
}

// Renders Google reviews from data/reviews.json (all) and data/reviews-recent.json (Home).
// Review text is inserted with textContent, so it appears exactly as imported (line breaks kept by CSS).

const PAGE_SIZE=12;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const reduceMotionR=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function reviewCard(r,{idPrefix='rv',index=0}={}){
  const card=el('article','rv-card');
  const head=el('header','rv-head');
  head.append(el('h3','rv-name',r.name));
  const rating=el('p','rv-rating');
  const visual=el('span','rv-stars');visual.setAttribute('aria-hidden','true');
  visual.append(el('span','rv-star-on','★'.repeat(r.rating)));
  if(r.rating<5)visual.append(el('span','rv-star-off','★'.repeat(5-r.rating)));
  rating.append(visual,el('span','lp-visually-hidden',`${r.rating} out of 5 stars`));
  head.append(rating);
  card.append(head);
  if(r.text){const body=el('div','rv-text',r.text);body.id=`${idPrefix}-text-${index}`;card.append(body)}
  else card.append(el('p','rv-empty','No written review.'));
  return card;
}

function stateBox(kind,message){
  const box=el('div',`rv-state rv-state-${kind}`);
  box.setAttribute('role',kind==='error'?'alert':'status');
  box.append(el('p','rv-state-msg',message));
  if(kind==='error'||kind==='empty'){
    const a=el('a','rv-state-link','View our reviews on Google');
    a.href=GOOGLE.url;a.target='_blank';a.rel='noopener noreferrer';
    a.append(el('span','lp-visually-hidden',' (opens in a new tab)'));
    box.append(a);
  }
  return box;
}

async function load(url){
  const res=await fetch(url,{cache:'default'});
  if(!res.ok)throw new Error(String(res.status));
  const data=await res.json();
  if(!data||!Array.isArray(data.reviews))throw new Error('bad data');
  return data.reviews;
}

/* ---------- Home: three reviews, long ones clamped with a toggle (full text stays in the page) ---------- */
async function setupHomeReviews(){
  const root=document.querySelector('[data-home-reviews]');
  if(!root)return;
  const list=root.querySelector('[data-home-reviews-list]');
  list.setAttribute('aria-busy','true');
  list.replaceChildren(stateBox('loading','Loading reviews…'));
  let reviews;
  try{reviews=await loadRecent()}
  catch{list.replaceChildren(stateBox('error','Reviews could not be loaded right now.'));list.removeAttribute('aria-busy');return}
  list.removeAttribute('aria-busy');
  if(!reviews.length){list.replaceChildren(stateBox('empty','There are no reviews to show yet.'));return}
  const cards=reviews.map((r,i)=>reviewCard(r,{idPrefix:'home-rv',index:i}));
  list.replaceChildren(...cards);
  const enhance=()=>cards.forEach(card=>{
    const body=card.querySelector('.rv-text');if(!body)return;
    let btn=card.querySelector('.rv-toggle');
    const expanded=body.classList.contains('is-open');
    if(!expanded){body.classList.add('is-clamped');}
    const overflows=body.scrollHeight>body.clientHeight+2;
    if(!expanded&&!overflows){body.classList.remove('is-clamped');btn?.remove();return}
    if(!btn){btn=el('button','rv-toggle','Read full review');btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',body.id);
      btn.addEventListener('click',()=>{const open=body.classList.toggle('is-open');body.classList.toggle('is-clamped',!open);btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Show less':'Read full review'});
      card.append(btn)}
  });
  enhance();
  let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(enhance,150)});
  document.fonts?.ready.then(enhance);
}

/* ---------- Reviews page: every review, 12 per page ---------- */
const range=(page,pages)=>{ // 1 … 4 5 6 … 38
  const set=new Set([1,pages,page-1,page,page+1]);const nums=[...set].filter(n=>n>=1&&n<=pages).sort((a,b)=>a-b);
  const out=[];nums.forEach((n,i)=>{if(i&&n-nums[i-1]>1)out.push('gap');out.push(n)});return out};

async function setupReviewsPage(){
  const root=document.querySelector('[data-reviews-app]');
  if(!root)return;
  const list=root.querySelector('[data-reviews-list]');
  const nav=root.querySelector('[data-reviews-nav]');
  const status=root.querySelector('[data-reviews-status]');
  root.setAttribute('aria-busy','true');
  list.replaceChildren(stateBox('loading','Loading reviews…'));
  let reviews;
  try{reviews=await load(GH_RD.uploads+'/data/reviews.json')}
  catch{list.replaceChildren(stateBox('error','Reviews could not be loaded right now.'));status.textContent='';root.removeAttribute('aria-busy');return}
  root.removeAttribute('aria-busy');
  if(!reviews.length){list.replaceChildren(stateBox('empty','There are no reviews to show yet.'));return}
  const pages=Math.ceil(reviews.length/PAGE_SIZE);
  const fromUrl=parseInt(new URLSearchParams(location.search).get('page'),10);
  let page=Number.isInteger(fromUrl)?Math.min(Math.max(fromUrl,1),pages):1;

  function buildNav(){
    nav.replaceChildren();
    const btn=(label,target,{aria,current=false,disabled=false,cls=''}={})=>{
      const b=el('button',`rv-page-btn ${cls}`.trim(),label);b.type='button';
      if(aria)b.setAttribute('aria-label',aria);
      if(current)b.setAttribute('aria-current','page');
      if(disabled)b.disabled=true;
      else b.addEventListener('click',()=>go(target));
      return b};
    const list=el('ul','rv-pages');
    const li=(child,cls='')=>{const i=el('li',cls);i.append(child);list.append(i)};
    li(btn('Previous',page-1,{disabled:page===1,aria:'Previous page',cls:'rv-prev'}),'rv-li-edge');
    li(el('span','rv-pageinfo',`Page ${page} of ${pages}`),'rv-li-info');
    range(page,pages).forEach(n=>{
      if(n==='gap')li(el('span','rv-gap','…'),'rv-li-num rv-li-gap');
      else li(btn(String(n),n,{current:n===page,aria:`Page ${n}`}),'rv-li-num');
    });
    li(btn('Next',page+1,{disabled:page===pages,aria:'Next page',cls:'rv-next'}),'rv-li-edge');
    nav.append(list);
  }
  function render(){
    const start=(page-1)*PAGE_SIZE;
    const slice=reviews.slice(start,start+PAGE_SIZE);
    list.replaceChildren(...slice.map((r,i)=>reviewCard(r,{idPrefix:'rv',index:start+i})));
    list.setAttribute('aria-label',`Reviews ${start+1} to ${start+slice.length}`);
    status.textContent=`Showing reviews ${start+1}–${start+slice.length} of ${reviews.length}`;
    buildNav();
    const url=page===1?location.pathname:`${location.pathname}?page=${page}`;
    history.replaceState(null,'',url);
  }
  function go(n,){
    page=Math.min(Math.max(n,1),pages);render();
    list.focus({preventScroll:true});
    list.scrollIntoView({block:'start',behavior:reduceMotionR()?'auto':'smooth'});
  }
  render();
}

// Branded curtain between pages.
// Exit: an internal link click raises the curtain from below, then the browser navigates.
// Arrival: the inline script in index.html paints a matching cover before first paint
// (html.pt-arriving); this module swaps it for the real curtain, waits for the hero,
// lifts the curtain upward and only then starts the navbar and hero animations.
const KEY='gh-page-transition';
const reduceMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOGO=GH_RD.uploads+'/assets/images/glamorgan-sailboat-logo-transparent-600.webp';
const COVER_MS=620,LIFT_MS=1050,START_ANIMATIONS_AT=420;

function makeCurtain(extra=''){
  const curtain=document.createElement('div');
  curtain.className=`intro-curtain pt-curtain ${extra}`.trim();
  curtain.setAttribute('aria-hidden','true');
  curtain.innerHTML=`<div class="intro-curtain-mark"><img src="${LOGO}" alt=""></div>`;
  return curtain;
}

function isTransitionLink(link,event){
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return false;
  if(link.hasAttribute('download')||link.closest('form'))return false;
  const target=link.getAttribute('target');
  if(target&&target!=='_self')return false;
  const raw=link.getAttribute('href');
  if(!raw||raw.startsWith('#')||/^(tel|mailto|sms|javascript):/i.test(raw))return false;
  let url;
  try{url=new URL(link.href,location.href)}catch{return false}
  if(url.origin!==location.origin)return false;
  if(/\.[a-z0-9]{2,5}$/i.test(url.pathname))return false; // files and downloads
  const here=pathKey(location),there=pathKey(url);
  if(here===there)return false; // same-page anchors and reloads of the current page
  return url;
}

// Lifts a curtain and calls onRevealing once the top of the page is about to clear.
function liftCurtain(curtain,onRevealing){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    curtain.classList.add('is-done');
    window.setTimeout(()=>onRevealing?.(),START_ANIMATIONS_AT);
    window.setTimeout(()=>curtain.remove(),LIFT_MS+80);
  }));
}

function waitForHero(root){
  const img=root.querySelector('.ip-hero-image img,.concept-a-photo img,.gh-hero img');
  const fonts=document.fonts?.ready||Promise.resolve();
  const image=img&&!img.complete?new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true})}):Promise.resolve();
  const cap=new Promise(resolve=>window.setTimeout(resolve,1400));
  return Promise.race([Promise.all([fonts,image]),cap]);
}

// Runs the arrival curtain. Returns true when it handled the page's intro.
function runArrival(root,{holdMs=380}={}){
  const html=document.documentElement;
  if(!html.classList.contains('pt-arriving')||html.classList.contains('pt-home-intro'))return false;
  if(reduceMotion()){html.classList.remove('pt-arriving');return false}
  const curtain=makeCurtain('is-instant');
  root.classList.add('intro-pending');
  document.body.classList.add('intro-lock');
  document.body.append(curtain);
  html.classList.remove('pt-arriving');
  const started=performance.now();
  waitForHero(root).then(()=>{
    const wait=Math.max(0,holdMs-(performance.now()-started));
    window.setTimeout(()=>liftCurtain(curtain,()=>{
      root.classList.remove('intro-pending');
      root.classList.add('intro-complete');
      document.body.classList.remove('intro-lock');
    }),wait);
  });
  return true;
}

function setupPageTransitions({onRestore}={}){
  let leaving=false;
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');
    if(!link)return;
    const url=isTransitionLink(link,event);
    if(!url)return;
    event.preventDefault();
    if(leaving)return; // ignore rapid repeat clicks while the curtain is closing
    if(reduceMotion()){location.assign(url.href);return}
    leaving=true;
    try{sessionStorage.setItem(KEY,JSON.stringify({to:pathKey(url),t:Date.now()}))}catch{}
    const curtain=makeCurtain('is-covering');
    document.body.append(curtain);
    requestAnimationFrame(()=>requestAnimationFrame(()=>curtain.classList.add('is-closed')));
    window.setTimeout(()=>location.assign(url.href),COVER_MS);
  });
  // Back/Forward from the page cache restores this page under the exit curtain: lift it.
  window.addEventListener('pageshow',event=>{
    if(!event.persisted)return;
    leaving=false;
    onRestore?.();
    document.querySelectorAll('.pt-curtain').forEach(curtain=>{
      if(reduceMotion()){curtain.remove();return}
      curtain.classList.remove('is-covering');
      curtain.classList.add('is-instant');
      liftCurtain(curtain);
    });
  });
}

// Toggles the compact state of the sticky header (see sticky-header.css).
// Hysteresis keeps it from flickering near the threshold; work is batched into one frame per scroll burst.
const COMPACT_AFTER=140,EXPAND_BEFORE=48;
function setupStickyHeader(){
  const header=document.querySelector('.gh-page .gh-header');
  if(!header)return;
  let compact=false,queued=false;
  const update=()=>{
    queued=false;
    const y=window.scrollY;
    const next=compact?y>EXPAND_BEFORE:y>COMPACT_AFTER;
    if(next!==compact){compact=next;header.classList.toggle('is-compact',compact)}
  };
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
  // A restored scroll position (refresh, Back) should start in the right state without animating.
  header.classList.add('hdr-instant');update();requestAnimationFrame(()=>requestAnimationFrame(()=>header.classList.remove('hdr-instant')));
}


(function boot(){
  const GH_RD=window.GH_RD||{uploads:'/wp-content/uploads/gh-redesign',routes:{},isHome:false};
  window.GH_RD=GH_RD;
  const pathKey=u=>u.search?u.pathname+u.search:u.pathname.replace(/\/?$/,'/');
  const root=document.querySelector('.gh-page');
  if(!root)return;
  document.body.classList.add('gh-rd-active');
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHome=root.classList.contains('direction-a');
  const isPreview=/[?&]preview=true/.test(location.search);

  // While previewing drafts, internal links go to the matching draft instead of the live page.
  const mapHref=a=>{const raw=a.getAttribute('href');if(!raw||raw[0]!=='/'||raw.startsWith('//'))return;const u=new URL(raw,location.origin);const key=u.pathname.replace(/\/?$/,'/');const hit=GH_RD.routes&&GH_RD.routes[key];if(hit){a.setAttribute('href',hit+(u.hash||''));a.setAttribute('data-gh-live',raw)}};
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
})();
