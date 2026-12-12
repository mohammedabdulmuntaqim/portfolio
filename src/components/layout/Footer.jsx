import { ArrowUp } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { profile } from '../../data/profile'
import Logo from '../ui/Logo'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-x py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm text-muted">{profile.title} · {profile.location}</p>
            <a href={`mailto:${profile.email}`} className="mt-1 inline-block text-sm text-fg hover:text-highlight">
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-muted transition-colors hover:text-highlight">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <SocialLinks only={['GitHub', 'X', 'LinkedIn', 'Medium']} square />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. Designed and built with curiosity, persistence, and code.
          </p>
          <a href="#home" className="inline-flex items-center gap-1.5 hover:text-highlight">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
