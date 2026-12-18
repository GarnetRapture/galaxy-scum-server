import { Link } from "react-router-dom"
import { ArrowRight, BadgeCheck, BookOpen, Crosshair, History, MapPinned, ShieldAlert } from "lucide-react"
import { AnimatedList, HorizontalScroller, MotionCard, Parallax, ScrollTimeline } from "@/components/motion"
import { Button, MetricStrip, Section, SectionHeading, type Metric } from "@/components/ui"
import { KnowledgeCard, RuleCard, StatCard, UpdateSlide } from "@/components/features"
import { versionHistory } from "@/data/current-version.data"
import {
  beginnerRouteSteps,
  contentImages,
  galaxyRules,
  scumKnowledgeSections,
  statRecommendations,
} from "@/data/galaxy-wiki-content.data"
import { guidesData } from "@/data/guides.data"
import { scumMissionSource } from "@/data/scum-missions.data"
import { PageMeta } from "@/features/layout/PageMeta"
import { DiscordCta } from "@/features/server-landing/DiscordCta"
import { ServerHero } from "@/features/server-landing/ServerHero"
import { CurrentVersionCard } from "@/features/version-status/CurrentVersionCard"
import { useLanguage } from "@/i18n"
import { ROUTES } from "@/shared/types/routes"

const CRITICAL_RULE_COUNT = 6

export function HomePage() {
  const { t, pick, formatNumber } = useLanguage()
  const criticalRules = galaxyRules.filter((rule) => rule.severity === "critical").slice(0, CRITICAL_RULE_COUNT)
  const updateSlides = versionHistory.filter((entry) => entry.kind !== "hotfix")
  const [, , routeImage] = contentImages

  const metrics: Metric[] = [
    { id: "rules", label: t("home.metrics.rules"), value: galaxyRules.length },
    { id: "guides", label: t("home.metrics.guides"), value: guidesData.length },
    { id: "patches", label: t("home.metrics.patches"), value: versionHistory.length },
    { id: "missions", label: t("home.metrics.missions"), value: scumMissionSource.missionLineCount },
  ]

  return (
    <>
      <PageMeta route="home" />
      <ServerHero />

      <Section>
        <SectionHeading
          eyebrow={t("home.currentInfoBasis")}
          title={t("home.latestUpdateTitle")}
          description={t("home.latestUpdateDescription")}
          icon={BadgeCheck}
          action={
            <Button asChild variant="outline">
              <Link to={ROUTES.serverInfo.path}>
                {t("home.viewPatchHistory")}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-5 lg:grid-cols-12">
          <MotionCard tilt={false} className="lg:col-span-5 lg:row-span-2">
            <CurrentVersionCard />
          </MotionCard>
          <MetricStrip metrics={metrics} format={formatNumber} className="lg:col-span-7" />
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-eyebrow uppercase text-neon">
              <Crosshair aria-hidden className="size-4" />
              {t("home.recommendedStart")}
            </p>
            <h3 className="font-display text-2xl font-bold uppercase text-ink">{t("home.recommendedStartTitle")}</h3>
            <AnimatedList
              className="grid gap-4 sm:grid-cols-2"
              items={statRecommendations.map((stat) => ({ id: stat.id, content: <StatCard stat={stat} /> }))}
            />
          </div>
        </div>
      </Section>

      <section aria-label={t("home.highlightsTitle")}>
        <Section className="pb-6 lg:pb-0">
          <SectionHeading eyebrow={t("home.highlightsKicker")} title={t("home.highlightsTitle")} icon={History} />
        </Section>
        <HorizontalScroller label={t("home.highlightsTitle")}>
          {updateSlides.map((update, index) => (
            <div key={update.versionId} className="w-[min(86vw,30rem)] shrink-0 snap-start lg:h-[min(70svh,38rem)]">
              <UpdateSlide update={update} position={index + 1} total={updateSlides.length} />
            </div>
          ))}
        </HorizontalScroller>
      </section>

      <Section className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={t("home.scumSystems")} title={t("home.wikiCoreSummary")} icon={BookOpen} />
          <AnimatedList
            className="grid gap-4"
            items={scumKnowledgeSections.map((section) => ({ id: section.id, content: <KnowledgeCard section={section} /> }))}
          />
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={t("home.beginnerRoute")} title={t("home.onboardingFlow")} icon={MapPinned} />
          {routeImage === undefined ? null : (
            <div className="cy-chamfer relative h-56 overflow-hidden ring-1 ring-inset ring-line">
              <Parallax speed={0.3} className="absolute -inset-y-16 inset-x-0">
                <img src={routeImage.src} alt={pick(routeImage.alt)} loading="lazy" className="size-full object-cover" />
              </Parallax>
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-void/80 to-transparent" />
            </div>
          )}
          <ScrollTimeline
            steps={beginnerRouteSteps.map((step) => ({
              id: step.id,
              eyebrow: pick(step.timeframe),
              title: pick(step.title),
              description: pick(step.galaxyNote),
            }))}
          />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t("home.requiredReading")}
          title={t("home.criticalRules")}
          icon={ShieldAlert}
          action={
            <Button asChild variant="danger">
              <Link to={ROUTES.serverInfo.path}>
                {t("home.viewAllRules")}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
        />
        <AnimatedList
          className="grid gap-4 md:grid-cols-2"
          items={criticalRules.map((rule) => ({
            id: rule.id,
            content: <RuleCard rule={rule} index={galaxyRules.indexOf(rule)} />,
          }))}
        />
      </Section>

      <Section>
        <DiscordCta />
      </Section>
    </>
  )
}

export default HomePage
