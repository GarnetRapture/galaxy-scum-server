/**
 * 공용 상수 정의
 */

import { resolveAssetUrl } from "@/shared/utils/asset-url"
import type { BeginnerPriority, LocalizedText, SourceReliability, VerificationStatus } from "./index"

// ============================================================================
// API 설정
// ============================================================================

export const API_CONFIG = {
  TIMEOUT: 30_000,
  RETRIES: 1,
  CACHE_MAX_AGE: 5 * 60 * 1000,
  CACHE_GC_TIME: 10 * 60 * 1000,
} as const

// ============================================================================
// 페이지네이션 설정
// ============================================================================

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const

// ============================================================================
// 정보 확인 주기
// ============================================================================

export const REVIEW_CADENCE: Partial<Record<SourceReliability, LocalizedText>> = {
  steam: { ko: "월 1회 확인", en: "Checked monthly" },
  wiki: { ko: "분기 1회 확인", en: "Checked quarterly" },
  community: { ko: "분기 1회 확인", en: "Checked quarterly" },
  "server-local": { ko: "월 1회 확인", en: "Checked monthly" },
}

export type UiTone = "neon" | "yellow" | "green" | "orange" | "red" | "violet" | "muted"

export const VERIFICATION_TONES: Record<VerificationStatus, UiTone> = {
  verified: "green",
  partial: "yellow",
  "needs-review": "orange",
  deprecated: "red",
  "server-local-only": "neon",
}

// ============================================================================
// 갤럭시 서버 설정
// ============================================================================

export const GALAXY_SERVER = {
  NAME: "갤럭시 서버",
  SEARCH_KEYWORDS: ["갤럭시", "KOR_", "kor_galaxy"],
  ROOM_TITLE: "KOR_PVE 갤럭시 since2021 경험치이벤트[디코상점-웰컴팩-직장인뉴비환영]",
  PLAY_STYLE: "PVE",
  DISCORD_URL: "https://discord.gg/VeNFX3CAwZ",
  SERVER_HOST: "121.137.41.200",
  SERVER_PORT: 7002,
  SERVER_ADDRESS: "121.137.41.200:7002",
  NOTICE_AUTHOR: "Galaxy Notice",
  SITE_CREATOR: "Nekoi",
  SINCE_YEAR: 2021,
  TIME_ZONE: "Asia/Seoul",
} as const

export const GALAXY_BRAND_ASSETS = {
  LOGO: resolveAssetUrl("/assets/brand/scum-galaxy-logo.svg"),
  WORDMARK: resolveAssetUrl("/assets/brand/scum-galaxy-wordmark.svg"),
  FAVICON: resolveAssetUrl("/favicon.svg"),
} as const

// ============================================================================
// 콘텐츠 카테고리 그룹
// ============================================================================

export const CATEGORY_GROUPS = {
  BEGINNER: [
    "beginnerGuide",
    "character",
    "skill",
    "metabolism",
    "health",
    "injury",
  ],
  RESOURCE_MANAGEMENT: ["looting", "crafting", "weapon"],
  PRODUCTIVITY: ["combat", "hunting", "fishing", "cooking", "farming"],
  BASE_AND_MOVEMENT: ["baseBuilding", "vehicle", "trader", "fame"],
  LOCATION_AND_DANGER: ["location", "bunker", "radiation", "contamination", "enemy"],
  METAGAME: ["quest", "cargoDrop", "patchNotes"],
  GALAXY_SERVER: [
    "galaxyServer",
    "galaxyEvent",
    "galaxyDiscordShop",
    "galaxyAdminContact",
    "galaxyRulesEnforcement",
  ],
} as const

export const PRIORITY_TONES: Record<BeginnerPriority, UiTone> = {
  1: "red",
  2: "orange",
  3: "neon",
  4: "muted",
  5: "violet",
}
