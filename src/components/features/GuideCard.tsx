import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { MotionCard } from "@/components/motion"
import { Badge, Card, Tag } from "@/components/ui"
import type { GuideEntry } from "@/domains/scum/guides/types"
import { useLanguage } from "@/i18n"
import { getCategoryIcon } from "@/shared/constants/icons"
import { CATEGORY_LABELS, PRIORITY_LABELS } from "@/shared/types"
import { PRIORITY_TONES } from "@/shared/types/constants"
import { guideDetailPath } from "@/shared/types/routes"

const VISIBLE_TAG_COUNT = 3
const MAX_STAGGER_INDEX = 6

export type GuideCardProps = {
  guide: GuideEntry
  index?: number
}

export function GuideCard({ guide, index = 0 }: GuideCardProps) {
  const { t, pick } = useLanguage()
  const CategoryIcon = getCategoryIcon(guide.category)
  const hiddenTagCount = guide.tags.length - VISIBLE_TAG_COUNT

  return (
    <MotionCard delay={Math.min(index, MAX_STAGGER_INDEX) * 0.05}>
      <Link to={guideDetailPath(guide.slug)} className="group block h-full outline-none">
        <Card interactive className="h-full overflow-hidden group-focus-visible:ring-2 group-focus-visible:ring-neon sm:flex-row">
          <div className="relative aspect-video shrink-0 overflow-hidden sm:aspect-auto sm:w-60">
            <img
              src={guide.image.src}
              alt={pick(guide.image.alt)}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-cyber group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-void/85 via-void/20 to-transparent" />
            <span className="absolute bottom-3 left-3 font-mono text-xs uppercase tracking-label text-neon">{guide.id}</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-base font-semibold uppercase tracking-heading text-ink transition-colors group-hover:text-neon">
                {pick(guide.title)}
              </h3>
              <ArrowUpRight
                aria-hidden
                className="size-5 shrink-0 text-ink-mute transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon"
              />
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-ink-dim">{pick(guide.summary)}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              <Badge tone="muted">
                <CategoryIcon aria-hidden />
                {pick(CATEGORY_LABELS[guide.category])}
              </Badge>
              <Badge tone={PRIORITY_TONES[guide.beginnerPriority]}>
                {t("guides.priorityLabel", { priority: pick(PRIORITY_LABELS[guide.beginnerPriority]) })}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {guide.tags.slice(0, VISIBLE_TAG_COUNT).map((tag) => (
                <Tag key={tag.en}>{pick(tag)}</Tag>
              ))}
              {hiddenTagCount > 0 ? <span className="font-mono text-xs text-ink-mute">+{hiddenTagCount}</span> : null}
            </div>
          </div>
        </Card>
      </Link>
    </MotionCard>
  )
}
