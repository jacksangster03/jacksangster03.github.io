# V3: Interactive Scientific Portfolio. Proposal and working prototypes (28 Nov 2026)

Branch `redesign/prototypes`, local only. Nothing pushed or deployed. The live site, the previous redesign (`/`), and variants A and B (`/a/`, `/b/`) are all still in the build for comparison.

## 0. Preview

```bash
cd ~/Github/jacksangster03.github.io-redesign/site && npm run build && npm run preview   # http://localhost:4322
```

| Prototype | URL | What differs |
|---|---|---|
| Particle brain | http://localhost:4322/v3/brain/ | Hero visual: procedural brain, 2,600 points, assembles on load, turns towards the cursor, neural pulses |
| Scientific morph | http://localhost:4322/v3/morph/ | Same page; particles cycle brain → DNA helix → carbon lattice → neural network → data surface, 3.8 s hold, 1.7 s morph |
| Projects (explorer in the V3 skin) | http://localhost:4322/v3/projects/ | The existing click-driven explorer, untouched functionally |

The bottom-right pill switches Brain / Morph / Projects / A / B / Old. Review-only, removed before deployment. V3 pages carry `noindex`.

Screenshots (desktop 1440, mobile 375, light and dark): `docs/portfolio-redesign/screenshots-2026-11-28-v3/`.

Not yet on the V3 design: About, Activity and the ten case-study pages. They still use the earlier layout and are linked from V3. They get the chosen direction after approval.

## 1. Reference site, briefly

juanjovilardelvalle.github.io/Professional-Profile: Space Grotesk headings, Inter body, navy and electric blue, three.js globe behind a centred name, typed.js rotating lines, `.reveal` scroll fades, alternating `.soft` sections (about, education, experience, milestones carousel, toolkit, contact). What works: one memorable opening, large type, soft section rhythm, real photos. What not to copy: the centred globe-behind-name composition, the blue, the toolkit badge wall.

## 2. Why A and B fell short

Both were honest project directories: a header, a paragraph, a grid of bordered cards. Nothing on the first screen was specific to you. The typeface change could not fix that because the composition was the problem: no signature visual, no narrative, every section the same card grammar.

## 3. What V3 does instead

- **Opening**: split hero. Oversized Manrope name on the left (108 px at desktop), a kicker "Science · Computation · AI", a typed line rotating four truthful statements (2.5 s hold, natural type and delete speeds, fixed line height so nothing shifts), three actions. On the right, the floating visual. Scroll indicator below. Near full viewport.
- **Story below**: About (masked photo reveal, two paragraphs, link to the full page) → Selected work (editorial: one lead project at 21:10, two supporting, four quiet rows) → Milestones (photo carousel, no autoplay, arrows, dots, swipe, keyboard) → Academic journey (three degrees on a line that draws itself) → How it connects (interactive knowledge map: four fields, six projects; hover or click lights up connections and reads a line) → Contact (forest block, big "Let's talk", email, three buttons).
- **Rhythm**: white, tint, white, tint, forest. No borders around sections. Cards only where an image needs a frame.
- **Nav**: About · Projects · Research · Activity · Contact, icons for GitHub and LinkedIn, a labelled CV button, theme toggle. On the home page the nav underline follows the section in view. Work is renamed Projects; the old `/work/` URLs still exist.
- **Footer**: no "Built with Astro". Name, city, year.

## 4. Visual system

| Token | Light | Dark |
|---|---|---|
| Background | #FCFDFB | #0B1612 |
| Tint section | #EDF4EF | #10201A |
| Text | #152D26 | #E8F1EC |
| Secondary | #587067 | #9DB3A8 |
| Accent | #16845B | #5BD3A0 (mint) |
| Forest block | #0E2A22 | #07110E |
| Border | #DCE5DF | #1F332B |

Type: **Manrope** 700/800 for headings and buttons, **DM Sans** 400/500 for body. Plus Jakarta Sans was not prototyped: at display sizes it is close to Manrope with a softer, rounder voice that reads less technical; Manrope's tighter counters suit the oversized name better. If you want to see it anyway, it is a one-line swap in `v3.css` and the font link in `LayoutV3.astro`.

Everything is driven by tokens in `site/src/styles/v3.css`; the variable names match v2, so the explorer, cards, rows and summary sheet work unchanged.

## 5. The two hero visuals

Both run on one Canvas 2D engine, `site/src/scripts/hero-visual.ts`, no libraries, 12 KB.

**Particle brain.** Two ellipsoid hemispheres with a flattened medial surface along the fissure, a folded radius field for gyri, and sparse sampling in the sulci so the grooves read as dark lines. A small cerebellum behind and below. 2,600 points, depth-sorted each frame, size and opacity by depth, every 23rd point mint. 1,000 short links computed once; pulses spawn on them and chain two to four hops. Slow Y rotation, gentle bob, rotation steered by the cursor with smoothing, resets when the pointer leaves. Assembles from a scattered shell over 1.6 s on load.

**Scientific morph.** Five point sets of equal size: brain, double helix with rungs, diamond-cubic carbon lattice (atoms plus bond points), five-layer neural network (node clusters plus edge points), and a sine-cosine surface. Each particle eases from its current position to its next target with a per-point delay, so shapes dissolve and reform rather than snap. Hold 3.8 s, morph 1.7 s, loop.

