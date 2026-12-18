import { Link, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft, BookOpenText, CalendarClock, FileWarning, Link2 } from "lucide-react"
import { GuideBody, GuideCard, MissionBoard, SourceList } from "@/components/features"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  HeaderMedia,
  PageHeader,
  Readout,
  ReadoutList,
  Section,
  SectionHeading,
  Tag,
} from "@/components/ui"
import type { GuideEntry } from "@/domains/scum/guides/types"
import { PageMeta } from "@/features/layout/PageMeta"
import { GuideDetailSkeleton } from "@/features/loading/LoadingSkeleton"
import { VerificationBadge } from "@/features/version-status/VerificationBadge"
import { useLanguage } from "@/i18n"
import { guideDetailQuery, relatedGuidesQuery } from "@/shared/api/guides"
import { getCategoryIcon } from "@/shared/constants/icons"
import { CATEGORY_LABELS, FRESHNESS_LABELS, KNOWLEDGE_SCOPE_LABELS, PRIORITY_LABELS } from "@/shared/types"
import { PRIORITY_TONES } from "@/shared/types/constants"
import { ROUTES } from "@/shared/types/routes"

function RelatedGuides({ guide }: { guide: GuideEntry }) {
  const { t } = useLanguage()
  const { data: related, isSuccess } = useQuery(relatedGuidesQuery(guide))

  if (!isSuccess || related.length === 0) {
    return null
  }

  return (
    <Section>
      <SectionHeading eyebrow={t("guides.relatedKicker")} title={t("guides.relatedGuides")} icon={Link2} />
      <div className="grid gap-4">
        {related.map((relatedGuide, index) => (
          <GuideCard key={relatedGuide.id} guide={relatedGuide} index={index} />
        ))}
      </div>
    </Section>
  )
}

function BackToGuides() {
  const { t } = useLanguage()
  return (
    <Button asChild variant="ghost" size="sm" className="self-start">
      <Link to={ROUTES.guides.path}>
        <ArrowLeft aria-hidden />
        {t("guides.backToList")}
      </Link>
    </Button>
  )
}

export function GuideDetailPage() {
  const { t, pick, formatDate } = useLanguage()
  const { guideId = "" } = useParams()
  const { data: guide, isPending, isError } = useQuery(guideDetailQuery(guideId))

  if (isPending) {
    return <GuideDetailSkeleton />
  }

  if (isError || guide === null) {
    return (
      <>
        <PageMeta route="guideDetail" />
        <Section className="pt-36">
          <BackToGuides />
          <EmptyState icon={FileWarning} tone="danger" title={t("guides.notFound")} description={t("guides.notFoundDesc")} />
        </Section>
      </>
    )
  }

  const CategoryIcon = getCategoryIcon(guide.category)

  return (
    <>
      <PageMeta route="guideDetail" title={pick(guide.title)} />
      <PageHeader
        eyebrow={t("guides.detailKicker", { id: guide.id })}
        title={pick(guide.title)}
        description={pick(guide.summary)}
        media={<HeaderMedia src={guide.image.src} alt={pick(guide.image.alt)} />}
      >
        <div className="flex flex-wrap items-center gap-2">
          <BackToGuides />
          <Badge tone="muted">
            <CategoryIcon aria-hidden />
            {pick(CATEGORY_LABELS[guide.category])}
          </Badge>
          <Badge tone={PRIORITY_TONES[guide.beginnerPriority]}>
            {t("guides.priorityLabel", { priority: pick(PRIORITY_LABELS[guide.beginnerPriority]) })}
          </Badge>
          <VerificationBadge status={guide.meta.verificationStatus} />
        </div>
      </PageHeader>

      <Section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-8">
          <Card surface="strong">
            <CardContent className="gap-6 p-8">
              <p className="flex items-center gap-2 font-mono text-eyebrow uppercase text-neon">
                <BookOpenText aria-hidden className="size-4" />
                {t("guides.bodyLabel")}
              </p>
              <GuideBody body={pick(guide.body)} />
            </CardContent>
          </Card>
          {guide.extension === "mission-board" ? <MissionBoard /> : null}
          <div className="flex flex-wrap gap-2">
            {guide.tags.map((tag) => (
              <Tag key={tag.en}>{pick(tag)}</Tag>
            ))}
          </div>
        </div>

        <Card className="lg:sticky lg:top-28">
          <CardContent className="gap-6">
            <h2 className="font-display text-sm font-semibold uppercase tracking-label text-ink">{t("guides.guideInfo")}</h2>
            <ReadoutList className="sm:grid-cols-1">
              <Readout label={t("guides.lastCheckedLabel")} value={formatDate(guide.meta.checkedAt)} />
              <Readout label={t("guides.freshness")} value={pick(FRESHNESS_LABELS[guide.meta.freshness])} />
              <Readout label={t("guides.knowledgeScope")} value={pick(KNOWLEDGE_SCOPE_LABELS[guide.meta.knowledgeScope])} />
            </ReadoutList>
            {guide.meta.reviewBefore === undefined ? null : (
              <Alert tone="orange">
                <CalendarClock aria-hidden />
                <AlertTitle>{t("guides.reviewRecommended")}</AlertTitle>
                <AlertDescription>
                  {t("guides.reviewRecommendedNote", { date: formatDate(guide.meta.reviewBefore) })}
                  {guide.meta.reviewReason === undefined ? null : ` ${pick(guide.meta.reviewReason)}`}
                </AlertDescription>
              </Alert>
            )}
            <SourceList sourceIds={guide.meta.sourceIds} detailed />
          </CardContent>
        </Card>
      </Section>

      <RelatedGuides guide={guide} />
    </>
  )
}

export default GuideDetailPage
