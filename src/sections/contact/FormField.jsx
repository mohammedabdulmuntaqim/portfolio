import { cn } from '../../utils/cn'

// One labelled input (or textarea) with an accessible error message.
export default function FormField({ id, label, error, multiline = false, className, ...inputProps }) {
  const Input = multiline ? 'textarea' : 'input'
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg">
        {label}
      </label>
      <Input
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-xl border bg-bg px-4 py-3 text-fg placeholder:text-muted/70 transition-colors',
          'focus:border-highlight focus:ring-2 focus:ring-highlight/30 focus:outline-none',
          multiline && 'min-h-36 resize-y',
          error ? 'border-red-400' : 'border-line',
        )}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-500 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
