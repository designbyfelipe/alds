# ALD’S — Website V3.1

Bilingual, responsive, static website for ALD’S / Alex Vinicius.

## V3.1 positioning

ALD’S is presented as an artistic project by Alex Vinicius exploring sound through:

- Live performance.
- Listening experiences.
- Audiovisual works.
- Proposals and collaborations with galleries, cultural institutions, curators and artistic spaces.

The site treats listening experiences, gallery contexts and experimental presentations as artistic practices and possible contexts for proposals. It does not claim that every format is already an established production.

Contact is direct and editorial. There is no booking form: visitors write to the booking email, which is the primary contact method.

## Run locally

No build step is required. Open `index.html` in a browser, or start a local server in this directory:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

A local server is recommended when testing the embedded video files.

## Structure

```text
alds-website/
├── index.html
├── README.md
├── ASSET-MAP.md
└── assets/
    ├── images/
    ├── video/
    └── documents/
```

## V3.1 refinements

### About portrait

- `assets/images/ALDS PROMO.jpeg` is displayed at its natural 1600 × 1066 (3:2) proportion.
- `.about-photo` uses `aspect-ratio: 1600 / 1066` on both desktop and mobile; the previous portrait crop and forced `max-height` were removed.
- Alex’s face, hat and clothing remain visible. The image is not stretched or replaced.

### Contact

- The booking form, its fields, proposal selector, submit button, validation, status messages, submission JavaScript, form CSS and form-only translation keys were removed.
- The Invite / Book section keeps its editorial visual language and now contains:
  - The headline “BRING ALD’S INTO YOUR SPACE.”
  - A short introduction about performances, listening experiences, cultural presentations and artistic collaborations.
  - A visible `mailto:` link to `alds.shows@gmail.com`.
  - A clearly marked phone placeholder, `+55 (11) 9XXXX-XXXX`, displayed as plain text with “PHONE / WHATSAPP — TO BE CONFIRMED”. It is deliberately not a `tel:` or WhatsApp link.
  - A 2026 press kit preparation block with archival presskit links.
  - A restrained right-hand list of invitation contexts.
- The section stacks to one column on mobile.

### Works and audiovisual catalog

The Works section represents all five public YouTube videos:

| # | Work | URL | Treatment |
|---|---|---|---|
| 01 | LOST SOUL | `https://youtu.be/12SLotM4Vyw` | Video card; collaboration with Matt Abeler |
| 02 | 3060 [OVER FEAR] | `https://youtu.be/Iwpc2Ba0JNc` | Video card |
| 03 | NINHO | `https://youtu.be/LhNLg85rQE8` | Video card |
| 04 | SAL | `https://youtu.be/u9Tv40Ne8s4` | Video card |
| 05 | LIVE AT JACK DANIEL’S ART SESSIONS | `https://youtu.be/3JVsw4ewyYk` | Distinct full-width live documentation feature; 22:11, 4K |

- All video links open on YouTube in a new tab with `rel="noopener noreferrer"`.
- No YouTube iframes are used, so no autoplay occurs and no player is loaded until the visitor opens YouTube.
- The exact channel CTA follows the selected videos: “FOR ALL VIDEOS, VISIT ALD'S ON YOUTUBE ↗”, linking to `https://www.youtube.com/@aldsisreal/`.
- The two local vertical live fragments remain below as archive material, with native controls and no autoplay.

### Streaming

- Spotify and Apple Music appear as discreet textual links beside the album, not as large platform buttons.
- They currently use platform search destinations and can be replaced with direct ALD’S artist/release URLs when confirmed.
- The footer includes a separate “LISTEN / STREAMING” column with the same destinations.
- YouTube video access stays separate from music streaming.

### Press kit 2026

- The previous “technical materials available on request” note was replaced with:
  - EN: “The 2026 press kit, including updated technical and production information, is currently in preparation.”
  - PT: “O press kit 2026, incluindo informações técnicas e de produção atualizadas, está em preparação.”
- The interface shows “PRESS KIT 2026 — IN PREPARATION” without a broken download button.
- The old `PRESSKIT EN.pdf` and `PRESSKIT PT.pdf` remain linked only as archival versions.
- When supplied, the new files should be placed at:
  - `assets/documents/ALDS-PRESSKIT-2026-EN.pdf`
  - `assets/documents/ALDS-PRESSKIT-2026-PT.pdf`

### Responsive design

- Tested at 360 px, 390 px, 430 px, 768 px, 1024 px and 1440 px.
- Body copy remains 15–16 px with comfortable line-height.
- Navigation becomes a full-width mobile menu. Language controls, email, presskit, streaming and footer links use at least 44 px tap areas where practical.
- Experiences stack into full-width editorial entries on mobile; the asymmetric composition is preserved on desktop.
- The About photograph keeps its natural 3:2 proportion at every width.
- The contact section stacks into one column, with the email as the primary action.
- Works video cards stack on mobile; the Jack Daniel’s feature becomes a single-column editorial block.

## Content and factual care

- Alex’s latest feedback updates the touring history to three European tours and a US tour. The site does not invent dates, cities, venues or festival appearances.
- Listening experiences and gallery/cultural contexts are described as practices and possible contexts, not as fixed existing formats.
- The TUYO materials are present in the asset folder but are not published until their relationship to ALD’S is confirmed.
- The old presskits are linked as archival documents. The current rider and stage plot are not described as available.
- Streaming links currently open platform search pages. Replace them with direct release URLs when confirmed.
- The 2022 tour artwork and announcement are real archival documents. They are not presented as current tour dates.

## Before publishing

1. Confirm the final biography, touring history and any dates/cities that should be published.
2. Replace the phone placeholder with the confirmed number, keeping the “to be confirmed” note until it is verified.
3. Add the official square album artwork and replace `presskit-cover.webp`.
4. Replace the platform search links with direct Apple Music and Spotify release URLs.
5. Supply `ALDS-PRESSKIT-2026-EN.pdf` and `ALDS-PRESSKIT-2026-PT.pdf`, then convert the preparation status into download links.
6. Confirm whether the TUYO materials belong to ALD’S and how they should be credited.
7. Review all image and video credits and permissions.

## Technology

Plain HTML, CSS and JavaScript. No framework, build process or third-party runtime dependency is required. Google Fonts are loaded remotely, with local serif, sans-serif and monospace fallbacks.
