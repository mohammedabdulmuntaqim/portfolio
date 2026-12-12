import { useEffect, useState } from 'react'

// Watches the page sections and returns the id of the one in the middle of the screen.
// `ids` must be a constant array (defined outside the component) so the effect runs only once.
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      // Only a thin band in the middle of the screen counts as "active"
      { rootMargin: '-45% 0px -50% 0px' },
    )

    ids.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [ids])

  return activeId
}
