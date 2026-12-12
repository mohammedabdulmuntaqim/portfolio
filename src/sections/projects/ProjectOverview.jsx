import { ExternalLink, Info } from 'lucide-react'
import { GithubIcon } from '../../components/icons/BrandIcons'
import Button from '../../components/ui/Button'
import BrowserFrame from '../../components/ui/BrowserFrame'
import Reveal from '../../components/ui/Reveal'

// Top of the case study: screenshot on one side, overview and links on the other.
export default function ProjectOverview({ project, onOpenCover }) {
  const { cover, overview, categories, liveUrl, githubUrl, hostingNote, type } = project

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className="lg:col-span-7">
        <button
          type="button"
          onClick={onOpenCover}
          aria-label="Open the home page screenshot full screen"
          className="group block w-full text-left"
        >
          <BrowserFrame url="velvet-space-connect.vercel.app" className="transition-transform duration-500 group-hover:-translate-y-1">
            <div className="aspect-video overflow-hidden bg-surface-2">
              {/* Light-mode screenshot is used in both themes */}
              <img
                src={cover.light}
                alt={cover.alt}
                width="1600"
                height="900"
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </BrowserFrame>
        </button>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-5">
        <span className="inline-flex rounded-full border border-highlight/40 bg-accent/10 px-3 py-1 font-mono text-xs text-highlight">
          {type}
        </span>

        <div className="mt-5 space-y-4 leading-relaxed text-muted">
          {overview.map((text, i) => (
            <p key={i} className={i === 0 ? 'text-lg text-fg' : undefined}>
              {text}
            </p>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={liveUrl} target="_blank" rel="noreferrer">
            Live Demo <ExternalLink size={16} />
          </Button>
          <Button href={githubUrl} target="_blank" rel="noreferrer" variant="outline">
            <GithubIcon size={16} /> GitHub
          </Button>
        </div>

        <p className="mt-4 flex gap-2 text-xs leading-relaxed text-muted">
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          {hostingNote}
        </p>

        <div className="mt-7">
          <p className="font-mono text-xs tracking-wider text-muted uppercase">Property categories</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {categories.map((category) => (
              <li key={category} className="rounded-full border border-line px-3 py-1 text-xs text-fg">
                {category}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  )
}
