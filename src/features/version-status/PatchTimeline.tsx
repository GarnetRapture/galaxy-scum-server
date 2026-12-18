import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { AnimatePresence, motion } from "motion/react"
import { Alert, AlertDescription, Badge, Card, CardContent, SegmentedControl, Skeleton, type SegmentedOption } from "@/components/ui"
import { SourceList, UPDATE_KIND_TONES } from "@/components/features"
import type { UpdateKind } from "@/domains/scum/version/types"
import { useLanguage } from "@/i18n"
import { versionInfoQuery } from "@/shared/api/version"
import { EASE_CYBER } from "@/shared/motion/tokens"

type PatchFilter = "all" | UpdateKind

const PATCH_FILTERS: readonly PatchFilter[] = ["all", "major", "minor", "hotfix"]

export function PatchTimeline() {
  const { t, pick, formatDate, formatNumber } = useLanguage()
  const { data, isPending, isError } = useQuery(versionInfoQuery)
  const [filter, setFilter] = useState<PatchFilter>("all")

  if (isPending) {
    return <Skeleton className="h-96 w-full" />
  }

  if (isError) {
    return (
      <Alert tone="red">
        <AlertDescription>{t("version.loadError")}</AlertDescription>
      </Alert>
    )
  }

  const options: SegmentedOption<PatchFilter>[] = PATCH_FILTERS.map((value) => ({
    value,
    label: (
      <>
        {t(`version.filter.${value}`)}
        <span className="font-mono opacity-70">
          {formatNumber(value === "all" ? data.history.length : data.history.filter((entry) => entry.kind === value).length)}
        </span>
      </>
    ),
  }))
  const entries = data.history.filter((entry) => filter === "all" || entry.kind === filter)

  return (
    <div className="flex flex-col gap-8">
      <SegmentedControl value={filter} options={options} onValueChange={setFilter} label={t("version.filterLabel")} />
      <motion.ol layout className="relative grid gap-5 border-l border-line pl-6 sm:pl-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {entries.map((entry) => (
            <motion.li
              key={entry.versionId}
              layout
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.4, ease: EASE_CYBER }}
              className="relative"
            >
              <span
                aria-hidden
                className="absolute top-7 -left-[1.85rem] size-3 rotate-45 bg-void ring-2 ring-neon sm:-left-[2.85rem]"
              />
              <Card interactive surface={entry.kind === "major" ? "strong" : "panel"}>
                <CardContent>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone={UPDATE_KIND_TONES[entry.kind]}>{t(`version.filter.${entry.kind}`)}</Badge>
                    <span className="font-mono text-sm font-semibold text-neon tabular-nums">{entry.versionNumber}</span>
                    <time dateTime={entry.publishedAt} className="ml-auto font-mono text-xs text-ink-mute">
                      {formatDate(entry.publishedAt)}
                    </time>
                  </div>
                  <h3 className="font-display text-base font-semibold uppercase tracking-heading text-ink">{entry.updateName}</h3>
                  <ul className="grid gap-3 md:grid-cols-2">
                    {entry.features.map((feature) => (
                      <li key={feature.id} className="flex flex-col gap-1 border-l border-line-strong pl-3">
                        <span className="text-sm font-semibold text-ink">{pick(feature.title)}</span>
                        <span className="text-sm leading-relaxed text-ink-dim">{pick(feature.description)}</span>
                      </li>
                    ))}
                  </ul>
                  <SourceList sourceIds={[entry.sourceId]} />
                </CardContent>
              </Card>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ol>
    </div>
  )
}
