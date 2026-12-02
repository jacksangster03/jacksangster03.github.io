// Spanish text for the profile, education, experience, skills, languages, competitions, toolkit and activity.
// Arrays follow the English order in src/data/ one to one; numbers, dates and links stay in src/data/.
import type { ProfileText, ActivityText } from '../content';

export const profileEs: ProfileText = {
  intro: 'Graduado en Bioquímica por Imperial College London y ahora estudiante de Computer Science & Business Technology en IE University, en Madrid. Desarrollo sistemas de apoyo a la decisión para la ciencia, la salud y las finanzas, sobre todo en hackatones, retos de empresa y proyectos de investigación.',
  education: [
    { note: 'Segundo año del doble máster. Programación, gestión de datos, sistemas operativos, ingeniería del software, computación en la nube y ciberseguridad; después, especialización en IA.', where: 'Madrid' },
    { note: 'Finalizado en julio de 2026. Argo, RepMint y SEIL se desarrollaron durante el programa; primer puesto en el Citi Corporate Banking Game y en la simulación empresarial final (capstone).', where: 'Madrid' },
    { degree: 'BSc Biochemistry (grado en Bioquímica)', note: 'Calificación final: Upper Second Class. Biología estructural, crio-ME, RMN y bioinformática. Proyecto de fin de grado: caracterización de la variante Q328R de la CHKB.', where: 'Londres' },
  ],
  experience: [
    { role: 'Responsable de Relaciones Corporativas y Formación', where: 'Londres', points: ['Dirigí la captación de patrocinios, gestioné el presupuesto de la sociedad y organicé conferencias con ponentes invitados.', 'El número de socios superó los 1.000 estudiantes en dos años.'] },
    { role: 'Analista de Equity Research', where: 'Londres', points: ['Elaboré modelos de descuento de dividendos (DDM) y de descuento de flujos de caja (DCF), con análisis de riesgos y de competidores, para Alexandria Real Estate y Equinix.', 'Presenté recomendaciones de inversión a miembros sénior y llegué a la ronda final.'] },
    { role: 'Asociado de proyecto de consultoría', where: 'Londres', points: ['Estudio de mercado de un probador virtual con IA: efecto en las devoluciones por talla y en la huella de carbono.', 'Modelo de negocio, estrategia de marketing, análisis de competidores y contacto con inversores.'] },
    { role: 'Analista de inversiones en prácticas', where: 'Londres', points: ['Análisis por descuento de flujos de caja (DCF) y por compañías comparables de Shopify y Citigroup.', 'Informes de análisis bursátil publicados en la plataforma para inversores de Stockhub.'] },
    { role: 'Voluntario de conservación de tortugas marinas', where: 'Kyparissia, Grecia', points: ['Protegimos 6.000 nidos a lo largo de 12 km de costa y recopilamos datos de anidación.', 'Recaudé 18.000 €; el número de crías aumentó más de un 50 % al año siguiente.'] },
  ],
  skills: [
    { name: 'Aprendizaje automático', items: ['PyTorch', 'scikit-learn', 'DeepChem'], evidence: 'AI Memory Lab, Argo, Tox21, SMILES ↔ IUPAC, decodificación de EEG' },
    { name: 'Programación', items: ['Python', 'TypeScript', 'SQL', 'R', 'Swift'], evidence: 'La mayoría de los proyectos; R, de las asignaturas del Imperial' },
    { name: 'Computación científica', items: ['RDKit', 'MNE', 'NumPy / pandas', 'PyMOL y herramientas de crio-ME y RMN'], evidence: 'Decodificación de EEG, CASMI, SMILES ↔ IUPAC, proyecto de fin de grado en el Imperial' },
    { name: 'Ingeniería del software', items: ['Next.js / React', 'FastAPI', 'Supabase / Postgres', 'DuckDB', 'Docker', 'pytest'], evidence: 'RepMint, Argo, Signal, Today, AgentPay' },
    { name: 'Ingeniería de IA', items: ['RAG y recuperación de información', 'Enrutamiento y salvaguardas de LLM', 'Estimación de pose con MediaPipe', 'Inferencia local (Ollama)'], evidence: 'SEIL, Argo, RepMint, INSULAR' },
    { name: 'Finanzas', items: ['DCF / DDM', 'Análisis de comparables', 'Optimización de carteras', 'Monte Carlo'], evidence: "Queen's Tower, Stockhub, Briefly, modelo FIFA" },
  ],
  languages: ['Inglés (nativo)', 'Español (nativo)', 'Alemán (intermedio)', 'Ruso (básico)', 'Francés (básico)'],
  competitions: [
    { result: '1.º', detail: 'Más de 240 estudiantes · Argo', team: 'Equipo de 5' },
    { result: '1.º', detail: 'Más de 240 estudiantes · RepMint', team: 'Proyecto de equipo' },
    { result: '1.º', detail: 'IE Business School', team: 'Equipo' },
    { result: '1.º', detail: 'Simulación empresarial transversal' },
    { result: '2.º', detail: '24 equipos · SEIL', team: 'Equipo' },
    { result: '2.º', detail: 'Más de 300 participantes · Sentinel', team: 'Equipo' },
    { result: 'Finalista', detail: 'Pathout', team: 'Equipo' },
    { result: 'Finalista', detail: 'Entre los 9 mejores de 32 equipos · Arcadia', team: 'Equipo' },
    { result: 'Finalista', detail: 'MatchKey', team: 'Equipo' },
  ],
  toolkit: {
    groups: ['Aprendizaje automático e IA', 'Estadística y evaluación de modelos', 'Programación y análisis de datos', 'Inteligencia de negocio y visualización de datos', 'Bases de datos e ingeniería de datos', 'Ingeniería del software', 'Sistemas y computación en la nube', 'Computación científica y bioinformática', 'Finanzas y métodos cuantitativos'],
    // Keyed by tool id (src/data/toolkit.ts); tools not listed keep their English name (products, libraries, languages).
    labels: {
      nlp: 'PLN (NLP)', 'llm-evaluation': 'Evaluación de LLM', 'deep-learning': 'Aprendizaje profundo',
      'statistical-modelling': 'Modelización estadística', 'cross-validation': 'Validación cruzada', 'hypothesis-testing': 'Contraste de hipótesis', 'model-evaluation': 'Evaluación de modelos', 'experimental-design': 'Diseño experimental', regression: 'Regresión',
      'data-modelling': 'Modelado de datos', 'rest-apis': 'API REST', concurrency: 'Concurrencia', 'socket-programming': 'Programación con sockets',
      'enzyme-kinetics': 'Cinética enzimática', 'structural-biology': 'Biología estructural', 'molecular-modelling': 'Modelización molecular', bioinformatics: 'Bioinformática',
      comparables: 'Valoración por comparables', 'financial-modelling': 'Modelización financiera', 'portfolio-optimisation': 'Optimización de carteras', 'financial-statement-analysis': 'Análisis de estados financieros',
    },
    // Spanish expansions for every tool that has one in English.
    expand: {
      rag: 'Generación aumentada por recuperación', nlp: 'Procesamiento del lenguaje natural', etl: 'Extracción, transformación y carga', olap: 'Procesamiento analítico en línea',
      'ci-cd': 'Integración y entrega continuas', dcf: 'Descuento de flujos de caja', milp: 'Programación lineal entera mixta',
    },
  },
};

