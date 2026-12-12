import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, CircleAlert, Compass, GraduationCap, Wrench } from 'lucide-react'
import { cn } from '../../utils/cn'
import Reveal from '../../components/ui/Reveal'
import SubHeading from './SubHeading'

const steps = [
  { key: 'challenge', label: 'Challenge', icon: CircleAlert },
  { key: 'approach', label: 'Approach', icon: Compass },
  { key: 'solution', label: 'Solution', icon: Wrench },
  { key: 'learning', label: 'Learning', icon: GraduationCap },
]

// Case-study accordion: Challenge → Approach → Solution → Learning.
export default function Challenges({ challenges }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div>
      <SubHeading
        title="Challenges & Lessons Learned"
        description="Real problems I ran into while building the project, and what they taught me."
      />

      <ol className="mt-8 space-y-3">
        {challenges.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <li key={item.title}>
              <Reveal delay={0.04 * i}>
                <div
                  className={cn(
                    'overflow-hidden rounded-2xl border bg-surface transition-colors duration-300',
                    isOpen ? 'border-highlight/50' : 'border-line',
                  )}
                >
                  <h4>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`challenge-${i}`}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="font-mono text-sm text-highlight">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1 font-sans text-base font-semibold text-fg sm:text-lg">{item.title}</span>
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className={cn('shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180 text-highlight')}
                      />
                    </button>
                  </h4>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`challenge-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="grid gap-px border-t border-line bg-line md:grid-cols-2 lg:grid-cols-4">
                          {steps.map(({ key, label, icon: Icon }, stepIndex) => (
                            <div key={key} className="bg-surface p-5 sm:p-6">
                              <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
                                <Icon size={14} aria-hidden="true" className="text-highlight" />
                                {label}
                                {stepIndex < steps.length - 1 && (
                                  <span aria-hidden="true" className="ml-auto hidden text-highlight lg:inline">
                                    →
                                  </span>
                                )}
                              </p>
                              <p className="mt-2 text-sm leading-relaxed text-fg">{item[key]}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
