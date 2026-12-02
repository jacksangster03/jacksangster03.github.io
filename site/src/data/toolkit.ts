// Technical toolkit: the single source for the homepage toolkit (both languages) and, through /toolkit.json
// (scripts/export-toolkit.mjs for local exports), for the GitHub profile README badges.
//
// Each tool has a stable id (Spanish label key, README badge file name, cross-repo parity check) and exactly one
// mark, so every badge carries a small icon:
// - `icon`: an official brand logo from simple-icons (src/data/simple-icons.json), only where the owner's terms
//   allow it;
// - `logo`: an official logo file served from public/logos/ (Matplotlib, with its licence);
// - `glyph`: a generic Lucide line icon (src/data/glyphs.json, ISC licence) for concepts and for products whose
//   logo terms need a licence (Microsoft, Salesforce, Oracle). These are semantic icons, never imitations of a
//   brand mark. `tone` names the glyph's colour in `tones` below.
// `project` is set only where that project's own data names the tool or technique; `expand` spells out an
// abbreviation (tooltip, screen-reader text and the visible key under the toolkit).
export type Tone = keyof typeof tones;
export type Tool = { id: string; label: string; icon: string | null; logo?: string; glyph?: string; tone?: Tone; project?: string; expand?: string };
type Opt = { icon?: string; logo?: string; glyph?: string; tone?: Tone; project?: string; expand?: string };

const t = (id: string, label: string, o: Opt): Tool => ({ id, label, icon: o.icon ?? null, ...Object.fromEntries(Object.entries(o).filter(([k, v]) => k !== 'icon' && v !== undefined)) });

