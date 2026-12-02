// Converts each captured mockup page (wordpress/dist/dom/*.json) into Elementor data (wordpress/dist/elementor/<slug>.json).
// The mockup's class names are kept on the Elementor containers/widgets so its design CSS applies to the Elementor markup.
//   section / div / header / footer / nav / main  -> container (html_tag kept)
//   h1-h6                                          -> Heading widget
//   paragraphs, spans, lists, captions            -> Text Editor widget
//   img                                            -> Image widget (Media Library item when available)
//   details/summary                                -> Accordion widget (one item per <details>)
//   forms, buttons, svg icons, scripts mounts      -> small HTML widgets (only where interactivity or inline icons need it)
// Usage: node wordpress/convert.mjs [slug ...]
import {readFileSync,writeFileSync,readdirSync,mkdirSync,existsSync} from 'node:fs';
import {parseHTML} from 'linkedom';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
const here=dirname(fileURLToPath(import.meta.url));
const domDir=join(here,'dist','dom');
const outDir=join(here,'dist','elementor');mkdirSync(outDir,{recursive:true});
const media=existsSync(join(here,'dist','media-map.json'))?JSON.parse(readFileSync(join(here,'dist','media-map.json'),'utf8')):{};
const mediaAlt=existsSync(join(here,'dist','media-alt-map.json'))?JSON.parse(readFileSync(join(here,'dist','media-alt-map.json'),'utf8')):{};
const UPLOADS='/wp-content/uploads/gh-redesign';

const TRANSIENT=new Set(['intro-pending','intro-complete','reveal-enabled','scroll-reveal-child','is-visible','is-compact','hdr-instant','is-clamped','is-open']);
const INLINE=new Set(['a','span','strong','em','b','i','br','small','sup','sub','code','abbr','mark','u','s','time','wbr']);
const CONTAINER_TAGS=new Set(['header','footer','nav','main','section','article','aside']);
const HEADINGS=new Set(['h1','h2','h3','h4','h5','h6']);
const ARROW_PATH='M4 12h15m-6-6 6 6-6 6';
const stats={};
const bump=k=>stats[k]=(stats[k]||0)+1;
const uid=()=>randomBytes(4).toString('hex').slice(0,7);

const classesOf=el=>(el.getAttribute('class')||'').split(/\s+/).filter(c=>c&&!TRANSIENT.has(c));
const hasElementChildren=el=>[...el.childNodes].some(n=>n.nodeType===1);
const isEmptyNode=el=>!hasElementChildren(el)&&!(el.textContent||'').trim();
const isInlineOnly=el=>[...el.childNodes].every(n=>n.nodeType===3||n.nodeType===8||(n.nodeType===1&&INLINE.has(n.tagName.toLowerCase())&&isInlineOnly(n)));
const linkSetting=a=>({url:a.getAttribute('href')||'',is_external:a.getAttribute('target')==='_blank'?'on':'',nofollow:/nofollow/.test(a.getAttribute('rel')||'')?'on':'',custom_attributes:''});
// aria/role/data-* attributes are kept as Elementor custom attributes (key|value per line)
function attrsOf(el,skip=[]){
  const out=[];
  for(const {name,value} of [...el.attributes]){
    if(['class','id','style','href','target','rel','src','srcset','sizes','alt','width','height','loading','decoding','fetchpriority','tabindex'].includes(name)&&!skip.includes(name))continue;
    if(skip.includes(name))continue;
    if(name==='tabindex'){out.push(`tabindex|${value}`);continue}
    if(/^(aria-|role$|data-|hidden$|inert$)/.test(name))out.push(`${name}|${value}`);
  }
  return out.join('\n');
}
function commonSettings(el,kind){
  const s={};
  const cls=classesOf(el).join(' ');
  if(cls)s[kind==='container'?'css_classes':'_css_classes']=cls;
  if(el.id)s[kind==='container'?'_element_id':'_element_id']=el.id;
  const at=attrsOf(el);if(at)s._attributes=at;
  return s;
}
const SECTION_TAGS=new Set(['header','footer','nav','main','section','article','aside','div']);
// Elementor's Container feature is switched off on this site (and is a global setting), so layout elements are classic
// sections with one full-width column. The stylesheet makes those wrappers transparent (display:contents).
function container(el,children,isInner,extra={}){
  const tag=el.tagName.toLowerCase();
  const settings={layout:'full_width',gap:'no',structure:'10',html_tag:SECTION_TAGS.has(tag)?tag:'div',...commonSettings(el,'container')};
  if(settings.css_classes==null)delete settings.css_classes;
  // tags a section cannot render (li, ul, figure, ...) keep a marker class so the mockup's type selectors still match
  if(!SECTION_TAGS.has(tag)&&tag!=='a'){settings.css_classes=((settings.css_classes||'')+' rd-t-'+tag).trim();const role={ul:'list',ol:'list',li:'listitem',figure:'figure',blockquote:'blockquote'}[tag];if(role&&!/(^|\n)role\|/.test(settings._attributes||''))settings._attributes=((settings._attributes?settings._attributes+'\n':'')+'role|'+role)}
  let kids=children;
  if(extra.link){
    // Elementor sections cannot be links: a stretched, labelled link covers the card instead
    const a=extra.linkEl;const label=(a.textContent||'').replace(/\s+/g,' ').trim();
    const ext=a.getAttribute('target')==='_blank';
    const cover=`<a class="rd-cover" href="${extra.link.url}"${ext?' target="_blank" rel="noopener noreferrer"':''} aria-label="${label.replace(/"/g,'&quot;')}"></a>`;
    kids=[...children,widget('html',{html:cover,_css_classes:'rd-cover-widget'})];
    settings.css_classes=((settings.css_classes||'')+' rd-linked').trim();
  }
  bump('section');
  const column={id:uid(),elType:'column',isInner,settings:{_column_size:100,_inline_size:null},elements:kids};
  return {id:uid(),elType:'section',isInner,settings,elements:[column]};
}
function widget(widgetType,settings,extra={}){bump('widget:'+widgetType);return {id:uid(),elType:'widget',widgetType,settings,elements:[],...extra}}
const htmlWidget=(markup,el)=>{const s={html:markup};if(el){const cls=classesOf(el).join(' ');if(cls)s._css_classes='rd-html '+cls;else s._css_classes='rd-html'}return widget('html',s)};

