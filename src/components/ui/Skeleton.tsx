import { cn } from "@/shared/utils/cn"

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden data-slot="skeleton" className={cn("cy-skeleton cy-chamfer cy-chamfer-sm", className)} />
}
