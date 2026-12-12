import { aboutFacts, aboutLines } from '../../data/about'
import { profile } from '../../data/profile'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Photo */}
        <Reveal className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
          <div className="group relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-sun/70 via-sun/20 to-transparent opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90 dark:from-sun/30 dark:via-sun/5"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-2 shadow-xl shadow-black/10">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="640"
                height="640"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[1.35rem] bg-offwhite object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="lg:col-span-8">
          <SectionHeading eyebrow="About" title="I learn by building real things." />

          <Reveal delay={0.05} className="mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            {aboutLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {aboutFacts.map(({ label, value }) => (
                <div key={label} className="bg-surface px-5 py-4">
                  <dt className="font-mono text-xs tracking-wider text-muted uppercase">{label}</dt>
                  <dd className="mt-1 font-medium text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="mt-6">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">Open to roles</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.roles.map((role) => (
                <li key={role} className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg">
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