function stripArrowSvgs(el){
  // An arrow icon inside a link becomes a CSS class (rd-arrow-after); the arrow is drawn with a mask in the stylesheet.
  let found=false;
  for(const svg of [...el.querySelectorAll('svg')]){const p=svg.querySelector('path');if(p&&p.getAttribute('d')===ARROW_PATH){svg.remove();found=true}}
  return found;
}
function imageWidget(img,linkEl){
  const src=img.getAttribute('src')||'';
  // Elementor prints the Media Library alt, so each (photo, alt) pair has its own library item (tools/run-alt-variants.mjs)
  const m=mediaAlt[src+'|'+(img.getAttribute('alt')||'')]||media[src];
  const settings={image:{url:m?m.url:UPLOADS+src,id:m?m.id:'',size:'',alt:img.getAttribute('alt')||'',source:'library'},image_size:'full',...commonSettings(img,'widget')};
  if(linkEl){settings.link_to='custom';settings.link=linkSetting(linkEl);const cls=classesOf(linkEl).join(' ');settings._css_classes=((settings._css_classes||'')+' '+cls).trim()}
  else settings.link_to='none';
  const w=widget('image',settings);
  w.__alt=img.getAttribute('alt')||'';
  return w;
}
function textWidget(markup,el){
  const s={editor:markup};
  return widget('text-editor',s);
}
function leafText(el){
  // keep the element (tag, classes, attributes) inside the Text Editor so the mockup's own selectors still match
  const tag=el.tagName.toLowerCase();
  const clone=el.cloneNode(true);
  if(stripArrowSvgs(clone)){clone.setAttribute('class',(classesOf(clone).concat('rd-arrow-after')).join(' '))}
  clone.removeAttribute&&[...clone.attributes].forEach(a=>{if(a.name==='style')clone.removeAttribute('style')});
  let outer=clone.outerHTML.replace(/\s*\n\s*/g,' ');
  if(INLINE.has(tag))outer=`<div class="rd-line">${outer}</div>`;
  return textWidget(outer,el);
}
function accordionWidget(details){
  const summary=details.querySelector('summary');
  const title=(summary?summary.textContent:'').replace(/[＋+−]\s*$/,'').trim();
  const body=[...details.childNodes].filter(n=>n!==summary).map(n=>n.nodeType===1?n.outerHTML:(n.textContent||'')).join('').trim();
  const s={tabs:[{_id:uid(),tab_title:title,tab_content:body}],title_html_tag:'div',...commonSettings(details,'widget')};
  // the mockup draws either its own "＋" (a span in the summary) or the browser's disclosure triangle
  const plus=summary&&summary.querySelector('span');
  s._css_classes=((s._css_classes||'')+' rd-details '+(plus?'rd-plus':'rd-marker')).trim();
  return widget('toggle',s);
}
function isComplexLink(a){
  return [...a.children].some(c=>{const t=c.tagName.toLowerCase();return !INLINE.has(t)||c.getAttribute('class')});
}

