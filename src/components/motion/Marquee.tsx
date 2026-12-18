import type { ReactNode } from "react"
import { cn } from "@/shared/utils/cn"

export type MarqueeItem = {
  id: string
  content: ReactNode
}

export type MarqueeProps = {
  items: MarqueeItem[]
  label: string
  className?: string
}

function MarqueeTrack({ items, hidden }: { items: MarqueeItem[]; hidden: boolean }) {
  return (
    <ul aria-hidden={hidden ? true : undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {items.map((item) => (
        <li key={item.id} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          {item.content}
        </li>
      ))}
    </ul>
  )
}

export function Marquee({ items, label, className }: MarqueeProps) {
  return (
    <section
      aria-label={label}
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        <MarqueeTrack items={items} hidden={false} />
        <MarqueeTrack items={items} hidden />
      </div>
    </section>
  )
}
