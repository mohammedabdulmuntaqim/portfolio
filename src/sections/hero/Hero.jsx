import { useState } from 'react'
import { motion } from 'motion/react'
import { BriefcaseBusiness, Download, FileText } from 'lucide-react'
import { profile } from '../../data/profile'
import { useTypewriter } from '../../hooks/useTypewriter'
import Button from '../../components/ui/Button'
import SocialLinks from '../../components/ui/SocialLinks'
import ResumeModal from '../resume/ResumeModal'
import HeroBackground from './HeroBackground'
import StatusCard from './StatusCard'

// Shown one after another in the title line
const TITLES = ['MERN Stack Developer', 'Full-Stack Developer', 'Backend Developer', 'Node.js Developer', 'React.js Developer', 'Junior Software Engineer']

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

// One line of the big name that slides up from behind a mask
function NameLine({ children, delay, className }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const typed = useTypewriter(TITLES)

  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 pb-20 lg:flex lg:min-h-svh lg:items-center lg:pt-24">
      <HeroBackground />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        {/* Left: name, title, intro, actions */}
        <div>
          <h1 className="font-condensed text-[clamp(3.6rem,13vw,7.75rem)] leading-[0.88] font-normal tracking-wide uppercase">
            <NameLine delay={0.1} className="text-fg">{profile.firstName}</NameLine>
            <NameLine delay={0.2} className="text-highlight">
              {profile.lastName}.
            </NameLine>
          </h1>

          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p variants={fadeUp} className="mt-6 min-h-[1.5em] font-mono text-sm font-medium text-highlight sm:text-base">
              <span aria-hidden="true">&gt; </span>
              <span className="sr-only">{profile.title}</span>
              <span aria-hidden="true">{typed}</span>
              <span aria-hidden="true" className="ml-1 inline-block h-[1.1em] w-2 translate-y-[0.2em] animate-pulse bg-highlight/80" />
            </motion.p>

            <motion.p variants={fadeUp} className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {profile.intro}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2.5">
              <Button href="#projects" className="px-5">
                View My Work
              </Button>
              <Button href="#contact" variant="outline" className="px-5">
                <BriefcaseBusiness size={16} /> Hire Me
              </Button>
              <Button variant="outline" className="px-5" onClick={() => setResumeOpen(true)} aria-haspopup="dialog">
                <FileText size={16} /> View Resume
              </Button>
              {profile.resume && (
                <Button
                  href={profile.resume}
                  download={profile.resumeFileName}
                  variant="outline"
                  aria-label="Download resume (PDF)"
                  title="Download resume (PDF)"
                  className="px-3"
                >
                  <Download size={16} />
                </Button>
              )}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <SocialLinks only={['GitHub', 'X', 'LinkedIn', 'Medium']} square />
            </motion.div>
          </motion.div>
        </div>

        {/* Right: status card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.45 }}
        >
          <StatusCard />
        </motion.div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  )
}
