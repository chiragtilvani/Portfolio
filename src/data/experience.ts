/**
 * ──────────────────────────────────────────────────────────────
 * EXPERIENCE — rendered as a scroll-linked timeline.
 * Current role first.
 * ──────────────────────────────────────────────────────────────
 */
export interface Experience {
  id: string
  period: string
  role: string
  company: string
  location: string
  description: string
  technologies: string[]
  type: 'internship' | 'independent' | 'freelance' | 'full-time'
}

export const experience: Experience[] = [
  {
    id: 'proplegit-2026',
    period: '2026 — Present',
    role: 'Full-Stack Developer',
    company: 'Proplegit Global Pvt. Ltd.',
    location: 'Ahmedabad, India',
    description:
      'Building and maintaining production web applications end to end: frontend interfaces, backend workflows and APIs, following real-world software development practices.',
    technologies: ['Angular', 'TypeScript', 'JavaScript', 'REST APIs', 'Node.js'],
    type: 'full-time',
  },
  {
    id: 'freelance-2024',
    period: '2024 — Present',
    role: 'Freelance Full-Stack Developer',
    company: 'Client & personal projects',
    location: 'Remote',
    description:
      'Designing and shipping full-stack products end to end for clients and myself — including a finance tracker with JWT auth and Excel export, an ML-powered price prediction platform, and a university management system.',
    technologies: ['React', 'Node.js', 'Express', 'Python', 'Django', 'MongoDB', 'Scikit-learn'],
    type: 'freelance',
  },
]
