# ALD’S — Website V3.4

Bilingual, responsive, static website for ALD’S / Alex Vinicius.

- English: `/`
- Brazilian Portuguese: `/pt/`

The V3 visual identity is preserved. Technical Optimization V1 added independent language URLs, search metadata, responsive images, accessible navigation and a documented deployment workflow without redesigning the site. V3.2 refined the editorial hierarchy. V3.3 adds the featured session film directly after the hero, using the supplied local video with native controls and a discreet link to the full YouTube session. V3.4 rebuilds Archive as a text-based PAST TOURS timeline for 2026, 2025 and 2022, with four archival artworks; nothing else was redesigned.

---

## Technical Optimization V1

Implemented:

- Static English page at `/` and static Portuguese page at `/pt/`.
- Correct `lang`, unique titles and descriptions, self-referencing canonicals and reciprocal `hreflang` (`en`, `pt-BR`, `x-default`).
- Complete Open Graph and Twitter/X large-card metadata with a real 1200 × 630 social image.
- Valid `WebSite` and `Person` JSON-LD, limited to verified facts and the confirmed Instagram/YouTube profiles.
- `sitemap.xml`, `robots.txt` and a branded bilingual `404.html` for the GitHub Pages project base path.
- AVIF/WebP/JPEG responsive derivatives for every used image, with `srcset`, `sizes`, explicit dimensions, hero preload and lazy loading below the fold.
- Local archive videos keep native controls and use `preload="none"` with optimized posters; the featured session uses `preload="metadata"`.
- All five YouTube works and the Jack Daniel’s full performance remain outbound links; there are no iframes and no YouTube autoplay.
- Shared `assets/css/styles.css` and `assets/js/site.js`, cacheable across both language pages.
- Contrast, target-size, language-control, alt-text and accessible-name fixes.
- Lighthouse lab results: mobile 99 performance / 100 accessibility / 100 best practices / 100 SEO; desktop 100 in all four categories. See `SEO-CHECKLIST.md` for the full table and caveats.

The work is **not committed and not deployed**. Review before publishing.

---

## Run locally

A local server is recommended. It keeps the `/pt/` route, relative asset paths and language switching behaving like the deployed site.

```bash
python -m http.server 8000
```

Open:

- `http://localhost:8000/` — English
- `http://localhost:8000/pt/` — Portuguese
- `http://localhost:8000/404.html` — error-page preview

The 404 preview links use the confirmed production base path `/alds/`, so they intentionally point at the live GitHub Pages location rather than the local server.

Opening `index.html` directly with `file://` works for the English page, but the language link to `pt/` and the return link `../` are designed for a web server, not a directory listing. Use the local server for language and navigation testing.

No framework, package manager or dependency install is required simply to view the committed site. `pt/index.html` is already generated.

---

## Build the Portuguese page

The Portuguese page is generated from the English page plus the translation catalogue:

```bash
node scripts/build-pt.mjs
```

Source files:

- `index.html` — English markup and the structural source.
- `scripts/translations.json` — 110 EN/PT visible-copy keys.
- `scripts/build-pt.mjs` — generates `pt/index.html`, localises metadata, JSON-LD, alt text and the language selector.

Workflow:

1. Edit English copy in `index.html`.
2. Edit or add Portuguese strings in `scripts/translations.json`.
3. Run `node scripts/build-pt.mjs`.
4. Review `pt/index.html`.

`pt/index.html` is generated output. Do not treat manual edits there as permanent; they will be overwritten.

---

## Image workflow

Originals remain untouched in `assets/images/`. Derivatives are written to `assets/images/optimized/`, and the social card to `assets/images/social/`.

Requirements:

```bash
python -m pip install Pillow pillow-avif-plugin
```

Generate derivatives:

```bash
python scripts/optimize-images.py
```

The script creates AVIF, WebP and JPEG variants at the widths used by the layout, plus optimized posters and the 1200 × 630 social image. If the AVIF plugin is unavailable, it skips AVIF and still writes WebP/JPEG.

Markup rules:

- Use `<picture>` with AVIF first, WebP second and JPEG as the `<img>` fallback.
- Keep `srcset` and `sizes` aligned with the real layout widths.
- Always set intrinsic `width` and `height`.
- The hero image is preloaded and uses `fetchpriority="high"`.
- Images below the fold use `loading="lazy" decoding="async"`.
- Preserve the existing artistic crops and aspect ratios.
- Update both the English markup and the PT generator inputs, then rebuild `/pt/`.

