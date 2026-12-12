import { useEffect, useState } from 'react'

// Types each word, pauses, deletes it, then moves to the next one – in the same place.
// With reduced motion, it just swaps the words every few seconds.
export function useTypewriter(words, { typeMs = 70, deleteMs = 40, holdMs = 1500 } = {}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const reduce = reduceMotion
    const word = words[index]

    if (reduce) {
      const id = setTimeout(() => setIndex((i) => (i + 1) % words.length), 3000)
      return () => clearTimeout(id)
    }

    let delay = deleting ? deleteMs : typeMs
    if (!deleting && text === word) delay = holdMs

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)
    return () => clearTimeout(id)
  }, [text, deleting, index, reduceMotion, words, typeMs, deleteMs, holdMs])

  return reduceMotion ? words[index] : text
}
