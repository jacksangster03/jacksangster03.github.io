# Portfolio site (Astro)

Source for [jacksangster03.github.io](https://jacksangster03.github.io). Static output, no client framework.

```bash
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # writes dist/
npm run preview    # serves dist/ at http://localhost:4322
```

## Pages

Every page except the design explorations exists in English (default, unprefixed) and Spanish (`/es/`).
The pages live in `src/pages/[...lang]/`: one file serves both languages (`getStaticPaths` returns `lang: undefined` for English and `lang: 'es'`).

| URL | Source | Content |
|---|---|---|
| `/`, `/es/` | `src/pages/[...lang]/index.astro` | Hero with the scientific visual, areas, selected work, about, activity, current work, research, toolkit |
| `/projects/`, `/es/projects/` | `src/pages/[...lang]/projects/index.astro` | Explorer: selected, categories, competitions, searchable archive (`?view=`, `?q=`, `?project=`) |
| `/research/`, `/es/research/` | `src/pages/[...lang]/research.astro` | Research projects framed, linking to case studies and summaries |
| `/work/<slug>/`, `/es/work/<slug>/` | `src/pages/[...lang]/work/[slug].astro` | Case study for each non-archive project |
| `/activity/`, `/es/activity/` | `src/pages/[...lang]/activity.astro` | Competitions, hackathons and events with photos |
| `/about/`, `/es/about/` | `src/pages/[...lang]/about.astro` | Education, competitions, experience, skills, CV |
| `/privacy/`, `/es/privacy/` | `src/pages/[...lang]/privacy.astro` | Privacy notice for the contact form (text in `src/i18n/privacy.ts`) |
| `/work/` | `src/pages/work/index.astro` | Redirect to `/projects/` (old links keep working) |
| `/explore/a\|b\|c/` | `src/pages/explore/[v].astro` | Design explorations, English only (the language switch links to `/es/`) |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Both languages, with `hreflang` alternates |

## Content

All content is data, not markup:

- `src/data/projects.ts`: one entry per project. `tier` decides placement: `showcase` and `featured` (home selected work and explorer defaults), `range` (case study only), `archive` (summary sheet only). Links left empty are not rendered.
- `src/data/activity.ts`: achievements and events. `post` is the LinkedIn URL, rendered only when set. `photo` is a stem in `src/assets/photos/`.
- `src/data/profile.ts`: bio, education, experience, skills, competitions, contact. `cv` empty hides every CV link.

`src/data/` is the single source of truth for slugs, numbers, results, dates, links and ranks. Spanish words are kept separately (below) and never repeat a number that could drift.

## Assets

- `src/assets/media/`: project screenshots (PNG, converted to responsive WebP at build).
- `src/assets/photos/`: event photos, resized to 1600 px on the long edge before committing.
- `public/cv/Jack_Sangster_CV.pdf`: built from the `web` variant in the cv-builder repo (no phone number).
- `public/og.png`: 1200×630 social preview.

## Deployment

`.github/workflows/deploy.yml` at the repository root builds this folder and deploys to GitHub Pages. The Pages source must be set to "GitHub Actions" in the repository settings.

## Hero visual

`src/scripts/hero-visual.ts` draws the six objects on a Canvas 2D element. Dopamine coordinates in `src/data/dopamine.json` were generated with RDKit (MMFF-optimised). Reduced motion gets a static frame.

## Languages (English and Spanish)

| File | Holds |
|---|---|
| `src/i18n/config.ts` | Languages, URL helpers (`localise('/about/', 'es')` → `/es/about/`), locale formatting of periods (`Jun 2026` → `jun 2026`) and metric values (`0.64` → `0,64`, `2,210` → `2210`) |
| `src/i18n/ui.ts` | Every interface string. `es` is typed against `en`, so a missing key is a type error |
| `src/i18n/es/projects.ts` | Spanish text per project (one-liner, summary, team, recognition, metric labels, highlights, steps, decisions, screenshot alt text and captions) |
| `src/i18n/es/profile.ts` | Spanish text for the profile, education, experience, skills, competitions, toolkit and activity |
| `src/i18n/content.ts` | `projectsFor(lang)`, `profileFor(lang)`, `activityFor(lang)`, `toolkitFor(lang)`: the shared data with the language's words laid over it |
| `src/i18n/check.ts` | Runs on every build and **fails the build** if a Spanish entry is missing, a list has a different length, a string is empty, or the numbers in a Spanish text differ from its English source |

Components read the language from the URL (`langFromPath(Astro.url.pathname)`), so they need no extra props.
Proper names (RepMint, Argo, IE University, degree titles, library names) stay as they are; descriptive titles can take a Spanish `title`.

**Add a bilingual page:** create `src/pages/[...lang]/<name>.astro` with `export const getStaticPaths = langPaths;`, read `const lang = langParam(Astro.params.lang)`, put its strings in both halves of `src/i18n/ui.ts`, and pass `lang` and `route="/<name>/"` to `LayoutV3`. Add the route to `src/pages/sitemap.xml.ts`. A page that will stay English only passes `translated={false}`.

**Add or translate a project:** add the entry to `src/data/projects.ts` as before, then add the same slug to `src/i18n/es/projects.ts` with the Spanish words, keeping each list in the English order. Numbers belong in the English data; in Spanish prose write them the Spanish way (`0,69`, `2210`, `18.000`, `21 %`). `npm run build` reports anything missing or inconsistent.

**Update shared data:** change numbers, dates, links or ranks in `src/data/` only. If the changed number also appears in prose, the build check names the Spanish sentence to update.

**Language switch:** `src/components/LangSwitch.astro`. It links to the same page in the other language; on click the layout script keeps the query string (`?view=`, `?q=`) and the section in view (`#contact` when the footer is showing) and saves the choice in `localStorage`. Only a visit to `/` that arrives from outside the site is sent to `/es/` when Spanish was chosen before; explicit URLs, internal links and `/?lang=en` are never redirected.

## Contact form

The footer form (`src/components/ContactForm.astro`) posts to [Web3Forms](https://docs.web3forms.com/) with `fetch` and shows success only when Web3Forms answers `{ "success": true }`. Settings live in `src/config/contact.ts`.

- **Access key:** create a form at <https://web3forms.com> with the address that should receive messages; the access key arrives by email. The build reads it from `PUBLIC_WEB3FORMS_ACCESS_KEY`: locally from `site/.env.local` (ignored by Git, keep it at mode 600), and in GitHub Actions from the repository secret of the same name (Settings → Secrets and variables → Actions → Secrets), which `.github/workflows/deploy.yml` passes to the build. It is a secret only so the run logs mask it as `***`. It is a public key by design (it ends up in the page source and can only send to that inbox). To replace it, update both places and redeploy.
- **Disable:** set `enabled: false` in `src/config/contact.ts`. The footer returns to the contact details and buttons only.
- **Unconfigured:** with `accessKey` empty the form stays visible but tells visitors to email instead; it never shows a false success.
- **Subject and fields:** every email has the subject `New portfolio enquiry`, the visitor's name, email (also sent as `replyto`, so Gmail's Reply goes to the visitor), message, the page language and the page address.
- **Spam:** a hidden `botcheck` honeypot (the field Web3Forms documents for this; it does not say how ticked submissions are handled), a 2-second minimum after page load, and Web3Forms' own filtering. These only stop casual bots: the key is public, so anyone can post to Web3Forms directly. Domain restriction is a paid Web3Forms feature; its free hCaptcha can be added if spam becomes a problem.
- **Test delivery:** run `npm run preview`, send one message with your own details from `http://localhost:4322/#contact`, check that it arrives with the right subject and fields, and press Reply to confirm it addresses the sender. The free plan allows 250 submissions a month, so keep test sends few.
- **IP address:** Web3Forms adds the sender's IP address to each email and passes it to its spam filters; it documents no way to turn this off, so the privacy notice discloses it.
- **Gmail spam folder:** Web3Forms documents no free sender-domain or SMTP option. In Gmail, mark the first message as not spam and create a filter for `from:(web3forms.com) subject:("New portfolio enquiry")` with "Never send it to Spam".
- **Type checking:** `npm run check` (`astro check`, dev dependencies `@astrojs/check` and `typescript`).
- **Privacy:** messages are never stored in the browser or logged to the console. Review `src/i18n/privacy.ts` if the provider, the retention setting or the site's third-party requests change.

## Technical toolkit

`src/data/toolkit.ts` is the single source for the homepage toolkit (both languages) and the GitHub profile
README (67 skills, 9 groups). Each tool has a stable `id`, an optional simple-icons logo, an optional project that
already documents it, and an optional expansion for abbreviations (tooltip, screen-reader text and the visible key
under the toolkit). Spanish group names, labels and expansions are in `src/i18n/es/profile.ts`; the build fails if
one is missing or refers to an unknown tool or project.

The build publishes the toolkit at `/toolkit.json`. After changing it, deploy, then in the profile repository run
`node scripts/toolkit.mjs sync` and commit; its daily workflow runs `node scripts/toolkit.mjs check` and fails if
the two lists differ (see `docs/TOOLKIT.md` there). `node scripts/export-toolkit.mjs <file>` writes the same JSON
locally for syncing before a deploy.

Excel, Power BI, Tableau, Oracle Database and MySQL are text only, because their owners' terms require a licence,
or an unmodified logo linked to the vendor, for this use. Matplotlib's icon is the file shipped in the matplotlib
package (`public/logos/`, with its licence).

## Fonts

Manrope and DM Sans are self-hosted from `public/fonts/` (variable WOFF2 files, latin and latin-ext subsets, SIL Open Font License; licences alongside). `src/styles/fonts.css` declares them and the layout preloads the two latin files. No page contacts Google Fonts.
