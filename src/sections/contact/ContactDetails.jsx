import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'

// "linkedin.com/in/name" from "https://www.linkedin.com/in/name/"
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default function ContactDetails() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked – the mailto link still works
    }
  }

  return (
    <div className="space-y-4">
      {/* Email */}
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-fg">
          <Mail size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted">Email</p>
          <a href={`mailto:${profile.email}`} className="block truncate font-medium text-fg hover:text-highlight">
            {profile.email}
          </a>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          aria-label={copied ? 'Email address copied' : 'Copy email address'}
          title={copied ? 'Copied!' : 'Copy'}
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-highlight hover:text-highlight"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>

      {/* Phone */}
      <a
        href={`tel:${profile.phone.replace(/\s/g, '')}`}
        className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-highlight/50"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-fg">
          <Phone size={20} aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs text-muted">Phone</p>
          <p className="font-medium text-fg group-hover:text-highlight">{profile.phone}</p>
        </div>
      </a>

      {/* Social profiles */}
      <ul className="grid gap-3 sm:grid-cols-2">
        {socials.map(({ name, url, icon: Icon }) => (
          <li key={name}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight/50"
            >
              <Icon size={20} className="shrink-0 text-muted transition-colors group-hover:text-highlight" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-fg">{name}</p>
                <p className="truncate text-xs text-muted">{shortUrl(url)}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <p className="flex items-center gap-2 pt-2 text-sm text-muted">
        <MapPin size={16} aria-hidden="true" />
        {profile.location} · {profile.timezone}
      </p>
    </div>
  )
}
