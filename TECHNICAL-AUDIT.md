# ALD’S — Technical Audit

**Scope:** Technical Optimization V1 - SEO, bilingual indexability, performance, accessibility and search visibility. Section 13 records the V3.2 editorial refinement; section 14 records V3.3; section 15 records the V3.4 archive rebuild.
**Date:** 22 November 2026 (V1); V3.2 section added 9 December 2026; V3.3 added 10 December 2026
**Baseline:** V3 visual identity approved; V3.2 and V3.3 are additive refinements, not redesigns.

---

## 1. Repository and deployment

| Item | Finding |
| --- | --- |
| Git remote | `https://github.com/designbyfelipe/alds.git` |
| Branch | `main` (tracking `origin/main`) |
| Working tree | Clean at audit start |
| Deployment config in repo | None: no `CNAME`, no `.github/workflows`, no Pages config file |
| Confirmed public URL | `https://designbyfelipe.github.io/alds/` (live, HTTP 200) |
| Confirmed base path | `/alds/` — a GitHub Pages **project** site |
| Custom domain | Not configured and not verifiable from the repository |
| Production URL status | GitHub Pages URL confirmed live. Any future custom domain requires updating the central URL configuration and regenerating absolute URLs. |

The site is a single static `index.html` page. There is no build step, framework, package manager or external JavaScript dependency. Google Fonts is the only third-party runtime dependency.

Because the public GitHub Pages URL is live and matches this repository, absolute canonical, `hreflang`, Open Graph and sitemap URLs can be emitted for that URL. They are recorded in `site.config.json`. If a custom domain is added, all absolute URLs must be regenerated — see `README.md`.

---

## 2. HTML structure

- One `index.html` (≈84 KB) containing all markup, all CSS (≈23 KB inline) and all JavaScript (≈13 KB inline).
- One `<h1>` (`ALD’S`, the hero title). Section headings use `<h2>`, with `<h3>` inside sections. The hierarchy is logical, with one exception: the “Selected videos” and “Live archive” subheads are `<h3>` under the Works `<h2>`, which is acceptable.
- Main navigation uses in-page anchors (`#home`, `#experiences`, `#archive`, `#works`, `#about`, `#invite`).
- Contact is form-free and uses `mailto:` plus a clearly marked phone placeholder.
- All images used by the page resolve. No missing local asset was found.
- The page has both an English and a Portuguese copy of every visible string inside a JavaScript translation object (120 keys each, key parity verified in V3.1).

---

## 3. Current metadata

Present:

- UTF-8 and responsive viewport.
- English `<title>` and meta description.
- Basic Open Graph: title, description, type and a **relative** `og:image`.
- `twitter:card` but no Twitter/X title, description or image.
- Google Fonts with `display=swap` and two preconnects.
- Inline SVG favicon.

Missing:

- Canonical URL.
- Any `hreflang` declaration.
- Open Graph URL, site name, locale, image dimensions, image alt.
- Twitter/X title, description, image, image alt.
- JSON-LD structured data.
- `sitemap.xml`, `robots.txt`, custom `404.html`.
- A dedicated 1200 × 630 social image.
- Self-contained Portuguese metadata (the JS switches `document.title` and descriptions at runtime).

The only `<title>` in the HTML source is English, so crawlers that do not execute the language switcher only see one indexable English document at one URL.

---

## 4. Language switching

Current implementation:

- Two `<button>` elements call `setLanguage('en' | 'pt')`.
- `setLanguage()` rewrites every `[data-i18n]` node via `innerHTML`, rewrites `aria-label`s, changes `document.documentElement.lang`, `document.title` and two meta descriptions.
- The URL never changes. There is no `/pt/` route, no canonical separation and no `hreflang`.

Consequences:

- Portuguese content is not independently indexable.
- Both languages compete for the same URL.
- Social previews are English-only.
- Without JavaScript, the Portuguese version is inaccessible.
- Changing language discards the reader’s position on the page.

