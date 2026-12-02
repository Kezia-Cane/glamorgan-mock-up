// Toggles the compact state of the sticky header (see sticky-header.css).
// Hysteresis keeps it from flickering near the threshold; work is batched into one frame per scroll burst.
const COMPACT_AFTER=140,EXPAND_BEFORE=48;
export function setupStickyHeader(){
  const header=document.querySelector('.gh-page .gh-header');
  if(!header)return;
  let compact=false,queued=false;
  const update=()=>{
    queued=false;
    const y=window.scrollY;
    const next=compact?y>EXPAND_BEFORE:y>COMPACT_AFTER;
    if(next!==compact){compact=next;header.classList.toggle('is-compact',compact)}
  };
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
  // A restored scroll position (refresh, Back) should start in the right state without animating.
  header.classList.add('hdr-instant');update();requestAnimationFrame(()=>requestAnimationFrame(()=>header.classList.remove('hdr-instant')));
}
