// Technical toolkit: the single source for the homepage toolkit (both languages) and, through
// scripts/export-toolkit.mjs, for the GitHub profile README badges. Each tool has a stable id (used for the
// Spanish label, the README badge file name and the cross-repo parity check), a brand logo from simple-icons
// (src/data/simple-icons.json, key = icon slug; null = text only), an optional project that already documents
// it (never invented: only where the project's own data names the tool or technique), and an optional
// expansion for abbreviations (tooltip, screen-reader text and the visible key under the toolkit).
// Logos are used only where the owner's terms allow it: Microsoft (Excel, Power BI), Salesforce (Tableau) and
// Oracle (Oracle Database, MySQL) require a licence or unmodified, linked logos, so those stay text only.
// `logo` is an official file served from public/ for a logo that is not in simple-icons (Matplotlib, see
// public/logos/LICENSE-matplotlib.txt).
export type Tool = { id: string; label: string; icon: string | null; logo?: string; project?: string; expand?: string };

const t = (id: string, label: string, icon: string | null = null, project?: string, expand?: string): Tool => ({ id, label, icon, ...(project ? { project } : {}), ...(expand ? { expand } : {}) });

export const toolkit: { group: string; items: Tool[] }[] = [
  { group: 'Machine learning & AI', items: [
    t('pytorch', 'PyTorch', 'pytorch', 'memory-lab'), t('scikit-learn', 'scikit-learn', 'scikitlearn', 'evident'), t('hugging-face', 'Hugging Face', 'huggingface', 'evident'),
    t('deepchem', 'DeepChem', null, 'tox21'), t('ollama', 'Ollama', 'ollama', 'evident'), t('rag', 'RAG', null, 'seil', 'Retrieval-augmented generation'),
    t('faiss', 'FAISS', null, 'rag-agent'), t('mediapipe', 'MediaPipe', 'mediapipe', 'repmint'), t('nlp', 'NLP', null, 'evident', 'Natural language processing'),
    t('llm-evaluation', 'LLM evaluation', null, 'rag-agent'), t('deep-learning', 'Deep learning', null, 'smiles-iupac'),
  ] },
  { group: 'Statistics & model evaluation', items: [
    t('statistical-modelling', 'Statistical modelling', null, 'argo'), t('cross-validation', 'Cross-validation', null, 'argo'), t('hypothesis-testing', 'Hypothesis testing', null, 'evident'),
    t('model-evaluation', 'Model evaluation', null, 'evident'), t('experimental-design', 'Experimental design', null, 'memory-lab'), t('regression', 'Regression', null, 'evident'),
  ] },
  { group: 'Programming & data analysis', items: [
    t('python', 'Python', 'python', 'memory-lab'), t('typescript', 'TypeScript', 'typescript', 'argo'), t('r', 'R', 'r', 'eeg'), t('sql', 'SQL', null, 'fincore'),
    t('numpy', 'NumPy', 'numpy', 'casmi'), t('pandas', 'pandas', 'pandas', 'evident'), t('jupyter', 'Jupyter', 'jupyter', 'eeg'), { ...t('matplotlib', 'Matplotlib'), logo: '/logos/matplotlib.svg' }, t('plotly', 'Plotly', 'plotly'),
  ] },
  { group: 'Business intelligence & visualisation', items: [
    t('excel', 'Excel'), t('power-bi', 'Power BI'), t('tableau', 'Tableau'),
  ] },
  { group: 'Databases & data engineering', items: [
    t('postgresql', 'PostgreSQL', 'postgresql', 'argo'), t('duckdb', 'DuckDB', 'duckdb', 'briefly'), t('pyspark', 'PySpark', 'apachespark'), t('mysql', 'MySQL'),
    t('oracle-database', 'Oracle Database'), t('data-modelling', 'Data modelling'), t('etl', 'ETL', null, undefined, 'Extract, transform, load'), t('olap', 'OLAP', null, undefined, 'Online analytical processing'),
  ] },
  { group: 'Software engineering', items: [
    t('react', 'React', 'react', 'seil'), t('next-js', 'Next.js', 'nextdotjs', 'argo'), t('fastapi', 'FastAPI', 'fastapi', 'briefly'), t('supabase', 'Supabase', 'supabase', 'sentinel'),
    t('docker', 'Docker', 'docker'), t('git', 'Git', 'git'), t('pytest', 'pytest', 'pytest', 'fincore'), t('github-actions', 'GitHub Actions', 'githubactions'),
    t('rest-apis', 'REST APIs', null, 'today'), t('ci-cd', 'CI/CD', null, 'signal', 'Continuous integration and continuous delivery'),
  ] },
  { group: 'Systems & cloud', items: [
    t('linux-unix', 'Linux / Unix', 'linux'), t('bash', 'Bash', 'gnubash', 'insular'), t('cloudflare', 'Cloudflare', 'cloudflare', 'today'), t('concurrency', 'Concurrency'), t('socket-programming', 'Socket programming'),
  ] },
  { group: 'Scientific computing & bioinformatics', items: [
    t('rdkit', 'RDKit', null, 'smiles-iupac'), t('mne', 'MNE', null, 'eeg'), t('scipy', 'SciPy', 'scipy', 'casmi'), t('pymol', 'PyMOL'),
    t('enzyme-kinetics', 'Enzyme kinetics'), t('structural-biology', 'Structural biology'), t('molecular-modelling', 'Molecular modelling'), t('bioinformatics', 'Bioinformatics'),
  ] },
  { group: 'Finance & quantitative methods', items: [
    t('dcf', 'DCF', null, undefined, 'Discounted cash flow'), t('comparables', 'Comparables'), t('financial-modelling', 'Financial modelling', null, 'argo'), t('portfolio-optimisation', 'Portfolio optimisation'),
    t('monte-carlo', 'Monte Carlo'), t('milp', 'MILP', null, 'tierra', 'Mixed-integer linear programming'), t('financial-statement-analysis', 'Financial statement analysis'),
  ] },
];

/** The toolkit as published at /toolkit.json and copied into the GitHub profile README repository. */
export const toolkitExport = () => ({ source: 'https://jacksangster03.github.io/toolkit.json (site/src/data/toolkit.ts)', count: toolkit.reduce((n, g) => n + g.items.length, 0), groups: toolkit });
