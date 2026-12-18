import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/shared/utils/cn"
import { BulletList } from "./BulletList"
import { Card, CardContent, CardDescription, CardTitle } from "./Card"

export type InfoListCardProps = {
  title: string
  items?: readonly string[]
  icon?: LucideIcon
  eyebrow?: string
  description?: string
  children?: ReactNode
  className?: string
}

export function InfoListCard({ title, items, icon: Icon, eyebrow, description, children, className }: InfoListCardProps) {
  return (
    <Card interactive className={cn("h-full", className)}>
      <CardContent className="h-full">
        <div className="flex items-center gap-3">
          {Icon === undefined ? null : (
            <span className="cy-chamfer cy-chamfer-sm grid size-10 shrink-0 place-items-center bg-neon/10 text-neon ring-1 ring-inset ring-neon/40">
              <Icon aria-hidden className="size-5" />
            </span>
          )}
          <div className="flex min-w-0 flex-col gap-1">
            {eyebrow === undefined ? null : <p className="font-mono text-eyebrow uppercase text-neon">{eyebrow}</p>}
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
        </div>
        {description === undefined ? null : <CardDescription>{description}</CardDescription>}
        {items === undefined ? null : <BulletList items={items} />}
        {children === undefined ? null : <div className="mt-auto flex flex-col gap-4">{children}</div>}
      </CardContent>
    </Card>
  )
}