export const toolkit: { group: string; items: Tool[] }[] = [
  { group: 'Machine learning & AI', items: [
    t('pytorch', 'PyTorch', { icon: 'pytorch', project: 'memory-lab' }), t('scikit-learn', 'scikit-learn', { icon: 'scikitlearn', project: 'evident' }),
    t('hugging-face', 'Hugging Face', { icon: 'huggingface', project: 'evident' }), t('deepchem', 'DeepChem', { glyph: 'flask-round', tone: 'deepchem', project: 'tox21' }),
    t('ollama', 'Ollama', { icon: 'ollama', project: 'evident' }), t('rag', 'RAG', { glyph: 'file-search', tone: 'turquoise', project: 'seil', expand: 'Retrieval-augmented generation' }),
    t('faiss', 'FAISS', { glyph: 'scan-search', tone: 'faiss', project: 'rag-agent' }), t('mediapipe', 'MediaPipe', { icon: 'mediapipe', project: 'repmint' }),
    t('nlp', 'NLP', { glyph: 'message-square-text', tone: 'purple', project: 'evident', expand: 'Natural language processing' }),
    t('llm-evaluation', 'LLM evaluation', { glyph: 'clipboard-check', tone: 'teal', project: 'rag-agent' }), t('deep-learning', 'Deep learning', { glyph: 'network', tone: 'indigo', project: 'smiles-iupac' }),
  ] },
  { group: 'Statistics & model evaluation', items: [
    t('statistical-modelling', 'Statistical modelling', { glyph: 'chart-spline', tone: 'blue', project: 'argo' }), t('cross-validation', 'Cross-validation', { glyph: 'split', tone: 'teal', project: 'argo' }),
    t('hypothesis-testing', 'Hypothesis testing', { glyph: 'scale', tone: 'purple', project: 'evident' }), t('model-evaluation', 'Model evaluation', { glyph: 'gauge', tone: 'green', project: 'evident' }),
    t('experimental-design', 'Experimental design', { glyph: 'flask-conical', tone: 'turquoise', project: 'memory-lab' }), t('regression', 'Regression', { glyph: 'trending-up', tone: 'slate', project: 'evident' }),
  ] },
  { group: 'Programming & data analysis', items: [
    t('python', 'Python', { icon: 'python', project: 'memory-lab' }), t('typescript', 'TypeScript', { icon: 'typescript', project: 'argo' }), t('r', 'R', { icon: 'r', project: 'eeg' }),
    t('sql', 'SQL', { glyph: 'code-xml', tone: 'amber', project: 'fincore' }), t('numpy', 'NumPy', { icon: 'numpy', project: 'casmi' }), t('pandas', 'pandas', { icon: 'pandas', project: 'evident' }),
    t('jupyter', 'Jupyter', { icon: 'jupyter', project: 'eeg' }), t('matplotlib', 'Matplotlib', { logo: '/logos/matplotlib.svg' }), t('plotly', 'Plotly', { icon: 'plotly' }),
  ] },
  { group: 'Business intelligence & visualisation', items: [
    t('excel', 'Excel', { glyph: 'sheet', tone: 'excel' }), t('power-bi', 'Power BI', { glyph: 'chart-column', tone: 'powerbi' }), t('tableau', 'Tableau', { glyph: 'chart-scatter', tone: 'tableau' }),
  ] },
  { group: 'Databases & data engineering', items: [
    t('postgresql', 'PostgreSQL', { icon: 'postgresql', project: 'argo' }), t('mysql', 'MySQL', { glyph: 'database', tone: 'mysql' }),
    t('oracle-database', 'Oracle Database', { glyph: 'database', tone: 'oracle' }), t('sqlite', 'SQLite', { glyph: 'database', tone: 'sqlite' }),
    t('duckdb', 'DuckDB', { icon: 'duckdb', project: 'briefly' }), t('pyspark', 'PySpark', { icon: 'apachespark' }),
    t('mysql-workbench', 'MySQL Workbench', { glyph: 'wrench', tone: 'mysql' }), t('dbeaver', 'DBeaver', { glyph: 'square-terminal', tone: 'dbeaver' }),
    t('relational-databases', 'Relational databases', { glyph: 'table-2', tone: 'blue' }), t('data-modelling', 'Data modelling', { glyph: 'boxes', tone: 'indigo' }),
    t('database-normalisation', 'Database normalisation', { glyph: 'table-cells-split', tone: 'teal' }), t('entity-relationship-diagrams', 'Entity-relationship diagrams', { glyph: 'waypoints', tone: 'purple' }),
    t('dimensional-modelling', 'Dimensional modelling', { glyph: 'axis-3d', tone: 'violet' }), t('window-functions', 'Window functions', { glyph: 'scan-line', tone: 'cyan' }),
    t('database-triggers', 'Database triggers', { glyph: 'zap', tone: 'amber' }), t('etl', 'ETL', { glyph: 'route', tone: 'orange', expand: 'Extract, transform, load' }),
    t('olap', 'OLAP', { glyph: 'box', tone: 'indigo', expand: 'Online analytical processing' }),
  ] },
  { group: 'Software engineering', items: [
    t('react', 'React', { icon: 'react', project: 'seil' }), t('next-js', 'Next.js', { icon: 'nextdotjs', project: 'argo' }), t('fastapi', 'FastAPI', { icon: 'fastapi', project: 'briefly' }),
    t('supabase', 'Supabase', { icon: 'supabase', project: 'sentinel' }), t('docker', 'Docker', { icon: 'docker' }), t('git', 'Git', { icon: 'git' }),
    t('pytest', 'pytest', { icon: 'pytest', project: 'fincore' }), t('github-actions', 'GitHub Actions', { icon: 'githubactions' }),
    t('rest-apis', 'REST APIs', { glyph: 'plug', tone: 'teal', project: 'today' }), t('ci-cd', 'CI/CD', { glyph: 'workflow', tone: 'green', project: 'signal', expand: 'Continuous integration and continuous delivery' }),
  ] },
  { group: 'Systems & cloud', items: [
    t('linux-unix', 'Linux / Unix', { icon: 'linux' }), t('bash', 'Bash', { icon: 'gnubash', project: 'insular' }), t('cloudflare', 'Cloudflare', { icon: 'cloudflare', project: 'today' }),
    t('concurrency', 'Concurrency', { glyph: 'cpu', tone: 'violet' }), t('socket-programming', 'Socket programming', { glyph: 'cable', tone: 'blue' }),
  ] },
  { group: 'Scientific computing & bioinformatics', items: [
    t('rdkit', 'RDKit', { glyph: 'hexagon', tone: 'rdkit', project: 'smiles-iupac' }), t('mne', 'MNE', { glyph: 'activity', tone: 'mne', project: 'eeg' }), t('scipy', 'SciPy', { icon: 'scipy', project: 'casmi' }),
    t('pymol', 'PyMOL', { glyph: 'orbit', tone: 'pymol' }), t('enzyme-kinetics', 'Enzyme kinetics', { glyph: 'timer', tone: 'emerald' }), t('structural-biology', 'Structural biology', { glyph: 'component', tone: 'blue' }),
    t('molecular-modelling', 'Molecular modelling', { glyph: 'atom', tone: 'teal' }), t('bioinformatics', 'Bioinformatics', { glyph: 'dna', tone: 'purple' }),
  ] },
  { group: 'Finance & quantitative methods', items: [
    t('dcf', 'DCF', { glyph: 'calculator', tone: 'green', expand: 'Discounted cash flow' }), t('comparables', 'Comparables', { glyph: 'git-compare', tone: 'slate' }),
    t('financial-modelling', 'Financial modelling', { glyph: 'chart-candlestick', tone: 'forest', project: 'argo' }), t('portfolio-optimisation', 'Portfolio optimisation', { glyph: 'chart-pie', tone: 'teal' }),
    t('monte-carlo', 'Monte Carlo', { glyph: 'dices', tone: 'violet' }), t('milp', 'MILP', { glyph: 'sigma', tone: 'indigo', project: 'tierra', expand: 'Mixed-integer linear programming' }),
    t('financial-statement-analysis', 'Financial statement analysis', { glyph: 'receipt-text', tone: 'steel' }),
  ] },
];

