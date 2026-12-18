import { queryOptions } from "@tanstack/react-query"
import { galaxyEvents } from "@/data/galaxy-events.data"
import type {
  GalaxyServerEvent,
  GalaxyServerEventStatus,
  ScheduledGalaxyServerEvent,
} from "@/domains/galaxy-server/event/types"
import { GALAXY_SERVER } from "@/shared/types/constants"

const SERVER_DATE_FORMAT = new Intl.DateTimeFormat("en-CA", {
  timeZone: GALAXY_SERVER.TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

export function serverDateOf(instant: Date): string {
  return SERVER_DATE_FORMAT.format(instant)
}

export function resolveEventStatus(schedule: GalaxyServerEvent["schedule"], serverDate: string): GalaxyServerEventStatus {
  if (serverDate < schedule.startDate) {
    return "upcoming"
  }
  if (serverDate > schedule.endDate) {
    return "ended"
  }
  return "live"
}

export function getGalaxyEvents(): Promise<ScheduledGalaxyServerEvent[]> {
  const serverDate = serverDateOf(new Date())
  return Promise.resolve(
    galaxyEvents
      .map((event) => ({ ...event, status: resolveEventStatus(event.schedule, serverDate) }))
      .toSorted((left, right) => right.schedule.startDate.localeCompare(left.schedule.startDate)),
  )
}

export const galaxyEventsQuery = queryOptions({
  queryKey: ["galaxy-events"],
  queryFn: getGalaxyEvents,
})
