# SEO pass, December 2026

Full technical, on-page, structured data, local and AI-search pass on hararefridgerepairs.co.zw, plus 10 new pages. No page, section, text, image or link was removed. The keyword map is in [keyword-map.md](keyword-map.md).

## The site

- **Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, `output: "export"`. Every page is static HTML built at deploy time, so all copy, metadata and JSON-LD are in the HTML the server sends. Hosted on Vercel.
- **Routing:** `app/[slug]` serves services, fridge types, brands and guides; `app/problems/[slug]`, `app/areas/[slug]` and `app/commercial-fridge-repairs/[slug]` serve the rest. Every URL is listed in `lib/routes.ts`, which feeds `app/sitemap.ts`.
- **Metadata:** `lib/seo.ts` (`pageMetadata`, schema helpers) and `app/layout.tsx` (site-wide defaults, LocalBusiness and WebSite JSON-LD).
- **Audience:** households and businesses in Harare, Zimbabwe, English (`en-ZW`). Fridge-only, mobile (no street address), 24/7. Live URL `https://hararefridgerepairs.co.zw`.
- **Pages:** 296 indexable pages after this pass: home, 13 services, 27 fridge types, 5 business types, 26 brands, 23 fault guides, 4 regions + 166 suburbs, 18 guides (including the "near me" page), 5 hubs, about, contact, booking, FAQ, reviews, tips and two legal pages.

## Issues found and their status

| Issue | Severity | Status |
|---|---|---|
| `main` was missing open PRs #2 to #4 (49 pages); the live domain was serving an unmerged branch | High | Fixed: this pass was built on top of PR #4 and pushed to `main`, so `main` now holds every page |
| No analytics or Search Console verification | High | Placeholders added; owner must set the IDs in Vercel |
| 166 suburb pages are about 6% unique text | High | Needs the owner: real job notes or photos per suburb |
| /fridge-repairs competed with the home page for "fridge repairs Harare" | Medium | Fixed: retitled to "fridge repair service" |
| 85 titles longer than about 60 characters | Medium | Fixed |
| 12 meta descriptions cut short (under 130 characters) by the length trimmer | Medium | Fixed |
| Guides had no Article markup or og:type article | Medium | Fixed (17 guides) |
| No direct answers on service, brand, type or home pages | Medium | Fixed (short answer block on 105 pages) |
| Photos served as JPEG only | Medium | Fixed: WebP copies (about 45% smaller), JPEGs kept |
| No caching headers for photos and icons | Low | Fixed in `vercel.json` |
| No llms.txt | Low | Fixed: `/llms.txt`, generated from the content |
| AI crawlers not named in robots.txt (they were allowed by `*`) | Low | Fixed: named explicitly |
| www and http duplicates | Medium | Needs the owner to confirm in Vercel Domains (see below) |
| Overlap: /water-dispenser-fridge-repairs and /problems/fridge-ice-maker-not-working | Low | Flagged: service vs symptom; keep, link both ways |
| Overlap: /under-counter-fridge-repairs, /prep-table-fridge-repairs and /underbar-fridge-repairs | Low | Flagged: titles already differ; watch Search Console |
| Overlap: /protect-fridge-from-power-cuts, /fridge-guard-guide, /fridge-power-surge-repairs | Low | Flagged: advice vs product guide vs service; cross-linked |
| PR #1 (another thread) adds pages that #2 to #4 and this pass now cover | Low | Left open, unmerged; recommend closing it |

Checked and fine: one H1 per page, self canonicals, no noindex on indexable pages, a real 404 page (Vercel serves it with a 404 status), sitemap lists every indexable page with git dates, robots.txt references the sitemap, viewport, `lang="en-ZW"`, no mixed content, width and height on every image, lazy loading below the fold, `next/font` with `display: swap`, header/nav/main/footer landmarks, favicon set and web manifest, Open Graph and Twitter cards on every page, NAP identical on every page, no orphan pages, every page within two clicks of home. One language and one country, so no hreflang is needed.

## Content gaps

The 10 gaps turned into pages this time:

| URL | Target keyword | Type |
|---|---|---|
| /fridge-repairs-near-me | fridge repairs near me | Local service page |
| /fridge-repair-cost-harare | fridge repair cost Harare | Cost guide |
| /fridge-compressor-replacement-cost | fridge compressor price | Cost guide |
| /fridge-guard-guide | fridge guard | Buying guide |
| /fridge-on-inverter-or-solar | fridge on inverter | Guide |
| /chest-freezer-vs-upright-freezer | chest freezer vs upright freezer | Comparison |
| /how-long-does-a-fridge-last | how long does a fridge last | Guide |
| /fridge-electricity-use | how much electricity does a fridge use | Guide |
| /problems/fridge-light-not-working | fridge light not working | Fault guide |
| /problems/fridge-beeping | fridge beeping | Fault guide |

Gaps left for a later pass: buying a second-hand fridge, how to clean condenser coils (10 searches a month in Zimbabwe), freezer smells, fridge noises by sound (gurgling, cracking), Samsung and LG error code guides by code, cold room installation questions (only if the owner installs as well as repairs).

## What only the owner can do

1. **Vercel environment variables** (Project, Settings, Environment Variables, then redeploy):
   - `NEXT_PUBLIC_GA_ID`: the GA4 measurement ID (`G-...`) from a new GA4 property for this site. Never reuse Electro's IDs.
   - `NEXT_PUBLIC_GSC_VERIFICATION`: the content of Google's HTML-tag verification code, if you verify that way.
   - `NEXT_PUBLIC_BING_VERIFICATION`: Bing Webmaster Tools' `msvalidate.01` code (or import from Search Console instead).
   - `VERCEL_DEEP_CLONE=true`, so sitemap dates come from git history.
2. **Search Console:** add a Domain property for `hararefridgerepairs.co.zw` (DNS TXT record) or a URL-prefix property with the tag above, then submit `https://hararefridgerepairs.co.zw/sitemap.xml`.
3. **Vercel Domains:** make `hararefridgerepairs.co.zw` the primary domain and set `www.hararefridgerepairs.co.zw` to redirect (308) to it. HTTPS is automatic on Vercel.
4. **Google Business Profile:** add the website URL, keep the name exactly "Harare Fridge Repairs", both phone numbers, service areas (Harare, Chitungwiza, Ruwa, Norton), hours "Open 24 hours", primary category "Refrigerator repair service", and post job photos. Ask happy customers for reviews.
5. **Facebook page:** add the website URL to the page's About section.
6. **Backlinks:** list the business in Zimbabwean business directories with the same name and phones; ask suppliers and commercial customers for a link.
7. **Facts to confirm:** which number has WhatsApp; payment methods (the LocalBusiness schema lists cash, EcoCash and bank transfer; the visible pages say methods are confirmed at booking); arrival-time wording.
8. **Suburb pages:** send real job notes or photos per suburb; they go into `lib/content/areas/notes.ts`.
9. **After each deploy:** run `pnpm indexnow` to tell Bing and other IndexNow engines about new pages.
