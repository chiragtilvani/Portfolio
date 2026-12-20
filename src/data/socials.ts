/**
 * ──────────────────────────────────────────────────────────────
 * SOCIAL LINKS — single source of truth for every link on the site.
 * ──────────────────────────────────────────────────────────────
 */
export interface SocialLink {
  id: 'github' | 'linkedin' | 'email'
  label: string
  /** What's shown next to the label (handle / address) */
  handle: string
  href: string
}

export const socials: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@chiragtilvani',
    href: 'https://github.com/chiragtilvani',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '/in/chirag-tilwani',
    href: 'https://www.linkedin.com/in/chirag-tilwani-994981317',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'chiragtilwani06@gmail.com',
    href: 'mailto:chiragtilwani06@gmail.com',
  },
]

export const socialById = Object.fromEntries(socials.map((s) => [s.id, s])) as Record<SocialLink['id'], SocialLink>
