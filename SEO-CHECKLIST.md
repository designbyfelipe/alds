# ALD’S — SEO & Technical Checklist

**Technical Optimization V1**
**Status date:** 6 December 2026
**Production URL:** `https://designbyfelipe.github.io/alds/` (GitHub Pages project site, no custom domain)
**Baseline:** V3 visual identity, photography and navigation preserved. V3.3 adds the supplied featured session film after the hero with native controls and a reduced-motion-aware muted autoplay. V3.4 rebuilds Archive as a text-based PAST TOURS timeline (2026, 2025, 2022) with four archival artworks; no other section changed.

This checklist records what is implemented, what was verified locally, and what must still be done manually after deployment. Scores quoted here are Lighthouse **lab** results from a local server, not field data.

---

## Status at a glance

| Area | Status | Notes |
| --- | --- | --- |
| Bilingual URLs | Implemented | `/` English, `/pt/` Brazilian Portuguese |
| Metadata | Implemented | Unique titles, descriptions, canonicals, OG/Twitter, locale |
| Structured data | Implemented | Valid `WebSite` + `Person` JSON-LD |
| Sitemap / robots / 404 | Implemented | Absolute URLs on the confirmed GitHub Pages base |
| Responsive images | Implemented | AVIF/WebP/JPEG, `srcset`, `sizes`, dimensions, lazy loading |
| Video loading | Implemented | Outbound YouTube links; archive videos `preload="none"`; featured session `preload="metadata"` |
| Accessibility | Implemented / verified | Lighthouse accessibility 100 on all four runs |
| Performance | Measured locally | Mobile 99, desktop 100; field data pending deployment |
| Search Console | Pending | Manual verification, sitemap submission and indexing requests |
| Content confirmations | Pending | 2025 Brazilian venue names, album art, credits, press kit, TUYO |

---

## 1. URL and language architecture

- [x] English page at `/` with `<html lang="en">`.
- [x] Portuguese page at `/pt/` with `<html lang="pt-BR">`.
- [x] Portuguese page is static HTML, fully readable without JavaScript.
- [x] No runtime translation switching; each language has its own document.
- [x] Unique English title: `ALD’S — Alex Vinicius | Sound, Art & Listening Experiences`.
- [x] Unique Portuguese title: `ALD’S — Alex Vinicius | Música, Arte e Experiências de Escuta`.
- [x] Unique meta descriptions in each language.
- [x] Self-referencing canonical on both routes.
- [x] Reciprocal `hreflang` on both routes:
  - `en` → `https://designbyfelipe.github.io/alds/`
  - `pt-BR` → `https://designbyfelipe.github.io/alds/pt/`
  - `x-default` → `https://designbyfelipe.github.io/alds/`
- [x] Language selector uses links, not buttons.
- [x] Current language is a `<span aria-current="page">`; the other language is a link with `hreflang` and `lang`.
- [x] Language links preserve the current section hash (`/#works` → `/pt/#works`) through progressive enhancement.
- [x] Asset paths are relative (`assets/...` from `/`, `../assets/...` from `/pt/`) so the project works under `/alds/`.
- [x] No root-relative asset paths that would break GitHub Pages project hosting.
- [ ] Custom-domain decision. The current absolute URLs are correct for the confirmed GitHub Pages URL only.

---

## 2. Metadata

### Titles and descriptions

- [x] English `<title>` contains the project, artist and search-relevant practice terms.
- [x] Portuguese `<title>` is a native adaptation, not a literal machine translation.
- [x] Descriptions are unique and mention music, live performance, listening experiences, audiovisual works and collaborations without fabricating claims.
- [x] `<meta name="robots" content="index, follow, max-image-preview:large">` on both indexable routes.

### Open Graph

- [x] `og:site_name`, `og:type`, `og:title`, `og:description`.
- [x] `og:url` matches the route.
- [x] `og:locale` and `og:locale:alternate`.
- [x] `og:image` absolute URL.
- [x] `og:image:type`, `og:image:width` (1200), `og:image:height` (630).
- [x] `og:image:alt` in the page language.

### Twitter / X

