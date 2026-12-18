import { useQuery } from "@tanstack/react-query"
import { DatabaseZap, ExternalLink, Layers3, Library } from "lucide-react"
import { SearchBar, WikiHubCard } from "@/components/features"
import { AnimatedList } from "@/components/motion"
import {
  Button,
  EmptyState,
  ExternalAnchor,
  HeaderMedia,
  MetricStrip,
  PageHeader,
  Section,
  SegmentedControl,
  type Metric,
  type SegmentedOption,
} from "@/components/ui"
import { scumWikiHubSections, scumWikiSource } from "@/data/scum-wiki-hub.data"
import { PageMeta } from "@/features/layout/PageMeta"
import { PageSkeleton } from "@/features/loading/LoadingSkeleton"
import { GameOverviewPanel } from "@/features/wiki/GameOverviewPanel"
import { WikiExtractGrid, type WikiExtract } from "@/features/wiki/WikiExtractGrid"
import { WikiImageGallery } from "@/features/wiki/WikiImageGallery"
import { WikiIndexList } from "@/features/wiki/WikiIndexList"
import { useLanguage } from "@/i18n"
import { scumWikiCatalogQuery } from "@/shared/api/scum-wiki"
import { SCUM_WIKI_VIEWS, useScumWikiStore, type ScumWikiCatalogView } from "@/shared/store/scum-wiki-store"

export function WikiPage() {
  const { t, formatNumber, formatDate } = useLanguage()
  const query = useScumWikiStore((state) => state.query)
  const view = useScumWikiStore((state) => state.view)
  const page = useScumWikiStore((state) => state.page)
  const setQuery = useScumWikiStore((state) => state.setQuery)
  const setView = useScumWikiStore((state) => state.setView)
  const setPage = useScumWikiStore((state) => state.setPage)
  const { data: catalog, isPending, isError } = useQuery(scumWikiCatalogQuery)

  const normalizedQuery = query.trim().toLowerCase()
  const matchesQuery = (value: string) => value.toLowerCase().includes(normalizedQuery)
  const viewOptions: SegmentedOption<ScumWikiCatalogView>[] = SCUM_WIKI_VIEWS.map((value) => ({ value, label: t(`wiki.views.${value}`) }))

  const metrics: Metric[] =
    catalog === undefined
      ? []
      : [
          { id: "pages", label: t("wiki.metrics.pages"), value: catalog.counts.pages },
          { id: "categories", label: t("wiki.metrics.categories"), value: catalog.counts.categories },
          { id: "images", label: t("wiki.metrics.images"), value: catalog.counts.images },
          { id: "cached", label: t("wiki.metrics.cachedImages"), value: catalog.counts.cachedImages },
        ]
  const extracts: WikiExtract[] =
    catalog === undefined
      ? []
      : Object.entries(catalog.featuredExtracts)
          .filter(([title, text]) => matchesQuery(title) || matchesQuery(text))
          .map(([title, text]) => ({ title, text, url: catalog.pages.find((wikiPage) => wikiPage.title === title)?.url }))
          .toSorted((left, right) => left.title.localeCompare(right.title))

  return (
    <>
      <PageMeta route="wiki" />
      <PageHeader
        eyebrow={t("wiki.kicker")}
        title={t("wiki.title")}
        description={t("wiki.description")}
        media={<HeaderMedia src={scumWikiSource.logo} alt={scumWikiSource.name} fit="contain" />}
      >
        <p className="font-mono text-xs uppercase tracking-label text-ink-dim">
          {catalog === undefined
            ? t("wiki.sourceChecked", { name: scumWikiSource.name, date: formatDate(scumWikiSource.checkedAt) })
            : t("wiki.sourceSynced", { name: catalog.source.name, date: formatDate(catalog.source.syncedAt) })}
        </p>
        <Button asChild variant="outline" className="self-start">
          <ExternalAnchor href={scumWikiSource.url}>
            {t("wiki.openOriginal")}
            <ExternalLink aria-hidden />
          </ExternalAnchor>
        </Button>
      </PageHeader>

      <Section>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <SegmentedControl value={view} options={viewOptions} onValueChange={setView} label={t("wiki.viewLabel")} />
          <SearchBar
            value={query}
            onValueChange={setQuery}
            label={t("wiki.searchLabel")}
            placeholder={t("wiki.searchPlaceholder")}
            clearLabel={t("common.clearSearch")}
            className="xl:w-96"
          />
        </div>

        {view === "game" ? (
          <GameOverviewPanel />
        ) : isPending ? (
          <PageSkeleton />
        ) : isError ? (
          <EmptyState icon={DatabaseZap} tone="danger" title={t("wiki.loadError")} description={t("wiki.loadErrorDesc")} />
        ) : view === "overview" ? (
          <>
            <MetricStrip metrics={metrics} format={formatNumber} />
            <AnimatedList
              className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
              items={scumWikiHubSections.map((section) => ({
                id: section.id,
                content: <WikiHubCard section={section} extract={catalog.featuredExtracts[section.sourceTitle]} />,
              }))}
            />
          </>
        ) : view === "extracts" ? (
          <WikiExtractGrid extracts={extracts} sourceName={catalog.source.name} />
        ) : view === "pages" ? (
          <WikiIndexList
            icon={Library}
            page={page}
            onPageChange={setPage}
            entries={catalog.pages
              .filter((wikiPage) => matchesQuery(wikiPage.title))
              .map((wikiPage) => ({ key: `${wikiPage.pageid ?? wikiPage.title}`, label: wikiPage.title, url: wikiPage.url }))}
          />
        ) : view === "categories" ? (
          <WikiIndexList
            icon={Layers3}
            page={page}
            onPageChange={setPage}
            entries={catalog.categories
              .filter((category) => matchesQuery(category.name))
              .map((category) => ({ key: category.name, label: category.name, url: category.url }))}
          />
        ) : (
          <WikiImageGallery images={catalog.cachedImages.filter((image) => matchesQuery(image.name))} page={page} onPageChange={setPage} />
        )}
      </Section>
    </>
  )
}

export default WikiPage
