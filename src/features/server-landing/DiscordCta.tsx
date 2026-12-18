import { CheckCircle2, ExternalLink, MessageSquare } from "lucide-react"
import { GlowBox, MotionButton } from "@/components/motion"
import { Button, ExternalAnchor, SectionHeading } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { GALAXY_SERVER } from "@/shared/types/constants"

const DISCORD_FEATURE_KEYS = ["discord.feature1", "discord.feature2", "discord.feature3", "discord.feature4"] as const

export function DiscordCta() {
  const { t } = useLanguage()

  return (
    <GlowBox className="grid gap-8 p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-12">
      <div className="flex flex-col gap-6">
        <SectionHeading eyebrow={t("common.discord")} title={t("discord.title")} description={t("discord.description")} icon={MessageSquare} />
        <MotionButton className="self-start">
          <Button asChild variant="primary" size="lg">
            <ExternalAnchor href={GALAXY_SERVER.DISCORD_URL}>
              <MessageSquare aria-hidden />
              {t("discord.cta")}
              <ExternalLink aria-hidden />
            </ExternalAnchor>
          </Button>
        </MotionButton>
      </div>
      <ul className="grid gap-3">
        {DISCORD_FEATURE_KEYS.map((key) => (
          <li key={key} className="cy-chamfer cy-chamfer-sm flex items-center gap-3 bg-deep/60 px-4 py-3 text-sm text-ink ring-1 ring-inset ring-line">
            <CheckCircle2 aria-hidden className="size-4 shrink-0 text-neon-green" />
            {t(key)}
          </li>
        ))}
      </ul>
    </GlowBox>
  )
}
