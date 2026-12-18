/**
 * 가이드 API
 */

import { queryOptions } from "@tanstack/react-query"
import { getGuideById, getGuideBySlug, getGuidesData } from "@/data/guides.data"
import type { GuideEntry, GuideSearchFilter } from "@/domains/scum/guides/types"

const RELATED_GUIDE_LIMIT = 3

export function searchGuides(filters: GuideSearchFilter): Promise<GuideEntry[]> {
  return Promise.resolve(getGuidesData(filters))
}

export function getGuideDetail(idOrSlug: string): Promise<GuideEntry | null> {
  return Promise.resolve(getGuideById(idOrSlug) ?? getGuideBySlug(idOrSlug) ?? null)
}

export function guidesSearchQuery(filters: GuideSearchFilter) {
  return queryOptions({
    queryKey: ["guides", filters],
    queryFn: () => searchGuides(filters),
  })
}

export function guideDetailQuery(idOrSlug: string) {
  return queryOptions({
    queryKey: ["guide", idOrSlug],
    queryFn: () => getGuideDetail(idOrSlug),
  })
}

export function relatedGuidesQuery(guide: GuideEntry) {
  return queryOptions({
    queryKey: ["related-guides", guide.id],
    queryFn: () => getRelatedGuides(guide),
  })
}

export function getRelatedGuides(guide: GuideEntry): Promise<GuideEntry[]> {
  const related = (guide.relatedGuideIds ?? []).slice(0, RELATED_GUIDE_LIMIT).flatMap((id) => {
    const relatedGuide = getGuideById(id)
    return relatedGuide === undefined ? [] : [relatedGuide]
  })
  return Promise.resolve(related)
}
