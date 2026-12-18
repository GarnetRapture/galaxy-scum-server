import { ExternalLink } from "lucide-react"
import { Badge, ExternalAnchor } from "@/components/ui"
import { getSourceRefs } from "@/data/source-registry.data"
import { useLanguage } from "@/i18n"
import { SOURCE_RELIABILITY_LABELS } from "@/shared/types"
import { REVIEW_CADENCE } from "@/shared/types/constants"

export type SourceListProps = {
  sourceIds: readonly string[]
  detailed?: boolean
}

export function SourceList({ sourceIds, detailed = false }: SourceListProps) {
  const { t, pick, formatDate } = useLanguage()
  const sources = getSourceRefs(sourceIds)

  return (
    <div className="flex flex-col gap-2 border-t border-line pt-4">
      <p className="font-mono text-xs uppercase tracking-label text-ink-mute">{t("sources.label")}</p>
      <ul className="flex flex-col gap-2">
        {sources.map((source) => {
          const cadence = REVIEW_CADENCE[source.reliability]
          return (
            <li key={source.id} className="flex flex-wrap items-center gap-2 text-xs">
              {source.url === undefined ? (
                <span className="text-ink-dim">{source.title}</span>
              ) : (
                <ExternalAnchor href={source.url} className="inline-flex items-center gap-1 text-neon transition-colors hover:text-neon-violet">
                  {source.title}
                  <ExternalLink aria-hidden className="size-3" />
                </ExternalAnchor>
              )}
              {detailed ? (
                <>
                  <Badge tone="muted">{pick(SOURCE_RELIABILITY_LABELS[source.reliability])}</Badge>
                  <span className="font-mono text-ink-mute">{t("sources.checkedAt", { date: formatDate(source.checkedAt) })}</span>
                  {cadence === undefined ? null : <span className="font-mono text-ink-mute">{pick(cadence)}</span>}
                </>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