**Decision:** pre-render two static documents, `/` (English, `lang="en"`) and `/pt/` (Brazilian Portuguese, `lang="pt-BR"`), sharing the same CSS, JS and image assets. Language selection becomes ordinary links. No framework is added.

---

## 5. Images

Used assets and intrinsic dimensions at audit:

| Role | File | Dimensions | Format / size |
| --- | --- | --- | --- |
| Hero (LCP) | `ALDS LIVE (14).jpeg` | 1280 × 853 | JPEG, 78 KB |
| Experience 01 | `ALDS LIVE (7).jpeg` | 1280 × 853 | JPEG, 110 KB |
| Experience 02 | `ALDS LIVE (5).jpeg` | 1280 × 720 | JPEG, 89 KB |
| Experience 03 | `ALDS LIVE (16).jpeg` | 853 × 1280 | JPEG, 157 KB |
| Archive poster | `tour-map-2022.webp` | 1440 × 1654 | WebP, 91 KB |
| Archive poster | `tour-2026-north-america.png` | 1080 × 1350 | PNG |
| Archive poster | `tour-2026-europe.png` | 1080 × 1350 | PNG |
| Archive poster | `tour-2025.png` | 1080 × 1350 | PNG |
| Album artwork | `presskit-cover.webp` | 2048 × 1134 | WebP, 102 KB |
| Video stills (×4) | `*-thumbnail.jpg` | 1280 × 720 | JPEG, 61–198 KB |
| Jack Daniel’s still | `jack-session.webp` | 1280 × 720 | WebP, 48 KB |
| About portrait | `ALDS PROMO.jpeg` | 1600 × 1066 | JPEG, 274 KB |
| Local video posters | `alds-vid-0*-still.jpg` | 480 × 848 / 720 × 1280 | JPEG, 39 / 52 KB |

Findings:

- No responsive `srcset`/`sizes`; mobile downloads desktop-sized images.
- Mixed formats with no AVIF/WebP alternatives for the JPEG photography.
- Explicit `width`/`height` present on most images; missing on the Jack Daniel’s still.
- Hero correctly uses `fetchpriority="high"` and is not lazy-loaded.
- All below-the-fold photography is lazy-loaded.
- No social image exists at 1200 × 630.
- Originals are retained but no documented derivative naming/workflow.

---

## 6. Video

- Five YouTube works and the Jack Daniel’s full performance are **links**, not iframes. This already avoids autoplay and immediate iframe weight; no change to the content model is required.
- Two local MP4 fragments use native `controls` and `preload="metadata"`.
- Posters are unoptimized JPEGs.
- `preload="metadata"` still requests file headers; `preload="none"` is more appropriate for a below-the-fold archive.

---

## 7. Fonts and third-party dependencies

- Google Fonts CSS: Playfair Display, Oswald, DM Mono; `display=swap` present.
- `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` (crossorigin) present.
- No self-hosted fonts; no font files in the repository.
- No JavaScript libraries, analytics, trackers or embedded third-party widgets.
- The only other network destinations are user-initiated links (YouTube, Instagram, Spotify, Apple Music).

Font loading is already reasonable. The identity must not change; no font substitution or heavy dependency was introduced.

---

## 8. Accessibility baseline

Present:

- Skip link to `#main`.
- Visible `:focus-visible` outlines, including lighter variants on dark sections.
- `aria-labelledby` on sections, `aria-label` on navigation, video elements and external links.
- `aria-expanded` / `aria-controls` on the mobile menu; Escape closes it.
- 44 px minimum target heights on most interactive elements.
- `prefers-reduced-motion` rule that removes reveals and transitions.
- Descriptive alt text on the main photography.
- Correct `lang` attribute in the English source (`en`), switched at runtime for Portuguese.

Gaps:

- Language control is a pair of buttons with `aria-pressed`, not navigation links; no `hreflang`/`lang` on the controls.
- Four video-still alt texts only say “official video still” and do not describe the actual image.
- Some editorial labels are 8.5–10 px with low-contrast muted colors; meaningful metadata needs slightly stronger contrast.
- Jack Daniel’s still has no explicit dimensions (CLS risk).
- Local `<video>` elements have `aria-label` but no visible caption/title inside the media element.
- No custom 404 page.

