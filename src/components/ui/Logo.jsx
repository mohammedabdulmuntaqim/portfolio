import { profile } from '../../data/profile'

export default function Logo({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`${profile.name}, back to top`}
      className="group flex items-center gap-2.5"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-navy font-display text-sm font-bold text-sun ring-1 ring-sun/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        {profile.initials}
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">
        Muntaqim<span className="text-highlight">.</span>
      </span>
    </a>
  )
}
