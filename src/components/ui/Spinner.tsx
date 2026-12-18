import { cn } from "@/shared/utils/cn"

const spinnerSizeClasses = {
  sm: "size-4 border-2",
  md: "size-8 border-2",
  lg: "size-14 border-[3px]",
} as const

export type SpinnerProps = {
  size?: keyof typeof spinnerSizeClasses
  label?: string
  className?: string
}

export function Spinner({ size = "md", label, className }: SpinnerProps) {
  const ring = (
    <span
      className={cn(
        "relative inline-block animate-spin rounded-full border-neon border-r-transparent border-b-neon-violet motion-reduce:animate-none",
        spinnerSizeClasses[size],
        className,
      )}
    />
  )

  if (label === undefined) {
    return (
      <span data-slot="spinner" aria-hidden className="inline-flex">
        {ring}
      </span>
    )
  }

  return (
    <span data-slot="spinner" role="status" className="inline-flex items-center gap-3">
      {ring}
      <span className="font-mono text-xs uppercase tracking-label text-ink-dim">{label}</span>
    </span>
  )
}
