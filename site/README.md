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
| `/` | `src/pages/index.astro` | Intro, three selected projects, four featured, recent activity |
| `/work/` | `src/pages/work/index.astro` | Every project, filter by domain (`?domain=ai|science|finance`), competition toggle |
| `/work/<slug>/` | `src/pages/work/[slug].astro` | Case study for each non-archive project |
| `/about/` | `src/pages/about.astro` | Education, competitions, experience, skills, CV |
| `/activity/` | `src/pages/activity.astro` | Competitions, hackathons and events with photos |

## Content

All content is data, not markup:

- `src/data/projects.ts`: one entry per project. `tier` decides placement: `showcase` (home tabs), `featured` (home grid), `range` (case study only), `archive` (summary sheet only). Links left empty are not rendered.
- `src/data/activity.ts`: achievements and events. `post` is the LinkedIn URL, rendered only when set. `photo` is a stem in `src/assets/photos/`.
- `src/data/profile.ts`: bio, education, experience, skills, competitions, contact. `cv` empty hides every CV link.

## Assets

- `src/assets/media/`: project screenshots (PNG, converted to responsive WebP at build).
- `src/assets/photos/`: event photos, resized to 1600 px on the long edge before committing.
- `public/cv/Jack_Sangster_CV.pdf`: built from the `web` variant in the cv-builder repo (no phone number).
- `public/og.png`: 1200×630 social preview.

## Deployment

`.github/workflows/deploy.yml` at the repository root builds this folder and deploys to GitHub Pages. The Pages source must be set to "GitHub Actions" in the repository settings.
