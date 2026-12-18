import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/utils/cn"
import type { UiTone } from "@/shared/types/constants"

const badgeToneClasses = {
  neon: "bg-neon/10 text-neon ring-neon/45",
  yellow: "bg-neon-yellow/10 text-neon-yellow ring-neon-yellow/45",
  green: "bg-neon-green/10 text-neon-green ring-neon-green/45",
  orange: "bg-neon-orange/10 text-neon-orange ring-neon-orange/45",
  red: "bg-neon-red/10 text-neon-red ring-neon-red/45",
  violet: "bg-neon-violet/12 text-neon-violet ring-neon-violet/45",
  muted: "bg-ink-mute/10 text-ink-dim ring-line",
} satisfies Record<UiTone, string>

export const badgeVariants = cva(
  "cy-chamfer cy-chamfer-sm inline-flex min-h-8 items-center gap-1.5 px-3 py-1 font-mono text-xs font-medium uppercase tracking-label ring-1 ring-inset [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      tone: badgeToneClasses,
    },
    defaultVariants: {
      tone: "neon",
    },
  },
)

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />
}
