/**
 * 갤럭시 서버 프로필 타입 정의
 */

import type { LocalizedText, VerifiableContentMeta } from "@/shared/types"

// ============================================================================
// 갤럭시 서버 프로필
// ============================================================================

export type GalaxyServerProfile = {
  // 기본 정보
  name: LocalizedText
  searchKeywords: string[]
  roomTitle: string
  playStyle: "PVE" // PVE 전용

  // 운영 정보
  sinceYear: 2021
  discordInviteUrl: string
  serverAddress: string
  serverHost: string
  serverPort: number
  adminDiscordName: string

  // 특징
  features: LocalizedText[]

  // 시스템 활성화 상태
  welcomePackEnabled: boolean
  vehicleRentalEnabled: boolean
  newbieGuideEnabled: boolean
  weekendEventsEnabled: boolean

  // 메타데이터
  meta: VerifiableContentMeta
}
