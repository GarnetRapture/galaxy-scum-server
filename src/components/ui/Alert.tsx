import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/utils/cn"
import type { UiTone } from "@/shared/types/constants"

const alertToneClasses = {
  neon: "border-neon bg-neon/8 [&_[data-slot=alert-title]]:text-neon",
  yellow: "border-neon-yellow bg-neon-yellow/8 [&_[data-slot=alert-title]]:text-neon-yellow",
  green: "border-neon-green bg-neon-green/8 [&_[data-slot=alert-title]]:text-neon-green",
  orange: "border-neon-orange bg-neon-orange/8 [&_[data-slot=alert-title]]:text-neon-orange",
  red: "border-neon-red bg-neon-red/8 [&_[data-slot=alert-title]]:text-neon-red",
  violet: "border-neon-violet bg-neon-violet/8 [&_[data-slot=alert-title]]:text-neon-violet",
  muted: "border-line-strong bg-panel [&_[data-slot=alert-title]]:text-ink",
} satisfies Record<UiTone, string>

const alertVariants = cva(
  "cy-chamfer cy-chamfer-sm relative grid w-full grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1 border-l-2 px-5 py-4 text-sm text-ink-dim [&>svg]:row-span-2 [&>svg]:mt-0.5 [&>svg]:size-5 [&>svg]:text-current [&:not(:has(>svg))]:grid-cols-1",
  {
    variants: {
      tone: alertToneClasses,
    },
    defaultVariants: { tone: "neon" },
  },
)

export type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants>

export function Alert({ className, tone, ...props }: AlertProps) {
  return <div data-slot="alert" role="note" className={cn(alertVariants({ tone }), className)} {...props} />
}

export function AlertTitle({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="alert-title"
      className={cn("font-display text-xs font-semibold uppercase tracking-label", className)}
      {...props}
    />
  )
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("leading-relaxed text-ink-dim", className)} {...props} />
}
