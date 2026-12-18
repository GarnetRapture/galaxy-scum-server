import { Link } from "react-router-dom"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { ExternalAnchor, InfoListCard } from "@/components/ui"
import type { ScumWikiHubSection } from "@/domains/scum/wiki/types"
import { useLanguage } from "@/i18n"
import { isInternalPath } from "@/shared/utils/internal-path"

export type WikiHubCardProps = {
  section: ScumWikiHubSection
  extract: string | undefined
}

export function WikiHubCard({ section, extract }: WikiHubCardProps) {
  const { t, pick } = useLanguage()
  const linkClassName = "inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-label text-neon transition-colors hover:text-neon-violet"

  return (
    <InfoListCard
      icon={section.icon}
      eyebrow={section.sourceTitle}
      title={pick(section.title)}
      description={pick(section.summary)}
      items={section.bullets.map((bullet) => pick(bullet))}
    >
        {extract === undefined ? null : (
          <figure className="flex flex-col gap-2 border-l-2 border-neon-violet pl-4">
            <figcaption className="font-mono text-xs uppercase tracking-label text-neon-violet">
              {t("wiki.extractLabel", { title: section.sourceTitle })}
            </figcaption>
            <blockquote lang="en" cite={section.sourceUrl} className="line-clamp-5 text-sm leading-relaxed text-ink-dim italic">
              {extract}
            </blockquote>
          </figure>
        )}
        {isInternalPath(section.sourceUrl) ? (
          <Link to={section.sourceUrl} className={linkClassName}>
            {t("wiki.viewDetail")}
            <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        ) : (
          <ExternalAnchor href={section.sourceUrl} className={linkClassName}>
            {t("wiki.openOriginal")}
            <ExternalLink aria-hidden className="size-4" />
          </ExternalAnchor>
        )}
    </InfoListCard>
  )
}
