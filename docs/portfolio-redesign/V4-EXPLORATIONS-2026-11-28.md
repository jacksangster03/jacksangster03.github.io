# V4: three homepage explorations (28 Nov 2026)

Branch `redesign/prototypes`, local only. The V3 site stays at `/` with one change: its hero now uses the new tab-free engine. The explorations live beside it.

```bash
cd ~/Github/jacksangster03.github.io-redesign/site && npm run build && npm run preview   # http://localhost:4322
```

| Exploration | URL | Composition |
|---|---|---|
| A. Scientific editorial | http://localhost:4322/explore/a/ | Split hero at 78 % viewport, then a three-column Science · AI · Finance strip straight into the explorer, showcase, about with protein and Krebs figures and amino acids in the margin, filmstrip, notebooks, contact |
| B. Living canvas | http://localhost:4322/explore/b/ | Centred name over the particle field at 85 %, no tinted bands, about with the photograph, filmstrip, notebooks, knowledge map, a research strip with the enzyme trace |
| C. Research notebook | http://localhost:4322/explore/c/ | Hero at 62 % with the object framed as Fig. 1 and an abstract beside it, numbered sections, figure captions under the showcase and the two scientific figures, tighter spacing, knowledge map |

Screenshots: `docs/portfolio-redesign/screenshots-2026-11-28-v4/` (hero for each, hero mid-morph with the protein and with the loss surface, dark mode, full pages, mobile).

## Shared infrastructure (used by all three and ready for the chosen one)

**Hero engine** (`src/scripts/hero-visual.ts`): no tabs. Six objects, 6 s hold, 2 s morph, continuous: brain → DNA → dopamine → **human choline kinase beta (PDB 3FEG, chain A, 336 Cα positions)** → neural network → loss surface. The protein is the enzyme from your final-year project, fetched from RCSB and traced along the backbone. The loss surface is now a bowl with a single clear minimum; the marker runs 120 real gradient-descent steps, leaves a trail, the minimum is ringed, and the caption shows the loss value falling. The cursor turns the object a little and pushes particles within a small radius aside. No floor shadow. Reduced motion: one static frame.

**Scientific motifs** (`src/components/v4/`): `Skeletal` (glycine, tryptophan, tyrosine, cysteine as RDKit 2D skeletal formulae drifting in a margin at 7–10 % opacity, CSS only, hidden below 1280 px), `Krebs` (the citric acid cycle, eight intermediates in order with the CO₂, NADH, FADH₂ and GTP steps, arrows pulsing in sequence), `Protein` (the 3FEG Cα trace as a line drawing that draws itself on scroll). All CSS animation; the only JavaScript loop on the page is the hero canvas. Not built: mass-spectrum peaks (no public spectrum fetched in time) and a finance motif (no honest data source for it yet).

**Showcase** (`Showcase.astro`): seven projects, 5.5 s each, horizontal drift with the next slide peeking, pause on hover, focus, click or key, previous/next, per-slide progress bars, play/pause, arrow keys, swipe, whole slide is the link, reduced motion disables auto-advance. Order: AI Memory Lab, Evident, RepMint, Argo, Tierra Atlas, SEIL, Sentinel.

**Filmstrip** (`Filmstrip.astro`): twelve activity entries, current frame in focus with neighbours visible, 5 s with a thin progress line, pause on hover or focus, controls, swipe, keyboard. Entries without a photograph show the linked project's screenshot.

**Now** (`Now.astro`): in-progress projects from the catalogue plus recent public GitHub activity from the same data the profile README uses.

**Evident**: promoted to a featured case study at `/work/evident/` with summary, three metrics, five highlights, five steps and three decisions, all from the project README (aggregate figures only). The image is a bar chart drawn from the README's held-out F1 table, labelled as such. Rank 4, so it is in the showcase, the explorer's selected six and the Research page.

**Activity archive**: 15 entries (was 12). Added: Claude Code Hackathon "Close the Books" (Talky × Anthropic, 7 Nov 2026, team of five, no ranking recorded; a `close-the-books` archive project with it), GSK × IE Biopharma & AI Gateway, Repsol Energy Transformation & Circularity Gateway (in progress). Not added: IndesIAhack (no trace in any local material), Visa Consulting & Analytics (application prep, not an event), "You AI + X" (a course). MXT, Boehringer, Tech Venture Bootcamp and Accenture were already present with sources.

## Design decisions worth explaining

- **The protein is the personal object.** A generic protein would be decoration; this one is the enzyme you purified and assayed, with the PDB entry cited in the caption.
- **No controls on the hero.** Removing the tabs removed the "product demo" feeling. The caption is the only text that changes.
- **C is the most different.** It treats the page as a document: figures with numbers, an abstract in the hero, sections numbered. It is also the most compact.
- **B is the most atmospheric.** The particles run behind the name at 55 % opacity and still read; it is the one that most risks looking like a template hero, so it earns its keep through the sections below having no tint bands at all.
- **A is the one I would ship**, with C's figure captions on the two scientific drawings (already how A labels them without the numbers) and B's research strip. It gets to real content fastest and the margin molecules give it the "scientific publication" feel without a gimmick.

## Checks

- Build: 20 pages, clean. Console: no errors on A, B, C in light or dark.
- 375 px: no horizontal overflow on A, B, C or the home page (three overflow bugs found and fixed: showcase track, the Now grid twice).
- Showcase: next button advances the track and marks the slide, auto-advance pauses after manual use; filmstrip counter advances; both respond to arrow keys.
- Hero: loss-surface caption verified reading a falling value ("loss 0.120" mid-descent); ~113 fps uncapped in the headless browser with 2,600 particles and the protein's 335 backbone lines.
- Not run: Lighthouse, axe, real device, battery.

## Open

1. Pick A, B or C, or a combination.
2. Screen recordings of AI Memory Lab, RepMint and Tierra Atlas for the showcase (still screenshots until then).
3. A public mass spectrum for the CASMI motif, or leave it out.
4. IndesIAhack: did you take part, when, with what? Nothing local records it.
5. GSK and Repsol gateway dates.
6. Everything in `BRIEF-V4-AND-OPEN-DECISIONS-2026-11-28.md` section D.
