# Final review (28 Nov 2026, late evening)

Everything below is local. Nothing has been pushed, merged or deployed. Three repositories, three branches, listed at the end with what to run.

## 1. Where to look

| Deliverable | Preview | Record |
|---|---|---|
| Portfolio site | `cd ~/Github/jacksangster03.github.io-redesign/site && npm run build && npm run preview` then http://localhost:4322/ | `docs/portfolio-redesign/screenshots-2026-11-28-final/` (home, projects, about, activity, research at 1440, 1024, 768 and 375; `hero-object-1..6.png`) |
| GitHub profile README, dark | `cd ~/Github/jacksangster03 && python3 -m http.server 4400 --bind 127.0.0.1` then http://127.0.0.1:4400/preview/6-dark-dark.html | `docs/previews/6-dark-dark-full.png` |
| GitHub profile README, light | http://127.0.0.1:4400/preview/6-dark-light.html | `docs/previews/6-dark-light-full.png`, `6-dark-1024.png`, `6-dark-768.png`, `6-dark-mobile.png` |
| README source | `~/Github/jacksangster03/concepts/6-dark/README.md` (concept 7, light, is the same content on the light palette) | rendered through the GitHub markdown API by `scripts/preview.mjs` |
| CV, four projects (public, your choice) | `~/Github/cv-builder/output/web.pdf` | `docs/renders-2026-11-28/web-1.png` |
| CV, five projects (adds AI Memory Lab) | `~/Github/cv-builder/output/web5.pdf` | `docs/renders-2026-11-28/web5-1.png` |
| Audits | `docs/portfolio-redesign/audits/` | `lh-*.json` (Lighthouse, mobile), `axe-*.json` (axe-core 4, six pages) |
| Activity evidence | `docs/portfolio-redesign/ACTIVITY-INVENTORY-2026-11-28.md` | one row per entry with source on disk |

## 2. Competition figures (owner-confirmed)

You confirmed these on 28 Nov 2026. They are restored everywhere they appeared and treated as facts, not claims to verify.

| Figure | Kind | Where it appears |
|---|---|---|
| Amazon Shipping Industry Challenge, 1st, 240+ students | individual participants | site (projects, activity, about proof strip, home proof strip), README (Argo card, achievement badge), CV (`web`, `web5`, `web_argo`, `finance_2026`, `ai_ml_2026`) |
| IE AI Module Demo Day, 1st, 240+ students | individual participants | site (projects, activity, about, home), README badge, CV variants carrying RepMint |
| IE Cursor AI Hackathon, 2nd, 300+ competitors | individual participants | site (projects, activity, about, home), README (Sentinel card, badge), CV (`web`, `web5`, `web_sentinel`) |
| AstraZeneca × IE Tech Impact Lab, 2nd, 24 teams | competing teams | site, README (SEIL card, badge), CV (all variants with SEIL) |
| GDG TechRoulette, finalist, top 9 of 32 teams | competing teams | site activity and archive card, README badge |

The site build was grepped after the restore: `dist/projects/`, `dist/activity/`, `dist/about/` and `dist/index.html` all carry the strings. `web.pdf` and `web5.pdf` were text-extracted and carry them. The README achievement badges now carry them in their alt text and SVG label.

## 3. Checks completed locally

**Accessibility.** axe-core on `/`, `/projects/`, `/about/`, `/activity/`, `/research/`, `/work/evident/` at 1440 × 900 with a 2.5 s load delay so reveal transitions finish: 0 violations on all six. The three earlier contrast reports (projects and research ledes, research kicker) were mid-transition opacity blends; measured token contrast is 5.24:1 for muted text and 6.48:1 for the accent ink on the light background. The light `--faint` token was darkened to `#5d7569` (4.88:1 on the page, 4.61:1 on cards) because it is used for 11 to 12 px mono labels in the showcase, filmstrip and Now sections. Dark-mode tokens were already above 5.8:1. Lighthouse (mobile): home 99 / 100 / 100 / 100, projects 99 / 100 / 100 / 100, work/evident 91 / 100 / 100 / 100 (performance / accessibility / best practices / SEO).

**Widths.** Screenshots at 1440, 1024, 768 and 375 for five pages; `scrollWidth` equals the viewport on every page at every width (no horizontal overflow). The showcase and filmstrip are horizontal scroll-snap strips by design, so neighbouring cards are cut at the viewport edge on purpose. Mobile hero stacks the brain above the name; name is `clamp(56px, 7.8vw, 112px)`.

**Hero objects.** Static crops of each phase (`hero-object-1..6.png`): lateral brain with cerebellum and brainstem, DNA double helix with rungs, dopamine with atom clouds (RDKit geometry), choline kinase β Cα trace (PDB 3FEG), five-layer network, loss surface with the descent path and current point. All six read correctly at 660 × 640.

**Clipping, whitespace, transitions.** Descender fix (`.mask` padding) checked on the name and section headings at 1440 and 375. Sections tightened earlier today; no change in this pass. Reduced-motion: static hero frame, no reveal transitions (`prefers-reduced-motion` rule in `v3.css`).