---

## 9. Performance baseline (before changes)

- One 84 KB HTML document, all CSS and JS inline: no caching between pages and no shared cache benefit.
- Hero is 78 KB JPEG at 1280 × 853; acceptable, but not responsive.
- Below-the-fold images total ≈1.3 MB and are downloaded at full desktop width on mobile.
- Two local videos use `preload="metadata"`.
- Google Fonts is the only render-blocking third-party request.
- Lab measurements were not available before optimization; results after implementation are recorded in `SEO-CHECKLIST.md`.

---

## 10. Priority findings

1. **Bilingual indexability is the critical gap.** A single URL cannot rank for Portuguese queries and has no canonical/hreflang architecture.
2. **Missing canonical, Open Graph URL/image and structured data** limit search and social presentation.
3. **No sitemap, robots file or 404 page.**
4. **Images are not responsive**; mobile users download desktop assets.
5. **Inline CSS/JS prevents cross-page caching** once a second language page exists.
6. **Minor accessibility gaps** in the language control, thumbnail alt text and small-label contrast.
7. **Deployment URL is confirmed**, but a custom domain is not; all absolute URLs must stay in one documented place.

---

## 11. Constraints respected

- No visual redesign, no copy rewrite, no changed photography or crops.
- Five YouTube URLs, the Jack Daniel’s full performance, contact email and phone placeholder preserved exactly.
- Originals kept untouched; derivatives added alongside them.
- No fabricated awards, events, venues, dates, durations, thumbnails, press or audience data.
- No deployment and no commit performed.

---

## 12. Implementation results (Technical Optimization V1)

**Completed:** 22 November – 6 December 2026
**Scope preserved:** V3.1 layout, typography, photography, copy and navigation. No redesign, no new content claims.

### 12.1 Files added and changed

| File | Status | Purpose |
| --- | --- | --- |
| `index.html` | Modified | English document with complete metadata, JSON-LD, responsive images and shared assets |
| `pt/index.html` | Added (generated) | Static Brazilian Portuguese document at `/pt/` |
| `assets/css/styles.css` | Added | Shared stylesheet extracted from the original inline block |
| `assets/js/site.js` | Added | Navigation, reveal, language-hash and image-fallback behaviour |
| `scripts/build-pt.mjs` | Added | Generates `/pt/` from the English page and the translation catalogue |
| `scripts/translations.json` | Added | 120 EN/PT visible-copy keys |
| `scripts/optimize-images.py` | Added | Reproducible AVIF/WebP/JPEG derivative and social-image workflow |
| `assets/images/optimized/` | Added | 129 responsive derivatives (41 AVIF, 44 WebP, 44 JPEG); originals untouched |
| `assets/images/social/alds-social-1200x630.jpg` / `.webp` | Added | 1200 × 630 social preview derived from `ALDS LIVE (14).jpeg` |
| `site.config.json` | Added | Confirmed production URL, base path, language and social-image record |
| `sitemap.xml`, `robots.txt`, `404.html` | Added | Crawl, sitemap and branded error handling |
| `SEO-CHECKLIST.md` | Added | Implementation, validation and post-deployment checklist |
| `README.md` | Updated | URL configuration, build, image and deployment documentation |

### 12.2 Language and indexability

- English is served at `/` with `<html lang="en">`; Brazilian Portuguese is served at `/pt/` with `<html lang="pt-BR">`.
- Each route has a unique title, meta description, self-referencing canonical, Open Graph URL, locale and language-specific social copy.
- Reciprocal `hreflang` is present on both pages: `en`, `pt-BR` and `x-default` (English).
- The language selector is now ordinary navigation: the current language is a `<span aria-current="page">`, the other is a link with `hreflang` and `lang`.
- Switching language preserves the current in-page section (for example `/#works` → `/pt/#works`) through a small progressive enhancement in `site.js`.
- Portuguese is fully readable without JavaScript; no runtime translation is required.

### 12.3 Metadata and structured data

