import { motion } from 'motion/react'
import { buildDemoHeatmap } from '../../utils/demoHeatmap'
import { cn } from '../../utils/cn'

const WEEKS = 26 // about six months – fits nicely in the card
const LEVELS = ['bg-fg/[0.07]', 'bg-highlight/25', 'bg-highlight/45', 'bg-highlight/70', 'bg-highlight']

// Built once. Illustrative pattern only – this is NOT real GitHub data.
const { weeks, monthLabels } = buildDemoHeatmap({ totalWeeks: WEEKS, seed: 2025 })

export default function ContributionGrid() {
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[0.7rem] tracking-wider text-muted uppercase">Activity</p>
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.6rem] tracking-wider text-muted uppercase">
          Illustrative
        </span>
      </div>

      <p className="sr-only">Decorative activity pattern. It is illustrative and does not show real GitHub data.</p>

      <div aria-hidden="true" className="mt-3">
        {/* Month labels, placed on the same columns as the grid */}
        <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}>
          {monthLabels.map(({ week, label }) => (
            <span
              key={`${label}-${week}`}
              className="col-span-3 font-mono text-[0.6rem] text-muted uppercase"
              style={{ gridColumnStart: week + 1 }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Cells: one column per week, Sunday at the top */}
        <motion.div
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
          className="mt-1.5 grid grid-flow-col grid-rows-7 gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
        >
          {weeks.flatMap((days, w) =>
            days.map((day, d) => (
              <span
                key={`${w}-${d}`}
                className={cn('aspect-square rounded-[3px]', day ? LEVELS[day.level] : 'bg-transparent')}
              />
            )),
          )}
        </motion.div>

        {/* Legend */}
        <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[0.6rem] tracking-wider text-muted uppercase">
          Less
          {LEVELS.map((level) => (
            <span key={level} className={cn('size-2.5 rounded-[3px]', level)} />
          ))}
          More
        </div>
      </div>
    </div>
  )
}
