import { useEffect, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const SERVICES = ['Websites', 'E-commerce', 'CRMs', 'Dashboards', 'Booking systems', 'Custom tools']

/** Status line shown under the services, advancing with the progress. */
const STEPS: [number, string][] = [
  [0, 'Loading projects…'],
  [40, 'Preparing services…'],
  [80, 'Ready to build your idea'],
]

interface LoaderProps {
  onDone: () => void
}

/**
 * Short premium loading sequence (~1.8s). Counts to 100 while the 3D scene
 * warms up behind it, introducing the freelance offer, then slides away.
 */
export function Loader({ onDone }: LoaderProps) {
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (reduced) {
      setProgress(100)
      const t = setTimeout(() => {
        setExiting(true)
        onDone()
      }, 150)
      return () => clearTimeout(t)
    }
    const start = performance.now()
    const duration = 1600
    let raf = 0
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      setProgress(100)
      setExiting(true)
      onDone()
    }
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // ease-out so it rushes early and settles at the end
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(finish, 180)
    }
    raf = requestAnimationFrame(tick)
    // Hard ceiling: never hold the page hostage if rAF is throttled.
    const guard = setTimeout(finish, 3200)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(guard)
    }
  }, [onDone, reduced])

  const step = [...STEPS].reverse().find(([at]) => progress >= at)?.[1] ?? STEPS[0][1]

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg"
          exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          aria-live="polite"
          aria-label="Loading"
        >
          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.span
              className="font-mono text-[11px] tracking-[0.3em] text-muted"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {profile.shortName}
            </motion.span>
            <motion.span
              className="mt-3 text-[clamp(1.6rem,4vw,2.6rem)] font-medium leading-tight tracking-[-0.03em] text-fg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Full-Stack Developer <span className="text-gradient">&amp; Freelancer</span>
            </motion.span>

            <span
              className="loader-in mt-5 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/[0.06] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-fg/80"
              style={{ '--d': '0.15s' } as CSSProperties}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              {profile.availability}
            </span>

            <ul className="mt-7 flex max-w-md flex-wrap justify-center gap-2" aria-label="Services">
              {SERVICES.map((s, i) => (
                <li
                  key={s}
                  className="loader-in rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-muted sm:text-[13px]"
                  style={{ '--d': `${0.2 + i * 0.05}s` } as CSSProperties}
                >
                  {s}
                </li>
              ))}
            </ul>

            <span key={step} className="loader-in mt-7 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-2">
              {step}
            </span>
          </div>

          <div className="absolute bottom-10 left-5 right-5 flex items-end justify-between sm:left-10 sm:right-10 md:bottom-12">
            <span className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-2">
              <span>Ahmedabad, IN · Clients worldwide</span>
              <span className="hidden sm:inline">{profile.coordinates}</span>
            </span>
            <span className="font-mono text-[clamp(2.4rem,8vw,5rem)] leading-none tracking-[-0.04em] text-fg tabular-nums">
              {progress}
              <span className="text-muted-2">%</span>
            </span>
          </div>
          <div className="absolute bottom-0 left-0 h-px w-full bg-white/10">
            <div className="h-full bg-accent transition-[width] duration-100 ease-linear" style={{ width: `${progress}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
