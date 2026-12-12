import { cn } from '../../utils/cn'

// A simple browser window around a screenshot.
export default function BrowserFrame({ url, children, className }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/20', className)}>
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        {url && (
          <span className="min-w-0 flex-1 truncate rounded-md bg-bg px-3 py-1 text-center font-mono text-xs text-muted">
            {url}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}
