import type { ComponentProps } from "react"
import { X } from "lucide-react"
import { cn } from "@/shared/utils/cn"

export type TagProps = ComponentProps<"span"> & {
  onRemove?: () => void
  removeLabel?: string
}

export function Tag({ className, onRemove, removeLabel, children, ...props }: TagProps) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "inline-flex min-h-7 items-center gap-2 bg-deep/70 px-2.5 font-mono text-xs text-ink-dim ring-1 ring-inset ring-line before:text-neon-violet before:content-['#']",
        className,
      )}
      {...props}
    >
      {children}
      {onRemove === undefined ? null : (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className="grid size-5 cursor-pointer place-items-center text-ink-mute transition-colors hover:text-neon-violet"
        >
          <X className="size-3" aria-hidden />
        </button>
      )}
    </span>
  )
}
