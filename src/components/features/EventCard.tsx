import { CalendarDays, Circle, CircleDot, Gift } from "lucide-react"
import { MotionCard } from "@/components/motion"
import { Avatar, Badge, Card, CardContent, CardDescription, CardTitle } from "@/components/ui"
import type { GalaxyServerEventStatus, ScheduledGalaxyServerEvent } from "@/domains/galaxy-server/event/types"
import { useLanguage } from "@/i18n"
import { GALAXY_SERVER, type UiTone } from "@/shared/types/constants"
import { initialsOf } from "@/shared/utils/initials"

const EVENT_STATUS_TONES: Record<GalaxyServerEventStatus, UiTone> = {
  live: "green",
  upcoming: "yellow",
  ended: "muted",
}

export type EventCardProps = {
  event: ScheduledGalaxyServerEvent
  index?: number
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  const { t, pick, formatDate } = useLanguage()
  const StatusIcon = event.status === "live" ? CircleDot : Circle

  return (
    <MotionCard delay={index * 0.06} tilt={false}>
      <Card interactive className={event.status === "live" ? "ring-neon-green/60" : undefined}>
        <CardContent>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={EVENT_STATUS_TONES[event.status]}>
              <StatusIcon aria-hidden className={event.status === "live" ? "animate-pulse" : undefined} />
              {t(`events.status.${event.status}`)}
            </Badge>
            <Badge tone="muted">{t(`events.type.${event.type}`)}</Badge>
          </div>
          <CardTitle className="text-lg">{pick(event.title)}</CardTitle>
          <CardDescription>{pick(event.description)}</CardDescription>
          <dl className="grid gap-3 border-t border-line pt-4 text-sm text-ink-dim sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-neon" />
              <div>
                <dt className="sr-only">{t("events.scheduleLabel")}</dt>
                <dd className="font-mono text-xs">
                  {formatDate(event.schedule.startDate)} – {formatDate(event.schedule.endDate)}
                  {event.schedule.time === undefined ? null : ` · ${event.schedule.time}`}
                </dd>
              </div>
            </div>
            {event.reward === undefined ? null : (
              <div className="flex items-start gap-2">
                <Gift aria-hidden className="mt-0.5 size-4 shrink-0 text-neon-violet" />
                <div>
                  <dt className="sr-only">{t("events.rewardLabel")}</dt>
                  <dd>{pick(event.reward)}</dd>
                </div>
              </div>
            )}
          </dl>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-label text-ink-mute">
            <Avatar fallback={initialsOf(GALAXY_SERVER.NOTICE_AUTHOR)} size="sm" />
            {t("events.authorLabel", { name: GALAXY_SERVER.NOTICE_AUTHOR })}
          </p>
        </CardContent>
      </Card>
    </MotionCard>
  )
}
