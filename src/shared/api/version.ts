/**
 * SCUM 버전 정보 API
 * src/data/current-version.data.ts의 데이터를 반환하는 레이어
 */

import { queryOptions } from "@tanstack/react-query"
import { versionInfo } from "@/data/current-version.data"
import type { VersionInfo } from "@/domains/scum/version/types"

export function getVersionInfo(): Promise<VersionInfo> {
  return Promise.resolve(versionInfo)
}

export const versionInfoQuery = queryOptions({
  queryKey: ["version-info"],
  queryFn: getVersionInfo,
})
