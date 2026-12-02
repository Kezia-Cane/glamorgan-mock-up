# Google Business Profile reviews: access check and setup plan (2026-12-01)

**Result: nothing was connected or changed.** No authorized, free and verified route exists in this project today, so the current reviews section is left intact.

## What the site uses today
- 10 static reviews in `site-data.json`, each with `name` and `text` only. There is no star rating, no date and no link back to Google.
- They are shown on the Reviews page (paged) and in the Home carousel.
- The text came from the live site's review excerpts. It was not fetched from Google.

## The listing the site points to (from the live site's own links, not verified with Google)
- Business: Glamorgan Heating & Cooling, 1 Industrial Park Dr #10, Mechanicville, NY 12118.
- Maps link used on the live site and in this mockup: place feature id `0x69142c6eef7295b1:0x16397bf6e3ee58f1` at 42.9078539, -73.6962438.
- Live "Review Us On Google" link: `https://g.page/r/CfFY7uP2ezkWEBM/review`.
- Only the authorized API can confirm the exact listing: `accounts.locations.list` while signed in as an owner or manager. I did not open or scrape any Google page.

## Access check
| Item | Finding |
|---|---|
| Credentials in this project | None. No OAuth client, tokens, API keys or service account. No Google Cloud, Vercel or GitHub tools installed. No `.gitignore` exists, so one must be added before any secret file is created. |
| API for reviews | Business Profile API v4: `GET https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/reviews` (Google docs read 2026-12-01). The pages I read name the review id, comment, reviewer, star rating, create time and reply. I did not read the field schema page, so confirm the reviewer display-name field there. |
| Access | Not self-serve. A Google Cloud project must be approved by submitting the "GBP API contact form" (Basic API Access). Quota shows 0 QPM until approved, then 300 QPM. The applicant must use an email listed as owner or manager of the profile, and the profile must be verified and active for 60+ days with a website listed. |
| Authentication | OAuth 2.0 with the `business.manage` scope, signed in by the profile owner or manager. The pages I read don't mention service accounts. |
| Fees | The pages state no fee, but the setup page says "If prompted, enable billing." Whether billing would be requested for this project is **uncertain**, which is a stop condition under your rules. |
| Google's rules on stored data | You may not pre-fetch, cache, index or store API content beyond short temporary storage (no more than 30 days), and it may not be altered or aggregated. A static copy of reviews in the repo would break this, so reviews must be fetched live, with a short cache. |
| Push notifications for new reviews | The pages I read don't describe one. |
| Hosting for the refresh | None provisioned. The mockup preview is Vercel-style (`vercel.json`) but has no linked project. Vercel's free Hobby plan is intended for non-commercial use (my understanding; verify), so a business site may need a paid plan. That is an uncertain charge. |

## Why I stopped
1. Approval is manual and not guaranteed, and it needs the profile owner's account. I can't verify access.
2. Billing might be requested while enabling the API.
3. The server-side step has no confirmed free, commercially permitted host.
4. Because stored copies are restricted, the site can't simply keep a refreshed JSON file.

The Places API (New) can return a few reviews, but it requires an active billing account with a payment method, so it was ruled out.

## No-cost options for you to decide
1. **Keep the current section and refresh it by hand** (no risk). Add a "See all reviews on Google" link to the verified profile. Without the API I can't add star ratings or dates and won't invent them.
2. **Apply for the free API access, then build the live feed** (only if approved and no billing is demanded). Steps:
   1. The profile owner or manager creates a Google Cloud project, without enabling billing, and notes the project number.
   2. They submit the GBP API contact form for Basic API Access. Wait for approval, confirmed by 300 QPM in the quota view.
   3. They create an OAuth client and authorize the `business.manage` scope. Gotcha: an OAuth app left in "Testing" issues refresh tokens that expire after 7 days (my understanding; verify), so plan for publishing the app. Google may review sensitive scopes.
   4. Run a small server-side function (candidate: Cloudflare Workers free plan, which I believe allows commercial use; verify) that holds the OAuth secrets as encrypted environment secrets, lists reviews, and returns only reviewer name, rating, date and text.
   5. Cache responses for a few hours (well under the 30-day limit). The page then calls only our own endpoint, so no visitor data goes to Google and no secrets are in browser code or the repo.
   6. The page shows loading, empty and error states. On error it links to the verified Google profile and says reviews could not be loaded.
   7. Add `.env*` and token files to `.gitignore` before any secrets exist.
3. **Third-party widgets or plugins**: excluded under your no-added-service rule.

## What I need from you
- Whether to keep the current reviews section for now (option 1).
- If you want option 2: the profile owner or manager must submit the access form. I can then build and test the live feed only once real access exists. Until then I can't verify automatic updates, so I won't claim them.
