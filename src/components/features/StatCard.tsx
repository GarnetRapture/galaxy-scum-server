import { Alert, AlertDescription, Card, CardContent, CardTitle, Tag } from "@/components/ui"
import type { StatRecommendation } from "@/domains/galaxy-server/content/types"
import { useLanguage } from "@/i18n"

export function StatCard({ stat }: { stat: StatRecommendation }) {
  const { pick } = useLanguage()

  return (
    <Card interactive className="h-full">
      <CardContent>
        <div className="flex items-end justify-between gap-4">
          <span className="font-display text-4xl font-black tracking-label text-neon">{stat.attribute}</span>
          <span className="cy-chamfer cy-chamfer-sm grid size-14 place-items-center bg-neon font-display text-2xl font-black text-void">
            {stat.recommendedValue}
          </span>
        </div>
        <CardTitle>{pick(stat.title)}</CardTitle>
        <p className="text-sm leading-relaxed text-ink-dim">{pick(stat.primaryRecommendation)}</p>
        <div className="flex flex-wrap gap-2">
          {stat.skills.map((skill) => (
            <Tag key={skill.en}>{pick(skill)}</Tag>
          ))}
        </div>
        {stat.alternatives.map((alternative) => (
          <Alert key={alternative.en} tone="orange">
            <AlertDescription>{pick(alternative)}</AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  )
}
