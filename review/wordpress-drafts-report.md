# WordPress redesign drafts - completion report

All 19 routes of the approved mockup are rebuilt as **Draft** pages on www.glamorgan-hvac.com with native Elementor
widgets (Heading, Text Editor, Image, Toggle; HTML only for icons, the form embed and small scripted pieces).
Nothing is published or scheduled. Pipeline and commands: see `WORDPRESS-HANDOFF.md`.

## Route checklist

QA numbers are the draft's page height minus the mockup's at that width (pass = within 3px, no horizontal
overflow, no console errors or failed requests). Element positions, sizes, fonts and colours were also compared
(`wordpress/tools/compare.mjs`).

| Route | Draft title | Draft slug (ID) | Status | Elementor | Desktop QA (1440 / 1024) | Tablet / mobile QA (768 / 390 / 360) |
|---|---|---|---|---|---|---|
| `/` | GH Redesign Draft — Home | `gh-redesign-home` (20182) | draft | editable: 107 sections, 184 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/ac-services/` | GH Redesign Draft — Air Conditioning | `gh-redesign-ac-services` (20164) | draft | editable: 68 sections, 144 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+2px) |
| `/heating-services/` | GH Redesign Draft — Heating | `gh-redesign-heating-services` (20189) | draft | editable: 68 sections, 148 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/indoor-air-quality-services-in-clifton-park/` | GH Redesign Draft — Indoor Air Quality | `gh-redesign-indoor-air-quality-services-in-clifton-park` (20192) | draft | editable: 68 sections, 145 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/ductless-services/` | GH Redesign Draft — Ductless | `gh-redesign-ductless-services` (20195) | draft | editable: 68 sections, 147 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/plumbing-services/` | GH Redesign Draft — Plumbing | `gh-redesign-plumbing-services` (20198) | draft | editable: 68 sections, 144 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+2px) |
| `/other-hvac-services-in-clifton-park/` | GH Redesign Draft — Other Services | `gh-redesign-other-hvac-services-in-clifton-park` (20201) | draft | editable: 60 sections, 133 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/hvac-promotions-in-clifton-park/` | GH Redesign Draft — Promotions | `gh-redesign-hvac-promotions-in-clifton-park` (20204) | draft | editable: 56 sections, 128 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+2px) |
| `/hvac-blog/` | GH Redesign Draft — Blog | `gh-redesign-hvac-blog` (20207) | draft | editable: 52 sections, 115 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+3px) / pass (+2px) |
| `/reviews/` | GH Redesign Draft — Reviews | `gh-redesign-reviews` (20210) | draft | editable: 45 sections, 109 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+3px) / pass (+3px) |
| `/service-areas/` | GH Redesign Draft — Service Areas | `gh-redesign-service-areas` (20213) | draft | editable: 43 sections, 103 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/contact-us/` | GH Redesign Draft — Contact / Request Service | `gh-redesign-contact-us` (20216) | draft | editable: 42 sections, 103 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/about-us/` | GH Redesign Draft — About Us | `gh-redesign-about-us` (20431) | draft | editable: 60 sections, 126 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/hvac-careers-at-glamorgan/` | GH Redesign Draft — Careers | `gh-redesign-careers` (20432) | draft | editable: 75 sections, 137 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+3px) / pass (+3px) |
| `/hvac-financing-in-clifton-park-ny/` | GH Redesign Draft — Financing | `gh-redesign-financing` (20433) | draft | editable: 49 sections, 111 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/about-us/privacy-policy/` | GH Redesign Draft — Privacy Policy | `gh-redesign-privacy-policy` (20434) | draft | editable: 49 sections, 143 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/about-us/accessibility-statement/` | GH Redesign Draft — Accessibility Statement | `gh-redesign-accessibility-statement` (20435) | draft | editable: 50 sections, 127 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |
| `/terms-of-service/` | GH Redesign Draft — Terms of Service | `gh-redesign-terms-of-service` (20436) | draft | editable: 56 sections, 138 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+3px) / pass (+3px) |
| `/sitemap/` | GH Redesign Draft — Sitemap | `gh-redesign-sitemap` (20437) | draft | editable: 46 sections, 104 widgets | pass (+0px) / pass (+0px) | pass (+0px) / pass (+2px) / pass (+3px) |

## Interaction and accessibility checks (all 19 drafts, in Chrome)

- One h1 per page, no skipped heading levels, every image has alt text, no empty links.
- Internal links open the matching draft while previewing (they keep their live paths in the content).
- Home intro curtain clears; sticky header, "More" menu and page transitions work.
- Mobile menu: opens, moves focus inside, traps Tab, closes on Escape and returns focus.
- FAQ / "Read more" toggles: closed by default, open and close with the mouse and with Enter on the keyboard.
- Reviews: Home shows 3, the Reviews page shows 12 per page from the supplied data (not live).
- Contact: the LeadConnector form iframe loads and is sized by the vendor script (760px), as in the mockup. Not submitted.
- With reduced motion all content is visible; no horizontal overflow at any tested width.
- Elementor editor: the drafts open in the editor; headings, text and images select as editable widgets.

## Known differences and limits

- The site's call-tracking script (WhatConverts) swaps the phone number shown on the page; the content holds
  (518) 723-0392 as in the mockup. Left as is (site-wide tracking).
- The CookieYes privacy banner appears on first visit (site-wide). Left as is.
- Each draft carries its own copy of the redesigned header and footer (Elementor Canvas template). The site's global
  header/footer, menus, kit and theme settings are unchanged, so the new header/footer only appear on the drafts.
- Elementor's Container feature is off on the site (a global setting), so the layout uses classic sections.
- Some photos are used with different alt texts; each alt text has its own Media Library item that reuses the same
  uploaded file (tagged for the redesign).
- Live pages not in the mockup (for example Resources, All Services, Plumbing Promotions) were not built.

## Live site unchanged

Compared with the inventory taken before any draft was written: all 96 published pages have the same status, slug
and modified time. Homepage assignment, permalinks, theme, active plugins, Astra settings, Elementor kit and
templates, menus and Rank Math title settings match between the first and last check of this work.