When replacing or adding an image:

1. Add the original to `assets/images/`.
2. Add its output name and widths to `scripts/optimize-images.py`.
3. Run the script.
4. Update the `<picture>` markup and dimensions.
5. Run `node scripts/build-pt.mjs`.
6. Re-check both routes for layout shift and broken `srcset` entries.

---

## Structure

```text
alds-website/
├── index.html                      English page
├── pt/
│   └── index.html                  Generated Portuguese page
├── 404.html                        Branded bilingual error page
├── site.config.json                Confirmed production URL and language record
├── sitemap.xml
├── robots.txt
├── assets/
│   ├── css/
│   │   └── styles.css              Shared styles
│   ├── js/
│   │   └── site.js                 Navigation, reveal, language hash, fallbacks
│   ├── images/
│   │   ├── ...                     Originals, untouched
│   │   ├── optimized/              AVIF/WebP/JPEG derivatives
│   │   └── social/                 1200 × 630 social card
│   ├── video/                      Three local MP4 archive fragments and the featured session film
│   └── documents/                  Archival press kits; 2026 PDFs pending
├── scripts/
│   ├── build-pt.mjs
│   ├── translations.json
│   └── optimize-images.py
├── TECHNICAL-AUDIT.md
├── SEO-CHECKLIST.md
├── ASSET-MAP.md
└── README.md
```

---

## URL and domain configuration

The site is currently configured for the confirmed GitHub Pages project URL:

```text
https://designbyfelipe.github.io/alds/
```

`site.config.json` records the production URL, origin, base path (`/alds/`), languages and social-image URL. Because this is a static site, absolute URLs also appear in the files that search engines and social platforms read directly:

- `index.html` — canonical, `hreflang`, sitemap link, Open Graph/Twitter image URLs, JSON-LD `@id`/`url`.
- `scripts/build-pt.mjs` — the `SITE` constant used to regenerate `pt/index.html`.
- `sitemap.xml` — `<loc>` and alternate URLs.
- `robots.txt` — sitemap location.
- `404.html` — absolute base paths.

### If the site moves to a custom domain

1. Decide the final canonical host and scheme (for example `https://alds.com/`).
2. If it is a GitHub Pages custom domain, add a `CNAME` file at the repository root.
3. Update `site.config.json`.
4. Update every absolute URL listed above.
5. Update the `SITE` constant in `scripts/build-pt.mjs`.
6. Run `node scripts/build-pt.mjs`.
7. Re-validate both routes, `sitemap.xml`, `robots.txt` and `404.html`.
8. Verify the new property in Google Search Console and submit the new sitemap.
9. Re-check social previews, since Open Graph image URLs are absolute.

Do not publish absolute URLs for an unconfirmed domain. The current URLs are valid only because the GitHub Pages URL was confirmed live and matches the repository remote, with no `CNAME` present.

---

## Language architecture and metadata

- `/` is English, `<html lang="en">`.
- `/pt/` is Brazilian Portuguese, `<html lang="pt-BR">`.
- Both pages have unique titles, descriptions, canonicals, Open Graph URLs and locale values.
- Reciprocal `hreflang` points `en` to `/`, `pt-BR` to `/pt/`, and `x-default` to English.
- The language selector is ordinary navigation. The current language is a `<span aria-current="page">`; the other language is a link with `hreflang` and `lang`.
- Switching language preserves the current section hash. For example `/#works` becomes `/pt/#works`.
- Portuguese is readable without JavaScript; there is no runtime translation switch.

Requested titles:

- EN: `ALD’S — Alex Vinicius | Sound, Art & Listening Experiences`
- PT: `ALD’S — Alex Vinicius | Música, Arte e Experiências de Escuta`

Structured data is limited to `WebSite` and `Person`. It links only to the confirmed Instagram and YouTube profiles. No awards, events, venues, affiliations, dates, durations, thumbnails, press or audience data were invented.

Metadata rules, structured-data checks and post-deployment verification are itemised in `SEO-CHECKLIST.md`.

---

## Video

The Works section represents all five public YouTube videos:

