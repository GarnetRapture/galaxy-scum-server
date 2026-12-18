import { useEffect, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { Filter, SearchX, X } from "lucide-react"
import { GuideCard, SearchBar } from "@/components/features"
import { Button, Card, CardContent, EmptyState, PageHeader, Section, SegmentedControl, Tag, type SegmentedOption } from "@/components/ui"
import { GuideListSkeleton } from "@/features/loading/LoadingSkeleton"
import { PageMeta } from "@/features/layout/PageMeta"
import { useLanguage } from "@/i18n"
import { guidesSearchQuery } from "@/shared/api/guides"
import { getCategoryIcon } from "@/shared/constants/icons"
import { GUIDE_FILTER_CATEGORIES, guideUrlQuerySchema, type GuideUrlQuery } from "@/shared/schemas/guide-search.schema"
import { useGuideFiltersStore } from "@/shared/store/guide-filters"
import { BEGINNER_PRIORITIES, CATEGORY_LABELS, PRIORITY_LABELS, isBeginnerPriority, type ScumContentCategory } from "@/shared/types"
import { CATEGORY_GROUPS } from "@/shared/types/constants"
import { cn } from "@/shared/utils/cn"

type GuideFilterCategory = (typeof GUIDE_FILTER_CATEGORIES)[number]

type CategoryGroupKey = keyof typeof CATEGORY_GROUPS

const CATEGORY_GROUP_KEYS: readonly CategoryGroupKey[] = [
  "BEGINNER",
  "RESOURCE_MANAGEMENT",
  "PRODUCTIVITY",
  "BASE_AND_MOVEMENT",
  "LOCATION_AND_DANGER",
  "METAGAME",
  "GALAXY_SERVER",
]

function isGuideFilterCategory(category: string): category is GuideFilterCategory {
  return GUIDE_FILTER_CATEGORIES.some((candidate) => candidate === category)
}

function categoriesOf(group: CategoryGroupKey): GuideFilterCategory[] {
  const members: readonly string[] = CATEGORY_GROUPS[group]
  return members.filter(isGuideFilterCategory)
}

function hasActiveFilters(filters: GuideUrlQuery): boolean {
  return filters.query.length > 0 || filters.category !== undefined || filters.priority > 0
}

function toSearchParams(filters: GuideUrlQuery): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.query.length > 0) {
    params.set("query", filters.query)
  }
  if (filters.category !== undefined) {
    params.set("category", filters.category)
  }
  if (filters.priority > 0) {
    params.set("priority", String(filters.priority))
  }
  return params
}

