import { cn } from '../../utils/cn'
import Reveal from './Reveal'

// The same heading style for every section: small label, big title, optional text.
export default function SectionHeading({ eyebrow, title, description, align = 'left', className }) {
  const centered = align === 'center'

  return (
    <Reveal className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      <p
        className={cn(
          'flex items-center gap-3 font-mono text-xs font-medium tracking-[0.25em] text-highlight uppercase',
          centered && 'justify-center',
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </Reveal>
  )
}
