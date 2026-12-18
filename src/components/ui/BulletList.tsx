import { cn } from "@/shared/utils/cn"

export type BulletListProps = {
  items: readonly string[]
  size?: "sm" | "base"
  className?: string
}

export function BulletList({ items, size = "sm", className }: BulletListProps) {
  return (
    <ul className={cn("grid gap-2.5", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex gap-3 leading-relaxed text-ink-dim", size === "sm" ? "text-sm" : "text-base")}>
          <span aria-hidden className={cn("size-1.5 shrink-0 bg-neon-violet", size === "sm" ? "mt-2" : "mt-2.5")} />
          {item}
        </li>
      ))}
    </ul>
  )
}
