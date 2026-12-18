import type { ReactNode } from "react"
import { cn } from "@/shared/utils/cn"

export type ReadoutProps = {
  label: string
  value: ReactNode
  mono?: boolean
  className?: string
}

export function ReadoutList({ children, className }: { children: ReactNode; className?: string }) {
  return <dl className={cn("grid gap-5 sm:grid-cols-2", className)}>{children}</dl>
}

export function Readout({ label, value, mono = false, className }: ReadoutProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5 border-l border-line-strong pl-4", className)}>
      <dt className="font-mono text-xs uppercase tracking-label text-ink-mute">{label}</dt>
      <dd className={cn("text-sm font-semibold break-words text-ink", mono && "font-mono text-neon")}>{value}</dd>
    </div>
  )
}
