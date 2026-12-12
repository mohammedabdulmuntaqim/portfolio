import { useEffect, useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

// Decorative background for the hero: grid lines, two floating colour blobs,
// and a soft glow that follows the mouse (desktop only, off for reduced motion).
export default function HeroBackground() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  // Start the glow off-screen until the mouse moves
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)
  const x = useSpring(mouseX, { stiffness: 120, damping: 25 })
  const y = useSpring(mouseY, { stiffness: 120, damping: 25 })
  const glow = useMotionTemplate`radial-gradient(500px circle at ${x}px ${y}px, var(--glow), transparent 70%)`

  useEffect(() => {
    const hasMouse = window.matchMedia('(pointer: fine)').matches
    if (reduceMotion || !hasMouse) return

    const onMove = (e) => {
      const box = ref.current?.getBoundingClientRect()
      if (!box) return
      mouseX.set(e.clientX - box.left)
      mouseY.set(e.clientY - box.top)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduceMotion, mouseX, mouseY])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />

      <div className="absolute -top-40 -left-24 size-[28rem] animate-float rounded-full bg-sun/50 blur-3xl sm:size-[34rem] dark:bg-sun/10" />
      <div className="absolute -right-24 top-1/3 size-[26rem] animate-float-reverse rounded-full bg-mist/40 blur-3xl sm:size-[32rem] dark:bg-slate-navy/80" />

      <motion.div className="absolute inset-0" style={{ background: glow }} />

      {/* Fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-bg" />
    </div>
  )
}
