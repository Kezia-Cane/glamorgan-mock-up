# Glamorgan local mockup: QA checklist (2026-11-29)

Tested locally at http://127.0.0.1:4173/ in headless Microsoft Edge (Chromium). The tests were automated and measured, and I also checked screenshots by eye. Widths covered: 1440, 1024, 768, 390 and 360px. The sticky header was also tested at 430px. Nothing was committed, pushed or deployed, and WordPress was not changed.

## What every page was checked for (all 19 pages × 5 widths: 95 of 95 passed)

| Check | Result |
|---|---|
| Console errors and uncaught exceptions | None |
| Failed or 4xx/5xx local requests, broken images | None |
| Horizontal overflow | None |
| Exactly one h1; every image has alt text; no duplicate ids; every link has an accessible name | Pass |
| New-tab links use `rel="noopener"` | Pass |
| Phone links all dial (518) 723-0392 | Pass |
| FAQ `<details>` open and close | Pass on every page that has them |
| Home review carousel advances; Reviews page pagination advances | Pass |
| Desktop "More" menu opens with the keyboard | Pass |
| Every "Request service" link goes to /contact-us/ | Pass |
| Text contrast of body text and links (WCAG 4.5:1) | Pass after two fixes (see below) |
| Brand artwork overlapping text or controls, or mostly off-screen | None |
| Section content clipped at a section edge | None. The Service Areas map extends 1px past its section at 360px, a rounding difference that isn't visible. |
| Sticky header (6 widths, 1,433 checks) | Pass |
| Footer and sitemap links (33 targets) render a real page | Pass |
| Curtain: links, service cards, mobile menu, Back/Forward, rapid clicks | Pass |
| Curtain is skipped for anchors, phone, email, external links, downloads and new tabs | Pass |
| Keyboard: Tab order, visible focus on every stop, Enter on links | Pass |
| Reduced motion: no curtain, content shows in about 35ms | Pass |

## Page by page

| Page | Navigation, sticky header, mobile menu | Curtain and hero | Backgrounds and artwork | Interactive | Notes |
|---|---|---|---|---|---|
| Home | ✓ | ✓ (intro on direct load) | ✓ | Carousel, service rows | Hero row gap fixed on tablet and phone (the info card was clipped by 42px) |
| Air Conditioning | ✓ | ✓ | ✓ | FAQ | "Ask our team" link contrast fixed |
| Heating | ✓ | ✓ | ✓ | FAQ | Same link fix |
| Indoor Air Quality | ✓ | ✓ | ✓ | FAQ | Same link fix |
| Ductless | ✓ | ✓ | ✓ | FAQ | Same link fix |
| Plumbing | ✓ | ✓ | ✓ | FAQ | Same link fix |
| Other Services | ✓ | ✓ | ✓ | n/a | Same link fix |
| Promotions / Options | ✓ | ✓ | ✓ | FAQ | |
| Blog | ✓ | ✓ | ✓ | Article cards | |
| Reviews | ✓ | ✓ | ✓ | Pagination | |
| Service Areas | ✓ | ✓ | ✓ | Map | 1px map rounding at 360px |
| Contact / Request Service | ✓ | ✓ | ✓ | **LeadConnector form** | See the form section below |
| About Us | ✓ | ✓ | ✓ | Links | Wording approval pending (see utility-pages-inventory.md) |
| Careers | ✓ | ✓ | ✓ | n/a | Application form not connected (deliberately not the service form) |
| Financing | ✓ | ✓ | ✓ | Apply Now | "Apply Now" button contrast fixed |
| Privacy Policy | ✓ | ✓ | ✓ | "On this page" list stays visible while scrolling | Approval pending |
| Accessibility Statement | ✓ | ✓ | ✓ | "On this page" list stays visible while scrolling | Approval pending |
| Terms of Service | ✓ | ✓ | ✓ | "On this page" list stays visible while scrolling | Approval pending |
| Sitemap | ✓ | ✓ | ✓ | 19 links | Built from site-routes.js |

## Request Service form (LeadConnector form 53Tf3isIO5f38xgUJAyQ)

- **Where it appears:** Only the Contact page had a service-request form, and that is now the CRM embed. No other page had an inline service form.
- **Shared code:** One module, `crm-form.js`, renders the iframe. It allows one copy per page and loads `form_embed.js` once.
- **Removed:** The old fields, the "this local preview cannot submit" message and its handler, and 11 unused legacy page builders in app.js.
- **Loading:** The iframe and the script both returned 200 at every width, and the console was clean.
- **Resizing:** The script resizes the iframe to 760–940px depending on width.
- **Focus:** Clicking a field moves focus into the form.
- **Position:** The top of the form lands below the sticky header. The page has room for the end of the form to scroll above the mobile action bar.
- **Width:** No horizontal scrolling. On phones the form uses the full content width.
- **Load stability:** While it loads, the script briefly makes the iframe absolutely positioned. The form panel now reserves the form's height until the script's wrapper appears, so the page no longer collapses by about 665px and then jumps. A small shift of about 50px remains while the vendor script settles on its final height.
- **Around the form:** The "Request service" heading is above it. Below it are links to the Privacy Policy and Terms of Service, and the phone number.
- **No submission:** The form was never submitted.

## Fixed during this QA

1. **Contact grid on phones:** The `10%` row gap overflowed the section and clipped the line under the form. It now uses a fixed 44px row gap.
2. **Home hero on tablet and phone:** The `4%` row gap clipped the "Close to home" card. It now uses a fixed 30px row gap.
3. **"Ask our team" link:** The contrast was 4.3:1 on teal sections. The colour is darker now.
4. **Financing "Apply Now" button:** The blue link colour on gold was 3.8:1. It is now navy on gold.
5. **Contact artwork:** The coastal piece could flash behind the contact details while the form loaded. This is fixed by reserving the form's height.
6. **Sticky-safe overflow:** Sections and the inner-page `main` now use `overflow:clip`, which keeps the background art contained without breaking sticky positioning. This is what lets the "On this page" list stay visible on policy pages.

## Could not be verified here

- **Form submission and CRM routing:** No test lead was created. A submission test needs an approved test contact, and should confirm the lead, its notifications and the SMS-consent capture in LeadConnector.
- **Inside the form:** It is cross-origin, so its field validation and behaviour could only be checked visually. During my test the phone field showed the Philippines flag, which suggests it defaults to the visitor's location, but this is a guess. Set US as the default country in the form builder. The SMS consent text in the form says "Glamorgan Heating, Cooling and Plumbing".
- **Form styling:** The light-blue background, inner card width and blue Submit button are set in LeadConnector. On phones the form's own side padding makes its card narrow. Adjust the form width and padding in the form builder if you want it wider.
- **Cookie consent:** `data-cookie-consent="true"` with the "auto" provider was kept as supplied. It showed no consent prompt during testing.
- **Other browsers and devices:** Real iPhone/Safari, Android Chrome and Firefox were not tested. Everything was tested in Chromium.
- **Screen readers:** Not tested. Only keyboard and semantics were checked.
- **Back/Forward page cache:** The headless browser always reloaded the page, so restoring from the browser's page cache was not exercised. Code handles that case.
- **External destinations:** Facebook, Instagram, Google Maps, ServiceFinance, BLS and W3C were checked as URLs only. They were not opened.
- **Legal and company wording:** Still awaiting your approval. See utility-pages-inventory.md.