| # | Work | URL | Treatment |
|---|---|---|---|
| 01 | NINHO | `https://youtu.be/LhNLg85rQE8` | Video card |
| 02 | LOST SOUL | `https://youtu.be/12SLotM4Vyw` | Video card; collaboration with Matt Abeler |
| 03 | SAL | `https://youtu.be/u9Tv40Ne8s4` | Video card |
| 04 | 3060 [OVER FEAR] | `https://youtu.be/Iwpc2Ba0JNc` | Video card |
| 05 | LIVE AT JACK DANIEL’S ART SESSIONS | `https://youtu.be/3JVsw4ewyYk` | Full-width live documentation feature; 22:11, 4K |

- All video links open on YouTube in a new tab with `rel="noopener noreferrer"`.
- No YouTube iframes are used, so no player loads until the visitor opens YouTube and no autoplay occurs.
- The channel CTA follows the live documentation: “MORE VIDEOS ON YOUTUBE ↗”, linking to `https://www.youtube.com/@aldsisreal/`.
- Three local vertical live fragments remain below as archive material, with native controls, no autoplay and `preload="none"`.
- The featured session film sits above, with native controls and reduced-motion-aware muted autoplay.
- Video posters are optimized derivatives; the original poster files remain in `assets/images/`.

### Featured session (V3.3)

The session film now sits directly after the hero and before the project introduction. It is the first editorial encounter after the opening image.

- File: `assets/video/alds-feature-session.mp4` (copy of the supplied source; the original remains untouched).
- Poster: `assets/images/optimized/alds-feature-session-poster-1280.jpg`, extracted from the 6-second frame. The source still is `assets/images/alds-feature-session-still.jpg`.
- Player: HTML5 `<video>` with native `controls`, `playsinline`, `loop`, muted autoplay, `preload="metadata"` and the real 1276 × 720 ratio.
- Autoplay is skipped when `prefers-reduced-motion: reduce` is active; native controls remain available.
- Full session: `https://www.youtube.com/watch?v=P1fXpMh0E8k`, opened in a new tab with `rel="noopener noreferrer"`. The local film and the YouTube session are separate assets; there is no iframe.
- Labels: “FEATURED SESSION” / “SESSION EM DESTAQUE” and “WATCH THE FULL SESSION ↗” / “ASSISTIR À SESSION COMPLETA ↗”.
- Source record: `site.config.json → featuredVideo`.
- Styles: `.featured-session` in `assets/css/styles.css`.

When captions or transcripts are supplied, add them to the local videos and link them from the page. Do not invent captions.

---

## Fonts

Playfair Display, Oswald and DM Mono are preserved. Google Fonts loads them with `display=swap` and the two preconnect hints. There are no additional font families, icon libraries or JavaScript frameworks.

The only third-party runtime dependency is Google Fonts. If self-hosting or subsetting is adopted later, it must preserve the approved typography and be re-measured.

---

## Accessibility

- One `<h1>` per route and a sequential `h2`/`h3` hierarchy.
- Skip link to `#main`.
- Visible `:focus-visible` outlines, including on dark sections.
- Mobile navigation supports keyboard use, Escape to close and outside-click closing.
- `aria-expanded` / `aria-controls` on the menu button.
- Language links expose their language and current state.
- Form-free contact: a single `mailto:` link to `alds.shows@gmail.com`; no phone, WhatsApp or form.
- `prefers-reduced-motion` removes reveals and transitions.
- 44 px targets for primary controls; footer links use a 24 px minimum on wide screens and 44 px at ≤1100 px.
- Contrast palette strengthened without changing the visual family:
  - `--muted: #585248`
  - `--clay: #74492f`
  - Work-section card indices use the darker clay on light backgrounds.
  - Footer text alpha raised.
- Descriptive alt text on all content images.
- Automated Lighthouse accessibility score: 100 on both routes, mobile and desktop.
- A manual keyboard and screen-reader review is still recommended on real devices.

---

## Performance

Actual local Lighthouse 13.6.0 lab results on 6 December 2026:

