import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/shared/utils/cn"
import { Card } from "./Card"

export type EmptyStateProps = {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
  tone?: "neutral" | "danger"
  className?: string
}

export function EmptyState({ icon: Icon, title, description, action, tone = "neutral", className }: EmptyStateProps) {
  return (
    <Card role="status" className={cn("items-center gap-4 px-6 py-14 text-center", tone === "danger" && "ring-neon-red/60", className)}>
      <Icon aria-hidden className={cn("size-10", tone === "danger" ? "text-neon-red" : "text-neon")} />
      <h2 className="font-display text-lg font-semibold uppercase tracking-heading text-ink">{title}</h2>
      <p className="max-w-md text-sm leading-relaxed text-ink-dim">{description}</p>
      {action}
    </Card>
  )
}
