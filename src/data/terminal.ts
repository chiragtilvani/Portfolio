/**
 * ──────────────────────────────────────────────────────────────
 * TERMINAL — commands for the interactive terminal in the About section.
 * The intro `script` auto-plays once; afterwards visitors can press a
 * number key (or click a shortcut chip) to run a command, or type it.
 * ──────────────────────────────────────────────────────────────
 */
export interface TerminalCommand {
  cmd: string
  output: string[]
  /** Single digit that runs this command instantly. */
  key?: string
  hidden?: boolean
}

export const terminalCommands: TerminalCommand[] = [
  { key: '1', cmd: 'whoami', output: ['Chirag Tilwani — Full-Stack Developer', 'Freelancer · building products for clients'] },
  {
    key: '2',
    cmd: 'status',
    output: [
      'Working as Full-Stack Developer @ Proplegit Global Pvt. Ltd.',
      'Taking freelance client projects — let’s talk.',
    ],
  },
  {
    key: '3',
    cmd: 'services',
    output: [
      '› Business websites & landing pages',
      '› E-commerce & online stores',
      '› CRMs & admin dashboards',
      '› Booking & appointment systems',
      '› Custom business tools & automation',
      '› API integrations & maintenance',
    ],
  },
  { key: '4', cmd: 'stack', output: ['Java  Python  JavaScript', 'React  Node.js  Express  Django', 'MongoDB  PostgreSQL  Supabase'] },
  { key: '5', cmd: 'projects', output: ['finance-tracker  techprice  university-management', '', 'Scroll to 03 — Selected Work to explore.'] },
  { key: '6', cmd: 'education', output: ['B.E. Computer Science & Technology', 'LJ University · CPI 8.00 / 10'] },
  { key: '7', cmd: 'location', output: ['Ahmedabad, Gujarat, India', '23.0225° N, 72.5714° E', 'Working with clients remotely'] },
  { key: '8', cmd: 'contact', output: ['Have a project? Use `08 — Contact` below, or type:', 'open github | open linkedin | open email'] },
  { key: '9', cmd: 'clear', output: [] },
  { key: '0', cmd: 'help', output: [] },
  { cmd: 'sudo hire chirag', output: ['ACCESS GRANTED ✓'], hidden: true },
]

/** Numbered shortcuts, in menu order (1–9, then 0). */
export const terminalShortcuts = terminalCommands.filter((c): c is TerminalCommand & { key: string } => !!c.key)

/** The `help` output: the numbered menu. */
export const helpLines = [
  'Press a number (or tap below) to run a command:',
  ...Array.from({ length: Math.ceil(terminalShortcuts.length / 2) }, (_, row) =>
    terminalShortcuts
      .slice(row * 2, row * 2 + 2)
      .map((c) => `[${c.key}] ${c.cmd}`.padEnd(16))
      .join('')
      .trimEnd(),
  ),
]

/** Commands auto-typed on first view. */
export const terminalScript = ['whoami', 'status', 'help']
