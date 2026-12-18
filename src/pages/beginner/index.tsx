import { useQuery } from "@tanstack/react-query"
import { Lightbulb, RotateCcw, Target, UserRoundCog } from "lucide-react"
import { SourceList, StatCard } from "@/components/features"
import { AnimatedList } from "@/components/motion"
import { Alert, AlertDescription, Button, InfoListCard, PageHeader, Section, SectionHeading } from "@/components/ui"
import { statRecommendations } from "@/data/galaxy-wiki-content.data"
import { OnboardingWorkspace } from "@/features/beginner/OnboardingWorkspace"
import { PageMeta } from "@/features/layout/PageMeta"
import { PageSkeleton } from "@/features/loading/LoadingSkeleton"
import { NewbieCtaSection } from "@/features/server-landing/NewbieCtaSection"
import { useLanguage } from "@/i18n"
import { onboardingContentQuery } from "@/shared/api/onboarding"
import { useOnboardingProgressStore } from "@/shared/store/onboarding-progress"

export function BeginnerPage() {
  const { t, pick } = useLanguage()
  const { data: content, isPending, isError } = useQuery(onboardingContentQuery)
  const resetProgress = useOnboardingProgressStore((state) => state.resetProgress)

  return (
    <>
      <PageMeta route="beginner" />
      <PageHeader eyebrow={t("beginner.kicker")} title={t("beginner.title")} description={t("beginner.subtitle")} />

      <Section>
        <NewbieCtaSection />
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t("beginner.routeKicker")}
          title={t("beginner.routeTitle")}
          icon={Target}
          action={
            <Button variant="ghost" size="sm" onClick={resetProgress}>
              <RotateCcw aria-hidden />
              {t("beginner.reset")}
            </Button>
          }
        />
        {isPending ? (
          <PageSkeleton />
        ) : isError ? (
          <Alert tone="red">
            <AlertDescription>{t("beginner.loadError")}</AlertDescription>
          </Alert>
        ) : (
          <OnboardingWorkspace steps={content.steps} />
        )}
      </Section>

      {content === undefined ? null : (
        <Section>
          <SectionHeading eyebrow={t("beginner.galaxyTipsKicker")} title={t("beginner.galaxyTips")} icon={Lightbulb} />
          <AnimatedList
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            items={content.tips.map((tip) => ({
              id: tip.id,
              content: <InfoListCard title={pick(tip.category)} items={tip.tips.map((line) => pick(line))} />,
            }))}
          />
          <SourceList sourceIds={[...new Set(content.tips.flatMap((tip) => tip.meta.sourceIds))]} detailed />
        </Section>
      )}

      <Section>
        <SectionHeading eyebrow={t("beginner.statSectionKicker")} title={t("beginner.statSectionTitle")} icon={UserRoundCog} />
        <AnimatedList
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          items={statRecommendations.map((stat) => ({ id: stat.id, content: <StatCard stat={stat} /> }))}
        />
      </Section>
    </>
  )
}

export default BeginnerPage
