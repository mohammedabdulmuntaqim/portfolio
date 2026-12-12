import { socials } from '../../data/socials'
import { cn } from '../../utils/cn'

// Row of social icon links.
// `only={['GitHub', 'X']}` shows just those, in that order.
// `square` gives rounded-square buttons instead of circles.
export default function SocialLinks({ only, square = false, className }) {
  const items = only ? only.map((name) => socials.find((s) => s.name === name)).filter(Boolean) : socials

  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {items.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            title={name}
            className={cn(
              'grid size-11 place-items-center border border-line bg-surface/60 text-muted transition-all duration-300 hover:-translate-y-1 hover:border-highlight hover:text-highlight',
              square ? 'rounded-xl' : 'rounded-full',
            )}
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  )
}