/** Expansions shown as tooltips (<abbr title>) on abbreviated case-study metric values. Toolkit expansions live in toolkit.expand. */
export const abbrEs: Record<string, string> = {
  DCF: 'Descuento de flujos de caja',
  MILP: 'Programación lineal entera mixta',
  RAG: 'Generación aumentada por recuperación',
};

export const activityEs: Record<string, ActivityText> = {
  'talky-anthropic-hackathon-2026': { title: 'Claude Code Hackathon: Close the Books', result: 'Participante · equipo de 5', text: 'Reto de un día organizado por Talky y la comunidad de Claude, con el apoyo de Anthropic, en La Nave (Madrid): conciliar los movimientos bancarios con las facturas pendientes de un grupo industrial sintético y codificar las excepciones.' },
  'gsk-gateway-2026': { title: 'GSK × IE Biopharma & AI Gateway', result: 'Proyecto de equipo', dateNote: 'fechas por confirmar', text: 'Programa Gateway de once sesiones con la industria durante el Master in Management: un proyecto de equipo para agilizar el cumplimiento normativo en la investigación clínica global.' },
  'repsol-gateway-2027': { title: 'Energy Transformation & Circularity Gateway con Repsol', result: 'En curso', dateNote: 'fechas por confirmar', text: 'Proyecto con la industria dentro del Master in Computer Science & Business Technology, en colaboración con Repsol. Ya ha comenzado; los resultados llegarán más adelante.' },
  'kearney-datathon-2026': { title: 'Kearney × IE Sustainability Datathon', result: 'En curso', text: 'Equipo Tierra: modelo de transición a cero emisiones para los 2.210 autobuses de la EMT de Madrid, elaborado solo con datos públicos. Cada línea y cada cochera, año a año hasta 2035.' },
  'boehringer-hackathon-2026': { title: 'Boehringer Ingelheim Hackathon', result: 'Reto 1', text: 'Signal: apoyo a la decisión clínica que reevalúa cada nuevo resultado analítico frente a todo el historial del paciente, con reglas basadas en guías clínicas y aprobación con un clic.' },
  'tech-venture-bootcamp-2026': { title: 'IE Tech Venture Bootcamp', result: 'Finalista', text: 'Pathout: rutas de evacuación inteligentes para edificios. Desarrollé el panel de mando: reproducción de incidentes, ocupación de las escaleras y cambios de plan.' },
  'demo-day-repmint-2026': { title: 'IE AI Module Demo Day', result: '1.er puesto · más de 240 estudiantes', text: 'RepMint: un entrenador con cámara e IA que cuenta repeticiones y puntúa la técnica en el navegador. Después del Demo Day lo amplié con un entrenador en Telegram.' },
  'amazon-challenge-argo-2026': { title: 'IE × Amazon Shipping Industry Challenge', result: '1.er puesto · más de 240 estudiantes', text: 'Argo: un deal desk con IA para el equipo de grandes cuentas de Amazon Shipping. Precios deterministas con límites financieros y un modelo de probabilidad de cierre basado en 360 operaciones anteriores.' },
  'astrazeneca-til-2026': { title: 'AstraZeneca × IE Tech Impact Lab', result: 'Subcampeones · 24 equipos', text: 'SEIL: intercambio científico con control de cumplimiento normativo para el equipo de oncología de AstraZeneca España. Presentado a la dirección de AstraZeneca España.', photoAlt: 'El equipo en el escenario de IE University recibiendo los diplomas de subcampeón del reto AstraZeneca Tech Impact Lab' },
  'citi-banking-game-2026': { title: 'Citi Corporate Banking Game', result: '1.er puesto · equipo', dateNote: 'mes por confirmar', text: 'Simulación de préstamos corporativos y cartera de clientes en IE Business School. Resultado de equipo.' },
  'mim-capstone-2026': { title: 'IE MiM Capstone Simulation', result: '1.er puesto', dateNote: 'mes por confirmar', text: 'Simulación transversal de gestión empresarial con la que se cierra el Master in Management.' },
  'gdg-techroulette-2026': { title: 'Google Developer Group TechRoulette', result: 'Finalista · entre los 9 mejores de 32 equipos', text: 'Arcadia: una plataforma de una sociedad secreta con acceso mediante acertijos, creada en dos semanas para el hackatón de GDG en IE.', photoAlt: 'Equipo de cinco personas en la final de GDG TechRoulette en IE University' },
  'pld-space-mxt-2026': { title: 'Programa MXT: visita a PLD Space', dateNote: 'mes por confirmar', text: 'Programa Management Xponential Technology de IE sobre el pensamiento 10X, con una visita a PLD Space, la empresa española de lanzadores reutilizables.', photoAlt: 'La promoción de MXT en la escalinata de la sede de PLD Space' },
  'cursor-hackathon-sentinel-2026': { title: 'IE Cursor AI Hackathon', result: '2.º puesto · más de 300 participantes', text: 'Sentinel: navegación en situaciones de crisis para civiles en zonas de conflicto, desarrollada en 24 horas con datos en tiempo real de ACLED, OpenSky y el USGS.', photoAlt: 'El equipo de Sentinel en el escenario de IE University con «2nd Place Sentinel» en la pantalla' },
  'accenture-genai-mavericks-2025': { title: 'Accenture GenAI Mavericks', result: 'Finalista', text: 'MatchKey: emparejamiento de candidatos con IA, con un copiloto para RR. HH. y un backend multiagente.' },
};
