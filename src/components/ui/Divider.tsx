import { cn } from "@/shared/utils/cn"

export function Divider({ className }: { className?: string }) {
  return <hr data-slot="divider" className={cn("cy-divider", className)} />
}
