/**
 * ──────────────────────────────────────────────────────────────
 * PROJECTS — Selected work (from CV).
 * `visual` selects which generated UI illustration is rendered (see components/projects/visuals).
 * Leave `live` empty to hide the "Live demo" button.
 * ──────────────────────────────────────────────────────────────
 */
export type ProjectVisual = 'finance' | 'marketplace' | 'prediction' | 'campus' | 'kanban' | 'library'

export interface Project {
  id: string
  index: string
  title: string
  category: string
  year: string
  description: string
  technologies: string[]
  features: string[]
  visual: ProjectVisual
  /** accent used for glows / gradients of this project */
  accent: string
  caseStudy: {
    problem: string
    approach: string
    technology: string
    challenge: string
    result: string
  }
  github: string
  live: string
}

export const projects: Project[] = [
  {
    id: 'finance-tracker',
    index: '01',
    title: 'Finance Tracker',
    category: 'Full-Stack Web App',
    year: '2025',
    description:
      'A full-stack web app to add, update, delete and view income and expense records, with JWT-based login and one-click export to Excel.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API', 'JWT'],
    features: ['JWT authentication', 'Income & expense CRUD', 'Excel export', 'REST API', 'Responsive interface'],
    visual: 'finance',
    accent: '#4fc3ff',
    caseStudy: {
      problem:
        'Keeping track of income and expenses across notes and spreadsheets is tedious, and the data is hard to review or share when you need a report.',
      approach:
        'Built a secure personal ledger: each user signs in, records income and expenses, and manages them with full create, read, update and delete operations. Data can be exported to Excel for reporting and analysis.',
      technology:
        'React frontend talking to a REST API built with Node.js and Express. MongoDB stores users and transactions, and JSON Web Tokens protect every private route.',
      challenge:
        'Making sure each user only ever sees and edits their own records. Solved with JWT-based login and middleware that scopes every query to the authenticated user.',
      result:
        'A deployed, working app where users can log in, manage their finances and export their data to Excel in one click.',
    },
    github: 'https://github.com/chiragtilvani/finance-tracker-',
    live: 'https://finance-tracker-three-kappa.vercel.app/',
  },
  {
    id: 'techprice',
    index: '02',
    title: 'TechPrice',
    category: 'ML Price Prediction Platform',
    year: '2025',
    description:
      'A full-stack web app with a React frontend and Python backend that uses machine learning to predict device prices from their technical specifications.',
    technologies: ['React', 'Python', 'Scikit-learn', 'Pandas', 'NumPy', 'MongoDB', 'REST API'],
    features: ['Price prediction', 'Spec-based input', 'Linear Regression model', 'REST API', 'React interface'],
    visual: 'prediction',
    accent: '#34d399',
    caseStudy: {
      problem:
        'Device prices depend on many specs at once (processor, RAM, storage, display and more). Buyers lack a quick, data-backed estimate of what a configuration should cost.',
      approach:
        'Prepared and cleaned a dataset of devices and their specifications, trained a Linear Regression model on it, and exposed predictions through a Python REST API consumed by a React frontend.',
      technology:
        'Pandas and NumPy for data preparation, Scikit-learn for the Linear Regression model, a Python backend serving predictions over a REST API, MongoDB for storage and React for the UI. Versioned with Git.',
      challenge:
        'Turning raw, inconsistent spec data into clean numeric features the model can learn from, without over-fitting a modest dataset.',
      result:
        'An end-to-end ML product: enter a device configuration and get an instant predicted price.',
    },
    github: 'https://github.com/chiragtilvani/configly',
    live: '',
  },
  {
    id: 'university-management',
    index: '03',
    title: 'University Management',
    category: 'University Management System',
    year: '2025',
    description:
      'A complete university management platform that lets admins efficiently manage students, teachers, courses and attendance records.',
    technologies: ['Django', 'Python', 'MongoDB', 'REST API', 'Pandas', 'NumPy'],
    features: ['Student management', 'Teacher management', 'Courses', 'Attendance records', 'Admin dashboard'],
    visual: 'campus',
    accent: '#f59e0b',
    caseStudy: {
      problem:
        'University data (students, teachers, courses and attendance) is often spread across spreadsheets and registers, making it slow to manage and easy to get wrong.',
      approach:
        'Centralised all core entities in one platform with an admin interface to create, update and track every record from a single place.',
      technology:
        'Django on the backend with REST APIs, MongoDB as the database for efficient CRUD operations, and Pandas / NumPy for working with records data.',
      challenge:
        'Modelling students, teachers, courses and attendance so they stay linked and consistent while remaining scalable as records grow.',
      result:
        'One source of truth for campus data, with efficient CRUD operations across students, teachers, courses and attendance.',
    },
    github: 'https://github.com/chiragtilvani/university-management',
    live: '',
  },
]