**Links.** Internal link check over `dist/`: no broken internal links. README links to the site: every `jacksangster03.github.io/...` path in the README resolves to a file in `dist/` (`/cv/` resolves to the PDF directory; the PDF itself is linked from the site header). External links were not fetched in this pass.

**Consistency across CV, portfolio and README.**

| Fact | CV (`web`) | Portfolio | README |
|---|---|---|---|
| MCSBT dates | Sep 2026 – Jul 2027 | Sep 2026 – Jul 2027 (About timeline) | "now computer science" |
| MiM dates, GPA | Sep 2025 – Jul 2026, 3.62/4 | Sep 2025 – Jul 2026 (GPA not shown) | not shown |
| Imperial | Oct 2022 – Jun 2025, 2:1 | 2022 – 2025 | "Biochemistry at Imperial" |
| Evident | Nov 2026; F1 0.90 on 340; 2,722 statements; 17 % of grades | same metrics | card: same one-liner; research table not applicable |
| SEIL | May – Jun 2026, 2nd of 24 teams | May – Jun 2026, 2nd (24 teams) | card and badge, 24 teams |
| Sentinel | Mar 2026, 2nd of 300+ competitors | Mar 2026, 2nd (300+ competitors) | card and badge |
| Argo | Jun – Jul 2026, 1st of 240+ students, AUC 0.64, 360 deals | Jun – Jul 2026, same | card and badge |
| AI Memory Lab | `web5` only: 60 runs, 20 seeds, 0.1 pp | Nov 2026, 60 runs | research table: 60 runs |
| Project count | n/a | 27 | 6 cards + "the other 21" = 27 |
| Languages | English, Spanish (native), German (intermediate, A-level A), Russian (basic, GCSE 9), French (basic) | English (native), Spanish (native), German (intermediate), French (beginner), Russian (beginner) | not shown |

One wording difference to note: the CV says "basic" for Russian and French, the site says "beginner". Same level, different word; tell me if you want one of them changed.

**Refresh workflows.** Site: `.github/workflows/refresh-data.yml` and `scripts/refresh-data.sh` pull only the public events API (which cannot return private repositories) and were run locally (6 public repositories summarised). Profile: `.github/workflows/profile.yml` filters `fork == false and private == false` at the API query and has a second guard step that fails the job if any `"private": true` appears in the data; `scripts/refresh.sh` mirrors it locally. Neither workflow is enabled yet (they run on the branch only once merged). No secrets beyond the default `GITHUB_TOKEN`.