- [x] `twitter:card` = `summary_large_image`.
- [x] `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.
- [x] Social image is a real 1200 × 630 crop derived from `ALDS LIVE (14).jpeg`.
- [x] JPEG (91.6 KiB) and WebP (37.8 KiB) versions exist; metadata references the JPEG for broad compatibility.
- [ ] Final approval of the social crop by Alex.

### Other head items

- [x] UTF-8 charset and responsive viewport.
- [x] Theme colour preserved.
- [x] Inline SVG favicon preserved.
- [x] `<link rel="sitemap">` on both pages.

---

## 3. Structured data

- [x] One valid `application/ld+json` block per page.
- [x] `WebSite` with `@id`, `url`, `name`, `description`, `inLanguage` and `publisher`.
- [x] `Person` for Alex Vinicius with `@id`, `url`, `description`, `knowsAbout`.
- [x] `sameAs` limited to verified profiles:
  - `https://www.instagram.com/aldsisreal/`
  - `https://www.youtube.com/@aldsisreal/`
- [x] No invented awards, events, venues, affiliations, dates, durations, thumbnails, press or audience data.
- [x] JSON-LD parses successfully on both routes (validated locally).
- [ ] Optional future enhancement: add `MusicGroup`, `MusicAlbum` or `Event` only when the underlying facts and stable URLs are confirmed.

---

## 4. Sitemap, robots and 404

### Sitemap

- [x] `sitemap.xml` exists at the site root.
- [x] Contains exactly two indexable URLs: `/` and `/pt/`.
- [x] Each URL includes `xhtml:link` alternates for `en`, `pt-BR` and `x-default`.
- [x] No `404.html`, assets or fragment URLs in the sitemap.
- [x] Valid XML, UTF-8 without BOM.

### Robots

- [x] `robots.txt` allows crawling (`Allow: /`).
- [x] References `https://designbyfelipe.github.io/alds/sitemap.xml`.
- [x] No accidental `Disallow: /`.

### 404

- [x] Branded `404.html` at the repository root.
- [x] Uses the confirmed `/alds/` project base path for production links.
- [x] English and Portuguese copy, with `lang="pt-BR"` on the Portuguese text.
- [x] `<meta name="robots" content="noindex">`.
- [x] One `<h1>`, keyboard-visible focus styles, 48 px link targets.
- [ ] Confirm the live 404 after deployment: `https://designbyfelipe.github.io/alds/does-not-exist`.

---

## 5. Images

- [x] All 15 content images use responsive `<picture>` markup.
- [x] AVIF, WebP and JPEG derivatives for every content image.
- [x] Three archive-video posters have optimized JPEG and WebP derivatives.
- [x] The featured session poster has optimized 640/960/1280 JPEG and WebP derivatives.
- [x] Responsive `srcset` and meaningful `sizes`.
- [x] Explicit `width` and `height` on every `<img>`.
- [x] Hero image is preloaded with AVIF `imagesrcset` and `fetchpriority="high"`.
- [x] Hero is not lazy-loaded.
- [x] Below-the-fold images use `loading="lazy" decoding="async"`.
- [x] Descriptive alt text, including the four YouTube stills and the Jack Daniel’s still.
- [x] Existing artistic crops and aspect ratios preserved.
- [x] Originals retained untouched in `assets/images/`.
- [x] Derivatives isolated in `assets/images/optimized/`.
- [x] Social image isolated in `assets/images/social/`.
- [x] Reproducible workflow in `scripts/optimize-images.py`.
- [ ] Replace the album artwork when the official square cover is supplied.
- [ ] Confirm final photography credits and permissions.

**Derivative summary:** 129 files; 41 AVIF, 44 WebP, 44 JPEG; 4.9 MiB across all widths and formats. Each visitor downloads only the single best format/width chosen by the browser.

---

## 6. Video

- [x] All five YouTube works remain outbound links:
  - LOST SOUL — `https://youtu.be/12SLotM4Vyw`
  - 3060 [OVER FEAR] — `https://youtu.be/Iwpc2Ba0JNc`
  - NINHO — `https://youtu.be/LhNLg85rQE8`
  - SAL — `https://youtu.be/u9Tv40Ne8s4`
  - Live at Jack Daniel’s Art Sessions — `https://youtu.be/3JVsw4ewyYk`
