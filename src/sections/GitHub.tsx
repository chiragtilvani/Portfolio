import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { GitFork, Star, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '@/components/ui/BrandIcons'
import { GITHUB_USER, languageShare, repos } from '@/data/github'
import { stats } from '@/data/stats'
import { socialById } from '@/data/socials'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerItem } from '@/lib/motion'
import { TechLabel } from '@/components/ui/Decor'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setN(value)
      return
    }
    const start = performance.now()
    const dur = 1400
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur)
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, reduced])
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  )
}

export function GitHub() {
  return (
    <section id="github" className="section-pad relative" aria-labelledby="github-heading">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="06"
            label="Built in public"
            title={<span id="github-heading">Code is where the ideas become real.</span>}
            className="mb-0 lg:max-w-3xl"
          />
          <Reveal delay={0.2}>
            <a
              href={socialById.github.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="group inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm text-fg transition-colors hover:border-white/30"
            >
              <GithubIcon size={16} />
              {socialById.github.handle}
              <ArrowUpRight size={14} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        {/* stats */}
        <Stagger className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] md:grid-cols-4" stagger={0.08}>
          {stats.map((s) => (
            <motion.div key={s.label} variants={staggerItem} className="bg-bg px-6 py-7 sm:px-8 sm:py-9">
              <div className="text-4xl font-medium tracking-[-0.04em] text-fg sm:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </div>
              <div className="label mt-3">{s.label}</div>
            </motion.div>
          ))}
        </Stagger>

        {/* languages */}
        <Reveal className="mt-6" y={28}>
          <div className="glass rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="label">Languages across public repos</span>
              <TechLabel>By code size · GitHub</TechLabel>
            </div>
            <div className="mt-5 flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
              {languageShare.map((l) => (
                <motion.span
                  key={l.name}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ background: l.color }}
                  className="h-full"
                />
              ))}
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {languageShare.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2.5 text-fg/85">
                    <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                    {l.name}
                  </span>
                  <span className="font-mono text-[12px] text-muted">{l.percent}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* repos */}
        <Stagger className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {repos.map((r) => (
            <motion.a
              key={r.name}
              variants={staggerItem}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="group flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.015] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.035]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="min-w-0 [overflow-wrap:anywhere] font-mono text-[13px] text-fg">
                  <span className="text-muted">{GITHUB_USER}/</span>
                  {r.name}
                </span>
                <ArrowUpRight size={15} className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.description}</p>
              <div className="mt-auto flex items-center gap-4 pt-5 font-mono text-[11px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: r.languageColor }} />
                  {r.language}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={11} /> {r.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={11} /> {r.forks}
                </span>
                <span className="ml-auto hidden whitespace-nowrap text-muted-2 sm:inline">{r.updated}</span>
              </div>
            </motion.a>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
