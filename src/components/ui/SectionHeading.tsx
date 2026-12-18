import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { MotionText } from "@/components/motion/MotionText"
import { cn } from "@/shared/utils/cn"

export type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  icon?: LucideIcon
  action?: ReactNode
  as?: "h1" | "h2" | "h3"
  className?: string
}

export function SectionHeading({ eyebrow, title, description, icon: Icon, action, as = "h2", className }: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="flex max-w-3xl flex-col gap-3">
        <p className="flex items-center gap-3 font-mono text-eyebrow uppercase text-neon">
          {Icon === undefined ? <span aria-hidden className="h-px w-8 bg-neon" /> : <Icon aria-hidden className="size-4" />}
          <MotionText text={eyebrow} mode="scramble" />
        </p>
        <MotionText as={as} text={title} mode="split" className="font-display text-display font-bold uppercase text-ink" />
        {description === undefined ? null : <p className="max-w-prose text-base leading-relaxed text-ink-dim">{description}</p>}
      </div>
      {action}
    </header>
  )
}