/**
 * Icon colours for the Lucide glyphs, as [light theme, dark theme]; every glyph has one. Official logos keep their
 * own colours and are not listed here. Brand entries use the colour of the project's own logo or brand guidelines
 * (sources in site/docs/toolkit-colours.md), adjusted only where needed for at least 3:1 contrast on the badge background;
 * the rest are semantic choices, not official colours.
 */
export const tones = {
  // brand-derived
  excel: ['#217346', '#5fb98a'], powerbi: ['#a88400', '#f2c811'], tableau: ['#1f447e', '#86a8dc'], mysql: ['#4479a1', '#86b3d8'],
  oracle: ['#c74634', '#e8887a'], sqlite: ['#0f80cc', '#78bee6'], dbeaver: ['#7a5a44', '#c9a98c'], deepchem: ['#d05a12', '#f8954f'],
  faiss: ['#4067b1', '#8fa9e0'], rdkit: ['#4040d8', '#a3a3ff'], mne: ['#2864d8', '#82a8ff'], pymol: ['#3a8f3a', '#7ed67e'],
  // semantic
  indigo: ['#4f46b8', '#a6a0f0'], violet: ['#7048b0', '#bba2ea'], purple: ['#86509c', '#cc9fdc'], teal: ['#1e7f78', '#6ccac0'],
  turquoise: ['#11899a', '#68ccd8'], cyan: ['#0b7ea6', '#6cc7e8'], blue: ['#2f66b0', '#8fb3ea'], slate: ['#52708f', '#a2b8d2'],
  steel: ['#3d7090', '#8cbad6'], green: ['#3a8a4c', '#86cf96'], emerald: ['#15875e', '#62d0a3'], forest: ['#2d6a3e', '#86c596'],
  amber: ['#b0701a', '#e9b25e'], orange: ['#c0602a', '#f0a274'],
} satisfies Record<string, [string, string]>;

/** The toolkit as published at /toolkit.json and copied into the GitHub profile README repository. */
export const toolkitExport = (glyphs: Record<string, string>) => {
  // glyphs.json holds exactly the toolkit glyphs plus `newspaper` (Humans of IE), which the README also uses.
  return {
    source: 'https://jacksangster03.github.io/toolkit.json (site/src/data/toolkit.ts)',
    count: toolkit.reduce((n, g) => n + g.items.length, 0),
    groups: toolkit,
    tones,
    glyphs: { license: 'Lucide icons, ISC licence: https://lucide.dev/license', icons: glyphs },
  };
};
