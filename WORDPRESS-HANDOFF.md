# WordPress / Elementor handoff

## SEO values

The mockup has route-specific titles, descriptions, canonicals, Open Graph/Twitter metadata, and LocalBusiness JSON-LD in `app.js`. When rebuilding in WordPress, move these values into the site's SEO plugin or the page SEO fields so they are rendered in the initial HTML.

The mockup canonical host is `https://glamorgan-mock-up.vercel.app`. Replace it with the final WordPress domain before launch. Keep the comparison routes (`/direction-a/`, `/direction-b/`, `/direction-c/`) out of the production sitemap and set them to `noindex,follow` or remove them.

## Shared business schema

- Business: Glamorgan Heating & Cooling
- Phone: +1 518-723-0392
- Address: 1 Industrial Park Dr #10, Mechanicville, NY 12118
- Hours: 24/7
- Facebook: https://www.facebook.com/GlamorganHeatingCoolingAndPlumbing/
- Instagram: https://www.instagram.com/glamorganhvac/
- Google Maps: the address links in the header, footer, and Contact page

Use one Organization/HVACBusiness schema instance site-wide, then add page-specific BreadcrumbList schema if the SEO plugin supports it. Keep exactly one H1 per page; the mobile audit confirms the current routes meet that requirement.

## Mobile acceptance checks

Check Elementor at 390px and 768px widths after transfer:

- Header remains readable and the sticky Call / Request Service / Menu bar does not cover form controls.
- Hero images keep their subject centered and do not create horizontal overflow.
- Every page keeps one visible H1, readable body text, and a usable phone link.
- Mobile menu opens, traps focus, and closes with the close control or Escape.
- Contact form labels and validation remain visible above the sticky action bar.

## Redesign drafts pipeline (wordpress/)

The 19 mockup routes are rebuilt as **Draft** pages on www.glamorgan-hvac.com (slugs start with `gh-redesign`,
ids in `wordpress/pages.json`). Nothing is published; no live page, menu, template, plugin or global setting is touched.

1. `node server.mjs` (local mockup on :4173), then `node wordpress/capture-dom.mjs` - renders every route and saves its markup.
2. `node wordpress/convert.mjs` - converts the markup into Elementor JSON (classic sections + Heading, Text Editor,
   Image, Toggle and HTML widgets; mockup classes, ids and aria/data attributes are kept on the elements).
3. `node wordpress/build-css.mjs` / `build-js.mjs` - one stylesheet and one script built from the mockup files.
   The CSS is adapted for Elementor's wrappers: selectors are raised by one id (`:is(:root,#gh-rd)`) so the mockup
   wins over kit/theme rules, `details/summary` map to the Toggle widget, `a` also matches linked card sections,
   and structural selectors (`:first-child`, `a + b`, ...) are moved onto the widget wrappers (`css-structure.mjs`).
   `wordpress/css/compat.css` makes Elementor's wrappers layout-transparent (`display:contents`) on the front end.
4. `node wordpress/deploy.mjs [slug ...]` - uploads CSS/JS/review data to `wp-content/uploads/gh-redesign/` and writes
   each draft's Elementor data through Novamira. The PHP refuses any page that is not a `gh-redesign` draft.
   The stylesheet and script load from each draft's first (hidden) HTML widget, so they never load elsewhere.
5. QA: `node wordpress/tools/compare.mjs <widths> all --detail` compares each draft with its mockup route
   (heights, element positions/sizes/fonts/colours, overflow, console errors, failed requests);
   `tools/wp-shot.mjs` / `tools/mock-shot.mjs` take matching screenshots. Draft previews need a signed-in browser
   (`tools/preview-session.mjs` exchanges a Novamira one-time admin access link).

Known site-wide behaviour that is left untouched on purpose: the WhatConverts call-tracking script swaps the phone
number shown on the site, and the CookieYes privacy banner appears on first visit.
