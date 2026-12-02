// Company and policy pages. Wording is copied from the live site (www.glamorgan-hvac.com, read 2026-11-29).
// Legal text is kept verbatim, including its original typos and domain references, until a person approves edits.
// Items marked `review` are listed for human confirmation in the handoff report; they are not shown on the page.
import {hero,closing,featureBand,imageCandidates,imageSize} from './inner-pages.js';
import {SITE_ROUTES,ROUTE_GROUPS,routesIn} from './site-routes.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const phoneHref='tel:5187230392';
const ext=(href,text)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${text}<span class="lp-visually-hidden"> (opens in a new tab)</span></a>`;
const mail=addr=>`<a href="mailto:${addr}">${addr}</a>`;
const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

// Block types: ['h2',text] ['h3',text] ['p',html] ['ul',[html…]] ['labelled',[[label,html]…]] ['cards',[[title,text]…]] ['notice',html] ['actions',html]
const PAGES={
 '/about-us/privacy-policy/':{
  kind:'legal',title:'Privacy Policy',tag:'Policies',crumb:'Privacy Policy',
  live:'https://www.glamorgan-hvac.com/about-us/privacy-policy/',
  seo:'How Glamorgan Heating & Cooling collects, uses and protects information shared through its website, including SMS communications.',
  blocks:[
   ['p','At Glamorgan Heating &amp; Cooling, accessible from glamorganhvac.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected, and recorded, and how we use it.'],
   ['p','If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.'],
   ['p','This Privacy Policy applies only to our online activities and is valid for visitors to our website with regard to the information that they share and/or collect in Glamorgan Heating &amp; Cooling. This policy is not applicable to any information collected offline or via channels other than this website.'],
   ['h2','Consent'],
   ['p','By using our website, you hereby consent to our Privacy Policy and agree to its terms.'],
   ['h2','Information We Collect'],
   ['p','The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.'],
   ['p','We may collect personal information from you in various ways, including when you:'],
   ['ul',['Visit our website','Fill out a contact or service request form','Subscribe to our newsletter','Opt-in to receive SMS messages']],
   ['p','The types of personal information we may collect include:'],
   ['ul',['Name','Email Address','Phone Number','Mailing Address','Service Preferences']],
   ['p','If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.'],
   ['p','When you register for our service, we may ask for your contact information, including items such as name, company name, address, email address, and telephone number'],
   ['h2','How We Use Your Information'],
   ['p','<strong>We use the information we collect in various ways, including to:</strong>'],
   ['ul',['Provide, Operate, and Maintain our Website','Improve, Personalize, and Expand our Website','Understand and Analyze How you Use our Website','Develop New Products, Services, Features, and Functionality','Communicate with You, Either Directly or Through One of Our Partners, Including for Customer Service, to Provide you with Updates and Other Information Relating to the Website, and for Marketing and Promotional Purposes','Send you Emails','Find and Prevent Fraud']],
   ['h2','SMS Communications'],
   ['p','By providing your mobile number and opting in, you consent to receive SMS messages from Glamorgan Heating &amp; Cooling. These messages may include appointment reminders, service updates, promotions, and other relevant information.'],
   ['labelled',[
    ['Message Frequency','Message frequency varies based on your interactions with us.'],
    ['Message and Data Rates','Message and data rates may apply. Please check with your mobile carrier for details.'],
    ['Opt-Out','You can opt-out of receiving SMS messages at any time by replying “STOP” to any message. Upon receiving your opt-out request, we will send a confirmation message and cease sending SMS messages to your number.'],
    ['Help',`For assistance, reply “HELP” to any SMS message or contact us at <a href="${phoneHref}">(518) 723-0392</a> or ${mail('info@glamorgan-hvac.com')}.`],
    ['Privacy Assurance','We do not share, sell, or rent your mobile information with third parties for their marketing purposes. Your opt-in data and consent are strictly used for SMS communications from Glamorgan Heating &amp; Cooling.']]],
   ['h2','Data Security'],
   ['p','We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.'],
   ['h2','Log Files'],
   ['p','Glamorgan Heating &amp; Cooling follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services’ analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users’ movement on the website, and gathering demographic information.'],
   ['h2','Advertising Partners Privacy Policies'],
   ['p','You may consult this list to find the Privacy Policy for each of the advertising partners of Glamorgan Heating &amp; Cooling.'],
   ['p','Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on Glamorgan Heating &amp; Cooling, which are sent directly to users’ browsers. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.'],
   ['p','Note that Glamorgan Heating &amp; Cooling has no access to or control over these cookies that are used by third-party advertisers.'],
   ['h2','Third Party Privacy Policies'],
   ['p','Glamorgan Heating &amp; Cooling’s Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.'],
   ['p','You can choose to disable cookies through your individual browser options. To know more detailed information about cookie management with specific web browsers, it can be found at the browsers’ respective websites.'],
   ['h2','CCPA Privacy Rights (Do Not Sell My Personal Information)'],
   ['p','Under the CCPA, among other rights, California consumers have the right to:'],
   ['ul',['Request that a business that collects a consumer’s personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.','Request that a business delete any personal data about the consumer that a business has collected.','Request that a business that sells a consumer’s personal data, not sell the consumer’s personal data.','If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.']],
   ['h2','GDPR Data Protection Rights'],
   ['p','We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:'],
   ['ul',['<strong>The Right To Access</strong> : You have the right to request copies of your personal data. We may charge you a small fee for this service.','<strong>The Right To Rectification</strong> : You have the right to request that we correct any information you believe is inaccurate. You also have the right to request that we complete the information you believe is incomplete.','<strong>The Right To Erasure</strong> : You have the right to request that we erase your personal data, under certain conditions.','<strong>The Right To Restrict Processing</strong> : You have the right to request that we restrict the processing of your personal data, under certain conditions.','<strong>The Right To Object To Processing</strong> : You have the right to object to our processing of your personal data, under certain conditions..','<strong>The Right To Data Portability</strong> : You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.','If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us .']],
   ['h2','Children’s Information'],
   ['p','Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.'],
   ['p','Glamorgan Heating &amp; Cooling does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.']
  ]},
 '/about-us/accessibility-statement/':{
  kind:'legal',title:'Accessibility Statement For Glamorgan Heating & Cooling',tag:'Policies',crumb:'Accessibility Statement',
  live:'https://www.glamorgan-hvac.com/about-us/accessibility-statement/',
  seo:'Accessibility statement for the Glamorgan Heating & Cooling website, including how to give feedback about accessibility barriers.',
  blocks:[
   ['p','This is an accessibility statement for Glamorgan Heating &amp; Cooling.'],
   ['h2','Measures To Support Accessibility'],
   ['p','Glamorgan Heating &amp; Cooling takes the following measures to ensure the accessibility of <a href="/">glamorganhvac.com</a>:'],
   ['ul',['Include accessibility as part of our mission statement.','Include accessibility throughout our internal policies.','Integrate accessibility into our procurement practices.','Provide continual accessibility training for our staff.','Assign clear accessibility goals and responsibilities.','Employ formal accessibility quality assurance methods.']],
   ['h2','Conformance Status'],
   ['p',`${ext('https://www.w3.org/WAI/standards-guidelines/wcag/','The Web Content Accessibility Guidelines (WCAG)')} defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA. Glamorgan Heating &amp; Cooling is partially conformant with WCAG 2.1 level AA. Partially conformant means that some parts of the content do not fully conform to the accessibility standard.`],
   ['h2','Feedback'],
   ['p','We welcome your feedback on the accessibility of Glamorgan Heating &amp; Cooling. Please let us know if you encounter accessibility barriers on Glamorgan Heating &amp; Cooling:'],
   ['labelled',[
    ['Phone',`<a href="${phoneHref}">+1 (518) 723-0392</a>`],
    ['E-mail',mail('Nick@glamorgan-hvac.com')],
    ['Postal Address','1 Industrial Park Dr #10, Mechanicville, NY 12118'],
    ['Facebook','@ Glamorgan Heating &amp; Cooling'],
    ['Instagram','@ Glamorgan Heating &amp; Cooling'],
    ['Yelp','@ Glamorgan Heating &amp; Cooling']]],
   ['p','<strong>We try to respond to feedback within 2 business days.</strong>'],
   ['h2','Technical Specifications'],
   ['p','Accessibility of Glamorgan Heating &amp; Cooling relies on the following technologies to work with the particular combination of web browser and any assistive technologies or plugins installed on your computer:'],
   ['ul',['HTML','CSS','JavaScript']],
   ['p','These technologies are relied upon for conformance with the accessibility standards used.'],
   ['h2','Limitations And Alternatives'],
   ['p','Despite our best efforts to ensure the accessibility of Glamorgan Heating &amp; Cooling, there may be some limitations. Below is a description of known limitations, and potential solutions. Please contact us if you observe an issue not listed below.'],
   ['p','<strong>Known limitations for Glamorgan Heating &amp; Cooling:</strong>'],
   ['ul',['<strong>Comments from Users</strong>: Uploaded images may not have text alternatives because we cannot ensure the quality of contributions. We monitor user comments and typically repair issues within 10 business days. Please email us and let us know about the issue if you encounter an issue.',`<strong>Archived Documents</strong>: Might not work with current assistive technologies because they use outdated technologies that do not support accessibility. We convert documents to new formats upon request within 3 business days. Please contact ${mail('Nick@glamorgan-hvac.com')} for support.`]],
   ['h2','Assessment Approach'],
   ['p','Glamorgan Heating &amp; Cooling assessed the accessibility of Glamorgan Heating &amp; Cooling by the following approaches:'],
   ['ul',['Self-evaluation']]
  ]},
 '/terms-of-service/':{
  kind:'legal',title:'Glamorgan Heating & Cooling – Terms of Service',tag:'Policies',crumb:'Terms of Service',
  live:'https://www.glamorgan-hvac.com/terms-of-service/',updated:'Last Updated: August 5, 2025',
  seo:'Terms of Service for using the Glamorgan Heating & Cooling website and booking heating, cooling and plumbing services.',
  blocks:[
   ['p','Welcome to Glamorgan Heating &amp; Cooling (“Glamorgan,” “we,” “our,” or “us”). By using our website, booking our services, or engaging with us in any way, you agree to these Terms of Service. Please read them carefully before using our site or requesting our services.'],
   ['h2','1. Scope of Services'],
   ['p','We provide heating, ventilation, air conditioning (HVAC), and plumbing installation, maintenance, and repair services in accordance with applicable industry standards and local regulations. Our services may be updated, expanded, or changed without prior notice.'],
   ['h2','2. Booking &amp; Appointments'],
   ['labelled',[['Scheduling','Appointments can be made via our website, phone, or in person.'],['Confirmation','Bookings are confirmed via email, text, or phone.'],['Rescheduling &amp; Cancellations','Please notify us at least 24 hours in advance to avoid potential cancellation fees.'],['Emergency Services','Additional charges may apply for after-hours or same-day service requests.']]],
   ['h2','3. Estimates &amp; Pricing'],
   ['labelled',[['Estimates','Any quotes provided are estimates only unless stated otherwise in writing.'],['Pricing','Final charges may vary based on actual work performed, parts used, and unforeseen issues.'],['Payment Terms','Full payment is due upon completion of service unless otherwise agreed in writing. We accept Discover, Visa, American Express, Master Card, and Cash']]],
   ['h2','4. Warranties &amp; Guarantees'],
   ['labelled',[['Workmanship Warranty','We proudly back the quality of our craftsmanship with a <strong>competitive warranty</strong>, ensuring every job is completed to the highest standard and built to last.'],['Manufacturer Warranties','Equipment warranties are provided by the manufacturer and subject to their terms.'],['Limitations','Warranties do not cover misuse, unauthorized repairs, or normal wear and tear.']]],
   ['h2','5. Customer Responsibilities'],
   ['p','By engaging our services, you agree to:'],
   ['ul',['Provide safe and reasonable access to the work area.','Ensure pets and children are kept away from work areas for safety.','Disclose any known issues or hazards that could affect the job.']],
   ['h2','6. Limitation of Liability'],
   ['p','To the fullest extent permitted by law, Glamorgan is not liable for:'],
   ['ul',['<strong>Indirect</strong>, <strong>incidental</strong>, or <strong>consequential damages</strong> arising from services provided.','<strong>Delays</strong> or <strong>failures</strong> caused by events beyond our control (e.g., severe weather, supply shortages, or utility failures).']],
   ['h2','7. Website Use'],
   ['p','By using our website, you agree:'],
   ['ul',['Not to misuse or disrupt the website.','Not to copy, distribute, or modify our content without permission.','That any information you provide is accurate and up to date.']],
   ['h2','8. Privacy'],
   ['p','We respect your privacy and protect your personal information in accordance with our <a href="/about-us/privacy-policy/">Privacy Policy</a>. By using our services, you consent to the collection and use of your information as outlined in that policy.'],
   ['h2','9. Changes to These Terms'],
   ['p','We may update these Terms of Service at any time. Updates will be posted on this page with a revised “Last Updated” date. Continued use of our services after updates means you accept the new terms.'],
   ['h2','10. Contact Us'],
   ['p','If you have any questions about these Terms of Service, please contact us:'],
   ['address',`Glamorgan Heating &amp; Cooling<br>${ext('https://share.google/rgV182HutUe6mZ6Su','1 Industrial Park Dr #10, Mechanicville, NY 12118')}<br>Phone: <a href="${phoneHref}">518 723-0392</a><br>Email: ${mail('support@glamorgan-hvac.com')}<br>Website: <a href="/">Glamorgan Heating &amp; Cooling</a>`]
  ]},
 '/sitemap/':{kind:'sitemap',title:'Sitemap',tag:'Site information',crumb:'Sitemap',live:'https://www.glamorgan-hvac.com/sitemap/',
  seo:'Every page on the Glamorgan Heating & Cooling website, grouped by services, company, help and policies.'},
 '/about-us/':{
  kind:'company',crumb:'About Us',live:'https://www.glamorgan-hvac.com/about-us/',
  hero:{tag:'About us · Since 2022',title:'About Glamorgan Heating & Cooling',intro:'An HVAC company serving people from throughout the Capital Region, including Albany, Halfmoon, and Saratoga, NY.',image:'homepage-crew-mike-nick-tylor-christian.webp',alt:'Mike, Nick, Tylor and Christian together in Glamorgan wave uniforms'},
  seo:'Meet Glamorgan Heating & Cooling, a family-owned HVAC company founded in 2022 by Nick Hitt and serving Albany, Halfmoon, Saratoga and the Capital Region.',
  sections:[
   {type:'features',items:[['Family-owned','Familial values and a personalized touch in every client interaction.'],['Founded in 2022','Led by our founder, Nick Hitt, with a focus on transparency and accountability.'],['20 years of crew experience','Our HVAC crew has a collective 20 years of experience.']]},
   {type:'story',eyebrow:'01 / Who we are',title:'Who we are',image:'homepage-christian-consultation.webp',alt:'Christian from Glamorgan talking through options with a homeowner',
    paras:['Glamorgan Heating &amp; Cooling is an HVAC company serving people from throughout the Capital Region, including Albany, Halfmoon, and Saratoga, NY. We provide HVAC repair, HVAC installation, and a host of other heating and cooling services our customers can always count on.','We’ll make sure you’re always comfortable in your home, no matter the season, and keep your HVAC unit functioning efficiently through professional HVAC repair. Our prices are always affordable, and we’ll never try to recommend HVAC work that isn’t necessary simply for more money.'],
    link:['Request service','/contact-us/']},
   {type:'story',tint:true,eyebrow:'02 / Our story',title:'Established in 2022',image:'nick-filter-consultation.webp',alt:'Glamorgan technician showing a homeowner an air filter',
    paras:['Established in 2022, our company traces its roots to a passion for delivering top-notch heating, ventilation, and air conditioning solutions to our community. We’ve assembled a team of experienced professionals led by our founder, Nick Hitt, who instills in us a dedication to transparency, accountability, and a customer-centric approach.','As a family-owned business, we take pride in embedding familial values into our operations, ensuring a personalized touch in every client interaction. We actively engage in community programs and establish strong relationships with local establishments, fostering partnerships beyond heating and cooling.','Our mission at Glamorgan Heating and Cooling is clear: to elevate comfort and indoor air quality for our clients. Our HVAC crew, boasting an impressive collective experience of 20 years, ensures your comfort is in the capable hands of seasoned professionals.']},
   {type:'family',eyebrow:'03 / Family',title:'Why Family Matters At Glamorgan',
    paras:['The name Glamorgan has been passed down for nearly two centuries. Our family history originated in Glamorganshire, Wales, from which my mother’s great-grandfather emigrated in the 1860s. Following the Alaskan Gold Rush, he landed in Canada, buying acreage on the Saanich Peninsula. On this land he built a homestead, naming it Glamorgan Farm. Years later, my grandfather, who grew up sailing, found the boat of his dreams – a valiant 40-foot sailboat named Glamorgan.','Decades later, after the passing of my grandparents, my mom opened up a kennel, Glamorgan Kennel and Labradors. She successfully bred one litter of black and yellow labs before her passing in 2021. Over the years, I have developed a passion for the HVAC industry. In 2022, I started my own business, Glamorgan HVAC, carrying on my long-lasting family tradition. At Glamorgan, we work with passion and dignity, always honoring the family before us.']},
   {type:'cta',eyebrow:'Next step',title:'Request An Appointment',
    body:`If you’re a resident of the Albany, Halfmoon, or Saratoga, NY area and need the service of a reliable HVAC company, <a href="${phoneHref}">call</a> Glamorgan Heating &amp; Cooling to make an appointment today. You won’t find better quality work or customer service anywhere else in the area. Whether it is HVAC repairs or new HVAC installation, our team approaches each job with the same attention to detail and care. We’ll always take good care of you as our customer, and that’s a promise. We’re family-owned and operated, so we’re never far away should you need something.`,
    links:[['Request service','/contact-us/'],['Read customer reviews','/reviews/'],['See our service areas','/service-areas/'],['Careers at Glamorgan','/hvac-careers-at-glamorgan/']]}
  ]},
 '/hvac-careers-at-glamorgan/':{
  kind:'company',crumb:'Careers',live:'https://www.glamorgan-hvac.com/hvac-careers-at-glamorgan/',
  hero:{tag:'Careers · Capital Region',title:'Explore HVAC Careers at Glamorgan Heating & Cooling',intro:'Discover what it’s like to work with a team that values craftsmanship, integrity, and growth. Whether you’re an experienced HVAC technician or just starting out, Glamorgan offers opportunities to build a meaningful career in a supportive, skilled environment.',image:'homepage-crew-studio-mike-nick-tylor-christian.webp',alt:'The Glamorgan crew standing together in a studio portrait'},
  seo:'HVAC careers at Glamorgan Heating & Cooling: training, career paths and benefits for technicians in Clifton Park and the Capital Region.',
  sections:[
   {type:'jobs',eyebrow:'Careers',title:'Open positions',jobs:[{title:'Plumber',company:'Glamorgan Heating & Cooling',url:'https://jobs.glamorgan-hvac.com/plumber',note:'Our only open position right now.'}]},
   {type:'story',eyebrow:'01 / Careers',title:'Why Choose HVAC Careers at Glamorgan Heating &amp; Cooling?',image:'tylor-furnace-maintenance.webp',alt:'Glamorgan technician performing furnace maintenance',
    paras:['At Glamorgan Heating, Cooling and Plumbing, we don’t just offer jobs. We provide rewarding, long-term HVAC careers for professionals who are passionate about heating, cooling, energy efficiency, and making a positive difference in New York communities. Whether you are just starting out or a seasoned technician ready for a new challenge, an HVAC career at Glamorgan means joining a leading team that values expertise, professionalism, and continuous improvement.']},
   {type:'story',tint:true,eyebrow:'02 / Culture',title:'Why Pursue HVAC Careers at Glamorgan?',image:'homepage-tylor-heating-diagnostics.webp',alt:'Tylor diagnosing a residential furnace',
    paras:['Choosing a career in HVAC with Glamorgan goes far beyond technical work. Here, you will be welcomed into a supportive, family-oriented culture where hard work is recognized, ongoing training is provided, and your personal and professional growth is encouraged every step of the way. From routine HVAC maintenance and complex system installations to helping homeowners make smart, energy-saving decisions, every task you take on as part of our team makes a real impact for customers and the community.']},
   {type:'cards',eyebrow:'03 / Stand out',title:'What Makes HVAC Careers at Glamorgan Stand Out?',cards:[
    ['Ongoing Training and Career Development','We do not just hire HVAC technicians. We invest in your future. Glamorgan offers continuous training in the latest HVAC technologies, advanced safety protocols, and customer service best practices. Whether you are learning about high-efficiency heat pumps, ductless mini split systems, or smart thermostats, you will stay ahead of industry trends and earn valuable certifications that boost your HVAC career at Glamorgan.'],
    ['Positive and Supportive Company Culture','Our team is close-knit, respectful, and always willing to help each other succeed. We value collaboration, open communication, and shared goals. Many of our top technicians began their HVAC careers at Glamorgan in entry-level roles and have grown into leadership positions. We celebrate your achievements and encourage you to take on new challenges.'],
    ['Diverse Career Paths in HVAC','HVAC careers at Glamorgan are available in a wide range of specialties from residential service and ductless systems to indoor air quality solutions, plumbing, and equipment diagnostics. Whether you are interested in installation, troubleshooting, maintenance, or energy audits, you will find a path that matches your skills and ambitions.'],
    ['Work That Truly Matters','As part of our team, you help homeowners and business owners in Clifton Park, Albany, Saratoga, and beyond stay safe, comfortable, and informed. We prioritize fast response times, quality workmanship, and honest recommendations. Our clients trust us for our integrity and expertise, which is why HVAC careers at Glamorgan are so rewarding.'],
    ['Strong Community Impact','When you choose an HVAC career at Glamorgan, you are not just working for a company. You are serving your neighbors and building a reputation for excellence in the Capital Region. Our work keeps families comfortable year-round and supports local businesses and schools.']]},
   {type:'listband',eyebrow:'04 / Who should apply',title:'Who Should Apply for HVAC Careers at Glamorgan?',lead:'We are hiring motivated individuals who are:',items:['Reliable, dedicated, and eager to learn','Committed to delivering excellent customer service','Skilled in diagnostics, repair, or HVAC installation (or willing to train)','Interested in long-term HVAC careers at Glamorgan'],
    after:'We welcome applicants of all backgrounds and experience levels. If you are looking for a company that treats you like family, gives you the tools to succeed, and encourages your growth, you have found the right place.'},
   {type:'benefits',eyebrow:'05 / Benefits',title:'Benefits of Working at Glamorgan',items:['Competitive pay and performance-based bonuses','Flexible scheduling and generous paid time off','Comprehensive health and wellness benefits','Access to top-quality tools, uniforms, and company vehicles','Paid certifications and training opportunities','Opportunities to serve your community and grow your professional reputation','A voice in improving operations, safety, and customer experiences'],after:'At Glamorgan, your input is valued. Every team member is encouraged to share ideas for making our company even better.'},
   {type:'cta',eyebrow:'Next steps',title:'How to Get Started on Your HVAC Career at Glamorgan',
    body:`Ready to take the next step? Simply apply for the open position above to apply for open HVAC roles in Clifton Park and surrounding New York areas. Once you submit your application, a member of our team will review your information and reach out with next steps. Be prepared for a brief screening interview and a conversation about your experience, interests, and career goals.<br><br>Want to learn more about what it takes to thrive in the HVAC field? Check out the ${ext('https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm','U.S. Department of Labor’s HVAC Career Guide')} to explore national trends, salary expectations, and the future of HVAC careers.<br><br>Start your HVAC career at Glamorgan today where your skills are valued, your growth is supported, and your work truly matters.`}
  ]},
 '/hvac-financing-in-clifton-park-ny/':{
  kind:'company',crumb:'Financing',live:'https://www.glamorgan-hvac.com/hvac-financing-in-clifton-park-ny/',
  hero:{tag:'Financing · Capital Region',title:'HVAC Financing In Clifton Park, Saratoga, Troy, Albany, Schenectady, NY, And Surrounding Areas',intro:'',image:'homepage-christian-consultation.webp',alt:'Christian from Glamorgan talking through options with a homeowner',cta:ext('https://apply.svcfin.com/home/dealerAuthentication?id=4005623319&key=1742219857','Apply Now')},
  seo:'HVAC financing through ServiceFinance for homeowners in Clifton Park, Saratoga, Troy, Albany, Schenectady and nearby areas.',
  sections:[
   {type:'features',label:'Financing benefits',items:[['Flexible and Transparent Financing','ServiceFinance offers flexible payment plans with transparent fee structures, empowering customers to choose affordable options tailored to their needs.'],['Quick Approval and Versatile Usage','Experience a swift approval process for financing various services, from home improvements to HVAC, with ServiceFinance, providing quick access to funds.'],['Affordability and Support','Benefit from competitive interest rates, online account management, and customer support, making ServiceFinance an affordable and convenient choice for managing service-related expenses.']]},
   {type:'story',eyebrow:'Get started',title:'Contact Us Today For HVAC Financing In Clifton Park, Saratoga, Troy, Albany, Schenectady, NY, And Surrounding Areas',image:'homepage-nick-ac-visit.webp',alt:'Nick from Glamorgan visiting a home to look at an air conditioning unit',
    paras:[],applyLink:ext('https://apply.svcfin.com/home/dealerAuthentication?id=4005623319&key=1742219857','Apply Now'),link:['Request service','/contact-us/'],extraLinks:[['Call (518) 723-0392',phoneHref],['See current options & promotions','/hvac-promotions-in-clifton-park/']]}
  ]}
};

export const companyPage=path=>PAGES[path];
export const companySEO=path=>PAGES[path]&&{title:`${PAGES[path].crumb} | Glamorgan Heating & Cooling`,description:PAGES[path].seo};

function block([type,v]){
  switch(type){
   case 'h2':return `<h2 id="${slug(v.replace(/&amp;/g,'&'))}">${v}</h2>`;
   case 'h3':return `<h3>${v}</h3>`;
   case 'p':return `<p>${v}</p>`;
   case 'ul':return `<ul>${v.map(i=>`<li>${i}</li>`).join('')}</ul>`;
   case 'labelled':return `<dl class="lp-labelled">${v.map(([l,t])=>`<div><dt>${l}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
   case 'cards':return `<div class="lp-cards">${v.map(([t,b])=>`<div class="lp-card"><h3>${t}</h3><p>${b}</p></div>`).join('')}</div>`;
   case 'story':return `<figure class="lp-story"><blockquote>${v.map(p=>`<p>${p}</p>`).join('')}</blockquote><figcaption>From the Glamorgan family story</figcaption></figure>`;
   case 'notice':return `<div class="lp-notice" role="note">${v}</div>`;
   case 'address':return `<address class="lp-address">${v}</address>`;
   case 'actions':return `<p class="lp-apply">${v.replace('<a ','<a class="ip-button" ')}</p>`;
   case 'links':return `<ul class="lp-links">${v.map(([t,h])=>`<li><a href="${h}">${t}<span aria-hidden="true">→</span></a></li>`).join('')}</ul>`;
  }
  return '';
}
function legalHero(p){return `<section class="lp-hero"><div class="gh-container lp-hero-inner"><nav class="ip-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>${esc(p.crumb)}</span></nav><span class="ip-eyebrow">${esc(p.tag)}</span><h1>${esc(p.title)}</h1>${p.updated?`<p class="lp-updated">${esc(p.updated)}</p>`:''}</div></section>`}
function toc(blocks){const hs=blocks.filter(b=>b[0]==='h2');if(hs.length<3)return '';return `<nav class="lp-toc" aria-label="On this page"><p class="lp-toc-title">On this page</p><ol>${hs.map(([,t])=>`<li><a href="#${slug(t.replace(/&amp;/g,'&'))}">${t}</a></li>`).join('')}</ol></nav>`}
function legal(p){return legalHero(p)+`<section class="lp-doc"><div class="gh-container lp-doc-grid"><aside class="lp-aside">${toc(p.blocks)}</aside><article class="lp-article">${p.blocks.map(block).join('')}</article></div></section>`+closing()}
function sitemap(p){
  const groups=ROUTE_GROUPS.map(([key,label])=>{const rs=routesIn(key);return rs.length?`<section class="lp-map-group" aria-labelledby="map-${key}"><h2 id="map-${key}">${label}</h2><ul>${rs.map(r=>`<li><a href="${r.path}">${esc(r.title)}</a><span class="lp-map-path">${r.path}</span></li>`).join('')}</ul></section>`:''}).join('');
  return legalHero({...p,updated:`${SITE_ROUTES.length} pages`})+`<section class="lp-doc lp-doc-map"><div class="gh-container"><div class="lp-map">${groups}</div></div></section>`+closing();
}
const IMG='/assets/images/';
const pic=(name,alt)=>`<figure class="ip-story-photo"><img src="${IMG}${name}" ${imageCandidates(name)} ${imageSize(name)} alt="${esc(alt)}" loading="lazy"></figure>`;
const paras=list=>list.map(t=>`<p>${t}</p>`).join('');
const checks=items=>`<ul class="lp-checks">${items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
const linkRow=links=>`<ul class="lp-links">${links.map(([t,h])=>`<li><a href="${h}">${t}<span aria-hidden="true">→</span></a></li>`).join('')}</ul>`;
const head=(eyebrow,title)=>`<div class="ip-section-heading"><span class="ip-eyebrow">${eyebrow}</span><h2>${title}</h2></div>`;
function section(s){
  switch(s.type){
   case 'features':return featureBand(s.items);
   case 'story':return `<section class="ip-story ${s.tint?'ip-story-tint':''}"><div class="gh-container ip-story-grid"><div><span class="ip-eyebrow">${s.eyebrow}</span><h2>${s.title}</h2>${paras(s.paras)}${s.applyLink?`<p class="lp-apply">${s.applyLink.replace('<a ','<a class="ip-button" ')}</p>`:''}${s.link?`<a class="ip-text-link" href="${s.link[1]}">${s.link[0]} <span aria-hidden="true">↗</span></a>`:''}${s.extraLinks?linkRow(s.extraLinks):''}</div>${pic(s.image,s.alt)}</div></section>`;
   case 'family':return `<section class="ip-story lp-family"><div class="gh-container"><span class="ip-eyebrow">${s.eyebrow}</span><h2>${s.title}</h2><div class="lp-family-cols">${paras(s.paras)}</div></div></section>`;
   case 'cards':return `<section class="lp-band lp-band-sea"><div class="gh-container">${head(s.eyebrow,s.title)}<div class="lp-card-grid">${s.cards.map(([t,b])=>`<div class="lp-card"><h3>${t}</h3><p>${b}</p></div>`).join('')}</div></div></section>`;
   case 'listband':return `<section class="lp-band lp-band-navy"><div class="gh-container lp-split"><div>${head(s.eyebrow,s.title)}<p>${s.lead}</p>${s.after?`<p>${s.after}</p>`:''}</div>${checks(s.items)}</div></section>`;
   case 'benefits':return `<section class="lp-band lp-band-cream"><div class="gh-container">${head(s.eyebrow,s.title)}<ul class="lp-benefit-grid">${s.items.map(i=>`<li>${i}</li>`).join('')}</ul>${s.after?`<p class="lp-after">${s.after}</p>`:''}</div></section>`;
   case 'jobs':return `<section class="lp-band lp-band-cream lp-jobs" id="open-positions"><div class="gh-container">${head(s.eyebrow,s.title)}<ul class="lp-job-list">${s.jobs.map(j=>`<li class="lp-job"><div class="lp-job-main"><span class="lp-job-tag">Open position</span><h3>${j.title}</h3><p class="lp-job-company">${j.company}</p>${j.note?`<p class="lp-job-note">${j.note}</p>`:''}</div><a class="ip-button lp-job-apply" href="${j.url}" target="_blank" rel="noopener noreferrer">Apply now <span aria-hidden="true">↗</span><span class="lp-visually-hidden"> for the ${j.title} position (opens in a new tab)</span></a></li>`).join('')}</ul></div></section>`;
   case 'cta':return `<section class="ip-more-section lp-cta"><div class="gh-container lp-cta-grid"><div>${head(s.eyebrow,s.title)}${s.notice?`<div class="lp-notice" role="note">${s.notice}</div>`:''}<p>${s.body}</p></div>${s.links?linkRow(s.links):''}</div></section>`;
  }
  return '';
}
function company(p){return hero(p.hero,p.crumb)+p.sections.map(section).join('')+closing()}
export function renderCompanyPage(path){const p=PAGES[path];const body=p.kind==='legal'?legal(p):p.kind==='sitemap'?sitemap(p):company(p);return `<main id="main" class="ip-main lp-main">${body}</main>`}
