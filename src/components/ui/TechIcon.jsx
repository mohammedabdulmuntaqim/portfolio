// Shows a technology logo.
// `icon` can be either:
//   - a Simple Icons object (e.g. siReact) – brand logo drawn from its SVG path
//   - a Lucide icon component (e.g. Database) – used when no brand logo exists
export default function TechIcon({ icon, size = 16, className }) {
  if (!icon) return null

  if (icon.path) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d={icon.path} />
      </svg>
    )
  }

  const LucideIcon = icon
  return <LucideIcon size={size} aria-hidden="true" className={className} />
}