function convertNode(el,isInner=true){
  const tag=el.tagName.toLowerCase();
  if(['script','style','noscript'].includes(tag))return null;
  if(['svg','button','form','iframe','input','select','textarea','label'].includes(tag)){bump('html-fallback:'+tag);return htmlWidget(el.outerHTML.replace(/\s*\n\s*/g,' '),null)}
  if(el.hasAttribute('hidden')||(isEmptyNode(el)&&tag!=='img'&&!el.id)){if(isEmptyNode(el)&&!el.attributes.length)return null;bump('html-fallback:empty');return htmlWidget(el.outerHTML,null)}
  if(tag==='img')return imageWidget(el,null);
  if(HEADINGS.has(tag)){
    const clone=el.cloneNode(true);
    const s={title:clone.innerHTML.replace(/\s*\n\s*/g,' ').trim(),header_size:tag,...commonSettings(el,'widget')};
    return widget('heading',s);
  }
  if(tag==='details')return accordionWidget(el);
  if(tag==='a'){
    const kids=[...el.children];
    if(kids.length===1&&kids[0].tagName.toLowerCase()==='img'&&!(el.textContent||'').trim())return imageWidget(kids[0],el);
    if(el.querySelector('svg')){const arrowOnly=[...el.querySelectorAll('svg')].every(s=>{const p=s.querySelector('path');return p&&p.getAttribute('d')===ARROW_PATH});if(!arrowOnly&&!isComplexLink(el)){bump('html-fallback:a-svg');return htmlWidget(el.outerHTML.replace(/\s*\n\s*/g,' '),null)}}
    if(isComplexLink(el)){
      const children=convertChildren(el);
      return container(el,children,isInner,{link:linkSetting(el),linkEl:el});
    }
    return leafText(el);
  }
  if((tag==='ul'||tag==='ol')&&[...el.children].every(li=>li.tagName.toLowerCase()==='li'&&isInlineOnly(li))){return leafText(el)}
  if(tag==='table'){return htmlWidget(el.outerHTML,null)}
  // text leaves
  if(!hasElementChildren(el)||(isInlineOnly(el)&&!['div','section','nav','header','footer','main','figure','article','aside','ul','ol','li'].includes(tag))){
    return leafText(el);
  }
  if(isInlineOnly(el)&&['li','div'].includes(tag)&&(el.textContent||'').trim()){
    // a div/li that holds only text and inline markup
    return leafText(el);
  }
  // container with structure
  const children=convertChildren(el);
  return container(el,children,isInner);
}
function convertChildren(el){
  const out=[];
  let run=[];
  const flush=()=>{const txt=run.map(n=>n.nodeType===3?n.textContent:n.outerHTML).join('').trim();if(txt)out.push(textWidget(`<div class="rd-line">${txt.replace(/\s*\n\s*/g,' ')}</div>`,null));run=[]};
  for(const n of [...el.childNodes]){
    if(n.nodeType===3){if(n.textContent.trim())run.push(n);continue}
    if(n.nodeType!==1)continue;
    const t=n.tagName.toLowerCase();
    if(INLINE.has(t)&&t!=='a'&&isInlineOnly(n)&&(el.textContent||'')&&[...el.childNodes].some(x=>x.nodeType===3&&x.textContent.trim())){run.push(n);continue}
    flush();
    const c=convertNode(n,true);if(c)out.push(c);
  }
  flush();
  return out;
}

const only=process.argv.slice(2);
for(const f of readdirSync(domDir).filter(f=>f.endsWith('.json'))){
  const slug=f.replace(/\.json$/,'');
  if(only.length&&!only.includes(slug))continue;
  const page=JSON.parse(readFileSync(join(domDir,f),'utf8'));
  const {document}=parseHTML(`<!doctype html><html><body>${page.html}</body></html>`);
  const root=document.body.firstElementChild;
  for(const k of Object.keys(stats))delete stats[k];
  const children=convertChildren(root);
  const top=container(root,children,false);
  top.settings.css_classes=classesOf(root).join(' ');
  writeFileSync(join(outDir,slug+'.json'),JSON.stringify({slug,path:page.path,title:page.title,description:page.description,pageClass:page.pageClass,data:[top]}));
  console.log(slug.padEnd(48),JSON.stringify(stats));
}
