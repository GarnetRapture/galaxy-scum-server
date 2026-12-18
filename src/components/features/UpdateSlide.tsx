import { Badge, Tag } from "@/components/ui"
import type { VersionChangelog } from "@/domains/scum/version/types"
import { useLanguage } from "@/i18n"
import { SourceList } from "./SourceList"
import { UPDATE_KIND_TONES } from "./update-kind"

export type UpdateSlideProps = {
  update: VersionChangelog
  position: number
  total: number
}

function padIndex(value: number): string {
  return String(value).padStart(2, "0")
}

export function UpdateSlide({ update, position, total }: UpdateSlideProps) {
  const { t, pick, formatDate } = useLanguage()
  const [leadFeature] = update.features

  return (
    <article className="cy-chamfer cy-frame relative flex h-full flex-col gap-5 overflow-hidden bg-panel-strong/90 p-7 ring-1 ring-inset ring-line-strong backdrop-blur-xl">
      <div aria-hidden className="cy-nebula absolute inset-0 opacity-50" />
      <header className="relative flex items-start justify-between gap-4">
        <p className="cy-neon-text font-display text-4xl font-black tabular-nums">
          {padIndex(position)}
          <span className="text-lg text-ink-mute">/{padIndex(total)}</span>
        </p>
        <div className="flex flex-col items-end gap-2">
          <Badge tone={UPDATE_KIND_TONES[update.kind]}>{t(`version.filter.${update.kind}`)}</Badge>
          <time dateTime={update.publishedAt} className="font-mono text-sm text-ink-dim">
            {formatDate(update.publishedAt)}
          </time>
        </div>
      </header>
      <div className="relative flex flex-col gap-2">
        <p className="font-mono text-sm text-neon">v{update.versionNumber}</p>
        <h3 className="font-display text-2xl leading-tight font-bold uppercase tracking-heading text-ink">{update.updateName}</h3>
      </div>
      {leadFeature === undefined ? null : (
        <p className="relative line-clamp-4 text-base leading-relaxed text-ink">{pick(leadFeature.description)}</p>
      )}
      <ul className="relative flex flex-wrap gap-2">
        {update.features.map((feature) => (
          <li key={feature.id}>
            <Tag>{pick(feature.title)}</Tag>
          </li>
        ))}
      </ul>
      <div className="relative mt-auto">
        <SourceList sourceIds={[update.sourceId]} />
      </div>
    </article>
  )
}
