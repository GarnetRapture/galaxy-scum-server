import type { DangerLevel, LocalizedText, VerifiableContentMeta } from "@/shared/types"

export type CoreMechanic = {
  id: string
  name: LocalizedText
  description: LocalizedText
  importance: "essential" | "important" | "optional"
}

export type LocationTier = {
  id: string
  name: LocalizedText
  tier: LocalizedText
  description: LocalizedText
  resources: LocalizedText[]
  threats: LocalizedText[]
  danger: DangerLevel
}

export type WeaponTypeGroup = {
  id: string
  category: LocalizedText
  examples: LocalizedText[]
}

export type GameOverview = {
  title: string
  developer: string
  publisher: string
  platform: LocalizedText
  genre: LocalizedText
  releaseDate: string
  description: LocalizedText
  coreMechanics: CoreMechanic[]
  locations: LocationTier[]
  weaponTypes: WeaponTypeGroup[]
  animals: LocalizedText[]
  meta: VerifiableContentMeta
}