| Route | Form factor | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | Mobile | 99 | 100 | 100 | 100 | 1.6 s | 0 ms | 0 |
| `/pt/` | Mobile | 99 | 100 | 100 | 100 | 1.6 s | 0 ms | 0 |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.01 |
| `/pt/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.01 |

Important context:

- These are **lab** results from a local `python -m http.server`, not field/CrUX data.
- The local server adds document latency and does not provide production compression, HTTP/2 or long cache lifetimes.
- Google Fonts CSS is render-blocking on first load.
- `styles.css` is unminified (about 4 KiB estimated savings).
- Mobile scores and timings vary slightly between runs.
- Re-measure after deployment on GitHub Pages, where caching and protocol behaviour differ. Search Console field data will only become meaningful after real traffic accumulates.

Full measurements and remaining diagnostics are in `SEO-CHECKLIST.md` and `TECHNICAL-AUDIT.md`.

---

## Search Console setup

After deployment:

1. Add a URL-prefix property for `https://designbyfelipe.github.io/alds/` (or a Domain property after a custom domain is configured).
2. Verify ownership with the Google HTML verification file placed at the repository root, or another method that is intentionally adopted.
3. Submit `https://designbyfelipe.github.io/alds/sitemap.xml`.
4. Inspect both routes and confirm the Google-selected canonical matches the page canonical.
5. Request indexing sparingly.
6. Recheck Page indexing after one to two weeks.
7. Confirm both language versions are discovered; `hreflang` is read directly by Google.
8. Check Core Web Vitals after enough field data exists.
9. Use Bing Webmaster Tools optionally.

The full step-by-step checklist, including post-deployment verification and custom-domain changes, is in `SEO-CHECKLIST.md`.

---

## Deployment (GitHub Pages)

- Repository: `designbyfelipe/alds`
- Branch: `main`
- Hosting: GitHub Pages project site at `https://designbyfelipe.github.io/alds/`
- No `CNAME` and no custom domain currently configured.
- GitHub Pages serves `/index.html` at the project root, `/pt/index.html` at `/pt/`, and `404.html` for missing paths under `/alds/`.

Publishing steps, once approved:

1. Review the diff, including generated `pt/index.html`.
2. Run `node scripts/build-pt.mjs` one final time.
3. Commit and push to `main`.
4. Wait for the Pages build, then verify both routes, the 404, the sitemap and social previews.
5. Re-run Lighthouse against the live URLs and record production results separately.

**No commit or deployment has been performed as part of Technical Optimization V1.**

---

## V3.2 editorial positioning

ALD’S is presented as the artistic work of Alex Vinicius, moving through sound, performance, listening and image:

- Live performances, including theatres.
- Listening experiences.
- Audiovisual works and selected films.
- Presentations and collaborations in galleries, theatres and cultural institutions.

The site presents existing work rather than promising formats. Listening experiences and cultural contexts are described as possible contexts, developed in dialogue with each space.

Contact is direct and editorial. There is no booking form, phone number or WhatsApp: visitors write to `alds.shows@gmail.com`, the only contact channel.

---

## V3.2 editorial refinements

### Hierarchy and repetition

- The large redundant “WORKS” heading was removed; the section now opens directly with the “Selected works” label. The leftover heading space was removed by tightening `.works-header`.
- Portuguese keeps “TRABALHOS SELECIONADOS” and drops “TRABALHOS”.
- The large “ALEX VINICIUS” heading was removed from About. The name remains in the biography and the photo caption.
- Section labels such as “Selected works” and “The artist” became the section `h2`s, avoiding duplicated hidden headings.
- Individual films and live fragments use `h4`; category subheads use `h3`; each page still has one `h1`.
- Visible ALD’S occurrences in the English body were reduced to the header, hero, first introduction mention, hidden album fallback, footer brand and copyright.

### About portrait

- `assets/images/ALDS PROMO.jpeg` is displayed at its natural 1600 × 1066 (3:2) proportion.
- `.about-photo` uses `aspect-ratio: 1600 / 1066` on desktop and mobile.
- Alex’s face, hat and clothing remain visible. The image is not stretched or replaced.

### Contact

- The contact section keeps its editorial composition and contains:
  - The headline “OPEN TO INVITATIONS.” / “ABERTO A PROPOSTAS.”
  - A short introduction about performances, listening experiences, cultural presentations and artistic collaborations.
  - A visible `mailto:` link to `alds.shows@gmail.com`.
  - The note “Press kit 2026 available upon request.” / “Press kit 2026 disponível mediante solicitação.”
  - A restrained list of invitation contexts, now including theatres.
