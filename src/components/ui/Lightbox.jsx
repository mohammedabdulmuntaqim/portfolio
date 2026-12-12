import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'

// Full-screen image viewer.
// images: [{ src, alt, caption }]   index: number or null (null = closed)
// Keyboard: ← → to move, Esc to close. On touch screens you can swipe.
export default function Lightbox({ images, index, onClose, onChange }) {
  const open = index !== null
  const closeButtonRef = useRef(null)
  useLockBodyScroll(open)

  const count = images.length
  const showPrev = () => onChange((index - 1 + count) % count)
  const showNext = () => onChange((index + 1) % count)

  // Keyboard controls
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onChange((index - 1 + count) % count)
      if (e.key === 'ArrowRight') onChange((index + 1) % count)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, index, count, onClose, onChange])

  // Move focus into the lightbox when it opens, and back to where it was when it closes
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    closeButtonRef.current?.focus()
    return () => previouslyFocused?.focus?.()
  }, [open])

  const image = open ? images[index] : null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex flex-col bg-navy/95 text-offwhite backdrop-blur-md"
          onClick={onClose}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6" onClick={(e) => e.stopPropagation()}>
            <p className="min-w-0 truncate text-sm">
              <span className="font-mono text-sun">
                {index + 1} / {count}
              </span>
              <span className="ml-3 text-mist">{image.caption}</span>
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-mist/30 transition-colors hover:border-sun hover:text-sun"
            >
              <X size={18} />
            </button>
          </div>

          {/* Image */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={image.src}
                src={image.src}
                alt={image.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) showNext()
                  if (info.offset.x > 80) showPrev()
                }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-full max-w-full cursor-grab rounded-xl object-contain shadow-2xl active:cursor-grabbing"
              />
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    showPrev()
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-2 grid size-11 place-items-center rounded-full border border-mist/30 bg-navy/60 transition-colors hover:border-sun hover:text-sun sm:left-6"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    showNext()
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-2 grid size-11 place-items-center rounded-full border border-mist/30 bg-navy/60 transition-colors hover:border-sun hover:text-sun sm:right-6"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
