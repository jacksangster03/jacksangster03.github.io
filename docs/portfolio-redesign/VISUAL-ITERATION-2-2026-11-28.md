# Visual iteration 2: two variants (28 Nov 2026)

Branch `redesign/prototypes`, local only. The previous redesign is untouched at `/`, `/work/`, `/about/`, `/activity/` and the case-study pages; the two new variants are added beside it so everything can be compared in one preview.

## 1. Preview

```bash
cd ~/Github/jacksangster03.github.io-redesign/site
npm run build && npm run preview     # http://localhost:4322
```

| Variant | Home | Work |
|---|---|---|
| A. Modern technical (Inter, white, charcoal, blue) | http://localhost:4322/a/ | http://localhost:4322/a/work/ |
| B. Minimal monochrome (Geist, neutral greys, compact) | http://localhost:4322/b/ | http://localhost:4322/b/work/ |
| Previous redesign | http://localhost:4322/ | http://localhost:4322/work/ |

A floating pill at the bottom right switches between A, B and the previous version on the same page. It is review-only and will be removed before deployment. The new pages carry `noindex` for the same reason.

About, Activity and the case-study pages still use the previous design; links from A and B go there. They get the chosen direction once you pick one.

Screenshots (1280 px and 375 px, light and dark): `docs/portfolio-redesign/screenshots-2026-11-28-v2/`.

## 2. What is shared by both variants

Structure and behaviour are identical; only tokens differ (typeface, palette, radius, spacing, heading sizes).

- `site/src/styles/v2.css`: tokens for `html[data-variant="a|b"]`, each with a light and dark palette. No serif anywhere. No coloured domain dots, no monospaced metadata, no corner ticks.
- `site/src/layouts/LayoutV2.astro`: header with Work / About / Activity, icon links for GitHub, LinkedIn, email and a labelled CV button, theme toggle, animated mobile menu, compact footer with copy-email. One scroll-reveal observer for `[data-reveal]` elements (visible without JS, revealed once in view, safety timeout so nothing stays hidden).
- Home (`/a/`, `/b/`): short hero (name, positioning line, intro, five buttons with icons, three facts), three selected projects as large clickable previews, three panels pointing to Work, About and Activity, four recent activity rows. Under two screens on desktop.
- Work (`/a/work/`, `/b/work/`): the project explorer.

### Project explorer

| View | Shows |
|---|---|
| Selected work (default) | Six projects: AI Memory Lab, RepMint, SEIL, Argo, Tierra Atlas, Sentinel |
| AI & Software (16) | Large previews for the nine written-up projects, then seven smaller ones as a compact list |
| Science & Research (12) | Five previews, seven list rows |
| Finance & Data (8) | Three previews, five list rows |
| Competitions (9) | Six previews with results, three list rows |
| All projects (26) | Compact searchable list; search matches name, one-liner, stack, category, result and period |

- Desktop: sticky sidebar with counts. Mobile: sticky horizontal chip bar.
- One action per project: the whole card or row is a link to the case study, or a button that opens the summary sheet for the 16 archive projects. No separate Details / Case study buttons.
- Large previews and small text rows never share a grid, so there are no empty slots.
- URL and history: `?view=science`, `?view=all&q=rdkit`. Category clicks push history, so back and forward work. Search updates the URL without adding history entries. Earlier links still work: `?domain=science`, `?competition=1`, `?project=casmi`.
- Keyboard: arrow keys move between views (tablist pattern), Escape clears the search, Escape closes the sheet.

### Motion

| Interaction | What moves | Duration |
|---|---|---|
| Project hover | Image scales 2 %, arrow moves 4 px, border takes the accent (A) or darkens (B) | 180 to 260 ms |
| Section reveal | Fade and 10 px rise, once, staggered 60 ms | 360 ms |
| View switch | New view fades and rises 8 px | 220 ms |
| Page navigation | Cross-fade via the View Transitions API where supported | 220 ms |
| Mobile menu | Fade and 6 px slide in, fade out | 220 / 160 ms |
| Theme toggle | Cross-fade | 200 ms |

All motion is disabled under `prefers-reduced-motion`. Nothing is hidden behind an animation: reveals fall back to visible after 2.5 s and without JS.

## 3. Copy changes

- Removed "Team projects say so; prototypes are labelled as prototypes" and "Shareable: the filter is in the URL".
- Work intro is now one line: "Projects in machine learning, science and software, from research reproductions to live applications."
- Each view has a one-line description of its content, not of the interface.
- Cards show category, status/period, title, one-liner and the result as a small pill. Team size and stack moved out of previews (still in rows, sheets and case studies).
- The explorer labels the third category "Finance & Data". The sheet and case studies still say "Finance & Decision Systems" from `CATEGORY_LABEL`; I left the shared label alone so the previous pages are unchanged. Say which wording you want and I will unify it.

## 4. Checks run

- Build: 18 pages, no errors. Browser console: no errors or warnings on any A or B page, light and dark.
- Mobile 375 px: no horizontal overflow on home, Work, Work › All (both variants).
- Search: `?q=rdkit` returns CASMI only; "1st" returns 2; nonsense shows the empty state.
- Deep link `?view=finance` opens Finance; `?project=casmi` opens the CASMI sheet; back after a category click restores the previous view and URL.
- Fonts: Inter loads on A (`document.fonts.check` true), Geist on B.
- Not run: Lighthouse, axe, real device.

## 5. Still to do after you choose A or B

1. Apply the chosen tokens and layout to About, Activity and the case-study pages (`/work/<slug>/`), then retire the `/a/` and `/b/` routes and the switcher so the chosen design lives at `/` and `/work/`.
2. Case-study page: screenshot lightbox with keyboard navigation, and a shared-element transition from the card image to the case-study hero (needs the case-study page on the new layout).
3. Decide "Finance & Data" vs "Finance & Decision Systems".
4. The outstanding content list from the implementation report is unchanged: LinkedIn post URLs, extra photos, three dates, Kearney result, Argo redeploy, CV approval, SEIL wording approval, teammate photo consent.
