import { lazy, Suspense, useRef } from "react"
import { Link } from "react-router-dom"
import { useInView, useReducedMotion } from "motion/react"
import { BookOpenCheck, MessageSquare, ShieldAlert } from "lucide-react"
import { GalaxyLogo } from "@/components/features"
import { Marquee, MotionButton, MotionText, type MarqueeItem } from "@/components/motion"
import { Button, CopyField, ExternalAnchor, HudFrame, Readout, ReadoutList } from "@/components/ui"
import { currentVersion } from "@/data/current-version.data"
import { useLanguage } from "@/i18n"
import { gsap, MOTION_ALLOWED_QUERY, useGSAP } from "@/shared/motion/gsap"
import { GALAXY_SERVER } from "@/shared/types/constants"
import { ROUTES } from "@/shared/types/routes"

const GalaxyScene = lazy(() => import("@/components/three/GalaxyScene"))

const HERO_BADGE_KEYS = ["hero.pveOnly", "hero.welcomePack", "hero.beginnerGuide", "hero.weekendEvents", "hero.experienceEvent"] as const

export function ServerHero() {
  const { t } = useLanguage()
  const heroRef = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const inView = useInView(heroRef)
  const reduceMotion = useReducedMotion()

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add(MOTION_ALLOWED_QUERY, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => {
                progressRef.current = self.progress
              },
            },
          })
          .to("[data-hero-logo]", { scale: 1.8, autoAlpha: 0, filter: "blur(14px)" }, 0)
          .to("[data-hero-copy]", { yPercent: -24, autoAlpha: 0 }, 0.3)
          .to("[data-hero-hud]", { autoAlpha: 0 }, 0.45)
          .fromTo("[data-hero-progress]", { scaleX: 0 }, { scaleX: 1 }, 0)
      })
      return () => media.revert()
    },
    { scope: heroRef },
  )

  const featureItems: MarqueeItem[] = HERO_BADGE_KEYS.map((key) => ({
    id: key,
    content: (
      <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-label text-ink-dim">
        <span aria-hidden className="size-1.5 bg-neon" />
        {t(key)}
      </span>
    ),
  }))

  return (
    <section ref={heroRef} className="relative h-[230svh]">
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Suspense fallback={<div className="cy-nebula size-full bg-void" />}>
            <GalaxyScene active={inView && reduceMotion !== true} progress={progressRef} />
          </Suspense>
          <div className="absolute inset-0 bg-linear-to-t from-void via-void/15 to-void/50" />
        </div>
        <HudFrame className="absolute inset-3 sm:inset-6" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] bg-[radial-gradient(ellipse_62%_72%_at_50%_68%,var(--color-void)_0%,color-mix(in_oklab,var(--color-void)_72%,transparent)_46%,transparent_82%)]"
        />
        <div className="relative mx-auto flex h-full w-full max-w-shell flex-col items-center justify-center gap-6 px-5 pt-24 pb-40 text-center sm:px-8">
          <div data-hero-logo className="w-[min(86vw,46rem)]">
            <GalaxyLogo variant="wordmark" className="max-h-[34svh] w-full" />
          </div>
          <div data-hero-copy className="flex max-w-3xl flex-col items-center gap-5">
            <p className="flex items-center gap-3 font-mono text-eyebrow uppercase text-neon">
              <span aria-hidden className="cy-stripe h-3 w-10" />
              <MotionText text={t("home.kicker", { version: currentVersion.versionNumber })} mode="scramble" />
              <span aria-hidden className="cy-stripe h-3 w-10" />
            </p>
            <MotionText as="h1" text={t("home.title")} mode="split" className="cy-neon-text font-display text-hero font-black uppercase" />
            <MotionText as="p" text={t("home.description")} mode="fade" delay={0.3} className="text-base leading-relaxed text-ink sm:text-lg" />
            <div className="flex flex-wrap justify-center gap-3">
              <MotionButton>
                <Button asChild variant="primary" size="lg">
                  <Link to={ROUTES.beginner.path}>
                    <BookOpenCheck aria-hidden />
                    {t("home.startGuide")}
                  </Link>
                </Button>
              </MotionButton>
              <MotionButton>
                <Button asChild variant="accent" size="lg">
                  <ExternalAnchor href={GALAXY_SERVER.DISCORD_URL}>
                    <MessageSquare aria-hidden />
                    {t("hero.joinDiscord")}
                  </ExternalAnchor>
                </Button>
              </MotionButton>
              <MotionButton>
                <Button asChild variant="outline" size="lg">
                  <Link to={ROUTES.serverInfo.path}>
                    <ShieldAlert aria-hidden />
                    {t("home.serverRules")}
                  </Link>
                </Button>
              </MotionButton>
            </div>
          </div>
        </div>

        <div data-hero-hud className="absolute bottom-32 left-8 hidden w-96 lg:block">
          <CopyField
            value={GALAXY_SERVER.SERVER_ADDRESS}
            label={t("home.serverIp")}
            copyLabel={t("common.copy")}
            copiedLabel={t("common.copied")}
            failedLabel={t("common.copyFailed")}
          />
        </div>
        <div data-hero-hud className="cy-chamfer absolute right-8 bottom-32 hidden w-72 bg-panel-strong/70 p-5 ring-1 ring-inset ring-line backdrop-blur-xl lg:block">
          <ReadoutList className="sm:grid-cols-1">
            <Readout label={t("version.liveBuild")} value={currentVersion.versionNumber} mono />
            <Readout label={t("serverInfoCard.playStyle")} value={GALAXY_SERVER.PLAY_STYLE} mono />
            <Readout label={t("serverInfoCard.operatingSince")} value={t("serverInfoCard.yearSuffix", { year: GALAXY_SERVER.SINCE_YEAR })} />
          </ReadoutList>
        </div>

        <div data-hero-hud className="absolute inset-x-0 bottom-20 border-y border-line bg-void/40 py-2 backdrop-blur-md">
          <Marquee items={featureItems} label={t("home.featuresLabel")} />
        </div>

        <div aria-hidden className="absolute top-28 right-8 hidden flex-col items-end gap-2 md:flex">
          <span className="font-mono text-xs uppercase tracking-label text-ink-mute">{t("home.scrollCue")}</span>
          <span className="block h-px w-32 bg-line">
            <span data-hero-progress className="block h-full origin-left bg-neon" />
          </span>
        </div>
      </div>
    </section>
  )
}
