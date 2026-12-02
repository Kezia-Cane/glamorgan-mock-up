// Rewrites mockup selectors whose meaning depends on sibling structure (:first-child, :nth-child(), a + b, ...)
// so they still hold once each leaf element sits inside its own Elementor widget wrapper.
//   widget leaf:  .elementor-element > .elementor-widget-container > [.rd-line >] leaf
// The structural part is moved onto the widget element; everything is wrapped in :where() and the original
// weight is added back with never-matching :not() parts, so the rule's specificity is unchanged.

const STRUCT=/:(first-child|last-child|only-child|first-of-type|last-of-type|only-of-type|nth-child\([^)]*\)|nth-last-child\([^)]*\)|nth-of-type\([^)]*\)|nth-last-of-type\([^)]*\))/g;
const W='.elementor-element';
const C='.elementor-widget-container';

// split a complex selector into compounds and combinators (top level only)
export function tokenize(sel){
  const parts=[];let cur='',d=0;
  for(let i=0;i<sel.length;i++){
    const ch=sel[i];
    if(ch==='('||ch==='[')d++;else if(ch===')'||ch===']')d--;
    if(d===0&&(ch==='>'||ch==='+'||ch==='~'||ch===' ')){
      // collapse whitespace around combinators
      let j=i,comb=' ';
      while(j<sel.length&&/[\s>+~]/.test(sel[j])){if(sel[j]!==' '&&sel[j]!=='\n'&&sel[j]!=='\t')comb=sel[j];j++}
      if(cur){parts.push(cur);cur=''}
      if(parts.length&&j<sel.length)parts.push({comb});
      i=j-1;continue;
    }
    cur+=ch;
  }
  if(cur)parts.push(cur);
  return parts;
}
const join=parts=>parts.map(p=>typeof p==='string'?p:(p.comb===' '?' ':p.comb)).join('');

// specificity of one compound (ids, classes/attrs/pseudo-classes, types); :where() counts 0, :is/:not/:has count their max arg
export function spec(compound){
  let a=0,b=0,c=0;
  let s=compound.replace(/::?(before|after|first-line|first-letter|placeholder|selection|marker|backdrop|-webkit-[\w-]+)(\([^)]*\))?/g,m=>{c++;return ''});
  s=s.replace(/:where\((?:[^()]|\([^()]*\))*\)/g,'');
  s=s.replace(/:(is|not|has)\(((?:[^()]|\([^()]*\))*)\)/g,(m,k,inner)=>{let best=[0,0,0];for(const alt of inner.split(',')){const sp=complexSpec(alt.trim());if(sp[0]>best[0]||(sp[0]===best[0]&&(sp[1]>best[1]||(sp[1]===best[1]&&sp[2]>best[2]))))best=sp}a+=best[0];b+=best[1];c+=best[2];return ''});
  s=s.replace(/#[\w-]+/g,()=>{a++;return ''});
  s=s.replace(/\.[\w-]+|\[[^\]]*\]|:[\w-]+(\([^)]*\))?/g,()=>{b++;return ''});
  if(/^[a-zA-Z][\w-]*/.test(s))c++;
  return [a,b,c];
}
function complexSpec(sel){let t=[0,0,0];for(const p of tokenize(sel))if(typeof p==='string'){const s=spec(p);t=[t[0]+s[0],t[1]+s[1],t[2]+s[2]]}return t}
export const weight=([a,b,c])=>':not(#rd-none)'.repeat(a)+':not(.rd-none)'.repeat(b)+':not(rd-none)'.repeat(c);
const splitPseudoEl=comp=>{const m=comp.match(/::?(before|after|placeholder|selection|marker|first-line|first-letter|-webkit-[\w-]+)(\([^)]*\))?$/);return m?[comp.slice(0,m.index),m[0]]:[comp,'']};
// The element is reachable either as itself (a section, or an element inside text) or as a widget leaf.
const asLeaf=(widgetPart,leafPart)=>[`${widgetPart}>${C}>${leafPart}`,`${widgetPart}>${C}>.rd-line>${leafPart}`];

function fixCompound(comp){
  // structural pseudo-classes on this compound
  const [body,pe]=splitPseudoEl(comp);
  // structural parts already placed inside :where()/:is() groups are left alone
  const top=body.replace(/:(where|is|not|has)\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/g,'');
  if(!top.match(STRUCT))return comp;
  const structs=top.match(STRUCT);
  let rest=body;for(const x of structs)rest=rest.replace(x,'');rest=rest||'*';
  const st=structs.join('');
  // a widget leaf takes its position from the widget; anything else keeps its own position
  const alts=[...asLeaf(W+st,'*'),`:not(${C},.rd-line)>*${st}`];
  return `${rest}:where(${alts.join(',')})${':not(.rd-none)'.repeat(structs.length)}${pe}`;
}

function fixSiblings(parts){
  // find the last sibling combinator; rewrite "L (+|~) R" into a :where() of the possible wrapper layouts
  for(let i=parts.length-2;i>0;i--){
    const p=parts[i];
    if(typeof p!=='object'||(p.comb!=='+'&&p.comb!=='~'))continue;
    const L=parts[i-1],R=parts[i+1];
    if(typeof L!=='string'||typeof R!=='string')continue;
    const [Rb,Rpe]=splitPseudoEl(R);
    const Lw=`:is(${L},${W}:has(>${C}>${L},>${C}>.rd-line>${L}))`;
    const cmb=p.comb;
    const alts=[`${Lw}${cmb}${Rb}`,...asLeaf(`${Lw}${cmb}${W}`,Rb)];
    const ws=weight(spec(L).map((v,k)=>v+spec(Rb)[k]));
    const merged=`*:where(${alts.join(',')})${ws}${Rpe}`;
    // whatever came before L is kept as an ancestor context (descendant combinator)
    const before=parts.slice(0,i-1);
    if(before.length&&typeof before[before.length-1]==='object')before.pop();
    const after=parts.slice(i+2);
    const out=[...before];if(out.length)out.push({comb:' '});out.push(merged);out.push(...after);
    return fixSiblings(out);
  }
  return parts;
}

export function fixStructure(sel){
  if(!/[+~]|:(first|last|only|nth)/.test(sel))return sel;
  let parts=tokenize(sel);
  parts=parts.map(p=>typeof p==='string'?fixCompound(p):p);
  parts=fixSiblings(parts);
  return join(parts);
}
