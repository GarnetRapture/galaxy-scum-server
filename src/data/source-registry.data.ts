import type { SourceRef } from "@/shared/types"
import { GALAXY_SERVER } from "@/shared/types/constants"
import { VERSION_CHECKED_AT, versionHistory } from "./current-version.data"
import { SCUM_STEAM_STORE_URL, steamNewsUrl } from "./steam-news"

export const INITIAL_SOURCE_CHECKED_AT = "2026-07-05T00:00:00Z"

const staticSources: SourceRef[] = [
  {
    id: "source-scum-steam-store",
    title: "SCUM — Steam Store",
    url: SCUM_STEAM_STORE_URL,
    reliability: "steam",
    checkedAt: VERSION_CHECKED_AT,
  },
  {
    id: "source-scum-wiki-gg",
    title: "Scum Wiki (scum.wiki.gg)",
    url: "https://scum.wiki.gg/",
    reliability: "wiki",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-scum-into-wild-wildlife",
    title: "Scum Wiki — Animals",
    url: "https://scum.wiki.gg/wiki/Animals",
    reliability: "wiki",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-steamdb-scum-assets-2026-06-30",
    title: "SteamDB — SCUM store assets",
    reliability: "steam",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-patchtracker-scum-2026-06-30",
    title: "PatchTracker — SCUM",
    url: "https://patchtracker.gg/scum",
    reliability: "community",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-scum-fandom-attributes",
    title: "SCUM Fandom Wiki — Attributes",
    reliability: "wiki",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-scum-fandom-skills",
    title: "SCUM Fandom Wiki — Skills",
    reliability: "wiki",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-splashdamage-scum-june-2026",
    title: "Splash Damage — SCUM June 2026",
    reliability: "unverified",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-scum-missions-pdf-local",
    title: "SCUM Missions info_번역추가.pdf",
    reliability: "community",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-galaxy-server-local-2026-07-05",
    title: "Galaxy Notice — Discord",
    url: GALAXY_SERVER.DISCORD_URL,
    reliability: "server-local",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-galaxy-discord-event-2025-08-15",
    title: "Galaxy Discord — 2025-08-15",
    url: GALAXY_SERVER.DISCORD_URL,
    reliability: "server-local",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-galaxy-discord-event-2025-11-23",
    title: "Galaxy Discord — 2025-11-23",
    url: GALAXY_SERVER.DISCORD_URL,
    reliability: "server-local",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
  {
    id: "source-galaxy-discord-current-notice",
    title: "Galaxy Discord — Notice",
    url: GALAXY_SERVER.DISCORD_URL,
    reliability: "server-local",
    checkedAt: INITIAL_SOURCE_CHECKED_AT,
  },
]

const steamNewsSources: SourceRef[] = versionHistory.map((update): SourceRef => ({
  id: update.sourceId,
  title: update.kind === "hotfix" ? update.updateName : `${update.updateName} | ${update.versionNumber}`,
  url: steamNewsUrl(update.newsGid),
  reliability: "steam",
  checkedAt: VERSION_CHECKED_AT,
}))

export const SOURCE_REFS: ReadonlyMap<string, SourceRef> = new Map(
  [...staticSources, ...steamNewsSources].map((source) => [source.id, source]),
)

export function getSourceRefs(ids: readonly string[]): SourceRef[] {
  return ids.map((id) => {
    const source = SOURCE_REFS.get(id)
    if (source === undefined) {
      throw new Error(`Unregistered source id: ${id}`)
    }
    return source
  })
}
