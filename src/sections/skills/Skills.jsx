import { coreStack, skillCategories } from '../../data/skills'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import TechIcon from '../../components/ui/TechIcon'
import SkillCategoryCard from './SkillCategoryCard'

export default function Skills() {
  return (
    <section id="skills" className="relative border-y border-line bg-surface-2/50 py-24 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Stack" title="Tools I build with." />
          <Reveal>
            <p className="flex items-center gap-2 text-sm text-muted">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Used in Velvet Space Connect
            </p>
          </Reveal>
        </div>

        {/* Core stack: MERN + JavaScript */}
        <Reveal delay={0.1} className="mt-10">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {coreStack.map(({ letter, name, role, icon }) => (
              <li
                key={name}
                className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-highlight/60 hover:shadow-xl hover:shadow-black/10 last:col-span-2 sm:last:col-span-1"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -right-1 font-display text-7xl font-bold text-fg/5 transition-colors duration-300 group-hover:text-highlight/20"
                >
                  {letter}
                </span>
                <TechIcon icon={icon} size={26} className="text-fg transition-colors duration-300 group-hover:text-highlight" />
                <p className="mt-4 font-semibold text-fg">{name}</p>
                <p className="text-sm text-muted">{role}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Categories */}
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {skillCategories.map((category, i) => (
            <li key={category.id}>
              <Reveal delay={0.04 * (i % 2)} className="h-full">
                <SkillCategoryCard category={category} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