- Phone, WhatsApp and the booking form are removed. No `tel:` or WhatsApp links exist.
- The old press-kit PDFs remain in the repository but are no longer linked or advertised as current.
- The section stacks to one column on mobile.

### Works and audiovisual catalogue

- All five public YouTube videos are represented, as listed above.
- The Jack Daniel’s full performance is a distinct full-width feature.
- No YouTube iframes, no YouTube autoplay, no player weight on page load; the featured local film autoplays muted unless reduced motion is requested.
- The three local vertical live fragments remain as archive material with native controls.

### Streaming platforms

- Platform destinations are centralised in `site.config.json → platforms`.
- The album area now lists the verified artist profiles supplied for the 2025 release:
  - Spotify: `https://open.spotify.com/intl-pt/artist/43wvNIanDW5nMR9hs0J9tJ`
  - Apple Music: `https://music.apple.com/br/artist/alds/1841725662`
  - YouTube Music: `https://music.youtube.com/channel/UC79DISBuLvSRX9FD3mosr5w`
  - Amazon Music: `https://music.amazon.com/artists/B0FS9V8S82`
  - Deezer: `https://www.deezer.com/it/artist/347502421`
  - Tidal: `https://tidal.com/artist/alds/67354120`
- Bandcamp does not exist for this project and is not displayed.
- The same six links also appear in the footer “Listen” column.
- No platform search URLs are used.
- YouTube remains separately identified as the audiovisual channel (`platforms.audiovisual.youtube`).

### Press kit 2026

- The section now uses a restrained note without a fake download button:
  - EN: “Press kit 2026 available upon request.”
  - PT: “Press kit 2026 disponível mediante solicitação.”
- The old `PRESSKIT EN.pdf` and `PRESSKIT PT.pdf` remain archived in `assets/documents/` but are not linked or presented as current technical documents.
- When supplied, the new files belong at:
  - `assets/documents/ALDS-PRESSKIT-2026-EN.pdf`
  - `assets/documents/ALDS-PRESSKIT-2026-PT.pdf`

### Responsive design

- Tested at 360, 390, 430, 768, 1024 and 1440 px.
- Body copy remains 15–16 px with comfortable line-height.
- Navigation becomes a full-width mobile menu.
- Primary controls, email and footer links use comfortable tap areas; footer links are 24 px minimum on wide screens and 44 px at ≤1100 px.
- Experiences stack into full-width editorial entries on mobile; the asymmetric composition is preserved on desktop.
- The About photograph keeps its natural 3:2 proportion at every width.
- The contact section stacks into one column, with the email as the primary action.
- Works video cards stack on mobile; the Jack Daniel’s feature becomes a single-column editorial block.

---

## V3.3 featured session

The supplied session film (`D:\Alds\alds feature video.mp4`) was inspected and copied to `assets/video/alds-feature-session.mp4`. The original source was preserved.

- Specifications: 1276 × 720, 48.20 s, 23.98 fps, H.264 High, AAC HE-AAC stereo 44.1 kHz, 4.24 MB (703 kb/s). No recompression was necessary.
- Poster: frame extracted at 6 s, saved as `assets/images/alds-feature-session-still.jpg`, then optimized to 640/960/1280 JPEG and WebP.
- Placement: hero → featured session → The Project. No other section moved.
- Player: native HTML5 video, no custom play overlay, no iframe, no additional library.
- The section label is the only heading; there is no promotional headline.
- The full session link is separate from the local film and opens YouTube in a new tab.

---

## V3.4 archive and past tours

Archive was rebuilt as a quiet, text-based **PAST TOURS** historical record. The large flyers were replaced by an editorial timeline grouped by year → tour leg → month → date and location. Only the Archive section changed; palette, typography, spacing and responsive behaviour are the established V3 identity.

