// Renders Google reviews from data/reviews.json (all) and data/reviews-recent.json (Home).
// Review text is inserted with textContent, so it appears exactly as imported (line breaks kept by CSS).
import {GOOGLE} from './reviews-config.js';
const PAGE_SIZE=12;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const reduceMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
export async function setupHomeReviews(){
  const root=document.querySelector('[data-home-reviews]');
  if(!root)return;
  const list=root.querySelector('[data-home-reviews-list]');
  list.setAttribute('aria-busy','true');
  list.replaceChildren(stateBox('loading','Loading reviews…'));
  let reviews;
  try{reviews=await load('/data/reviews-recent.json')}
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

export async function setupReviewsPage(){
  const root=document.querySelector('[data-reviews-app]');
  if(!root)return;
  const list=root.querySelector('[data-reviews-list]');
  const nav=root.querySelector('[data-reviews-nav]');
  const status=root.querySelector('[data-reviews-status]');
  root.setAttribute('aria-busy','true');
  list.replaceChildren(stateBox('loading','Loading reviews…'));
  let reviews;
  try{reviews=await load('/data/reviews.json')}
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
    list.scrollIntoView({block:'start',behavior:reduceMotion()?'auto':'smooth'});
  }
  render();
}
