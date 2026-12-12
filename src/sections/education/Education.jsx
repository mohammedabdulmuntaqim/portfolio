import { education } from '../../data/education'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Education & Training" title="Where I learned." />

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {education.map(({ icon: Icon, kind, title, place, meta, badge, topics }, i) => (
            <li key={title}>
              <Reveal delay={0.08 * i} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-highlight/50 hover:shadow-xl hover:shadow-black/10 sm:p-7">
                  {/* Soft glow in the corner on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-sun/0 blur-2xl transition-colors duration-500 group-hover:bg-sun/20"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-navy text-sun ring-1 ring-sun/20">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-wider text-muted uppercase">{kind}</span>
                  </div>

                  <h3 className="mt-6 font-sans text-xl leading-snug font-semibold text-fg">{title}</h3>
                  <p className="mt-2 text-muted">{place}</p>

                  <div className="mt-auto pt-6">
                    {meta && <p className="font-mono text-sm text-fg">{meta}</p>}
                    {badge && (
                      <span className="mt-3 inline-flex rounded-full border border-highlight/40 bg-accent/10 px-3 py-1 text-sm font-medium text-highlight">
                        {badge}
                      </span>
                    )}
                    {topics && (
                      <ul className="flex flex-wrap gap-2" aria-label="Topics covered">
                        {topics.map((topic) => (
                          <li key={topic} className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-fg">
                            {topic}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
