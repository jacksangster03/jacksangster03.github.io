# Implementation report (28 Nov 2026)

Branch `redesign/prototypes`, local commits only. Nothing pushed or deployed. The live site is unchanged.

## 1. Local preview

```bash
cd ~/Github/jacksangster03.github.io-redesign/site
npm run build && npm run preview     # http://localhost:4322
```

Screenshots at 1280 px and 375 px: `docs/portfolio-redesign/screenshots-2026-11-28/`.

| Page | URL | Desktop | Mobile |
|---|---|---|---|
| Home | `/` | home-desktop-full.png | home-mobile-full.png, home-mobile-menu.png |
| Work | `/work/` | work-desktop.png, work-sheet-casmi.png | work-mobile.png |
| Case study | `/work/argo/`, `/work/memory-lab/` | work-argo-desktop-full.png, work-memory-lab-desktop.png | |
| About | `/about/` | about-desktop-full.png | |
| Activity | `/activity/` | activity-desktop.png | activity-mobile-full.png |

## 2. What was built

- Home (H-C): name, positioning line, short intro, focus, three education entries, actions, three selected projects in tabs (AI Memory Lab, RepMint, SEIL), four featured cards (Argo, Tierra Atlas, Sentinel, Signal), four recent activity cards, contact footer. Home is one screen of hero plus two short rows; everything else is one click away.
- `/work/`: all 26 projects, domain filter and competition toggle in the URL (`?domain=science&competition=1`), 10 case-study pages, summary sheet for the other 16 (`?project=<slug>` deep-links a sheet).
- `/work/<slug>/`: team, period, status, recognition strip; evidence note when there is no public link; gallery tabs; overview, metrics, highlights, how-it-works, decisions, stack, related, previous/next.
- `/about/`: photo, two-paragraph bio from the Student Story, three separate degree entries, competitions table (linked to case studies), experience, skills grouped with "used in", languages, CV download.
- `/activity/`: 12 entries by year, five with photographs, result, one line, case-study link; LinkedIn link rendered only when `post` is set.
- Layout: real page navigation (Work, About, Activity, Contact, CV), mobile menu with Escape to close, theme toggle, copy-email, skip link, `<main>`, canonical, Open Graph and Twitter cards, `og.png` (1200×630), JSON-LD Person, no `noindex`.
- Motion: cross-page view transitions (progressive, Chrome), hero rise on first paint, tab swap, hover lifts. Scroll-triggered reveal animation removed. All motion off under `prefers-reduced-motion`.
- Deployment: `.github/workflows/deploy.yml` builds `site/` with `withastro/action` and deploys to Pages. Needs Pages source switched to "GitHub Actions" (repository settings) before the first push.
- Preserved: H-A constellation hero, `Work.astro`, `AboutContact.astro` and `constellation.ts` remain in commit `5daebf6` (prototype import). The `-fix` worktree corrections were committed to `fix/live-site-corrections` (`b17bfee`) and are all reflected in `projects.ts`.

## 3. Featured selection and maturity assessment

