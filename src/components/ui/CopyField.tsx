import { useEffect, useState } from "react"
import { Check, Copy, X } from "lucide-react"
import { cn } from "@/shared/utils/cn"

type CopyState = "idle" | "copied" | "failed"

const COPY_STATE_RESET_MS = 2200

export type CopyFieldProps = {
  value: string
  label: string
  copyLabel: string
  copiedLabel: string
  failedLabel: string
  className?: string
}

export function CopyField({ value, label, copyLabel, copiedLabel, failedLabel, className }: CopyFieldProps) {
  const [state, setState] = useState<CopyState>("idle")

  useEffect(() => {
    if (state === "idle") {
      return
    }
    const timer = window.setTimeout(() => setState("idle"), COPY_STATE_RESET_MS)
    return () => window.clearTimeout(timer)
  }, [state])

  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setState("copied")
    } catch {
      setState("failed")
    }
  }

  const StateIcon = state === "copied" ? Check : state === "failed" ? X : Copy
  const stateLabel = state === "copied" ? copiedLabel : state === "failed" ? failedLabel : copyLabel

  return (
    <div
      data-slot="copy-field"
      className={cn(
        "cy-chamfer cy-chamfer-sm flex items-stretch bg-panel-strong ring-1 ring-inset ring-line-strong backdrop-blur-xl",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col justify-center gap-1 px-4 py-2.5">
        <span className="font-mono text-xs uppercase tracking-label text-ink-mute">{label}</span>
        <span className="truncate font-mono text-base font-semibold text-neon">{value}</span>
      </div>
      <button
        type="button"
        onClick={() => void copyValue()}
        className={cn(
          "ml-auto flex shrink-0 cursor-pointer items-center gap-2 border-l border-line px-4 font-display whitespace-nowrap text-xs font-semibold uppercase tracking-label transition-colors duration-300 ease-cyber outline-none focus-visible:bg-neon/15",
          state === "copied" && "text-neon-green",
          state === "failed" && "text-neon-red",
          state === "idle" && "text-ink-dim hover:bg-neon hover:text-void",
        )}
      >
        <StateIcon aria-hidden className="size-4" />
        <span aria-live="polite">{stateLabel}</span>
      </button>
    </div>
  )
}
