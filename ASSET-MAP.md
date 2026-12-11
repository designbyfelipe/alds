# ALD’S V3.4 — Asset map

Updated for Technical Optimization V1, Editorial Refinement V3.2, Featured Session V3.3 and the V3.4 Archive rebuild. Original photographs remain untouched in `assets/images/` with their supplied filenames, including spaces and parentheses. No original photograph was renamed or deleted.

The live pages no longer reference those originals directly. Every content image is served from `assets/images/optimized/` through `<picture>` with AVIF, WebP and JPEG derivatives, responsive `srcset` and fixed intrinsic dimensions. Video posters are served from the same folder as optimized JPEG/WebP. The 1200 × 630 social card lives in `assets/images/social/`. The tables below still describe the originals and their intended roles; the derivative filenames mirror the original basename, for example `ALDS LIVE (14).jpeg` → `alds-live-14-hero-{640,960,1280}.{avif,webp,jpg}`. Regenerate with `python scripts/optimize-images.py`; mappings are defined in that script.

**Legend:** Implemented = used by the current page. Fallback = retained as a temporary replacement if an original fails to load. Available = present but not currently used. Hold = intentionally not used pending confirmation. Missing = not supplied yet.

## Implemented photographs

| Actual filename | Intended section | Recommended usage | Status |
|---|---|---|---|
| `ALDS LIVE (14).jpeg` | Home hero | Full-bleed hero; green backlight silhouette, 1280×853 | Implemented |
| `ALDS LIVE (7).jpeg` | Experiences / Live performances | Wide stage image; blue and amber lights, full band, 1280×853 | Implemented |
| `ALDS LIVE (5).jpeg` | Experiences / Listening experiences | Intimate room with audience seated around the performance, 1280×720 | Implemented |
| `ALDS LIVE (16).jpeg` | Experiences / Art & cultural contexts | Gallery-like space with plants, screen and warm light, portrait 853×1280 | Implemented |
| `ALDS PROMO.jpeg` | About | Alex Vinicius portrait with hat and patterned jacket, 1600×1066; displayed at natural 3:2 proportion | Implemented |
| `tour-map-2022.webp` | Archive | 2022 tour poster with map and city list, 1440×1654 | Implemented |
| `tour-2026-north-america.png` | Archive | North American Tour 2026 poster, 1080×1350 | Implemented |
| `tour-2026-europe.png` | Archive | European Tour 2026 poster, 1080×1350 | Implemented |
| `tour-2025.png` | Archive | Brazil 2025 selected-dates poster, 1080×1350 | Implemented |
| `presskit-cover.webp` | Works / album | Warm paper artwork with “The Beginning Of All This / ALD’S”, 2048×1134 | Implemented as temporary album artwork; official cover pending |
| `lost-soul-thumbnail.jpg` | Works / LOST SOUL | Official YouTube thumbnail, 1280×720 | Implemented |
| `3060-thumbnail.jpg` | Works / 3060 [OVER FEAR] | Official YouTube thumbnail, 1280×720 | Implemented |
| `ninho-thumbnail.jpg` | Works / NINHO | Official video still, 1280×720 | Implemented |
| `sal-thumbnail.jpg` | Works / SAL | Official visualizer still, 1280×720 | Implemented |
| `jack-session.webp` | Works / Live at Jack Daniel’s Art Sessions | Still used for the full-performance feature | Implemented |
| `alds-vid-01-still.jpg` | Works / Live archive | Poster frame extracted from `alds-vid-01.mp4` (480×848) | Implemented; new derivative |
| `alds-vid-02-still.jpg` | Works / Live archive | Poster frame extracted from `alds-vid-02.mp4` (720×1280) | Implemented; new derivative |
| `alds-vid-03-still.jpg` | Works / Live archive | Poster frame extracted from `alds-vid-03.mp4` (720×1280) | Implemented; new derivative |
| `alds-feature-session-still.jpg` | Featured session | Poster frame extracted from `alds-feature-session.mp4` at 6 s (1276×720) | Implemented; new derivative |

