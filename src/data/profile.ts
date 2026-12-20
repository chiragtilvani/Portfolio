/**
 * ──────────────────────────────────────────────────────────────
 * PROFILE / IDENTITY
 * Edit this file to change the hero copy, titles and location.
 * ──────────────────────────────────────────────────────────────
 */
export const profile = {
  name: 'Chirag Tilwani',
  shortName: 'Chirag Tilwani',
  firstName: 'Chirag',
  title: 'Full-Stack Developer · Freelancer',
  secondaryTitle: 'B.E. Computer Science & Technology | Full-Stack Developer | Machine Learning',
  location: 'Ahmedabad, Gujarat, India',
  coordinates: '23.0225° N, 72.5714° E',
  timezone: 'IST (UTC+5:30)',
  availability: 'Available for freelance projects',
  handle: 'chirag@developer',

  hero: {
    headline: 'I build digital experiences that feel alive.',
    altHeadline: 'Code. Design. Experience.',
    subcopy:
      "I'm Chirag Tilwani — a Full-Stack Developer at Proplegit and a freelancer. I help businesses grow online with websites, e-commerce stores, CRMs, admin dashboards, booking systems and custom business tools, built to launch fast and scale with you.",
    primaryCta: 'Explore My Work',
    secondaryCta: "Let's Connect",
    scrollHint: 'Scroll to explore',
  },

  about: {
    heading: 'More than just code.',
    paragraphs: [
      "I'm a Full-Stack Developer at Proplegit Global Pvt. Ltd. in Ahmedabad, and I take on freelance projects for clients. I turn ideas into practical, full-stack products — from secure REST APIs and databases to clean React interfaces.",
      "I've built a finance tracker with JWT login and Excel export, an ML-powered device price predictor using Linear Regression, and a university management platform. I work across Java, Python and JavaScript, and I'm also completing my B.E. in Computer Science & Technology at LJ University (CPI 8.00).",
    ],
    facts: [
      { label: 'Based in', value: 'Ahmedabad, IN' },
      { label: 'Working at', value: 'Proplegit · Full-Stack' },
      { label: 'Freelance', value: 'Open for client projects' },
      { label: 'Studying', value: 'B.E. CST · LJ University' },
    ],
  },

  /** Short positioning line used in the footer and meta. */
  tagline: 'Engineering meets experience.',
  footerLine: 'Designed & built with curiosity.',

  /** [REPLACE_WITH_REAL_DATA] Path to a resume PDF placed in /public (or an external URL). */
  resumeUrl: '#',
} as const