- English title: `ALD’S — Alex Vinicius | Sound, Art & Listening Experiences`.
- Portuguese title: `ALD’S — Alex Vinicius | Música, Arte e Experiências de Escuta`.
- Complete Open Graph and Twitter/X `summary_large_image` metadata, including image type, dimensions, alt text and locale alternates.
- Social image is a real 1200 × 630 crop of `ALDS LIVE (14).jpeg`, weighted slightly above centre to preserve the figure: JPEG 91.6 KiB, WebP 37.8 KiB.
- Valid JSON-LD `@graph` with `WebSite` and `Person` on both routes.
- `Person.sameAs` contains only the verified Instagram and YouTube profiles. No awards, affiliations, dates, venues, durations, press or audience data were invented.
- Absolute URLs are recorded in `site.config.json`; the change procedure is documented in `README.md`.

### 12.4 Images and video

- All 15 content images and 2 local-video posters now use `<picture>` with AVIF → WebP → JPEG fallbacks, responsive `srcset`, `sizes`, explicit `width`/`height` and descriptive alt text.
- Hero: 640/960/1280 derivatives, `<link rel="preload" as="image" type="image/avif" imagesrcset …>`, `fetchpriority="high"`, not lazy-loaded.
- Below-the-fold photography uses `loading="lazy" decoding="async"`; the hero remains the only high-priority image.
- Original photographic crops and aspect ratios are preserved through existing `object-fit` and ratio rules. No source original was overwritten.
- Local MP4 fragments keep native `controls`, `playsinline`, explicit dimensions, optimized posters and `preload="none"`.
- The five YouTube works and the Jack Daniel’s full performance remain outbound links. No iframes, no autoplay and no player weight on page load.

### 12.5 Accessibility

- One `<h1>` per route; section hierarchy remains `h2`/`h3`.
- Language controls expose their language and current state; the brand link’s redundant `aria-label` was removed so its accessible name matches its visible text.
- Contrast was strengthened without changing the palette family:
  - `--muted`: `#585248`
  - `--clay`: `#74492f`
  - Works-section card indices use the darker clay on light backgrounds.
  - Footer text alpha raised; footer links now have a 24 px minimum target height on wide screens and 44 px at ≤1100 px.
- Video still alt texts now describe the actual frames rather than saying only “official video still”.
- The typographic album fallback is removed once the real artwork loads, avoiding a duplicated visual layer.
- Skip link, `:focus-visible`, mobile-menu Escape/outside-click handling, `prefers-reduced-motion`, form-free contact and descriptive external-link names remain in place.
- Automated accessibility score: **100** on all four measured runs.

### 12.6 Performance results (lab data)

Measured with Lighthouse **13.6.0**, headless Chrome, local `python -m http.server 8000`, on **6 December 2026**. Mobile uses Lighthouse’s default mobile emulation/throttling; desktop uses `--preset=desktop`. These are **lab** results, not field data.

| Route | Form factor | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | Mobile | 99 | 100 | 100 | 100 | 1.6 s | 1.6 s | 0 ms | 0 | 1.6 s |
| `/pt/` | Mobile | 99 | 100 | 100 | 100 | 1.6 s | 1.6 s | 0 ms | 0 | 1.6 s |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.5 s | 0 ms | 0.01 | 0.7 s |
| `/pt/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.5 s | 0 ms | 0.01 | 0.8 s |

Remaining Lighthouse diagnostics are local-server and font-delivery related, not visual regressions:

- Google Fonts CSS is render-blocking on first load.
- The local Python server adds document latency and does not set long cache lifetimes or compression.
- `styles.css` is unminified (about 4 KiB estimated savings).
- The network dependency tree reflects the Google Fonts request chain.

GitHub Pages serves over HTTPS with HTTP/2 and its own caching behaviour, so production results must be re-measured after deployment. No field/CrUX data exists for these routes until the optimized build is live.

### 12.7 Validation performed

- Both routes at 360, 390, 430, 768, 1024 and 1440 px: `scrollWidth` equals viewport width, zero horizontal overflow, 15 images loaded, no broken image or bad anchor, no form fields.
- Both routes: one `h1`, three `hreflang` links, correct canonical, valid JSON-LD (`WebSite`, `Person`), two local videos with `preload="none"` and controls, five YouTube links intact.
- Language switch EN → PT → EN tested at 360 px with `#works`: URL, `lang`, title and canonical update correctly; hash is preserved.
- No console errors and no network failures across the width/route matrix.
- `sitemap.xml` parses as valid XML with two URLs and three alternates per URL; `robots.txt` allows crawling and references the sitemap.
- `404.html` uses the confirmed `/alds/` base path, contains both languages and is marked `noindex`.
- Static link/asset audit found zero missing local files, zero duplicate IDs and zero image tags without dimensions or alt text.