## Live photography inventory

The full `ALDS LIVE (1)`–`(23)` sequence is present as JPEG. The four images used in V3 are marked Implemented. The others are available for a future archive/gallery expansion and were not forced into the current composition.

| Actual filename | Orientation / notes | Recommended usage | Status |
|---|---|---|---|
| `ALDS LIVE (1).jpeg` | Landscape 1600×1066; green-lit room, audience | Alternative listening / cultural context image | Available |
| `ALDS LIVE (2).jpeg` | Landscape 1280×854; audience and venue interior | Archive / audience atmosphere | Available |
| `ALDS LIVE (3).jpeg` | Portrait 960×1280; outdoor stage at dusk | Archive / touring atmosphere | Available |
| `ALDS LIVE (4).jpeg` | Landscape 1280×853; outdoor tent performance | Live performance alternative | Available |
| `ALDS LIVE (5).jpeg` | Landscape 1280×720; intimate room with audience | Listening experiences | Implemented |
| `ALDS LIVE (6).jpeg` | Portrait 853×1280; black-and-white stage portrait | Press / editorial portrait alternative | Available |
| `ALDS LIVE (7).jpeg` | Landscape 1280×853; full band under blue/amber lights | Live performances | Implemented |
| `ALDS LIVE (8).jpeg` | Landscape 1280×853; dramatic stage beams | Archive / live atmosphere | Available |
| `ALDS LIVE (9).jpeg` | Landscape 1280×853; blue/pink stage, guitarist | Live performance alternative | Available |
| `ALDS LIVE (10).jpeg` | Landscape 1280×853; keyboard and vocal, warm haze | Press / live alternative | Available |
| `ALDS LIVE (11).jpeg` | Landscape 1280×853; full band, blue and pink | Live performance alternative | Available |
| `ALDS LIVE (12).jpeg` | Landscape 1280×853; audience and band | Archive / audience atmosphere | Available |
| `ALDS LIVE (13).jpeg` | Portrait 853×1280; narrow beam of light | Editorial / poster alternative | Available |
| `ALDS LIVE (14).jpeg` | Landscape 1280×853; green backlight silhouette | Home hero | Implemented |
| `ALDS LIVE (15).jpeg` | Portrait 853×1280; outdoor portrait with guitar | About alternative | Available |
| `ALDS LIVE (16).jpeg` | Portrait 853×1280; gallery-like space with plants | Art & cultural contexts | Implemented |
| `ALDS LIVE (17).jpeg` | Portrait 853×1280; small stage, full band | Archive / live alternative | Available |
| `ALDS LIVE (18).jpeg` | Landscape 1080×720; warm silhouette | Editorial / hero alternative | Available |
| `ALDS LIVE (19).jpeg` | Landscape 1080×718; pink-lit guitarist | Live performance alternative | Available |
| `ALDS LIVE (20).jpeg` | Landscape 1280×853; audience in a warm venue | Archive / audience atmosphere | Available |
| `ALDS LIVE (21).jpeg` | Landscape 1080×720; guitarist in a small venue | Live performance alternative | Available |
| `ALDS LIVE (22).jpeg` | Landscape 1170×812; warm keyboard and vocal | Press / live alternative | Available |
| `ALDS LIVE (23).jpeg` | Landscape 1600×1066; full stage with light beams | Archive / live alternative | Available |

High-resolution TIF masters are also present: `ALDS LIVE (1).tif`, `ALDS LIVE (2).tif`, `ALDS LIVE (3).tif`. They are 60–71 MB each and are not web-ready; use the JPEG versions on the site. Keep the TIFs as archive masters.

## Artist and TUYO materials

