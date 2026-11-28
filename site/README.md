# Portfolio prototypes (local only)

Two hero layouts over the same content. Nothing here is deployed.

```bash
cd ~/Github/jacksangster03.github.io-redesign/site
npm run dev        # http://localhost:4321  (live reload)
# or
npm run build && npm run preview   # http://localhost:4322
```

| URL | Page |
|---|---|
| `/` | Chooser |
| `/ha/` | H-A: split with project constellation |
| `/hc/` | H-C: editorial index sheet |
| `/work/<slug>/` | Case studies for the ten featured projects |

- Content: `src/data/projects.ts` (one entry per project; tags, tiers and ranks).
- Constellation layout: `src/data/constellation.ts` (computed at build time, deterministic).
- Media: `src/assets/media/` holds screenshots of live apps and local builds. Today's images were rendered by the app's own `--snapshot` mode from a scratch profile with sample data.
