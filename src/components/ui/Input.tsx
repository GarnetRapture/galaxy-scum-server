import type { ComponentProps } from "react"
import { cn } from "@/shared/utils/cn"

export type InputProps = ComponentProps<"input">

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "cy-chamfer cy-chamfer-sm h-11 w-full min-w-0 bg-abyss/80 px-4 font-mono text-sm text-ink ring-1 ring-inset ring-line outline-none transition-[background-color,box-shadow] duration-300 ease-cyber placeholder:text-ink-mute focus-visible:bg-deep focus-visible:ring-2 focus-visible:ring-neon aria-invalid:ring-neon-red disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}
