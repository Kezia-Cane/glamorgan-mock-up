// Single registry of every page that exists in this mockup.
// Used by the HTML sitemap, the footer utility row and (by reading `path:'…'`) server.mjs.
// Add a page here only once it is actually built, so no listed link is broken.
export const SITE_ROUTES=[
 {path:'/',title:'Home',group:'main'},
 {path:'/ac-services/',title:'Air Conditioning',group:'services'},
 {path:'/heating-services/',title:'Heating',group:'services'},
 {path:'/indoor-air-quality-services-in-clifton-park/',title:'Indoor Air Quality',group:'services'},
 {path:'/ductless-services/',title:'Ductless',group:'services'},
 {path:'/plumbing-services/',title:'Plumbing',group:'services'},
 {path:'/other-hvac-services-in-clifton-park/',title:'Other Services',group:'services'},
 {path:'/about-us/',title:'About Us',group:'company'},
 {path:'/reviews/',title:'Reviews',group:'company'},
 {path:'/service-areas/',title:'Service Areas',group:'company'},
 {path:'/hvac-careers-at-glamorgan/',title:'Careers',group:'company'},
 {path:'/hvac-promotions-in-clifton-park/',title:'Options & Promotions',group:'help'},
 {path:'/hvac-financing-in-clifton-park-ny/',title:'Financing',group:'help'},
 {path:'/hvac-blog/',title:'HVAC Blog',group:'help'},
 {path:'/contact-us/',title:'Contact / Request Service',group:'help'},
 {path:'/about-us/privacy-policy/',title:'Privacy Policy',group:'legal'},
 {path:'/about-us/accessibility-statement/',title:'Accessibility Statement',group:'legal'},
 {path:'/terms-of-service/',title:'Terms of Service',group:'legal'},
 {path:'/sitemap/',title:'Sitemap',group:'legal'}
];
export const ROUTE_GROUPS=[['main','Main'],['services','Services'],['company','Company'],['help','Help & resources'],['legal','Policies & site information']];
export const routesIn=group=>SITE_ROUTES.filter(r=>r.group===group);
