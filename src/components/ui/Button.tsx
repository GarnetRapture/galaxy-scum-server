import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/shared/utils/cn"
import { Spinner } from "./Spinner"

export const buttonVariants = cva(
  "cy-chamfer cy-chamfer-sm cy-sweep relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-label transition-[background-color,color,translate] duration-300 ease-cyber outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neon-yellow active:translate-y-px disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-neon text-void hover:bg-neon-yellow",
        accent: "bg-neon-violet text-void hover:bg-neon",
        outline: "bg-panel text-neon ring-1 ring-inset ring-line-strong backdrop-blur-md hover:bg-neon hover:text-void",
        ghost: "bg-transparent text-ink-dim hover:bg-neon/10 hover:text-neon",
        danger: "bg-neon-red/12 text-neon-red ring-1 ring-inset ring-neon-red hover:bg-neon-red hover:text-void",
        success: "bg-neon-green/12 text-neon-green ring-1 ring-inset ring-neon-green hover:bg-neon-green hover:text-void",
        link: "[clip-path:none] h-auto bg-transparent px-0 text-neon underline-offset-4 hover:text-neon-violet hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-xs",
        md: "h-12 px-6",
        lg: "h-14 px-8 text-base",
        icon: "size-10 p-0",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  },
)

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    isLoading?: boolean
  }

export function Button({ className, variant, size, asChild = false, isLoading = false, disabled, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className)

  if (asChild) {
    return (
      <Slot.Root data-slot="button" className={classes} {...props}>
        {children}
      </Slot.Root>
    )
  }

  return (
    <button data-slot="button" className={classes} disabled={disabled === true || isLoading} aria-busy={isLoading} {...props}>
      {isLoading ? <Spinner size="sm" /> : null}
      {children}
    </button>
  )
}
