// Technical toolkit for the homepage: grouped, with brand logos from simple-icons (src/data/simple-icons.json,
// key = icon slug; null = text only). Each entry can point at a project that used it as evidence.
export type Tool = { label: string; icon: string | null; project?: string };
export const toolkit: { group: string; items: Tool[] }[] = [
  { group: 'Machine learning & AI', items: [
    { label: 'PyTorch', icon: 'pytorch', project: 'memory-lab' }, { label: 'scikit-learn', icon: 'scikitlearn', project: 'evident' }, { label: 'Hugging Face', icon: 'huggingface', project: 'evident' },
    { label: 'DeepChem', icon: null, project: 'tox21' }, { label: 'Ollama', icon: 'ollama', project: 'evident' }, { label: 'RAG', icon: null, project: 'seil' }, { label: 'FAISS', icon: null, project: 'rag-agent' }, { label: 'MediaPipe', icon: null, project: 'repmint' },
  ] },
  { group: 'Programming & data', items: [
    { label: 'Python', icon: 'python', project: 'memory-lab' }, { label: 'TypeScript', icon: 'typescript', project: 'argo' }, { label: 'R', icon: 'r', project: 'eeg' }, { label: 'SQL', icon: null, project: 'fincore' },
    { label: 'NumPy', icon: 'numpy', project: 'casmi' }, { label: 'pandas', icon: 'pandas', project: 'evident' }, { label: 'PySpark', icon: 'apachespark' }, { label: 'PostgreSQL', icon: 'postgresql', project: 'argo' }, { label: 'DuckDB', icon: 'duckdb', project: 'briefly' },
  ] },
  { group: 'Software engineering', items: [
    { label: 'React', icon: 'react', project: 'seil' }, { label: 'Next.js', icon: 'nextdotjs', project: 'argo' }, { label: 'FastAPI', icon: 'fastapi', project: 'briefly' }, { label: 'Supabase', icon: 'supabase', project: 'sentinel' },
    { label: 'Docker', icon: 'docker' }, { label: 'Git', icon: 'git' }, { label: 'pytest', icon: 'pytest', project: 'fincore' }, { label: 'GitHub Actions', icon: 'githubactions' },
  ] },
  { group: 'Scientific computing', items: [
    { label: 'RDKit', icon: null, project: 'smiles-iupac' }, { label: 'MNE', icon: null, project: 'eeg' }, { label: 'SciPy', icon: 'scipy', project: 'casmi' }, { label: 'PyMOL', icon: null }, { label: 'enzyme kinetics', icon: null }, { label: 'structural biology', icon: null },
  ] },
  { group: 'Finance & quantitative methods', items: [
    { label: 'DCF', icon: null }, { label: 'comparables', icon: null }, { label: 'financial modelling', icon: null, project: 'argo' }, { label: 'portfolio optimisation', icon: null }, { label: 'Monte Carlo', icon: null }, { label: 'MILP', icon: null, project: 'tierra' },
  ] },
];
