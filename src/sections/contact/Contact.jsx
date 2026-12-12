import Reveal from '../../components/ui/Reveal'
import ContactDetails from './ContactDetails'
import ContactForm from './ContactForm'

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-line bg-surface-2/50 py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-sun/20 blur-3xl dark:bg-sun/5" />

      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 font-mono text-xs font-medium tracking-[0.25em] text-highlight uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
            Hire Me
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
          </p>
          <h2 className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">
            Let’s work <span className="text-highlight italic">together.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
            Open to full-time, entry-level MERN and full-stack roles.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <ContactDetails />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
