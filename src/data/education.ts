/**
 * ──────────────────────────────────────────────────────────────
 * EDUCATION (from CV)
 * `coursework` lists courses / certifications completed.
 * ──────────────────────────────────────────────────────────────
 */
export interface Education {
  degree: string
  field: string
  institution: string
  location: string
  start: number
  end: number
  highlights: string[]
  coursework: { name: string; code: string }[]
}

export const education: Education = {
  degree: 'Bachelor of Engineering',
  field: 'Computer Science & Technology',
  institution: 'LJ University',
  location: 'Ahmedabad, Gujarat, India',
  start: 2023,
  end: 2027,
  highlights: [
    'CPI: 8.00 / 10.00',
    'Focus on full-stack development, databases and machine learning',
    'Hands-on projects built alongside coursework',
  ],
  coursework: [
    { name: 'Exploratory Data Analysis for Machine Learning', code: 'EDA' },
    { name: 'Inheritance and Data Structures in Java', code: 'JAVA' },
  ],
}
