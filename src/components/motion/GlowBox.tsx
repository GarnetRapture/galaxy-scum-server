import type { ReactNode } from "react"
import { cn } from "@/shared/utils/cn"

export type GlowBoxProps = {
  children: ReactNode
  className?: string
}

export function GlowBox({ children, className }: GlowBoxProps) {
  return <div className={cn("cy-border-glow cy-chamfer relative bg-panel-strong p-6 backdrop-blur-xl", className)}>{children}</div>
}
