# V3 refinement round (28 Nov 2026)

Branch `redesign/prototypes`, local only. Nothing pushed or deployed. The previous V3 prototype is commit `6818164`; variants A and B are in `0932b42`; the first redesign in `50c5e76`. All recoverable.

V3 is now the whole site. The `/a/`, `/b/` and `/v3/` routes, the review switcher and the old layout are gone from the build.

## Preview

```bash
cd ~/Github/jacksangster03.github.io-redesign/site && npm run build && npm run preview   # http://localhost:4322
```

| Page | URL |
|---|---|
| Home | http://localhost:4322/ |
| Projects (explorer) | http://localhost:4322/projects/ |
| Research | http://localhost:4322/research/ |
| About | http://localhost:4322/about/ |
| Activity | http://localhost:4322/activity/ |
| Case study | http://localhost:4322/work/memory-lab/ (ten of these) |
| Old `/work/` links | redirect to `/projects/`, query strings mapped (`?domain=` → `?view=`, `?competition=1` → `?view=competitions`) |

Screenshots: `docs/portfolio-redesign/screenshots-2026-11-28-v3-refined/` (hero in all five states, dark mode, every page at 1440 and 375).

## 1. CV: what happened and what changed

**Origin of the wrong wording.** `site/public/cv/Jack_Sangster_CV.pdf` was built on 28 Nov from a new cv-builder variant `web.yaml` that I derived from `default.yaml`, the variant marked "Approve default CV as baseline" on 28 Sep 2026. That file still carries the single line "MSc Management + MSc Computer Science & Business Technology (Dual Degree)". Every variant written since late October (`master_cv.yaml` on 29 Oct, and the Deloitte, Fever, Google, HappyRobot, McKinsey and MXT variants) uses the split wording. I picked the "approved baseline" label over the newer master. Wrong source.

**Fix.** `web.yaml` now extends `master_cv.yaml` and changes only the contact block (personal email, no phone). Rebuilt, one page, no phone number. Copied into the site. Text of the rebuilt PDF, education section:

```
IE UNIVERSITY, SCHOOL OF SCIENCE & TECHNOLOGY            Madrid, Spain
Master in Computer Science & Business Technology         Sep 2026 - Jul 2027
IE BUSINESS SCHOOL                                       Madrid, Spain
Master in Management (Finance & Investments concentration)   Sep 2025 - Jul 2026
IMPERIAL COLLEGE LONDON                                  London, England
BSc Biochemistry (2:1)                                   Oct 2022 - Jun 2025
```

Languages on the PDF: English (Native), Spanish (Native), German (Intermediate), French (Beginner), Russian (Beginner). The site's About page said German (A-level), Russian (GCSE); it now matches the PDF wording. Both come from `master_cv.yaml`. If you want the qualification shown instead, say so and I will change both places together.

**Single source.** Degree titles, dates and languages: `cv-builder/data/variants/master_cv.yaml` for the PDF, `site/src/data/profile.ts` for the site. They agree today. They are two files, so a change in one must be mirrored; a build-time check that compares them is a small follow-up if you want it enforced.

`web.yaml` in cv-builder is uncommitted there (that repo has other unrelated uncommitted changes I did not touch). **The PDF is a draft until you say it is approved.**

## 2. Developer-facing text removed

- "Particle brain · 2,600 points" and "Brain · DNA · lattice · network · surface": gone. The visual now has five discipline tabs (Neuroscience, Genetics, Chemistry, Machine learning, Optimisation) and a one-line caption naming the object (The brain / DNA double helix / Dopamine, C₈H₁₁NO₂ / A neural network / Gradient descent on a loss surface).
- "Built with Astro · no tracking": gone with the old layout. Footer is name, city, year.
- Prototype switcher: removed.
- "Nothing here is listed without a project behind it": removed.
- "Out in the world" → "Recent activity". "Things I've built" and "From molecules to machines" kept.

**Navigation is now one model.** About, Projects, Research and Activity are pages. Contact is the footer on every page. The home page no longer highlights nav items as you scroll, and its sections are not nav targets.

