/**
 * 갤럭시 서버 정보 타입 정의
 */

import type { DangerLevel, LocalizedText, VerifiableContentMeta } from "@/shared/types"

export type ServerRuleGroup = {
  id: string
  category: LocalizedText
  rules: LocalizedText[]
}

export type WelcomePack = {
  description: LocalizedText
  items: LocalizedText[]
  meta: VerifiableContentMeta
}

export type VehicleRentalPolicy = {
  description: LocalizedText
  process: LocalizedText
  returnPolicy: LocalizedText
  meta: VerifiableContentMeta
}

export type NewbieCareProgram = {
  description: LocalizedText
  duration: LocalizedText
  topics: LocalizedText[]
  process: LocalizedText
  meta: VerifiableContentMeta
}

export type FarmingAreaLevel = "starter" | "beginner" | "intermediate" | "advanced" | "endgame"

export type FarmingArea = {
  id: string
  level: FarmingAreaLevel
  locations: LocalizedText[]
  description: LocalizedText
  rewards: LocalizedText[]
  recommendation: LocalizedText
  danger: DangerLevel
}

export type DiscordChannel = {
  id: string
  name: LocalizedText
  purpose: LocalizedText
}

export type JoinStep = {
  id: string
  title: LocalizedText
  description: LocalizedText
}

export type NoticeContact = {
  responsibilities: LocalizedText[]
  contactMethod: LocalizedText
}

export type ServerInfoSection = {
  welcomePack: WelcomePack
  vehicleRental: VehicleRentalPolicy
  newbieCare: NewbieCareProgram
  farmingAreas: FarmingArea[]
  discordChannels: DiscordChannel[]
  notice: NoticeContact
  joinProcess: JoinStep[]
  ruleGroups: ServerRuleGroup[]
  meta: VerifiableContentMeta
}
