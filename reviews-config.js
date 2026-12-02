// Google rating summary and shared wording for the Home and Reviews pages.
// These two numbers are the values supplied for this site (not recalculated from the data file) and do not refresh automatically.
export const GOOGLE={
  rating:'4.9',
  count:446,
  url:'https://maps.app.goo.gl/ZZVG2wFJjHFnGCEh7',
  businessName:'Glamorgan Heating & Cooling'
};
export const SORT_NOTE='Reviews are shown in list order, not sorted by date or rating.';

// Summary block: text-only "Google" attribution (no logo asset is in the project) linking to the listing.
export function summaryHTML(){
  return `<a class="rv-summary" href="${GOOGLE.url}" target="_blank" rel="noopener noreferrer">
    <span class="rv-summary-brand" aria-hidden="true">Google</span>
    <span class="rv-summary-score" aria-hidden="true">${GOOGLE.rating}</span>
    <span class="rv-summary-stars" aria-hidden="true">★★★★★</span>
    <span class="rv-summary-text"><strong>${GOOGLE.rating} out of 5 stars</strong><span>${GOOGLE.count} Google reviews</span></span>
    <span class="lp-visually-hidden"> View ${GOOGLE.businessName} on Google (opens in a new tab)</span>
  </a>`;
}