## 3. Hero objects

One Canvas 2D engine, 2,600 particles, five objects, each with its own structural lines so it reads when stationary:

| Tab | Object | What makes it legible |
|---|---|---|
| Neuroscience | Brain | Two hemispheres with a medial wall at the fissure, sulci as sparse grooves, cerebellum; lighting from the upper left (dark forest near, pale far) plus a floor shadow for depth; pulses travel along short links |
| Genetics | DNA | Two drawn strands, 24 base-pair rungs in mint, particles filling the ladder |
| Chemistry | Dopamine | Real 3D geometry from RDKit (MMFF-optimised), 22 atoms as particle clouds, 22 bonds drawn, oxygen and nitrogen in mint |
| Machine learning | Neural network | 3-5-6-5-2 nodes as clusters, all edges drawn, a slow activation wave left to right; sways around the front view rather than spinning edge-on |
| Optimisation | Loss surface | 52 × 50 grid with grid lines, a mint marker runs 140 steps of real gradient descent to a minimum, trail drawn |

Morphs are 1.5 s with the lines fading out and in, and particles are sorted spatially so the transition reads as a deformation rather than a dust cloud. Auto-cycle every 9 s until the visitor picks a tab; after that it stays. Arrow keys move between tabs. Reduced motion: static frame of the chosen object, tabs still work. Frame rate uncapped in the headless browser: ~120 fps.

Not done: an animated screenshot per project (needs recordings from the real apps).

## 4. Homepage

- Name reduced from 108 px to a 92 px maximum.
- About summary cut to one paragraph; full story on `/about/`.
- Lead project image 12:5 instead of 21:10, so the AI Memory Lab description is visible on a 900 px-tall viewport.
- Whole lead and pair cards are single links (image, title, copy all clickable; already the case, kept).
- Milestone carousel: 16:10 photo, smaller headline, tighter controls.
- Timeline section id renamed to `education` (it was `research`, which now belongs to the page).

## 5. Facts

- Degrees: three separate entries everywhere (home timeline, About, CV).
- Languages: reconciled as above.
- Competitions table on About now has a "who" line under each event: Team of 5 (Argo), Team build (RepMint), Team (SEIL, Sentinel, Pathout, Arcadia, MatchKey). Citi game and Capstone simulation are blank until you confirm whether those were team or individual results. Footer line: "Team results unless stated otherwise."
- AstraZeneca photo: the slide reads "MIM September 2025". That is the cohort label (the MIM intake of September 2025), not the event date. The event was the end of the TIL module, June 2026, which matches the CV ("May – Jun 2026"). Kept June 2026; worth a one-line confirmation from you.
- "Finance & Decision Systems" → "Finance & Data" everywhere.
- Skills page: evidence lines kept, defensive sentence removed.
- AlphaFold line on About: kept, as it is your account.

## 6. Consistency and checks

All 16 pages on one layout and token set: home, projects, research, about, activity, ten case studies, plus the `/work/` redirect. Checked: build clean; no console errors on any page (the only 404s in the log were my own requests without trailing slashes, which GitHub Pages redirects); no horizontal overflow at 375 px on home, projects, research, about, activity or a case study; dark mode on the hero; explorer deep links (`?view=science`, `?project=casmi`); summary sheet from Research rows; old `/work/?domain=science&competition=1` redirects to `/projects/?view=competitions`. Not run: Lighthouse, axe, real phone.

## 7. Open questions for you

1. Approve the rebuilt CV PDF (education, languages, project selection: SEIL, Tox21, Sentinel, Argo from the master).
2. Language wording: proficiency (current) or qualification (A-level, GCSE)?
3. Citi Corporate Banking Game and MiM Capstone Simulation: team or individual?
4. AstraZeneca TIL date: June 2026 confirmed?
5. Still outstanding from before: LinkedIn post URLs, more event photos (the carousel has four), the three approximate dates, Kearney result, Argo redeploy, SEIL wording, teammate photo consent.
6. Screen recordings from AI Memory Lab, RepMint and Tierra Atlas if you want animated previews.
