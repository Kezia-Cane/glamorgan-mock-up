# Active asset inventory

| File | Origin and use |
| --- | --- |
| `images/glamorgan-brand-kit.png` | Supplied brand kit, retained intact as design reference. |
| `images/glamorgan-sailboat-logo.jpeg` | Supplied full-size logo, retained intact and displayed on a deliberate near-black field in the header and footer. |
| `images/glamorgan-official-favicon.png` | Official supplied ship-crest favicon, copied intact and used as the site favicon. |
| `images/homepage-crew-mike-nick-tylor-christian.jpg` | Proposed Direction A hero, four distinct referenced technicians outside a home. |
| `images/homepage-crew-studio-mike-nick-tylor-christian.jpg` | Proposed Direction A full-width team feature, separate studio portrait of all four. |
| `images/homepage-nick-ac-visit.jpg` | Proposed homepage about-section photo, Nick inspecting outdoor cooling equipment. |
| `images/homepage-tylor-heating-diagnostics.jpg` | Proposed homepage heating work photo, Tylor diagnosing a furnace. |
| `images/homepage-mike-plumbing-repair.jpg` | Proposed homepage plumbing work photo, Mike repairing a sink drain. |
| `images/homepage-christian-consultation.jpg` | Proposed homepage consultation photo, Christian explaining an HVAC diagram. |
| `images/glamorgan-ocean-brand-background.jpg` | Supplied ocean/compass artwork, JPEG-optimized for selective Direction A dark sections. |
| `images/glamorgan-team-studio.png`, `images/glamorgan-hero-crew-home.png`, `images/glamorgan-home-consultation.png` | Earlier generated images still used by comparison directions or inner pages; no longer displayed on Direction A. |
| `images/glamorgan-tech-{ac,heating,plumbing}-v2.png` | Earlier images still used on inner pages; no longer displayed on Direction A. |
| `images/glamorgan-tech-{ac,heating,plumbing}.png` | Branded, reference-based technician photos used in service content sections and related-service cards. |
| `images/glamorgan-iaq-filter-reference.png` | New Indoor Air Quality hero photo based on character 1's face and uniform sheet. |
| `images/glamorgan-iaq-filter-install-reference.png` | New filter replacement scene based on character 3's reference sheet. |
| `images/glamorgan-iaq-uv-reference.png` | New ultraviolet air-treatment scene based on character 2's reference sheet. |
| `images/glamorgan-iaq-purifier-reference.png` | New air purifier and humidifier scene based on character 1's reference sheet. |
| `images/glamorgan-ductless-indoor-reference.png` | New Ductless hero photo based on character 4's reference sheet. |
| `images/glamorgan-ductless-outdoor-reference.png` | New outdoor mini-split service scene based on character 3's reference sheet. |
| `images/glamorgan-water-heater-reference.png` | New plumbing water-heater scene based on character 5's reference sheet. |
| `images/service-map-branded.png` | User-supplied Capital Region map with repeated branded sailboats; active homepage service-area image, copied intact. |
| `images/service-map-clean.png` | Earlier marker-free map revision, retained for comparison and rollback; no longer displayed. Prompt: `prompts/service-map-clean.txt`. |
| `images/service-map.webp` | Original local service-area map; still used on the Service Areas page and retained as the source for the edited homepage version. |
| `fonts/dm-sans-{400,500,600,700}.ttf` | Locally hosted DM Sans weights. |
| `fonts/libre-baskerville-{400,700}.ttf` | Locally hosted Libre Baskerville weights. |

The service icons are consistent inline SVG drawings in `app.js`. The new homepage reuses that icon set in a service list. The original character sheets were used only as image-generation references and were not copied into this site. The generic `technician-*` files have been removed; all inner-page service imagery now uses branded photos. No retired campaign graphics are loaded or kept in the active image directory.

`graphics/harbor-wave-lines.svg` and `graphics/sail-seam-lines.svg` are code-native decorative linework used as section backgrounds. They contain no text or photo content. The six proposed homepage photos were converted from generated PNGs to JPEG at quality 88, reducing their combined transfer size to about 2 MB. Generation prompts and the page-by-page replacement plan are documented in `../REBRAND-IMAGE-PLAN.md`; the local photo review sheet is `../review/home-photo-contact-sheet.html`.

Whole-site refresh supersedes the earlier active-use notes: old uniform images are no longer referenced by active page modules. See ../review/whole-site-replacements.md. Added tylor-air-filter.jpg, christian-ductless-service.jpg and mike-water-heater.jpg using the named character sheets, generated with the built-in image generator and JPEG optimized. Shared canvas-grain.svg and compass-rose.svg provide code-native brand surfaces.