- [x] No YouTube iframes.
- [x] No YouTube autoplay or player scripts loaded on page load.
- [x] The local featured session autoplays muted only when reduced motion is not requested.
- [x] Jack Daniel’s full performance remains a distinct feature with an outbound link.
- [x] Three local MP4 archive fragments keep native `controls`, `playsinline` and `preload="none"`.
- [x] The featured session keeps native `controls`, `playsinline`, `loop`, `poster` and `preload="metadata"`.
- [x] Optimized poster images for all four local videos.
- [x] Explicit video dimensions and the real 1276:720 aspect ratio reduce layout shift.
- [x] Channel CTA reads “MORE VIDEOS ON YOUTUBE ↗” and links to the verified channel.
- [x] Featured session sits directly after the hero, before The Project, and links to `https://www.youtube.com/watch?v=P1fXpMh0E8k` in a new tab.
- [ ] Optional: add captions or transcripts when supplied. Do not invent them.

---

## 7. Fonts

- [x] Playfair Display, Oswald and DM Mono preserved.
- [x] Google Fonts request keeps `display=swap`.
- [x] Preconnect to `fonts.googleapis.com` and `fonts.gstatic.com` (`crossorigin`).
- [x] No additional font families or heavy dependencies.
- [x] No icon library or JavaScript framework.
- [ ] Optional future work: self-host/subset the three families if privacy, reliability or font-CSS render blocking becomes a priority. Any change must preserve the approved typography.

---

## 8. Accessibility

- [x] Exactly one `<h1>` per route.
- [x] Sequential `h2`/`h3` hierarchy.
- [x] Skip link to `#main`.
- [x] Visible `:focus-visible` outlines, including variants on dark sections.
- [x] Mobile navigation supports keyboard use, Escape to close and outside click.
- [x] `aria-expanded` and `aria-controls` on the menu button.
- [x] Language controls expose language and current state.
- [x] Brand link accessible name matches its visible text.
- [x] Form-free contact remains form-free.
- [x] `prefers-reduced-motion` removes reveals and transitions.
- [x] 44 px minimum targets for primary controls; footer links use 24 px minimum on wide screens and 44 px at ≤1100 px.
- [x] Contrast strengthened:
  - Muted text `--muted: #585248`.
  - Clay text `--clay: #74492f`.
  - Works card indices use the darker clay on light backgrounds.
  - Footer text alpha raised to maintain contrast on `#19211f`.
- [x] Descriptive alt text on all content images.
- [x] External links include descriptive accessible names.
- [x] Automated Lighthouse accessibility score: **100** on EN mobile, PT mobile, EN desktop and PT desktop.
- [ ] Manual keyboard-only walkthrough on a real device.
- [ ] Screen-reader spot check (VoiceOver/NVDA) after deployment.
- [ ] Captions/transcripts for local video fragments when available.

---

## 9. Performance

### Actual Lighthouse results

Lighthouse 13.6.0, headless Chrome, local `python -m http.server 8000`, 6 December 2026. Mobile uses default Lighthouse mobile emulation/throttling; desktop uses `--preset=desktop`.

