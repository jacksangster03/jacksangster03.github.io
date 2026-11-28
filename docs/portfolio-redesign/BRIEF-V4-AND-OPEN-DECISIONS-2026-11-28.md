# V4 brief and open decisions (saved 28 Nov 2026, before starting V4)

Recovery note for a compacted session. Three workstreams, all local, nothing pushed. Repos: site `~/Github/jacksangster03.github.io-redesign` (branch `redesign/prototypes`, V3 refined at `0f1c789`, CV at `36af846`); profile `~/Github/jacksangster03` (branch `redesign/concepts`, `a15b259`); `~/Github/cv-builder` (uncommitted 2026 family).

## A. Portfolio V4: "Living scientific portfolio" (Jack's brief, condensed)

Keep: forest-green palette, Manrope/DM Sans, dark-green contact footer, clean nav, explorer, all content and factual corrections. Problem with V3: static outside the hero, too spacious, every section the same heading-plus-block, repeated alternating green bands.

1. **Three genuinely different homepage explorations** before choosing: (A) compact scientific editorial, (B) immersive living scientific canvas, (C) personal research notebook. Different composition, typography, rhythm, animation; not rearranged cards. Screenshots of each. Jack leans to A's typography + B's living background + C's figure annotations. Explore beyond his suggestions and explain decisions.
2. **Hero**: remove the five tabs. Particles morph automatically, ~6 s hold, ~2 s morph, small changing caption. Keep brain, DNA, dopamine, network, loss surface; consider a real protein, metabolic network or mass spectrum. Loss surface must read as gradient descent: clear minimum, trajectory, a discreet changing loss value. Cursor rotation or particle displacement, no spinning, no glow, no controls. Reduce hero height to 75–85 % viewport, fix the empty space above the name, soften or remove the floor shadow. Kicker: consider "Science · AI · Finance". Typing phrases more personal and specific.
3. **Site-wide scientific language**: faint drifting amino-acid skeletal structures in margins (glycine, tryptophan, tyrosine, cysteine), an accurate animated Krebs cycle near the biochemistry background, protein or molecular line drawings on Research, mass-spectrum peaks near CASMI, neural activation and optimisation near ML, time series or efficient frontier near finance. 5–10 % opacity, thin lines, contextual, never over text. One shared animation infrastructure, not many loops. Possibly a few particles persisting across sections.
4. **Selected work**: replace the oversized lead image with an auto-advancing showcase: ~5–6 s per project, horizontal drift, glimpse of the next, pause on hover/focus/interaction, accessible manual controls, reduced motion, whole card clickable, real recordings where possible (AI Memory Lab, RepMint, Tierra Atlas). Choose the strongest selection from the catalogue; **Evident gets a prominent case study**.
5. **Activity & milestones**: expand from four to the full verified archive. Verify from local materials: Boehringer Ingelheim hackathon, MXT (PLD Space), Kearney × IE Sustainability Datathon, Tech Venture Bootcamp finalist, Accenture GenAI Mavericks, AstraZeneca TIL, Amazon Shipping, IE AI Demo Day, Cursor AI Build Challenge, Citi game, capstone simulation, Claude Code Hackathon, IndesIAhack, others found. No invented results, dates, rankings; team vs individual; participation vs winning. Homepage: filmstrip carousel, neighbours partly visible, ~5 s, thin progress indicator, auto-advance; Activity page: full chronological archive.
6. **Other sections**: academic timeline with restrained university identities and scientific visuals; knowledge map as a real navigation tool; "Currently exploring" or research notebook with real project info and selected GitHub activity; Research page as a scientific notebook with figures; less vertical padding; fewer full-width bands.
7. **Principles**: no gradients, glassmorphism, neon, badge spam, dashboard cards, marketing headings, meaningless illustrations. Accessibility, responsive, dark mode, performance.
8. **Deliverables**: three explorations with screenshots; chosen direction built; desktop and mobile checks, Lighthouse, axe, reduced motion, performance profiling; carousel keyboard and lifecycle checks; local previews; design decision report; unresolved questions list. No push, no deletion of existing work.

## B. GitHub profile README: hybrid

Concept 1's particle animation as hero; concept 2's notebook typography, numbered sections and project presentation; concept 3's auto-updated activity, contribution data and Now block with markers; concept 4's pathway map as a smaller secondary visual. Green identity, scientific, personal. Refreshes from real public GitHub data only, default token only. Jack has not yet seen the previews himself; nothing approved.

## C. CV

- Balanced CV preferred projects: Evident, AI Memory Lab, SEIL, Sentinel, Argo (all five if they fit without smaller type). If only four: produce two versions, (i) Evident, AI Memory Lab, SEIL, Argo and (ii) Evident, AI Memory Lab, SEIL, Sentinel, for comparison. Jack's shorthand: Evident = commercial ML, NLP, evaluation; SEIL = regulated healthcare AI; AI Memory Lab = independent scientific ML; Argo = financial modelling and applied AI.
- Never drop Stockhub or Varvara to fit a project. Cut generic coursework, redundant skills or old school qualifications first.
- Evident: review the real materials (notebooks, methodology, results, Jack's own contribution); emphasise real commercial dataset, NLP, local LLM classification, evaluation, data-quality findings, business implications; no invented metrics, no claimed commercial uplift.
- Socket programming: Jack says CS II Lab 2 is a client-server chat application. Re-check the lab materials.
- Template and CSS are locked (cv-builder CLAUDE.md). Content changes only.
- Tox21 and CASMI stay prominent in the BioAI variant.
- Not final or public until Jack reviews the rendered PDFs.

## D. Still open from earlier rounds

LinkedIn post URLs; more event photos; dates for Citi game, capstone, PLD Space; Kearney result; Argo redeploy; SEIL wording approval; teammate photo consent; Citi/capstone team vs individual; Repsol gateway official name; Russian GCSE on paper; GPA against final transcript; language wording (proficiency vs qualification, CV now uses qualifications); screen recordings for animated previews; push and Pages switch only on approval.