### 12.8 Remaining items and caveats

- Not deployed and not committed; review before publishing.
- Pending content confirmations remain: official square album artwork, 2025 Brazilian venue names for the dates the supplied list leaves city-only, TUYO relationship, final photo/video credits and permissions, and the 2026 press kit files. The featured session, all six streaming profiles and the V3.4 PAST TOURS archive are implemented.
- Social image crop should receive final approval from Alex before publication.
- If a custom domain replaces the GitHub Pages project URL, every absolute URL must be updated using the procedure in `README.md`, then the Portuguese page regenerated and Search Console re-verified.
- Automated scores do not replace a manual keyboard and screen-reader review on real devices.

---

## 13. Editorial refinement V3.2

**Completed:** 9 December 2026
**Scope:** copy, hierarchy, contact and prepared featured-session component. Palette, typography, photography, navigation and responsive structure preserved.

### 13.1 Content and hierarchy

- Rewrote Intro, Experiences, Archive, Works, About, Contact and Footer copy in English and Brazilian Portuguese. Removed promotional phrasing, repeated ALD’S mentions and unnecessary em dashes.
- Removed the large redundant “WORKS” heading. “SELECTED WORKS” is now the section `h2`; Portuguese keeps “TRABALHOS SELECIONADOS” and drops “TRABALHOS”. The leftover heading space was removed in CSS.
- Removed the large “ALEX VINICIUS” heading from About. The name remains in the biography and caption; “The artist” is now the section `h2`.
- Converted “Selected works” and “The artist” from duplicated labels plus hidden headings into the section `h2`s.
- Film and live-fragment items use `h4`; “Selected films” and “Live documentation” use `h3`. Each page keeps one `h1` and a valid heading sequence.
- Archive uses “North American tour” and no “USA”/“United States”. A comment marks where the verified state list will go.
- Experiences adds theatres and keeps the three categories without extra CTAs.
- The Jack Daniel’s marketing sentence and all “request videos/archive” phrasing were removed.
- Contact keeps only `alds.shows@gmail.com`. Phone, WhatsApp, form fields and repeated contact asks were removed.
- Press kit note reads “Press kit 2026 available upon request.” / “Press kit 2026 disponível mediante solicitação.” The old PDFs remain archived but unlinked.

### 13.2 Prepared featured session (superseded by V3.3)

- Placement: directly after the hero, before the intro.
- Component: `scripts/featured-video.partial.html`; styles: `.featured-session`.
- Record: `site.config.json → featuredVideo`; translations already present in both languages.
- Not rendered because the official YouTube URL and 16:9 poster frame were missing. No placeholder and no reuse of the Jack Daniel’s video.
- The prepared partial was removed in V3.3 and replaced by the real local-video section.

### 13.3 Platform configuration

- `site.config.json → platforms` centralises streaming, audiovisual and social destinations.
- Streaming slots were `null` until official URLs were supplied; no search URLs are published. V3.3 fills six verified profiles; Bandcamp does not exist for the project.
- YouTube remains separately identified as the audiovisual channel. The footer now carries a “Listen” column with the six streaming profiles.

### 13.4 Validation