| Project | Placement | Assessment |
|---|---|---|
| AI Memory Lab | Showcase 1 | Live site, 60 stored runs, results within 0.1 pp of van de Ven et al. README verified. Repo private, so no code link. |
| RepMint | Showcase 2 | Live, 1st place, CV + ML, solo extension. |
| SEIL | Showcase 3 | Live demo, 2nd of 24, pharma thesis. Text kept generic (no AZ internal detail, no scoring matrix, no financials). |
| Argo | Featured | Demo returns 503; shown as "Built", two local-build screenshots, no live link. |
| Tierra Atlas | Featured | Datathon in progress (CSV deliverables done, dashboard built, report not started). Two screenshots. Status "In progress", no result claimed. |
| Sentinel | Featured | Live (teammate's deploy), 2nd place. |
| Signal | Featured | Boehringer hackathon, Nov 2026, rules engine + Dice 0.754. Prototype, two screenshots. |
| Atmospheric Intelligence | Archive | Last commit 24 Aug 2026, Phase 1, no trained model. 259 tests verified. Not mature enough to feature; listed honestly. |
| CASMI 2026 | Archive, new | Not a git repo. Three phase reports (20–23 Nov): data audit, leakage-safe folds, FPNet baseline reproduced (NP-panel MRR ≈ 0.51). Early; one honest line, no case study. |
| Today, AgentPay, INSULAR | Range | Case studies kept; not on home. |
| Cognix | Removed | Per October audit (v0.1, no tests). |

## 4. Link audit (built `dist/`, 28 Nov 2026)

- 14 pages, 27 distinct internal hrefs, 0 broken. (The checker also flagged `${e.caseStudy}` etc.; those are inside the summary-sheet script, not links.)
- External links, all HTTP 200: ai-memory-lab-iota.vercel.app, repmint.vercel.app, seil-prototype.vercel.app, sentinel-omega-three.vercel.app/intel, arcadiatechroulette.vercel.app, doeat-cafe-simulation.vercel.app, github.com/jacksangster03, Briefly, eeg-motor-imagery-decoding, geomadrid, smiles-iupac, tox21-deepchem, simplyYK/sentinel. LinkedIn profile not checked (returns 999 to scripts).
- Canonical URLs under jacksangster03.github.io/work/... return 404 today because the site is not deployed. Expected.
- `/cv/Jack_Sangster_CV.pdf` 200, `application/pdf`, one page, no phone number (checked). `/og.png` 200.
- No private repository is linked. atmospheric-intelligence, pharma-brief-automations, ai-memory-lab, tierra-emt, repmint (private) are description-only.

## 5. Factual accuracy audit

Verified in this session (file, repository or HTTP):

| Claim on site | Source |
|---|---|
| SEIL: 2nd of 24 teams | Photo of the award screen ("Runner Up ... TIL Section 3 Group 8"); `-fix` branch; prototype data |
| AI Memory Lab: 60 runs, 20 seeds, within 0.1 pp | `ai-memory-lab` README (12 Nov 2026) |
| Atmospheric Intelligence: 259 tests, in progress, no model | `grep def test_` in backend; README "Phase 1 in progress", last commit 24 Aug |
| Tierra: 71 brief rules, 5 depots, in progress | `tierra-emt` README (26 Nov) |
| CASMI: NP-panel MRR ≈ 0.51 reproduced | `enveda-casmi26/reports/Phase 3 ...md` |
| AgentPay 46 tests, FinCore 15 | Terminal capture 19 Nov (prototype data) |
| Pathout: "I built the command dashboard" | cv-builder `master.yaml` |
| Tox21 on PyTorch; SMILES ↔ IUPAC prototype with docs PR | October claims audit; `-fix` branch |
| All live-app links | HTTP 200 today |
| CV content | cv-builder `web` variant = approved default baseline minus phone |

Carried over from the live site, CV or the brief, not independently verified here:

- "240+ students" (Argo, RepMint Demo Day), "300+ competitors" (Cursor hackathon), "top 9 of 32" (TechRoulette).
- Citi Corporate Banking Game 1st place; MiM Capstone Simulation 1st place (from your LinkedIn summary in the brief; no dates).
- Archelon figures (6,000 nests, 12 km, €18,000, 50%+), ICFS 1,000+ members.
- "Presented to AstraZeneca Spain leadership" (SEIL highlight, from the prototype data).

Changed or removed for accuracy:

- Removed Cognix; removed LightGBM from skills (only appears in the untrained atmospheric model).
- Dropped the live-site claims for SMILES-IUPAC (500K pairs, merged PR), atmospheric-intelligence (LightGBM, SHAP, 39 tests), SEIL (130+ participants, scoring matrix, financial model).
- Activity dates for Citi, Capstone and PLD Space are shown as "2026 · approx." until confirmed.

Confidentiality flags for your approval:

1. SEIL: the public Vercel demo is linked and two screenshots are shown. The copy mentions "seven compliance pathways", "nine personas", "medical-review queue" and "presented to AstraZeneca Spain leadership". Confirm all four are within the NDA/IPA, or tell me which to cut.
2. Argo: screenshots show the challenge's sample deal data ("Pink Papaya"). Amazon branding appears in the app chrome. Confirm acceptable.
3. Signal: screenshots use synthetic patients only (stated in captions).
4. Event photos include teammates. Confirm they are fine to publish.

## 6. Outstanding content requirements

| Item | Needed for | Where it goes |
|---|---|---|
| LinkedIn post URLs (yours or teammates') for: AstraZeneca TIL, Cursor/Sentinel, TechRoulette, Demo Day/RepMint, Amazon/Argo, Tech Venture Bootcamp, Citi, Capstone, Accenture, Boehringer, Kearney | "LinkedIn post ↗" links on /activity/ (hidden until set) | `site/src/data/activity.ts`, field `post` |
| Photos for Demo Day, Amazon challenge, Pathout, Citi, Capstone, Accenture, Boehringer, Kearney | Activity cards without an image | `site/src/assets/photos/<stem>.jpg` (≤1600 px), then `photo: '<stem>'` |
| Dates for Citi game, Capstone simulation, PLD Space visit | Remove "approx." | `activity.ts`, fields `date`, `sort`, delete `dateNote` |
| Kearney datathon result | Tierra status and activity entry | `projects.ts` (`status`, `recognition`), `activity.ts` |
| Argo redeploy | "Live" button on Argo | `projects.ts`, `links.live` |
| CV review | The public PDF is the default baseline without phone. Approve or name another variant | cv-builder `data/variants/web.yaml` (uncommitted there), copy to `site/public/cv/` |
| SEIL wording approval | Confidentiality flags above | `projects.ts`, seil entry |
| Institution logos | About page currently has no logos (text only). Add only if you want them | `site/src/assets/` |

## 7. Not done

- Lighthouse and axe runs: not executed. Manual checks done: no horizontal overflow at 375 px, no console errors on any page, all images have alt text, one `<h1>` per page, `<main>` and skip link present, keyboard tabs with arrow keys on hero and galleries, Escape closes menu and sheet.
- Real-device test on a phone.
- Astro `check` (type-check) was not run: it prompts to install `@astrojs/check` interactively. Build itself passes.
- Pages source switch and first push: waiting for your approval.
