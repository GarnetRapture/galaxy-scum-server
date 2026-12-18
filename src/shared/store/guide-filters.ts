import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { GuideUrlQuery } from "@/shared/schemas/guide-search.schema"

export const EMPTY_GUIDE_FILTERS: GuideUrlQuery = { query: "", category: undefined, priority: 0 }

export type GuideFiltersState = {
  lastFilters: GuideUrlQuery
  rememberFilters: (filters: GuideUrlQuery) => void
}

export const useGuideFiltersStore = create<GuideFiltersState>()(
  persist(
    (set) => ({
      lastFilters: EMPTY_GUIDE_FILTERS,
      rememberFilters: (filters) => set({ lastFilters: filters }),
    }),
    {
      name: "guide-filters-store",
    }
  )
)
