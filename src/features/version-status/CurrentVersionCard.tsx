import { useQuery } from "@tanstack/react-query"
import { GlowBox } from "@/components/motion"
import { Alert, AlertDescription, Badge, Readout, ReadoutList, Skeleton } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { versionInfoQuery } from "@/shared/api/version"
import { VerificationBadge } from "./VerificationBadge"

export function CurrentVersionCard() {
  const { t, pick, formatDate, formatNumber } = useLanguage()
  const { data, isPending, isError } = useQuery(versionInfoQuery)

  if (isPending) {
    return <Skeleton className="h-[28rem] w-full" />
  }

  if (isError) {
    return (
      <Alert tone="red">
        <AlertDescription>{t("version.loadError")}</AlertDescription>
      </Alert>
    )
  }

  const { current, history } = data

  return (
    <GlowBox className="flex h-full flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-eyebrow uppercase text-neon">{t("version.liveBuild")}</p>
          <h3 className="font-display text-title font-bold uppercase text-ink">{current.updateName}</h3>
        </div>
        <VerificationBadge status={current.meta.verificationStatus} />
      </div>
      <p className="cy-neon-text font-mono text-3xl font-bold tabular-nums">v{current.versionNumber}</p>
      <ReadoutList>
        <Readout label={t("version.releaseDate")} value={formatDate(current.releaseDate)} />
        <Readout
          label={t("version.officialReleaseDate")}
          value={current.officialReleaseDate === undefined ? t("common.notAvailable") : formatDate(current.officialReleaseDate)}
        />
        <Readout label={t("version.trackedPatches")} value={formatNumber(history.length)} mono />
        <Readout label={t("version.lastChecked")} value={formatDate(current.meta.checkedAt)} />
      </ReadoutList>
      <div className="flex flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-label text-ink-mute">
          {t("version.featureCount", { count: formatNumber(current.features.length) })}
        </p>
        <ul className="flex flex-wrap gap-2">
          {current.features.map((feature) => (
            <li key={feature.en}>
              <Badge tone="violet">{pick(feature)}</Badge>
            </li>
          ))}
        </ul>
      </div>
      {current.meta.reviewBefore === undefined ? null : (
        <p className="mt-auto font-mono text-xs text-ink-mute">{t("version.reviewByLine", { date: formatDate(current.meta.reviewBefore) })}</p>
      )}
    </GlowBox>
  )
}
