import type { PaginationMeta } from "@/shared/types"

export type PagedSlice<Item> = {
  items: Item[]
  pagination: PaginationMeta
}

export function paginate<Item>(source: readonly Item[], requestedPage: number, pageSize: number): PagedSlice<Item> {
  const totalPages = Math.max(1, Math.ceil(source.length / pageSize))
  const page = Math.min(Math.max(1, requestedPage), totalPages)
  const start = (page - 1) * pageSize
  return {
    items: source.slice(start, start + pageSize),
    pagination: { page, pageSize, total: source.length, totalPages, hasMore: page < totalPages },
  }
}
