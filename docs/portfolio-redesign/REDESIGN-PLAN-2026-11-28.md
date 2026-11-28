# Portfolio redesign plan (28 Nov 2026)

Status: audit and proposal only. Nothing deployed, committed or pushed.
Live site unchanged. Prototype still untracked on branch `redesign/prototypes`.

Legend: **[V]** verified in this session (file, HTTP check, screenshot). **[R]** recommendation.

---

## 0. The headline finding

A redesign already exists and is 70% of what the brief asks for.

`~/Github/jacksangster03.github.io-redesign/site/` (Astro 5, built 19 Nov 2026, untracked,
never committed) contains: **[V]**

- Off-white editorial design, Newsreader + Geist + Geist Mono, light/dark toggle, reduced-motion handling.
- Two hero variants: H-A (split with project constellation map) and H-C (editorial index sheet).
- 25 projects in one typed data file (`src/data/projects.ts`) with tier, rank, category, status, team, recognition, evidence type.
- 10 dedicated case-study pages at `/work/<slug>/` with prev/next, related projects, metrics, steps, decisions.
- 20 real screenshots (RepMint, Argo, Signal, SEIL, Sentinel, Memory Lab, Tierra, Today, DO EAT), themed light/dark variants.
- Category filter ("Explore all work": AI & Software / Science & Research / Finance & Decision Systems + competition toggle).
- Copy-email button, GitHub/LinkedIn links, mobile hamburger nav.

Decision for you: **build on this prototype, do not restart.** The brief's "two visual directions" are H-A and H-C.
Screenshots: `scratchpad/proto-ha-desktop.png`, `proto-hc-desktop.png`, `proto-work-repmint-desktop.png`, `proto-hc-mobile.png`.

Risk: the `site/` folder is untracked and 166 MB (node_modules + dist). One `git clean` loses it. First action after approval: commit `site/` source (gitignore already excludes node_modules, dist, .astro) to `redesign/prototypes`. No push until you say so.

---

## 1. Audit: live site (jacksangster03.github.io)

Stack: single `index.html` (34 KB) + `style.css` (20 KB), no build, GitHub Pages legacy branch build. **[V]**

### Visual (screenshots at 1280 and 375) **[V]**
- Dark navy, animated orbs, DM Serif Display + Inter. Reads as "AI startup landing page", exactly what the brief wants to leave.
- First paint shows the hero name clipped mid-animation (`live-desktop-top.png`); settles after ~2 s. Any visitor on a slow device sees a broken hero for the first seconds.
- Mobile (375 px): nav `display: none`, no hamburger. **Mobile visitors have no navigation at all.**
- Hero on mobile: tagline, four pill buttons, then a faint grey meta row. Acceptable but generic.
- Projects: 16 text-only rows, zero images on the entire site (0 `<img>` elements).

### Content accuracy **[V]** (cross-checked against Oct 26 claims audit + Nov 19 prototype data)
| Live claim | Problem | Correct version |
|---|---|---|
| SEIL "2nd Place · 130+ participants" | Overstated | 2nd of 24 teams (photo confirms "Runner Up") |
| atmospheric-intelligence: "LightGBM bias-correction, SHAP, 39 unit tests" | Model not trained yet; test count stale | Forecast ingestion + verification; 259 tests; ML post-processing planned |
| SMILES-IUPAC: "trained on 500K+ PubChem pairs, PR merged" | No trained weights published; PR was a docs PR | Prototype + GSoC 2026 proposal; docs PR #4931 |
| Tox21: TensorFlow | Wrong | PyTorch |
| Cognix card | v0.1, no tests; audit recommended removal | Drop from site |
| Links to `atmospheric-intelligence`, `pharma-brief-automations` | Repos private: visitors get 404 | Description-only, no link |
| Arcadia, MatchKey | Forks, no teammate credit; MatchKey has 0 commits by you | Credit team; MatchKey = team/finalist only |
| Opening line "Building AI systems where scientific reasoning…" | Brief flags it as generated-sounding | See §3 |

These fixes already exist uncommitted in `~/Github/jacksangster03.github.io-fix` (branch `fix/live-site-corrections`). They were never pushed. The live site has been wrong since at least 26 Oct.