| Route | Form factor | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | Mobile | 99 | 100 | 100 | 100 | 1.6 s | 1.6 s | 0 ms | 0 | 1.6 s |
| `/pt/` | Mobile | 99 | 100 | 100 | 100 | 1.6 s | 1.6 s | 0 ms | 0 | 1.6 s |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.5 s | 0 ms | 0.01 | 0.7 s |
| `/pt/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.5 s | 0 ms | 0.01 | 0.8 s |

**Interpretation**

- These are **lab** measurements from one machine and one local server, not real-user field data.
- Lab LCP (1.6 s mobile), CLS (0) and TBT (0 ms) are within Google’s “good” thresholds, but field Core Web Vitals cannot be reported until the optimized build is live and has enough traffic.
- Scores vary slightly between runs. The figures above are the actual observed runs, not rounded marketing targets.
- The local Python server does not provide production compression, HTTP/2 or long cache lifetimes. GitHub Pages should be equal or better, but must be measured after deployment.

### Remaining Lighthouse diagnostics

- Google Fonts CSS is render-blocking on first load.
- Local document latency is inflated by `python -m http.server`.
- `styles.css` is unminified (about 4 KiB estimated savings).
- The network dependency tree reflects the Google Fonts request chain.
- Desktop image delivery has about 19 KiB of estimated savings; mobile image delivery already passes.

None of these are visual regressions. They are documented rather than hidden.

---

## 10. Validation record

### Route and width matrix

Validated at 360, 390, 430, 768, 1024 and 1440 px on both `/` and `/pt/`:

- [x] `scrollWidth` equals viewport width at every width.
- [x] Zero horizontal overflow.
- [x] All 15 images load successfully.
- [x] No bad in-page anchors.
- [x] One `h1` per route.
- [x] Three `hreflang` links per route.
- [x] Correct canonical per route.
- [x] Valid JSON-LD (`WebSite`, `Person`).
- [x] Three archive videos with `preload="none"` and the featured session with `preload="metadata"`, all with native controls.
- [x] Five YouTube links present, plus the full-session link.
- [x] No contact form fields, phone number or WhatsApp link.
- [x] Featured session rendered after the hero with the real poster and the full-session link.
- [x] Verified streaming profiles rendered beside the album and in the footer “Listen” column; Bandcamp does not exist and is not displayed.
- [x] No console errors.
- [x] No failed network requests.

### Language switching

- [x] EN → PT at 360 px from `/#works` reaches `/pt/#works`.
- [x] PT → EN returns to `/#works`.
- [x] `lang`, title, canonical and visible copy update correctly.
- [x] Current-language state is exposed with `aria-current="page"`.

### Static audit

- [x] Zero missing local assets referenced by HTML.
- [x] Zero missing `srcset` files.
- [x] Zero duplicate IDs.
- [x] Zero image tags without `width`/`height`.
- [x] Zero image tags without `alt`.
- [x] No `example.com` or fabricated domain.
- [x] Sitemap valid with two URLs and three alternates each.
- [x] Robots allows crawling and references the sitemap.
- [x] 404 uses the confirmed base path and `noindex`.

---

## 11. Search Console setup (manual, after deployment)

Do these steps only after the optimized build is live.

1. **Choose the property type.**
   - Use a **URL-prefix** property for `https://designbyfelipe.github.io/alds/` while the site remains a GitHub Pages project site.
   - A **Domain** property is only possible after a custom domain is configured.
2. **Verify ownership.**
   - URL-prefix: download the Google verification HTML file, place it at the repository root so it is served at `https://designbyfelipe.github.io/alds/<verification-file>.html`, deploy, then verify.
   - Alternatively use the Google Analytics or Tag Manager method only if one of those is intentionally added. Neither is present today.
3. **Submit the sitemap.**
   - `https://designbyfelipe.github.io/alds/sitemap.xml`
4. **Inspect both URLs.**
   - `https://designbyfelipe.github.io/alds/`
   - `https://designbyfelipe.github.io/alds/pt/`
   - Confirm Google-selected canonical matches the page canonical.
   - Use “Request indexing” sparingly; it has a quota.
5. **Check Page indexing / Coverage after 1–2 weeks.**
   - Both routes should be indexed.
   - `404.html` should be excluded by `noindex`.
6. **Check international targeting.**
   - Google uses the `hreflang` annotations directly; no legacy setting is required.
   - Confirm both language versions are discovered and that `x-default` resolves to English.
7. **Check Core Web Vitals after field data accumulates.**
   - CrUX needs real traffic over time; do not substitute lab scores for field data.
8. **Check structured data.**
   - Use the Schema Markup Validator or Rich Results Test on both routes.
   - `WebSite` and `Person` are valid but do not guarantee rich results.
9. **Bing Webmaster Tools (optional).**
   - Import the verified property from Google Search Console or verify separately.
10. **Monitor.**
    - Broken links, 404s, canonical conflicts, hreflang errors and manual actions.

**If a custom domain is added:** update `site.config.json`, all absolute URLs, `sitemap.xml`, `robots.txt`, `404.html`, the PT builder constant, regenerate `/pt/`, then re-verify the new property in Search Console.

---

## 12. Post-deployment verification

