// Branded curtain between pages.
// Exit: an internal link click raises the curtain from below, then the browser navigates.
// Arrival: the inline script in index.html paints a matching cover before first paint
// (html.pt-arriving); this module swaps it for the real curtain, waits for the hero,
// lifts the curtain upward and only then starts the navbar and hero animations.
const KEY='gh-page-transition';
const reduceMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOGO='/assets/images/glamorgan-sailboat-logo-transparent-600.webp';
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
  const here=location.pathname.replace(/\/?$/,'/'),there=url.pathname.replace(/\/?$/,'/');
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
export function runArrival(root,{holdMs=380}={}){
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

export function setupPageTransitions({onRestore}={}){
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
    try{sessionStorage.setItem(KEY,JSON.stringify({to:url.pathname.replace(/\/?$/,'/'),t:Date.now()}))}catch{}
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
