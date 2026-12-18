import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/utils/cn"

export const cardVariants = cva("cy-chamfer relative flex flex-col text-ink ring-1 ring-inset ring-line", {
  variants: {
    surface: {
      panel: "bg-panel backdrop-blur-xl",
      strong: "bg-panel-strong backdrop-blur-xl",
      ghost: "bg-transparent",
    },
    frame: {
      true: "cy-frame",
      false: "",
    },
    interactive: {
      true: "transition-[background-color,box-shadow] duration-500 ease-cyber hover:bg-panel-strong hover:ring-line-strong",
      false: "",
    },
  },
  defaultVariants: {
    surface: "panel",
    frame: true,
    interactive: false,
  },
})

export type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>

export function Card({ className, surface, frame, interactive, ...props }: CardProps) {
  return <div data-slot="card" className={cn(cardVariants({ surface, frame, interactive }), className)} {...props} />
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("flex items-start gap-3 p-6 pb-0", className)} {...props} />
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("font-display text-base font-semibold uppercase tracking-heading text-ink", className)}
      {...props}
    />
  )
}

export function CardAction({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("ml-auto shrink-0", className)} {...props} />
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("text-sm leading-relaxed text-ink-dim", className)} {...props} />
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("flex flex-col gap-4 p-6", className)} {...props} />
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("mt-auto flex flex-wrap items-center gap-3 p-6 pt-0", className)} {...props} />
}
