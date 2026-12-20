/**
 * ──────────────────────────────────────────────────────────────
 * STATS — shown in the "Built in public" section.
 * Real figures from the CV and the public GitHub profile (Dec 2026).
 * ──────────────────────────────────────────────────────────────
 */
export interface Stat {
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { value: 3, suffix: '', label: 'Featured projects' },
  { value: 6, suffix: '', label: 'Public repositories' },
  { value: 25, suffix: '+', label: 'Technologies' },
  { value: 8, suffix: '.00', label: 'CPI / 10' },
]

export const STATS_ARE_PLACEHOLDER = false
