import { BookOpen, Gamepad2, MessageSquare, Package, Sparkles } from "lucide-react"
import { AnimatedList, type AnimatedListItem } from "@/components/motion"
import { Alert, AlertDescription, AlertTitle, ExternalAnchor, InfoListCard, SectionHeading } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { GALAXY_SERVER } from "@/shared/types/constants"

const NEWCOMER_CARDS = [
  { icon: BookOpen, titleKey: "newcomer.survivalGuide", descKey: "newcomer.survivalDesc" },
  { icon: Package, titleKey: "newcomer.welcomePack", descKey: "newcomer.welcomePackDesc" },
  { icon: Sparkles, titleKey: "newcomer.newbieCare", descKey: "newcomer.newbieCareDesc" },
] as const

const NEWCOMER_STEP_KEYS = ["newcomer.step1", "newcomer.step2", "newcomer.step3"] as const

export function NewbieCtaSection() {
  const { t } = useLanguage()

  const cards: AnimatedListItem[] = NEWCOMER_CARDS.map(({ icon, titleKey, descKey }) => ({
    id: titleKey,
    content: <InfoListCard icon={icon} title={t(titleKey)} description={t(descKey)} />,
  }))

  return (
    <section className="flex flex-col gap-8">
      <SectionHeading eyebrow={t("newcomer.kicker")} title={t("newcomer.title")} description={t("newcomer.lead")} icon={Sparkles} />
      <AnimatedList items={cards} className="grid gap-4 md:grid-cols-3" />
      <Alert tone="green">
        <Gamepad2 aria-hidden />
        <AlertTitle>{t("newcomer.gameStart")}</AlertTitle>
        <AlertDescription>
          <ol className="mt-2 grid list-inside list-decimal gap-1.5 marker:font-mono marker:text-neon-green">
            {NEWCOMER_STEP_KEYS.map((key) => (
              <li key={key}>{t(key)}</li>
            ))}
          </ol>
          <ExternalAnchor
            href={GALAXY_SERVER.DISCORD_URL}
            className="mt-4 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-label text-neon hover:text-neon-violet"
          >
            <MessageSquare aria-hidden className="size-4" />
            {t("newcomer.discordNewTab")}
          </ExternalAnchor>
        </AlertDescription>
      </Alert>
    </section>
  )
}
