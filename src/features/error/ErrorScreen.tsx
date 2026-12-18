import type { ReactNode } from "react"
import { MotionText } from "@/components/motion"
import { ExternalAnchor } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { GALAXY_SERVER } from "@/shared/types/constants"

export type ErrorScreenProps = {
  code: string
  title: string
  description: string
  actions: ReactNode
  details?: string
}

export function ErrorScreen({ code, title, description, actions, details }: ErrorScreenProps) {
  const { t } = useLanguage()

  return (
    <section className="cy-grid-bg relative flex min-h-dvh items-center justify-center px-5 pt-28 pb-16">
      <div className="flex w-full max-w-2xl flex-col items-center gap-6 text-center">
        <p
          className="cy-glitch cy-gradient-text font-display text-[clamp(5rem,18vw,11rem)] leading-none font-black"
          data-text={code}
        >
          {code}
        </p>
        <MotionText as="h1" text={title} mode="split" className="font-display text-title font-bold uppercase text-ink" />
        <p className="max-w-lg text-base leading-relaxed text-ink-dim">{description}</p>
        <div className="flex flex-wrap justify-center gap-3">{actions}</div>
        <p className="text-sm text-ink-mute">
          {t("errorPage.contactPrefix")}{" "}
          <ExternalAnchor href={GALAXY_SERVER.DISCORD_URL} className="text-neon underline-offset-4 hover:underline">
            {t("errorPage.contactDiscord")}
          </ExternalAnchor>
        </p>
        {details === undefined ? null : (
          <details className="cy-chamfer w-full bg-panel p-4 text-left ring-1 ring-inset ring-neon-red/50">
            <summary className="cursor-pointer font-mono text-xs uppercase tracking-label text-neon-red">
              {t("errorPage.boundaryDevDetails")}
            </summary>
            <pre className="mt-3 overflow-auto font-mono text-xs whitespace-pre-wrap text-ink-dim">{details}</pre>
          </details>
        )}
      </div>
    </section>
  )
}
