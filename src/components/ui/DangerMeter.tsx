import { DANGER_LEVELS, type DangerLevel } from "@/shared/types"
import { cn } from "@/shared/utils/cn"

const DANGER_FILLS: Record<DangerLevel, string> = {
  1: "bg-neon-green shadow-[0_0_8px_var(--color-neon-green)]",
  2: "bg-neon shadow-[0_0_8px_var(--color-neon)]",
  3: "bg-neon-yellow shadow-[0_0_8px_var(--color-neon-yellow)]",
  4: "bg-neon-orange shadow-[0_0_8px_var(--color-neon-orange)]",
  5: "bg-neon-red shadow-[0_0_8px_var(--color-neon-red)]",
}

export type DangerMeterProps = {
  level: DangerLevel
  label: string
  className?: string
}

export function DangerMeter({ level, label, className }: DangerMeterProps) {
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={DANGER_LEVELS[0]}
      aria-valuemax={DANGER_LEVELS.at(-1)}
      aria-valuenow={level}
      className={cn("flex items-center gap-1", className)}
    >
      {DANGER_LEVELS.map((segment) => (
        <span key={segment} aria-hidden className={cn("h-2 w-5 -skew-x-12", segment <= level ? DANGER_FILLS[level] : "bg-line")} />
      ))}
    </div>
  )
}