**Not built: sculptural matte brain.** It needs a real mesh (a licensed brain model), lighting and a WebGL renderer, so it would add three.js (about 150 KB) for one effect. If you still want it after seeing these two, it is the one to budget time for.

Performance: 2,600 arcs per frame measured at the headless browser's uncapped rate (~120 fps on this machine), so well inside 16 ms. The loop pauses when the hero scrolls out of view or the tab is hidden. Device pixel ratio capped at 2. Reduced motion: one static brain frame, no loop, no typing, no reveals; the page is fully usable.

My pick: **the brain**. It is the one that is yours; the morph is impressive for ten seconds and then becomes a screensaver. A good middle ground, if you want the morph's variety, is a single slow brain → network → brain transition triggered once by scrolling, not a loop.

## 6. Motion specification

| Element | Behaviour | Timing |
|---|---|---|
| Hero text | Masked rise, staggered 110 ms | 900 ms expo |
| Visual | Assembly from shell, then continuous slow rotation and bob, cursor steer, pulses | 1.6 s assembly |
| Typing | Type 42–82 ms per char, delete 22 ms, hold 2.5 s | loop |
| Scroll indicator | Thin line wipes downward | 2.2 s loop |
| Section reveals | Fade and 18 px rise, once | 700 ms expo |
| Staggered groups | Children 90 ms apart (project pairs, rows, timeline) | 600 ms |
| Photo | Tint wipe from right, image settles from 1.08 scale | 1.1 s |
| Project hover | Image scales 2–3 %, arrow moves up-right, rows indent 8 px | 1 s / 200 ms |
| Timeline | Accent line draws left to right (top to bottom on mobile) | 1.6 s |
| Carousel | Horizontal slide | 600 ms expo |
| Knowledge map | Edge colour and node halo transitions | 320 ms |
| Nav underline | Slides to the active section | 320 ms expo |
| Mobile menu | Fade and slide in and out | 240 / 160 ms |
| Theme toggle | Cross-fade via View Transitions; the canvas re-mounts with the new colours | 240 ms |

Deliberately absent: scroll hijacking, parallax, count-up numbers, custom cursor, loading screen, particles outside the hero.

## 7. Project and milestone presentation

Selected work is editorial, not a grid: AI Memory Lab leads at full width with "01 / Science · AI · 2026", title with arrow, one line, three stack words. RepMint and SEIL follow as a pair. Argo, Tierra Atlas, Sentinel and Signal are four numbered rows with their result on the right. One link per project, to the case study.

Milestones use the four activity entries that have a photograph (AstraZeneca, PLD Space, TechRoulette, the Cursor hackathon), newest first. Each slide: date, result and title, one sentence, project link, LinkedIn link when the URL exists.

Animated project previews (forgetting curve drawing itself, pose skeleton, buses moving) were not built: they need either recordings from the real apps or hand-made animations that could misrepresent the software. Recommended next step: short silent screen recordings from AI Memory Lab, RepMint and Tierra Atlas, converted to muted looping video, swapped in for the three lead images.

## 8. Content audit for V3 copy

All copy is specific to your work. New lines written here, for your check:
- Kicker: "Science · Computation · AI".
- Typed: "Building applied AI systems." "Exploring how machines learn." "Connecting biology and computation." "Turning data into decisions."
- About paragraph: adapted from your suggested wording and the Student Story; "two master's degrees at IE University: management with a finance focus, and now computer science and business technology."
- Journey: "Three degrees, one direction." and "Life sciences first, then finance, now computation. Each one changed what the next one was for."
- Map: one line per node; the Biochemistry line mentions the CHKB final-year project.
- Degree titles unchanged from `profile.ts`, which matches the CV.

## 9. Still needed from you

Unchanged from before: LinkedIn post URLs, more event photos (the carousel has four), the three approximate dates, the Kearney result, Argo redeploy, CV variant approval, SEIL wording approval, teammate photo consent. New: approval of the four typed lines, and a decision on screen recordings for animated previews.

## 10. Implementation plan after you choose

1. Pick brain or morph (or brain with a one-off scroll transition).
2. Apply V3 to About, Activity and the case-study pages: same tokens, masked headings, lightbox for screenshots, shared-element transition from the lead project image into its case study.
3. Research page: a short page that frames AI Memory Lab, CASMI, EEG decoding, Tox21 and SMILES ↔ IUPAC as research, linking to the existing case studies and summaries. No duplicate write-ups.
4. Move V3 to `/`, keep `/work/` redirecting to `/projects/`, delete the `/a/`, `/b/`, `/v3/` routes and the switcher.
5. Lighthouse and axe, a real phone, then your approval to push and switch Pages to GitHub Actions.

## 11. Checks run on the prototypes

- Build: 22 pages, no errors. Console: no errors on brain, morph or projects pages, light and dark.
- 375 px: no horizontal overflow on home or projects.
- Fonts: Manrope and DM Sans load (`document.fonts.check`).
- Carousel: next advances the track and the dot; knowledge map: clicking Argo shows its line and link and lights three edges; Biochemistry lights four and dims the rest.
- Nav underline follows the section in view.
- Hero loop: one bug found and fixed during testing (points behind the camera produced a negative radius and killed the loop on frame one; depth is now clamped).
- Not run: Lighthouse, axe, real device, battery measurement.
