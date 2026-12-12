import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { cn } from '../../utils/cn'
import Reveal from '../../components/ui/Reveal'
import SubHeading from './SubHeading'

// Key features, grouped by user role, shown one tab at a time.
export default function FeatureTabs({ features }) {
  const [activeId, setActiveId] = useState(features[0].id)
  const active = features.find((f) => f.id === activeId)

  return (
    <div>
      <SubHeading title="Key Features" description="Three user roles, plus AI features that work across the app." />

      <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-3xl border border-line bg-surface">
        <div role="tablist" aria-label="Features by role" className="flex gap-1 overflow-x-auto border-b border-line p-2">
          {features.map(({ id, label, icon: Icon }) => {
            const selected = id === activeId
            return (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                onClick={() => setActiveId(id)}
                className={cn(
                  'relative flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                  selected ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="feature-tab-pill"
                    className="absolute inset-0 rounded-xl bg-accent/10 ring-1 ring-accent/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={16} aria-hidden="true" className={cn('relative', selected && 'text-highlight')} />
                <span className="relative">{label}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active.id}
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid gap-x-8 gap-y-4 p-6 sm:p-8 md:grid-cols-2"
          >
            {active.items.map((item) => (
              <li key={item} className="flex gap-3 text-fg">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-accent-fg">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </Reveal>
    </div>
  )
}
