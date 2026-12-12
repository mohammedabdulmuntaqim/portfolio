import { useState } from 'react'
import { CircleAlert, CircleCheck, Info, LoaderCircle, Mail, Send } from 'lucide-react'
import { contactConfig } from '../../data/contact'
import { profile } from '../../data/profile'
import Button from '../../components/ui/Button'
import FormField from './FormField'

const emptyForm = { name: '', email: '', subject: '', message: '' }

// Returns an object of error messages; an empty object means the form is valid.
function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [sentTo, setSentTo] = useState('')

  const connected = Boolean(contactConfig.formEndpoint)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    // Not connected yet: open the visitor's email app. Nothing is "sent" by the site.
    if (!connected) {
      const body = `${values.message.trim()}\n\n– ${values.name.trim()} (${values.email.trim()})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `Portfolio message: ${values.subject.trim()}`,
          _gotcha: e.target.elements._gotcha.value, // spam trap (see hidden field below)
        }),
      })
      if (!response.ok) throw new Error(`Form service responded with ${response.status}`)

      // Only now do we tell the visitor it worked
      setSentTo(values.email.trim())
      setValues(emptyForm)
      setStatus('success')
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6 shadow-xl shadow-black/5 sm:p-8">
      <h3 className="font-sans text-xl font-semibold text-fg">Send a message</h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" name="name" label="Name" autoComplete="name" placeholder="Your name" value={values.name} onChange={onChange} error={errors.name} />
        <FormField id="contact-email" name="email" type="email" label="Email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} />
        <FormField id="contact-subject" name="subject" label="Subject" placeholder="What is it about?" value={values.subject} onChange={onChange} error={errors.subject} className="sm:col-span-2" />
        <FormField id="contact-message" name="message" label="Message" multiline maxLength={2000} placeholder="Tell me about the role…" value={values.message} onChange={onChange} error={errors.message} className="sm:col-span-2" />
      </div>

      {/* Hidden spam trap: people never see or fill this, bots often do */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {!connected && (
        <p className="mt-5 flex gap-2 text-sm text-muted">
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          This opens your email app with your message filled in.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
          {status === 'sending' ? (
            <>
              <LoaderCircle size={16} className="animate-spin" /> Sending…
            </>
          ) : connected ? (
            <>
              Send Message <Send size={16} />
            </>
          ) : (
            <>
              <Mail size={16} /> Open in Email App
            </>
          )}
        </Button>
        <a href={`mailto:${profile.email}`} className="text-sm text-muted underline-offset-4 hover:text-highlight hover:underline">
          or email me directly
        </a>
      </div>

      {/* Result messages – announced to screen readers */}
      <div aria-live="polite">
        {status === 'success' && (
          <p className="mt-5 flex gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-fg">
            <CircleCheck size={18} className="shrink-0 text-emerald-500" aria-hidden="true" />
            Thanks! Your message has been sent. I’ll reply to {sentTo} as soon as I can.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="mt-5 flex gap-2 rounded-xl border border-red-400/50 bg-red-500/10 p-4 text-sm text-fg">
            <CircleAlert size={18} className="shrink-0 text-red-500" aria-hidden="true" />
            <span>
              Sorry, your message couldn’t be sent. Please try again, or email me at{' '}
              <a href={`mailto:${profile.email}`} className="font-medium underline">
                {profile.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  )
}
