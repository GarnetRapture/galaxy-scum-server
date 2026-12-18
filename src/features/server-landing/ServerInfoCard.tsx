import { useQuery } from "@tanstack/react-query"
import { BookOpen, Car, CheckCircle2, Package, ShieldOff, Trophy, Users, Zap, type LucideIcon } from "lucide-react"
import { MotionCard } from "@/components/motion"
import {
  Alert,
  AlertDescription,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CopyField,
  Readout,
  ReadoutList,
  Tag,
} from "@/components/ui"
import { PageSkeleton } from "@/features/loading/LoadingSkeleton"
import { VerificationBadge } from "@/features/version-status/VerificationBadge"
import { useLanguage } from "@/i18n"
import { galaxyEventsQuery } from "@/shared/api/galaxy-events"
import { galaxyServerProfileQuery } from "@/shared/api/galaxy-server"
import { cn } from "@/shared/utils/cn"

type SupportFeature = {
  key: string
  icon: LucideIcon
  enabled: boolean
  onLabel: string
  offLabel: string
}

export function ServerInfoCard() {
  const { t, pick, formatDate } = useLanguage()
  const { data: profile, isPending, isError } = useQuery(galaxyServerProfileQuery)
  const { data: events } = useQuery(galaxyEventsQuery)
  const experienceEvents = (events ?? []).filter((event) => event.type === "experience")
  const experienceEventLive = experienceEvents.some((event) => event.status === "live")
  const experienceEventUpcoming = experienceEvents.some((event) => event.status === "upcoming")

  if (isPending) {
    return <PageSkeleton />
  }

  if (isError) {
    return (
      <Alert tone="red">
        <AlertDescription>{t("serverInfoCard.loadError")}</AlertDescription>
      </Alert>
    )
  }

  const notSupported = t("serverInfoCard.notSupported")
  const supportFeatures: SupportFeature[] = [
    { key: "welcomePack", icon: Package, enabled: profile.welcomePackEnabled, onLabel: t("serverInfoCard.welcomePackOn"), offLabel: notSupported },
    { key: "vehicleRental", icon: Car, enabled: profile.vehicleRentalEnabled, onLabel: t("serverInfoCard.vehicleRentalOn"), offLabel: notSupported },
    { key: "newbieCare", icon: BookOpen, enabled: profile.newbieGuideEnabled, onLabel: t("serverInfoCard.newbieCareOn"), offLabel: notSupported },
    {
      key: "weekendEvent",
      icon: Trophy,
      enabled: profile.weekendEventsEnabled,
      onLabel: t("serverInfoCard.weekendEventOn"),
      offLabel: t("serverInfoCard.weekendEventOff"),
    },
    {
      key: "experienceEvent",
      icon: Zap,
      enabled: experienceEventLive,
      onLabel: t("serverInfoCard.experienceEventOn"),
      offLabel: experienceEventUpcoming ? t("serverInfoCard.experienceEventUpcoming") : t("serverInfoCard.experienceEventOff"),
    },
  ]

  return (
    <Card surface="strong">
      <CardHeader className="flex-wrap justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-eyebrow uppercase text-neon">
            {t("serverInfoCard.metaLine", { playStyle: profile.playStyle, year: profile.sinceYear, author: profile.adminDiscordName })}
          </p>
          <CardTitle className="text-title">{pick(profile.name)}</CardTitle>
        </div>
        <VerificationBadge status={profile.meta.verificationStatus} />
      </CardHeader>
      <CardContent className="gap-8">
        <CopyField
          value={profile.roomTitle}
          label={t("serverInfoCard.roomTitle")}
          copyLabel={t("common.copy")}
          copiedLabel={t("common.copied")}
          failedLabel={t("common.copyFailed")}
        />
        <ReadoutList className="sm:grid-cols-4">
          <Readout label={t("serverInfoCard.playStyle")} value={profile.playStyle} mono />
          <Readout label={t("serverInfoCard.operatingSince")} value={t("serverInfoCard.yearSuffix", { year: profile.sinceYear })} />
          <Readout label={t("serverInfoCard.sentry")} value={t("serverInfoCard.none")} />
          <Readout label={t("serverInfoCard.connectIp")} value={profile.serverAddress} mono />
        </ReadoutList>
        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-label text-ink-mute">{t("serverInfoCard.searchKeywords")}</p>
          <div className="flex flex-wrap gap-2">
            {profile.searchKeywords.map((keyword) => (
              <Tag key={keyword}>{keyword}</Tag>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-label text-ink-mute">{t("serverInfoCard.supportFeatures")}</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {supportFeatures.map((feature, index) => {
              const Icon = feature.enabled ? feature.icon : ShieldOff
              return (
                <li key={feature.key}>
                  <MotionCard delay={index * 0.05} tilt={false}>
                    <div
                      className={cn(
                        "cy-chamfer cy-chamfer-sm flex h-full items-start gap-3 bg-deep/60 p-4 ring-1 ring-inset",
                        feature.enabled ? "ring-neon-green/40" : "ring-line",
                      )}
                    >
                      <Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", feature.enabled ? "text-neon-green" : "text-ink-mute")} />
                      <div className="flex flex-col gap-1">
                        <span className="font-display text-xs font-semibold uppercase tracking-label text-ink">
                          {t(`serverInfoCard.${feature.key}`)}
                        </span>
                        <span className="text-sm text-ink-dim">{feature.enabled ? feature.onLabel : feature.offLabel}</span>
                      </div>
                    </div>
                  </MotionCard>
                </li>
              )
            })}
            <li>
              <MotionCard delay={supportFeatures.length * 0.05} tilt={false}>
                <div className="cy-chamfer cy-chamfer-sm flex h-full items-start gap-3 bg-deep/60 p-4 ring-1 ring-inset ring-neon-violet/40">
                  <Users aria-hidden className="mt-0.5 size-5 shrink-0 text-neon-violet" />
                  <div className="flex flex-col gap-1">
                    <span className="font-display text-xs font-semibold uppercase tracking-label text-ink">{t("serverInfoCard.communityVibe")}</span>
                    <span className="text-sm text-ink-dim">{t("serverInfoCard.communityVibeDesc")}</span>
                  </div>
                </div>
              </MotionCard>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-label text-ink-mute">{t("serverInfoCard.otherFeatures")}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {profile.features.map((feature) => (
              <li key={feature.en} className="flex items-center gap-3 text-sm text-ink-dim">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-neon" />
                {pick(feature)}
              </li>
            ))}
          </ul>
        </div>
        <p className="font-mono text-xs text-ink-mute">{t("serverInfoCard.lastChecked", { date: formatDate(profile.meta.checkedAt) })}</p>
      </CardContent>
    </Card>
  )
}
