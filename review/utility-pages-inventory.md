# Glamorgan mockup: live-site inventory and new pages

Live site read on 2026-11-29 (public pages, raw HTML). All seven live references loaded, including the Accessibility Statement and the Sitemap. WordPress was not accessed or changed.

## Pages built

| Live page | Local page | Content source | Footer placement | Needs approval |
|---|---|---|---|---|
| /about-us/privacy-policy/ | /about-us/privacy-policy/ | Live text, verbatim | Utility row | See Privacy notes |
| /about-us/accessibility-statement/ | /about-us/accessibility-statement/ | Live text, verbatim | Utility row | See Accessibility notes |
| /terms-of-service/ | /terms-of-service/ | Live text, verbatim | Utility row | See Terms notes |
| /sitemap/ | /sitemap/ | Generated from `site-routes.js` (local pages only) | Utility row | None. It lists only pages that exist locally. |
| /about-us/ | /about-us/ | Live text, condensed (see notes) | Explore column, header "More", mobile menu | See About notes |
| /hvac-careers-at-glamorgan/ | /hvac-careers-at-glamorgan/ | Live text, verbatim | Explore column, header "More", mobile menu | See Careers notes |
| /hvac-financing-in-clifton-park-ny/ | /hvac-financing-in-clifton-park-ny/ | Live text, verbatim | Explore column, header "More", mobile menu | See Financing notes |

## Wording that needs approval

### Privacy Policy
1. The live text says the site is "accessible from **glamorganhvac.com**", but the real domain is **glamorgan-hvac.com**. This is kept verbatim and should be corrected by the owner.
2. "Subscribe to our newsletter": no newsletter sign-up exists on the live site or the mockup. Confirm whether this applies.
3. "You may consult this list…" refers to a list of advertising partners that does not exist on the page.
4. The CCPA and GDPR sections use generic template language, for example "we have one month to respond" and "We may charge you a small fee". These are legal commitments and need review by the owner or their counsel.
5. Typos are kept verbatim:
   - "under certain conditions.." (two periods)
   - "please contact us ." (space before the period)
   - "…and telephone number" has no closing period
   - "All hosting companies do this and a part of hosting services’ analytics."
6. The SMS help contact (info@glamorgan-hvac.com and (518) 723-0392) comes from the live page. Confirm the address is monitored.
7. "Data Security" is plain text on the live page. It is shown here as its own heading for readability.

### Accessibility Statement
1. The live text says "partially conformant with WCAG 2.1 level AA". The mockup has not been formally audited, so this claim needs confirmation.
2. The live text lists measures: accessibility in the mission statement, internal policies, procurement, staff training, goals, and formal QA. These are organisational commitments. Confirm each one is true.
3. Stated response times: feedback within 2 business days, user comments repaired within 10 business days, documents converted within 3 business days. Confirm all three.
4. "Comments from Users" and "Archived Documents" are listed as limitations, but the site has neither.
5. The feedback contact is Nick@glamorgan-hvac.com. This is a personal mailbox. Confirm it, or switch to a shared address.
6. The domain is written as glamorganhvac.com here too (it should be glamorgan-hvac.com).
7. The social handles read "@ Glamorgan Heating & Cooling" with no link and are not real handles. The Yelp listing is not linked anywhere else in the mockup.

### Terms of Service
1. The live date is "Last Updated: August 5, 2025". It is kept as published and should be updated when the text is next approved.
2. "Competitive warranty": the workmanship warranty has no defined terms.
3. The cancellation fees in "at least 24 hours… to avoid potential cancellation fees" are unspecified.
4. Accepted payment methods: Discover, Visa, American Express, Master Card and Cash. Cheques and financing are not mentioned.
5. The contact block uses support@glamorgan-hvac.com and a share.google map link. The live tel: link contained a space; the mockup uses tel:5187230392.
6. "Customer Responsibilities" and "Website Use" are plain lines on the live page. They are shown here as lists.