- **2026 — North American Tour** (17 dated entries) and **2026 — European Tour** (14 dated entries). Events are grouped by month inside each leg. “Sacramento / San Francisco, California, USA” is kept exactly as supplied. “Homeward Festival” is shown on its own, with no invented city or country.
- **2025 — Selected dates / Brazil** (5 dated entries). Named events (Creative Residence at 242, Cutterman Company) and city-only entries (São Paulo, São José dos Campos) are preserved exactly; no venue is invented for 13/14 December.
- **2022 — European and Brazilian Tour**: a compact geographic route grouped by country (Brazil, Norway, Germany, Poland, Ukraine, Switzerland, France, Netherlands), with no dates or performance order implied.
- All entries are historical and read as past tours, not upcoming dates. Dates use a narrow column with uppercase month abbreviations (`APR`, `MAY`, `JUL`, `AUG`, `SEP`, `NOV`, `DEC`); Portuguese uses localised abbreviations. City and venue names are never translated.
- **Archival artwork**: a small grid of four images only (4 columns desktop, 2 tablet, 2 mobile), each at its original aspect ratio and linked to the original file: `tour-2026-north-america.png` (1080×1350), `tour-2026-europe.png` (1080×1350), `tour-2025.png` (1080×1350) and `tour-map-2022.webp` (1440×1654). Captions: `NORTH AMERICA / 2026`, `EUROPE / 2026`, `BRAZIL / 2025`, `EUROPE & BRAZIL / 2022` (PT: América do Norte, Europa, Brasil, Europa e Brasil).
- The three 2026/2025 posters were copied into `assets/images/` under stable names; derivatives at 320/480/768 are generated by `scripts/optimize-images.py`. Originals and the existing 2022 map were not renamed or overwritten.
- EN and PT stay in parity through `scripts/translations.json` and `scripts/build-pt.mjs`; archive alt text is mapped for both languages.

Factual note for review (not published on the site): the 2025 poster visibly names venues for some dates (for example “Casa Rockambole” for 13/14 December, “La Casa” for 19 December and “Private Show” for 11 December) that the supplied text list omits. The site follows the supplied list and does not add them. The 2026 Europe poster still says “more dates to be announced soon!”, which suits a poster but not a completed historical archive; it is shown only as archival artwork.

---

## Content and factual care

- The touring history is now published as a documented PAST TOURS archive: 2026 North American and European legs, 2025 selected dates in Brazil, and the 2022 European/Brazilian route. The site does not invent dates, cities, venues or festival appearances.
- The 2026 European and North American lists follow the supplied data exactly. “Homeward Festival” is shown without an invented city. The 2025 list follows the supplied entries; venues visible on the poster but absent from the list are not added. See the V3.4 note below.
- Listening experiences and theatre, gallery and cultural contexts are described as possible contexts, not as fixed existing formats.
- The TUYO materials are present in the asset folder but are not published until their relationship to ALD’S is confirmed.
- The old press kits remain archived but unlinked. The current rider and stage plot are not described as available.
- Streaming links use the verified artist profiles supplied for the 2025 album in both the album area and the footer; Bandcamp does not exist for the project.
- The 2022 route map and the 2026/2025 tour posters are real archival documents. They are not presented as current tour dates.
- The 1200 × 630 social image is a real crop of an ALD’S photograph, not a fabricated composite.

---

## Before publishing

1. Confirm the final biography and any touring details that should be published; the PAST TOURS archive is built from the supplied lists.
2. Confirm the 2025 Brazilian venue names for 13/14 December and 19 December if they should be published (the posters show venues that the supplied list omits).
3. Add the official square album artwork and replace the current wide press-kit cover.
4. Supply `ALDS-PRESSKIT-2026-EN.pdf` and `ALDS-PRESSKIT-2026-PT.pdf`, then convert the request note into links.
5. Confirm whether the TUYO materials belong to ALD’S and how they should be credited.
6. Review all image and video credits and permissions.
9. Approve the social-card crop.
10. Decide whether the GitHub Pages URL remains the production URL or a custom domain will be used.
11. Complete Search Console verification and sitemap submission after deployment.

---

## Technology

Plain HTML, CSS and JavaScript. No framework and no client-side runtime dependency, apart from Google Fonts.

Small build/utility scripts:

- `node scripts/build-pt.mjs` — generates the static Portuguese page.
- `python scripts/optimize-images.py` — generates responsive image derivatives and the social card.

Deployment target: GitHub Pages project site. The repository contains no analytics, trackers, embedded players or third-party widgets.

---

## Documentation

- `TECHNICAL-AUDIT.md` — baseline audit, priority findings and post-implementation results.
- `SEO-CHECKLIST.md` — metadata, crawl, accessibility, performance, validation and Search Console checklist.
- `ASSET-MAP.md` — original asset inventory and roles.
- `README.md` — this file: local preview, build, image workflow, URL configuration and deployment.
