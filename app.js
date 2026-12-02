import {renderHome,renderHomeHeader,renderHomeFooter,setupHome} from './home.js';
import {setupHomeReviews,setupReviewsPage} from './reviews.js';
import {renderDirection} from './directions.js';
import {renderInnerPage} from './inner-pages.js';
import {runArrival,setupPageTransitions} from './page-transition.js';
import {companyPage,companySEO,renderCompanyPage} from './company-pages.js';
import {setupStickyHeader} from './sticky-header.js';
import {loadCrmFormScript} from './crm-form.js';
const data=await fetch('/site-data.json').then(r=>r.json());
const A='/assets/images/';
const mapsUrl='https://www.google.com/maps/place/Glamorgan+Heating+%26+Cooling/@42.907854,-73.696244,6480m/data=!3m1!1e3!4m6!3m5!1s0x69142c6eef7295b1:0x16397bf6e3ee58f1!8m2!3d42.9078539!4d-73.6962438!16s%2Fg%2F11t772_vtl';
const socialLinks='<a href="https://www.facebook.com/GlamorganHeatingCoolingAndPlumbing/" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.instagram.com/glamorganhvac/" target="_blank" rel="noopener noreferrer">Instagram</a>';
const routes={home:'/',ac:'/ac-services/',heating:'/heating-services/',air:'/indoor-air-quality-services-in-clifton-park/',ductless:'/ductless-services/',plumbing:'/plumbing-services/',other:'/other-hvac-services-in-clifton-park/',promotions:'/hvac-promotions-in-clifton-park/',blog:'/hvac-blog/',reviews:'/reviews/',areas:'/service-areas/',contact:'/contact-us/'};
const services=[
 {name:'Air Conditioning',path:routes.ac,icon:'ac',text:'Repairs, installation, and maintenance for dependable home cooling.',photo:'homepage-nick-ac-visit.webp'},
 {name:'Heating',path:routes.heating,icon:'heat',text:'Furnaces, boilers, heat pumps, and trusted heating support.',photo:'homepage-tylor-heating-diagnostics.webp'},
 {name:'Indoor Air Quality',path:routes.air,icon:'air',text:'Filtration and clean air solutions for a more comfortable home.',photo:'tylor-air-filter.webp'},
 {name:'Ductless',path:routes.ductless,icon:'ductless',text:'Flexible mini-split comfort for rooms throughout the home.',photo:'tylor-air-filter.webp'},
 {name:'Plumbing',path:routes.plumbing,icon:'plumbing',text:'Practical help for pipes, fixtures, and water heaters.',photo:'homepage-mike-plumbing-repair.webp'},
 {name:'Other Services',path:routes.other,icon:'tool',text:'Additional HVAC services and expert guidance from one local team.',photo:'homepage-tylor-heating-diagnostics.webp'}
];
const icons={
 ac:'<rect x="5" y="7" width="22" height="18" rx="2"/><path d="M9 12h14M9 16h14M10 21h2m3 0h2m3 0h2"/>',
 heat:'<path d="M16 3c4 5 2 8 0 10 4-1 6-4 6-6 5 6 5 14-1 19-3 3-7 4-11 2C2 24 6 15 10 11c0 4 1 6 3 7-1-5 0-10 3-15Z"/>',
 air:'<path d="M3 11h17c3 0 4-2 3-4-1-2-5-2-6 1M3 16h23c3 0 4 2 3 4-1 2-5 2-6-1M3 21h13c3 0 4 2 3 4-1 2-5 2-6-1"/>',
 ductless:'<rect x="3" y="8" width="26" height="13" rx="3"/><path d="M7 15h18M9 24c0 2-1 3-2 4m9-4c0 2-1 3-2 4m9-4c0 2-1 3-2 4"/>',
 plumbing:'<path d="M5 5h17v6H5zM13 11v7m-6 0h12v5H7zM13 23v5M22 8h5v12m0 0c0 3-2 5-5 5"/>',
 tool:'<path d="M27 7a8 8 0 0 1-10 10L8 26a3 3 0 0 1-4-4l9-9A8 8 0 0 1 23 3l-5 5 4 4 5-5Z"/>'
};
const icon=name=>`<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav=[['AC',routes.ac],['Heating',routes.heating],['Indoor Air Quality',routes.air],['Ductless',routes.ductless],['Plumbing',routes.plumbing],['Other Services',routes.other],['Promotions',routes.promotions],['Blog',routes.blog]];
const siteOrigin='https://glamorgan-mock-up.vercel.app';
const seoDescriptions={
 '/':'24/7 heating, air conditioning, plumbing, ductless, and indoor air quality service for homes across New York’s Capital Region.',
 '/ac-services/':'Air conditioning repair, installation, and maintenance from Glamorgan Heating & Cooling, serving Mechanicville and New York’s Capital Region.',
 '/heating-services/':'Heating repair, installation, maintenance, furnaces, boilers, and heat pumps from Glamorgan Heating & Cooling in New York’s Capital Region.',
 '/indoor-air-quality-services-in-clifton-park/':'Indoor air quality solutions including filtration, air purification, UV treatment, and humidity support for Capital Region homes.',
 '/ductless-services/':'Ductless mini-split installation, repair, and maintenance for rooms, additions, and homes across New York’s Capital Region.',
 '/plumbing-services/':'Residential plumbing repair, fixtures, pipe service, and water heater help from Glamorgan Heating & Cooling in Mechanicville, NY.',
 '/other-hvac-services-in-clifton-park/':'Whole-home HVAC guidance and comfort upgrades from Glamorgan Heating & Cooling for homeowners across the Capital Region.',
 '/hvac-promotions-in-clifton-park/':'Explore year-round HVAC service, equipment, and financing information from Glamorgan Heating & Cooling.',
 '/hvac-blog/':'Practical heating, cooling, plumbing, ductless, and indoor air quality guidance from the Glamorgan Heating & Cooling team.',
 '/reviews/':'Read customer stories from homeowners who trusted Glamorgan Heating & Cooling across New York’s Capital Region.',
 '/service-areas/':'See the Capital Region communities served by Glamorgan Heating & Cooling for heating, cooling, plumbing, and indoor air quality.',
 '/contact-us/':'Contact Glamorgan Heating & Cooling for 24/7 heating, cooling, plumbing, ductless, and indoor air quality service in Mechanicville, NY.'
};
const seoImages={
 '/':'homepage-crew-mike-nick-tylor-christian.webp',
 '/ac-services/':'homepage-nick-ac-visit.webp',
 '/heating-services/':'homepage-tylor-heating-diagnostics.webp',
 '/indoor-air-quality-services-in-clifton-park/':'tylor-air-filter.webp',
 '/ductless-services/':'christian-ductless-service.webp',
 '/plumbing-services/':'homepage-mike-plumbing-repair.webp',
 '/other-hvac-services-in-clifton-park/':'homepage-nick-ac-visit.webp',
 '/hvac-promotions-in-clifton-park/':'homepage-nick-ac-visit.webp',
 '/hvac-blog/':'homepage-christian-consultation.webp',
 '/reviews/':'homepage-crew-studio-mike-nick-tylor-christian.webp',
 '/service-areas/':'service-map-branded.webp',
 '/contact-us/':'homepage-christian-consultation.webp'
};
const seoTitles={
 '/':'Glamorgan Heating & Cooling | HVAC, Plumbing & 24/7 Service',
 '/ac-services/':'Air Conditioning Repair & Installation | Glamorgan Heating & Cooling',
 '/heating-services/':'Heating Repair & Installation | Glamorgan Heating & Cooling',
 '/indoor-air-quality-services-in-clifton-park/':'Indoor Air Quality Services | Glamorgan Heating & Cooling',
 '/ductless-services/':'Ductless Mini-Split Services | Glamorgan Heating & Cooling',
 '/plumbing-services/':'Plumbing Services | Glamorgan Heating & Cooling',
 '/other-hvac-services-in-clifton-park/':'Other HVAC Services | Glamorgan Heating & Cooling',
 '/hvac-promotions-in-clifton-park/':'HVAC Options & Promotions | Glamorgan Heating & Cooling',
 '/hvac-blog/':'HVAC & Home Comfort Blog | Glamorgan Heating & Cooling',
 '/reviews/':'Customer Reviews | Glamorgan Heating & Cooling',
 '/service-areas/':'Service Areas | Glamorgan Heating & Cooling',
 '/contact-us/':'Contact Glamorgan Heating & Cooling | Request Service'
};
function upsertMeta(attribute,name,content){let el=document.head.querySelector(`meta[${attribute}="${name}"]`);if(!el){el=document.createElement('meta');el.setAttribute(attribute,name);document.head.append(el)}el.setAttribute('content',content)}
function upsertLink(rel,href){let el=document.head.querySelector(`link[rel="${rel}"]`);if(!el){el=document.createElement('link');el.rel=rel;document.head.append(el)}el.href=href}
function setSEO(currentPath,page){
  const companyMeta=companySEO(currentPath);
  const title=seoTitles[currentPath]||companyMeta?.title||`${page?.title||'Glamorgan Heating & Cooling'} | Glamorgan Heating & Cooling`;
  const description=seoDescriptions[currentPath]||companyMeta?.description||'Local heating, cooling, plumbing, and indoor air quality service from Glamorgan Heating & Cooling.';
  const canonical=`${siteOrigin}${currentPath==='/'?'':currentPath}`;
  const image=`${siteOrigin}/assets/images/${seoImages[currentPath]||'homepage-crew-mike-nick-tylor-christian.webp'}`;
  document.title=title;
  upsertMeta('name','description',description);
  upsertMeta('name','robots',currentPath.startsWith('/direction-')?'noindex,follow':'index,follow,max-image-preview:large');
  upsertMeta('property','og:title',title);
  upsertMeta('property','og:description',description);
  upsertMeta('property','og:url',canonical);
  upsertMeta('property','og:image',image);
  upsertMeta('name','twitter:title',title);
  upsertMeta('name','twitter:description',description);
  upsertMeta('name','twitter:image',image);
  upsertLink('canonical',canonical);
  const oldSchema=document.getElementById('page-schema');if(oldSchema)oldSchema.remove();
  const schema={
    '@context':'https://schema.org',
    '@type':'HVACBusiness',
    '@id':`${siteOrigin}/#business`,
    name:'Glamorgan Heating & Cooling',
    url:siteOrigin+'/',
    telephone:'+1-518-723-0392',
    image:image,
    priceRange:'$$',
    address:{'@type':'PostalAddress',streetAddress:'1 Industrial Park Dr #10',addressLocality:'Mechanicville',addressRegion:'NY',postalCode:'12118',addressCountry:'US'},
    areaServed:['Mechanicville','Albany','Saratoga','Troy','Schenectady','Clifton Park','Rensselaer County','New York Capital Region'],
    sameAs:['https://www.facebook.com/GlamorganHeatingCoolingAndPlumbing/','https://www.instagram.com/glamorganhvac/'],
    openingHours:'Mo-Su 00:00-23:59'
  };
  const script=document.createElement('script');script.id='page-schema';script.type='application/ld+json';script.textContent=JSON.stringify(schema);document.head.append(script);
}
const path=window.location.pathname.endsWith('/')?window.location.pathname:window.location.pathname+'/';
const page=data.pages.find(p=>p.path===path);
const isHome=path==='/'||/^\/direction-[abc]\/$/.test(path);
const direction=path==='/direction-b/'?'b':path==='/direction-c/'?'c':'a';
const company=companyPage(path);
const pageKey=Object.entries(routes).find(([,route])=>route===path)?.[0]||(company?'company page-'+(company.kind==='company'?company.crumb.toLowerCase().replace(/\s+/g,'-'):company.kind):'unknown');
const content=isHome?renderDirection(direction,data,services,icon,esc):company?renderCompanyPage(path):!page?`<main id="main" class="shell not-found"><h1>Page not found</h1><a href="/">Return home</a></main>`:renderInnerPage(page);
document.querySelector('#app').innerHTML=`<div class="gh-page ${isHome?'direction-'+direction:`inner-page page-${pageKey}`}">${renderHomeHeader()}${content}${renderHomeFooter()}</div>`;
const pageRootEl=document.querySelector('.gh-page');
const arrivedByTransition=pageRootEl?runArrival(pageRootEl):false;
document.documentElement.classList.remove('pt-arriving','pt-home-intro');
if(isHome&&direction==='a'&&!arrivedByTransition){const pageRoot=document.querySelector('.gh-page.direction-a');const curtain=document.createElement('div');curtain.className='intro-curtain';curtain.setAttribute('aria-hidden','true');curtain.innerHTML='<div class="intro-curtain-mark"><img src="/assets/images/glamorgan-sailboat-logo-transparent-600.webp" alt=""></div>';pageRoot.classList.add('intro-pending');document.body.classList.add('intro-lock');document.body.append(curtain);const reveal=()=>{pageRoot.classList.remove('intro-pending');pageRoot.classList.add('intro-complete');document.body.classList.remove('intro-lock')};const finish=reduced=>{curtain.classList.add('is-done');if(reduced)reveal();else window.setTimeout(reveal,420);window.setTimeout(()=>curtain.remove(),1100)};if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish(true);else window.setTimeout(()=>finish(false),1500)}
setupStickyHeader();
setupPageTransitions({onRestore:()=>{if(typeof setMenu==='function')setMenu(false)}});
setSEO(path,page);
document.querySelectorAll('.gh-footer-logo img,.gh-logo img').forEach(img=>{img.src='/assets/images/glamorgan-sailboat-logo-transparent-600.webp'});
const menu=document.querySelector('.mobile-menu'),scrim=document.querySelector('.drawer-scrim');
menu.inert=true;
let menuOpener;
function setMenu(open){const wasOpen=menu.classList.contains('open');menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',String(!open));menu.inert=!open;scrim.hidden=!open;document.body.classList.toggle('menu-open',open);document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(open)));if(open)menu.querySelector('button').focus();else if(wasOpen)menuOpener?.focus()}
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',e=>{if(!menu.classList.contains('open'))menuOpener=e.currentTarget;setMenu(!menu.classList.contains('open'))}));
document.querySelectorAll('[data-close-menu]').forEach(b=>b.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(!menu.classList.contains('open'))return;if(e.key==='Escape'){setMenu(false);return}if(e.key!=='Tab')return;const focusable=[...menu.querySelectorAll('a,button:not([disabled])')];const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}else if(!menu.contains(document.activeElement)){e.preventDefault();first.focus()}});
if(isHome){setupHome();setupHomeReviews()}
if(page?.path==='/reviews/')setupReviewsPage();
loadCrmFormScript();
function setupScrollReveal(){
  const root=document.querySelector('.gh-page');
  if(!root)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const childSelector=isHome
    ? '.gh-services .gh-section-intro,.gh-service-row,.gh-about-photo,.gh-about-copy,.gh-work-heading,.gh-work-grid figure,.gh-process li,.gh-team-feature figure,.gh-team-feature-copy,.gh-reviews-layout>div,.gh-areas-layout>div,.concept-consult-grid>*,.gh-final-layout>div'
    : '.ip-feature-grid>div,.ip-story-grid>div,.ip-story-photo,.ip-related .ip-section-heading,.ip-related-grid a,.ip-editorial .ip-section-heading,.ip-article-grid article,.ip-detail-grid details,.ip-contact-grid>div,.ip-contact-grid>form,.ip-closing-grid>div,.reviews-grid .review-card';
  const targets=[...root.querySelectorAll(childSelector)];
  if(!targets.length)return;
  targets.forEach((el,index)=>{el.classList.add('scroll-reveal-child');el.style.setProperty('--reveal-delay',`${(index%3)*65}ms`)});
  root.classList.add('reveal-enabled');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -4%'});
  targets.forEach(el=>observer.observe(el));
}
setupScrollReveal();
