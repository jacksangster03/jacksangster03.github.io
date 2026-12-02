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
//   brand mark. `tone` gives a few of them a muted colour; the rest use the muted text colour.
// `project` is set only where that project's own data names the tool or technique; `expand` spells out an
// abbreviation (tooltip, screen-reader text and the visible key under the toolkit).
export type Tone = 'green' | 'gold' | 'blue' | 'red';
export type Tool = { id: string; label: string; icon: string | null; logo?: string; glyph?: string; tone?: Tone; project?: string; expand?: string };
type Opt = { icon?: string; logo?: string; glyph?: string; tone?: Tone; project?: string; expand?: string };

const t = (id: string, label: string, o: Opt): Tool => ({ id, label, icon: o.icon ?? null, ...Object.fromEntries(Object.entries(o).filter(([k, v]) => k !== 'icon' && v !== undefined)) });

export const toolkit: { group: string; items: Tool[] }[] = [
  { group: 'Machine learning & AI', items: [
    t('pytorch', 'PyTorch', { icon: 'pytorch', project: 'memory-lab' }), t('scikit-learn', 'scikit-learn', { icon: 'scikitlearn', project: 'evident' }),
    t('hugging-face', 'Hugging Face', { icon: 'huggingface', project: 'evident' }), t('deepchem', 'DeepChem', { glyph: 'flask-round', project: 'tox21' }),
    t('ollama', 'Ollama', { icon: 'ollama', project: 'evident' }), t('rag', 'RAG', { glyph: 'file-search', project: 'seil', expand: 'Retrieval-augmented generation' }),
    t('faiss', 'FAISS', { glyph: 'scan-search', project: 'rag-agent' }), t('mediapipe', 'MediaPipe', { icon: 'mediapipe', project: 'repmint' }),
    t('nlp', 'NLP', { glyph: 'message-square-text', project: 'evident', expand: 'Natural language processing' }),
    t('llm-evaluation', 'LLM evaluation', { glyph: 'clipboard-check', project: 'rag-agent' }), t('deep-learning', 'Deep learning', { glyph: 'network', project: 'smiles-iupac' }),
  ] },
  { group: 'Statistics & model evaluation', items: [
    t('statistical-modelling', 'Statistical modelling', { glyph: 'chart-spline', project: 'argo' }), t('cross-validation', 'Cross-validation', { glyph: 'split', project: 'argo' }),
    t('hypothesis-testing', 'Hypothesis testing', { glyph: 'scale', project: 'evident' }), t('model-evaluation', 'Model evaluation', { glyph: 'gauge', project: 'evident' }),
    t('experimental-design', 'Experimental design', { glyph: 'flask-conical', project: 'memory-lab' }), t('regression', 'Regression', { glyph: 'trending-up', project: 'evident' }),
  ] },
  { group: 'Programming & data analysis', items: [
    t('python', 'Python', { icon: 'python', project: 'memory-lab' }), t('typescript', 'TypeScript', { icon: 'typescript', project: 'argo' }), t('r', 'R', { icon: 'r', project: 'eeg' }),
    t('sql', 'SQL', { glyph: 'code-xml', project: 'fincore' }), t('numpy', 'NumPy', { icon: 'numpy', project: 'casmi' }), t('pandas', 'pandas', { icon: 'pandas', project: 'evident' }),
    t('jupyter', 'Jupyter', { icon: 'jupyter', project: 'eeg' }), t('matplotlib', 'Matplotlib', { logo: '/logos/matplotlib.svg' }), t('plotly', 'Plotly', { icon: 'plotly' }),
  ] },
  { group: 'Business intelligence & visualisation', items: [
    t('excel', 'Excel', { glyph: 'sheet', tone: 'green' }), t('power-bi', 'Power BI', { glyph: 'chart-column', tone: 'gold' }), t('tableau', 'Tableau', { glyph: 'chart-scatter', tone: 'blue' }),
  ] },
  { group: 'Databases & data engineering', items: [
    t('postgresql', 'PostgreSQL', { icon: 'postgresql', project: 'argo' }), t('mysql', 'MySQL', { glyph: 'database', tone: 'blue' }),
    t('oracle-database', 'Oracle Database', { glyph: 'database', tone: 'red' }), t('sqlite', 'SQLite', { glyph: 'database' }),
    t('duckdb', 'DuckDB', { icon: 'duckdb', project: 'briefly' }), t('pyspark', 'PySpark', { icon: 'apachespark' }),
    t('mysql-workbench', 'MySQL Workbench', { glyph: 'wrench', tone: 'blue' }), t('dbeaver', 'DBeaver', { glyph: 'square-terminal' }),
    t('relational-databases', 'Relational databases', { glyph: 'table-2' }), t('data-modelling', 'Data modelling', { glyph: 'boxes' }),
    t('database-normalisation', 'Database normalisation', { glyph: 'table-cells-split' }), t('entity-relationship-diagrams', 'Entity-relationship diagrams', { glyph: 'waypoints' }),
    t('dimensional-modelling', 'Dimensional modelling', { glyph: 'axis-3d' }), t('window-functions', 'Window functions', { glyph: 'scan-line' }),
    t('database-triggers', 'Database triggers', { glyph: 'zap' }), t('etl', 'ETL', { glyph: 'route', expand: 'Extract, transform, load' }),
    t('olap', 'OLAP', { glyph: 'box', expand: 'Online analytical processing' }),
  ] },
  { group: 'Software engineering', items: [
    t('react', 'React', { icon: 'react', project: 'seil' }), t('next-js', 'Next.js', { icon: 'nextdotjs', project: 'argo' }), t('fastapi', 'FastAPI', { icon: 'fastapi', project: 'briefly' }),
    t('supabase', 'Supabase', { icon: 'supabase', project: 'sentinel' }), t('docker', 'Docker', { icon: 'docker' }), t('git', 'Git', { icon: 'git' }),
    t('pytest', 'pytest', { icon: 'pytest', project: 'fincore' }), t('github-actions', 'GitHub Actions', { icon: 'githubactions' }),
    t('rest-apis', 'REST APIs', { glyph: 'plug', project: 'today' }), t('ci-cd', 'CI/CD', { glyph: 'workflow', project: 'signal', expand: 'Continuous integration and continuous delivery' }),
  ] },
  { group: 'Systems & cloud', items: [
    t('linux-unix', 'Linux / Unix', { icon: 'linux' }), t('bash', 'Bash', { icon: 'gnubash', project: 'insular' }), t('cloudflare', 'Cloudflare', { icon: 'cloudflare', project: 'today' }),
    t('concurrency', 'Concurrency', { glyph: 'cpu' }), t('socket-programming', 'Socket programming', { glyph: 'cable' }),
  ] },
  { group: 'Scientific computing & bioinformatics', items: [
    t('rdkit', 'RDKit', { glyph: 'hexagon', project: 'smiles-iupac' }), t('mne', 'MNE', { glyph: 'activity', project: 'eeg' }), t('scipy', 'SciPy', { icon: 'scipy', project: 'casmi' }),
    t('pymol', 'PyMOL', { glyph: 'orbit' }), t('enzyme-kinetics', 'Enzyme kinetics', { glyph: 'timer' }), t('structural-biology', 'Structural biology', { glyph: 'component' }),
    t('molecular-modelling', 'Molecular modelling', { glyph: 'atom' }), t('bioinformatics', 'Bioinformatics', { glyph: 'dna' }),
  ] },
  { group: 'Finance & quantitative methods', items: [
    t('dcf', 'DCF', { glyph: 'calculator', expand: 'Discounted cash flow' }), t('comparables', 'Comparables', { glyph: 'git-compare' }),
    t('financial-modelling', 'Financial modelling', { glyph: 'chart-candlestick', project: 'argo' }), t('portfolio-optimisation', 'Portfolio optimisation', { glyph: 'chart-pie' }),
    t('monte-carlo', 'Monte Carlo', { glyph: 'dices' }), t('milp', 'MILP', { glyph: 'sigma', project: 'tierra', expand: 'Mixed-integer linear programming' }),
    t('financial-statement-analysis', 'Financial statement analysis', { glyph: 'receipt-text' }),
  ] },
];

/** Muted colours for toned glyphs (light theme, dark theme); untoned glyphs use the muted text colour. */
export const tones: Record<Tone, [string, string]> = { green: ['#3f7d55', '#86c29c'], gold: ['#94742a', '#d6b66a'], blue: ['#4a6c96', '#93b4dc'], red: ['#a3574e', '#dc9a92'] };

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
