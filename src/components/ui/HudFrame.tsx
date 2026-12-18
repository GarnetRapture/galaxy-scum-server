import { cn } from "@/shared/utils/cn"

export function HudFrame({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none", className)}>
      <span className="absolute top-0 left-0 size-7 border-t-2 border-l-2 border-neon/70" />
      <span className="absolute top-0 right-0 size-7 border-t-2 border-r-2 border-neon/70" />
      <span className="absolute bottom-0 left-0 size-7 border-b-2 border-l-2 border-neon/70" />
      <span className="absolute right-0 bottom-0 size-7 border-r-2 border-b-2 border-neon/70" />
      <span className="absolute top-1/2 left-0 h-16 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-neon-violet to-transparent" />
      <span className="absolute top-1/2 right-0 h-16 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-neon-violet to-transparent" />
      <span className="absolute top-0 left-1/2 h-px w-24 -translate-x-1/2 bg-linear-to-r from-transparent via-neon to-transparent" />
    </div>
  )
}
