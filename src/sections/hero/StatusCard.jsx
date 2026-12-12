import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'
import ContributionGrid from './ContributionGrid'

const rows = [
  { label: 'Availability', value: 'Open to work · Full-time' },
  { label: 'Focus', value: 'MERN Stack · Full-Stack' },
  { label: 'Based', value: `${profile.location} · ${profile.timezone}` },
]

// True numbers from Velvet Space Connect only
const stats = [
  { value: '35', label: 'Automated backend tests' },
  { value: '3', label: 'User roles with access control' },
]

export default function StatusCard() {
  return (
    <div className="rounded-3xl border border-line bg-surface/80 p-5 shadow-2xl shadow-black/15 backdrop-blur-md sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={profile.avatar}
            alt={`Photo of ${profile.name}`}
            width="44"
            height="44"
            fetchPriority="high"
            className="size-11 shrink-0 rounded-xl object-cover ring-1 ring-line"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-fg">{profile.name}</p>
            <p className="truncate text-xs text-muted">{profile.title}</p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-[0.65rem] tracking-[0.2em] text-muted uppercase">Status</span>
      </div>

      {/* Status rows */}
      <dl className="mt-5 divide-y divide-line border-y border-line">
        {rows.map(({ label, value }, i) => (
          <div key={label} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="font-mono text-[0.7rem] tracking-wider text-muted uppercase">{label}</dt>
            <dd className="flex items-center gap-2 text-right text-sm font-medium text-fg">
              {i === 0 && profile.openToWork && (
                <span className="relative flex size-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
              )}
              {value}
            </dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt className="font-mono text-[0.7rem] tracking-wider text-muted uppercase">Featured</dt>
          <dd>
            <a href="#projects" className="group inline-flex items-center gap-1 text-sm font-medium text-highlight hover:underline">
              Velvet Space Connect
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </dd>
        </div>
      </dl>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {stats.map(({ value, label }) => (
          <div key={label} className="rounded-2xl border border-line bg-surface-2/70 px-4 py-3">
            <p className="font-condensed text-4xl leading-none text-highlight">{value}</p>
            <p className="mt-1.5 text-xs leading-snug text-muted">{label}</p>
          </div>
        ))}
      </div>

      <ContributionGrid />
    </div>
  )
}
