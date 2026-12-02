// Shared LeadConnector form embeds. One implementation for every CRM form on the site:
//   crmRequestForm()          Request Service form (Contact page)
// then call loadCrmFormScript() once after the page is rendered.
// - Each iframe id must stay `inline-<formId>` (form_embed.js resizes it by id), so every form renders at most
//   once per page; a repeat call returns a plain link instead of a duplicate iframe.
// - The iframe reserves the form's default height so it never looks cut off before the script resizes it.
const FORMS={
  request:{id:'53Tf3isIO5f38xgUJAyQ',name:'Request Service Form',height:881,fallback:['/contact-us/','Request service']}
};
export const CRM_FORM_ID=FORMS.request.id;
const SCRIPT_URL='https://link.msgsndr.com/js/form_embed.js';
const rendered=new Set();

export function crmForm(key,{heading,intro='',headingLevel=3,legal=''}={}){
  const f=FORMS[key];
  if(rendered.has(key))return `<p class="crm-form-fallback"><a href="${f.fallback[0]}">${f.fallback[1]}</a></p>`;
  rendered.add(key);
  const h=`h${headingLevel}`;
  return `<div class="crm-form crm-form-${key}" data-crm-form="${key}">
  <${h} class="crm-form-title">${heading||f.name}</${h}>
  ${intro?`<p class="crm-form-intro">${intro}</p>`:''}
  <div class="crm-form-frame" style="--crm-h:${f.height}px">
   <iframe src="https://api.leadconnectorhq.com/widget/form/${f.id}" style="width:100%;height:${f.height}px;border:none;border-radius:3px" id="inline-${f.id}"
    data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value=""
    data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="${f.name}" data-height="${f.height}"
    data-layout-iframe-id="inline-${f.id}" data-form-id="${f.id}" data-cookie-consent="true" data-cookie-consent-provider="auto"
    title="${f.name}" loading="eager"></iframe>
  </div>
  ${legal?`<p class="crm-form-legal">${legal}</p>`:''}
 </div>`;
}

const POLICY='Read our <a href="/about-us/privacy-policy/">Privacy Policy</a> and <a href="/terms-of-service/">Terms of Service</a>.';
export const crmRequestForm=(opts={})=>crmForm('request',{heading:'Request service',intro:'Share a few details about your home and the help you need.',legal:`${POLICY} Prefer to talk? Call <a href="tel:5187230392">(518) 723-0392</a>.`,...opts});

// Adds form_embed.js once per page, and only when a CRM iframe is present.
export function loadCrmFormScript(){
  if(!document.querySelector('.crm-form iframe'))return;
  if(document.querySelector(`script[src="${SCRIPT_URL}"]`))return;
  const s=document.createElement('script');s.src=SCRIPT_URL;s.async=true;document.body.append(s);
}