| Actual filename | Intended section | Recommended usage | Status |
|---|---|---|---|
| `ALDS PROMO.jpeg` | About | Primary artist portrait | Implemented |
| `ALDS TUYO.jpeg` | Not used | Group photograph in front of a window; relationship to ALD’S not confirmed | Hold |
| `ALDS TUYO COMP.jpeg` | Not used | Composite of three polaroid-style images; relationship to ALD’S not confirmed | Hold |
| `ALDS TUYO (1).tif` | Not used | High-resolution TIF master; relationship to ALD’S not confirmed | Hold |
| `ALDS TUYO (2).tif` | Not used | High-resolution TIF master; relationship to ALD’S not confirmed | Hold |
| `ALDS TUYO (3).tif` | Not used | High-resolution TIF master; relationship to ALD’S not confirmed | Hold |

Do not publish the TUYO materials until Alex confirms whether they belong to ALD’S and how they should be credited.

## Archival and graphic assets

| Actual filename | Intended section | Recommended usage | Status |
|---|---|---|---|
| `tour-map-2022.webp` | Archive | Primary 2022 tour artwork (Europe & Brazil route) | Implemented |
| `tour-2026-north-america.png` | Archive | 2026 North American Tour artwork | Implemented |
| `tour-2026-europe.png` | Archive | 2026 European Tour artwork | Implemented |
| `tour-2025.png` | Archive | 2025 selected-dates Brazil artwork | Implemented |
| `tour-editorial.webp` | Not currently used | Previous 2022 tour announcement; superseded in V3.4 | Available; not referenced |
| `presskit-cover.webp` | Works / album | Current album artwork placeholder | Implemented |
| `stage-plot-page.webp` | Not currently used | Stage plot scan; historical, not a current 2026 technical document | Hold |
| `technical-rider-page.webp` | Not currently used | Technical rider scan; historical, not a current 2026 technical document | Hold |
| `live-portrait.webp` | About / press | Previous portrait alternative | Available |
| `ninho-thumbnail.webp` | Works / NINHO | Smaller previous thumbnail | Available; superseded by the JPG |

## Previous-version images retained but not referenced

These files stay in the folder as archive material. The current pages do not reference them and there is no runtime image fallback: each content image is served from `assets/images/optimized/` with its own AVIF/WebP/JPEG chain, so a missing source is caught during the static asset audit rather than swapped at runtime.

| Actual filename | Former role | Status |
|---|---|---|
| `hero-stage.webp` | Home hero | Retained; not referenced |
| `live-blue-stage.webp` | Live performances | Retained; not referenced |
| `live-keyboard.webp` | Listening experiences | Retained; not referenced |
| `stage-outdoor.webp` | Art & cultural contexts | Retained; not referenced |
| `portrait-mirror.webp` | About portrait | Retained; not referenced |
| `alds-live-05.jpg`, `alds-live-07.jpg`, `alds-live-14.jpg`, `alds-live-20.jpg`, `alds-promo.jpg` | Normalized V2 derivatives of the originals | Superseded; retained, not referenced |

## YouTube video catalog

All five public videos on the official ALD’S channel are represented in Works. Links open on YouTube in a new tab; no embedded players are loaded on the page.

| # | Title | URL | Presentation |
|---|---|---|---|
| 01 | NINHO | `https://youtu.be/LhNLg85rQE8` | Video card |
| 02 | LOST SOUL | `https://youtu.be/12SLotM4Vyw` | Video card; collaboration with Matt Abeler |
| 03 | SAL | `https://youtu.be/u9Tv40Ne8s4` | Video card |
| 04 | 3060 [OVER FEAR] | `https://youtu.be/Iwpc2Ba0JNc` | Video card |
| 05 | LIVE AT JACK DANIEL’S ART SESSIONS | `https://youtu.be/3JVsw4ewyYk` | Distinct live documentation feature; full performance, 22:11, 4K |

Channel CTA: “MORE VIDEOS ON YOUTUBE ↗” → `https://www.youtube.com/@aldsisreal/`.

The featured session film is a separate local asset directly after the hero. It uses the 1276 × 720 source, native controls and the full-session YouTube link. It does not reuse the Jack Daniel’s video.

## Local archive video

