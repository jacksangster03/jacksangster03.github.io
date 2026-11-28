# State, brief and acceptance criteria (saved 28 Nov 2026, evening, before the refinement pass)

Recovery document for a compacted or restarted session. Read this first; then `BRIEF-V4-AND-OPEN-DECISIONS-2026-11-28.md` for the earlier V4 brief and the long list of open factual items.

## Repositories and commits (all local, nothing pushed, nothing deployed)

| Repo | Path | Branch | Latest commit | What is there |
|---|---|---|---|---|
| Site | `~/Github/jacksangster03.github.io-redesign` (git worktree; main checkout at `~/Github/jacksangster03.github.io`) | `redesign/prototypes` | `9053dc8` | V3 site at `/`, three V4 explorations at `/explore/a|b|c/`, shared V4 components in `site/src/components/v4/`, hero engine `site/src/scripts/hero-visual.ts`, data in `site/src/data/` (projects.ts 27 projects, activity.ts 15 entries, profile.ts, dopamine.json, chkb_ca.json, skeletal.json, github-events.json) |
| Profile README | `~/Github/jacksangster03` | `redesign/concepts` | `250c04a` | Concepts 1–5 in `concepts/`, generators in `scripts/gen/`, `scripts/preview.mjs` (GitHub API render), `catalogue.json`, `data/github/*.json`, proposed `.github/workflows/profile.yml`, root `README.md` untouched |
| CV | `~/Github/cv-builder` | main (dirty: Jack's own uncommitted edits plus mine) | uncommitted | `data/variants/base_2026.yaml`, `web.yaml` (five projects), `web_argo.yaml`, `web_sentinel.yaml`, `ai_ml_2026.yaml`, `bioai_2026.yaml`, `finance_2026.yaml`; master.yaml gained `ai_memory_lab`, `casmi`, `eeg`; renders in `docs/renders-2026-11-28/`; report `docs/CV-2026-FAMILY-2026-11-28.md`. Template/CSS locked by CLAUDE.md and untouched. |

Preview servers: site `cd ~/Github/jacksangster03.github.io-redesign/site && npm run build && npm run preview` (4322); profile `cd ~/Github/jacksangster03 && python3 -m http.server 4400 --bind 127.0.0.1`.

## Decisions received 28 Nov evening

### Portfolio
- Foundation: exploration **A**. Add from B: the photograph, the research strip, the knowledge map. Keep C's scientific illustrations (protein, Krebs, amino acids), not its numbered paper layout.
- Fix clipped descenders (the g in "Sangster" and everywhere: masked text wrappers cut them).
- Cut whitespace hard: above and below the hero, between sections.
- Name and animation more prominent.
- Brain: accurate anatomical geometry; currently reads as two lobes. Improve scale, orientation, density and recognisability of all six objects.
- Typing: broad statements only: "Connecting science, computation and finance." "Exploring intelligence, from biology to machines." "Building and evaluating intelligent systems." "Building at the intersection of science and technology." No layout shift, no clipping.
- Keep showcase and filmstrip; fix misaligned progress indicators; better adjacent-slide previews.
- Project descriptions: meaningful technical detail and verified results.
- Real recordings where possible; real event photos.
- Amino acids and Krebs: subtle but visible.
- "Open notebooks" → compact current-work section; fix repo-name wrapping.
- Simpler copy; no forced philosophy, no marketing.
- Forest green stays.
- Expand and verify the activity archive from all materials.

### CV
- Public CV = `web.yaml` (Evident, AI Memory Lab, SEIL, Sentinel, Argo). Keep Stockhub, Varvara, Repsol gateway, specific coursework.
- Show final PDF and exact wording before replacing `site/public/cv/Jack_Sangster_CV.pdf`. Keep all tailored variants.

### GitHub profile (concept 5 → v2, two previews)
- Not academic: no Abstract, numbered sections, Methods, Results, figure captions, appendix.
- Entrance much larger: big name, dark forest-green banner option with lighter particles and off-white type, prominent accurate particle objects (brain, DNA, dopamine, CHKB, network, optimisation), typing with broad statements, subtle grid/contour lines, annotations, affiliations, coordinated animation, no clipped letters.
- Technical toolkit as clickable badges grouped (ML, programming and data, scientific computing, AI and software engineering, finance and optimisation), logos where sensible, each linking to a relevant project or repo; `<details>` expandable interest sections; navigation badges near the top. Only GitHub-supported interactions.
- Six project cards: AI Memory Lab, Evident, SEIL, Argo, Sentinel, Tierra Atlas, with screenshots or recordings, concise text, tech badges, verified metrics, links; rest in an expandable archive; no duplication across sections.
- Concise intro; improved pathway map (contrast, connections); compact visual achievements instead of the results table.
- Larger custom contribution and language graphics; a distinctive contribution animation; real data only; refresh workflow implemented and tested; no private repo exposure.
- Two previews: (1) dark expressive, (2) light editorial, same functionality. Verify with the real sanitiser, light/dark, mobile, links, asset sizes.

### Verification and completion
- Inventory of all activities, achievements, dates, photos, evidence.
- Citi and capstone: team or individual; leave unresolved if evidence is insufficient.
- "240+ students" (RepMint, Amazon Shipping), "300+ competitors" (Sentinel), "24 teams" (SEIL) and "top 9 of 32 teams" (Arcadia): owner-confirmed by Jack on 28 Nov 2026; retained everywhere.
- Stale project statuses.
- Evident description against methodology and results.
- Investigate independent screen recordings of projects.
- Implement and test refresh workflows for site and profile.
- Lighthouse, axe, responsive, reduced motion, performance.

## Acceptance criteria (what "done" means for this pass)
1. `/` is the refined A composition; `/explore/*` kept as records.
2. No clipped glyphs anywhere at 1440 and 375; sections tighter; hero name larger.
3. Six hero objects recognisable in a static frame; brain reads as a brain in lateral and frontal views.
4. Showcase and filmstrip indicators aligned; neighbour previews legible.
5. Activity archive verified with a source per entry; inventory document delivered.
6. CV `web` PDF rendered, wording listed, not copied to the site until approved.
7. Profile README v2 in two previews, rendered via GitHub API, all assets under the sizes that render, workflow dry-run passes locally.
8. Lighthouse and axe reports saved under `docs/portfolio-redesign/`.
9. Everything local; no push, no deploy.
