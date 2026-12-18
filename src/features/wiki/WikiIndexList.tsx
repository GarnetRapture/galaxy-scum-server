import { ExternalLink, SearchX, type LucideIcon } from "lucide-react"
import { EmptyState, ExternalAnchor, Pagination } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { PAGINATION } from "@/shared/types/constants"
import { paginate } from "@/shared/utils/paginate"

export type WikiIndexEntry = {
  key: string
  label: string
  url: string
}

export type WikiIndexListProps = {
  entries: readonly WikiIndexEntry[]
  icon: LucideIcon
  page: number
  onPageChange: (page: number) => void
}

export function WikiIndexList({ entries, icon: Icon, page, onPageChange }: WikiIndexListProps) {
  const { t, formatNumber } = useLanguage()
  const { items, pagination } = paginate(entries, page, PAGINATION.DEFAULT_PAGE_SIZE)

  return (
    <div className="flex flex-col gap-6">
      <p className="font-mono text-xs uppercase tracking-label text-ink-dim">{t("wiki.resultCount", { count: formatNumber(entries.length) })}</p>
      {items.length === 0 ? (
        <EmptyState icon={SearchX} title={t("wiki.noResults")} description={t("wiki.noResultsDesc")} />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((entry) => (
            <li key={entry.key}>
              <ExternalAnchor
                href={entry.url}
                className="cy-chamfer cy-chamfer-sm group flex items-center gap-3 bg-panel px-4 py-3 text-sm text-ink ring-1 ring-inset ring-line transition-colors duration-300 ease-cyber hover:text-neon hover:ring-neon/50"
              >
                <Icon aria-hidden className="size-4 shrink-0 text-neon" />
                <span lang="en" className="min-w-0 flex-1 truncate">
                  {entry.label}
                </span>
                <ExternalLink aria-hidden className="size-3.5 shrink-0 text-ink-mute transition-colors group-hover:text-neon" />
              </ExternalAnchor>
            </li>
          ))}
        </ul>
      )}
      <Pagination
        pagination={pagination}
        onPageChange={onPageChange}
        previousLabel={t("common.previousPage")}
        nextLabel={t("common.nextPage")}
        pageLabel={(pageNumber) => t("common.pageNumber", { page: formatNumber(pageNumber) })}
      />
    </div>
  )
}
