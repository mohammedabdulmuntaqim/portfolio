import { cn } from '../../utils/cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ' +
  'transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ' +
  'disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-accent text-accent-fg shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[var(--glow)]',
  outline: 'border border-line text-fg hover:border-highlight hover:text-highlight',
  ghost: 'text-muted hover:text-fg',
}

// Renders a link when you pass href, otherwise a normal button.
export default function Button({ href, variant = 'primary', className, children, ...props }) {
  const classes = cn(base, variants[variant], className)

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