| Actual filename | Section | Inspection | Status |
|---|---|---|---|
| `alds-vid-01.mp4` | Works / Live archive | 480×848 vertical, 18.2 s, 24 fps; live performance with projection in a gallery-like space | Implemented as “Live fragment I” with native controls |
| `alds-vid-02.mp4` | Works / Live archive | 1080×1920 vertical, 24.1 s, 30 fps; blue-lit live performance with ALD’S title | Implemented as “Live fragment II” with native controls |
| `alds-vid-03.mp4` | Works / Live archive | 720×1280 vertical, 18.7 s, ~25 fps | Implemented as “Live fragment III” with native controls |

The archive videos are played on demand only; there is no autoplay. Original poster frames are `alds-vid-01-still.jpg`, `alds-vid-02-still.jpg` and `alds-vid-03-still.jpg`; the pages serve optimized poster derivatives (`alds-live-fragment-0*-poster-*.webp/.jpg`).

## Featured session video

| Actual filename | Section | Inspection | Status |
|---|---|---|---|
| `alds-feature-session.mp4` | Featured session | 1276×720, 48.20 s, 23.98 fps, H.264 High, AAC HE-AAC stereo 44.1 kHz, 4.24 MB | Implemented with native controls and reduced-motion-aware muted autoplay |

The original source remains at `D:\Alds\alds feature video.mp4` and was not moved or altered. The page serves `alds-feature-session-poster-1280.jpg` as the poster, with 640/960/1280 JPEG and WebP derivatives generated by `scripts/optimize-images.py`.

## Documents

| Actual filename | Section | Recommended usage | Status |
|---|---|---|---|
| `PRESSKIT EN.pdf` | Contact / press kit | English presskit, retained as archive material | Archived; not linked |
| `PRESSKIT PT.pdf` | Contact / press kit | Portuguese presskit, retained as archive material | Archived; not linked |
| `alds-presskit-en.pdf` | — | Duplicate of `PRESSKIT EN.pdf` | Retained; not referenced |
| `ALDS-PRESSKIT-2026-EN.pdf` | Contact / press kit | Future complete 2026 English press kit | Missing; not linked yet |
| `ALDS-PRESSKIT-2026-PT.pdf` | Contact / press kit | Future complete 2026 Portuguese press kit | Missing; not linked yet |

V3.3 does not link the old PDFs. The page states “Press kit 2026 available upon request.” until the new files are supplied.

## Missing or awaiting confirmation

- Verified artist profiles for Spotify, Apple Music, YouTube Music, Amazon Music, Deezer and Tidal are recorded in `site.config.json → platforms.streaming` and linked beside the album and in the footer. Bandcamp does not exist for the project and is not linked.
- Official square album artwork. `presskit-cover.webp` is used as an elegant temporary artwork; replace it when the official cover is supplied.
- The complete 2026 English and Portuguese press kits. The old PDFs are archived but unlinked.
- 2025 Brazilian venue names for the dates the supplied list leaves city-only (the poster shows some venues that are not published).
- Confirmation of the TUYO materials and their relationship to ALD’S.
- Final photography and video credits and permissions.
- The Archive now publishes the supplied 2026 North American and European dates, the 2025 selected dates and the 2022 route (see `TECHNICAL-AUDIT.md` section 15).

## Filename notes

- The artist-supplied originals use spaces and parentheses. They are kept unchanged as archive masters; the served files are slugged derivatives in `assets/images/optimized/` (for example `alds-live-14-hero-1280.avif`), so public URLs contain no spaces.
- The V2 normalized filenames (`alds-live-05.jpg`, etc.) are not the source of truth in V3. The originals take priority.
- `alds-vid-01-still.jpg`, `alds-vid-02-still.jpg`, `alds-vid-03-still.jpg` and `alds-feature-session-still.jpg` are derivatives created from the supplied videos for use as poster frames. The videos themselves were not altered.
- `assets/images/social/alds-social-1200x630.jpg` and `.webp` are the Open Graph / Twitter card crop, derived from `ALDS LIVE (14).jpeg`.
