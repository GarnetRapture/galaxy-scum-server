import type { DangerLevel } from "@/shared/types"
import { Card, CardContent, CardDescription, CardTitle } from "./Card"
import { DangerMeter } from "./DangerMeter"
import { Tag } from "./Tag"

export type ZoneFact = {
  label: string
  items: readonly string[]
}

export type ZoneCardProps = {
  name: string
  tier: string
  description: string
  danger: DangerLevel
  dangerLabel: string
  facts: readonly ZoneFact[]
  footnote?: string
}

export function ZoneCard({ name, tier, description, danger, dangerLabel, facts, footnote }: ZoneCardProps) {
  return (
    <Card interactive className="h-full">
      <CardContent className="h-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-eyebrow uppercase text-neon">{tier}</p>
          <DangerMeter level={danger} label={dangerLabel} />
        </div>
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-label text-ink-mute">{fact.label}</p>
            <div className="flex flex-wrap gap-2">
              {fact.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </div>
        ))}
        {footnote === undefined ? null : <p className="mt-auto border-t border-line pt-4 text-xs leading-relaxed text-ink-dim">{footnote}</p>}
      </CardContent>
    </Card>
  )
}
