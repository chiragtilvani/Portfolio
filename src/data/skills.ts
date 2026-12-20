/**
 * ──────────────────────────────────────────────────────────────
 * SKILLS — rendered as an interactive constellation.
 * Add / remove entries freely. `level` is only used for node size (1-3).
 * ──────────────────────────────────────────────────────────────
 */
export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'Data & ML' | 'Tools'

export interface Skill {
  name: string
  category: SkillCategory
  /** one-line role of this technology for you */
  role: string
  /** 2–3 short bullet points shown on hover */
  points: string[]
  /** 1 = supporting, 2 = regular, 3 = core strength */
  level: 1 | 2 | 3
}

export const skillCategories: { id: SkillCategory; label: string; hue: string }[] = [
  { id: 'Frontend', label: 'Frontend', hue: '#4fc3ff' },
  { id: 'Backend', label: 'Backend', hue: '#8b7cf6' },
  { id: 'Database', label: 'Database', hue: '#34d399' },
  { id: 'Data & ML', label: 'Data & ML', hue: '#f59e0b' },
  { id: 'Tools', label: 'Tools', hue: '#f5f5f5' },
]

export const skills: Skill[] = [
  // ── Frontend
  { name: 'HTML', category: 'Frontend', role: 'Semantic structure', points: ['Accessible markup', 'SEO-friendly documents'], level: 2 },
  { name: 'CSS', category: 'Frontend', role: 'Layout & styling', points: ['Flexbox & Grid', 'Responsive layouts', 'Animations & transitions'], level: 2 },
  { name: 'JavaScript', category: 'Frontend', role: 'Language of the web', points: ['Modern ES syntax', 'Async / await & fetch', 'DOM & browser APIs'], level: 3 },
  { name: 'React', category: 'Frontend', role: 'Component UI', points: ['Hooks & composition', 'State management', 'Used in Finance Tracker & TechPrice'], level: 3 },
  { name: 'Tailwind CSS', category: 'Frontend', role: 'Utility styling', points: ['Rapid iteration', 'Consistent design tokens'], level: 2 },

  // ── Backend
  { name: 'Java', category: 'Backend', role: 'Object-oriented programming', points: ['Inheritance & polymorphism', 'Data structures in Java', 'Desktop apps with Swing'], level: 3 },
  { name: 'Node.js', category: 'Backend', role: 'JavaScript runtime', points: ['Server-side JavaScript', 'npm ecosystem'], level: 3 },
  { name: 'Express', category: 'Backend', role: 'Web server framework', points: ['Routing & middleware', 'REST endpoints'], level: 3 },
  { name: 'Python', category: 'Backend', role: 'Backend & data', points: ['ML-powered backends', 'Scripting & automation'], level: 3 },
  { name: 'Django', category: 'Backend', role: 'Python web framework', points: ['Views & URL routing', 'Admin & auth', 'MVT architecture'], level: 2 },
  { name: 'REST APIs', category: 'Backend', role: 'Service interfaces', points: ['Resource design', 'JSON over HTTP', 'Status codes & errors'], level: 3 },
  { name: 'JWT Auth', category: 'Backend', role: 'Authentication', points: ['Token-based login', 'Protected routes'], level: 2 },
  { name: 'Java Swing', category: 'Backend', role: 'Desktop UI toolkit', points: ['Event-driven GUIs', 'Layout managers'], level: 1 },

  // ── Database
  { name: 'SQL', category: 'Database', role: 'Query language', points: ['Joins & aggregation', 'Schema design'], level: 2 },
  { name: 'PostgreSQL', category: 'Database', role: 'Relational database', points: ['Constraints & transactions', 'Relational modelling'], level: 2 },
  { name: 'MongoDB', category: 'Database', role: 'Document database', points: ['Flexible schemas', 'CRUD at scale', 'Used across all 3 projects'], level: 3 },
  { name: 'NoSQL', category: 'Database', role: 'Non-relational data', points: ['Document modelling', 'Denormalisation trade-offs'], level: 2 },
  { name: 'Supabase', category: 'Database', role: 'Backend as a service', points: ['Hosted Postgres', 'Auth & APIs'], level: 1 },

  // ── Data & ML
  { name: 'Pandas', category: 'Data & ML', role: 'Data wrangling', points: ['Cleaning & transforming', 'Exploratory analysis'], level: 3 },
  { name: 'NumPy', category: 'Data & ML', role: 'Numerical computing', points: ['Vectorised operations', 'Array maths'], level: 2 },
  { name: 'Scikit-learn', category: 'Data & ML', role: 'Machine learning', points: ['Linear Regression', 'Model training & evaluation'], level: 2 },
  { name: 'EDA', category: 'Data & ML', role: 'Exploratory Data Analysis', points: ['Finding patterns in data', 'Feature understanding for ML'], level: 2 },

  // ── Tools
  { name: 'Git', category: 'Tools', role: 'Version control', points: ['Branching & merging', 'Commit history'], level: 3 },
  { name: 'GitHub', category: 'Tools', role: 'Collaboration', points: ['Repositories', 'Pull requests'], level: 3 },
  { name: 'VS Code', category: 'Tools', role: 'Editor', points: ['Debugging', 'Extensions'], level: 2 },
  { name: 'Visual Studio', category: 'Tools', role: 'IDE', points: ['Project management', 'Debugging tools'], level: 2 },
]

/** Compact list used in the hero marquee / terminal. */
export const coreStack = ['Java', 'Python', 'JavaScript', 'React', 'Node.js', 'Express', 'Django', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Scikit-learn']
