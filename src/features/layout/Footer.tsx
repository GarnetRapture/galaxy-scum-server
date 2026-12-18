import { Link } from "react-router-dom"
import { Activity, BadgeCheck, Cpu, MessageSquare, Radio, Server } from "lucide-react"
import { GalaxyLogo } from "@/components/features"
import { Avatar, CopyField, Divider, ExternalAnchor } from "@/components/ui"
import { Marquee, type MarqueeItem } from "@/components/motion"
import { currentVersion, VERSION_CHECKED_AT } from "@/data/current-version.data"
import { useLanguage } from "@/i18n"
import { GALAXY_SERVER } from "@/shared/types/constants"
import { FOOTER_ROUTES, routeLabelKey } from "@/shared/types/routes"
import { initialsOf } from "@/shared/utils/initials"

function FooterHeading({ children }: { children: string }) {
  return <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-label text-neon">{children}</h2>
}

export function Footer() {
  const { t, formatDate } = useLanguage()
  const currentYear = new Date().getFullYear()

  const tickerItems: MarqueeItem[] = [
    { id: "address", icon: Server, text: t("footer.ticker.address", { address: GALAXY_SERVER.SERVER_ADDRESS }) },
    { id: "version", icon: Cpu, text: t("footer.ticker.version", { version: currentVersion.versionNumber }) },
    { id: "mode", icon: Activity, text: t("footer.ticker.mode", { mode: GALAXY_SERVER.PLAY_STYLE, year: GALAXY_SERVER.SINCE_YEAR }) },
    { id: "discord", icon: Radio, text: t("footer.ticker.discord") },
  ].map(({ id, icon: Icon, text }) => ({
    id,
    content: (
      <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-label text-ink-dim">
        <Icon aria-hidden className="size-4 text-neon" />
        {text}
        <span aria-hidden className="text-neon-violet">//</span>
      </span>
    ),
  }))

  return (
    <footer className="relative mt-24 border-t border-line bg-abyss/80 backdrop-blur-xl">
      <Marquee items={tickerItems} label={t("footer.tickerLabel")} className="border-b border-line py-3" />
      <div className="mx-auto grid w-full max-w-shell gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <section className="flex flex-col gap-5">
          <GalaxyLogo className="w-full max-w-xs" />
          <p className="cy-gradient-text font-display text-2xl font-black uppercase tracking-label">{t("footer.about")}</p>
          <p className="max-w-sm text-sm leading-relaxed text-ink-dim">{t("footer.aboutDesc")}</p>
          <CopyField
            value={GALAXY_SERVER.SERVER_ADDRESS}
            label={t("common.serverAddress")}
            copyLabel={t("common.copy")}
            copiedLabel={t("common.copied")}
            failedLabel={t("common.copyFailed")}
            className="max-w-sm"
          />
        </section>

        <nav aria-label={t("footer.quickLinks")}>
          <FooterHeading>{t("footer.quickLinks")}</FooterHeading>
          <ul className="grid gap-2.5">
            {FOOTER_ROUTES.map((route) => (
              <li key={route.key}>
                <Link
                  to={route.path}
                  className="font-mono text-sm text-ink-dim transition-colors before:mr-2 before:text-neon-violet before:content-['>'] hover:text-neon"
                >
                  {t(routeLabelKey(route.key))}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section>
          <FooterHeading>{t("footer.community")}</FooterHeading>
          <ul className="grid gap-4 text-sm text-ink-dim">
            <li>
              <ExternalAnchor
                href={GALAXY_SERVER.DISCORD_URL}
                className="inline-flex items-center gap-2 text-ink transition-colors hover:text-neon"
              >
                <MessageSquare aria-hidden className="size-4 text-neon" />
                {t("common.discord")}
              </ExternalAnchor>
            </li>
            <li className="flex items-center gap-3">
              <Avatar fallback={initialsOf(GALAXY_SERVER.NOTICE_AUTHOR)} size="sm" />
              {t("footer.admin", { author: GALAXY_SERVER.NOTICE_AUTHOR })}
            </li>
            <li>{t("footer.creator", { creator: GALAXY_SERVER.SITE_CREATOR })}</li>
          </ul>
        </section>

        <section>
          <FooterHeading>{t("footer.info")}</FooterHeading>
          <ul className="grid gap-2.5 font-mono text-xs uppercase tracking-label text-ink-dim">
            <li>{t("footer.since", { year: GALAXY_SERVER.SINCE_YEAR })}</li>
            <li>{t("footer.game")}</li>
            <li>{t("footer.mode")}</li>
            <li>{t("footer.scumVersion", { version: currentVersion.versionNumber })}</li>
            <li>{t("footer.verification")}</li>
          </ul>
        </section>
      </div>

      <div className="mx-auto w-full max-w-shell px-5 pb-10 sm:px-8">
        <Divider />
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-xs uppercase tracking-label text-ink-mute">
          <p className="inline-flex items-center gap-2">
            {t("footer.copyright", { year: currentYear, name: t("footer.about"), creator: GALAXY_SERVER.SITE_CREATOR })}
            <BadgeCheck aria-hidden className="size-4 text-neon-green" />
          </p>
          <p>{t("footer.lastUpdate", { date: formatDate(VERSION_CHECKED_AT) })}</p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-mute">{t("footer.disclaimer")}</p>
      </div>
    </footer>
  )
}
