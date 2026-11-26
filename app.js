import {renderHome,renderHomeHeader,renderHomeFooter,setupHome} from './home.js';
import {renderDirection} from './directions.js';
import {renderInnerPage} from './inner-pages.js';
const data=await fetch('/site-data.json').then(r=>r.json());
const A='/assets/images/';
const mapsUrl='https://www.google.com/maps/place/Glamorgan+Heating+%26+Cooling/@42.907854,-73.696244,6480m/data=!3m1!1e3!4m6!3m5!1s0x69142c6eef7295b1:0x16397bf6e3ee58f1!8m2!3d42.9078539!4d-73.6962438!16s%2Fg%2F11t772_vtl';
const socialLinks='<a href="https://www.facebook.com/GlamorganHeatingCoolingAndPlumbing/" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.instagram.com/glamorganhvac/" target="_blank" rel="noopener noreferrer">Instagram</a>';
const routes={home:'/',ac:'/ac-services/',heating:'/heating-services/',air:'/indoor-air-quality-services-in-clifton-park/',ductless:'/ductless-services/',plumbing:'/plumbing-services/',other:'/other-hvac-services-in-clifton-park/',promotions:'/hvac-promotions-in-clifton-park/',blog:'/hvac-blog/',reviews:'/reviews/',areas:'/service-areas/',contact:'/contact-us/'};
const services=[
 {name:'Air Conditioning',path:routes.ac,icon:'ac',text:'Repairs, installation, and maintenance for dependable home cooling.',photo:'homepage-nick-ac-visit.jpg'},
 {name:'Heating',path:routes.heating,icon:'heat',text:'Furnaces, boilers, heat pumps, and trusted heating support.',photo:'homepage-tylor-heating-diagnostics.jpg'},
 {name:'Indoor Air Quality',path:routes.air,icon:'air',text:'Filtration and clean air solutions for a more comfortable home.',photo:'tylor-air-filter.jpg'},
 {name:'Ductless',path:routes.ductless,icon:'ductless',text:'Flexible mini-split comfort for rooms throughout the home.',photo:'tylor-air-filter.jpg'},
 {name:'Plumbing',path:routes.plumbing,icon:'plumbing',text:'Practical help for pipes, fixtures, and water heaters.',photo:'homepage-mike-plumbing-repair.jpg'},
 {name:'Other Services',path:routes.other,icon:'tool',text:'Additional HVAC services and expert guidance from one local team.',photo:'homepage-tylor-heating-diagnostics.jpg'}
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
function header(){return `<a class="skip" href="#main">Skip to content</a><div class="utility"><div class="shell"><a class="utility-location" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Serving New York's Capital Region</a><div class="utility-right"><div class="utility-social">${socialLinks}</div><a href="tel:5187230392">24/7 Support · (518) 723-0392</a></div></div></div><header class="site-header"><div class="shell header-row"><a class="brand" href="/" aria-label="Glamorgan home"><img src="${A}glamorgan-sailboat-logo.jpeg" alt="Glamorgan Heating, Cooling and Plumbing sailboat crest"></a><div class="header-actions"><div><span>Local comfort, dependable care</span><strong>Heating · Cooling · Plumbing</strong></div><a class="phone" href="tel:5187230392">Call (518) 723-0392</a><a class="btn btn-gold" href="${routes.contact}">Request Service</a></div><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu>☰ <span>Menu</span></button></div><nav class="nav" aria-label="Main navigation"><div class="shell nav-row">${nav.map(([name,url])=>`<div class="nav-item"><a href="${url}">${name}</a>${['AC','Heating','Other Services'].includes(name)?`<div class="dropdown"><a href="${url}">Explore ${name}</a><a href="${routes.areas}">Service Areas</a><a href="${routes.reviews}">Reviews</a></div>`:''}</div>`).join('')}<a class="nav-contact" href="${routes.contact}">Contact</a></div></nav></header><div class="drawer-scrim" hidden data-close-menu></div><nav id="mobile-menu" class="mobile-menu" aria-label="Mobile navigation" aria-hidden="true"><button class="drawer-close" type="button" data-close-menu aria-label="Close menu">×</button><a href="/">Home</a>${nav.map(([name,url])=>`<a href="${url}">${name}</a>`).join('')}<a href="${routes.reviews}">Reviews</a><a href="${routes.areas}">Service Areas</a><a href="${routes.contact}">Contact / Request Service</a></nav>`}
function footer(){return `<footer class="footer"><div class="shell footer-grid"><div><a class="footer-brand" href="/"><img src="${A}glamorgan-sailboat-logo.jpeg" alt="Glamorgan sailboat crest"></a><p>Heating, cooling, and plumbing care for homes across the Capital Region.</p></div><div><h3>Services</h3>${services.map(s=>`<a href="${s.path}">${s.name}</a>`).join('')}</div><div><h3>Explore</h3><a href="${routes.promotions}">Options &amp; Promotions</a><a href="${routes.blog}">Blog</a><a href="${routes.reviews}">Reviews</a><a href="${routes.areas}">Service Areas</a></div><div><h3>Get in touch</h3><a href="tel:5187230392">(518) 723-0392</a><a class="address-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">1 Industrial Park Dr #10<br>Mechanicville, NY 12118<span>View on Google Maps</span></a><div class="footer-social">${socialLinks}</div><a class="btn btn-outline" href="${routes.contact}">Request Service</a></div></div><div class="shell footer-bottom"><span>© 2026 Glamorgan Heating &amp; Cooling</span><span>Local service · 24/7 support</span></div></footer><div class="mobile-actions"><a href="tel:5187230392">Call Us</a><a href="${routes.contact}">Request Service</a><button type="button" data-menu aria-expanded="false">Menu ☰</button></div>`}
function serviceCards(){return `<div class="service-grid">${services.map(s=>`<a class="service-card" href="${s.path}"><span class="icon-wrap">${icon(s.icon)}</span><h3>${s.name}</h3><p>${s.text}</p><span class="text-link">Explore service <span aria-hidden="true">→</span></span></a>`).join('')}</div>`}
function reviewCard(r){return `<blockquote class="review-card"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>“${esc(r.text)}”</p><cite>${esc(r.name)}</cite></blockquote>`}
function closingCta(){return `<section class="closing-cta"><div class="shell"><div><span class="eyebrow">Here when you need us</span><h2>Let's make your home comfortable.</h2></div><a class="btn btn-gold" href="${routes.contact}">Request Service</a></div></section>`}
function pageHero(page){return `<section class="page-hero"><div class="shell page-hero-grid"><div><span class="eyebrow">Glamorgan Heating &amp; Cooling</span><h1>${esc(page.title)}</h1><p>${esc(page.intro||'Local service for your home in the Capital Region.')}</p><a class="btn btn-gold" href="${routes.contact}">Request Service</a></div><img src="${A}${page.photo}" alt="Glamorgan technician providing home service"></div></section>`}
function servicePage(page){const sections=page.sections.filter(s=>s.body);return `<main id="main">${pageHero(page)}<div class="shell quick-links">${services.slice(0,5).map(s=>`<a href="${s.path}">${icon(s.icon)}<span>${s.name}</span></a>`).join('')}</div>${sections.map((s,i)=>{const isFaq=/frequently asked questions/i.test(s.heading);return `<section class="section content-section ${i%2?'tint':''}"><div class="shell content-grid"><div><span class="eyebrow">${String(i+1).padStart(2,'0')} · ${esc(page.title.split(' ')[0])}</span><h2>${esc(s.heading)}</h2>${isFaq?`<details><summary>Explore common questions</summary><p>${esc(s.body)}</p></details>`:`<p>${esc(s.body)}</p>`}${i%3===0?`<a class="text-link" href="${routes.contact}">Request service →</a>`:''}</div>${i<2?`<img src="${A}${i===0?page.photo:(page.path===routes.plumbing?'homepage-mike-plumbing-repair.jpg':'tylor-air-filter.jpg')}" alt="Technician working with home comfort equipment">`:`<div class="content-mark">${icon(services.find(x=>x.path===page.path)?.icon||'tool')}</div>`}</div></section>`}).join('')}${closingCta()}</main>`}
function optionsPage(page){return `<main id="main">${pageHero(page)}<section class="section"><div class="shell"><div class="section-heading"><span class="eyebrow">Year-round support</span><h2>Explore the right next step</h2><p>Ask our team for current details before making a service or financing decision.</p></div><div class="pathway-grid">${[['Heating & Cooling',routes.heating,'Get help with repair, maintenance, and installation.'],['Plumbing',routes.plumbing,'Find support for pipes, fixtures, and water heaters.'],['Financing Information',routes.contact,'Contact the team to discuss available financing information.']].map(([name,url,txt],i)=>`<a href="${url}"><span class="number">0${i+1}</span><h3>${name}</h3><p>${txt}</p><span>Explore →</span></a>`).join('')}</div></div></section>${closingCta()}</main>`}
function blogPage(page){return `<main id="main">${pageHero(page)}<section class="section"><div class="shell"><div class="section-heading"><span class="eyebrow">Home care topics</span><h2>Advice for the systems in your home</h2></div><div class="blog-grid">${page.sections.map((s,i)=>`<article class="blog-card"><img src="${A}${['homepage-tylor-heating-diagnostics.jpg','homepage-mike-plumbing-repair.jpg','homepage-mike-plumbing-repair.jpg','tylor-air-filter.jpg'][i]}" alt="Home service topic"><div><span class="eyebrow">Glamorgan guide</span><h3>${esc(s.heading)}</h3><p>${esc(s.body)}</p></div></article>`).join('')}</div></div></section>${closingCta()}</main>`}
function reviewsPage(page){return `<main id="main">${pageHero(page)}<section class="section review-page"><div class="shell"><div class="section-heading"><span class="eyebrow">Customer voices</span><h2>What local homeowners say</h2></div><div class="reviews-grid" data-review-grid></div><div class="pagination"><button type="button" data-page-prev disabled>Previous</button><span data-page-label>Page 1</span><button type="button" data-page-next>Next</button></div></div></section>${closingCta()}</main>`}
function areasPage(page){return `<main id="main">${pageHero(page)}<section class="section"><div class="shell area-layout"><div><span class="eyebrow">Local coverage</span><h2>Communities we serve</h2><p>From Mechanicville across the Capital Region, our team helps homeowners with heating, cooling, and plumbing.</p><div class="city-grid">${page.areas.map(c=>`<span>${esc(c)}</span>`).join('')}</div></div><img src="${A}service-map.webp" alt="Map of Glamorgan service communities"></div></section>${closingCta()}</main>`}
function contactPage(page){return `<main id="main">${pageHero(page)}<section class="section"><div class="shell contact-grid"><div><span class="eyebrow">Contact information</span><h2>We're here to help.</h2><p>Call us any time or use the request form to organize the details of your service need.</p><a class="contact-phone" href="tel:5187230392">(518) 723-0392</a><address><a class="address-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">1 Industrial Park Dr #10<br>Mechanicville, NY 12118<span>View on Google Maps</span></a></address><p>Office hours: 24/7</p></div><form class="contact-form" novalidate><h3>Request Service</h3><p>Complete the fields below. This local preview validates your details and provides a direct route to the live request page.</p><label>Name <input name="name" autocomplete="name" required></label><label>Email <input name="email" type="email" autocomplete="email" required></label><label>Phone <input name="phone" type="tel" autocomplete="tel" required></label><label>Service needed <select name="service" required><option value="">Choose a service</option>${services.map(s=>`<option>${s.name}</option>`).join('')}</select></label><label>How can we help? <textarea name="message" rows="5" required></textarea></label><button class="btn btn-navy" type="submit">Check Request Details</button><div class="form-status" role="status" aria-live="polite"></div></form></div></section></main>`}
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
 '/':'homepage-crew-mike-nick-tylor-christian.jpg',
 '/ac-services/':'homepage-nick-ac-visit.jpg',
 '/heating-services/':'homepage-tylor-heating-diagnostics.jpg',
 '/indoor-air-quality-services-in-clifton-park/':'tylor-air-filter.jpg',
 '/ductless-services/':'christian-ductless-service.jpg',
 '/plumbing-services/':'homepage-mike-plumbing-repair.jpg',
 '/other-hvac-services-in-clifton-park/':'homepage-nick-ac-visit.jpg',
 '/hvac-promotions-in-clifton-park/':'homepage-nick-ac-visit.jpg',
 '/hvac-blog/':'homepage-christian-consultation.jpg',
 '/reviews/':'homepage-crew-studio-mike-nick-tylor-christian.jpg',
 '/service-areas/':'service-map-branded.png',
 '/contact-us/':'homepage-christian-consultation.jpg'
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
  const title=seoTitles[currentPath]||`${page?.title||'Glamorgan Heating & Cooling'} | Glamorgan Heating & Cooling`;
  const description=seoDescriptions[currentPath]||'Local heating, cooling, plumbing, and indoor air quality service from Glamorgan Heating & Cooling.';
  const canonical=`${siteOrigin}${currentPath==='/'?'':currentPath}`;
  const image=`${siteOrigin}/assets/images/${seoImages[currentPath]||'homepage-crew-mike-nick-tylor-christian.jpg'}`;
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
const content=isHome?renderDirection(direction,data,services,icon,esc):!page?`<main id="main" class="shell not-found"><h1>Page not found</h1><a href="/">Return home</a></main>`:renderInnerPage(page);
document.querySelector('#app').innerHTML=`<div class="gh-page ${isHome?'direction-'+direction:'inner-page'}">${renderHomeHeader()}${content}${renderHomeFooter()}</div>`;
if(isHome&&direction==='a'){const pageRoot=document.querySelector('.gh-page.direction-a');const curtain=document.createElement('div');curtain.className='intro-curtain';curtain.setAttribute('aria-hidden','true');curtain.innerHTML='<div class="intro-curtain-mark"><img src="/assets/images/glamorgan-sailboat-logo-transparent.png" alt=""></div>';pageRoot.classList.add('intro-pending');document.body.classList.add('intro-lock');document.body.append(curtain);const finish=()=>{curtain.classList.add('is-done');pageRoot.classList.remove('intro-pending');pageRoot.classList.add('intro-complete');document.body.classList.remove('intro-lock');window.setTimeout(()=>curtain.remove(),1100)};if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else window.setTimeout(finish,1500)}
setSEO(path,page);
document.querySelectorAll('.gh-footer-logo img,.gh-logo img').forEach(img=>{img.src='/assets/images/glamorgan-sailboat-logo-transparent.png'});
const menu=document.querySelector('.mobile-menu'),scrim=document.querySelector('.drawer-scrim');
menu.inert=true;
let menuOpener;
function setMenu(open){const wasOpen=menu.classList.contains('open');menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',String(!open));menu.inert=!open;scrim.hidden=!open;document.body.classList.toggle('menu-open',open);document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(open)));if(open)menu.querySelector('button').focus();else if(wasOpen)menuOpener?.focus()}
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',e=>{if(!menu.classList.contains('open'))menuOpener=e.currentTarget;setMenu(!menu.classList.contains('open'))}));
document.querySelectorAll('[data-close-menu]').forEach(b=>b.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(!menu.classList.contains('open'))return;if(e.key==='Escape'){setMenu(false);return}if(e.key!=='Tab')return;const focusable=[...menu.querySelectorAll('a,button:not([disabled])')];const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}else if(!menu.contains(document.activeElement)){e.preventDefault();first.focus()}});
if(isHome)setupHome(data.reviews,esc);
if(page?.reviews){let index=0;const size=5;function show(){document.querySelector('[data-review-grid]').innerHTML=page.reviews.slice(index*size,(index+1)*size).map(reviewCard).join('');document.querySelector('[data-page-label]').textContent=`Page ${index+1} of ${Math.ceil(page.reviews.length/size)}`;document.querySelector('[data-page-prev]').disabled=index===0;document.querySelector('[data-page-next]').disabled=(index+1)*size>=page.reviews.length}document.querySelector('[data-page-prev]').addEventListener('click',()=>{index--;show()});document.querySelector('[data-page-next]').addEventListener('click',()=>{index++;show()});show()}
if(page?.contact){const form=document.querySelector('.contact-form');form.addEventListener('submit',e=>{e.preventDefault();const status=form.querySelector('.form-status');if(!form.reportValidity()){status.textContent='Please complete the required fields.';return}status.innerHTML='Your details are ready to send. This local preview cannot submit a request. Please call <a href="tel:5187230392">(518) 723-0392</a> or <a href="https://www.glamorgan-hvac.com/contact-us/">open the live request page</a>.'})}
function setupScrollReveal(){
  const root=document.querySelector('.gh-page');
  if(!root)return;
  const sectionSelector=isHome
    ? '.gh-services,.gh-about,.gh-work,.gh-process,.gh-team-feature,.gh-reviews,.gh-areas,.concept-consult,.gh-final,.gh-footer'
    : '.ip-features,.ip-story,.ip-related,.ip-editorial,.ip-more-section,.ip-contact,.ip-closing,.gh-footer';
  const childSelector=isHome
    ? '.gh-service-row,.gh-work-grid figure,.gh-process li,.gh-areas li,.pathway-grid a'
    : '.ip-feature-grid>div,.ip-story-photo,.ip-related-grid a,.ip-article-grid article,.ip-detail-grid details,.reviews-grid .review-card';
  const sections=[...root.querySelectorAll(sectionSelector)];
  sections.forEach((el,index)=>{el.classList.add('scroll-reveal');el.style.setProperty('--reveal-delay',`${Math.min(index*45,260)}ms`)});
  [...root.querySelectorAll(childSelector)].forEach((el,index)=>{el.classList.add('scroll-reveal-child');el.style.setProperty('--reveal-delay',`${Math.min(index*45,320)}ms`)});
  const targets=[...root.querySelectorAll('.scroll-reveal,.scroll-reveal-child')];
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){targets.forEach(el=>el.classList.add('is-visible'));return}
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -8%'});
    targets.forEach(el=>observer.observe(el));
  }else targets.forEach(el=>el.classList.add('is-visible'));
}
setupScrollReveal();
