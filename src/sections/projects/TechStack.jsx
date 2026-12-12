import Reveal from '../../components/ui/Reveal'
import SubHeading from './SubHeading'

export default function TechStack({ stack }) {
  return (
    <div>
      <SubHeading title="Tech Stack" description="What Velvet Space Connect is built with, layer by layer." />
      <Reveal delay={0.1} className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {stack.map(({ group, items }) => (
          <div key={group} className="bg-surface p-6">
            <p className="font-mono text-xs tracking-wider text-highlight uppercase">{group}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-fg">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </div>
  )
}
