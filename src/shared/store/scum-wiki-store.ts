import { create } from "zustand"
import { PAGINATION } from "@/shared/types/constants"

export const SCUM_WIKI_VIEWS = ["overview", "game", "extracts", "pages", "categories", "images"] as const

export type ScumWikiCatalogView = (typeof SCUM_WIKI_VIEWS)[number]

type ScumWikiStore = {
  query: string
  view: ScumWikiCatalogView
  page: number
  setQuery: (query: string) => void
  setView: (view: ScumWikiCatalogView) => void
  setPage: (page: number) => void
}

export const useScumWikiStore = create<ScumWikiStore>((set) => ({
  query: "",
  view: "overview",
  page: PAGINATION.DEFAULT_PAGE,
  setQuery: (query) => set({ query, page: PAGINATION.DEFAULT_PAGE }),
  setView: (view) => set({ view, page: PAGINATION.DEFAULT_PAGE }),
  setPage: (page) => set({ page }),
}))
