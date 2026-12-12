import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BriefcaseBusiness, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'
import Logo from '../ui/Logo'
import ThemeToggle from '../ui/ThemeToggle'

// Defined outside the component so it is the same array on every render.
// 'home' is watched too, so no link is highlighted while the hero is on screen.
const SECTION_IDS = ['home', ...navLinks.map((link) => link.id)]
const pageLinks = navLinks.filter((link) => !link.cta)
const ctaLink = navLinks.find((link) => link.cta)

export default function Navbar({ theme, onToggleTheme }) {
  const activeId = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // Mobile links: close the menu first, then scroll on the next frame.
  // (While the menu is open the page is locked, so a normal jump would not scroll.)
  const goToSection = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView()
      history.replaceState(null, '', `#${id}`)
    })
  }

  // While the mobile menu is open: stop the page behind it from scrolling,
  // and let the Escape key close it.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => e.key === 'Escape' && setMenuOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  // Close the mobile menu if the screen becomes desktop-sized.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setMenuOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        menuOpen
          ? 'border-b border-line bg-bg shadow-lg shadow-black/10'
          : scrolled
            ? 'glass border-x-0 border-t-0 shadow-lg shadow-black/5'
            : 'border-b border-transparent',
      )}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Logo onClick={closeMenu} />

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {pageLinks.map(({ id, label }) => {
              const isActive = activeId === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      isActive ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-accent/10 ring-1 ring-accent/15"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {label}
                  </a>
                </li>
              )
            })}
            {ctaLink && (
              <li className="ml-2">
                <a
                  href={`#${ctaLink.id}`}
                  aria-current={activeId === ctaLink.id ? 'location' : undefined}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-md shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--glow)]',
                    activeId === ctaLink.id && 'ring-2 ring-highlight/40 ring-offset-2 ring-offset-bg',
                  )}
                >
                  <BriefcaseBusiness size={15} aria-hidden="true" />
                  {ctaLink.label}
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-highlight hover:text-highlight md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {navLinks.map(({ id, label, cta }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className={cta ? 'mt-2' : undefined}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => goToSection(e, id)}
                    aria-current={activeId === id ? 'location' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      cta
                        ? 'justify-center gap-2 bg-accent font-semibold text-accent-fg'
                        : activeId === id
                          ? 'bg-accent/10 text-fg'
                          : 'text-muted hover:bg-accent/5 hover:text-fg',
                    )}
                  >
                    {cta && <BriefcaseBusiness size={17} aria-hidden="true" />}
                    {label}
                    {!cta && activeId === id && <span className="size-1.5 rounded-full bg-highlight" />}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