- Static V3.2 validator: 0 errors. Translation catalogue has 110 keys per language with parity.
- Both routes: one `h1`, valid heading sequence, no duplicate IDs, no missing assets or `srcset` entries, no broken anchors.
- Forbidden strings absent: “United States”, “Estados Unidos”, phone placeholder, Spotify/Apple search URLs, archival press-kit links, “IN PREPARATION”.
- No iframes or autoplay; five YouTube links and three `preload="none"` local videos intact.
- Layout measured at 360, 390, 430, 768, 1024 and 1440 px on both routes through same-origin iframes: zero horizontal overflow, correct text wrapping, valid Works spacing (44 px desktop, 80 px mobile EN / 107 px mobile PT between the section label and album).
- All 97 referenced image URLs and poster derivatives decode successfully; no broken image reference.
- Existing Lighthouse figures are unchanged by this copy pass and were not re-measured after the final rebuild; re-run before deployment.

### 13.5 Still missing after V3.2

- Official square album artwork.
- 2026 press kits.
- TUYO relationship, final credits and permissions.
- Tour/venue detail was supplied later and resolved in V3.4 (see section 15).

---

## 14. Featured session V3.3

**Completed:** 10 December 2026
**Scope:** one additive section after the hero. Palette, typography, navigation, photography and all other sections preserved.

### 14.1 Source and assets

- Source inspected at `D:\Alds\alds feature video.mp4`; copied to `assets/video/alds-feature-session.mp4`. The original remains untouched.
- Specifications: 1276 × 720, 48.20 s, 23.98 fps, H.264 High, AAC HE-AAC stereo 44.1 kHz, 4,240,499 bytes (703 kb/s).
- No recompression: the supplied bitrate and resolution are already appropriate for the web.
- Poster frame extracted at 6 s to `assets/images/alds-feature-session-still.jpg`; derivatives at 640/960/1280 JPEG and WebP.
- `scripts/optimize-images.py` now maps `alds-feature-session-poster`; `assets/video/alds-feature-session.mp4` is served directly.

### 14.2 Markup and behaviour

- New `section.featured-session` with `id="session"` sits between `#home` and the intro.
- The only heading is the small `h2.section-index` label: “FEATURED SESSION” / “SESSION EM DESTAQUE”.
- The video uses `controls`, `playsinline`, `loop`, `muted`, `preload="metadata"`, explicit `width="1276" height="720"` and `aspect-ratio: 1276 / 720`.
- Muted autoplay is attempted after `window.load`; it is skipped when `prefers-reduced-motion: reduce` matches. Native controls remain available if playback is blocked.
- A `matchMedia` change listener pauses playback if reduced motion is enabled later.
- The poster is a single 1280 JPEG; the 640/960 derivatives are retained for future use.
- The full-session link points to `https://www.youtube.com/watch?v=P1fXpMh0E8k` with `target="_blank"` and `rel="noopener noreferrer"`.
- No iframe, no YouTube player script and no extra video library.

### 14.3 Streaming links

- Verified artist profiles supplied for the 2025 album are now rendered beside the album and in the footer “Listen” column as textual links: Spotify, Apple Music, YouTube Music, Amazon Music, Deezer and Tidal.
- `site.config.json → platforms.streaming` records all six; Bandcamp does not exist for the project and is not displayed.
- No search URLs.

### 14.4 Validation

- Static validator: 0 errors, 0 warnings. Both routes keep one `h1`, valid heading order, no duplicate IDs and no missing assets.
- EN and PT labels, link text and video `aria-label` generated correctly.
- No console errors. All four local videos load their posters; the featured MP4 returns HTTP 200.
- Responsive measurement at 360, 390, 430, 768, 1024 and 1440 px, both routes: zero horizontal overflow, real ratio preserved, label and link do not overlap, hero-to-session gap is 0, and the session-to-intro gap equals the section padding.
- Muted autoplay confirmed on a fresh load; reduced-motion path confirmed paused with controls available.
- No commit and no deployment.

### 14.5 Still missing

- Official square album artwork.
- 2026 press kits.
- TUYO relationship, final credits and permissions.
- 2025 Brazilian venue names that the supplied list omits (poster shows some; not published).
- Resolved in V3.4 (section 15): the Archive now publishes the supplied 2026/2025 dates and the 2022 route.