export function GuidesPage() {
  const { t, pick, formatNumber } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const lastFilters = useGuideFiltersStore((state) => state.lastFilters)
  const rememberFilters = useGuideFiltersStore((state) => state.rememberFilters)
  const restoreAttemptedRef = useRef(false)

  const filters = guideUrlQuerySchema.parse({
    query: searchParams.get("query") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    priority: searchParams.get("priority") ?? undefined,
  })
  const filtersActive = hasActiveFilters(filters)

  useEffect(() => {
    if (restoreAttemptedRef.current) {
      return
    }
    restoreAttemptedRef.current = true
    const restored = guideUrlQuerySchema.parse(lastFilters)
    if (searchParams.size === 0 && hasActiveFilters(restored)) {
      setSearchParams(toSearchParams(restored), { replace: true })
    }
  }, [lastFilters, searchParams, setSearchParams])

  useEffect(() => {
    rememberFilters({ query: filters.query, category: filters.category, priority: filters.priority })
  }, [filters.query, filters.category, filters.priority, rememberFilters])

  const { data: guides, isPending, isError } = useQuery(
    guidesSearchQuery({
      query: filters.query,
      category: filters.category,
      minPriority: isBeginnerPriority(filters.priority) ? filters.priority : undefined,
    }),
  )

  const updateFilters = (next: Partial<GuideUrlQuery>) => {
    setSearchParams(toSearchParams({ ...filters, ...next }), { replace: true })
  }

  const toggleCategory = (category: GuideFilterCategory) => {
    updateFilters({ category: filters.category === category ? undefined : category })
  }

  const clearFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const priorityOptions: SegmentedOption<string>[] = [
    { value: "0", label: t("guides.allPriorities") },
    ...BEGINNER_PRIORITIES.map((priority) => ({ value: String(priority), label: String(priority) })),
  ]

  const categoryLabel = (category: ScumContentCategory) => pick(CATEGORY_LABELS[category])

  return (
    <>
      <PageMeta route="guides" />
      <PageHeader eyebrow={t("guides.kicker")} title={t("guides.title")} description={t("guides.subtitle")} />
      <Section className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <Card surface="strong" className="lg:sticky lg:top-28">
          <CardContent className="gap-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-label text-ink">
                <Filter aria-hidden className="size-4 text-neon" />
                {t("guides.filter")}
              </h2>
              {filtersActive ? (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <X aria-hidden />
                  {t("guides.reset")}
                </Button>
              ) : null}
            </div>

            <SearchBar
              value={filters.query}
              onValueChange={(query) => updateFilters({ query })}
              label={t("guides.keywordSearch")}
              placeholder={t("guides.searchPlaceholder")}
              clearLabel={t("common.clearSearch")}
            />

            <div className="flex flex-col gap-4">
              <p className="font-display text-xs font-semibold uppercase tracking-label text-neon">{t("guides.category")}</p>
              {CATEGORY_GROUP_KEYS.map((group) => {
                const categories = categoriesOf(group)
                if (categories.length === 0) {
                  return null
                }
                return (
                  <div key={group} className="flex flex-col gap-2">
                    <p className="font-mono text-xs uppercase tracking-label text-ink-mute">{t(`guides.groups.${group}`)}</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category) => {
                        const Icon = getCategoryIcon(category)
                        const selected = filters.category === category
                        return (
                          <button
                            key={category}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleCategory(category)}
                            className={cn(
                              "cy-chamfer cy-chamfer-sm inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs ring-1 ring-inset transition-colors duration-300 ease-cyber",
                              selected ? "bg-neon text-void ring-neon" : "bg-deep/60 text-ink-dim ring-line hover:text-neon",
                            )}
                          >
                            <Icon aria-hidden className="size-3.5" />
                            {categoryLabel(category)}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-display text-xs font-semibold uppercase tracking-label text-neon">{t("guides.beginnerPriority")}</p>
              <SegmentedControl
                value={String(filters.priority)}
                options={priorityOptions}
                onValueChange={(value) => updateFilters({ priority: Number(value) })}
                label={t("guides.beginnerPriority")}
              />
              {isBeginnerPriority(filters.priority) ? (
                <p className="text-xs text-ink-dim">
                  {t("guides.priorityAndAbove", { priority: pick(PRIORITY_LABELS[filters.priority]) })}
                </p>
              ) : null}
            </div>

            {filtersActive ? (
              <div className="flex flex-wrap gap-2">
                {filters.query.length > 0 ? (
                  <Tag onRemove={() => updateFilters({ query: "" })} removeLabel={t("common.removeFilter")}>
                    {filters.query}
                  </Tag>
                ) : null}
                {filters.category === undefined ? null : (
                  <Tag onRemove={() => updateFilters({ category: undefined })} removeLabel={t("common.removeFilter")}>
                    {categoryLabel(filters.category)}
                  </Tag>
                )}
                {isBeginnerPriority(filters.priority) ? (
                  <Tag onRemove={() => updateFilters({ priority: 0 })} removeLabel={t("common.removeFilter")}>
                    {pick(PRIORITY_LABELS[filters.priority])}
                  </Tag>
                ) : null}
              </div>
            ) : null}

            <p className="flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-label text-ink-dim">
              {t("guides.searchResults")}
              <span className="text-neon">{t("guides.resultCount", { count: formatNumber(guides?.length ?? 0) })}</span>
            </p>
          </CardContent>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          {isPending ? (
            <GuideListSkeleton />
          ) : isError ? (
            <EmptyState icon={SearchX} tone="danger" title={t("guides.loadError")} description={t("guides.noResultsNoFilter")} />
          ) : guides.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title={t("guides.noResults")}
              description={filtersActive ? t("guides.noResultsWithFilter") : t("guides.noResultsNoFilter")}
              action={
                filtersActive ? (
                  <Button variant="outline" onClick={clearFilters}>
                    <X aria-hidden />
                    {t("guides.clearFilters")}
                  </Button>
                ) : undefined
              }
            />
          ) : (
            guides.map((guide, index) => <GuideCard key={guide.id} guide={guide} index={index} />)
          )}
        </div>
      </Section>
    </>
  )
}

export default GuidesPage
