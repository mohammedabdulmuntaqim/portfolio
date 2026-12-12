import Reveal from '../../components/ui/Reveal'
import SubHeading from './SubHeading'

export default function TechHighlights({ highlights }) {
  return (
    <div>
      <SubHeading
        title="Technical Highlights"
        description="The engineering decisions behind the features."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={0.04 * (i % 3)} className="h-full">
              <div className="group h-full rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-highlight/50 hover:shadow-lg hover:shadow-black/5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-highlight transition-transform duration-300 group-hover:scale-110">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <p className="font-semibold text-fg">{title}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}
