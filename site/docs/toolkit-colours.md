# Toolkit icon colours

Internal mapping for the 76 toolkit icons (December 2026). The source of truth is `tones` and each tool's `tone` in
`src/data/toolkit.ts`; this table is generated from the built `/toolkit.json` and is for reference only.

- Official logos keep their own colours (simple-icons hex, or the Matplotlib logo file).
- Generic Lucide icons take a `[light, dark]` pair from `tones`. Brand entries follow the product's own logo or
  guidelines; where the raw brand colour fails 3:1 contrast on the badge background (WCAG 1.4.11) the light-theme value
  is darkened or the dark-theme value lightened. Every pair is at least 3:1 on `--bg`, `--surface` and `--raised` in its
  theme.
- Semantic colours are design choices, not official colours. SQL has no brand colour.
- Colours are applied to generic icons only; no restricted logo is drawn or imitated.

| Skill | Group | Icon | Previous colour (light / dark) | Final colour (light / dark) | Basis | Source |
|---|---|---|---|---|---|---|
| PyTorch | Machine learning & AI | Official logo (simple-icons) | official logo colours | #EE4C2C (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| scikit-learn | Machine learning & AI | Official logo (simple-icons) | official logo colours | #F7931E (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Hugging Face | Machine learning & AI | Official logo (simple-icons) | official logo colours | #FFD21E (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| DeepChem | Machine learning & AI | Lucide `flask-round` | muted text #587067 / #9db3a8 | deepchem #d05a12 / #f8954f | Brand-derived | DeepChem logo orange #F86800 (deepchem/deepchem docs/source/_static/logo.png), darkened slightly for contrast |
| Ollama | Machine learning & AI | Official logo (simple-icons) | official logo colours | #000000 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| RAG | Machine learning & AI | Lucide `file-search` | muted text #587067 / #9db3a8 | turquoise #11899a / #68ccd8 | Semantic design choice | n/a (no brand) |
| FAISS | Machine learning & AI | Lucide `scan-search` | muted text #587067 / #9db3a8 | faiss #4067b1 / #8fa9e0 | Brand-derived | blue of the Faiss Voronoi logo (engineering.fb.com faiss_logo.png), not Meta blue |
| MediaPipe | Machine learning & AI | Official logo (simple-icons) | official logo colours | #0097A7 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| NLP | Machine learning & AI | Lucide `message-square-text` | muted text #587067 / #9db3a8 | purple #86509c / #cc9fdc | Semantic design choice | n/a (no brand) |
| LLM evaluation | Machine learning & AI | Lucide `clipboard-check` | muted text #587067 / #9db3a8 | teal #1e7f78 / #6ccac0 | Semantic design choice | n/a (no brand) |
| Deep learning | Machine learning & AI | Lucide `network` | muted text #587067 / #9db3a8 | indigo #4f46b8 / #a6a0f0 | Semantic design choice | n/a (no brand) |
| Statistical modelling | Statistics & model evaluation | Lucide `chart-spline` | muted text #587067 / #9db3a8 | blue #2f66b0 / #8fb3ea | Semantic design choice | n/a (no brand) |
| Cross-validation | Statistics & model evaluation | Lucide `split` | muted text #587067 / #9db3a8 | teal #1e7f78 / #6ccac0 | Semantic design choice | n/a (no brand) |
| Hypothesis testing | Statistics & model evaluation | Lucide `scale` | muted text #587067 / #9db3a8 | purple #86509c / #cc9fdc | Semantic design choice | n/a (no brand) |
| Model evaluation | Statistics & model evaluation | Lucide `gauge` | muted text #587067 / #9db3a8 | green #3a8a4c / #86cf96 | Semantic design choice | n/a (no brand) |
| Experimental design | Statistics & model evaluation | Lucide `flask-conical` | muted text #587067 / #9db3a8 | turquoise #11899a / #68ccd8 | Semantic design choice | n/a (no brand) |
| Regression | Statistics & model evaluation | Lucide `trending-up` | muted text #587067 / #9db3a8 | slate #52708f / #a2b8d2 | Semantic design choice | n/a (no brand) |
| Python | Programming & data analysis | Official logo (simple-icons) | official logo colours | #3776AB (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| TypeScript | Programming & data analysis | Official logo (simple-icons) | official logo colours | #3178C6 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| R | Programming & data analysis | Official logo (simple-icons) | official logo colours | #276DC3 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| SQL | Programming & data analysis | Lucide `code-xml` | muted text #587067 / #9db3a8 | amber #b0701a / #e9b25e | Semantic design choice | n/a (no brand) |
| NumPy | Programming & data analysis | Official logo (simple-icons) | official logo colours | #013243 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| pandas | Programming & data analysis | Official logo (simple-icons) | official logo colours | #150458 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Jupyter | Programming & data analysis | Official logo (simple-icons) | official logo colours | #F37626 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Matplotlib | Programming & data analysis | Official logo file | official logo colours | logo colours (unchanged) | Authentic brand colour | matplotlib package logo, unchanged |
| Plotly | Programming & data analysis | Official logo (simple-icons) | official logo colours | #7A76FF (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Excel | Business intelligence & visualisation | Lucide `sheet` | green #3f7d55 / #86c29c | excel #217346 / #5fb98a | Brand colour | Microsoft Excel product colour #217346 (Microsoft Fluent UI product colours, via simple-icons 8.15 metadata) |
| Power BI | Business intelligence & visualisation | Lucide `chart-column` | gold #94742a / #d6b66a | powerbi #a88400 / #f2c811 | Brand colour | Power BI #F2C811 (Microsoft Power Platform icon guidance, via simple-icons 8.15); darkened to #A88400 in light mode for contrast |
| Tableau | Business intelligence & visualisation | Lucide `chart-scatter` | blue #4a6c96 / #93b4dc | tableau #1f447e / #86a8dc | Brand colour | Tableau navy sampled from the Tableau logo (Wikimedia Commons "Tableau Logo.png"); lightened in dark mode |
| PostgreSQL | Databases & data engineering | Official logo (simple-icons) | official logo colours | #4169E1 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| MySQL | Databases & data engineering | Lucide `database` | blue #4a6c96 / #93b4dc | mysql #4479a1 / #86b3d8 | Brand colour | MySQL #4479A1 (mysql.com logo page, via simple-icons) |
| Oracle Database | Databases & data engineering | Lucide `database` | red #a3574e / #dc9a92 | oracle #c74634 / #e8887a | Brand colour | Oracle Red #C74634 (Oracle brand guidelines PDF) |
| SQLite | Databases & data engineering | Lucide `database` | muted text #587067 / #9db3a8 | sqlite #0f80cc / #78bee6 | Brand colour | SQLite logo blue #0F80CC (sqlite/sqlite art/sqlite370.svg; simple-icons lists the navy #003B57) |
| DuckDB | Databases & data engineering | Official logo (simple-icons) | official logo colours | #FFF000 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| PySpark | Databases & data engineering | Official logo (simple-icons) | official logo colours | #E25A1C (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| MySQL Workbench | Databases & data engineering | Lucide `wrench` | blue #4a6c96 / #93b4dc | mysql #4479a1 / #86b3d8 | Brand colour | MySQL #4479A1 (mysql.com logo page, via simple-icons) |
| DBeaver | Databases & data engineering | Lucide `square-terminal` | muted text #587067 / #9db3a8 | dbeaver #7a5a44 / #c9a98c | Brand-derived | browns of the DBeaver app icon (dbeaver/dbeaver dbeaver256.png; simple-icons #382923), lightened so the icon reads as brown |
| Relational databases | Databases & data engineering | Lucide `table-2` | muted text #587067 / #9db3a8 | blue #2f66b0 / #8fb3ea | Semantic design choice | n/a (no brand) |
| Data modelling | Databases & data engineering | Lucide `boxes` | muted text #587067 / #9db3a8 | indigo #4f46b8 / #a6a0f0 | Semantic design choice | n/a (no brand) |
| Database normalisation | Databases & data engineering | Lucide `table-cells-split` | muted text #587067 / #9db3a8 | teal #1e7f78 / #6ccac0 | Semantic design choice | n/a (no brand) |
| Entity-relationship diagrams | Databases & data engineering | Lucide `waypoints` | muted text #587067 / #9db3a8 | purple #86509c / #cc9fdc | Semantic design choice | n/a (no brand) |
| Dimensional modelling | Databases & data engineering | Lucide `axis-3d` | muted text #587067 / #9db3a8 | violet #7048b0 / #bba2ea | Semantic design choice | n/a (no brand) |
| Window functions | Databases & data engineering | Lucide `scan-line` | muted text #587067 / #9db3a8 | cyan #0b7ea6 / #6cc7e8 | Semantic design choice | n/a (no brand) |
| Database triggers | Databases & data engineering | Lucide `zap` | muted text #587067 / #9db3a8 | amber #b0701a / #e9b25e | Semantic design choice | n/a (no brand) |
| ETL | Databases & data engineering | Lucide `route` | muted text #587067 / #9db3a8 | orange #c0602a / #f0a274 | Semantic design choice | n/a (no brand) |
| OLAP | Databases & data engineering | Lucide `box` | muted text #587067 / #9db3a8 | indigo #4f46b8 / #a6a0f0 | Semantic design choice | n/a (no brand) |
| React | Software engineering | Official logo (simple-icons) | official logo colours | #61DAFB (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Next.js | Software engineering | Official logo (simple-icons) | official logo colours | #000000 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| FastAPI | Software engineering | Official logo (simple-icons) | official logo colours | #009688 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Supabase | Software engineering | Official logo (simple-icons) | official logo colours | #3FCF8E (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Docker | Software engineering | Official logo (simple-icons) | official logo colours | #2496ED (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Git | Software engineering | Official logo (simple-icons) | official logo colours | #F03C2E (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| pytest | Software engineering | Official logo (simple-icons) | official logo colours | #0A9EDC (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| GitHub Actions | Software engineering | Official logo (simple-icons) | official logo colours | #2088FF (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| REST APIs | Software engineering | Lucide `plug` | muted text #587067 / #9db3a8 | teal #1e7f78 / #6ccac0 | Semantic design choice | n/a (no brand) |
| CI/CD | Software engineering | Lucide `workflow` | muted text #587067 / #9db3a8 | green #3a8a4c / #86cf96 | Semantic design choice | n/a (no brand) |
| Linux / Unix | Systems & cloud | Official logo (simple-icons) | official logo colours | #FCC624 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Bash | Systems & cloud | Official logo (simple-icons) | official logo colours | #4EAA25 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Cloudflare | Systems & cloud | Official logo (simple-icons) | official logo colours | #F38020 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| Concurrency | Systems & cloud | Lucide `cpu` | muted text #587067 / #9db3a8 | violet #7048b0 / #bba2ea | Semantic design choice | n/a (no brand) |
| Socket programming | Systems & cloud | Lucide `cable` | muted text #587067 / #9db3a8 | blue #2f66b0 / #8fb3ea | Semantic design choice | n/a (no brand) |
| RDKit | Scientific computing & bioinformatics | Lucide `hexagon` | muted text #587067 / #9db3a8 | rdkit #4040d8 / #a3a3ff | Brand-derived | blue-violet #3333FF of the RDKit logo (rdkit/rdkit Docs/Images/logo.png), muted |
| MNE | Scientific computing & bioinformatics | Lucide `activity` | muted text #587067 / #9db3a8 | mne #2864d8 / #82a8ff | Brand-derived | blue of the MNE-Python logo colour map (mne-tools/mne-python doc/_static/mne_logo.svg) |
| SciPy | Scientific computing & bioinformatics | Official logo (simple-icons) | official logo colours | #8CAAE6 (unchanged) | Authentic brand colour | simple-icons (CC0), unchanged |
| PyMOL | Scientific computing & bioinformatics | Lucide `orbit` | muted text #587067 / #9db3a8 | pymol #3a8f3a / #7ed67e | Brand-derived | sphere green of the PyMOL open-source icon (schrodinger/pymol-open-source data/pymol/icons/icon2.svg) |
| Enzyme kinetics | Scientific computing & bioinformatics | Lucide `timer` | muted text #587067 / #9db3a8 | emerald #15875e / #62d0a3 | Semantic design choice | n/a (no brand) |
| Structural biology | Scientific computing & bioinformatics | Lucide `component` | muted text #587067 / #9db3a8 | blue #2f66b0 / #8fb3ea | Semantic design choice | n/a (no brand) |
| Molecular modelling | Scientific computing & bioinformatics | Lucide `atom` | muted text #587067 / #9db3a8 | teal #1e7f78 / #6ccac0 | Semantic design choice | n/a (no brand) |
| Bioinformatics | Scientific computing & bioinformatics | Lucide `dna` | muted text #587067 / #9db3a8 | purple #86509c / #cc9fdc | Semantic design choice | n/a (no brand) |
| DCF | Finance & quantitative methods | Lucide `calculator` | muted text #587067 / #9db3a8 | green #3a8a4c / #86cf96 | Semantic design choice | n/a (no brand) |
| Comparables | Finance & quantitative methods | Lucide `git-compare` | muted text #587067 / #9db3a8 | slate #52708f / #a2b8d2 | Semantic design choice | n/a (no brand) |
| Financial modelling | Finance & quantitative methods | Lucide `chart-candlestick` | muted text #587067 / #9db3a8 | forest #2d6a3e / #86c596 | Semantic design choice | n/a (no brand) |
| Portfolio optimisation | Finance & quantitative methods | Lucide `chart-pie` | muted text #587067 / #9db3a8 | teal #1e7f78 / #6ccac0 | Semantic design choice | n/a (no brand) |
| Monte Carlo | Finance & quantitative methods | Lucide `dices` | muted text #587067 / #9db3a8 | violet #7048b0 / #bba2ea | Semantic design choice | n/a (no brand) |
| MILP | Finance & quantitative methods | Lucide `sigma` | muted text #587067 / #9db3a8 | indigo #4f46b8 / #a6a0f0 | Semantic design choice | n/a (no brand) |
| Financial statement analysis | Finance & quantitative methods | Lucide `receipt-text` | muted text #587067 / #9db3a8 | steel #3d7090 / #8cbad6 | Semantic design choice | n/a (no brand) |
