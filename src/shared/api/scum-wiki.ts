import { queryOptions } from "@tanstack/react-query"
import { scumWikiCatalogSchema, type ScumWikiCatalog } from "@/shared/schemas/scum-wiki-catalog.schema"
import { API_CONFIG } from "@/shared/types/constants"
import { resolveAssetUrl } from "@/shared/utils/asset-url"

export async function getScumWikiCatalog(signal: AbortSignal): Promise<ScumWikiCatalog> {
  const response = await fetch(resolveAssetUrl("/assets/scum/wiki/scum-wiki-catalog.json"), {
    signal: AbortSignal.any([signal, AbortSignal.timeout(API_CONFIG.TIMEOUT)]),
  })
  if (!response.ok) {
    throw new Error("SCUM 위키 카탈로그를 불러올 수 없습니다.")
  }

  const payload: unknown = await response.json()
  return scumWikiCatalogSchema.parse(payload)
}

export const scumWikiCatalogQuery = queryOptions({
  queryKey: ["scum-wiki-catalog"],
  queryFn: ({ signal }) => getScumWikiCatalog(signal),
})
