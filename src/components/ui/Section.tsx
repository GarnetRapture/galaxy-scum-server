import type { ComponentProps } from "react"
import { cn } from "@/shared/utils/cn"

export function Section({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="section"
      className={cn("relative mx-auto flex w-full max-w-shell flex-col gap-10 px-5 py-20 sm:px-8 lg:py-28", className)}
      {...props}
    >
      {children}
    </section>
  )
}