### Missing on live site **[V]**
- CV download (none anywhere).
- Activity/achievements section with photos and LinkedIn links.
- Projects from Oct–Nov 2026: AI Memory Lab, Signal (Boehringer), Tierra (Kearney datathon), Pathout, Today, AgentPay/FinCore, EEG decoding, Evident, Citi game win.
- Separate master's entries (currently one combined "Dual Master's" line).
- `<main>`, skip link, `prefers-reduced-motion`, og:image, favicon, canonical.

### Live demos **[V]** (HTTP today)
| Demo | Status |
|---|---|
| repmint.vercel.app | 200 |
| seil-prototype.vercel.app | 200 |
| ai-memory-lab-iota.vercel.app | 200 |
| sentinel-omega-three.vercel.app/intel | 200 (teammate's deploy) |
| arcadiatechroulette.vercel.app | 200 |
| doeat-cafe-simulation.vercel.app | 200 |
| amazon-shipping-opportunity-copilot.vercel.app (Argo) | **503, down** |
| github.com/jacksangster03/ai-memory-lab | 404 (private) |

---

## 2. Audit: reference site (Juan José) **[V]**

- Single page, 35 KB inline HTML+CSS, Inter + Space Grotesk, blue accent (#1d4ed8), six anchor sections.
- Worth borrowing: hero with LinkedIn / Download CV / Contact as three equal buttons; "Recent milestones" cards with local photo + date + title + one line + "View on LinkedIn" link; copy buttons on email/phone; og:image 1200×630 so link previews work.
- Not worth borrowing: animated counters (render as "0+" in the HTML), plain-text phone number, two-entry experience.
- His whole value is positioning clarity and milestone cards. Yours already exceeds him on depth; you lack his clarity and the milestone layer.

---

## 3. Information architecture (proposed) **[R]**

Four real pages, not anchors. Each is a static HTML file so refresh and back-button work on GitHub Pages.

```
/                     Home: name, one-line positioning, 3 links + CV, 5 featured projects,
                      4 latest milestones, 3-line education, contact strip
/work/                Project index: filter chips (domain) + competition toggle + status label
/work/<slug>/         Case study (10 now; add 2–3, see §4)
/about/               Education (3 separate entries), experience, competitions table,
                      grouped skills, languages, CV
/activity/            Milestones: photo, date, result, one line, LinkedIn post link
```

Nav: `Work · About · Activity · Contact` (Contact = scroll to footer strip on every page, with copy-email). CV link in nav on desktop, in hamburger on mobile.

### Home positioning text (replace the current tagline)

> **Jack Sangster**
> Applied AI, machine learning and scientific computing.
> Biochemistry graduate from Imperial College London, now studying Computer Science & Business Technology at IE University, Madrid. I build decision systems for science, health and finance, mostly in hackathons, company challenges and research projects.

Prototype's current focus list ("Applied AI & ML Engineering / Software Engineering / Forward Deployed Engineering") is fine as the three bullets under it; "Forward Deployed Engineering" is jargon, consider "Applied AI in regulated industries".

### Education on /about (separate entries, per brief)
1. IE School of Science & Technology, Master in Computer Science & Business Technology, 2026–2027, Madrid.
2. IE Business School, Master in Management, Finance & Investments, 2025–2026, Madrid. Completed July 2026.
3. Imperial College London, BSc Biochemistry, 2022–2025, Upper Second. Final-year project: CHKB Q328R variant, cryo-EM/NMR.

Institution logos: IE and Imperial both publish brand guidelines that allow use by students/alumni for identification. Use small monochrome wordmarks, not full-colour logos. **[R]**

### Skills (grouped, evidence-linked)
Machine learning: PyTorch, scikit-learn, DeepChem (Memory Lab, Tox21, SMILES-IUPAC, Argo win model).
Programming: Python, TypeScript, SQL, R.
Scientific computing: RDKit, MNE, structural biology tools (EEG, cryo-EM noise audit).
Software: Next.js, React, FastAPI, Supabase/Postgres, Docker.
Each tag links to `/work/?tech=<tag>` filter. Drop the 8-row inventory on the live site.

---

## 4. Featured projects (home, 5 slots) **[R]**

| Slot | Project | Why | Evidence state |
|---|---|---|---|
| 1 | RepMint | 1st place, live app, CV + ML, solo extension | Live, screenshot ✓ |
| 2 | SEIL | 2nd/24, AstraZeneca, pharma-tech thesis, live demo, photo | Live, screenshot ✓, NDA-safe text ✓ |
| 3 | AI Memory Lab | Solo ML research, reproducible, interactive results site | Live, screenshot ✓ |
| 4 | Argo | 1st place, 240+ students, deterministic pricing + logistic model | Local build only; demo 503 |
| 5 | Sentinel | 2nd/300+, 24 h build, live, two photos | Live (teammate), screenshot ✓ |

Rotation bench: Signal (Boehringer, Nov 2026, strong clinical rules + Dice metric), Tierra Atlas (Kearney datathon, in progress: promote once result known), Pathout (bootcamp finalist, no screenshot yet).

Case-study pages to add: Pathout, Tierra (after datathon result), Citi game has no artefact so it stays an Activity entry only.

Team vs solo and prototype vs product: already fields in `projects.ts` (`team`, `status`, `evidence`). Render them as a four-cell meta strip at the top of every case page (prototype already does this, see `proto-work-repmint-desktop.png`).

---

## 5. Activity page: entries and assets **[V photos, R structure]**

Photos on disk at `~/IE/MCSBT/External/Student Story/`:

| Entry | Result | Date | Photo | LinkedIn post URL |
|---|---|---|---|---|
| AstraZeneca × IE Tech Impact Lab, SEIL | Runner-up, 24 teams | Jun 2026 | AstraZeneca.jpeg (1280×960, team on stage with certificates) ✓ | **needed** |
| IE Cursor AI Hackathon, Sentinel | 2nd place | Mar 2026 | Sentinel.jpeg (stage, "2nd Place Sentinel" on screen) + Cursor.jpeg (team, portrait, 3024×4032) ✓ | **needed** |
| GDG TechRoulette, Arcadia | Finalist, top 9/32 | Apr 2026 | Google.jpeg (team of 5, 2048×1536) ✓ | **needed** |
| MXT programme, PLD Space visit | Visit | 2026 | PLDSpace.jpeg (cohort outside PLD Space) ✓ | optional |
| IE Tech Venture Bootcamp, Pathout | Finalist | Oct 2026 | none | **needed** |
| Citi Corporate Banking Game | 1st place | 2026 | none | **needed** |
| IE MiM Capstone Simulation | 1st place | 2026 | none | **needed** |
| Accenture GenAI Mavericks, MatchKey | Finalist | Nov 2025 | none | **needed** |
| Boehringer Ingelheim hackathon, Signal | Challenge 1 | Nov 2026 | none | optional |
| IE × Amazon Industry Challenge, Argo | 1st place | Jul 2026 | none | **needed** |
| IE AI Module Demo Day, RepMint | 1st place | Jul 2026 | none | **needed** |
| Kearney × IE Sustainability Datathon, Tierra | pending | Nov 2026 | none | after result |

Utah.jpeg (Bryce Canyon, portrait) is the About-page photo candidate: personal, real, not a headshot. Matches the Student Story's "road trips, mountain biking, skiing" line.

Student Story text (`Jack's Student Story.docx`) gives the About-page voice: "Start before you're ready", AlphaFold as the trigger, lab science → management → programming. Use two short paragraphs from it, not the whole Q&A.

LinkedIn: I could not read `linkedin.com/in/jacksangster/recent-activity/all/`. Headless browser hits the authwall, and cookie import from Chrome needs a Keychain approval dialog you were not present for. Post URLs must come from you (copy "Copy link to post" on each). Teammates' posts count too. Until supplied, entries render without a link rather than with a guessed one.

Photo prep: resize to 1600 px long edge, WebP at ~80 quality, keep originals out of the repo. Cursor.jpeg and Utah.jpeg are 14–15 MB each and must not be committed as-is.

---

## 6. Visual direction: pick one hero **[R]**

Both already built and viewable (`npm run preview` in `site/`, then `/ha/` and `/hc/`).

**H-C, editorial index sheet** (recommended). Name, rule, labelled rows (Focus / Education / Work / Based), buttons, then tabbed featured projects with a large screenshot. Calm, fast to scan, no decoration, reads as a researcher's page. Mobile version is clean (`proto-hc-mobile.png`).

**H-A, constellation map.** Interactive project graph with technology edges. Impressive, but it is exactly the "decorative interactive thing" the brief says to avoid, and it pushes the first project screenshot below the fold. Keep the constellation as an optional "Map" view on `/work/`, not the hero.

Shared tokens (already in `global.css`): bg #f5f3ee, ink #17181a, accents AI #3f51d9 / Science #0b7566 / Finance #9a5b0b. Three accents is the maximum; they mark domain only.

"Smooth": Astro's `ClientRouter` view transitions for page-to-page fades and card-to-case-study morphs (cards already carry `view-transition-name`), 200–320 ms, disabled under `prefers-reduced-motion`. No scroll-triggered reveals, no counters, no orbs.

---

## 7. Desktop and mobile layout **[R]**

Desktop (≥1100): 1280 px container, 48 px margins. Home = index sheet left (5 cols), featured tabs right (7 cols); below, "Recent" milestone row (4 cards, photo 3:2, date mono label); then compact education strip; footer contact strip.
Tablet (768–1099): single column, featured screenshot full width, milestones 2×2.
Mobile (≤767): hamburger (already built), index sheet stacked, featured as horizontal snap-scroll of 3 cards, milestones stacked, sticky bottom bar with Email / LinkedIn / CV on case pages only.

---

## 8. Technical plan **[R]**

Keep GitHub Pages. Move from hand-written HTML to the Astro prototype, deployed as static output.

1. Commit `site/` source to `redesign/prototypes` (no push).
2. Restructure: `src/pages/index.astro` (H-C), `work/index.astro` (Explore + optional map), `work/[slug].astro` (exists), `about.astro`, `activity.astro`.
3. Content files: keep `projects.ts`; add `activity.ts` (entries above), `profile.ts` (education, experience, skills). Markdown not needed; typed TS catches missing fields at build.
4. Assets: `src/assets/media/` (screenshots, exists) + `src/assets/photos/` (events) via `astro:assets` for responsive WebP. `public/cv/Jack_Sangster_CV.pdf` from cv-builder `master_cv.pdf` (confirm which variant is public-safe).
5. Deploy: GitHub Actions `withastro/action` → Pages artifact. Switch Pages source from branch to Actions in repo settings (one click, you do it). Until then the live branch stays untouched.
6. Head: `<title>` per page, description, canonical, og:image 1200×630 (one static PNG of the index sheet), favicon (JS monogram exists), JSON-LD Person.
7. Checks before merge: `astro check`, link check of every external URL, Lighthouse ≥95 on mobile, axe pass, 375/768/1280 screenshots, keyboard walk of nav + filters + tabs, refresh on `/work/seil/` returns 200 not 404.
8. Remove `docs/portfolio-redesign/scenes/` and `MOTION.md` scrollytelling spec from July: superseded. Keep ASSET-LEDGER and fill it.

Dependencies: Astro only (already). No React, no Tailwind.

---

## 9. What I need from you

1. **LinkedIn post URLs** for each entry marked "needed" in §5 (yours or teammates').
2. **Photos** for Argo/RepMint Demo Day, Pathout, Citi, Capstone, Accenture, Boehringer if any exist; event photos with teammates need their OK before publishing.
3. **CV**: which cv-builder output is the public one (`master_cv.pdf`?). Any variant with phone number must not be published.
4. **Argo**: demo is 503. Redeploy, or show as "local build" with the two screenshots only.
5. **SEIL**: confirm current text + live demo link are within the NDA/IPA. The prototype text is generic but the Vercel demo is public.
6. **Hero choice**: H-C (recommended) or H-A.
7. **Positioning sentence** in §3: approve or edit.
8. **Email on page**: keep plain mailto + copy button (visible to scrapers), or obfuscate.
9. Approval to commit `site/` to `redesign/prototypes` now, to stop it being lost.

---

## 10. Sequence after approval

1. Commit prototype source. Delete July scrollytelling scene specs.
2. Apply content corrections (§1 table) to `projects.ts`; drop Cognix; add Pathout, Tierra entries.
3. Build `/about/`, `/activity/`, `/work/` pages; photo pipeline; CV.
4. View transitions, og:image, JSON-LD, favicon.
5. Checks (§8.7). Local preview for you at `localhost:4322`.
6. You review. Then Actions workflow + Pages source switch, push, verify live, retire `index.html`/`style.css`.
