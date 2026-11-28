# Portfolio site (Astro)

Source for [jacksangster03.github.io](https://jacksangster03.github.io). Static output, no client framework.

```bash
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # writes dist/
npm run preview    # serves dist/ at http://localhost:4322
```

## Pages

| URL | Source | Content |
|---|---|---|
| `/` | `src/pages/index.astro` | Split hero with the scientific visual, about, selected work, milestones, academic journey, knowledge map |
| `/projects/` | `src/pages/projects/index.astro` | Explorer: selected, categories, competitions, searchable archive (`?view=`, `?q=`, `?project=`) |
| `/research/` | `src/pages/research.astro` | Research projects framed, linking to case studies and summaries |
| `/work/` | `src/pages/work/index.astro` | Redirect to `/projects/` (old links keep working) |
| `/work/<slug>/` | `src/pages/work/[slug].astro` | Case study for each non-archive project |
| `/activity/` | `src/pages/activity.astro` | Competitions, hackathons and events with photos |

## Content

All content is data, not markup:

- `src/data/projects.ts`: one entry per project. `tier` decides placement: `showcase` and `featured` (home selected work and explorer defaults), `range` (case study only), `archive` (summary sheet only). Links left empty are not rendered.
- `src/data/activity.ts`: achievements and events. `post` is the LinkedIn URL, rendered only when set. `photo` is a stem in `src/assets/photos/`.
- `src/data/profile.ts`: bio, education, experience, skills, competitions, contact. `cv` empty hides every CV link.

## Assets

- `src/assets/media/`: project screenshots (PNG, converted to responsive WebP at build).
- `src/assets/photos/`: event photos, resized to 1600 px on the long edge before committing.
- `public/cv/Jack_Sangster_CV.pdf`: built from the `web` variant in the cv-builder repo (no phone number).
- `public/og.png`: 1200×630 social preview.

## Deployment

`.github/workflows/deploy.yml` at the repository root builds this folder and deploys to GitHub Pages. The Pages source must be set to "GitHub Actions" in the repository settings.

## Hero visual

`src/scripts/hero-visual.ts` draws the five objects on a Canvas 2D element. Dopamine coordinates in `src/data/dopamine.json` were generated with RDKit (MMFF-optimised). Reduced motion gets a static frame.
