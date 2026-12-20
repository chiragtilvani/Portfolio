/**
 * ──────────────────────────────────────────────────────────────
 * GITHUB — real public repositories and language share for
 * github.com/chiragtilvani (snapshot taken Dec 2026 from the GitHub API).
 * ──────────────────────────────────────────────────────────────
 */
export interface Repo {
  name: string
  description: string
  language: string
  languageColor: string
  stars: number
  forks: number
  updated: string
  url: string
}

export const GITHUB_USER = 'chiragtilvani'

export const repos: Repo[] = [
  {
    name: 'finance-tracker-',
    description: 'Full-stack finance tracker with JWT login, income/expense CRUD and Excel export.',
    language: 'JavaScript',
    languageColor: '#f1e05a',
    stars: 1,
    forks: 0,
    updated: 'Dec 2025',
    url: 'https://github.com/chiragtilvani/finance-tracker-',
  },
  {
    name: 'configly',
    description: 'TechPrice: React + Python app predicting device prices with Linear Regression.',
    language: 'JavaScript',
    languageColor: '#f1e05a',
    stars: 1,
    forks: 0,
    updated: 'Nov 2025',
    url: 'https://github.com/chiragtilvani/configly',
  },
  {
    name: 'university-management',
    description: 'Django + MongoDB platform to manage students, teachers, courses and attendance.',
    language: 'Python',
    languageColor: '#3572A5',
    stars: 0,
    forks: 0,
    updated: 'Sep 2025',
    url: 'https://github.com/chiragtilvani/university-management',
  },
  {
    name: 'Portfolio',
    description: 'This portfolio: React, TypeScript, Three.js and Motion.',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 0,
    forks: 0,
    updated: 'Oct 2026',
    url: 'https://github.com/chiragtilvani/Portfolio',
  },
  {
    name: 'User-Management-API-DotNet',
    description: 'User management REST API built with C# and .NET.',
    language: 'C#',
    languageColor: '#178600',
    stars: 0,
    forks: 0,
    updated: 'Mar 2026',
    url: 'https://github.com/chiragtilvani/User-Management-API-DotNet',
  },
  {
    name: 'grocery_app',
    description: 'Grocery shopping web app built with JavaScript.',
    language: 'JavaScript',
    languageColor: '#f1e05a',
    stars: 0,
    forks: 0,
    updated: 'Aug 2025',
    url: 'https://github.com/chiragtilvani/grocery_app',
  },
]

/** Share of code by bytes across all public repositories. */
export const languageShare: { name: string; percent: number; color: string }[] = [
  { name: 'JavaScript', percent: 37, color: '#f1e05a' },
  { name: 'TypeScript', percent: 30, color: '#3178c6' },
  { name: 'HTML', percent: 22, color: '#e34c26' },
  { name: 'Python', percent: 8, color: '#3572A5' },
  { name: 'Other', percent: 3, color: '#8a8a8a' },
]
