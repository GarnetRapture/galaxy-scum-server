/**
 * 갤럭시 서버 정보 API
 * src/domains/galaxy-server/profile/galaxy-server-profile.data.ts의 데이터를 반환
 */

import { queryOptions } from "@tanstack/react-query"
import { galaxyServerInfo } from "@/data/galaxy-server-info"
import { galaxyServerProfile } from "@/domains/galaxy-server/profile/galaxy-server-profile.data"
import type { GalaxyServerProfile } from "@/domains/galaxy-server/profile/types"
import type { ServerInfoSection } from "@/domains/galaxy-server/server-info/types"

export function getGalaxyServerProfile(): Promise<GalaxyServerProfile> {
  return Promise.resolve(galaxyServerProfile)
}

export const galaxyServerProfileQuery = queryOptions({
  queryKey: ["galaxy-server-profile"],
  queryFn: getGalaxyServerProfile,
})

export function getGalaxyServerInfo(): Promise<ServerInfoSection> {
  return Promise.resolve(galaxyServerInfo)
}

export const galaxyServerInfoQuery = queryOptions({
  queryKey: ["galaxy-server-info"],
  queryFn: getGalaxyServerInfo,
})
