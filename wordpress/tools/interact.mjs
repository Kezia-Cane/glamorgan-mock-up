// Interaction and accessibility QA on the redesign drafts (signed-in preview browser).
// Checks per page: one h1 and no skipped heading levels, images have alt, internal links resolve to drafts in
// preview, keyboard reaches the header, the toggle widgets open/close (mouse + keyboard), mobile menu opens,
// traps focus and closes on Escape, the "More" menu opens, the home curtain clears, reviews render, the CRM iframe
// is present and sized, and reduced motion leaves every section visible.
// Usage: node wordpress/tools/interact.mjs [slug,slug|all]
import {launch,sleep} from './cdp.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const wp=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const pages=JSON.parse(readFileSync(join(wp,'pages.json'),'utf8'));
const arg=process.argv[2]||'all';
const sel=arg==='all'?pages:pages.filter(p=>arg.split(',').includes(p.slug));
const page=await launch({profile:join(wp,'dist','edge-wp-profile'),port:9400,keep:true});
const errors=[];await page.send('Network.enable');
page.on(m=>{if(m.method==='Runtime.exceptionThrown')errors.push((m.params.exceptionDetails.exception?.description||'').split('\n')[0].slice(0,150))});
const key=async(k,code)=>{await page.send('Input.dispatchKeyEvent',{type:'keyDown',key:k,code:code||k,windowsVirtualKeyCode:{Tab:9,Escape:27,Enter:13,' ':32}[k]});await page.send('Input.dispatchKeyEvent',{type:'keyUp',key:k,code:code||k,windowsVirtualKeyCode:{Tab:9,Escape:27,Enter:13,' ':32}[k]})};
const out=[];
for(const p of sel){
  const r={slug:p.slug,checks:{},notes:[]};errors.length=0;
  const url=`https://www.glamorgan-hvac.com/?page_id=${p.id}&preview=true`;
  // ---- desktop, motion allowed ----
  await page.reducedMotion(false);await page.viewport(1440,900);
  await page.goto(url,{settle:3500});
  const s=await page.eval(`(async()=>{
    const root=document.querySelector('.gh-page');const R={};
    const hs=[...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h=>!h.closest('[hidden],.mobile-menu'));
    R.h1=hs.filter(h=>h.tagName==='H1').length;
    let prev=1,skip=[];for(const h of hs){const l=+h.tagName[1];if(l>prev+1)skip.push(h.tagName+':'+h.textContent.trim().slice(0,30));prev=l}R.headingSkips=skip;
    R.imgNoAlt=[...root.querySelectorAll('img')].filter(i=>!i.hasAttribute('alt')).map(i=>i.src.split('/').pop());
    const live=[...root.querySelectorAll('a[href^="/"]')].filter(a=>!/[?&]preview=true/.test(a.getAttribute('href'))&&!a.closest('.rd-loader'));
    R.unmappedLinks=[...new Set(live.map(a=>a.getAttribute('href')))].slice(0,8);
    R.emptyLinks=[...root.querySelectorAll('a')].filter(a=>!(a.textContent.trim()||a.getAttribute('aria-label')||a.querySelector('img[alt]:not([alt=""])'))).length;
    R.curtain=!!document.querySelector('.intro-curtain');
    R.introPending=root.classList.contains('intro-pending');
    await new Promise(r=>setTimeout(r,2600));
    R.curtainAfter=!!document.querySelector('.intro-curtain');R.introPendingAfter=root.classList.contains('intro-pending');
    const tg=root.querySelector('.rd-details .elementor-tab-title');
    if(tg){const c=tg.parentElement.querySelector('.elementor-tab-content');const vis=()=>getComputedStyle(c).display!=='none'&&c.offsetHeight>0;R.toggleClosed=!vis();tg.click();await new Promise(r=>setTimeout(r,700));R.toggleOpens=vis();tg.click();await new Promise(r=>setTimeout(r,700));R.toggleCloses=!vis()}
    const more=document.querySelector('[data-more]');
    if(more){more.click();await new Promise(r=>setTimeout(r,300));const panel=document.querySelector('.gh-more-panel');R.moreOpens=more.getAttribute('aria-expanded')==='true'&&!!panel&&getComputedStyle(panel).visibility!=='hidden'&&panel.getBoundingClientRect().height>20;document.body.click()}
    const rl=root.querySelector('[data-home-reviews-list],[data-reviews-list]');if(rl){await new Promise(r=>setTimeout(r,1500));R.reviewsRendered=rl.children.length}
    const fr=root.querySelector('.crm-form iframe');if(fr){R.crmIframe=Math.round(fr.getBoundingClientRect().height)+'x'+Math.round(fr.getBoundingClientRect().width);R.crmScript=!!document.querySelector('script[src*="form_embed.js"]')}
    return R})()`);
  Object.assign(r.checks,s);
  // keyboard: first tabs reach skip link and the header links
  await page.eval('document.activeElement&&document.activeElement.blur(),window.scrollTo(0,0),1');
  const tabs=[];for(let i=0;i<6;i++){await key('Tab');tabs.push(await page.eval(`(()=>{const a=document.activeElement;return a?(a.tagName+':'+(a.textContent||a.getAttribute('aria-label')||'').trim().slice(0,22)):'none'})()`))}
  r.checks.firstTabs=tabs;
  // keyboard toggle
  if(s.toggleOpens!==undefined){
    const k=await page.eval(`(()=>{const t=document.querySelector('.gh-page .rd-details .elementor-tab-title');t.scrollIntoView({block:'center'});const f=t.querySelector('a,[tabindex]')||t;f.focus();return document.activeElement===f})()`);
    if(k){await key('Enter');await sleep(700);r.checks.toggleKeyboard=await page.eval(`(()=>{const t=document.querySelector('.gh-page .rd-details .elementor-tab-title');const c=t.parentElement.querySelector('.elementor-tab-content');return getComputedStyle(c).display!=='none'&&c.offsetHeight>0})()`)}else r.checks.toggleKeyboard='not focusable';
  }
  // ---- mobile menu ----
  await page.viewport(390,800);await page.goto(url,{settle:3000});
  const m1=await page.eval(`(async()=>{const b=document.querySelector('[data-menu]');if(!b)return {menu:'no button'};const vis=getComputedStyle(b).display!=='none'&&b.offsetWidth>0;b.click();await new Promise(r=>setTimeout(r,600));const m=document.querySelector('.mobile-menu');const box=m.getBoundingClientRect();return {menuButtonVisible:vis,menuOpen:m.classList.contains('open')&&box.right>0&&box.left<innerWidth,menuFocus:m.contains(document.activeElement)}})()`);
  Object.assign(r.checks,m1);
  if(m1.menuOpen){for(let i=0;i<40;i++)await key('Tab');r.checks.menuFocusTrapped=await page.eval(`document.querySelector('.mobile-menu').contains(document.activeElement)`);await key('Escape');await sleep(500);r.checks.menuClosesOnEsc=await page.eval(`!document.querySelector('.mobile-menu').classList.contains('open')`)}
  // ---- reduced motion: everything visible ----
  await page.reducedMotion(true);await page.viewport(1440,900);await page.goto(url,{settle:2500});
  r.checks.hiddenWithReducedMotion=await page.eval(`(()=>{const root=document.querySelector('.gh-page');return [...root.querySelectorAll('h1,h2,h3,p,img')].filter(e=>{if(e.closest('[hidden],.mobile-menu,.gh-more-panel,.elementor-tab-content,.rd-loader,[aria-hidden=true]'))return false;let n=e;while(n&&n!==root){const cs=getComputedStyle(n);if(+cs.opacity<0.05||cs.visibility==='hidden')return true;n=n.parentElement}return false}).map(e=>e.tagName+':'+(e.textContent||e.alt||'').trim().slice(0,30)).slice(0,6)})()`);
  r.checks.jsErrors=[...new Set(errors)];
  out.push(r);
  const c=r.checks,bad=[];
  if(c.h1!==1)bad.push('h1='+c.h1);if(c.headingSkips.length)bad.push('skips:'+c.headingSkips.join('/'));if(c.imgNoAlt.length)bad.push('noalt:'+c.imgNoAlt.join('/'));
  if(c.unmappedLinks.length)bad.push('unmapped:'+c.unmappedLinks.join(' '));if(c.emptyLinks)bad.push('emptyLinks='+c.emptyLinks);
  if(c.curtainAfter||c.introPendingAfter)bad.push('curtain stuck');
  if(c.toggleOpens!==undefined&&!(c.toggleClosed&&c.toggleOpens&&c.toggleCloses&&c.toggleKeyboard===true))bad.push('toggle '+[c.toggleClosed,c.toggleOpens,c.toggleCloses,c.toggleKeyboard].join('/'));
  if(c.moreOpens===false)bad.push('more menu');if(c.reviewsRendered===0)bad.push('reviews empty');
  if(c.crmIframe&&!c.crmScript)bad.push('crm script missing');
  if(!(c.menuButtonVisible&&c.menuOpen&&c.menuFocus&&c.menuFocusTrapped&&c.menuClosesOnEsc))bad.push('menu '+[c.menuButtonVisible,c.menuOpen,c.menuFocus,c.menuFocusTrapped,c.menuClosesOnEsc].join('/'));
  if(c.hiddenWithReducedMotion.length)bad.push('hidden:'+c.hiddenWithReducedMotion.join('/'));
  if(c.jsErrors.length)bad.push('js:'+c.jsErrors.join(' | '));
  console.log(p.slug.padEnd(44),bad.length?'ISSUES '+bad.join(' ; '):'ok',c.reviewsRendered!==undefined?'reviews='+c.reviewsRendered:'',c.crmIframe?'crm='+c.crmIframe:'','tabs:',c.firstTabs.slice(0,3).join(' > '));
}
writeFileSync(join(wp,'dist','interact-report.json'),JSON.stringify(out,null,1));
await page.close();process.exit(0);
