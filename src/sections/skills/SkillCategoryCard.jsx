import TechIcon from '../../components/ui/TechIcon'

// One compact category row (e.g. "Backend") with its skills as small chips.
export default function SkillCategoryCard({ category }) {
  const { title, icon: CategoryIcon, skills } = category

  return (
    <div className="h-full rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-navy text-sun ring-1 ring-sun/20">
          <CategoryIcon size={15} aria-hidden="true" />
        </span>
        <h3 className="font-sans text-base font-semibold">{title}</h3>
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-[0.8rem] text-fg transition-colors duration-300 hover:border-highlight"
          >
            <TechIcon icon={skill.icon} size={13} className="shrink-0 text-muted transition-colors group-hover:text-highlight" />
            <span>{skill.name}</span>
            {skill.note && <span className="text-xs text-muted">· {skill.note}</span>}
            {skill.project && (
              <span className="size-1.5 shrink-0 rounded-full bg-highlight" title="Used in Velvet Space Connect">
                <span className="sr-only">(used in Velvet Space Connect)</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
