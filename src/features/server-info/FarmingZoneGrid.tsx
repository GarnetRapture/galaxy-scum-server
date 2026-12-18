import { AnimatedList } from "@/components/motion"
import { ZoneCard } from "@/components/ui"
import type { FarmingArea } from "@/domains/galaxy-server/server-info/types"
import { useLanguage } from "@/i18n"
import { DANGER_LEVELS } from "@/shared/types"

export function FarmingZoneGrid({ areas }: { areas: readonly FarmingArea[] }) {
  const { t, pick, formatNumber } = useLanguage()

  return (
    <AnimatedList
      className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      items={areas.map((area) => ({
        id: area.id,
        content: (
          <ZoneCard
            name={area.locations.map((location) => pick(location)).join(" · ")}
            tier={t(`serverInfo.farmingLevel.${area.level}`)}
            description={pick(area.description)}
            danger={area.danger}
            dangerLabel={t("common.dangerLevel", { level: formatNumber(area.danger), max: formatNumber(DANGER_LEVELS.length) })}
            facts={[{ label: t("serverInfo.farming.rewards"), items: area.rewards.map((reward) => pick(reward)) }]}
            footnote={t("serverInfo.farming.recommendation", { value: pick(area.recommendation) })}
          />
        ),
      }))}
    />
  )
}
