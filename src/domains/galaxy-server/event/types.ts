/**
 * 갤럭시 서버 이벤트 타입 정의
 */

import type { LocalizedText, VerifiableContentMeta } from "@/shared/types"

export const GALAXY_EVENT_TYPES = ["weekend", "special", "experience"] as const

export type GalaxyServerEventType = (typeof GALAXY_EVENT_TYPES)[number]

export const GALAXY_EVENT_STATUSES = ["live", "upcoming", "ended"] as const

export type GalaxyServerEventStatus = (typeof GALAXY_EVENT_STATUSES)[number]

export type GalaxyServerEvent = {
  id: string
  type: GalaxyServerEventType
  title: LocalizedText
  description: LocalizedText
  schedule: {
    startDate: string
    endDate: string
    time?: string
  }
  reward?: LocalizedText
  meta: VerifiableContentMeta
}

export type ScheduledGalaxyServerEvent = GalaxyServerEvent & {
  status: GalaxyServerEventStatus
}

export type EventFilter = {
  type?: GalaxyServerEventType
  status?: GalaxyServerEventStatus
}
