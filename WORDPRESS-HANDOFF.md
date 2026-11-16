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
