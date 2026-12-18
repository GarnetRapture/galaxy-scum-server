import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { CalendarX2 } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { EventCard } from "@/components/features"
import { EmptyState, MetricStrip, PageHeader, Section, SegmentedControl, Skeleton, type Metric, type SegmentedOption } from "@/components/ui"
import {
  GALAXY_EVENT_STATUSES,
  GALAXY_EVENT_TYPES,
  type GalaxyServerEventStatus,
  type GalaxyServerEventType,
} from "@/domains/galaxy-server/event/types"
import { PageMeta } from "@/features/layout/PageMeta"
import { DiscordCta } from "@/features/server-landing/DiscordCta"
import { useLanguage } from "@/i18n"
import { galaxyEventsQuery } from "@/shared/api/galaxy-events"
import { EASE_CYBER } from "@/shared/motion/tokens"

type TypeFilter = "all" | GalaxyServerEventType

type StatusFilter = "all" | GalaxyServerEventStatus

const TYPE_FILTERS: readonly TypeFilter[] = ["all", ...GALAXY_EVENT_TYPES]

const STATUS_FILTERS: readonly StatusFilter[] = ["all", ...GALAXY_EVENT_STATUSES]

export function EventsPage() {
  const { t, formatNumber } = useLanguage()
  const { data: events, isPending, isError } = useQuery(galaxyEventsQuery)
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all")
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")

  const scheduledEvents = events ?? []
  const metrics: Metric[] = [
    { id: "total", label: t("events.metrics.total"), value: scheduledEvents.length },
    ...GALAXY_EVENT_STATUSES.map((status) => ({
      id: status,
      label: t(`events.status.${status}`),
      value: scheduledEvents.filter((event) => event.status === status).length,
    })),
  ]
  const typeOptions: SegmentedOption<TypeFilter>[] = TYPE_FILTERS.map((value) => ({
    value,
    label: value === "all" ? t("events.all") : t(`events.type.${value}`),
  }))
  const statusOptions: SegmentedOption<StatusFilter>[] = STATUS_FILTERS.map((value) => ({
    value,
    label: value === "all" ? t("events.all") : t(`events.status.${value}`),
  }))
  const visibleEvents = scheduledEvents.filter(
    (event) => (typeFilter === "all" || event.type === typeFilter) && (statusFilter === "all" || event.status === statusFilter),
  )

  return (
    <>
      <PageMeta route="events" />
      <PageHeader eyebrow={t("events.kicker")} title={t("events.title")} description={t("events.subtitle")} />
      <Section>
        <MetricStrip metrics={metrics} format={formatNumber} />
        <div className="flex flex-wrap items-center gap-4">
          <SegmentedControl value={typeFilter} options={typeOptions} onValueChange={setTypeFilter} label={t("events.typeFilterLabel")} />
          <SegmentedControl value={statusFilter} options={statusOptions} onValueChange={setStatusFilter} label={t("events.statusFilterLabel")} />
        </div>
        {isPending ? (
          <Skeleton className="h-72 w-full" />
        ) : isError ? (
          <EmptyState icon={CalendarX2} tone="danger" title={t("events.loadError")} description={t("events.discordHint")} />
        ) : visibleEvents.length === 0 ? (
          <EmptyState icon={CalendarX2} title={t("events.noEvents")} description={t("events.discordHint")} />
        ) : (
          <motion.div layout className="grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: EASE_CYBER }}
                >
                  <EventCard event={event} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Section>
      <Section className="pt-0">
        <DiscordCta />
      </Section>
    </>
  )
}

export default EventsPage
