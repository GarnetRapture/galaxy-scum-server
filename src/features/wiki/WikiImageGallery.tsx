import { ExternalLink, ImageIcon, SearchX } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  ExternalAnchor,
  Pagination,
} from "@/components/ui"
import { useLanguage } from "@/i18n"
import type { ScumWikiCatalog } from "@/shared/schemas/scum-wiki-catalog.schema"
import { PAGINATION } from "@/shared/types/constants"
import { paginate } from "@/shared/utils/paginate"

export type WikiImageGalleryProps = {
  images: readonly ScumWikiCatalog["cachedImages"][number][]
  page: number
  onPageChange: (page: number) => void
}

export function WikiImageGallery({ images, page, onPageChange }: WikiImageGalleryProps) {
  const { t, formatNumber } = useLanguage()
  const { items, pagination } = paginate(images, page, PAGINATION.DEFAULT_PAGE_SIZE)

  return (
    <div className="flex flex-col gap-6">
      <p className="font-mono text-xs uppercase tracking-label text-ink-dim">{t("wiki.resultCount", { count: formatNumber(images.length) })}</p>
      {items.length === 0 ? (
        <EmptyState icon={SearchX} title={t("wiki.noResults")} description={t("wiki.noResultsDesc")} />
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {items.map((image) => (
            <li key={image.localSrc}>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="cy-chamfer group flex w-full cursor-zoom-in flex-col overflow-hidden bg-panel text-left ring-1 ring-inset ring-line transition-colors duration-300 ease-cyber hover:ring-neon/60 focus-visible:ring-2 focus-visible:ring-neon-yellow focus-visible:outline-none"
                  >
                    <span className="grid aspect-square place-items-center bg-deep p-4">
                      <img src={image.localSrc} alt={image.name} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 ease-cyber group-hover:scale-105" />
                    </span>
                    <span lang="en" className="flex items-center gap-2 truncate px-3 py-2 font-mono text-xs text-ink-dim">
                      <ImageIcon aria-hidden className="size-3.5 shrink-0 text-neon" />
                      <span className="truncate">{image.name}</span>
                    </span>
                  </button>
                </DialogTrigger>
                <DialogContent closeLabel={t("common.close")} className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle lang="en" className="normal-case">
                      {image.name}
                    </DialogTitle>
                    <DialogDescription>{t("wiki.imageMeta", { mime: image.mime, size: formatNumber(image.size) })}</DialogDescription>
                  </DialogHeader>
                  <div className="grid place-items-center bg-deep p-6 ring-1 ring-inset ring-line">
                    <img src={image.localSrc} alt={image.name} className="max-h-[60dvh] max-w-full object-contain" />
                  </div>
                  <ExternalAnchor
                    href={image.sourceUrl}
                    className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-label text-neon transition-colors hover:text-neon-violet"
                  >
                    {t("wiki.openOriginal")}
                    <ExternalLink aria-hidden className="size-4" />
                  </ExternalAnchor>
                </DialogContent>
              </Dialog>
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