---

## 15. Archive rebuild V3.4

**Completed:** 10 December 2026
**Scope:** Archive only. Palette, typography, spacing, navigation, photography and all other sections preserved.

### 15.1 Concept and structure

- Archive is now a quiet, text-based **PAST TOURS** documentary timeline instead of a flyer grid. It reads as a historical record, not an events calendar.
- Hierarchy: year → tour leg → month → date and location. Each year is a subsection with an `h3`; each leg is an `h4`; months are labels; each dated row is a `<time datetime>` plus a place `<span>`.
- A narrow date column holds uppercase month abbreviations, so no ambiguous numeric dates appear. Month groups are separated by fine dividers and whitespace; there are no event cards.
- Mobile stacks naturally with clear date/location separation and no horizontal scroll.

### 15.2 Entries per year

- **2026 — North American Tour:** 17 dated entries (APR, MAY, SEP), from Chanhassen, Minnesota to Richmond, Virginia. “Sacramento / San Francisco, California, USA” preserved exactly.
- **2026 — European Tour:** 14 dated entries (JUL, AUG) across Germany, Norway, Sweden, Poland and Romania, including “Homeward Festival” shown alone with no invented city/country.
- **2025 — Selected dates / Brazil:** 5 dated entries (NOV, DEC). Named events and city-only entries kept distinct; no venues invented for 13/14 December.
- **2022 — European and Brazilian Tour:** compact geographic route grouped by country (Brazil, Norway, Germany, Poland, Ukraine, Switzerland, France, Netherlands; 18 cities). No dates or performance order implied.
- Total: 36 dated entries plus the 2022 country route.

### 15.3 Artwork

- Exactly four archival images in a small grid: 4 columns desktop, 2 tablet, 2 mobile; each keeps its original aspect ratio and links to the original file.
- `tour-2026-north-america.png` (1080×1350), `tour-2026-europe.png` (1080×1350), `tour-2025.png` (1080×1350), `tour-map-2022.webp` (1440×1654).
- Captions: `NORTH AMERICA / 2026`, `EUROPE / 2026`, `BRAZIL / 2025`, `EUROPE & BRAZIL / 2022`; Portuguese uses localised captions while city and venue names stay untranslated.
- The three posters were copied into `assets/images/` under stable names; `scripts/optimize-images.py` gained `tour-2026-north-america`, `tour-2026-europe`, `tour-2025` and `tour-2022-map` at 320/480/768. The obsolete announcement mapping was removed. Originals and the existing 2022 map were not renamed or overwritten.

### 15.4 Validation

- Static validator: 0 errors, 0 warnings; 15 `<img>` tags; heading hierarchy valid on both routes.
- Archive data verifier: EN/PT years, legs, all 36 dated entries, 8 country groups, 18 cities, 4 artworks, captions, dimensions, hrefs and removal of old flyer references all pass.
- Responsive measurement at 360, 390, 430, 768, 1024 and 1440 px, both routes: zero horizontal overflow, correct 2/4-column gallery, no clipped date/place text, 36 rows, original image ratios preserved.
- Full-page headless screenshots at 1440 and 390 confirm the timeline, mobile readability and all four artworks.
- All four archive images load; AVIF/WebP/JPEG derivatives exist.

### 15.5 Factual inconsistencies (reported, not published)

- The 2025 poster visibly names venues for some dates (e.g. “Casa Rockambole” for 13/14 December, “La Casa” for 19 December, “Private Show” for 11 December) that the supplied text list omits. The site follows the supplied list and adds nothing.
- The 2026 Europe poster still reads “more dates to be announced soon!”, which conflicts with a completed historical archive. It is shown only as archival artwork, not as a live schedule.

### 15.6 Still missing after V3.4

- Official square album artwork.
- 2026 press kits.
- 2025 Brazilian venue names for the city-only dates, if they should be published.
- TUYO relationship, final credits and permissions.

### 15.7 Working state

- No commit and no deployment. Working tree contains uncommitted changes.
