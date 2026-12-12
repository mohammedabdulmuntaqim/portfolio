import { useEffect, useState } from 'react'

// Returns true once the page has been scrolled more than `offset` pixels.
// The navbar uses it to switch from transparent to a glass background.
export function useScrolled(offset = 16) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > offset)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}