- [ ] Open both routes over HTTPS and confirm no mixed content.
- [ ] View source and confirm `lang`, title, description, canonical and `hreflang` on both.
- [ ] Test the language selector, including from a scrolled section with a hash.
- [ ] Confirm the five YouTube links and the Jack Daniel’s link open the correct works.
- [ ] Confirm the featured session sits after the hero, uses the real poster, autoplays muted only when motion is allowed and opens the full session on YouTube.
- [ ] Confirm the three archive videos show posters and do not preload media.
- [ ] Confirm images serve as AVIF/WebP in Chromium, Firefox and Safari, with JPEG fallback.
- [ ] Confirm the hero is the LCP element and loads with high priority.
- [ ] Check the social card with the Facebook Sharing Debugger, LinkedIn Post Inspector and X card tooling; refresh cached previews.
- [ ] Validate JSON-LD with the Schema Markup Validator.
- [ ] Validate `sitemap.xml` and `robots.txt`.
- [ ] Open a non-existent path and confirm the branded 404.
- [ ] Run Lighthouse mobile and desktop on both routes; record the new results separately from these local lab results.
- [ ] Check Search Console after indexing for canonical, hreflang and coverage issues.

---

## 13. Content confirmations still pending

These are content decisions, not technical failures. Do not invent the missing facts.

1. Production domain decision: keep the GitHub Pages URL or move to a custom domain.
2. Official square album artwork to replace the current wide press-kit cover.
3. Confirm the 2025 Brazilian venue names for the dates the supplied list leaves city-only, if they should be published.
4. Confirm the final biography and any further touring details; the 2026/2025 dates and 2022 route are now published.
5. Confirmation of the TUYO relationship and credit.
6. Final photography and video credits, permissions and captions.
7. `ALDS-PRESSKIT-2026-EN.pdf` and `ALDS-PRESSKIT-2026-PT.pdf`, if the 2026 press kit is to be published.
10. Approval of the 1200 × 630 social crop.

---

## 14. Rebuild checklist for future edits

- [ ] Edit visible English copy in `index.html`.
- [ ] Edit or add Portuguese strings in `scripts/translations.json`.
- [ ] Run `node scripts/build-pt.mjs`.
- [ ] Never hand-edit `pt/index.html` as the final source; it is generated.
- [ ] If adding or replacing an image:
  - [ ] Add the original to `assets/images/`.
  - [ ] Add its mapping and widths to `scripts/optimize-images.py`.
  - [ ] Run `python scripts/optimize-images.py`.
  - [ ] Update the `<picture>` markup, `srcset`, `sizes` and dimensions.
  - [ ] Rebuild `/pt/`.
- [ ] If changing the production domain:
  - [ ] Update `site.config.json`.
  - [ ] Update canonical, `hreflang`, `og:url`, `og:image`, `twitter:image` and JSON-LD in `index.html`.
  - [ ] Update the `SITE` constant in `scripts/build-pt.mjs`.
  - [ ] Update `sitemap.xml`, `robots.txt` and the base paths in `404.html`.
  - [ ] Rebuild `/pt/` and re-validate all absolute URLs.
- [ ] Re-run the route/width validation.
- [ ] Re-run Lighthouse mobile and desktop for both languages.
- [ ] Review the diff and do not commit or deploy without approval.

---

## 15. Key files

| File | Role |
| --- | --- |
| `index.html` | English page, metadata, JSON-LD, responsive images |
| `pt/index.html` | Generated Portuguese page |
| `assets/css/styles.css` | Shared styles, responsive layout, contrast and motion rules |
| `assets/js/site.js` | Navigation, reveal, language hash, image fallback |
| `scripts/build-pt.mjs` | Portuguese page generator |
| `scripts/translations.json` | EN/PT visible-copy catalogue |
| `scripts/optimize-images.py` | Image derivative and social-image workflow |
| `site.config.json` | Confirmed production URL, base path and languages |
| `sitemap.xml` | Two indexable URLs with alternates |
| `robots.txt` | Crawl permission and sitemap reference |
| `404.html` | Branded bilingual error page |
| `TECHNICAL-AUDIT.md` | Baseline audit and implementation results |
| `README.md` | Local preview, build, domain, deployment and content notes |