**CV.** `web` (Evident, SEIL, Sentinel, Argo): one page, every skills line, achievements line, Finance Society with membership figure, full coursework note. `web5` (adds AI Memory Lab): your choice for the site. One page without removing any skills line, with the full summary and the Finance Society membership figure. Cost, all content edits in `web5.yaml` only, template and CSS untouched: the school-era achievements line is dropped; the MCSBT coursework note loses "relational database design" and "concurrent" (keeps SQL and socket programming); the Imperial research clause reads "human CHKB Q328R" instead of "the human CHKB Q328R variant"; the StockHub bullet is shortened to one line. `web_argo`, `web_sentinel`, `ai_ml_2026`, `bioai_2026`, `finance_2026` all one page. `site/public/cv/Jack_Sangster_CV.pdf` is now `web5_qt.pdf` (five projects plus Queen's Tower Capital), chosen on 28 Nov, late evening.

## 4. Checks that need deployment (cannot be done locally)

- GitHub's own README render: the markdown API render used for the previews is the same sanitiser, but SVG animation (SMIL) and image caching behaviour are only confirmed on github.com. The entrance SVGs are 300 to 400 KB; GitHub proxies images through Camo, which has served files of this size for the earlier concepts, but confirm on the live profile.
- Canonical URLs and the `og:image` on `jacksangster03.github.io/*` (404 until the Pages source is switched to the new build).
- Pages source switch itself (`deploy.yml` on the redesign branch is written but not enabled).
- Google Fonts and external project links from the deployed origin (CSP, mixed content): none expected, not testable without the host.
- The refresh workflows on a schedule (first scheduled run writes `data/github/*.json` and the Now fragment).

## 5. Still open for you

1. Citi Corporate Banking Game and MiM capstone: team or individual, and the month. Shown as "1st place" with team attribution on the capstone (verified from the capstone folder) and unresolved on the Citi game.
2. IndesIAhack: nothing on disk; not on the site.
3. Screen recordings for the showcase (project screenshots are used meanwhile).
4. Merge and deploy approval. Pushing `redesign/prototypes` and `redesign/concepts` publishes nothing by itself: the site deploys from the Pages source branch and the profile README is read from `main`, so both need a merge once you approve.

## 6. Repositories

| Repo | Branch | State |
|---|---|---|
| `~/Github/jacksangster03.github.io-redesign` (worktree) | `redesign/prototypes` | committed locally |
| `~/Github/jacksangster03` | `redesign/concepts` | committed locally; root `README.md` untouched |
| `~/Github/cv-builder` | `main` | uncommitted; your own earlier edits (README, `build.py`, `master.yaml`, two variants, template) are in the same tree, so I have not staged anything |


## 8. Refinement pass (29 Nov 2026, published)

Branches `refine/visual-audit` (site) and `refine/light` (profile), both fast-forwarded into `main` and published after Jack's approval of the still frames and the lighter README.

**Scientific objects, hybrid rendering.** Particles gather (1.2 s), the structure reveals over them (0.6 s), holds and rotates (6 s) with the particles kept as fine dots, dissolves (0.6 s) while the particles drift to the next object. Geometry: fsaverage4 cortex mesh with sulcal depth (FreeSurfer via nilearn) plus procedural cerebellum and brainstem; B-form DNA; dopamine from RDKit with element colours; choline kinase β cartoon from the 3FEG Cα trace and HELIX/SHEET records; a 3-5-6-5-2 network with travelling signals; a loss surface with the gradient-descent path. Website: Canvas 2D, 50 fps on the brain hold at 1440 px (one subdivision level looked smoother but dropped to 15 fps, so the base mesh ships). GitHub: SMIL, 54 s loop, structures at fixed best views, ~880 KB per palette; the `<picture>` must stay on one line inside its link or GitHub's renderer ejects it.

**Captions.** None visible. Website: tooltip on hover, focus (keyboard) or tap, with Escape to close; the research cartoon has the same. GitHub: descriptive alt text only.

**Copy.** Direct headings (Selected work, About, Recent activity, Current work, Scientific research, Technical toolkit, Contact); the research interests sentence; no repeated kickers; contact wording without geography.

**README.** Adaptive pale-sage/forest entrance, text navigation, bare brand icons (GitHub mark theme-adaptive), neutral theme-adaptive badges with measured widths, editorial activity table with gold and silver result pills (Queen's Tower Capital finalist added, internal notes removed), Current work, toolkit as a compact table. Refresh workflow unchanged apart from the Now fragment format; it writes only the `now:` block.

**Checks before publishing.** axe: 0 violations on home and research after the change. Hero tooltip verified by hover, focus and simulated touch tap. Record screenshots in `screenshots-refine/` (home light and dark at 1440 and 375, hero cycle frames, tooltips) and in the profile repo under `docs/previews/refine/` and `docs/previews/hybrid/`.


## 9. Final brain and polish pass (29 Nov 2026, published)

- Website brain: WebGL layer (`site/src/scripts/brain-gl.js`, data `site/src/assets/brain.bin`, 713 KB, loaded after first paint) renders the fsaverage5 cortex with smooth per-pixel shading, sulcal-depth occlusion and a rim light in deep forest green; cerebellum and brainstem included. 50 fps. The 2-D fsaverage4 mesh remains as the fallback while the data loads or where WebGL is unavailable.
- GitHub brain: 36 views pre-rendered by the same shader into one WebP strip per palette (`data/frames/`), stepping through during the hold, so it rotates. Entrance files 805 KB (light) and 845 KB (dark), smaller than before. DNA, dopamine and protein sway gently during their holds.
- Particles: hidden during every hold on both platforms.
- Focus ring: not shown for mouse clicks on the hero; keyboard focus still shows it.
- Footer: one global gap before the footer (88 / 64 / 48 px), measured live at 88 px on About, Projects, Research and a case study, 48 px on the phone.
- Contact navigation: active while the footer is in view, restored on scrolling up; direct `#contact` links work on every page (the Projects explorer now keeps the URL hash); mobile menu too.
- AI Memory Lab: "[YOU] on AI + X" attribution with the 20-of-200+ selection, confirmed by Jack on 29 Nov.
- Live checks (`screenshots-live3/`): light and dark WebGL brain, hold without particles, transition with particles, phone hero and footer; profile light hold, rotation confirmed by pixel difference, transition, phone.


## 10. Brain image pass (29 Nov 2026, published)

The hero brain is now Jack's supplied translucent render (`site/src/assets/brain-dark.webp` 271 KB, `brain-light.webp` 171 KB): black-to-alpha conversion, 90 px edge feather, glow confined to the body; the light variant is built from a texture-derived silhouette with deeper forest tones, a local-contrast lift on the folds and a tighter edge. The image floats (slow drift, 1.2 percent breathing, pointer parallax) while particles gather onto anchors sampled from its silhouette and dissolve away again. The same two files drive the README entrance (SMIL drift and breathing). The WebGL renderer, mesh data and pre-rendered strip were removed. README typing is character-stepped so only whole glyphs ever show and exactly one cursor follows the last character.

Live checks (`screenshots-live4/`, profile `docs/previews/live4/`): both palettes on both platforms, phone width, 121 fps, no console errors, tooltip by hover and tap, footer gaps 88 px, direct `#contact` link, CV unchanged, refresh workflow green with no private data.
