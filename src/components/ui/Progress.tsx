import { Progress as ProgressPrimitive } from "radix-ui"
import { cn } from "@/shared/utils/cn"

export type ProgressProps = {
  value: number
  label: string
  className?: string
}

export function Progress({ value, label, className }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      aria-label={label}
      className={cn("cy-chamfer cy-chamfer-sm relative h-3 w-full overflow-hidden bg-deep ring-1 ring-inset ring-line", className)}
    >
      <ProgressPrimitive.Indicator
        className="h-full w-full bg-linear-to-r from-neon via-neon-violet to-nebula-blue transition-transform duration-700 ease-cyber"
        style={{ transform: `translateX(-${100 - value}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}
