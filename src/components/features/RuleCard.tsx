import { ShieldAlert, ShieldCheck, TriangleAlert, type LucideIcon } from "lucide-react"
import { Badge, Card, CardContent, CardTitle } from "@/components/ui"
import type { GalaxyRule } from "@/domains/galaxy-server/content/types"
import { useLanguage } from "@/i18n"
import type { UiTone } from "@/shared/types/constants"
import { cn } from "@/shared/utils/cn"

type RuleSeverity = GalaxyRule["severity"]

const SEVERITY_TONES: Record<RuleSeverity, UiTone> = {
  critical: "red",
  important: "orange",
  standard: "neon",
}

const SEVERITY_ICONS: Record<RuleSeverity, LucideIcon> = {
  critical: ShieldAlert,
  important: TriangleAlert,
  standard: ShieldCheck,
}

export type RuleCardProps = {
  rule: GalaxyRule
  index: number
}

export function RuleCard({ rule, index }: RuleCardProps) {
  const { t, pick } = useLanguage()
  const Icon = SEVERITY_ICONS[rule.severity]

  return (
    <Card interactive className={cn("h-full", rule.severity === "critical" && "ring-neon-red/50")}>
      <CardContent className="flex-row items-start gap-5">
        <span className="font-mono text-2xl font-bold text-ink-mute tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <CardTitle className="font-sans text-base normal-case tracking-normal">{pick(rule.title)}</CardTitle>
            <Badge tone={SEVERITY_TONES[rule.severity]}>
              <Icon aria-hidden />
              {t(`serverInfo.severity.${rule.severity}`)}
            </Badge>
          </div>
          {rule.detail === undefined ? null : <p className="text-sm leading-relaxed text-ink-dim">{pick(rule.detail)}</p>}
        </div>
      </CardContent>
    </Card>
  )
}
