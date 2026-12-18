import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "./Button"
import { cn } from "@/shared/utils/cn"
import type { PaginationMeta } from "@/shared/types"

const VISIBLE_PAGE_COUNT = 5

export type PaginationProps = {
  pagination: PaginationMeta
  onPageChange: (page: number) => void
  previousLabel: string
  nextLabel: string
  pageLabel: (page: number) => string
  className?: string
}

function visiblePages(page: number, totalPages: number): number[] {
  const count = Math.min(VISIBLE_PAGE_COUNT, totalPages)
  const start = Math.min(Math.max(1, page - Math.floor(count / 2)), totalPages - count + 1)
  return Array.from({ length: count }, (_, index) => start + index)
}

export function Pagination({ pagination, onPageChange, previousLabel, nextLabel, pageLabel, className }: PaginationProps) {
  const { page, totalPages } = pagination

  if (totalPages <= 1) {
    return null
  }

  return (
    <nav data-slot="pagination" className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      <Button variant="ghost" size="icon" onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label={previousLabel}>
        <ChevronLeft aria-hidden />
      </Button>
      {visiblePages(page, totalPages).map((pageNumber) => (
        <Button
          key={pageNumber}
          variant={pageNumber === page ? "primary" : "outline"}
          size="icon"
          onClick={() => onPageChange(pageNumber)}
          aria-label={pageLabel(pageNumber)}
          aria-current={pageNumber === page ? "page" : undefined}
          className="font-mono"
        >
          {pageNumber}
        </Button>
      ))}
      <Button variant="ghost" size="icon" onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label={nextLabel}>
        <ChevronRight aria-hidden />
      </Button>
    </nav>
  )
}