### About Us (condensed from the live page)
1. The H1 is "About Glamorgan Heating & Cooling". The live H1 reads "About Us Glamorgan Heating & Cooling".
2. Sentences that repeat the keyword "About Us" were removed, for example "This About Us section reflects…".
3. Four promotional paragraphs were omitted:
   - "Welcome to…"
   - "When you choose… legacy… spans generations"
   - "people-first approach…"
   - "This About Us section is more than…"

   They can be restored if wanted.
4. Statements that conflict:
   - "Established in 2022" against "years of dedicated service" and "a legacy… that spans generations" (omitted).
   - "collective experience of 20 years" is kept. Confirm the figure.
5. The family story is in the first person, written by the founder. It is shown as "From the Glamorgan family story". Confirm whether to attribute it to Nick Hitt by name.
6. Not carried over:
   - The live page's 60+ review excerpts. The mockup links to its Reviews page instead.
   - The H3 "About Our HVAC Company Serving Saratoga, Albany, Halfmoon, NY & Beyond", which is an SEO heading.

### Careers
1. The live application form is embedded, and its fields and destination could not be reviewed. The mockup shows a "not connected in this preview" notice in its place.
2. The live text says "fill out the application form above", which will only make sense once the form is connected.
3. Benefits are listed exactly as live: health and wellness, paid time off, company vehicles, bonuses and others. These are employment commitments and need HR confirmation.
4. The company name reads "Glamorgan Heating, Cooling and Plumbing" here but "Glamorgan Heating & Cooling" elsewhere.

### Financing
1. The "Apply Now" link goes to ServiceFinance with a dealer id and key in the URL. Confirm the link is current.
2. "Competitive interest rates", "transparent fee structures" and "quick approval" are lender claims. Confirm they can be used.
3. The H1 is the long SEO title copied verbatim. A shorter H1 is recommended after approval.

## Top-level live pages not built (and why)

| Live page | Reason |
|---|---|
| /hvac-resources-in-clifton-park-ny/ | The live page is only a list of nine links, and most of them point to pages that do not exist in the mockup. Build it once those resource pages exist. |
| /all-of-glamorgan-heating-cooling-services/ | Overlaps the mockup's home services list and its six service pages. It also lists more than 20 town pages. |
| /plumbing-promotions/ | A promotion landing page that points to an external promo site (promo.glamorgan-hvac.com). It needs current offer details. |

## Deeper live subpages not built (inventory only)

- **Air conditioning:** AC Repair, AC Maintenance, Air Conditioner Filter, AC Services (Clifton Park), AC Services in Malta
- **Heating:** Heat Pumps, Boilers, Water Heaters, Furnaces, Furnace Repair, Furnace Maintenance, Heater Repair
- **Indoor air quality:** Air Filtration, Indoor Air Pollution
- **Ductless:** Mini Splits, Mini Split Heat Pumps
- **Gas line (under Other Services):** Gas Line, Gas Leak Detection, Gas Line Inspection, Gas Line Repair, Gas Line To Fireplace, Gas Line Maintenance, Gas Line Replacement
- **Resources:** HVAC Installation, HVAC Repair, HVAC Services, HVAC Company, HVAC System, HVAC Terminology, HVAC FAQs, HVAC Troubleshooter, SEER Calculator
- **Location pages:** The live sitemap lists town pages such as Albany, NY.
- **Blog:** Individual blog posts.

## Live links not carried over

- **Yelp:** The live header and footer link to Yelp. The mockup links only to Facebook and Instagram. Confirm whether to add it.
- **Winter checklist:** Every live page links to app.glamorgan-hvac.com/winter-checklist. Its purpose is unknown.
- **Designer credit:** The live footer includes "Designed & Developed by: crewleads.com".
- **Map links:** Three different map links are in use: maps.app.goo.gl (two variants) and share.google.
