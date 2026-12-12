import { ImageIcon, Maximize2 } from 'lucide-react'
import { cn } from '../../utils/cn'
import Reveal from '../../components/ui/Reveal'
import SubHeading from './SubHeading'

// Grid of screenshot thumbnails. Clicking one calls onOpen(index) to open the lightbox.
export default function ScreenshotGallery({ screenshots, onOpen }) {
  return (
    <div>
      <SubHeading title="Screenshots" description="Click any screenshot to view it full screen." />

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {screenshots.map((shot, i) => (
          <li key={shot.caption}>
            <Reveal delay={0.04 * (i % 4)}>
              <button
                type="button"
                onClick={() => shot.src && onOpen(i)}
                disabled={!shot.src}
                aria-label={`View screenshot: ${shot.caption}`}
                className="group block w-full text-left disabled:cursor-default"
              >
                <div
                  className={cn(
                    'relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-2 transition-all duration-300',
                    'group-hover:-translate-y-1 group-hover:border-highlight/50 group-hover:shadow-xl group-hover:shadow-black/10',
                  )}
                >
                  {shot.thumb ? (
                    <img
                      src={shot.thumb}
                      alt={shot.alt}
                      loading="lazy"
                      className={cn(
                        'size-full transition-transform duration-500 group-hover:scale-105',
                        shot.device === 'mobile' ? 'object-contain py-3' : 'object-cover object-top',
                      )}
                    />
                  ) : (
                    <div className="grid size-full place-items-center text-muted">
                      <ImageIcon size={28} aria-hidden="true" />
                    </div>
                  )}

                  {shot.src && (
                    <span className="absolute inset-0 grid place-items-center bg-navy/0 opacity-0 transition-all duration-300 group-hover:bg-navy/40 group-hover:opacity-100">
                      <span className="grid size-10 place-items-center rounded-full bg-sun text-navy">
                        <Maximize2 size={16} aria-hidden="true" />
                      </span>
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm font-medium text-fg">{shot.caption}</p>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}
